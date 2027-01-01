var Re=Object.create;var Y=Object.defineProperty;var ze=Object.getOwnPropertyDescriptor;var Se=Object.getOwnPropertyNames;var Ae=Object.getPrototypeOf,Ce=Object.prototype.hasOwnProperty;var Le=(h,e)=>()=>{try{return e||h((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};var Te=(h,e,t,a)=>{if(e&&typeof e=="object"||typeof e=="function")for(let u of Se(e))!Ce.call(h,u)&&u!==t&&Y(h,u,{get:()=>e[u],enumerable:!(a=ze(e,u))||a.enumerable});return h};var k=(h,e,t)=>(t=h!=null?Re(Ae(h)):{},Te(e||!h||!h.__esModule?Y(t,"default",{value:h,enumerable:!0}):t,h));var T=Le((et,ee)=>{ee.exports=globalThis.hpuParts});var c=k(T(),1),F=k(T(),1);var te=`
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
`;var re=`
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
`;async function N(h,e,t,a,u){let s=new Map,o=!1,r=()=>{o=!0};h.domElement.addEventListener("webglcontextlost",r,{once:!0}),e.traverse(i=>{let n=i,l=n.isMesh&&!Array.isArray(n.material)&&n.geometry.index?.array!==null?u(n.material):null;l&&s.set(`${l.uuid} ${Object.keys(n.geometry.attributes).sort()}`,[n,l])});for(let[i,n]of s.values()){if(await new Promise(w=>setTimeout(w,24)),o)return;if(!i.parent||i.geometry.index?.array===null)continue;let l=h.getRenderTarget(),p=[i.material,i.visible,i.frustumCulled,i.onBeforeRender],f=i;f.isBatchedMesh&&(i.onBeforeRender=()=>{[f._multiDrawStarts[0],f._multiDrawCounts[0],f._multiDrawCount]=[0,3,1]}),[i.material,i.visible,i.frustumCulled]=[n,!0,!1],h.setRenderTarget(a);try{h.render(i,t)}finally{[i.material,i.visible,i.frustumCulled,i.onBeforeRender]=p,h.setRenderTarget(l)}}h.domElement.removeEventListener("webglcontextlost",r),a.dispose()}function I(h,e,t,a=null){let u=h.compile(e,t,a),s=o=>h.properties.get(o).currentProgram;return new Promise(o=>{let r=()=>{for(let i of u)(s(i)?.isReady()??!0)&&u.delete(i);u.size?setTimeout(r,10):o()};r()})}var Pe=90,H={minFilter:c.NearestFilter,magFilter:c.NearestFilter,generateMipmaps:!1,type:c.UnsignedByteType},ke=18,ie=35,ae=.45,V=class{on=!1;fine=!1;gl;twins=new Map;depth=null;raw=null;out=null;flat=new c.OrthographicCamera(-1,1,1,-1,0,1);own={uDepth:{value:null},uLens:{value:new c.Vector4},uRange:{value:new c.Vector2}};raws={uRaw:{value:null}};find=this.pass(re,this.own);blur=this.pass(te,this.raws);much=0;constructor(e){this.gl=e}pass(e,t){let a=new c.Scene;return a.add((0,F.fullScreen)(new c.RawShaderMaterial({glslVersion:c.GLSL3,vertexShader:`precision highp float;
${F.FULL}`,fragmentShader:`precision highp float;
precision highp int;
${e}`,uniforms:t,depthTest:!1,depthWrite:!1,blending:c.NoBlending}))),a}twin(e){let t=this.twins.get(e);if(t!==void 0)return t;let a=e;return t=!a.isRawShaderMaterial||a.transparent||!a.depthWrite||a.userData.noContact?null:new c.RawShaderMaterial({glslVersion:c.GLSL3,vertexShader:`#define CONTACT
${a.vertexShader}`,fragmentShader:a.userData.holes?`#define CONTACT
${a.fragmentShader}`:`precision lowp float;
out vec4 color;
void main() { color = vec4(1.0); }`,uniforms:a.uniforms,side:a.side}),this.twins.set(e,t),t}plain(e,t,a){let u=[],s=[];e.traverseVisible(o=>{let r=o;if(!r.isMesh)return;let i=Array.isArray(r.material)?null:this.twin(r.material),n=r.geometry.boundingSphere,l=r.matrixWorld.elements;!i||r.frustumCulled&&n&&Math.hypot(n.center.x+l[12]-t.x,n.center.y+l[13]-t.y,n.center.z+l[14]-t.z)-n.radius>Pe?u.push(r):s.push([r,r.material])});for(let o of u)o.visible=!1;for(let[o,r]of s)o.material=this.twins.get(r);try{return a()}finally{for(let o of u)o.visible=!0;for(let[o,r]of s)o.material=r}}async ready(e,t){await Promise.all([this.plain(e,t.position,()=>I(this.gl,e,t)),I(this.gl,this.find,this.flat),I(this.gl,this.blur,this.flat)]),await N(this.gl,e,t,new c.WebGLRenderTarget(8,8,{...H,format:c.RedFormat,depthTexture:new c.DepthTexture(8,8,c.UnsignedIntType)}),a=>this.twin(a))}size(e,t){if(this.depth?.width===e&&this.depth.height===t)return;this.free();let a=new c.DepthTexture(e,t,c.UnsignedIntType);a.minFilter=a.magFilter=c.NearestFilter,this.depth=new c.WebGLRenderTarget(e,t,{...H,format:c.RedFormat,depthTexture:a}),this.raw=new c.WebGLRenderTarget(e,t,{...H,format:c.RGBAFormat,depthBuffer:!1}),this.out=new c.WebGLRenderTarget(e,t,{...H,format:c.RGBAFormat,depthBuffer:!1}),this.own.uDepth.value=a,this.raws.uRaw.value=this.raw.texture,F.shared.uContactMap.value=this.out.texture}tick(e){let t=this.on?1:0;return this.much===t?!1:(this.much=t>this.much?Math.min(t,this.much+e/ae):Math.max(t,this.much-e/ae),this.much||this.free(),!0)}draw(e,t,a,u,s){let o=this.much*Math.min(1,Math.max(0,(ie-a)/(ie-ke)));if(F.shared.uContact.value=0,o<=0)return;let{gl:r}=this,i=t.projectionMatrix.elements,n=r.getRenderTarget(),l=this.fine?1:2;F.shared.uContactSize.value=1/l,this.size(Math.ceil(u/l),Math.ceil(s/l)),r.setRenderTarget(this.depth),r.clear(!0,!0,!1),this.plain(e,t.position,()=>r.render(e,t)),this.own.uLens.value.set(1/i[0],1/i[5],i[8]/i[0],i[9]/i[5]),this.own.uRange.value.set(i[10],i[14]),r.setRenderTarget(this.raw),r.render(this.find,this.flat),r.setRenderTarget(this.out),r.render(this.blur,this.flat),r.setRenderTarget(n),F.shared.uContact.value=o}free(){for(let e of[this.depth,this.raw,this.out])e?.dispose();this.depth?.depthTexture?.dispose(),this.depth=this.raw=this.out=null,F.shared.uContactMap.value=null,F.shared.uContact.value=0}};var m=k(T(),1),A=k(T(),1);var Ge=170,oe=280,De=30,ne=85,Ee=210,se=.5,Ie=new m.Matrix4().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),ue={minFilter:m.LinearFilter,magFilter:m.LinearFilter,generateMipmaps:!1,type:m.UnsignedByteType,format:m.RGBAFormat},le=(h,e,t)=>{let a=Math.min(1,Math.max(0,(t-h)/(e-h)));return a*a*(3-2*a)},q=class{on=!1;lakes=[];wide=!1;small=[];gl;under=new m.PerspectiveCamera;picture=null;blank=new m.DataTexture(new Uint8Array([90,110,130,255]),1,1);lake=null;much=0;frustum=new m.Frustum;constructor(e){this.gl=e,this.blank.needsUpdate=!0,A.shared.uMirrorMap.value=this.blank,this.under.matrixAutoUpdate=this.under.matrixWorldAutoUpdate=!1}pick(e){let{x:t,y:a,z:u}=e.position,s=null,o=0,r=0;this.frustum.setFromProjectionMatrix(new m.Matrix4().multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse));for(let i of this.lakes){let n=a-i[3],l=Math.max(0,Math.hypot(t-i[0],u-i[1])-i[2]);if(n<.3||n>ne||l>oe||!this.frustum.intersectsSphere(new m.Sphere(new m.Vector3(i[0],i[3],i[1]),i[2])))continue;let p=(1-le(Ge,oe,l))*(1-le(De,ne,n)),f=p*i[2]/Math.max(i[2],Math.hypot(t-i[0],n,u-i[1]));f>r*(i===this.lake?.8:1)&&([s,o,r]=[i,p,f])}return[s,o]}async ready(e,t){await N(this.gl,e,t,new m.WebGLRenderTarget(8,8,ue),a=>a)}get busy(){return this.much!==(this.on&&this.lake?1:0)}tick(e){let t=this.on&&this.lake?1:0;return this.much===t?!1:(this.much=t>this.much?Math.min(t,this.much+e/se):Math.max(t,this.much-e/se),!0)}draw(e,t,a,u){let[s,o]=this.on?this.pick(t):[null,0],r=A.shared.uMirror.value;if(r.y=0,s!==this.lake&&((!s||!this.lake||Math.abs(s[3]-this.lake[3])>.35)&&(this.much=0),this.lake=s),!s||!this.much)return;let{gl:i,under:n}=this,l=s[3],p=i.getRenderTarget(),f=i.getDrawingBufferSize(new m.Vector2),w=this.wide?Math.min(2200,f.x):Math.min(1100,Math.ceil(f.x/2)),M=Math.ceil(w*f.y/f.x);(this.picture?.width!==w||this.picture.height!==M)&&(this.picture?.dispose(),this.picture=new m.WebGLRenderTarget(w,M,ue));let x=t.matrixWorld.elements,d=b=>new m.Vector3(x[b],-x[b+1],x[b+2]),R=d(0),z=d(4).negate(),G=d(8),W=new m.Vector3(t.position.x,2*l-t.position.y,t.position.z);n.matrixWorld.makeBasis(R,z,G).setPosition(W),n.matrixWorldInverse.copy(n.matrixWorld).invert(),n.position.copy(W),n.projectionMatrix.copy(t.projectionMatrix),A.shared.uMirrorTo.value.copy(Ie).multiply(n.projectionMatrix).multiply(n.matrixWorldInverse),n.projectionMatrixInverse.copy(n.projectionMatrix).invert(),a(n.matrixWorld.clone().multiply(n.projectionMatrixInverse));let P=new m.Vector4(0,1,0,.06-l).applyMatrix4(n.matrixWorld.clone().transpose()),L=n.projectionMatrix.elements,_=new m.Vector4((Math.sign(P.x)+L[8])/L[0],(Math.sign(P.y)+L[9])/L[5],-1,(1+L[10])/L[14]);P.multiplyScalar(2/P.dot(_)),L[2]=P.x,L[6]=P.y,L[10]=P.z+1,L[14]=P.w,n.projectionMatrixInverse.copy(n.projectionMatrix).invert();let S=A.shared.uEye.value.clone(),O=A.shared.uContact.value,B=[],J=new m.Box3,j=new m.Sphere;e.traverseVisible(b=>{let Me=b.geometry,Q=Me?.boundingSphere;!b.isMesh||!b.frustumCulled||!Q||(j.copy(Q).applyMatrix4(b.matrixWorld),J.setFromCenterAndSize(j.center,new m.Vector3(1,1,1).multiplyScalar(2*j.radius)),(j.center.distanceTo(t.position)-j.radius>Ee||J.max.y<l)&&B.push(b))});for(let b of this.small)b.visible&&B.push(b);for(let b of B)b.visible=!1;A.shared.uEye.value.copy(W),A.shared.uContact.value=0,A.shared.uMirrorMap.value=this.blank,i.setRenderTarget(this.picture),i.clear(!0,!0,!1),u(W,()=>i.render(e,n));for(let b of B)b.visible=!0;i.setRenderTarget(p),A.shared.uMirrorMap.value=this.picture.texture,A.shared.uEye.value.copy(S),A.shared.uContact.value=O,r.set(l,o*this.much)}free(){this.picture?.dispose(),this.picture=null,this.lake=null,this.much=0,A.shared.uMirrorMap.value=this.blank,A.shared.uMirror.value.y=0}};var y=k(T(),1),g=k(T(),1),ce=320,je=960,Oe=-.45,Be=1.35,Ne=5,He=1.2,$=.45,Ue=150,he=14,_e=34,K=class{on=!1;small=[];stale=!1;gl;eye=new y.PerspectiveCamera;picture=null;blank=new y.DataTexture(new Uint8Array([90,110,130,255]),1,1);side=-1;half=0;at=new y.Vector3(0,-1e4,0);mix=1;much=0;age=0;low=!1;constructor(e){this.gl=e,this.blank.needsUpdate=!0,g.shared.uAroundMap.value=this.blank,this.eye.matrixAutoUpdate=this.eye.matrixWorldAutoUpdate=!1}size=ce;wide(e){let t=e?je:ce;t!==this.size&&(this.size=t,this.picture?.dispose(),this.picture=null,g.shared.uAroundMap.value=this.blank,this.at.set(0,-1e4,0),this.side=-1,this.mix=1,this.much=0)}async ready(){}get busy(){return this.on?this.side>=0||this.mix<1||this.stale&&this.low||this.much>0&&this.much<1:this.much>0}tick(e){if(this.age+=e,!this.busy)return!1;if(this.side<0||!this.on){this.mix=Math.min(1,this.mix+e/$);let t=this.on&&this.low?1:0;this.much=t>this.much?Math.min(t,this.much+e/$):Math.max(t,this.much-e/$)}return!0}draw(e,t,a,u,s){let{gl:o,eye:r}=this,i=g.shared.uAround.value,n=g.shared.uAroundOld.value,l=1-Math.min(1,Math.max(0,(a-he)/(_e-he)));if(this.low=l>0,!this.on||!this.low){this.side=-1,i.w=this.much*l;return}let p=this.size,f=this.picture??=new y.WebGLRenderTarget(p*4,p*2,{minFilter:y.LinearFilter,magFilter:y.LinearFilter,generateMipmaps:!1,type:y.UnsignedByteType,format:y.RGBAFormat});if(this.side<0&&this.mix===1&&(this.at.distanceTo(t.position)>Ne||this.stale&&this.age>He)&&(this.side=0,this.stale=!1,this.at.copy(t.position)),this.side>=0){let w=this.side*Math.PI/2,M=.3,x=1-this.half,d=new y.Sphere,R=[],z=new y.Vector3(-Math.sin(w),0,Math.cos(w)),G=new y.Vector3(Math.cos(w),0,Math.sin(w));r.matrixWorld.makeBasis(G,new y.Vector3(0,1,0),z).setPosition(this.at),r.matrixWorldInverse.copy(r.matrixWorld).invert(),r.position.copy(this.at),r.projectionMatrix.makePerspective(-M,M,Be*M,Oe*M,M,2500),r.projectionMatrixInverse.copy(r.projectionMatrix).invert(),e.traverseVisible(S=>{let O=S.geometry?.boundingSphere;!S.isMesh||!S.frustumCulled||!O||(d.copy(O).applyMatrix4(S.matrixWorld),d.center.distanceTo(this.at)-d.radius>Ue&&R.push(S))});for(let S of this.small)S.visible&&R.push(S);for(let S of R)S.visible=!1;let W=g.shared.uEye.value.clone(),P=g.shared.uContact.value,L=g.shared.uMirror.value.y,_=o.getRenderTarget();g.shared.uEye.value.copy(this.at),g.shared.uContact.value=g.shared.uMirror.value.y=i.w=0,g.shared.uAroundMap.value=this.blank,u(r.matrixWorld.clone().multiply(r.projectionMatrixInverse)),f.viewport.set(this.side*p,x*p,p,p),f.scissor.copy(f.viewport),f.scissorTest=!0,o.setRenderTarget(f),o.clear(!0,!0,!1),s(this.at,()=>o.render(e,r)),o.setRenderTarget(_);for(let S of R)S.visible=!0;g.shared.uEye.value.copy(W),g.shared.uContact.value=P,g.shared.uMirror.value.y=L,++this.side>3&&(this.side=-1,this.age=0,n.set(i.x,i.y,i.z,x),i.set(this.at.x,this.at.y,this.at.z,0),this.mix=this.much>0?0:1,this.half=x,this.much||(this.much=.001))}g.shared.uAroundMap.value=f.texture,g.shared.uAroundMix.value=this.mix,i.w=this.much*l}free(){this.picture?.dispose(),this.picture=null,this.side=-1,this.much=0,this.at.y=-1e4,g.shared.uAroundMap.value=this.blank,g.shared.uAround.value.w=0}};var C=k(T(),1),fe=k(T(),1);var me=`precision highp float;
in vec2 vAt;
in float vMuch;
out vec4 color;
void main() {
float d = dot(vAt, vAt);
if (d >= 1.0) discard;
float k = 1.0 - d, g = vMuch * (0.30 * k * k * k + 0.55 * exp(-d * 26.0));
color = vec4(vec3(1.0, 0.80, 0.53) * g, g * 0.55);
}
`;var pe=`precision highp float;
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
`;function $e(h){let e=new C.InstancedBufferGeometry,t={value:.001};e.setAttribute("aCorner",new C.BufferAttribute(new Float32Array([-1,-1,1,-1,1,1,-1,1]),2)),e.setIndex([0,1,2,0,2,3]),e.setAttribute("iHead",new C.InstancedBufferAttribute(h,4)),e.instanceCount=h.length/4;let{uNight:a,uHaze:u}=fe.shared,s=new C.RawShaderMaterial({glslVersion:C.GLSL3,vertexShader:pe,fragmentShader:me,uniforms:{uNight:a,uHaze:u,uPixel:t},side:C.DoubleSide,transparent:!0,premultipliedAlpha:!0,depthWrite:!1}),o=new C.Mesh(e,s);return o.frustumCulled=!1,o.renderOrder=7,o.onBeforeRender=(r,i,n)=>{let l=r.getRenderTarget();t.value=2/(n.projectionMatrix.elements[5]*(l?l.viewport.w:r.domElement.height)),s.uniformsNeedUpdate=!0},o}var v=k(T(),1);var ve={about:"The one place that says how map coordinates become scene coordinates. Read by pipeline/common.py and by the TypeScript code.",crs:"EPSG:6543, NAD83(2011) North Carolina, US survey feet. Heights NAVD88 (GEOID18), US survey feet.",metersPerFoot:.3048006096012192,originEastFt:1706050,originNorthFt:810190,originHeightFt:800,axes:"x is meters east of the origin, y is meters up from the origin height, z is meters south of the origin. three.js convention.",boundary:{south:35.966,north:35.9885,west:-80.0065,east:-79.9895},core:{south:35.9665,north:35.9825,west:-80.0065,east:-79.9895},lonLatShiftFt:[1.8,-2.6],lonLat:"WGS84 longitude and latitude go through EPSG:4326 to EPSG:6543 in pyproj with no datum shift, then move by lonLatShiftFt (east, north). Proof in docs/COORDINATES.md.",lonLatFormula:{about:"u = (lon - lon0) * 100, v = (lat - lat0) * 100, then x and z are the six numbers times 1, u, v, u*v, u*u, v*v. The way back uses s = x / 1000, t = z / 1000.",lon0:-79.9984,lat0:35.977,x:[-443.08228094,901.81023683,11.1588345,-.11176342,45666e-8,2164e-8],z:[-554.36450644,9.07017539,-1109.47702067,-.00112364,-.04542188,-.00215269],lon:[.004974272706,.01108701041,.0001109546243,-1238288833e-15,1245065891e-17,-1245065898e-17],lat:[-.004956066979,9019238988e-14,-.009012365779,-9803289178e-18,-5033066605e-16,-1581024486e-17]}};var Mt=ve.lonLatFormula;var X=-1280,de=384,xe=-1920;var U=k(T(),1);var ye=`in vec3 vPos;
in vec3 vNor;
in vec3 vColor;
in float vUp;
out vec4 color;
void main() {
vec3 n = normalize(vNor), toEye = normalize(uEye - vPos);
Skin s = Skin(vColor, n, mix(0.55, 1.0, vUp), 0.0, 0.0, 0.10 + 0.35 * vUp, vec3(0.0));
color = vec4(finish(shade(s, vPos, vec3(0.0, 1.0, 0.0), toEye), vPos), 1.0);
}
`;var ge=`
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
uniform sampler2D uGroundFar;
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
vec2 high(vec2 p) {
vec2 q = p * 4.0, b = floor(q), f = q - b;
ivec2 i = ivec2(b), around = textureSize(uHigh, 0) - 1;
vec4 h = vec4(texelFetch(uHigh, i & around, 0).r, texelFetch(uHigh, (i + ivec2(1, 0)) & around, 0).r, texelFetch(uHigh, (i + ivec2(0, 1)) & around, 0).r, texelFetch(uHigh, (i + 1) & around, 0).r);
if (min(min(h.x, h.y), min(h.z, h.w)) < -9000.0) return vec2(-1e4, 0.0);
vec4 on = step(500.0, h);
h -= on * 1000.0;
return vec2(mix(mix(h.x, h.y, f.x), mix(h.z, h.w, f.x), f.y), max(max(on.x, on.y), max(on.z, on.w)));
}
float lawn(vec2 p, out float street) {
street = 1.0;
vec2 g = p - uArea.xy, t = g / 128.0, id = floor(t);
if (g.x < 1.0 || g.y < 1.0 || g.x > uArea.z - 1.0 || g.y > uArea.w - 1.0) return -1.0;
if (texelFetch(uKind, ivec2(g), 0).r != 0u) return -1.0;
vec2 layer = texelFetch(uTileLayer, ivec2(id), 0).rg;
if (layer.r * 255.0 < 0.5) return -1.0;
vec4 d = (textureLod(uGroundNear, vec3(((t - id) * 512.0 + 4.0) / 520.0, floor(layer.r * 255.0 + 0.5) - 1.0), 0.0) * 255.0 - 128.0) / 150.0;
street = -d.g;
return -max(max(d.r, d.g), max(d.b, d.a));
}
const vec2 MOWN[3] = vec2[3](vec2(0.819, 0.574), vec2(-0.087, 0.996), vec2(-0.906, 0.423));
vec3 mower(vec2 p) {
vec2 q = p / 84.0, b = floor(q), e = abs(q - b - 0.5);
return vec3(MOWN[int(mod(b.x + b.y, 3.0) + 0.5)], smoothstep(0.0, 6.0, (0.5 - max(e.x, e.y)) * 84.0));
}
float roomy(vec2 p) {
vec4 d = (128.0 - 255.0 * textureLod(uGroundFar, (p - uArea.xy) / uArea.zw, log2(4.0 * float(textureSize(uGroundFar, 0).x) / uArea.z))) / 40.0;
return smoothstep(2.4, 2.9, min(min(d.r, d.g), min(d.b, d.a)));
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
float street, in_ = lawn(root, street);
if (in_ < 0.015) return;
vec2 stand = high(root);
float y = stand.x;
if (y < -9000.0) return;
if (stand.y > 0.5) in_ = min(in_, street - 0.61);
if (in_ < 0.015) return;
float wide = textureLod(uSurfaces, vec3(root / 190.0, 8.0), 2.0).r, patch_ = textureLod(uSurfaces, vec3(root / 37.0, 8.0), 2.0).g, small = aBlade.y > 0.0 ? textureLod(uSurfaces, vec3(root / 5.0, 8.0), 1.0).r : 0.5;
float tall = uRing.w * (0.62 + 0.45 * b.x + 0.35 * small) * fade * uPatch.z * smoothstep(0.0, 0.10, in_);
float turn = a.z * 6.2831853, lean = 0.25 + 0.75 * b.y;
vec2 way = vec2(cos(turn), sin(turn)), toEye = (uEye.xz - root) / max(away, 0.01);
vec2 flat_ = normalize(mix(vec2(-way.y, way.x), vec2(-toEye.y, toEye.x), 0.55) + 1e-4);
float up = aBlade.y, thick = max(0.0021 + 0.0016 * b.z, uPatch.w * distance(uEye, vec3(root.x, y, root.y)) * 0.75) * (1.0 - up * up * 0.75);
vec3 p = vec3(root.x, y - 0.006, root.y);
p.xz += way * tall * lean * up * up + flat_ * aBlade.x * thick;
p.y += tall * up * (1.0 - 0.22 * lean * up);
float gust = aBlade.y > 0.0 ? smoothstep(0.35, 0.72, textureLod(uSurfaces, vec3((root - uWind.x * vec2(1.9, 1.1)) / 23.0, 8.0), 2.0).r) : 0.0, push = uWind.y * (0.8 * gust + 0.10 * sin(uWind.x * 5.0 + a.x * 40.0)) * up * up;
p.xz += vec2(0.87, 0.50) * tall * push;
p.y -= tall * 0.22 * push * push;
vec3 green = mix(vec3(0.063, 0.122, 0.024), vec3(0.110, 0.174, 0.038), 0.55 * wide + 0.45 * patch_);
green = mix(green, green * vec3(1.35, 1.08, 0.75), uFall * 0.45);
green *= 0.86 + 0.34 * b.z;
if (in_ > 0.8) {
vec3 mow = mower(root);
float lane = dot(root, mow.xy) / 2.4;
if (mow.z > 0.0) green *= 1.0 + 0.09 * mow.z * roomy(root) * (clamp((abs(fract(lane * 0.5) - 0.5) * 2.0 - 0.5) / 0.10 + 0.5, 0.0, 1.0) - 0.5);
}
green = mix(green, vec3(0.200, 0.190, 0.080), step(0.965, a.y) * 0.6);
vColor = mix(green, green * mix(0.55, 1.35, up), smoothstep(0.0, 0.5, fade));
vColor *= 1.0 + 0.22 * uWind.y * (gust - 0.4) * up;
vNor = normalize(vec3(-way.x * lean * up, 1.0, -way.y * lean * up) + 0.35 * vec3(toEye.x, 0.0, toEye.y));
vUp = up;
vPos = p;
vec3 seen = p;
if (stand.y > 0.5) {
float off = distance(uEye, p), steep = max(0.12, (uEye.y - p.y) / max(off, 0.1));
seen = mix(p, uEye, min(0.5, max((0.09 + off * 0.0004) / steep, 0.055 + off * 0.0032) / max(off, 0.1)));
}
gl_Position = projectionMatrix * viewMatrix * vec4(seen, 1.0);
}
`;var D=.25,E=16,we=9,be=.9,Je={rich:[[.042,3.4,3,2,.066],[.085,8,3,1,.07],[.19,19,4,1,.074]],small:[[.085,4.2,3,1,.066],[.2,10,4,1,.074]],lush:[[.034,4.2,3,2,.068],[.068,11,3,2,.071],[.15,26,4,1,.076],[.34,52,5,1,.084]]};function Qe(h,e){let t=[],a=[];for(let s=0;s<h;s++){let o=t.length/3;for(let r=0;r<e;r++)t.push(-1,r/e,s,1,r/e,s);t.push(0,1,s);for(let r=0;r<e-1;r++)a.push(o+r*2,o+r*2+1,o+r*2+2,o+r*2+2,o+r*2+1,o+r*2+3);a.push(o+e*2-2,o+e*2-1,o+e*2)}let u=new v.BufferGeometry;return u.setAttribute("aBlade",new v.BufferAttribute(new Float32Array(t),3)),u.setIndex(a),u}var Z=class{on=!1;group=new v.Group;gl;wide=0;high;map={value:null};has;patch={value:new v.Vector4};much=0;reach=0;ground;missing=0;hard=null;constructor(e,t,a){this.gl=e,this.ground=t,this.group.visible=!1,this.lay(a)}lay(e){this.dispose(),this.group.clear();let t=Je[e],a=this.wide=e==="lush"?512:256,u=this.map.value=new v.DataTexture(this.high=new Float32Array(a*a).fill(-1e4),a,a,v.RedFormat,v.FloatType);this.has=new Int32Array((a/E)**2).fill(-1),u.minFilter=u.magFilter=v.NearestFilter,u.wrapS=u.wrapT=v.RepeatWrapping,u.needsUpdate=!0,this.reach=t[t.length-1][1];let{uGroundNear:s,uTileLayer:o,uKind:r,uArea:i}=this.ground;for(let[n,l,p,f,w]of t){let M=new v.InstancedBufferGeometry,x=Qe(p,f),d=Math.ceil(l*1.5/n);M.setAttribute("aBlade",x.getAttribute("aBlade")),M.setIndex(x.index),M.instanceCount=d*d;let R=(0,U.material)(ge,ye,{uGroundNear:s,uTileLayer:o,uKind:r,uArea:i,uHigh:this.map,uPatch:this.patch,uRing:{value:new v.Vector4(n,d,l,w)}},{side:v.DoubleSide});R.userData.noContact=!0;let z=new v.Mesh(M,R);z.frustumCulled=!1,z.renderOrder=-1,this.group.add(z)}}async ready(e,t){this.group.visible=!0,await I(this.gl,this.group,t,e),this.group.visible=!1}tick(e){let t=this.on?1:0;return this.much===t?this.busy:(this.much=t>this.much?Math.min(t,this.much+e/be):Math.max(t,this.much-e/be),!0)}get busy(){return this.group.visible&&this.missing>0}again(){this.has.fill(-1)}paved(e,t){let a=this.hard,u=(t-xe/D)*((de-X)/D)+e-X/D;if(!a?.length||u<a[0])return!1;let s=0,o=a.length/2-1;for(;s<o;){let r=s+o+1>>1;a[r*2]<=u?s=r:o=r-1}return u<a[s*2]+a[s*2+1]}draw(e,t,a,u){let s=this.much*Math.min(1,Math.max(0,(we-t)/(we*.4)));if(this.group.visible=s>0,U.shared.uGrass.value.set(s,this.reach),!s)return;let o=e.position,r=e.getWorldDirection(new v.Vector3),i=Math.hypot(r.x,r.z)||1;this.patch.value.set(r.x/i,r.z/i,s*s*(3-2*s),2/(e.projectionMatrix.elements[5]*a));let n=this.wide,l=D*E,p=n/E,f=Math.min(this.reach*1.25+l,n*D/2-l),w=[];for(let x=Math.floor((o.z-f)/l);x<=(o.z+f)/l;x++)for(let d=Math.floor((o.x-f)/l);d<=(o.x+f)/l;d++){let R=(x%p+p)%p*p+(d%p+p)%p;if(this.has[R]===(x+5e3)*1e4+d+5e3)continue;let z=Math.hypot((d+.5)*l-o.x,(x+.5)*l-o.z);z<f&&w.push([z,d,x])}if(this.missing=w.length,!w.length)return;w.sort((x,d)=>x[0]-d[0]);let M=performance.now()+1.6;for(let[,x,d]of w){for(let R=0;R<E;R++)for(let z=0;z<E;z++){let G=x*E+z,W=d*E+R;this.high[(W&n-1)*n+(G&n-1)]=this.paved(G,W)?-1e4:u(G*D,W*D)}if(this.has[(d%p+p)%p*p+(x%p+p)%p]=(d+5e3)*1e4+x+5e3,this.missing--,performance.now()>M)break}this.map.value.needsUpdate=!0}dispose(){this.map.value?.dispose();for(let e of this.group.children)e.geometry.dispose(),e.material.dispose()}};export{K as Around,V as Contact,Z as Grass,q as Mirror,$e as halos};
