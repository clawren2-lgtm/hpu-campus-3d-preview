var E=Object.create;var b=Object.defineProperty;var R=Object.getOwnPropertyDescriptor;var D=Object.getOwnPropertyNames;var G=Object.getPrototypeOf,F=Object.prototype.hasOwnProperty;var H=(i,e)=>()=>{try{return e||i((e={exports:{}}).exports,e),e.exports}catch(a){throw e=0,a}};var P=(i,e,a,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let u of D(e))!F.call(i,u)&&u!==a&&b(i,u,{get:()=>e[u],enumerable:!(n=R(e,u))||n.enumerable});return i};var w=(i,e,a)=>(a=i!=null?E(G(i)):{},P(e||!i||!i.__esModule?b(a,"default",{value:i,enumerable:!0}):a,i));var z=H((j,g)=>{g.exports=globalThis.hpuParts});var r=w(z(),1),d=w(z(),1);var M=`uniform float uTime;
uniform float uSteps;
uniform float uMuch;
uniform float uGlow;
in vec3 vPos;
in vec2 vDisc;
flat in vec4 vAt;
flat in vec2 vSize;
out vec4 color;
float h3(vec3 p) { p = fract(p * vec3(0.1031, 0.1137, 0.0973)); p += dot(p, p.yzx + 33.33); return fract((p.x + p.y) * p.z); }
float soft(vec3 p) {
vec3 i = floor(p), k = fract(p);
k *= k * (3.0 - 2.0 * k);
vec2 o = vec2(0.0, 1.0);
return mix(mix(mix(h3(i), h3(i + o.yxx), k.x), mix(h3(i + o.xyx), h3(i + o.yyx), k.x), k.y), mix(mix(h3(i + o.xxy), h3(i + o.yxy), k.x), mix(h3(i + o.xyy), h3(i + 1.0), k.x), k.y), k.z);
}
float inside(vec3 p, float seed, float t) {
float h = p.y / vSize.y;
vec2 sway = vec2(soft(vec3(p.x * 2.1, p.y * 2.6 - t * 2.3, p.z * 2.1 + seed * 40.0)), soft(vec3(p.x * 2.1 + 17.0, p.y * 2.6 - t * 2.3, p.z * 2.1 + seed * 40.0))) - 0.5;
vec2 q = p.xz * (1.0 + 0.75 * h) + sway * (0.10 + 0.42 * h);
float d = length(q) / vSize.x;
float tongue = soft(vec3(q * max(7.5, 2.7 / vSize.x) + seed * 20.0, t * 1.15)), high = (0.26 + 0.24 * (1.0 - min(1.0, d * d)) + 0.98 * tongue * tongue) * (1.05 - 0.75 * d * d);
float rag = soft(vec3(q.x * 13.0, p.y * 7.5 - t * 5.2, q.y * 13.0 + seed * 9.0));
return (high - h) * 1.25 + (rag - 0.55) * (0.25 + 0.75 * h);
}
void main() {
if (uGlow > 0.5) {
float d = dot(vDisc, vDisc);
if (d >= 1.0) discard;
float k = 1.0 - d, g = uMuch * k * k * k * mix(0.10, 0.26, uNight) * (0.9 + 0.1 * sin(uTime * 5.3 + vAt.w * 7.0));
color = vec4(vec3(1.0, 0.47, 0.13) * g, g * 0.12);
return;
}
vec3 from = uEye - vAt.xyz, way = normalize(vPos - uEye), half_ = vec3(vSize.x * 1.3, vSize.y * 0.625, vSize.x * 1.3), c = from - vec3(0.0, half_.y, 0.0);
vec3 safe = mix(way, vec3(1e-5), lessThan(abs(way), vec3(1e-5))), a = (-half_ - c) / safe, b = (half_ - c) / safe, lo = min(a, b), hi = max(a, b);
float t0 = max(0.0, max(lo.x, max(lo.y, lo.z))), t1 = min(hi.x, min(hi.y, hi.z));
if (t1 <= t0) discard;
float off = length(c), n = floor(mix(uSteps, 7.0, smoothstep(6.0, 40.0, off))), step_ = (t1 - t0) / n, t = uTime;
float s = t0 + step_ * fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
vec3 sum = vec3(0.0);
float thick = 0.0;
for (int i = 0; i < 28; i++) {
if (float(i) >= n) break;
vec3 p = from + way * s;
s += step_;
float h = p.y / vSize.y, f = inside(p, vAt.w, t);
if (f <= 0.0) continue;
float skin = smoothstep(0.0, 0.10, f) * (1.0 - 0.55 * smoothstep(0.18, 0.62, f)) * smoothstep(0.03, 0.24, h);
vec3 heat = mix(vec3(1.0, 0.13, 0.012), vec3(1.0, 0.44, 0.07), smoothstep(0.02, 0.22, f));
heat = mix(heat, vec3(1.0, 0.74, 0.30), smoothstep(0.20, 0.55, f) * (1.0 - 0.5 * h));
sum += heat * skin * step_;
sum += vec3(0.004, 0.030, 0.26) * (smoothstep(0.0, 0.12, f) * (1.0 - 0.8 * smoothstep(0.2, 0.6, f)) * smoothstep(0.13, 0.01, h) * step_);
thick += skin * step_;
}
sum *= 9.5 * uMuch;
vec3 c2 = 1.0 - exp(-sum * vec3(1.0, 0.86, 0.62));
c2 = mix(c2 * 12.92, 1.055 * pow(max(c2, vec3(0.0)), vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c2));
float hide = (1.0 - exp(-thick * 5.0)) * uMuch * mix(0.80, 0.55, uNight);
color = vec4(c2 * clamp(max(c2.r, hide), 0.0, 1.0), hide);
}
`;var k=`uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;
uniform vec3 uEye;
uniform float uGlow;
uniform float uMuch;
in vec3 aCorner;
in vec4 iAt;
in vec2 iSize;
out vec3 vPos;
flat out vec4 vAt;
flat out vec2 vSize;
out vec2 vDisc;
void main() {
vAt = iAt;
vSize = iSize;
vDisc = aCorner.xy;
vec3 p;
if (uGlow > 0.5) {
float wide = (1.0 + iSize.x * 1.9) * uMuch;
vec3 mid = iAt.xyz + vec3(0.0, iSize.y * 0.42, 0.0), to = uEye - mid;
float away = length(to), k = min(0.6, wide / away);
to /= away;
vec3  side = normalize(vec3(to.z, 0.0, -to.x) + vec3(1e-4, 0.0, 0.0)), up = cross(to, side);
p = mid + (side * aCorner.x + up * aCorner.y) * (wide * (1.0 - k)) + to * (away * k);
} else p = iAt.xyz + aCorner * vec3(iSize.x * 1.3, iSize.y * 1.25, iSize.x * 1.3);
vPos = p;
gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}
`;function A(i,e){let a=Math.sin(i*5.3+e*7)*.5+Math.sin(i*8.9+e*13)*.3+Math.sin(i*14.7+e*3)*.2,n=Math.max(0,Math.sin(i*1.7+e*5)-.72);return .94+.1*a-.42*n}var f=[{x:-430.6,z:37.3,rise:.41,r:.44,tall:.8},{x:-429.8,z:86.55,rise:.39,r:.44,tall:.8},{x:-257,z:53.94,rise:.53,r:.72,tall:.78},{x:-172.45,z:-11.6,rise:16.51,level:!0,r:.55,tall:.72},{x:-106.12,z:-43.99,rise:.38,r:.19,tall:.66},{x:-52.9,z:-70.76,rise:.45,r:.3,tall:.78}];var _=class{group=new r.Group;at;own={uTime:{value:0},uSteps:{value:16},uMuch:{value:0}};to=0;ground;spots;constructor(e,a){this.ground=e,this.at=f.map(t=>[t.x,t.level?t.rise:e(t.x,t.z)+t.rise,t.z]),this.own.uSteps.value=a;let n=new r.InstancedBufferAttribute(new Float32Array(f.flatMap((t,o)=>[...this.at[o],(o*.618034+.21)%1])),4),u=new r.InstancedBufferAttribute(new Float32Array(f.flatMap(t=>[t.r,t.tall])),2);this.spots=n;for(let t of[1,0]){let o=new r.InstancedBufferGeometry;o.setAttribute("aCorner",new r.BufferAttribute(new Float32Array(t?[-1,-1,0,1,-1,0,1,1,0,-1,1,0]:[-1,0,-1,1,0,-1,1,0,1,-1,0,1,-1,1,-1,1,1,-1,1,1,1,-1,1,1]),3)),o.setIndex(t?[0,1,2,0,2,3]:[0,4,1,1,4,5,1,5,2,2,5,6,2,6,3,3,6,7,3,7,0,0,7,4,4,7,5,5,7,6]),o.setAttribute("iAt",n),o.setAttribute("iSize",u),o.instanceCount=f.length;let s=(0,d.material)(k,M,{...this.own,uGlow:{value:t}},t?{side:r.DoubleSide}:{});s.transparent=!0,s.depthWrite=!1,s.premultipliedAlpha=!0,s.userData.noContact=!0;let c=new r.Mesh(o,s);c.frustumCulled=!1,c.renderOrder=t?6.6:6.5,this.group.add(c)}}light(e){this.to=e}tick(e,a,n,u,t){let o=this.own.uMuch,s=o.value;o.value=this.to>s?Math.min(this.to,s+a/.9):Math.max(this.to,s-a/.9),this.own.uTime.value+=e,this.group.visible=o.value>0;let c=this.own.uTime.value,x=this.at.map(l=>Math.hypot(l[0]-n,l[1]-u,l[2]-t)),C=x.map((l,h)=>h).sort((l,h)=>x[l]-x[h]);return d.shared.uFires.value.forEach((l,h)=>{let m=C[h],p=this.at[m],v=f[m],y=v.level?v.rise:this.ground(v.x,v.z)+v.rise;Math.abs(y-p[1])>.002&&(p[1]=y,this.spots.setY(m,y),this.spots.needsUpdate=!0);let T=Math.min(1,Math.max(0,(64-x[m])/14));l.set(p[0]+Math.sin(c*3.1+m)*.05,p[1]+v.tall*.55+Math.sin(c*6.7+m*2)*.03,p[2]+Math.cos(c*2.6+m)*.05,o.value*T*A(c,m)*(.34+1.3*v.r))}),o.value!==s}};export{_ as Fire};
