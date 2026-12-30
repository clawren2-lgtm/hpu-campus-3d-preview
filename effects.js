var le=Object.create;var _=Object.defineProperty;var ue=Object.getOwnPropertyDescriptor;var he=Object.getOwnPropertyNames;var ce=Object.getPrototypeOf,pe=Object.prototype.hasOwnProperty;var me=(h,e)=>()=>{try{return e||h((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};var de=(h,e,t,s)=>{if(e&&typeof e=="object"||typeof e=="function")for(let u of he(e))!pe.call(h,u)&&u!==t&&_(h,u,{get:()=>e[u],enumerable:!(s=ue(e,u))||s.enumerable});return h};var C=(h,e,t)=>(t=h!=null?le(ce(h)):{},de(e||!h||!h.__esModule?_(t,"default",{value:h,enumerable:!0}):t,h));var T=me((Pe,$)=>{$.exports=globalThis.hpuParts});var n=C(T(),1),R=C(T(),1);var q=`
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
`;var J=`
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
`;async function j(h,e,t,s,u){let l=new Map;e.traverse(r=>{let i=r,a=i.isMesh&&!Array.isArray(i.material)&&i.geometry.index?.array!==null?u(i.material):null;a&&l.set(`${a.uuid} ${Object.keys(i.geometry.attributes).sort()}`,[i,a])});for(let[r,i]of l.values()){if(await new Promise(v=>setTimeout(v,24)),!r.parent||r.geometry.index?.array===null)continue;let a=h.getRenderTarget(),c=[r.material,r.visible,r.frustumCulled,r.onBeforeRender],p=r;p.isBatchedMesh&&(r.onBeforeRender=()=>{[p._multiDrawStarts[0],p._multiDrawCounts[0],p._multiDrawCount]=[0,3,1]}),[r.material,r.visible,r.frustumCulled]=[i,!0,!1],h.setRenderTarget(s);try{h.render(r,t)}finally{[r.material,r.visible,r.frustumCulled,r.onBeforeRender]=c,h.setRenderTarget(a)}}s.dispose()}var xe=90,G={minFilter:n.NearestFilter,magFilter:n.NearestFilter,generateMipmaps:!1,type:n.UnsignedByteType},we=18,K=35,Q=.45,E=class{on=!1;gl;twins=new Map;depth=null;raw=null;out=null;flat=new n.OrthographicCamera(-1,1,1,-1,0,1);own={uDepth:{value:null},uLens:{value:new n.Vector4},uRange:{value:new n.Vector2}};raws={uRaw:{value:null}};find=this.pass(J,this.own);blur=this.pass(q,this.raws);much=0;constructor(e){this.gl=e}pass(e,t){let s=new n.Scene;return s.add((0,R.fullScreen)(new n.RawShaderMaterial({glslVersion:n.GLSL3,vertexShader:`precision highp float;
${R.FULL}`,fragmentShader:`precision highp float;
precision highp int;
${e}`,uniforms:t,depthTest:!1,depthWrite:!1,blending:n.NoBlending}))),s}twin(e){let t=this.twins.get(e);if(t!==void 0)return t;let s=e;return t=!s.isRawShaderMaterial||s.transparent||!s.depthWrite||s.userData.noContact?null:new n.RawShaderMaterial({glslVersion:n.GLSL3,vertexShader:`#define CONTACT
${s.vertexShader}`,fragmentShader:s.userData.holes?`#define CONTACT
${s.fragmentShader}`:`precision lowp float;
out vec4 color;
void main() { color = vec4(1.0); }`,uniforms:s.uniforms,side:s.side}),this.twins.set(e,t),t}plain(e,t,s){let u=[],l=[];e.traverseVisible(r=>{let i=r;if(!i.isMesh)return;let a=Array.isArray(i.material)?null:this.twin(i.material),c=i.geometry.boundingSphere,p=i.matrixWorld.elements;!a||i.frustumCulled&&c&&Math.hypot(c.center.x+p[12]-t.x,c.center.y+p[13]-t.y,c.center.z+p[14]-t.z)-c.radius>xe?u.push(i):l.push([i,i.material])});for(let r of u)r.visible=!1;for(let[r,i]of l)r.material=this.twins.get(i);try{return s()}finally{for(let r of u)r.visible=!0;for(let[r,i]of l)r.material=i}}async ready(e,t){await Promise.all([this.plain(e,t.position,()=>this.gl.compileAsync(e,t)),this.gl.compileAsync(this.find,this.flat),this.gl.compileAsync(this.blur,this.flat)]),await j(this.gl,e,t,new n.WebGLRenderTarget(8,8,{...G,format:n.RedFormat,depthTexture:new n.DepthTexture(8,8,n.UnsignedIntType)}),s=>this.twin(s))}size(e,t){if(this.depth?.width===e&&this.depth.height===t)return;this.free();let s=new n.DepthTexture(e,t,n.UnsignedIntType);s.minFilter=s.magFilter=n.NearestFilter,this.depth=new n.WebGLRenderTarget(e,t,{...G,format:n.RedFormat,depthTexture:s}),this.raw=new n.WebGLRenderTarget(e,t,{...G,format:n.RGBAFormat,depthBuffer:!1}),this.out=new n.WebGLRenderTarget(e,t,{...G,format:n.RGBAFormat,depthBuffer:!1}),this.own.uDepth.value=s,this.raws.uRaw.value=this.raw.texture,R.shared.uContactMap.value=this.out.texture}tick(e){let t=this.on?1:0;return this.much===t?!1:(this.much=t>this.much?Math.min(t,this.much+e/Q):Math.max(t,this.much-e/Q),this.much||this.free(),!0)}draw(e,t,s){let u=this.much*Math.min(1,Math.max(0,(K-s)/(K-we)));if(R.shared.uContact.value=0,u<=0)return;let{gl:l}=this,r=l.getDrawingBufferSize(new n.Vector2),i=t.projectionMatrix.elements,a=l.getRenderTarget();this.size(Math.ceil(r.x/2),Math.ceil(r.y/2)),l.setRenderTarget(this.depth),l.clear(!0,!0,!1),this.plain(e,t.position,()=>l.render(e,t)),this.own.uLens.value.set(1/i[0],1/i[5],i[8]/i[0],i[9]/i[5]),this.own.uRange.value.set(i[10],i[14]),l.setRenderTarget(this.raw),l.render(this.find,this.flat),l.setRenderTarget(this.out),l.render(this.blur,this.flat),l.setRenderTarget(a),R.shared.uContact.value=u}free(){for(let e of[this.depth,this.raw,this.out])e?.dispose();this.depth?.depthTexture?.dispose(),this.depth=this.raw=this.out=null,R.shared.uContactMap.value=null,R.shared.uContact.value=0}};var o=C(T(),1),w=C(T(),1);var ye=170,X=280,ge=30,Y=85,Me=210,Z=.5,be=new o.Matrix4().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),ee={minFilter:o.LinearFilter,magFilter:o.LinearFilter,generateMipmaps:!1,type:o.UnsignedByteType,format:o.RGBAFormat},te=(h,e,t)=>{let s=Math.min(1,Math.max(0,(t-h)/(e-h)));return s*s*(3-2*s)},I=class{on=!1;lakes=[];small=[];gl;under=new o.PerspectiveCamera;picture=null;blank=new o.DataTexture(new Uint8Array([90,110,130,255]),1,1);lake=null;much=0;frustum=new o.Frustum;constructor(e){this.gl=e,this.blank.needsUpdate=!0,w.shared.uMirrorMap.value=this.blank,this.under.matrixAutoUpdate=this.under.matrixWorldAutoUpdate=!1}pick(e){let{x:t,y:s,z:u}=e.position,l=null,r=0,i=0;this.frustum.setFromProjectionMatrix(new o.Matrix4().multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse));for(let a of this.lakes){let c=s-a[3],p=Math.max(0,Math.hypot(t-a[0],u-a[1])-a[2]);if(c<.3||c>Y||p>X||!this.frustum.intersectsSphere(new o.Sphere(new o.Vector3(a[0],a[3],a[1]),a[2])))continue;let v=(1-te(ye,X,p))*(1-te(ge,Y,c)),g=v*a[2]/Math.max(a[2],Math.hypot(t-a[0],c,u-a[1]));g>i*(a===this.lake?.8:1)&&([l,r,i]=[a,v,g])}return[l,r]}async ready(e,t){await j(this.gl,e,t,new o.WebGLRenderTarget(8,8,ee),s=>s)}get busy(){return this.much!==(this.on&&this.lake?1:0)}tick(e){let t=this.on&&this.lake?1:0;return this.much===t?!1:(this.much=t>this.much?Math.min(t,this.much+e/Z):Math.max(t,this.much-e/Z),!0)}draw(e,t,s){let[u,l]=this.on?this.pick(t):[null,0],r=w.shared.uMirror.value;if(r.y=0,u!==this.lake&&((!u||!this.lake||Math.abs(u[3]-this.lake[3])>.35)&&(this.much=0),this.lake=u),!u||!this.much)return;let{gl:i,under:a}=this,c=u[3],p=i.getRenderTarget(),v=i.getDrawingBufferSize(new o.Vector2),g=Math.min(1100,Math.ceil(v.x/2)),k=Math.ceil(g*v.y/v.x);(this.picture?.width!==g||this.picture.height!==k)&&(this.picture?.dispose(),this.picture=new o.WebGLRenderTarget(g,k,ee));let S=t.matrixWorld.elements,A=f=>new o.Vector3(S[f],-S[f+1],S[f+2]),D=A(0),O=A(4).negate(),B=A(8),W=new o.Vector3(t.position.x,2*c-t.position.y,t.position.z);a.matrixWorld.makeBasis(D,O,B).setPosition(W),a.matrixWorldInverse.copy(a.matrixWorld).invert(),a.position.copy(W),a.projectionMatrix.copy(t.projectionMatrix),w.shared.uMirrorTo.value.copy(be).multiply(a.projectionMatrix).multiply(a.matrixWorldInverse),a.projectionMatrixInverse.copy(a.projectionMatrix).invert(),s(a.matrixWorld.clone().multiply(a.projectionMatrixInverse));let b=new o.Vector4(0,1,0,.06-c).applyMatrix4(a.matrixWorld.clone().transpose()),M=a.projectionMatrix.elements,x=new o.Vector4((Math.sign(b.x)+M[8])/M[0],(Math.sign(b.y)+M[9])/M[5],-1,(1+M[10])/M[14]);b.multiplyScalar(2/b.dot(x)),M[2]=b.x,M[6]=b.y,M[10]=b.z+1,M[14]=b.w,a.projectionMatrixInverse.copy(a.projectionMatrix).invert();let F=w.shared.uEye.value.clone(),ne=w.shared.uContact.value,P=[],N=new o.Box3,z=new o.Sphere;e.traverseVisible(f=>{let oe=f.geometry,V=oe?.boundingSphere;!f.isMesh||!f.frustumCulled||!V||(z.copy(V).applyMatrix4(f.matrixWorld),N.setFromCenterAndSize(z.center,new o.Vector3(1,1,1).multiplyScalar(2*z.radius)),(z.center.distanceTo(t.position)-z.radius>Me||N.max.y<c)&&P.push(f))});for(let f of this.small)f.visible&&P.push(f);for(let f of P)f.visible=!1;w.shared.uEye.value.copy(W),w.shared.uContact.value=0,w.shared.uMirrorMap.value=this.blank,i.setRenderTarget(this.picture),i.clear(!0,!0,!1),i.render(e,a);for(let f of P)f.visible=!0;i.setRenderTarget(p),w.shared.uMirrorMap.value=this.picture.texture,w.shared.uEye.value.copy(F),w.shared.uContact.value=ne,r.set(c,l*this.much)}free(){this.picture?.dispose(),this.picture=null,this.lake=null,this.much=0,w.shared.uMirrorMap.value=this.blank,w.shared.uMirror.value.y=0}};var m=C(T(),1),d=C(T(),1),L=320,Re=-.45,Te=1.35,Ae=5,Ce=1.2,H=.45,Se=150,re=14,ke=34,U=class{on=!1;small=[];stale=!1;gl;eye=new m.PerspectiveCamera;picture=null;blank=new m.DataTexture(new Uint8Array([90,110,130,255]),1,1);side=-1;half=0;at=new m.Vector3(0,-1e4,0);mix=1;much=0;age=0;low=!1;constructor(e){this.gl=e,this.blank.needsUpdate=!0,d.shared.uAroundMap.value=this.blank,this.eye.matrixAutoUpdate=this.eye.matrixWorldAutoUpdate=!1}async ready(){}get busy(){return this.on?this.side>=0||this.mix<1||this.stale&&this.low||this.much>0&&this.much<1:this.much>0}tick(e){if(this.age+=e,!this.busy)return!1;if(this.side<0||!this.on){this.mix=Math.min(1,this.mix+e/H);let t=this.on&&this.low?1:0;this.much=t>this.much?Math.min(t,this.much+e/H):Math.max(t,this.much-e/H)}return!0}draw(e,t,s,u){let{gl:l,eye:r}=this,i=d.shared.uAround.value,a=d.shared.uAroundOld.value,c=1-Math.min(1,Math.max(0,(s-re)/(ke-re)));if(this.low=c>0,!this.on||!this.low){this.side=-1,i.w=this.much*c;return}let p=this.picture??=new m.WebGLRenderTarget(L*4,L*2,{minFilter:m.LinearFilter,magFilter:m.LinearFilter,generateMipmaps:!1,type:m.UnsignedByteType,format:m.RGBAFormat});if(this.side<0&&this.mix===1&&(this.at.distanceTo(t.position)>Ae||this.stale&&this.age>Ce)&&(this.side=0,this.stale=!1,this.at.copy(t.position)),this.side>=0){let v=this.side*Math.PI/2,g=.3,k=1-this.half,S=new m.Sphere,A=[],D=new m.Vector3(-Math.sin(v),0,Math.cos(v)),O=new m.Vector3(Math.cos(v),0,Math.sin(v));r.matrixWorld.makeBasis(O,new m.Vector3(0,1,0),D).setPosition(this.at),r.matrixWorldInverse.copy(r.matrixWorld).invert(),r.position.copy(this.at),r.projectionMatrix.makePerspective(-g,g,Te*g,Re*g,g,2500),r.projectionMatrixInverse.copy(r.projectionMatrix).invert(),e.traverseVisible(x=>{let F=x.geometry?.boundingSphere;!x.isMesh||!x.frustumCulled||!F||(S.copy(F).applyMatrix4(x.matrixWorld),S.center.distanceTo(this.at)-S.radius>Se&&A.push(x))});for(let x of this.small)x.visible&&A.push(x);for(let x of A)x.visible=!1;let B=d.shared.uEye.value.clone(),W=d.shared.uContact.value,b=d.shared.uMirror.value.y,M=l.getRenderTarget();d.shared.uEye.value.copy(this.at),d.shared.uContact.value=d.shared.uMirror.value.y=i.w=0,d.shared.uAroundMap.value=this.blank,u(r.matrixWorld.clone().multiply(r.projectionMatrixInverse)),p.viewport.set(this.side*L,k*L,L,L),p.scissor.copy(p.viewport),p.scissorTest=!0,l.setRenderTarget(p),l.clear(!0,!0,!1),l.render(e,r),l.setRenderTarget(M);for(let x of A)x.visible=!0;d.shared.uEye.value.copy(B),d.shared.uContact.value=W,d.shared.uMirror.value.y=b,++this.side>3&&(this.side=-1,this.age=0,a.set(i.x,i.y,i.z,k),i.set(this.at.x,this.at.y,this.at.z,0),this.mix=this.much>0?0:1,this.half=k,this.much||(this.much=.001))}d.shared.uAroundMap.value=p.texture,d.shared.uAroundMix.value=this.mix,i.w=this.much*c}free(){this.picture?.dispose(),this.picture=null,this.side=-1,this.much=0,this.at.y=-1e4,d.shared.uAroundMap.value=this.blank,d.shared.uAround.value.w=0}};var y=C(T(),1),se=C(T(),1);var ie=`precision highp float;
in vec2 vAt;
in float vMuch;
out vec4 color;
void main() {
float d = dot(vAt, vAt);
if (d >= 1.0) discard;
float k = 1.0 - d, g = vMuch * (0.30 * k * k * k + 0.55 * exp(-d * 26.0));
color = vec4(vec3(1.0, 0.80, 0.53) * g, g * 0.55);
}
`;var ae=`precision highp float;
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
`;function ze(h){let e=new y.InstancedBufferGeometry,t={value:.001};e.setAttribute("aCorner",new y.BufferAttribute(new Float32Array([-1,-1,1,-1,1,1,-1,1]),2)),e.setIndex([0,1,2,0,2,3]),e.setAttribute("iHead",new y.InstancedBufferAttribute(h,4)),e.instanceCount=h.length/4;let{uNight:s,uHaze:u}=se.shared,l=new y.RawShaderMaterial({glslVersion:y.GLSL3,vertexShader:ae,fragmentShader:ie,uniforms:{uNight:s,uHaze:u,uPixel:t},side:y.DoubleSide,transparent:!0,premultipliedAlpha:!0,depthWrite:!1}),r=new y.Mesh(e,l);return r.frustumCulled=!1,r.renderOrder=7,r.onBeforeRender=(i,a,c)=>{let p=i.getRenderTarget();t.value=2/(c.projectionMatrix.elements[5]*(p?p.viewport.w:i.domElement.height)),l.uniformsNeedUpdate=!0},r}export{U as Around,E as Contact,I as Mirror,ze as halos};
