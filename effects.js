var K=Object.create;var D=Object.defineProperty;var Q=Object.getOwnPropertyDescriptor;var X=Object.getOwnPropertyNames;var Y=Object.getPrototypeOf,Z=Object.prototype.hasOwnProperty;var ee=(c,e)=>()=>{try{return e||c((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};var te=(c,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let o of X(e))!Z.call(c,o)&&o!==t&&D(c,o,{get:()=>e[o],enumerable:!(n=Q(e,o))||n.enumerable});return c};var R=(c,e,t)=>(t=c!=null?K(Y(c)):{},te(e||!c||!c.__esModule?D(t,"default",{value:c,enumerable:!0}):t,c));var b=ee((ue,j)=>{j.exports=globalThis.hpuParts});var r=R(b(),1),v=R(b(),1);var G=`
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
`;var P=`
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
`;var k=90,B=.45,C=class{on=!1;gl;twins=new Map;depth=null;raw=null;out=null;flat=new r.OrthographicCamera(-1,1,1,-1,0,1);own={uDepth:{value:null},uLens:{value:new r.Vector4},uRange:{value:new r.Vector2}};raws={uRaw:{value:null}};find=this.pass(P,this.own);blur=this.pass(G,this.raws);much=0;constructor(e){this.gl=e}pass(e,t){let n=new r.Scene;return n.add((0,v.fullScreen)(new r.RawShaderMaterial({glslVersion:r.GLSL3,vertexShader:`precision highp float;
${v.FULL}`,fragmentShader:`precision highp float;
precision highp int;
${e}`,uniforms:t,depthTest:!1,depthWrite:!1,blending:r.NoBlending}))),n}twin(e){let t=this.twins.get(e);if(t!==void 0)return t;let n=e;return t=!n.isRawShaderMaterial||n.transparent||!n.depthWrite||n.userData.noContact?null:new r.RawShaderMaterial({glslVersion:r.GLSL3,vertexShader:`#define CONTACT
${n.vertexShader}`,fragmentShader:n.userData.holes?`#define CONTACT
${n.fragmentShader}`:`precision lowp float;
out vec4 color;
void main() { color = vec4(1.0); }`,uniforms:n.uniforms,side:n.side}),this.twins.set(e,t),t}plain(e,t,n){let o=[],l=[];e.traverseVisible(u=>{let s=u;if(!s.isMesh)return;let i=Array.isArray(s.material)?null:this.twin(s.material),p=s.geometry.boundingSphere,d=s.matrixWorld.elements;!i||s.frustumCulled&&p&&Math.hypot(p.center.x+d[12]-t.x,p.center.y+d[13]-t.y,p.center.z+d[14]-t.z)-p.radius>k?o.push(s):l.push([s,s.material])});for(let u of o)u.visible=!1;for(let[u,s]of l)u.material=this.twins.get(s);try{return n()}finally{for(let u of o)u.visible=!0;for(let[u,s]of l)u.material=s}}async ready(e,t){await Promise.all([this.plain(e,t.position,()=>this.gl.compileAsync(e,t)),this.gl.compileAsync(this.find,this.flat),this.gl.compileAsync(this.blur,this.flat)]),this.on=!0}size(e,t){if(this.depth?.width===e&&this.depth.height===t)return;this.free();let n=new r.DepthTexture(e,t,r.UnsignedIntType),o={minFilter:r.NearestFilter,magFilter:r.NearestFilter,generateMipmaps:!1,type:r.UnsignedByteType};n.minFilter=n.magFilter=r.NearestFilter,this.depth=new r.WebGLRenderTarget(e,t,{...o,format:r.RedFormat,depthTexture:n}),this.raw=new r.WebGLRenderTarget(e,t,{...o,format:r.RGBAFormat,depthBuffer:!1}),this.out=new r.WebGLRenderTarget(e,t,{...o,format:r.RGBAFormat,depthBuffer:!1}),this.own.uDepth.value=n,this.raws.uRaw.value=this.raw.texture,v.shared.uContactMap.value=this.out.texture}tick(e){let t=this.on?1:0;return this.much===t?!1:(this.much=t>this.much?Math.min(t,this.much+e/B):Math.max(t,this.much-e/B),this.much||this.free(),!0)}draw(e,t,n){let o=this.much*Math.min(1,Math.max(0,(k*.8-n)/(k*.3)));if(v.shared.uContact.value=0,o<=0)return;let{gl:l}=this,u=l.getDrawingBufferSize(new r.Vector2),s=t.projectionMatrix.elements,i=l.getRenderTarget();this.size(Math.ceil(u.x/2),Math.ceil(u.y/2)),l.setRenderTarget(this.depth),l.clear(!0,!0,!1),this.plain(e,t.position,()=>l.render(e,t)),this.own.uLens.value.set(1/s[0],1/s[5],s[8]/s[0],s[9]/s[5]),this.own.uRange.value.set(s[10],s[14]),l.setRenderTarget(this.raw),l.render(this.find,this.flat),l.setRenderTarget(this.out),l.render(this.blur,this.flat),l.setRenderTarget(i),v.shared.uContact.value=o}free(){for(let e of[this.depth,this.raw,this.out])e?.dispose();this.depth?.depthTexture?.dispose(),this.depth=this.raw=this.out=null,v.shared.uContactMap.value=null,v.shared.uContact.value=0}};var a=R(b(),1),m=R(b(),1),ae=170,O=280,ne=30,E=85,se=320,I=.5,oe=new a.Matrix4().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),V=(c,e,t)=>{let n=Math.min(1,Math.max(0,(t-c)/(e-c)));return n*n*(3-2*n)},L=class{on=!1;lakes=[];small=[];gl;under=new a.PerspectiveCamera;picture=null;blank=new a.DataTexture(new Uint8Array([90,110,130,255]),1,1);lake=null;much=0;frustum=new a.Frustum;constructor(e){this.gl=e,this.blank.needsUpdate=!0,m.shared.uMirrorMap.value=this.blank,this.under.matrixAutoUpdate=this.under.matrixWorldAutoUpdate=!1}pick(e){let{x:t,y:n,z:o}=e.position,l=null,u=0,s=0;this.frustum.setFromProjectionMatrix(new a.Matrix4().multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse));for(let i of this.lakes){let p=n-i[3],d=Math.max(0,Math.hypot(t-i[0],o-i[1])-i[2]);if(p<.3||p>E||d>O||!this.frustum.intersectsSphere(new a.Sphere(new a.Vector3(i[0],i[3],i[1]),i[2])))continue;let g=(1-V(ae,O,d))*(1-V(ne,E,p)),w=g*i[2]/Math.max(i[2],Math.hypot(t-i[0],p,o-i[1]));w>s*(i===this.lake?.8:1)&&([l,u,s]=[i,g,w])}return[l,u]}get busy(){return this.much!==(this.on&&this.lake?1:0)}tick(e){let t=this.on&&this.lake?1:0;return this.much===t?!1:(this.much=t>this.much?Math.min(t,this.much+e/I):Math.max(t,this.much-e/I),!0)}draw(e,t,n){let[o,l]=this.on?this.pick(t):[null,0],u=m.shared.uMirror.value;if(u.y=0,o!==this.lake&&((!o||!this.lake||Math.abs(o[3]-this.lake[3])>.35)&&(this.much=0),this.lake=o),!o||!this.much)return;let{gl:s,under:i}=this,p=o[3],d=s.getRenderTarget(),g=s.getDrawingBufferSize(new a.Vector2),w=Math.min(1100,Math.ceil(g.x/2)),A=Math.ceil(w*g.y/g.x);(this.picture?.width!==w||this.picture.height!==A)&&(this.picture?.dispose(),this.picture=new a.WebGLRenderTarget(w,A,{minFilter:a.LinearFilter,magFilter:a.LinearFilter,generateMipmaps:!1,type:a.UnsignedByteType,format:a.RGBAFormat}));let S=t.matrixWorld.elements,T=h=>new a.Vector3(S[h],-S[h+1],S[h+2]),U=T(0),H=T(4).negate(),N=T(8),z=new a.Vector3(t.position.x,2*p-t.position.y,t.position.z);i.matrixWorld.makeBasis(U,H,N).setPosition(z),i.matrixWorldInverse.copy(i.matrixWorld).invert(),i.position.copy(z),i.projectionMatrix.copy(t.projectionMatrix),m.shared.uMirrorTo.value.copy(oe).multiply(i.projectionMatrix).multiply(i.matrixWorldInverse),i.projectionMatrixInverse.copy(i.projectionMatrix).invert(),n(i.matrixWorld.clone().multiply(i.projectionMatrixInverse));let x=new a.Vector4(0,1,0,.06-p).applyMatrix4(i.matrixWorld.clone().transpose()),f=i.projectionMatrix.elements,q=new a.Vector4((Math.sign(x.x)+f[8])/f[0],(Math.sign(x.y)+f[9])/f[5],-1,(1+f[10])/f[14]);x.multiplyScalar(2/x.dot(q)),f[2]=x.x,f[6]=x.y,f[10]=x.z+1,f[14]=x.w,i.projectionMatrixInverse.copy(i.projectionMatrix).invert();let $=m.shared.uEye.value.clone(),_=m.shared.uContact.value,M=[],F=new a.Box3,y=new a.Sphere;e.traverseVisible(h=>{let J=h.geometry,W=J?.boundingSphere;!h.isMesh||!h.frustumCulled||!W||(y.copy(W).applyMatrix4(h.matrixWorld),F.setFromCenterAndSize(y.center,new a.Vector3(1,1,1).multiplyScalar(2*y.radius)),(y.center.distanceTo(t.position)-y.radius>se||F.max.y<p)&&M.push(h))});for(let h of this.small)h.visible&&M.push(h);for(let h of M)h.visible=!1;m.shared.uEye.value.copy(z),m.shared.uContact.value=0,m.shared.uMirrorMap.value=this.blank,s.setRenderTarget(this.picture),s.clear(!0,!0,!1),s.render(e,i);for(let h of M)h.visible=!0;s.setRenderTarget(d),m.shared.uMirrorMap.value=this.picture.texture,m.shared.uEye.value.copy($),m.shared.uContact.value=_,u.set(p,l*this.much)}free(){this.picture?.dispose(),this.picture=null,this.lake=null,this.much=0,m.shared.uMirrorMap.value=this.blank,m.shared.uMirror.value.y=0}};export{C as Contact,L as Mirror};
