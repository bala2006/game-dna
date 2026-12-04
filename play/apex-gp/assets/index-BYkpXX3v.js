(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const Yl="170",ad=0,wc=1,ld=2,Ih=1,Dh=2,fi=3,Bi=0,on=1,pn=2,xi=0,Ds=1,Co=2,Tc=3,Ac=4,cd=5,$i=100,ud=101,hd=102,fd=103,dd=104,pd=200,md=201,gd=202,vd=203,Xa=204,qa=205,xd=206,_d=207,Md=208,yd=209,Sd=210,bd=211,Ed=212,wd=213,Td=214,Ya=0,$a=1,Ka=2,zs=3,Za=4,ja=5,Ja=6,Qa=7,Uh=0,Ad=1,Rd=2,Oi=0,Nh=1,Fh=2,Oh=3,$l=4,Cd=5,zh=6,Bh=7,kh=300,Bs=301,ks=302,tl=303,el=304,zo=306,Qi=1e3,Zi=1001,nl=1002,yn=1003,Pd=1004,Or=1005,jn=1006,Yo=1007,ji=1008,Si=1009,Gh=1010,Hh=1011,Er=1012,Kl=1013,ts=1014,Jn=1015,ti=1016,Zl=1017,jl=1018,Gs=1020,Vh=35902,Wh=1021,Xh=1022,Mn=1023,qh=1024,Yh=1025,Us=1026,Hs=1027,Jl=1028,Ql=1029,$h=1030,tc=1031,ec=1033,xo=33776,_o=33777,Mo=33778,yo=33779,il=35840,sl=35841,rl=35842,ol=35843,al=36196,ll=37492,cl=37496,ul=37808,hl=37809,fl=37810,dl=37811,pl=37812,ml=37813,gl=37814,vl=37815,xl=37816,_l=37817,Ml=37818,yl=37819,Sl=37820,bl=37821,So=36492,El=36494,wl=36495,Kh=36283,Tl=36284,Al=36285,Rl=36286,Ld=3200,Id=3201,Zh=0,Dd=1,Ni="",Ce="srgb",Ys="srgb-linear",Bo="linear",ve="srgb",os=7680,Rc=519,Ud=512,Nd=513,Fd=514,jh=515,Od=516,zd=517,Bd=518,kd=519,Cc=35044,Cl=35048,Pc="300 es",gi=2e3,Po=2001;class $s{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const i=this._listeners[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const Ze=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Lc=1234567;const gr=Math.PI/180,wr=180/Math.PI;function is(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ze[n&255]+Ze[n>>8&255]+Ze[n>>16&255]+Ze[n>>24&255]+"-"+Ze[t&255]+Ze[t>>8&255]+"-"+Ze[t>>16&15|64]+Ze[t>>24&255]+"-"+Ze[e&63|128]+Ze[e>>8&255]+"-"+Ze[e>>16&255]+Ze[e>>24&255]+Ze[i&255]+Ze[i>>8&255]+Ze[i>>16&255]+Ze[i>>24&255]).toLowerCase()}function He(n,t,e){return Math.max(t,Math.min(e,n))}function nc(n,t){return(n%t+t)%t}function Gd(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Hd(n,t,e){return n!==t?(e-n)/(t-n):0}function vr(n,t,e){return(1-e)*n+e*t}function Vd(n,t,e,i){return vr(n,t,1-Math.exp(-e*i))}function Wd(n,t=1){return t-Math.abs(nc(n,t*2)-t)}function Xd(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function qd(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Yd(n,t){return n+Math.floor(Math.random()*(t-n+1))}function $d(n,t){return n+Math.random()*(t-n)}function Kd(n){return n*(.5-Math.random())}function Zd(n){n!==void 0&&(Lc=n);let t=Lc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function jd(n){return n*gr}function Jd(n){return n*wr}function Qd(n){return(n&n-1)===0&&n!==0}function tp(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function ep(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function np(n,t,e,i,s){const r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),u=o((t+i)/2),f=r((t-i)/2),h=o((t-i)/2),d=r((i-t)/2),p=o((i-t)/2);switch(s){case"XYX":n.set(a*u,l*f,l*h,a*c);break;case"YZY":n.set(l*h,a*u,l*f,a*c);break;case"ZXZ":n.set(l*f,l*h,a*u,a*c);break;case"XZX":n.set(a*u,l*p,l*d,a*c);break;case"YXY":n.set(l*d,a*u,l*p,a*c);break;case"ZYZ":n.set(l*p,l*d,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function As(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function en(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const $o={DEG2RAD:gr,RAD2DEG:wr,generateUUID:is,clamp:He,euclideanModulo:nc,mapLinear:Gd,inverseLerp:Hd,lerp:vr,damp:Vd,pingpong:Wd,smoothstep:Xd,smootherstep:qd,randInt:Yd,randFloat:$d,randFloatSpread:Kd,seededRandom:Zd,degToRad:jd,radToDeg:Jd,isPowerOfTwo:Qd,ceilPowerOfTwo:tp,floorPowerOfTwo:ep,setQuaternionFromProperEuler:np,normalize:en,denormalize:As};class xt{constructor(t=0,e=0){xt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(He(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ee{constructor(t,e,i,s,r,o,a,l,c){ee.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){const u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],f=i[7],h=i[2],d=i[5],p=i[8],g=s[0],v=s[3],m=s[6],S=s[1],_=s[4],x=s[7],R=s[2],b=s[5],w=s[8];return r[0]=o*g+a*S+l*R,r[3]=o*v+a*_+l*b,r[6]=o*m+a*x+l*w,r[1]=c*g+u*S+f*R,r[4]=c*v+u*_+f*b,r[7]=c*m+u*x+f*w,r[2]=h*g+d*S+p*R,r[5]=h*v+d*_+p*b,r[8]=h*m+d*x+p*w,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-i*r*u+i*a*l+s*r*c-s*o*l}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],f=u*o-a*c,h=a*l-u*r,d=c*r-o*l,p=e*f+i*h+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/p;return t[0]=f*g,t[1]=(s*c-u*i)*g,t[2]=(a*i-s*o)*g,t[3]=h*g,t[4]=(u*e-s*l)*g,t[5]=(s*r-a*e)*g,t[6]=d*g,t[7]=(i*l-c*e)*g,t[8]=(o*e-i*r)*g,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ko.makeScale(t,e)),this}rotate(t){return this.premultiply(Ko.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ko.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Ko=new ee;function Jh(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Lo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function ip(){const n=Lo("canvas");return n.style.display="block",n}const Ic={};function hr(n){n in Ic||(Ic[n]=!0,console.warn(n))}function sp(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function rp(n){const t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function op(n){const t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const ue={enabled:!0,workingColorSpace:Ys,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ve&&(n.r=_i(n.r),n.g=_i(n.g),n.b=_i(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ve&&(n.r=Ns(n.r),n.g=Ns(n.g),n.b=Ns(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Ni?Bo:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function _i(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ns(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}const Dc=[.64,.33,.3,.6,.15,.06],Uc=[.2126,.7152,.0722],Nc=[.3127,.329],Fc=new ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Oc=new ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ue.define({[Ys]:{primaries:Dc,whitePoint:Nc,transfer:Bo,toXYZ:Fc,fromXYZ:Oc,luminanceCoefficients:Uc,workingColorSpaceConfig:{unpackColorSpace:Ce},outputColorSpaceConfig:{drawingBufferColorSpace:Ce}},[Ce]:{primaries:Dc,whitePoint:Nc,transfer:ve,toXYZ:Fc,fromXYZ:Oc,luminanceCoefficients:Uc,outputColorSpaceConfig:{drawingBufferColorSpace:Ce}}});let as;class ap{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{as===void 0&&(as=Lo("canvas")),as.width=t.width,as.height=t.height;const i=as.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=as}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Lo("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=_i(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(_i(e[i]/255)*255):e[i]=_i(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let lp=0;class Qh{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:lp++}),this.uuid=is(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Zo(s[o].image)):r.push(Zo(s[o]))}else r=Zo(s);i.url=r}return e||(t.images[this.uuid]=i),i}}function Zo(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ap.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let cp=0;class tn extends $s{constructor(t=tn.DEFAULT_IMAGE,e=tn.DEFAULT_MAPPING,i=Zi,s=Zi,r=jn,o=ji,a=Mn,l=Si,c=tn.DEFAULT_ANISOTROPY,u=Ni){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cp++}),this.uuid=is(),this.name="",this.source=new Qh(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new xt(0,0),this.repeat=new xt(1,1),this.center=new xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ee,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==kh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Qi:t.x=t.x-Math.floor(t.x);break;case Zi:t.x=t.x<0?0:1;break;case nl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Qi:t.y=t.y-Math.floor(t.y);break;case Zi:t.y=t.y<0?0:1;break;case nl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}tn.DEFAULT_IMAGE=null;tn.DEFAULT_MAPPING=kh;tn.DEFAULT_ANISOTROPY=1;class Pe{constructor(t=0,e=0,i=0,s=1){Pe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r;const l=t.elements,c=l[0],u=l[4],f=l[8],h=l[1],d=l[5],p=l[9],g=l[2],v=l[6],m=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-g)<.01&&Math.abs(p-v)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+g)<.1&&Math.abs(p+v)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const _=(c+1)/2,x=(d+1)/2,R=(m+1)/2,b=(u+h)/4,w=(f+g)/4,E=(p+v)/4;return _>x&&_>R?_<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(_),s=b/i,r=w/i):x>R?x<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),i=b/s,r=E/s):R<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),i=w/r,s=E/r),this.set(i,s,r,e),this}let S=Math.sqrt((v-p)*(v-p)+(f-g)*(f-g)+(h-u)*(h-u));return Math.abs(S)<.001&&(S=1),this.x=(v-p)/S,this.y=(f-g)/S,this.z=(h-u)/S,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class up extends $s{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Pe(0,0,t,e),this.scissorTest=!1,this.viewport=new Pe(0,0,t,e);const s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:jn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const r=new tn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Qh(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Cn extends up{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class tf extends tn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=yn,this.minFilter=yn,this.wrapR=Zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class hp extends tn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=yn,this.minFilter=yn,this.wrapR=Zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ni{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],u=i[s+2],f=i[s+3];const h=r[o+0],d=r[o+1],p=r[o+2],g=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f;return}if(a===1){t[e+0]=h,t[e+1]=d,t[e+2]=p,t[e+3]=g;return}if(f!==g||l!==h||c!==d||u!==p){let v=1-a;const m=l*h+c*d+u*p+f*g,S=m>=0?1:-1,_=1-m*m;if(_>Number.EPSILON){const R=Math.sqrt(_),b=Math.atan2(R,m*S);v=Math.sin(v*b)/R,a=Math.sin(a*b)/R}const x=a*S;if(l=l*v+h*x,c=c*v+d*x,u=u*v+p*x,f=f*v+g*x,v===1-a){const R=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=R,c*=R,u*=R,f*=R}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,o){const a=i[s],l=i[s+1],c=i[s+2],u=i[s+3],f=r[o],h=r[o+1],d=r[o+2],p=r[o+3];return t[e]=a*p+u*f+l*d-c*h,t[e+1]=l*p+u*h+c*f-a*d,t[e+2]=c*p+u*d+a*h-l*f,t[e+3]=u*p-a*f-l*h-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(s/2),f=a(r/2),h=l(i/2),d=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=h*u*f+c*d*p,this._y=c*d*f-h*u*p,this._z=c*u*p+h*d*f,this._w=c*u*f-h*d*p;break;case"YXZ":this._x=h*u*f+c*d*p,this._y=c*d*f-h*u*p,this._z=c*u*p-h*d*f,this._w=c*u*f+h*d*p;break;case"ZXY":this._x=h*u*f-c*d*p,this._y=c*d*f+h*u*p,this._z=c*u*p+h*d*f,this._w=c*u*f-h*d*p;break;case"ZYX":this._x=h*u*f-c*d*p,this._y=c*d*f+h*u*p,this._z=c*u*p-h*d*f,this._w=c*u*f+h*d*p;break;case"YZX":this._x=h*u*f+c*d*p,this._y=c*d*f+h*u*p,this._z=c*u*p-h*d*f,this._w=c*u*f-h*d*p;break;case"XZY":this._x=h*u*f-c*d*p,this._y=c*d*f-h*u*p,this._z=c*u*p+h*d*f,this._w=c*u*f+h*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],f=e[10],h=i+a+f;if(h>0){const d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>f){const d=2*Math.sqrt(1+i-a-f);this._w=(u-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>f){const d=2*Math.sqrt(1+a-i-f);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+u)/d}else{const d=2*Math.sqrt(1+f-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(He(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=i*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-i*c,this._z=r*u+o*c+i*l-s*a,this._w=o*u-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const d=1-e;return this._w=d*o+e*this._w,this._x=d*i+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,a),f=Math.sin((1-e)*u)/c,h=Math.sin(e*u)/c;return this._w=o*f+this._w*h,this._x=i*f+this._x*h,this._y=s*f+this._y*h,this._z=r*f+this._z*h,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class B{constructor(t=0,e=0,i=0){B.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(zc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(zc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),u=2*(a*e-r*s),f=2*(r*i-o*e);return this.x=e+l*c+o*f-a*u,this.y=i+l*u+a*c-r*f,this.z=s+l*f+r*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return jo.copy(this).projectOnVector(t),this.sub(jo)}reflect(t){return this.sub(jo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(He(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const jo=new B,zc=new ni;class ss{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ln.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ln.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=Ln.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ln):Ln.fromBufferAttribute(r,o),Ln.applyMatrix4(t.matrixWorld),this.expandByPoint(Ln);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),zr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),zr.copy(i.boundingBox)),zr.applyMatrix4(t.matrixWorld),this.union(zr)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ln),Ln.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Js),Br.subVectors(this.max,Js),ls.subVectors(t.a,Js),cs.subVectors(t.b,Js),us.subVectors(t.c,Js),Ti.subVectors(cs,ls),Ai.subVectors(us,cs),ki.subVectors(ls,us);let e=[0,-Ti.z,Ti.y,0,-Ai.z,Ai.y,0,-ki.z,ki.y,Ti.z,0,-Ti.x,Ai.z,0,-Ai.x,ki.z,0,-ki.x,-Ti.y,Ti.x,0,-Ai.y,Ai.x,0,-ki.y,ki.x,0];return!Jo(e,ls,cs,us,Br)||(e=[1,0,0,0,1,0,0,0,1],!Jo(e,ls,cs,us,Br))?!1:(kr.crossVectors(Ti,Ai),e=[kr.x,kr.y,kr.z],Jo(e,ls,cs,us,Br))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ln).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ln).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ri),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const ri=[new B,new B,new B,new B,new B,new B,new B,new B],Ln=new B,zr=new ss,ls=new B,cs=new B,us=new B,Ti=new B,Ai=new B,ki=new B,Js=new B,Br=new B,kr=new B,Gi=new B;function Jo(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Gi.fromArray(n,r);const a=s.x*Math.abs(Gi.x)+s.y*Math.abs(Gi.y)+s.z*Math.abs(Gi.z),l=t.dot(Gi),c=e.dot(Gi),u=i.dot(Gi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const fp=new ss,Qs=new B,Qo=new B;class Dr{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):fp.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Qs.subVectors(t,this.center);const e=Qs.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Qs,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Qo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Qs.copy(t.center).add(Qo)),this.expandByPoint(Qs.copy(t.center).sub(Qo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const oi=new B,ta=new B,Gr=new B,Ri=new B,ea=new B,Hr=new B,na=new B;class dp{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,oi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=oi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(oi.copy(this.origin).addScaledVector(this.direction,e),oi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){ta.copy(t).add(e).multiplyScalar(.5),Gr.copy(e).sub(t).normalize(),Ri.copy(this.origin).sub(ta);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Gr),a=Ri.dot(this.direction),l=-Ri.dot(Gr),c=Ri.lengthSq(),u=Math.abs(1-o*o);let f,h,d,p;if(u>0)if(f=o*l-a,h=o*a-l,p=r*u,f>=0)if(h>=-p)if(h<=p){const g=1/u;f*=g,h*=g,d=f*(f+o*h+2*a)+h*(o*f+h+2*l)+c}else h=r,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*l)+c;else h=-r,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*l)+c;else h<=-p?(f=Math.max(0,-(-o*r+a)),h=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+h*(h+2*l)+c):h<=p?(f=0,h=Math.min(Math.max(-r,-l),r),d=h*(h+2*l)+c):(f=Math.max(0,-(o*r+a)),h=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+h*(h+2*l)+c);else h=o>0?-r:r,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(ta).addScaledVector(Gr,h),d}intersectSphere(t,e){oi.subVectors(t.center,this.origin);const i=oi.dot(this.direction),s=oi.dot(oi)-i*i,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(i=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(i=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),u>=0?(r=(t.min.y-h.y)*u,o=(t.max.y-h.y)*u):(r=(t.max.y-h.y)*u,o=(t.min.y-h.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-h.z)*f,l=(t.max.z-h.z)*f):(a=(t.max.z-h.z)*f,l=(t.min.z-h.z)*f),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,oi)!==null}intersectTriangle(t,e,i,s,r){ea.subVectors(e,t),Hr.subVectors(i,t),na.crossVectors(ea,Hr);let o=this.direction.dot(na),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ri.subVectors(this.origin,t);const l=a*this.direction.dot(Hr.crossVectors(Ri,Hr));if(l<0)return null;const c=a*this.direction.dot(ea.cross(Ri));if(c<0||l+c>o)return null;const u=-a*Ri.dot(na);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class me{constructor(t,e,i,s,r,o,a,l,c,u,f,h,d,p,g,v){me.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,u,f,h,d,p,g,v)}set(t,e,i,s,r,o,a,l,c,u,f,h,d,p,g,v){const m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=u,m[10]=f,m[14]=h,m[3]=d,m[7]=p,m[11]=g,m[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new me().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/hs.setFromMatrixColumn(t,0).length(),r=1/hs.setFromMatrixColumn(t,1).length(),o=1/hs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){const h=o*u,d=o*f,p=a*u,g=a*f;e[0]=l*u,e[4]=-l*f,e[8]=c,e[1]=d+p*c,e[5]=h-g*c,e[9]=-a*l,e[2]=g-h*c,e[6]=p+d*c,e[10]=o*l}else if(t.order==="YXZ"){const h=l*u,d=l*f,p=c*u,g=c*f;e[0]=h+g*a,e[4]=p*a-d,e[8]=o*c,e[1]=o*f,e[5]=o*u,e[9]=-a,e[2]=d*a-p,e[6]=g+h*a,e[10]=o*l}else if(t.order==="ZXY"){const h=l*u,d=l*f,p=c*u,g=c*f;e[0]=h-g*a,e[4]=-o*f,e[8]=p+d*a,e[1]=d+p*a,e[5]=o*u,e[9]=g-h*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const h=o*u,d=o*f,p=a*u,g=a*f;e[0]=l*u,e[4]=p*c-d,e[8]=h*c+g,e[1]=l*f,e[5]=g*c+h,e[9]=d*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const h=o*l,d=o*c,p=a*l,g=a*c;e[0]=l*u,e[4]=g-h*f,e[8]=p*f+d,e[1]=f,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=d*f+p,e[10]=h-g*f}else if(t.order==="XZY"){const h=o*l,d=o*c,p=a*l,g=a*c;e[0]=l*u,e[4]=-f,e[8]=c*u,e[1]=h*f+g,e[5]=o*u,e[9]=d*f-p,e[2]=p*f-d,e[6]=a*u,e[10]=g*f+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(pp,t,mp)}lookAt(t,e,i){const s=this.elements;return vn.subVectors(t,e),vn.lengthSq()===0&&(vn.z=1),vn.normalize(),Ci.crossVectors(i,vn),Ci.lengthSq()===0&&(Math.abs(i.z)===1?vn.x+=1e-4:vn.z+=1e-4,vn.normalize(),Ci.crossVectors(i,vn)),Ci.normalize(),Vr.crossVectors(vn,Ci),s[0]=Ci.x,s[4]=Vr.x,s[8]=vn.x,s[1]=Ci.y,s[5]=Vr.y,s[9]=vn.y,s[2]=Ci.z,s[6]=Vr.z,s[10]=vn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],f=i[5],h=i[9],d=i[13],p=i[2],g=i[6],v=i[10],m=i[14],S=i[3],_=i[7],x=i[11],R=i[15],b=s[0],w=s[4],E=s[8],y=s[12],M=s[1],A=s[5],z=s[9],D=s[13],O=s[2],k=s[6],P=s[10],U=s[14],L=s[3],q=s[7],Z=s[11],j=s[15];return r[0]=o*b+a*M+l*O+c*L,r[4]=o*w+a*A+l*k+c*q,r[8]=o*E+a*z+l*P+c*Z,r[12]=o*y+a*D+l*U+c*j,r[1]=u*b+f*M+h*O+d*L,r[5]=u*w+f*A+h*k+d*q,r[9]=u*E+f*z+h*P+d*Z,r[13]=u*y+f*D+h*U+d*j,r[2]=p*b+g*M+v*O+m*L,r[6]=p*w+g*A+v*k+m*q,r[10]=p*E+g*z+v*P+m*Z,r[14]=p*y+g*D+v*U+m*j,r[3]=S*b+_*M+x*O+R*L,r[7]=S*w+_*A+x*k+R*q,r[11]=S*E+_*z+x*P+R*Z,r[15]=S*y+_*D+x*U+R*j,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],f=t[6],h=t[10],d=t[14],p=t[3],g=t[7],v=t[11],m=t[15];return p*(+r*l*f-s*c*f-r*a*h+i*c*h+s*a*d-i*l*d)+g*(+e*l*d-e*c*h+r*o*h-s*o*d+s*c*u-r*l*u)+v*(+e*c*f-e*a*d-r*o*f+i*o*d+r*a*u-i*c*u)+m*(-s*a*u-e*l*f+e*a*h+s*o*f-i*o*h+i*l*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],f=t[9],h=t[10],d=t[11],p=t[12],g=t[13],v=t[14],m=t[15],S=f*v*c-g*h*c+g*l*d-a*v*d-f*l*m+a*h*m,_=p*h*c-u*v*c-p*l*d+o*v*d+u*l*m-o*h*m,x=u*g*c-p*f*c+p*a*d-o*g*d-u*a*m+o*f*m,R=p*f*l-u*g*l-p*a*h+o*g*h+u*a*v-o*f*v,b=e*S+i*_+s*x+r*R;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const w=1/b;return t[0]=S*w,t[1]=(g*h*r-f*v*r-g*s*d+i*v*d+f*s*m-i*h*m)*w,t[2]=(a*v*r-g*l*r+g*s*c-i*v*c-a*s*m+i*l*m)*w,t[3]=(f*l*r-a*h*r-f*s*c+i*h*c+a*s*d-i*l*d)*w,t[4]=_*w,t[5]=(u*v*r-p*h*r+p*s*d-e*v*d-u*s*m+e*h*m)*w,t[6]=(p*l*r-o*v*r-p*s*c+e*v*c+o*s*m-e*l*m)*w,t[7]=(o*h*r-u*l*r+u*s*c-e*h*c-o*s*d+e*l*d)*w,t[8]=x*w,t[9]=(p*f*r-u*g*r-p*i*d+e*g*d+u*i*m-e*f*m)*w,t[10]=(o*g*r-p*a*r+p*i*c-e*g*c-o*i*m+e*a*m)*w,t[11]=(u*a*r-o*f*r-u*i*c+e*f*c+o*i*d-e*a*d)*w,t[12]=R*w,t[13]=(u*g*s-p*f*s+p*i*h-e*g*h-u*i*v+e*f*v)*w,t[14]=(p*a*s-o*g*s-p*i*l+e*g*l+o*i*v-e*a*v)*w,t[15]=(o*f*s-u*a*s+u*i*l-e*f*l-o*i*h+e*a*h)*w,this}scale(t){const e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,u=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+i,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,u=o+o,f=a+a,h=r*c,d=r*u,p=r*f,g=o*u,v=o*f,m=a*f,S=l*c,_=l*u,x=l*f,R=i.x,b=i.y,w=i.z;return s[0]=(1-(g+m))*R,s[1]=(d+x)*R,s[2]=(p-_)*R,s[3]=0,s[4]=(d-x)*b,s[5]=(1-(h+m))*b,s[6]=(v+S)*b,s[7]=0,s[8]=(p+_)*w,s[9]=(v-S)*w,s[10]=(1-(h+g))*w,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let r=hs.set(s[0],s[1],s[2]).length();const o=hs.set(s[4],s[5],s[6]).length(),a=hs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],In.copy(this);const c=1/r,u=1/o,f=1/a;return In.elements[0]*=c,In.elements[1]*=c,In.elements[2]*=c,In.elements[4]*=u,In.elements[5]*=u,In.elements[6]*=u,In.elements[8]*=f,In.elements[9]*=f,In.elements[10]*=f,e.setFromRotationMatrix(In),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=gi){const l=this.elements,c=2*r/(e-t),u=2*r/(i-s),f=(e+t)/(e-t),h=(i+s)/(i-s);let d,p;if(a===gi)d=-(o+r)/(o-r),p=-2*o*r/(o-r);else if(a===Po)d=-o/(o-r),p=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=p,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=gi){const l=this.elements,c=1/(e-t),u=1/(i-s),f=1/(o-r),h=(e+t)*c,d=(i+s)*u;let p,g;if(a===gi)p=(o+r)*f,g=-2*f;else if(a===Po)p=r*f,g=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-h,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=g,l[14]=-p,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const hs=new B,In=new me,pp=new B(0,0,0),mp=new B(1,1,1),Ci=new B,Vr=new B,vn=new B,Bc=new me,kc=new ni;class ii{constructor(t=0,e=0,i=0,s=ii.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],f=s[2],h=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(He(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-He(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(He(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-He(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(He(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-He(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Bc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Bc,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return kc.setFromEuler(this),this.setFromQuaternion(kc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ii.DEFAULT_ORDER="XYZ";class ef{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let gp=0;const Gc=new B,fs=new ni,ai=new me,Wr=new B,tr=new B,vp=new B,xp=new ni,Hc=new B(1,0,0),Vc=new B(0,1,0),Wc=new B(0,0,1),Xc={type:"added"},_p={type:"removed"},ds={type:"childadded",child:null},ia={type:"childremoved",child:null};class Ye extends $s{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gp++}),this.uuid=is(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ye.DEFAULT_UP.clone();const t=new B,e=new ii,i=new ni,s=new B(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new me},normalMatrix:{value:new ee}}),this.matrix=new me,this.matrixWorld=new me,this.matrixAutoUpdate=Ye.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ye.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ef,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return fs.setFromAxisAngle(t,e),this.quaternion.multiply(fs),this}rotateOnWorldAxis(t,e){return fs.setFromAxisAngle(t,e),this.quaternion.premultiply(fs),this}rotateX(t){return this.rotateOnAxis(Hc,t)}rotateY(t){return this.rotateOnAxis(Vc,t)}rotateZ(t){return this.rotateOnAxis(Wc,t)}translateOnAxis(t,e){return Gc.copy(t).applyQuaternion(this.quaternion),this.position.add(Gc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Hc,t)}translateY(t){return this.translateOnAxis(Vc,t)}translateZ(t){return this.translateOnAxis(Wc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ai.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Wr.copy(t):Wr.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),tr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ai.lookAt(tr,Wr,this.up):ai.lookAt(Wr,tr,this.up),this.quaternion.setFromRotationMatrix(ai),s&&(ai.extractRotation(s.matrixWorld),fs.setFromRotationMatrix(ai),this.quaternion.premultiply(fs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Xc),ds.child=t,this.dispatchEvent(ds),ds.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(_p),ia.child=t,this.dispatchEvent(ia),ia.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ai.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ai.multiply(t.parent.matrixWorld)),t.applyMatrix4(ai),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Xc),ds.child=t,this.dispatchEvent(ds),ds.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(tr,t,vp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(tr,xp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),f=o(t.shapes),h=o(t.skeletons),d=o(t.animations),p=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),h.length>0&&(i.skeletons=h),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=s,i;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}Ye.DEFAULT_UP=new B(0,1,0);Ye.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ye.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Dn=new B,li=new B,sa=new B,ci=new B,ps=new B,ms=new B,qc=new B,ra=new B,oa=new B,aa=new B,la=new Pe,ca=new Pe,ua=new Pe;class Bn{constructor(t=new B,e=new B,i=new B){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Dn.subVectors(t,e),s.cross(Dn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Dn.subVectors(s,e),li.subVectors(i,e),sa.subVectors(t,e);const o=Dn.dot(Dn),a=Dn.dot(li),l=Dn.dot(sa),c=li.dot(li),u=li.dot(sa),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;const h=1/f,d=(c*l-a*u)*h,p=(o*u-a*l)*h;return r.set(1-d-p,p,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,ci)===null?!1:ci.x>=0&&ci.y>=0&&ci.x+ci.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,ci)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ci.x),l.addScaledVector(o,ci.y),l.addScaledVector(a,ci.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return la.setScalar(0),ca.setScalar(0),ua.setScalar(0),la.fromBufferAttribute(t,e),ca.fromBufferAttribute(t,i),ua.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(la,r.x),o.addScaledVector(ca,r.y),o.addScaledVector(ua,r.z),o}static isFrontFacing(t,e,i,s){return Dn.subVectors(i,e),li.subVectors(t,e),Dn.cross(li).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Dn.subVectors(this.c,this.b),li.subVectors(this.a,this.b),Dn.cross(li).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Bn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Bn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return Bn.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return Bn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Bn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,r=this.c;let o,a;ps.subVectors(s,i),ms.subVectors(r,i),ra.subVectors(t,i);const l=ps.dot(ra),c=ms.dot(ra);if(l<=0&&c<=0)return e.copy(i);oa.subVectors(t,s);const u=ps.dot(oa),f=ms.dot(oa);if(u>=0&&f<=u)return e.copy(s);const h=l*f-u*c;if(h<=0&&l>=0&&u<=0)return o=l/(l-u),e.copy(i).addScaledVector(ps,o);aa.subVectors(t,r);const d=ps.dot(aa),p=ms.dot(aa);if(p>=0&&d<=p)return e.copy(r);const g=d*c-l*p;if(g<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(i).addScaledVector(ms,a);const v=u*p-d*f;if(v<=0&&f-u>=0&&d-p>=0)return qc.subVectors(r,s),a=(f-u)/(f-u+(d-p)),e.copy(s).addScaledVector(qc,a);const m=1/(v+g+h);return o=g*m,a=h*m,e.copy(i).addScaledVector(ps,o).addScaledVector(ms,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const nf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pi={h:0,s:0,l:0},Xr={h:0,s:0,l:0};function ha(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class Bt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ce){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ue.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=ue.workingColorSpace){return this.r=t,this.g=e,this.b=i,ue.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=ue.workingColorSpace){if(t=nc(t,1),e=He(e,0,1),i=He(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=ha(o,r,t+1/3),this.g=ha(o,r,t),this.b=ha(o,r,t-1/3)}return ue.toWorkingColorSpace(this,s),this}setStyle(t,e=Ce){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ce){const i=nf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=_i(t.r),this.g=_i(t.g),this.b=_i(t.b),this}copyLinearToSRGB(t){return this.r=Ns(t.r),this.g=Ns(t.g),this.b=Ns(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ce){return ue.fromWorkingColorSpace(je.copy(this),t),Math.round(He(je.r*255,0,255))*65536+Math.round(He(je.g*255,0,255))*256+Math.round(He(je.b*255,0,255))}getHexString(t=Ce){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ue.workingColorSpace){ue.fromWorkingColorSpace(je.copy(this),e);const i=je.r,s=je.g,r=je.b,o=Math.max(i,s,r),a=Math.min(i,s,r);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=ue.workingColorSpace){return ue.fromWorkingColorSpace(je.copy(this),e),t.r=je.r,t.g=je.g,t.b=je.b,t}getStyle(t=Ce){ue.fromWorkingColorSpace(je.copy(this),t);const e=je.r,i=je.g,s=je.b;return t!==Ce?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Pi),this.setHSL(Pi.h+t,Pi.s+e,Pi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Pi),t.getHSL(Xr);const i=vr(Pi.h,Xr.h,e),s=vr(Pi.s,Xr.s,e),r=vr(Pi.l,Xr.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const je=new Bt;Bt.NAMES=nf;let Mp=0;class Ks extends $s{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Mp++}),this.uuid=is(),this.name="",this.blending=Ds,this.side=Bi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xa,this.blendDst=qa,this.blendEquation=$i,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Bt(0,0,0),this.blendAlpha=0,this.depthFunc=zs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Rc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=os,this.stencilZFail=os,this.stencilZPass=os,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ds&&(i.blending=this.blending),this.side!==Bi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Xa&&(i.blendSrc=this.blendSrc),this.blendDst!==qa&&(i.blendDst=this.blendDst),this.blendEquation!==$i&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==zs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Rc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==os&&(i.stencilFail=this.stencilFail),this.stencilZFail!==os&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==os&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class ko extends Ks{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.combine=Uh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ue=new B,qr=new xt;class an{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Cc,this.updateRanges=[],this.gpuType=Jn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)qr.fromBufferAttribute(this,e),qr.applyMatrix3(t),this.setXY(e,qr.x,qr.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix3(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix4(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ue.fromBufferAttribute(this,e),Ue.applyNormalMatrix(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ue.fromBufferAttribute(this,e),Ue.transformDirection(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=As(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=en(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=As(e,this.array)),e}setX(t,e){return this.normalized&&(e=en(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=As(e,this.array)),e}setY(t,e){return this.normalized&&(e=en(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=As(e,this.array)),e}setZ(t,e){return this.normalized&&(e=en(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=As(e,this.array)),e}setW(t,e){return this.normalized&&(e=en(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=en(e,this.array),i=en(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=en(e,this.array),i=en(i,this.array),s=en(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=en(e,this.array),i=en(i,this.array),s=en(s,this.array),r=en(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Cc&&(t.usage=this.usage),t}}class sf extends an{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class rf extends an{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class jt extends an{constructor(t,e,i){super(new Float32Array(t),e,i)}}let yp=0;const En=new me,fa=new Ye,gs=new B,xn=new ss,er=new ss,Ge=new B;class Te extends $s{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yp++}),this.uuid=is(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Jh(t)?rf:sf)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new ee().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return En.makeRotationFromQuaternion(t),this.applyMatrix4(En),this}rotateX(t){return En.makeRotationX(t),this.applyMatrix4(En),this}rotateY(t){return En.makeRotationY(t),this.applyMatrix4(En),this}rotateZ(t){return En.makeRotationZ(t),this.applyMatrix4(En),this}translate(t,e,i){return En.makeTranslation(t,e,i),this.applyMatrix4(En),this}scale(t,e,i){return En.makeScale(t,e,i),this.applyMatrix4(En),this}lookAt(t){return fa.lookAt(t),fa.updateMatrix(),this.applyMatrix4(fa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(gs).negate(),this.translate(gs.x,gs.y,gs.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new jt(i,3))}else{for(let i=0,s=e.count;i<s;i++){const r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ss);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const r=e[i];xn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ge.addVectors(this.boundingBox.min,xn.min),this.boundingBox.expandByPoint(Ge),Ge.addVectors(this.boundingBox.max,xn.max),this.boundingBox.expandByPoint(Ge)):(this.boundingBox.expandByPoint(xn.min),this.boundingBox.expandByPoint(xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Dr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){const i=this.boundingSphere.center;if(xn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];er.setFromBufferAttribute(a),this.morphTargetsRelative?(Ge.addVectors(xn.min,er.min),xn.expandByPoint(Ge),Ge.addVectors(xn.max,er.max),xn.expandByPoint(Ge)):(xn.expandByPoint(er.min),xn.expandByPoint(er.max))}xn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Ge.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Ge));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Ge.fromBufferAttribute(a,c),l&&(gs.fromBufferAttribute(t,c),Ge.add(gs)),s=Math.max(s,i.distanceToSquared(Ge))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new an(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let E=0;E<i.count;E++)a[E]=new B,l[E]=new B;const c=new B,u=new B,f=new B,h=new xt,d=new xt,p=new xt,g=new B,v=new B;function m(E,y,M){c.fromBufferAttribute(i,E),u.fromBufferAttribute(i,y),f.fromBufferAttribute(i,M),h.fromBufferAttribute(r,E),d.fromBufferAttribute(r,y),p.fromBufferAttribute(r,M),u.sub(c),f.sub(c),d.sub(h),p.sub(h);const A=1/(d.x*p.y-p.x*d.y);isFinite(A)&&(g.copy(u).multiplyScalar(p.y).addScaledVector(f,-d.y).multiplyScalar(A),v.copy(f).multiplyScalar(d.x).addScaledVector(u,-p.x).multiplyScalar(A),a[E].add(g),a[y].add(g),a[M].add(g),l[E].add(v),l[y].add(v),l[M].add(v))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let E=0,y=S.length;E<y;++E){const M=S[E],A=M.start,z=M.count;for(let D=A,O=A+z;D<O;D+=3)m(t.getX(D+0),t.getX(D+1),t.getX(D+2))}const _=new B,x=new B,R=new B,b=new B;function w(E){R.fromBufferAttribute(s,E),b.copy(R);const y=a[E];_.copy(y),_.sub(R.multiplyScalar(R.dot(y))).normalize(),x.crossVectors(b,y);const A=x.dot(l[E])<0?-1:1;o.setXYZW(E,_.x,_.y,_.z,A)}for(let E=0,y=S.length;E<y;++E){const M=S[E],A=M.start,z=M.count;for(let D=A,O=A+z;D<O;D+=3)w(t.getX(D+0)),w(t.getX(D+1)),w(t.getX(D+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new an(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let h=0,d=i.count;h<d;h++)i.setXYZ(h,0,0,0);const s=new B,r=new B,o=new B,a=new B,l=new B,c=new B,u=new B,f=new B;if(t)for(let h=0,d=t.count;h<d;h+=3){const p=t.getX(h+0),g=t.getX(h+1),v=t.getX(h+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,g),o.fromBufferAttribute(e,v),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),a.fromBufferAttribute(i,p),l.fromBufferAttribute(i,g),c.fromBufferAttribute(i,v),a.add(u),l.add(u),c.add(u),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(v,c.x,c.y,c.z)}else for(let h=0,d=e.count;h<d;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),o.fromBufferAttribute(e,h+2),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ge.fromBufferAttribute(t,e),Ge.normalize(),t.setXYZ(e,Ge.x,Ge.y,Ge.z)}toNonIndexed(){function t(a,l){const c=a.array,u=a.itemSize,f=a.normalized,h=new c.constructor(l.length*u);let d=0,p=0;for(let g=0,v=l.length;g<v;g++){a.isInterleavedBufferAttribute?d=l[g]*a.data.stride+a.offset:d=l[g]*u;for(let m=0;m<u;m++)h[p++]=c[d++]}return new an(h,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Te,i=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,i);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let u=0,f=c.length;u<f;u++){const h=c[u],d=t(h,i);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){const d=c[f];u.push(d.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(e));const s=t.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(e))}const r=t.morphAttributes;for(const c in r){const u=[],f=r[c];for(let h=0,d=f.length;h<d;h++)u.push(f[h].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,u=o.length;c<u;c++){const f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Yc=new me,Hi=new dp,Yr=new Dr,$c=new B,$r=new B,Kr=new B,Zr=new B,da=new B,jr=new B,Kc=new B,Jr=new B;class Le extends Ye{constructor(t=new Te,e=new ko){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){jr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const u=a[l],f=r[l];u!==0&&(da.fromBufferAttribute(f,t),o?jr.addScaledVector(da,u):jr.addScaledVector(da.sub(e),u))}e.add(jr)}return e}raycast(t,e){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Yr.copy(i.boundingSphere),Yr.applyMatrix4(r),Hi.copy(t.ray).recast(t.near),!(Yr.containsPoint(Hi.origin)===!1&&(Hi.intersectSphere(Yr,$c)===null||Hi.origin.distanceToSquared($c)>(t.far-t.near)**2))&&(Yc.copy(r).invert(),Hi.copy(t.ray).applyMatrix4(Yc),!(i.boundingBox!==null&&Hi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Hi)))}_computeIntersections(t,e,i){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,h=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,g=h.length;p<g;p++){const v=h[p],m=o[v.materialIndex],S=Math.max(v.start,d.start),_=Math.min(a.count,Math.min(v.start+v.count,d.start+d.count));for(let x=S,R=_;x<R;x+=3){const b=a.getX(x),w=a.getX(x+1),E=a.getX(x+2);s=Qr(this,m,t,i,c,u,f,b,w,E),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=v.materialIndex,e.push(s))}}else{const p=Math.max(0,d.start),g=Math.min(a.count,d.start+d.count);for(let v=p,m=g;v<m;v+=3){const S=a.getX(v),_=a.getX(v+1),x=a.getX(v+2);s=Qr(this,o,t,i,c,u,f,S,_,x),s&&(s.faceIndex=Math.floor(v/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,g=h.length;p<g;p++){const v=h[p],m=o[v.materialIndex],S=Math.max(v.start,d.start),_=Math.min(l.count,Math.min(v.start+v.count,d.start+d.count));for(let x=S,R=_;x<R;x+=3){const b=x,w=x+1,E=x+2;s=Qr(this,m,t,i,c,u,f,b,w,E),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=v.materialIndex,e.push(s))}}else{const p=Math.max(0,d.start),g=Math.min(l.count,d.start+d.count);for(let v=p,m=g;v<m;v+=3){const S=v,_=v+1,x=v+2;s=Qr(this,o,t,i,c,u,f,S,_,x),s&&(s.faceIndex=Math.floor(v/3),e.push(s))}}}}function Sp(n,t,e,i,s,r,o,a){let l;if(t.side===on?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===Bi,a),l===null)return null;Jr.copy(a),Jr.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(Jr);return c<e.near||c>e.far?null:{distance:c,point:Jr.clone(),object:n}}function Qr(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,$r),n.getVertexPosition(l,Kr),n.getVertexPosition(c,Zr);const u=Sp(n,t,e,i,$r,Kr,Zr,Kc);if(u){const f=new B;Bn.getBarycoord(Kc,$r,Kr,Zr,f),s&&(u.uv=Bn.getInterpolatedAttribute(s,a,l,c,f,new xt)),r&&(u.uv1=Bn.getInterpolatedAttribute(r,a,l,c,f,new xt)),o&&(u.normal=Bn.getInterpolatedAttribute(o,a,l,c,f,new B),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const h={a,b:l,c,normal:new B,materialIndex:0};Bn.getNormal($r,Kr,Zr,h.normal),u.face=h,u.barycoord=f}return u}class bi extends Te{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],u=[],f=[];let h=0,d=0;p("z","y","x",-1,-1,i,e,t,o,r,0),p("z","y","x",1,-1,i,e,-t,o,r,1),p("x","z","y",1,1,t,i,e,s,o,2),p("x","z","y",1,-1,t,i,-e,s,o,3),p("x","y","z",1,-1,t,e,i,s,r,4),p("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new jt(c,3)),this.setAttribute("normal",new jt(u,3)),this.setAttribute("uv",new jt(f,2));function p(g,v,m,S,_,x,R,b,w,E,y){const M=x/w,A=R/E,z=x/2,D=R/2,O=b/2,k=w+1,P=E+1;let U=0,L=0;const q=new B;for(let Z=0;Z<P;Z++){const j=Z*A-D;for(let $=0;$<k;$++){const it=$*M-z;q[g]=it*S,q[v]=j*_,q[m]=O,c.push(q.x,q.y,q.z),q[g]=0,q[v]=0,q[m]=b>0?1:-1,u.push(q.x,q.y,q.z),f.push($/w),f.push(1-Z/E),U+=1}}for(let Z=0;Z<E;Z++)for(let j=0;j<w;j++){const $=h+j+k*Z,it=h+j+k*(Z+1),H=h+(j+1)+k*(Z+1),G=h+(j+1)+k*Z;l.push($,it,G),l.push(it,H,G),L+=6}a.addGroup(d,L,y),d+=L,h+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new bi(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Vs(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function sn(n){const t={};for(let e=0;e<n.length;e++){const i=Vs(n[e]);for(const s in i)t[s]=i[s]}return t}function bp(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function of(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ue.workingColorSpace}const es={clone:Vs,merge:sn};var Ep=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,wp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Fe extends Ks{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ep,this.fragmentShader=wp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Vs(t.uniforms),this.uniformsGroups=bp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class af extends Ye{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new me,this.projectionMatrix=new me,this.projectionMatrixInverse=new me,this.coordinateSystem=gi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Li=new B,Zc=new xt,jc=new xt;class Tn extends af{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=wr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(gr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return wr*2*Math.atan(Math.tan(gr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Li.x,Li.y).multiplyScalar(-t/Li.z),Li.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Li.x,Li.y).multiplyScalar(-t/Li.z)}getViewSize(t,e){return this.getViewBounds(t,Zc,jc),e.subVectors(jc,Zc)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(gr*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const vs=-90,xs=1;class Tp extends Ye{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Tn(vs,xs,t,e);s.layers=this.layers,this.add(s);const r=new Tn(vs,xs,t,e);r.layers=this.layers,this.add(r);const o=new Tn(vs,xs,t,e);o.layers=this.layers,this.add(o);const a=new Tn(vs,xs,t,e);a.layers=this.layers,this.add(a);const l=new Tn(vs,xs,t,e);l.layers=this.layers,this.add(l);const c=new Tn(vs,xs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===gi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Po)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,u]=this.children,f=t.getRenderTarget(),h=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=g,t.setRenderTarget(i,5,s),t.render(e,u),t.setRenderTarget(f,h,d),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}}class lf extends tn{constructor(t,e,i,s,r,o,a,l,c,u){t=t!==void 0?t:[],e=e!==void 0?e:Bs,super(t,e,i,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Ap extends Cn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new lf(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:jn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new bi(5,5,5),r=new Fe({name:"CubemapFromEquirect",uniforms:Vs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:on,blending:xi});r.uniforms.tEquirect.value=e;const o=new Le(s,r),a=e.minFilter;return e.minFilter===ji&&(e.minFilter=jn),new Tp(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}}const pa=new B,Rp=new B,Cp=new ee;class qi{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=pa.subVectors(i,e).cross(Rp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(pa),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||Cp.getNormalMatrix(t),s=this.coplanarPoint(pa).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Vi=new Dr,to=new B;class ic{constructor(t=new qi,e=new qi,i=new qi,s=new qi,r=new qi,o=new qi){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=gi){const i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],u=s[5],f=s[6],h=s[7],d=s[8],p=s[9],g=s[10],v=s[11],m=s[12],S=s[13],_=s[14],x=s[15];if(i[0].setComponents(l-r,h-c,v-d,x-m).normalize(),i[1].setComponents(l+r,h+c,v+d,x+m).normalize(),i[2].setComponents(l+o,h+u,v+p,x+S).normalize(),i[3].setComponents(l-o,h-u,v-p,x-S).normalize(),i[4].setComponents(l-a,h-f,v-g,x-_).normalize(),e===gi)i[5].setComponents(l+a,h+f,v+g,x+_).normalize();else if(e===Po)i[5].setComponents(a,f,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Vi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Vi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Vi)}intersectsSprite(t){return Vi.center.set(0,0,0),Vi.radius=.7071067811865476,Vi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Vi)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(to.x=s.normal.x>0?t.max.x:t.min.x,to.y=s.normal.y>0?t.max.y:t.min.y,to.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(to)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function cf(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Pp(n){const t=new WeakMap;function e(a,l){const c=a.array,u=a.usage,f=c.byteLength,h=n.createBuffer();n.bindBuffer(l,h),n.bufferData(l,c,u),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,l,c){const u=l.array,f=l.updateRanges;if(n.bindBuffer(c,a),f.length===0)n.bufferSubData(c,0,u);else{f.sort((d,p)=>d.start-p.start);let h=0;for(let d=1;d<f.length;d++){const p=f[h],g=f[d];g.start<=p.start+p.count+1?p.count=Math.max(p.count,g.start+g.count-p.start):(++h,f[h]=g)}f.length=h+1;for(let d=0,p=f.length;d<p;d++){const g=f[d];n.bufferSubData(c,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}class Sn extends Te{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,u=l+1,f=t/a,h=e/l,d=[],p=[],g=[],v=[];for(let m=0;m<u;m++){const S=m*h-o;for(let _=0;_<c;_++){const x=_*f-r;p.push(x,-S,0),g.push(0,0,1),v.push(_/a),v.push(1-m/l)}}for(let m=0;m<l;m++)for(let S=0;S<a;S++){const _=S+c*m,x=S+c*(m+1),R=S+1+c*(m+1),b=S+1+c*m;d.push(_,x,b),d.push(x,R,b)}this.setIndex(d),this.setAttribute("position",new jt(p,3)),this.setAttribute("normal",new jt(g,3)),this.setAttribute("uv",new jt(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Sn(t.width,t.height,t.widthSegments,t.heightSegments)}}var Lp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ip=`#ifdef USE_ALPHAHASH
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
#endif`,Dp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Up=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Np=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Fp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Op=`#ifdef USE_AOMAP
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
#endif`,zp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Bp=`#ifdef USE_BATCHING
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
#endif`,kp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Gp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Hp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Vp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Wp=`#ifdef USE_IRIDESCENCE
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
#endif`,Xp=`#ifdef USE_BUMPMAP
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
#endif`,qp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Yp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$p=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Kp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Zp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,jp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Jp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Qp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,tm=`#define PI 3.141592653589793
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
} // validated`,em=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,nm=`vec3 transformedNormal = objectNormal;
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
#endif`,im=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,sm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,rm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,om=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,am="gl_FragColor = linearToOutputTexel( gl_FragColor );",lm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,cm=`#ifdef USE_ENVMAP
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
#endif`,um=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,hm=`#ifdef USE_ENVMAP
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
#endif`,fm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,dm=`#ifdef USE_ENVMAP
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
#endif`,pm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,mm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,gm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,vm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,xm=`#ifdef USE_GRADIENTMAP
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
}`,_m=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Mm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ym=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Sm=`uniform bool receiveShadow;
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
#endif`,bm=`#ifdef USE_ENVMAP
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
#endif`,Em=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,wm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Tm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Am=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Rm=`PhysicalMaterial material;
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
#endif`,Cm=`struct PhysicalMaterial {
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
}`,Pm=`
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
#endif`,Lm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Im=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Dm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Um=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Nm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Om=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,zm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Bm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,km=`#if defined( USE_POINTS_UV )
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
#endif`,Gm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Hm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Vm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Wm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Xm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qm=`#ifdef USE_MORPHTARGETS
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
#endif`,Ym=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$m=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Km=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Zm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Qm=`#ifdef USE_NORMALMAP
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
#endif`,t0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,e0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,n0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,i0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,s0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,r0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,o0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,a0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,l0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,c0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,u0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,h0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,f0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,d0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,p0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,m0=`float getShadowMask() {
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
}`,g0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,v0=`#ifdef USE_SKINNING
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
#endif`,x0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,_0=`#ifdef USE_SKINNING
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
#endif`,M0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,y0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,S0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,b0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,E0=`#ifdef USE_TRANSMISSION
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
#endif`,w0=`#ifdef USE_TRANSMISSION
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
#endif`,T0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,A0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,R0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,C0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const P0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,L0=`uniform sampler2D t2D;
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
}`,I0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,D0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,U0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,N0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,F0=`#include <common>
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
}`,O0=`#if DEPTH_PACKING == 3200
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
}`,z0=`#define DISTANCE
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
}`,B0=`#define DISTANCE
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
}`,k0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,G0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,H0=`uniform float scale;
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
}`,V0=`uniform vec3 diffuse;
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
}`,W0=`#include <common>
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
}`,X0=`uniform vec3 diffuse;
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
}`,q0=`#define LAMBERT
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
}`,Y0=`#define LAMBERT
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
}`,$0=`#define MATCAP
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
}`,K0=`#define MATCAP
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
}`,Z0=`#define NORMAL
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
}`,j0=`#define NORMAL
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
}`,J0=`#define PHONG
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
}`,Q0=`#define PHONG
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
}`,tg=`#define STANDARD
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
}`,eg=`#define STANDARD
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
}`,ng=`#define TOON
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
}`,ig=`#define TOON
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
}`,sg=`uniform float size;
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
}`,rg=`uniform vec3 diffuse;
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
}`,og=`#include <common>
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
}`,ag=`uniform vec3 color;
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
}`,lg=`uniform float rotation;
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
}`,cg=`uniform vec3 diffuse;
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
}`,ie={alphahash_fragment:Lp,alphahash_pars_fragment:Ip,alphamap_fragment:Dp,alphamap_pars_fragment:Up,alphatest_fragment:Np,alphatest_pars_fragment:Fp,aomap_fragment:Op,aomap_pars_fragment:zp,batching_pars_vertex:Bp,batching_vertex:kp,begin_vertex:Gp,beginnormal_vertex:Hp,bsdfs:Vp,iridescence_fragment:Wp,bumpmap_pars_fragment:Xp,clipping_planes_fragment:qp,clipping_planes_pars_fragment:Yp,clipping_planes_pars_vertex:$p,clipping_planes_vertex:Kp,color_fragment:Zp,color_pars_fragment:jp,color_pars_vertex:Jp,color_vertex:Qp,common:tm,cube_uv_reflection_fragment:em,defaultnormal_vertex:nm,displacementmap_pars_vertex:im,displacementmap_vertex:sm,emissivemap_fragment:rm,emissivemap_pars_fragment:om,colorspace_fragment:am,colorspace_pars_fragment:lm,envmap_fragment:cm,envmap_common_pars_fragment:um,envmap_pars_fragment:hm,envmap_pars_vertex:fm,envmap_physical_pars_fragment:bm,envmap_vertex:dm,fog_vertex:pm,fog_pars_vertex:mm,fog_fragment:gm,fog_pars_fragment:vm,gradientmap_pars_fragment:xm,lightmap_pars_fragment:_m,lights_lambert_fragment:Mm,lights_lambert_pars_fragment:ym,lights_pars_begin:Sm,lights_toon_fragment:Em,lights_toon_pars_fragment:wm,lights_phong_fragment:Tm,lights_phong_pars_fragment:Am,lights_physical_fragment:Rm,lights_physical_pars_fragment:Cm,lights_fragment_begin:Pm,lights_fragment_maps:Lm,lights_fragment_end:Im,logdepthbuf_fragment:Dm,logdepthbuf_pars_fragment:Um,logdepthbuf_pars_vertex:Nm,logdepthbuf_vertex:Fm,map_fragment:Om,map_pars_fragment:zm,map_particle_fragment:Bm,map_particle_pars_fragment:km,metalnessmap_fragment:Gm,metalnessmap_pars_fragment:Hm,morphinstance_vertex:Vm,morphcolor_vertex:Wm,morphnormal_vertex:Xm,morphtarget_pars_vertex:qm,morphtarget_vertex:Ym,normal_fragment_begin:$m,normal_fragment_maps:Km,normal_pars_fragment:Zm,normal_pars_vertex:jm,normal_vertex:Jm,normalmap_pars_fragment:Qm,clearcoat_normal_fragment_begin:t0,clearcoat_normal_fragment_maps:e0,clearcoat_pars_fragment:n0,iridescence_pars_fragment:i0,opaque_fragment:s0,packing:r0,premultiplied_alpha_fragment:o0,project_vertex:a0,dithering_fragment:l0,dithering_pars_fragment:c0,roughnessmap_fragment:u0,roughnessmap_pars_fragment:h0,shadowmap_pars_fragment:f0,shadowmap_pars_vertex:d0,shadowmap_vertex:p0,shadowmask_pars_fragment:m0,skinbase_vertex:g0,skinning_pars_vertex:v0,skinning_vertex:x0,skinnormal_vertex:_0,specularmap_fragment:M0,specularmap_pars_fragment:y0,tonemapping_fragment:S0,tonemapping_pars_fragment:b0,transmission_fragment:E0,transmission_pars_fragment:w0,uv_pars_fragment:T0,uv_pars_vertex:A0,uv_vertex:R0,worldpos_vertex:C0,background_vert:P0,background_frag:L0,backgroundCube_vert:I0,backgroundCube_frag:D0,cube_vert:U0,cube_frag:N0,depth_vert:F0,depth_frag:O0,distanceRGBA_vert:z0,distanceRGBA_frag:B0,equirect_vert:k0,equirect_frag:G0,linedashed_vert:H0,linedashed_frag:V0,meshbasic_vert:W0,meshbasic_frag:X0,meshlambert_vert:q0,meshlambert_frag:Y0,meshmatcap_vert:$0,meshmatcap_frag:K0,meshnormal_vert:Z0,meshnormal_frag:j0,meshphong_vert:J0,meshphong_frag:Q0,meshphysical_vert:tg,meshphysical_frag:eg,meshtoon_vert:ng,meshtoon_frag:ig,points_vert:sg,points_frag:rg,shadow_vert:og,shadow_frag:ag,sprite_vert:lg,sprite_frag:cg},It={common:{diffuse:{value:new Bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ee}},envmap:{envMap:{value:null},envMapRotation:{value:new ee},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ee},normalScale:{value:new xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Bt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0},uvTransform:{value:new ee}},sprite:{diffuse:{value:new Bt(16777215)},opacity:{value:1},center:{value:new xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}}},Kn={basic:{uniforms:sn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.fog]),vertexShader:ie.meshbasic_vert,fragmentShader:ie.meshbasic_frag},lambert:{uniforms:sn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new Bt(0)}}]),vertexShader:ie.meshlambert_vert,fragmentShader:ie.meshlambert_frag},phong:{uniforms:sn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new Bt(0)},specular:{value:new Bt(1118481)},shininess:{value:30}}]),vertexShader:ie.meshphong_vert,fragmentShader:ie.meshphong_frag},standard:{uniforms:sn([It.common,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.roughnessmap,It.metalnessmap,It.fog,It.lights,{emissive:{value:new Bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag},toon:{uniforms:sn([It.common,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.gradientmap,It.fog,It.lights,{emissive:{value:new Bt(0)}}]),vertexShader:ie.meshtoon_vert,fragmentShader:ie.meshtoon_frag},matcap:{uniforms:sn([It.common,It.bumpmap,It.normalmap,It.displacementmap,It.fog,{matcap:{value:null}}]),vertexShader:ie.meshmatcap_vert,fragmentShader:ie.meshmatcap_frag},points:{uniforms:sn([It.points,It.fog]),vertexShader:ie.points_vert,fragmentShader:ie.points_frag},dashed:{uniforms:sn([It.common,It.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ie.linedashed_vert,fragmentShader:ie.linedashed_frag},depth:{uniforms:sn([It.common,It.displacementmap]),vertexShader:ie.depth_vert,fragmentShader:ie.depth_frag},normal:{uniforms:sn([It.common,It.bumpmap,It.normalmap,It.displacementmap,{opacity:{value:1}}]),vertexShader:ie.meshnormal_vert,fragmentShader:ie.meshnormal_frag},sprite:{uniforms:sn([It.sprite,It.fog]),vertexShader:ie.sprite_vert,fragmentShader:ie.sprite_frag},background:{uniforms:{uvTransform:{value:new ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ie.background_vert,fragmentShader:ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ee}},vertexShader:ie.backgroundCube_vert,fragmentShader:ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ie.cube_vert,fragmentShader:ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ie.equirect_vert,fragmentShader:ie.equirect_frag},distanceRGBA:{uniforms:sn([It.common,It.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ie.distanceRGBA_vert,fragmentShader:ie.distanceRGBA_frag},shadow:{uniforms:sn([It.lights,It.fog,{color:{value:new Bt(0)},opacity:{value:1}}]),vertexShader:ie.shadow_vert,fragmentShader:ie.shadow_frag}};Kn.physical={uniforms:sn([Kn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ee},clearcoatNormalScale:{value:new xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ee},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ee},sheen:{value:0},sheenColor:{value:new Bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ee},transmissionSamplerSize:{value:new xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ee},attenuationDistance:{value:0},attenuationColor:{value:new Bt(0)},specularColor:{value:new Bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ee},anisotropyVector:{value:new xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ee}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag};const eo={r:0,b:0,g:0},Wi=new ii,ug=new me;function hg(n,t,e,i,s,r,o){const a=new Bt(0);let l=r===!0?0:1,c,u,f=null,h=0,d=null;function p(S){let _=S.isScene===!0?S.background:null;return _&&_.isTexture&&(_=(S.backgroundBlurriness>0?e:t).get(_)),_}function g(S){let _=!1;const x=p(S);x===null?m(a,l):x&&x.isColor&&(m(x,1),_=!0);const R=n.xr.getEnvironmentBlendMode();R==="additive"?i.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(S,_){const x=p(_);x&&(x.isCubeTexture||x.mapping===zo)?(u===void 0&&(u=new Le(new bi(1,1,1),new Fe({name:"BackgroundCubeMaterial",uniforms:Vs(Kn.backgroundCube.uniforms),vertexShader:Kn.backgroundCube.vertexShader,fragmentShader:Kn.backgroundCube.fragmentShader,side:on,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(R,b,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Wi.copy(_.backgroundRotation),Wi.x*=-1,Wi.y*=-1,Wi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Wi.y*=-1,Wi.z*=-1),u.material.uniforms.envMap.value=x,u.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(ug.makeRotationFromEuler(Wi)),u.material.toneMapped=ue.getTransfer(x.colorSpace)!==ve,(f!==x||h!==x.version||d!==n.toneMapping)&&(u.material.needsUpdate=!0,f=x,h=x.version,d=n.toneMapping),u.layers.enableAll(),S.unshift(u,u.geometry,u.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new Le(new Sn(2,2),new Fe({name:"BackgroundMaterial",uniforms:Vs(Kn.background.uniforms),vertexShader:Kn.background.vertexShader,fragmentShader:Kn.background.fragmentShader,side:Bi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=ue.getTransfer(x.colorSpace)!==ve,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(f!==x||h!==x.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,f=x,h=x.version,d=n.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function m(S,_){S.getRGB(eo,of(n)),i.buffers.color.setClear(eo.r,eo.g,eo.b,_,o)}return{getClearColor:function(){return a},setClearColor:function(S,_=1){a.set(S),l=_,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,m(a,l)},render:g,addToRenderList:v}}function fg(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null);let r=s,o=!1;function a(M,A,z,D,O){let k=!1;const P=f(D,z,A);r!==P&&(r=P,c(r.object)),k=d(M,D,z,O),k&&p(M,D,z,O),O!==null&&t.update(O,n.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,x(M,A,z,D),O!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function l(){return n.createVertexArray()}function c(M){return n.bindVertexArray(M)}function u(M){return n.deleteVertexArray(M)}function f(M,A,z){const D=z.wireframe===!0;let O=i[M.id];O===void 0&&(O={},i[M.id]=O);let k=O[A.id];k===void 0&&(k={},O[A.id]=k);let P=k[D];return P===void 0&&(P=h(l()),k[D]=P),P}function h(M){const A=[],z=[],D=[];for(let O=0;O<e;O++)A[O]=0,z[O]=0,D[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:z,attributeDivisors:D,object:M,attributes:{},index:null}}function d(M,A,z,D){const O=r.attributes,k=A.attributes;let P=0;const U=z.getAttributes();for(const L in U)if(U[L].location>=0){const Z=O[L];let j=k[L];if(j===void 0&&(L==="instanceMatrix"&&M.instanceMatrix&&(j=M.instanceMatrix),L==="instanceColor"&&M.instanceColor&&(j=M.instanceColor)),Z===void 0||Z.attribute!==j||j&&Z.data!==j.data)return!0;P++}return r.attributesNum!==P||r.index!==D}function p(M,A,z,D){const O={},k=A.attributes;let P=0;const U=z.getAttributes();for(const L in U)if(U[L].location>=0){let Z=k[L];Z===void 0&&(L==="instanceMatrix"&&M.instanceMatrix&&(Z=M.instanceMatrix),L==="instanceColor"&&M.instanceColor&&(Z=M.instanceColor));const j={};j.attribute=Z,Z&&Z.data&&(j.data=Z.data),O[L]=j,P++}r.attributes=O,r.attributesNum=P,r.index=D}function g(){const M=r.newAttributes;for(let A=0,z=M.length;A<z;A++)M[A]=0}function v(M){m(M,0)}function m(M,A){const z=r.newAttributes,D=r.enabledAttributes,O=r.attributeDivisors;z[M]=1,D[M]===0&&(n.enableVertexAttribArray(M),D[M]=1),O[M]!==A&&(n.vertexAttribDivisor(M,A),O[M]=A)}function S(){const M=r.newAttributes,A=r.enabledAttributes;for(let z=0,D=A.length;z<D;z++)A[z]!==M[z]&&(n.disableVertexAttribArray(z),A[z]=0)}function _(M,A,z,D,O,k,P){P===!0?n.vertexAttribIPointer(M,A,z,O,k):n.vertexAttribPointer(M,A,z,D,O,k)}function x(M,A,z,D){g();const O=D.attributes,k=z.getAttributes(),P=A.defaultAttributeValues;for(const U in k){const L=k[U];if(L.location>=0){let q=O[U];if(q===void 0&&(U==="instanceMatrix"&&M.instanceMatrix&&(q=M.instanceMatrix),U==="instanceColor"&&M.instanceColor&&(q=M.instanceColor)),q!==void 0){const Z=q.normalized,j=q.itemSize,$=t.get(q);if($===void 0)continue;const it=$.buffer,H=$.type,G=$.bytesPerElement,st=H===n.INT||H===n.UNSIGNED_INT||q.gpuType===Kl;if(q.isInterleavedBufferAttribute){const ot=q.data,yt=ot.stride,mt=q.offset;if(ot.isInstancedInterleavedBuffer){for(let _t=0;_t<L.locationSize;_t++)m(L.location+_t,ot.meshPerAttribute);M.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let _t=0;_t<L.locationSize;_t++)v(L.location+_t);n.bindBuffer(n.ARRAY_BUFFER,it);for(let _t=0;_t<L.locationSize;_t++)_(L.location+_t,j/L.locationSize,H,Z,yt*G,(mt+j/L.locationSize*_t)*G,st)}else{if(q.isInstancedBufferAttribute){for(let ot=0;ot<L.locationSize;ot++)m(L.location+ot,q.meshPerAttribute);M.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let ot=0;ot<L.locationSize;ot++)v(L.location+ot);n.bindBuffer(n.ARRAY_BUFFER,it);for(let ot=0;ot<L.locationSize;ot++)_(L.location+ot,j/L.locationSize,H,Z,j*G,j/L.locationSize*ot*G,st)}}else if(P!==void 0){const Z=P[U];if(Z!==void 0)switch(Z.length){case 2:n.vertexAttrib2fv(L.location,Z);break;case 3:n.vertexAttrib3fv(L.location,Z);break;case 4:n.vertexAttrib4fv(L.location,Z);break;default:n.vertexAttrib1fv(L.location,Z)}}}}S()}function R(){E();for(const M in i){const A=i[M];for(const z in A){const D=A[z];for(const O in D)u(D[O].object),delete D[O];delete A[z]}delete i[M]}}function b(M){if(i[M.id]===void 0)return;const A=i[M.id];for(const z in A){const D=A[z];for(const O in D)u(D[O].object),delete D[O];delete A[z]}delete i[M.id]}function w(M){for(const A in i){const z=i[A];if(z[M.id]===void 0)continue;const D=z[M.id];for(const O in D)u(D[O].object),delete D[O];delete z[M.id]}}function E(){y(),o=!0,r!==s&&(r=s,c(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:E,resetDefaultState:y,dispose:R,releaseStatesOfGeometry:b,releaseStatesOfProgram:w,initAttributes:g,enableAttribute:v,disableUnusedAttributes:S}}function dg(n,t,e){let i;function s(c){i=c}function r(c,u){n.drawArrays(i,c,u),e.update(u,i,1)}function o(c,u,f){f!==0&&(n.drawArraysInstanced(i,c,u,f),e.update(u,i,f))}function a(c,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,f);let d=0;for(let p=0;p<f;p++)d+=u[p];e.update(d,i,1)}function l(c,u,f,h){if(f===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<c.length;p++)o(c[p],u[p],h[p]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,u,0,h,0,f);let p=0;for(let g=0;g<f;g++)p+=u[g]*h[g];e.update(p,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function pg(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const w=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(w){return!(w!==Mn&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){const E=w===ti&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==Si&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==Jn&&!E)}function l(w){if(w==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const f=e.logarithmicDepthBuffer===!0,h=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),v=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=p>0,b=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:h,maxTextures:d,maxVertexTextures:p,maxTextureSize:g,maxCubemapSize:v,maxAttributes:m,maxVertexUniforms:S,maxVaryings:_,maxFragmentUniforms:x,vertexTextures:R,maxSamples:b}}function mg(n){const t=this;let e=null,i=0,s=!1,r=!1;const o=new qi,a=new ee,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){const d=f.length!==0||h||i!==0||s;return s=h,i=f.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){e=u(f,h,0)},this.setState=function(f,h,d){const p=f.clippingPlanes,g=f.clipIntersection,v=f.clipShadows,m=n.get(f);if(!s||p===null||p.length===0||r&&!v)r?u(null):c();else{const S=r?0:i,_=S*4;let x=m.clippingState||null;l.value=x,x=u(p,h,_,d);for(let R=0;R!==_;++R)x[R]=e[R];m.clippingState=x,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(f,h,d,p){const g=f!==null?f.length:0;let v=null;if(g!==0){if(v=l.value,p!==!0||v===null){const m=d+g*4,S=h.matrixWorldInverse;a.getNormalMatrix(S),(v===null||v.length<m)&&(v=new Float32Array(m));for(let _=0,x=d;_!==g;++_,x+=4)o.copy(f[_]).applyMatrix4(S,a),o.normal.toArray(v,x),v[x+3]=o.constant}l.value=v,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,v}}function gg(n){let t=new WeakMap;function e(o,a){return a===tl?o.mapping=Bs:a===el&&(o.mapping=ks),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===tl||a===el)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new Ap(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}class sc extends af{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Cs=4,Jc=[.125,.215,.35,.446,.526,.582],Ki=20,ma=new sc,Qc=new Bt;let ga=null,va=0,xa=0,_a=!1;const Yi=(1+Math.sqrt(5))/2,_s=1/Yi,tu=[new B(-Yi,_s,0),new B(Yi,_s,0),new B(-_s,0,Yi),new B(_s,0,Yi),new B(0,Yi,-_s),new B(0,Yi,_s),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)];class Pl{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){ga=this._renderer.getRenderTarget(),va=this._renderer.getActiveCubeFace(),xa=this._renderer.getActiveMipmapLevel(),_a=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=iu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=nu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ga,va,xa),this._renderer.xr.enabled=_a,t.scissorTest=!1,no(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Bs||t.mapping===ks?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ga=this._renderer.getRenderTarget(),va=this._renderer.getActiveCubeFace(),xa=this._renderer.getActiveMipmapLevel(),_a=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:jn,minFilter:jn,generateMipmaps:!1,type:ti,format:Mn,colorSpace:Ys,depthBuffer:!1},s=eu(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=eu(t,e,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=vg(r)),this._blurMaterial=xg(r,t,e)}return s}_compileMaterial(t){const e=new Le(this._lodPlanes[0],t);this._renderer.compile(e,ma)}_sceneToCubeUV(t,e,i,s){const a=new Tn(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,h=u.toneMapping;u.getClearColor(Qc),u.toneMapping=Oi,u.autoClear=!1;const d=new ko({name:"PMREM.Background",side:on,depthWrite:!1,depthTest:!1}),p=new Le(new bi,d);let g=!1;const v=t.background;v?v.isColor&&(d.color.copy(v),t.background=null,g=!0):(d.color.copy(Qc),g=!0);for(let m=0;m<6;m++){const S=m%3;S===0?(a.up.set(0,l[m],0),a.lookAt(c[m],0,0)):S===1?(a.up.set(0,0,l[m]),a.lookAt(0,c[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,c[m]));const _=this._cubeSize;no(s,S*_,m>2?_:0,_,_),u.setRenderTarget(s),g&&u.render(p,a),u.render(t,a)}p.geometry.dispose(),p.material.dispose(),u.toneMapping=h,u.autoClear=f,t.background=v}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===Bs||t.mapping===ks;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=iu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=nu());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new Le(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;no(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,ma)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=tu[(s-r-1)%tu.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,f=new Le(this._lodPlanes[s],c),h=c.uniforms,d=this._sizeLods[i]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Ki-1),g=r/p,v=isFinite(r)?1+Math.floor(u*g):Ki;v>Ki&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${v} samples when the maximum is set to ${Ki}`);const m=[];let S=0;for(let w=0;w<Ki;++w){const E=w/g,y=Math.exp(-E*E/2);m.push(y),w===0?S+=y:w<v&&(S+=2*y)}for(let w=0;w<m.length;w++)m[w]=m[w]/S;h.envMap.value=t.texture,h.samples.value=v,h.weights.value=m,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);const{_lodMax:_}=this;h.dTheta.value=p,h.mipInt.value=_-i;const x=this._sizeLods[s],R=3*x*(s>_-Cs?s-_+Cs:0),b=4*(this._cubeSize-x);no(e,R,b,3*x,2*x),l.setRenderTarget(e),l.render(f,ma)}}function vg(n){const t=[],e=[],i=[];let s=n;const r=n-Cs+1+Jc.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let l=1/a;o>n-Cs?l=Jc[o-n+Cs-1]:o===0&&(l=0),i.push(l);const c=1/(a-2),u=-c,f=1+c,h=[u,u,f,u,f,f,u,u,f,f,u,f],d=6,p=6,g=3,v=2,m=1,S=new Float32Array(g*p*d),_=new Float32Array(v*p*d),x=new Float32Array(m*p*d);for(let b=0;b<d;b++){const w=b%3*2/3-1,E=b>2?0:-1,y=[w,E,0,w+2/3,E,0,w+2/3,E+1,0,w,E,0,w+2/3,E+1,0,w,E+1,0];S.set(y,g*p*b),_.set(h,v*p*b);const M=[b,b,b,b,b,b];x.set(M,m*p*b)}const R=new Te;R.setAttribute("position",new an(S,g)),R.setAttribute("uv",new an(_,v)),R.setAttribute("faceIndex",new an(x,m)),t.push(R),s>Cs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function eu(n,t,e){const i=new Cn(n,t,e);return i.texture.mapping=zo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function no(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function xg(n,t,e){const i=new Float32Array(Ki),s=new B(0,1,0);return new Fe({name:"SphericalGaussianBlur",defines:{n:Ki,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:rc(),fragmentShader:`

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
		`,blending:xi,depthTest:!1,depthWrite:!1})}function nu(){return new Fe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:rc(),fragmentShader:`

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
		`,blending:xi,depthTest:!1,depthWrite:!1})}function iu(){return new Fe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:rc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:xi,depthTest:!1,depthWrite:!1})}function rc(){return`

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
	`}function _g(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===tl||l===el,u=l===Bs||l===ks;if(c||u){let f=t.get(a);const h=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return e===null&&(e=new Pl(n)),f=c?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{const d=a.image;return c&&d&&d.height>0||u&&d&&s(d)?(e===null&&(e=new Pl(n)),f=c?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let l=0;const c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function Mg(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&hr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function yg(n,t,e,i){const s={},r=new WeakMap;function o(f){const h=f.target;h.index!==null&&t.remove(h.index);for(const p in h.attributes)t.remove(h.attributes[p]);for(const p in h.morphAttributes){const g=h.morphAttributes[p];for(let v=0,m=g.length;v<m;v++)t.remove(g[v])}h.removeEventListener("dispose",o),delete s[h.id];const d=r.get(h);d&&(t.remove(d),r.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function a(f,h){return s[h.id]===!0||(h.addEventListener("dispose",o),s[h.id]=!0,e.memory.geometries++),h}function l(f){const h=f.attributes;for(const p in h)t.update(h[p],n.ARRAY_BUFFER);const d=f.morphAttributes;for(const p in d){const g=d[p];for(let v=0,m=g.length;v<m;v++)t.update(g[v],n.ARRAY_BUFFER)}}function c(f){const h=[],d=f.index,p=f.attributes.position;let g=0;if(d!==null){const S=d.array;g=d.version;for(let _=0,x=S.length;_<x;_+=3){const R=S[_+0],b=S[_+1],w=S[_+2];h.push(R,b,b,w,w,R)}}else if(p!==void 0){const S=p.array;g=p.version;for(let _=0,x=S.length/3-1;_<x;_+=3){const R=_+0,b=_+1,w=_+2;h.push(R,b,b,w,w,R)}}else return;const v=new(Jh(h)?rf:sf)(h,1);v.version=g;const m=r.get(f);m&&t.remove(m),r.set(f,v)}function u(f){const h=r.get(f);if(h){const d=f.index;d!==null&&h.version<d.version&&c(f)}else c(f);return r.get(f)}return{get:a,update:l,getWireframeAttribute:u}}function Sg(n,t,e){let i;function s(h){i=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function l(h,d){n.drawElements(i,d,r,h*o),e.update(d,i,1)}function c(h,d,p){p!==0&&(n.drawElementsInstanced(i,d,r,h*o,p),e.update(d,i,p))}function u(h,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,h,0,p);let v=0;for(let m=0;m<p;m++)v+=d[m];e.update(v,i,1)}function f(h,d,p,g){if(p===0)return;const v=t.get("WEBGL_multi_draw");if(v===null)for(let m=0;m<h.length;m++)c(h[m]/o,d[m],g[m]);else{v.multiDrawElementsInstancedWEBGL(i,d,0,r,h,0,g,0,p);let m=0;for(let S=0;S<p;S++)m+=d[S]*g[S];e.update(m,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function bg(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Eg(n,t,e){const i=new WeakMap,s=new Pe;function r(o,a,l){const c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0;let h=i.get(a);if(h===void 0||h.count!==f){let M=function(){E.dispose(),i.delete(a),a.removeEventListener("dispose",M)};var d=M;h!==void 0&&h.texture.dispose();const p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],S=a.morphAttributes.normal||[],_=a.morphAttributes.color||[];let x=0;p===!0&&(x=1),g===!0&&(x=2),v===!0&&(x=3);let R=a.attributes.position.count*x,b=1;R>t.maxTextureSize&&(b=Math.ceil(R/t.maxTextureSize),R=t.maxTextureSize);const w=new Float32Array(R*b*4*f),E=new tf(w,R,b,f);E.type=Jn,E.needsUpdate=!0;const y=x*4;for(let A=0;A<f;A++){const z=m[A],D=S[A],O=_[A],k=R*b*4*A;for(let P=0;P<z.count;P++){const U=P*y;p===!0&&(s.fromBufferAttribute(z,P),w[k+U+0]=s.x,w[k+U+1]=s.y,w[k+U+2]=s.z,w[k+U+3]=0),g===!0&&(s.fromBufferAttribute(D,P),w[k+U+4]=s.x,w[k+U+5]=s.y,w[k+U+6]=s.z,w[k+U+7]=0),v===!0&&(s.fromBufferAttribute(O,P),w[k+U+8]=s.x,w[k+U+9]=s.y,w[k+U+10]=s.z,w[k+U+11]=O.itemSize===4?s.w:1)}}h={count:f,texture:E,size:new xt(R,b)},i.set(a,h),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let p=0;for(let v=0;v<c.length;v++)p+=c[v];const g=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function wg(n,t,e,i){let s=new WeakMap;function r(l){const c=i.render.frame,u=l.geometry,f=t.get(l,u);if(s.get(f)!==c&&(t.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const h=l.skeleton;s.get(h)!==c&&(h.update(),s.set(h,c))}return f}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}class oc extends tn{constructor(t,e,i,s,r,o,a,l,c,u=Us){if(u!==Us&&u!==Hs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===Us&&(i=ts),i===void 0&&u===Hs&&(i=Gs),super(null,s,r,o,a,l,u,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:yn,this.minFilter=l!==void 0?l:yn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const uf=new tn,su=new oc(1,1),hf=new tf,ff=new hp,df=new lf,ru=[],ou=[],au=new Float32Array(16),lu=new Float32Array(9),cu=new Float32Array(4);function Zs(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let r=ru[s];if(r===void 0&&(r=new Float32Array(s),ru[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function ze(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Be(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Go(n,t){let e=ou[t];e===void 0&&(e=new Int32Array(t),ou[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Tg(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Ag(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;n.uniform2fv(this.addr,t),Be(e,t)}}function Rg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ze(e,t))return;n.uniform3fv(this.addr,t),Be(e,t)}}function Cg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;n.uniform4fv(this.addr,t),Be(e,t)}}function Pg(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(ze(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Be(e,t)}else{if(ze(e,i))return;cu.set(i),n.uniformMatrix2fv(this.addr,!1,cu),Be(e,i)}}function Lg(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(ze(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Be(e,t)}else{if(ze(e,i))return;lu.set(i),n.uniformMatrix3fv(this.addr,!1,lu),Be(e,i)}}function Ig(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(ze(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Be(e,t)}else{if(ze(e,i))return;au.set(i),n.uniformMatrix4fv(this.addr,!1,au),Be(e,i)}}function Dg(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Ug(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;n.uniform2iv(this.addr,t),Be(e,t)}}function Ng(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;n.uniform3iv(this.addr,t),Be(e,t)}}function Fg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;n.uniform4iv(this.addr,t),Be(e,t)}}function Og(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function zg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;n.uniform2uiv(this.addr,t),Be(e,t)}}function Bg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;n.uniform3uiv(this.addr,t),Be(e,t)}}function kg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;n.uniform4uiv(this.addr,t),Be(e,t)}}function Gg(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(su.compareFunction=jh,r=su):r=uf,e.setTexture2D(t||r,s)}function Hg(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||ff,s)}function Vg(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||df,s)}function Wg(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||hf,s)}function Xg(n){switch(n){case 5126:return Tg;case 35664:return Ag;case 35665:return Rg;case 35666:return Cg;case 35674:return Pg;case 35675:return Lg;case 35676:return Ig;case 5124:case 35670:return Dg;case 35667:case 35671:return Ug;case 35668:case 35672:return Ng;case 35669:case 35673:return Fg;case 5125:return Og;case 36294:return zg;case 36295:return Bg;case 36296:return kg;case 35678:case 36198:case 36298:case 36306:case 35682:return Gg;case 35679:case 36299:case 36307:return Hg;case 35680:case 36300:case 36308:case 36293:return Vg;case 36289:case 36303:case 36311:case 36292:return Wg}}function qg(n,t){n.uniform1fv(this.addr,t)}function Yg(n,t){const e=Zs(t,this.size,2);n.uniform2fv(this.addr,e)}function $g(n,t){const e=Zs(t,this.size,3);n.uniform3fv(this.addr,e)}function Kg(n,t){const e=Zs(t,this.size,4);n.uniform4fv(this.addr,e)}function Zg(n,t){const e=Zs(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function jg(n,t){const e=Zs(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Jg(n,t){const e=Zs(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Qg(n,t){n.uniform1iv(this.addr,t)}function tv(n,t){n.uniform2iv(this.addr,t)}function ev(n,t){n.uniform3iv(this.addr,t)}function nv(n,t){n.uniform4iv(this.addr,t)}function iv(n,t){n.uniform1uiv(this.addr,t)}function sv(n,t){n.uniform2uiv(this.addr,t)}function rv(n,t){n.uniform3uiv(this.addr,t)}function ov(n,t){n.uniform4uiv(this.addr,t)}function av(n,t,e){const i=this.cache,s=t.length,r=Go(e,s);ze(i,r)||(n.uniform1iv(this.addr,r),Be(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||uf,r[o])}function lv(n,t,e){const i=this.cache,s=t.length,r=Go(e,s);ze(i,r)||(n.uniform1iv(this.addr,r),Be(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||ff,r[o])}function cv(n,t,e){const i=this.cache,s=t.length,r=Go(e,s);ze(i,r)||(n.uniform1iv(this.addr,r),Be(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||df,r[o])}function uv(n,t,e){const i=this.cache,s=t.length,r=Go(e,s);ze(i,r)||(n.uniform1iv(this.addr,r),Be(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||hf,r[o])}function hv(n){switch(n){case 5126:return qg;case 35664:return Yg;case 35665:return $g;case 35666:return Kg;case 35674:return Zg;case 35675:return jg;case 35676:return Jg;case 5124:case 35670:return Qg;case 35667:case 35671:return tv;case 35668:case 35672:return ev;case 35669:case 35673:return nv;case 5125:return iv;case 36294:return sv;case 36295:return rv;case 36296:return ov;case 35678:case 36198:case 36298:case 36306:case 35682:return av;case 35679:case 36299:case 36307:return lv;case 35680:case 36300:case 36308:case 36293:return cv;case 36289:case 36303:case 36311:case 36292:return uv}}class fv{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Xg(e.type)}}class dv{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=hv(e.type)}}class pv{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],i)}}}const Ma=/(\w+)(\])?(\[|\.)?/g;function uu(n,t){n.seq.push(t),n.map[t.id]=t}function mv(n,t,e){const i=n.name,s=i.length;for(Ma.lastIndex=0;;){const r=Ma.exec(i),o=Ma.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){uu(e,c===void 0?new fv(a,n,t):new dv(a,n,t));break}else{let f=e.map[a];f===void 0&&(f=new pv(a),uu(e,f)),e=f}}}class bo{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);mv(r,o,this)}}setValue(t,e,i,s){const r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&i.push(o)}return i}}function hu(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const gv=37297;let vv=0;function xv(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}const fu=new ee;function _v(n){ue._getMatrix(fu,ue.workingColorSpace,n);const t=`mat3( ${fu.elements.map(e=>e.toFixed(4))} )`;switch(ue.getTransfer(n)){case Bo:return[t,"LinearTransferOETF"];case ve:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function du(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+xv(n.getShaderSource(t),o)}else return s}function Mv(n,t){const e=_v(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function yv(n,t){let e;switch(t){case Nh:e="Linear";break;case Fh:e="Reinhard";break;case Oh:e="Cineon";break;case $l:e="ACESFilmic";break;case zh:e="AgX";break;case Bh:e="Neutral";break;case Cd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const io=new B;function Sv(){ue.getLuminanceCoefficients(io);const n=io.x.toFixed(4),t=io.y.toFixed(4),e=io.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function bv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fr).join(`
`)}function Ev(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function wv(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(t,s),o=r.name;let a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function fr(n){return n!==""}function pu(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function mu(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Tv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ll(n){return n.replace(Tv,Rv)}const Av=new Map;function Rv(n,t){let e=ie[t];if(e===void 0){const i=Av.get(t);if(i!==void 0)e=ie[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Ll(e)}const Cv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gu(n){return n.replace(Cv,Pv)}function Pv(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function vu(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function Lv(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Ih?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Dh?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===fi&&(t="SHADOWMAP_TYPE_VSM"),t}function Iv(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Bs:case ks:t="ENVMAP_TYPE_CUBE";break;case zo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Dv(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===ks&&(t="ENVMAP_MODE_REFRACTION"),t}function Uv(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Uh:t="ENVMAP_BLENDING_MULTIPLY";break;case Ad:t="ENVMAP_BLENDING_MIX";break;case Rd:t="ENVMAP_BLENDING_ADD";break}return t}function Nv(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Fv(n,t,e,i){const s=n.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=Lv(e),c=Iv(e),u=Dv(e),f=Uv(e),h=Nv(e),d=bv(e),p=Ev(r),g=s.createProgram();let v,m,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(fr).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(fr).join(`
`),m.length>0&&(m+=`
`)):(v=[vu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fr).join(`
`),m=[vu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Oi?"#define TONE_MAPPING":"",e.toneMapping!==Oi?ie.tonemapping_pars_fragment:"",e.toneMapping!==Oi?yv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ie.colorspace_pars_fragment,Mv("linearToOutputTexel",e.outputColorSpace),Sv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(fr).join(`
`)),o=Ll(o),o=pu(o,e),o=mu(o,e),a=Ll(a),a=pu(a,e),a=mu(a,e),o=gu(o),a=gu(a),e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",e.glslVersion===Pc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Pc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const _=S+v+o,x=S+m+a,R=hu(s,s.VERTEX_SHADER,_),b=hu(s,s.FRAGMENT_SHADER,x);s.attachShader(g,R),s.attachShader(g,b),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function w(A){if(n.debug.checkShaderErrors){const z=s.getProgramInfoLog(g).trim(),D=s.getShaderInfoLog(R).trim(),O=s.getShaderInfoLog(b).trim();let k=!0,P=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(k=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,R,b);else{const U=du(s,R,"vertex"),L=du(s,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+z+`
`+U+`
`+L)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(D===""||O==="")&&(P=!1);P&&(A.diagnostics={runnable:k,programLog:z,vertexShader:{log:D,prefix:v},fragmentShader:{log:O,prefix:m}})}s.deleteShader(R),s.deleteShader(b),E=new bo(s,g),y=wv(s,g)}let E;this.getUniforms=function(){return E===void 0&&w(this),E};let y;this.getAttributes=function(){return y===void 0&&w(this),y};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(g,gv)),M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=vv++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=R,this.fragmentShader=b,this}let Ov=0;class zv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new Bv(t),e.set(t,i)),i}}class Bv{constructor(t){this.id=Ov++,this.code=t,this.usedTimes=0}}function kv(n,t,e,i,s,r,o){const a=new ef,l=new zv,c=new Set,u=[],f=s.logarithmicDepthBuffer,h=s.vertexTextures;let d=s.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(y){return c.add(y),y===0?"uv":`uv${y}`}function v(y,M,A,z,D){const O=z.fog,k=D.geometry,P=y.isMeshStandardMaterial?z.environment:null,U=(y.isMeshStandardMaterial?e:t).get(y.envMap||P),L=U&&U.mapping===zo?U.image.height:null,q=p[y.type];y.precision!==null&&(d=s.getMaxPrecision(y.precision),d!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",d,"instead."));const Z=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,j=Z!==void 0?Z.length:0;let $=0;k.morphAttributes.position!==void 0&&($=1),k.morphAttributes.normal!==void 0&&($=2),k.morphAttributes.color!==void 0&&($=3);let it,H,G,st;if(q){const ht=Kn[q];it=ht.vertexShader,H=ht.fragmentShader}else it=y.vertexShader,H=y.fragmentShader,l.update(y),G=l.getVertexShaderID(y),st=l.getFragmentShaderID(y);const ot=n.getRenderTarget(),yt=n.state.buffers.depth.getReversed(),mt=D.isInstancedMesh===!0,_t=D.isBatchedMesh===!0,Ot=!!y.map,nt=!!y.matcap,ut=!!U,N=!!y.aoMap,Tt=!!y.lightMap,dt=!!y.bumpMap,At=!!y.normalMap,St=!!y.displacementMap,Gt=!!y.emissiveMap,Nt=!!y.metalnessMap,I=!!y.roughnessMap,T=y.anisotropy>0,J=y.clearcoat>0,rt=y.dispersion>0,lt=y.iridescence>0,at=y.sheen>0,kt=y.transmission>0,bt=T&&!!y.anisotropyMap,Ut=J&&!!y.clearcoatMap,Jt=J&&!!y.clearcoatNormalMap,gt=J&&!!y.clearcoatRoughnessMap,zt=lt&&!!y.iridescenceMap,Yt=lt&&!!y.iridescenceThicknessMap,$t=at&&!!y.sheenColorMap,Ft=at&&!!y.sheenRoughnessMap,se=!!y.specularMap,Zt=!!y.specularColorMap,he=!!y.specularIntensityMap,V=kt&&!!y.transmissionMap,Et=kt&&!!y.thicknessMap,F=!!y.gradientMap,W=!!y.alphaMap,ct=y.alphaTest>0,pt=!!y.alphaHash,Ct=!!y.extensions;let Pt=Oi;y.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(Pt=n.toneMapping);const Kt={shaderID:q,shaderType:y.type,shaderName:y.name,vertexShader:it,fragmentShader:H,defines:y.defines,customVertexShaderID:G,customFragmentShaderID:st,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:d,batching:_t,batchingColor:_t&&D._colorsTexture!==null,instancing:mt,instancingColor:mt&&D.instanceColor!==null,instancingMorph:mt&&D.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:ot===null?n.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:Ys,alphaToCoverage:!!y.alphaToCoverage,map:Ot,matcap:nt,envMap:ut,envMapMode:ut&&U.mapping,envMapCubeUVHeight:L,aoMap:N,lightMap:Tt,bumpMap:dt,normalMap:At,displacementMap:h&&St,emissiveMap:Gt,normalMapObjectSpace:At&&y.normalMapType===Dd,normalMapTangentSpace:At&&y.normalMapType===Zh,metalnessMap:Nt,roughnessMap:I,anisotropy:T,anisotropyMap:bt,clearcoat:J,clearcoatMap:Ut,clearcoatNormalMap:Jt,clearcoatRoughnessMap:gt,dispersion:rt,iridescence:lt,iridescenceMap:zt,iridescenceThicknessMap:Yt,sheen:at,sheenColorMap:$t,sheenRoughnessMap:Ft,specularMap:se,specularColorMap:Zt,specularIntensityMap:he,transmission:kt,transmissionMap:V,thicknessMap:Et,gradientMap:F,opaque:y.transparent===!1&&y.blending===Ds&&y.alphaToCoverage===!1,alphaMap:W,alphaTest:ct,alphaHash:pt,combine:y.combine,mapUv:Ot&&g(y.map.channel),aoMapUv:N&&g(y.aoMap.channel),lightMapUv:Tt&&g(y.lightMap.channel),bumpMapUv:dt&&g(y.bumpMap.channel),normalMapUv:At&&g(y.normalMap.channel),displacementMapUv:St&&g(y.displacementMap.channel),emissiveMapUv:Gt&&g(y.emissiveMap.channel),metalnessMapUv:Nt&&g(y.metalnessMap.channel),roughnessMapUv:I&&g(y.roughnessMap.channel),anisotropyMapUv:bt&&g(y.anisotropyMap.channel),clearcoatMapUv:Ut&&g(y.clearcoatMap.channel),clearcoatNormalMapUv:Jt&&g(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:gt&&g(y.clearcoatRoughnessMap.channel),iridescenceMapUv:zt&&g(y.iridescenceMap.channel),iridescenceThicknessMapUv:Yt&&g(y.iridescenceThicknessMap.channel),sheenColorMapUv:$t&&g(y.sheenColorMap.channel),sheenRoughnessMapUv:Ft&&g(y.sheenRoughnessMap.channel),specularMapUv:se&&g(y.specularMap.channel),specularColorMapUv:Zt&&g(y.specularColorMap.channel),specularIntensityMapUv:he&&g(y.specularIntensityMap.channel),transmissionMapUv:V&&g(y.transmissionMap.channel),thicknessMapUv:Et&&g(y.thicknessMap.channel),alphaMapUv:W&&g(y.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(At||T),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!k.attributes.uv&&(Ot||W),fog:!!O,useFog:y.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:yt,skinning:D.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:$,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&A.length>0,shadowMapType:n.shadowMap.type,toneMapping:Pt,decodeVideoTexture:Ot&&y.map.isVideoTexture===!0&&ue.getTransfer(y.map.colorSpace)===ve,decodeVideoTextureEmissive:Gt&&y.emissiveMap.isVideoTexture===!0&&ue.getTransfer(y.emissiveMap.colorSpace)===ve,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===pn,flipSided:y.side===on,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Ct&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ct&&y.extensions.multiDraw===!0||_t)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Kt.vertexUv1s=c.has(1),Kt.vertexUv2s=c.has(2),Kt.vertexUv3s=c.has(3),c.clear(),Kt}function m(y){const M=[];if(y.shaderID?M.push(y.shaderID):(M.push(y.customVertexShaderID),M.push(y.customFragmentShaderID)),y.defines!==void 0)for(const A in y.defines)M.push(A),M.push(y.defines[A]);return y.isRawShaderMaterial===!1&&(S(M,y),_(M,y),M.push(n.outputColorSpace)),M.push(y.customProgramCacheKey),M.join()}function S(y,M){y.push(M.precision),y.push(M.outputColorSpace),y.push(M.envMapMode),y.push(M.envMapCubeUVHeight),y.push(M.mapUv),y.push(M.alphaMapUv),y.push(M.lightMapUv),y.push(M.aoMapUv),y.push(M.bumpMapUv),y.push(M.normalMapUv),y.push(M.displacementMapUv),y.push(M.emissiveMapUv),y.push(M.metalnessMapUv),y.push(M.roughnessMapUv),y.push(M.anisotropyMapUv),y.push(M.clearcoatMapUv),y.push(M.clearcoatNormalMapUv),y.push(M.clearcoatRoughnessMapUv),y.push(M.iridescenceMapUv),y.push(M.iridescenceThicknessMapUv),y.push(M.sheenColorMapUv),y.push(M.sheenRoughnessMapUv),y.push(M.specularMapUv),y.push(M.specularColorMapUv),y.push(M.specularIntensityMapUv),y.push(M.transmissionMapUv),y.push(M.thicknessMapUv),y.push(M.combine),y.push(M.fogExp2),y.push(M.sizeAttenuation),y.push(M.morphTargetsCount),y.push(M.morphAttributeCount),y.push(M.numDirLights),y.push(M.numPointLights),y.push(M.numSpotLights),y.push(M.numSpotLightMaps),y.push(M.numHemiLights),y.push(M.numRectAreaLights),y.push(M.numDirLightShadows),y.push(M.numPointLightShadows),y.push(M.numSpotLightShadows),y.push(M.numSpotLightShadowsWithMaps),y.push(M.numLightProbes),y.push(M.shadowMapType),y.push(M.toneMapping),y.push(M.numClippingPlanes),y.push(M.numClipIntersection),y.push(M.depthPacking)}function _(y,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),y.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),y.push(a.mask)}function x(y){const M=p[y.type];let A;if(M){const z=Kn[M];A=es.clone(z.uniforms)}else A=y.uniforms;return A}function R(y,M){let A;for(let z=0,D=u.length;z<D;z++){const O=u[z];if(O.cacheKey===M){A=O,++A.usedTimes;break}}return A===void 0&&(A=new Fv(n,M,y,r),u.push(A)),A}function b(y){if(--y.usedTimes===0){const M=u.indexOf(y);u[M]=u[u.length-1],u.pop(),y.destroy()}}function w(y){l.remove(y)}function E(){l.dispose()}return{getParameters:v,getProgramCacheKey:m,getUniforms:x,acquireProgram:R,releaseProgram:b,releaseShaderCache:w,programs:u,dispose:E}}function Gv(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Hv(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function xu(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function _u(){const n=[];let t=0;const e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(f,h,d,p,g,v){let m=n[t];return m===void 0?(m={id:f.id,object:f,geometry:h,material:d,groupOrder:p,renderOrder:f.renderOrder,z:g,group:v},n[t]=m):(m.id=f.id,m.object=f,m.geometry=h,m.material=d,m.groupOrder=p,m.renderOrder=f.renderOrder,m.z=g,m.group=v),t++,m}function a(f,h,d,p,g,v){const m=o(f,h,d,p,g,v);d.transmission>0?i.push(m):d.transparent===!0?s.push(m):e.push(m)}function l(f,h,d,p,g,v){const m=o(f,h,d,p,g,v);d.transmission>0?i.unshift(m):d.transparent===!0?s.unshift(m):e.unshift(m)}function c(f,h){e.length>1&&e.sort(f||Hv),i.length>1&&i.sort(h||xu),s.length>1&&s.sort(h||xu)}function u(){for(let f=t,h=n.length;f<h;f++){const d=n[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function Vv(){let n=new WeakMap;function t(i,s){const r=n.get(i);let o;return r===void 0?(o=new _u,n.set(i,[o])):s>=r.length?(o=new _u,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function Wv(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new B,color:new Bt};break;case"SpotLight":e={position:new B,direction:new B,color:new Bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new Bt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new Bt,groundColor:new Bt};break;case"RectAreaLight":e={color:new Bt,position:new B,halfWidth:new B,halfHeight:new B};break}return n[t.id]=e,e}}}function Xv(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let qv=0;function Yv(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function $v(n){const t=new Wv,e=Xv(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new B);const s=new B,r=new me,o=new me;function a(c){let u=0,f=0,h=0;for(let y=0;y<9;y++)i.probe[y].set(0,0,0);let d=0,p=0,g=0,v=0,m=0,S=0,_=0,x=0,R=0,b=0,w=0;c.sort(Yv);for(let y=0,M=c.length;y<M;y++){const A=c[y],z=A.color,D=A.intensity,O=A.distance,k=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)u+=z.r*D,f+=z.g*D,h+=z.b*D;else if(A.isLightProbe){for(let P=0;P<9;P++)i.probe[P].addScaledVector(A.sh.coefficients[P],D);w++}else if(A.isDirectionalLight){const P=t.get(A);if(P.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){const U=A.shadow,L=e.get(A);L.shadowIntensity=U.intensity,L.shadowBias=U.bias,L.shadowNormalBias=U.normalBias,L.shadowRadius=U.radius,L.shadowMapSize=U.mapSize,i.directionalShadow[d]=L,i.directionalShadowMap[d]=k,i.directionalShadowMatrix[d]=A.shadow.matrix,S++}i.directional[d]=P,d++}else if(A.isSpotLight){const P=t.get(A);P.position.setFromMatrixPosition(A.matrixWorld),P.color.copy(z).multiplyScalar(D),P.distance=O,P.coneCos=Math.cos(A.angle),P.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),P.decay=A.decay,i.spot[g]=P;const U=A.shadow;if(A.map&&(i.spotLightMap[R]=A.map,R++,U.updateMatrices(A),A.castShadow&&b++),i.spotLightMatrix[g]=U.matrix,A.castShadow){const L=e.get(A);L.shadowIntensity=U.intensity,L.shadowBias=U.bias,L.shadowNormalBias=U.normalBias,L.shadowRadius=U.radius,L.shadowMapSize=U.mapSize,i.spotShadow[g]=L,i.spotShadowMap[g]=k,x++}g++}else if(A.isRectAreaLight){const P=t.get(A);P.color.copy(z).multiplyScalar(D),P.halfWidth.set(A.width*.5,0,0),P.halfHeight.set(0,A.height*.5,0),i.rectArea[v]=P,v++}else if(A.isPointLight){const P=t.get(A);if(P.color.copy(A.color).multiplyScalar(A.intensity),P.distance=A.distance,P.decay=A.decay,A.castShadow){const U=A.shadow,L=e.get(A);L.shadowIntensity=U.intensity,L.shadowBias=U.bias,L.shadowNormalBias=U.normalBias,L.shadowRadius=U.radius,L.shadowMapSize=U.mapSize,L.shadowCameraNear=U.camera.near,L.shadowCameraFar=U.camera.far,i.pointShadow[p]=L,i.pointShadowMap[p]=k,i.pointShadowMatrix[p]=A.shadow.matrix,_++}i.point[p]=P,p++}else if(A.isHemisphereLight){const P=t.get(A);P.skyColor.copy(A.color).multiplyScalar(D),P.groundColor.copy(A.groundColor).multiplyScalar(D),i.hemi[m]=P,m++}}v>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=It.LTC_FLOAT_1,i.rectAreaLTC2=It.LTC_FLOAT_2):(i.rectAreaLTC1=It.LTC_HALF_1,i.rectAreaLTC2=It.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=h;const E=i.hash;(E.directionalLength!==d||E.pointLength!==p||E.spotLength!==g||E.rectAreaLength!==v||E.hemiLength!==m||E.numDirectionalShadows!==S||E.numPointShadows!==_||E.numSpotShadows!==x||E.numSpotMaps!==R||E.numLightProbes!==w)&&(i.directional.length=d,i.spot.length=g,i.rectArea.length=v,i.point.length=p,i.hemi.length=m,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=S,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=x+R-b,i.spotLightMap.length=R,i.numSpotLightShadowsWithMaps=b,i.numLightProbes=w,E.directionalLength=d,E.pointLength=p,E.spotLength=g,E.rectAreaLength=v,E.hemiLength=m,E.numDirectionalShadows=S,E.numPointShadows=_,E.numSpotShadows=x,E.numSpotMaps=R,E.numLightProbes=w,i.version=qv++)}function l(c,u){let f=0,h=0,d=0,p=0,g=0;const v=u.matrixWorldInverse;for(let m=0,S=c.length;m<S;m++){const _=c[m];if(_.isDirectionalLight){const x=i.directional[f];x.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(v),f++}else if(_.isSpotLight){const x=i.spot[d];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(v),x.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(v),d++}else if(_.isRectAreaLight){const x=i.rectArea[p];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(v),o.identity(),r.copy(_.matrixWorld),r.premultiply(v),o.extractRotation(r),x.halfWidth.set(_.width*.5,0,0),x.halfHeight.set(0,_.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),p++}else if(_.isPointLight){const x=i.point[h];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(v),h++}else if(_.isHemisphereLight){const x=i.hemi[g];x.direction.setFromMatrixPosition(_.matrixWorld),x.direction.transformDirection(v),g++}}}return{setup:a,setupView:l,state:i}}function Mu(n){const t=new $v(n),e=[],i=[];function s(u){c.camera=u,e.length=0,i.length=0}function r(u){e.push(u)}function o(u){i.push(u)}function a(){t.setup(e)}function l(u){t.setupView(e,u)}const c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Kv(n){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new Mu(n),t.set(s,[a])):r>=o.length?(a=new Mu(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}class Zv extends Ks{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Ld,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class jv extends Ks{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Jv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Qv=`uniform sampler2D shadow_pass;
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
}`;function tx(n,t,e){let i=new ic;const s=new xt,r=new xt,o=new Pe,a=new Zv({depthPacking:Id}),l=new jv,c={},u=e.maxTextureSize,f={[Bi]:on,[on]:Bi,[pn]:pn},h=new Fe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xt},radius:{value:4}},vertexShader:Jv,fragmentShader:Qv}),d=h.clone();d.defines.HORIZONTAL_PASS=1;const p=new Te;p.setAttribute("position",new an(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new Le(p,h),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ih;let m=this.type;this.render=function(b,w,E){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||b.length===0)return;const y=n.getRenderTarget(),M=n.getActiveCubeFace(),A=n.getActiveMipmapLevel(),z=n.state;z.setBlending(xi),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);const D=m!==fi&&this.type===fi,O=m===fi&&this.type!==fi;for(let k=0,P=b.length;k<P;k++){const U=b[k],L=U.shadow;if(L===void 0){console.warn("THREE.WebGLShadowMap:",U,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;s.copy(L.mapSize);const q=L.getFrameExtents();if(s.multiply(q),r.copy(L.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/q.x),s.x=r.x*q.x,L.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/q.y),s.y=r.y*q.y,L.mapSize.y=r.y)),L.map===null||D===!0||O===!0){const j=this.type!==fi?{minFilter:yn,magFilter:yn}:{};L.map!==null&&L.map.dispose(),L.map=new Cn(s.x,s.y,j),L.map.texture.name=U.name+".shadowMap",L.camera.updateProjectionMatrix()}n.setRenderTarget(L.map),n.clear();const Z=L.getViewportCount();for(let j=0;j<Z;j++){const $=L.getViewport(j);o.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),z.viewport(o),L.updateMatrices(U,j),i=L.getFrustum(),x(w,E,L.camera,U,this.type)}L.isPointLightShadow!==!0&&this.type===fi&&S(L,E),L.needsUpdate=!1}m=this.type,v.needsUpdate=!1,n.setRenderTarget(y,M,A)};function S(b,w){const E=t.update(g);h.defines.VSM_SAMPLES!==b.blurSamples&&(h.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Cn(s.x,s.y)),h.uniforms.shadow_pass.value=b.map.texture,h.uniforms.resolution.value=b.mapSize,h.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(w,null,E,h,g,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(w,null,E,d,g,null)}function _(b,w,E,y){let M=null;const A=E.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(A!==void 0)M=A;else if(M=E.isPointLight===!0?l:a,n.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){const z=M.uuid,D=w.uuid;let O=c[z];O===void 0&&(O={},c[z]=O);let k=O[D];k===void 0&&(k=M.clone(),O[D]=k,w.addEventListener("dispose",R)),M=k}if(M.visible=w.visible,M.wireframe=w.wireframe,y===fi?M.side=w.shadowSide!==null?w.shadowSide:w.side:M.side=w.shadowSide!==null?w.shadowSide:f[w.side],M.alphaMap=w.alphaMap,M.alphaTest=w.alphaTest,M.map=w.map,M.clipShadows=w.clipShadows,M.clippingPlanes=w.clippingPlanes,M.clipIntersection=w.clipIntersection,M.displacementMap=w.displacementMap,M.displacementScale=w.displacementScale,M.displacementBias=w.displacementBias,M.wireframeLinewidth=w.wireframeLinewidth,M.linewidth=w.linewidth,E.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const z=n.properties.get(M);z.light=E}return M}function x(b,w,E,y,M){if(b.visible===!1)return;if(b.layers.test(w.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&M===fi)&&(!b.frustumCulled||i.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,b.matrixWorld);const D=t.update(b),O=b.material;if(Array.isArray(O)){const k=D.groups;for(let P=0,U=k.length;P<U;P++){const L=k[P],q=O[L.materialIndex];if(q&&q.visible){const Z=_(b,q,y,M);b.onBeforeShadow(n,b,w,E,D,Z,L),n.renderBufferDirect(E,null,D,Z,b,L),b.onAfterShadow(n,b,w,E,D,Z,L)}}}else if(O.visible){const k=_(b,O,y,M);b.onBeforeShadow(n,b,w,E,D,k,null),n.renderBufferDirect(E,null,D,k,b,null),b.onAfterShadow(n,b,w,E,D,k,null)}}const z=b.children;for(let D=0,O=z.length;D<O;D++)x(z[D],w,E,y,M)}function R(b){b.target.removeEventListener("dispose",R);for(const E in c){const y=c[E],M=b.target.uuid;M in y&&(y[M].dispose(),delete y[M])}}}const ex={[Ya]:$a,[Ka]:Ja,[Za]:Qa,[zs]:ja,[$a]:Ya,[Ja]:Ka,[Qa]:Za,[ja]:zs};function nx(n,t){function e(){let V=!1;const Et=new Pe;let F=null;const W=new Pe(0,0,0,0);return{setMask:function(ct){F!==ct&&!V&&(n.colorMask(ct,ct,ct,ct),F=ct)},setLocked:function(ct){V=ct},setClear:function(ct,pt,Ct,Pt,Kt){Kt===!0&&(ct*=Pt,pt*=Pt,Ct*=Pt),Et.set(ct,pt,Ct,Pt),W.equals(Et)===!1&&(n.clearColor(ct,pt,Ct,Pt),W.copy(Et))},reset:function(){V=!1,F=null,W.set(-1,0,0,0)}}}function i(){let V=!1,Et=!1,F=null,W=null,ct=null;return{setReversed:function(pt){if(Et!==pt){const Ct=t.get("EXT_clip_control");Et?Ct.clipControlEXT(Ct.LOWER_LEFT_EXT,Ct.ZERO_TO_ONE_EXT):Ct.clipControlEXT(Ct.LOWER_LEFT_EXT,Ct.NEGATIVE_ONE_TO_ONE_EXT);const Pt=ct;ct=null,this.setClear(Pt)}Et=pt},getReversed:function(){return Et},setTest:function(pt){pt?ot(n.DEPTH_TEST):yt(n.DEPTH_TEST)},setMask:function(pt){F!==pt&&!V&&(n.depthMask(pt),F=pt)},setFunc:function(pt){if(Et&&(pt=ex[pt]),W!==pt){switch(pt){case Ya:n.depthFunc(n.NEVER);break;case $a:n.depthFunc(n.ALWAYS);break;case Ka:n.depthFunc(n.LESS);break;case zs:n.depthFunc(n.LEQUAL);break;case Za:n.depthFunc(n.EQUAL);break;case ja:n.depthFunc(n.GEQUAL);break;case Ja:n.depthFunc(n.GREATER);break;case Qa:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}W=pt}},setLocked:function(pt){V=pt},setClear:function(pt){ct!==pt&&(Et&&(pt=1-pt),n.clearDepth(pt),ct=pt)},reset:function(){V=!1,F=null,W=null,ct=null,Et=!1}}}function s(){let V=!1,Et=null,F=null,W=null,ct=null,pt=null,Ct=null,Pt=null,Kt=null;return{setTest:function(ht){V||(ht?ot(n.STENCIL_TEST):yt(n.STENCIL_TEST))},setMask:function(ht){Et!==ht&&!V&&(n.stencilMask(ht),Et=ht)},setFunc:function(ht,Vt,ne){(F!==ht||W!==Vt||ct!==ne)&&(n.stencilFunc(ht,Vt,ne),F=ht,W=Vt,ct=ne)},setOp:function(ht,Vt,ne){(pt!==ht||Ct!==Vt||Pt!==ne)&&(n.stencilOp(ht,Vt,ne),pt=ht,Ct=Vt,Pt=ne)},setLocked:function(ht){V=ht},setClear:function(ht){Kt!==ht&&(n.clearStencil(ht),Kt=ht)},reset:function(){V=!1,Et=null,F=null,W=null,ct=null,pt=null,Ct=null,Pt=null,Kt=null}}}const r=new e,o=new i,a=new s,l=new WeakMap,c=new WeakMap;let u={},f={},h=new WeakMap,d=[],p=null,g=!1,v=null,m=null,S=null,_=null,x=null,R=null,b=null,w=new Bt(0,0,0),E=0,y=!1,M=null,A=null,z=null,D=null,O=null;const k=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let P=!1,U=0;const L=n.getParameter(n.VERSION);L.indexOf("WebGL")!==-1?(U=parseFloat(/^WebGL (\d)/.exec(L)[1]),P=U>=1):L.indexOf("OpenGL ES")!==-1&&(U=parseFloat(/^OpenGL ES (\d)/.exec(L)[1]),P=U>=2);let q=null,Z={};const j=n.getParameter(n.SCISSOR_BOX),$=n.getParameter(n.VIEWPORT),it=new Pe().fromArray(j),H=new Pe().fromArray($);function G(V,Et,F,W){const ct=new Uint8Array(4),pt=n.createTexture();n.bindTexture(V,pt),n.texParameteri(V,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(V,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ct=0;Ct<F;Ct++)V===n.TEXTURE_3D||V===n.TEXTURE_2D_ARRAY?n.texImage3D(Et,0,n.RGBA,1,1,W,0,n.RGBA,n.UNSIGNED_BYTE,ct):n.texImage2D(Et+Ct,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ct);return pt}const st={};st[n.TEXTURE_2D]=G(n.TEXTURE_2D,n.TEXTURE_2D,1),st[n.TEXTURE_CUBE_MAP]=G(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),st[n.TEXTURE_2D_ARRAY]=G(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),st[n.TEXTURE_3D]=G(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ot(n.DEPTH_TEST),o.setFunc(zs),dt(!1),At(wc),ot(n.CULL_FACE),N(xi);function ot(V){u[V]!==!0&&(n.enable(V),u[V]=!0)}function yt(V){u[V]!==!1&&(n.disable(V),u[V]=!1)}function mt(V,Et){return f[V]!==Et?(n.bindFramebuffer(V,Et),f[V]=Et,V===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=Et),V===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=Et),!0):!1}function _t(V,Et){let F=d,W=!1;if(V){F=h.get(Et),F===void 0&&(F=[],h.set(Et,F));const ct=V.textures;if(F.length!==ct.length||F[0]!==n.COLOR_ATTACHMENT0){for(let pt=0,Ct=ct.length;pt<Ct;pt++)F[pt]=n.COLOR_ATTACHMENT0+pt;F.length=ct.length,W=!0}}else F[0]!==n.BACK&&(F[0]=n.BACK,W=!0);W&&n.drawBuffers(F)}function Ot(V){return p!==V?(n.useProgram(V),p=V,!0):!1}const nt={[$i]:n.FUNC_ADD,[ud]:n.FUNC_SUBTRACT,[hd]:n.FUNC_REVERSE_SUBTRACT};nt[fd]=n.MIN,nt[dd]=n.MAX;const ut={[pd]:n.ZERO,[md]:n.ONE,[gd]:n.SRC_COLOR,[Xa]:n.SRC_ALPHA,[Sd]:n.SRC_ALPHA_SATURATE,[Md]:n.DST_COLOR,[xd]:n.DST_ALPHA,[vd]:n.ONE_MINUS_SRC_COLOR,[qa]:n.ONE_MINUS_SRC_ALPHA,[yd]:n.ONE_MINUS_DST_COLOR,[_d]:n.ONE_MINUS_DST_ALPHA,[bd]:n.CONSTANT_COLOR,[Ed]:n.ONE_MINUS_CONSTANT_COLOR,[wd]:n.CONSTANT_ALPHA,[Td]:n.ONE_MINUS_CONSTANT_ALPHA};function N(V,Et,F,W,ct,pt,Ct,Pt,Kt,ht){if(V===xi){g===!0&&(yt(n.BLEND),g=!1);return}if(g===!1&&(ot(n.BLEND),g=!0),V!==cd){if(V!==v||ht!==y){if((m!==$i||x!==$i)&&(n.blendEquation(n.FUNC_ADD),m=$i,x=$i),ht)switch(V){case Ds:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Co:n.blendFunc(n.ONE,n.ONE);break;case Tc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ac:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case Ds:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Co:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Tc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ac:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}S=null,_=null,R=null,b=null,w.set(0,0,0),E=0,v=V,y=ht}return}ct=ct||Et,pt=pt||F,Ct=Ct||W,(Et!==m||ct!==x)&&(n.blendEquationSeparate(nt[Et],nt[ct]),m=Et,x=ct),(F!==S||W!==_||pt!==R||Ct!==b)&&(n.blendFuncSeparate(ut[F],ut[W],ut[pt],ut[Ct]),S=F,_=W,R=pt,b=Ct),(Pt.equals(w)===!1||Kt!==E)&&(n.blendColor(Pt.r,Pt.g,Pt.b,Kt),w.copy(Pt),E=Kt),v=V,y=!1}function Tt(V,Et){V.side===pn?yt(n.CULL_FACE):ot(n.CULL_FACE);let F=V.side===on;Et&&(F=!F),dt(F),V.blending===Ds&&V.transparent===!1?N(xi):N(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),o.setFunc(V.depthFunc),o.setTest(V.depthTest),o.setMask(V.depthWrite),r.setMask(V.colorWrite);const W=V.stencilWrite;a.setTest(W),W&&(a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),Gt(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?ot(n.SAMPLE_ALPHA_TO_COVERAGE):yt(n.SAMPLE_ALPHA_TO_COVERAGE)}function dt(V){M!==V&&(V?n.frontFace(n.CW):n.frontFace(n.CCW),M=V)}function At(V){V!==ad?(ot(n.CULL_FACE),V!==A&&(V===wc?n.cullFace(n.BACK):V===ld?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):yt(n.CULL_FACE),A=V}function St(V){V!==z&&(P&&n.lineWidth(V),z=V)}function Gt(V,Et,F){V?(ot(n.POLYGON_OFFSET_FILL),(D!==Et||O!==F)&&(n.polygonOffset(Et,F),D=Et,O=F)):yt(n.POLYGON_OFFSET_FILL)}function Nt(V){V?ot(n.SCISSOR_TEST):yt(n.SCISSOR_TEST)}function I(V){V===void 0&&(V=n.TEXTURE0+k-1),q!==V&&(n.activeTexture(V),q=V)}function T(V,Et,F){F===void 0&&(q===null?F=n.TEXTURE0+k-1:F=q);let W=Z[F];W===void 0&&(W={type:void 0,texture:void 0},Z[F]=W),(W.type!==V||W.texture!==Et)&&(q!==F&&(n.activeTexture(F),q=F),n.bindTexture(V,Et||st[V]),W.type=V,W.texture=Et)}function J(){const V=Z[q];V!==void 0&&V.type!==void 0&&(n.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function rt(){try{n.compressedTexImage2D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function lt(){try{n.compressedTexImage3D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function at(){try{n.texSubImage2D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function kt(){try{n.texSubImage3D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function bt(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ut(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Jt(){try{n.texStorage2D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function gt(){try{n.texStorage3D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function zt(){try{n.texImage2D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Yt(){try{n.texImage3D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function $t(V){it.equals(V)===!1&&(n.scissor(V.x,V.y,V.z,V.w),it.copy(V))}function Ft(V){H.equals(V)===!1&&(n.viewport(V.x,V.y,V.z,V.w),H.copy(V))}function se(V,Et){let F=c.get(Et);F===void 0&&(F=new WeakMap,c.set(Et,F));let W=F.get(V);W===void 0&&(W=n.getUniformBlockIndex(Et,V.name),F.set(V,W))}function Zt(V,Et){const W=c.get(Et).get(V);l.get(Et)!==W&&(n.uniformBlockBinding(Et,W,V.__bindingPointIndex),l.set(Et,W))}function he(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},q=null,Z={},f={},h=new WeakMap,d=[],p=null,g=!1,v=null,m=null,S=null,_=null,x=null,R=null,b=null,w=new Bt(0,0,0),E=0,y=!1,M=null,A=null,z=null,D=null,O=null,it.set(0,0,n.canvas.width,n.canvas.height),H.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ot,disable:yt,bindFramebuffer:mt,drawBuffers:_t,useProgram:Ot,setBlending:N,setMaterial:Tt,setFlipSided:dt,setCullFace:At,setLineWidth:St,setPolygonOffset:Gt,setScissorTest:Nt,activeTexture:I,bindTexture:T,unbindTexture:J,compressedTexImage2D:rt,compressedTexImage3D:lt,texImage2D:zt,texImage3D:Yt,updateUBOMapping:se,uniformBlockBinding:Zt,texStorage2D:Jt,texStorage3D:gt,texSubImage2D:at,texSubImage3D:kt,compressedTexSubImage2D:bt,compressedTexSubImage3D:Ut,scissor:$t,viewport:Ft,reset:he}}function yu(n,t,e,i){const s=ix(i);switch(e){case Wh:return n*t;case qh:return n*t;case Yh:return n*t*2;case Jl:return n*t/s.components*s.byteLength;case Ql:return n*t/s.components*s.byteLength;case $h:return n*t*2/s.components*s.byteLength;case tc:return n*t*2/s.components*s.byteLength;case Xh:return n*t*3/s.components*s.byteLength;case Mn:return n*t*4/s.components*s.byteLength;case ec:return n*t*4/s.components*s.byteLength;case xo:case _o:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Mo:case yo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case sl:case ol:return Math.max(n,16)*Math.max(t,8)/4;case il:case rl:return Math.max(n,8)*Math.max(t,8)/2;case al:case ll:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case cl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ul:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case hl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case fl:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case dl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case pl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case ml:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case gl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case vl:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case xl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case _l:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Ml:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case yl:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Sl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case bl:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case So:case El:case wl:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Kh:case Tl:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Al:case Rl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ix(n){switch(n){case Si:case Gh:return{byteLength:1,components:1};case Er:case Hh:case ti:return{byteLength:2,components:1};case Zl:case jl:return{byteLength:2,components:4};case ts:case Kl:case Jn:return{byteLength:4,components:1};case Vh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function sx(n,t,e,i,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new xt,u=new WeakMap;let f;const h=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(I,T){return d?new OffscreenCanvas(I,T):Lo("canvas")}function g(I,T,J){let rt=1;const lt=Nt(I);if((lt.width>J||lt.height>J)&&(rt=J/Math.max(lt.width,lt.height)),rt<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const at=Math.floor(rt*lt.width),kt=Math.floor(rt*lt.height);f===void 0&&(f=p(at,kt));const bt=T?p(at,kt):f;return bt.width=at,bt.height=kt,bt.getContext("2d").drawImage(I,0,0,at,kt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+lt.width+"x"+lt.height+") to ("+at+"x"+kt+")."),bt}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+lt.width+"x"+lt.height+")."),I;return I}function v(I){return I.generateMipmaps}function m(I){n.generateMipmap(I)}function S(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function _(I,T,J,rt,lt=!1){if(I!==null){if(n[I]!==void 0)return n[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let at=T;if(T===n.RED&&(J===n.FLOAT&&(at=n.R32F),J===n.HALF_FLOAT&&(at=n.R16F),J===n.UNSIGNED_BYTE&&(at=n.R8)),T===n.RED_INTEGER&&(J===n.UNSIGNED_BYTE&&(at=n.R8UI),J===n.UNSIGNED_SHORT&&(at=n.R16UI),J===n.UNSIGNED_INT&&(at=n.R32UI),J===n.BYTE&&(at=n.R8I),J===n.SHORT&&(at=n.R16I),J===n.INT&&(at=n.R32I)),T===n.RG&&(J===n.FLOAT&&(at=n.RG32F),J===n.HALF_FLOAT&&(at=n.RG16F),J===n.UNSIGNED_BYTE&&(at=n.RG8)),T===n.RG_INTEGER&&(J===n.UNSIGNED_BYTE&&(at=n.RG8UI),J===n.UNSIGNED_SHORT&&(at=n.RG16UI),J===n.UNSIGNED_INT&&(at=n.RG32UI),J===n.BYTE&&(at=n.RG8I),J===n.SHORT&&(at=n.RG16I),J===n.INT&&(at=n.RG32I)),T===n.RGB_INTEGER&&(J===n.UNSIGNED_BYTE&&(at=n.RGB8UI),J===n.UNSIGNED_SHORT&&(at=n.RGB16UI),J===n.UNSIGNED_INT&&(at=n.RGB32UI),J===n.BYTE&&(at=n.RGB8I),J===n.SHORT&&(at=n.RGB16I),J===n.INT&&(at=n.RGB32I)),T===n.RGBA_INTEGER&&(J===n.UNSIGNED_BYTE&&(at=n.RGBA8UI),J===n.UNSIGNED_SHORT&&(at=n.RGBA16UI),J===n.UNSIGNED_INT&&(at=n.RGBA32UI),J===n.BYTE&&(at=n.RGBA8I),J===n.SHORT&&(at=n.RGBA16I),J===n.INT&&(at=n.RGBA32I)),T===n.RGB&&J===n.UNSIGNED_INT_5_9_9_9_REV&&(at=n.RGB9_E5),T===n.RGBA){const kt=lt?Bo:ue.getTransfer(rt);J===n.FLOAT&&(at=n.RGBA32F),J===n.HALF_FLOAT&&(at=n.RGBA16F),J===n.UNSIGNED_BYTE&&(at=kt===ve?n.SRGB8_ALPHA8:n.RGBA8),J===n.UNSIGNED_SHORT_4_4_4_4&&(at=n.RGBA4),J===n.UNSIGNED_SHORT_5_5_5_1&&(at=n.RGB5_A1)}return(at===n.R16F||at===n.R32F||at===n.RG16F||at===n.RG32F||at===n.RGBA16F||at===n.RGBA32F)&&t.get("EXT_color_buffer_float"),at}function x(I,T){let J;return I?T===null||T===ts||T===Gs?J=n.DEPTH24_STENCIL8:T===Jn?J=n.DEPTH32F_STENCIL8:T===Er&&(J=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===ts||T===Gs?J=n.DEPTH_COMPONENT24:T===Jn?J=n.DEPTH_COMPONENT32F:T===Er&&(J=n.DEPTH_COMPONENT16),J}function R(I,T){return v(I)===!0||I.isFramebufferTexture&&I.minFilter!==yn&&I.minFilter!==jn?Math.log2(Math.max(T.width,T.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?T.mipmaps.length:1}function b(I){const T=I.target;T.removeEventListener("dispose",b),E(T),T.isVideoTexture&&u.delete(T)}function w(I){const T=I.target;T.removeEventListener("dispose",w),M(T)}function E(I){const T=i.get(I);if(T.__webglInit===void 0)return;const J=I.source,rt=h.get(J);if(rt){const lt=rt[T.__cacheKey];lt.usedTimes--,lt.usedTimes===0&&y(I),Object.keys(rt).length===0&&h.delete(J)}i.remove(I)}function y(I){const T=i.get(I);n.deleteTexture(T.__webglTexture);const J=I.source,rt=h.get(J);delete rt[T.__cacheKey],o.memory.textures--}function M(I){const T=i.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),i.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let rt=0;rt<6;rt++){if(Array.isArray(T.__webglFramebuffer[rt]))for(let lt=0;lt<T.__webglFramebuffer[rt].length;lt++)n.deleteFramebuffer(T.__webglFramebuffer[rt][lt]);else n.deleteFramebuffer(T.__webglFramebuffer[rt]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[rt])}else{if(Array.isArray(T.__webglFramebuffer))for(let rt=0;rt<T.__webglFramebuffer.length;rt++)n.deleteFramebuffer(T.__webglFramebuffer[rt]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let rt=0;rt<T.__webglColorRenderbuffer.length;rt++)T.__webglColorRenderbuffer[rt]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[rt]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const J=I.textures;for(let rt=0,lt=J.length;rt<lt;rt++){const at=i.get(J[rt]);at.__webglTexture&&(n.deleteTexture(at.__webglTexture),o.memory.textures--),i.remove(J[rt])}i.remove(I)}let A=0;function z(){A=0}function D(){const I=A;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),A+=1,I}function O(I){const T=[];return T.push(I.wrapS),T.push(I.wrapT),T.push(I.wrapR||0),T.push(I.magFilter),T.push(I.minFilter),T.push(I.anisotropy),T.push(I.internalFormat),T.push(I.format),T.push(I.type),T.push(I.generateMipmaps),T.push(I.premultiplyAlpha),T.push(I.flipY),T.push(I.unpackAlignment),T.push(I.colorSpace),T.join()}function k(I,T){const J=i.get(I);if(I.isVideoTexture&&St(I),I.isRenderTargetTexture===!1&&I.version>0&&J.__version!==I.version){const rt=I.image;if(rt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{H(J,I,T);return}}e.bindTexture(n.TEXTURE_2D,J.__webglTexture,n.TEXTURE0+T)}function P(I,T){const J=i.get(I);if(I.version>0&&J.__version!==I.version){H(J,I,T);return}e.bindTexture(n.TEXTURE_2D_ARRAY,J.__webglTexture,n.TEXTURE0+T)}function U(I,T){const J=i.get(I);if(I.version>0&&J.__version!==I.version){H(J,I,T);return}e.bindTexture(n.TEXTURE_3D,J.__webglTexture,n.TEXTURE0+T)}function L(I,T){const J=i.get(I);if(I.version>0&&J.__version!==I.version){G(J,I,T);return}e.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture,n.TEXTURE0+T)}const q={[Qi]:n.REPEAT,[Zi]:n.CLAMP_TO_EDGE,[nl]:n.MIRRORED_REPEAT},Z={[yn]:n.NEAREST,[Pd]:n.NEAREST_MIPMAP_NEAREST,[Or]:n.NEAREST_MIPMAP_LINEAR,[jn]:n.LINEAR,[Yo]:n.LINEAR_MIPMAP_NEAREST,[ji]:n.LINEAR_MIPMAP_LINEAR},j={[Ud]:n.NEVER,[kd]:n.ALWAYS,[Nd]:n.LESS,[jh]:n.LEQUAL,[Fd]:n.EQUAL,[Bd]:n.GEQUAL,[Od]:n.GREATER,[zd]:n.NOTEQUAL};function $(I,T){if(T.type===Jn&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===jn||T.magFilter===Yo||T.magFilter===Or||T.magFilter===ji||T.minFilter===jn||T.minFilter===Yo||T.minFilter===Or||T.minFilter===ji)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(I,n.TEXTURE_WRAP_S,q[T.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,q[T.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,q[T.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,Z[T.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,Z[T.minFilter]),T.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,j[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===yn||T.minFilter!==Or&&T.minFilter!==ji||T.type===Jn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){const J=t.get("EXT_texture_filter_anisotropic");n.texParameterf(I,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function it(I,T){let J=!1;I.__webglInit===void 0&&(I.__webglInit=!0,T.addEventListener("dispose",b));const rt=T.source;let lt=h.get(rt);lt===void 0&&(lt={},h.set(rt,lt));const at=O(T);if(at!==I.__cacheKey){lt[at]===void 0&&(lt[at]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,J=!0),lt[at].usedTimes++;const kt=lt[I.__cacheKey];kt!==void 0&&(lt[I.__cacheKey].usedTimes--,kt.usedTimes===0&&y(T)),I.__cacheKey=at,I.__webglTexture=lt[at].texture}return J}function H(I,T,J){let rt=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(rt=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(rt=n.TEXTURE_3D);const lt=it(I,T),at=T.source;e.bindTexture(rt,I.__webglTexture,n.TEXTURE0+J);const kt=i.get(at);if(at.version!==kt.__version||lt===!0){e.activeTexture(n.TEXTURE0+J);const bt=ue.getPrimaries(ue.workingColorSpace),Ut=T.colorSpace===Ni?null:ue.getPrimaries(T.colorSpace),Jt=T.colorSpace===Ni||bt===Ut?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Jt);let gt=g(T.image,!1,s.maxTextureSize);gt=Gt(T,gt);const zt=r.convert(T.format,T.colorSpace),Yt=r.convert(T.type);let $t=_(T.internalFormat,zt,Yt,T.colorSpace,T.isVideoTexture);$(rt,T);let Ft;const se=T.mipmaps,Zt=T.isVideoTexture!==!0,he=kt.__version===void 0||lt===!0,V=at.dataReady,Et=R(T,gt);if(T.isDepthTexture)$t=x(T.format===Hs,T.type),he&&(Zt?e.texStorage2D(n.TEXTURE_2D,1,$t,gt.width,gt.height):e.texImage2D(n.TEXTURE_2D,0,$t,gt.width,gt.height,0,zt,Yt,null));else if(T.isDataTexture)if(se.length>0){Zt&&he&&e.texStorage2D(n.TEXTURE_2D,Et,$t,se[0].width,se[0].height);for(let F=0,W=se.length;F<W;F++)Ft=se[F],Zt?V&&e.texSubImage2D(n.TEXTURE_2D,F,0,0,Ft.width,Ft.height,zt,Yt,Ft.data):e.texImage2D(n.TEXTURE_2D,F,$t,Ft.width,Ft.height,0,zt,Yt,Ft.data);T.generateMipmaps=!1}else Zt?(he&&e.texStorage2D(n.TEXTURE_2D,Et,$t,gt.width,gt.height),V&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,gt.width,gt.height,zt,Yt,gt.data)):e.texImage2D(n.TEXTURE_2D,0,$t,gt.width,gt.height,0,zt,Yt,gt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Zt&&he&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Et,$t,se[0].width,se[0].height,gt.depth);for(let F=0,W=se.length;F<W;F++)if(Ft=se[F],T.format!==Mn)if(zt!==null)if(Zt){if(V)if(T.layerUpdates.size>0){const ct=yu(Ft.width,Ft.height,T.format,T.type);for(const pt of T.layerUpdates){const Ct=Ft.data.subarray(pt*ct/Ft.data.BYTES_PER_ELEMENT,(pt+1)*ct/Ft.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,F,0,0,pt,Ft.width,Ft.height,1,zt,Ct)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,F,0,0,0,Ft.width,Ft.height,gt.depth,zt,Ft.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,F,$t,Ft.width,Ft.height,gt.depth,0,Ft.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Zt?V&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,F,0,0,0,Ft.width,Ft.height,gt.depth,zt,Yt,Ft.data):e.texImage3D(n.TEXTURE_2D_ARRAY,F,$t,Ft.width,Ft.height,gt.depth,0,zt,Yt,Ft.data)}else{Zt&&he&&e.texStorage2D(n.TEXTURE_2D,Et,$t,se[0].width,se[0].height);for(let F=0,W=se.length;F<W;F++)Ft=se[F],T.format!==Mn?zt!==null?Zt?V&&e.compressedTexSubImage2D(n.TEXTURE_2D,F,0,0,Ft.width,Ft.height,zt,Ft.data):e.compressedTexImage2D(n.TEXTURE_2D,F,$t,Ft.width,Ft.height,0,Ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Zt?V&&e.texSubImage2D(n.TEXTURE_2D,F,0,0,Ft.width,Ft.height,zt,Yt,Ft.data):e.texImage2D(n.TEXTURE_2D,F,$t,Ft.width,Ft.height,0,zt,Yt,Ft.data)}else if(T.isDataArrayTexture)if(Zt){if(he&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Et,$t,gt.width,gt.height,gt.depth),V)if(T.layerUpdates.size>0){const F=yu(gt.width,gt.height,T.format,T.type);for(const W of T.layerUpdates){const ct=gt.data.subarray(W*F/gt.data.BYTES_PER_ELEMENT,(W+1)*F/gt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,W,gt.width,gt.height,1,zt,Yt,ct)}T.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,gt.width,gt.height,gt.depth,zt,Yt,gt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,$t,gt.width,gt.height,gt.depth,0,zt,Yt,gt.data);else if(T.isData3DTexture)Zt?(he&&e.texStorage3D(n.TEXTURE_3D,Et,$t,gt.width,gt.height,gt.depth),V&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,gt.width,gt.height,gt.depth,zt,Yt,gt.data)):e.texImage3D(n.TEXTURE_3D,0,$t,gt.width,gt.height,gt.depth,0,zt,Yt,gt.data);else if(T.isFramebufferTexture){if(he)if(Zt)e.texStorage2D(n.TEXTURE_2D,Et,$t,gt.width,gt.height);else{let F=gt.width,W=gt.height;for(let ct=0;ct<Et;ct++)e.texImage2D(n.TEXTURE_2D,ct,$t,F,W,0,zt,Yt,null),F>>=1,W>>=1}}else if(se.length>0){if(Zt&&he){const F=Nt(se[0]);e.texStorage2D(n.TEXTURE_2D,Et,$t,F.width,F.height)}for(let F=0,W=se.length;F<W;F++)Ft=se[F],Zt?V&&e.texSubImage2D(n.TEXTURE_2D,F,0,0,zt,Yt,Ft):e.texImage2D(n.TEXTURE_2D,F,$t,zt,Yt,Ft);T.generateMipmaps=!1}else if(Zt){if(he){const F=Nt(gt);e.texStorage2D(n.TEXTURE_2D,Et,$t,F.width,F.height)}V&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,zt,Yt,gt)}else e.texImage2D(n.TEXTURE_2D,0,$t,zt,Yt,gt);v(T)&&m(rt),kt.__version=at.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function G(I,T,J){if(T.image.length!==6)return;const rt=it(I,T),lt=T.source;e.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+J);const at=i.get(lt);if(lt.version!==at.__version||rt===!0){e.activeTexture(n.TEXTURE0+J);const kt=ue.getPrimaries(ue.workingColorSpace),bt=T.colorSpace===Ni?null:ue.getPrimaries(T.colorSpace),Ut=T.colorSpace===Ni||kt===bt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ut);const Jt=T.isCompressedTexture||T.image[0].isCompressedTexture,gt=T.image[0]&&T.image[0].isDataTexture,zt=[];for(let W=0;W<6;W++)!Jt&&!gt?zt[W]=g(T.image[W],!0,s.maxCubemapSize):zt[W]=gt?T.image[W].image:T.image[W],zt[W]=Gt(T,zt[W]);const Yt=zt[0],$t=r.convert(T.format,T.colorSpace),Ft=r.convert(T.type),se=_(T.internalFormat,$t,Ft,T.colorSpace),Zt=T.isVideoTexture!==!0,he=at.__version===void 0||rt===!0,V=lt.dataReady;let Et=R(T,Yt);$(n.TEXTURE_CUBE_MAP,T);let F;if(Jt){Zt&&he&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Et,se,Yt.width,Yt.height);for(let W=0;W<6;W++){F=zt[W].mipmaps;for(let ct=0;ct<F.length;ct++){const pt=F[ct];T.format!==Mn?$t!==null?Zt?V&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+W,ct,0,0,pt.width,pt.height,$t,pt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+W,ct,se,pt.width,pt.height,0,pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Zt?V&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+W,ct,0,0,pt.width,pt.height,$t,Ft,pt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+W,ct,se,pt.width,pt.height,0,$t,Ft,pt.data)}}}else{if(F=T.mipmaps,Zt&&he){F.length>0&&Et++;const W=Nt(zt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Et,se,W.width,W.height)}for(let W=0;W<6;W++)if(gt){Zt?V&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+W,0,0,0,zt[W].width,zt[W].height,$t,Ft,zt[W].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+W,0,se,zt[W].width,zt[W].height,0,$t,Ft,zt[W].data);for(let ct=0;ct<F.length;ct++){const Ct=F[ct].image[W].image;Zt?V&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+W,ct+1,0,0,Ct.width,Ct.height,$t,Ft,Ct.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+W,ct+1,se,Ct.width,Ct.height,0,$t,Ft,Ct.data)}}else{Zt?V&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+W,0,0,0,$t,Ft,zt[W]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+W,0,se,$t,Ft,zt[W]);for(let ct=0;ct<F.length;ct++){const pt=F[ct];Zt?V&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+W,ct+1,0,0,$t,Ft,pt.image[W]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+W,ct+1,se,$t,Ft,pt.image[W])}}}v(T)&&m(n.TEXTURE_CUBE_MAP),at.__version=lt.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function st(I,T,J,rt,lt,at){const kt=r.convert(J.format,J.colorSpace),bt=r.convert(J.type),Ut=_(J.internalFormat,kt,bt,J.colorSpace),Jt=i.get(T),gt=i.get(J);if(gt.__renderTarget=T,!Jt.__hasExternalTextures){const zt=Math.max(1,T.width>>at),Yt=Math.max(1,T.height>>at);lt===n.TEXTURE_3D||lt===n.TEXTURE_2D_ARRAY?e.texImage3D(lt,at,Ut,zt,Yt,T.depth,0,kt,bt,null):e.texImage2D(lt,at,Ut,zt,Yt,0,kt,bt,null)}e.bindFramebuffer(n.FRAMEBUFFER,I),At(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,rt,lt,gt.__webglTexture,0,dt(T)):(lt===n.TEXTURE_2D||lt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&lt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,rt,lt,gt.__webglTexture,at),e.bindFramebuffer(n.FRAMEBUFFER,null)}function ot(I,T,J){if(n.bindRenderbuffer(n.RENDERBUFFER,I),T.depthBuffer){const rt=T.depthTexture,lt=rt&&rt.isDepthTexture?rt.type:null,at=x(T.stencilBuffer,lt),kt=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,bt=dt(T);At(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,bt,at,T.width,T.height):J?n.renderbufferStorageMultisample(n.RENDERBUFFER,bt,at,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,at,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,kt,n.RENDERBUFFER,I)}else{const rt=T.textures;for(let lt=0;lt<rt.length;lt++){const at=rt[lt],kt=r.convert(at.format,at.colorSpace),bt=r.convert(at.type),Ut=_(at.internalFormat,kt,bt,at.colorSpace),Jt=dt(T);J&&At(T)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Jt,Ut,T.width,T.height):At(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Jt,Ut,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,Ut,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function yt(I,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,I),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const rt=i.get(T.depthTexture);rt.__renderTarget=T,(!rt.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),k(T.depthTexture,0);const lt=rt.__webglTexture,at=dt(T);if(T.depthTexture.format===Us)At(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,lt,0,at):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,lt,0);else if(T.depthTexture.format===Hs)At(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,lt,0,at):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,lt,0);else throw new Error("Unknown depthTexture format")}function mt(I){const T=i.get(I),J=I.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==I.depthTexture){const rt=I.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),rt){const lt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,rt.removeEventListener("dispose",lt)};rt.addEventListener("dispose",lt),T.__depthDisposeCallback=lt}T.__boundDepthTexture=rt}if(I.depthTexture&&!T.__autoAllocateDepthBuffer){if(J)throw new Error("target.depthTexture not supported in Cube render targets");yt(T.__webglFramebuffer,I)}else if(J){T.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)if(e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[rt]),T.__webglDepthbuffer[rt]===void 0)T.__webglDepthbuffer[rt]=n.createRenderbuffer(),ot(T.__webglDepthbuffer[rt],I,!1);else{const lt=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,at=T.__webglDepthbuffer[rt];n.bindRenderbuffer(n.RENDERBUFFER,at),n.framebufferRenderbuffer(n.FRAMEBUFFER,lt,n.RENDERBUFFER,at)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),ot(T.__webglDepthbuffer,I,!1);else{const rt=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,lt=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,lt),n.framebufferRenderbuffer(n.FRAMEBUFFER,rt,n.RENDERBUFFER,lt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function _t(I,T,J){const rt=i.get(I);T!==void 0&&st(rt.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),J!==void 0&&mt(I)}function Ot(I){const T=I.texture,J=i.get(I),rt=i.get(T);I.addEventListener("dispose",w);const lt=I.textures,at=I.isWebGLCubeRenderTarget===!0,kt=lt.length>1;if(kt||(rt.__webglTexture===void 0&&(rt.__webglTexture=n.createTexture()),rt.__version=T.version,o.memory.textures++),at){J.__webglFramebuffer=[];for(let bt=0;bt<6;bt++)if(T.mipmaps&&T.mipmaps.length>0){J.__webglFramebuffer[bt]=[];for(let Ut=0;Ut<T.mipmaps.length;Ut++)J.__webglFramebuffer[bt][Ut]=n.createFramebuffer()}else J.__webglFramebuffer[bt]=n.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){J.__webglFramebuffer=[];for(let bt=0;bt<T.mipmaps.length;bt++)J.__webglFramebuffer[bt]=n.createFramebuffer()}else J.__webglFramebuffer=n.createFramebuffer();if(kt)for(let bt=0,Ut=lt.length;bt<Ut;bt++){const Jt=i.get(lt[bt]);Jt.__webglTexture===void 0&&(Jt.__webglTexture=n.createTexture(),o.memory.textures++)}if(I.samples>0&&At(I)===!1){J.__webglMultisampledFramebuffer=n.createFramebuffer(),J.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let bt=0;bt<lt.length;bt++){const Ut=lt[bt];J.__webglColorRenderbuffer[bt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,J.__webglColorRenderbuffer[bt]);const Jt=r.convert(Ut.format,Ut.colorSpace),gt=r.convert(Ut.type),zt=_(Ut.internalFormat,Jt,gt,Ut.colorSpace,I.isXRRenderTarget===!0),Yt=dt(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,Yt,zt,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.RENDERBUFFER,J.__webglColorRenderbuffer[bt])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(J.__webglDepthRenderbuffer=n.createRenderbuffer(),ot(J.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(at){e.bindTexture(n.TEXTURE_CUBE_MAP,rt.__webglTexture),$(n.TEXTURE_CUBE_MAP,T);for(let bt=0;bt<6;bt++)if(T.mipmaps&&T.mipmaps.length>0)for(let Ut=0;Ut<T.mipmaps.length;Ut++)st(J.__webglFramebuffer[bt][Ut],I,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Ut);else st(J.__webglFramebuffer[bt],I,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0);v(T)&&m(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(kt){for(let bt=0,Ut=lt.length;bt<Ut;bt++){const Jt=lt[bt],gt=i.get(Jt);e.bindTexture(n.TEXTURE_2D,gt.__webglTexture),$(n.TEXTURE_2D,Jt),st(J.__webglFramebuffer,I,Jt,n.COLOR_ATTACHMENT0+bt,n.TEXTURE_2D,0),v(Jt)&&m(n.TEXTURE_2D)}e.unbindTexture()}else{let bt=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(bt=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(bt,rt.__webglTexture),$(bt,T),T.mipmaps&&T.mipmaps.length>0)for(let Ut=0;Ut<T.mipmaps.length;Ut++)st(J.__webglFramebuffer[Ut],I,T,n.COLOR_ATTACHMENT0,bt,Ut);else st(J.__webglFramebuffer,I,T,n.COLOR_ATTACHMENT0,bt,0);v(T)&&m(bt),e.unbindTexture()}I.depthBuffer&&mt(I)}function nt(I){const T=I.textures;for(let J=0,rt=T.length;J<rt;J++){const lt=T[J];if(v(lt)){const at=S(I),kt=i.get(lt).__webglTexture;e.bindTexture(at,kt),m(at),e.unbindTexture()}}}const ut=[],N=[];function Tt(I){if(I.samples>0){if(At(I)===!1){const T=I.textures,J=I.width,rt=I.height;let lt=n.COLOR_BUFFER_BIT;const at=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,kt=i.get(I),bt=T.length>1;if(bt)for(let Ut=0;Ut<T.length;Ut++)e.bindFramebuffer(n.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ut,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,kt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ut,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,kt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,kt.__webglFramebuffer);for(let Ut=0;Ut<T.length;Ut++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(lt|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(lt|=n.STENCIL_BUFFER_BIT)),bt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,kt.__webglColorRenderbuffer[Ut]);const Jt=i.get(T[Ut]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Jt,0)}n.blitFramebuffer(0,0,J,rt,0,0,J,rt,lt,n.NEAREST),l===!0&&(ut.length=0,N.length=0,ut.push(n.COLOR_ATTACHMENT0+Ut),I.depthBuffer&&I.resolveDepthBuffer===!1&&(ut.push(at),N.push(at),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,N)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ut))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),bt)for(let Ut=0;Ut<T.length;Ut++){e.bindFramebuffer(n.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ut,n.RENDERBUFFER,kt.__webglColorRenderbuffer[Ut]);const Jt=i.get(T[Ut]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,kt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ut,n.TEXTURE_2D,Jt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,kt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){const T=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function dt(I){return Math.min(s.maxSamples,I.samples)}function At(I){const T=i.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function St(I){const T=o.render.frame;u.get(I)!==T&&(u.set(I,T),I.update())}function Gt(I,T){const J=I.colorSpace,rt=I.format,lt=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||J!==Ys&&J!==Ni&&(ue.getTransfer(J)===ve?(rt!==Mn||lt!==Si)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",J)),T}function Nt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=D,this.resetTextureUnits=z,this.setTexture2D=k,this.setTexture2DArray=P,this.setTexture3D=U,this.setTextureCube=L,this.rebindTextures=_t,this.setupRenderTarget=Ot,this.updateRenderTargetMipmap=nt,this.updateMultisampleRenderTarget=Tt,this.setupDepthRenderbuffer=mt,this.setupFrameBufferTexture=st,this.useMultisampledRTT=At}function rx(n,t){function e(i,s=Ni){let r;const o=ue.getTransfer(s);if(i===Si)return n.UNSIGNED_BYTE;if(i===Zl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===jl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Vh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Gh)return n.BYTE;if(i===Hh)return n.SHORT;if(i===Er)return n.UNSIGNED_SHORT;if(i===Kl)return n.INT;if(i===ts)return n.UNSIGNED_INT;if(i===Jn)return n.FLOAT;if(i===ti)return n.HALF_FLOAT;if(i===Wh)return n.ALPHA;if(i===Xh)return n.RGB;if(i===Mn)return n.RGBA;if(i===qh)return n.LUMINANCE;if(i===Yh)return n.LUMINANCE_ALPHA;if(i===Us)return n.DEPTH_COMPONENT;if(i===Hs)return n.DEPTH_STENCIL;if(i===Jl)return n.RED;if(i===Ql)return n.RED_INTEGER;if(i===$h)return n.RG;if(i===tc)return n.RG_INTEGER;if(i===ec)return n.RGBA_INTEGER;if(i===xo||i===_o||i===Mo||i===yo)if(o===ve)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===xo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===_o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===xo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===_o)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Mo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===yo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===il||i===sl||i===rl||i===ol)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===il)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===sl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===rl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ol)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===al||i===ll||i===cl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===al||i===ll)return o===ve?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===cl)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===ul||i===hl||i===fl||i===dl||i===pl||i===ml||i===gl||i===vl||i===xl||i===_l||i===Ml||i===yl||i===Sl||i===bl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===ul)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===hl)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===fl)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===dl)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===pl)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ml)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===gl)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===vl)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===xl)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===_l)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ml)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===yl)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Sl)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===bl)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===So||i===El||i===wl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===So)return o===ve?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===El)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===wl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Kh||i===Tl||i===Al||i===Rl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===So)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Tl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Al)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Rl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Gs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}class ox extends Tn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class _n extends Ye{constructor(){super(),this.isGroup=!0,this.type="Group"}}const ax={type:"move"};class ya{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _n,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _n,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _n,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const g of t.hand.values()){const v=e.getJointPose(g,i),m=this._getHandJoint(c,g);v!==null&&(m.matrix.fromArray(v.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=v.radius),m.visible=v!==null}const u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),d=.02,p=.005;c.inputState.pinching&&h>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ax)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new _n;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const lx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,cx=`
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

}`;class ux{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){const s=new tn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new Fe({vertexShader:lx,fragmentShader:cx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Le(new Sn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class hx extends $s{constructor(t,e){super();const i=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,f=null,h=null,d=null,p=null;const g=new ux,v=e.getContextAttributes();let m=null,S=null;const _=[],x=[],R=new xt;let b=null;const w=new Tn;w.viewport=new Pe;const E=new Tn;E.viewport=new Pe;const y=[w,E],M=new ox;let A=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let G=_[H];return G===void 0&&(G=new ya,_[H]=G),G.getTargetRaySpace()},this.getControllerGrip=function(H){let G=_[H];return G===void 0&&(G=new ya,_[H]=G),G.getGripSpace()},this.getHand=function(H){let G=_[H];return G===void 0&&(G=new ya,_[H]=G),G.getHandSpace()};function D(H){const G=x.indexOf(H.inputSource);if(G===-1)return;const st=_[G];st!==void 0&&(st.update(H.inputSource,H.frame,c||o),st.dispatchEvent({type:H.type,data:H.inputSource}))}function O(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",k);for(let H=0;H<_.length;H++){const G=x[H];G!==null&&(x[H]=null,_[H].disconnect(G))}A=null,z=null,g.reset(),t.setRenderTarget(m),d=null,h=null,f=null,s=null,S=null,it.stop(),i.isPresenting=!1,t.setPixelRatio(b),t.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){a=H,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(H){c=H},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(H){if(s=H,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",O),s.addEventListener("inputsourceschange",k),v.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(R),s.renderState.layers===void 0){const G={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,G),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),S=new Cn(d.framebufferWidth,d.framebufferHeight,{format:Mn,type:Si,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil})}else{let G=null,st=null,ot=null;v.depth&&(ot=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,G=v.stencil?Hs:Us,st=v.stencil?Gs:ts);const yt={colorFormat:e.RGBA8,depthFormat:ot,scaleFactor:r};f=new XRWebGLBinding(s,e),h=f.createProjectionLayer(yt),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),S=new Cn(h.textureWidth,h.textureHeight,{format:Mn,type:Si,depthTexture:new oc(h.textureWidth,h.textureHeight,st,void 0,void 0,void 0,void 0,void 0,void 0,G),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),it.setContext(s),it.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function k(H){for(let G=0;G<H.removed.length;G++){const st=H.removed[G],ot=x.indexOf(st);ot>=0&&(x[ot]=null,_[ot].disconnect(st))}for(let G=0;G<H.added.length;G++){const st=H.added[G];let ot=x.indexOf(st);if(ot===-1){for(let mt=0;mt<_.length;mt++)if(mt>=x.length){x.push(st),ot=mt;break}else if(x[mt]===null){x[mt]=st,ot=mt;break}if(ot===-1)break}const yt=_[ot];yt&&yt.connect(st)}}const P=new B,U=new B;function L(H,G,st){P.setFromMatrixPosition(G.matrixWorld),U.setFromMatrixPosition(st.matrixWorld);const ot=P.distanceTo(U),yt=G.projectionMatrix.elements,mt=st.projectionMatrix.elements,_t=yt[14]/(yt[10]-1),Ot=yt[14]/(yt[10]+1),nt=(yt[9]+1)/yt[5],ut=(yt[9]-1)/yt[5],N=(yt[8]-1)/yt[0],Tt=(mt[8]+1)/mt[0],dt=_t*N,At=_t*Tt,St=ot/(-N+Tt),Gt=St*-N;if(G.matrixWorld.decompose(H.position,H.quaternion,H.scale),H.translateX(Gt),H.translateZ(St),H.matrixWorld.compose(H.position,H.quaternion,H.scale),H.matrixWorldInverse.copy(H.matrixWorld).invert(),yt[10]===-1)H.projectionMatrix.copy(G.projectionMatrix),H.projectionMatrixInverse.copy(G.projectionMatrixInverse);else{const Nt=_t+St,I=Ot+St,T=dt-Gt,J=At+(ot-Gt),rt=nt*Ot/I*Nt,lt=ut*Ot/I*Nt;H.projectionMatrix.makePerspective(T,J,rt,lt,Nt,I),H.projectionMatrixInverse.copy(H.projectionMatrix).invert()}}function q(H,G){G===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(G.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(s===null)return;let G=H.near,st=H.far;g.texture!==null&&(g.depthNear>0&&(G=g.depthNear),g.depthFar>0&&(st=g.depthFar)),M.near=E.near=w.near=G,M.far=E.far=w.far=st,(A!==M.near||z!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),A=M.near,z=M.far),w.layers.mask=H.layers.mask|2,E.layers.mask=H.layers.mask|4,M.layers.mask=w.layers.mask|E.layers.mask;const ot=H.parent,yt=M.cameras;q(M,ot);for(let mt=0;mt<yt.length;mt++)q(yt[mt],ot);yt.length===2?L(M,w,E):M.projectionMatrix.copy(w.projectionMatrix),Z(H,M,ot)};function Z(H,G,st){st===null?H.matrix.copy(G.matrixWorld):(H.matrix.copy(st.matrixWorld),H.matrix.invert(),H.matrix.multiply(G.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(G.projectionMatrix),H.projectionMatrixInverse.copy(G.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=wr*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(h===null&&d===null))return l},this.setFoveation=function(H){l=H,h!==null&&(h.fixedFoveation=H),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=H)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(M)};let j=null;function $(H,G){if(u=G.getViewerPose(c||o),p=G,u!==null){const st=u.views;d!==null&&(t.setRenderTargetFramebuffer(S,d.framebuffer),t.setRenderTarget(S));let ot=!1;st.length!==M.cameras.length&&(M.cameras.length=0,ot=!0);for(let mt=0;mt<st.length;mt++){const _t=st[mt];let Ot=null;if(d!==null)Ot=d.getViewport(_t);else{const ut=f.getViewSubImage(h,_t);Ot=ut.viewport,mt===0&&(t.setRenderTargetTextures(S,ut.colorTexture,h.ignoreDepthValues?void 0:ut.depthStencilTexture),t.setRenderTarget(S))}let nt=y[mt];nt===void 0&&(nt=new Tn,nt.layers.enable(mt),nt.viewport=new Pe,y[mt]=nt),nt.matrix.fromArray(_t.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray(_t.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(Ot.x,Ot.y,Ot.width,Ot.height),mt===0&&(M.matrix.copy(nt.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),ot===!0&&M.cameras.push(nt)}const yt=s.enabledFeatures;if(yt&&yt.includes("depth-sensing")){const mt=f.getDepthInformation(st[0]);mt&&mt.isValid&&mt.texture&&g.init(t,mt,s.renderState)}}for(let st=0;st<_.length;st++){const ot=x[st],yt=_[st];ot!==null&&yt!==void 0&&yt.update(ot,G,c||o)}j&&j(H,G),G.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:G}),p=null}const it=new cf;it.setAnimationLoop($),this.setAnimationLoop=function(H){j=H},this.dispose=function(){}}}const Xi=new ii,fx=new me;function dx(n,t){function e(v,m){v.matrixAutoUpdate===!0&&v.updateMatrix(),m.value.copy(v.matrix)}function i(v,m){m.color.getRGB(v.fogColor.value,of(n)),m.isFog?(v.fogNear.value=m.near,v.fogFar.value=m.far):m.isFogExp2&&(v.fogDensity.value=m.density)}function s(v,m,S,_,x){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(v,m):m.isMeshToonMaterial?(r(v,m),f(v,m)):m.isMeshPhongMaterial?(r(v,m),u(v,m)):m.isMeshStandardMaterial?(r(v,m),h(v,m),m.isMeshPhysicalMaterial&&d(v,m,x)):m.isMeshMatcapMaterial?(r(v,m),p(v,m)):m.isMeshDepthMaterial?r(v,m):m.isMeshDistanceMaterial?(r(v,m),g(v,m)):m.isMeshNormalMaterial?r(v,m):m.isLineBasicMaterial?(o(v,m),m.isLineDashedMaterial&&a(v,m)):m.isPointsMaterial?l(v,m,S,_):m.isSpriteMaterial?c(v,m):m.isShadowMaterial?(v.color.value.copy(m.color),v.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(v,m){v.opacity.value=m.opacity,m.color&&v.diffuse.value.copy(m.color),m.emissive&&v.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(v.map.value=m.map,e(m.map,v.mapTransform)),m.alphaMap&&(v.alphaMap.value=m.alphaMap,e(m.alphaMap,v.alphaMapTransform)),m.bumpMap&&(v.bumpMap.value=m.bumpMap,e(m.bumpMap,v.bumpMapTransform),v.bumpScale.value=m.bumpScale,m.side===on&&(v.bumpScale.value*=-1)),m.normalMap&&(v.normalMap.value=m.normalMap,e(m.normalMap,v.normalMapTransform),v.normalScale.value.copy(m.normalScale),m.side===on&&v.normalScale.value.negate()),m.displacementMap&&(v.displacementMap.value=m.displacementMap,e(m.displacementMap,v.displacementMapTransform),v.displacementScale.value=m.displacementScale,v.displacementBias.value=m.displacementBias),m.emissiveMap&&(v.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,v.emissiveMapTransform)),m.specularMap&&(v.specularMap.value=m.specularMap,e(m.specularMap,v.specularMapTransform)),m.alphaTest>0&&(v.alphaTest.value=m.alphaTest);const S=t.get(m),_=S.envMap,x=S.envMapRotation;_&&(v.envMap.value=_,Xi.copy(x),Xi.x*=-1,Xi.y*=-1,Xi.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Xi.y*=-1,Xi.z*=-1),v.envMapRotation.value.setFromMatrix4(fx.makeRotationFromEuler(Xi)),v.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,v.reflectivity.value=m.reflectivity,v.ior.value=m.ior,v.refractionRatio.value=m.refractionRatio),m.lightMap&&(v.lightMap.value=m.lightMap,v.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,v.lightMapTransform)),m.aoMap&&(v.aoMap.value=m.aoMap,v.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,v.aoMapTransform))}function o(v,m){v.diffuse.value.copy(m.color),v.opacity.value=m.opacity,m.map&&(v.map.value=m.map,e(m.map,v.mapTransform))}function a(v,m){v.dashSize.value=m.dashSize,v.totalSize.value=m.dashSize+m.gapSize,v.scale.value=m.scale}function l(v,m,S,_){v.diffuse.value.copy(m.color),v.opacity.value=m.opacity,v.size.value=m.size*S,v.scale.value=_*.5,m.map&&(v.map.value=m.map,e(m.map,v.uvTransform)),m.alphaMap&&(v.alphaMap.value=m.alphaMap,e(m.alphaMap,v.alphaMapTransform)),m.alphaTest>0&&(v.alphaTest.value=m.alphaTest)}function c(v,m){v.diffuse.value.copy(m.color),v.opacity.value=m.opacity,v.rotation.value=m.rotation,m.map&&(v.map.value=m.map,e(m.map,v.mapTransform)),m.alphaMap&&(v.alphaMap.value=m.alphaMap,e(m.alphaMap,v.alphaMapTransform)),m.alphaTest>0&&(v.alphaTest.value=m.alphaTest)}function u(v,m){v.specular.value.copy(m.specular),v.shininess.value=Math.max(m.shininess,1e-4)}function f(v,m){m.gradientMap&&(v.gradientMap.value=m.gradientMap)}function h(v,m){v.metalness.value=m.metalness,m.metalnessMap&&(v.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,v.metalnessMapTransform)),v.roughness.value=m.roughness,m.roughnessMap&&(v.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,v.roughnessMapTransform)),m.envMap&&(v.envMapIntensity.value=m.envMapIntensity)}function d(v,m,S){v.ior.value=m.ior,m.sheen>0&&(v.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),v.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(v.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,v.sheenColorMapTransform)),m.sheenRoughnessMap&&(v.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,v.sheenRoughnessMapTransform))),m.clearcoat>0&&(v.clearcoat.value=m.clearcoat,v.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(v.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,v.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(v.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===on&&v.clearcoatNormalScale.value.negate())),m.dispersion>0&&(v.dispersion.value=m.dispersion),m.iridescence>0&&(v.iridescence.value=m.iridescence,v.iridescenceIOR.value=m.iridescenceIOR,v.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],v.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(v.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,v.iridescenceMapTransform)),m.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),m.transmission>0&&(v.transmission.value=m.transmission,v.transmissionSamplerMap.value=S.texture,v.transmissionSamplerSize.value.set(S.width,S.height),m.transmissionMap&&(v.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,v.transmissionMapTransform)),v.thickness.value=m.thickness,m.thicknessMap&&(v.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=m.attenuationDistance,v.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(v.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(v.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=m.specularIntensity,v.specularColor.value.copy(m.specularColor),m.specularColorMap&&(v.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,v.specularColorMapTransform)),m.specularIntensityMap&&(v.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,v.specularIntensityMapTransform))}function p(v,m){m.matcap&&(v.matcap.value=m.matcap)}function g(v,m){const S=t.get(m).light;v.referencePosition.value.setFromMatrixPosition(S.matrixWorld),v.nearDistance.value=S.shadow.camera.near,v.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function px(n,t,e,i){let s={},r={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,_){const x=_.program;i.uniformBlockBinding(S,x)}function c(S,_){let x=s[S.id];x===void 0&&(p(S),x=u(S),s[S.id]=x,S.addEventListener("dispose",v));const R=_.program;i.updateUBOMapping(S,R);const b=t.render.frame;r[S.id]!==b&&(h(S),r[S.id]=b)}function u(S){const _=f();S.__bindingPointIndex=_;const x=n.createBuffer(),R=S.__size,b=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,R,b),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,_,x),x}function f(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(S){const _=s[S.id],x=S.uniforms,R=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let b=0,w=x.length;b<w;b++){const E=Array.isArray(x[b])?x[b]:[x[b]];for(let y=0,M=E.length;y<M;y++){const A=E[y];if(d(A,b,y,R)===!0){const z=A.__offset,D=Array.isArray(A.value)?A.value:[A.value];let O=0;for(let k=0;k<D.length;k++){const P=D[k],U=g(P);typeof P=="number"||typeof P=="boolean"?(A.__data[0]=P,n.bufferSubData(n.UNIFORM_BUFFER,z+O,A.__data)):P.isMatrix3?(A.__data[0]=P.elements[0],A.__data[1]=P.elements[1],A.__data[2]=P.elements[2],A.__data[3]=0,A.__data[4]=P.elements[3],A.__data[5]=P.elements[4],A.__data[6]=P.elements[5],A.__data[7]=0,A.__data[8]=P.elements[6],A.__data[9]=P.elements[7],A.__data[10]=P.elements[8],A.__data[11]=0):(P.toArray(A.__data,O),O+=U.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,z,A.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(S,_,x,R){const b=S.value,w=_+"_"+x;if(R[w]===void 0)return typeof b=="number"||typeof b=="boolean"?R[w]=b:R[w]=b.clone(),!0;{const E=R[w];if(typeof b=="number"||typeof b=="boolean"){if(E!==b)return R[w]=b,!0}else if(E.equals(b)===!1)return E.copy(b),!0}return!1}function p(S){const _=S.uniforms;let x=0;const R=16;for(let w=0,E=_.length;w<E;w++){const y=Array.isArray(_[w])?_[w]:[_[w]];for(let M=0,A=y.length;M<A;M++){const z=y[M],D=Array.isArray(z.value)?z.value:[z.value];for(let O=0,k=D.length;O<k;O++){const P=D[O],U=g(P),L=x%R,q=L%U.boundary,Z=L+q;x+=q,Z!==0&&R-Z<U.storage&&(x+=R-Z),z.__data=new Float32Array(U.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=x,x+=U.storage}}}const b=x%R;return b>0&&(x+=R-b),S.__size=x,S.__cache={},this}function g(S){const _={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(_.boundary=4,_.storage=4):S.isVector2?(_.boundary=8,_.storage=8):S.isVector3||S.isColor?(_.boundary=16,_.storage=12):S.isVector4?(_.boundary=16,_.storage=16):S.isMatrix3?(_.boundary=48,_.storage=48):S.isMatrix4?(_.boundary=64,_.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),_}function v(S){const _=S.target;_.removeEventListener("dispose",v);const x=o.indexOf(_.__bindingPointIndex);o.splice(x,1),n.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function m(){for(const S in s)n.deleteBuffer(s[S]);o=[],s={},r={}}return{bind:l,update:c,dispose:m}}class mx{constructor(t={}){const{canvas:e=ip(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:h=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;const p=new Uint32Array(4),g=new Int32Array(4);let v=null,m=null;const S=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ce,this.toneMapping=Oi,this.toneMappingExposure=1;const x=this;let R=!1,b=0,w=0,E=null,y=-1,M=null;const A=new Pe,z=new Pe;let D=null;const O=new Bt(0);let k=0,P=e.width,U=e.height,L=1,q=null,Z=null;const j=new Pe(0,0,P,U),$=new Pe(0,0,P,U);let it=!1;const H=new ic;let G=!1,st=!1;const ot=new me,yt=new me,mt=new B,_t=new Pe,Ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let nt=!1;function ut(){return E===null?L:1}let N=i;function Tt(C,Y){return e.getContext(C,Y)}try{const C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Yl}`),e.addEventListener("webglcontextlost",W,!1),e.addEventListener("webglcontextrestored",ct,!1),e.addEventListener("webglcontextcreationerror",pt,!1),N===null){const Y="webgl2";if(N=Tt(Y,C),N===null)throw Tt(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let dt,At,St,Gt,Nt,I,T,J,rt,lt,at,kt,bt,Ut,Jt,gt,zt,Yt,$t,Ft,se,Zt,he,V;function Et(){dt=new Mg(N),dt.init(),Zt=new rx(N,dt),At=new pg(N,dt,t,Zt),St=new nx(N,dt),At.reverseDepthBuffer&&h&&St.buffers.depth.setReversed(!0),Gt=new bg(N),Nt=new Gv,I=new sx(N,dt,St,Nt,At,Zt,Gt),T=new gg(x),J=new _g(x),rt=new Pp(N),he=new fg(N,rt),lt=new yg(N,rt,Gt,he),at=new wg(N,lt,rt,Gt),$t=new Eg(N,At,I),gt=new mg(Nt),kt=new kv(x,T,J,dt,At,he,gt),bt=new dx(x,Nt),Ut=new Vv,Jt=new Kv(dt),Yt=new hg(x,T,J,St,at,d,l),zt=new tx(x,at,At),V=new px(N,Gt,At,St),Ft=new dg(N,dt,Gt),se=new Sg(N,dt,Gt),Gt.programs=kt.programs,x.capabilities=At,x.extensions=dt,x.properties=Nt,x.renderLists=Ut,x.shadowMap=zt,x.state=St,x.info=Gt}Et();const F=new hx(x,N);this.xr=F,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const C=dt.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=dt.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return L},this.setPixelRatio=function(C){C!==void 0&&(L=C,this.setSize(P,U,!1))},this.getSize=function(C){return C.set(P,U)},this.setSize=function(C,Y,Q=!0){if(F.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}P=C,U=Y,e.width=Math.floor(C*L),e.height=Math.floor(Y*L),Q===!0&&(e.style.width=C+"px",e.style.height=Y+"px"),this.setViewport(0,0,C,Y)},this.getDrawingBufferSize=function(C){return C.set(P*L,U*L).floor()},this.setDrawingBufferSize=function(C,Y,Q){P=C,U=Y,L=Q,e.width=Math.floor(C*Q),e.height=Math.floor(Y*Q),this.setViewport(0,0,C,Y)},this.getCurrentViewport=function(C){return C.copy(A)},this.getViewport=function(C){return C.copy(j)},this.setViewport=function(C,Y,Q,tt){C.isVector4?j.set(C.x,C.y,C.z,C.w):j.set(C,Y,Q,tt),St.viewport(A.copy(j).multiplyScalar(L).round())},this.getScissor=function(C){return C.copy($)},this.setScissor=function(C,Y,Q,tt){C.isVector4?$.set(C.x,C.y,C.z,C.w):$.set(C,Y,Q,tt),St.scissor(z.copy($).multiplyScalar(L).round())},this.getScissorTest=function(){return it},this.setScissorTest=function(C){St.setScissorTest(it=C)},this.setOpaqueSort=function(C){q=C},this.setTransparentSort=function(C){Z=C},this.getClearColor=function(C){return C.copy(Yt.getClearColor())},this.setClearColor=function(){Yt.setClearColor.apply(Yt,arguments)},this.getClearAlpha=function(){return Yt.getClearAlpha()},this.setClearAlpha=function(){Yt.setClearAlpha.apply(Yt,arguments)},this.clear=function(C=!0,Y=!0,Q=!0){let tt=0;if(C){let K=!1;if(E!==null){const Mt=E.texture.format;K=Mt===ec||Mt===tc||Mt===Ql}if(K){const Mt=E.texture.type,X=Mt===Si||Mt===ts||Mt===Er||Mt===Gs||Mt===Zl||Mt===jl,et=Yt.getClearColor(),ft=Yt.getClearAlpha(),Rt=et.r,Lt=et.g,wt=et.b;X?(p[0]=Rt,p[1]=Lt,p[2]=wt,p[3]=ft,N.clearBufferuiv(N.COLOR,0,p)):(g[0]=Rt,g[1]=Lt,g[2]=wt,g[3]=ft,N.clearBufferiv(N.COLOR,0,g))}else tt|=N.COLOR_BUFFER_BIT}Y&&(tt|=N.DEPTH_BUFFER_BIT),Q&&(tt|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(tt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",W,!1),e.removeEventListener("webglcontextrestored",ct,!1),e.removeEventListener("webglcontextcreationerror",pt,!1),Ut.dispose(),Jt.dispose(),Nt.dispose(),T.dispose(),J.dispose(),at.dispose(),he.dispose(),V.dispose(),kt.dispose(),F.dispose(),F.removeEventListener("sessionstart",Ee),F.removeEventListener("sessionend",ge),xe.stop()};function W(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function ct(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const C=Gt.autoReset,Y=zt.enabled,Q=zt.autoUpdate,tt=zt.needsUpdate,K=zt.type;Et(),Gt.autoReset=C,zt.enabled=Y,zt.autoUpdate=Q,zt.needsUpdate=tt,zt.type=K}function pt(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Ct(C){const Y=C.target;Y.removeEventListener("dispose",Ct),Pt(Y)}function Pt(C){Kt(C),Nt.remove(C)}function Kt(C){const Y=Nt.get(C).programs;Y!==void 0&&(Y.forEach(function(Q){kt.releaseProgram(Q)}),C.isShaderMaterial&&kt.releaseShaderCache(C))}this.renderBufferDirect=function(C,Y,Q,tt,K,Mt){Y===null&&(Y=Ot);const X=K.isMesh&&K.matrixWorld.determinant()<0,et=Ve(C,Y,Q,tt,K);St.setMaterial(tt,X);let ft=Q.index,Rt=1;if(tt.wireframe===!0){if(ft=lt.getWireframeAttribute(Q),ft===void 0)return;Rt=2}const Lt=Q.drawRange,wt=Q.attributes.position;let Wt=Lt.start*Rt,le=(Lt.start+Lt.count)*Rt;Mt!==null&&(Wt=Math.max(Wt,Mt.start*Rt),le=Math.min(le,(Mt.start+Mt.count)*Rt)),ft!==null?(Wt=Math.max(Wt,0),le=Math.min(le,ft.count)):wt!=null&&(Wt=Math.max(Wt,0),le=Math.min(le,wt.count));const ce=le-Wt;if(ce<0||ce===1/0)return;he.setup(K,tt,et,Q,ft);let ye,Qt=Ft;if(ft!==null&&(ye=rt.get(ft),Qt=se,Qt.setIndex(ye)),K.isMesh)tt.wireframe===!0?(St.setLineWidth(tt.wireframeLinewidth*ut()),Qt.setMode(N.LINES)):Qt.setMode(N.TRIANGLES);else if(K.isLine){let Ht=tt.linewidth;Ht===void 0&&(Ht=1),St.setLineWidth(Ht*ut()),K.isLineSegments?Qt.setMode(N.LINES):K.isLineLoop?Qt.setMode(N.LINE_LOOP):Qt.setMode(N.LINE_STRIP)}else K.isPoints?Qt.setMode(N.POINTS):K.isSprite&&Qt.setMode(N.TRIANGLES);if(K.isBatchedMesh)if(K._multiDrawInstances!==null)Qt.renderMultiDrawInstances(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount,K._multiDrawInstances);else if(dt.get("WEBGL_multi_draw"))Qt.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{const Ht=K._multiDrawStarts,Oe=K._multiDrawCounts,re=K._multiDrawCount,te=ft?rt.get(ft).bytesPerElement:1,ke=Nt.get(tt).currentProgram.getUniforms();for(let Se=0;Se<re;Se++)ke.setValue(N,"_gl_DrawID",Se),Qt.render(Ht[Se]/te,Oe[Se])}else if(K.isInstancedMesh)Qt.renderInstances(Wt,ce,K.count);else if(Q.isInstancedBufferGeometry){const Ht=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Oe=Math.min(Q.instanceCount,Ht);Qt.renderInstances(Wt,ce,Oe)}else Qt.render(Wt,ce)};function ht(C,Y,Q){C.transparent===!0&&C.side===pn&&C.forceSinglePass===!1?(C.side=on,C.needsUpdate=!0,_e(C,Y,Q),C.side=Bi,C.needsUpdate=!0,_e(C,Y,Q),C.side=pn):_e(C,Y,Q)}this.compile=function(C,Y,Q=null){Q===null&&(Q=C),m=Jt.get(Q),m.init(Y),_.push(m),Q.traverseVisible(function(K){K.isLight&&K.layers.test(Y.layers)&&(m.pushLight(K),K.castShadow&&m.pushShadow(K))}),C!==Q&&C.traverseVisible(function(K){K.isLight&&K.layers.test(Y.layers)&&(m.pushLight(K),K.castShadow&&m.pushShadow(K))}),m.setupLights();const tt=new Set;return C.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;const Mt=K.material;if(Mt)if(Array.isArray(Mt))for(let X=0;X<Mt.length;X++){const et=Mt[X];ht(et,Q,K),tt.add(et)}else ht(Mt,Q,K),tt.add(Mt)}),_.pop(),m=null,tt},this.compileAsync=function(C,Y,Q=null){const tt=this.compile(C,Y,Q);return new Promise(K=>{function Mt(){if(tt.forEach(function(X){Nt.get(X).currentProgram.isReady()&&tt.delete(X)}),tt.size===0){K(C);return}setTimeout(Mt,10)}dt.get("KHR_parallel_shader_compile")!==null?Mt():setTimeout(Mt,10)})};let Vt=null;function ne(C){Vt&&Vt(C)}function Ee(){xe.stop()}function ge(){xe.start()}const xe=new cf;xe.setAnimationLoop(ne),typeof self<"u"&&xe.setContext(self),this.setAnimationLoop=function(C){Vt=C,F.setAnimationLoop(C),C===null?xe.stop():xe.start()},F.addEventListener("sessionstart",Ee),F.addEventListener("sessionend",ge),this.render=function(C,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),F.enabled===!0&&F.isPresenting===!0&&(F.cameraAutoUpdate===!0&&F.updateCamera(Y),Y=F.getCamera()),C.isScene===!0&&C.onBeforeRender(x,C,Y,E),m=Jt.get(C,_.length),m.init(Y),_.push(m),yt.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),H.setFromProjectionMatrix(yt),st=this.localClippingEnabled,G=gt.init(this.clippingPlanes,st),v=Ut.get(C,S.length),v.init(),S.push(v),F.enabled===!0&&F.isPresenting===!0){const Mt=x.xr.getDepthSensingMesh();Mt!==null&&gn(Mt,Y,-1/0,x.sortObjects)}gn(C,Y,0,x.sortObjects),v.finish(),x.sortObjects===!0&&v.sort(q,Z),nt=F.enabled===!1||F.isPresenting===!1||F.hasDepthSensing()===!1,nt&&Yt.addToRenderList(v,C),this.info.render.frame++,G===!0&&gt.beginShadows();const Q=m.state.shadowsArray;zt.render(Q,C,Y),G===!0&&gt.endShadows(),this.info.autoReset===!0&&this.info.reset();const tt=v.opaque,K=v.transmissive;if(m.setupLights(),Y.isArrayCamera){const Mt=Y.cameras;if(K.length>0)for(let X=0,et=Mt.length;X<et;X++){const ft=Mt[X];Me(tt,K,C,ft)}nt&&Yt.render(C);for(let X=0,et=Mt.length;X<et;X++){const ft=Mt[X];Ie(v,C,ft,ft.viewport)}}else K.length>0&&Me(tt,K,C,Y),nt&&Yt.render(C),Ie(v,C,Y);E!==null&&(I.updateMultisampleRenderTarget(E),I.updateRenderTargetMipmap(E)),C.isScene===!0&&C.onAfterRender(x,C,Y),he.resetDefaultState(),y=-1,M=null,_.pop(),_.length>0?(m=_[_.length-1],G===!0&&gt.setGlobalState(x.clippingPlanes,m.state.camera)):m=null,S.pop(),S.length>0?v=S[S.length-1]:v=null};function gn(C,Y,Q,tt){if(C.visible===!1)return;if(C.layers.test(Y.layers)){if(C.isGroup)Q=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(Y);else if(C.isLight)m.pushLight(C),C.castShadow&&m.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||H.intersectsSprite(C)){tt&&_t.setFromMatrixPosition(C.matrixWorld).applyMatrix4(yt);const X=at.update(C),et=C.material;et.visible&&v.push(C,X,et,Q,_t.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||H.intersectsObject(C))){const X=at.update(C),et=C.material;if(tt&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),_t.copy(C.boundingSphere.center)):(X.boundingSphere===null&&X.computeBoundingSphere(),_t.copy(X.boundingSphere.center)),_t.applyMatrix4(C.matrixWorld).applyMatrix4(yt)),Array.isArray(et)){const ft=X.groups;for(let Rt=0,Lt=ft.length;Rt<Lt;Rt++){const wt=ft[Rt],Wt=et[wt.materialIndex];Wt&&Wt.visible&&v.push(C,X,Wt,Q,_t.z,wt)}}else et.visible&&v.push(C,X,et,Q,_t.z,null)}}const Mt=C.children;for(let X=0,et=Mt.length;X<et;X++)gn(Mt[X],Y,Q,tt)}function Ie(C,Y,Q,tt){const K=C.opaque,Mt=C.transmissive,X=C.transparent;m.setupLightsView(Q),G===!0&&gt.setGlobalState(x.clippingPlanes,Q),tt&&St.viewport(A.copy(tt)),K.length>0&&fe(K,Y,Q),Mt.length>0&&fe(Mt,Y,Q),X.length>0&&fe(X,Y,Q),St.buffers.depth.setTest(!0),St.buffers.depth.setMask(!0),St.buffers.color.setMask(!0),St.setPolygonOffset(!1)}function Me(C,Y,Q,tt){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[tt.id]===void 0&&(m.state.transmissionRenderTarget[tt.id]=new Cn(1,1,{generateMipmaps:!0,type:dt.has("EXT_color_buffer_half_float")||dt.has("EXT_color_buffer_float")?ti:Si,minFilter:ji,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ue.workingColorSpace}));const Mt=m.state.transmissionRenderTarget[tt.id],X=tt.viewport||A;Mt.setSize(X.z,X.w);const et=x.getRenderTarget();x.setRenderTarget(Mt),x.getClearColor(O),k=x.getClearAlpha(),k<1&&x.setClearColor(16777215,.5),x.clear(),nt&&Yt.render(Q);const ft=x.toneMapping;x.toneMapping=Oi;const Rt=tt.viewport;if(tt.viewport!==void 0&&(tt.viewport=void 0),m.setupLightsView(tt),G===!0&&gt.setGlobalState(x.clippingPlanes,tt),fe(C,Q,tt),I.updateMultisampleRenderTarget(Mt),I.updateRenderTargetMipmap(Mt),dt.has("WEBGL_multisampled_render_to_texture")===!1){let Lt=!1;for(let wt=0,Wt=Y.length;wt<Wt;wt++){const le=Y[wt],ce=le.object,ye=le.geometry,Qt=le.material,Ht=le.group;if(Qt.side===pn&&ce.layers.test(tt.layers)){const Oe=Qt.side;Qt.side=on,Qt.needsUpdate=!0,Ke(ce,Q,tt,ye,Qt,Ht),Qt.side=Oe,Qt.needsUpdate=!0,Lt=!0}}Lt===!0&&(I.updateMultisampleRenderTarget(Mt),I.updateRenderTargetMipmap(Mt))}x.setRenderTarget(et),x.setClearColor(O,k),Rt!==void 0&&(tt.viewport=Rt),x.toneMapping=ft}function fe(C,Y,Q){const tt=Y.isScene===!0?Y.overrideMaterial:null;for(let K=0,Mt=C.length;K<Mt;K++){const X=C[K],et=X.object,ft=X.geometry,Rt=tt===null?X.material:tt,Lt=X.group;et.layers.test(Q.layers)&&Ke(et,Y,Q,ft,Rt,Lt)}}function Ke(C,Y,Q,tt,K,Mt){C.onBeforeRender(x,Y,Q,tt,K,Mt),C.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),K.onBeforeRender(x,Y,Q,tt,C,Mt),K.transparent===!0&&K.side===pn&&K.forceSinglePass===!1?(K.side=on,K.needsUpdate=!0,x.renderBufferDirect(Q,Y,tt,K,C,Mt),K.side=Bi,K.needsUpdate=!0,x.renderBufferDirect(Q,Y,tt,K,C,Mt),K.side=pn):x.renderBufferDirect(Q,Y,tt,K,C,Mt),C.onAfterRender(x,Y,Q,tt,K,Mt)}function _e(C,Y,Q){Y.isScene!==!0&&(Y=Ot);const tt=Nt.get(C),K=m.state.lights,Mt=m.state.shadowsArray,X=K.state.version,et=kt.getParameters(C,K.state,Mt,Y,Q),ft=kt.getProgramCacheKey(et);let Rt=tt.programs;tt.environment=C.isMeshStandardMaterial?Y.environment:null,tt.fog=Y.fog,tt.envMap=(C.isMeshStandardMaterial?J:T).get(C.envMap||tt.environment),tt.envMapRotation=tt.environment!==null&&C.envMap===null?Y.environmentRotation:C.envMapRotation,Rt===void 0&&(C.addEventListener("dispose",Ct),Rt=new Map,tt.programs=Rt);let Lt=Rt.get(ft);if(Lt!==void 0){if(tt.currentProgram===Lt&&tt.lightsStateVersion===X)return Ae(C,et),Lt}else et.uniforms=kt.getUniforms(C),C.onBeforeCompile(et,x),Lt=kt.acquireProgram(et,ft),Rt.set(ft,Lt),tt.uniforms=et.uniforms;const wt=tt.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(wt.clippingPlanes=gt.uniform),Ae(C,et),tt.needsLights=bn(C),tt.lightsStateVersion=X,tt.needsLights&&(wt.ambientLightColor.value=K.state.ambient,wt.lightProbe.value=K.state.probe,wt.directionalLights.value=K.state.directional,wt.directionalLightShadows.value=K.state.directionalShadow,wt.spotLights.value=K.state.spot,wt.spotLightShadows.value=K.state.spotShadow,wt.rectAreaLights.value=K.state.rectArea,wt.ltc_1.value=K.state.rectAreaLTC1,wt.ltc_2.value=K.state.rectAreaLTC2,wt.pointLights.value=K.state.point,wt.pointLightShadows.value=K.state.pointShadow,wt.hemisphereLights.value=K.state.hemi,wt.directionalShadowMap.value=K.state.directionalShadowMap,wt.directionalShadowMatrix.value=K.state.directionalShadowMatrix,wt.spotShadowMap.value=K.state.spotShadowMap,wt.spotLightMatrix.value=K.state.spotLightMatrix,wt.spotLightMap.value=K.state.spotLightMap,wt.pointShadowMap.value=K.state.pointShadowMap,wt.pointShadowMatrix.value=K.state.pointShadowMatrix),tt.currentProgram=Lt,tt.uniformsList=null,Lt}function De(C){if(C.uniformsList===null){const Y=C.currentProgram.getUniforms();C.uniformsList=bo.seqWithValue(Y.seq,C.uniforms)}return C.uniformsList}function Ae(C,Y){const Q=Nt.get(C);Q.outputColorSpace=Y.outputColorSpace,Q.batching=Y.batching,Q.batchingColor=Y.batchingColor,Q.instancing=Y.instancing,Q.instancingColor=Y.instancingColor,Q.instancingMorph=Y.instancingMorph,Q.skinning=Y.skinning,Q.morphTargets=Y.morphTargets,Q.morphNormals=Y.morphNormals,Q.morphColors=Y.morphColors,Q.morphTargetsCount=Y.morphTargetsCount,Q.numClippingPlanes=Y.numClippingPlanes,Q.numIntersection=Y.numClipIntersection,Q.vertexAlphas=Y.vertexAlphas,Q.vertexTangents=Y.vertexTangents,Q.toneMapping=Y.toneMapping}function Ve(C,Y,Q,tt,K){Y.isScene!==!0&&(Y=Ot),I.resetTextureUnits();const Mt=Y.fog,X=tt.isMeshStandardMaterial?Y.environment:null,et=E===null?x.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:Ys,ft=(tt.isMeshStandardMaterial?J:T).get(tt.envMap||X),Rt=tt.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,Lt=!!Q.attributes.tangent&&(!!tt.normalMap||tt.anisotropy>0),wt=!!Q.morphAttributes.position,Wt=!!Q.morphAttributes.normal,le=!!Q.morphAttributes.color;let ce=Oi;tt.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(ce=x.toneMapping);const ye=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,Qt=ye!==void 0?ye.length:0,Ht=Nt.get(tt),Oe=m.state.lights;if(G===!0&&(st===!0||C!==M)){const We=C===M&&tt.id===y;gt.setState(tt,C,We)}let re=!1;tt.version===Ht.__version?(Ht.needsLights&&Ht.lightsStateVersion!==Oe.state.version||Ht.outputColorSpace!==et||K.isBatchedMesh&&Ht.batching===!1||!K.isBatchedMesh&&Ht.batching===!0||K.isBatchedMesh&&Ht.batchingColor===!0&&K.colorTexture===null||K.isBatchedMesh&&Ht.batchingColor===!1&&K.colorTexture!==null||K.isInstancedMesh&&Ht.instancing===!1||!K.isInstancedMesh&&Ht.instancing===!0||K.isSkinnedMesh&&Ht.skinning===!1||!K.isSkinnedMesh&&Ht.skinning===!0||K.isInstancedMesh&&Ht.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Ht.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Ht.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Ht.instancingMorph===!1&&K.morphTexture!==null||Ht.envMap!==ft||tt.fog===!0&&Ht.fog!==Mt||Ht.numClippingPlanes!==void 0&&(Ht.numClippingPlanes!==gt.numPlanes||Ht.numIntersection!==gt.numIntersection)||Ht.vertexAlphas!==Rt||Ht.vertexTangents!==Lt||Ht.morphTargets!==wt||Ht.morphNormals!==Wt||Ht.morphColors!==le||Ht.toneMapping!==ce||Ht.morphTargetsCount!==Qt)&&(re=!0):(re=!0,Ht.__version=tt.version);let te=Ht.currentProgram;re===!0&&(te=_e(tt,Y,K));let ke=!1,Se=!1,Gn=!1;const ae=te.getUniforms(),oe=Ht.uniforms;if(St.useProgram(te.program)&&(ke=!0,Se=!0,Gn=!0),tt.id!==y&&(y=tt.id,Se=!0),ke||M!==C){St.buffers.depth.getReversed()?(ot.copy(C.projectionMatrix),rp(ot),op(ot),ae.setValue(N,"projectionMatrix",ot)):ae.setValue(N,"projectionMatrix",C.projectionMatrix),ae.setValue(N,"viewMatrix",C.matrixWorldInverse);const Pn=ae.map.cameraPosition;Pn!==void 0&&Pn.setValue(N,mt.setFromMatrixPosition(C.matrixWorld)),At.logarithmicDepthBuffer&&ae.setValue(N,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(tt.isMeshPhongMaterial||tt.isMeshToonMaterial||tt.isMeshLambertMaterial||tt.isMeshBasicMaterial||tt.isMeshStandardMaterial||tt.isShaderMaterial)&&ae.setValue(N,"isOrthographic",C.isOrthographicCamera===!0),M!==C&&(M=C,Se=!0,Gn=!0)}if(K.isSkinnedMesh){ae.setOptional(N,K,"bindMatrix"),ae.setOptional(N,K,"bindMatrixInverse");const We=K.skeleton;We&&(We.boneTexture===null&&We.computeBoneTexture(),ae.setValue(N,"boneTexture",We.boneTexture,I))}K.isBatchedMesh&&(ae.setOptional(N,K,"batchingTexture"),ae.setValue(N,"batchingTexture",K._matricesTexture,I),ae.setOptional(N,K,"batchingIdTexture"),ae.setValue(N,"batchingIdTexture",K._indirectTexture,I),ae.setOptional(N,K,"batchingColorTexture"),K._colorsTexture!==null&&ae.setValue(N,"batchingColorTexture",K._colorsTexture,I));const Hn=Q.morphAttributes;if((Hn.position!==void 0||Hn.normal!==void 0||Hn.color!==void 0)&&$t.update(K,Q,te),(Se||Ht.receiveShadow!==K.receiveShadow)&&(Ht.receiveShadow=K.receiveShadow,ae.setValue(N,"receiveShadow",K.receiveShadow)),tt.isMeshGouraudMaterial&&tt.envMap!==null&&(oe.envMap.value=ft,oe.flipEnvMap.value=ft.isCubeTexture&&ft.isRenderTargetTexture===!1?-1:1),tt.isMeshStandardMaterial&&tt.envMap===null&&Y.environment!==null&&(oe.envMapIntensity.value=Y.environmentIntensity),Se&&(ae.setValue(N,"toneMappingExposure",x.toneMappingExposure),Ht.needsLights&&Fr(oe,Gn),Mt&&tt.fog===!0&&bt.refreshFogUniforms(oe,Mt),bt.refreshMaterialUniforms(oe,tt,L,U,m.state.transmissionRenderTarget[C.id]),bo.upload(N,De(Ht),oe,I)),tt.isShaderMaterial&&tt.uniformsNeedUpdate===!0&&(bo.upload(N,De(Ht),oe,I),tt.uniformsNeedUpdate=!1),tt.isSpriteMaterial&&ae.setValue(N,"center",K.center),ae.setValue(N,"modelViewMatrix",K.modelViewMatrix),ae.setValue(N,"normalMatrix",K.normalMatrix),ae.setValue(N,"modelMatrix",K.matrixWorld),tt.isShaderMaterial||tt.isRawShaderMaterial){const We=tt.uniformsGroups;for(let Pn=0,wi=We.length;Pn<wi;Pn++){const Ec=We[Pn];V.update(Ec,te),V.bind(Ec,te)}}return te}function Fr(C,Y){C.ambientLightColor.needsUpdate=Y,C.lightProbe.needsUpdate=Y,C.directionalLights.needsUpdate=Y,C.directionalLightShadows.needsUpdate=Y,C.pointLights.needsUpdate=Y,C.pointLightShadows.needsUpdate=Y,C.spotLights.needsUpdate=Y,C.spotLightShadows.needsUpdate=Y,C.rectAreaLights.needsUpdate=Y,C.hemisphereLights.needsUpdate=Y}function bn(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(C,Y,Q){Nt.get(C.texture).__webglTexture=Y,Nt.get(C.depthTexture).__webglTexture=Q;const tt=Nt.get(C);tt.__hasExternalTextures=!0,tt.__autoAllocateDepthBuffer=Q===void 0,tt.__autoAllocateDepthBuffer||dt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),tt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,Y){const Q=Nt.get(C);Q.__webglFramebuffer=Y,Q.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(C,Y=0,Q=0){E=C,b=Y,w=Q;let tt=!0,K=null,Mt=!1,X=!1;if(C){const ft=Nt.get(C);if(ft.__useDefaultFramebuffer!==void 0)St.bindFramebuffer(N.FRAMEBUFFER,null),tt=!1;else if(ft.__webglFramebuffer===void 0)I.setupRenderTarget(C);else if(ft.__hasExternalTextures)I.rebindTextures(C,Nt.get(C.texture).__webglTexture,Nt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const wt=C.depthTexture;if(ft.__boundDepthTexture!==wt){if(wt!==null&&Nt.has(wt)&&(C.width!==wt.image.width||C.height!==wt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(C)}}const Rt=C.texture;(Rt.isData3DTexture||Rt.isDataArrayTexture||Rt.isCompressedArrayTexture)&&(X=!0);const Lt=Nt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Lt[Y])?K=Lt[Y][Q]:K=Lt[Y],Mt=!0):C.samples>0&&I.useMultisampledRTT(C)===!1?K=Nt.get(C).__webglMultisampledFramebuffer:Array.isArray(Lt)?K=Lt[Q]:K=Lt,A.copy(C.viewport),z.copy(C.scissor),D=C.scissorTest}else A.copy(j).multiplyScalar(L).floor(),z.copy($).multiplyScalar(L).floor(),D=it;if(St.bindFramebuffer(N.FRAMEBUFFER,K)&&tt&&St.drawBuffers(C,K),St.viewport(A),St.scissor(z),St.setScissorTest(D),Mt){const ft=Nt.get(C.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ft.__webglTexture,Q)}else if(X){const ft=Nt.get(C.texture),Rt=Y||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,ft.__webglTexture,Q||0,Rt)}y=-1},this.readRenderTargetPixels=function(C,Y,Q,tt,K,Mt,X){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let et=Nt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&X!==void 0&&(et=et[X]),et){St.bindFramebuffer(N.FRAMEBUFFER,et);try{const ft=C.texture,Rt=ft.format,Lt=ft.type;if(!At.textureFormatReadable(Rt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!At.textureTypeReadable(Lt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=C.width-tt&&Q>=0&&Q<=C.height-K&&N.readPixels(Y,Q,tt,K,Zt.convert(Rt),Zt.convert(Lt),Mt)}finally{const ft=E!==null?Nt.get(E).__webglFramebuffer:null;St.bindFramebuffer(N.FRAMEBUFFER,ft)}}},this.readRenderTargetPixelsAsync=async function(C,Y,Q,tt,K,Mt,X){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let et=Nt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&X!==void 0&&(et=et[X]),et){const ft=C.texture,Rt=ft.format,Lt=ft.type;if(!At.textureFormatReadable(Rt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!At.textureTypeReadable(Lt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Y>=0&&Y<=C.width-tt&&Q>=0&&Q<=C.height-K){St.bindFramebuffer(N.FRAMEBUFFER,et);const wt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,wt),N.bufferData(N.PIXEL_PACK_BUFFER,Mt.byteLength,N.STREAM_READ),N.readPixels(Y,Q,tt,K,Zt.convert(Rt),Zt.convert(Lt),0);const Wt=E!==null?Nt.get(E).__webglFramebuffer:null;St.bindFramebuffer(N.FRAMEBUFFER,Wt);const le=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await sp(N,le,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,wt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,Mt),N.deleteBuffer(wt),N.deleteSync(le),Mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,Y=null,Q=0){C.isTexture!==!0&&(hr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Y=arguments[0]||null,C=arguments[1]);const tt=Math.pow(2,-Q),K=Math.floor(C.image.width*tt),Mt=Math.floor(C.image.height*tt),X=Y!==null?Y.x:0,et=Y!==null?Y.y:0;I.setTexture2D(C,0),N.copyTexSubImage2D(N.TEXTURE_2D,Q,0,0,X,et,K,Mt),St.unbindTexture()},this.copyTextureToTexture=function(C,Y,Q=null,tt=null,K=0){C.isTexture!==!0&&(hr("WebGLRenderer: copyTextureToTexture function signature has changed."),tt=arguments[0]||null,C=arguments[1],Y=arguments[2],K=arguments[3]||0,Q=null);let Mt,X,et,ft,Rt,Lt,wt,Wt,le;const ce=C.isCompressedTexture?C.mipmaps[K]:C.image;Q!==null?(Mt=Q.max.x-Q.min.x,X=Q.max.y-Q.min.y,et=Q.isBox3?Q.max.z-Q.min.z:1,ft=Q.min.x,Rt=Q.min.y,Lt=Q.isBox3?Q.min.z:0):(Mt=ce.width,X=ce.height,et=ce.depth||1,ft=0,Rt=0,Lt=0),tt!==null?(wt=tt.x,Wt=tt.y,le=tt.z):(wt=0,Wt=0,le=0);const ye=Zt.convert(Y.format),Qt=Zt.convert(Y.type);let Ht;Y.isData3DTexture?(I.setTexture3D(Y,0),Ht=N.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(I.setTexture2DArray(Y,0),Ht=N.TEXTURE_2D_ARRAY):(I.setTexture2D(Y,0),Ht=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,Y.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,Y.unpackAlignment);const Oe=N.getParameter(N.UNPACK_ROW_LENGTH),re=N.getParameter(N.UNPACK_IMAGE_HEIGHT),te=N.getParameter(N.UNPACK_SKIP_PIXELS),ke=N.getParameter(N.UNPACK_SKIP_ROWS),Se=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,ce.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ce.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,ft),N.pixelStorei(N.UNPACK_SKIP_ROWS,Rt),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Lt);const Gn=C.isDataArrayTexture||C.isData3DTexture,ae=Y.isDataArrayTexture||Y.isData3DTexture;if(C.isRenderTargetTexture||C.isDepthTexture){const oe=Nt.get(C),Hn=Nt.get(Y),We=Nt.get(oe.__renderTarget),Pn=Nt.get(Hn.__renderTarget);St.bindFramebuffer(N.READ_FRAMEBUFFER,We.__webglFramebuffer),St.bindFramebuffer(N.DRAW_FRAMEBUFFER,Pn.__webglFramebuffer);for(let wi=0;wi<et;wi++)Gn&&N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Nt.get(C).__webglTexture,K,Lt+wi),C.isDepthTexture?(ae&&N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Nt.get(Y).__webglTexture,K,le+wi),N.blitFramebuffer(ft,Rt,Mt,X,wt,Wt,Mt,X,N.DEPTH_BUFFER_BIT,N.NEAREST)):ae?N.copyTexSubImage3D(Ht,K,wt,Wt,le+wi,ft,Rt,Mt,X):N.copyTexSubImage2D(Ht,K,wt,Wt,le+wi,ft,Rt,Mt,X);St.bindFramebuffer(N.READ_FRAMEBUFFER,null),St.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else ae?C.isDataTexture||C.isData3DTexture?N.texSubImage3D(Ht,K,wt,Wt,le,Mt,X,et,ye,Qt,ce.data):Y.isCompressedArrayTexture?N.compressedTexSubImage3D(Ht,K,wt,Wt,le,Mt,X,et,ye,ce.data):N.texSubImage3D(Ht,K,wt,Wt,le,Mt,X,et,ye,Qt,ce):C.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,K,wt,Wt,Mt,X,ye,Qt,ce.data):C.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,K,wt,Wt,ce.width,ce.height,ye,ce.data):N.texSubImage2D(N.TEXTURE_2D,K,wt,Wt,Mt,X,ye,Qt,ce);N.pixelStorei(N.UNPACK_ROW_LENGTH,Oe),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,re),N.pixelStorei(N.UNPACK_SKIP_PIXELS,te),N.pixelStorei(N.UNPACK_SKIP_ROWS,ke),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Se),K===0&&Y.generateMipmaps&&N.generateMipmap(Ht),St.unbindTexture()},this.copyTextureToTexture3D=function(C,Y,Q=null,tt=null,K=0){return C.isTexture!==!0&&(hr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Q=arguments[0]||null,tt=arguments[1]||null,C=arguments[2],Y=arguments[3],K=arguments[4]||0),hr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,Y,Q,tt,K)},this.initRenderTarget=function(C){Nt.get(C).__webglFramebuffer===void 0&&I.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?I.setTextureCube(C,0):C.isData3DTexture?I.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?I.setTexture2DArray(C,0):I.setTexture2D(C,0),St.unbindTexture()},this.resetState=function(){b=0,w=0,E=null,St.reset(),he.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=ue._getDrawingBufferColorSpace(t),e.unpackColorSpace=ue._getUnpackColorSpace()}}class ac{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Bt(t),this.near=e,this.far=i}clone(){return new ac(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Su extends Ye{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ii,this.environmentIntensity=1,this.environmentRotation=new ii,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class lc extends tn{constructor(t=null,e=1,i=1,s,r,o,a,l,c=yn,u=yn,f,h){super(null,o,a,l,c,u,s,r,f,h),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Il extends an{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Ms=new me,bu=new me,so=[],Eu=new ss,gx=new me,nr=new Le,ir=new Dr;class vx extends Le{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Il(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,gx)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ss),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ms),Eu.copy(t.boundingBox).applyMatrix4(Ms),this.boundingBox.union(Eu)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Dr),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ms),ir.copy(t.boundingSphere).applyMatrix4(Ms),this.boundingSphere.union(ir)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){const i=this.matrixWorld,s=this.count;if(nr.geometry=this.geometry,nr.material=this.material,nr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ir.copy(this.boundingSphere),ir.applyMatrix4(i),t.ray.intersectsSphere(ir)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ms),bu.multiplyMatrices(i,Ms),nr.matrixWorld=bu,nr.raycast(t,so);for(let o=0,a=so.length;o<a;o++){const l=so[o];l.instanceId=r,l.object=this,e.push(l)}so.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Il(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new lc(new Float32Array(s*this.count),s,this.count,Jl,Jn));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<i.length;c++)o+=i[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Ho extends tn{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class si{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const i=this.getLengths();let s=0;const r=i.length;let o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);const u=i[s],h=i[s+1]-u,d=(o-u)/h;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new xt:new B);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){const i=new B,s=[],r=[],o=[],a=new B,l=new me;for(let d=0;d<=t;d++){const p=d/t;s[d]=this.getTangentAt(p,new B)}r[0]=new B,o[0]=new B;let c=Number.MAX_VALUE;const u=Math.abs(s[0].x),f=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=c&&(c=u,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),h<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();const p=Math.acos(He(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(He(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class cc extends si{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new xt){const i=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=l-this.aX,d=c-this.aY;l=h*u-d*f+this.aX,c=h*f+d*u+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class xx extends cc{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function uc(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,f){let h=(o-r)/c-(a-r)/(c+u)+(a-o)/u,d=(a-o)/u-(l-o)/(u+f)+(l-a)/f;h*=u,d*=u,s(o,a,h,d)},calc:function(r){const o=r*r,a=o*r;return n+t*r+e*o+i*a}}}const ro=new B,Sa=new uc,ba=new uc,Ea=new uc;class pf extends si{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new B){const i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(ro.subVectors(s[0],s[1]).add(s[0]),c=ro);const f=s[a%r],h=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(ro.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=ro),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let p=Math.pow(c.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d),v=Math.pow(h.distanceToSquared(u),d);g<1e-4&&(g=1),p<1e-4&&(p=g),v<1e-4&&(v=g),Sa.initNonuniformCatmullRom(c.x,f.x,h.x,u.x,p,g,v),ba.initNonuniformCatmullRom(c.y,f.y,h.y,u.y,p,g,v),Ea.initNonuniformCatmullRom(c.z,f.z,h.z,u.z,p,g,v)}else this.curveType==="catmullrom"&&(Sa.initCatmullRom(c.x,f.x,h.x,u.x,this.tension),ba.initCatmullRom(c.y,f.y,h.y,u.y,this.tension),Ea.initCatmullRom(c.z,f.z,h.z,u.z,this.tension));return i.set(Sa.calc(l),ba.calc(l),Ea.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new B().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function wu(n,t,e,i,s){const r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function _x(n,t){const e=1-n;return e*e*t}function Mx(n,t){return 2*(1-n)*n*t}function yx(n,t){return n*n*t}function xr(n,t,e,i){return _x(n,t)+Mx(n,e)+yx(n,i)}function Sx(n,t){const e=1-n;return e*e*e*t}function bx(n,t){const e=1-n;return 3*e*e*n*t}function Ex(n,t){return 3*(1-n)*n*n*t}function wx(n,t){return n*n*n*t}function _r(n,t,e,i,s){return Sx(n,t)+bx(n,e)+Ex(n,i)+wx(n,s)}class mf extends si{constructor(t=new xt,e=new xt,i=new xt,s=new xt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new xt){const i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(_r(t,s.x,r.x,o.x,a.x),_r(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Tx extends si{constructor(t=new B,e=new B,i=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new B){const i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(_r(t,s.x,r.x,o.x,a.x),_r(t,s.y,r.y,o.y,a.y),_r(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class gf extends si{constructor(t=new xt,e=new xt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new xt){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new xt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ax extends si{constructor(t=new B,e=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new B){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new B){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class vf extends si{constructor(t=new xt,e=new xt,i=new xt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new xt){const i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(xr(t,s.x,r.x,o.x),xr(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class xf extends si{constructor(t=new B,e=new B,i=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new B){const i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(xr(t,s.x,r.x,o.x),xr(t,s.y,r.y,o.y),xr(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class _f extends si{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new xt){const i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return i.set(wu(a,l.x,c.x,u.x,f.x),wu(a,l.y,c.y,u.y,f.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new xt().fromArray(s))}return this}}var Io=Object.freeze({__proto__:null,ArcCurve:xx,CatmullRomCurve3:pf,CubicBezierCurve:mf,CubicBezierCurve3:Tx,EllipseCurve:cc,LineCurve:gf,LineCurve3:Ax,QuadraticBezierCurve:vf,QuadraticBezierCurve3:xf,SplineCurve:_f});class Rx extends si{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Io[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=i){const o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const u=l[c];i&&i.equals(u)||(e.push(u),i=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(new Io[s.type]().fromJSON(s))}return this}}class Tu extends Rx{constructor(t){super(),this.type="Path",this.currentPoint=new xt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new gf(this.currentPoint.clone(),new xt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){const r=new vf(this.currentPoint.clone(),new xt(t,e),new xt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){const a=new mf(this.currentPoint.clone(),new xt(t,e),new xt(i,s),new xt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new _f(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){const c=new cc(t,e,i,s,r,o,a,l);if(this.curves.length>0){const f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Ws extends Te{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],l=[],c=new B,u=new xt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,h=3;f<=e;f++,h+=3){const d=i+f/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[h]/t+1)/2,u.y=(o[h+1]/t+1)/2,l.push(u.x,u.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new jt(o,3)),this.setAttribute("normal",new jt(a,3)),this.setAttribute("uv",new jt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ws(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class $e extends Te{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const u=[],f=[],h=[],d=[];let p=0;const g=[],v=i/2;let m=0;S(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(u),this.setAttribute("position",new jt(f,3)),this.setAttribute("normal",new jt(h,3)),this.setAttribute("uv",new jt(d,2));function S(){const x=new B,R=new B;let b=0;const w=(e-t)/i;for(let E=0;E<=r;E++){const y=[],M=E/r,A=M*(e-t)+t;for(let z=0;z<=s;z++){const D=z/s,O=D*l+a,k=Math.sin(O),P=Math.cos(O);R.x=A*k,R.y=-M*i+v,R.z=A*P,f.push(R.x,R.y,R.z),x.set(k,w,P).normalize(),h.push(x.x,x.y,x.z),d.push(D,1-M),y.push(p++)}g.push(y)}for(let E=0;E<s;E++)for(let y=0;y<r;y++){const M=g[y][E],A=g[y+1][E],z=g[y+1][E+1],D=g[y][E+1];(t>0||y!==0)&&(u.push(M,A,D),b+=3),(e>0||y!==r-1)&&(u.push(A,z,D),b+=3)}c.addGroup(m,b,0),m+=b}function _(x){const R=p,b=new xt,w=new B;let E=0;const y=x===!0?t:e,M=x===!0?1:-1;for(let z=1;z<=s;z++)f.push(0,v*M,0),h.push(0,M,0),d.push(.5,.5),p++;const A=p;for(let z=0;z<=s;z++){const O=z/s*l+a,k=Math.cos(O),P=Math.sin(O);w.x=y*P,w.y=v*M,w.z=y*k,f.push(w.x,w.y,w.z),h.push(0,M,0),b.x=k*.5+.5,b.y=P*.5*M+.5,d.push(b.x,b.y),p++}for(let z=0;z<s;z++){const D=R+z,O=A+z;x===!0?u.push(O,O+1,D):u.push(O+1,O,D),E+=3}c.addGroup(m,E,x===!0?1:2),m+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Mr extends $e{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new Mr(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class hc extends Te{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};const r=[],o=[];a(s),c(i),u(),this.setAttribute("position",new jt(r,3)),this.setAttribute("normal",new jt(r.slice(),3)),this.setAttribute("uv",new jt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(S){const _=new B,x=new B,R=new B;for(let b=0;b<e.length;b+=3)d(e[b+0],_),d(e[b+1],x),d(e[b+2],R),l(_,x,R,S)}function l(S,_,x,R){const b=R+1,w=[];for(let E=0;E<=b;E++){w[E]=[];const y=S.clone().lerp(x,E/b),M=_.clone().lerp(x,E/b),A=b-E;for(let z=0;z<=A;z++)z===0&&E===b?w[E][z]=y:w[E][z]=y.clone().lerp(M,z/A)}for(let E=0;E<b;E++)for(let y=0;y<2*(b-E)-1;y++){const M=Math.floor(y/2);y%2===0?(h(w[E][M+1]),h(w[E+1][M]),h(w[E][M])):(h(w[E][M+1]),h(w[E+1][M+1]),h(w[E+1][M]))}}function c(S){const _=new B;for(let x=0;x<r.length;x+=3)_.x=r[x+0],_.y=r[x+1],_.z=r[x+2],_.normalize().multiplyScalar(S),r[x+0]=_.x,r[x+1]=_.y,r[x+2]=_.z}function u(){const S=new B;for(let _=0;_<r.length;_+=3){S.x=r[_+0],S.y=r[_+1],S.z=r[_+2];const x=v(S)/2/Math.PI+.5,R=m(S)/Math.PI+.5;o.push(x,1-R)}p(),f()}function f(){for(let S=0;S<o.length;S+=6){const _=o[S+0],x=o[S+2],R=o[S+4],b=Math.max(_,x,R),w=Math.min(_,x,R);b>.9&&w<.1&&(_<.2&&(o[S+0]+=1),x<.2&&(o[S+2]+=1),R<.2&&(o[S+4]+=1))}}function h(S){r.push(S.x,S.y,S.z)}function d(S,_){const x=S*3;_.x=t[x+0],_.y=t[x+1],_.z=t[x+2]}function p(){const S=new B,_=new B,x=new B,R=new B,b=new xt,w=new xt,E=new xt;for(let y=0,M=0;y<r.length;y+=9,M+=6){S.set(r[y+0],r[y+1],r[y+2]),_.set(r[y+3],r[y+4],r[y+5]),x.set(r[y+6],r[y+7],r[y+8]),b.set(o[M+0],o[M+1]),w.set(o[M+2],o[M+3]),E.set(o[M+4],o[M+5]),R.copy(S).add(_).add(x).divideScalar(3);const A=v(R);g(b,M+0,S,A),g(w,M+2,_,A),g(E,M+4,x,A)}}function g(S,_,x,R){R<0&&S.x===1&&(o[_]=S.x-1),x.x===0&&x.z===0&&(o[_]=R/2/Math.PI+.5)}function v(S){return Math.atan2(S.z,-S.x)}function m(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new hc(t.vertices,t.indices,t.radius,t.details)}}class Ur extends Tu{constructor(t){super(t),this.uuid=is(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(new Tu().fromJSON(s))}return this}}const Cx={triangulate:function(n,t,e=2){const i=t&&t.length,s=i?t[0]*e:n.length;let r=Mf(n,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c,u,f,h,d;if(i&&(r=Ux(n,t,r,e)),n.length>80*e){a=c=n[0],l=u=n[1];for(let p=e;p<s;p+=e)f=n[p],h=n[p+1],f<a&&(a=f),h<l&&(l=h),f>c&&(c=f),h>u&&(u=h);d=Math.max(c-a,u-l),d=d!==0?32767/d:0}return Tr(r,o,e,a,l,d,0),o}};function Mf(n,t,e,i,s){let r,o;if(s===Xx(n,t,e,i)>0)for(r=t;r<e;r+=i)o=Au(r,n[r],n[r+1],o);else for(r=e-i;r>=t;r-=i)o=Au(r,n[r],n[r+1],o);return o&&Vo(o,o.next)&&(Rr(o),o=o.next),o}function ns(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Vo(e,e.next)||we(e.prev,e,e.next)===0)){if(Rr(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Tr(n,t,e,i,s,r,o){if(!n)return;!o&&r&&Bx(n,i,s,r);let a=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,r?Lx(n,i,s,r):Px(n)){t.push(l.i/e|0),t.push(n.i/e|0),t.push(c.i/e|0),Rr(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=Ix(ns(n),t,e),Tr(n,t,e,i,s,r,2)):o===2&&Dx(n,t,e,i,s,r):Tr(ns(n),t,e,i,s,r,1);break}}}function Px(n){const t=n.prev,e=n,i=n.next;if(we(t,e,i)>=0)return!1;const s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,u=s<r?s<o?s:o:r<o?r:o,f=a<l?a<c?a:c:l<c?l:c,h=s>r?s>o?s:o:r>o?r:o,d=a>l?a>c?a:c:l>c?l:c;let p=i.next;for(;p!==t;){if(p.x>=u&&p.x<=h&&p.y>=f&&p.y<=d&&Ps(s,a,r,l,o,c,p.x,p.y)&&we(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Lx(n,t,e,i){const s=n.prev,r=n,o=n.next;if(we(s,r,o)>=0)return!1;const a=s.x,l=r.x,c=o.x,u=s.y,f=r.y,h=o.y,d=a<l?a<c?a:c:l<c?l:c,p=u<f?u<h?u:h:f<h?f:h,g=a>l?a>c?a:c:l>c?l:c,v=u>f?u>h?u:h:f>h?f:h,m=Dl(d,p,t,e,i),S=Dl(g,v,t,e,i);let _=n.prevZ,x=n.nextZ;for(;_&&_.z>=m&&x&&x.z<=S;){if(_.x>=d&&_.x<=g&&_.y>=p&&_.y<=v&&_!==s&&_!==o&&Ps(a,u,l,f,c,h,_.x,_.y)&&we(_.prev,_,_.next)>=0||(_=_.prevZ,x.x>=d&&x.x<=g&&x.y>=p&&x.y<=v&&x!==s&&x!==o&&Ps(a,u,l,f,c,h,x.x,x.y)&&we(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;_&&_.z>=m;){if(_.x>=d&&_.x<=g&&_.y>=p&&_.y<=v&&_!==s&&_!==o&&Ps(a,u,l,f,c,h,_.x,_.y)&&we(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;x&&x.z<=S;){if(x.x>=d&&x.x<=g&&x.y>=p&&x.y<=v&&x!==s&&x!==o&&Ps(a,u,l,f,c,h,x.x,x.y)&&we(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Ix(n,t,e){let i=n;do{const s=i.prev,r=i.next.next;!Vo(s,r)&&yf(s,i,i.next,r)&&Ar(s,r)&&Ar(r,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(r.i/e|0),Rr(i),Rr(i.next),i=n=r),i=i.next}while(i!==n);return ns(i)}function Dx(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Hx(o,a)){let l=Sf(o,a);o=ns(o,o.next),l=ns(l,l.next),Tr(o,t,e,i,s,r,0),Tr(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function Ux(n,t,e,i){const s=[];let r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=Mf(n,a,l,i,!1),c===c.next&&(c.steiner=!0),s.push(Gx(c));for(s.sort(Nx),r=0;r<s.length;r++)e=Fx(s[r],e);return e}function Nx(n,t){return n.x-t.x}function Fx(n,t){const e=Ox(n,t);if(!e)return t;const i=Sf(e,n);return ns(i,i.next),ns(e,e.next)}function Ox(n,t){let e=t,i=-1/0,s;const r=n.x,o=n.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){const h=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=r&&h>i&&(i=h,s=e.x<e.next.x?e:e.next,h===r))return s}e=e.next}while(e!==t);if(!s)return null;const a=s,l=s.x,c=s.y;let u=1/0,f;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&Ps(o<c?r:i,o,l,c,o<c?i:r,o,e.x,e.y)&&(f=Math.abs(o-e.y)/(r-e.x),Ar(e,n)&&(f<u||f===u&&(e.x>s.x||e.x===s.x&&zx(s,e)))&&(s=e,u=f)),e=e.next;while(e!==a);return s}function zx(n,t){return we(n.prev,n,t.prev)<0&&we(t.next,n,n.next)<0}function Bx(n,t,e,i){let s=n;do s.z===0&&(s.z=Dl(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,kx(s)}function kx(n){let t,e,i,s,r,o,a,l,c=1;do{for(e=n,n=null,r=null,o=0;e;){for(o++,i=e,a=0,t=0;t<c&&(a++,i=i.nextZ,!!i);t++);for(l=c;a>0||l>0&&i;)a!==0&&(l===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,a--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;e=i}r.nextZ=null,c*=2}while(o>1);return n}function Dl(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Gx(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Ps(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function Hx(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Vx(n,t)&&(Ar(n,t)&&Ar(t,n)&&Wx(n,t)&&(we(n.prev,n,t.prev)||we(n,t.prev,t))||Vo(n,t)&&we(n.prev,n,n.next)>0&&we(t.prev,t,t.next)>0)}function we(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Vo(n,t){return n.x===t.x&&n.y===t.y}function yf(n,t,e,i){const s=ao(we(n,t,e)),r=ao(we(n,t,i)),o=ao(we(e,i,n)),a=ao(we(e,i,t));return!!(s!==r&&o!==a||s===0&&oo(n,e,t)||r===0&&oo(n,i,t)||o===0&&oo(e,n,i)||a===0&&oo(e,t,i))}function oo(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function ao(n){return n>0?1:n<0?-1:0}function Vx(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&yf(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Ar(n,t){return we(n.prev,n,n.next)<0?we(n,t,n.next)>=0&&we(n,n.prev,t)>=0:we(n,t,n.prev)<0||we(n,n.next,t)<0}function Wx(n,t){let e=n,i=!1;const s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Sf(n,t){const e=new Ul(n.i,n.x,n.y),i=new Ul(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Au(n,t,e,i){const s=new Ul(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Rr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Ul(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Xx(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}class yr{static area(t){const e=t.length;let i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return yr.area(t)<0}static triangulateShape(t,e){const i=[],s=[],r=[];Ru(t),Cu(i,t);let o=t.length;e.forEach(Ru);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Cu(i,e[l]);const a=Cx.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function Ru(n){const t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Cu(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}class js extends Te{constructor(t=new Ur([new xt(.5,.5),new xt(-.5,.5),new xt(-.5,-.5),new xt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const i=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];o(c)}this.setAttribute("position",new jt(s,3)),this.setAttribute("uv",new jt(r,2)),this.computeVertexNormals();function o(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1;let h=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,g=e.bevelOffset!==void 0?e.bevelOffset:0,v=e.bevelSegments!==void 0?e.bevelSegments:3;const m=e.extrudePath,S=e.UVGenerator!==void 0?e.UVGenerator:qx;let _,x=!1,R,b,w,E;m&&(_=m.getSpacedPoints(u),x=!0,h=!1,R=m.computeFrenetFrames(u,!1),b=new B,w=new B,E=new B),h||(v=0,d=0,p=0,g=0);const y=a.extractPoints(c);let M=y.shape;const A=y.holes;if(!yr.isClockWise(M)){M=M.reverse();for(let nt=0,ut=A.length;nt<ut;nt++){const N=A[nt];yr.isClockWise(N)&&(A[nt]=N.reverse())}}const D=yr.triangulateShape(M,A),O=M;for(let nt=0,ut=A.length;nt<ut;nt++){const N=A[nt];M=M.concat(N)}function k(nt,ut,N){return ut||console.error("THREE.ExtrudeGeometry: vec does not exist"),nt.clone().addScaledVector(ut,N)}const P=M.length,U=D.length;function L(nt,ut,N){let Tt,dt,At;const St=nt.x-ut.x,Gt=nt.y-ut.y,Nt=N.x-nt.x,I=N.y-nt.y,T=St*St+Gt*Gt,J=St*I-Gt*Nt;if(Math.abs(J)>Number.EPSILON){const rt=Math.sqrt(T),lt=Math.sqrt(Nt*Nt+I*I),at=ut.x-Gt/rt,kt=ut.y+St/rt,bt=N.x-I/lt,Ut=N.y+Nt/lt,Jt=((bt-at)*I-(Ut-kt)*Nt)/(St*I-Gt*Nt);Tt=at+St*Jt-nt.x,dt=kt+Gt*Jt-nt.y;const gt=Tt*Tt+dt*dt;if(gt<=2)return new xt(Tt,dt);At=Math.sqrt(gt/2)}else{let rt=!1;St>Number.EPSILON?Nt>Number.EPSILON&&(rt=!0):St<-Number.EPSILON?Nt<-Number.EPSILON&&(rt=!0):Math.sign(Gt)===Math.sign(I)&&(rt=!0),rt?(Tt=-Gt,dt=St,At=Math.sqrt(T)):(Tt=St,dt=Gt,At=Math.sqrt(T/2))}return new xt(Tt/At,dt/At)}const q=[];for(let nt=0,ut=O.length,N=ut-1,Tt=nt+1;nt<ut;nt++,N++,Tt++)N===ut&&(N=0),Tt===ut&&(Tt=0),q[nt]=L(O[nt],O[N],O[Tt]);const Z=[];let j,$=q.concat();for(let nt=0,ut=A.length;nt<ut;nt++){const N=A[nt];j=[];for(let Tt=0,dt=N.length,At=dt-1,St=Tt+1;Tt<dt;Tt++,At++,St++)At===dt&&(At=0),St===dt&&(St=0),j[Tt]=L(N[Tt],N[At],N[St]);Z.push(j),$=$.concat(j)}for(let nt=0;nt<v;nt++){const ut=nt/v,N=d*Math.cos(ut*Math.PI/2),Tt=p*Math.sin(ut*Math.PI/2)+g;for(let dt=0,At=O.length;dt<At;dt++){const St=k(O[dt],q[dt],Tt);ot(St.x,St.y,-N)}for(let dt=0,At=A.length;dt<At;dt++){const St=A[dt];j=Z[dt];for(let Gt=0,Nt=St.length;Gt<Nt;Gt++){const I=k(St[Gt],j[Gt],Tt);ot(I.x,I.y,-N)}}}const it=p+g;for(let nt=0;nt<P;nt++){const ut=h?k(M[nt],$[nt],it):M[nt];x?(w.copy(R.normals[0]).multiplyScalar(ut.x),b.copy(R.binormals[0]).multiplyScalar(ut.y),E.copy(_[0]).add(w).add(b),ot(E.x,E.y,E.z)):ot(ut.x,ut.y,0)}for(let nt=1;nt<=u;nt++)for(let ut=0;ut<P;ut++){const N=h?k(M[ut],$[ut],it):M[ut];x?(w.copy(R.normals[nt]).multiplyScalar(N.x),b.copy(R.binormals[nt]).multiplyScalar(N.y),E.copy(_[nt]).add(w).add(b),ot(E.x,E.y,E.z)):ot(N.x,N.y,f/u*nt)}for(let nt=v-1;nt>=0;nt--){const ut=nt/v,N=d*Math.cos(ut*Math.PI/2),Tt=p*Math.sin(ut*Math.PI/2)+g;for(let dt=0,At=O.length;dt<At;dt++){const St=k(O[dt],q[dt],Tt);ot(St.x,St.y,f+N)}for(let dt=0,At=A.length;dt<At;dt++){const St=A[dt];j=Z[dt];for(let Gt=0,Nt=St.length;Gt<Nt;Gt++){const I=k(St[Gt],j[Gt],Tt);x?ot(I.x,I.y+_[u-1].y,_[u-1].x+N):ot(I.x,I.y,f+N)}}}H(),G();function H(){const nt=s.length/3;if(h){let ut=0,N=P*ut;for(let Tt=0;Tt<U;Tt++){const dt=D[Tt];yt(dt[2]+N,dt[1]+N,dt[0]+N)}ut=u+v*2,N=P*ut;for(let Tt=0;Tt<U;Tt++){const dt=D[Tt];yt(dt[0]+N,dt[1]+N,dt[2]+N)}}else{for(let ut=0;ut<U;ut++){const N=D[ut];yt(N[2],N[1],N[0])}for(let ut=0;ut<U;ut++){const N=D[ut];yt(N[0]+P*u,N[1]+P*u,N[2]+P*u)}}i.addGroup(nt,s.length/3-nt,0)}function G(){const nt=s.length/3;let ut=0;st(O,ut),ut+=O.length;for(let N=0,Tt=A.length;N<Tt;N++){const dt=A[N];st(dt,ut),ut+=dt.length}i.addGroup(nt,s.length/3-nt,1)}function st(nt,ut){let N=nt.length;for(;--N>=0;){const Tt=N;let dt=N-1;dt<0&&(dt=nt.length-1);for(let At=0,St=u+v*2;At<St;At++){const Gt=P*At,Nt=P*(At+1),I=ut+Tt+Gt,T=ut+dt+Gt,J=ut+dt+Nt,rt=ut+Tt+Nt;mt(I,T,J,rt)}}}function ot(nt,ut,N){l.push(nt),l.push(ut),l.push(N)}function yt(nt,ut,N){_t(nt),_t(ut),_t(N);const Tt=s.length/3,dt=S.generateTopUV(i,s,Tt-3,Tt-2,Tt-1);Ot(dt[0]),Ot(dt[1]),Ot(dt[2])}function mt(nt,ut,N,Tt){_t(nt),_t(ut),_t(Tt),_t(ut),_t(N),_t(Tt);const dt=s.length/3,At=S.generateSideWallUV(i,s,dt-6,dt-3,dt-2,dt-1);Ot(At[0]),Ot(At[1]),Ot(At[3]),Ot(At[1]),Ot(At[2]),Ot(At[3])}function _t(nt){s.push(l[nt*3+0]),s.push(l[nt*3+1]),s.push(l[nt*3+2])}function Ot(nt){r.push(nt.x),r.push(nt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Yx(e,i,t)}static fromJSON(t,e){const i=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];i.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Io[s.type]().fromJSON(s)),new js(i,t.options)}}const qx={generateTopUV:function(n,t,e,i,s){const r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[s*3],u=t[s*3+1];return[new xt(r,o),new xt(a,l),new xt(c,u)]},generateSideWallUV:function(n,t,e,i,s,r){const o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],u=t[i*3+1],f=t[i*3+2],h=t[s*3],d=t[s*3+1],p=t[s*3+2],g=t[r*3],v=t[r*3+1],m=t[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new xt(o,1-l),new xt(c,1-f),new xt(h,1-p),new xt(g,1-m)]:[new xt(a,1-l),new xt(u,1-f),new xt(d,1-p),new xt(v,1-m)]}};function Yx(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){const r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Ls extends hc{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ls(t.radius,t.detail)}}class Xs extends Te{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const u=[],f=new B,h=new B,d=[],p=[],g=[],v=[];for(let m=0;m<=i;m++){const S=[],_=m/i;let x=0;m===0&&o===0?x=.5/e:m===i&&l===Math.PI&&(x=-.5/e);for(let R=0;R<=e;R++){const b=R/e;f.x=-t*Math.cos(s+b*r)*Math.sin(o+_*a),f.y=t*Math.cos(o+_*a),f.z=t*Math.sin(s+b*r)*Math.sin(o+_*a),p.push(f.x,f.y,f.z),h.copy(f).normalize(),g.push(h.x,h.y,h.z),v.push(b+x,1-_),S.push(c++)}u.push(S)}for(let m=0;m<i;m++)for(let S=0;S<e;S++){const _=u[m][S+1],x=u[m][S],R=u[m+1][S],b=u[m+1][S+1];(m!==0||o>0)&&d.push(_,x,b),(m!==i-1||l<Math.PI)&&d.push(x,R,b)}this.setIndex(d),this.setAttribute("position",new jt(p,3)),this.setAttribute("normal",new jt(g,3)),this.setAttribute("uv",new jt(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xs(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class fc extends Te{constructor(t=new xf(new B(-1,-1,0),new B(-1,1,0),new B(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new B,l=new B,c=new xt;let u=new B;const f=[],h=[],d=[],p=[];g(),this.setIndex(p),this.setAttribute("position",new jt(f,3)),this.setAttribute("normal",new jt(h,3)),this.setAttribute("uv",new jt(d,2));function g(){for(let _=0;_<e;_++)v(_);v(r===!1?e:0),S(),m()}function v(_){u=t.getPointAt(_/e,u);const x=o.normals[_],R=o.binormals[_];for(let b=0;b<=s;b++){const w=b/s*Math.PI*2,E=Math.sin(w),y=-Math.cos(w);l.x=y*x.x+E*R.x,l.y=y*x.y+E*R.y,l.z=y*x.z+E*R.z,l.normalize(),h.push(l.x,l.y,l.z),a.x=u.x+i*l.x,a.y=u.y+i*l.y,a.z=u.z+i*l.z,f.push(a.x,a.y,a.z)}}function m(){for(let _=1;_<=e;_++)for(let x=1;x<=s;x++){const R=(s+1)*(_-1)+(x-1),b=(s+1)*_+(x-1),w=(s+1)*_+x,E=(s+1)*(_-1)+x;p.push(R,b,E),p.push(b,w,E)}}function S(){for(let _=0;_<=e;_++)for(let x=0;x<=s;x++)c.x=_/e,c.y=x/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new fc(new Io[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class $x extends Fe{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}}class Re extends Ks{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Bt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zh,this.normalScale=new xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Nl extends Re{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new xt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return He(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Bt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Bt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Bt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class bf extends Ye{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Bt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Kx extends bf{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ye.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Bt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const wa=new me,Pu=new B,Lu=new B;class Zx{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xt(512,512),this.map=null,this.mapPass=null,this.matrix=new me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ic,this._frameExtents=new xt(1,1),this._viewportCount=1,this._viewports=[new Pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;Pu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Pu),Lu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Lu),e.updateMatrixWorld(),wa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(wa),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(wa)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class jx extends Zx{constructor(){super(new sc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Jx extends bf{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ye.DEFAULT_UP),this.updateMatrix(),this.target=new Ye,this.shadow=new jx}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Qx extends Te{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}class t_{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Iu(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Iu();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Iu(){return performance.now()}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Yl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Yl);const Ef=60,ys=1/Ef,e_=5,dc=3,wf=8,be={length:5.6,width:2,wheelbase:3.6,trackFront:1.6,trackRear:1.55,wheelRadiusFront:.33,wheelRadiusRear:.34,collisionRadius:1.05},sr={x:0,y:.92,z:-.35};function Ji(n){return Math.min(56,27+.006*n*n)}function pc(n){return Math.min(48,20+.0045*n*n)}const Cr=92,dr=["chase","cockpit","thirdPerson"],zn=[{name:"YOU",team:"Apex Racing",primary:14163498,secondary:16777215,number:9},{name:"BRK",team:"Silver Peak",primary:10134961,secondary:53950,number:12},{name:"CRV",team:"Volt Blue",primary:1981695,secondary:16765952,number:17},{name:"DNX",team:"Orange Ridge",primary:16744448,secondary:1710618,number:31},{name:"EMB",team:"Emerald",primary:26954,secondary:13168640,number:40},{name:"FOX",team:"Azure",primary:2785279,secondary:16777215,number:52},{name:"GRN",team:"Shadow",primary:2236962,secondary:14747136,number:61},{name:"HVN",team:"Sakura",primary:15921906,secondary:2835810,number:66}];function Tf(n,t,e,i,s,r){return{id:n,livery:t,isPlayer:e,x:i,z:s,heading:r,vx:0,vz:0,speed:0,steer:0,throttle:0,brake:0,rpm:4e3,gear:1,slip:0,accel:0,latAccel:0,yawRate:0,offTrack:!1,surface:"road",impact:0,wheelSpin:0,trackIndex:0,trackS:0,trackLat:0,lap:0,nextCheckpoint:0,lapStartTime:0,lastLapTime:0,bestLapTime:0,raceDistance:0,position:n+1,finished:!1,finishTime:0,gapToLeader:0}}const n_=2,i_=[[0,0],[0,200],[0,380],[18,520],[110,592],[260,582],[378,500],[420,380],[382,262],[300,205],[258,105],[298,4],[400,-58],[520,-64],[598,-140],[592,-282],[500,-362],[380,-384],[298,-462],[200,-560],[80,-582],[8,-500],[0,-360],[0,-180]];function s_(n,t,e,i,s){const r=(h,d)=>Math.pow(Math.hypot(d[0]-h[0],d[1]-h[1]),.5)||1e-4,a=0+r(n,t),l=a+r(t,e),c=l+r(e,i),u=a+(l-a)*s,f=[0,0];for(let h=0;h<2;h++){const d=(a-u)/(a-0)*n[h]+(u-0)/(a-0)*t[h],p=(l-u)/(l-a)*t[h]+(u-a)/(l-a)*e[h],g=(c-u)/(c-l)*e[h]+(u-l)/(c-l)*i[h],v=(l-u)/(l-0)*d+(u-0)/(l-0)*p,m=(c-u)/(c-a)*p+(u-a)/(c-a)*g;f[h]=(l-u)/(l-a)*v+(u-a)/(l-a)*m}return f}function r_(n=i_){const t=n.length,e=[],i=60;for(let E=0;E<t;E++){const y=n[(E-1+t)%t],M=n[E],A=n[(E+1)%t],z=n[(E+2)%t];for(let D=0;D<i;D++)e.push(s_(y,M,A,z,D/i))}const s=[0];for(let E=1;E<=e.length;E++){const y=e[E-1],M=e[E%e.length];s.push(s[E-1]+Math.hypot(M[0]-y[0],M[1]-y[1]))}const r=s[e.length],o=Math.round(r/n_),a=r/o,l=[],c=[];let u=0;for(let E=0;E<o;E++){const y=E*a;for(;s[u+1]<y;)u++;const M=(y-s[u])/(s[u+1]-s[u]||1),A=e[u],z=e[(u+1)%e.length];l.push(A[0]+(z[0]-A[0])*M),c.push(A[1]+(z[1]-A[1])*M)}const f=[];for(let E=0;E<o;E++){const y=(E-1+o)%o,M=(E+1)%o;let A=l[M]-l[y],z=c[M]-c[y];const D=Math.hypot(A,z)||1;A/=D,z/=D,f.push({x:l[E],z:c[E],tx:A,tz:z,nx:z,nz:-A,s:E*a,curvature:0,heading:Math.atan2(A,z)})}const h=[];for(let E=0;E<o;E++){const y=f[(E-3+o)%o];let A=f[(E+3)%o].heading-y.heading;for(;A>Math.PI;)A-=2*Math.PI;for(;A<-Math.PI;)A+=2*Math.PI;h.push(A/(6*a))}for(let E=0;E<o;E++){let y=0;for(let M=-4;M<=4;M++)y+=h[(E+M+o)%o];f[E].curvature=y/9}const d=r,p=7,g=1.2,v=18,m=8,S=Array.from({length:m},(E,y)=>Math.round(y*o/m)%o),_=E=>f[(E%o+o)%o],x=[];for(let E=0;E<12;E++){const y=10+E*8,M=o-Math.round(y/a),A=_(M),z=E%2===0?2.6:-2.6;x.push({x:A.x+A.nx*z,z:A.z+A.nz*z,heading:A.heading})}function R(E,y,M){let A=-1,z=1/0;if(M!==void 0&&M>=0)for(let q=-30;q<=30;q++){const Z=((M+q)%o+o)%o,j=(f[Z].x-E)**2+(f[Z].z-y)**2;j<z&&(z=j,A=Z)}if(A<0||z>1600)for(let q=0;q<o;q++){const Z=(f[q].x-E)**2+(f[q].z-y)**2;Z<z&&(z=Z,A=q)}const D=f[A],O=E-D.x,k=y-D.z,P=O*D.tx+k*D.tz,U=O*D.nx+k*D.nz;let L=D.s+P;return L<0&&(L+=d),L>=d&&(L-=d),{index:A,s:L,lat:U,dist:Math.abs(U)}}function b(E){let y=E%d;y<0&&(y+=d);const M=y/a,A=Math.floor(M)%o,z=(A+1)%o,D=M-Math.floor(M),O=f[A],k=f[z];let P=O.tx+(k.tx-O.tx)*D,U=O.tz+(k.tz-O.tz)*D;const L=Math.hypot(P,U)||1;return P/=L,U/=L,{x:O.x+(k.x-O.x)*D,z:O.z+(k.z-O.z)*D,tx:P,tz:U,nx:U,nz:-P}}return{samples:f,length:d,halfWidth:p,kerbWidth:g,barrierOffset:v,checkpoints:S,grid:x,project:R,at:_,pointAt:b,ahead:(E,y)=>{let M=(y-E)%d;return M<0&&(M+=d),M}}}function Af(n){return Number.isFinite(n)?Math.trunc(n)>>>0:0}function Rn(n){return o_(Af(n)^2654435769)}function o_(n){let t=n;const e=()=>{t=t+1831565813>>>0;let i=t;return i=Math.imul(i^i>>>15,i|1),i^=i+Math.imul(i^i>>>7,i|61),((i^i>>>14)>>>0)/4294967296};return{next:e,int(i,s){const r=Math.ceil(Math.min(i,s)),o=Math.floor(Math.max(i,s));return r+Math.floor(e()*(o-r+1))},range(i,s){return i+e()*(s-i)},pick(i){if(i.length===0)throw new Error("pick() needs at least one item");return i[Math.floor(e()*i.length)]},bool(i=.5){return e()<i},state(){return t}}}function mn(n,t){let e=2166136261^Af(n);for(let i=0;i<t.length;i++)e^=t.charCodeAt(i),e=Math.imul(e,16777619);return e>>>0}function Wo(n=1){const t=(s,r,o)=>{let a=Math.imul(s,374761393)+Math.imul(r,668265263)+Math.imul(o+n,982451653)|0;return a=Math.imul(a^a>>>13,1274126177),((a^a>>>16)>>>0)/4294967296},e=(s,r,o=0,a=0)=>{const l=Math.floor(s),c=Math.floor(r),u=s-l,f=r-c,h=_=>a?(_%a+a)%a:_,d=t(h(l),h(c),o),p=t(h(l+1),h(c),o),g=t(h(l),h(c+1),o),v=t(h(l+1),h(c+1),o),m=u*u*(3-2*u),S=f*f*(3-2*f);return d+(p-d)*m+(g-d)*S+(d-p-g+v)*m*S};return{hash:t,value:e,fbm:(s,r,o=0,a=5,l=0)=>{let c=0,u=.5,f=1,h=0;for(let d=0;d<a;d++)c+=u*e(s*f,r*f,o+d*17,l*f),h+=u,u*=.5,f*=2;return c/h}}}const de=(n,t,e)=>Math.min(e,Math.max(t,n)),Rf=(n,t,e)=>n+(t-n)*e;function Qe(n,t,e){const i=de((e-n)/(t-n),0,1);return i*i*(3-2*i)}const a_=(n=0,t=0,e=0)=>({x:n,z:t,heading:e,vx:0,vz:0,speed:0,steer:0}),l_=()=>({accel:0,slip:0,yawRate:0,latAccel:0});function c_(n,t,e,i,s,r=e.top){const o=n.vx*Math.sin(n.heading)+n.vz*Math.cos(n.heading);n.steer+=(t.steer-n.steer)*Math.min(1,e.steerRate*i);const a=Math.abs(o),l=n.steer*e.yaw*Math.min(1,a/e.yawSpeed)*(1-e.yawFade*Math.min(1,a/e.top))*1*(o<0?-1:1);n.heading+=l*i;const c=Math.sin(n.heading),u=Math.cos(n.heading);let f=n.vx*c+n.vz*u,h=n.vx-c*f,d=n.vz-u*f;f+=t.throttle*e.accel*i*(f<0?e.reverseThrottle:1)*(1-e.accelFade*Math.min(1,Math.max(0,f)/e.top)),f-=t.brake*(f>0?e.brake:e.reverseAccel)*i,t.throttle<e.pedalDeadzone&&t.brake<e.pedalDeadzone&&(f-=Math.sign(f)*Math.min(Math.abs(f),e.coast*i)),f>r&&(f-=(f-r)*e.overspeedBleed*i),f=de(f,-e.reverseTop,e.top);const p=Math.pow(e.gripKeep+e.gripGain*Math.min(1,Math.abs(f)/e.top),i*60);return h*=p,d*=p,n.vx=c*f+h,n.vz=u*f+d,n.x+=n.vx*i,n.z+=n.vz*i,n.speed=f,s.accel=(f-o)/i,s.slip=Math.hypot(h,d),s.yawRate=l,s.latAccel=f*l,s}function u_(n,t,e,i,s,r){n.x+=t*i,n.z+=e*i;const o=n.vx*t+n.vz*e;if(!(o<0))return 0;const a=1+s;return n.vx-=t*o*a,n.vz-=e*o*a,n.vx*=r,n.vz*=r,-o}const h_={powerPerMass:950,tractionBase:9.6,tractionGain:.004,dragCoeff:.0012,rolling:.2,engineBrake:1,maxSpeed:110,gearTopSpeed:[24,34,44,54,64,74,86,100],idleRpm:4500,redlineRpm:12500,upshiftRpm:12e3,downshiftRpm:9800,launchRpm:5500,powerAtIdle:.82,powerPeakRpm:11500,brakeShare:.95,reverseEngageSpeed:.3,reverseAccel:4,reverseTop:8,reverseThrottle:1,lockAngle:.36,steerOverGrip:1.6,steerRate:11,steerReturnRate:14,gripKeepRoad:.25,gripKeepKerb:.35,gripKeepGrass:.75,understeerScrub:.15,understeerScrubMax:6,understeerSlipGain:5,kerb:{grip:.88,traction:.9,brake:.9,drag:1.2,limit:110},grass:{grip:.45,traction:.5,brake:.45,drag:3,limit:38},overspeedBleed:.6,barrierRestitution:.2,barrierScrub:.012,barrierKeepMin:.6,contactOffset:1.3,contactIterations:2},qt=h_,f_={grip:1,traction:1,brake:1,drag:0,limit:qt.maxSpeed},d_=a_(),p_=l_(),m_={steer:0,throttle:0,brake:0},g_={top:qt.maxSpeed,accel:0,accelFade:0,reverseThrottle:qt.reverseThrottle,brake:0,reverseAccel:qt.reverseAccel,reverseTop:qt.reverseTop,coast:0,pedalDeadzone:.02,overspeedBleed:qt.overspeedBleed,steerRate:1e9,yaw:0,yawSpeed:.001,yawFade:0,gripKeep:qt.gripKeepRoad,gripGain:0,driftKeep:qt.gripKeepRoad};function Du(n,t){const e=Math.abs(n);return e<=t.halfWidth?"road":e<=t.halfWidth+t.kerbWidth?"kerb":"grass"}function v_(n){const t=Math.abs(n);if(t<1)return 1;const e=Math.atan(qt.steerOverGrip*Ji(t)*be.wheelbase/(t*t));return Math.min(1,e/qt.lockAngle)}function x_(n,t,e){const i=Math.max(0,n),s=(qt.tractionBase+qt.tractionGain*i*i)*e,r=qt.powerAtIdle+(1-qt.powerAtIdle)*de((t-qt.idleRpm)/(qt.powerPeakRpm-qt.idleRpm),0,1),o=qt.powerPerMass*r/Math.max(i,1);return Math.min(s,o)}function Ta(n,t){const e=qt.gearTopSpeed[de(t,1,8)-1]??qt.gearTopSpeed[0];return Math.abs(n)/e*qt.redlineRpm}function __(n,t){const e=n.speed;if(e<-.5){n.gear=0,n.rpm=de(qt.idleRpm+-e/qt.reverseTop*4e3,qt.idleRpm,qt.redlineRpm);return}let i=n.gear<1?1:n.gear;i<8&&Ta(e,i)>=qt.upshiftRpm?i++:i>1&&Ta(e,i-1)<qt.downshiftRpm&&i--,n.gear=i;let s=Ta(e,i);i===1&&(s=Math.max(s,qt.idleRpm+t*qt.launchRpm)),n.rpm=de(s,qt.idleRpm,qt.redlineRpm)}function M_(n,t,e,i,s){const r=n.vx*t+n.vz*e,o=Math.min(Math.abs(r),i*s)*Math.sign(r);n.vx-=t*o,n.vz-=e*o}function Do(n,t){const e=t.project(n.x,n.z,n.trackIndex);n.trackIndex=e.index,n.trackS=e.s,n.trackLat=e.lat}function y_(n,t,e,i){const s=de(Number.isFinite(t.steer)?t.steer:0,-1,1),r=de(Number.isFinite(t.throttle)?t.throttle:0,0,1),o=de(Number.isFinite(t.brake)?t.brake:0,0,1);n.throttle=r,n.brake=o,n.impact=0,Do(n,i);const a=Du(n.trackLat,i),l=a==="road"?f_:a==="kerb"?qt.kerb:qt.grass;let c=Math.sin(n.heading),u=Math.cos(n.heading);const f=n.vx*c+n.vz*u,h=Math.abs(f),d=s*v_(h),p=Math.abs(d)<Math.abs(n.steer)||d*n.steer<0?qt.steerReturnRate:qt.steerRate;n.steer+=(d-n.steer)*(1-Math.exp(-p*e));const g=Math.abs(n.steer)*qt.lockAngle,v=h*Math.tan(g)/be.wheelbase,S=Ji(h)*l.grip/Math.max(h,.1),_=Math.min(v,S),x=(v-_)*h,R=Math.atan(_*be.wheelbase/Math.max(h,.1)),b=h*Math.max(0,g-R)*qt.understeerSlipGain,w=qt.dragCoeff*f*f;let E=w+qt.rolling+l.drag+Math.min(qt.understeerScrubMax,x*qt.understeerScrub);f>0&&(E+=qt.engineBrake*(1-r)),M_(n,c,u,E,e);const y=Math.abs(f)<qt.reverseEngageSpeed,M=f<-.05,A=(y||M)&&o>.3&&r<.2,z=g_;z.accel=x_(f,n.rpm,l.traction),z.brake=A?qt.reverseAccel:Math.max(0,pc(h)*qt.brakeShare*l.brake-w-qt.rolling-l.drag),z.yaw=_,z.gripKeep=a==="road"?qt.gripKeepRoad:a==="kerb"?qt.gripKeepKerb:qt.gripKeepGrass,z.driftKeep=z.gripKeep;const D=m_;D.steer=n.steer>0?1:n.steer<0?-1:0,D.throttle=r,D.brake=o;const O=d_;O.x=n.x,O.z=n.z,O.heading=n.heading,O.vx=n.vx,O.vz=n.vz,O.speed=n.speed,O.steer=D.steer;const k=n.vx,P=n.vz,U=c_(O,D,z,e,p_,l.limit);n.x=O.x,n.z=O.z,n.heading=O.heading,n.vx=O.vx,n.vz=O.vz,c=Math.sin(n.heading),u=Math.cos(n.heading);let L=O.speed;!A&&f>=-.05&&L<0&&(n.vx-=c*L,n.vz-=u*L,n.x-=c*L*e,n.z-=u*L*e,L=0);const q=Math.cos(n.heading),Z=-Math.sin(n.heading);n.latAccel=((n.vx-k)*q+(n.vz-P)*Z)/e,n.accel=(L-f)/e,n.yawRate=U.yawRate,n.slip=Math.hypot(U.slip,b),Do(n,i),S_(n,i)>0&&(L=n.vx*c+n.vz*u),n.speed=L;const j=Du(n.trackLat,i);n.surface=j,n.offTrack=j==="grass",__(n,r),n.wheelSpin=(n.wheelSpin+L/be.wheelRadiusRear*e)%(Math.PI*2)}function S_(n,t){const e=t.barrierOffset-be.width/2,i=Math.abs(n.trackLat);if(!(i>e))return 0;const s=t.at(n.trackIndex),r=n.trackLat>0?-1:1,o=s.nx*r,a=s.nz*r,l=Math.max(0,-(n.vx*o+n.vz*a)),c=Math.max(qt.barrierKeepMin,1-qt.barrierScrub*l),u=u_(n,o,a,i-e,qt.barrierRestitution,c);Do(n,t);const f=Math.abs(n.trackLat)-e;if(f>0){const h=t.at(n.trackIndex),d=n.trackLat>0?-1:1;n.x+=h.nx*d*f,n.z+=h.nz*d*f,Do(n,t)}return u>n.impact&&(n.impact=u),u}function b_(n){const t=be.collisionRadius,e=qt.contactOffset,i=2*(e+t);for(let s=0;s<qt.contactIterations;s++)for(let r=0;r<n.length;r++){const o=n[r];for(let a=r+1;a<n.length;a++){const l=n[a],c=o.x-l.x,u=o.z-l.z;if(c*c+u*u>i*i)continue;const f=Math.sin(o.heading)*e,h=Math.cos(o.heading)*e,d=Math.sin(l.heading)*e,p=Math.cos(l.heading)*e;let g=0,v=0,m=0;for(let x=-1;x<=1;x+=2)for(let R=-1;R<=1;R+=2){const b=o.x+f*x-(l.x+d*R),w=o.z+h*x-(l.z+p*R),E=Math.hypot(b,w),y=2*t-E;if(y>g)if(g=y,E>1e-6)v=b/E,m=w/E;else{const M=Math.hypot(c,u);M>1e-6?(v=c/M,m=u/M):(v=1,m=0)}}if(g<=0)continue;const S=g*.5;o.x+=v*S,o.z+=m*S,l.x-=v*S,l.z-=m*S;const _=(o.vx-l.vx)*v+(o.vz-l.vz)*m;if(_<0){const x=-1.3*_/2;o.vx+=v*x,o.vz+=m*x,l.vx-=v*x,l.vz-=m*x;const R=-_;R>o.impact&&(o.impact=R),R>l.impact&&(l.impact=R),o.speed=o.vx*Math.sin(o.heading)+o.vz*Math.cos(o.heading),l.speed=l.vx*Math.sin(l.heading)+l.vz*Math.cos(l.heading)}}}}function E_(n,t){const e=t.at(n.trackIndex);n.trackIndex=(n.trackIndex%t.samples.length+t.samples.length)%t.samples.length,n.x=e.x,n.z=e.z,n.heading=e.heading,n.vx=0,n.vz=0,n.speed=0,n.steer=0,n.throttle=0,n.brake=0,n.rpm=qt.idleRpm,n.gear=1,n.slip=0,n.accel=0,n.latAccel=0,n.yawRate=0,n.impact=0,n.trackS=e.s,n.trackLat=0,n.surface="road",n.offTrack=!1}const Cf=1,Fl=5,w_=.4,T_=1.2,A_=60,R_=3,C_=30,P_=110*Math.PI/180,L_=5,I_=1,D_=60,Pf=1,Uu=1e-6,Ol=new WeakMap;function Lf(n){return{prevS:n,started:!1,finishIndex:-1,lastPoint:-1,lastPointTime:0,wrongWayTime:0}}function U_(n,t){let e=Ol.get(n);e||(e=If(n,t,Pf),Ol.set(n,e));for(const i of n.cars)e.cars.has(i.id)||e.cars.set(i.id,Lf(i.trackS));return e}function If(n,t,e){const i=Rn(mn(e,"race.lightsOut")),s=(Fl-1)*Cf+i.range(w_,T_),r=new Map;for(const o of n.cars)r.set(o.id,Lf(N_(o,t)));return{lightsOutAt:s,cars:r,finishCount:0,firstCross:[],playerFinishedAt:-1,concluded:!1}}function N_(n,t){return n.trackS!==0||n.trackIndex!==0?n.trackS:t.project(n.x,n.z).s}const pr=(n,t)=>n.at(n.checkpoints[t]).s;function F_(n,t,e=dc,i=Pf){const s={phase:"menu",time:0,countdownTime:0,lights:0,laps:Math.max(1,Math.floor(e)),cars:t,order:t.slice(),fastestLap:null,events:[],playerWrongWay:!1},r=If(s,n,i);Ol.set(s,r);for(const a of t)a.lap=0,a.nextCheckpoint=0,a.lapStartTime=0,a.lastLapTime=0,a.bestLapTime=0,a.finished=!1,a.finishTime=0,a.gapToLeader=0,a.raceDistance=mc(n,r.cars.get(a.id).prevS);const o=new Map(t.map((a,l)=>[a.id,l]));return s.order.sort((a,l)=>l.raceDistance-a.raceDistance||o.get(a.id)-o.get(l.id)),s.order.forEach((a,l)=>{a.position=l+1}),s}function O_(n){n.phase="countdown",n.countdownTime=0,n.lights=0,n.time=0}function Df(n){return n.phase==="racing"||n.phase==="finished"}function mc(n,t){const e=n.ahead(t,0);return e<=n.length/2?-e:0}function z_(n,t,e){n.events.length=0;const i=U_(n,t),s=n.events;if(n.phase==="menu"||n.phase==="countdown"){n.phase==="countdown"&&B_(n,i,e,s);for(const o of n.cars){const a=i.cars.get(o.id);a.prevS=o.trackS,o.raceDistance=mc(t,o.trackS)}return}n.time+=e;const r=t.length/2;for(const o of n.cars){const a=i.cars.get(o.id);o.impact>R_&&s.push({type:"hit",carId:o.id,power:Math.min(1,o.impact/C_)});let l=o.trackS-a.prevS;l>r?l-=t.length:l<-r&&(l+=t.length),!i.concluded&&!o.finished&&l>0&&l<=A_&&k_(n,t,i,o,a,l,e,s),a.prevS=o.trackS,o.finished||(o.raceDistance=H_(t,o,a)),o.isPlayer&&V_(n,t,o,a,e,s)}Uf(n,i),Nf(n,i),W_(n,i)}function B_(n,t,e,i){for(;n.lights<Fl&&n.countdownTime>=n.lights*Cf-Uu;)n.lights++,i.push({type:"light",count:n.lights});if(n.lights===Fl&&n.countdownTime>=t.lightsOutAt-Uu){n.phase="racing",n.lights=0,n.time=0;for(const s of n.cars)s.lapStartTime=0;i.push({type:"go"})}n.countdownTime+=e}function k_(n,t,e,i,s,r,o,a){const l=t.checkpoints.length;for(let c=0;c<l&&!i.finished;c++){const u=i.nextCheckpoint,f=t.ahead(s.prevS,pr(t,u));if(!(f>0&&f<=r))return;const h=n.time-o+o*(f/r);s.started?u===0?(G_(n,t,e,i,s,h,a),Aa(e,s,i.lap*l,h)):(a.push({type:"checkpoint",carId:i.id,index:u,split:h-i.lapStartTime}),i.nextCheckpoint=(u+1)%l,Aa(e,s,i.lap*l+u,h)):(s.started=!0,i.nextCheckpoint=1%l,Aa(e,s,0,h))}}function Aa(n,t,e,i){t.lastPoint=e,t.lastPointTime=i,n.firstCross[e]===void 0&&(n.firstCross[e]=i)}function G_(n,t,e,i,s,r,o){const a=r-i.lapStartTime;i.lap+=1,i.lastLapTime=a;const l=i.bestLapTime===0||a<i.bestLapTime;l&&(i.bestLapTime=a);const c=n.fastestLap===null||a<n.fastestLap.time;c&&(n.fastestLap={carId:i.id,time:a}),i.lapStartTime=r,i.nextCheckpoint=1%t.checkpoints.length,o.push({type:"lap",carId:i.id,lap:i.lap,lapTime:a,best:c,personalBest:l}),i.lap>=n.laps&&(i.finished=!0,i.finishTime=r,s.finishIndex=e.finishCount++,i.raceDistance=n.laps*t.length,o.push({type:"finish",carId:i.id,position:s.finishIndex+1,time:r}),i.isPlayer&&e.playerFinishedAt<0&&(e.playerFinishedAt=n.time,n.phase="finished"))}function H_(n,t,e){const i=n.length;if(!e.started)return mc(n,t.trackS);const s=n.checkpoints.length,r=(t.nextCheckpoint-1+s)%s,o=r===0?0:pr(n,r),a=n.ahead(pr(n,r),pr(n,t.nextCheckpoint))||i,l=n.ahead(pr(n,r),t.trackS),c=i-l;let u;return l<=a?u=o+l:c<l-a?u=o-c:u=o+a,t.lap*i+u}function Uf(n,t){n.order.sort((e,i)=>{const s=t.cars.get(e.id).finishIndex,r=t.cars.get(i.id).finishIndex;return s>=0||r>=0?s<0?1:r<0?-1:s-r:i.raceDistance-e.raceDistance||e.position-i.position}),n.order.forEach((e,i)=>{e.position=i+1})}function Nf(n,t){const e=n.order[0];if(e)for(const i of n.order){if(i===e){i.gapToLeader=0;continue}const s=t.cars.get(i.id);let r=0;if(i.finished&&e.finished)r=i.finishTime-e.finishTime;else if(s.lastPoint>=0&&t.firstCross[s.lastPoint]!==void 0){r=s.lastPointTime-t.firstCross[s.lastPoint];const o=t.firstCross[s.lastPoint+1];o!==void 0&&(r=Math.max(r,n.time-o))}else r=(e.raceDistance-i.raceDistance)/Math.max(10,Math.abs(i.speed));i.gapToLeader=Math.max(0,r)}}function V_(n,t,e,i,s,r){const o=t.at(e.trackIndex).heading,a=Math.abs(Math.atan2(Math.sin(e.heading-o),Math.cos(e.heading-o))),l=Math.hypot(e.vx,e.vz)>L_;i.wrongWayTime=a>P_&&l?i.wrongWayTime+s:0;const c=i.wrongWayTime>=I_-1e-9;c&&!n.playerWrongWay&&r.push({type:"wrongWay",carId:e.id}),n.playerWrongWay=c}function W_(n,t){if(t.concluded)return;const e=n.cars.every(r=>r.finished);!n.cars.some(r=>r.isPlayer)&&e&&(n.phase="finished");const s=t.playerFinishedAt>=0&&n.time-t.playerFinishedAt>=D_;if(!(!(e||s)||n.phase!=="finished")){for(const r of n.order){if(r.finished)continue;const o=t.cars.get(r.id);r.finished=!0,r.finishTime=n.time,o.finishIndex=t.finishCount++}t.concluded=!0,Uf(n,t),Nf(n,t)}}const X_=1.3,q_=.3,Y_=12,$_=6,Ra=40,Ii=2.8,K_=.02,Nu=3.5,Z_=8,Fu=new WeakMap,Ne=(n,t,e)=>n<t?t:n>e?e:n,zl=n=>Math.atan2(Math.sin(n),Math.cos(n));function Ou(n,t,e,i,s,r){const o=new Float64Array(t),a=new Float64Array(t),l=new Float64Array(t),c=new Float64Array(t),u=new Float64Array(t),f=n.length/t;for(let p=0;p<t;p++){const g=n.pointAt(p*f);o[p]=g.x,a[p]=g.z,l[p]=g.nx,c[p]=g.nz,u[p]=Ne(e(p*f),-s,s)}const h=p=>o[p]+l[p]*u[p],d=p=>a[p]+c[p]*u[p];for(let p=0;p<i;p++)for(let g=0;g<t;g++){const v=(g-2+t)%t,m=(g-1+t)%t,S=(g+1)%t,_=(g+2)%t,x=h(v),R=d(v),b=h(m),w=d(m),E=h(S),y=d(S),M=h(_),A=d(_),z=b-2*o[g]+E,D=w-2*a[g]+y,O=x-2*b+o[g],k=R-2*w+a[g],P=o[g]-2*E+M,U=a[g]-2*y+A,L=(2*(l[g]*z+c[g]*D)-(l[g]*O+c[g]*k)-(l[g]*P+c[g]*U))/6;u[g]=Ne(u[g]+r*(L-u[g]),-s,s)}return u}function j_(n,t){const e=n.length,i=t/e;return s=>{let r=s%t/i;r<0&&(r+=e);const o=Math.floor(r)%e,a=r-Math.floor(r);return n[o]+(n[(o+1)%e]-n[o])*a}}function J_(n){const t=Fu.get(n);if(t)return t;const e=n.samples.length,i=Math.max(0,n.halfWidth-X_);let s=()=>0;const r=[[24,3e3,1.6],[12,1200,1.5],[6,500,1.3]];for(const[g,v,m]of r){const S=Math.max(16,Math.round(n.length/g));if(S>=e)break;s=j_(Ou(n,S,s,v,i,m),n.length)}const o=Ou(n,e,s,300,i,1.2),a=new Float64Array(e);for(let g=0;g<e;g++){let v=0;for(let m=-2;m<=2;m++)v+=o[(g+m+e)%e];a[g]=Ne(v/5,-i,i)}const l=new Float64Array(e),c=new Float64Array(e),u=new Float64Array(e),f=new Float64Array(e);for(let g=0;g<e;g++){const v=n.samples[g];l[g]=v.x+v.nx*a[g],c[g]=v.z+v.nz*a[g]}for(let g=0;g<e;g++){const v=(g+1)%e,m=(g-1+e)%e;u[g]=Math.hypot(l[v]-l[g],c[v]-c[g]),f[g]=Math.atan2(l[v]-l[m],c[v]-c[m])}const h=new Float64Array(e);for(let g=0;g<e;g++){let v=0;for(let m=-3;m<3;m++)v+=u[(g+m+e)%e];h[g]=zl(f[(g+3)%e]-f[(g-3+e)%e])/Math.max(.001,v)}const d=new Float64Array(e);for(let g=0;g<e;g++){let v=0;for(let m=-4;m<=4;m++)v+=h[(g+m+e)%e];d[g]=v/9}const p={offset:a,curvature:d,ds:u,limit:i};return Fu.set(n,p),p}function Q_(n,t){const e=n.offset.length,i=new Float64Array(e);for(let s=0;s<e;s++){const r=Math.max(1e-6,Math.abs(n.curvature[s]));let o=Cr;for(let a=0;a<30;a++)o=Math.min(Cr,Math.sqrt(t*Ji(o)/r));i[s]=o}for(let s=0;s<2;s++){for(let r=e-1;r>=0;r--){const o=(r+1)%e,a=i[o],l=a*a*Math.abs(n.curvature[r])/(t*Ji(a)),c=t*pc(a)*Math.sqrt(Math.max(.09,1-l*l));i[r]=Math.min(i[r],Math.sqrt(a*a+2*c*n.ds[r]))}for(let r=0;r<e;r++){const o=(r+1)%e;i[o]=Math.min(i[o],Math.sqrt(i[r]*i[r]+2*Y_*n.ds[r]))}}return i}function Ff(n,t,e,i){const s=Ne(Number.isFinite(e)?e:.5,0,1),r=.9+.085*s,o=J_(t);return{carId:n.id,skill:s,seed:i,gripScale:r,line:o,speedProfile:Q_(o,r),mode:"race",modeTime:0,lane:0,laneWeight:0,laneTarget:null,passTargetId:-1,passSide:0,passTime:0,passCooldown:0,followSpeed:1/0,steerTrim:0,stuckTime:0,sinceImpact:99,mistake:"none",mistakeTime:0,mistakeAmount:0,tick:0,lastHeading:n.heading,hasLastHeading:!1,rng:Rn(mn(i,`ai.${n.id}`)),last:{steer:0,throttle:0,brake:0}}}function pi(n,t,e){const i=n.length;let s=e%t.length/(t.length/i);s<0&&(s+=i);const r=Math.floor(s)%i,o=s-Math.floor(s);return n[r]+(n[(r+1)%i]-n[r])*o}function zu(n,t,e){let i=n.ahead(t,e);return i>n.length/2&&(i-=n.length),i}function t1(n,t,e,i){const s=n.line.limit,r=Math.max(0,t.speed),o=t.trackLat;let a=1/0,l=-1/0,c=1/0,u=null,f=1/0;const h=g=>n.laneWeight>.5?n.lane:Ne(pi(n.line.offset,i,g),-s,s),d=3+.1*r;for(const g of e){if(g.id===t.id)continue;const v=zu(i,t.trackS,g.trackS),m=o-g.trackLat;Math.abs(v)<be.length+1&&Math.abs(m)<Ii+.3&&(m>=0?l=Math.max(l,g.trackLat+Ii):c=Math.min(c,g.trackLat-Ii),(m>=0?g.trackLat+Ii>s+.3:g.trackLat-Ii<-s-.3)&&v>.5&&(a=Math.min(a,g.speed-1.5))),v>0&&v<Ra&&Math.abs(g.trackLat-o)<be.width+.6&&(a=Math.min(a,Math.max(0,g.speed+(v-be.length-d)*.9))),g.id===n.passTargetId&&v>-5.6-2&&v<Ra+5&&(u=g,f=v)}if(u&&n.passTime>Z_&&(n.passCooldown=3,u=null),!u){n.passTargetId=-1,n.passSide=0;for(const g of e){if(g.id===t.id)continue;const v=zu(i,t.trackS,g.trackS);v<=0||v>Ra||v>=f||Math.abs(g.trackLat-h(g.trackS))<Ii-.4&&(u=g,f=v)}}let p=null;if(u){const g=f-be.length,v=r-u.speed,m=s-u.trackLat,S=u.trackLat+s,_=Ii-.2,x=pi(n.speedProfile,i,u.trackS),R=n.passCooldown<=0&&(v>.3||g<10||x>u.speed+.5);if(n.passTargetId===u.id||R){let b=n.passTargetId===u.id?n.passSide:0;if(b>0&&m<_&&(b=0),b<0&&S<_&&(b=0),b===0){const E=pi(n.line.curvature,i,u.trackS+60)+pi(n.line.curvature,i,u.trackS+110),y=E>.002?1:E<-.002?-1:0;y>0&&m>=_?b=1:y<0&&S>=_?b=-1:m>=_&&m>=S?b=1:S>=_&&(b=-1)}n.passTargetId!==u.id&&(n.passTime=0),n.passTargetId=b!==0?u.id:-1,n.passSide=b;const w=g<12+Math.max(0,v)*1.5||f<be.length+2;b!==0&&w&&(p=u.trackLat+b*Ii)}}if(l>-1/0||c<1/0){let g=p??Ne(pi(n.line.offset,i,t.trackS+20),-s,s);l<=c?g=Ne(g,l,c):g=o,p=g}n.laneTarget=p===null?null:Ne(p,-s,s),n.followSpeed=a}function e1(n,t,e,i){if(n.mistake==="none"&&n.tick%120===e.id*7%120&&!(n.rng.next()>=(1-n.skill)*.15))if(n.mistakeTime=n.rng.range(.8,1.6)+i,n.rng.bool())n.mistake="lift",n.mistakeAmount=1-n.rng.range(.03,.07);else{n.mistake="wide";const s=pi(n.line.curvature,t,e.trackS+40);n.mistakeAmount=-(s>=0?1:-1)*n.rng.range(.5,1.2)}}function Bu(n,t,e,i,s){const r=n1(n,t,e,i,s);return{steer:r.steer,throttle:r.throttle,brake:r.brake}}function n1(n,t,e,i,s){n.tick++;const r=n.last,o=t.speed,a=n.hasLastHeading&&s>0?Ne(zl(t.heading-n.lastHeading)/s,-4,4):0;n.lastHeading=t.heading,n.hasLastHeading=!0,n.sinceImpact=t.impact>1?0:n.sinceImpact+s;const l=t.trackS,c=t.trackLat,u=i.pointAt(l),f=zl(t.heading-Math.atan2(u.tx,u.tz)),h=i.halfWidth+i.kerbWidth;if(n.modeTime+=s,n.mode==="reverse")if(n.modeTime>1.5||Math.abs(f)<.35&&n.modeTime>.6)lo(n,"recover");else return r.throttle=0,r.brake=1,r.steer=Ne(f*2+(c>0?.3:-.3),-1,1),r;const d=n.sinceImpact<2.5||Math.abs(c)>h||Math.abs(f)>1.2;if(n.last.throttle>.3&&Math.abs(o)<1.5&&d?n.stuckTime+=s:n.stuckTime=Math.max(0,n.stuckTime-s),n.stuckTime>2)return n.stuckTime=0,lo(n,"reverse"),r.throttle=0,r.brake=1,r.steer=Ne(f*2,-1,1),r;const p=Math.abs(c)>i.halfWidth+i.kerbWidth*.5||t.offTrack||Math.abs(f)>1;n.mode==="race"&&p?lo(n,"recover"):n.mode==="recover"&&Math.abs(c)<i.halfWidth-.5&&Math.abs(f)<.5&&n.modeTime>.5&&lo(n,"race"),(n.tick+t.id)%$_===0&&(n.mode==="race"?t1(n,t,e,i):(n.laneTarget=null,n.followSpeed=1/0,n.passTargetId=-1,n.passSide=0)),e1(n,i,t,s),n.passTargetId>=0&&(n.passTime+=s),n.passCooldown=Math.max(0,n.passCooldown-s),n.mistake!=="none"&&(n.mistakeTime-=s,n.mistakeTime<=0&&(n.mistake="none",n.mistakeAmount=0)),n.laneTarget!==null?(n.laneWeight<.05&&(n.lane=Ne(t.trackLat,-n.line.limit,n.line.limit)),n.lane+=Ne(n.laneTarget-n.lane,-Nu*s,Nu*s),n.laneWeight=Math.min(1,n.laneWeight+2.5*s)):n.laneWeight=Math.max(0,n.laneWeight-.8*s);const g=n.line.limit,v=Math.max(0,o),m=Ne(7+.3*v,7,36)+(n.mode==="recover"?6:0),S=l+m,_=n.mistake==="wide"?n.mistakeAmount:0,x=pi(n.line.offset,i,S),R=n.mode==="race"?n.laneWeight:0,b=Ne(x+(n.lane-x)*R+_,-g-.3,g+.3),w=i.pointAt(S),E=w.x+w.nx*b-t.x,y=w.z+w.nz*b-t.z,M=Math.sin(t.heading),A=Math.cos(t.heading),z=E*M+y*A,D=E*A-y*M,O=Math.max(1,z*z+D*D);let k=2*D/O;z<0&&(k=(D>=0?1:-1)/10);const P=Math.atan(be.wheelbase*k);if(v>8&&n.mode!=="reverse"){const H=v*k-a;(!(Math.abs(v*a)>.9*Ji(v))||H*n.steerTrim<0)&&(n.steerTrim+=H*.5*s),n.steerTrim*=1-1*s,n.steerTrim=Ne(n.steerTrim,-.4,.4)}else n.steerTrim*=1-2*s;r.steer=Ne(P/q_+n.steerTrim,-1,1);const U=2+.12*v;let L=pi(n.speedProfile,i,l+U);const q=pi(n.speedProfile,i,l+U+12);let Z=Math.max(0,(L*L-q*q)/24);if(!t.isPlayer){const H=e.find(G=>G.isPlayer);if(H){const G=1+K_*Ne((H.raceDistance-t.raceDistance)/250,-1,1);L*=G,Z*=G*G}}n.mistake==="lift"&&(L*=n.mistakeAmount),n.mode==="race"?L=Math.min(L,n.followSpeed):(L=Math.min(L,Math.abs(c)>h?22:32),Math.abs(f)>1&&(L=Math.min(L,10))),v*v*Math.abs(k)>n.gripScale*Ji(v)&&(L=Math.min(L,Math.sqrt(n.gripScale*Ji(v)/Math.abs(k))-1));const $=3*(L-o)-Z,it=.1+.4*(v/Cr)*(v/Cr);return $<-2.5?(r.throttle=0,r.brake=Ne(-$/pc(v),0,1)):(r.brake=0,r.throttle=Ne(it+$/6,0,1)),o<-.5&&r.throttle>0&&(r.brake=0),r}function lo(n,t){n.mode=t,n.modeTime=0,t!=="race"&&(n.laneWeight=0,n.laneTarget=null)}const Of={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class rs{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const i1=new sc(-1,1,1,-1,0,1);class s1 extends Te{constructor(){super(),this.setAttribute("position",new jt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new jt([0,2,0,0,2,0],2))}}const r1=new s1;class Xo{constructor(t){this._mesh=new Le(r1,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,i1)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class o1 extends rs{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof Fe?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=es.clone(t.uniforms),this.material=new Fe({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Xo(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class ku extends rs{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){const s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class a1 extends rs{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class l1{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const i=t.getSize(new xt);this._width=i.width,this._height=i.height,e=new Cn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ti}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new o1(Of),this.copyPass.material.blending=xi,this.clock=new t_}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let i=!1;for(let s=0,r=this.passes.length;s<r;s++){const o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),o.needsSwap){if(i){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}ku!==void 0&&(o instanceof ku?i=!0:o instanceof a1&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new xt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}const c1={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class u1 extends rs{constructor(){super();const t=c1;this.uniforms=es.clone(t.uniforms),this.material=new $x({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new Xo(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ue.getTransfer(this._outputColorSpace)===ve&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Nh?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Fh?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Oh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===$l?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===zh?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Bh&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class h1 extends rs{constructor(t,e,i=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Bt}render(t,e,i){const s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}}const f1={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Bt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class qs extends rs{constructor(t,e,i,s){super(),this.strength=e!==void 0?e:1,this.radius=i,this.threshold=s,this.resolution=t!==void 0?new xt(t.x,t.y):new xt(256,256),this.clearColor=new Bt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Cn(r,o,{type:ti}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let f=0;f<this.nMips;f++){const h=new Cn(r,o,{type:ti});h.texture.name="UnrealBloomPass.h"+f,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);const d=new Cn(r,o,{type:ti});d.texture.name="UnrealBloomPass.v"+f,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}const a=f1;this.highPassUniforms=es.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Fe({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let f=0;f<this.nMips;f++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[f])),this.separableBlurMaterials[f].uniforms.invSize.value=new xt(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new B(1,1,1),new B(1,1,1),new B(1,1,1),new B(1,1,1),new B(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const u=Of;this.copyUniforms=es.clone(u.uniforms),this.blendMaterial=new Fe({uniforms:this.copyUniforms,vertexShader:u.vertexShader,fragmentShader:u.fragmentShader,blending:Co,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Bt,this.oldClearAlpha=1,this.basic=new ko,this.fsQuad=new Xo(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new xt(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(t,e,i,s,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=qs.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=qs.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(i),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=o}getSeperableBlurMaterial(t){const e=[];for(let i=0;i<t;i++)e.push(.39894*Math.exp(-.5*i*i/(t*t))/t);return new Fe({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new xt(.5,.5)},direction:{value:new xt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new Fe({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}qs.BlurDirectionX=new xt(1,0);qs.BlurDirectionY=new xt(0,1);const ln=(n,t)=>typeof n=="object"&&n!==null&&n[t]===!0,zf=n=>typeof n=="object"&&n!==null&&typeof n.dispose=="function";function Bf({textures:n=!0,keep:t=[]}){const e=new Set(t),i={geometries:0,materials:0,textures:0,renderTargets:0,others:0,skipped:0},s=(c,u)=>{e.has(c)||(e.add(c),c.dispose(),i[u]++)},r=c=>{ln(c,"isTexture")&&(ln(c,"isRenderTargetTexture")?e.has(c)||(e.add(c),i.skipped++):s(c,"textures"))},o=c=>{if(!e.has(c)&&(s(c,"materials"),!!n)){for(const u of Object.values(c))r(u);for(const u of Object.values(c.uniforms??{})){const f=u?.value;Array.isArray(f)?f.forEach(r):r(f)}}},a=c=>c.traverse(u=>{const{geometry:f,material:h}=u;ln(f,"isBufferGeometry")&&!ln(u,"isSprite")&&s(f,"geometries"),Array.isArray(h)?h.forEach(o):ln(h,"isMaterial")&&o(h),(ln(u,"isInstancedMesh")||ln(u,"isLight")&&u.shadow)&&s(u,"others");const d=u.skeleton;d&&s(d,"others"),n&&ln(u,"isScene")&&(r(u.background),r(u.environment))}),l=c=>{Array.isArray(c)?c.forEach(l):ln(c,"isObject3D")?a(c):ln(c,"isMaterial")?o(c):ln(c,"isBufferGeometry")?s(c,"geometries"):ln(c,"isTexture")?r(c):ln(c,"isRenderTarget")?s(c,"renderTargets"):zf(c)&&s(c,"others")};return{counts:i,any:l}}function d1(n,t={}){const e=Bf(t);return e.any(n),e.counts}function p1(n={}){const t=new Set,e=[...n.keep??[]];return{track(i){if(i==null)return i;if(!(Array.isArray(i)||["isObject3D","isMaterial","isBufferGeometry","isTexture","isRenderTarget"].some(r=>ln(i,r)))&&!zf(i))throw new TypeError("track() needs a three.js resource, an Object3D or an object with dispose()");return t.add(i),i},untrack(i){t.delete(i)},get size(){return t.size},dispose(){const i=Bf({textures:n.textures??!0,keep:e});for(const s of t)i.any(s);return t.clear(),i.counts}}}function m1(n,t,e){const i=(n%360+360)%360,s=r=>{const o=(r+i/60)%6;return e-e*t*Math.max(0,Math.min(o,4-o,1))};return new Bt().setRGB(s(5),s(3),s(1),Ce)}const Gu=(n,t)=>n.x*t.x+n.y*t.y+n.z*t.z,Hu=(n,t)=>({x:n.y*t.z-n.z*t.y,y:n.z*t.x-n.x*t.z,z:n.x*t.y-n.y*t.x}),Vu=n=>{const t=Math.hypot(n.x,n.y,n.z);return{x:n.x/t,y:n.y/t,z:n.z/t}},Ca=(n,t)=>({x:n.x+t.x,y:n.y+t.y,z:n.z+t.z});function g1({focus:n,ahead:t,sunDirection:e,distance:i,texel:s}){const r=Ca(n,{x:e.x*i,y:e.y*i,z:e.z*i}),o=Vu({x:t.x-r.x,y:t.y-r.y,z:t.z-r.z}),a=Hu(o,{x:0,y:1,z:0}),l=Math.hypot(a.x,a.y,a.z)<1e-9?{x:1,y:0,z:0}:Vu(a),c=Hu(l,o),u=p=>Math.round(p/s)*s-p,f=u(Gu(r,l)),h=u(Gu(r,c)),d={x:l.x*f+c.x*h,y:l.y*f+c.y*h,z:l.z*f+c.z*h};return{light:Ca(r,d),target:Ca(t,d)}}function kf(n,t,e,{srgb:i=!0,anisotropy:s=8,repeat:r=!1}={}){const o=document.createElement("canvas");o.width=n,o.height=t;const a=o.getContext("2d");if(!a)throw new Error("2D canvas is not available");e(a,n,t);const l=new Ho(o);return i&&(l.colorSpace=Ce),r&&(l.wrapS=l.wrapT=Qi),l.anisotropy=s,l}function v1({size:n=512,sample:t,normalStrength:e=2,anisotropy:i=8}){const s=n*n,r=new Float32Array(s),o=new ImageData(n,n),a=new ImageData(n,n),l=new ImageData(n,n),c=[0,0,0];for(let h=0;h<n;h++)for(let d=0;d<n;d++){const p=h*n+d,g=t(d,h,d/n,h/n);r[p]=g.h,o.data.set([g.r*255,g.g*255,g.b*255,255],p*4),a.data.set([g.rough*255,g.rough*255,g.rough*255,255],p*4)}const u=(h,d)=>r[(d+n)%n*n+(h+n)%n]??0;for(let h=0;h<n;h++)for(let d=0;d<n;d++){const p=(u(d+1,h)-u(d-1,h))*e,g=(u(d,h+1)-u(d,h-1))*e,v=Math.hypot(p,g,1),m=h*n+d;l.data.set([(-p/v*.5+.5)*255,(g/v*.5+.5)*255,(1/v*.5+.5)*255,255],m*4);for(let S=0;S<3;S++)c[S]=(c[S]??0)+(o.data[m*4+S]??0)/255/s}const f=(h,d)=>kf(n,n,p=>p.putImageData(h,0,0),{srgb:d,anisotropy:i,repeat:!0});return{map:f(o,!0),roughnessMap:f(a,!1),normalMap:f(l,!1),average:new Bt().setRGB(c[0]??0,c[1]??0,c[2]??0,Ce)}}const co=(()=>{const i=Math.hypot(-.5,.62,-.6);return{x:-.5/i,y:.62/i,z:-.6/i}})(),hn={skyZenith:2778841,skyHorizon:12900586,sunColor:16773334,hemiSky:12375807,hemiGround:6254140,tireSmoke:15000543,dustA:9273688,dustB:7829834,skid:1184274,sparkHot:16773570,sparkCool:16742942},Vn={sunIntensity:3.3,hemiIntensity:.4,environmentIntensity:.5,exposure:.95,fogNear:300,fogFar:2400,bloomThreshold:2.5,bloomStrength:.32,bloomRadius:.35,vignette:.26},Wu={high:{pixelRatioCap:1.25,shadowMapSize:2048,shadowHalfExtent:50,post:!0},medium:{pixelRatioCap:1,shadowMapSize:2048,shadowHalfExtent:50,post:!1},low:{pixelRatioCap:1,shadowMapSize:1024,shadowHalfExtent:40,post:!1}};function Xu(n){return 2*n.shadowHalfExtent/n.shadowMapSize}const x1=`
uniform sampler2D tDiffuse, tDepth;
uniform mat4 uProjInv, uCamWorld;
uniform float uVignette, uSpeed, uHeat, uTime, uAspect;
varying vec2 vUv;
void main(){
  vec2 uv = vUv;
  float z = texture2D(tDepth, vUv).x;
  if (uHeat > 0.0 && z < 1.0) {
    vec4 v = uProjInv * vec4(vUv * 2.0 - 1.0, z * 2.0 - 1.0, 1.0);
    v.xyz /= v.w;
    float dist = length(v.xyz);
    float wy = (uCamWorld * vec4(v.xyz, 1.0)).y;
    float m = uHeat * smoothstep(70.0, 220.0, dist) * (1.0 - smoothstep(700.0, 1400.0, dist)) * (1.0 - smoothstep(0.3, 3.0, wy));
    uv += m * vec2(0.0011 * sin(vUv.y * 520.0 + uTime * 6.3) * sin(vUv.x * 37.0 + uTime * 1.7),
                   0.0007 * sin(vUv.x * 410.0 - uTime * 4.9));
  }
  vec4 c = texture2D(tDiffuse, uv);
  vec2 d = vUv - 0.5;
  float r = length(d * vec2(uAspect, 1.0));
  float k = uSpeed * smoothstep(0.3, 0.85, r);
  if (k > 0.002) {
    vec4 acc = c;
    for (int i = 1; i <= 6; i++) acc += texture2D(tDiffuse, uv - d * (k * 0.009 * float(i)));
    c = acc / 7.0;
  }
  c.rgb *= clamp(1.0 - (uVignette + 0.12 * uSpeed) * dot(d, d) * 2.0, 0.0, 1.0);
  gl_FragColor = c;
}`;class _1 extends rs{material;quad;u;constructor(t,e){super(),this.u={tDiffuse:{value:null},tDepth:{value:null},uSpeed:{value:0},uHeat:{value:1},uTime:{value:0},uAspect:{value:t.aspect}},this.material=new Fe({name:"look-pass",uniforms:{...this.u,uProjInv:{value:t.projectionMatrixInverse},uCamWorld:{value:t.matrixWorld},uVignette:{value:e}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:x1,depthTest:!1,depthWrite:!1}),this.quad=new Xo(this.material)}setFrame(t,e,i,s){this.u.uSpeed.value=t,this.u.uHeat.value=e,this.u.uTime.value=i,this.u.uAspect.value=s}render(t,e,i){this.u.tDiffuse.value=i.texture,this.u.tDepth.value=i.depthTexture,i.depthTexture===null&&(this.u.uHeat.value=0),this.renderToScreen?t.setRenderTarget(null):(t.setRenderTarget(e),this.clear&&t.clear()),this.quad.render(t)}dispose(){this.material.dispose(),this.quad.dispose()}}const M1=`
uniform vec3 sunDir, zenith, horizon, sunColor; uniform float time, cloudCover; varying vec3 vDir;
float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }
float fbm(vec2 p){ float v = 0.0, a = 0.5; for (int i = 0; i < 5; i++){ v += a * noise(p); p = p * 2.03 + vec2(1.7, 9.2); a *= 0.5; } return v; }
void main(){
  vec3 d = normalize(vDir);
  float h = max(d.y, 0.0);
  vec3 col = mix(horizon, zenith, pow(h, 0.55));
  float s = max(dot(d, sunDir), 0.0);
  // Warm forward scatter around the sun, strongest near the horizon (afternoon haze).
  col += sunColor * (pow(s, 5.0) * 0.18 * (1.0 - h * 0.6) + pow(s, 64.0) * 0.5);
  if (d.y > 0.0) {
    vec2 uv = d.xz / (d.y + 0.15) * 0.8 + vec2(time * 0.003, time * 0.001);
    float c = fbm(uv);
    float cover = smoothstep(0.78 - 0.24 * cloudCover, 0.82, c) * smoothstep(0.02, 0.22, d.y);
    float lit = smoothstep(-0.1, 0.1, c - fbm(uv + sunDir.xz * 0.05));
    vec3 cloud = mix(vec3(0.55, 0.6, 0.7), vec3(1.1, 1.06, 1.0), lit) * (0.9 + 0.45 * pow(s, 4.0));
    col = mix(col, cloud, cover * 0.85);
  }
  col += sunColor * smoothstep(0.99965, 0.9999, s) * 24.0 * smoothstep(-0.01, 0.02, d.y);
  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function y1({radius:n,sunDirection:t,zenith:e,horizon:i,sunColor:s,cloudCover:r}){const o={value:0},a=new Fe({name:"sky",side:on,depthWrite:!1,fog:!1,uniforms:{sunDir:{value:t},zenith:{value:new Bt(e)},horizon:{value:new Bt(i)},sunColor:{value:new Bt(s)},time:o,cloudCover:{value:r}},vertexShader:"varying vec3 vDir; void main(){ vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:M1}),l=new Le(new Xs(n,48,24),a);return l.name="sky",l.renderOrder=-1,l.frustumCulled=!1,{mesh:l,material:a,update(c,u){o.value+=c,u.updateMatrixWorld(),l.position.setFromMatrixPosition(u.matrixWorld)}}}const S1=3400,b1=4e3,qu=160,E1=160;function w1(n,t="high"){const e=p1(),i=e.track,s=new mx({antialias:!0,powerPreference:"high-performance",stencil:!1});s.outputColorSpace=Ce,s.toneMapping=$l,s.toneMappingExposure=Vn.exposure,s.shadowMap.enabled=!0,s.shadowMap.type=Dh,s.setClearColor(hn.skyHorizon),s.domElement.style.display="block",n.appendChild(s.domElement);const r=new Su,o=new Tn(65,1,.05,b1),a=new B(co.x,co.y,co.z),l=y1({radius:S1,sunDirection:a,cloudCover:.35,zenith:hn.skyZenith,horizon:hn.skyHorizon,sunColor:hn.sunColor});i(l.mesh),r.add(l.mesh),r.fog=new ac(hn.skyHorizon,Vn.fogNear,Vn.fogFar);const c=new Pl(s),u=new Su,f=new Le(new Xs(50,32,16),l.material);u.add(f);const h=i(c.fromScene(u,.02,.1,200));r.environment=h.texture,r.environmentIntensity=Vn.environmentIntensity,f.geometry.dispose(),c.dispose();const d=new Kx(hn.hemiSky,hn.hemiGround,Vn.hemiIntensity);d.name="hemi";const p=i(new Jx(hn.sunColor,Vn.sunIntensity));p.name="sun",p.castShadow=!0,p.shadow.bias=-4e-4,p.shadow.normalBias=.03,p.shadow.camera.near=1,p.shadow.camera.far=qu+200,p.target.name="sun-target",r.add(d,p,p.target);let g=null,v=null;const m=()=>{if(g)return g;const P=new Cn(1,1,{samples:4,type:ti,depthTexture:new oc(1,1)});return g=new l1(s,P),g.addPass(new h1(r,o)),g.addPass(new qs(new xt(1,1),Vn.bloomStrength,Vn.bloomRadius,Vn.bloomThreshold)),v=new _1(o,Vn.vignette),g.addPass(v),g.addPass(new u1),g};let S=t,_=Wu[t],x=Xu(_);const R=()=>{const P=Math.max(1,n.clientWidth||innerWidth),U=Math.max(1,n.clientHeight||innerHeight);o.aspect=P/U,o.updateProjectionMatrix(),s.setSize(P,U),g&&(g.setPixelRatio(s.getPixelRatio()),g.setSize(P,U))},b=P=>{S=P,_=Wu[P],x=Xu(_),s.setPixelRatio(Math.min(globalThis.devicePixelRatio||1,_.pixelRatioCap)),p.shadow.mapSize.x!==_.shadowMapSize&&(p.shadow.mapSize.set(_.shadowMapSize,_.shadowMapSize),p.shadow.map?.dispose(),p.shadow.map=null);const U=_.shadowHalfExtent,L=p.shadow.camera;L.left=-U,L.right=U,L.top=U,L.bottom=-U,L.updateProjectionMatrix(),_.post&&m(),R()};b(t),addEventListener("resize",R);const w=typeof ResizeObserver=="function"?new ResizeObserver(R):null;w?.observe(n);let E=!1,y=0,M=0,A=0,z=0,D=1,O=0;const k={x:0,y:0,z:0};return{renderer:s,scene:r,camera:o,sun:p,get quality(){return S},render(P,U){const L=Math.min(Math.max(P,0),.1);if(O+=L,E&&L>0){const $=U.x-y,it=U.z-M,H=Math.hypot($,it),G=H/L;if(G>E1)A=0;else{const st=1-Math.exp(-L*5);A+=(G-A)*st,H>.001&&(z+=($/H-z)*st,D+=(it/H-D)*st)}}E=!0,y=U.x,M=U.z;const q=Math.hypot(z,D),Z=q>.1?Math.min(A*.35,_.shadowHalfExtent*.4)/q:0;k.x=U.x+z*Z,k.z=U.z+D*Z;const j=g1({focus:k,ahead:k,sunDirection:co,distance:qu,texel:x});if(p.position.set(j.light.x,j.light.y,j.light.z),p.target.position.set(j.target.x,j.target.y,j.target.z),l.update(L,o),_.post&&g&&v){const $=Math.min(Math.max((A-45)/45,0),1);v.setFrame($*$*(3-2*$),S==="high"?1:.7,O,o.aspect),g.render(L)}else s.render(r,o)},resize:R,setQuality(P){P!==S&&b(P)},dispose(){if(removeEventListener("resize",R),w?.disconnect(),g){for(const P of g.passes)P.dispose();g.renderTarget1.depthTexture?.dispose(),g.renderTarget2.depthTexture?.dispose(),g.dispose(),g=null,v=null}e.dispose(),r.environment=null,s.dispose(),s.domElement.remove()}}}class T1{items;head=0;constructor(t,e){if(!Number.isInteger(t)||t<1)throw new Error("RingBuffer needs an integer capacity of at least 1");this.items=Array.from({length:t},(i,s)=>e(s))}get capacity(){return this.items.length}get cursor(){return this.head%this.items.length}get written(){return this.head}next(){return this.items[this.head++%this.items.length]}at(t){const e=this.items.length;return this.items[(Math.trunc(t)%e+e)%e]}rewind(){this.head=0}}const Je=1024,Di=384,wn=2e3,Pa=32,La={puffs:"fx-puffs",sparks:"fx-sparks",skids:"fx-skids"},Yu=.78,A1=.34,$u=-1.75,Ku=.19,Zu=.45,R1=12,C1=.02,ju=400,Ju=15,P1=`
attribute vec4 iPos;   // xyz center, w size (m)
attribute vec4 iCol;   // linear rgb, alpha
attribute vec2 iMisc;  // rotation, seed
varying vec4 vCol; varying vec2 vUv; varying float vSeed;
#include <fog_pars_vertex>
void main(){
  vec4 mvPosition = modelViewMatrix * vec4(iPos.xyz, 1.0);
  float c = cos(iMisc.x), s = sin(iMisc.x);
  mvPosition.xy += vec2(c * position.x - s * position.y, s * position.x + c * position.y) * iPos.w;
  gl_Position = projectionMatrix * mvPosition;
  vUv = position.xy; vSeed = iMisc.y;
  // Fade puffs that reach the camera, so cockpit view never gets a screen-filling quad edge.
  vCol = vec4(iCol.rgb, iCol.a * smoothstep(0.4, 2.5, -mvPosition.z));
  #include <fog_vertex>
}`,L1=`
varying vec4 vCol; varying vec2 vUv; varying float vSeed;
#include <fog_pars_fragment>
void main(){
  float r = length(vUv) * 2.0;
  float a = atan(vUv.y, vUv.x);
  float lump = 0.1 * sin(a * 3.0 + vSeed * 6.283) + 0.07 * sin(a * 5.0 + vSeed * 17.0) + 0.04 * sin(a * 9.0 - vSeed * 29.0);
  float m = 1.0 - smoothstep(0.2, 1.0, r + lump);
  if (m <= 0.0) discard;
  float shade = 0.84 + 0.22 * (vUv.y + 0.5);
  gl_FragColor = vec4(vCol.rgb * shade, vCol.a * m * m);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  #include <fog_fragment>
}`,I1=`
attribute vec3 iHead; attribute vec3 iTail;
attribute vec4 iCol; // linear HDR rgb, width (m)
varying vec3 vCol; varying vec2 vUv;
void main(){
  vec4 a = modelViewMatrix * vec4(iHead, 1.0);
  vec4 b = modelViewMatrix * vec4(iTail, 1.0);
  vec4 p = mix(a, b, position.y);
  vec2 dir = b.xy - a.xy; float len = length(dir);
  dir = len > 1e-5 ? dir / len : vec2(0.0, 1.0);
  // At least about one pixel wide at 1080p and fov 65, so distant sparks do not flicker.
  float w = max(iCol.w, -p.z * 0.0012);
  p.xy += vec2(-dir.y, dir.x) * position.x * w;
  gl_Position = projectionMatrix * p;
  vUv = position.xy;
  vCol = iCol.rgb * (1.0 - smoothstep(150.0, 400.0, -a.z));
}`,D1=`
varying vec3 vCol; varying vec2 vUv;
void main(){
  float across = 1.0 - abs(vUv.x * 2.0);
  float along = mix(1.0, 0.15, vUv.y);
  gl_FragColor = vec4(vCol * along, across * across);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,U1=`
attribute vec3 aInfo; // alpha, write sequence, side 0..1
uniform float uHead, uCap;
varying float vAlpha, vSide;
#include <fog_pars_vertex>
void main(){
  float age = uHead - aInfo.y;
  vAlpha = aInfo.x * (1.0 - smoothstep(uCap * 0.7, uCap, age));
  vSide = aInfo.z;
  vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * mvPosition;
  #include <fog_vertex>
}`,N1=`
uniform vec3 uColor;
varying float vAlpha, vSide;
#include <fog_pars_fragment>
void main(){
  float edge = smoothstep(0.0, 0.2, vSide) * smoothstep(1.0, 0.8, vSide);
  float tread = 0.82 + 0.18 * sin(vSide * 44.0);
  gl_FragColor = vec4(uColor, vAlpha * edge * tread);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  #include <fog_fragment>
}`;function Ss(n,t){const e=new Il(new Float32Array(n*t),t);return e.setUsage(Cl),e}function Qu(n,t){const e=new Qx;return e.setAttribute("position",new jt([-.5,n,0,.5,n,0,.5,t,0,-.5,t,0],3)),e.setIndex([0,1,2,0,2,3]),e.instanceCount=0,e}function bs(n,t){n.clearUpdateRanges(),n.addUpdateRange(0,t*n.itemSize),n.needsUpdate=!0}const th=n=>n<0?0:n>1?1:n;function F1(n,t=241){const i=Rn(t).next,s=(F,W)=>F+(W-F)*i(),r=new Bt(hn.tireSmoke).multiplyScalar(1.05),o=new Bt(hn.dustA),a=new Bt(hn.dustB),l=new Bt(hn.sparkHot),c=new Bt(hn.sparkCool),u=new Float32Array(Je*3),f=new Float32Array(Je*3),h=new Float32Array(Je*3),d=new Float32Array(Je),p=new Float32Array(Je),g=new Float32Array(Je),v=new Float32Array(Je),m=new Float32Array(Je),S=new Float32Array(Je),_=new Float32Array(Je),x=new Float32Array(Je),R=new Float32Array(Je);let b=0;const w=Qu(-.5,.5),E=Ss(Je,4),y=Ss(Je,4),M=Ss(Je,2);w.setAttribute("iPos",E),w.setAttribute("iCol",y),w.setAttribute("iMisc",M);const A=new Fe({name:"fx-puffs",vertexShader:P1,fragmentShader:L1,uniforms:es.clone(It.fog),fog:!0,transparent:!0,depthWrite:!1,side:pn}),z=new Le(w,A);function D(F,W,ct,pt,Ct,Pt,Kt,ht,Vt,ne,Ee,ge,xe,gn){if(b>=Je)return;const Ie=b++,Me=Ie*3;u[Me]=F,u[Me+1]=W,u[Me+2]=ct,f[Me]=pt,f[Me+1]=Ct,f[Me+2]=Pt,h[Me]=ne,h[Me+1]=Ee,h[Me+2]=ge,d[Ie]=0,p[Ie]=Kt,g[Ie]=ht,v[Ie]=Vt,m[Ie]=xe,R[Ie]=gn,S[Ie]=i()*Math.PI*2,_[Ie]=s(-.6,.6),x[Ie]=i()}function O(F,W){const ct=F*3,pt=W*3;for(let Ct=0;Ct<3;Ct++)u[ct+Ct]=u[pt+Ct],f[ct+Ct]=f[pt+Ct],h[ct+Ct]=h[pt+Ct];d[F]=d[W],p[F]=p[W],g[F]=g[W],v[F]=v[W],m[F]=m[W],S[F]=S[W],_[F]=_[W],x[F]=x[W],R[F]=R[W]}function k(F){const W=Math.exp(-1.7*F),ct=E.array,pt=y.array,Ct=M.array;for(let Pt=0;Pt<b;){const Kt=d[Pt]+F;if(Kt>=p[Pt]){O(Pt,--b);continue}d[Pt]=Kt;const ht=Pt*3;f[ht]*=W,f[ht+1]=f[ht+1]*W+R[Pt]*F,f[ht+2]*=W,u[ht]+=f[ht]*F,u[ht+1]=Math.max(.05,u[ht+1]+f[ht+1]*F),u[ht+2]+=f[ht+2]*F,S[Pt]+=_[Pt]*F;const Vt=Kt/p[Pt],ne=1-(1-Vt)*(1-Vt),Ee=Math.pow(1-Vt,1.5)*Math.min(1,Vt*10),ge=Pt*4,xe=Pt*2;ct[ge]=u[ht],ct[ge+1]=u[ht+1],ct[ge+2]=u[ht+2],ct[ge+3]=g[Pt]+(v[Pt]-g[Pt])*ne,pt[ge]=h[ht],pt[ge+1]=h[ht+1],pt[ge+2]=h[ht+2],pt[ge+3]=m[Pt]*Ee,Ct[xe]=S[Pt],Ct[xe+1]=x[Pt],Pt++}w.instanceCount=b,z.visible=b>0,b>0&&(bs(E,b),bs(y,b),bs(M,b))}const P=new Float32Array(Di*3),U=new Float32Array(Di*3),L=new Float32Array(Di),q=new Float32Array(Di);let Z=0;const j=Qu(0,1),$=Ss(Di,3),it=Ss(Di,3),H=Ss(Di,4);j.setAttribute("iHead",$),j.setAttribute("iTail",it),j.setAttribute("iCol",H);const G=new Fe({name:"fx-sparks",vertexShader:I1,fragmentShader:D1,transparent:!0,depthWrite:!1,blending:Co,side:pn,fog:!1}),st=new Le(j,G);function ot(F,W,ct,pt,Ct,Pt,Kt){if(Z>=Di)return;const ht=Z++,Vt=ht*3;P[Vt]=F,P[Vt+1]=W,P[Vt+2]=ct,U[Vt]=pt,U[Vt+1]=Ct,U[Vt+2]=Pt,L[ht]=0,q[ht]=Kt}function yt(F){const W=Math.exp(-.9*F),ct=$.array,pt=it.array,Ct=H.array;for(let Pt=0;Pt<Z;){const Kt=L[Pt]+F,ht=Pt*3;if(Kt>=q[Pt]){const ge=--Z*3;P[ht]=P[ge],P[ht+1]=P[ge+1],P[ht+2]=P[ge+2],U[ht]=U[ge],U[ht+1]=U[ge+1],U[ht+2]=U[ge+2],L[Pt]=L[Z],q[Pt]=q[Z];continue}L[Pt]=Kt,U[ht]*=W,U[ht+1]=U[ht+1]*W-9.8*F,U[ht+2]*=W,P[ht]+=U[ht]*F,P[ht+1]+=U[ht+1]*F,P[ht+2]+=U[ht+2]*F,P[ht+1]<.01&&(P[ht+1]=.01,U[ht+1]*=-.35,U[ht]*=.6,U[ht+2]*=.6);const Vt=Kt/q[Pt],ne=7*(1-Vt)+.6,Ee=Pt*4;ct[ht]=P[ht],ct[ht+1]=P[ht+1],ct[ht+2]=P[ht+2],pt[ht]=P[ht]-U[ht]*.03,pt[ht+1]=P[ht+1]-U[ht+1]*.03,pt[ht+2]=P[ht+2]-U[ht+2]*.03,Ct[Ee]=(l.r+(c.r-l.r)*Vt)*ne,Ct[Ee+1]=(l.g+(c.g-l.g)*Vt)*ne,Ct[Ee+2]=(l.b+(c.b-l.b)*Vt)*ne,Ct[Ee+3]=.03,Pt++}j.instanceCount=Z,st.visible=Z>0,Z>0&&(bs($,Z),bs(it,Z),bs(H,Z))}const mt=new Te,_t=new an(new Float32Array(wn*12),3).setUsage(Cl),Ot=new an(new Float32Array(wn*12),3).setUsage(Cl),nt=new Uint16Array(wn*6);for(let F=0;F<wn;F++){const W=F*4,ct=F*6;nt[ct]=W,nt[ct+1]=W+2,nt[ct+2]=W+1,nt[ct+3]=W+1,nt[ct+4]=W+2,nt[ct+5]=W+3}mt.setAttribute("position",_t),mt.setAttribute("aInfo",Ot),mt.setIndex(new an(nt,1));const ut={value:0},N=new Fe({name:"fx-skids",vertexShader:U1,fragmentShader:N1,uniforms:es.merge([It.fog,{uColor:{value:new Bt(hn.skid)},uCap:{value:wn}}]),fog:!0,transparent:!0,depthWrite:!1,side:pn,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4});N.uniforms.uHead=ut;const Tt=new Le(mt,N),dt=new T1(wn,F=>F);let At=0,St=0;const Gt=Pa*2,Nt=new Float32Array(Gt),I=new Float32Array(Gt),T=new Uint8Array(Gt),J=new Float32Array(Gt),rt=new Float32Array(Gt),lt=new Uint8Array(Gt),at=new Uint8Array(Gt),kt=new Float32Array(Gt),bt=new Float32Array(Gt),Ut=new Float32Array(Gt),Jt=new Float32Array(Gt),gt=new Float32Array(Gt),zt=new Float32Array(Gt),Yt=new Float32Array(Gt),$t=new Float32Array(Pa);function Ft(F,W,ct,pt,Ct,Pt,Kt){const ht=_t.array,Vt=Ot.array,ne=F+W*3;ht[ne]=ct,ht[ne+1]=C1,ht[ne+2]=pt,Vt[ne]=Ct,Vt[ne+1]=Pt,Vt[ne+2]=Kt}function se(F,W,ct,pt){if(!lt[F]){lt[F]=1,at[F]=0,kt[F]=W,bt[F]=ct,Ut[F]=pt;return}const Ct=W-kt[F],Pt=ct-bt[F],Kt=Ct*Ct+Pt*Pt;if(Kt<Zu*Zu)return;const ht=Math.sqrt(Kt);if(ht>R1){at[F]=0,kt[F]=W,bt[F]=ct;return}const Vt=Pt/ht*Ku,ne=-Ct/ht*Ku;let Ee,ge,xe,gn;at[F]?(Ee=Jt[F],ge=gt[F],xe=zt[F],gn=Yt[F]):(Ee=kt[F]+Vt,ge=bt[F]+ne,xe=kt[F]-Vt,gn=bt[F]-ne);const Ie=W+Vt,Me=ct+ne,fe=W-Vt,Ke=ct-ne,_e=dt.written,De=dt.next(),Ae=De*12;Ft(Ae,0,Ee,ge,Ut[F],_e,0),Ft(Ae,1,xe,gn,Ut[F],_e,1),Ft(Ae,2,Ie,Me,pt,_e,0),Ft(Ae,3,fe,Ke,pt,_e,1),St===0&&(At=De),St++,Jt[F]=Ie,gt[F]=Me,zt[F]=fe,Yt[F]=Ke,at[F]=1,kt[F]=W,bt[F]=ct,Ut[F]=pt}function Zt(F,W){const ct=At+W;F.clearUpdateRanges(),W===wn?F.addUpdateRange(0,wn*12):ct<=wn?F.addUpdateRange(At*12,W*12):(F.addUpdateRange(At*12,(wn-At)*12),F.addUpdateRange(0,(ct-wn)*12)),F.needsUpdate=!0}function he(){if(ut.value=dt.written,St===0)return;const F=Math.min(St,wn);Zt(_t,F),Zt(Ot,F),St=0}const V=[Tt,z,st];z.name=La.puffs,st.name=La.sparks,Tt.name=La.skids,Tt.renderOrder=1,z.renderOrder=2,st.renderOrder=3;for(const F of V)F.frustumCulled=!1,F.castShadow=!1,F.receiveShadow=!1,F.matrixAutoUpdate=!1,n.add(F);z.visible=!1,st.visible=!1;function Et(F,W,ct,pt,Ct){const Pt=Math.sin(W.heading),Kt=Math.cos(W.heading),ht=Math.abs(W.speed),Vt=W.x-pt,ne=W.z-Ct,Ee=Vt*Vt+ne*ne<ju*ju,ge=W.surface==="grass";let xe=W.slip>3?th((W.slip-3)/6):0;W.brake>.8&&ht>20&&(xe=Math.max(xe,.3));const gn=W.slip>4&&!ge,Ie=.25+.45*th((W.slip-4)/8);for(let Me=0;Me<2;Me++){const fe=F*2+Me,Ke=Me===0?Yu:-Yu,_e=W.x+Pt*$u+Kt*Ke,De=W.z+Kt*$u-Pt*Ke;let Ae=Nt[fe],Ve=I[fe];if((!T[fe]||(_e-Ae)*(_e-Ae)+(De-Ve)*(De-Ve)>Ju*Ju)&&(Ae=_e,Ve=De,lt[fe]=0),Ee&&xe>0&&!ge)for(J[fe]+=(22+70*xe)*ct;J[fe]>=1;){J[fe]-=1;const bn=i();D(Ae+(_e-Ae)*bn,s(.12,A1),Ve+(De-Ve)*bn,W.vx*.12+s(-.8,.8),s(.4,1.3),W.vz*.12+s(-.8,.8),s(1.3,2.5)*(.7+.5*xe),s(.5,.8),s(3.2,5),r.r,r.g,r.b,.32+.38*xe,.35)}else J[fe]=0;if(Ee&&ge&&ht>8)for(rt[fe]+=(10+ht*.7)*ct;rt[fe]>=1;){rt[fe]-=1;const bn=i(),C=i();D(Ae+(_e-Ae)*bn,s(.1,.4),Ve+(De-Ve)*bn,W.vx*.35+s(-1.2,1.2),s(1.2,3),W.vz*.35+s(-1.2,1.2),s(1.4,2.8),s(.6,1),s(3.5,5.5),o.r+(a.r-o.r)*C,o.g+(a.g-o.g)*C,o.b+(a.b-o.b)*C,.5,-.5)}else rt[fe]=0;gn?se(fe,_e,De,Ie):lt[fe]=0,Nt[fe]=_e,I[fe]=De,T[fe]=1}if(!Ee){$t[F]=W.impact;return}if(W.surface==="kerb"&&ht>50&&i()<ct*8){const Me=3+Math.floor(i()*4);for(let fe=0;fe<Me;fe++){const Ke=s(-1.2,1.4),_e=s(-.6,.6);ot(W.x+Pt*Ke+Kt*_e,.03,W.z+Kt*Ke-Pt*_e,W.vx*.7+s(-3,3),s(.8,3),W.vz*.7+s(-3,3),s(.25,.6))}}if(W.impact>3&&W.impact!==$t[F]){const Me=Math.min(48,8+Math.floor(W.impact*1.5)),fe=i()<.5?1:-1;for(let Ke=0;Ke<Me;Ke++){const _e=s(-2.6,2.6),De=fe*s(.7,1),Ae=i()*Math.PI*2,Ve=s(3,4+W.impact*.6);ot(W.x+Pt*_e+Kt*De,s(.15,.6),W.z+Kt*_e-Pt*De,W.vx*.5+Math.cos(Ae)*Ve,s(1.5,5.5),W.vz*.5+Math.sin(Ae)*Ve,s(.35,.8))}}$t[F]=W.impact}return{update(F,W,ct){const pt=Math.min(W,.1);if(!(pt>0))return;const Ct=ct.matrixWorld.elements,Pt=Ct[12],Kt=Ct[14],ht=Math.min(F.length,Pa);for(let Vt=0;Vt<ht;Vt++){const ne=F[Vt];ne&&Et(Vt,ne,pt,Pt,Kt)}k(pt),yt(pt),he()},dispose(){for(const F of V)n.remove(F),F.geometry.dispose(),F.material.dispose();b=0,Z=0}}}function Nr(n,t=!1){const e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new Te;let c=0;for(let u=0;u<n.length;++u){const f=n[u];let h=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in f.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(f.attributes[d]),h++}if(h!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in f.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(f.morphAttributes[d])}if(t){let d;if(e)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,u),c+=d}}if(e){let u=0;const f=[];for(let h=0;h<n.length;++h){const d=n[h].index;for(let p=0;p<d.count;++p)f.push(d.getX(p)+u);u+=n[h].attributes.position.count}l.setIndex(f)}for(const u in r){const f=eh(r[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,f)}for(const u in o){const f=o[u][0].length;if(f===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let h=0;h<f;++h){const d=[];for(let g=0;g<o[u].length;++g)d.push(o[u][g][h]);const p=eh(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(p)}}return l}function eh(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){const u=n[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}const o=new t(r),a=new an(o,e,i);let l=0;for(let c=0;c<n.length;++c){const u=n[c];if(u.isInterleavedBufferAttribute){const f=l/e;for(let h=0,d=u.count;h<d;h++)for(let p=0;p<e;p++){const g=u.getComponent(h,p);a.setComponent(h+f,p,g)}}else o.set(u.array,l);l+=u.count*e}return s!==void 0&&(a.gpuType=s),a}function O1(n,{closed:t=!0}={}){const e=Math.max(0,t?n.length:n.length-1),i=8,s=new Float64Array(e),r=new Float64Array(e),o=new Float64Array(e),a=new Float64Array(e);for(let S=0;S<e;S++){const _=n[S],x=n[(S+1)%n.length];s[S]=_.x,r[S]=_.z,o[S]=x.x,a[S]=x.z}const l=2*e+2,c=new Float64Array(4*l),u=new Int32Array(l),f=new Int32Array(l),h=new Int32Array(l),d=new Int32Array(l);let p=0;const g=(S,_)=>{const x=p++;let R=1/0,b=1/0,w=-1/0,E=-1/0;for(let M=S;M<_;M++)R=Math.min(R,s[M],o[M]),w=Math.max(w,s[M],o[M]),b=Math.min(b,r[M],a[M]),E=Math.max(E,r[M],a[M]);if(c[4*x]=R,c[4*x+1]=b,c[4*x+2]=w,c[4*x+3]=E,u[x]=S,f[x]=_,_-S<=i)return h[x]=-1,x;const y=S+_>>1;return h[x]=g(S,y),d[x]=g(y,_),x};g(0,e);const v=(S,_,x)=>Math.hypot(Math.max(c[4*S]-_,0,_-c[4*S+2]),Math.max(c[4*S+1]-x,0,x-c[4*S+3])),m=new Int32Array(64);return{nearest(S,_){let x=1/0,R=0,b=0,w=1;for(m[0]=0;w>0;){const E=m[--w];if(!(v(E,S,_)>x+1e-9))if(h[E]<0)for(let y=u[E];y<f[E];y++){const M=o[y]-s[y],A=a[y]-r[y],z=M*M+A*A||1,D=de(((S-s[y])*M+(_-r[y])*A)/z,0,1),O=Math.hypot(s[y]+M*D-S,r[y]+A*D-_);(O<x||O===x&&y<R)&&(x=O,R=y,b=D)}else{const y=h[E],M=d[E];v(y,S,_)<=v(M,S,_)?(m[w++]=M,m[w++]=y):(m[w++]=y,m[w++]=M)}}return{distance:x,index:R,t:b}}}}function z1(n,{closed:t=!0}={}){const e=n.length;if(e<2)throw new Error("pathFrames needs at least two points");const i=c=>n[t?(c+e)%e:de(c,0,e-1)],s=n.map((c,u)=>{const f=i(u-1),h=i(u+1),d=h.x-f.x,p=h.z-f.z,g=Math.hypot(d,p)||1;return{x:d/g,z:p/g}}),r=[0];for(let c=1;c<e;c++)r.push((r[c-1]??0)+Math.hypot(i(c).x-i(c-1).x,i(c).z-i(c-1).z));const o=(r[e-1]??0)+(t?Math.hypot(i(0).x-i(e-1).x,i(0).z-i(e-1).z):0),a=(c,u)=>{const f=i(c),h=s[t?(c+e)%e:de(c,0,e-1)];return{x:f.x-h.z*u,z:f.z+h.x*u}};return{points:n,tangents:s,distance:r,total:o,closed:t,count:e,offset:a,at:(c,u=0)=>{const f=t?(c%o+o)%o:de(c,0,o);let h=0,d=e-1;for(;h<d;){const _=h+d+1>>1;(r[_]??0)<=f?h=_:d=_-1}const p=t?(h+1)%e:Math.min(h+1,e-1),g=(h+1<e?r[h+1]??o:o)-(r[h]??0)||1,v=de((f-(r[h]??0))/g,0,1),m=a(h,u),S=a(p,u);return{x:m.x+(S.x-m.x)*v,z:m.z+(S.z-m.z)*v,tangent:s[h],index:h}}}}function B1(n,{from:t,to:e,y0:i=0,y1:s=i,vTile:r=3.5,colorOf:o=null,skip:a=null,flatColor:l=!1}){const{count:c,closed:u,distance:f,total:h}=n,d=[],p=[],g=[],v=[],m=u?c:c-1;let S=0;for(let x=0;x<m;x++)if(!a?.(x)){for(const R of[x,x+1]){const b=R%c,w=n.offset(b,t),E=n.offset(b,e),y=(R===c?h:f[b]??0)/r;if(d.push(w.x,i,w.z,E.x,s,E.z),p.push(0,y,1,y),o){const M=l?x:b,A=o(M,t),z=o(M,e);g.push(A.r,A.g,A.b,z.r,z.g,z.b)}}v.push(S,S+1,S+2,S+1,S+3,S+2),S+=4}const _=new Te;return _.setAttribute("position",new jt(d,3)),_.setAttribute("uv",new jt(p,2)),o&&_.setAttribute("color",new jt(g,3)),_.setIndex(v),_.computeVertexNormals(),_}function k1({rng:n,count:t,bounds:e,spacing:i=1,accept:s=()=>!0,maxTries:r=t*30,onShortfall:o}){const[a,l,c,u]=e,f=i/Math.SQRT2,h=new Map,d=[];for(let p=0;p<r&&d.length<t;p++){const g=n.range(a,c),v=n.range(l,u),m=Math.floor(g/f),S=Math.floor(v/f);let _=!0;for(let R=-2;R<=2&&_;R++)for(let b=-2;b<=2&&_;b++){const w=h.get(`${m+R},${S+b}`);w&&Math.hypot(w.x-g,w.z-v)<i&&(_=!1)}if(!_||!s(g,v))continue;const x={x:g,z:v};h.set(`${m},${S}`,x),d.push(x)}return d.length<t&&o?.(t-d.length),d}function G1(n,t,e=90,i=450){return n.onBeforeCompile=s=>{s.uniforms.farColor={value:t},s.fragmentShader=`uniform vec3 farColor;
`+s.fragmentShader.replace("#include <map_fragment>",`
      vec4 sampledDiffuseColor = texture2D(map, vMapUv);
      sampledDiffuseColor.rgb = mix(sampledDiffuseColor.rgb, farColor, smoothstep(${e.toFixed(1)}, ${i.toFixed(1)}, length(vViewPosition)));
      diffuseColor *= sampledDiffuseColor;`)},n}const H1=new B(0,1,0),V1=new Set(["position","normal","uv","color"]),pe=n=>new Bt(n);function vi(n,t,e,i=0,s=1,r=1,o=1,a=0){const l=new ni().setFromAxisAngle(H1,i);return a!==0&&l.multiply(new ni().setFromAxisAngle(new B(1,0,0),a)),new me().compose(new B(n,t,e),l,new B(s,r,o))}function Uo(n,t,e){e&&n.applyMatrix4(e);const i=n.getAttribute("position").count;if(!n.index){const s=[];for(let r=0;r<i;r++)s.push(r);n.setIndex(s)}if(n.getAttribute("normal")||n.computeVertexNormals(),n.getAttribute("uv")||n.setAttribute("uv",new jt(new Float32Array(i*2),2)),t||!n.getAttribute("color")){const s=t??new Bt(1,1,1),r=new Float32Array(i*3);for(let o=0;o<i;o++)r[o*3]=s.r,r[o*3+1]=s.g,r[o*3+2]=s.b;n.setAttribute("color",new jt(r,3))}for(const s of Object.keys(n.attributes))V1.has(s)||n.deleteAttribute(s);return n.clearGroups(),n}class un{parts=[];pieces=[];get size(){return this.parts.length}add(t,e,i){if(!t)return;const s=Uo(t,e===void 0?void 0:new Bt(e),i),r=s.userData.piece,o=s.getAttribute("position"),a=(l,c)=>{let u=1/0,f=-1/0,h=1/0,d=-1/0;for(let p=l;p<l+c&&p<o.count;p++){const g=o.getX(p),v=o.getZ(p);u=Math.min(u,g),f=Math.max(f,g),h=Math.min(h,v),d=Math.max(d,v)}this.pieces.push((u+f)/2,(h+d)/2)};if(r)for(let l=0;l+r.size<=o.count;l+=r.step)a(l,r.size);else a(0,o.count);this.parts.push(s)}box(t,e,i,s,r){this.add(new bi(t,e,i),r,s)}cylinder(t,e,i,s,r,o){this.add(new $e(t,e,i,s),o,r)}mesh(t,e,i){if(this.parts.length===0)return null;const s=Nr(this.parts,!1);for(const o of this.parts)o.dispose();if(this.parts=[],!s)throw new Error(`merge failed for ${e}`);s.computeBoundingBox(),s.computeBoundingSphere();const r=new Le(s,t);return r.name=e,r.userData.worldPart=i,r.userData.pieces=new Float32Array(this.pieces),this.pieces=[],r.matrixAutoUpdate=!1,r.updateMatrix(),r}}function zi(n,t,e){return{x:n,z:t,yaw:e,m:vi(n,0,t,e)}}function Ei(n,t,e){const i=Math.cos(n.yaw),s=Math.sin(n.yaw);return{x:n.x+t*i+e*s,z:n.z-t*s+e*i}}function Dt(n,t,e,i,s=0,r=1,o=1,a=1,l=0){return n.m.clone().multiply(vi(t,e,i,s,r,o,a,l))}function qo(n,t,e){const i=n.at(t),s=Math.sign(e)||1;return zi(i.x+i.nx*e,i.z+i.nz*e,Math.atan2(i.nx*s,i.nz*s))}class W1{constructor(t){this.track=t,this.index=O1(t.samples.map(e=>({x:e.x,z:e.z})),{closed:!0})}track;index;rects=[];dist(t,e){return this.index.nearest(t,e).distance}footprintDist(t,e,i,s,r){const o=Math.max(1,Math.ceil((i-e)/2)),a=Math.max(1,Math.ceil((r-s)/2));let l=1/0;for(let c=0;c<=o;c++)for(let u=0;u<=a;u++){const f=Ei(t,e+(i-e)*c/o,s+(r-s)*u/a);l=Math.min(l,this.dist(f.x,f.z))}return l}reserve(t,e,i,s,r,o=3){this.rects.push({f:t,x0:e-o,x1:i+o,z0:s-o,z1:r+o})}blocked(t,e){for(const i of this.rects){const s=t-i.f.x,r=e-i.f.z,o=Math.cos(i.f.yaw),a=Math.sin(i.f.yaw),l=s*o-r*a,c=s*a+r*o;if(l>=i.x0&&l<=i.x1&&c>=i.z0&&c<=i.z1)return!0}return!1}overlaps(t,e,i,s,r){const o=Math.max(1,Math.ceil((i-e)/2)),a=Math.max(1,Math.ceil((r-s)/2));for(let l=0;l<=o;l++)for(let c=0;c<=a;c++){const u=Ei(t,e+(i-e)*l/o,s+(r-s)*c/a);if(this.blocked(u.x,u.z))return!0}return!1}clear(t,e,i,s,r,o,a=30){const l=Math.sin(t.yaw),c=Math.cos(t.yaw);for(let u=0;u<=a;u+=1){const f=zi(t.x+l*u,t.z+c*u,t.yaw);if(this.footprintDist(f,e,i,s,r)>=o&&!this.overlaps(f,e,i,s,r))return f}return null}}function Wn(n,t){const e=n.samples,i=e.length,s=[],r=[],o=[],a=[],l=t.vTile??4;let c=0;const u=new B,f=new B,h=new B,d=new B;for(let g=0;g<i;g++){if(t.include&&!t.include(g))continue;const v=(g+1)%i,m=e[g],S=e[v],_=m.s/l,x=(v===0?n.length:S.s)/l,R=[];for(const[M,A,z]of[[g,m,_],[v,S,x]]){const D=t.lat0(M),O=t.lat1(M);R.push([A.x+A.nx*D,t.y0,A.z+A.nz*D],[A.x+A.nx*O,t.y1,A.z+A.nz*O]),r.push(0,z,1,z);const k=t.flatColor?g:M,P=t.color(k,0),U=t.color(k,1);o.push(P.r,P.g,P.b,U.r,U.g,U.b)}for(const M of R)s.push(M[0],M[1],M[2]);u.set(R[0][0],R[0][1],R[0][2]),f.set(R[1][0],R[1][1],R[1][2]),h.set(R[2][0],R[2][1],R[2][2]),d.subVectors(f,u).cross(h.sub(u));const b=(t.lat0(g)+t.lat1(g))/2,w=Math.sign(b)||1,E=t.facing==="up"?d.y:(d.x*m.nx+d.z*m.nz)*w*(t.facing==="out"?1:-1),y=c;E>=0?a.push(y,y+1,y+2,y+1,y+3,y+2):a.push(y,y+2,y+1,y+1,y+2,y+3),c+=4}if(c===0)return null;const p=new Te;return p.setAttribute("position",new jt(s,3)),p.setAttribute("uv",new jt(r,2)),p.setAttribute("color",new jt(o,3)),p.setIndex(a),p.computeVertexNormals(),p.userData.piece={step:4,size:4},p}function gc(n,t,e,i,s){const[r,o,a,l]=s,c=n[0],u=n[n.length-1],h=(u.x-c.x)*i.z+(u.z-c.z)*-i.x>=0?n:n.slice().reverse(),d=[0];for(let b=1;b<h.length;b++)d.push(d[b-1]+Math.hypot(h[b].x-h[b-1].x,h[b].z-h[b-1].z));const p=d[d.length-1]||1,g=[],v=[],m=[];h.forEach((b,w)=>{const E=r+(a-r)*d[w]/p;g.push(b.x,t,b.z,b.x,e,b.z),v.push(E,o,E,l)});const S=new B,_=new B,x=new B;for(let b=0;b+1<h.length;b++){const w=b*2;S.set(g[w*3],g[w*3+1],g[w*3+2]),_.set(g[(w+1)*3],g[(w+1)*3+1],g[(w+1)*3+2]),x.set(g[(w+2)*3],g[(w+2)*3+1],g[(w+2)*3+2]);const E=_.clone().sub(S).cross(x.clone().sub(S));E.x*i.x+E.z*i.z>=0?m.push(w,w+1,w+2,w+1,w+3,w+2):m.push(w,w+2,w+1,w+1,w+2,w+3)}const R=new Te;return R.setAttribute("position",new jt(g,3)),R.setAttribute("uv",new jt(v,2)),R.setIndex(m),R.computeVertexNormals(),R.userData.piece={step:2,size:4},R}function Sr(n,t,e,i,s,r){return new Sn(i,s).rotateX(-Math.PI/2).applyMatrix4(vi(n,r,t,e))}function Pr(n,t){const e=n.getAttribute("position"),i=new Float32Array(e.count*2);for(let s=0;s<e.count;s++)i[s*2]=e.getX(s)/t,i[s*2+1]=-e.getZ(s)/t;return n.setAttribute("uv",new jt(i,2)),n}function X1(n,t){const e=n.length,i=new Array(e).fill(!1);for(let s=0;s<e;s++)if(n[s])for(let r=-t;r<=t;r++)i[(s+r+e)%e]=!0;return i}function No(n,t,e,i,s,r="scenery"){if(e.length===0)return n.dispose(),null;const o=new vx(n,t,e.length);return e.forEach((a,l)=>o.setMatrixAt(l,a)),i&&i.forEach((a,l)=>o.setColorAt(l,a)),o.instanceMatrix.needsUpdate=!0,o.instanceColor&&(o.instanceColor.needsUpdate=!0),o.computeBoundingBox(),o.computeBoundingSphere(),o.name=s,o.userData.worldPart=r,o.matrixAutoUpdate=!1,o.updateMatrix(),o}function q1(n,t,e){return(i,s)=>{const r=Math.hypot(i-t,s-e),o=Qe(1e3,1650,r)*(30+150*n.fbm(i/700,s/700,5,4)),a=Qe(1900,2700,r)*(160+440*n.fbm(i/1100,s/1100,9,5));return-.02+o+a}}function Y1(n,t,e,i,s){const r=[];for(let _=0;_<1e3;_+=25)r.push(_);for(let _=1e3;_<2e3;_+=50)r.push(_);for(let _=2e3;_<=3300;_+=100)r.push(_);const o=200,a=[],l=[];for(const _ of r)for(let x=0;x<o;x++){const R=x/o*Math.PI*2,b=i+_*Math.cos(R),w=s+_*Math.sin(R);a.push(b,t(b,w),w)}for(let _=0;_+1<r.length;_++)for(let x=0;x<o;x++){const R=_*o+x,b=_*o+(x+1)%o,w=R+o,E=b+o;l.push(R,b,w,b,E,w)}const c=new Te;c.setAttribute("position",new jt(a,3)),c.setIndex(l),c.computeVertexNormals(),Pr(c,8);const u=n.mats.grassAverage,f=c.getAttribute("normal"),h=new Float32Array(a.length/3*3),d=new Bt,p=pe(2046492),g=pe(5995066),v=pe(7170662),m=pe(15922423);for(let _=0;_<a.length/3;_++){const x=a[_*3],R=a[_*3+1],b=a[_*3+2],w=f.getY(_),E=Math.hypot(x-i,b-s),y=e.fbm(x/140,b/140,41,3),M=Qe(.58,.7,e.fbm(x/60,b/60,42,3)),A=.82+.34*y,z=new Bt(A*(1+.15*M),A*(1+.05*M),A*(1-.3*M));d.copy(g).lerp(p,Qe(.42,.6,e.fbm(x/220,b/220,43,3))),d.lerp(v,Qe(.93,.78,w)*Qe(60,200,R)),d.lerp(m,Qe(380,470,R+60*e.fbm(x/90,b/90,44,2))*Qe(.7,.85,w));const D=new Bt(d.r/Math.max(u.r,.01),d.g/Math.max(u.g,.01),d.b/Math.max(u.b,.01));z.lerp(D,Qe(950,1400,E)),h.set([z.r,z.g,z.b],_*3)}c.setAttribute("color",new jt(h,3)),c.computeBoundingBox(),c.computeBoundingSphere();const S=new Le(c,n.mats.ground);return S.name="terrain",S.receiveShadow=!0,S.userData.worldPart="surface",S.matrixAutoUpdate=!1,S}function $1(){const t=(o,a,l,c,u,f=1,h=1,d=1)=>Uo(o,pe(a),new me().compose(new B(l,c,u),new ni,new B(f,h,d))),e=o=>{const a=Nr(o,!1);for(const l of o)l.dispose();if(!a)throw new Error("tree merge failed");return a.computeBoundingSphere(),a},i=e([t(new $e(.18,.28,2.4,6),5913894,0,1.2,0),t(new Mr(2.5,4.4,7),2905392,0,3.8,0),t(new Mr(1.95,3.8,7),3301430,0,5.9,0),t(new Mr(1.3,3.2,7),3828797,0,7.8,0)]),s=e([t(new $e(.22,.34,3.4,6),5913894,0,1.7,0),t(new Ls(3,0),4946484,0,5.4,0,1,.85,1),t(new Ls(2.1,0),5868091,1.3,6.6,.6),t(new Ls(1.9,0),4418863,-1.2,6,-.9)]),r=e([t(new $e(.15,.24,2.2,6),5913894,0,1.1,0),t(new Ls(1,1),4881208,0,6.6,0,1.5,5,1.5)]);return[i,s,r]}function K1(n,t,e,i,s){const r=Rn(mn(n.seed,"trees")),o=n.track.barrierOffset,a=n.place,l=k1({rng:r,count:3800,spacing:5.5,bounds:[i-1550,s-1550,i+1550,s+1550],maxTries:3800*40,accept:(h,d)=>{const p=Math.hypot(h-i,d-s);if(p>1750)return!1;const g=e.fbm(h/110,d/110,31,3);return!(p>1e3?g>.47:g>.57)&&e.hash(Math.floor(h),Math.floor(d),77)<.992||a.blocked(h,d)||t(h,d)>170?!1:a.dist(h,d)>=o+7}}),c=$1(),u=700,f=new Map;for(const h of l){const d=t(h.x,h.z)-.3,p=r.next(),g=d>12||p<.45?0:p<.85?1:2,v=r.range(.75,1.3),m=`${Math.floor((h.x-i)/u)},${Math.floor((h.z-s)/u)}`;let S=f.get(m);S||(S=[0,1,2].map(()=>({m:[],c:[]})),f.set(m,S));const _=S[g];_.m.push(new me().compose(new B(h.x,d,h.z),new ni().setFromAxisAngle(new B(0,1,0),r.range(0,Math.PI*2)),new B(v,v*r.range(.9,1.15),v)));const x=r.range(.78,1.12);_.c.push(new Bt(x*r.range(.95,1.1),x,x*r.range(.85,1)))}for(const[h,d]of f)d.forEach((p,g)=>{if(p.m.length===0)return;const v=No(c[g],n.mats.tree,p.m,p.c,`trees-${["conifer","broadleaf","poplar"][g]}-${h}`);v&&(v.userData.minClearance=o+6,n.objects.push(v))});return l.length}function Z1(n,t,e,i){const s=Rn(mn(n.seed,"town")),r=n.batches,o=[],a=[6982309,5599370,9085104,5071477,10466242];for(let l=0;l<400&&o.length<34;l++){const c=e+s.range(-170,170),u=i+s.range(-240,240),f=s.range(16,36),h=s.range(16,36),d=Math.hypot(f,h)/2+6;if(o.some(_=>Math.hypot(_.x-c,_.z-u)<_.r+d)||n.place.blocked(c,u)||n.place.dist(c,u)<150)continue;const p=1-Math.min(1,Math.hypot(c-e,(u-i)*.7)/220),g=10+s.range(0,25)+p*s.range(10,60),v=s.range(-.2,.2),m=t(c,u)-.5,S=zi(c,u,v);r.glass.box(f,g,h,Dt(S,0,m+g/2,0),s.pick(a));for(let _=3.6;_<g;_+=3.6)r.concrete.box(f+.5,.4,h+.5,Dt(S,0,m+_,0),14342354);r.concrete.box(f+.6,.8,h+.6,Dt(S,0,m+g,0),13223872),r.metal.box(f*.5,2.6,h*.4,Dt(S,0,m+g+1.7,0),9410204),n.place.reserve(S,-f/2,f/2,-h/2,h/2,6),o.push({x:c,z:u,r:d})}}function j1(n,t,e){const i=n.batches,s=zi(t,e,0);i.road.add(Pr(new Sn(45,900).rotateX(-Math.PI/2).applyMatrix4(Dt(s,0,.002,0)),6),12434877);for(let o=-420;o<=400;o+=40)i.paint.add(Sr(t,e+o,0,.9,20,.008),15921906);for(const o of[-1,1])for(let a=-4;a<=4;a++)a!==0&&i.paint.add(Sr(t+a*4.2,e+o*435,0,1.8,22,.008),15921906);n.place.reserve(s,-23,23,-450,450,10);for(let o=0;o<4;o++){const a=zi(t-110,e-260+o*70,Math.PI/2),l=new $e(16,16,50,20,1,!0,0,Math.PI).rotateZ(Math.PI/2).rotateY(Math.PI/2);i.metal.add(l,o%2?12107460:11120822,Dt(a,0,0,0)),i.concrete.add(new Ws(16,20,0,Math.PI).rotateY(Math.PI),10331048,Dt(a,0,0,-25)),i.concrete.add(new Ws(16,20,0,Math.PI),2764081,Dt(a,0,0,25)),i.road.add(Pr(new Sn(34,40).rotateX(-Math.PI/2).applyMatrix4(Dt(a,0,.003,45)),6),13619151),n.place.reserve(a,-17,17,-26,66,6)}const r=zi(t-90,e+60,0);i.concrete.cylinder(3,3.4,24,12,Dt(r,0,12,0),15131871),i.glass.cylinder(5.2,4.4,4,12,Dt(r,0,26,0),4020851),i.metal.cylinder(5.6,5.6,.6,12,Dt(r,0,28.3,0),9410204),n.place.reserve(r,-6,6,-6,6,6)}function J1(n){const t=n.track.samples;let e=1/0,i=-1/0,s=1/0,r=-1/0;for(const f of t)e=Math.min(e,f.x),i=Math.max(i,f.x),s=Math.min(s,f.z),r=Math.max(r,f.z);const o=(e+i)/2,a=(s+r)/2,l=Wo(mn(n.seed,"terrain")),c=q1(l,o,a);return n.objects.push(Y1(n,c,l,o,a)),Z1(n,c,e-520,a+260),j1(n,i+340,a-150),{treeCount:K1(n,c,l,o,a),height:c}}const Gf=()=>typeof document<"u"&&typeof document.createElement=="function"&&typeof ImageData<"u";function Ia(n,t,e=2,i=8){if(Gf())return v1({size:n,sample:t,normalStrength:e,anisotropy:i});const s=8,r=new Uint8Array(s*s*4),o=new Uint8Array(s*s*4),a=new Uint8Array(s*s*4);let l=0,c=0,u=0;for(let h=0;h<s;h++)for(let d=0;d<s;d++){const p=t(Math.floor(d*n/s),Math.floor(h*n/s),d/s,h/s),g=(h*s+d)*4;r.set([p.r*255,p.g*255,p.b*255,255],g),o.set([p.rough*255,p.rough*255,p.rough*255,255],g),a.set([128,128,255,255],g),l+=p.r/(s*s),c+=p.g/(s*s),u+=p.b/(s*s)}const f=(h,d)=>{const p=new lc(h,s,s,Mn);return p.wrapS=p.wrapT=Qi,d&&(p.colorSpace=Ce),p.needsUpdate=!0,p};return{map:f(r,!0),roughnessMap:f(o,!1),normalMap:f(a,!1),average:new Bt().setRGB(l,c,u,Ce)}}function Da(n,t,e,i,{srgb:s=!0,repeat:r=!1,anisotropy:o=8}={}){if(Gf())return kf(n,t,e,{srgb:s,repeat:r,anisotropy:o});const a=new Uint8Array(16);for(let c=0;c<4;c++)a.set(i,c*4);const l=new lc(a,2,2,Mn);return s&&(l.colorSpace=Ce),r&&(l.wrapS=l.wrapT=Qi),l.needsUpdate=!0,l}const Qn=Wo(4242);function Q1(n,t,e,i){const s=Qn.fbm(e*6,i*6,1,4,6),r=Qn.value(e*96,i*96,2,96),o=Qn.hash(n,t,3);let a=.27+s*.07+(r-.5)*.06,l=.86-s*.08;return o>.94?(a+=.18*((o-.94)/.06),l-=.25):o<.06&&(a-=.06),{h:r*.5+(o>.94?.5:0)-(o<.06?.3:0),r:a,g:a*1,b:a*1.05,rough:l}}function tM(n,t,e,i){const s=Qn.fbm(e*4,i*4,11,4,4),r=Qn.value(e*128,i*128,12,128),o=Qn.hash(n,t,13),a=.78+s*.3+(r-.5)*.25+(o-.5)*.12;return{h:r,r:.21*a+s*.05,g:.42*a,b:.13*a,rough:.95}}function eM(n,t,e,i){const s=Qn.value(e*48,i*48,21,48),r=Qn.value(e*160,i*160,22,160),o=Qn.hash(Math.floor(e*48),Math.floor(i*48),23),a=.55+s*.35+(r-.5)*.2+(Qn.hash(n,t,24)-.5)*.1;return{h:s*.7+r*.3,r:(.72+o*.08)*a,g:(.66+o*.05)*a,b:.55*a,rough:.97}}const Hf=[{name:"APEX",bg:"#d81e2a",fg:"#ffffff",accent:"#111111"},{name:"VELORA",bg:"#101010",fg:"#ffd200",accent:"#ffd200"},{name:"HALO OIL",bg:"#0a7a3c",fg:"#ffe14a",accent:"#ffffff"},{name:"DHX",bg:"#ffcc00",fg:"#d40511",accent:"#d40511"},{name:"ROLEXA",bg:"#0b3d2c",fg:"#d8b45a",accent:"#d8b45a"},{name:"ORBIT AIR",bg:"#0f2a6b",fg:"#ffffff",accent:"#4fc3ff"},{name:"KESTREL",bg:"#f2f2f2",fg:"#1a1a1a",accent:"#e10600"},{name:"VELOCE",bg:"#ff6a00",fg:"#ffffff",accent:"#1a1a1a"}],Is=Hf.length;function ei(n){const t=(n%Is+Is)%Is,e=1/Is,i=.004;return[.004,1-(t+1)*e+i,.996,1-t*e-i]}function nM(n,t,e){const i=e/Is;Hf.forEach((s,r)=>{const o=r*i;n.fillStyle=s.bg,n.fillRect(0,o,t,i),n.fillStyle=s.accent;for(let u=0;u<3;u++){const f=24+u*30;n.beginPath(),n.moveTo(f,o+16),n.lineTo(f+18,o+i/2),n.lineTo(f,o+i-16),n.lineTo(f+10,o+i-16),n.lineTo(f+28,o+i/2),n.lineTo(f+10,o+16),n.fill();const h=t-52-u*30;n.beginPath(),n.moveTo(h,o+16),n.lineTo(h+18,o+i/2),n.lineTo(h,o+i-16),n.lineTo(h+10,o+i-16),n.lineTo(h+28,o+i/2),n.lineTo(h+10,o+16),n.fill()}n.fillRect(0,o,t,6),n.fillRect(0,o+i-6,t,6),n.fillStyle=s.fg;let a=i*.74;n.font=`italic 900 ${a}px "Arial Black", Impact, Arial, sans-serif`;const l=n.measureText(s.name).width,c=t*.68;l>c&&(a*=c/l,n.font=`italic 900 ${a}px "Arial Black", Impact, Arial, sans-serif`),n.textAlign="center",n.textBaseline="middle",n.fillText(s.name,t/2,o+i/2+2)})}function iM(n,t,e){n.fillStyle="#050608",n.fillRect(0,0,t,e),n.fillStyle="#0b3d2c",n.fillRect(0,0,t,86),n.fillStyle="#d8b45a",n.font='italic 900 58px "Arial Black", Impact, Arial, sans-serif',n.textAlign="left",n.textBaseline="middle",n.fillText("ROLEXA",28,45),n.textAlign="right",n.font='bold 44px "Courier New", monospace',n.fillText("OFFICIAL TIMING",t-28,45),n.font='bold 40px "Courier New", monospace',zn.forEach((i,s)=>{const r=s<4?0:t/2,o=100+s%4*100+50;n.fillStyle="#ffd200",n.textAlign="left",n.fillText(`${s+1}`,r+30,o),n.fillStyle=`#${i.primary.toString(16).padStart(6,"0")}`,n.fillRect(r+74,o-22,10,44),n.fillStyle="#ffffff",n.fillText(i.name,r+100,o),n.fillStyle="#7fe08a",n.textAlign="right",n.fillText(s===0?"LEADER":`+${(s*.734).toFixed(3)}`,r+t/2-30,o)})}function sM(n,t,e){n.clearRect(0,0,t,e),n.strokeStyle="rgba(205,210,215,1)",n.lineWidth=2.2;const i=t/8;for(let s=-8;s<=16;s++)n.beginPath(),n.moveTo(s*i,0),n.lineTo(s*i+e,e),n.stroke(),n.beginPath(),n.moveTo(s*i,e),n.lineTo(s*i+e,0),n.stroke()}function nh(n,t,e,i,s){n.onBeforeCompile=r=>{r.uniforms.uTime=t,r.vertexShader=`uniform float uTime;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
${i}`),s&&(r.vertexShader=r.vertexShader.replace("#include <color_vertex>",s))},n.customProgramCacheKey=()=>e}function rM(n=8){const t={value:0},e=Ia(512,Q1,2.5,n),i=Ia(256,tM,1.5,n),s=Ia(256,eM,3,n),r=Da(1024,1024,nM,[200,30,40,255],{anisotropy:n}),o=Da(1024,512,iM,[10,10,12,255],{anisotropy:n}),a=Da(128,128,sM,[205,210,215,140],{repeat:!0,anisotropy:n});a.repeat.set(6,1);const l=G1(new Re({map:i.map,vertexColors:!0,roughness:1,metalness:0,polygonOffset:!0,polygonOffsetFactor:2,polygonOffsetUnits:2}),i.average,70,420);l.name="world-ground";const c=new Re({vertexColors:!0,roughness:.9});nh(c,t,"world-crowd",`
    float cph = instanceMatrix[3].x * 1.37 + instanceMatrix[3].z * 2.11;
    float cheer = step(0.8, fract(sin(cph) * 43758.5453));
    transformed.y += cheer * max(0.0, sin(uTime * 7.0 + cph)) * 0.14;`,`
    #if defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
      vColor = vec3( 1.0 );
    #endif
    #ifdef USE_COLOR
      vColor = color.rgb;
    #endif
    #ifdef USE_INSTANCING_COLOR
      vColor = mix( vColor, instanceColor.rgb, step( 0.98, color.r * color.g * color.b ) );
    #endif`);const u=new Re({roughness:.8,side:pn});nh(u,t,"world-flag",`
    float fw = clamp( position.x / 1.8, 0.0, 1.0 );
    float fph = uTime * 4.2 - position.x * 2.4 + instanceMatrix[3].x * 0.37 + instanceMatrix[3].z * 0.23;
    transformed.z += sin( fph ) * 0.18 * fw;
    transformed.y -= fw * fw * 0.06;`);const f={ground:l,road:new Re({map:e.map,roughnessMap:e.roughnessMap,normalMap:e.normalMap,normalScale:new xt(.6,.6),vertexColors:!0,roughness:1,metalness:0}),paint:new Re({vertexColors:!0,roughness:.55,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),kerb:new Re({vertexColors:!0,roughness:.5,normalMap:e.normalMap,normalScale:new xt(.25,.25),polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),gravel:new Re({map:s.map,normalMap:s.normalMap,roughnessMap:s.roughnessMap,vertexColors:!0,roughness:1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),concrete:new Re({vertexColors:!0,roughness:.85,metalness:0}),metal:new Re({vertexColors:!0,roughness:.42,metalness:.55}),glass:new Re({vertexColors:!0,roughness:.08,metalness:.85}),ads:new Re({map:r,emissiveMap:r,emissive:new Bt(.22,.22,.22),roughness:.45}),fence:new Re({map:a,alphaTest:.4,side:pn,roughness:.4,metalness:.6}),tyre:new Re({roughness:.88}),crowd:c,flag:u,tree:new Re({vertexColors:!0,roughness:.9,flatShading:!0}),grassAverage:i.average.clone(),timing:new Re({map:o,emissiveMap:o,emissive:new Bt(1,1,1),emissiveIntensity:.9,roughness:.35}),time:t};for(const[h,d]of Object.entries(f))d instanceof Ks&&!d.name&&(d.name=`world-${h}`);return f}const oM=.65,On=.85;function Vf(n){const t=n.next();if(t<.22)return pe(zn[0].primary);if(t<.5){const e=n.pick(zn);return pe(n.bool(.7)?e.primary:e.secondary)}return t<.62?pe(15921906):t<.7?pe(2105376):m1(n.range(0,360),n.range(.4,.9),n.range(.45,.95))}function vc(n,t,e,i,s,r,o){const a=r.range(.92,1.08);n.crowd.matrices.push(Dt(t,e,i,s,r.range(-.25,.25),a,a*r.range(.94,1.06),a)),n.crowd.colors.push(o??Vf(r))}function xc(n,t,e,i,s,r,o){n.batches.metal.cylinder(.05,.065,s,6,vi(t,i+s/2,e),13949148),n.flags.matrices.push(vi(t,i+s-.62,e,oM+o.range(-.3,.3),o.range(.9,1.1),1,1)),n.flags.colors.push(r)}function Mi(n,t,e,i,s,r,o,a,l){const c=Ei(t,e,s),u=Ei(t,i,s);n.add(gc([c,u],r,o,{x:Math.sin(t.yaw)*a,z:Math.cos(t.yaw)*a},l))}function Wf(n,t,e,i,s){const r=n.batches;r.metal.cylinder(.22,.34,s,8,Dt(t,e,s/2,i),10133670),r.metal.box(4.2,2.2,.4,Dt(t,e,s+.8,i-.3),3817028),r.metal.box(3.8,1.8,.05,Dt(t,e,s+.8,i-.52),15265522)}const aM=n=>n.upperRows>0?.4+n.rows*On+1.2+n.upperRows*On:.4+n.rows*On;function lM(n,t,e,i){const s=n.batches,r=e.length,o=pe(e.seat),a=12828856,l=11776168,c=7302246;let u=e.cell;s.concrete.box(r,1.3,.4,Dt(t,0,.65,.2),a);for(let R=-r/2;R+10.4<=r/2+.01;R+=10.4)Mi(s.ads,t,R+.2,R+10.2,-.01,.12,1.22,-1,ei(u++));const f=(R,b,w,E)=>{s.concrete.box(r,b-w,On,Dt(t,0,(b+w)/2,R+On/2),E%2?a:l);const y=o.clone().multiplyScalar(E%2?1:.88);s.concrete.box(r,.42,.4,Dt(t,0,b+.21,R+On-.22),y);for(let M=-r/2+.5;M<r/2-.4;M+=.75)i.bool(.74)&&vc(n,t,M+i.range(-.1,.1),b,R+On-.5,i)};for(let R=0;R<e.rows;R++)f(.4+R*On,1.3+R*.42,0,R);let h=.4+e.rows*On,d=1.3+(e.rows-1)*.42;if(e.upperRows>0){const R=h+1.2,b=d+3.2,w=b-1.8;s.concrete.box(r,d,1.2,Dt(t,0,d/2,h+.6),l),s.concrete.box(r,w-d,.3,Dt(t,0,(w+d)/2,R+2.2),2895152);for(let E=-r/2+6;E<r/2;E+=15)s.concrete.box(.5,w-d,.5,Dt(t,E,(w+d)/2,R+.3),a);for(let E=-r/2;E+10.4<=r/2+.01;E+=10.4)Mi(s.ads,t,E+.2,E+10.2,R-.01,w+.1,w+1.4,-1,ei(u++));for(let E=0;E<e.upperRows;E++)f(R+E*On,b+E*.5,w,E);h=R+e.upperRows*On,d=b+(e.upperRows-1)*.5}const p=d+3.2;s.concrete.box(r,p,.5,Dt(t,0,p/2,h+.25),c);for(const R of[-1,1])for(let b=0;b<3;b++){const w=h*b/3,E=h*(b+1)/3+.5,y=1.6+(p-1.6)*(b+1)/3;s.concrete.box(.5,y,E-w,Dt(t,R*(r/2+.25),y/2,(w+E)/2),a)}const g=d+4.4,v=h+3,m=.07,S=h+.5-v/2;s.metal.box(r+2,.35,v,Dt(t,0,g,S,0,1,1,1,m),15330543);const _=g+v/2*Math.sin(m),x=g-v/2*Math.sin(m);for(let R=-r/2;R<=r/2+.01;R+=12)s.metal.box(.5,x,.5,Dt(t,R,x/2,h+.8),10988979);for(let R=-r/2+18;R<r/2-6;R+=36)s.metal.box(.22,_-1.3,.22,Dt(t,R,1.3+(_-1.3)/2,.7),10988979);for(let R=-r/2+1;R+12<=r/2+1;R+=12.4)Mi(s.ads,t,R,R+12,S-v/2-.2,_-1.2,_+.3,-1,ei(u++));for(let R=-r/2+8;R<r/2;R+=20){const b=Ei(t,R,h+.5);xc(n,b.x,b.z,x+.2,4,Vf(i),i)}for(let R=-r/2+15;R<r/2;R+=50)Wf(n,t,R,h+9,22);n.place.reserve(t,-r/2-1,r/2+1,-2,h+10)}function ih(n,t,e,i,s){const r=n.track.barrierOffset+2.5,o=aM(i),a=n.place.clear(qo(n.track,t,e),-i.length/2-1,i.length/2+1,-3,o+1,r,25);return a?(lM(n,a,i,s),!0):!1}function cM(n,t,e){const i=n.batches,s=n.track.barrierOffset,r=14,o=15,a=r*o+16,l=n.place.clear(qo(n.track,t,s+5),-a/2-2,a/2+2,-3,20,s+2.5,20);if(!l)return;const c=15461352;i.concrete.box(a,6,18,Dt(l,0,3,9),c);for(let h=0;h<r;h++){const d=-a/2+8+o/2+h*o,p=zn[Math.floor(h*zn.length/r)];i.concrete.box(12.6,4.6,.3,Dt(l,d,2.3,-.1),1513756),i.concrete.box(12,.06,6,Dt(l,d,.03,3),2763824),i.concrete.box(13.6,.9,.36,Dt(l,d,5.15,-.14),p.primary),i.concrete.box(13.6,.22,.38,Dt(l,d,4.62,-.15),p.secondary),i.concrete.box(1,6,.5,Dt(l,d-o/2,3,-.2),c)}i.concrete.box(a+1,.5,20.5,Dt(l,0,6.25,9),14079698),i.glass.box(a,3.6,16,Dt(l,0,8.3,9.5),8232117);for(let h=-a/2;h<=a/2+.01;h+=6)i.concrete.box(.3,3.6,.3,Dt(l,h,8.3,1.4),14079698);i.concrete.box(a+1,.5,20.5,Dt(l,0,10.35,9),14079698),i.glass.box(a-24,3.4,14,Dt(l,0,12.3,10.5),6259874),i.metal.box(a+4,.35,23,Dt(l,0,14.25,8.5),15790578);for(let h=-a/2+12;h<a/2;h+=24)i.metal.box(.35,3.9,.35,Dt(l,h,12.35,3),11580858);[0,4,1].forEach((h,d)=>{const p=(d-1)*72;i.metal.box(33,4.4,.4,Dt(l,p,16.6,-2),2764081),Mi(i.ads,l,p-16,p+16,-2.22,14.6,18.6,-1,ei(h))}),zn.forEach((h,d)=>{for(const p of[-4,4]){const g=Ei(l,-a/2+20+d*((a-40)/(zn.length-1))+p,-1.5);xc(n,g.x,g.z,14.45,4.5,pe(p<0?h.primary:h.secondary),e)}});const f=new Sn(a,70).rotateX(-Math.PI/2).applyMatrix4(Dt(l,0,.002,56));i.road.add(Pr(f,6),14737632),zn.forEach((h,d)=>{const p=-a/2+18+d*((a-36)/(zn.length-1));for(const g of[-3,3])i.concrete.box(2.5,4,13.6,Dt(l,p+g,2.2,42),16053492),i.concrete.box(2.52,.7,13.62,Dt(l,p+g,2.4,42),h.primary),i.concrete.box(2.5,3.2,2.4,Dt(l,p+g,1.8,34),h.primary),i.glass.box(2.3,1,.1,Dt(l,p+g,2.6,32.78),3359829);i.concrete.box(14,6.4,9,Dt(l,p,3.2,66),15790320),i.glass.box(14.1,1.6,9.1,Dt(l,p,4.6,66),2968163),i.concrete.box(14.2,.5,9.2,Dt(l,p,6.6,66),h.primary)});for(let h=-a/2+10;h<a/2;h+=55)Wf(n,l,h,93,20);n.place.reserve(l,-a/2-2,a/2+2,-3,96)}function uM(n){const{track:t,mats:e}=n,i=t.at(0),s=t.barrierOffset,r=zi(i.x+i.tx*1.5,i.z+i.tz*1.5,i.heading),o=new un,a=new un,l=2830133,c=4870232,u=s+2.6;for(const p of[-1,1])o.box(.9,12,.9,Dt(r,p*u,6,0),l),o.box(1.6,.6,1.6,Dt(r,p*u,.3,0),9276808);for(const p of[7.15,8.85])for(const g of[-.55,.55])o.box(u*2+.9,.25,.25,Dt(r,0,p,g),c);for(let p=-u;p<=u+.01;p+=2.6)for(const g of[-.55,.55])o.box(.16,1.7,.16,Dt(r,p,8,g),c);for(let p=0;p<4;p++){const g=-u+.6+p*((2*u-1.2)/4),v=g+(2*u-1.2)/4-.3;Mi(a,r,g,v,-.68,7.35,8.65,-1,ei(p*2)),Mi(a,r,g,v,.68,7.35,8.65,1,ei(p*2+1))}o.box(7.8,1.6,.56,Dt(r,0,6.1,0),789518);for(const p of[-3.2,3.2])o.box(.12,.5,.12,Dt(r,p,7.05,0),c);n.lights.length=0;for(let p=0;p<5;p++){const g=3-1.5*p,v=[];for(const x of[6.5,5.75]){v.push(new Ws(.27,20).rotateY(Math.PI).applyMatrix4(Dt(r,g,x,-.3))),v.push(new Ws(.27,20).applyMatrix4(Dt(r,g,x,.3)));for(const R of[-.42,.42])o.box(.66,.05,.26,Dt(r,g,x+.33,R),789518)}const m=Nr(v,!1);for(const x of v)x.dispose();if(!m)continue;m.computeBoundingSphere();const S=new Re({name:`world-start-light-${p}`,color:2754054,emissive:new Bt(1,.06,.03),emissiveIntensity:0,roughness:.25}),_=new Le(m,S);_.name=`start-light-${p}`,_.userData.worldPart="gantry",_.matrixAutoUpdate=!1,n.lights.push(S),n.objects.push(_)}for(const p of[-4.5,4.5])o.box(.3,.6,.3,Dt(r,p,9.25,0),c);o.box(12.4,4.4,.3,Dt(r,0,11.6,0),1382170);const f=Ei(r,-6,-.17),h=Ei(r,6,-.17),d=new Le(gc([f,h],9.6,13.6,{x:-Math.sin(r.yaw),z:-Math.cos(r.yaw)},[0,0,1,1]),e.timing);d.name="timing-board",d.userData.worldPart="gantry",d.matrixAutoUpdate=!1,n.objects.push(d),Mi(a,r,-6,6,.17,10.85,12.35,1,ei(4));for(const[p,g,v]of[[o,n.mats.metal,"gantry-frame"],[a,n.mats.ads,"gantry-boards"]]){const m=p.mesh(g,v,"gantry");m&&(m.castShadow=!0,n.objects.push(m))}n.place.reserve(r,-u-2,u+2,-2,2,1)}function hM(n,t){const{track:e}=n,i=e.samples,s=i.length;let r=-1,o=1/0;for(let p=Math.floor(s*.25);p<Math.floor(s*.85);p++){if(t.fence[p])continue;let g=0;for(let v=-20;v<=20;v++)g=Math.max(g,Math.abs(i[(p+v+s)%s].curvature));g<o&&(o=g,r=p)}if(r<0)return;const a=i[r],l=zi(a.x,a.z,a.heading),c=new un,u=new un,f=new un,h=e.barrierOffset+8,d=6.8;c.box(h*2,.6,3.4,Dt(l,0,d,0),13619146);for(const p of[-1.62,1.62]){u.box(h*2,.08,.1,Dt(l,0,d+1.4,p),12633288);for(let g=-h;g<=h+.01;g+=2)u.box(.06,1.1,.06,Dt(l,g,d+.85,p),12633288)}u.box(h*2,.15,3.6,Dt(l,0,d+3.1,0),10133670);for(let p=-h;p<=h+.01;p+=6)for(const g of[-1.6,1.6])u.box(.12,2.1,.12,Dt(l,p,d+1.95,g),10133670);for(let p=0;p<3;p++){const g=-18+p*12.2;Mi(f,l,g,g+11.8,-1.75,d-.3,d+1.2,-1,ei(p+5)),Mi(f,l,g,g+11.8,1.75,d-.3,d+1.2,1,ei(p+2))}for(const p of[-1,1])c.box(5,d+1.8,5,Dt(l,p*(h+2.5),(d+1.8)/2,0),14276303),u.box(5.6,.3,5.6,Dt(l,p*(h+2.5),d+1.95,0),5264990),n.place.reserve(l,p>0?h:-h-5,p>0?h+5:-h,-2.5,2.5);for(const[p,g,v]of[[c,n.mats.concrete,"bridge-structure"],[u,n.mats.metal,"bridge-frame"],[f,n.mats.ads,"bridge-banner"]]){const m=p.mesh(g,v,"bridge");m&&(m.castShadow=!0,m.receiveShadow=!0,m.userData.bridgeIndex=r,n.objects.push(m))}}function fM(n,t){const{track:e,place:i,batches:s}=n,r=e.barrierOffset,o=e.length/e.samples.length;let a=1;for(let l=140;l<e.length-80;l+=250){a=-a;const c=Math.round(l/o)%e.samples.length,u=i.clear(qo(e,c,a*(r+2.8)),-1.4,2.2,0,2.6,r+2.5,6);if(!u)continue;s.concrete.box(2.4,2.4,2.4,Dt(u,0,1.2,1.3),15987697),s.concrete.box(2.9,.22,2.9,Dt(u,0,2.5,1.3),16742912),s.glass.box(2,.8,.06,Dt(u,0,1.6,.08),3099232);const f=Ei(u,1.8,.6);xc(n,f.x,f.z,0,3.6,t.bool(.5)?pe(16765952):pe(2073408),t),vc(n,u,-.6,0,.4,t,pe(16742912)),i.reserve(u,-1.4,2.2,0,2.6,1.5)}}function dM(n,t){const{track:e,place:i,batches:s}=n,r=e.samples,o=r.length,a=e.barrierOffset;for(const l of[.07,.2,.34,.47,.61,.75,.86]){const c=Math.floor(o*l);let u=0;for(let p=-20;p<=20;p++)u+=r[(c+p+o)%o].curvature;const f=u>=0?1:-1,h=i.clear(qo(e,c,f*(a+4)),-1.8,1.8,0,3.6,a+2.5,8);if(!h)continue;const d=9;for(const p of[-1.5,1.5])for(const g of[.3,3.3])s.metal.box(.14,d,.14,Dt(h,p,d/2,g),10331049);for(const p of[3,6,d])s.metal.box(3.3,.14,3.3,Dt(h,0,p,1.8),8225674);for(const p of[1.5,4.5,7.5])for(const g of[.3,3.3])s.metal.box(3.1,.08,.08,Dt(h,0,p,g,0,1,1,1),10331049);s.metal.box(3.3,.06,.06,Dt(h,0,d+1,.15),16763904),s.metal.box(.5,.5,.95,Dt(h,0,d+.85,1),1908514),s.metal.cylinder(.13,.13,.5,10,Dt(h,0,d+.9,.3,0,1,1,1,Math.PI/2),855311),s.metal.cylinder(.05,.05,.6,6,Dt(h,0,d+.3,1),2829099),vc(n,h,.5,d+.07,1.8,t,pe(1916282)),i.reserve(h,-1.8,1.8,0,3.6,2)}}function pM(n,t){const{track:e}=n,i=e.barrierOffset,s=Rn(mn(n.seed,"structures"));uM(n),hM(n,t);const r=e.project(0,-40).index;cM(n,r,s);const o=[13114922,1981695,26954,2785279,16744448];let a=0;for(const u of[-225,0,225]){const f=e.project(0,u).index;ih(n,f,-(i+4),{length:200,rows:14,upperRows:10,seat:o[a%o.length],cell:a*3},s),a++}const l=[],c=t.corners.slice().sort((u,f)=>u.radius-f.radius);for(const u of c){if(l.length>=3)break;if(l.some(h=>Math.min(Math.abs(h-u.index),e.samples.length-Math.abs(h-u.index))<150))continue;const f=(u.outside===0?1:-1)*(i+6);ih(n,u.index,f,{length:110,rows:16,upperRows:0,seat:o[(a+l.length)%o.length],cell:(l.length*3+1)%Is},s)&&l.push(u.index)}fM(n,s),dM(n,s)}const rr=[1,-1],Xn=1.1,mM=.06,Es=.02,or=.4,gM=1.45,sh=190;function uo(n,t){const e=n.length;return n.map((i,s)=>{if(!i)return 0;let r=t;for(let o=1;o<=t;o++)if(!n[(s+o)%e]||!n[(s-o+e)%e]){r=o-1;break}return r/t})}function vM(n){const t=n.samples,e=t.length,i=n.barrierOffset,s=X1(t.map(p=>Math.abs(p.curvature)>1/350),10),r=[];for(let p=0;p<e;p++){const g=Math.abs(t[p].curvature);if(g<1/100)continue;let v=!0;for(let m=-30;m<=30&&v;m++){const S=Math.abs(t[(p+m+e)%e].curvature);(S>g||S===g&&m<0)&&(v=!1)}v&&r.push({index:p,curvature:t[p].curvature,radius:1/g,outside:t[p].curvature>0?1:0})}const o=[new Array(e).fill(!1),new Array(e).fill(!1)],a=[new Array(e).fill(!1),new Array(e).fill(!1)];for(const p of r){for(let g=-20;g<=30;g++)o[p.outside][(p.index+g+e)%e]=!0;if(p.radius<=85)for(let g=-14;g<=26;g++)a[p.outside][(p.index+g+e)%e]=!0}const l=[uo(o[0],8),uo(o[1],8)],c=[uo(a[0],5),uo(a[1],5)],u=(p,g)=>{let v=0;for(let m=-g;m<=g;m++)v+=t[(p+m+e)%e].curvature;return v/(2*g+1)},f=[new Array(e).fill(!1),new Array(e).fill(!1)],h=[];for(let p=0;p<e;p++){const g=u(p,15);if(s[p]&&Math.abs(g)>1/500){const v=g>0?0:1;a[v][p]||(f[v][p]=!0)}h.push(4*Math.max(-1,Math.min(1,u(p,30)*300)))}const d=t.map(p=>p.s<=sh||p.s>=n.length-sh);return{kerb:s,corners:r,gravel:l,tyre:a,ramp:c,armco:f,fence:d,racingLine:h,wallLat:(p,g)=>i+mM+gM*c[p][(g%e+e)%e]}}function ar(n,t,e,i,s,r,o={}){const[a,l,c,u]=t>i?[t,e,i,s]:[i,s,t,e];return B1(n,{from:-a,to:-c,y0:l,y1:u,vTile:o.vTile??3.5,colorOf:(f,h)=>r(f,-h),skip:o.skip??null,flatColor:o.flatColor??!1})}function xM(n,t){const{track:e,batches:i}=n,s=e.samples,r=s.length,o=e.halfWidth,a=e.kerbWidth,l=e.barrierOffset,c=z1(s.map(D=>({x:D.x,z:D.z})),{closed:!0}),u=Wo(mn(n.seed,"asphalt")),f=Rn(mn(n.seed,"trackside"));for(let D=0;D<o*2;D++){const O=-o+D,k=O+1,P=ar(c,O,0,k,0,(L,q)=>{const Z=q-t.racingLine[L],j=s[L].s,$=.32*Math.exp(-(Z*Z)/(2*1.25*1.25)),H=(.86+.24*u.fbm(j/60,q/9,3,3))*(1-$)*(Math.abs(q)>o-.4?.92:1);return new Bt(H,H,H*1.01)},{vTile:6}),U=P.getAttribute("uv");for(let L=0;L<U.count;L++)U.setX(L,(k-U.getX(L))/6);i.road.add(P)}const h=pe(16053488);for(const D of rr)i.paint.add(ar(c,D*(o-.3),.004,D*o,.004,()=>h));const d=e.at(0),p=.5;for(let D=0;D<o*2/p;D++)for(let O=0;O<3;O++){const k=-o+p/2+D*p,P=(O-1)*p,U=d.x+d.nx*k+d.tx*P,L=d.z+d.nz*k+d.tz*P;i.paint.add(Sr(U,L,d.heading,p,p,.005),(D+O)%2===0?16053488:1118481)}for(const D of e.grid){const O=Math.sin(D.heading),k=Math.cos(D.heading),P=Math.cos(D.heading),U=-Math.sin(D.heading),L={x:D.x+O*3.3,z:D.z+k*3.3};i.paint.add(Sr(L.x,L.z,D.heading,2.6,.2,.004),h);for(const q of[-1,1]){const Z=L.x+P*q*1.22-O*.7,j=L.z+U*q*1.22-k*.7;i.paint.add(Sr(Z,j,D.heading,.16,1.4,.004),h)}}const g=pe(13636891),v=pe(15790316),m=pe(4161347),S=D=>D%2===0?g:v;for(const D of rr){const O=D*o,k=D*(o+.45),P=D*(o+a),U=L=>!t.kerb[L];i.kerb.add(ar(c,O,.004,k,.05,S,{skip:U,flatColor:!0})),i.kerb.add(ar(c,k,.05,P,.05,S,{skip:U,flatColor:!0})),i.kerb.add(Wn(e,{lat0:()=>P,lat1:()=>P,y0:-.03,y1:.05,color:L=>S(L),include:L=>t.kerb[L],facing:"out",flatColor:!0})),i.kerb.add(ar(c,O,.003,P,.003,()=>m,{skip:L=>t.kerb[L]}))}for(const D of[0,1]){const O=rr[D],k=t.gravel[D],P=Wn(e,{lat0:()=>O*(o+a+.8),lat1:U=>O*(o+a+.8+(l-o-a-2)*Math.max(.12,k[U])),y0:-.005,y1:-.005,facing:"up",color:(U,L)=>{const q=.92+.1*Math.sin(U*.7+L);return new Bt(q,q,q)},include:U=>k[U]>0&&k[(U+1)%r]>0});P&&i.gravel.add(Pr(P,3))}const _=pe(9211015),x=pe(14605267),R=pe(10132117),b=pe(13223872),w=[],E=[];let y=0;for(const D of[0,1]){const O=rr[D],k=t.armco[D],P=$=>t.wallLat(D,$),U=$=>!k[$];i.concrete.add(Wn(e,{lat0:$=>O*P($),lat1:$=>O*P($),y0:0,y1:Xn,facing:"in",include:U,color:($,it)=>it===0?_:x})),i.concrete.add(Wn(e,{lat0:$=>O*P($),lat1:$=>O*(P($)+or),y0:Xn,y1:Xn,facing:"up",include:U,flatColor:!0,color:$=>t.kerb[$]?Math.floor($/2)%2===0?g:v:b})),i.concrete.add(Wn(e,{lat0:$=>O*(P($)+or),lat1:$=>O*(P($)+or),y0:0,y1:Xn,facing:"out",include:U,color:()=>R}));for(let $=0;$<r;$++){const it=k[($-1+r)%r];if(k[$]===it)continue;const H=s[$],G=O*(P($)+or/2);i.concrete.box(or,Xn,.1,vi(H.x+H.nx*G,Xn/2,H.z+H.nz*G,H.heading),b)}const L=pe(12041410),q=pe(7041143);for(const[$,it]of[[.42,.74],[.78,1.1]])i.metal.add(Wn(e,{lat0:()=>O*(l+Es),lat1:()=>O*(l+Es),y0:$,y1:it,facing:"in",include:H=>k[H],color:()=>L})),i.metal.add(Wn(e,{lat0:()=>O*(l+Es+.04),lat1:()=>O*(l+Es+.04),y0:$,y1:it,facing:"out",include:H=>k[H],color:()=>L}));for(let $=0;$<r;$+=2)if(k[$]){const it=s[$],H=O*(l+.2);i.metal.box(.14,Xn,.14,vi(it.x+it.nx*H,Xn/2,it.z+it.nz*H,it.heading),q)}const Z=e.length/r;for(let $=3;$+8<e.length;$+=9.5){let it=!0;for(let st=Math.floor($/Z);st<=Math.ceil(($+8)/Z)+1&&it;st++){const ot=st%r;(k[ot]||t.ramp[D][ot]>0)&&(it=!1)}if(!it)continue;const H=[];for(let st=0;st<=4;st++){const ot=e.pointAt($+st*2);H.push({x:ot.x+ot.nx*O*(l+Es),z:ot.z+ot.nz*O*(l+Es)})}const G=e.pointAt($+4);i.ads.add(gc(H,.1,1.02,{x:-O*G.nx,z:-O*G.nz},ei(y++)))}y+=3;const j=t.tyre[D];for(let $=0;$<r;$++){if(!j[$]||j[($-1+r)%r])continue;let it=$;for(;j[(it+1)%r]&&it-$<r;)it++;let H=0;for(let G=s[$].s;G<=s[$].s+(it-$)*Z;G+=.7){const st=e.pointAt(G),ot=G/Z,yt=Math.floor(ot),mt=ot-yt,_t=P(yt)*(1-mt)+P(yt+1)*mt;for(let Ot=0;Ot<2;Ot++){const nt=l+.36+Ot*.7;if(nt+.34>_t+.02)continue;const ut=O*nt;w.push(vi(st.x+st.nx*ut,0,st.z+st.nz*ut,f.range(0,Math.PI*2))),E.push(Ot===0?H%2===0?pe(13114910):pe(15263976):pe(1710618).multiplyScalar(f.range(.8,1.2)))}H++}$=it}}for(const D of rr){const O=D*(l+.15),k=U=>t.fence[U]&&t.fence[(U+1)%r];i.fence.add(Wn(e,{lat0:()=>O,lat1:()=>O,y0:Xn,y1:4.3,facing:"in",include:k,vTile:.5,color:()=>h}));const P=pe(9080984);i.metal.add(Wn(e,{lat0:()=>O,lat1:()=>O,y0:4.25,y1:4.4,facing:"in",include:k,color:()=>P})),i.metal.add(Wn(e,{lat0:()=>O+D*.03,lat1:()=>O+D*.03,y0:4.25,y1:4.4,facing:"out",include:k,color:()=>P}));for(let U=0;U<r;U+=2)if(t.fence[U]){const L=s[U],q=D*(l+.28);i.metal.box(.1,3.3,.1,vi(L.x+L.nx*q,Xn+1.65,L.z+L.nz*q,L.heading),P)}}const M=new $e(.34,.34,1,10,6),A=M.getAttribute("position");for(let D=0;D<A.count;D++)Math.round((A.getY(D)+.5)*6)%2===0&&(A.setX(D,A.getX(D)*.86),A.setZ(D,A.getZ(D)*.86));M.translate(0,.5,0),M.computeVertexNormals();const z=No(M,n.mats.tyre,w,E,"tyre-walls");z&&(z.userData.minClearance=l,z.receiveShadow=!0,n.objects.push(z))}function _M(n){let t=0;return n.traverseVisible(e=>{const i=e;i.isMesh&&(t+=Array.isArray(i.material)?Math.max(1,i.geometry.groups.length):1)}),t}function MM(){const n=Uo(new bi(.44,.6,.3),pe(16777215),new me().makeTranslation(0,.75,0)),t=Uo(new bi(.22,.24,.22),pe(14262910),new me().makeTranslation(0,1.19,0)),e=Nr([n,t],!1);if(n.dispose(),t.dispose(),!e)throw new Error("crowd geometry merge failed");return e}function yM(n,t={}){const e=t.seed??1950,i=rM(t.anisotropy??8),s={road:new un,paint:new un,kerb:new un,gravel:new un,concrete:new un,metal:new un,glass:new un,ads:new un,fence:new un},r={track:n,seed:e,place:new W1(n),mats:i,batches:s,crowd:{matrices:[],colors:[]},flags:{matrices:[],colors:[]},objects:[],lights:[]},o=vM(n);xM(r,o),pM(r,o);const a=J1(r),l=new _n;l.name="world";const c=S=>{S&&l.add(S)},u=[["road",i.road,"surface",!1,!0],["paint",i.paint,"surface",!1,!0],["kerb",i.kerb,"surface",!1,!0],["gravel",i.gravel,"surface",!1,!0],["concrete",i.concrete,"scenery",!0,!0],["metal",i.metal,"scenery",!0,!0],["glass",i.glass,"scenery",!0,!1],["ads",i.ads,"scenery",!1,!0],["fence",i.fence,"scenery",!1,!1]];for(const[S,_,x,R,b]of u){const w=s[S].mesh(_,S,x);w&&(w.castShadow=R,w.receiveShadow=b,c(w))}for(const S of r.objects)c(S);const f=No(MM(),i.crowd,r.crowd.matrices,r.crowd.colors,"crowd");f&&(f.userData.minClearance=n.barrierOffset+2,c(f));const h=new Sn(1.8,1.1,8,1).translate(.9,0,0),d=No(h,i.flag,r.flags.matrices,r.flags.colors,"flags");c(d),l.updateMatrixWorld(!0);const p=l.getObjectByName("tyre-walls"),g={drawCalls:_M(l),meshes:0,crowd:r.crowd.matrices.length,trees:a.treeCount,flags:r.flags.matrices.length,tyres:p?p.count:0};l.traverse(S=>{S.isMesh&&g.meshes++}),l.userData.stats=g;const v=r.lights.slice(),m=(S,_)=>{const x=_?0:Math.max(0,Math.min(5,Math.floor(S)));v.forEach((R,b)=>{const w=b<x;R.emissiveIntensity=w?6:0,R.color.setHex(w?16722458:2754054)})};return m(0,!0),{group:l,setStartLights:m,update(S){Number.isFinite(S)&&(i.time.value=(i.time.value+Math.min(Math.max(S,0),.1))%3600)},dispose(){l.removeFromParent(),d1(l)}}}const SM=n=>({z:n.z,cx:n.cx??0,w:n.w,b:n.b,t:n.t,nT:n.nT??2.5,nB:n.nB??2.5}),Xf=["z","cx","w","b","t","nT","nB"];function bM(n,t,e,i,s){const r=s*s,o=r*s;return .5*(2*t+(e-n)*s+(2*n-5*t+4*e-i)*r+(3*t-n-3*e+i)*o)}function Bl(n,t){const e=n.map(SM).sort((s,r)=>r.z-s.z);if(e.length<3||t<=1)return e;const i=[];for(let s=0;s<e.length-1;s++){const r=e[Math.max(0,s-1)],o=e[s],a=e[s+1],l=e[Math.min(e.length-1,s+2)];for(let c=0;c<t;c++){const u=c/t,f={...o};for(const h of Xf)f[h]=bM(r[h],o[h],a[h],l[h],u);f.w=Math.max(.002,f.w),f.t-f.b<.004&&(f.t=f.b+.004),i.push(f)}}return i.push(e[e.length-1]),i}function Ua(n,t){for(let e=0;e<n.length-1;e++){const i=n[e],s=n[e+1];if(t<=i.z&&t>=s.z){const r=i.z===s.z?0:(i.z-t)/(i.z-s.z),o={...i};for(const a of Xf)o[a]=i[a]+(s[a]-i[a])*r;return o}}return t>n[0].z?n[0]:n[n.length-1]}function rh(n,t){const e=Math.cos(t),i=Math.sin(t),s=2/(i>=0?n.nT:n.nB),r=(n.b+n.t)/2,o=(n.t-n.b)/2;return[n.cx+n.w*Math.sign(e)*Math.pow(Math.abs(e),s),r+o*Math.sign(i)*Math.pow(Math.abs(i),s)]}function Eo(n,t=32){const e=[],i=[],s=[],r=t+1;for(const l of n){const c=(l.t-l.b)/2,u=2*Math.PI*Math.sqrt((l.w*l.w+c*c)/2);for(let f=0;f<=t;f++){const[h,d]=rh(l,-Math.PI/2+f/t*Math.PI*2);e.push(h,d,l.z),i.push(f/t*u,-l.z)}}for(let l=0;l<n.length-1;l++)for(let c=0;c<t;c++){const u=l*r+c,f=(l+1)*r+c,h=u+1,d=f+1;s.push(u,f,h,h,f,d)}const o=(l,c)=>{const u=e.length/3;e.push(l.cx,(l.b+l.t)/2,l.z),i.push(0,0);for(let f=0;f<=t;f++){const[h,d]=rh(l,-Math.PI/2+f/t*Math.PI*2);e.push(h,d,l.z),i.push(h-l.cx,d)}for(let f=0;f<t;f++){const h=u+1+f,d=h+1;c?s.push(u,h,d):s.push(u,d,h)}};o(n[0],!0),o(n[n.length-1],!1);const a=new Te;return a.setAttribute("position",new jt(e,3)),a.setAttribute("uv",new jt(i,2)),a.setIndex(s),a.computeVertexNormals(),a}const ho=(n,t=4,e=32)=>Eo(Bl(n,t),e);function qf(n,t,e){const i=[],s=[],r=[],o=[],a=[],l=n.length;for(let f=0;f<l;f++){const h=n[f],d=n[Math.max(0,f-1)],p=n[Math.min(l-1,f+1)];let g=p.a-d.a,v=p.r-d.r,m=Math.hypot(g,v);m<1e-9&&(g=0,v=1,m=1);const S=-v/m,_=g/m;for(let x=0;x<=t;x++){const R=x/t*Math.PI*2,b=Math.cos(R),w=Math.sin(R);i.push(h.a,h.r*b,h.r*w),s.push(S,_*b,_*w),r.push(x/t,f/(l-1));const E=e(h.c,R);o.push(E.r,E.g,E.b)}}const c=t+1;for(let f=0;f<l-1;f++)for(let h=0;h<t;h++){const d=f*c+h,p=(f+1)*c+h,g=d+1,v=p+1;a.push(d,g,p,g,v,p)}const u=new Te;return u.setAttribute("position",new jt(i,3)),u.setAttribute("normal",new jt(s,3)),u.setAttribute("uv",new jt(r,2)),u.setAttribute("color",new jt(o,3)),u.setIndex(a),u.computeBoundingBox(),u.computeBoundingSphere(),u}function qn(n,t,e){const i=new Ur(n.map(([r,o])=>new xt(-r,o))),s=new js(i,{depth:t,bevelEnabled:!1,curveSegments:6});return s.rotateY(Math.PI/2),s.translate(e,0,0),s}function EM(n,t,e){const i=new Ur(n.map(([r,o])=>new xt(r,-o))),s=new js(i,{depth:t,bevelEnabled:!1});return s.rotateX(-Math.PI/2),s.translate(0,e,0),s}function ui(n){const e=Array.from({length:15},(l,c)=>.5-.5*Math.cos(Math.PI*c/14)),i=Math.cos(n.aoa),s=Math.sin(n.aoa),r=(l,c)=>{const u=5*n.thick*(.2969*Math.sqrt(l)-.126*l-.3516*l*l+.2843*l**3-.1015*l**4),f=-n.camber*4*l*(1-l),h=l*n.chord,d=f+(c?u:-u)+5e-4;return new xt(h*i-d*s,h*s+d*i)},o=[];for(let l=14;l>=0;l--)o.push(r(e[l],!0));for(let l=1;l<14;l++)o.push(r(e[l],!1));const a=new js(new Ur(o),{depth:n.span,bevelEnabled:!1});return a.rotateY(Math.PI/2),a.translate(n.x-n.span/2,n.y,n.z),a}function cn(n,t,e,i=6){const s=new B(...n),r=new B(...t),o=r.clone().sub(s),a=new $e(e,e,o.length(),i,1,!1);a.applyQuaternion(new ni().setFromUnitVectors(new B(0,1,0),o.normalize()));const l=s.add(r).multiplyScalar(.5);return a.translate(l.x,l.y,l.z),a}function Un(n,t,e,i,s,r){return new bi(n,t,e).translate(i,s,r)}function oh(n,t,e,i,s,r,o=24){const a=new $e(1,1,e,o);return a.rotateX(Math.PI/2),a.scale(n,t,1),a.translate(i,s,r),a}function ah(n,t,e,i,s,r=16){const o=new $e(n,n,t,r);return o.rotateZ(Math.PI/2),o.translate(e,i,s),o}function lh(n,t,e=48,i=8){const s=new pf(n.map(r=>new B(...r)));return new fc(s,e,t,i,!1)}function wM(n){const t=n.index?n.toNonIndexed():n.clone();t.getAttribute("normal")||t.computeVertexNormals();for(const e of Object.keys(t.attributes))e!=="position"&&e!=="normal"&&e!=="uv"&&t.deleteAttribute(e);return t.getAttribute("uv")||t.setAttribute("uv",new jt(new Float32Array(t.getAttribute("position").count*2),2)),t.clearGroups(),t.morphAttributes={},t}function mi(n){const t=n.map(wM),e=Nr(t,!1);if(!e)throw new Error("car: mergeGeometries failed");for(const i of n)i.dispose();for(const i of t)i.dispose();return e.computeBoundingBox(),e.computeBoundingSphere(),e}const nn=n=>[n(1),n(-1)],kl=be.wheelbase/2,Gl=-3.6/2,Na=.3,Fa=.4,Oa={x:0,y:.69,z:.12},TM=.35,za=.3,AM=[{z:2.74,w:.045,b:.1,t:.155},{z:2.55,w:.075,b:.095,t:.23},{z:2.25,w:.105,b:.12,t:.32},{z:1.85,w:.13,b:.14,t:.41},{z:1.45,w:.155,b:.155,t:.5},{z:1.05,w:.19,b:.14,t:.58},{z:.7,w:.245,b:.11,t:.645},{z:.4,w:.3,b:.08,t:.69},{z:.2,w:.32,b:.06,t:.705}].map(n=>({...n,nT:2.6,nB:2.2})),RM=[{z:-.62,w:.3,b:.06,t:.7},{z:-.85,w:.29,b:.06,t:.78},{z:-1.1,w:.27,b:.07,t:.77},{z:-1.45,w:.22,b:.09,t:.68},{z:-1.8,w:.15,b:.12,t:.56},{z:-2.12,w:.095,b:.17,t:.46},{z:-2.32,w:.065,b:.21,t:.4}].map(n=>({...n,nT:2.4,nB:3})),CM=[{z:-.62,w:.085,b:.6,t:.86},{z:-.74,w:.11,b:.6,t:.92},{z:-.95,w:.1,b:.62,t:.905},{z:-1.25,w:.07,b:.62,t:.84},{z:-1.55,w:.03,b:.62,t:.74}].map(n=>({...n,nT:2.2,nB:2.2})),PM=n=>[{z:.15,cx:.545,w:.15,b:.3,t:.56},{z:-.05,cx:.53,w:.2,b:.25,t:.575},{z:-.4,cx:.515,w:.21,b:.21,t:.565},{z:-.8,cx:.46,w:.2,b:.18,t:.52},{z:-1.2,cx:.38,w:.16,b:.15,t:.45},{z:-1.55,cx:.28,w:.11,b:.13,t:.37},{z:-1.8,cx:.19,w:.06,b:.13,t:.3}].map(t=>({...t,cx:t.cx*n,nT:3.2,nB:1.8})),LM=n=>[{z:.22,cx:.29,w:.05,b:.06,t:.7},{z:-.05,cx:.295,w:.05,b:.06,t:.675},{z:-.4,cx:.295,w:.05,b:.06,t:.675},{z:-.66,cx:.29,w:.05,b:.06,t:.73}].map(t=>({...t,cx:t.cx*n,nT:2.2,nB:4})),IM=[{z:-2.15,w:.075,b:.2,t:.36},{z:-2.5,w:.06,b:.23,t:.345},{z:-2.74,w:.05,b:.25,t:.33}],hi=n=>n*Math.PI/180;function DM(){const n=Bl(AM,5),t=Bl(RM,4),e=n.filter(y=>y.z>=2.45).map(y=>({...y,w:y.w+.004,b:y.b-.004,t:y.t+.004}));e[0]={...e[0],z:e[0].z+.004};const i=(y,M)=>y*(M+(.965-M)/2),s=.965-.2,r=[[-.9,.905],[-1.3,.875],[-2.05,.8],[-2.28,.79],[-2.3,.42],[-2,.4],[-1.6,.55],[-1.2,.65],[-.9,.7]],o=[[-2.35,.3],[-2.3,.8],[-2.36,.91],[-2.47,.95],[-2.8,.95],[-2.8,.5],[-2.7,.3]],a=[[2.8,.03],[2.8,.11],[2.62,.17],[2.4,.25],[2.24,.31],[2.17,.3],[2.17,.03]],l=mi([Eo(n,36),Eo(t,36),ho(CM,4,28),...nn(y=>ho(PM(y),4,32)),...nn(y=>ho(LM(y),3,16)),qn(r,.012,-.006),...nn(y=>ui({chord:.17,thick:.016,aoa:hi(16),camber:.012,span:s,x:i(y,.2),y:.095,z:2.53})),ui({chord:.32,thick:.03,aoa:hi(8),camber:.025,span:.95,x:0,y:.775,z:-2.36}),qn(o,.015,.475),qn(o,.015,-.49)]),c=mi([Eo(e,24),...nn(y=>ui({chord:.15,thick:.013,aoa:hi(28),camber:.01,span:s,x:i(y,.2),y:.14,z:2.4})),...nn(y=>ui({chord:.13,thick:.011,aoa:hi(40),camber:.008,span:s,x:i(y,.2),y:.2,z:2.29})),ui({chord:.2,thick:.014,aoa:hi(30),camber:.01,span:.95,x:0,y:.835,z:-2.6}),...nn(y=>Un(.13,.05,.055,.47*y,.69,.1)),Un(.08,.03,.1,0,.935,-.74)]),u=[[.22,.95],[.45,.55],[.72,.32],[.86,.15],[.86,-1.25],[.72,-1.42],[.56,-1.5],[.555,-2.18],[.5,-2.3]],f=[...u,...u.slice().reverse().map(([y,M])=>[-y,M])],h=[[-1.75,.03],[-2.3,.03],[-2.3,.29],[-1.75,.1]],d=[[.28,.7,-.66],[.3,.83,-.48],[.29,.9,-.29],[.22,.93,-.14],[.11,.942,-.07],[0,.945,-.05],[-.11,.942,-.07],[-.22,.93,-.14],[-.29,.9,-.29],[-.3,.83,-.48],[-.28,.7,-.66]],p=mi([EM(f,.02,.03),...nn(y=>qn([[.15,.05],[-1.25,.05],[-1.25,.1],[-.9,.085],[.15,.072]],.01,y>0?.85:-.86)),...nn(y=>ui({chord:.1,thick:.01,aoa:hi(22),camber:.006,span:.14,x:.64*y,y:.1,z:-1.36})),qn([[-1.62,.05],[-2.32,.3],[-2.32,.32],[-1.62,.07]],1.04,-.52),...nn(y=>qn([[-1.55,.03],[-2.32,.03],[-2.32,.34],[-1.62,.08]],.012,y>0?.508:-.52)),...[-.36,-.18,.18,.36].map(y=>qn(h,.008,y-.004)),ui({chord:.3,thick:.026,aoa:hi(3),camber:.02,span:1.93,x:0,y:.065,z:2.8}),qn(a,.015,.965),qn(a,.015,-.98),ui({chord:.17,thick:.016,aoa:hi(6),camber:.01,span:.95,x:0,y:.34,z:-2.36}),ui({chord:.15,thick:.014,aoa:hi(18),camber:.01,span:.95,x:0,y:.37,z:-2.52}),qn([[-2.42,.33],[-2.56,.33],[-2.62,.79],[-2.5,.8]],.01,-.005),Un(.03,.07,.06,0,.84,-2.6),Un(.2,.24,.7,0,.22,-1.85),ho(IM,1,16),new $e(.045,.05,.22,14).rotateX(Math.PI/2).translate(0,.45,-2.31),lh(d,.02,64,10),lh([[0,.945,-.05],[0,.905,.08],[0,.8,.27],[0,.685,.42]],.019,24,8),Un(.49,.3,.86,0,.21,-.23),Un(.48,.38,.012,0,.49,.191),Un(.48,.6,.1,0,.36,-.67),...nn(y=>Un(.09,.16,.26,.215*y,.63,-.55)),...nn(y=>oh(.12,.07,.01,.545*y,.45,.153)),oh(.06,.1,.008,0,.755,-.618),...nn(y=>cn([.33*y,.64,.1],[.42*y,.69,.1],.008)),...nn(y=>Un(.11,.035,.004,.47*y,.69,.0715))]),g=mi([Un(.07,.05,.016,0,.29,-2.75),...nn(y=>Un(.02,.3,.01,y*.4825,.73,-2.8))]),v=1.5,m=Ua(n,v+.06),S=Ua(n,v-.06),_=Math.atan2(m.t-S.t,.12),x=Ua(n,v).t,R=new Sn(.11,.13).rotateX(-Math.PI/2-_).translate(0,x+.006,v),b=new Sn(.18,.11).rotateY(Math.PI/2).translate(.0075,.77,-1.55),w=new Sn(.18,.11).rotateY(-Math.PI/2).translate(-.0075,.77,-1.55),E=mi([R,b,w]);return{primary:l,secondary:c,carbon:p,light:g,decal:E}}const Yn={x:0,y:.83,z:-.42,r:.125};function UM(){const n=mi([new Xs(Yn.r,28,18).scale(1,1,1.1).translate(Yn.x,Yn.y,Yn.z)]),t=new Xs(Yn.r+.0025,24,6,Math.PI/2-.85,1.7,1.22,.4).scale(1,1,1.1).translate(Yn.x,Yn.y,Yn.z),e=new $e(.11,.12,.1,18).translate(Yn.x,.7,Yn.z);return{helmet:n,visor:mi([t,e])}}function NM(){const i=new Ur;i.moveTo(-.2/2+.025,-.11/2),i.lineTo(.2/2-.025,-.11/2),i.absarc(.2/2-.025,-.11/2+.025,.025,-Math.PI/2,0,!1),i.lineTo(.2/2,.11/2-.025),i.absarc(.2/2-.025,.11/2-.025,.025,0,Math.PI/2,!1),i.lineTo(-.2/2+.025,.11/2),i.absarc(-.2/2+.025,.11/2-.025,.025,Math.PI/2,Math.PI,!1),i.lineTo(-.2/2,-.11/2+.025),i.absarc(-.2/2+.025,-.11/2+.025,.025,Math.PI,Math.PI*1.5,!1);const s=new js(i,{depth:.028,bevelEnabled:!1,curveSegments:4}).translate(0,0,-.014),r=[[-.07,-.035],[.07,-.035],[-.075,.02],[.075,.02]].map(([l,c])=>new $e(.009,.009,.012,10).rotateX(Math.PI/2).translate(l,c,-.019)),o=mi([s,...nn(l=>new $e(.021,.021,.12,10).translate(.115*l,-.005,0)),new $e(.018,.018,.16,10).rotateX(Math.PI/2).translate(0,0,.08),...r]),a=new Sn(.11,.055).rotateY(Math.PI).translate(0,.012,-.0145);return{steering:o,display:a}}function FM(){const n=kl,t=Gl,e=[];for(const i of[1,-1]){const s=.68*i,r=.1*i,o=.6*i,a=.09*i;e.push(cn([r,.2,n-.18],[s,.19,n],.013),cn([r,.2,n+.18],[s,.19,n],.013),cn([r,.36,n-.18],[.67*i,.47,n],.013),cn([r,.36,n+.18],[.67*i,.47,n],.013),cn([.67*i,.21,n-.01],[r,.4,n-.18],.012),cn([r,.27,n+.16],[s,.28,n+.13],.01),ah(.13,.06,.66*i,be.wheelRadiusFront,n,18),cn([a,.13,t+.18],[o,.17,t],.013),cn([a,.13,t-.18],[o,.17,t],.013),cn([a,.34,t+.15],[o,.5,t],.013),cn([a,.34,t-.15],[o,.5,t],.013),cn([o,.47,t],[a,.15,t+.14],.012),cn([a,.26,t-.2],[o,.27,t-.17],.01),cn([a,.3,t],[.62*i,be.wheelRadiusRear,t],.022,10),ah(.13,.05,.585*i,be.wheelRadiusRear,t,18))}return mi(e)}const Hl=new Bt(1118740),OM=new Bt(14688284),Yf=new Bt(15921906),zM=Hl.clone().lerp(Yf,.2);function fo(n,t,e,i){const s=n-e,r=.03,o=t/2,a=[],l=(u,f)=>{const h=[[.12,0],[.1,0],[.1,2],[.28,2],[.28,0],[.36,0],[.36,1],[.6,1],[.6,0]],d=f?h.slice().reverse():h;for(const[p,g]of d)a.push({r:e+p*s,a:u*(o+.006*Math.sin(Math.PI*p/((s-r)/s))),c:g})};a.push({r:e,a:-o+.012,c:0},{r:e+.012,a:-o,c:0}),l(-1,!1);for(let u=0;u<=5;u++){const f=u/5*(Math.PI/2);a.push({r:n-r+r*Math.sin(f),a:-o+r-r*Math.cos(f),c:0})}for(let u=1;u<=3;u++)a.push({r:n,a:-o+r+(t-2*r)*u/4,c:0});for(let u=0;u<=5;u++){const f=u/5*(Math.PI/2);a.push({r:n-r+r*Math.cos(f),a:o-r+r*Math.sin(f),c:0})}l(1,!0),a.push({r:e+.012,a:o,c:0},{r:e,a:o-.012,c:0});const c=.55;return qf(a,72,(u,f)=>u===1?OM:u===2?i?f%Math.PI<c?Yf:Hl:zM:Hl)}function ch(n,t){const e=n/2,i=[{r:0,a:-e+.04,c:0},{r:t-.03,a:-e+.04,c:0},{r:t-.005,a:-e+.015,c:0},{r:t+.004,a:-e+.015,c:1},{r:t+.004,a:-e+.015,c:1},{r:t+.004,a:e-.015,c:1},{r:t+.004,a:e-.015,c:1},{r:t-.002,a:e-.012,c:1},{r:t-.012,a:e-.02,c:1},{r:t-.012,a:e-.02,c:0},{r:t-.02,a:e-.028,c:0},{r:.09,a:e-.028,c:0},{r:.06,a:e-.022,c:0},{r:.045,a:e-.022,c:2},{r:.045,a:e-.022,c:2},{r:.045,a:e-.006,c:2},{r:.045,a:e-.006,c:2},{r:0,a:e-.006,c:2}],s=new Bt(2105894),r=new Bt(9080726),o=new Bt(14201402);return qf(i,48,a=>a===1?r:a===2?o:s)}function BM(){const n=be.wheelRadiusFront,t=be.wheelRadiusRear,e=.235;return{tireFront:{marked:fo(n,Na,e,!0),plain:fo(n,Na,e,!1)},tireRear:{marked:fo(t,Fa,e,!0),plain:fo(t,Fa,e,!1)},rimFront:ch(Na,e),rimRear:ch(Fa,e)}}let Ba=null;function kM(){return Ba||(Ba={...DM(),...UM(),...NM(),suspension:FM(),...BM()}),Ba}const GM=()=>typeof document<"u";function _c(n,t){if(!GM())return null;const e=document.createElement("canvas");e.width=n,e.height=t;const i=e.getContext("2d");return i?{c:e,g:i}:null}const HM=n=>`#${n.toString(16).padStart(6,"0")}`;function VM(n){const t=_c(128,128);if(!t)return null;const{c:e,g:i}=t;i.clearRect(0,0,128,128),i.font="italic 900 92px Arial, sans-serif",i.textAlign="center",i.textBaseline="middle",i.lineWidth=8,i.strokeStyle="rgba(0,0,0,0.75)",i.strokeText(String(n.number),64,68),i.fillStyle=HM(n.secondary),i.fillText(String(n.number),64,68);const s=new Ho(e);return s.colorSpace=Ce,s.anisotropy=4,s}function WM(){const n=_c(64,64);if(!n)return null;const{c:t,g:e}=n,i=8,s=64/i;for(let o=0;o<i;o++)for(let a=0;a<i;a++){const c=(a+o>>1)%2===0?e.createLinearGradient(a*s,0,a*s+s,0):e.createLinearGradient(0,o*s,0,o*s+s);c.addColorStop(0,"#9a9a9a"),c.addColorStop(.5,"#ffffff"),c.addColorStop(1,"#8a8a8a"),e.fillStyle=c,e.fillRect(a*s,o*s,s,s)}const r=new Ho(t);return r.colorSpace=Ce,r.wrapS=r.wrapT=Qi,r.repeat.set(14,14),r.anisotropy=4,r}function XM(){const n=_c(128,64);if(!n)return null;const{c:t,g:e}=n,i=new Ho(t);i.colorSpace=Ce;const s=(r,o)=>{e.fillStyle="#05070a",e.fillRect(0,0,128,64);for(let a=0;a<15;a++){const l=a<o,c=a<5?"#20ff60":a<10?"#ff2020":"#3a7bff";e.fillStyle=l?c:"#1a1d22",e.beginPath(),e.arc(8+a*8,7,3,0,Math.PI*2),e.fill()}e.fillStyle="#0e2a1a",e.fillRect(4,16,36,44),e.fillRect(88,16,36,44),e.fillStyle="#7dffb0",e.font="bold 12px monospace",e.textAlign="center",e.textBaseline="middle",e.fillText("ERS",22,28),e.fillText("BBAL",106,28),e.fillText("62%",22,46),e.fillText("56.5",106,46),e.fillStyle="#ffffff",e.font="bold 40px monospace",e.fillText(r,64,40),i.needsUpdate=!0};return s("N",0),{texture:i,draw:s}}const qM=.38,YM=3,uh=9.81,$M=.6*Math.PI/180,hh=3*Math.PI/180,KM=.25*Math.PI/180,fh=1.5*Math.PI/180,ZM=.12,jM=.9,JM=.75;function dh(n){return new Nl({color:n,metalness:.35,roughness:.32,clearcoat:1,clearcoatRoughness:.05})}function QM(n){const t=kM(),e=WM(),i=VM(n),s=XM(),r=dh(n.primary),o=dh(n.secondary),a=new Nl({color:2764083,map:e,metalness:.25,roughness:.42,clearcoat:.8,clearcoatRoughness:.15}),l=new Re({color:2752512,emissive:16718362,emissiveIntensity:.3,roughness:.4}),c=new Re({map:i,transparent:!0,roughness:.35,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),u=new Nl({color:723726,metalness:.9,roughness:.08,clearcoat:1,iridescence:.7}),f=new ko({color:s?16777215:4259712,map:s?.texture??null,toneMapped:!1}),h=new Re({color:1382170,metalness:.6,roughness:.45}),d=new Re({vertexColors:!0,roughness:.88,metalness:0}),p=new Re({vertexColors:!0,metalness:.75,roughness:.3}),g=[r,o,a,l,c,u,f,h,d,p],v=[e,i,s?.texture].filter(G=>!!G),m=new _n;m.name=`car-${n.name}`;const S=new _n;S.name="bodyPivot",S.position.y=za;const _=new _n;_.name="body",_.position.y=-za,S.add(_),m.add(S);const x=(G,st,ot,yt,mt=!0)=>{const _t=new Le(G,st);return _t.name=ot,_t.castShadow=mt,_t.receiveShadow=mt,yt.add(_t),_t};x(t.primary,r,"paintPrimary",_),x(t.secondary,o,"paintSecondary",_),x(t.carbon,a,"carbon",_),x(t.light,l,"rearLight",_,!1);const R=x(t.decal,c,"numberDecal",_,!1);R.visible=!!i;const b=x(t.helmet,o,"helmet",_),w=x(t.visor,u,"visor",_);x(t.suspension,h,"suspension",m);const E=new _n;E.name="steeringColumn",E.position.set(Oa.x,Oa.y,Oa.z),E.rotation.x=TM,_.add(E);const y=new _n;y.name="steeringWheel",E.add(y),x(t.steering,a,"steeringWheelBody",y),x(t.display,f,"steeringDisplay",y,!1);const M=[],A=(G,st,ot,yt,mt,_t,Ot)=>{const nt=new _n;nt.name=`wheel${G}`,nt.position.set(st,yt,ot);const ut=new _n;ut.name=`steer${G}`;const N=new _n;N.name=`spin${G}`,nt.add(ut),ut.add(N);const Tt=x(mt.marked,d,`tire${G}`,N),dt=x(_t,p,`rim${G}`,N);Tt.scale.x=Ot,dt.scale.x=Ot,m.add(nt),M.push({steer:ut,spin:N,tire:Tt,set:mt,radius:yt})},z=be.trackFront/2,D=be.trackRear/2;A("FL",z,kl,be.wheelRadiusFront,t.tireFront,t.rimFront,1),A("FR",-z,kl,be.wheelRadiusFront,t.tireFront,t.rimFront,-1),A("RL",D,Gl,be.wheelRadiusRear,t.tireRear,t.rimRear,1),A("RR",-D,Gl,be.wheelRadiusRear,t.tireRear,t.rimRear,-1);let O=0,k=0,P=0,U=0,L=!1,q=!1,Z="",j=-1;return{group:m,update:(G,st)=>{m.position.set(G.x,0,G.z),m.rotation.y=G.heading;const ot=G.steer*qM;M[0].steer.rotation.y=ot,M[1].steer.rotation.y=ot;for(const Tt of M)Tt.spin.rotation.x=G.wheelSpin;if(y.rotation.z=-ot*YM,st>0){const Tt=Math.abs(G.speed)*st/be.wheelRadiusFront,dt=L?Tt>JM:Tt>jM;if(dt!==L){L=dt;for(const At of M)At.tire.geometry=L?At.set.plain:At.set.marked}}const yt=st>0?1-Math.exp(-st/ZM):0,mt=$o.clamp(G.latAccel/uh*$M,-hh,hh),_t=$o.clamp(-G.accel/uh*KM,-fh,fh);O+=(mt-O)*yt,k+=(_t-k)*yt,S.rotation.z=O,S.rotation.x=k;const Ot=Math.min(1,Math.abs(G.speed)/8),nt=(G.surface==="kerb"?.01:G.surface==="grass"?.008:0)*Ot;P+=(nt-P)*(st>0?1-Math.exp(-st/.08):0);const ut=G.surface==="grass"?7:14+Math.abs(G.speed)*.1;U=(U+st*ut*Math.PI*2)%(Math.PI*200);const N=G.surface==="grass"?.6*Math.sin(U)+.4*Math.sin(U*2.37):Math.sin(U);if(S.position.y=za+P*(.5+.5*N),l.emissiveIntensity=G.brake>.1?4:.3,q&&s){const Tt=G.gear<=0?G.speed<-.5?"R":"N":String(G.gear),dt=$o.clamp(Math.round((G.rpm-9e3)/3500*15),0,15);(Tt!==Z||dt!==j)&&(Z=Tt,j=dt,s.draw(Tt,dt))}},setCockpitView:G=>{q=G,b.visible=!G,w.visible=!G,j=-1},dispose:()=>{m.removeFromParent();for(const G of g)G.dispose();for(const G of v)G.dispose()}}}function ty(){return{keys:new Set,taps:new Set,mouse:new Set,mouseTaps:new Set,look:{x:0,y:0},wheel:0,pad:null,touch:{stick:{x:0,y:0},held:new Set,taps:new Set,look:{x:0,y:0}}}}function ey(n,t){return n===void 0?0:n==="stickX"?t.touch.stick.x:n==="stickY"?t.touch.stick.y:t.touch.held.has(n)||t.touch.taps.has(n)?1:0}function ny(n,t){return!n||!t?0:"axis"in n?(t.axes[n.axis]??0)*(n.invert?-1:1):t.buttons[n.button]??0}function ph(n,t){const e=(o=[])=>o.some(a=>t.keys.has(a)||t.taps.has(a)),i=(o=[])=>o.some(a=>t.mouse.has(a)||t.mouseTaps.has(a)),s={};for(const[o,a]of Object.entries(n.axes??{})){let l=0;a.keys&&(l+=(e(a.keys[1])?1:0)-(e(a.keys[0])?1:0)),a.mouse&&(l+=(i([a.mouse[1]])?1:0)-(i([a.mouse[0]])?1:0)),l+=ny(a.pad,t.pad)+ey(a.touch,t)*(a.touchInvert?-1:1),s[o]=de(l,-1,1)}const r=new Set;for(const[o,a]of Object.entries(n.buttons??{})){const l=t.pad!==null&&(a.pad??[]).some(u=>(t.pad?.buttons[u]??0)>.5),c=a.touch!==void 0&&(t.touch.held.has(a.touch)||t.touch.taps.has(a.touch));(e(a.keys)||i(a.mouse)||l||c)&&r.add(o)}return{axes:s,held:r}}function iy(n){return{w:n.width??n.size??72,h:n.height??n.size??72,x:n.left!==void 0?{from:"left",px:n.left}:{from:"right",px:n.right??24},y:n.top!==void 0?{from:"top",px:n.top}:{from:"bottom",px:n.bottom??24}}}const Fs={axes:{steer:{keys:[["KeyD","ArrowRight"],["KeyA","ArrowLeft"]]},throttle:{keys:[[],["KeyW","ArrowUp"]]},brake:{keys:[[],["KeyS","ArrowDown"]]}},buttons:{cameraNext:{keys:["KeyC"],pad:[3],touch:"cam"},reset:{keys:["KeyR"],pad:[1]},pause:{keys:["Escape","KeyP"],pad:[9],touch:"pause"},start:{keys:["Enter","NumpadEnter","Space"],pad:[0],touch:"start"},lookBack:{keys:["KeyQ"],pad:[2]},mute:{keys:["KeyM"]}}},sy=Object.keys(Fs.buttons),ry=new Set([...Object.values(Fs.axes).flatMap(n=>n.keys.flat()),...Object.values(Fs.buttons).flatMap(n=>n.keys)]),ka={steerAxis:0,throttleButton:7,brakeButton:6},di={steerRise:.12,steerFall:.05,pedalRise:.08,pedalFall:.05,stickDeadzone:.12,stickExponent:1.5,triggerDeadzone:.04};function Ga(n,t,e,i,s){if(!(e>0)||n===t)return e>0?t:n;let r=e;const o=Math.sign(n)===Math.sign(t)||t===0||n===0;if(n!==0&&(!o||Math.abs(t)<Math.abs(n))){const l=o?t:0,c=Math.abs(n-l)*s;if(c>r)return n+Math.sign(l-n)*(r/s);if(r-=c,n=l,n===t)return n}const a=Math.abs(t-n)*i;return i>0&&a>r?n+Math.sign(t-n)*(r/i):t}function oy(n,t=di.stickDeadzone,e=di.stickExponent){if(!Number.isFinite(n))return 0;const i=Math.abs(n);if(i<=t)return 0;const s=Math.min(1,(i-t)/(1-t));return-Math.sign(n)*s**e}function mh(n,t=di.triggerDeadzone){return!Number.isFinite(n)||n<=t?0:Math.min(1,(n-t)/(1-t))}function gh(n,t){return Math.abs(t)>Math.abs(n)?t:n}function ay(n=ty()){const t={steer:0,throttle:0,brake:0};let e=new Set;const i=s=>n.touch.held.has(s)||n.touch.taps.has(s);return{raw:n,sampleDrive(s){const r=Number.isFinite(s)&&s>0?Math.min(s,.25):0,o=ph(Fs,n).axes,a=(i("steerL")?1:0)-(i("steerR")?1:0),l=gh(o.steer??0,a),c=Math.max(o.throttle??0,i("gas")?1:0),u=Math.max(o.brake??0,i("brake")?1:0);t.steer=Ga(t.steer,l,r,di.steerRise,di.steerFall),t.throttle=Ga(t.throttle,c,r,di.pedalRise,di.pedalFall),t.brake=Ga(t.brake,u,r,di.pedalRise,di.pedalFall);const f=n.pad,h=f?oy(f.axes[ka.steerAxis]??0):0,d=f?mh(f.buttons[ka.throttleButton]??0):0,p=f?mh(f.buttons[ka.brakeButton]??0):0,g=(v,m,S)=>Math.min(S,Math.max(m,v));return{steer:g(gh(t.steer,h),-1,1),throttle:g(Math.max(t.throttle,d),0,1),brake:g(Math.max(t.brake,p),0,1)}},sampleButtons(){const{held:s}=ph(Fs,n),r={cameraNext:!1,reset:!1,pause:!1,start:!1,lookBack:!1,mute:!1};for(const o of sy){const a=Fs.buttons[o],l=a.keys.some(u=>n.taps.has(u))||a.touch!==void 0&&n.touch.taps.has(a.touch),c=s.has(o);r[o]=o==="lookBack"?c:c&&!e.has(o)||l}return e=s,n.taps.clear(),n.mouseTaps.clear(),n.touch.taps.clear(),r},releaseAll(){n.keys.clear(),n.mouse.clear(),n.touch.held.clear(),n.touch.stick.x=n.touch.stick.y=0}}}function ly(n){const t=n.h>n.w,e=t?{w:76,h:110,gap:10,edge:12}:{w:104,h:120,gap:16,edge:16},i=t?28:20;return{stick:!1,look:!1,buttons:[{id:"steerL",label:"◀",shape:"pedal",width:e.w,height:e.h,left:e.edge,bottom:i},{id:"steerR",label:"▶",shape:"pedal",width:e.w,height:e.h,left:e.edge+e.w+e.gap,bottom:i},{id:"gas",label:"GAS",shape:"pedal",width:e.w,height:e.h+20,right:e.edge,bottom:i},{id:"brake",label:"BRAKE",shape:"pedal",width:e.w,height:e.h,right:e.edge+e.w+e.gap,bottom:i},{id:"cam",label:"CAM",size:52,right:16,top:16},{id:"pause",label:"II",size:52,right:80,top:16}]}}const vh=new Set(["steerL","steerR","gas","brake"]),cy=`
.apex-touch{position:absolute;inset:0;z-index:30;pointer-events:none;display:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}
.apex-touch.on{display:block}
.apex-touch .apex-btn{position:absolute;pointer-events:auto;touch-action:none;display:flex;align-items:center;justify-content:center;box-sizing:border-box;border-radius:50%;background:rgba(255,255,255,.14);border:2px solid rgba(255,255,255,.45);color:#fff;font:700 14px system-ui,sans-serif;letter-spacing:.06em;transition:transform .05s,background .05s}
.apex-touch .apex-btn.pedal{border-radius:16px;font-size:16px}
.apex-touch .apex-btn.down{background:rgba(255,255,255,.42);transform:scale(.95)}`;function uy(n,t){const e=document.createElement("style");e.textContent=cy,document.head.append(e);const i=document.createElement("div");i.className="apex-touch",n.append(i);const s=new Map,r=new Map,o=p=>`env(safe-area-inset-${p}, 0px)`,a=p=>{for(const g of p.buttons??[]){let v=s.get(g.id);v||(v=document.createElement("div"),v.dataset.id=g.id,v.textContent=g.label,v.className=`apex-btn${g.shape==="pedal"?" pedal":""}`,f(v,g.id),s.set(g.id,v),i.append(v));const{w:m,h:S,x:_,y:x}=iy(g);v.style.cssText="",Object.assign(v.style,{width:`${m}px`,height:`${S}px`}),v.style[_.from]=`calc(${_.px}px + ${o(_.from)})`,v.style[x.from]=`calc(${x.px}px + ${o(x.from)})`}},l=p=>{const g=[...r.values()].includes(p);g?t.touch.held.add(p):t.touch.held.delete(p),s.get(p)?.classList.toggle("down",g)},c=(p,g)=>{r.set(p,g),t.touch.taps.add(g),l(g)},u=p=>{const g=r.get(p);g!==void 0&&(r.delete(p),l(g))};function f(p,g){p.addEventListener("pointerdown",v=>{v.preventDefault(),v.stopPropagation(),p.setPointerCapture?.(v.pointerId),c(v.pointerId,g),navigator.vibrate?.(6)}),p.addEventListener("pointermove",v=>{const m=r.get(v.pointerId);if(m===void 0||!vh.has(m))return;const _=document.elementFromPoint(v.clientX,v.clientY)?.closest?.(".apex-btn")?.dataset.id,x=R=>R.startsWith("steer")?"steer":"pedal";_&&_!==m&&vh.has(_)&&x(_)===x(m)&&(r.delete(v.pointerId),l(m),c(v.pointerId,_))});for(const v of["pointerup","pointercancel","lostpointercapture"])p.addEventListener(v,m=>u(m.pointerId));p.addEventListener("contextmenu",v=>v.preventDefault())}const h=()=>a(ly({w:innerWidth,h:innerHeight}));h(),addEventListener("resize",h);const d=()=>{for(const p of[...r.keys()])u(p)};return{element:i,show(p){i.classList.toggle("on",p),p||d()},relayout:h,owns:p=>p instanceof Node&&i.contains(p)&&p!==i,release:d,remove(){removeEventListener("resize",h),i.remove(),e.remove()}}}const hy=n=>n instanceof HTMLElement&&(n.isContentEditable||n.tagName==="INPUT"||n.tagName==="TEXTAREA"||n.tagName==="SELECT");function fy(n){const t=ay(),e=t.raw,i=uy(n,e);let s=null,r=typeof matchMedia=="function"&&matchMedia("(pointer: coarse)").matches;const o=()=>i.show(s??r);o();const a=p=>g=>{if(!(!ry.has(g.code)||hy(g.target))&&!(p&&(g.ctrlKey||g.metaKey||g.altKey)))if(g.preventDefault(),p){if(g.repeat)return;e.keys.add(g.code),e.taps.add(g.code)}else e.keys.delete(g.code)},l=a(!0),c=a(!1),u=()=>{t.releaseAll(),i.release()},f=()=>{document.hidden&&u()},h=p=>{p.pointerType==="mouse"||i.owns(p.target)||(e.touch.taps.add("start"),r||(r=!0,o()))};addEventListener("keydown",l),addEventListener("keyup",c),addEventListener("blur",u),document.addEventListener("visibilitychange",f),n.addEventListener("pointerdown",h);const d=()=>{const g=(typeof navigator<"u"&&navigator.getGamepads?[...navigator.getGamepads()]:[]).filter(m=>!!m&&m.connected),v=g.find(m=>m.mapping==="standard")??g[0];e.pad=v?{axes:[...v.axes],buttons:v.buttons.map(m=>Math.max(m.value,m.pressed?1:0))}:null};return{sampleDrive(p){return d(),t.sampleDrive(p)},sampleButtons(){return d(),t.sampleButtons()},setTouchVisible(p){s=p,o()},dispose(){removeEventListener("keydown",l),removeEventListener("keyup",c),removeEventListener("blur",u),document.removeEventListener("visibilitychange",f),n.removeEventListener("pointerdown",h),i.remove(),u()}}}const dy=(n,t)=>{if(!Number.isFinite(n))throw new RangeError(`${t} must be a finite number`)};function py(n,t,e,i){if(dy(e,"dt"),e<0)throw new RangeError("dt must not be negative");return n+(t-n)*(1-Math.exp(-e/i))}function my({seed:n=1,maxOffset:t=1,maxAngle:e=.05,decay:i=1,frequency:s=18,exponent:r=2,reducedMotion:o=!1}={}){const a=Wo(mn(n,"shake")),l={x:0,y:0,angle:0};let c=0,u=0,f=o;const h=d=>a.value(u*s,0,d)*2-1;return{get trauma(){return c},get reducedMotion(){return f},set reducedMotion(d){f=d},add(d){c=de(c+d,0,1)},update(d){u+=d,c=Math.max(0,c-i*d);const p=f?0:c**r;return l.x=p===0?0:p*t*h(0),l.y=p===0?0:p*t*h(1),l.angle=p===0?0:p*e*h(2),l},reset(){c=0,u=0,l.x=l.y=l.angle=0}}}const ws={chase:{distance:6.5,height:1.9,lookAhead:4,lookHeight:.9,tauSlow:.2,tauFast:.08,swingPerAccel:.016,swingMax:.6,swingTau:.3,pullPerAccel:.012,pullMax:.35,fov:[62,78]},thirdPerson:{distance:12,height:4.5,lookAhead:6,lookHeight:1,tauSlow:.35,tauFast:.18,swingPerAccel:.03,swingMax:1.1,swingTau:.45,pullPerAccel:.02,pullMax:.6,fov:[58,68]},cockpit:{fov:[72,82],pitch:-.06,rollPerAccel:8e-4,rollMax:.03,rollTau:.15,vibration:.0012}},gy=90,vy=.3,xh=.4,xy=1.2,_y=.2,My=.3,yy={road:1,kerb:4,grass:2.5},Ts=(n,t,e)=>Math.min(e,Math.max(t,n)),Sy=n=>Math.atan2(Math.sin(n),Math.cos(n));function by(n,t,e,i,s){if(!(i>0))return n;if(!(s>0))return e;const r=Math.exp(-i/s),o=(e-t)/i*s;return e-o+(n-t+o)*r}class lr{value=0;target=0;step(t,e,i){return this.value=by(this.value,this.target,t,e,i),this.target=t,this.value}set(t){this.value=this.target=t}get last(){return this.target}}function Ey(n,t={}){let e="chase",i=!0,s=0,r=1;const o=new lr,a=new lr,l=new lr,c=new lr,u=new lr,f=my({seed:7,maxOffset:.22,maxAngle:.025,decay:1,frequency:20}),h=new B,d=new B,p=new B,g=new B,v=M=>Ts(Math.abs(M.speed)/gy,0,1),m=M=>{const[A,z]=ws[e].fov;return A+(z-A)*v(M)},S=()=>e==="cockpit"?null:ws[e],_=M=>{const A=S();return{swing:A?Ts(-M.latAccel*A.swingPerAccel,-A.swingMax,A.swingMax):0,pull:A?Ts(M.accel*A.pullPerAccel,-A.pullMax,A.pullMax):0,roll:Ts(M.latAccel*ws.cockpit.rollPerAccel,-.03,ws.cockpit.rollMax)}},x=M=>{const A=_(M);o.set(M.heading),a.set(A.swing),l.set(A.pull),u.set(A.roll),c.set(m(M)),r=1,i=!1},R=M=>{Math.abs(n.fov-M)>1e-4&&(n.fov=M,n.updateProjectionMatrix())},b=(M,A,z,D)=>{const O=z?Math.PI:0,k=o.value+O,P=Math.sin(k),U=Math.cos(k),L=Math.cos(k),q=-Math.sin(k),Z=A.distance+l.value,j=z?-a.value:a.value;h.set(M.x-P*Z+L*j,A.height,M.z-U*Z+q*j);const $=M.heading+O;d.set(M.x+Math.sin($)*A.lookAhead,A.lookHeight,M.z+Math.cos($)*A.lookAhead);let it=1;if(t.occlude){p.set(M.x,xy,M.z),g.subVectors(h,p);const G=g.length();if(G>1e-6){g.divideScalar(G);const st=t.occlude(p,g,G);st!==null&&Number.isFinite(st)&&st<G&&(it=Ts((st-_y)/G,.05,1))}r=it<r?it:py(r,it,D,My),h.lerpVectors(p,h,r)}n.position.copy(h),n.up.set(0,1,0),n.lookAt(d);const H=f.update(D);n.translateX(H.x),n.translateY(H.y),n.position.y<xh&&(n.position.y=xh),n.rotateZ(H.angle)},w=(M,A,z)=>{const D=M.heading,O=Math.sin(D),k=Math.cos(D),P=Math.cos(D),U=-Math.sin(D);n.position.set(M.x+P*sr.x+O*sr.z,sr.y,M.z+U*sr.x+k*sr.z);const L=ws.cockpit,q=L.vibration*v(M)**2*yy[M.surface],Z=Math.PI*2,j=f.update(z),$=L.pitch+q*Math.sin(s*Z*23)+j.y*.12,it=D+(A?Math.PI:0)+q*.6*Math.sin(s*Z*31+1)+j.x*.12;n.rotation.set($,it+Math.PI,u.value+j.angle,"YXZ")},E=(M,A,z)=>{const D=S();R(c.value),D?b(M,D,z,A):w(M,z,A),n.updateMatrixWorld()},y={get mode(){return e},setMode(M){!dr.includes(M)||M===e||(e=M,i=!0)},next(){const M=dr.indexOf(e);return y.setMode(dr[(M+1)%dr.length]??"chase"),e},update(M,A,z){const D=Number.isFinite(A)&&A>0?A:0;i&&x(M),s+=D;const O=_(M),k=S(),P=Ts(Math.abs(M.speed)/60,0,1),U=o.last+Sy(M.heading-o.last);o.step(U,D,k?k.tauSlow+(k.tauFast-k.tauSlow)*P:0),a.step(O.swing,D,k?k.swingTau:0),l.step(O.pull,D,.25),u.step(O.roll,D,ws.cockpit.rollTau),c.step(m(M),D,vy),E(M,D,z)},snap(M){x(M),f.reset(),E(M,0,!1)},addTrauma(M){Number.isFinite(M)&&M>0&&f.add(M)}};return y}const _h="-:--.---";function Ui(n,t=!1){if(!Number.isFinite(n))return _h;if(n<=0){if(t)return _h;n=0}const e=Math.round(n*1e3),i=Math.floor(e/6e4),s=Math.floor(e/1e3)%60,r=e%1e3;return`${i}:${String(s).padStart(2,"0")}.${String(r).padStart(3,"0")}`}function wy(n,t,e){return e>0?Math.max(0,Math.floor((n-t)/e+1e-9)):0}function $f(n){return`+${n} LAP${n===1?"":"S"}`}function Ty(n,t,e=0){return t?"LEADER":e>=1?$f(e):`+${(Number.isFinite(n)?Math.max(0,n):0).toFixed(3)}`}function Ay(n){if(!Number.isFinite(n))return"";const t=Math.round(n*1e3)/1e3;return`${t<0?"-":"+"}${Math.abs(t).toFixed(3)}`}function Ry(n,t){return t<-.5?"R":n>=1?String(Math.min(8,Math.round(n))):"N"}function Cy(n){return String(Math.round(Math.abs(Number.isFinite(n)?n:0)*3.6))}function Mh(n,t,e){return`${e?t:Math.min(t,Math.max(1,n+1))}/${t}`}function Vl(n){return`#${(n&16777215).toString(16).padStart(6,"0")}`}function Py(n,t){if(!n.finished)return"DNF";if(n===t)return Ui(n.finishTime);const e=t.lap-n.lap;return e>=1?$f(e):`+${Math.max(0,n.finishTime-t.finishTime).toFixed(3)}`}const wo=15,yh=9e3,Sh=12200,Ly=3;function Iy(n){return n<5?"green":n<10?"red":"blue"}function Dy(n,t,e){const i=Number.isFinite(n)?n:0;if(i>Sh){const o=e?!0:Math.floor(t*Ly*2)%2===0;return{lit:wo,flash:!0,on:o}}const s=(i-yh)/(Sh-yh);return{lit:Math.max(0,Math.min(wo,Math.ceil(s*wo-1e-9))),flash:!1,on:!0}}const Uy={chase:"CHASE CAM",cockpit:"COCKPIT",thirdPerson:"THIRD PERSON"};function Ny(n){let t=1/0,e=-1/0,i=1/0,s=-1/0;for(const r of n.samples)r.x<t&&(t=r.x),r.x>e&&(e=r.x),r.z<i&&(i=r.z),r.z>s&&(s=r.z);return{minX:t,maxX:e,minZ:i,maxZ:s}}function Fy(n,t,e,i){const s=Math.max(1,n.maxX-n.minX),r=Math.max(1,n.maxZ-n.minZ),o=Math.max(1e-6,Math.min((t-2*i)/s,(e-2*i)/r)),a=(t-s*o)/2,l=(e-r*o)/2;return{scale:o,toScreen:(c,u)=>[a+(n.maxX-c)*o,l+(n.maxZ-u)*o]}}function Oy(n){const t=Ny(n),e=document.createElement("div");e.className="ah-mm hud",e.id="ah-minimap",e.setAttribute("aria-hidden","true"),e.style.aspectRatio=`${(t.maxX-t.minX+120).toFixed(0)} / ${(t.maxZ-t.minZ+120).toFixed(0)}`;const i=document.createElement("canvas"),s=document.createElement("canvas");i.className="ah-mm-c",s.className="ah-mm-c",e.append(i,s);const r=i.getContext("2d"),o=s.getContext("2d");let a=0,l=0,c=1,u=1,f=null;function h(_,x){c=Math.min(2,globalThis.devicePixelRatio||1),a=Math.max(1,Math.round(_*c)),l=Math.max(1,Math.round(x*c)),i.width=s.width=a,i.height=s.height=l,u=Math.max(.6,x/200)*c,f=Fy(t,a,l,10*u),d()}function d(){if(!r||!f)return;r.clearRect(0,0,a,l),r.lineJoin="round",r.lineCap="round",r.beginPath();const _=n.samples;for(let M=0;M<_.length;M+=2){const[A,z]=f.toScreen(_[M].x,_[M].z);M===0?r.moveTo(A,z):r.lineTo(A,z)}r.closePath(),r.strokeStyle="rgba(0,0,0,0.8)",r.lineWidth=8*u,r.stroke(),r.strokeStyle="#d9dde3",r.lineWidth=4*u,r.stroke();const x=_[0],R=7*u/f.scale,[b,w]=f.toScreen(x.x+x.nx*R,x.z+x.nz*R),[E,y]=f.toScreen(x.x-x.nx*R,x.z-x.nz*R);r.beginPath(),r.moveTo(b,w),r.lineTo(E,y),r.strokeStyle="#000",r.lineWidth=4.5*u,r.lineCap="butt",r.stroke(),r.strokeStyle="#fff",r.lineWidth=2.2*u,r.stroke()}let p=null,g=!1;typeof ResizeObserver<"u"&&(p=new ResizeObserver(_=>{const x=_[0]?.contentRect;x&&x.width>0&&x.height>0&&(g=!0,h(x.width,x.height))}),p.observe(e));const v=new Map,m=_=>{let x=v.get(_.livery.primary);return x||(x=Vl(_.livery.primary),v.set(_.livery.primary,x)),x};function S(_){if(!g){if(p||!e.isConnected)return;const R=e.clientWidth,b=e.clientHeight;if(R<=0||b<=0)return;g=!0,h(R,b)}if(!o||!f)return;o.clearRect(0,0,a,l),o.lineWidth=1.2*u,o.strokeStyle="#fff";let x=null;for(const R of _){if(R.isPlayer){x=R;continue}const[b,w]=f.toScreen(R.x,R.z);o.beginPath(),o.arc(b,w,3.4*u,0,Math.PI*2),o.fillStyle=m(R),o.fill(),o.stroke()}if(x){const[R,b]=f.toScreen(x.x,x.z),w=-Math.sin(x.heading),E=-Math.cos(x.heading),y=7.5*u,M=4.8*u;o.beginPath(),o.moveTo(R+w*y,b+E*y),o.lineTo(R-w*y*.6-E*M,b-E*y*.6+w*M),o.lineTo(R-w*y*.25,b-E*y*.25),o.lineTo(R-w*y*.6+E*M,b-E*y*.6-w*M),o.closePath(),o.fillStyle=m(x),o.lineWidth=2*u,o.fill(),o.stroke()}}return{el:e,draw:S,dispose(){p?.disconnect(),e.remove()}}}const zy=`
.ah{position:absolute;inset:0;pointer-events:none;overflow:hidden;color:#fff;
 font-family:"Titillium Web","Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif;font-weight:700;font-style:italic;
 text-transform:uppercase;line-height:1.2;-webkit-font-smoothing:antialiased;font-variant-numeric:tabular-nums;
 --fs:clamp(14px,3.1vmin,20px);--fl:clamp(11px,2.3vmin,14px);--rh:calc(var(--fs)*1.55);
 --st:calc(env(safe-area-inset-top,0px) + clamp(10px,2.2vmin,20px));
 --sb:calc(env(safe-area-inset-bottom,0px) + clamp(10px,2.2vmin,20px));
 --sl:calc(env(safe-area-inset-left,0px) + clamp(10px,2.2vmin,20px));
 --sr:calc(env(safe-area-inset-right,0px) + clamp(10px,2.2vmin,20px));
 --mmh:clamp(120px,30vmin,240px);
 --plate:rgba(10,12,18,.82);--purple:#b445ff;--green:#1fd26e;--red:#ff2b2b;--amber:#ffb400;--apexred:#e10600;
 font-size:var(--fs);text-shadow:0 1px 3px rgba(0,0,0,.55)}
.ah *{box-sizing:border-box}
.ah-off{display:none!important}
.ah.ah-inmenu .ah-race{display:none}
.ah-lbl{font-size:var(--fl);letter-spacing:.12em;opacity:.75;font-weight:700}

/* standings board */
.ah-tower{position:absolute;top:var(--st);left:var(--sl);width:calc(var(--fs)*11.4);background:var(--plate);
 border-radius:4px;overflow:hidden;box-shadow:0 4px 18px rgba(0,0,0,.35)}
.ah-tw-h{display:flex;align-items:center;justify-content:space-between;gap:.5em;padding:.2em .55em;
 background:linear-gradient(90deg,var(--apexred),#8a0400);font-weight:900;letter-spacing:.06em}
.ah-tw-h .ah-lbl{opacity:.95}
.ah-tw-b{position:relative;height:calc(var(--rh)*var(--n,8))}
.ah-tw-p{position:absolute;left:0;top:0;width:2.1em;height:var(--rh);display:flex;align-items:center;justify-content:center;
 font-weight:900;background:rgba(255,255,255,.06);border-bottom:1px solid rgba(255,255,255,.06)}
.ah-row{position:absolute;left:2.1em;right:0;top:0;height:var(--rh);display:flex;align-items:center;gap:.4em;padding:0 .5em 0 .3em;
 border-bottom:1px solid rgba(255,255,255,.06);transition:transform .45s cubic-bezier(.2,.8,.2,1),background-color .2s;will-change:transform}
.ah-row .st{flex:none;width:4px;height:62%;border-radius:1px;background:var(--tc,#888);box-shadow:0 0 0 1px rgba(255,255,255,.25)}
.ah-row .cd{flex:1;font-weight:900;letter-spacing:.05em}
.ah-row .fl{flex:none;width:.55em;height:.55em;border-radius:50%;background:var(--purple)}
.ah-row .gp{font-weight:700;opacity:.9;text-align:right;min-width:4.6em}
.ah-row.me{background:#fff;color:#111;text-shadow:none}
.ah-row.fin .cd::after{content:"";display:inline-block;width:.75em;height:.75em;margin-left:.35em;vertical-align:-.08em;
 background:conic-gradient(#fff 0 25%,#000 0 50%,#fff 0 75%,#000 0) 0 0/50% 50%;border:1px solid #fff}

/* top-right timing */
.ah-tr{position:absolute;top:var(--st);right:var(--sr)}
.ah-tp{background:var(--plate);border-radius:4px;padding:.3em .6em;border-right:4px solid var(--apexred);min-width:calc(var(--fs)*11)}
.ah-tp-main{display:flex;align-items:baseline;justify-content:space-between;gap:.6em}
.ah-tp-main .lv{font-size:1.25em;font-weight:900}
.ah-tp-main .cur{font-size:1.45em;font-weight:900}
.ah-tp-sub{display:flex;gap:1em;justify-content:flex-end;margin-top:.1em}
.ah-tp-sub b{margin-left:.35em;font-weight:800;font-size:var(--fs);letter-spacing:0;opacity:1}
.ah-tp-sub b.pb{color:var(--green)}
.ah-tp-sub b.pu{color:var(--purple)}
.ah-tr-below{position:absolute;top:100%;right:0;margin-top:6px;display:flex;flex-direction:column;align-items:flex-end;gap:6px;width:max-content}
.ah-delta{padding:.15em .55em;border-radius:3px;font-weight:900;font-size:1.1em;color:#fff;text-shadow:none}
.ah-delta.g{background:var(--green);color:#03210f}
.ah-delta.r{background:var(--red)}
.ah-delta.pu{background:var(--purple)}
.ah-toast{padding:.25em .7em;border-radius:3px;background:var(--plate);border-left:4px solid #fff;font-weight:800;white-space:nowrap;
 animation:ah-in .22s ease-out}
.ah-toast.g{border-color:var(--green)}
.ah-toast.r{border-color:var(--red)}
.ah-toast.pu{border-color:var(--purple);background:linear-gradient(90deg,rgba(120,30,190,.92),rgba(60,10,100,.85))}

/* top center */
.ah-tc{position:absolute;top:var(--st);left:50%;transform:translateX(-50%);display:flex;flex-direction:column;align-items:center;gap:6px}
.ah-pos{display:flex;align-items:baseline;background:var(--plate);border-radius:4px;padding:.05em .55em;border-bottom:3px solid var(--apexred)}
.ah-pos .pv{font-size:clamp(28px,7.5vmin,56px);font-weight:900;line-height:1.05}
.ah-pos .pt{font-size:calc(var(--fs)*1.1);opacity:.8;margin-left:.15em}
.ah-cam{padding:.15em .7em;border-radius:3px;background:rgba(0,0,0,.6);letter-spacing:.14em}

/* start lights */
.ah-lights{position:absolute;top:22%;left:50%;transform:translateX(-50%);display:flex;gap:calc(var(--fs)*.45);padding:calc(var(--fs)*.4);
 background:#0b0b0d;border-radius:6px;box-shadow:0 6px 24px rgba(0,0,0,.6)}
.ah-lu{display:flex;flex-direction:column;gap:calc(var(--fs)*.3);padding:calc(var(--fs)*.3);background:#1b1c20;border-radius:4px}
.ah-bulb{width:clamp(22px,6.5vmin,46px);height:clamp(22px,6.5vmin,46px);border-radius:50%;background:radial-gradient(circle at 40% 35%,#3a1416,#1a0607)}
.ah-lu.on .ah-bulb{background:radial-gradient(circle at 40% 35%,#ff8a80,#ff1a10 45%,#a00000);box-shadow:0 0 18px 4px rgba(255,30,20,.65)}

/* center banner and warnings */
.ah-bn{position:absolute;top:40%;left:50%;transform:translateX(-50%);text-align:center;white-space:nowrap;--c:#fff}
.ah-bn .k{display:inline-block;font-size:var(--fl);letter-spacing:.22em;padding:.2em .8em;background:var(--c);color:#111;text-shadow:none;font-weight:900}
.ah-bn .m{font-size:clamp(28px,8vmin,64px);font-weight:900;padding:0 .6em;
 background:linear-gradient(90deg,transparent,rgba(0,0,0,.6) 14%,rgba(0,0,0,.6) 86%,transparent);border-top:3px solid var(--c)}
.ah-bn.pu .m{color:#e7c8ff}
.ah-ww{position:absolute;top:56%;left:50%;transform:translateX(-50%);padding:.25em 1.2em;background:var(--red);border-radius:4px;
 font-size:clamp(22px,6vmin,44px);font-weight:900;letter-spacing:.08em;box-shadow:0 0 0 3px #fff;animation:ah-pulse 1s ease-in-out infinite}
.ah-ot{position:absolute;bottom:calc(100% + 10px);left:50%;transform:translateX(-50%);white-space:nowrap;padding:.2em .8em;border-radius:3px;
 background:rgba(0,0,0,.7);border-left:4px solid var(--amber);color:#ffe7a8}

/* dashboard */
.ah-dash{position:absolute;bottom:var(--sb);left:50%;transform:translateX(-50%);width:clamp(240px,46vmin,400px);
 background:linear-gradient(180deg,rgba(10,12,18,.62),rgba(10,12,18,.9));border-radius:10px;padding:calc(var(--fs)*.45) calc(var(--fs)*.6) calc(var(--fs)*.35)}
.ah-leds{display:grid;grid-template-columns:repeat(15,1fr);gap:3px}
.ah-led{aspect-ratio:1;border-radius:50%;background:#26282e;box-shadow:inset 0 0 0 1px rgba(255,255,255,.08)}
.ah-led.lit.g{background:#22e05a;box-shadow:0 0 6px #22e05a}
.ah-led.lit.r{background:#ff2a2a;box-shadow:0 0 6px #ff2a2a}
.ah-led.lit.b{background:#3d7bff;box-shadow:0 0 6px #3d7bff}
.ah-leds.blink .ah-led.lit{background:#26282e;box-shadow:none}
.ah-rpm{height:4px;margin:5px 0 4px;background:rgba(255,255,255,.12);border-radius:2px;overflow:hidden}
.ah-rpm i{display:block;height:100%;transform-origin:0 50%;transform:scaleX(0);background:linear-gradient(90deg,#22e05a,#ff2a2a 70%,#3d7bff)}
.ah-dm{display:grid;grid-template-columns:auto 1fr auto auto;align-items:center;gap:calc(var(--fs)*.6)}
.ah-bar{display:flex;flex-direction:column;align-items:center;gap:2px}
.ah-bar .tr{position:relative;width:calc(var(--fs)*.6);height:calc(var(--fs)*3.2);background:rgba(255,255,255,.12);border-radius:2px;overflow:hidden}
.ah-bar .tr i{position:absolute;inset:0;transform-origin:50% 100%;transform:scaleY(0)}
.ah-bar.thr .tr i{background:var(--green)}
.ah-bar.brk .tr i{background:var(--red)}
.ah-spd{text-align:right;line-height:.95}
.ah-spd .v{font-size:clamp(34px,9vmin,68px);font-weight:900;letter-spacing:-.01em}
.ah-spd .ah-lbl{display:block}
.ah-gear{display:flex;flex-direction:column;align-items:center;justify-content:center;min-width:1.9em;padding:0 .2em;border:2px solid rgba(255,255,255,.5);border-radius:6px}
.ah-gear .v{font-size:clamp(28px,7vmin,54px);font-weight:900;line-height:1}

/* minimap */
.ah-mm{position:absolute;left:var(--sl);bottom:var(--sb);height:var(--mmh);background:rgba(10,12,18,.55);border-radius:8px;
 box-shadow:0 4px 18px rgba(0,0,0,.3)}
.ah-mm-c{position:absolute;inset:0;width:100%;height:100%}
.ah-fps{position:absolute;left:var(--sl);bottom:calc(var(--sb) + var(--mmh) + 6px);font-size:var(--fl);letter-spacing:.12em;opacity:.7}
.ah-mute{position:absolute;left:var(--sl);bottom:calc(var(--sb) + var(--mmh) + 6px + 1.7em);padding:.1em .6em;border-radius:3px;
 background:rgba(0,0,0,.65);border-left:3px solid var(--amber);font-size:var(--fl);letter-spacing:.14em}

/* overlays: start menu, pause, results */
.ah-ov{position:absolute;inset:0;pointer-events:auto;display:flex;align-items:center;justify-content:center;overflow:auto;
 padding:var(--st) var(--sr) var(--sb) var(--sl);
 background:radial-gradient(ellipse at 20% 0%,rgba(225,6,0,.28),transparent 55%),linear-gradient(160deg,rgba(6,7,12,.9),rgba(14,16,24,.82));
 animation:ah-fade .2s ease-out}
.ah-card{width:min(960px,100%);margin:auto}
.ah-title{margin:0;font-size:clamp(44px,14vmin,128px);font-weight:900;line-height:.9;letter-spacing:-.02em}
.ah-title span{color:var(--apexred)}
.ah-sub{margin:.3em 0 1em;font-size:calc(var(--fs)*1.05);letter-spacing:.3em;opacity:.85}
.ah-btn{pointer-events:auto;display:inline-flex;flex-direction:column;align-items:center;justify-content:center;min-height:48px;min-width:12em;
 padding:.45em 2em;border:0;border-radius:2px;cursor:pointer;font:inherit;font-size:calc(var(--fs)*1.15);font-weight:900;font-style:italic;
 text-transform:uppercase;letter-spacing:.06em;color:#fff;background:var(--apexred);clip-path:polygon(8% 0,100% 0,92% 100%,0 100%);
 transition:transform .06s ease-out,filter .1s}
.ah-btn small{font-size:var(--fl);letter-spacing:.2em;opacity:.85;font-weight:700}
.ah-btn:hover{filter:brightness(1.15)}
.ah-btn:active{transform:scale(.96)}
.ah-btn:focus{outline:none}
.ah-btn:focus-visible{filter:brightness(1.2);box-shadow:inset 0 0 0 3px #fff}
.ah-btn.alt{background:#2a2d36}
.ah-ctl{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:calc(var(--fs)*.8);margin:1.2em 0 .8em}
.ah-ctl section{background:rgba(255,255,255,.06);border-top:3px solid var(--apexred);padding:.5em .7em;border-radius:2px}
.ah-ctl h3{margin:0 0 .4em;font-size:var(--fs);letter-spacing:.14em}
.ah-ctl ul{list-style:none;margin:0;padding:0;font-style:normal;font-weight:600;text-transform:none}
.ah-ctl li{display:flex;justify-content:space-between;gap:.6em;padding:.1em 0}
.ah-key{font-weight:800;white-space:nowrap}
.ah-tip{font-style:normal;font-weight:600;text-transform:none;opacity:.85;margin:0}
.ah-tip b{color:#ff6b62;text-transform:uppercase;font-style:italic}
.ah-center{text-align:center}
.ah-stack{display:flex;flex-direction:column;align-items:center;gap:12px;margin-top:1em}
.ah-ptitle{margin:0;font-size:clamp(36px,11vmin,96px);font-weight:900}
.ah-hint{font-size:var(--fl);letter-spacing:.18em;opacity:.7;margin-top:1em}
.ah-rt{margin:0;font-size:clamp(24px,6vmin,48px);font-weight:900}
.ah-rs{margin:.2em 0 .7em;letter-spacing:.12em;opacity:.9}
.ah-tbl{width:100%;border-collapse:collapse;background:var(--plate)}
.ah-tbl th{font-size:var(--fl);letter-spacing:.14em;text-align:left;padding:.4em .6em;background:var(--apexred)}
.ah-tbl td{padding:.25em .6em;border-bottom:1px solid rgba(255,255,255,.07);white-space:nowrap}
.ah-tbl td.n{text-align:right}
.ah-tbl .st{display:inline-block;width:4px;height:1em;vertical-align:-.12em;margin-right:.5em;background:var(--tc,#888);box-shadow:0 0 0 1px rgba(255,255,255,.25)}
.ah-tbl tr.me td{background:#fff;color:#111;text-shadow:none}
.ah-tbl td.pu{color:var(--purple)}
.ah-tbl tr.me td.pu{color:#7a12c8}

@keyframes ah-in{from{opacity:0;transform:translateX(12px)}to{opacity:1;transform:none}}
@keyframes ah-fade{from{opacity:0}to{opacity:1}}
@keyframes ah-pulse{0%,100%{opacity:1}50%{opacity:.72}}
.ah.ah-paused *{animation-play-state:paused!important}

/* touch: clear the kit's driving buttons */
@media (hover:none) and (pointer:coarse){
 .ah{--mmh:clamp(90px,26vmin,150px)}
 .ah-tr{top:calc(var(--st) + 62px)}
 .ah-mm{top:var(--st);bottom:auto;left:calc(var(--sl) + var(--fs)*11.4 + 8px)}
 .ah-fps{top:calc(var(--st) + var(--mmh) + 6px);bottom:auto;left:calc(var(--sl) + var(--fs)*11.4 + 8px)}
 .ah-mute{top:calc(var(--st) + var(--mmh) + 6px + 1.7em);bottom:auto;left:calc(var(--sl) + var(--fs)*11.4 + 8px)}
 .ah-dash{width:clamp(170px,calc(100vw - 500px),360px)}
 .ah-dm{grid-template-columns:1fr auto}
 .ah-bar{display:none}
}
/* short viewports (phone landscape with browser bars): minimap moves beside the tower */
@media (max-height:420px){
 .ah{--mmh:clamp(90px,26vmin,150px)}
 .ah-bn{top:27%}
 .ah-ww{top:48%}
 .ah-mm{top:var(--st);bottom:auto;left:calc(var(--sl) + var(--fs)*11.4 + 8px)}
 .ah-fps{top:calc(var(--st) + var(--mmh) + 6px);bottom:auto;left:calc(var(--sl) + var(--fs)*11.4 + 8px)}
 .ah-mute{top:calc(var(--st) + var(--mmh) + 6px + 1.7em);bottom:auto;left:calc(var(--sl) + var(--fs)*11.4 + 8px)}
}
@media (max-height:500px){
 .ah-sub{margin:.2em 0 .6em}
 .ah-ctl{margin:.7em 0 .5em}
 .ah-tbl td{padding:.15em .5em}
}
@media (max-width:700px){.ah-tbl .tm{display:none}}
@media (prefers-reduced-motion:reduce){
 .ah,.ah *{transition:none!important;animation:none!important}
}
`,By=[{device:"Keyboard",rows:[["Steer","A / D  or  ← / →"],["Throttle","W  or  ↑"],["Brake","S  or  ↓"],["Camera","C"],["Look back","Hold Q"],["Reset car","R"],["Pause","P / Esc"],["Mute","M"]]},{device:"Gamepad",rows:[["Steer","Left stick"],["Throttle","RT"],["Brake","LT"],["Camera","Y"],["Look back","Hold X"],["Reset car","B"],["Pause","Menu"],["Start","A"]]},{device:"Touch",rows:[["Steer","◀ ▶ pads"],["Throttle","GAS"],["Brake","BRAKE"],["Camera","CAM"],["Pause","II"],["Start","Tap START"]]}],bh="apex-hud-style",ky="#b445ff",Eh="#1fd26e";function vt(n,t,e){const i=document.createElement(n);return t&&(i.className=t),e!==void 0&&(i.textContent=e),i}const Nn=n=>({el:n,v:"\0"});function Fn(n,t){n.v!==t&&(n.v=t,n.el.textContent=t)}function po(n,t){n.v!==t&&(n.v=t,n.el.style.transform=t)}const $n=(n,t)=>n.classList.toggle("ah-off",!t);function Gy(n,t){let e=document.getElementById(bh);const i=!e;e||(e=document.createElement("style"),e.id=bh,e.textContent=zy,document.head.append(e));const s=typeof matchMedia=="function"?matchMedia("(prefers-reduced-motion: reduce)"):null,r=()=>s?.matches??!1,o=(X,et,ft)=>{!r()&&typeof X.animate=="function"&&X.animate(et,{duration:ft,easing:"cubic-bezier(.2,.8,.2,1)"})},a=vt("div","ah ah-inmenu"),l=vt("div","ah-race");a.append(l),n.append(a);const c=vt("div","ah-tower hud");c.id="ah-tower";const u=vt("div","ah-tw-h");u.append(vt("span","","APEX GP"));const f=Nn(vt("span","ah-lbl","GRID"));u.append(f.el);const h=vt("div","ah-tw-b");c.append(u,h);let d=new Map,p=null,g=-1,v=-2;function m(X){h.textContent="",d=new Map,h.style.setProperty("--n",String(X.length));for(let et=0;et<X.length;et++){const ft=vt("div","ah-tw-p",String(et+1));ft.style.transform=`translateY(${et*100}%)`,h.append(ft)}for(const et of X){const ft=vt("div","ah-row");ft.style.setProperty("--tc",Vl(et.livery.primary)),ft.classList.toggle("me",et.isPlayer);const Rt=vt("i","fl ah-off"),Lt=vt("span","gp");ft.append(vt("i","st"),vt("span","cd",et.livery.name),Rt,Lt),h.append(ft),d.set(et.id,{el:ft,fl:Rt,gap:Nn(Lt),tf:{el:ft,v:""},car:et})}p=X,g=X.length,v=-2}const S=vt("div","ah-tr"),_=vt("div","ah-tp hud");_.id="ah-timing";const x=vt("div","ah-tp-main"),R=vt("span"),b=Nn(vt("span","lv","1/3"));R.append(vt("span","ah-lbl","LAP "),b.el);const w=Nn(vt("span","cur","0:00.000"));x.append(R,w.el);const E=vt("div","ah-tp-sub"),y=vt("span","ah-lbl","LAST"),M=Nn(vt("b"));y.append(M.el);const A=vt("span","ah-lbl","BEST"),z=Nn(vt("b"));A.append(z.el),E.append(y,A),_.append(x,E);const D=vt("div","ah-tr-below"),O=vt("div","ah-delta hud ah-off");O.id="ah-delta";const k=vt("div","ah-toasts");k.setAttribute("aria-live","polite"),D.append(O,k),S.append(_,D);const P=vt("div","ah-tc"),U=vt("div","ah-pos hud");U.id="ah-position";const L=Nn(vt("span","pv","P1")),q=Nn(vt("span","pt","/8"));U.append(L.el,q.el);const Z=vt("div","ah-cam hud ah-off");Z.id="ah-camera",P.append(U,Z);const j=vt("div","ah-lights hud ah-off");j.id="ah-lights",j.setAttribute("aria-hidden","true");const $=[];for(let X=0;X<5;X++){const et=vt("div","ah-lu");et.append(vt("i","ah-bulb"),vt("i","ah-bulb")),$.push(et),j.append(et)}const it=vt("div","ah-bn hud ah-off");it.id="ah-banner",it.setAttribute("aria-live","polite");const H=vt("div","k"),G=vt("div","m");it.append(H,G);const st=vt("div","ah-ww hud ah-off","WRONG WAY");st.id="ah-wrongway";const ot=vt("div","ah-dash hud");ot.id="ah-dash";const yt=vt("div","ah-ot ah-off","OFF TRACK · REJOIN SAFELY"),mt=vt("div","ah-leds"),_t=[];for(let X=0;X<wo;X++){const et=Iy(X),ft=vt("i",`ah-led ${et==="green"?"g":et==="red"?"r":"b"}`);_t.push(ft),mt.append(ft)}const Ot=vt("div","ah-rpm"),nt=vt("i");Ot.append(nt);const ut=vt("div","ah-dm"),N=(X,et)=>{const ft=vt("div",`ah-bar ${X}`),Rt=vt("div","tr"),Lt=vt("i");return Rt.append(Lt),ft.append(Rt,vt("span","ah-lbl",et)),{b:ft,f:{el:Lt,v:""}}},Tt=N("brk","BRK"),dt=N("thr","THR"),At=vt("div","ah-spd"),St=Nn(vt("span","v","0"));At.append(St.el,vt("span","ah-lbl","KM/H"));const Gt=vt("div","ah-gear"),Nt=Nn(vt("span","v","N"));Gt.append(Nt.el,vt("span","ah-lbl","GEAR")),ut.append(Tt.b,At,Gt,dt.b),ot.append(yt,mt,Ot,ut);const I={el:nt,v:""},T=Oy(t),J=Nn(vt("div","ah-fps","")),rt=vt("div","ah-mute hud ah-off","SOUND OFF");rt.id="ah-muted",l.append(c,S,P,j,it,st,ot,T.el,J.el),a.append(rt);let lt=0,at=-1,kt=!1;const bt=new WeakSet;let Ut=null,Jt="",gt=-1,zt=-1,Yt=-1,$t=!0,Ft=null,se=0,Zt=0,he=[],V=[],Et=-1,F=-1,W=0,ct=0,pt=-1,Ct=null,Pt=0;const Kt=[];let ht=-1;const Vt=[];function ne(X){H.textContent=X.k,H.classList.toggle("ah-off",!X.k),G.textContent=X.m,it.style.setProperty("--c",X.c),it.classList.toggle("pu",!!X.purple),$n(it,!0),ht=lt+X.ms/1e3,o(it,[{opacity:0,transform:"translateX(-50%) scale(1.12)"},{opacity:1,transform:"translateX(-50%) scale(1)"}],180)}function Ee(X){if(ht<0){ne(X);return}Kt.push(X),Kt.length>3&&Kt.shift()}function ge(){if(ht>=0&&lt>=ht){const X=Kt.shift();X?ne(X):(ht=-1,$n(it,!1))}}function xe(X,et,ft,Rt=2500){const Lt=lt+Rt/1e3,wt=Vt.find(le=>le.key===X);if(wt){wt.el.textContent=et,wt.el.className=`ah-toast hud ${ft}`,wt.until=Lt,k.prepend(wt.el),Vt.splice(Vt.indexOf(wt),1),Vt.unshift(wt);return}const Wt=vt("div",`ah-toast hud ${ft}`,et);for(k.prepend(Wt),Vt.unshift({key:X,el:Wt,until:Lt});Vt.length>4;)Vt.pop()?.el.remove()}function gn(){for(let X=Vt.length-1;X>=0;X--)lt>=Vt[X].until&&(Vt[X].el.remove(),Vt.splice(X,1))}function Ie(X,et){O.textContent=Ay(X),O.className=`ah-delta hud ${et}`,Zt=lt+3}function Me(){he=[],V=[],gt=-1,Zt=0,Kt.length=0,ht=-1,$n(it,!1);for(const X of Vt)X.el.remove();Vt.length=0,Et=F=-1,Pt=0}function fe(X,et,ft){switch(X.type){case"go":gt=lt+1,Kt.length=0,ne({k:"LIGHTS OUT",m:"GO!",c:Eh,ms:1300});break;case"checkpoint":if(X.carId!==ft.id)break;if(he[X.index]=X.split,V[X.index]!==void 0){const Rt=X.split-V[X.index];Ie(Rt,Rt<=0?"g":"r")}break;case"lap":{if(X.carId!==ft.id){if(X.best){const wt=et.cars.find(Wt=>Wt.id===X.carId);xe("fl",`FASTEST LAP · ${wt?.livery.name??""} ${Ui(X.lapTime)}`,"pu",3e3)}break}X.personalBest&&(V=he.slice(),Pt>0&&Ie(X.lapTime-Pt,X.best?"pu":"g")),he=[];const Rt=X.best?"FASTEST LAP":X.personalBest&&X.lap>1?"PERSONAL BEST":`LAP ${X.lap}`,Lt=X.best?ky:X.personalBest&&X.lap>1?Eh:"#ffffff";Ee({k:Rt,m:Ui(X.lapTime),c:Lt,ms:1800,purple:X.best}),X.lap===et.laps-1&&Ee({k:`LAP ${et.laps}/${et.laps}`,m:"FINAL LAP",c:"#ffffff",ms:1500});break}case"finish":X.carId===ft.id&&Ee({k:"CHEQUERED FLAG",m:`P${X.position}`,c:"#ffffff",ms:2500});break}}function Ke(X,et,ft,Rt){const Lt=typeof performance<"u"?performance.now():Date.now(),wt=at<0?0:Math.min(.1,Math.max(0,(Lt-at)/1e3));at=Lt,kt||(lt+=wt);const Wt=X.phase;(X!==Ut||(Wt==="menu"||Wt==="countdown")&&(Jt==="racing"||Jt==="finished"))&&Me(),Ut=X,a.classList.toggle("ah-inmenu",Wt==="menu"),Jt=Wt;for(const oe of X.events)bt.has(oe)||(bt.add(oe),fe(oe,X,et));Pt=et.bestLapTime,ge(),gn();const ce=Wt==="racing"||Wt==="finished";(X.cars!==p||X.cars.length!==g)&&m(X.cars);const ye=X.order[0];Fn(f,ce&&ye?`LAP ${Mh(ye.lap,X.laps,ye.finished)}`:"GRID");const Qt=X.fastestLap?.carId??-1;for(let oe=0;oe<X.order.length;oe++){const Hn=X.order[oe],We=d.get(Hn.id);if(!We)continue;po(We.tf,`translateY(${oe*100}%)`);let Pn="";ce&&(Pn=Ty(Hn.gapToLeader,oe===0,ye?wy(ye.raceDistance,Hn.raceDistance,t.length):0)),Fn(We.gap,Pn),We.el.classList.toggle("fin",Hn.finished)}if(Qt!==v){for(const oe of d.values())$n(oe.fl,oe.car.id===Qt);v=Qt}Fn(b,Mh(et.lap,X.laps,et.finished));const Ht=Wt==="racing"&&!et.finished?X.time-et.lapStartTime:et.finished?et.lastLapTime:0;Fn(w,Ui(Ht)),Fn(M,Ui(et.lastLapTime,!0)),Fn(z,Ui(et.bestLapTime,!0));const Oe=Qt===et.id&&et.bestLapTime>0;z.el.classList.toggle("pu",Oe),z.el.classList.toggle("pb",!Oe&&et.bestLapTime>0);const re=et.lastLapTime>0&&et.lastLapTime===et.bestLapTime;M.el.classList.toggle("pu",re&&Oe),M.el.classList.toggle("pb",re&&!Oe),$n(O,lt<Zt);const te=et.position;if(Fn(L,`P${te}`),Fn(q,`/${X.cars.length}`),te!==pt&&(pt>0&&ce&&o(U,[{transform:"scale(1.18)"},{transform:"scale(1)"}],260),pt=te),Wt==="racing"&&!et.finished)if(te!==F)F=te,W=lt;else if(Et>0&&F!==Et&&lt-W>=.35){const oe=F<Et;xe("pos",`${oe?"▲ GAINED":"▼ LOST"} P${F}`,oe?"g":"r"),Et=F}else Et<0&&(Et=te);else Et=F=te;Ft!==null&&ft!==Ft&&(Z.textContent=Uy[ft]??ft,se=lt+1.5),Ft=ft,$n(Z,lt<se);const ke=Wt==="countdown"||gt>=0&&lt<gt;$n(j,ke);const Se=Wt==="countdown"?X.lights:0;if(Se!==zt){for(let oe=0;oe<$.length;oe++)$[oe].classList.toggle("on",oe<Se);Se>zt&&Se>0&&o($[Se-1],[{transform:"scale(1.08)"},{transform:"scale(1)"}],140),zt=Se}$n(st,Wt==="racing"&&X.playerWrongWay),$n(yt,Wt==="racing"&&et.surface==="grass"&&!X.playerWrongWay),Fn(St,Cy(et.speed)),Fn(Nt,Ry(et.gear,et.speed));const Gn=Math.round(Math.max(0,Math.min(1,(et.rpm-3e3)/1e4))*100)/100;po(I,`scaleX(${Gn})`);const ae=Dy(et.rpm,lt,r());if(ae.lit!==Yt){for(let oe=0;oe<_t.length;oe++)_t[oe].classList.toggle("lit",oe<ae.lit);Yt=ae.lit}ae.on!==$t&&(mt.classList.toggle("blink",!ae.on),$t=ae.on),po(dt.f,`scaleY(${Math.round(Math.max(0,Math.min(1,et.throttle))*40)/40})`),po(Tt.f,`scaleY(${Math.round(Math.max(0,Math.min(1,et.brake))*40)/40})`),Wt!=="menu"&&T.draw(X.cars),(lt>=ct||J.v==="\0")&&(Fn(J,Number.isFinite(Rt)&&Rt>0?`${Math.round(Rt)} FPS`:""),ct=lt+.5)}let _e=null,De=null,Ae=null;function Ve(X){let et=!1;return()=>{et||(et=!0,X())}}function Fr(X){X.addEventListener("keydown",et=>{const Rt=["ArrowDown","ArrowRight","ArrowUp","ArrowLeft"].indexOf(et.key);if(Rt<0)return;const Lt=[...X.querySelectorAll("button")];if(Lt.length===0)return;const wt=Lt.indexOf(document.activeElement),Wt=wt<0?0:(wt+(Rt<2?1:-1)+Lt.length)%Lt.length;Lt[Wt].focus(),et.preventDefault()})}function bn(X,et,ft,Rt){const Lt=vt("button",ft?"ah-btn alt":"ah-btn");return Lt.type="button",Lt.append(document.createTextNode(X)),et&&Lt.append(vt("small","",et)),Lt.addEventListener("click",wt=>{wt.stopPropagation(),Rt()}),Lt}function C(X,et){const ft=vt("div",`ah-ov ${X}`);return ft.setAttribute("role","dialog"),ft.setAttribute("aria-label",et),Fr(ft),ft}function Y(X){Q();const et=C("ah-menu","Start menu"),ft=vt("div","ah-card"),Rt=vt("h1","ah-title");Rt.append(document.createTextNode("APEX "),vt("span","","GP"));const Lt=vt("p","ah-sub",`Grand Prix · ${Ut?.laps??dc} laps · ${t.length>=1e3?(t.length/1e3).toFixed(2)+" km":Math.round(t.length)+" m"} circuit`),wt=Ve(()=>{Q(),X()}),Wt=bn("START RACE","PRESS ENTER",!1,wt),le=vt("div","ah-ctl");for(const ye of By){const Qt=vt("section");Qt.append(vt("h3","",ye.device));const Ht=vt("ul");for(const[Oe,re]of ye.rows){const te=vt("li");te.append(vt("span","",Oe),vt("span","ah-key",re)),Ht.append(te)}Qt.append(Ht),le.append(Qt)}const ce=vt("p","ah-tip");ce.append(vt("b","","Tip: "),document.createTextNode("Brake in a straight line before the corner, then roll on the throttle at the exit. The grass costs grip.")),ft.append(Rt,Lt,Wt,le,ce),et.append(ft),a.append(et),_e=et}function Q(){_e?.remove(),_e=null}function tt(X,et,ft){if(De?.remove(),De=null,kt=X,a.classList.toggle("ah-paused",X),!X)return;const Rt=C("ah-pause","Paused"),Lt=vt("div","ah-card ah-center"),wt=vt("div","ah-stack");wt.append(bn("RESUME",null,!1,Ve(()=>{tt(!1,et,ft),et()})),bn("RESTART",null,!0,Ve(()=>{tt(!1,et,ft),ft()}))),Lt.append(vt("h2","ah-ptitle","PAUSED"),wt,vt("div","ah-hint","P / ESC / MENU TO RESUME")),Rt.append(Lt),a.append(Rt),De=Rt}function K(X,et){Mt();const ft=C("ah-results","Race classification"),Rt=vt("div","ah-card"),Lt=[...X.cars].sort((te,ke)=>te.finished!==ke.finished?te.finished?-1:1:te.finished&&ke.finished&&te.finishTime!==ke.finishTime?te.finishTime-ke.finishTime:te.position-ke.position),wt=Lt[0],Wt=X.cars.find(te=>te.isPlayer),le=X.fastestLap?.carId??-1,ce=Wt?Lt.indexOf(Wt)+1:0;Rt.append(vt("h2","ah-rt","RACE CLASSIFICATION")),Wt&&Rt.append(vt("p","ah-rs",`YOU FINISHED P${ce} OF ${Lt.length} · BEST LAP ${Ui(Wt.bestLapTime,!0)}`));const ye=vt("table","ah-tbl"),Qt=vt("thead"),Ht=vt("tr");for(const[te,ke]of[["POS","n"],["DRIVER",""],["TEAM","tm"],["TIME","n"],["BEST LAP","n"]]){const Se=vt("th",ke,te);Se.scope="col",Ht.append(Se)}Qt.append(Ht);const Oe=vt("tbody");Lt.forEach((te,ke)=>{const Se=vt("tr",te.isPlayer?"me":""),Gn=vt("td"),ae=vt("i","st");ae.style.setProperty("--tc",Vl(te.livery.primary)),Gn.append(ae,document.createTextNode(`${te.livery.name}  #${te.livery.number}`));const oe=vt("td",te.id===le?"n pu":"n",Ui(te.bestLapTime,!0));Se.append(vt("td","n",String(ke+1)),Gn,vt("td","tm",te.livery.team),vt("td","n",wt?Py(te,wt):"DNF"),oe),Oe.append(Se)}),ye.append(Qt,Oe);const re=vt("div","ah-stack");re.append(bn("RESTART","RACE AGAIN",!1,Ve(()=>{Mt(),et()}))),Rt.append(ye,re),ft.append(Rt),a.append(ft),Ae=ft}function Mt(){Ae?.remove(),Ae=null}return{update:Ke,showMenu:Y,hideMenu:Q,showPause:tt,showResults:K,hideResults:Mt,flash(X,et="#ffffff",ft=1200){ne({k:"",m:X,c:et,ms:ft})},setMuted(X){Ct!==null&&X!==Ct&&xe("mute",X?"SOUND OFF":"SOUND ON",X?"r":"g",1500),Ct=X,$n(rt,X)},dispose(){T.dispose(),a.remove(),i&&e?.remove()}}}function Hy({limit:n,perKeyLimit:t=1/0}){if(!Number.isInteger(n)||n<1)throw new RangeError("limit must be an integer of at least 1");if(t!==1/0&&(!Number.isInteger(t)||t<1))throw new RangeError("perKeyLimit must be an integer of at least 1");let e=1;const i=[],s=r=>i.reduce((o,a)=>o+(a.key===r?1:0),0);return{limit:n,get count(){return i.length},play(r,o){if(!Number.isFinite(o))throw new RangeError("priority must be a finite number");if(s(r)>=t)return{accepted:!1,handle:null,stolen:null};if(i.length<n){const c={id:e++,key:r,priority:o};return i.push(c),{accepted:!0,handle:c,stolen:null}}let a=i[0];for(const c of i)c.priority<a.priority&&(a=c);if(!(o>a.priority))return{accepted:!1,handle:null,stolen:null};i.splice(i.indexOf(a),1);const l={id:e++,key:r,priority:o};return i.push(l),{accepted:!0,handle:l,stolen:a}},stop(r){const o=i.findIndex(a=>a.id===r);return o<0?!1:(i.splice(o,1),!0)},active(){return[...i].sort((r,o)=>r.id-o.id)}}}function Vy(n){const t=()=>{document.hidden&&n()};return document.addEventListener("visibilitychange",t),addEventListener("blur",n),()=>{document.removeEventListener("visibilitychange",t),removeEventListener("blur",n)}}const wh=["pointerdown","touchend","keydown"];function Wy(n,t=window){const e=()=>{for(const i of wh)t.removeEventListener(i,e);n()};for(const i of wh)t.addEventListener(i,e)}const mr=253365520,Xy={light:{kind:"oneShot",source:"sine + square 440 Hz, 0.2 s",trigger:"RaceEvent 'light'",bus:"cue",priority:3,perKeyLimit:2,seedLabel:null},go:{kind:"oneShot",source:"sine + square 880 Hz, 0.7 s",trigger:"RaceEvent 'go'",bus:"cue",priority:3,perKeyLimit:1,seedLabel:null},finish:{kind:"oneShot",source:"C major arpeggio C5 E5 G5 C6, triangle + saw, 2 s",trigger:"RaceEvent 'finish' for the player",bus:"cue",priority:3,perKeyLimit:1,seedLabel:null},hit:{kind:"oneShot",source:"sine thud 95 -> 38 Hz + noise scrape bandpass 1.1 kHz, length and level from power",trigger:"RaceEvent 'hit' for the player",bus:"sfx",priority:2,perKeyLimit:3,seedLabel:"audio/vary"},lap:{kind:"oneShot",source:"sine chime E6 + B6 (+E7 on personal best), 0.9 s",trigger:"RaceEvent 'lap' for the player",bus:"cue",priority:2,perKeyLimit:1,seedLabel:null},shift:{kind:"oneShot",source:"crackle buffer (40 pops/s) slice -> highpass 500 Hz, 0.18 s",trigger:"player gear change (detected from CarState.gear)",bus:"sfx",priority:1,perKeyLimit:2,seedLabel:"audio/crackle"}},Xt={master:.6,limiter:{thresholdDb:-6,kneeDb:0,ratio:20,attack:.003,release:.15},bus:{world:.7,opponents:.6,sfx:.8,cue:.9},loopMax:{engine:.45,engineLope:.04,intake:.05,burble:.22,squeal:.32,wind:.22,kerb:.16,grass:.24},opponentMax:.25,opponentVoices:3,opponentRefDistance:6,opponentCutoff:150,oneShot:{light:.7,go:.8,lap:.45,finish:.55,hit:.9,shift:.35},duck:{light:{db:-8,hold:.25},go:{db:-10,hold:.6},lap:{db:-3,hold:.6},finish:{db:-8,hold:1.6}},oneShotLimit:8,retriggerS:.04,cylinders:6,idleRpm:4500,redlineRpm:12500,maxPan:.7,speedOfSound:343},Kf=n=>10**(n/20),Xe=(n,t)=>Number.isFinite(n)?n:t;function Mc(n,t=Xt.cylinders){return Math.max(0,Xe(n,0))/60*(t/2)}const qy=n=>de((Xe(n,Xt.idleRpm)-Xt.idleRpm)/(Xt.redlineRpm-Xt.idleRpm),0,1),Zf=()=>({freq:0,cutoff:0,gain:0,scream:0,burble:0,idle:0,intake:0});function Yy(n,t,e,i=Zf()){const s=qy(n),r=de(Xe(t,0),0,1),o=Math.abs(Xe(e,0));return i.freq=Mc(de(Xe(n,Xt.idleRpm),0,Xt.redlineRpm*1.1)),i.cutoff=700+2500*s+4500*r,i.gain=Math.min(Xt.loopMax.engine,.12+.18*s+.15*r),i.scream=Qe(8e3,Xt.redlineRpm,Xe(n,0))*(.4+.6*r),i.burble=(1-Qe(0,.2,r))*Qe(6500,9500,Xe(n,0))*Qe(5,15,o),i.idle=(1-Qe(.5,4,o))*(1-r),i.intake=r*(.3+.7*s),i}function $y(n,t){return!(n>=1)||!(t>=1)||n===t?0:t>n?1:-1}function Ky(n,t,e){const i=Math.abs(Xe(e,0));if(i<2)return 0;const s=Qe(3,9,Math.abs(Xe(n,0))),r=de(Xe(t,0),0,1),o=r>.85?(r-.85)/.15*.6*Math.min(1,i/40):0;return de(Math.max(s,o),0,1)}const Zy=n=>de((Xe(n,0)/Cr)**2,0,1),jy=n=>de(Math.abs(Xe(n,0))/1.6,4,45);function Jy(n,t){const e=Qe(1,25,Math.abs(Xe(t,0)));return{kerb:n==="kerb"?e:0,grass:n==="grass"?e:0}}function Qy(n,t=Xt.opponentRefDistance,e=Xt.opponentCutoff){const i=Xe(n,1/0);if(i>=e)return 0;const s=i<=t?1:t/i,r=de((e-i)/(e*.25),0,1);return s*r}function tS(n,t,e,i,s){const r=i-n,o=s-t,a=Math.sin(e),l=Math.cos(e),c=r*a+o*l,u=r*l-o*a;return Math.atan2(u,c)}const eS=(n,t=Xt.maxPan)=>de(-Math.sin(Xe(n,0))*t,-t,t);function nS(n,t){const e=n.x-t.x,i=n.z-t.z,s=Math.hypot(e,i);return s>1e-6?((t.vx-n.vx)*e+(t.vz-n.vz)*i)/s:0}function iS(n,t=Xt.speedOfSound){return de(t/(t-de(Xe(n,0),-.9*t,.9*t)),.7,1.4)}const cr=new Float64Array(16);function sS(n,t,e,i,s){const r=Math.min(e,16);let o=0;for(const a of t){if(a.isPlayer||a.id===n.id)continue;const l=Math.hypot(a.x-n.x,a.z-n.z);if(!(l<i))continue;let c;if(o<r)c=o++;else if(l<(cr[r-1]??1/0))c=r-1;else continue;for(;c>0&&(cr[c-1]??0)>l;)cr[c]=cr[c-1]??0,s[c]=s[c-1]??-1,c--;cr[c]=l,s[c]=a.id}return o}function rS(n,t,e){let i=0;for(let s=0;s<n.length;s++){const r=n[s]??-1;let o=!1;for(let a=0;a<e;a++)if(t[a]===r){o=!0;break}!o&&r!==-1&&(n[s]=-1,i|=1<<s)}for(let s=0;s<e;s++){const r=t[s]??-1;if(n.includes(r))continue;const o=n.indexOf(-1);if(o<0)break;n[o]=r,i|=1<<o}return i}function oS(n,t){for(let e=0;e<n.length;e++)n[e]=t.next()*2-1;return n}function Th(n,t,e,i,s){n.fill(0);const r=Math.max(1,Math.round(n.length/e*i)),o=Math.max(1,Math.round(s*4*e));for(let a=0;a<r;a++){const l=t.int(0,Math.max(0,n.length-1)),c=t.range(.3,1);for(let u=0;u<o&&l+u<n.length;u++){const f=Math.exp(-u/(s*e));n[l+u]=de((n[l+u]??0)+c*f*(t.next()*2-1),-1,1)}}return n}function aS(n,t){const e=new Float32Array(n),i=Math.tanh(t);for(let s=0;s<n;s++){const r=s/(n-1)*2-1;e[s]=Math.tanh(t*r)/i}return e}function Ah(n,t=.04,e=1.5){return{pitch:1+n.range(-t,t),gain:Kf(n.range(-e,e))}}const lS=n=>Rf(.1,Xt.opponentMax,de(Xe(n,0),0,1));function cS(){const n=globalThis;return n.AudioContext??n.webkitAudioContext??null}const Ha=()=>{};function uS(n){const t=Rn(mn(mr,"audio/graph")),e=(mt,_t)=>{const Ot=n.createGain();return Ot.gain.value=mt,(_t&&"value"in _t||_t)&&Ot.connect(_t),Ot},i=(mt,_t,Ot,nt)=>{const ut=n.createBiquadFilter();return ut.type=mt,ut.frequency.value=_t,ut.Q.value=Ot,ut.connect(nt),ut},s=(mt,_t,Ot)=>{const nt=n.createOscillator();return nt.type=mt,nt.frequency.value=_t,nt.connect(Ot),nt},r=(mt,_t)=>{const Ot=n.createBuffer(1,Math.max(1,Math.round(mt*n.sampleRate)),n.sampleRate);return _t(Ot.getChannelData(0)),Ot},o=[],a=n.createDynamicsCompressor();a.threshold.value=Xt.limiter.thresholdDb,a.knee.value=Xt.limiter.kneeDb,a.ratio.value=Xt.limiter.ratio,a.attack.value=Xt.limiter.attack,a.release.value=Xt.limiter.release,a.connect(n.destination);const l=e(Xt.master,a),c=e(1,l),u=e(Xt.bus.world,c),f=e(Xt.bus.sfx,l),h=e(Xt.bus.cue,l),d=e(Xt.bus.opponents,u),p=n.sampleRate,g=r(2,mt=>oS(mt,Rn(mn(mr,"audio/noise")))),v=r(1.5,mt=>Th(mt,Rn(mn(mr,"audio/crackle")),p,40,.003)),m=r(2,mt=>Th(mt,Rn(mn(mr,"audio/burble")),p,14,.006)),S=e(0,u),_=i("lowpass",1200,.9,S),x=e(1,_),R=n.createWaveShaper();R.curve=aS(1024,2.2),R.oversample="2x",R.connect(x);const b=e(.8,R),w=e(.5,b),E=e(.22,b),y=e(.3,b),M=e(0,b),A=Mc(Xt.idleRpm),z=[s("sawtooth",A,w),s("square",A*2,E),s("sawtooth",A/2,y),s("sawtooth",A*4,M)],D=[0,6,0,-5];z.forEach((mt,_t)=>{mt.detune.value=D[_t]??0}),o.push(...z);const O=e(0,S.gain);o.push(s("sine",11,O));const k=n.createBufferSource();k.buffer=g,k.loop=!0,o.push(k);const P=e(0,u);k.connect(i("bandpass",2600,1,e(1.5,P)));const U=e(0,u),L=i("bandpass",1300,9,e(5,U));k.connect(L);const q=e(0,u),Z=i("lowpass",300,.5,e(2,q));k.connect(Z);const j=e(0,u);k.connect(i("lowpass",220,.8,e(3,j)));const $=e(0,u),it=n.createBufferSource();it.buffer=m,it.loop=!0,it.connect(i("bandpass",700,.7,e(1.6,$))),o.push(it);const H=e(0,i("lowpass",320,.7,u));o.push(s("triangle",52,H));const G=e(0,H.gain),st=s("square",10,G);o.push(st);const ot=typeof n.createStereoPanner=="function",yt=[];for(let mt=0;mt<Xt.opponentVoices;mt++){let _t=d,Ot=null;ot&&(Ot=n.createStereoPanner(),Ot.connect(d),_t=Ot);const nt=e(0,_t),ut=i("lowpass",1500,.7,nt),N=s("sawtooth",A,ut),Tt=s("square",A*2,e(.3,ut));N.detune.value=t.range(-8,8),Tt.detune.value=t.range(-8,8),o.push(N,Tt),yt.push({osc1:N,osc2:Tt,filter:ut,gain:nt,pan:Ot})}for(const mt of o)mt.start();return{ctx:n,master:l,world:u,duck:c,sfx:f,cue:h,noiseBuf:g,crackleBuf:v,engOscs:z,engDetune:D,screamGain:M,shiftGain:x,engFilter:_,engOut:S,lopeDepth:O,intakeGain:P,burbleGain:$,squealFilter:L,squealGain:U,windFilter:Z,windGain:q,kerbLfo:st,kerbGain:H,kerbDepth:G,grassGain:j,opps:yt,loops:o}}function hS(){let n=null,t=!1,e=!1,i=!1,s=-1,r=0;const o=Hy({limit:Xt.oneShotLimit}),a=new Map,l=new Map,c=Rn(mn(mr,"audio/vary")),u=Zf(),f=new Array(Xt.opponentVoices).fill(-1),h=new Array(Xt.opponentVoices).fill(-1),d=[],p=()=>{if(!(!n||t||n.ctx.state==="running"||n.ctx.state==="closed"))try{const P=n.ctx.resume();P&&P.catch(Ha)}catch{}};function g(){if(!t){if(!n){const P=cS();if(!P)return;try{n=uS(new P)}catch{n=null;return}n.master.gain.value=e?0:Xt.master,i&&(n.world.gain.value=0)}p()}}if(typeof window<"u"&&typeof document<"u"&&typeof window.addEventListener=="function"){Wy(()=>g());const P=()=>{n?p():g()};for(const L of["pointerup","touchend","keydown"])window.addEventListener(L,P),d.push(()=>window.removeEventListener(L,P));d.push(Vy(()=>{n&&n.ctx.state==="running"&&n.ctx.suspend().catch(Ha)}));const U=()=>{document.hidden||p()};document.addEventListener("visibilitychange",U),window.addEventListener("focus",U),d.push(()=>{document.removeEventListener("visibilitychange",U),window.removeEventListener("focus",U)})}function v(P){const U=a.get(P);if(U){a.delete(P),o.stop(P);try{U.out.disconnect()}catch{}}}function m(P,U){const L=a.get(P);if(!L)return;const q=L.out.gain;q.cancelScheduledValues(U),q.setValueAtTime(q.value,U),q.linearRampToValueAtTime(0,U+.005);for(const Z of L.sources)try{Z.stop(U+.01)}catch{}}function S(P,U,L){if(!n||n.ctx.state==="closed")return;const q=Xy[P],Z=n.ctx.currentTime,j=l.get(P);if(j!==void 0&&Z-j<Xt.retriggerS)return;let $=0;for(const mt of o.active())mt.key===P&&$++;if($>=q.perKeyLimit){const mt=o.active().find(_t=>_t.key===P);if(!mt)return;m(mt.id,Z),o.stop(mt.id)}const it=o.play(P,q.priority);if(!it.accepted||!it.handle)return;it.stolen&&m(it.stolen.id,Z),l.set(P,Z);const H=n.ctx.createGain();H.gain.value=U,H.connect(q.bus==="cue"?n.cue:n.sfx);const{sources:G,end:st}=L(n.ctx,Z,H),ot=it.handle.id;a.set(ot,{out:H,sources:G});for(const mt of G)mt.stop(st);const yt=G[0];yt?yt.onended=()=>v(ot):v(ot)}function _(P,U,L,q,Z,j,$){const it=P.createGain();return it.gain.setValueAtTime(0,L),it.gain.linearRampToValueAtTime(q,L+Z),it.gain.setValueAtTime(q,L+Z+j),it.gain.linearRampToValueAtTime(0,L+Z+j+$),it.connect(U),it}function x(P,U,L){S(P,Xt.oneShot[P],(q,Z,j)=>{const $=_(q,j,Z,1,.005,L-.04,.035),it=q.createBiquadFilter();it.type="lowpass",it.frequency.value=U*5,it.connect($);const H=q.createOscillator();H.frequency.value=U,H.connect($);const G=q.createOscillator();G.type="square",G.frequency.value=U;const st=q.createGain();return st.gain.value=.12,G.connect(st).connect(it),H.start(Z),G.start(Z),{sources:[H,G],end:Z+L+.01}})}function R(P){if(!n)return;const U=de(Number.isFinite(P)?P:0,.05,1),L=Ah(c),q=n.noiseBuf;S("hit",Xt.oneShot.hit*(.35+.65*U)*L.gain,(Z,j,$)=>{const it=Z.createOscillator();it.frequency.setValueAtTime(95*L.pitch,j),it.frequency.exponentialRampToValueAtTime(38,j+.18),it.connect(_(Z,$,j,1,.003,.02,.28));const H=.25+.45*U,G=Z.createBufferSource();G.buffer=q,G.playbackRate.value=L.pitch;const st=Z.createBiquadFilter();return st.type="bandpass",st.frequency.value=1100*L.pitch,st.Q.value=1.2,G.connect(st).connect(_(Z,$,j,.6*U,.01,H*.4,H*.6)),it.start(j),G.start(j,c.range(0,1.2)),{sources:[it,G],end:j+Math.max(.32,H+.02)}})}function b(P){const U=P?[1318.5,1975.5,2637]:[1318.5,1975.5];S("lap",Xt.oneShot.lap,(L,q,Z)=>{const j=[];return U.forEach(($,it)=>{const H=L.createOscillator();H.frequency.value=$;const G=q+it*.09;H.connect(_(L,Z,G,.5,.004,.05,.75)),H.start(G),j.push(H)}),{sources:j,end:q+(U.length-1)*.09+.85}})}function w(){const P=[523.25,659.25,783.99,1046.5];S("finish",Xt.oneShot.finish,(U,L,q)=>{const Z=U.createBiquadFilter();Z.type="lowpass",Z.frequency.value=2600,Z.connect(q);const j=[],$=L+1.6;return P.forEach((it,H)=>{const G=L+H*.12,st=_(U,Z,G,.28,.01,$-G-.01,.4),ot=U.createOscillator();ot.type="triangle",ot.frequency.value=it,ot.connect(st);const yt=U.createOscillator();yt.type="sawtooth",yt.frequency.value=it,yt.detune.value=4;const mt=U.createGain();mt.gain.value=.15,yt.connect(mt).connect(st),ot.start(G),yt.start(G),j.push(ot,yt)}),{sources:j,end:$+.42}})}function E(P){if(!n)return;const U=n.crackleBuf;S("shift",Xt.oneShot.shift*P,(L,q,Z)=>{const j=L.createBufferSource();j.buffer=U,j.playbackRate.value=Ah(c,.06).pitch;const $=L.createBiquadFilter();return $.type="highpass",$.frequency.value=500,j.connect($).connect(_(L,Z,q,1,.003,.08,.09)),j.start(q,c.range(0,Math.max(0,U.duration-.25))),{sources:[j],end:q+.19}})}function y(P,U){if(!n)return;const L=n.ctx.currentTime,q=n.duck.gain;q.cancelScheduledValues(L),q.setValueAtTime(q.value,L),q.setTargetAtTime(Kf(P),L,.02),q.setTargetAtTime(1,L+U,.15)}function M(P,U){if(!n)return;const L=n.ctx.currentTime;for(let Z=0;Z<n.engOscs.length;Z++){const j=n.engOscs[Z].detune,$=n.engDetune[Z]??0;j.cancelScheduledValues(L),j.setValueAtTime($,L),j.setTargetAtTime($+(P>0?-220:160),L,.01),j.setTargetAtTime($,L+.04,.05)}const q=n.shiftGain.gain;q.cancelScheduledValues(L),q.setValueAtTime(q.value,L),q.setTargetAtTime(P>0?.35:.7,L,.008),q.setTargetAtTime(1,L+.045,.04),(P<0||U>8e3)&&E(P<0?1:.7)}function A(P,U,L,q){const Z=sS(U,L,Xt.opponentVoices,Xt.opponentCutoff,f),j=rS(h,f,Z);for(let $=0;$<P.opps.length;$++){const it=P.opps[$],H=h[$]??-1;let G=null;if(H!==-1){for(const Ot of L)if(Ot.id===H){G=Ot;break}}if(!G){it.gain.gain.setTargetAtTime(0,q,.1);continue}const st=Math.hypot(G.x-U.x,G.z-U.z),ot=Qy(st),yt=Mc(G.rpm)*iS(nS(U,G)),mt=j&1<<$?.015:.04;it.osc1.frequency.setTargetAtTime(yt,q,mt),it.osc2.frequency.setTargetAtTime(yt*2,q,mt);const _t=de(G.throttle,0,1);it.filter.frequency.setTargetAtTime(Rf(4e3,900,de(st/Xt.opponentCutoff,0,1))*(.6+.4*_t),q,.06),it.gain.gain.setTargetAtTime(lS(_t)*ot,q,.06),it.pan&&it.pan.pan.setTargetAtTime(eS(tS(U.x,U.z,U.heading,G.x,G.z)),q,.05)}}function z(P,U,L,q){if(t)return;const Z=$y(s,P.gear);if(s=P.gear,!n){i=q;return}const j=n,$=j.ctx.currentTime;if(q!==i&&(i=q,j.world.gain.setTargetAtTime(i?0:Xt.bus.world,$,.08)),i)return;Z!==0&&M(Z,P.rpm),Yy(P.rpm,P.throttle,P.speed,u);const[it,H,G,st]=j.engOscs;it.frequency.setTargetAtTime(u.freq,$,.03),H.frequency.setTargetAtTime(u.freq*2,$,.03),G.frequency.setTargetAtTime(u.freq/2,$,.03),st.frequency.setTargetAtTime(u.freq*4,$,.03),j.screamGain.gain.setTargetAtTime(u.scream*.18,$,.06),j.engFilter.frequency.setTargetAtTime(u.cutoff,$,.06),j.engOut.gain.setTargetAtTime(u.gain,$,.06),j.lopeDepth.gain.setTargetAtTime(u.idle*Xt.loopMax.engineLope,$,.1),j.intakeGain.gain.setTargetAtTime(u.intake*Xt.loopMax.intake,$,.06),j.burbleGain.gain.setTargetAtTime(u.burble*Xt.loopMax.burble,$,.08);const ot=Ky(P.slip,P.brake,P.speed);r=(r+(Number.isFinite(L)?L:0)*7)%(Math.PI*2),j.squealFilter.frequency.setTargetAtTime(1250+250*ot+60*Math.sin(r),$,.05),j.squealGain.gain.setTargetAtTime(ot*Xt.loopMax.squeal,$,.05);const yt=Zy(P.speed);j.windFilter.frequency.setTargetAtTime(300+1400*yt,$,.1),j.windGain.gain.setTargetAtTime(yt*Xt.loopMax.wind,$,.1);const mt=Jy(P.surface,P.speed);j.kerbLfo.frequency.setTargetAtTime(jy(P.speed),$,.05),j.kerbGain.gain.setTargetAtTime(mt.kerb*Xt.loopMax.kerb,$,.03),j.kerbDepth.gain.setTargetAtTime(mt.kerb*Xt.loopMax.kerb,$,.03),j.grassGain.gain.setTargetAtTime(mt.grass*Xt.loopMax.grass,$,.06),A(j,P,U,$)}function D(P,U){if(!(t||!n))switch(P.type){case"light":x("light",440,.2),y(Xt.duck.light.db,Xt.duck.light.hold);break;case"go":x("go",880,.7),y(Xt.duck.go.db,Xt.duck.go.hold);break;case"hit":P.carId===U&&R(P.power);break;case"lap":P.carId===U&&(b(P.personalBest||P.best),y(Xt.duck.lap.db,Xt.duck.lap.hold));break;case"finish":P.carId===U&&(w(),y(Xt.duck.finish.db,Xt.duck.finish.hold));break}}function O(P){e=P,n&&n.master.gain.setTargetAtTime(P?0:Xt.master,n.ctx.currentTime,.03)}function k(){if(t)return;t=!0;for(const U of d)U();if(d.length=0,!n)return;const P=n;n=null;for(const U of P.loops)try{U.stop()}catch{}for(const U of a.values())for(const L of U.sources)try{L.stop()}catch{}a.clear();try{P.ctx.close().catch(Ha)}catch{}}return{unlock:g,update:z,event:D,setMuted:O,get muted(){return e},dispose:k,debug(){const P=o.active();return{state:n?n.ctx.state:"none",activeVoices:P.length,voiceLimit:o.limit,activeKeys:P.map(U=>U.key),muted:e,paused:i}}}}const fS=1e-9;class dS{constructor(t=60,e=5){this.hz=t,this.maxStepsPerFrame=e}hz;maxStepsPerFrame;acc=0;advance(t){this.acc+=Math.min(t,250);const e=1e3/this.hz;let i=0;for(;this.acc+fS>=e&&i<this.maxStepsPerFrame;)this.acc=Math.max(0,this.acc-e),i++;return i===this.maxStepsPerFrame&&(this.acc=0),i}get alpha(){return Math.min(.999,this.acc*this.hz/1e3)}reset(){this.acc=0}}const Fo=new URLSearchParams(location.search),jf=Fo.has("auto"),To=Fo.get("quality"),Jf=To==="low"||To==="medium"||To==="high",Qf=Jf?To:"medium",td=["low","medium","high"];let Va=td.indexOf(Qf),mo=0;const Rh=5,pS=[.97,.95,.94,.92,.9,.88,.86],mS=document.getElementById("app"),ed=document.getElementById("hud"),rn=r_(),kn=w1(mS,Qf),Wl=yM(rn,{anisotropy:Math.min(8,kn.renderer.capabilities.getMaxAnisotropy())});kn.scene.add(Wl.group);const gS=F1(kn.scene),Oo=fy(ed),yi=Gy(ed,rn),Fi=hS();matchMedia("(pointer: coarse)").matches&&Oo.setTouchVisible(!0);const go=new B;let Ch=0;const Zn=Ey(kn.camera,{occlude(n,t,e){for(let i=1;i<=e;i+=.5){if(go.copy(n).addScaledVector(t,i),go.y>1.6)continue;const s=rn.project(go.x,go.z,Ch);if(Ch=s.index,s.dist>rn.barrierOffset-.6)return i}return null}});dr.includes(Fo.get("cam"))&&Zn.setMode(Fo.get("cam"));const qe=[],Rs=[],yc=[],Os=new Float64Array(wf*3);let dn;function nd(n){if(n===0)return Rh;const t=n-1;return t<Rh?t:t+1}for(let n=0;n<wf;n++){const t=rn.grid[nd(n)],e=Tf(n,zn[n],n===0,t.x,t.z,t.heading);qe.push(e);const i=QM(zn[n]);kn.scene.add(i.group),Rs.push(i),yc.push(null)}function id(n){for(const t of qe){const e=rn.grid[nd(t.id)];Object.assign(t,Tf(t.id,t.livery,t.isPlayer,e.x,e.z,e.heading));const i=rn.project(t.x,t.z);t.trackIndex=i.index,t.trackS=i.s,t.trackLat=i.lat;const s=t.isPlayer?.96:pS[t.id-1];yc[t.id]=t.isPlayer&&!jf?null:Ff(t,rn,s,n*31+t.id)}dn=F_(rn,qe,dc,n),Sc(),Zn.snap(qe[0])}function Sc(){for(const n of qe)Os[n.id*3]=n.x,Os[n.id*3+1]=n.z,Os[n.id*3+2]=n.heading}let fn="menu",An=!1,sd=1,Xl=!1,ql=null;const Ao=[],vS={steer:0,throttle:0,brake:0};let br=0;function Lr(){fn==="race"&&dn.phase!=="menu"||(Fi.unlock(),yi.hideMenu(),yi.hideResults(),id(sd++),Xl=!1,ql=null,An=!1,yi.showPause(!1,bc,Ir),fn="race",O_(dn))}function bc(){An=!1,yi.showPause(!1,bc,Ir)}function Ir(){fn="menu",Lr()}function xS(){fn==="race"&&(An=!An,yi.showPause(An,bc,Ir))}id(sd);jf?Lr():yi.showMenu(Lr);addEventListener("pointerdown",()=>Fi.unlock(),{once:!0});addEventListener("keydown",()=>Fi.unlock(),{once:!0});let rd=0;function _S(){if(rd++,fn==="menu"||An)return;Sc();const n=Df(dn),t=qe[0];for(const e of qe){let i=vS;if(n){const s=yc[e.id];s?i=Bu(s,e,qe,rn,ys):e.isPlayer&&e.finished?(ql??=Ff(e,rn,.8,99),i=Bu(ql,e,qe,rn,ys)):i=Oo.sampleDrive(ys)}else e.isPlayer&&Oo.sampleDrive(ys);y_(e,i,ys,rn)}b_(qe),z_(dn,rn,ys);for(const e of dn.events)Ao.push(e);t.impact>3&&(br=Math.min(1,br+t.impact/40))}let Ro=60,vo=0,Wa=0;const ur={...qe[0]};function MS(n,t){const e=Oo.sampleButtons();e.mute&&(Fi.setMuted(!Fi.muted),yi.setMuted(Fi.muted)),fn==="menu"&&e.start?Lr():fn==="results"&&e.start&&Ir(),e.pause&&xS(),e.cameraNext&&Zn.next();const i=qe[0];e.reset&&fn==="race"&&!An&&Df(dn)&&(E_(i,rn),Zn.snap(i),Sc());const s=fn==="menu"||An?1:n;for(let r=0;r<qe.length;r++){const o=qe[r],a=Rs[r];a.update(o,An?0:t);const l=Os[r*3],c=Os[r*3+1];let u=o.heading-Os[r*3+2];u=Math.atan2(Math.sin(u),Math.cos(u)),a.group.position.x=l+(o.x-l)*s,a.group.position.z=c+(o.z-c)*s,a.group.rotation.y=o.heading-u*(1-s)}Rs[0].setCockpitView(Zn.mode==="cockpit"),br>0&&(Zn.addTrauma(br),br=0),Object.assign(ur,i),ur.x=Rs[0].group.position.x,ur.z=Rs[0].group.position.z,ur.heading=Rs[0].group.rotation.y,Zn.update(ur,t,e.lookBack),Wl.setStartLights(dn.lights,dn.phase==="racing"||dn.phase==="finished"),Wl.update(t,kn.camera.position),gS.update(qe,An?0:t,kn.camera),Fi.update(i,qe,t,An||fn==="menu");for(const r of Ao)Fi.event(r,i.id);dn.events=Ao.slice(),Ao.length=0,yi.update(dn,i,Zn.mode,Ro),fn==="race"&&i.finished&&!Xl&&(Xl=!0,setTimeout(()=>{fn="results",yi.showResults(dn,Ir)},2500)),vo+=t,Wa++,vo>=.5&&(Ro=Wa/vo,vo=0,Wa=0,!Jf&&fn==="race"&&Ro<50&&Va>0?(mo+=.5,mo>=2&&(Va--,kn.setQuality(td[Va]),mo=0)):mo=0),kn.render(t,i)}const Ph=new dS(Ef,e_);let Lh=performance.now();function od(){const n=performance.now(),t=Math.max(0,n-Lh);Lh=n;for(let e=Ph.advance(t);e>0;e--)_S();MS(Ph.alpha,Math.min(.1,t/1e3)),requestAnimationFrame(od)}requestAnimationFrame(od);window.__game={get race(){return dn},get cars(){return qe},get screen(){return fn},get paused(){return An},get ticks(){return rd},get camera(){return Zn.mode},get fps(){return Ro},get drawCalls(){return kn.renderer.info.render.calls},start:Lr,setCamera:n=>Zn.setMode(n),setQuality:n=>kn.setQuality(n)};
