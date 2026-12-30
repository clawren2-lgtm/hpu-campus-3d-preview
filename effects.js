var ge=Object.create;var Y=Object.defineProperty;var we=Object.getOwnPropertyDescriptor;var be=Object.getOwnPropertyNames;var Me=Object.getPrototypeOf,Re=Object.prototype.hasOwnProperty;var ze=(p,e)=>()=>{try{return e||p((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};var Ae=(p,e,t,o)=>{if(e&&typeof e=="object"||typeof e=="function")for(let h of be(e))!Re.call(p,h)&&h!==t&&Y(p,h,{get:()=>e[h],enumerable:!(o=we(e,h))||o.enumerable});return p};var W=(p,e,t)=>(t=p!=null?ge(Me(p)):{},Ae(e||!p||!p.__esModule?Y(t,"default",{value:p,enumerable:!0}):t,p));var T=ze((Ke,Z)=>{Z.exports=globalThis.hpuParts});var u=W(T(),1),F=W(T(),1);var ee=`
uniform sampler2D uRaw;
out vec4 color;
void main() {
ivec2 at = ivec2(gl_FragCoord.xy), top = textureSize(uRaw, 0) - 1;
vec4 mid = texelFetch(uRaw, at, 0);
float far = dot(mid.gba, vec3(1.0, 1.0 / 255.0, 1.0 / 65025.0)), room = 0.0014 + far * 0.022, sum = 0.0, all = 0.0;
for (int x = -2; x < 2; x++) for (int y = -2; y < 2; y++) {
vec4 t = texelFetch(uRaw, clamp(at + ivec2(x, y), ivec2(0), top), 0);
float w = max(0.0, 1.0 - abs(dot(t.gba, vec3(1.0, 1.0 / 255.0, 1.0 / 65025.0)) - far) / room);
sum += t.r * w;
all += w;
}
color = vec4(all > 0.0 ? sum / all : mid.r, mid.gba);
}
`;var te=`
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
`;async function H(p,e,t,o,h){let l=new Map;e.traverse(i=>{let r=i,a=r.isMesh&&!Array.isArray(r.material)&&r.geometry.index?.array!==null?h(r.material):null;a&&l.set(`${a.uuid} ${Object.keys(r.geometry.attributes).sort()}`,[r,a])});for(let[i,r]of l.values()){if(await new Promise(d=>setTimeout(d,24)),!i.parent||i.geometry.index?.array===null)continue;let a=p.getRenderTarget(),s=[i.material,i.visible,i.frustumCulled,i.onBeforeRender],n=i;n.isBatchedMesh&&(i.onBeforeRender=()=>{[n._multiDrawStarts[0],n._multiDrawCounts[0],n._multiDrawCount]=[0,3,1]}),[i.material,i.visible,i.frustumCulled]=[r,!0,!1],p.setRenderTarget(o);try{p.render(i,t)}finally{[i.material,i.visible,i.frustumCulled,i.onBeforeRender]=s,p.setRenderTarget(a)}}o.dispose()}var Te=90,N={minFilter:u.NearestFilter,magFilter:u.NearestFilter,generateMipmaps:!1,type:u.UnsignedByteType},ke=18,re=35,ie=.45,_=class{on=!1;gl;twins=new Map;depth=null;raw=null;out=null;flat=new u.OrthographicCamera(-1,1,1,-1,0,1);own={uDepth:{value:null},uLens:{value:new u.Vector4},uRange:{value:new u.Vector2}};raws={uRaw:{value:null}};find=this.pass(te,this.own);blur=this.pass(ee,this.raws);much=0;constructor(e){this.gl=e}pass(e,t){let o=new u.Scene;return o.add((0,F.fullScreen)(new u.RawShaderMaterial({glslVersion:u.GLSL3,vertexShader:`precision highp float;
${F.FULL}`,fragmentShader:`precision highp float;
precision highp int;
${e}`,uniforms:t,depthTest:!1,depthWrite:!1,blending:u.NoBlending}))),o}twin(e){let t=this.twins.get(e);if(t!==void 0)return t;let o=e;return t=!o.isRawShaderMaterial||o.transparent||!o.depthWrite||o.userData.noContact?null:new u.RawShaderMaterial({glslVersion:u.GLSL3,vertexShader:`#define CONTACT
${o.vertexShader}`,fragmentShader:o.userData.holes?`#define CONTACT
${o.fragmentShader}`:`precision lowp float;
out vec4 color;
void main() { color = vec4(1.0); }`,uniforms:o.uniforms,side:o.side}),this.twins.set(e,t),t}plain(e,t,o){let h=[],l=[];e.traverseVisible(i=>{let r=i;if(!r.isMesh)return;let a=Array.isArray(r.material)?null:this.twin(r.material),s=r.geometry.boundingSphere,n=r.matrixWorld.elements;!a||r.frustumCulled&&s&&Math.hypot(s.center.x+n[12]-t.x,s.center.y+n[13]-t.y,s.center.z+n[14]-t.z)-s.radius>Te?h.push(r):l.push([r,r.material])});for(let i of h)i.visible=!1;for(let[i,r]of l)i.material=this.twins.get(r);try{return o()}finally{for(let i of h)i.visible=!0;for(let[i,r]of l)i.material=r}}async ready(e,t){await Promise.all([this.plain(e,t.position,()=>this.gl.compileAsync(e,t)),this.gl.compileAsync(this.find,this.flat),this.gl.compileAsync(this.blur,this.flat)]),await H(this.gl,e,t,new u.WebGLRenderTarget(8,8,{...N,format:u.RedFormat,depthTexture:new u.DepthTexture(8,8,u.UnsignedIntType)}),o=>this.twin(o))}size(e,t){if(this.depth?.width===e&&this.depth.height===t)return;this.free();let o=new u.DepthTexture(e,t,u.UnsignedIntType);o.minFilter=o.magFilter=u.NearestFilter,this.depth=new u.WebGLRenderTarget(e,t,{...N,format:u.RedFormat,depthTexture:o}),this.raw=new u.WebGLRenderTarget(e,t,{...N,format:u.RGBAFormat,depthBuffer:!1}),this.out=new u.WebGLRenderTarget(e,t,{...N,format:u.RGBAFormat,depthBuffer:!1}),this.own.uDepth.value=o,this.raws.uRaw.value=this.raw.texture,F.shared.uContactMap.value=this.out.texture}tick(e){let t=this.on?1:0;return this.much===t?!1:(this.much=t>this.much?Math.min(t,this.much+e/ie):Math.max(t,this.much-e/ie),this.much||this.free(),!0)}draw(e,t,o,h,l){let i=this.much*Math.min(1,Math.max(0,(re-o)/(re-ke)));if(F.shared.uContact.value=0,i<=0)return;let{gl:r}=this,a=t.projectionMatrix.elements,s=r.getRenderTarget();this.size(Math.ceil(h/2),Math.ceil(l/2)),r.setRenderTarget(this.depth),r.clear(!0,!0,!1),this.plain(e,t.position,()=>r.render(e,t)),this.own.uLens.value.set(1/a[0],1/a[5],a[8]/a[0],a[9]/a[5]),this.own.uRange.value.set(a[10],a[14]),r.setRenderTarget(this.raw),r.render(this.find,this.flat),r.setRenderTarget(this.out),r.render(this.blur,this.flat),r.setRenderTarget(s),F.shared.uContact.value=i}free(){for(let e of[this.depth,this.raw,this.out])e?.dispose();this.depth?.depthTexture?.dispose(),this.depth=this.raw=this.out=null,F.shared.uContactMap.value=null,F.shared.uContact.value=0}};var c=W(T(),1),R=W(T(),1);var Le=170,ae=280,We=30,oe=85,Fe=210,se=.5,Pe=new c.Matrix4().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),ne={minFilter:c.LinearFilter,magFilter:c.LinearFilter,generateMipmaps:!1,type:c.UnsignedByteType,format:c.RGBAFormat},ue=(p,e,t)=>{let o=Math.min(1,Math.max(0,(t-p)/(e-p)));return o*o*(3-2*o)},q=class{on=!1;lakes=[];small=[];gl;under=new c.PerspectiveCamera;picture=null;blank=new c.DataTexture(new Uint8Array([90,110,130,255]),1,1);lake=null;much=0;frustum=new c.Frustum;constructor(e){this.gl=e,this.blank.needsUpdate=!0,R.shared.uMirrorMap.value=this.blank,this.under.matrixAutoUpdate=this.under.matrixWorldAutoUpdate=!1}pick(e){let{x:t,y:o,z:h}=e.position,l=null,i=0,r=0;this.frustum.setFromProjectionMatrix(new c.Matrix4().multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse));for(let a of this.lakes){let s=o-a[3],n=Math.max(0,Math.hypot(t-a[0],h-a[1])-a[2]);if(s<.3||s>oe||n>ae||!this.frustum.intersectsSphere(new c.Sphere(new c.Vector3(a[0],a[3],a[1]),a[2])))continue;let d=(1-ue(Le,ae,n))*(1-ue(We,oe,s)),y=d*a[2]/Math.max(a[2],Math.hypot(t-a[0],s,h-a[1]));y>r*(a===this.lake?.8:1)&&([l,i,r]=[a,d,y])}return[l,i]}async ready(e,t){await H(this.gl,e,t,new c.WebGLRenderTarget(8,8,ne),o=>o)}get busy(){return this.much!==(this.on&&this.lake?1:0)}tick(e){let t=this.on&&this.lake?1:0;return this.much===t?!1:(this.much=t>this.much?Math.min(t,this.much+e/se):Math.max(t,this.much-e/se),!0)}draw(e,t,o,h){let[l,i]=this.on?this.pick(t):[null,0],r=R.shared.uMirror.value;if(r.y=0,l!==this.lake&&((!l||!this.lake||Math.abs(l[3]-this.lake[3])>.35)&&(this.much=0),this.lake=l),!l||!this.much)return;let{gl:a,under:s}=this,n=l[3],d=a.getRenderTarget(),y=a.getDrawingBufferSize(new c.Vector2),A=Math.min(1100,Math.ceil(y.x/2)),v=Math.ceil(A*y.y/y.x);(this.picture?.width!==A||this.picture.height!==v)&&(this.picture?.dispose(),this.picture=new c.WebGLRenderTarget(A,v,ne));let f=t.matrixWorld.elements,g=b=>new c.Vector3(f[b],-f[b+1],f[b+2]),C=g(0),k=g(4).negate(),D=g(8),j=new c.Vector3(t.position.x,2*n-t.position.y,t.position.z);s.matrixWorld.makeBasis(C,k,D).setPosition(j),s.matrixWorldInverse.copy(s.matrixWorld).invert(),s.position.copy(j),s.projectionMatrix.copy(t.projectionMatrix),R.shared.uMirrorTo.value.copy(Pe).multiply(s.projectionMatrix).multiply(s.matrixWorldInverse),s.projectionMatrixInverse.copy(s.projectionMatrix).invert(),o(s.matrixWorld.clone().multiply(s.projectionMatrixInverse));let L=new c.Vector4(0,1,0,.06-n).applyMatrix4(s.matrixWorld.clone().transpose()),S=s.projectionMatrix.elements,M=new c.Vector4((Math.sign(L.x)+S[8])/S[0],(Math.sign(L.y)+S[9])/S[5],-1,(1+S[10])/S[14]);L.multiplyScalar(2/L.dot(M)),S[2]=L.x,S[6]=L.y,S[10]=L.z+1,S[14]=L.w,s.projectionMatrixInverse.copy(s.projectionMatrix).invert();let I=R.shared.uEye.value.clone(),xe=R.shared.uContact.value,O=[],Q=new c.Box3,B=new c.Sphere;e.traverseVisible(b=>{let ye=b.geometry,X=ye?.boundingSphere;!b.isMesh||!b.frustumCulled||!X||(B.copy(X).applyMatrix4(b.matrixWorld),Q.setFromCenterAndSize(B.center,new c.Vector3(1,1,1).multiplyScalar(2*B.radius)),(B.center.distanceTo(t.position)-B.radius>Fe||Q.max.y<n)&&O.push(b))});for(let b of this.small)b.visible&&O.push(b);for(let b of O)b.visible=!1;R.shared.uEye.value.copy(j),R.shared.uContact.value=0,R.shared.uMirrorMap.value=this.blank,a.setRenderTarget(this.picture),a.clear(!0,!0,!1),h(j,()=>a.render(e,s));for(let b of O)b.visible=!0;a.setRenderTarget(d),R.shared.uMirrorMap.value=this.picture.texture,R.shared.uEye.value.copy(I),R.shared.uContact.value=xe,r.set(n,i*this.much)}free(){this.picture?.dispose(),this.picture=null,this.lake=null,this.much=0,R.shared.uMirrorMap.value=this.blank,R.shared.uMirror.value.y=0}};var x=W(T(),1),w=W(T(),1),E=320,Ge=-.45,De=1.35,je=5,Ee=1.2,$=.45,Be=150,le=14,Ie=34,K=class{on=!1;small=[];stale=!1;gl;eye=new x.PerspectiveCamera;picture=null;blank=new x.DataTexture(new Uint8Array([90,110,130,255]),1,1);side=-1;half=0;at=new x.Vector3(0,-1e4,0);mix=1;much=0;age=0;low=!1;constructor(e){this.gl=e,this.blank.needsUpdate=!0,w.shared.uAroundMap.value=this.blank,this.eye.matrixAutoUpdate=this.eye.matrixWorldAutoUpdate=!1}async ready(){}get busy(){return this.on?this.side>=0||this.mix<1||this.stale&&this.low||this.much>0&&this.much<1:this.much>0}tick(e){if(this.age+=e,!this.busy)return!1;if(this.side<0||!this.on){this.mix=Math.min(1,this.mix+e/$);let t=this.on&&this.low?1:0;this.much=t>this.much?Math.min(t,this.much+e/$):Math.max(t,this.much-e/$)}return!0}draw(e,t,o,h,l){let{gl:i,eye:r}=this,a=w.shared.uAround.value,s=w.shared.uAroundOld.value,n=1-Math.min(1,Math.max(0,(o-le)/(Ie-le)));if(this.low=n>0,!this.on||!this.low){this.side=-1,a.w=this.much*n;return}let d=this.picture??=new x.WebGLRenderTarget(E*4,E*2,{minFilter:x.LinearFilter,magFilter:x.LinearFilter,generateMipmaps:!1,type:x.UnsignedByteType,format:x.RGBAFormat});if(this.side<0&&this.mix===1&&(this.at.distanceTo(t.position)>je||this.stale&&this.age>Ee)&&(this.side=0,this.stale=!1,this.at.copy(t.position)),this.side>=0){let y=this.side*Math.PI/2,A=.3,v=1-this.half,f=new x.Sphere,g=[],C=new x.Vector3(-Math.sin(y),0,Math.cos(y)),k=new x.Vector3(Math.cos(y),0,Math.sin(y));r.matrixWorld.makeBasis(k,new x.Vector3(0,1,0),C).setPosition(this.at),r.matrixWorldInverse.copy(r.matrixWorld).invert(),r.position.copy(this.at),r.projectionMatrix.makePerspective(-A,A,De*A,Ge*A,A,2500),r.projectionMatrixInverse.copy(r.projectionMatrix).invert(),e.traverseVisible(M=>{let I=M.geometry?.boundingSphere;!M.isMesh||!M.frustumCulled||!I||(f.copy(I).applyMatrix4(M.matrixWorld),f.center.distanceTo(this.at)-f.radius>Be&&g.push(M))});for(let M of this.small)M.visible&&g.push(M);for(let M of g)M.visible=!1;let D=w.shared.uEye.value.clone(),j=w.shared.uContact.value,L=w.shared.uMirror.value.y,S=i.getRenderTarget();w.shared.uEye.value.copy(this.at),w.shared.uContact.value=w.shared.uMirror.value.y=a.w=0,w.shared.uAroundMap.value=this.blank,h(r.matrixWorld.clone().multiply(r.projectionMatrixInverse)),d.viewport.set(this.side*E,v*E,E,E),d.scissor.copy(d.viewport),d.scissorTest=!0,i.setRenderTarget(d),i.clear(!0,!0,!1),l(this.at,()=>i.render(e,r)),i.setRenderTarget(S);for(let M of g)M.visible=!0;w.shared.uEye.value.copy(D),w.shared.uContact.value=j,w.shared.uMirror.value.y=L,++this.side>3&&(this.side=-1,this.age=0,s.set(a.x,a.y,a.z,v),a.set(this.at.x,this.at.y,this.at.z,0),this.mix=this.much>0?0:1,this.half=v,this.much||(this.much=.001))}w.shared.uAroundMap.value=d.texture,w.shared.uAroundMix.value=this.mix,a.w=this.much*n}free(){this.picture?.dispose(),this.picture=null,this.side=-1,this.much=0,this.at.y=-1e4,w.shared.uAroundMap.value=this.blank,w.shared.uAround.value.w=0}};var z=W(T(),1),pe=W(T(),1);var ce=`precision highp float;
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
`;function Ne(p){let e=new z.InstancedBufferGeometry,t={value:.001};e.setAttribute("aCorner",new z.BufferAttribute(new Float32Array([-1,-1,1,-1,1,1,-1,1]),2)),e.setIndex([0,1,2,0,2,3]),e.setAttribute("iHead",new z.InstancedBufferAttribute(p,4)),e.instanceCount=p.length/4;let{uNight:o,uHaze:h}=pe.shared,l=new z.RawShaderMaterial({glslVersion:z.GLSL3,vertexShader:he,fragmentShader:ce,uniforms:{uNight:o,uHaze:h,uPixel:t},side:z.DoubleSide,transparent:!0,premultipliedAlpha:!0,depthWrite:!1}),i=new z.Mesh(e,l);return i.frustumCulled=!1,i.renderOrder=7,i.onBeforeRender=(r,a,s)=>{let n=r.getRenderTarget();t.value=2/(s.projectionMatrix.elements[5]*(n?n.viewport.w:r.domElement.height)),l.uniformsNeedUpdate=!0},i}var m=W(T(),1),V=W(T(),1);var me=`in vec3 vPos;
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
ivec2 i = ivec2(b);
vec4 h = vec4(texelFetch(uHigh, i & 255, 0).r, texelFetch(uHigh, (i + ivec2(1, 0)) & 255, 0).r, texelFetch(uHigh, (i + ivec2(0, 1)) & 255, 0).r, texelFetch(uHigh, (i + 1) & 255, 0).r);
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
`;var P=256,U=.25,G=16,fe=9,de=.9,_e={rich:[[.042,3.4,3,2,.066],[.085,8,3,1,.07],[.19,19,4,1,.074]],small:[[.085,4.2,3,1,.066],[.2,10,4,1,.074]]};function qe(p,e){let t=[],o=[];for(let l=0;l<p;l++){let i=t.length/3;for(let r=0;r<e;r++)t.push(-1,r/e,l,1,r/e,l);t.push(0,1,l);for(let r=0;r<e-1;r++)o.push(i+r*2,i+r*2+1,i+r*2+2,i+r*2+2,i+r*2+1,i+r*2+3);o.push(i+e*2-2,i+e*2-1,i+e*2)}let h=new m.BufferGeometry;return h.setAttribute("aBlade",new m.BufferAttribute(new Float32Array(t),3)),h.setIndex(o),h}var J=class{on=!1;group=new m.Group;gl;high=new Float32Array(P*P).fill(-1e4);picture=new m.DataTexture(this.high,P,P,m.RedFormat,m.FloatType);has=new Int32Array((P/G)**2).fill(-1);patch={value:new m.Vector4};much=0;reach;missing=0;constructor(e,t,o){this.gl=e,this.picture.minFilter=this.picture.magFilter=m.NearestFilter,this.picture.wrapS=this.picture.wrapT=m.RepeatWrapping,this.picture.needsUpdate=!0;let h=_e[o?"rich":"small"];this.reach=h[h.length-1][1];let{uGroundNear:l,uTileLayer:i,uKind:r,uArea:a}=t;for(let[s,n,d,y,A]of h){let v=new m.InstancedBufferGeometry,f=qe(d,y),g=Math.ceil(n*1.5/s);v.setAttribute("aBlade",f.getAttribute("aBlade")),v.setIndex(f.index),v.instanceCount=g*g;let C=(0,V.material)(ve,me,{uGroundNear:l,uTileLayer:i,uKind:r,uArea:a,uHigh:{value:this.picture},uPatch:this.patch,uRing:{value:new m.Vector4(s,g,n,A)}},{side:m.DoubleSide});C.userData.noContact=!0;let k=new m.Mesh(v,C);k.frustumCulled=!1,k.renderOrder=-1,this.group.add(k)}this.group.visible=!1}async ready(e,t){this.group.visible=!0,await this.gl.compileAsync(this.group,t,e),this.group.visible=!1}tick(e){let t=this.on?1:0;return this.much===t?this.busy:(this.much=t>this.much?Math.min(t,this.much+e/de):Math.max(t,this.much-e/de),!0)}get busy(){return this.group.visible&&this.missing>0}again(){this.has.fill(-1)}draw(e,t,o,h){let l=this.much*Math.min(1,Math.max(0,(fe-t)/(fe*.4)));if(this.group.visible=l>0,V.shared.uGrass.value.set(l,this.reach),!l)return;let i=e.position,r=e.getWorldDirection(new m.Vector3),a=Math.hypot(r.x,r.z)||1;this.patch.value.set(r.x/a,r.z/a,l*l*(3-2*l),2/(e.projectionMatrix.elements[5]*o));let s=U*G,n=P/G,d=Math.min(this.reach*1.25+s,P*U/2-s),y=[];for(let v=Math.floor((i.z-d)/s);v<=(i.z+d)/s;v++)for(let f=Math.floor((i.x-d)/s);f<=(i.x+d)/s;f++){let g=(v%n+n)%n*n+(f%n+n)%n;if(this.has[g]===(v+5e3)*1e4+f+5e3)continue;let C=Math.hypot((f+.5)*s-i.x,(v+.5)*s-i.z);C<d&&y.push([C,f,v])}if(this.missing=y.length,!y.length)return;y.sort((v,f)=>v[0]-f[0]);let A=performance.now()+1.6;for(let[,v,f]of y){for(let g=0;g<G;g++)for(let C=0;C<G;C++){let k=v*G+C,D=f*G+g;this.high[(D&P-1)*P+(k&P-1)]=h(k*U,D*U)}if(this.has[(f%n+n)%n*n+(v%n+n)%n]=(f+5e3)*1e4+v+5e3,this.missing--,performance.now()>A)break}this.picture.needsUpdate=!0}dispose(){this.picture.dispose();for(let e of this.group.children)e.geometry.dispose(),e.material.dispose()}};export{K as Around,_ as Contact,J as Grass,q as Mirror,Ne as halos};
