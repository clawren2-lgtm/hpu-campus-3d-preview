var ye=Object.create;var X=Object.defineProperty;var ge=Object.getOwnPropertyDescriptor;var we=Object.getOwnPropertyNames;var be=Object.getPrototypeOf,Me=Object.prototype.hasOwnProperty;var Re=(m,e)=>()=>{try{return e||m((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};var ze=(m,e,t,a)=>{if(e&&typeof e=="object"||typeof e=="function")for(let h of we(e))!Me.call(m,h)&&h!==t&&X(m,h,{get:()=>e[h],enumerable:!(a=ge(e,h))||a.enumerable});return m};var W=(m,e,t)=>(t=m!=null?ye(be(m)):{},ze(e||!m||!m.__esModule?X(t,"default",{value:m,enumerable:!0}):t,m));var L=Re((Ke,Y)=>{Y.exports=globalThis.hpuParts});var n=W(L(),1),F=W(L(),1);var Z=`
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
`;async function B(m,e,t,a,h){let u=new Map;e.traverse(i=>{let r=i,s=r.isMesh&&!Array.isArray(r.material)&&r.geometry.index?.array!==null?h(r.material):null;s&&u.set(`${s.uuid} ${Object.keys(r.geometry.attributes).sort()}`,[r,s])});for(let[i,r]of u.values()){if(await new Promise(p=>setTimeout(p,24)),!i.parent||i.geometry.index?.array===null)continue;let s=m.getRenderTarget(),o=[i.material,i.visible,i.frustumCulled,i.onBeforeRender],l=i;l.isBatchedMesh&&(i.onBeforeRender=()=>{[l._multiDrawStarts[0],l._multiDrawCounts[0],l._multiDrawCount]=[0,3,1]}),[i.material,i.visible,i.frustumCulled]=[r,!0,!1],m.setRenderTarget(a);try{m.render(i,t)}finally{[i.material,i.visible,i.frustumCulled,i.onBeforeRender]=o,m.setRenderTarget(s)}}a.dispose()}var Ce=90,O={minFilter:n.NearestFilter,magFilter:n.NearestFilter,generateMipmaps:!1,type:n.UnsignedByteType},Te=18,te=35,re=.45,V=class{on=!1;gl;twins=new Map;depth=null;raw=null;out=null;flat=new n.OrthographicCamera(-1,1,1,-1,0,1);own={uDepth:{value:null},uLens:{value:new n.Vector4},uRange:{value:new n.Vector2}};raws={uRaw:{value:null}};find=this.pass(ee,this.own);blur=this.pass(Z,this.raws);much=0;constructor(e){this.gl=e}pass(e,t){let a=new n.Scene;return a.add((0,F.fullScreen)(new n.RawShaderMaterial({glslVersion:n.GLSL3,vertexShader:`precision highp float;
${F.FULL}`,fragmentShader:`precision highp float;
precision highp int;
${e}`,uniforms:t,depthTest:!1,depthWrite:!1,blending:n.NoBlending}))),a}twin(e){let t=this.twins.get(e);if(t!==void 0)return t;let a=e;return t=!a.isRawShaderMaterial||a.transparent||!a.depthWrite||a.userData.noContact?null:new n.RawShaderMaterial({glslVersion:n.GLSL3,vertexShader:`#define CONTACT
${a.vertexShader}`,fragmentShader:a.userData.holes?`#define CONTACT
${a.fragmentShader}`:`precision lowp float;
out vec4 color;
void main() { color = vec4(1.0); }`,uniforms:a.uniforms,side:a.side}),this.twins.set(e,t),t}plain(e,t,a){let h=[],u=[];e.traverseVisible(i=>{let r=i;if(!r.isMesh)return;let s=Array.isArray(r.material)?null:this.twin(r.material),o=r.geometry.boundingSphere,l=r.matrixWorld.elements;!s||r.frustumCulled&&o&&Math.hypot(o.center.x+l[12]-t.x,o.center.y+l[13]-t.y,o.center.z+l[14]-t.z)-o.radius>Ce?h.push(r):u.push([r,r.material])});for(let i of h)i.visible=!1;for(let[i,r]of u)i.material=this.twins.get(r);try{return a()}finally{for(let i of h)i.visible=!0;for(let[i,r]of u)i.material=r}}async ready(e,t){await Promise.all([this.plain(e,t.position,()=>this.gl.compileAsync(e,t)),this.gl.compileAsync(this.find,this.flat),this.gl.compileAsync(this.blur,this.flat)]),await B(this.gl,e,t,new n.WebGLRenderTarget(8,8,{...O,format:n.RedFormat,depthTexture:new n.DepthTexture(8,8,n.UnsignedIntType)}),a=>this.twin(a))}size(e,t){if(this.depth?.width===e&&this.depth.height===t)return;this.free();let a=new n.DepthTexture(e,t,n.UnsignedIntType);a.minFilter=a.magFilter=n.NearestFilter,this.depth=new n.WebGLRenderTarget(e,t,{...O,format:n.RedFormat,depthTexture:a}),this.raw=new n.WebGLRenderTarget(e,t,{...O,format:n.RGBAFormat,depthBuffer:!1}),this.out=new n.WebGLRenderTarget(e,t,{...O,format:n.RGBAFormat,depthBuffer:!1}),this.own.uDepth.value=a,this.raws.uRaw.value=this.raw.texture,F.shared.uContactMap.value=this.out.texture}tick(e){let t=this.on?1:0;return this.much===t?!1:(this.much=t>this.much?Math.min(t,this.much+e/re):Math.max(t,this.much-e/re),this.much||this.free(),!0)}draw(e,t,a,h,u){let i=this.much*Math.min(1,Math.max(0,(te-a)/(te-Te)));if(F.shared.uContact.value=0,i<=0)return;let{gl:r}=this,s=t.projectionMatrix.elements,o=r.getRenderTarget();this.size(Math.ceil(h/2),Math.ceil(u/2)),r.setRenderTarget(this.depth),r.clear(!0,!0,!1),this.plain(e,t.position,()=>r.render(e,t)),this.own.uLens.value.set(1/s[0],1/s[5],s[8]/s[0],s[9]/s[5]),this.own.uRange.value.set(s[10],s[14]),r.setRenderTarget(this.raw),r.render(this.find,this.flat),r.setRenderTarget(this.out),r.render(this.blur,this.flat),r.setRenderTarget(o),F.shared.uContact.value=i}free(){for(let e of[this.depth,this.raw,this.out])e?.dispose();this.depth?.depthTexture?.dispose(),this.depth=this.raw=this.out=null,F.shared.uContactMap.value=null,F.shared.uContact.value=0}};var c=W(L(),1),S=W(L(),1);var Le=170,ie=280,ke=30,ae=85,We=210,se=.5,Fe=new c.Matrix4().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),oe={minFilter:c.LinearFilter,magFilter:c.LinearFilter,generateMipmaps:!1,type:c.UnsignedByteType,format:c.RGBAFormat},ne=(m,e,t)=>{let a=Math.min(1,Math.max(0,(t-m)/(e-m)));return a*a*(3-2*a)},_=class{on=!1;lakes=[];wide=!1;small=[];gl;under=new c.PerspectiveCamera;picture=null;blank=new c.DataTexture(new Uint8Array([90,110,130,255]),1,1);lake=null;much=0;frustum=new c.Frustum;constructor(e){this.gl=e,this.blank.needsUpdate=!0,S.shared.uMirrorMap.value=this.blank,this.under.matrixAutoUpdate=this.under.matrixWorldAutoUpdate=!1}pick(e){let{x:t,y:a,z:h}=e.position,u=null,i=0,r=0;this.frustum.setFromProjectionMatrix(new c.Matrix4().multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse));for(let s of this.lakes){let o=a-s[3],l=Math.max(0,Math.hypot(t-s[0],h-s[1])-s[2]);if(o<.3||o>ae||l>ie||!this.frustum.intersectsSphere(new c.Sphere(new c.Vector3(s[0],s[3],s[1]),s[2])))continue;let p=(1-ne(Le,ie,l))*(1-ne(ke,ae,o)),x=p*s[2]/Math.max(s[2],Math.hypot(t-s[0],o,h-s[1]));x>r*(s===this.lake?.8:1)&&([u,i,r]=[s,p,x])}return[u,i]}async ready(e,t){await B(this.gl,e,t,new c.WebGLRenderTarget(8,8,oe),a=>a)}get busy(){return this.much!==(this.on&&this.lake?1:0)}tick(e){let t=this.on&&this.lake?1:0;return this.much===t?!1:(this.much=t>this.much?Math.min(t,this.much+e/se):Math.max(t,this.much-e/se),!0)}draw(e,t,a,h){let[u,i]=this.on?this.pick(t):[null,0],r=S.shared.uMirror.value;if(r.y=0,u!==this.lake&&((!u||!this.lake||Math.abs(u[3]-this.lake[3])>.35)&&(this.much=0),this.lake=u),!u||!this.much)return;let{gl:s,under:o}=this,l=u[3],p=s.getRenderTarget(),x=s.getDrawingBufferSize(new c.Vector2),w=this.wide?Math.min(2200,x.x):Math.min(1100,Math.ceil(x.x/2)),M=Math.ceil(w*x.y/x.x);(this.picture?.width!==w||this.picture.height!==M)&&(this.picture?.dispose(),this.picture=new c.WebGLRenderTarget(w,M,oe));let d=t.matrixWorld.elements,f=b=>new c.Vector3(d[b],-d[b+1],d[b+2]),R=f(0),z=f(4).negate(),G=f(8),P=new c.Vector3(t.position.x,2*l-t.position.y,t.position.z);o.matrixWorld.makeBasis(R,z,G).setPosition(P),o.matrixWorldInverse.copy(o.matrixWorld).invert(),o.position.copy(P),o.projectionMatrix.copy(t.projectionMatrix),S.shared.uMirrorTo.value.copy(Fe).multiply(o.projectionMatrix).multiply(o.matrixWorldInverse),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),a(o.matrixWorld.clone().multiply(o.projectionMatrixInverse));let k=new c.Vector4(0,1,0,.06-l).applyMatrix4(o.matrixWorld.clone().transpose()),T=o.projectionMatrix.elements,U=new c.Vector4((Math.sign(k.x)+T[8])/T[0],(Math.sign(k.y)+T[9])/T[5],-1,(1+T[10])/T[14]);k.multiplyScalar(2/k.dot(U)),T[2]=k.x,T[6]=k.y,T[10]=k.z+1,T[14]=k.w,o.projectionMatrixInverse.copy(o.projectionMatrix).invert();let A=S.shared.uEye.value.clone(),E=S.shared.uContact.value,j=[],J=new c.Box3,I=new c.Sphere;e.traverseVisible(b=>{let xe=b.geometry,Q=xe?.boundingSphere;!b.isMesh||!b.frustumCulled||!Q||(I.copy(Q).applyMatrix4(b.matrixWorld),J.setFromCenterAndSize(I.center,new c.Vector3(1,1,1).multiplyScalar(2*I.radius)),(I.center.distanceTo(t.position)-I.radius>We||J.max.y<l)&&j.push(b))});for(let b of this.small)b.visible&&j.push(b);for(let b of j)b.visible=!1;S.shared.uEye.value.copy(P),S.shared.uContact.value=0,S.shared.uMirrorMap.value=this.blank,s.setRenderTarget(this.picture),s.clear(!0,!0,!1),h(P,()=>s.render(e,o));for(let b of j)b.visible=!0;s.setRenderTarget(p),S.shared.uMirrorMap.value=this.picture.texture,S.shared.uEye.value.copy(A),S.shared.uContact.value=E,r.set(l,i*this.much)}free(){this.picture?.dispose(),this.picture=null,this.lake=null,this.much=0,S.shared.uMirrorMap.value=this.blank,S.shared.uMirror.value.y=0}};var y=W(L(),1),g=W(L(),1),ue=320,Pe=720,De=-.45,Ge=1.35,Ie=5,Ee=1.2,q=.45,je=150,le=14,Be=34,$=class{on=!1;small=[];stale=!1;gl;eye=new y.PerspectiveCamera;picture=null;blank=new y.DataTexture(new Uint8Array([90,110,130,255]),1,1);side=-1;half=0;at=new y.Vector3(0,-1e4,0);mix=1;much=0;age=0;low=!1;constructor(e){this.gl=e,this.blank.needsUpdate=!0,g.shared.uAroundMap.value=this.blank,this.eye.matrixAutoUpdate=this.eye.matrixWorldAutoUpdate=!1}size=ue;wide(e){let t=e?Pe:ue;t!==this.size&&(this.size=t,this.picture?.dispose(),this.picture=null,g.shared.uAroundMap.value=this.blank,this.at.set(0,-1e4,0),this.side=-1,this.mix=1,this.much=0)}async ready(){}get busy(){return this.on?this.side>=0||this.mix<1||this.stale&&this.low||this.much>0&&this.much<1:this.much>0}tick(e){if(this.age+=e,!this.busy)return!1;if(this.side<0||!this.on){this.mix=Math.min(1,this.mix+e/q);let t=this.on&&this.low?1:0;this.much=t>this.much?Math.min(t,this.much+e/q):Math.max(t,this.much-e/q)}return!0}draw(e,t,a,h,u){let{gl:i,eye:r}=this,s=g.shared.uAround.value,o=g.shared.uAroundOld.value,l=1-Math.min(1,Math.max(0,(a-le)/(Be-le)));if(this.low=l>0,!this.on||!this.low){this.side=-1,s.w=this.much*l;return}let p=this.size,x=this.picture??=new y.WebGLRenderTarget(p*4,p*2,{minFilter:y.LinearFilter,magFilter:y.LinearFilter,generateMipmaps:!1,type:y.UnsignedByteType,format:y.RGBAFormat});if(this.side<0&&this.mix===1&&(this.at.distanceTo(t.position)>Ie||this.stale&&this.age>Ee)&&(this.side=0,this.stale=!1,this.at.copy(t.position)),this.side>=0){let w=this.side*Math.PI/2,M=.3,d=1-this.half,f=new y.Sphere,R=[],z=new y.Vector3(-Math.sin(w),0,Math.cos(w)),G=new y.Vector3(Math.cos(w),0,Math.sin(w));r.matrixWorld.makeBasis(G,new y.Vector3(0,1,0),z).setPosition(this.at),r.matrixWorldInverse.copy(r.matrixWorld).invert(),r.position.copy(this.at),r.projectionMatrix.makePerspective(-M,M,Ge*M,De*M,M,2500),r.projectionMatrixInverse.copy(r.projectionMatrix).invert(),e.traverseVisible(A=>{let E=A.geometry?.boundingSphere;!A.isMesh||!A.frustumCulled||!E||(f.copy(E).applyMatrix4(A.matrixWorld),f.center.distanceTo(this.at)-f.radius>je&&R.push(A))});for(let A of this.small)A.visible&&R.push(A);for(let A of R)A.visible=!1;let P=g.shared.uEye.value.clone(),k=g.shared.uContact.value,T=g.shared.uMirror.value.y,U=i.getRenderTarget();g.shared.uEye.value.copy(this.at),g.shared.uContact.value=g.shared.uMirror.value.y=s.w=0,g.shared.uAroundMap.value=this.blank,h(r.matrixWorld.clone().multiply(r.projectionMatrixInverse)),x.viewport.set(this.side*p,d*p,p,p),x.scissor.copy(x.viewport),x.scissorTest=!0,i.setRenderTarget(x),i.clear(!0,!0,!1),u(this.at,()=>i.render(e,r)),i.setRenderTarget(U);for(let A of R)A.visible=!0;g.shared.uEye.value.copy(P),g.shared.uContact.value=k,g.shared.uMirror.value.y=T,++this.side>3&&(this.side=-1,this.age=0,o.set(s.x,s.y,s.z,d),s.set(this.at.x,this.at.y,this.at.z,0),this.mix=this.much>0?0:1,this.half=d,this.much||(this.much=.001))}g.shared.uAroundMap.value=x.texture,g.shared.uAroundMix.value=this.mix,s.w=this.much*l}free(){this.picture?.dispose(),this.picture=null,this.side=-1,this.much=0,this.at.y=-1e4,g.shared.uAroundMap.value=this.blank,g.shared.uAround.value.w=0}};var C=W(L(),1),pe=W(L(),1);var he=`precision highp float;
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
`;function Ne(m){let e=new C.InstancedBufferGeometry,t={value:.001};e.setAttribute("aCorner",new C.BufferAttribute(new Float32Array([-1,-1,1,-1,1,1,-1,1]),2)),e.setIndex([0,1,2,0,2,3]),e.setAttribute("iHead",new C.InstancedBufferAttribute(m,4)),e.instanceCount=m.length/4;let{uNight:a,uHaze:h}=pe.shared,u=new C.RawShaderMaterial({glslVersion:C.GLSL3,vertexShader:ce,fragmentShader:he,uniforms:{uNight:a,uHaze:h,uPixel:t},side:C.DoubleSide,transparent:!0,premultipliedAlpha:!0,depthWrite:!1}),i=new C.Mesh(e,u);return i.frustumCulled=!1,i.renderOrder=7,i.onBeforeRender=(r,s,o)=>{let l=r.getRenderTarget();t.value=2/(o.projectionMatrix.elements[5]*(l?l.viewport.w:r.domElement.height)),u.uniformsNeedUpdate=!0},i}var v=W(L(),1),N=W(L(),1);var me=`in vec3 vPos;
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
`;var H=.25,D=16,fe=9,de=.9,_e={rich:[[.042,3.4,3,2,.066],[.085,8,3,1,.07],[.19,19,4,1,.074]],small:[[.085,4.2,3,1,.066],[.2,10,4,1,.074]],lush:[[.034,4.2,3,2,.068],[.068,11,3,2,.071],[.15,26,4,1,.076],[.34,52,5,1,.084]]};function qe(m,e){let t=[],a=[];for(let u=0;u<m;u++){let i=t.length/3;for(let r=0;r<e;r++)t.push(-1,r/e,u,1,r/e,u);t.push(0,1,u);for(let r=0;r<e-1;r++)a.push(i+r*2,i+r*2+1,i+r*2+2,i+r*2+2,i+r*2+1,i+r*2+3);a.push(i+e*2-2,i+e*2-1,i+e*2)}let h=new v.BufferGeometry;return h.setAttribute("aBlade",new v.BufferAttribute(new Float32Array(t),3)),h.setIndex(a),h}var K=class{on=!1;group=new v.Group;gl;wide=0;high;map={value:null};has;patch={value:new v.Vector4};much=0;reach=0;ground;missing=0;constructor(e,t,a){this.gl=e,this.ground=t,this.group.visible=!1,this.lay(a)}lay(e){this.dispose(),this.group.clear();let t=_e[e],a=this.wide=e==="lush"?512:256,h=this.map.value=new v.DataTexture(this.high=new Float32Array(a*a).fill(-1e4),a,a,v.RedFormat,v.FloatType);this.has=new Int32Array((a/D)**2).fill(-1),h.minFilter=h.magFilter=v.NearestFilter,h.wrapS=h.wrapT=v.RepeatWrapping,h.needsUpdate=!0,this.reach=t[t.length-1][1];let{uGroundNear:u,uTileLayer:i,uKind:r,uArea:s}=this.ground;for(let[o,l,p,x,w]of t){let M=new v.InstancedBufferGeometry,d=qe(p,x),f=Math.ceil(l*1.5/o);M.setAttribute("aBlade",d.getAttribute("aBlade")),M.setIndex(d.index),M.instanceCount=f*f;let R=(0,N.material)(ve,me,{uGroundNear:u,uTileLayer:i,uKind:r,uArea:s,uHigh:this.map,uPatch:this.patch,uRing:{value:new v.Vector4(o,f,l,w)}},{side:v.DoubleSide});R.userData.noContact=!0;let z=new v.Mesh(M,R);z.frustumCulled=!1,z.renderOrder=-1,this.group.add(z)}}async ready(e,t){this.group.visible=!0,await this.gl.compileAsync(this.group,t,e),this.group.visible=!1}tick(e){let t=this.on?1:0;return this.much===t?this.busy:(this.much=t>this.much?Math.min(t,this.much+e/de):Math.max(t,this.much-e/de),!0)}get busy(){return this.group.visible&&this.missing>0}again(){this.has.fill(-1)}draw(e,t,a,h){let u=this.much*Math.min(1,Math.max(0,(fe-t)/(fe*.4)));if(this.group.visible=u>0,N.shared.uGrass.value.set(u,this.reach),!u)return;let i=e.position,r=e.getWorldDirection(new v.Vector3),s=Math.hypot(r.x,r.z)||1;this.patch.value.set(r.x/s,r.z/s,u*u*(3-2*u),2/(e.projectionMatrix.elements[5]*a));let o=this.wide,l=H*D,p=o/D,x=Math.min(this.reach*1.25+l,o*H/2-l),w=[];for(let d=Math.floor((i.z-x)/l);d<=(i.z+x)/l;d++)for(let f=Math.floor((i.x-x)/l);f<=(i.x+x)/l;f++){let R=(d%p+p)%p*p+(f%p+p)%p;if(this.has[R]===(d+5e3)*1e4+f+5e3)continue;let z=Math.hypot((f+.5)*l-i.x,(d+.5)*l-i.z);z<x&&w.push([z,f,d])}if(this.missing=w.length,!w.length)return;w.sort((d,f)=>d[0]-f[0]);let M=performance.now()+1.6;for(let[,d,f]of w){for(let R=0;R<D;R++)for(let z=0;z<D;z++){let G=d*D+z,P=f*D+R;this.high[(P&o-1)*o+(G&o-1)]=h(G*H,P*H)}if(this.has[(f%p+p)%p*p+(d%p+p)%p]=(f+5e3)*1e4+d+5e3,this.missing--,performance.now()>M)break}this.map.value.needsUpdate=!0}dispose(){this.map.value?.dispose();for(let e of this.group.children)e.geometry.dispose(),e.material.dispose()}};export{$ as Around,V as Contact,K as Grass,_ as Mirror,Ne as halos};
