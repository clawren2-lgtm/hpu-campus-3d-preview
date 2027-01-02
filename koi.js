var C=Object.create;var K=Object.defineProperty;var X=Object.getOwnPropertyDescriptor;var Z=Object.getOwnPropertyNames;var _=Object.getPrototypeOf,j=Object.prototype.hasOwnProperty;var U=(i,t)=>()=>{try{return t||i((t={exports:{}}).exports,t),t.exports}catch(o){throw t=0,o}};var V=(i,t,o,h)=>{if(t&&typeof t=="object"||typeof t=="function")for(let a of Z(t))!j.call(i,a)&&a!==o&&K(i,a,{get:()=>t[a],enumerable:!(h=X(t,a))||h.enumerable});return i};var D=(i,t,o)=>(o=i!=null?C(_(i)):{},V(t||!i||!i.__esModule?K(o,"default",{value:i,enumerable:!0}):o,i));var F=U((t0,P)=>{P.exports=globalThis.hpuParts});var v=D(F(),1),q=D(F(),1);var W=`uniform float uShade;
uniform float uSeen;
in vec3 vPos;
in vec3 vNor;
in vec3 vBody;
in float vDeep;
flat in int vKind;
flat in float vSeed;
flat in float vFin;
out vec4 color;
const vec3 WHITE = vec3(0.80, 0.75, 0.66), RED = vec3(0.74, 0.100, 0.014), INK = vec3(0.022, 0.022, 0.027), GOLD = vec3(0.86, 0.47, 0.055), FIRE = vec3(0.82, 0.200, 0.018);
void main() {
vec3 toEye = normalize(uEye - vPos);
float glare = pow(1.0 - clamp(toEye.y, 0.0, 1.0), 5.0), seen = uSeen * (1.0 - glare);
if (uShade > 0.5) {
color = vec4(0.008, 0.018, 0.022, 0.34 * seen * (1.0 - uNight));
return;
}
float s = vBody.z, px = fwidth(s) * 1.2, top = smoothstep(-0.25, 0.25, vNor.y);
vec2 p = vec2(s * 5.2 + vSeed * 31.0, vBody.x * 9.0 + vSeed * 17.0);
float big = speck(p) * 0.72 + speck(p * 2.6 + 5.0) * 0.28, small = speck(p * 2.3 + 40.0) * 0.8 + speck(p * 6.0) * 0.2, e = 0.02 + px * 3.0;
float red = smoothstep(0.50 - e, 0.50 + e, big) * smoothstep(0.045, 0.06 + px, s) * smoothstep(0.83, 0.80, s), ink = smoothstep(0.70 - e, 0.70 + e, small);
vec3 c = WHITE;
if (vKind == 0) c = mix(c, RED, red * top);
else if (vKind == 1) c = mix(mix(c, RED, red * top), INK, ink * top * step(0.17, s));
else if (vKind == 2) c = mix(mix(INK, RED, red * top), WHITE, smoothstep(0.60 - e, 0.60 + e, speck(p * 1.5 + 80.0)) * (1.0 - red));
else if (vKind == 3) c = GOLD;
else if (vKind == 4) c = mix(c, RED, smoothstep(0.046, 0.040 - px * 0.5, length(vec2(vBody.x * 1.15, s - 0.105))) * top);
else c = FIRE;
if (vKind == 3 || vKind == 5) c = mix(c, c * vec3(1.05, 1.25, 1.6) + 0.02, (1.0 - top) * 0.6);
float alpha = 1.0;
if (vFin > 0.5) {
float ray = 0.5 + 0.5 * sin((vFin > 1.5 ? atan(vBody.z - 0.17, abs(vBody.x) - 0.02) * 34.0 : vBody.y * 210.0));
c = mix(vKind == 2 ? mix(INK, WHITE, 0.45) : vKind == 3 ? GOLD : vKind == 5 ? FIRE : WHITE, c, 0.25) * (0.80 + 0.25 * ray);
alpha = 0.62 + 0.16 * ray;
} else {
vec2 k = vec2(s * 46.0, vBody.x * 52.0);
float net = abs(sin(k.x + k.y)) * abs(sin(k.x - k.y));
c *= 1.0 - 0.20 * smoothstep(0.35, 0.0, net) * smoothstep(0.16, 0.21, s) * smoothstep(0.012, 0.004, px);
c = mix(c, vec3(0.006), smoothstep(0.0105 + px, 0.0085, length(vec2(s - 0.066, vBody.y - 0.010))) * step(0.02, abs(vBody.x)));
c *= 1.0 - 0.22 * smoothstep(0.006 + px, 0.0, abs(s - 0.155 - vBody.x * vBody.x * 4.0)) * (1.0 - 0.5 * top);
}
Skin k = Skin(c, normalize(vNor), 0.9, 0.0, 0.0, vFin > 0.5 ? 0.35 : 0.12, vec3(0.0));
vec3 lit = shade(k, vPos, vec3(0.0, 1.0, 0.0), toEye);
float way = vDeep / max(0.45, toEye.y);
lit *= exp(-way * vec3(1.15, 0.50, 0.42));
color = vec4(finish(lit, vPos), alpha * seen * mix(1.0, 0.50, smoothstep(0.05, 0.65, way)));
}
`;var H=`uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;
uniform vec3 uEye;
uniform vec3 uSun;
uniform vec2 uWind;
uniform float uLevel;
uniform float uShade;
in vec4 aBody;
in vec3 aNor;
in vec4 iAt;
in vec4 iMove;
in vec2 iLook;
out vec3 vPos;
out vec3 vNor;
out vec3 vBody;
out float vDeep;
flat out int vKind;
flat out float vSeed;
flat out float vFin;
void main() {
float L = iMove.w, s = aBody.z;
float wave = 6.2832 * 0.92 * s - iMove.x, big = iMove.y * (0.012 + 0.030 * s + 0.085 * s * s), back = s - 0.3;
float off = big * sin(wave) + iMove.z * back * abs(back) * 0.55;
float slope = (iMove.y * (0.030 + 0.170 * s)) * sin(wave) + big * 5.78 * cos(wave) + iMove.z * 1.1 * abs(back);
vec3 b = vec3(aBody.xy, 0.0);
if (aBody.w > 1.5) b.y += 0.28 * max(0.0, abs(b.x) - 0.04) * sin(iMove.x * 0.5 + iLook.y * 9.0 + sign(b.x) * 0.5);
float c = 1.0 / sqrt(1.0 + slope * slope), q = slope * c;
vec2 ahead = vec2(sin(iAt.w), -cos(iAt.w)), side = vec2(-ahead.y, ahead.x);
vec2 flat_ = ahead * (0.42 - s + b.x * q) + side * (off + b.x * c);
vec3 p = vec3(iAt.x + flat_.x * L, uLevel - iAt.y + (b.y - 0.08) * L, iAt.z + flat_.y * L);
vec2 n2 = side * (aNor.x * c - aNor.z * q) - ahead * (aNor.z * c + aNor.x * q);
vNor = normalize(vec3(n2.x, aNor.y, n2.y));
vBody = aBody.xyz;
vKind = int(iLook.x + 0.5);
vSeed = iLook.y;
vFin = aBody.w;
if (uShade > 0.5) {
float fall = max(0.0, p.y - (uLevel - 0.42));
p.xz -= uSun.xz / max(uSun.y, 0.35) * fall * 0.7;
p.y = uLevel - 0.42;
}
vDeep = uLevel - p.y;
p.xz += vDeep * 0.05 * sin(p.zx * 9.0 + uWind.x * vec2(1.9, 2.3));
vec3 to = uEye - p;
float down = clamp(to.y / max(length(to), 0.01), 0.0, 1.0);
p.y = uLevel - vDeep * mix(0.42, 0.75, down);
vec4 at = projectionMatrix * viewMatrix * vec4(p, 1.0);
vec3 ray = p - uEye;
float t = ray.y < -0.001 ? (uLevel - uEye.y) / ray.y : 1.0;
vec3 hit = uEye + ray * clamp(t, 0.0, 1.0);
vec3 mid = vec3(iAt.x, uLevel - iAt.y, iAt.z);
float nearer = uShade > 0.5 ? 0.010 : 0.030 + 0.030 * clamp((distance(uEye, mid) - distance(uEye, p)) / L, -0.6, 0.6) - 0.03 * clamp(iAt.y, 0.0, 0.4);
hit = mix(hit, uEye, nearer / max(distance(hit, uEye), 0.2));
vec4 top = projectionMatrix * viewMatrix * vec4(hit, 1.0);
at.z = top.z / top.w * at.w;
if (uEye.y < uLevel + 0.05) at = vec4(2.0, 2.0, 2.0, 1.0);
vPos = vec3(p.x, uLevel, p.z);
gl_Position = at;
}
`;var z=[[-180.75,308.25],[-180.87,308.96],[-180.5,309.9],[-179.75,310.6],[-178.79,310.93],[-177.5,310.7],[-176.6,310],[-175.92,308.84],[-175.37,308.41],[-174.44,308.51],[-173.23,309.13],[-172.5,309.2],[-171.84,308.79],[-171.44,308.01],[-171.54,307.18],[-172.15,306.37],[-173.6,305.69],[-174.5,304.75],[-175,303.8],[-175.89,303.4],[-176.78,303.58],[-177.4,304.3],[-177.66,305.66],[-178.34,306.96],[-178.89,307.27],[-180.32,307.85]],B=19.76,O=[-179.9,304.9],Q=3.45;function N(i,t){let o=!1,h=1/0;for(let a=0,e=z.length-1;a<z.length;e=a++){let[u,p]=z[e],[n,s]=z[a],r=n-u,c=s-p,l=Math.min(1,Math.max(0,((i-u)*r+(t-p)*c)/(r*r+c*c)));h=Math.min(h,Math.hypot(i-u-r*l,t-p-c*l)),p>t!=s>t&&i<u+(t-p)/(s-p)*r&&(o=!o)}return Math.min(o?h:-h,Math.hypot(i-O[0],t-O[1])-Q)}var k=[[0,.58],[1,.54],[5,.5],[2,.56],[3,.52],[0,.46],[4,.5],[5,.38],[0,.4],[1,.42],[3,.36],[0,.34]],R=.24,A=class{fish=[];seed=7;clock=0;constructor(){for(let[,t]of k){let o=0,h=0;do[o,h]=[-181+this.chance()*10,303+this.chance()*8];while(N(o,h)<.55);let a=this.chance()*6.283;this.fish.push({x:o,z:h,deep:.12,want:.05+this.chance()*.2,to:a,turn:0,speed:.15,push:.2,beat:this.chance()*6.283,wide:.5,next:this.chance()*2,lean:0,long:t,slow:.85+this.chance()*.3})}for(let t=0;t<90;t++)this.swim(.05,0,0,!1)}chance(){return this.seed=this.seed*16807%2147483647,this.seed/2147483647}swim(t,o,h,a){this.clock+=t,this.fish.forEach((e,u)=>{if((e.next-=t)<0){let m=this.chance();e.push=m<.42?.05:m<.9?.2+this.chance()*.16:.55,e.next=e.push>.5?.5:.9+this.chance()*2.4,this.chance()<.3&&(e.want=.04+this.chance()**1.6*.24)}let p=Math.sin(e.to),n=-Math.cos(e.to),s=.55*Math.sin(this.clock*.31*e.slow+u*2.4)+.35*Math.sin(this.clock*.83+u*5.1),r=0,c=0;if(this.fish.forEach((m,d)=>{if(u===d)return;let f=m.x-e.x,S=m.z-e.z,y=Math.hypot(f,S)||.01;y<.42?(r-=f/y*(.42-y)*5,c-=S/y*(.42-y)*5,Math.abs(e.want-m.want)<.05&&(e.want=Math.min(.28,Math.max(.04,e.want+(u<d?-.03:.03))))):y<1.7&&(r+=f/y*.05+Math.sin(m.to)*.05,c+=S/y*.05-Math.cos(m.to)*.05)}),a&&u%3!==2){let m=o-e.x,d=h-e.z,f=Math.hypot(m,d)||1;f>1.5&&(r+=m/f*.5,c+=d/f*.5)}s+=1.5*(p*c-n*r);let l=.45+e.long*.7+e.speed*1.2,x=(m,d)=>N(e.x+Math.sin(e.to+m)*d,e.z-Math.cos(e.to+m)*d),w=x(0,l),b=Math.max(0,1-Math.max(0,Math.min(w,x(0,l*.5))-R)/.45);if(b>0){let m=x(-.8,l*.8),d=x(.8,l*.8);s=s*(1-b)+(d>=m?1:-1)*b*2.6}s=Math.min(1.7,Math.max(-1.7,s)),e.turn+=(s-e.turn)*Math.min(1,t*3.2),e.to+=e.turn*t*(.35+Math.min(1,e.speed*4));let M=e.push*e.slow*(1-.55*b);e.speed+=(M-e.speed)*Math.min(1,t*(M>e.speed?1.9:.55));let g=e.x+Math.sin(e.to)*e.speed*t,E=e.z-Math.cos(e.to)*e.speed*t,L=N(e.x,e.z),I=N(g,E);I>R||I>=L?[e.x,e.z]=[g,E]:e.speed*=.9,e.deep+=(e.want-e.deep)*Math.min(1,t*.35);let T=Math.min(1,Math.max(.1,(M-e.speed)*5+e.speed*1.5+Math.abs(e.turn)*.16));e.wide+=(T-e.wide)*Math.min(1,t*3),e.beat+=t*(3+8.5*e.wide)*(.5/e.long)**.5,e.lean+=(-e.turn*.42-e.lean)*Math.min(1,t*4)})}};var G=class{group=new v.Group;shoal=new A;at=new v.InstancedBufferAttribute(new Float32Array(k.length*4),4);move=new v.InstancedBufferAttribute(new Float32Array(k.length*4),4);seen={value:0};constructor(){let t=new v.InstancedBufferGeometry,o=$();t.setAttribute("aBody",o.getAttribute("aBody")),t.setAttribute("aNor",o.getAttribute("aNor")),t.setIndex(o.index),t.setAttribute("iAt",this.at),t.setAttribute("iMove",this.move),t.setAttribute("iLook",new v.InstancedBufferAttribute(new Float32Array(k.flatMap(([a],e)=>[a,(e*.381966+.13)%1])),2)),t.instanceCount=k.length;let h={value:B};for(let a of[1,0]){let e=(0,q.material)(H,W,{uLevel:h,uShade:{value:a},uSeen:this.seen},{side:v.DoubleSide});e.transparent=!0,e.depthWrite=!a,e.userData.noContact=!0;let u=new v.Mesh(t,e);u.frustumCulled=!1,u.renderOrder=a?5.4:5.5,this.group.add(u)}this.write()}tick(t,o,h,a){let e=Math.hypot(o+176,h-B,a-307);if(this.seen.value=Math.min(1,Math.max(0,(70-e)/20)),this.group.visible=this.seen.value>0,!this.group.visible||t<=0)return!1;for(let u=Math.min(t,.2);u>0;u-=.04)this.shoal.swim(Math.min(u,.04),o,a,h-B<3&&e<7);return this.write(),!0}write(){this.shoal.fish.forEach((t,o)=>{this.at.setXYZW(o,t.x,t.deep,t.z,t.to),this.move.setXYZW(o,t.beat%125.6637,t.wide,t.lean,t.long)}),this.at.needsUpdate=this.move.needsUpdate=!0}};function $(){let i=[],t=[],o=[],a=[[0,.012,.01],[.014,.027,.022],[.045,.04,.034],[.09,.052,.048],[.15,.064,.062],[.23,.073,.074],[.33,.077,.08],[.43,.073,.077],[.53,.062,.066],[.62,.047,.052],[.7,.032,.039],[.77,.02,.031],[.815,.01,.03]];a.forEach(([n,s,r],c)=>{let l=a[Math.max(0,c-1)],x=a[Math.min(a.length-1,c+1)],w=(x[1]-l[1])/(x[0]-l[0]);for(let b=0;b<10;b++){let M=b/10*6.28319,g=Math.cos(M),E=Math.sin(M);i.push(g*s,E*r,n,0);let L=Math.hypot(g/s,E/r);t.push(g/s/L,E/r/L,-w)}});for(let n=0;n+1<a.length;n++)for(let s=0;s<10;s++){let r=n*10+s,c=n*10+(s+1)%10;o.push(r,r+10,c,c,r+10,c+10)}i.push(0,0,-.004,0),t.push(0,0,-1);for(let n=0;n<10;n++)o.push(i.length/4-1,n,(n+1)%10);let e=(n,s,r)=>{let c=i.length/4;for(let l of s)i.push(...l,n),t.push(...r);for(let l=1;l+1<s.length;l++)o.push(c,c+l,c+l+1)};for(let n of[1,-1])for(let[s,r,c,l]of[[[.79,0],[.8,.024],[.9,.066],[.985,.094]],[[.79,0],[.985,.094],[.965,.06],[.915,.018]],[[.79,0],[.915,.018],[.9,0],[.9,0]]])e(1,[s,r,c,l].map(([x,w])=>[w*.55,n*w*.84,x]),[.84,n*.55,0]);e(1,[[0,.068,.6],[0,.072,.33],[.004,.128,.37],[.008,.12,.45],[.008,.1,.55],[.006,.086,.62]],[.7,.7,0]);for(let n of[1,-1])e(2,[[n*.052,-.022,.165],[n*.125,-.03,.185],[n*.158,-.034,.225],[n*.15,-.036,.265],[n*.115,-.034,.282],[n*.062,-.026,.225]],[0,1,0]),e(2,[[n*.038,-.05,.44],[n*.088,-.06,.468],[n*.096,-.062,.5],[n*.07,-.06,.522],[n*.036,-.052,.485]],[0,1,0]);let p=new v.BufferGeometry;return p.setAttribute("aBody",new v.BufferAttribute(new Float32Array(i),4)),p.setAttribute("aNor",new v.BufferAttribute(new Float32Array(t),3)),p.setIndex(o),p}export{G as Koi};
