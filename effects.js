var Y=Object.create;var G=Object.defineProperty;var Z=Object.getOwnPropertyDescriptor;var ee=Object.getOwnPropertyNames;var te=Object.getPrototypeOf,re=Object.prototype.hasOwnProperty;var ie=(u,e)=>()=>{try{return e||u((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};var ae=(u,e,t,s)=>{if(e&&typeof e=="object"||typeof e=="function")for(let l of ee(e))!re.call(u,l)&&l!==t&&G(u,l,{get:()=>e[l],enumerable:!(s=Z(e,l))||s.enumerable});return u};var R=(u,e,t)=>(t=u!=null?Y(te(u)):{},ae(e||!u||!u.__esModule?G(t,"default",{value:u,enumerable:!0}):t,u));var b=ie((fe,j)=>{j.exports=globalThis.hpuParts});var a=R(b(),1),v=R(b(),1);var P=`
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
`;var B=`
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
`;async function T(u,e,t,s,l){let c=new Map;e.traverse(n=>{let r=n,i=r.isMesh&&!Array.isArray(r.material)&&r.geometry.index?.array!==null?l(r.material):null;i&&c.set(`${i.uuid} ${Object.keys(r.geometry.attributes).sort()}`,[r,i])});for(let[n,r]of c.values()){if(await new Promise(w=>setTimeout(w,24)),!n.parent||n.geometry.index?.array===null)continue;let i=u.getRenderTarget(),h=[n.material,n.visible,n.frustumCulled,n.onBeforeRender],f=n;f.isBatchedMesh&&(n.onBeforeRender=()=>{[f._multiDrawStarts[0],f._multiDrawCounts[0],f._multiDrawCount]=[0,3,1]}),[n.material,n.visible,n.frustumCulled]=[r,!0,!1],u.setRenderTarget(s);try{u.render(n,t)}finally{[n.material,n.visible,n.frustumCulled,n.onBeforeRender]=h,u.setRenderTarget(i)}}s.dispose()}var oe=90,C={minFilter:a.NearestFilter,magFilter:a.NearestFilter,generateMipmaps:!1,type:a.UnsignedByteType},le=18,O=35,I=.45,L=class{on=!1;gl;twins=new Map;depth=null;raw=null;out=null;flat=new a.OrthographicCamera(-1,1,1,-1,0,1);own={uDepth:{value:null},uLens:{value:new a.Vector4},uRange:{value:new a.Vector2}};raws={uRaw:{value:null}};find=this.pass(B,this.own);blur=this.pass(P,this.raws);much=0;constructor(e){this.gl=e}pass(e,t){let s=new a.Scene;return s.add((0,v.fullScreen)(new a.RawShaderMaterial({glslVersion:a.GLSL3,vertexShader:`precision highp float;
${v.FULL}`,fragmentShader:`precision highp float;
precision highp int;
${e}`,uniforms:t,depthTest:!1,depthWrite:!1,blending:a.NoBlending}))),s}twin(e){let t=this.twins.get(e);if(t!==void 0)return t;let s=e;return t=!s.isRawShaderMaterial||s.transparent||!s.depthWrite||s.userData.noContact?null:new a.RawShaderMaterial({glslVersion:a.GLSL3,vertexShader:`#define CONTACT
${s.vertexShader}`,fragmentShader:s.userData.holes?`#define CONTACT
${s.fragmentShader}`:`precision lowp float;
out vec4 color;
void main() { color = vec4(1.0); }`,uniforms:s.uniforms,side:s.side}),this.twins.set(e,t),t}plain(e,t,s){let l=[],c=[];e.traverseVisible(n=>{let r=n;if(!r.isMesh)return;let i=Array.isArray(r.material)?null:this.twin(r.material),h=r.geometry.boundingSphere,f=r.matrixWorld.elements;!i||r.frustumCulled&&h&&Math.hypot(h.center.x+f[12]-t.x,h.center.y+f[13]-t.y,h.center.z+f[14]-t.z)-h.radius>oe?l.push(r):c.push([r,r.material])});for(let n of l)n.visible=!1;for(let[n,r]of c)n.material=this.twins.get(r);try{return s()}finally{for(let n of l)n.visible=!0;for(let[n,r]of c)n.material=r}}async ready(e,t){await Promise.all([this.plain(e,t.position,()=>this.gl.compileAsync(e,t)),this.gl.compileAsync(this.find,this.flat),this.gl.compileAsync(this.blur,this.flat)]),await T(this.gl,e,t,new a.WebGLRenderTarget(8,8,{...C,format:a.RedFormat,depthTexture:new a.DepthTexture(8,8,a.UnsignedIntType)}),s=>this.twin(s))}size(e,t){if(this.depth?.width===e&&this.depth.height===t)return;this.free();let s=new a.DepthTexture(e,t,a.UnsignedIntType);s.minFilter=s.magFilter=a.NearestFilter,this.depth=new a.WebGLRenderTarget(e,t,{...C,format:a.RedFormat,depthTexture:s}),this.raw=new a.WebGLRenderTarget(e,t,{...C,format:a.RGBAFormat,depthBuffer:!1}),this.out=new a.WebGLRenderTarget(e,t,{...C,format:a.RGBAFormat,depthBuffer:!1}),this.own.uDepth.value=s,this.raws.uRaw.value=this.raw.texture,v.shared.uContactMap.value=this.out.texture}tick(e){let t=this.on?1:0;return this.much===t?!1:(this.much=t>this.much?Math.min(t,this.much+e/I):Math.max(t,this.much-e/I),this.much||this.free(),!0)}draw(e,t,s){let l=this.much*Math.min(1,Math.max(0,(O-s)/(O-le)));if(v.shared.uContact.value=0,l<=0)return;let{gl:c}=this,n=c.getDrawingBufferSize(new a.Vector2),r=t.projectionMatrix.elements,i=c.getRenderTarget();this.size(Math.ceil(n.x/2),Math.ceil(n.y/2)),c.setRenderTarget(this.depth),c.clear(!0,!0,!1),this.plain(e,t.position,()=>c.render(e,t)),this.own.uLens.value.set(1/r[0],1/r[5],r[8]/r[0],r[9]/r[5]),this.own.uRange.value.set(r[10],r[14]),c.setRenderTarget(this.raw),c.render(this.find,this.flat),c.setRenderTarget(this.out),c.render(this.blur,this.flat),c.setRenderTarget(i),v.shared.uContact.value=l}free(){for(let e of[this.depth,this.raw,this.out])e?.dispose();this.depth?.depthTexture?.dispose(),this.depth=this.raw=this.out=null,v.shared.uContactMap.value=null,v.shared.uContact.value=0}};var o=R(b(),1),m=R(b(),1);var ue=170,E=280,ce=30,V=85,he=210,H=.5,pe=new o.Matrix4().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),N={minFilter:o.LinearFilter,magFilter:o.LinearFilter,generateMipmaps:!1,type:o.UnsignedByteType,format:o.RGBAFormat},U=(u,e,t)=>{let s=Math.min(1,Math.max(0,(t-u)/(e-u)));return s*s*(3-2*s)},A=class{on=!1;lakes=[];small=[];gl;under=new o.PerspectiveCamera;picture=null;blank=new o.DataTexture(new Uint8Array([90,110,130,255]),1,1);lake=null;much=0;frustum=new o.Frustum;constructor(e){this.gl=e,this.blank.needsUpdate=!0,m.shared.uMirrorMap.value=this.blank,this.under.matrixAutoUpdate=this.under.matrixWorldAutoUpdate=!1}pick(e){let{x:t,y:s,z:l}=e.position,c=null,n=0,r=0;this.frustum.setFromProjectionMatrix(new o.Matrix4().multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse));for(let i of this.lakes){let h=s-i[3],f=Math.max(0,Math.hypot(t-i[0],l-i[1])-i[2]);if(h<.3||h>V||f>E||!this.frustum.intersectsSphere(new o.Sphere(new o.Vector3(i[0],i[3],i[1]),i[2])))continue;let w=(1-U(ue,E,f))*(1-U(ce,V,h)),x=w*i[2]/Math.max(i[2],Math.hypot(t-i[0],h,l-i[1]));x>r*(i===this.lake?.8:1)&&([c,n,r]=[i,w,x])}return[c,n]}async ready(e,t){await T(this.gl,e,t,new o.WebGLRenderTarget(8,8,N),s=>s)}get busy(){return this.much!==(this.on&&this.lake?1:0)}tick(e){let t=this.on&&this.lake?1:0;return this.much===t?!1:(this.much=t>this.much?Math.min(t,this.much+e/H):Math.max(t,this.much-e/H),!0)}draw(e,t,s){let[l,c]=this.on?this.pick(t):[null,0],n=m.shared.uMirror.value;if(n.y=0,l!==this.lake&&((!l||!this.lake||Math.abs(l[3]-this.lake[3])>.35)&&(this.much=0),this.lake=l),!l||!this.much)return;let{gl:r,under:i}=this,h=l[3],f=r.getRenderTarget(),w=r.getDrawingBufferSize(new o.Vector2),x=Math.min(1100,Math.ceil(w.x/2)),W=Math.ceil(x*w.y/w.x);(this.picture?.width!==x||this.picture.height!==W)&&(this.picture?.dispose(),this.picture=new o.WebGLRenderTarget(x,W,N));let S=t.matrixWorld.elements,k=p=>new o.Vector3(S[p],-S[p+1],S[p+2]),$=k(0),_=k(4).negate(),q=k(8),z=new o.Vector3(t.position.x,2*h-t.position.y,t.position.z);i.matrixWorld.makeBasis($,_,q).setPosition(z),i.matrixWorldInverse.copy(i.matrixWorld).invert(),i.position.copy(z),i.projectionMatrix.copy(t.projectionMatrix),m.shared.uMirrorTo.value.copy(pe).multiply(i.projectionMatrix).multiply(i.matrixWorldInverse),i.projectionMatrixInverse.copy(i.projectionMatrix).invert(),s(i.matrixWorld.clone().multiply(i.projectionMatrixInverse));let g=new o.Vector4(0,1,0,.06-h).applyMatrix4(i.matrixWorld.clone().transpose()),d=i.projectionMatrix.elements,J=new o.Vector4((Math.sign(g.x)+d[8])/d[0],(Math.sign(g.y)+d[9])/d[5],-1,(1+d[10])/d[14]);g.multiplyScalar(2/g.dot(J)),d[2]=g.x,d[6]=g.y,d[10]=g.z+1,d[14]=g.w,i.projectionMatrixInverse.copy(i.projectionMatrix).invert();let K=m.shared.uEye.value.clone(),Q=m.shared.uContact.value,M=[],F=new o.Box3,y=new o.Sphere;e.traverseVisible(p=>{let X=p.geometry,D=X?.boundingSphere;!p.isMesh||!p.frustumCulled||!D||(y.copy(D).applyMatrix4(p.matrixWorld),F.setFromCenterAndSize(y.center,new o.Vector3(1,1,1).multiplyScalar(2*y.radius)),(y.center.distanceTo(t.position)-y.radius>he||F.max.y<h)&&M.push(p))});for(let p of this.small)p.visible&&M.push(p);for(let p of M)p.visible=!1;m.shared.uEye.value.copy(z),m.shared.uContact.value=0,m.shared.uMirrorMap.value=this.blank,r.setRenderTarget(this.picture),r.clear(!0,!0,!1),r.render(e,i);for(let p of M)p.visible=!0;r.setRenderTarget(f),m.shared.uMirrorMap.value=this.picture.texture,m.shared.uEye.value.copy(K),m.shared.uContact.value=Q,n.set(h,c*this.much)}free(){this.picture?.dispose(),this.picture=null,this.lake=null,this.much=0,m.shared.uMirrorMap.value=this.blank,m.shared.uMirror.value.y=0}};export{L as Contact,A as Mirror};
