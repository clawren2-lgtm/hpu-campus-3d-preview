var Me=Object.create;var Q=Object.defineProperty;var Re=Object.getOwnPropertyDescriptor;var ze=Object.getOwnPropertyNames;var Se=Object.getPrototypeOf,Ae=Object.prototype.hasOwnProperty;var Ce=(m,e)=>()=>{try{return e||m((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};var Le=(m,e,t,a)=>{if(e&&typeof e=="object"||typeof e=="function")for(let h of ze(e))!Ae.call(m,h)&&h!==t&&Q(m,h,{get:()=>e[h],enumerable:!(a=Re(e,h))||a.enumerable});return m};var P=(m,e,t)=>(t=m!=null?Me(Se(m)):{},Le(e||!m||!m.__esModule?Q(t,"default",{value:m,enumerable:!0}):t,m));var T=Ce((Ye,Y)=>{Y.exports=globalThis.hpuParts});var l=P(T(),1),F=P(T(),1);var ee=`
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
`;async function O(m,e,t,a,h){let n=new Map,o=!1,r=()=>{o=!0};m.domElement.addEventListener("webglcontextlost",r,{once:!0}),e.traverse(i=>{let s=i,u=s.isMesh&&!Array.isArray(s.material)&&s.geometry.index?.array!==null?h(s.material):null;u&&n.set(`${u.uuid} ${Object.keys(s.geometry.attributes).sort()}`,[s,u])});for(let[i,s]of n.values()){if(await new Promise(w=>setTimeout(w,24)),o)return;if(!i.parent||i.geometry.index?.array===null)continue;let u=m.getRenderTarget(),p=[i.material,i.visible,i.frustumCulled,i.onBeforeRender],v=i;v.isBatchedMesh&&(i.onBeforeRender=()=>{[v._multiDrawStarts[0],v._multiDrawCounts[0],v._multiDrawCount]=[0,3,1]}),[i.material,i.visible,i.frustumCulled]=[s,!0,!1],m.setRenderTarget(a);try{m.render(i,t)}finally{[i.material,i.visible,i.frustumCulled,i.onBeforeRender]=p,m.setRenderTarget(u)}}m.domElement.removeEventListener("webglcontextlost",r),a.dispose()}var We=90,N={minFilter:l.NearestFilter,magFilter:l.NearestFilter,generateMipmaps:!1,type:l.UnsignedByteType},ke=18,re=35,ie=.45,V=class{on=!1;fine=!1;gl;twins=new Map;depth=null;raw=null;out=null;flat=new l.OrthographicCamera(-1,1,1,-1,0,1);own={uDepth:{value:null},uLens:{value:new l.Vector4},uRange:{value:new l.Vector2}};raws={uRaw:{value:null}};find=this.pass(te,this.own);blur=this.pass(ee,this.raws);much=0;constructor(e){this.gl=e}pass(e,t){let a=new l.Scene;return a.add((0,F.fullScreen)(new l.RawShaderMaterial({glslVersion:l.GLSL3,vertexShader:`precision highp float;
${F.FULL}`,fragmentShader:`precision highp float;
precision highp int;
${e}`,uniforms:t,depthTest:!1,depthWrite:!1,blending:l.NoBlending}))),a}twin(e){let t=this.twins.get(e);if(t!==void 0)return t;let a=e;return t=!a.isRawShaderMaterial||a.transparent||!a.depthWrite||a.userData.noContact?null:new l.RawShaderMaterial({glslVersion:l.GLSL3,vertexShader:`#define CONTACT
${a.vertexShader}`,fragmentShader:a.userData.holes?`#define CONTACT
${a.fragmentShader}`:`precision lowp float;
out vec4 color;
void main() { color = vec4(1.0); }`,uniforms:a.uniforms,side:a.side}),this.twins.set(e,t),t}plain(e,t,a){let h=[],n=[];e.traverseVisible(o=>{let r=o;if(!r.isMesh)return;let i=Array.isArray(r.material)?null:this.twin(r.material),s=r.geometry.boundingSphere,u=r.matrixWorld.elements;!i||r.frustumCulled&&s&&Math.hypot(s.center.x+u[12]-t.x,s.center.y+u[13]-t.y,s.center.z+u[14]-t.z)-s.radius>We?h.push(r):n.push([r,r.material])});for(let o of h)o.visible=!1;for(let[o,r]of n)o.material=this.twins.get(r);try{return a()}finally{for(let o of h)o.visible=!0;for(let[o,r]of n)o.material=r}}async ready(e,t){await Promise.all([this.plain(e,t.position,()=>this.gl.compileAsync(e,t)),this.gl.compileAsync(this.find,this.flat),this.gl.compileAsync(this.blur,this.flat)]),await O(this.gl,e,t,new l.WebGLRenderTarget(8,8,{...N,format:l.RedFormat,depthTexture:new l.DepthTexture(8,8,l.UnsignedIntType)}),a=>this.twin(a))}size(e,t){if(this.depth?.width===e&&this.depth.height===t)return;this.free();let a=new l.DepthTexture(e,t,l.UnsignedIntType);a.minFilter=a.magFilter=l.NearestFilter,this.depth=new l.WebGLRenderTarget(e,t,{...N,format:l.RedFormat,depthTexture:a}),this.raw=new l.WebGLRenderTarget(e,t,{...N,format:l.RGBAFormat,depthBuffer:!1}),this.out=new l.WebGLRenderTarget(e,t,{...N,format:l.RGBAFormat,depthBuffer:!1}),this.own.uDepth.value=a,this.raws.uRaw.value=this.raw.texture,F.shared.uContactMap.value=this.out.texture}tick(e){let t=this.on?1:0;return this.much===t?!1:(this.much=t>this.much?Math.min(t,this.much+e/ie):Math.max(t,this.much-e/ie),this.much||this.free(),!0)}draw(e,t,a,h,n){let o=this.much*Math.min(1,Math.max(0,(re-a)/(re-ke)));if(F.shared.uContact.value=0,o<=0)return;let{gl:r}=this,i=t.projectionMatrix.elements,s=r.getRenderTarget(),u=this.fine?1:2;F.shared.uContactSize.value=1/u,this.size(Math.ceil(h/u),Math.ceil(n/u)),r.setRenderTarget(this.depth),r.clear(!0,!0,!1),this.plain(e,t.position,()=>r.render(e,t)),this.own.uLens.value.set(1/i[0],1/i[5],i[8]/i[0],i[9]/i[5]),this.own.uRange.value.set(i[10],i[14]),r.setRenderTarget(this.raw),r.render(this.find,this.flat),r.setRenderTarget(this.out),r.render(this.blur,this.flat),r.setRenderTarget(s),F.shared.uContact.value=o}free(){for(let e of[this.depth,this.raw,this.out])e?.dispose();this.depth?.depthTexture?.dispose(),this.depth=this.raw=this.out=null,F.shared.uContactMap.value=null,F.shared.uContact.value=0}};var c=P(T(),1),A=P(T(),1);var Pe=170,ae=280,De=30,oe=85,Ee=210,se=.5,Ge=new c.Matrix4().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),ne={minFilter:c.LinearFilter,magFilter:c.LinearFilter,generateMipmaps:!1,type:c.UnsignedByteType,format:c.RGBAFormat},ue=(m,e,t)=>{let a=Math.min(1,Math.max(0,(t-m)/(e-m)));return a*a*(3-2*a)},_=class{on=!1;lakes=[];wide=!1;small=[];gl;under=new c.PerspectiveCamera;picture=null;blank=new c.DataTexture(new Uint8Array([90,110,130,255]),1,1);lake=null;much=0;frustum=new c.Frustum;constructor(e){this.gl=e,this.blank.needsUpdate=!0,A.shared.uMirrorMap.value=this.blank,this.under.matrixAutoUpdate=this.under.matrixWorldAutoUpdate=!1}pick(e){let{x:t,y:a,z:h}=e.position,n=null,o=0,r=0;this.frustum.setFromProjectionMatrix(new c.Matrix4().multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse));for(let i of this.lakes){let s=a-i[3],u=Math.max(0,Math.hypot(t-i[0],h-i[1])-i[2]);if(s<.3||s>oe||u>ae||!this.frustum.intersectsSphere(new c.Sphere(new c.Vector3(i[0],i[3],i[1]),i[2])))continue;let p=(1-ue(Pe,ae,u))*(1-ue(De,oe,s)),v=p*i[2]/Math.max(i[2],Math.hypot(t-i[0],s,h-i[1]));v>r*(i===this.lake?.8:1)&&([n,o,r]=[i,p,v])}return[n,o]}async ready(e,t){await O(this.gl,e,t,new c.WebGLRenderTarget(8,8,ne),a=>a)}get busy(){return this.much!==(this.on&&this.lake?1:0)}tick(e){let t=this.on&&this.lake?1:0;return this.much===t?!1:(this.much=t>this.much?Math.min(t,this.much+e/se):Math.max(t,this.much-e/se),!0)}draw(e,t,a,h){let[n,o]=this.on?this.pick(t):[null,0],r=A.shared.uMirror.value;if(r.y=0,n!==this.lake&&((!n||!this.lake||Math.abs(n[3]-this.lake[3])>.35)&&(this.much=0),this.lake=n),!n||!this.much)return;let{gl:i,under:s}=this,u=n[3],p=i.getRenderTarget(),v=i.getDrawingBufferSize(new c.Vector2),w=this.wide?Math.min(2200,v.x):Math.min(1100,Math.ceil(v.x/2)),M=Math.ceil(w*v.y/v.x);(this.picture?.width!==w||this.picture.height!==M)&&(this.picture?.dispose(),this.picture=new c.WebGLRenderTarget(w,M,ne));let x=t.matrixWorld.elements,d=b=>new c.Vector3(x[b],-x[b+1],x[b+2]),R=d(0),z=d(4).negate(),D=d(8),W=new c.Vector3(t.position.x,2*u-t.position.y,t.position.z);s.matrixWorld.makeBasis(R,z,D).setPosition(W),s.matrixWorldInverse.copy(s.matrixWorld).invert(),s.position.copy(W),s.projectionMatrix.copy(t.projectionMatrix),A.shared.uMirrorTo.value.copy(Ge).multiply(s.projectionMatrix).multiply(s.matrixWorldInverse),s.projectionMatrixInverse.copy(s.projectionMatrix).invert(),a(s.matrixWorld.clone().multiply(s.projectionMatrixInverse));let k=new c.Vector4(0,1,0,.06-u).applyMatrix4(s.matrixWorld.clone().transpose()),L=s.projectionMatrix.elements,U=new c.Vector4((Math.sign(k.x)+L[8])/L[0],(Math.sign(k.y)+L[9])/L[5],-1,(1+L[10])/L[14]);k.multiplyScalar(2/k.dot(U)),L[2]=k.x,L[6]=k.y,L[10]=k.z+1,L[14]=k.w,s.projectionMatrixInverse.copy(s.projectionMatrix).invert();let S=A.shared.uEye.value.clone(),j=A.shared.uContact.value,B=[],Z=new c.Box3,I=new c.Sphere;e.traverseVisible(b=>{let be=b.geometry,J=be?.boundingSphere;!b.isMesh||!b.frustumCulled||!J||(I.copy(J).applyMatrix4(b.matrixWorld),Z.setFromCenterAndSize(I.center,new c.Vector3(1,1,1).multiplyScalar(2*I.radius)),(I.center.distanceTo(t.position)-I.radius>Ee||Z.max.y<u)&&B.push(b))});for(let b of this.small)b.visible&&B.push(b);for(let b of B)b.visible=!1;A.shared.uEye.value.copy(W),A.shared.uContact.value=0,A.shared.uMirrorMap.value=this.blank,i.setRenderTarget(this.picture),i.clear(!0,!0,!1),h(W,()=>i.render(e,s));for(let b of B)b.visible=!0;i.setRenderTarget(p),A.shared.uMirrorMap.value=this.picture.texture,A.shared.uEye.value.copy(S),A.shared.uContact.value=j,r.set(u,o*this.much)}free(){this.picture?.dispose(),this.picture=null,this.lake=null,this.much=0,A.shared.uMirrorMap.value=this.blank,A.shared.uMirror.value.y=0}};var y=P(T(),1),g=P(T(),1),le=320,Ie=960,je=-.45,Be=1.35,Oe=5,Ne=1.2,q=.45,He=150,he=14,Ue=34,$=class{on=!1;small=[];stale=!1;gl;eye=new y.PerspectiveCamera;picture=null;blank=new y.DataTexture(new Uint8Array([90,110,130,255]),1,1);side=-1;half=0;at=new y.Vector3(0,-1e4,0);mix=1;much=0;age=0;low=!1;constructor(e){this.gl=e,this.blank.needsUpdate=!0,g.shared.uAroundMap.value=this.blank,this.eye.matrixAutoUpdate=this.eye.matrixWorldAutoUpdate=!1}size=le;wide(e){let t=e?Ie:le;t!==this.size&&(this.size=t,this.picture?.dispose(),this.picture=null,g.shared.uAroundMap.value=this.blank,this.at.set(0,-1e4,0),this.side=-1,this.mix=1,this.much=0)}async ready(){}get busy(){return this.on?this.side>=0||this.mix<1||this.stale&&this.low||this.much>0&&this.much<1:this.much>0}tick(e){if(this.age+=e,!this.busy)return!1;if(this.side<0||!this.on){this.mix=Math.min(1,this.mix+e/q);let t=this.on&&this.low?1:0;this.much=t>this.much?Math.min(t,this.much+e/q):Math.max(t,this.much-e/q)}return!0}draw(e,t,a,h,n){let{gl:o,eye:r}=this,i=g.shared.uAround.value,s=g.shared.uAroundOld.value,u=1-Math.min(1,Math.max(0,(a-he)/(Ue-he)));if(this.low=u>0,!this.on||!this.low){this.side=-1,i.w=this.much*u;return}let p=this.size,v=this.picture??=new y.WebGLRenderTarget(p*4,p*2,{minFilter:y.LinearFilter,magFilter:y.LinearFilter,generateMipmaps:!1,type:y.UnsignedByteType,format:y.RGBAFormat});if(this.side<0&&this.mix===1&&(this.at.distanceTo(t.position)>Oe||this.stale&&this.age>Ne)&&(this.side=0,this.stale=!1,this.at.copy(t.position)),this.side>=0){let w=this.side*Math.PI/2,M=.3,x=1-this.half,d=new y.Sphere,R=[],z=new y.Vector3(-Math.sin(w),0,Math.cos(w)),D=new y.Vector3(Math.cos(w),0,Math.sin(w));r.matrixWorld.makeBasis(D,new y.Vector3(0,1,0),z).setPosition(this.at),r.matrixWorldInverse.copy(r.matrixWorld).invert(),r.position.copy(this.at),r.projectionMatrix.makePerspective(-M,M,Be*M,je*M,M,2500),r.projectionMatrixInverse.copy(r.projectionMatrix).invert(),e.traverseVisible(S=>{let j=S.geometry?.boundingSphere;!S.isMesh||!S.frustumCulled||!j||(d.copy(j).applyMatrix4(S.matrixWorld),d.center.distanceTo(this.at)-d.radius>He&&R.push(S))});for(let S of this.small)S.visible&&R.push(S);for(let S of R)S.visible=!1;let W=g.shared.uEye.value.clone(),k=g.shared.uContact.value,L=g.shared.uMirror.value.y,U=o.getRenderTarget();g.shared.uEye.value.copy(this.at),g.shared.uContact.value=g.shared.uMirror.value.y=i.w=0,g.shared.uAroundMap.value=this.blank,h(r.matrixWorld.clone().multiply(r.projectionMatrixInverse)),v.viewport.set(this.side*p,x*p,p,p),v.scissor.copy(v.viewport),v.scissorTest=!0,o.setRenderTarget(v),o.clear(!0,!0,!1),n(this.at,()=>o.render(e,r)),o.setRenderTarget(U);for(let S of R)S.visible=!0;g.shared.uEye.value.copy(W),g.shared.uContact.value=k,g.shared.uMirror.value.y=L,++this.side>3&&(this.side=-1,this.age=0,s.set(i.x,i.y,i.z,x),i.set(this.at.x,this.at.y,this.at.z,0),this.mix=this.much>0?0:1,this.half=x,this.much||(this.much=.001))}g.shared.uAroundMap.value=v.texture,g.shared.uAroundMix.value=this.mix,i.w=this.much*u}free(){this.picture?.dispose(),this.picture=null,this.side=-1,this.much=0,this.at.y=-1e4,g.shared.uAroundMap.value=this.blank,g.shared.uAround.value.w=0}};var C=P(T(),1),pe=P(T(),1);var ce=`precision highp float;
in vec2 vAt;
in float vMuch;
out vec4 color;
void main() {
float d = dot(vAt, vAt);
if (d >= 1.0) discard;
float k = 1.0 - d, g = vMuch * (0.30 * k * k * k + 0.55 * exp(-d * 26.0));
color = vec4(vec3(1.0, 0.80, 0.53) * g, g * 0.55);
}
`;var me=`precision highp float;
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
`;function qe(m){let e=new C.InstancedBufferGeometry,t={value:.001};e.setAttribute("aCorner",new C.BufferAttribute(new Float32Array([-1,-1,1,-1,1,1,-1,1]),2)),e.setIndex([0,1,2,0,2,3]),e.setAttribute("iHead",new C.InstancedBufferAttribute(m,4)),e.instanceCount=m.length/4;let{uNight:a,uHaze:h}=pe.shared,n=new C.RawShaderMaterial({glslVersion:C.GLSL3,vertexShader:me,fragmentShader:ce,uniforms:{uNight:a,uHaze:h,uPixel:t},side:C.DoubleSide,transparent:!0,premultipliedAlpha:!0,depthWrite:!1}),o=new C.Mesh(e,n);return o.frustumCulled=!1,o.renderOrder=7,o.onBeforeRender=(r,i,s)=>{let u=r.getRenderTarget();t.value=2/(s.projectionMatrix.elements[5]*(u?u.viewport.w:r.domElement.height)),n.uniformsNeedUpdate=!0},o}var f=P(T(),1);var ve={about:"The one place that says how map coordinates become scene coordinates. Read by pipeline/common.py and by the TypeScript code.",crs:"EPSG:6543, NAD83(2011) North Carolina, US survey feet. Heights NAVD88 (GEOID18), US survey feet.",metersPerFoot:.3048006096012192,originEastFt:1706050,originNorthFt:810190,originHeightFt:800,axes:"x is meters east of the origin, y is meters up from the origin height, z is meters south of the origin. three.js convention.",boundary:{south:35.966,north:35.9885,west:-80.0065,east:-79.9895},core:{south:35.9665,north:35.9825,west:-80.0065,east:-79.9895},lonLatShiftFt:[1.8,-2.6],lonLat:"WGS84 longitude and latitude go through EPSG:4326 to EPSG:6543 in pyproj with no datum shift, then move by lonLatShiftFt (east, north). Proof in docs/COORDINATES.md.",lonLatFormula:{about:"u = (lon - lon0) * 100, v = (lat - lat0) * 100, then x and z are the six numbers times 1, u, v, u*v, u*u, v*v. The way back uses s = x / 1000, t = z / 1000.",lon0:-79.9984,lat0:35.977,x:[-443.08228094,901.81023683,11.1588345,-.11176342,45666e-8,2164e-8],z:[-554.36450644,9.07017539,-1109.47702067,-.00112364,-.04542188,-.00215269],lon:[.004974272706,.01108701041,.0001109546243,-1238288833e-15,1245065891e-17,-1245065898e-17],lat:[-.004956066979,9019238988e-14,-.009012365779,-9803289178e-18,-5033066605e-16,-1581024486e-17]}};var gt=ve.lonLatFormula;var K=-1280,fe=384,de=-1920;var H=P(T(),1);var xe=`in vec3 vPos;
in vec3 vNor;
in vec3 vColor;
in float vUp;
out vec4 color;
void main() {
vec3 n = normalize(vNor), toEye = normalize(uEye - vPos);
Skin s = Skin(vColor, n, mix(0.55, 1.0, vUp), 0.0, 0.0, 0.10 + 0.35 * vUp, vec3(0.0));
color = vec4(finish(shade(s, vPos, vec3(0.0, 1.0, 0.0), toEye), vPos), 1.0);
}
`;var ye=`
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
`;var E=.25,G=16,ge=9,we=.9,Ze={rich:[[.042,3.4,3,2,.066],[.085,8,3,1,.07],[.19,19,4,1,.074]],small:[[.085,4.2,3,1,.066],[.2,10,4,1,.074]],lush:[[.034,4.2,3,2,.068],[.068,11,3,2,.071],[.15,26,4,1,.076],[.34,52,5,1,.084]]};function Je(m,e){let t=[],a=[];for(let n=0;n<m;n++){let o=t.length/3;for(let r=0;r<e;r++)t.push(-1,r/e,n,1,r/e,n);t.push(0,1,n);for(let r=0;r<e-1;r++)a.push(o+r*2,o+r*2+1,o+r*2+2,o+r*2+2,o+r*2+1,o+r*2+3);a.push(o+e*2-2,o+e*2-1,o+e*2)}let h=new f.BufferGeometry;return h.setAttribute("aBlade",new f.BufferAttribute(new Float32Array(t),3)),h.setIndex(a),h}var X=class{on=!1;group=new f.Group;gl;wide=0;high;map={value:null};has;patch={value:new f.Vector4};much=0;reach=0;ground;missing=0;hard=null;constructor(e,t,a){this.gl=e,this.ground=t,this.group.visible=!1,this.lay(a)}lay(e){this.dispose(),this.group.clear();let t=Ze[e],a=this.wide=e==="lush"?512:256,h=this.map.value=new f.DataTexture(this.high=new Float32Array(a*a).fill(-1e4),a,a,f.RedFormat,f.FloatType);this.has=new Int32Array((a/G)**2).fill(-1),h.minFilter=h.magFilter=f.NearestFilter,h.wrapS=h.wrapT=f.RepeatWrapping,h.needsUpdate=!0,this.reach=t[t.length-1][1];let{uGroundNear:n,uTileLayer:o,uKind:r,uArea:i}=this.ground;for(let[s,u,p,v,w]of t){let M=new f.InstancedBufferGeometry,x=Je(p,v),d=Math.ceil(u*1.5/s);M.setAttribute("aBlade",x.getAttribute("aBlade")),M.setIndex(x.index),M.instanceCount=d*d;let R=(0,H.material)(ye,xe,{uGroundNear:n,uTileLayer:o,uKind:r,uArea:i,uHigh:this.map,uPatch:this.patch,uRing:{value:new f.Vector4(s,d,u,w)}},{side:f.DoubleSide});R.userData.noContact=!0;let z=new f.Mesh(M,R);z.frustumCulled=!1,z.renderOrder=-1,this.group.add(z)}}async ready(e,t){this.group.visible=!0,await this.gl.compileAsync(this.group,t,e),this.group.visible=!1}tick(e){let t=this.on?1:0;return this.much===t?this.busy:(this.much=t>this.much?Math.min(t,this.much+e/we):Math.max(t,this.much-e/we),!0)}get busy(){return this.group.visible&&this.missing>0}again(){this.has.fill(-1)}paved(e,t){let a=this.hard,h=(t-de/E)*((fe-K)/E)+e-K/E;if(!a?.length||h<a[0])return!1;let n=0,o=a.length/2-1;for(;n<o;){let r=n+o+1>>1;a[r*2]<=h?n=r:o=r-1}return h<a[n*2]+a[n*2+1]}draw(e,t,a,h){let n=this.much*Math.min(1,Math.max(0,(ge-t)/(ge*.4)));if(this.group.visible=n>0,H.shared.uGrass.value.set(n,this.reach),!n)return;let o=e.position,r=e.getWorldDirection(new f.Vector3),i=Math.hypot(r.x,r.z)||1;this.patch.value.set(r.x/i,r.z/i,n*n*(3-2*n),2/(e.projectionMatrix.elements[5]*a));let s=this.wide,u=E*G,p=s/G,v=Math.min(this.reach*1.25+u,s*E/2-u),w=[];for(let x=Math.floor((o.z-v)/u);x<=(o.z+v)/u;x++)for(let d=Math.floor((o.x-v)/u);d<=(o.x+v)/u;d++){let R=(x%p+p)%p*p+(d%p+p)%p;if(this.has[R]===(x+5e3)*1e4+d+5e3)continue;let z=Math.hypot((d+.5)*u-o.x,(x+.5)*u-o.z);z<v&&w.push([z,d,x])}if(this.missing=w.length,!w.length)return;w.sort((x,d)=>x[0]-d[0]);let M=performance.now()+1.6;for(let[,x,d]of w){for(let R=0;R<G;R++)for(let z=0;z<G;z++){let D=x*G+z,W=d*G+R;this.high[(W&s-1)*s+(D&s-1)]=this.paved(D,W)?-1e4:h(D*E,W*E)}if(this.has[(d%p+p)%p*p+(x%p+p)%p]=(d+5e3)*1e4+x+5e3,this.missing--,performance.now()>M)break}this.map.value.needsUpdate=!0}dispose(){this.map.value?.dispose();for(let e of this.group.children)e.geometry.dispose(),e.material.dispose()}};export{$ as Around,V as Contact,X as Grass,_ as Mirror,qe as halos};
