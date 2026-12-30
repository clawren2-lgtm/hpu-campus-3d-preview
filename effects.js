var ye=Object.create;var X=Object.defineProperty;var ge=Object.getOwnPropertyDescriptor;var we=Object.getOwnPropertyNames;var be=Object.getPrototypeOf,Me=Object.prototype.hasOwnProperty;var Re=(p,e)=>()=>{try{return e||p((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};var ze=(p,e,t,o)=>{if(e&&typeof e=="object"||typeof e=="function")for(let u of we(e))!Me.call(p,u)&&u!==t&&X(p,u,{get:()=>e[u],enumerable:!(o=ge(e,u))||o.enumerable});return p};var F=(p,e,t)=>(t=p!=null?ye(be(p)):{},ze(e||!p||!p.__esModule?X(t,"default",{value:p,enumerable:!0}):t,p));var S=Re(($e,Y)=>{Y.exports=globalThis.hpuParts});var n=F(S(),1),P=F(S(),1);var Z=`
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
`;async function O(p,e,t,o,u){let l=new Map;e.traverse(i=>{let r=i,a=r.isMesh&&!Array.isArray(r.material)&&r.geometry.index?.array!==null?u(r.material):null;a&&l.set(`${a.uuid} ${Object.keys(r.geometry.attributes).sort()}`,[r,a])});for(let[i,r]of l.values()){if(await new Promise(d=>setTimeout(d,24)),!i.parent||i.geometry.index?.array===null)continue;let a=p.getRenderTarget(),c=[i.material,i.visible,i.frustumCulled,i.onBeforeRender],s=i;s.isBatchedMesh&&(i.onBeforeRender=()=>{[s._multiDrawStarts[0],s._multiDrawCounts[0],s._multiDrawCount]=[0,3,1]}),[i.material,i.visible,i.frustumCulled]=[r,!0,!1],p.setRenderTarget(o);try{p.render(i,t)}finally{[i.material,i.visible,i.frustumCulled,i.onBeforeRender]=c,p.setRenderTarget(a)}}o.dispose()}var Se=90,H={minFilter:n.NearestFilter,magFilter:n.NearestFilter,generateMipmaps:!1,type:n.UnsignedByteType},Te=18,te=35,re=.45,_=class{on=!1;gl;twins=new Map;depth=null;raw=null;out=null;flat=new n.OrthographicCamera(-1,1,1,-1,0,1);own={uDepth:{value:null},uLens:{value:new n.Vector4},uRange:{value:new n.Vector2}};raws={uRaw:{value:null}};find=this.pass(ee,this.own);blur=this.pass(Z,this.raws);much=0;constructor(e){this.gl=e}pass(e,t){let o=new n.Scene;return o.add((0,P.fullScreen)(new n.RawShaderMaterial({glslVersion:n.GLSL3,vertexShader:`precision highp float;
${P.FULL}`,fragmentShader:`precision highp float;
precision highp int;
${e}`,uniforms:t,depthTest:!1,depthWrite:!1,blending:n.NoBlending}))),o}twin(e){let t=this.twins.get(e);if(t!==void 0)return t;let o=e;return t=!o.isRawShaderMaterial||o.transparent||!o.depthWrite||o.userData.noContact?null:new n.RawShaderMaterial({glslVersion:n.GLSL3,vertexShader:`#define CONTACT
${o.vertexShader}`,fragmentShader:o.userData.holes?`#define CONTACT
${o.fragmentShader}`:`precision lowp float;
out vec4 color;
void main() { color = vec4(1.0); }`,uniforms:o.uniforms,side:o.side}),this.twins.set(e,t),t}plain(e,t,o){let u=[],l=[];e.traverseVisible(i=>{let r=i;if(!r.isMesh)return;let a=Array.isArray(r.material)?null:this.twin(r.material),c=r.geometry.boundingSphere,s=r.matrixWorld.elements;!a||r.frustumCulled&&c&&Math.hypot(c.center.x+s[12]-t.x,c.center.y+s[13]-t.y,c.center.z+s[14]-t.z)-c.radius>Se?u.push(r):l.push([r,r.material])});for(let i of u)i.visible=!1;for(let[i,r]of l)i.material=this.twins.get(r);try{return o()}finally{for(let i of u)i.visible=!0;for(let[i,r]of l)i.material=r}}async ready(e,t){await Promise.all([this.plain(e,t.position,()=>this.gl.compileAsync(e,t)),this.gl.compileAsync(this.find,this.flat),this.gl.compileAsync(this.blur,this.flat)]),await O(this.gl,e,t,new n.WebGLRenderTarget(8,8,{...H,format:n.RedFormat,depthTexture:new n.DepthTexture(8,8,n.UnsignedIntType)}),o=>this.twin(o))}size(e,t){if(this.depth?.width===e&&this.depth.height===t)return;this.free();let o=new n.DepthTexture(e,t,n.UnsignedIntType);o.minFilter=o.magFilter=n.NearestFilter,this.depth=new n.WebGLRenderTarget(e,t,{...H,format:n.RedFormat,depthTexture:o}),this.raw=new n.WebGLRenderTarget(e,t,{...H,format:n.RGBAFormat,depthBuffer:!1}),this.out=new n.WebGLRenderTarget(e,t,{...H,format:n.RGBAFormat,depthBuffer:!1}),this.own.uDepth.value=o,this.raws.uRaw.value=this.raw.texture,P.shared.uContactMap.value=this.out.texture}tick(e){let t=this.on?1:0;return this.much===t?!1:(this.much=t>this.much?Math.min(t,this.much+e/re):Math.max(t,this.much-e/re),this.much||this.free(),!0)}draw(e,t,o,u,l){let i=this.much*Math.min(1,Math.max(0,(te-o)/(te-Te)));if(P.shared.uContact.value=0,i<=0)return;let{gl:r}=this,a=t.projectionMatrix.elements,c=r.getRenderTarget();this.size(Math.ceil(u/2),Math.ceil(l/2)),r.setRenderTarget(this.depth),r.clear(!0,!0,!1),this.plain(e,t.position,()=>r.render(e,t)),this.own.uLens.value.set(1/a[0],1/a[5],a[8]/a[0],a[9]/a[5]),this.own.uRange.value.set(a[10],a[14]),r.setRenderTarget(this.raw),r.render(this.find,this.flat),r.setRenderTarget(this.out),r.render(this.blur,this.flat),r.setRenderTarget(c),P.shared.uContact.value=i}free(){for(let e of[this.depth,this.raw,this.out])e?.dispose();this.depth?.depthTexture?.dispose(),this.depth=this.raw=this.out=null,P.shared.uContactMap.value=null,P.shared.uContact.value=0}};var h=F(S(),1),M=F(S(),1);var ke=170,ie=280,Le=30,ae=85,Fe=210,oe=.5,Pe=new h.Matrix4().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),se={minFilter:h.LinearFilter,magFilter:h.LinearFilter,generateMipmaps:!1,type:h.UnsignedByteType,format:h.RGBAFormat},ne=(p,e,t)=>{let o=Math.min(1,Math.max(0,(t-p)/(e-p)));return o*o*(3-2*o)},V=class{on=!1;lakes=[];small=[];gl;under=new h.PerspectiveCamera;picture=null;blank=new h.DataTexture(new Uint8Array([90,110,130,255]),1,1);lake=null;much=0;frustum=new h.Frustum;constructor(e){this.gl=e,this.blank.needsUpdate=!0,M.shared.uMirrorMap.value=this.blank,this.under.matrixAutoUpdate=this.under.matrixWorldAutoUpdate=!1}pick(e){let{x:t,y:o,z:u}=e.position,l=null,i=0,r=0;this.frustum.setFromProjectionMatrix(new h.Matrix4().multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse));for(let a of this.lakes){let c=o-a[3],s=Math.max(0,Math.hypot(t-a[0],u-a[1])-a[2]);if(c<.3||c>ae||s>ie||!this.frustum.intersectsSphere(new h.Sphere(new h.Vector3(a[0],a[3],a[1]),a[2])))continue;let d=(1-ne(ke,ie,s))*(1-ne(Le,ae,c)),x=d*a[2]/Math.max(a[2],Math.hypot(t-a[0],c,u-a[1]));x>r*(a===this.lake?.8:1)&&([l,i,r]=[a,d,x])}return[l,i]}async ready(e,t){await O(this.gl,e,t,new h.WebGLRenderTarget(8,8,se),o=>o)}get busy(){return this.much!==(this.on&&this.lake?1:0)}tick(e){let t=this.on&&this.lake?1:0;return this.much===t?!1:(this.much=t>this.much?Math.min(t,this.much+e/oe):Math.max(t,this.much-e/oe),!0)}draw(e,t,o){let[u,l]=this.on?this.pick(t):[null,0],i=M.shared.uMirror.value;if(i.y=0,u!==this.lake&&((!u||!this.lake||Math.abs(u[3]-this.lake[3])>.35)&&(this.much=0),this.lake=u),!u||!this.much)return;let{gl:r,under:a}=this,c=u[3],s=r.getRenderTarget(),d=r.getDrawingBufferSize(new h.Vector2),x=Math.min(1100,Math.ceil(d.x/2)),T=Math.ceil(x*d.y/d.x);(this.picture?.width!==x||this.picture.height!==T)&&(this.picture?.dispose(),this.picture=new h.WebGLRenderTarget(x,T,se));let v=t.matrixWorld.elements,f=w=>new h.Vector3(v[w],-v[w+1],v[w+2]),z=f(0),A=f(4).negate(),k=f(8),G=new h.Vector3(t.position.x,2*c-t.position.y,t.position.z);a.matrixWorld.makeBasis(z,A,k).setPosition(G),a.matrixWorldInverse.copy(a.matrixWorld).invert(),a.position.copy(G),a.projectionMatrix.copy(t.projectionMatrix),M.shared.uMirrorTo.value.copy(Pe).multiply(a.projectionMatrix).multiply(a.matrixWorldInverse),a.projectionMatrixInverse.copy(a.projectionMatrix).invert(),o(a.matrixWorld.clone().multiply(a.projectionMatrixInverse));let L=new h.Vector4(0,1,0,.06-c).applyMatrix4(a.matrixWorld.clone().transpose()),C=a.projectionMatrix.elements,b=new h.Vector4((Math.sign(L.x)+C[8])/C[0],(Math.sign(L.y)+C[9])/C[5],-1,(1+C[10])/C[14]);L.multiplyScalar(2/L.dot(b)),C[2]=L.x,C[6]=L.y,C[10]=L.z+1,C[14]=L.w,a.projectionMatrixInverse.copy(a.projectionMatrix).invert();let B=M.shared.uEye.value.clone(),de=M.shared.uContact.value,I=[],J=new h.Box3,E=new h.Sphere;e.traverseVisible(w=>{let xe=w.geometry,Q=xe?.boundingSphere;!w.isMesh||!w.frustumCulled||!Q||(E.copy(Q).applyMatrix4(w.matrixWorld),J.setFromCenterAndSize(E.center,new h.Vector3(1,1,1).multiplyScalar(2*E.radius)),(E.center.distanceTo(t.position)-E.radius>Fe||J.max.y<c)&&I.push(w))});for(let w of this.small)w.visible&&I.push(w);for(let w of I)w.visible=!1;M.shared.uEye.value.copy(G),M.shared.uContact.value=0,M.shared.uMirrorMap.value=this.blank,r.setRenderTarget(this.picture),r.clear(!0,!0,!1),r.render(e,a);for(let w of I)w.visible=!0;r.setRenderTarget(s),M.shared.uMirrorMap.value=this.picture.texture,M.shared.uEye.value.copy(B),M.shared.uContact.value=de,i.set(c,l*this.much)}free(){this.picture?.dispose(),this.picture=null,this.lake=null,this.much=0,M.shared.uMirrorMap.value=this.blank,M.shared.uMirror.value.y=0}};var y=F(S(),1),g=F(S(),1),j=320,We=-.45,Ge=1.35,De=5,je=1.2,q=.45,Ee=150,ue=14,Be=34,$=class{on=!1;small=[];stale=!1;gl;eye=new y.PerspectiveCamera;picture=null;blank=new y.DataTexture(new Uint8Array([90,110,130,255]),1,1);side=-1;half=0;at=new y.Vector3(0,-1e4,0);mix=1;much=0;age=0;low=!1;constructor(e){this.gl=e,this.blank.needsUpdate=!0,g.shared.uAroundMap.value=this.blank,this.eye.matrixAutoUpdate=this.eye.matrixWorldAutoUpdate=!1}async ready(){}get busy(){return this.on?this.side>=0||this.mix<1||this.stale&&this.low||this.much>0&&this.much<1:this.much>0}tick(e){if(this.age+=e,!this.busy)return!1;if(this.side<0||!this.on){this.mix=Math.min(1,this.mix+e/q);let t=this.on&&this.low?1:0;this.much=t>this.much?Math.min(t,this.much+e/q):Math.max(t,this.much-e/q)}return!0}draw(e,t,o,u){let{gl:l,eye:i}=this,r=g.shared.uAround.value,a=g.shared.uAroundOld.value,c=1-Math.min(1,Math.max(0,(o-ue)/(Be-ue)));if(this.low=c>0,!this.on||!this.low){this.side=-1,r.w=this.much*c;return}let s=this.picture??=new y.WebGLRenderTarget(j*4,j*2,{minFilter:y.LinearFilter,magFilter:y.LinearFilter,generateMipmaps:!1,type:y.UnsignedByteType,format:y.RGBAFormat});if(this.side<0&&this.mix===1&&(this.at.distanceTo(t.position)>De||this.stale&&this.age>je)&&(this.side=0,this.stale=!1,this.at.copy(t.position)),this.side>=0){let d=this.side*Math.PI/2,x=.3,T=1-this.half,v=new y.Sphere,f=[],z=new y.Vector3(-Math.sin(d),0,Math.cos(d)),A=new y.Vector3(Math.cos(d),0,Math.sin(d));i.matrixWorld.makeBasis(A,new y.Vector3(0,1,0),z).setPosition(this.at),i.matrixWorldInverse.copy(i.matrixWorld).invert(),i.position.copy(this.at),i.projectionMatrix.makePerspective(-x,x,Ge*x,We*x,x,2500),i.projectionMatrixInverse.copy(i.projectionMatrix).invert(),e.traverseVisible(b=>{let B=b.geometry?.boundingSphere;!b.isMesh||!b.frustumCulled||!B||(v.copy(B).applyMatrix4(b.matrixWorld),v.center.distanceTo(this.at)-v.radius>Ee&&f.push(b))});for(let b of this.small)b.visible&&f.push(b);for(let b of f)b.visible=!1;let k=g.shared.uEye.value.clone(),G=g.shared.uContact.value,L=g.shared.uMirror.value.y,C=l.getRenderTarget();g.shared.uEye.value.copy(this.at),g.shared.uContact.value=g.shared.uMirror.value.y=r.w=0,g.shared.uAroundMap.value=this.blank,u(i.matrixWorld.clone().multiply(i.projectionMatrixInverse)),s.viewport.set(this.side*j,T*j,j,j),s.scissor.copy(s.viewport),s.scissorTest=!0,l.setRenderTarget(s),l.clear(!0,!0,!1),l.render(e,i),l.setRenderTarget(C);for(let b of f)b.visible=!0;g.shared.uEye.value.copy(k),g.shared.uContact.value=G,g.shared.uMirror.value.y=L,++this.side>3&&(this.side=-1,this.age=0,a.set(r.x,r.y,r.z,T),r.set(this.at.x,this.at.y,this.at.z,0),this.mix=this.much>0?0:1,this.half=T,this.much||(this.much=.001))}g.shared.uAroundMap.value=s.texture,g.shared.uAroundMix.value=this.mix,r.w=this.much*c}free(){this.picture?.dispose(),this.picture=null,this.side=-1,this.much=0,this.at.y=-1e4,g.shared.uAroundMap.value=this.blank,g.shared.uAround.value.w=0}};var R=F(S(),1),he=F(S(),1);var le=`precision highp float;
in vec2 vAt;
in float vMuch;
out vec4 color;
void main() {
float d = dot(vAt, vAt);
if (d >= 1.0) discard;
float k = 1.0 - d, g = vMuch * (0.30 * k * k * k + 0.55 * exp(-d * 26.0));
color = vec4(vec3(1.0, 0.80, 0.53) * g, g * 0.55);
}
`;var ce=`precision highp float;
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
`;function He(p){let e=new R.InstancedBufferGeometry,t={value:.001};e.setAttribute("aCorner",new R.BufferAttribute(new Float32Array([-1,-1,1,-1,1,1,-1,1]),2)),e.setIndex([0,1,2,0,2,3]),e.setAttribute("iHead",new R.InstancedBufferAttribute(p,4)),e.instanceCount=p.length/4;let{uNight:o,uHaze:u}=he.shared,l=new R.RawShaderMaterial({glslVersion:R.GLSL3,vertexShader:ce,fragmentShader:le,uniforms:{uNight:o,uHaze:u,uPixel:t},side:R.DoubleSide,transparent:!0,premultipliedAlpha:!0,depthWrite:!1}),i=new R.Mesh(e,l);return i.frustumCulled=!1,i.renderOrder=7,i.onBeforeRender=(r,a,c)=>{let s=r.getRenderTarget();t.value=2/(c.projectionMatrix.elements[5]*(s?s.viewport.w:r.domElement.height)),l.uniformsNeedUpdate=!0},i}var m=F(S(),1),U=F(S(),1);var pe=`in vec3 vPos;
in vec3 vNor;
in vec3 vColor;
in float vUp;
out vec4 color;
void main() {
vec3 n = normalize(vNor), toEye = normalize(uEye - vPos);
Skin s = Skin(vColor, n, mix(0.55, 1.0, vUp), 0.0, 0.0, 0.10 + 0.35 * vUp, vec3(0.0));
color = vec4(finish(shade(s, vPos, vec3(0.0, 1.0, 0.0), toEye), vPos), 1.0);
}
`;var me=`
precision highp sampler2DArray;
precision highp usampler2D;
uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;
uniform vec3 uEye;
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
vec3 green = mix(vec3(0.063, 0.122, 0.024), vec3(0.110, 0.174, 0.038), 0.55 * wide + 0.45 * patch_);
green = mix(green, green * vec3(1.35, 1.08, 0.75), uFall * 0.45);
green *= 0.86 + 0.34 * b.z;
green = mix(green, vec3(0.200, 0.190, 0.080), step(0.965, a.y) * 0.6);
vColor = mix(green, green * mix(0.55, 1.35, up), smoothstep(0.0, 0.5, fade));
vNor = normalize(vec3(-way.x * lean * up, 1.0, -way.y * lean * up) + 0.35 * vec3(toEye.x, 0.0, toEye.y));
vUp = up;
vPos = p;
gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}
`;var W=256,N=.25,D=16,ve=9,fe=.9,_e={rich:[[.042,3.4,3,2,.066],[.085,8,3,1,.07],[.19,19,4,1,.074]],small:[[.085,4.2,3,1,.066],[.2,10,4,1,.074]]};function Ve(p,e){let t=[],o=[];for(let l=0;l<p;l++){let i=t.length/3;for(let r=0;r<e;r++)t.push(-1,r/e,l,1,r/e,l);t.push(0,1,l);for(let r=0;r<e-1;r++)o.push(i+r*2,i+r*2+1,i+r*2+2,i+r*2+2,i+r*2+1,i+r*2+3);o.push(i+e*2-2,i+e*2-1,i+e*2)}let u=new m.BufferGeometry;return u.setAttribute("aBlade",new m.BufferAttribute(new Float32Array(t),3)),u.setIndex(o),u}var K=class{on=!1;group=new m.Group;gl;high=new Float32Array(W*W).fill(-1e4);picture=new m.DataTexture(this.high,W,W,m.RedFormat,m.FloatType);has=new Int32Array((W/D)**2).fill(-1);patch={value:new m.Vector4};much=0;reach;missing=0;constructor(e,t,o){this.gl=e,this.picture.minFilter=this.picture.magFilter=m.NearestFilter,this.picture.wrapS=this.picture.wrapT=m.RepeatWrapping,this.picture.needsUpdate=!0;let u=_e[o?"rich":"small"];this.reach=u[u.length-1][1];let{uGroundNear:l,uTileLayer:i,uKind:r,uArea:a}=t;for(let[c,s,d,x,T]of u){let v=new m.InstancedBufferGeometry,f=Ve(d,x),z=Math.ceil(s*1.5/c);v.setAttribute("aBlade",f.getAttribute("aBlade")),v.setIndex(f.index),v.instanceCount=z*z;let A=(0,U.material)(me,pe,{uGroundNear:l,uTileLayer:i,uKind:r,uArea:a,uHigh:{value:this.picture},uPatch:this.patch,uRing:{value:new m.Vector4(c,z,s,T)}},{side:m.DoubleSide});A.userData.noContact=!0;let k=new m.Mesh(v,A);k.frustumCulled=!1,k.renderOrder=-1,this.group.add(k)}this.group.visible=!1}async ready(e,t){this.group.visible=!0,await this.gl.compileAsync(this.group,t,e),this.group.visible=!1}tick(e){let t=this.on?1:0;return this.much===t?this.busy:(this.much=t>this.much?Math.min(t,this.much+e/fe):Math.max(t,this.much-e/fe),!0)}get busy(){return this.group.visible&&this.missing>0}again(){this.has.fill(-1)}draw(e,t,o,u){let l=this.much*Math.min(1,Math.max(0,(ve-t)/(ve*.4)));if(this.group.visible=l>0,U.shared.uGrass.value.set(l,this.reach),!l)return;let i=e.position,r=e.getWorldDirection(new m.Vector3),a=Math.hypot(r.x,r.z)||1;this.patch.value.set(r.x/a,r.z/a,l*l*(3-2*l),2/(e.projectionMatrix.elements[5]*o));let c=N*D,s=W/D,d=Math.min(this.reach*1.25+c,W*N/2-c),x=[];for(let v=Math.floor((i.z-d)/c);v<=(i.z+d)/c;v++)for(let f=Math.floor((i.x-d)/c);f<=(i.x+d)/c;f++){let z=(v%s+s)%s*s+(f%s+s)%s;if(this.has[z]===(v+5e3)*1e4+f+5e3)continue;let A=Math.hypot((f+.5)*c-i.x,(v+.5)*c-i.z);A<d&&x.push([A,f,v])}if(this.missing=x.length,!x.length)return;x.sort((v,f)=>v[0]-f[0]);let T=performance.now()+1.6;for(let[,v,f]of x){for(let z=0;z<D;z++)for(let A=0;A<D;A++){let k=v*D+A,G=f*D+z;this.high[(G&W-1)*W+(k&W-1)]=u(k*N,G*N)}if(this.has[(f%s+s)%s*s+(v%s+s)%s]=(f+5e3)*1e4+v+5e3,this.missing--,performance.now()>T)break}this.picture.needsUpdate=!0}dispose(){this.picture.dispose();for(let e of this.group.children)e.geometry.dispose(),e.material.dispose()}};export{$ as Around,_ as Contact,K as Grass,V as Mirror,He as halos};
