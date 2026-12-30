var ye=Object.create;var X=Object.defineProperty;var ge=Object.getOwnPropertyDescriptor;var we=Object.getOwnPropertyNames;var be=Object.getPrototypeOf,Me=Object.prototype.hasOwnProperty;var Re=(m,e)=>()=>{try{return e||m((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};var ze=(m,e,t,a)=>{if(e&&typeof e=="object"||typeof e=="function")for(let c of we(e))!Me.call(m,c)&&c!==t&&X(m,c,{get:()=>e[c],enumerable:!(a=ge(e,c))||a.enumerable});return m};var F=(m,e,t)=>(t=m!=null?ye(be(m)):{},ze(e||!m||!m.__esModule?X(t,"default",{value:m,enumerable:!0}):t,m));var L=Re((Ke,Y)=>{Y.exports=globalThis.hpuParts});var u=F(L(),1),k=F(L(),1);var Z=`
uniform sampler2D uRaw;
out vec4 color;
float off(vec4 t) { return dot(t.gba, vec3(1.0, 1.0 / 255.0, 1.0 / 65025.0)); }
void main() {
ivec2 at = ivec2(gl_FragCoord.xy), top = textureSize(uRaw, 0) - 1;
vec4 mid = texelFetch(uRaw, at, 0);
float far = off(mid), sum = 0.0, all = 0.0;
float l = far - off(texelFetch(uRaw, max(at - ivec2(1, 0), ivec2(0)), 0)), r = off(texelFetch(uRaw, min(at + ivec2(1, 0), top), 0)) - far;
float d = far - off(texelFetch(uRaw, max(at - ivec2(0, 1), ivec2(0)), 0)), u = off(texelFetch(uRaw, min(at + ivec2(0, 1), top), 0)) - far;
vec2 grow = vec2(at.x == 0 || at.x < top.x && abs(r) < abs(l) ? r : l, at.y == 0 || at.y < top.y && abs(u) < abs(d) ? u : d);
float room = 0.00012 + far * 0.004 + (abs(grow.x) + abs(grow.y)) * 0.5;
for (int x = -2; x < 2; x++) for (int y = -2; y < 2; y++) {
vec4 t = texelFetch(uRaw, clamp(at + ivec2(x, y), ivec2(0), top), 0);
float w = max(0.0, 1.0 - abs(off(t) - far - dot(grow, vec2(x, y))) / room);
sum += t.r * w;
all += w;
}
color = vec4(all > 0.0 ? sum / all : mid.r, mid.gba);
}
`;var ee=`
uniform highp sampler2D uDepth;
uniform vec4 uLens;
uniform vec2 uRange;
out vec4 color;
const float REACH = 1.7, FAR = 90.0;
const int TAPS = 12;
float ahead(ivec2 i) { return uRange.y / (texelFetch(uDepth, i, 0).r * 2.0 - 1.0 + uRange.x); }
vec3 spot(ivec2 i, vec2 size) {
float z = ahead(i);
vec2 q = (vec2(i) + 0.5) / size * 2.0 - 1.0;
return vec3((q + uLens.zw) * uLens.xy * z, -z);
}
void main() {
ivec2 at = ivec2(gl_FragCoord.xy), room = textureSize(uDepth, 0);
vec2 size = vec2(room);
vec3 p = spot(at, size);
float far = length(p);
if (far >= FAR) { color = vec4(1.0); return; }
ivec2 top = room - 1;
vec3 r = spot(min(at + ivec2(1, 0), top), size) - p, l = p - spot(max(at - ivec2(1, 0), ivec2(0)), size), u = spot(min(at + ivec2(0, 1), top), size) - p, d = p - spot(max(at - ivec2(0, 1), ivec2(0)), size);
bool right = at.x == 0 || at.x < top.x && abs(r.z) < abs(l.z), above = at.y == 0 || at.y < top.y && abs(u.z) < abs(d.z);
vec3 n = normalize(cross(right ? r : l, above ? u : d));
float wide = min(REACH / (uLens.y * -p.z) * size.y * 0.5, size.y * 0.22), sum = 0.0;
if (wide > 1.5) {
ivec2 c = at & 3;
float turn = float((c.x * 4 + c.y * 7 + (c.x ^ c.y) * 5) & 15) * 0.3926991;
for (int i = 0; i < TAPS; i++) {
float a = (float(i) + 0.5) / float(TAPS), w = a * 43.98 + turn;
vec3 v = spot(clamp(at + ivec2(vec2(cos(w), sin(w)) * wide * a), ivec2(0), top), size) - p;
float vv = dot(v, v), vn = dot(v, n) - (0.012 + 0.0009 * far);
float near = max(0.0, 1.0 - vv / (REACH * REACH));
sum += near * near * max(0.0, vn) / (sqrt(vv) + 0.02);
}
}
float open = clamp(1.0 - sum / float(TAPS) * 4.4, 0.3, 1.0), m = far / FAR;
vec3 pack = fract(m * vec3(1.0, 255.0, 65025.0));
pack.xy -= pack.yz / 255.0;
color = vec4(open, pack);
}
`;async function B(m,e,t,a,c){let l=new Map;e.traverse(i=>{let r=i,o=r.isMesh&&!Array.isArray(r.material)&&r.geometry.index?.array!==null?c(r.material):null;o&&l.set(`${o.uuid} ${Object.keys(r.geometry.attributes).sort()}`,[r,o])});for(let[i,r]of l.values()){if(await new Promise(p=>setTimeout(p,24)),!i.parent||i.geometry.index?.array===null)continue;let o=m.getRenderTarget(),s=[i.material,i.visible,i.frustumCulled,i.onBeforeRender],n=i;n.isBatchedMesh&&(i.onBeforeRender=()=>{[n._multiDrawStarts[0],n._multiDrawCounts[0],n._multiDrawCount]=[0,3,1]}),[i.material,i.visible,i.frustumCulled]=[r,!0,!1],m.setRenderTarget(a);try{m.render(i,t)}finally{[i.material,i.visible,i.frustumCulled,i.onBeforeRender]=s,m.setRenderTarget(o)}}a.dispose()}var Ce=90,O={minFilter:u.NearestFilter,magFilter:u.NearestFilter,generateMipmaps:!1,type:u.UnsignedByteType},Te=18,te=35,re=.45,V=class{on=!1;fine=!1;gl;twins=new Map;depth=null;raw=null;out=null;flat=new u.OrthographicCamera(-1,1,1,-1,0,1);own={uDepth:{value:null},uLens:{value:new u.Vector4},uRange:{value:new u.Vector2}};raws={uRaw:{value:null}};find=this.pass(ee,this.own);blur=this.pass(Z,this.raws);much=0;constructor(e){this.gl=e}pass(e,t){let a=new u.Scene;return a.add((0,k.fullScreen)(new u.RawShaderMaterial({glslVersion:u.GLSL3,vertexShader:`precision highp float;
${k.FULL}`,fragmentShader:`precision highp float;
precision highp int;
${e}`,uniforms:t,depthTest:!1,depthWrite:!1,blending:u.NoBlending}))),a}twin(e){let t=this.twins.get(e);if(t!==void 0)return t;let a=e;return t=!a.isRawShaderMaterial||a.transparent||!a.depthWrite||a.userData.noContact?null:new u.RawShaderMaterial({glslVersion:u.GLSL3,vertexShader:`#define CONTACT
${a.vertexShader}`,fragmentShader:a.userData.holes?`#define CONTACT
${a.fragmentShader}`:`precision lowp float;
out vec4 color;
void main() { color = vec4(1.0); }`,uniforms:a.uniforms,side:a.side}),this.twins.set(e,t),t}plain(e,t,a){let c=[],l=[];e.traverseVisible(i=>{let r=i;if(!r.isMesh)return;let o=Array.isArray(r.material)?null:this.twin(r.material),s=r.geometry.boundingSphere,n=r.matrixWorld.elements;!o||r.frustumCulled&&s&&Math.hypot(s.center.x+n[12]-t.x,s.center.y+n[13]-t.y,s.center.z+n[14]-t.z)-s.radius>Ce?c.push(r):l.push([r,r.material])});for(let i of c)i.visible=!1;for(let[i,r]of l)i.material=this.twins.get(r);try{return a()}finally{for(let i of c)i.visible=!0;for(let[i,r]of l)i.material=r}}async ready(e,t){await Promise.all([this.plain(e,t.position,()=>this.gl.compileAsync(e,t)),this.gl.compileAsync(this.find,this.flat),this.gl.compileAsync(this.blur,this.flat)]),await B(this.gl,e,t,new u.WebGLRenderTarget(8,8,{...O,format:u.RedFormat,depthTexture:new u.DepthTexture(8,8,u.UnsignedIntType)}),a=>this.twin(a))}size(e,t){if(this.depth?.width===e&&this.depth.height===t)return;this.free();let a=new u.DepthTexture(e,t,u.UnsignedIntType);a.minFilter=a.magFilter=u.NearestFilter,this.depth=new u.WebGLRenderTarget(e,t,{...O,format:u.RedFormat,depthTexture:a}),this.raw=new u.WebGLRenderTarget(e,t,{...O,format:u.RGBAFormat,depthBuffer:!1}),this.out=new u.WebGLRenderTarget(e,t,{...O,format:u.RGBAFormat,depthBuffer:!1}),this.own.uDepth.value=a,this.raws.uRaw.value=this.raw.texture,k.shared.uContactMap.value=this.out.texture}tick(e){let t=this.on?1:0;return this.much===t?!1:(this.much=t>this.much?Math.min(t,this.much+e/re):Math.max(t,this.much-e/re),this.much||this.free(),!0)}draw(e,t,a,c,l){let i=this.much*Math.min(1,Math.max(0,(te-a)/(te-Te)));if(k.shared.uContact.value=0,i<=0)return;let{gl:r}=this,o=t.projectionMatrix.elements,s=r.getRenderTarget(),n=this.fine?1:2;k.shared.uContactSize.value=1/n,this.size(Math.ceil(c/n),Math.ceil(l/n)),r.setRenderTarget(this.depth),r.clear(!0,!0,!1),this.plain(e,t.position,()=>r.render(e,t)),this.own.uLens.value.set(1/o[0],1/o[5],o[8]/o[0],o[9]/o[5]),this.own.uRange.value.set(o[10],o[14]),r.setRenderTarget(this.raw),r.render(this.find,this.flat),r.setRenderTarget(this.out),r.render(this.blur,this.flat),r.setRenderTarget(s),k.shared.uContact.value=i}free(){for(let e of[this.depth,this.raw,this.out])e?.dispose();this.depth?.depthTexture?.dispose(),this.depth=this.raw=this.out=null,k.shared.uContactMap.value=null,k.shared.uContact.value=0}};var h=F(L(),1),S=F(L(),1);var Le=170,ie=280,ke=30,ae=85,We=210,oe=.5,Fe=new h.Matrix4().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),se={minFilter:h.LinearFilter,magFilter:h.LinearFilter,generateMipmaps:!1,type:h.UnsignedByteType,format:h.RGBAFormat},ne=(m,e,t)=>{let a=Math.min(1,Math.max(0,(t-m)/(e-m)));return a*a*(3-2*a)},_=class{on=!1;lakes=[];wide=!1;small=[];gl;under=new h.PerspectiveCamera;picture=null;blank=new h.DataTexture(new Uint8Array([90,110,130,255]),1,1);lake=null;much=0;frustum=new h.Frustum;constructor(e){this.gl=e,this.blank.needsUpdate=!0,S.shared.uMirrorMap.value=this.blank,this.under.matrixAutoUpdate=this.under.matrixWorldAutoUpdate=!1}pick(e){let{x:t,y:a,z:c}=e.position,l=null,i=0,r=0;this.frustum.setFromProjectionMatrix(new h.Matrix4().multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse));for(let o of this.lakes){let s=a-o[3],n=Math.max(0,Math.hypot(t-o[0],c-o[1])-o[2]);if(s<.3||s>ae||n>ie||!this.frustum.intersectsSphere(new h.Sphere(new h.Vector3(o[0],o[3],o[1]),o[2])))continue;let p=(1-ne(Le,ie,n))*(1-ne(ke,ae,s)),x=p*o[2]/Math.max(o[2],Math.hypot(t-o[0],s,c-o[1]));x>r*(o===this.lake?.8:1)&&([l,i,r]=[o,p,x])}return[l,i]}async ready(e,t){await B(this.gl,e,t,new h.WebGLRenderTarget(8,8,se),a=>a)}get busy(){return this.much!==(this.on&&this.lake?1:0)}tick(e){let t=this.on&&this.lake?1:0;return this.much===t?!1:(this.much=t>this.much?Math.min(t,this.much+e/oe):Math.max(t,this.much-e/oe),!0)}draw(e,t,a,c){let[l,i]=this.on?this.pick(t):[null,0],r=S.shared.uMirror.value;if(r.y=0,l!==this.lake&&((!l||!this.lake||Math.abs(l[3]-this.lake[3])>.35)&&(this.much=0),this.lake=l),!l||!this.much)return;let{gl:o,under:s}=this,n=l[3],p=o.getRenderTarget(),x=o.getDrawingBufferSize(new h.Vector2),w=this.wide?Math.min(2200,x.x):Math.min(1100,Math.ceil(x.x/2)),M=Math.ceil(w*x.y/x.x);(this.picture?.width!==w||this.picture.height!==M)&&(this.picture?.dispose(),this.picture=new h.WebGLRenderTarget(w,M,se));let d=t.matrixWorld.elements,f=b=>new h.Vector3(d[b],-d[b+1],d[b+2]),R=f(0),z=f(4).negate(),G=f(8),P=new h.Vector3(t.position.x,2*n-t.position.y,t.position.z);s.matrixWorld.makeBasis(R,z,G).setPosition(P),s.matrixWorldInverse.copy(s.matrixWorld).invert(),s.position.copy(P),s.projectionMatrix.copy(t.projectionMatrix),S.shared.uMirrorTo.value.copy(Fe).multiply(s.projectionMatrix).multiply(s.matrixWorldInverse),s.projectionMatrixInverse.copy(s.projectionMatrix).invert(),a(s.matrixWorld.clone().multiply(s.projectionMatrixInverse));let W=new h.Vector4(0,1,0,.06-n).applyMatrix4(s.matrixWorld.clone().transpose()),T=s.projectionMatrix.elements,U=new h.Vector4((Math.sign(W.x)+T[8])/T[0],(Math.sign(W.y)+T[9])/T[5],-1,(1+T[10])/T[14]);W.multiplyScalar(2/W.dot(U)),T[2]=W.x,T[6]=W.y,T[10]=W.z+1,T[14]=W.w,s.projectionMatrixInverse.copy(s.projectionMatrix).invert();let A=S.shared.uEye.value.clone(),E=S.shared.uContact.value,j=[],J=new h.Box3,I=new h.Sphere;e.traverseVisible(b=>{let xe=b.geometry,Q=xe?.boundingSphere;!b.isMesh||!b.frustumCulled||!Q||(I.copy(Q).applyMatrix4(b.matrixWorld),J.setFromCenterAndSize(I.center,new h.Vector3(1,1,1).multiplyScalar(2*I.radius)),(I.center.distanceTo(t.position)-I.radius>We||J.max.y<n)&&j.push(b))});for(let b of this.small)b.visible&&j.push(b);for(let b of j)b.visible=!1;S.shared.uEye.value.copy(P),S.shared.uContact.value=0,S.shared.uMirrorMap.value=this.blank,o.setRenderTarget(this.picture),o.clear(!0,!0,!1),c(P,()=>o.render(e,s));for(let b of j)b.visible=!0;o.setRenderTarget(p),S.shared.uMirrorMap.value=this.picture.texture,S.shared.uEye.value.copy(A),S.shared.uContact.value=E,r.set(n,i*this.much)}free(){this.picture?.dispose(),this.picture=null,this.lake=null,this.much=0,S.shared.uMirrorMap.value=this.blank,S.shared.uMirror.value.y=0}};var y=F(L(),1),g=F(L(),1),ue=320,Pe=960,De=-.45,Ge=1.35,Ie=5,Ee=1.2,q=.45,je=150,le=14,Be=34,$=class{on=!1;small=[];stale=!1;gl;eye=new y.PerspectiveCamera;picture=null;blank=new y.DataTexture(new Uint8Array([90,110,130,255]),1,1);side=-1;half=0;at=new y.Vector3(0,-1e4,0);mix=1;much=0;age=0;low=!1;constructor(e){this.gl=e,this.blank.needsUpdate=!0,g.shared.uAroundMap.value=this.blank,this.eye.matrixAutoUpdate=this.eye.matrixWorldAutoUpdate=!1}size=ue;wide(e){let t=e?Pe:ue;t!==this.size&&(this.size=t,this.picture?.dispose(),this.picture=null,g.shared.uAroundMap.value=this.blank,this.at.set(0,-1e4,0),this.side=-1,this.mix=1,this.much=0)}async ready(){}get busy(){return this.on?this.side>=0||this.mix<1||this.stale&&this.low||this.much>0&&this.much<1:this.much>0}tick(e){if(this.age+=e,!this.busy)return!1;if(this.side<0||!this.on){this.mix=Math.min(1,this.mix+e/q);let t=this.on&&this.low?1:0;this.much=t>this.much?Math.min(t,this.much+e/q):Math.max(t,this.much-e/q)}return!0}draw(e,t,a,c,l){let{gl:i,eye:r}=this,o=g.shared.uAround.value,s=g.shared.uAroundOld.value,n=1-Math.min(1,Math.max(0,(a-le)/(Be-le)));if(this.low=n>0,!this.on||!this.low){this.side=-1,o.w=this.much*n;return}let p=this.size,x=this.picture??=new y.WebGLRenderTarget(p*4,p*2,{minFilter:y.LinearFilter,magFilter:y.LinearFilter,generateMipmaps:!1,type:y.UnsignedByteType,format:y.RGBAFormat});if(this.side<0&&this.mix===1&&(this.at.distanceTo(t.position)>Ie||this.stale&&this.age>Ee)&&(this.side=0,this.stale=!1,this.at.copy(t.position)),this.side>=0){let w=this.side*Math.PI/2,M=.3,d=1-this.half,f=new y.Sphere,R=[],z=new y.Vector3(-Math.sin(w),0,Math.cos(w)),G=new y.Vector3(Math.cos(w),0,Math.sin(w));r.matrixWorld.makeBasis(G,new y.Vector3(0,1,0),z).setPosition(this.at),r.matrixWorldInverse.copy(r.matrixWorld).invert(),r.position.copy(this.at),r.projectionMatrix.makePerspective(-M,M,Ge*M,De*M,M,2500),r.projectionMatrixInverse.copy(r.projectionMatrix).invert(),e.traverseVisible(A=>{let E=A.geometry?.boundingSphere;!A.isMesh||!A.frustumCulled||!E||(f.copy(E).applyMatrix4(A.matrixWorld),f.center.distanceTo(this.at)-f.radius>je&&R.push(A))});for(let A of this.small)A.visible&&R.push(A);for(let A of R)A.visible=!1;let P=g.shared.uEye.value.clone(),W=g.shared.uContact.value,T=g.shared.uMirror.value.y,U=i.getRenderTarget();g.shared.uEye.value.copy(this.at),g.shared.uContact.value=g.shared.uMirror.value.y=o.w=0,g.shared.uAroundMap.value=this.blank,c(r.matrixWorld.clone().multiply(r.projectionMatrixInverse)),x.viewport.set(this.side*p,d*p,p,p),x.scissor.copy(x.viewport),x.scissorTest=!0,i.setRenderTarget(x),i.clear(!0,!0,!1),l(this.at,()=>i.render(e,r)),i.setRenderTarget(U);for(let A of R)A.visible=!0;g.shared.uEye.value.copy(P),g.shared.uContact.value=W,g.shared.uMirror.value.y=T,++this.side>3&&(this.side=-1,this.age=0,s.set(o.x,o.y,o.z,d),o.set(this.at.x,this.at.y,this.at.z,0),this.mix=this.much>0?0:1,this.half=d,this.much||(this.much=.001))}g.shared.uAroundMap.value=x.texture,g.shared.uAroundMix.value=this.mix,o.w=this.much*n}free(){this.picture?.dispose(),this.picture=null,this.side=-1,this.much=0,this.at.y=-1e4,g.shared.uAroundMap.value=this.blank,g.shared.uAround.value.w=0}};var C=F(L(),1),pe=F(L(),1);var ce=`precision highp float;
in vec2 vAt;
in float vMuch;
out vec4 color;
void main() {
float d = dot(vAt, vAt);
if (d >= 1.0) discard;
float k = 1.0 - d, g = vMuch * (0.30 * k * k * k + 0.55 * exp(-d * 26.0));
color = vec4(vec3(1.0, 0.80, 0.53) * g, g * 0.55);
}
`;var he=`precision highp float;
uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;
uniform float uNight;
uniform float uHaze;
uniform float uPixel;
in vec2 aCorner;
in vec4 iHead;
out vec2 vAt;
out float vMuch;
void main() {
vec4 v = viewMatrix * vec4(iHead.xyz, 1.0);
float away = max(0.1, -v.z), least = uPixel * away * 3.2, r = uNight > 0.0 ? max(iHead.w, least) : 0.0;
vMuch = uNight * mix(0.35, 1.0, min(1.0, iHead.w / least)) * smoothstep(0.8, 3.0, away) * exp(-pow(away * uHaze, 1.35));
vAt = aCorner;
v.xy += aCorner * r;
v.z += min(0.35, away * 0.2);
gl_Position = projectionMatrix * v;
}
`;function Ne(m){let e=new C.InstancedBufferGeometry,t={value:.001};e.setAttribute("aCorner",new C.BufferAttribute(new Float32Array([-1,-1,1,-1,1,1,-1,1]),2)),e.setIndex([0,1,2,0,2,3]),e.setAttribute("iHead",new C.InstancedBufferAttribute(m,4)),e.instanceCount=m.length/4;let{uNight:a,uHaze:c}=pe.shared,l=new C.RawShaderMaterial({glslVersion:C.GLSL3,vertexShader:he,fragmentShader:ce,uniforms:{uNight:a,uHaze:c,uPixel:t},side:C.DoubleSide,transparent:!0,premultipliedAlpha:!0,depthWrite:!1}),i=new C.Mesh(e,l);return i.frustumCulled=!1,i.renderOrder=7,i.onBeforeRender=(r,o,s)=>{let n=r.getRenderTarget();t.value=2/(s.projectionMatrix.elements[5]*(n?n.viewport.w:r.domElement.height)),l.uniformsNeedUpdate=!0},i}var v=F(L(),1),N=F(L(),1);var me=`in vec3 vPos;
in vec3 vNor;
in vec3 vColor;
in float vUp;
out vec4 color;
void main() {
vec3 n = normalize(vNor), toEye = normalize(uEye - vPos);
Skin s = Skin(vColor, n, mix(0.55, 1.0, vUp), 0.0, 0.0, 0.10 + 0.35 * vUp, vec3(0.0));
color = vec4(finish(shade(s, vPos, vec3(0.0, 1.0, 0.0), toEye), vPos), 1.0);
}
`;var ve=`
precision highp sampler2DArray;
precision highp usampler2D;
uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;
uniform vec3 uEye;
uniform vec2 uWind;
uniform vec4 uPatch;
uniform vec4 uRing;
uniform highp sampler2D uHigh;
uniform sampler2DArray uGroundNear;
uniform sampler2D uTileLayer;
uniform usampler2D uKind;
uniform vec4 uArea;
uniform sampler2DArray uSurfaces;
uniform float uFall;
in vec3 aBlade;
out vec3 vPos;
out vec3 vNor;
out vec3 vColor;
out float vUp;
uvec3 roll(uvec3 v) {
v = v * 1664525u + 1013904223u;
v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y;
v ^= v >> 16u;
v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y;
return v;
}
vec3 chance(uvec3 v) { return vec3(roll(v) >> 8u) / 16777216.0; }
float high(vec2 p) {
vec2 q = p * 4.0, b = floor(q), f = q - b;
ivec2 i = ivec2(b), around = textureSize(uHigh, 0) - 1;
vec4 h = vec4(texelFetch(uHigh, i & around, 0).r, texelFetch(uHigh, (i + ivec2(1, 0)) & around, 0).r, texelFetch(uHigh, (i + ivec2(0, 1)) & around, 0).r, texelFetch(uHigh, (i + 1) & around, 0).r);
if (min(min(h.x, h.y), min(h.z, h.w)) < -9000.0) return -1e4;
return mix(mix(h.x, h.y, f.x), mix(h.z, h.w, f.x), f.y);
}
float lawn(vec2 p) {
vec2 g = p - uArea.xy, t = g / 128.0, id = floor(t);
if (g.x < 1.0 || g.y < 1.0 || g.x > uArea.z - 1.0 || g.y > uArea.w - 1.0) return -1.0;
if (texelFetch(uKind, ivec2(g), 0).r != 0u) return -1.0;
vec2 layer = texelFetch(uTileLayer, ivec2(id), 0).rg;
if (layer.r * 255.0 < 0.5) return -1.0;
vec4 d = (textureLod(uGroundNear, vec3(((t - id) * 512.0 + 4.0) / 520.0, floor(layer.r * 255.0 + 0.5) - 1.0), 0.0) * 255.0 - 128.0) / 150.0;
return -max(max(d.r, d.g), max(d.b, d.a));
}
void main() {
gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
vPos = vNor = vColor = vec3(0.0);
vUp = 0.0;
float side = uRing.y;
vec2 mid = floor((uEye.xz + uPatch.xy * uRing.z * 0.55) / uRing.x), cell = mid - floor(side * 0.5) + vec2(mod(float(gl_InstanceID), side), floor(float(gl_InstanceID) / side));
uvec2 id = uvec2(ivec2(cell) + 100000);
vec3 a = chance(uvec3(id, uint(aBlade.z) + 7u)), b = chance(uvec3(id.yx, uint(aBlade.z) + 91u));
vec2 root = (cell + 0.5 + (a.xy - 0.5) * 1.5) * uRing.x;
float away = distance(root, uEye.xz), fade = 1.0 - smoothstep(uRing.z * 0.62, uRing.z, away);
if (fade <= 0.0) return;
float in_ = lawn(root);
if (in_ < 0.015) return;
float y = high(root);
if (y < -9000.0) return;
float wide = textureLod(uSurfaces, vec3(root / 190.0, 8.0), 2.0).r, patch_ = textureLod(uSurfaces, vec3(root / 37.0, 8.0), 2.0).g, small = textureLod(uSurfaces, vec3(root / 5.0, 8.0), 1.0).r;
float tall = uRing.w * (0.62 + 0.45 * b.x + 0.35 * small) * fade * uPatch.z * smoothstep(0.0, 0.10, in_);
float turn = a.z * 6.2831853, lean = 0.25 + 0.75 * b.y;
vec2 way = vec2(cos(turn), sin(turn)), toEye = (uEye.xz - root) / max(away, 0.01);
vec2 flat_ = normalize(mix(vec2(-way.y, way.x), vec2(-toEye.y, toEye.x), 0.55) + 1e-4);
float up = aBlade.y, thick = max(0.0021 + 0.0016 * b.z, uPatch.w * distance(uEye, vec3(root.x, y, root.y)) * 0.75) * (1.0 - up * up * 0.75);
vec3 p = vec3(root.x, y - 0.006, root.y);
p.xz += way * tall * lean * up * up + flat_ * aBlade.x * thick;
p.y += tall * up * (1.0 - 0.22 * lean * up);
float gust = smoothstep(0.35, 0.72, textureLod(uSurfaces, vec3((root - uWind.x * vec2(1.9, 1.1)) / 23.0, 8.0), 2.0).r), push = uWind.y * (0.8 * gust + 0.10 * sin(uWind.x * 5.0 + a.x * 40.0)) * up * up;
p.xz += vec2(0.87, 0.50) * tall * push;
p.y -= tall * 0.22 * push * push;
vec3 green = mix(vec3(0.063, 0.122, 0.024), vec3(0.110, 0.174, 0.038), 0.55 * wide + 0.45 * patch_);
green = mix(green, green * vec3(1.35, 1.08, 0.75), uFall * 0.45);
green *= 0.86 + 0.34 * b.z;
green = mix(green, vec3(0.200, 0.190, 0.080), step(0.965, a.y) * 0.6);
vColor = mix(green, green * mix(0.55, 1.35, up), smoothstep(0.0, 0.5, fade));
vColor *= 1.0 + 0.22 * uWind.y * (gust - 0.4) * up;
vNor = normalize(vec3(-way.x * lean * up, 1.0, -way.y * lean * up) + 0.35 * vec3(toEye.x, 0.0, toEye.y));
vUp = up;
vPos = p;
gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}
`;var H=.25,D=16,fe=9,de=.9,_e={rich:[[.042,3.4,3,2,.066],[.085,8,3,1,.07],[.19,19,4,1,.074]],small:[[.085,4.2,3,1,.066],[.2,10,4,1,.074]],lush:[[.034,4.2,3,2,.068],[.068,11,3,2,.071],[.15,26,4,1,.076],[.34,52,5,1,.084]]};function qe(m,e){let t=[],a=[];for(let l=0;l<m;l++){let i=t.length/3;for(let r=0;r<e;r++)t.push(-1,r/e,l,1,r/e,l);t.push(0,1,l);for(let r=0;r<e-1;r++)a.push(i+r*2,i+r*2+1,i+r*2+2,i+r*2+2,i+r*2+1,i+r*2+3);a.push(i+e*2-2,i+e*2-1,i+e*2)}let c=new v.BufferGeometry;return c.setAttribute("aBlade",new v.BufferAttribute(new Float32Array(t),3)),c.setIndex(a),c}var K=class{on=!1;group=new v.Group;gl;wide=0;high;map={value:null};has;patch={value:new v.Vector4};much=0;reach=0;ground;missing=0;constructor(e,t,a){this.gl=e,this.ground=t,this.group.visible=!1,this.lay(a)}lay(e){this.dispose(),this.group.clear();let t=_e[e],a=this.wide=e==="lush"?512:256,c=this.map.value=new v.DataTexture(this.high=new Float32Array(a*a).fill(-1e4),a,a,v.RedFormat,v.FloatType);this.has=new Int32Array((a/D)**2).fill(-1),c.minFilter=c.magFilter=v.NearestFilter,c.wrapS=c.wrapT=v.RepeatWrapping,c.needsUpdate=!0,this.reach=t[t.length-1][1];let{uGroundNear:l,uTileLayer:i,uKind:r,uArea:o}=this.ground;for(let[s,n,p,x,w]of t){let M=new v.InstancedBufferGeometry,d=qe(p,x),f=Math.ceil(n*1.5/s);M.setAttribute("aBlade",d.getAttribute("aBlade")),M.setIndex(d.index),M.instanceCount=f*f;let R=(0,N.material)(ve,me,{uGroundNear:l,uTileLayer:i,uKind:r,uArea:o,uHigh:this.map,uPatch:this.patch,uRing:{value:new v.Vector4(s,f,n,w)}},{side:v.DoubleSide});R.userData.noContact=!0;let z=new v.Mesh(M,R);z.frustumCulled=!1,z.renderOrder=-1,this.group.add(z)}}async ready(e,t){this.group.visible=!0,await this.gl.compileAsync(this.group,t,e),this.group.visible=!1}tick(e){let t=this.on?1:0;return this.much===t?this.busy:(this.much=t>this.much?Math.min(t,this.much+e/de):Math.max(t,this.much-e/de),!0)}get busy(){return this.group.visible&&this.missing>0}again(){this.has.fill(-1)}draw(e,t,a,c){let l=this.much*Math.min(1,Math.max(0,(fe-t)/(fe*.4)));if(this.group.visible=l>0,N.shared.uGrass.value.set(l,this.reach),!l)return;let i=e.position,r=e.getWorldDirection(new v.Vector3),o=Math.hypot(r.x,r.z)||1;this.patch.value.set(r.x/o,r.z/o,l*l*(3-2*l),2/(e.projectionMatrix.elements[5]*a));let s=this.wide,n=H*D,p=s/D,x=Math.min(this.reach*1.25+n,s*H/2-n),w=[];for(let d=Math.floor((i.z-x)/n);d<=(i.z+x)/n;d++)for(let f=Math.floor((i.x-x)/n);f<=(i.x+x)/n;f++){let R=(d%p+p)%p*p+(f%p+p)%p;if(this.has[R]===(d+5e3)*1e4+f+5e3)continue;let z=Math.hypot((f+.5)*n-i.x,(d+.5)*n-i.z);z<x&&w.push([z,f,d])}if(this.missing=w.length,!w.length)return;w.sort((d,f)=>d[0]-f[0]);let M=performance.now()+1.6;for(let[,d,f]of w){for(let R=0;R<D;R++)for(let z=0;z<D;z++){let G=d*D+z,P=f*D+R;this.high[(P&s-1)*s+(G&s-1)]=c(G*H,P*H)}if(this.has[(f%p+p)%p*p+(d%p+p)%p]=(f+5e3)*1e4+d+5e3,this.missing--,performance.now()>M)break}this.map.value.needsUpdate=!0}dispose(){this.map.value?.dispose();for(let e of this.group.children)e.geometry.dispose(),e.material.dispose()}};export{$ as Around,V as Contact,K as Grass,_ as Mirror,Ne as halos};
