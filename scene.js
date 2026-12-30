var Am=Object.defineProperty;var Yi=(n,e,t)=>()=>{if(t)throw t[0];try{return n&&(e=n(n=0)),e}catch(i){throw t=[i],i}};var Tm=(n,e)=>{for(var t in e)Am(n,t,{get:e[t],enumerable:!0})};var ip,tp=Yi(()=>{ip={about:"The one place that says how map coordinates become scene coordinates. Read by pipeline/common.py and by the TypeScript code.",crs:"EPSG:6543, NAD83(2011) North Carolina, US survey feet. Heights NAVD88 (GEOID18), US survey feet.",metersPerFoot:.3048006096012192,originEastFt:1706050,originNorthFt:810190,originHeightFt:800,axes:"x is meters east of the origin, y is meters up from the origin height, z is meters south of the origin. three.js convention.",boundary:{south:35.966,north:35.9885,west:-80.0065,east:-79.9895},core:{south:35.9665,north:35.9825,west:-80.0065,east:-79.9895},lonLatShiftFt:[1.8,-2.6],lonLat:"WGS84 longitude and latitude go through EPSG:4326 to EPSG:6543 in pyproj with no datum shift, then move by lonLatShiftFt (east, north). Proof in docs/COORDINATES.md.",lonLatFormula:{about:"u = (lon - lon0) * 100, v = (lat - lat0) * 100, then x and z are the six numbers times 1, u, v, u*v, u*u, v*v. The way back uses s = x / 1000, t = z / 1000.",lon0:-79.9984,lat0:35.977,x:[-443.08228094,901.81023683,11.1588345,-.11176342,45666e-8,2164e-8],z:[-554.36450644,9.07017539,-1109.47702067,-.00112364,-.04542188,-.00215269],lon:[.004974272706,.01108701041,.0001109546243,-1238288833e-15,1245065891e-17,-1245065898e-17],lat:[-.004956066979,9019238988e-14,-.009012365779,-9803289178e-18,-5033066605e-16,-1581024486e-17]}}});var n3,we,xt,Ce,Dt,$e,At,Ar,ar=Yi(()=>{"use strict";tp();n3=ip.lonLatFormula,we=-1280,xt=384,Ce=-1920,Dt=768,$e=128,At=13,Ar=21});var Yg,St,Rt,pa,Kg,Ap,kn,Dl=Yi(()=>{"use strict";ar();Yg=512,St=Yg,Rt=St+1,pa=$e/St,Kg=(n,e)=>(n%e+Math.floor(n/e))%2,Ap=n=>n?[[St,0,0,St,St,St],[0,St,St,0,0,0]]:[[0,0,St,St,St,0],[St,St,0,0,0,St]],kn=class{x;z;y;east;south;idx;count=0;flip;table;mask;x0;z0;constructor(e,t,i,r,o,s){this.flip=Kg(t,i),this.x0=r,this.z0=o;let a=e.low.length+4,l=1024;for(;l<a*2;)l*=2;this.mask=l-1,this.table=new Int32Array(l).fill(-1),this.x=new Uint16Array(a),this.z=new Uint16Array(a),this.y=new Float32Array(a),this.east=new Int8Array(a),this.south=new Int8Array(a);let c=new Int32Array(Rt*Rt),h=new Uint8Array(Rt*Rt),u=[];[0,St,St*Rt,St*Rt+St].forEach((x,_)=>{c[x]=e.corners[_],h[x]=1,this.put(x%Rt,Math.floor(x/Rt),e.corners[_])});let d=e.moved,p=new Uint16Array(d?.which.length?Rt*Rt:0),g=0,v=0,m=0,f=new Int32Array(384*4);for(let x of Ap(this.flip)){let _=0,y=(b,A,T,L,S,w,C)=>{f[_++]=A*Rt+b,f[_++]=L*Rt+T,f[_++]=w*Rt+S,f[_++]=C};for(y(x[0],x[1],x[2],x[3],x[4],x[5],0);_;){let b=f[--_],A=f[--_],T=f[--_],L=f[--_],S=L%Rt,w=(L-S)/Rt,C=T%Rt,F=(T-C)/Rt,D=A%Rt,k=(A-D)/Rt,G=(S+C)%2===0&&(w+F)%2===0,N=G?e.marks[g>>2]>>(g&3)*2&3:0;G&&g++;let H=N>=s;if(!H&&!b&&u.push(this.find(S,w),this.find(C,F),this.find(D,k)),!N)continue;let O=(S+C)/2,J=(w+F)/2,Q=J*Rt+O;if(!h[Q]){let me=e.low[v]|e.high[v]<<8;d&&d.which[m]===v&&(p[Q]=d.east[m]<<8|d.south[m++]),v++,h[Q]=1,c[Q]=Math.floor((c[L]+c[T])/2)+(me>>1^-(me&1))}H&&!b&&this.find(O,J)<0&&this.put(O,J,c[Q],p[Q]);let oe=b||!H?1:0;y(C,F,D,k,O,J,oe),y(D,k,S,w,O,J,oe)}}this.idx=Uint32Array.from(u)}put(e,t,i,r=0){let o=t*Rt+e,s=Math.imul(o,2654435761)>>>7&this.mask;for(;this.table[s]>=0;)s=s+1&this.mask;this.table[s]=this.count,this.x[this.count]=e,this.z[this.count]=t,r&&(this.east[this.count]=(r>>8)-128,this.south[this.count]=(r&255)-128),this.y[this.count++]=i/100}find(e,t){let i=Math.imul(t*Rt+e,2654435761)>>>7&this.mask;for(;;){let r=this.table[i];if(r<0||this.x[r]===e&&this.z[r]===t)return r;i=i+1&this.mask}}placeX(e){return this.x0+this.x[e]*pa+this.east[e]/100}placeZ(e){return this.z0+this.z[e]*pa+this.south[e]/100}leaf(e,t){let i=Math.min(St,Math.max(0,(e-this.x0)/pa)),r=Math.min(St,Math.max(0,(t-this.z0)/pa)),o=this.flip?i+r>St:i>r,[s,a,l,c,h,u]=Ap(this.flip)[o?0:1];for(;;){let d=s+l,p=a+c;if((d%2||p%2?-1:this.find(d/2,p/2))<0)break;let v=d/2,m=p/2,f=(i-v)*(u-m)-(r-m)*(h-v),x=(l-v)*(u-m)-(c-m)*(h-v);f*x>=0?[s,a,l,c,h,u]=[l,c,h,u,v,m]:[s,a,l,c,h,u]=[h,u,s,a,v,m]}return[this.find(s,a),this.find(l,c),this.find(h,u)]}over([e,t,i],r,o,s){let a=this.placeX(e),l=this.placeZ(e),c=this.placeX(t)-a,h=this.placeZ(t)-l,u=this.placeX(i)-a,d=this.placeZ(i)-l,p=c*d-h*u;if(Math.abs(p)<1e-4)return NaN;let g=((r-a)*d-(o-l)*u)/p,v=(c*(o-l)-h*(r-a))/p;return g<-s||v<-s||g+v>1+s?NaN:this.y[e]+(this.y[t]-this.y[e])*g+(this.y[i]-this.y[e])*v}at(e,t){let i=Math.min(this.x0+$e,Math.max(this.x0,e)),r=Math.min(this.z0+$e,Math.max(this.z0,t)),o=this.leaf(i,r);if(o.every(c=>!this.east[c]&&!this.south[c]))return this.over(o,i,r,1/0);let a=this.over(o,i,r,1e-6);if(a===a)return a;for(let c of[.17,.35])for(let h=0;h<8;h++){let u=this.over(this.leaf(i+Math.cos(h*Math.PI/4)*c,r+Math.sin(h*Math.PI/4)*c),i,r,1e-6);if(u===u)return u}let l=o.reduce((c,h)=>Math.hypot(this.placeX(h)-i,this.placeZ(h)-r)<Math.hypot(this.placeX(c)-i,this.placeZ(c)-r)?h:c);return this.y[l]}lean(e,t,i=.8,r=this.at(e,t)){let o=(s,a)=>s*a<=0?Math.min(Math.abs(s),Math.abs(a))<.4?(s+a)/2:0:Math.abs(s-a)<.35?(s+a)/2:Math.abs(s)<Math.abs(a)?s:a;return[o((r-this.at(e-i,t))/i,(this.at(e+i,t)-r)/i),o((r-this.at(e,t-i))/i,(this.at(e,t+i)-r)/i)]}rim(e){let t=[],[i,r,o]=e<2?[this.x,this.z,e?St:0]:[this.z,this.x,e===3?St:0];for(let s=0;s<this.count;s++)r[s]===o&&t.push(s);return t.sort((s,a)=>i[s]-i[a])}}});function Il(n,e,t,i){let r=i.length/2,o=new Float32Array(r*6);for(let s=0;s<r;s++){let a=1/0,l=1/0,c=1/0,h=-1/0,u=-1/0,d=-1/0;for(let p=i[s*2],g=p+i[s*2+1];p<g;p++){let v=t[p]*e,m=n[v],f=n[v+1],x=n[v+2];m<a&&(a=m),m>h&&(h=m),f<l&&(l=f),f>u&&(u=f),x<c&&(c=x),x>d&&(d=x)}o.set([a,l,c,h,u,d],s*6)}return{at:i,box:o}}function kl(n,e,t,i=160){let r=[];for(let o=0;o<t.length;o+=i*3)r.push(o,Math.min(i*3,t.length-o));return Il(n,e,t,Uint32Array.from(r))}function Vo(n,e,t,i){let r=t.length/3,o=(f,x)=>(n[t[f*3]*e+x]+n[t[f*3+1]*e+x]+n[t[f*3+2]*e+x])/3,s=1/0,a=1/0,l=-1/0,c=-1/0;for(let f=0;f<r;f++){let x=o(f,0),_=o(f,2);x<s&&(s=x),x>l&&(l=x),_<a&&(a=_),_>c&&(c=_)}if(!r)return{at:new Uint32Array(0),box:new Float32Array(0)};let h=Math.max(1,Math.ceil((l-s)/i)),u=Math.max(1,Math.ceil((c-a)/i)),d=new Uint32Array(r),p=new Uint32Array(h*u);for(let f=0;f<r;f++){let x=Math.min(h-1,Math.floor((o(f,0)-s)/i)),_=Math.min(u-1,Math.floor((o(f,2)-a)/i));p[d[f]=_*h+(_%2?h-1-x:x)]++}let g=new Uint32Array(h*u),v=[],m=t.slice();for(let f=0,x=0;f<p.length;x+=p[f++])g[f]=x,p[f]&&v.push(x*3,p[f]*3);for(let f=0;f<r;f++)t.set(m.subarray(f*3,f*3+3),g[d[f]]++*3);return Il(n,e,t,Uint32Array.from(v))}var ma,Tp=Yi(()=>{"use strict";ma=(n,e,t,i)=>Il(n,e,t,Uint32Array.from(i.flatMap(([,r,o])=>[r,o])))});function Cr(n){let e=new DataView(n.buffer,n.byteOffset).getUint32(0,!0),t=4+e,{meta:i,entries:r}=JSON.parse(new TextDecoder().decode(n.subarray(4,t))),o={};for(let[s,a,l,c,h,u,d]of r){let p=new jg[a](c),g=p.BYTES_PER_ELEMENT,v=new Uint8Array(p.buffer),m=c/h,f=t+l;for(let x=0;x<h;x++)for(let _=0;_<g;_++){let y=f+(x*g+_)*m;for(let b=0,A=x*g+_;b<m;b++,A+=h*g)v[A]=n[y+b]}if(d)for(let x=0,_=0;x<c;x++)p[x]=_-p[x],p[x]===_&&_++;else if(u){let x=u*h;for(let _=h;_<x;_++)p[_]+=p[_-h];for(let _=x;_<c;_+=x){for(let y=_;y<_+h;y++)p[y]+=p[y-x];for(let y=_+h;y<_+x;y++)p[y]+=Zg(p[y-h],p[y-x],p[y-x-h])}}else for(let x=h;x<c;x++)p[x]+=p[x-h];o[s]=p}return{meta:i,arrays:o}}function ga(n,e,t,i,r){let o=n.length/4,s=new Uint8Array(n.length),a=new Float32Array(o),l=new Float32Array(o),c=new Uint32Array(o),h=i*r;for(let u=0;u<4;u++){let d=0;for(let p=0,g=u;p<o;p++,g+=4){let v=n[g],m=p%e;a[p]=v-t-(v>0&&v<2*t?.25:0),v>0&&v<2*t&&m>0&&m<e-1&&p>=e&&p<o-e&&(c[d++]=p)}for(let p=0;p<6;p++){for(let g=0;g<d;g++){let v=c[g],m=n[v*4+u]-t,f=(4*a[v]+2*(a[v-1]+a[v+1]+a[v-e]+a[v+e])+a[v-e-1]+a[v-e+1]+a[v+e-1]+a[v+e+1])/16;l[v]=f<m-.75?m-.75:f>m+.25?m+.25:f}for(let g=0;g<d;g++)a[c[g]]=l[c[g]]}for(let p=0,g=u;p<o;p++,g+=4)s[g]=128+Math.round(a[p]*h)}return s}var jg,Zg,Rp,va,qr,Cp,Pp,Lp,Ai,Ho,zi,Yr,Nn,xa,Nl,Up,Wo,Fp,Dp,zl,Xo=Yi(()=>{"use strict";jg={u8:Uint8Array,i8:Int8Array,u16:Uint16Array,i16:Int16Array,u32:Uint32Array},Zg=(n,e,t)=>t>=(n>e?n:e)?n<e?n:e:t<=(n<e?n:e)?n>e?n:e:n+e-t;Rp=(n,e)=>{for(let t=0;t<n.length;t++)n[t]=128+(n[t]-e)*2;return n};va=20,qr=200,Cp=1e3,Pp=1<<20,Lp=40,Ai=4,Ho=8,zi=4,Yr=520,Nn=2,xa=4,Nl=12,Up=13,Wo=40,Fp=150,Dp=63,zl=14});function Ip(n,e,t,i,r){let o=n.at.length/2,s=new Float32Array(o*18),a=new Float32Array(o*12),l=o-n.runs.length,c=new Uint32Array(Math.max(0,l)*24);for(let d=0;d<o;d++){let p=e-10+n.at[d*2]/100,g=t-10+n.at[d*2+1]/100,v=n.up[d*5]/1800*Math.PI,m=Math.cos(v),f=Math.sin(v),x=n.up[d*5+1]/100-100,_=x+n.up[d*5+2]/100-10,y=n.up[d*5+3]/100,b=_+n.up[d*5+4]/100-100,[A,T]=r.lean(p+m*y,g+f*y),L=1/Math.hypot(A,1,T);[[-.12,x,8],[.45,x,8],[.45+.02,_,8],[.45+.15,_,8],[.45+.15,_,4],[y,b,4]].forEach(([S,w,C],F)=>{s.set([p+m*S,w,g+f*S],(d*6+F)*3),a.set(C===4?[4-A*L,-T*L]:[8,0],(d*6+F)*2)})}let h=0,u=0;for(let d of n.runs){for(let p=h;p+1<h+d;p++)for(let g of[0,1,2,4]){let v=i+p*6+g,m=v+1,f=v+6,x=f+1,_=(b,A)=>s[(b-i)*3+A],y=(_(m,2)-_(v,2))*(_(f,0)-_(v,0))-(_(m,0)-_(v,0))*(_(f,2)-_(v,2))>0;c.set(y?[v,m,f,f,m,x]:[v,f,m,f,x,m],u),u+=6}h+=d}return{pos:s,nor:a,idx:c}}var kp=Yi(()=>{"use strict"});function ya(n,e,t,i,r,o,s){let a=[];for(let v=0;v<n.idx.length;v+=3){if(s&&!s.includes(n.look[n.idx[v]*3]))continue;let[m,f,x]=[n.idx[v]*2,n.idx[v+1]*2,n.idx[v+2]*2],_=n.at;Math.max(_[m],_[f],_[x])>r&&Math.min(_[m],_[f],_[x])<r+$e&&Math.max(_[m+1],_[f+1],_[x+1])>o&&Math.min(_[m+1],_[f+1],_[x+1])<o+$e&&a.push(v)}if(!a.length)return null;let l=v=>Math.min(qo-1,Math.max(0,Math.floor(v/Np))),c=Array.from({length:qo*qo},()=>[]);for(let v=0;v<i;v+=3){let[m,f,x]=[t[v]*3,t[v+1]*3,t[v+2]*3];for(let _=l(Math.min(e[m+2],e[f+2],e[x+2])-o),y=l(Math.max(e[m+2],e[f+2],e[x+2])-o-1e-4);_<=y;_++)for(let b=l(Math.min(e[m],e[f],e[x])-r),A=l(Math.max(e[m],e[f],e[x])-r-1e-4);b<=A;b++)c[_*qo+b].push(v)}let h=[],u=[],d=[],p=[],g=new Int32Array(i).fill(-1);for(let v of a){let m=[n.idx[v],n.idx[v+1],n.idx[v+2]],f=m.map(C=>[n.at[C*2],n.at[C*2+1],n.side[C*2]]),x=m[0]*3,_=n.side[m[0]*2+1],y=new Map,b=f.map(C=>C[0]),A=f.map(C=>C[1]),T=Math.min(...b),L=Math.max(...b),S=Math.min(...A),w=Math.max(...A);for(let C=l(S-o);C<=l(w-o);C++)for(let F=l(T-r);F<=l(L-r);F++)for(let D of c[C*qo+F]){if(g[D]===v)continue;g[D]=v;let k=[t[D]*3,t[D+1]*3,t[D+2]*3],[G,N,H]=[e[k[0]],e[k[0]+1],e[k[0]+2]],[O,J,Q]=[e[k[1]],e[k[1]+1],e[k[1]+2]],[oe,me,Ie]=[e[k[2]],e[k[2]+1],e[k[2]+2]];if(Math.max(G,O,oe)<=T||Math.min(G,O,oe)>=L||Math.max(H,Q,Ie)<=S||Math.min(H,Q,Ie)>=w)continue;let Ze=(O-G)*(Ie-H)-(Q-H)*(oe-G);if(Math.abs(Ze)<1e-9)continue;let Ve=f;for(let[ee,Me,fe,Ye]of[[G,H,O,Q],[O,Q,oe,Ie],[oe,Ie,G,H]]){let Pt=Math.sign(Ze)/Math.hypot(fe-ee,Ye-Me),U=Ve.map(ke=>((fe-ee)*(ke[1]-Me)-(Ye-Me)*(ke[0]-ee))*Pt),ut=[];if(Ve.forEach((ke,Ue)=>{let xe=(Ue+1)%Ve.length,ot=U[Ue],ge=U[xe];ot>-1e-5&&ut.push(ke),(ot>1e-5&&ge<-1e-5||ot<-1e-5&&ge>1e-5)&&ut.push(ke.map((Oe,Lt)=>Oe+(Ve[xe][Lt]-Oe)*ot/(ot-ge)))}),Ve=ut,Ve.length<3)break}if(Ve.length<3)continue;let K=(ee,Me)=>N+((J-N)*((ee-G)*(Ie-H)-(Me-H)*(oe-G))+(me-N)*((O-G)*(Me-H)-(Q-H)*(ee-G)))/Ze,j=Ve.map(ee=>{let Me=`${Math.round(ee[0]*500)},${Math.round(ee[1]*500)}`,fe=y.get(Me);return fe===void 0&&(y.set(Me,fe=h.length/3),h.push(ee[0],K(ee[0],ee[1]),ee[1]),u.push(n.look[x],n.look[x+1],n.look[x+2]),d.push(ee[2],_)),fe});for(let ee=1;ee+1<j.length;ee++)j[0]!==j[ee]&&j[ee]!==j[ee+1]&&j[0]!==j[ee+1]&&p.push(j[0],j[ee],j[ee+1])}}return p.length?{pos:new Float32Array(h),look:new Uint8Array(u),side:new Float32Array(d),idx:new Uint32Array(p)}:null}function zp(n,e,t,i,r,o){let s=i.length?ya(e,t,i,i.length,r,o,Jg):null;if(!s)return n;for(let l=0;l<s.look.length;l+=3)s.look[l]+=$g;if(!n)return s;let a=n.pos.length/3;return{pos:_a(n.pos,s.pos),look:_a(n.look,s.look),side:_a(n.side,s.side),idx:_a(n.idx,s.idx.map(l=>l+a))}}function _a(n,e){let t=new n.constructor(n.length+e.length);return t.set(n),t.set(e,n.length),t}var Np,qo,Jg,$g,Bp=Yi(()=>{"use strict";ar();Np=4,qo=$e/Np;Jg=[4,12],$g=128});function Op(n,e,t){let i=[],r=[],o=[],s=n.pos.length/3,a=u=>[n.pos[u*3],n.pos[u*3+1],n.pos[u*3+2],n.nor[u*2],n.nor[u*2+1]],l=Array.from({length:t.length/8},(u,d)=>{let p=Array.from({length:4},(f,x)=>[t[d*8+x*2],t[d*8+x*2+1]]),g=p.reduce((f,x,_)=>f+x[0]*p[(_+1)%4][1]-p[(_+1)%4][0]*x[1],0)<0?-1:1,v=p.map(f=>f[0]),m=p.map(f=>f[1]);return{p,turn:g,x0:Math.min(...v),x1:Math.max(...v),z0:Math.min(...m),z1:Math.max(...m)}}),c=u=>Math.abs(u.reduce((d,p,g)=>{let v=u[(g+1)%u.length];return d+p[0]*v[2]-v[0]*p[2]},0))/2;for(let u=0;u<e;u+=3){let d=[a(n.idx[u]),a(n.idx[u+1]),a(n.idx[u+2])],p=l.filter(m=>!(d.every(f=>f[0]<=m.x0)||d.every(f=>f[0]>=m.x1)||d.every(f=>f[2]<=m.z0)||d.every(f=>f[2]>=m.z1))),g=[d],v=!0;for(let m of p)g=g.flatMap(f=>{let x=[],_=f;for(let y=0;y<4&&_.length>2;y++){let[b,A]=[m.p[y],m.p[(y+1)%4]],T=_.map(w=>((A[0]-b[0])*(w[2]-b[1])-(A[1]-b[1])*(w[0]-b[0]))*m.turn),L=[],S=[];_.forEach((w,C)=>{let F=(C+1)%_.length,D=T[C],k=T[F];if(D>=0&&L.push(w),D<=0&&S.push(w),D*k<0){let G=w.map((N,H)=>N+(_[F][H]-N)*D/(D-k));L.push(G),S.push(G)}}),S.length>2&&c(S)>1e-6&&x.push(S),_=L}return _.length<3||c(_)<1e-6?[f]:(v=!1,x)});if(v){o.push(n.idx[u],n.idx[u+1],n.idx[u+2]);continue}for(let m of g){let f=s+i.length/3;for(let x of m)i.push(x[0],x[1],x[2]),r.push(x[3],x[4]);for(let x=2;x<m.length;x++)o.push(f,f+x-1,f+x)}}let h={pos:new Float32Array(n.pos.length+i.length),nor:new Float32Array(n.nor.length+r.length),idx:new Uint32Array(o.length+n.idx.length-e),count:o.length};return h.pos.set(n.pos),h.pos.set(i,n.pos.length),h.nor.set(n.nor),h.nor.set(r,n.nor.length),h.idx.set(o),h.idx.set(n.idx.subarray(e),o.length),h}var Gp=Yi(()=>{"use strict"});var Zp={};Tm(Zp,{heightFrom:()=>Bn,loadCampus:()=>Xp,loadFine:()=>jp,loadNear:()=>Kp,loadTile:()=>Yp,run:()=>cv,traffic:()=>Kr});async function Pr(n,e,t,i=!1){let r;if(e?.byteLength)r=new Uint8Array(e);else if(Bl.has(n))r=Bl.get(n);else{Kr.open++||(Kr.since=performance.now());try{let o=await fetch(n,{signal:t,...i?{priority:"low"}:{}});if(!o.ok)throw new Error(`${o.status} for ${n}`);r=new Uint8Array(await o.arrayBuffer()),Kr.bytes+=r.length,i&&Bl.set(n,r)}finally{--Kr.open||(Kr.ms+=performance.now()-Kr.since)}}return r[0]!==31||r[1]!==139?r:new Uint8Array(await new Response(new Blob([r]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer())}function Bn(n,e,t){let i=Math.min(ba-1.001,Math.max(0,(e-we)/Ho)),r=Math.min(ev-1.001,Math.max(0,(t-Ce)/Ho)),o=Math.floor(i),s=Math.floor(r),a=i-o,l=r-s,c=s*ba+o;return(n[c]*(1-a)+n[c+1]*a)*(1-l)+(n[c+ba]*(1-a)+n[c+ba+1]*a)*l}function tv(n,e,t,i){let r=n.count,o=[0,1,2,3].map(g=>n.rim(g)),s=o.reduce((g,v)=>g+v.length,0),a=new Float32Array((r+s)*3),l=new Float32Array((r+s)*2),c=new Uint32Array(n.idx.length+o.reduce((g,v)=>g+(v.length-1)*12,0));for(let g=0;g<r;g++){let v=n.placeX(g),m=n.placeZ(g),[f,x]=n.lean(v,m,.8,n.y[g]),_=1/Math.hypot(f,1,x);a[g*3]=v,a[g*3+1]=n.y[g],a[g*3+2]=m,l[g*2]=-f*_,l[g*2+1]=-x*_}c.set(n.idx);let h=r,u=n.idx.length;for(let g of o)g.forEach((v,m)=>{if(a.set([a[v*3],a[v*3+1]-4,a[v*3+2]],(h+m)*3),l[(h+m)*2]=12,!m)return;let f=g[m-1],x=v,_=h+m-1,y=h+m;c.set([f,_,x,x,_,y,f,x,_,x,y,_],u),u+=12}),h+=g.length;if(!i)return{pos:a,nor:l,idx:c};let d=Ip(i,e,t,h,n),p={pos:new Float32Array(a.length+d.pos.length),nor:new Float32Array(l.length+d.nor.length),idx:new Uint32Array(c.length+d.idx.length)};for(let g of["pos","nor","idx"])p[g].set({pos:a,nor:l,idx:c}[g]),p[g].set(d[g],{pos:a,nor:l,idx:c}[g].length);return p}function Wp(n,e,t,i,r,o,s){let a=t/r+1,l=i/r+1,c=s?2*(a+l):0,h=new Float32Array((a*l+c)*3),u=new Float32Array((a*l+c)*2),d=new Uint32Array(((a-1)*(l-1)+(c?4*(a+l-2):0))*6),p=0,g=0,v=0,m=(f,x,_)=>{let y=(o(f-r,x)-o(f+r,x))/(2*r),b=(o(f,x-r)-o(f,x+r))/(2*r),A=1/Math.hypot(y,1,b);h[p++]=f,h[p++]=o(f,x)-_,h[p++]=x,u[g++]=y*A,u[g++]=b*A};for(let f=0;f<l;f++)for(let x=0;x<a;x++)m(n+x*r,e+f*r,0);for(let f=0;f<l-1;f++)for(let x=0;x<a-1;x++){let _=f*a+x,y=_+1,b=_+a,A=b+1;Math.abs(h[_*3+1]-h[A*3+1])<Math.abs(h[y*3+1]-h[b*3+1])?d.set([_,b,A,_,A,y],v):d.set([_,b,y,y,b,A],v),v+=6}if(c){let f=a*l,x=(_,y)=>{for(let b=0;b<_;b++){let A=y(b)*3;m(h[A],h[A+2],s),u[g-2]=12}for(let b=0;b+1<_;b++){let A=y(b),T=y(b+1),L=f+b,S=L+1;d.set([A,L,T,T,L,S,A,T,L,T,S,L],v),v+=12}f+=_};x(a,_=>_),x(a,_=>(l-1)*a+_),x(l,_=>_*a),x(l,_=>_*a+a-1)}return{pos:h,nor:u,idx:d}}function iv(n,e,t){let i=Math.min(xt,Math.max(we,n)),r=Math.min(Dt,Math.max(Ce,e)),o=Math.hypot(n-i,e-r),s=Math.min(1,o/700);return t(i,r)*(1-s)+(24+9*Math.sin(n/910)*Math.cos(e/1230)+14*Math.sin(n/2700+1)*Math.sin(e/3100)*Math.min(1,o/3e3))*s}function rv(n){let e=[0,40,130,320,700,1400,2800,6e3,12e3],t=[],i=[],r=[],o=[],s=64;for(let u=we;u<xt;u+=s)o.push([u,Ce,0,-1]);for(let u=Ce;u<Dt;u+=s)o.push([xt,u,1,0]);for(let u=xt;u>we;u-=s)o.push([u,Dt,0,1]);for(let u=Dt;u>Ce;u-=s)o.push([we,u,-1,0]);let a=o.length,l=(we+xt)/2,c=(Ce+Dt)/2;for(let u of e)for(let[d,p,,]of o){let g=Math.hypot(d-l,p-c),v=d+(d-l)/g*u,m=p+(p-c)/g*u;t.push(v,iv(v,m,n),m),i.push(0,0)}for(let u=0;u+1<e.length;u++)for(let d=0;d<a;d++){let p=u*a+d,g=u*a+(d+1)%a,v=p+a,m=g+a;r.push(p,g,v,g,m,v)}let h=t.length/3;for(let u=0;u<a;u++){t.push(t[u*3],t[u*3+1]-9,t[u*3+2]),i.push(0,0);let d=(u+1)%a;r.push(u,h+u,d,d,h+u,h+d,u,d,h+u,d,h+d,h+u)}return{pos:new Float32Array(t),nor:new Float32Array(i),idx:new Uint32Array(r)}}function nv(n,e,t,i,r){for(let o=0;o<e.idx.length;o+=3){let s=e.idx[o]*4,a=e.idx[o+1]*4,l=e.idx[o+2]*4;if(e.nor[s+1]<20)continue;let c=[s,a,l].map(f=>(e.pos[f]/r+t-we)/zi),h=[s,a,l].map(f=>(e.pos[f+2]/r+i-Ce)/zi),u=Math.max(e.pos[s+1],e.pos[a+1],e.pos[l+1])/r,d=Math.sign((c[1]-c[0])*(h[2]-h[0])-(h[1]-h[0])*(c[2]-c[0])),p=Math.max(0,Math.floor(Math.min(...c))),g=Math.min(zn-1,Math.ceil(Math.max(...c))),v=Math.max(0,Math.floor(Math.min(...h))),m=Math.min(Hp-1,Math.ceil(Math.max(...h)));for(let f=v;f<=m;f++)for(let x=p;x<=g;x++){let _=!0;for(let y=0;y<3&&_;y++){let b=(y+1)%3,A=c[b]-c[y],T=h[b]-h[y];_=d*((h[y]-f)*A-(c[y]-x)*T)<=.5*Math.hypot(A,T)}_&&u>n[f*zn+x]&&(n[f*zn+x]=u)}}}function ov(n,e){let t=0;return new Map(n.map(i=>{let r=i.tiles.reduce((s,a)=>s+a[2],0),o={...Gl(e,i.first,i.corners),idx:e.idx.slice(t,t+r).map(s=>s-i.first)};return t+=r,[`${i.i},${i.j}`,{model:o,tiles:i.tiles,x:we+(i.i+.5)*Ai*$e,z:Ce+(i.j+.5)*Ai*$e}]}))}async function Xp(n,e,t){let{meta:i,arrays:r}=Cr(await Pr(n,t)),o=Float32Array.from(r.heights,f=>f/Lp);Ol={heights:o.slice(),cell:e};let s=(f,x)=>Bn(o,f,x),a=Float32Array.from({length:zn*Hp},(f,x)=>s(we+x%zn*zi,Ce+Math.floor(x/zn)*zi)),l=[],c=Ai*$e,h=ov(i.blocks,r);for(let f=0;f<Math.ceil(Ar/Ai);f++)for(let x=0;x<Math.ceil(At/Ai);x++){let _=we+(x+.5)*c,y=Ce+(f+.5)*c,b=h.get(`${x},${f}`),A=[],T=[],L=0,S=0;for(let D=f*Ai;D<Math.min(Ar,(f+1)*Ai);D++)for(let k=x*Ai;k<Math.min(At,(x+1)*Ai);k++){let G=Wp(we+k*$e,Ce+D*$e,$e,$e,e,s,4);for(let N=0;N<G.idx.length;N++)G.idx[N]+=L;T.push([D*At+k,S,G.idx.length]),L+=G.pos.length/3,S+=G.idx.length,A.push(G)}let w={pos:new Float32Array(L*3),nor:new Float32Array(L*2),idx:new Uint32Array(S)},C=0,F=0;for(let D of A)w.pos.set(D.pos,C*3),w.nor.set(D.nor,C*2),w.idx.set(D.idx,F),C+=D.pos.length/3,F+=D.idx.length;b&&nv(a,b.model,_,y,va),l.push({x:_,z:y,model:b?{...b.model,parts:ma(b.model.pos,4,b.model.idx,b.tiles)}:null,modelTiles:b?.tiles??[],ground:{...w,parts:ma(w.pos,3,w.idx,T)},groundTiles:T})}let u=r.trees,d=r.treeKinds,p=r.treeUp,g=u.length/4,v=new Float32Array(g*8);for(let f=0;f<g;f++){let x=u[f*4]/30+we,_=u[f*4+1]/24+Ce,y=Math.sin(x*12.9898+_*78.233)*43758.5453,b=y-Math.floor(y);v.set([x,s(x,_)+p[f]/20-.15,_,u[f*4+2]/100,u[f*4+3]/100,b*6.2832*7,d[f*2]+(d[f*2+1]&1)*8+(d[f*2+1]>>1)*16,b],f*8)}let m=rv(s);return{meta:i,blocks:l,apron:{...m,parts:kl(m.pos,3,m.idx,m.idx.length)},heights:o,tops:a,realTrees:g,trees:v,styles:new Float32Array(r.styles.buffer),kind:r.kind,ground:r.ground?ga(r.ground,(xt-we)/xa,Nl,1/4,Wo):null}}function sv(n){if(!n||!Ol)return[];let{heights:e,cell:t}=Ol,i=new Map,r=(o,s)=>Bn(e,o,s);for(let o=0;o<At*Ar;o++){let s=o%At,a=Math.floor(o/At),l=we+s*$e,c=Ce+a*$e,h=!1;for(let v=0;v<n.at.length&&!h;v+=2)h=n.at[v]>l-40&&n.at[v]<l+$e+40&&n.at[v+1]>c-40&&n.at[v+1]<c+$e+40;if(!h)continue;let u=Wp(l,c,$e,$e,t,r,0),d=ya(n,u.pos,u.idx,u.idx.length,l,c),p=`${Math.floor(s/Ai)},${Math.floor(a/Ai)}`;if(!d)continue;let g=i.get(p)??{parts:[],tiles:[],block:null};i.set(p,g),g.tiles.push([o,g.parts.reduce((v,m)=>v+m.idx.length,0),d.idx.length]),g.parts.push(d)}return[...i.values()].map(({parts:o,tiles:s})=>{let a=u=>o.reduce((d,p)=>d+p[u].length,0),l={pos:new Float32Array(a("pos")),look:new Uint8Array(a("look")),side:new Float32Array(a("side")),idx:new Uint32Array(a("idx"))},c=0,h=0;for(let u of o)l.pos.set(u.pos,c*3),l.look.set(u.look,c*3),l.side.set(u.side,c*2),l.idx.set(u.idx.map(d=>d+c),h),c+=u.pos.length/3,h+=u.idx.length;return{...l,tiles:s,parts:ma(l.pos,3,l.idx,s)}})}async function Yp(n,e,t,i=!0,r){let[o,s]=await Promise.all([Pr(n,void 0,r),i?Pr(n.replace("/t/","/g/"),void 0,r).catch(()=>null):null]),{arrays:a}=Cr(o),l=we+e%At*$e,c=Ce+Math.floor(e/At)*$e,h=a.idx,u=new kn({corners:Int32Array.from(a.gc,_=>_-1e5),marks:a.gm,low:a.gl,high:a.gh,...a.gs?{moved:{which:a.gs,east:a.ge,south:a.gn}}:{}},e,At,l,c,t>1?2:1),d=tv(u,l,c,a.cr?{at:a.ca,up:a.cu,runs:a.cr}:null),p=qp(a),g=a.ho,{count:v,...m}=g?Op(d,u.idx.length,Float32Array.from(g,(_,y)=>_/100+(y%2?Ce:we))):{...d,count:u.idx.length},f=m.idx.subarray(v).filter((_,y,b)=>[0,1,2].every(A=>Math.abs(m.nor[b[y-y%3+A]*2]-4)<2)),x=p&&zp(ya(p,m.pos,m.idx,v,l,c),p,m.pos,f,l,c);return{tile:e,model:h.length?{...Gl(a,0,a.pos.length/4),idx:h,parts:Vo(a.pos,4,h,Ma*qr)}:null,ground:{...m,parts:Vo(m.pos,3,m.idx,Ma)},paving:x&&{...x,parts:kl(x.pos,3,x.idx)},terrain:u,picture:s&&ga(Cr(s).arrays.ground,Yr,Up,1/16,Fp)}}async function Kp(n,e,t){let{meta:i,arrays:r}=Cr(await Pr(n,void 0,t)),o=r.idx;return{tile:e,model:{...Gl(r,0,r.pos.length/4),idx:o,parts:Vo(r.pos,4,o,Ma*qr)},signs:i.signs}}async function jp(n,e,t){let{arrays:i}=Cr(await Pr(n,void 0,t,!0)),r=i.idx,o=i.pos,s=new Float32Array(o.length),a=qr/Cp;for(let l=0;l<s.length;l++)s[l]=l%4<3?(o[l]-Pp)*a:o[l];return{tile:e,model:{pos:s,nor:i.nor,uv:i.uv,wall:i.wall,surf:i.surf,idx:r,parts:Vo(s,4,r,Ma*qr)}}}async function av(n){let{meta:e,arrays:t}=Cr(await Pr(n)),i=t.line,r=t.rise,o=t.look,s=i.length/4,a=new Float32Array(s*6),l=new Float32Array(s*2);for(let d=0;d<s;d++)a.set([i[d*4]/100+we,r[d*2]/100-100,i[d*4+1]/100+Ce,i[d*4+2]/100+we,r[d*2+1]/100-100,i[d*4+3]/100+Ce],d*6),l.set([o[d*4]/100,o[d*4+1]*65536+o[d*4+2]*256+o[d*4+3]],d*2);let c=d=>Float32Array.from(t[d]??[],(p,g)=>p/10+(g%2?Ce:we)),h=t.ironEnds,u=t.ironUp;return{fields:e.fields,hand:e.hand,dug:e.dug??0,ends:a,look:l,iron:{ends:Float32Array.from({length:h.length/4*6},(d,p)=>{let g=Math.floor(p/6),v=p%6;return v===1||v===4?u[g*2+(v>1?1:0)]/100-100:h[g*4+[0,0,1,2,0,3][v]]/100+(v===0||v===3?we:Ce)}),look:Float32Array.from(t.ironLook,(d,p)=>p%2?d:d/100)},spots:c("spots"),bare:Float32Array.from(t.bare??[],(d,p)=>d+(p%2?Ce:we)),shrubs:Float32Array.from({length:(t.shrubs?.length??0)/3*4},(d,p)=>{let g=Math.floor(p/4)*3,v=p%4,m=t.shrubs;return v===0?m[g]/10+we:v===1?m[g+1]/10+Ce:v===2?(m[g+2]>>8)/100:(m[g+2]&255)/100}),blooms:Float32Array.from({length:(t.blooms?.length??0)/4*6},(d,p)=>{let g=Math.floor(p/6)*4,v=p%6,m=t.blooms;return v===0?m[g]/20+we:v===1?m[g+1]/20+Ce:v===2?(m[g+2]>>6&63)/100:v===3?(m[g+2]&63)/100:v===4?m[g+2]>>12:m[g+3]/100}),lamps:c("lamps"),paving:sv(qp(t))}}function lv(n){let e=Cr(n).arrays,t=e.slabAt,i=t&&new Uint32Array((xt-we)/2*((Dt-Ce)/2));if(t)for(let r=0,o=e.slabs;r<t.length;r++)i[t[r]]=o[r*4]+o[r*4+1]*256+o[r*4+2]*65536+o[r*4+3]*16777216;return{slabs:i,far:ga(e.ground,(xt-we)/Nn,Nl,1/4,Wo),kinds:e.kinds&&Rp(e.kinds,Dp)}}function cv(n,e){return n.what==="fine"?jp(n.url,n.tile,e):n.what==="keep"?Pr(n.url,void 0,e,!0).then(()=>null):n.what==="campus"?Xp(n.url,n.cell,n.body):n.what==="ground"?Pr(n.url).then(lv):n.what==="marks"?av(n.url):n.what==="tile"?Yp(n.url,n.tile,n.cell,n.sharp,e):Kp(n.url,n.tile,e)}var Kr,Bl,ba,ev,zn,Hp,Gl,Ma,Ol,qp,Vl=Yi(()=>{"use strict";ar();Tp();Xo();kp();Bp();Gp();Dl();Kr={bytes:0,ms:0,open:0,since:0},Bl=new Map;ba=(xt-we)/Ho+1,ev=(Dt-Ce)/Ho+1,zn=(xt-we)/zi+1,Hp=(Dt-Ce)/zi+1;Gl=(n,e,t)=>({pos:n.pos.slice(e*4,(e+t)*4),nor:n.nor.slice(e*4,(e+t)*4),uv:n.uv.slice(e*2,(e+t)*2),wall:n.wall.slice(e*4,(e+t)*4),surf:n.surf.slice(e*4,(e+t)*4)}),Ma=32;Ol=null;qp=n=>n.paveIdx?{at:Float32Array.from(n.pavePos,(e,t)=>e/100+(t%2?Ce:we)),look:n.paveLook,side:Float32Array.from(n.paveSide,e=>e/100),idx:n.paveIdx}:null});var sc=0,Na=1,ac=2;var $o=1,lc=2,Ri=3,Jt=0,bt=1,ct=2,Bt=0,Ki=1,za=2,Ba=3,Oa=4,cc=5,ji=100,hc=101,uc=102,fc=103,dc=104,pc=200,mc=201,gc=202,vc=203,Wn=204,Xn=205,xc=206,_c=207,yc=208,bc=209,Mc=210,wc=211,Sc=212,Ec=213,Ac=214,Qo=0,es=1,ts=2,cr=3,is=4,rs=5,ns=6,os=7,ss=0,Tc=1,Rc=2,ii=0,Cc=1,Pc=2,Lc=3,Uc=4,Fc=5,Dc=6,Ic=7;var Ga=300,Ci=301,Oi=302,qn=303,Yn=304,hr=306,ur=1e3,Pi=1001,Kn=1002,nt=1003,kc=1004;var jn=1005;var pt=1006,as=1007;var It=1008;var ht=1009,ls=1010,cs=1011,Zi=1012,Zr=1013,kt=1014,Vt=1015,Gi=1016,Jr=1017,$r=1018,Ji=1020,hs=35902,us=35899,fs=1021,ds=1022,at=1023,$i=1026,Qi=1027,fr=1028,er=1029,dr=1030,Qr=1031;var en=1033,tn=33776,rn=33777,nn=33778,on=33779,Zn=35840,Jn=35841,$n=35842,Qn=35843,eo=36196,to=37492,io=37496,ro=37808,no=37809,oo=37810,so=37811,ao=37812,lo=37813,co=37814,ho=37815,uo=37816,fo=37817,po=37818,mo=37819,go=37820,vo=37821,xo=36492,_o=36494,yo=36495,bo=36283,Mo=36284,wo=36285,So=36286;var Nc=3200,zc=3201;var Bc=0,Oc=1,yi="",$t="srgb",ri="srgb-linear",Dr="linear",tt="srgb";var Ir=7680;var Va=519,Gc=512,Vc=513,Hc=514,sn=515,Wc=516,Xc=517,qc=518,Yc=519,Eo=35044,Ao=35048;var ni="300 es",Qt=2e3,kr=2001;var oi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let o=r.indexOf(t);o!==-1&&r.splice(o,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let o=0,s=r.length;o<s;o++)r[o].call(this,e);e.target=null}}};var Xt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ps=Math.PI/180,To=180/Math.PI;function si(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Xt[n&255]+Xt[n>>8&255]+Xt[n>>16&255]+Xt[n>>24&255]+"-"+Xt[e&255]+Xt[e>>8&255]+"-"+Xt[e>>16&15|64]+Xt[e>>24&255]+"-"+Xt[t&63|128]+Xt[t>>8&255]+"-"+Xt[t>>16&255]+Xt[t>>24&255]+Xt[i&255]+Xt[i>>8&255]+Xt[i>>16&255]+Xt[i>>24&255]).toLowerCase()}function Xe(n,e,t){return Math.max(e,Math.min(t,n))}function Kc(n,e){return(n%e+e)%e}function ms(n,e,t){return(1-t)*n+t*e}function bi(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function lt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var pe=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Xe(this.x,e.x,t.x),this.y=Xe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Xe(this.x,e,t),this.y=Xe(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Xe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Xe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),o=this.x-e.x,s=this.y-e.y;return this.x=o*i-s*r+e.x,this.y=o*r+s*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};var Vi=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,o,s,a){let l=i[r+0],c=i[r+1],h=i[r+2],u=i[r+3],d=o[s+0],p=o[s+1],g=o[s+2],v=o[s+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=p,e[t+2]=g,e[t+3]=v;return}if(u!==v||l!==d||c!==p||h!==g){let m=1-a,f=l*d+c*p+h*g+u*v,x=f>=0?1:-1,_=1-f*f;if(_>Number.EPSILON){let b=Math.sqrt(_),A=Math.atan2(b,f*x);m=Math.sin(m*A)/b,a=Math.sin(a*A)/b}let y=a*x;if(l=l*m+d*y,c=c*m+p*y,h=h*m+g*y,u=u*m+v*y,m===1-a){let b=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=b,c*=b,h*=b,u*=b}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,r,o,s){let a=i[r],l=i[r+1],c=i[r+2],h=i[r+3],u=o[s],d=o[s+1],p=o[s+2],g=o[s+3];return e[t]=a*g+h*u+l*p-c*d,e[t+1]=l*g+h*d+c*u-a*p,e[t+2]=c*g+h*p+a*d-l*u,e[t+3]=h*g-a*u-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,o=e._z,s=e._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(r/2),u=a(o/2),d=l(i/2),p=l(r/2),g=l(o/2);switch(s){case"XYZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"YXZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"ZXY":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"ZYX":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"YZX":this._x=d*h*u+c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u-d*p*g;break;case"XZY":this._x=d*h*u-c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],o=t[8],s=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=i+a+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(o-c)*p,this._z=(s-r)*p}else if(i>a&&i>u){let p=2*Math.sqrt(1+i-a-u);this._w=(h-l)/p,this._x=.25*p,this._y=(r+s)/p,this._z=(o+c)/p}else if(a>u){let p=2*Math.sqrt(1+a-i-u);this._w=(o-c)/p,this._x=(r+s)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-i-a);this._w=(s-r)/p,this._x=(o+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Xe(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,o=e._z,s=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+s*a+r*c-o*l,this._y=r*h+s*l+o*a-i*c,this._z=o*h+s*c+i*l-r*a,this._w=s*h-i*a-r*l-o*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,o=this._z,s=this._w,a=s*e._w+i*e._x+r*e._y+o*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=s,this._x=i,this._y=r,this._z=o,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-t;return this._w=p*s+t*this._w,this._x=p*i+t*this._x,this._y=p*r+t*this._y,this._z=p*o+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=s*u+this._w*d,this._x=i*u+this._x*d,this._y=r*u+this._y*d,this._z=o*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),o=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),o*Math.sin(t),o*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}};var P=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(jc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(jc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,o=e.elements;return this.x=o[0]*t+o[3]*i+o[6]*r,this.y=o[1]*t+o[4]*i+o[7]*r,this.z=o[2]*t+o[5]*i+o[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,o=e.elements,s=1/(o[3]*t+o[7]*i+o[11]*r+o[15]);return this.x=(o[0]*t+o[4]*i+o[8]*r+o[12])*s,this.y=(o[1]*t+o[5]*i+o[9]*r+o[13])*s,this.z=(o[2]*t+o[6]*i+o[10]*r+o[14])*s,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,o=e.x,s=e.y,a=e.z,l=e.w,c=2*(s*r-a*i),h=2*(a*t-o*r),u=2*(o*i-s*t);return this.x=t+l*c+s*u-a*h,this.y=i+l*h+a*c-o*u,this.z=r+l*u+o*h-s*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r,this.y=o[1]*t+o[5]*i+o[9]*r,this.z=o[2]*t+o[6]*i+o[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Xe(this.x,e.x,t.x),this.y=Xe(this.y,e.y,t.y),this.z=Xe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Xe(this.x,e,t),this.y=Xe(this.y,e,t),this.z=Xe(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Xe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,o=e.z,s=t.x,a=t.y,l=t.z;return this.x=r*l-o*a,this.y=o*s-i*l,this.z=i*a-r*s,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ha.copy(this).projectOnVector(e),this.sub(Ha)}reflect(e){return this.sub(Ha.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Xe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ha=new P,jc=new Vi;var Fe=class n{constructor(e,t,i,r,o,s,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,o,s,a,l,c)}set(e,t,i,r,o,s,a,l,c){let h=this.elements;return h[0]=e,h[1]=r,h[2]=a,h[3]=t,h[4]=o,h[5]=l,h[6]=i,h[7]=s,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,o=this.elements,s=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],p=i[5],g=i[8],v=r[0],m=r[3],f=r[6],x=r[1],_=r[4],y=r[7],b=r[2],A=r[5],T=r[8];return o[0]=s*v+a*x+l*b,o[3]=s*m+a*_+l*A,o[6]=s*f+a*y+l*T,o[1]=c*v+h*x+u*b,o[4]=c*m+h*_+u*A,o[7]=c*f+h*y+u*T,o[2]=d*v+p*x+g*b,o[5]=d*m+p*_+g*A,o[8]=d*f+p*y+g*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],o=e[3],s=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*s*h-t*a*c-i*o*h+i*a*l+r*o*c-r*s*l}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],o=e[3],s=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*s-a*c,d=a*l-h*o,p=c*o-s*l,g=t*u+i*d+r*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=u*v,e[1]=(r*c-h*i)*v,e[2]=(a*i-r*s)*v,e[3]=d*v,e[4]=(h*t-r*l)*v,e[5]=(r*o-a*t)*v,e[6]=p*v,e[7]=(i*l-c*t)*v,e[8]=(s*t-i*o)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,o,s,a){let l=Math.cos(o),c=Math.sin(o);return this.set(i*l,i*c,-i*(l*s+c*a)+s+e,-r*c,r*l,-r*(-c*s+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Wa.makeScale(e,t)),this}rotate(e){return this.premultiply(Wa.makeRotation(-e)),this}translate(e,t){return this.premultiply(Wa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Wa=new Fe;function gs(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function an(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Jc(){let n=an("canvas");return n.style.display="block",n}var Zc={};function pr(n){n in Zc||(Zc[n]=!0,console.warn(n))}function $c(n,e,t){return new Promise(function(i,r){function o(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(o,t);break;default:i()}}setTimeout(o,t)})}var Qc=new Fe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),eh=new Fe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Rm(){let n={enabled:!0,workingColorSpace:ri,spaces:{},convert:function(r,o,s){return this.enabled===!1||o===s||!o||!s||(this.spaces[o].transfer===tt&&(r.r=Li(r.r),r.g=Li(r.g),r.b=Li(r.b)),this.spaces[o].primaries!==this.spaces[s].primaries&&(r.applyMatrix3(this.spaces[o].toXYZ),r.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===tt&&(r.r=Nr(r.r),r.g=Nr(r.g),r.b=Nr(r.b))),r},workingToColorSpace:function(r,o){return this.convert(r,this.workingColorSpace,o)},colorSpaceToWorking:function(r,o){return this.convert(r,o,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===yi?Dr:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,o=this.workingColorSpace){return r.fromArray(this.spaces[o].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,o,s){return r.copy(this.spaces[o].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,o){return pr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,o)},toWorkingColorSpace:function(r,o){return pr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,o)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ri]:{primaries:e,whitePoint:i,transfer:Dr,toXYZ:Qc,fromXYZ:eh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:$t},outputColorSpaceConfig:{drawingBufferColorSpace:$t}},[$t]:{primaries:e,whitePoint:i,transfer:tt,toXYZ:Qc,fromXYZ:eh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:$t}}}),n}var qe=Rm();function Li(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Nr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ln,vs=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ln===void 0&&(ln=an("canvas")),ln.width=e.width,ln.height=e.height;let r=ln.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=ln}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=an("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),o=r.data;for(let s=0;s<o.length;s++)o[s]=Li(o[s]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Li(t[i]/255)*255):t[i]=Li(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}};var Cm=0,mr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Cm++}),this.uuid=si(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let o;if(Array.isArray(r)){o=[];for(let s=0,a=r.length;s<a;s++)r[s].isDataTexture?o.push(Xa(r[s].image)):o.push(Xa(r[s]))}else o=Xa(r);i.url=o}return t||(e.images[this.uuid]=i),i}};function Xa(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?vs.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Pm=0,qa=new P,Mt=class n extends oi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Pi,r=Pi,o=pt,s=It,a=at,l=ht,c=n.DEFAULT_ANISOTROPY,h=yi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Pm++}),this.uuid=si(),this.name="",this.source=new mr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=o,this.minFilter=s,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new pe(0,0),this.repeat=new pe(1,1),this.center=new pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Fe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(qa).x}get height(){return this.source.getSize(qa).y}get depth(){return this.source.getSize(qa).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ga)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ur:e.x=e.x-Math.floor(e.x);break;case Pi:e.x=e.x<0?0:1;break;case Kn:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ur:e.y=e.y-Math.floor(e.y);break;case Pi:e.y=e.y<0?0:1;break;case Kn:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Mt.DEFAULT_IMAGE=null;Mt.DEFAULT_MAPPING=Ga;Mt.DEFAULT_ANISOTROPY=1;var Je=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,o=this.w,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r+s[12]*o,this.y=s[1]*t+s[5]*i+s[9]*r+s[13]*o,this.z=s[2]*t+s[6]*i+s[10]*r+s[14]*o,this.w=s[3]*t+s[7]*i+s[11]*r+s[15]*o,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,o,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],g=l[9],v=l[2],m=l[6],f=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,y=(p+1)/2,b=(f+1)/2,A=(h+d)/4,T=(u+v)/4,L=(g+m)/4;return _>y&&_>b?_<.01?(i=0,r=.707106781,o=.707106781):(i=Math.sqrt(_),r=A/i,o=T/i):y>b?y<.01?(i=.707106781,r=0,o=.707106781):(r=Math.sqrt(y),i=A/r,o=L/r):b<.01?(i=.707106781,r=.707106781,o=0):(o=Math.sqrt(b),i=T/o,r=L/o),this.set(i,r,o,t),this}let x=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(u-v)/x,this.z=(d-h)/x,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Xe(this.x,e.x,t.x),this.y=Xe(this.y,e.y,t.y),this.z=Xe(this.z,e.z,t.z),this.w=Xe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Xe(this.x,e,t),this.y=Xe(this.y,e,t),this.z=Xe(this.z,e,t),this.w=Xe(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Xe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};var xs=class extends oi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:pt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Je(0,0,e,t),this.scissorTest=!1,this.viewport=new Je(0,0,e,t);let r={width:e,height:t,depth:i.depth},o=new Mt(r);this.textures=[];let s=i.count;for(let a=0;a<s;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:pt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new mr(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}};var vt=class extends xs{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}};var Ui=class extends Mt{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=nt,this.minFilter=nt,this.wrapR=Pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var gr=class extends vt{constructor(e=1,t=1,i=1,r={}){super(e,t,r),this.isWebGLArrayRenderTarget=!0,this.depth=i,this.texture=new Ui(null,e,t,i),this._setTextureOptions(r),this.texture.isRenderTargetTexture=!0}};var _s=class extends Mt{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=nt,this.minFilter=nt,this.wrapR=Pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Mi=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Fi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Fi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Fi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let o=i.getAttribute("position");if(t===!0&&o!==void 0&&e.isInstancedMesh!==!0)for(let s=0,a=o.count;s<a;s++)e.isMesh===!0?e.getVertexPosition(s,Fi):Fi.fromBufferAttribute(o,s),Fi.applyMatrix4(e.matrixWorld),this.expandByPoint(Fi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ys.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ys.copy(i.boundingBox)),ys.applyMatrix4(e.matrixWorld),this.union(ys)}let r=e.children;for(let o=0,s=r.length;o<s;o++)this.expandByObject(r[o],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Fi),Fi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ro),bs.subVectors(this.max,Ro),cn.subVectors(e.a,Ro),hn.subVectors(e.b,Ro),un.subVectors(e.c,Ro),vr.subVectors(hn,cn),xr.subVectors(un,hn),zr.subVectors(cn,un);let t=[0,-vr.z,vr.y,0,-xr.z,xr.y,0,-zr.z,zr.y,vr.z,0,-vr.x,xr.z,0,-xr.x,zr.z,0,-zr.x,-vr.y,vr.x,0,-xr.y,xr.x,0,-zr.y,zr.x,0];return!Ya(t,cn,hn,un,bs)||(t=[1,0,0,0,1,0,0,0,1],!Ya(t,cn,hn,un,bs))?!1:(Ms.crossVectors(vr,xr),t=[Ms.x,Ms.y,Ms.z],Ya(t,cn,hn,un,bs))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Fi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Fi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(tr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),tr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),tr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),tr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),tr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),tr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),tr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),tr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(tr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},tr=[new P,new P,new P,new P,new P,new P,new P,new P],Fi=new P,ys=new Mi,cn=new P,hn=new P,un=new P,vr=new P,xr=new P,zr=new P,Ro=new P,bs=new P,Ms=new P,Br=new P;function Ya(n,e,t,i,r){for(let o=0,s=n.length-3;o<=s;o+=3){Br.fromArray(n,o);let a=r.x*Math.abs(Br.x)+r.y*Math.abs(Br.y)+r.z*Math.abs(Br.z),l=e.dot(Br),c=t.dot(Br),h=i.dot(Br);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Lm=new Mi,Co=new P,Ka=new P,fi=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Lm.setFromPoints(e).getCenter(i);let r=0;for(let o=0,s=e.length;o<s;o++)r=Math.max(r,i.distanceToSquared(e[o]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Co.subVectors(e,this.center);let t=Co.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Co,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ka.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Co.copy(e.center).add(Ka)),this.expandByPoint(Co.copy(e.center).sub(Ka))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}};var ir=new P,ja=new P,ws=new P,_r=new P,Za=new P,Ss=new P,Ja=new P,Es=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ir)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ir.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ir.copy(this.origin).addScaledVector(this.direction,t),ir.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){ja.copy(e).add(t).multiplyScalar(.5),ws.copy(t).sub(e).normalize(),_r.copy(this.origin).sub(ja);let o=e.distanceTo(t)*.5,s=-this.direction.dot(ws),a=_r.dot(this.direction),l=-_r.dot(ws),c=_r.lengthSq(),h=Math.abs(1-s*s),u,d,p,g;if(h>0)if(u=s*l-a,d=s*a-l,g=o*h,u>=0)if(d>=-g)if(d<=g){let v=1/h;u*=v,d*=v,p=u*(u+s*d+2*a)+d*(s*u+d+2*l)+c}else d=o,u=Math.max(0,-(s*d+a)),p=-u*u+d*(d+2*l)+c;else d=-o,u=Math.max(0,-(s*d+a)),p=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-s*o+a)),d=u>0?-o:Math.min(Math.max(-o,-l),o),p=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-o,-l),o),p=d*(d+2*l)+c):(u=Math.max(0,-(s*o+a)),d=u>0?o:Math.min(Math.max(-o,-l),o),p=-u*u+d*(d+2*l)+c);else d=s>0?-o:o,u=Math.max(0,-(s*d+a)),p=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(ja).addScaledVector(ws,d),p}intersectSphere(e,t){ir.subVectors(e.center,this.origin);let i=ir.dot(this.direction),r=ir.dot(ir)-i*i,o=e.radius*e.radius;if(r>o)return null;let s=Math.sqrt(o-r),a=i-s,l=i+s;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,o,s,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),h>=0?(o=(e.min.y-d.y)*h,s=(e.max.y-d.y)*h):(o=(e.max.y-d.y)*h,s=(e.min.y-d.y)*h),i>s||o>r||((o>i||isNaN(i))&&(i=o),(s<r||isNaN(r))&&(r=s),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,ir)!==null}intersectTriangle(e,t,i,r,o){Za.subVectors(t,e),Ss.subVectors(i,e),Ja.crossVectors(Za,Ss);let s=this.direction.dot(Ja),a;if(s>0){if(r)return null;a=1}else if(s<0)a=-1,s=-s;else return null;_r.subVectors(this.origin,e);let l=a*this.direction.dot(Ss.crossVectors(_r,Ss));if(l<0)return null;let c=a*this.direction.dot(Za.cross(_r));if(c<0||l+c>s)return null;let h=-a*_r.dot(Ja);return h<0?null:this.at(h/s,o)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}};var Ke=class n{constructor(e,t,i,r,o,s,a,l,c,h,u,d,p,g,v,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,o,s,a,l,c,h,u,d,p,g,v,m)}set(e,t,i,r,o,s,a,l,c,h,u,d,p,g,v,m){let f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=r,f[1]=o,f[5]=s,f[9]=a,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=g,f[11]=v,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/fn.setFromMatrixColumn(e,0).length(),o=1/fn.setFromMatrixColumn(e,1).length(),s=1/fn.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*o,t[5]=i[5]*o,t[6]=i[6]*o,t[7]=0,t[8]=i[8]*s,t[9]=i[9]*s,t[10]=i[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,o=e.z,s=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),h=Math.cos(o),u=Math.sin(o);if(e.order==="XYZ"){let d=s*h,p=s*u,g=a*h,v=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+g*c,t[5]=d-v*c,t[9]=-a*l,t[2]=v-d*c,t[6]=g+p*c,t[10]=s*l}else if(e.order==="YXZ"){let d=l*h,p=l*u,g=c*h,v=c*u;t[0]=d+v*a,t[4]=g*a-p,t[8]=s*c,t[1]=s*u,t[5]=s*h,t[9]=-a,t[2]=p*a-g,t[6]=v+d*a,t[10]=s*l}else if(e.order==="ZXY"){let d=l*h,p=l*u,g=c*h,v=c*u;t[0]=d-v*a,t[4]=-s*u,t[8]=g+p*a,t[1]=p+g*a,t[5]=s*h,t[9]=v-d*a,t[2]=-s*c,t[6]=a,t[10]=s*l}else if(e.order==="ZYX"){let d=s*h,p=s*u,g=a*h,v=a*u;t[0]=l*h,t[4]=g*c-p,t[8]=d*c+v,t[1]=l*u,t[5]=v*c+d,t[9]=p*c-g,t[2]=-c,t[6]=a*l,t[10]=s*l}else if(e.order==="YZX"){let d=s*l,p=s*c,g=a*l,v=a*c;t[0]=l*h,t[4]=v-d*u,t[8]=g*u+p,t[1]=u,t[5]=s*h,t[9]=-a*h,t[2]=-c*h,t[6]=p*u+g,t[10]=d-v*u}else if(e.order==="XZY"){let d=s*l,p=s*c,g=a*l,v=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+v,t[5]=s*h,t[9]=p*u-g,t[2]=g*u-p,t[6]=a*h,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Um,e,Fm)}lookAt(e,t,i){let r=this.elements;return di.subVectors(e,t),di.lengthSq()===0&&(di.z=1),di.normalize(),yr.crossVectors(i,di),yr.lengthSq()===0&&(Math.abs(i.z)===1?di.x+=1e-4:di.z+=1e-4,di.normalize(),yr.crossVectors(i,di)),yr.normalize(),As.crossVectors(di,yr),r[0]=yr.x,r[4]=As.x,r[8]=di.x,r[1]=yr.y,r[5]=As.y,r[9]=di.y,r[2]=yr.z,r[6]=As.z,r[10]=di.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,o=this.elements,s=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],p=i[13],g=i[2],v=i[6],m=i[10],f=i[14],x=i[3],_=i[7],y=i[11],b=i[15],A=r[0],T=r[4],L=r[8],S=r[12],w=r[1],C=r[5],F=r[9],D=r[13],k=r[2],G=r[6],N=r[10],H=r[14],O=r[3],J=r[7],Q=r[11],oe=r[15];return o[0]=s*A+a*w+l*k+c*O,o[4]=s*T+a*C+l*G+c*J,o[8]=s*L+a*F+l*N+c*Q,o[12]=s*S+a*D+l*H+c*oe,o[1]=h*A+u*w+d*k+p*O,o[5]=h*T+u*C+d*G+p*J,o[9]=h*L+u*F+d*N+p*Q,o[13]=h*S+u*D+d*H+p*oe,o[2]=g*A+v*w+m*k+f*O,o[6]=g*T+v*C+m*G+f*J,o[10]=g*L+v*F+m*N+f*Q,o[14]=g*S+v*D+m*H+f*oe,o[3]=x*A+_*w+y*k+b*O,o[7]=x*T+_*C+y*G+b*J,o[11]=x*L+_*F+y*N+b*Q,o[15]=x*S+_*D+y*H+b*oe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],o=e[12],s=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],p=e[14],g=e[3],v=e[7],m=e[11],f=e[15];return g*(+o*l*u-r*c*u-o*a*d+i*c*d+r*a*p-i*l*p)+v*(+t*l*p-t*c*d+o*s*d-r*s*p+r*c*h-o*l*h)+m*(+t*c*u-t*a*p-o*s*u+i*s*p+o*a*h-i*c*h)+f*(-r*a*h-t*l*u+t*a*d+r*s*u-i*s*d+i*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],o=e[3],s=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],p=e[11],g=e[12],v=e[13],m=e[14],f=e[15],x=u*m*c-v*d*c+v*l*p-a*m*p-u*l*f+a*d*f,_=g*d*c-h*m*c-g*l*p+s*m*p+h*l*f-s*d*f,y=h*v*c-g*u*c+g*a*p-s*v*p-h*a*f+s*u*f,b=g*u*l-h*v*l-g*a*d+s*v*d+h*a*m-s*u*m,A=t*x+i*_+r*y+o*b;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/A;return e[0]=x*T,e[1]=(v*d*o-u*m*o-v*r*p+i*m*p+u*r*f-i*d*f)*T,e[2]=(a*m*o-v*l*o+v*r*c-i*m*c-a*r*f+i*l*f)*T,e[3]=(u*l*o-a*d*o-u*r*c+i*d*c+a*r*p-i*l*p)*T,e[4]=_*T,e[5]=(h*m*o-g*d*o+g*r*p-t*m*p-h*r*f+t*d*f)*T,e[6]=(g*l*o-s*m*o-g*r*c+t*m*c+s*r*f-t*l*f)*T,e[7]=(s*d*o-h*l*o+h*r*c-t*d*c-s*r*p+t*l*p)*T,e[8]=y*T,e[9]=(g*u*o-h*v*o-g*i*p+t*v*p+h*i*f-t*u*f)*T,e[10]=(s*v*o-g*a*o+g*i*c-t*v*c-s*i*f+t*a*f)*T,e[11]=(h*a*o-s*u*o-h*i*c+t*u*c+s*i*p-t*a*p)*T,e[12]=b*T,e[13]=(h*v*r-g*u*r+g*i*d-t*v*d-h*i*m+t*u*m)*T,e[14]=(g*a*r-s*v*r-g*i*l+t*v*l+s*i*m-t*a*m)*T,e[15]=(s*u*r-h*a*r+h*i*l-t*u*l-s*i*d+t*a*d)*T,this}scale(e){let t=this.elements,i=e.x,r=e.y,o=e.z;return t[0]*=i,t[4]*=r,t[8]*=o,t[1]*=i,t[5]*=r,t[9]*=o,t[2]*=i,t[6]*=r,t[10]*=o,t[3]*=i,t[7]*=r,t[11]*=o,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),o=1-i,s=e.x,a=e.y,l=e.z,c=o*s,h=o*a;return this.set(c*s+i,c*a-r*l,c*l+r*a,0,c*a+r*l,h*a+i,h*l-r*s,0,c*l-r*a,h*l+r*s,o*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,o,s){return this.set(1,i,o,0,e,1,s,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,o=t._x,s=t._y,a=t._z,l=t._w,c=o+o,h=s+s,u=a+a,d=o*c,p=o*h,g=o*u,v=s*h,m=s*u,f=a*u,x=l*c,_=l*h,y=l*u,b=i.x,A=i.y,T=i.z;return r[0]=(1-(v+f))*b,r[1]=(p+y)*b,r[2]=(g-_)*b,r[3]=0,r[4]=(p-y)*A,r[5]=(1-(d+f))*A,r[6]=(m+x)*A,r[7]=0,r[8]=(g+_)*T,r[9]=(m-x)*T,r[10]=(1-(d+v))*T,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,o=fn.set(r[0],r[1],r[2]).length(),s=fn.set(r[4],r[5],r[6]).length(),a=fn.set(r[8],r[9],r[10]).length();this.determinant()<0&&(o=-o),e.x=r[12],e.y=r[13],e.z=r[14],Di.copy(this);let c=1/o,h=1/s,u=1/a;return Di.elements[0]*=c,Di.elements[1]*=c,Di.elements[2]*=c,Di.elements[4]*=h,Di.elements[5]*=h,Di.elements[6]*=h,Di.elements[8]*=u,Di.elements[9]*=u,Di.elements[10]*=u,t.setFromRotationMatrix(Di),i.x=o,i.y=s,i.z=a,this}makePerspective(e,t,i,r,o,s,a=Qt,l=!1){let c=this.elements,h=2*o/(t-e),u=2*o/(i-r),d=(t+e)/(t-e),p=(i+r)/(i-r),g,v;if(l)g=o/(s-o),v=s*o/(s-o);else if(a===Qt)g=-(s+o)/(s-o),v=-2*s*o/(s-o);else if(a===kr)g=-s/(s-o),v=-s*o/(s-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,o,s,a=Qt,l=!1){let c=this.elements,h=2/(t-e),u=2/(i-r),d=-(t+e)/(t-e),p=-(i+r)/(i-r),g,v;if(l)g=1/(s-o),v=s/(s-o);else if(a===Qt)g=-2/(s-o),v=-(s+o)/(s-o);else if(a===kr)g=-1/(s-o),v=-o/(s-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},fn=new P,Di=new Ke,Um=new P(0,0,0),Fm=new P(1,1,1),yr=new P,As=new P,di=new P;var th=new Ke,ih=new Vi,ai=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,o=r[0],s=r[4],a=r[8],l=r[1],c=r[5],h=r[9],u=r[2],d=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(Xe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-s,o)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Xe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,o),this._z=0);break;case"ZXY":this._x=Math.asin(Xe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-Xe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin(Xe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,o)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Xe(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return th.makeRotationFromQuaternion(e),this.setFromRotationMatrix(th,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ih.setFromEuler(this),this.setFromQuaternion(ih,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ai.DEFAULT_ORDER="XYZ";var dn=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}};var Dm=0,rh=new P,pn=new Vi,rr=new Ke,Ts=new P,Po=new P,Im=new P,km=new Vi,nh=new P(1,0,0),oh=new P(0,1,0),sh=new P(0,0,1),ah={type:"added"},Nm={type:"removed"},mn={type:"childadded",child:null},$a={type:"childremoved",child:null},Ht=class n extends oi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Dm++}),this.uuid=si(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new P,t=new ai,i=new Vi,r=new P(1,1,1);function o(){i.setFromEuler(t,!1)}function s(){t.setFromQuaternion(i,void 0,!1)}t._onChange(o),i._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ke},normalMatrix:{value:new Fe}}),this.matrix=new Ke,this.matrixWorld=new Ke,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new dn,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return pn.setFromAxisAngle(e,t),this.quaternion.multiply(pn),this}rotateOnWorldAxis(e,t){return pn.setFromAxisAngle(e,t),this.quaternion.premultiply(pn),this}rotateX(e){return this.rotateOnAxis(nh,e)}rotateY(e){return this.rotateOnAxis(oh,e)}rotateZ(e){return this.rotateOnAxis(sh,e)}translateOnAxis(e,t){return rh.copy(e).applyQuaternion(this.quaternion),this.position.add(rh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(nh,e)}translateY(e){return this.translateOnAxis(oh,e)}translateZ(e){return this.translateOnAxis(sh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(rr.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ts.copy(e):Ts.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Po.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?rr.lookAt(Po,Ts,this.up):rr.lookAt(Ts,Po,this.up),this.quaternion.setFromRotationMatrix(rr),r&&(rr.extractRotation(r.matrixWorld),pn.setFromRotationMatrix(rr),this.quaternion.premultiply(pn.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ah),mn.child=e,this.dispatchEvent(mn),mn.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Nm),$a.child=e,this.dispatchEvent($a),$a.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),rr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),rr.multiply(e.parent.matrixWorld)),e.applyMatrix4(rr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ah),mn.child=e,this.dispatchEvent(mn),mn.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let s=this.children[i].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let o=0,s=r.length;o<s;o++)r[o].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Po,e,Im),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Po,km,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let o=0,s=r.length;o<s;o++)r[o].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function o(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=o(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];o(e.shapes,u)}else o(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(o(e.materials,this.material[l]));r.material=a}else r.material=o(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(o(e.animations,l))}}if(t){let a=s(e.geometries),l=s(e.materials),c=s(e.textures),h=s(e.images),u=s(e.shapes),d=s(e.skeletons),p=s(e.animations),g=s(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=r,i;function s(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};Ht.DEFAULT_UP=new P(0,1,0);Ht.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ht.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ii=new P,nr=new P,Qa=new P,or=new P,gn=new P,vn=new P,lh=new P,el=new P,tl=new P,il=new P,rl=new Je,nl=new Je,ol=new Je,br=class n{constructor(e=new P,t=new P,i=new P){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Ii.subVectors(e,t),r.cross(Ii);let o=r.lengthSq();return o>0?r.multiplyScalar(1/Math.sqrt(o)):r.set(0,0,0)}static getBarycoord(e,t,i,r,o){Ii.subVectors(r,t),nr.subVectors(i,t),Qa.subVectors(e,t);let s=Ii.dot(Ii),a=Ii.dot(nr),l=Ii.dot(Qa),c=nr.dot(nr),h=nr.dot(Qa),u=s*c-a*a;if(u===0)return o.set(0,0,0),null;let d=1/u,p=(c*l-a*h)*d,g=(s*h-a*l)*d;return o.set(1-p-g,g,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,or)===null?!1:or.x>=0&&or.y>=0&&or.x+or.y<=1}static getInterpolation(e,t,i,r,o,s,a,l){return this.getBarycoord(e,t,i,r,or)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,or.x),l.addScaledVector(s,or.y),l.addScaledVector(a,or.z),l)}static getInterpolatedAttribute(e,t,i,r,o,s){return rl.setScalar(0),nl.setScalar(0),ol.setScalar(0),rl.fromBufferAttribute(e,t),nl.fromBufferAttribute(e,i),ol.fromBufferAttribute(e,r),s.setScalar(0),s.addScaledVector(rl,o.x),s.addScaledVector(nl,o.y),s.addScaledVector(ol,o.z),s}static isFrontFacing(e,t,i,r){return Ii.subVectors(i,t),nr.subVectors(e,t),Ii.cross(nr).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ii.subVectors(this.c,this.b),nr.subVectors(this.a,this.b),Ii.cross(nr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,o){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,o)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,o=this.c,s,a;gn.subVectors(r,i),vn.subVectors(o,i),el.subVectors(e,i);let l=gn.dot(el),c=vn.dot(el);if(l<=0&&c<=0)return t.copy(i);tl.subVectors(e,r);let h=gn.dot(tl),u=vn.dot(tl);if(h>=0&&u<=h)return t.copy(r);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return s=l/(l-h),t.copy(i).addScaledVector(gn,s);il.subVectors(e,o);let p=gn.dot(il),g=vn.dot(il);if(g>=0&&p<=g)return t.copy(o);let v=p*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(i).addScaledVector(vn,a);let m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return lh.subVectors(o,r),a=(u-h)/(u-h+(p-g)),t.copy(r).addScaledVector(lh,a);let f=1/(m+v+d);return s=v*f,a=d*f,t.copy(i).addScaledVector(gn,s).addScaledVector(vn,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}};var ch={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Mr={h:0,s:0,l:0},Rs={h:0,s:0,l:0};function sl(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Be=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=$t){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,qe.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=qe.workingColorSpace){return this.r=e,this.g=t,this.b=i,qe.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=qe.workingColorSpace){if(e=Kc(e,1),t=Xe(t,0,1),i=Xe(i,0,1),t===0)this.r=this.g=this.b=i;else{let o=i<=.5?i*(1+t):i+t-i*t,s=2*i-o;this.r=sl(s,o,e+1/3),this.g=sl(s,o,e),this.b=sl(s,o,e-1/3)}return qe.colorSpaceToWorking(this,r),this}setStyle(e,t=$t){function i(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let o,s=r[1],a=r[2];switch(s){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,t);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,t);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let o=r[1],s=o.length;if(s===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(o,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=$t){let i=ch[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Li(e.r),this.g=Li(e.g),this.b=Li(e.b),this}copyLinearToSRGB(e){return this.r=Nr(e.r),this.g=Nr(e.g),this.b=Nr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=$t){return qe.workingToColorSpace(qt.copy(this),e),Math.round(Xe(qt.r*255,0,255))*65536+Math.round(Xe(qt.g*255,0,255))*256+Math.round(Xe(qt.b*255,0,255))}getHexString(e=$t){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=qe.workingColorSpace){qe.workingToColorSpace(qt.copy(this),t);let i=qt.r,r=qt.g,o=qt.b,s=Math.max(i,r,o),a=Math.min(i,r,o),l,c,h=(a+s)/2;if(a===s)l=0,c=0;else{let u=s-a;switch(c=h<=.5?u/(s+a):u/(2-s-a),s){case i:l=(r-o)/u+(r<o?6:0);break;case r:l=(o-i)/u+2;break;case o:l=(i-r)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=qe.workingColorSpace){return qe.workingToColorSpace(qt.copy(this),t),e.r=qt.r,e.g=qt.g,e.b=qt.b,e}getStyle(e=$t){qe.workingToColorSpace(qt.copy(this),e);let t=qt.r,i=qt.g,r=qt.b;return e!==$t?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Mr),this.setHSL(Mr.h+e,Mr.s+t,Mr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Mr),e.getHSL(Rs);let i=ms(Mr.h,Rs.h,t),r=ms(Mr.s,Rs.s,t),o=ms(Mr.l,Rs.l,t);return this.setHSL(i,r,o),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,o=e.elements;return this.r=o[0]*t+o[3]*i+o[6]*r,this.g=o[1]*t+o[4]*i+o[7]*r,this.b=o[2]*t+o[5]*i+o[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},qt=new Be;Be.NAMES=ch;var zm=0,Hi=class extends oi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zm++}),this.uuid=si(),this.name="",this.type="Material",this.blending=Ki,this.side=Jt,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wn,this.blendDst=Xn,this.blendEquation=ji,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Be(0,0,0),this.blendAlpha=0,this.depthFunc=cr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Va,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ir,this.stencilZFail=Ir,this.stencilZPass=Ir,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ki&&(i.blending=this.blending),this.side!==Jt&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Wn&&(i.blendSrc=this.blendSrc),this.blendDst!==Xn&&(i.blendDst=this.blendDst),this.blendEquation!==ji&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==cr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Va&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ir&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ir&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ir&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(o){let s=[];for(let a in o){let l=o[a];delete l.metadata,s.push(l)}return s}if(t){let o=r(e.textures),s=r(e.images);o.length>0&&(i.textures=o),s.length>0&&(i.images=s)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let o=0;o!==r;++o)i[o]=t[o].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var xn=class extends Hi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ai,this.combine=ss,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Ut=new P,Cs=new pe,Bm=0,ye=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Bm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Eo,this.updateRanges=[],this.gpuType=Vt,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,o=this.itemSize;r<o;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Cs.fromBufferAttribute(this,t),Cs.applyMatrix3(e),this.setXY(t,Cs.x,Cs.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix3(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix4(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.applyNormalMatrix(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.transformDirection(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=bi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=lt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=bi(t,this.array)),t}setX(e,t){return this.normalized&&(t=lt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=bi(t,this.array)),t}setY(e,t){return this.normalized&&(t=lt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=bi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=lt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=bi(t,this.array)),t}setW(e,t){return this.normalized&&(t=lt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=lt(t,this.array),i=lt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=lt(t,this.array),i=lt(i,this.array),r=lt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,o){return e*=this.itemSize,this.normalized&&(t=lt(t,this.array),i=lt(i,this.array),r=lt(r,this.array),o=lt(o,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=o,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Eo&&(e.usage=this.usage),e}};var _n=class extends ye{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var yn=class extends ye{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Yt=class extends ye{constructor(e,t,i){super(new Float32Array(e),t,i)}};var Om=0,wi=new Ke,al=new Ht,bn=new P,pi=new Mi,Lo=new Mi,Ot=new P,it=class n extends oi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Om++}),this.uuid=si(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(gs(e)?yn:_n)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let o=new Fe().getNormalMatrix(e);i.applyNormalMatrix(o),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return wi.makeRotationFromQuaternion(e),this.applyMatrix4(wi),this}rotateX(e){return wi.makeRotationX(e),this.applyMatrix4(wi),this}rotateY(e){return wi.makeRotationY(e),this.applyMatrix4(wi),this}rotateZ(e){return wi.makeRotationZ(e),this.applyMatrix4(wi),this}translate(e,t,i){return wi.makeTranslation(e,t,i),this.applyMatrix4(wi),this}scale(e,t,i){return wi.makeScale(e,t,i),this.applyMatrix4(wi),this}lookAt(e){return al.lookAt(e),al.updateMatrix(),this.applyMatrix4(al.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(bn).negate(),this.translate(bn.x,bn.y,bn.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,o=e.length;r<o;r++){let s=e[r];i.push(s.x,s.y,s.z||0)}this.setAttribute("position",new Yt(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let o=e[r];t.setXYZ(r,o.x,o.y,o.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Mi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let o=t[i];pi.setFromBufferAttribute(o),this.morphTargetsRelative?(Ot.addVectors(this.boundingBox.min,pi.min),this.boundingBox.expandByPoint(Ot),Ot.addVectors(this.boundingBox.max,pi.max),this.boundingBox.expandByPoint(Ot)):(this.boundingBox.expandByPoint(pi.min),this.boundingBox.expandByPoint(pi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){let i=this.boundingSphere.center;if(pi.setFromBufferAttribute(e),t)for(let o=0,s=t.length;o<s;o++){let a=t[o];Lo.setFromBufferAttribute(a),this.morphTargetsRelative?(Ot.addVectors(pi.min,Lo.min),pi.expandByPoint(Ot),Ot.addVectors(pi.max,Lo.max),pi.expandByPoint(Ot)):(pi.expandByPoint(Lo.min),pi.expandByPoint(Lo.max))}pi.getCenter(i);let r=0;for(let o=0,s=e.count;o<s;o++)Ot.fromBufferAttribute(e,o),r=Math.max(r,i.distanceToSquared(Ot));if(t)for(let o=0,s=t.length;o<s;o++){let a=t[o],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ot.fromBufferAttribute(a,c),l&&(bn.fromBufferAttribute(e,c),Ot.add(bn)),r=Math.max(r,i.distanceToSquared(Ot))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,o=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ye(new Float32Array(4*i.count),4));let s=this.getAttribute("tangent"),a=[],l=[];for(let L=0;L<i.count;L++)a[L]=new P,l[L]=new P;let c=new P,h=new P,u=new P,d=new pe,p=new pe,g=new pe,v=new P,m=new P;function f(L,S,w){c.fromBufferAttribute(i,L),h.fromBufferAttribute(i,S),u.fromBufferAttribute(i,w),d.fromBufferAttribute(o,L),p.fromBufferAttribute(o,S),g.fromBufferAttribute(o,w),h.sub(c),u.sub(c),p.sub(d),g.sub(d);let C=1/(p.x*g.y-g.x*p.y);isFinite(C)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(C),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(C),a[L].add(v),a[S].add(v),a[w].add(v),l[L].add(m),l[S].add(m),l[w].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let L=0,S=x.length;L<S;++L){let w=x[L],C=w.start,F=w.count;for(let D=C,k=C+F;D<k;D+=3)f(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let _=new P,y=new P,b=new P,A=new P;function T(L){b.fromBufferAttribute(r,L),A.copy(b);let S=a[L];_.copy(S),_.sub(b.multiplyScalar(b.dot(S))).normalize(),y.crossVectors(A,S);let C=y.dot(l[L])<0?-1:1;s.setXYZW(L,_.x,_.y,_.z,C)}for(let L=0,S=x.length;L<S;++L){let w=x[L],C=w.start,F=w.count;for(let D=C,k=C+F;D<k;D+=3)T(e.getX(D+0)),T(e.getX(D+1)),T(e.getX(D+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ye(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let r=new P,o=new P,s=new P,a=new P,l=new P,c=new P,h=new P,u=new P;if(e)for(let d=0,p=e.count;d<p;d+=3){let g=e.getX(d+0),v=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,g),o.fromBufferAttribute(t,v),s.fromBufferAttribute(t,m),h.subVectors(s,o),u.subVectors(r,o),h.cross(u),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)r.fromBufferAttribute(t,d+0),o.fromBufferAttribute(t,d+1),s.fromBufferAttribute(t,d+2),h.subVectors(s,o),u.subVectors(r,o),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Ot.fromBufferAttribute(e,t),Ot.normalize(),e.setXYZ(t,Ot.x,Ot.y,Ot.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),p=0,g=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?p=l[v]*a.data.stride+a.offset:p=l[v]*h;for(let f=0;f<h;f++)d[g++]=c[p++]}return new ye(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=e(l,i);t.setAttribute(a,c)}let o=this.morphAttributes;for(let a in o){let l=[],c=o[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],p=e(d,i);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let a=0,l=s.length;a<l;a++){let c=s[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},o=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(r[l]=h,o=!0)}o&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(t))}let o=e.morphAttributes;for(let c in o){let h=[],u=o[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let s=e.groups;for(let c=0,h=s.length;c<h;c++){let u=s[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}};var hh=new Ke,Or=new Es,Ps=new fi,uh=new P,Ls=new P,Us=new P,Fs=new P,ll=new P,Ds=new P,fh=new P,Is=new P,je=class extends Ht{constructor(e=new it,t=new xn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,s=r.length;o<s;o++){let a=r[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,o=i.morphAttributes.position,s=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(o&&a){Ds.set(0,0,0);for(let l=0,c=o.length;l<c;l++){let h=a[l],u=o[l];h!==0&&(ll.fromBufferAttribute(u,e),s?Ds.addScaledVector(ll,h):Ds.addScaledVector(ll.sub(t),h))}t.add(Ds)}return t}raycast(e,t){let i=this.geometry,r=this.material,o=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ps.copy(i.boundingSphere),Ps.applyMatrix4(o),Or.copy(e.ray).recast(e.near),!(Ps.containsPoint(Or.origin)===!1&&(Or.intersectSphere(Ps,uh)===null||Or.origin.distanceToSquared(uh)>(e.far-e.near)**2))&&(hh.copy(o).invert(),Or.copy(e.ray).applyMatrix4(hh),!(i.boundingBox!==null&&Or.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Or)))}_computeIntersections(e,t,i){let r,o=this.geometry,s=this.material,a=o.index,l=o.attributes.position,c=o.attributes.uv,h=o.attributes.uv1,u=o.attributes.normal,d=o.groups,p=o.drawRange;if(a!==null)if(Array.isArray(s))for(let g=0,v=d.length;g<v;g++){let m=d[g],f=s[m.materialIndex],x=Math.max(m.start,p.start),_=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let y=x,b=_;y<b;y+=3){let A=a.getX(y),T=a.getX(y+1),L=a.getX(y+2);r=ks(this,f,e,i,c,h,u,A,T,L),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,p.start),v=Math.min(a.count,p.start+p.count);for(let m=g,f=v;m<f;m+=3){let x=a.getX(m),_=a.getX(m+1),y=a.getX(m+2);r=ks(this,s,e,i,c,h,u,x,_,y),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(s))for(let g=0,v=d.length;g<v;g++){let m=d[g],f=s[m.materialIndex],x=Math.max(m.start,p.start),_=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let y=x,b=_;y<b;y+=3){let A=y,T=y+1,L=y+2;r=ks(this,f,e,i,c,h,u,A,T,L),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let m=g,f=v;m<f;m+=3){let x=m,_=m+1,y=m+2;r=ks(this,s,e,i,c,h,u,x,_,y),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function Gm(n,e,t,i,r,o,s,a){let l;if(e.side===bt?l=i.intersectTriangle(s,o,r,!0,a):l=i.intersectTriangle(r,o,s,e.side===Jt,a),l===null)return null;Is.copy(a),Is.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Is);return c<t.near||c>t.far?null:{distance:c,point:Is.clone(),object:n}}function ks(n,e,t,i,r,o,s,a,l,c){n.getVertexPosition(a,Ls),n.getVertexPosition(l,Us),n.getVertexPosition(c,Fs);let h=Gm(n,e,t,i,Ls,Us,Fs,fh);if(h){let u=new P;br.getBarycoord(fh,Ls,Us,Fs,u),r&&(h.uv=br.getInterpolatedAttribute(r,a,l,c,u,new pe)),o&&(h.uv1=br.getInterpolatedAttribute(o,a,l,c,u,new pe)),s&&(h.normal=br.getInterpolatedAttribute(s,a,l,c,u,new P),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new P,materialIndex:0};br.getNormal(Ls,Us,Fs,d.normal),h.face=d,h.barycoord=u}return h}var wr=class n extends it{constructor(e=1,t=1,i=1,r=1,o=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:o,depthSegments:s};let a=this;r=Math.floor(r),o=Math.floor(o),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=0,p=0;g("z","y","x",-1,-1,i,t,e,s,o,0),g("z","y","x",1,-1,i,t,-e,s,o,1),g("x","z","y",1,1,e,i,t,r,s,2),g("x","z","y",1,-1,e,i,-t,r,s,3),g("x","y","z",1,-1,e,t,i,r,o,4),g("x","y","z",-1,-1,e,t,-i,r,o,5),this.setIndex(l),this.setAttribute("position",new Yt(c,3)),this.setAttribute("normal",new Yt(h,3)),this.setAttribute("uv",new Yt(u,2));function g(v,m,f,x,_,y,b,A,T,L,S){let w=y/T,C=b/L,F=y/2,D=b/2,k=A/2,G=T+1,N=L+1,H=0,O=0,J=new P;for(let Q=0;Q<N;Q++){let oe=Q*C-D;for(let me=0;me<G;me++){let Ie=me*w-F;J[v]=Ie*x,J[m]=oe*_,J[f]=k,c.push(J.x,J.y,J.z),J[v]=0,J[m]=0,J[f]=A>0?1:-1,h.push(J.x,J.y,J.z),u.push(me/T),u.push(1-Q/L),H+=1}}for(let Q=0;Q<L;Q++)for(let oe=0;oe<T;oe++){let me=d+oe+G*Q,Ie=d+oe+G*(Q+1),Ze=d+(oe+1)+G*(Q+1),Ve=d+(oe+1)+G*Q;l.push(me,Ie,Ve),l.push(Ie,Ze,Ve),O+=6}a.addGroup(p,O,S),p+=O,d+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function sr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function Kt(n){let e={};for(let t=0;t<n.length;t++){let i=sr(n[t]);for(let r in i)e[r]=i[r]}return e}function dh(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Ns(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:qe.workingColorSpace}var ph={clone:sr,merge:Kt};var mh=`
void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}
`;var gh=`
void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}
`;var Wt=class extends Hi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=mh,this.fragmentShader=gh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=sr(e.uniforms),this.uniformsGroups=dh(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let s=this.uniforms[r].value;s&&s.isTexture?t.uniforms[r]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[r]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[r]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[r]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[r]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[r]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[r]={type:"m4",value:s.toArray()}:t.uniforms[r]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}};var Mn=class extends Ht{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ke,this.projectionMatrix=new Ke,this.projectionMatrixInverse=new Ke,this.coordinateSystem=Qt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}};var Sr=new P,vh=new pe,xh=new pe,Ft=class extends Mn{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=To*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ps*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return To*2*Math.atan(Math.tan(ps*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Sr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Sr.x,Sr.y).multiplyScalar(-e/Sr.z),Sr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Sr.x,Sr.y).multiplyScalar(-e/Sr.z)}getViewSize(e,t){return this.getViewBounds(e,vh,xh),t.subVectors(xh,vh)}setViewOffset(e,t,i,r,o,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=o,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ps*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,o=-.5*r,s=this.view;if(this.view!==null&&this.view.enabled){let l=s.fullWidth,c=s.fullHeight;o+=s.offsetX*r/l,t-=s.offsetY*i/c,r*=s.width/l,i*=s.height/c}let a=this.filmOffset;a!==0&&(o+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var wn=-90,Sn=1,zs=class extends Ht{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Ft(wn,Sn,e,t);r.layers=this.layers,this.add(r);let o=new Ft(wn,Sn,e,t);o.layers=this.layers,this.add(o);let s=new Ft(wn,Sn,e,t);s.layers=this.layers,this.add(s);let a=new Ft(wn,Sn,e,t);a.layers=this.layers,this.add(a);let l=new Ft(wn,Sn,e,t);l.layers=this.layers,this.add(l);let c=new Ft(wn,Sn,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,o,s,a,l]=t;for(let c of t)this.remove(c);if(e===Qt)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===kr)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[o,s,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,o),e.setRenderTarget(i,1,r),e.render(t,s),e.setRenderTarget(i,2,r),e.render(t,a),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(i,4,r),e.render(t,c),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,r),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}};var En=class extends Mt{constructor(e=[],t=Ci,i,r,o,s,a,l,c,h){super(e,t,i,r,o,s,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var Bs=class extends vt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new En(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new wr(5,5,5),o=new Wt({name:"CubemapFromEquirect",uniforms:sr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:bt,blending:Bt});o.uniforms.tEquirect.value=t;let s=new je(r,o),a=t.minFilter;return t.minFilter===It&&(t.minFilter=pt),new zs(1,10,this).update(e,s),t.minFilter=a,s.geometry.dispose(),s.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let o=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,i,r);e.setRenderTarget(o)}};var Si=class extends Ht{constructor(){super(),this.isGroup=!0,this.type="Group"}};var Vm={type:"move"},An=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Si,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Si,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Si,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,o=null,s=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){s=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,i),f=this._getHandJoint(c,v);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&d>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(o=t.getPose(e.gripSpace,i),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&o!==null&&(r=o),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Vm)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=o!==null),c!==null&&(c.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Si;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var li=class extends Ht{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ai,this.environmentIntensity=1,this.environmentRotation=new ai,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Os=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Eo,this.updateRanges=[],this.version=0,this.uuid=si()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,o=this.stride;r<o;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=si()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=si()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}};var ei=new P,Tn=class n{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)ei.fromBufferAttribute(this,t),ei.applyMatrix4(e),this.setXYZ(t,ei.x,ei.y,ei.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)ei.fromBufferAttribute(this,t),ei.applyNormalMatrix(e),this.setXYZ(t,ei.x,ei.y,ei.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)ei.fromBufferAttribute(this,t),ei.transformDirection(e),this.setXYZ(t,ei.x,ei.y,ei.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=bi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=lt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=lt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=bi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=bi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=bi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=bi(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=lt(t,this.array),i=lt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=lt(t,this.array),i=lt(i,this.array),r=lt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,o){return e=e*this.data.stride+this.offset,this.normalized&&(t=lt(t,this.array),i=lt(i,this.array),r=lt(r,this.array),o=lt(o,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=o,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)t.push(this.data.array[r+o])}return new ye(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)t.push(this.data.array[r+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var mi=class extends Mt{constructor(e=null,t=1,i=1,r,o,s,a,l,c=nt,h=nt,u,d){super(null,s,a,l,c,h,r,o,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var jt=class extends ye{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};var cl=new P,Hm=new P,Wm=new Fe,ki=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=cl.subVectors(i,t).cross(Hm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(cl),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return o<0||o>1?null:t.copy(e.start).addScaledVector(i,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Wm.getNormalMatrix(e),r=this.coplanarPoint(cl).applyMatrix4(e),o=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(o),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}};var Gr=new fi,Xm=new pe(.5,.5),Gs=new P,Rn=class{constructor(e=new ki,t=new ki,i=new ki,r=new ki,o=new ki,s=new ki){this.planes=[e,t,i,r,o,s]}set(e,t,i,r,o,s){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(o),a[5].copy(s),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Qt,i=!1){let r=this.planes,o=e.elements,s=o[0],a=o[1],l=o[2],c=o[3],h=o[4],u=o[5],d=o[6],p=o[7],g=o[8],v=o[9],m=o[10],f=o[11],x=o[12],_=o[13],y=o[14],b=o[15];if(r[0].setComponents(c-s,p-h,f-g,b-x).normalize(),r[1].setComponents(c+s,p+h,f+g,b+x).normalize(),r[2].setComponents(c+a,p+u,f+v,b+_).normalize(),r[3].setComponents(c-a,p-u,f-v,b-_).normalize(),i)r[4].setComponents(l,d,m,y).normalize(),r[5].setComponents(c-l,p-d,f-m,b-y).normalize();else if(r[4].setComponents(c-l,p-d,f-m,b-y).normalize(),t===Qt)r[5].setComponents(c+l,p+d,f+m,b+y).normalize();else if(t===kr)r[5].setComponents(l,d,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Gr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Gr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Gr)}intersectsSprite(e){Gr.center.set(0,0,0);let t=Xm.distanceTo(e.center);return Gr.radius=.7071067811865476+t,Gr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Gr)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let o=0;o<6;o++)if(t[o].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(Gs.x=r.normal.x>0?e.max.x:e.min.x,Gs.y=r.normal.y>0?e.max.y:e.min.y,Gs.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Gs)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Uo=class extends Mt{constructor(e,t,i,r,o,s,a,l,c){super(e,t,i,r,o,s,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ni=class extends Mt{constructor(e,t,i=kt,r,o,s,a=nt,l=nt,c,h=$i,u=1){if(h!==$i&&h!==Qi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,r,o,s,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new mr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}};var Cn=class extends Mt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Vs=class n extends it{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};let o=[],s=[];a(r),c(i),h(),this.setAttribute("position",new Yt(o,3)),this.setAttribute("normal",new Yt(o.slice(),3)),this.setAttribute("uv",new Yt(s,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(x){let _=new P,y=new P,b=new P;for(let A=0;A<t.length;A+=3)p(t[A+0],_),p(t[A+1],y),p(t[A+2],b),l(_,y,b,x)}function l(x,_,y,b){let A=b+1,T=[];for(let L=0;L<=A;L++){T[L]=[];let S=x.clone().lerp(y,L/A),w=_.clone().lerp(y,L/A),C=A-L;for(let F=0;F<=C;F++)F===0&&L===A?T[L][F]=S:T[L][F]=S.clone().lerp(w,F/C)}for(let L=0;L<A;L++)for(let S=0;S<2*(A-L)-1;S++){let w=Math.floor(S/2);S%2===0?(d(T[L][w+1]),d(T[L+1][w]),d(T[L][w])):(d(T[L][w+1]),d(T[L+1][w+1]),d(T[L+1][w]))}}function c(x){let _=new P;for(let y=0;y<o.length;y+=3)_.x=o[y+0],_.y=o[y+1],_.z=o[y+2],_.normalize().multiplyScalar(x),o[y+0]=_.x,o[y+1]=_.y,o[y+2]=_.z}function h(){let x=new P;for(let _=0;_<o.length;_+=3){x.x=o[_+0],x.y=o[_+1],x.z=o[_+2];let y=m(x)/2/Math.PI+.5,b=f(x)/Math.PI+.5;s.push(y,1-b)}g(),u()}function u(){for(let x=0;x<s.length;x+=6){let _=s[x+0],y=s[x+2],b=s[x+4],A=Math.max(_,y,b),T=Math.min(_,y,b);A>.9&&T<.1&&(_<.2&&(s[x+0]+=1),y<.2&&(s[x+2]+=1),b<.2&&(s[x+4]+=1))}}function d(x){o.push(x.x,x.y,x.z)}function p(x,_){let y=x*3;_.x=e[y+0],_.y=e[y+1],_.z=e[y+2]}function g(){let x=new P,_=new P,y=new P,b=new P,A=new pe,T=new pe,L=new pe;for(let S=0,w=0;S<o.length;S+=9,w+=6){x.set(o[S+0],o[S+1],o[S+2]),_.set(o[S+3],o[S+4],o[S+5]),y.set(o[S+6],o[S+7],o[S+8]),A.set(s[w+0],s[w+1]),T.set(s[w+2],s[w+3]),L.set(s[w+4],s[w+5]),b.copy(x).add(_).add(y).divideScalar(3);let C=m(b);v(A,w+0,x,C),v(T,w+2,_,C),v(L,w+4,y,C)}}function v(x,_,y,b){b<0&&x.x===1&&(s[_]=x.x-1),y.x===0&&y.z===0&&(s[_]=b/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function f(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}};var Hs=class n extends Vs{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,o,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var Pn=class n extends it{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let o=e/2,s=t/2,a=Math.floor(i),l=Math.floor(r),c=a+1,h=l+1,u=e/a,d=t/l,p=[],g=[],v=[],m=[];for(let f=0;f<h;f++){let x=f*d-s;for(let _=0;_<c;_++){let y=_*u-o;g.push(y,-x,0),v.push(0,0,1),m.push(_/a),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let x=0;x<a;x++){let _=x+c*f,y=x+c*(f+1),b=x+1+c*(f+1),A=x+1+c*f;p.push(_,y,A),p.push(y,b,A)}this.setIndex(p),this.setAttribute("position",new Yt(g,3)),this.setAttribute("normal",new Yt(v,3)),this.setAttribute("uv",new Yt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var ci=class extends Wt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Ws=class extends Hi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Nc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}};var Xs=class extends Hi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};var gi=class extends Mn{constructor(e=-1,t=1,i=1,r=-1,o=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=o,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,o,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=o,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,o=i-e,s=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=c*this.view.offsetX,s=o+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(o,s,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var vi=class extends it{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var qs=class extends Ft{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Fo=class extends Os{constructor(e,t,i=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}};function hl(n,e,t,i){let r=qm(i);switch(t){case fs:return n*e;case fr:return n*e/r.components*r.byteLength;case er:return n*e/r.components*r.byteLength;case dr:return n*e*2/r.components*r.byteLength;case Qr:return n*e*2/r.components*r.byteLength;case ds:return n*e*3/r.components*r.byteLength;case at:return n*e*4/r.components*r.byteLength;case en:return n*e*4/r.components*r.byteLength;case tn:case rn:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case nn:case on:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Jn:case Qn:return Math.max(n,16)*Math.max(e,8)/4;case Zn:case $n:return Math.max(n,8)*Math.max(e,8)/2;case eo:case to:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case io:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ro:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case no:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case oo:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case so:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case ao:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case lo:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case co:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case ho:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case uo:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case fo:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case po:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case mo:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case go:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case vo:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case xo:case _o:case yo:return Math.ceil(n/4)*Math.ceil(e/4)*16;case bo:case Mo:return Math.ceil(n/4)*Math.ceil(e/4)*8;case wo:case So:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function qm(n){switch(n){case ht:case ls:return{byteLength:1,components:1};case Zi:case cs:case Gi:return{byteLength:2,components:1};case Jr:case $r:return{byteLength:2,components:4};case kt:case Zr:case Vt:return{byteLength:4,components:1};case hs:case us:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Ys(){let n=null,e=!1,t=null,i=null;function r(o,s){t(o,s),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(o){t=o},setContext:function(o){n=o}}}function _h(n){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,h);else{u.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<u.length;p++){let g=u[d],v=u[p];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,u[d]=v)}u.length=d+1;for(let p=0,g=u.length;p<g;p++){let v=u[p];n.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function s(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:o,update:s}}var yh=`
#ifdef USE_ALPHAHASH

	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;

#endif
`;var bh=`
#ifdef USE_ALPHAHASH

	/**
	 * See: https://casual-effects.com/research/Wyman2017Hashed/index.html
	 */

	const float ALPHA_HASH_SCALE = 0.05; // Derived from trials only, and may be changed.

	float hash2D( vec2 value ) {

		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );

	}

	float hash3D( vec3 value ) {

		return hash2D( vec2( hash2D( value.xy ), value.z ) );

	}

	float getAlphaHashThreshold( vec3 position ) {

		// Find the discretized derivatives of our coordinates
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );

		// Find two nearest log-discretized noise scales
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);

		// Compute alpha thresholds at our two noise scales
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);

		// Factor to interpolate lerp with
		float lerpFactor = fract( log2( pixScale ) );

		// Interpolate alpha threshold from noise at two scales
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;

		// Pass into CDF to compute uniformly distrib threshold
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);

		// Find our final, uniformly distributed alpha threshold (\u03B1\u03C4)
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;

		// Avoids \u03B1\u03C4 == 0. Could also do \u03B1\u03C4 =1-\u03B1\u03C4
		return clamp( threshold , 1.0e-6, 1.0 );

	}

#endif
`;var Mh=`
#ifdef USE_ALPHAMAP

	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;

#endif
`;var wh=`
#ifdef USE_ALPHAMAP

	uniform sampler2D alphaMap;

#endif
`;var Sh=`
#ifdef USE_ALPHATEST

	#ifdef ALPHA_TO_COVERAGE

	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;

	#else

	if ( diffuseColor.a < alphaTest ) discard;

	#endif

#endif
`;var Eh=`
#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif
`;var Ah=`
#ifdef USE_AOMAP

	// reads channel R, compatible with a combined OcclusionRoughnessMetallic (RGB) texture
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;

	reflectedLight.indirectDiffuse *= ambientOcclusion;

	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif

	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif

	#if defined( USE_ENVMAP ) && defined( STANDARD )

		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );

		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );

	#endif

#endif
`;var Th=`
#ifdef USE_AOMAP

	uniform sampler2D aoMap;
	uniform float aoMapIntensity;

#endif
`;var Rh=`
#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif

	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {

		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );

	}

	float getIndirectIndex( const in int i ) {

		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );

	}

#endif

#ifdef USE_BATCHING_COLOR

	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {

		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;

	}

#endif
`;var Ch=`
#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif
`;var Ph=`
vec3 transformed = vec3( position );

#ifdef USE_ALPHAHASH

	vPosition = vec3( position );

#endif
`;var Lh=`
vec3 objectNormal = vec3( normal );

#ifdef USE_TANGENT

	vec3 objectTangent = vec3( tangent.xyz );

#endif
`;var Uh=`

float G_BlinnPhong_Implicit( /* const in float dotNL, const in float dotNV */ ) {

	// geometry term is (n dot l)(n dot v) / 4(n dot l)(n dot v)
	return 0.25;

}

float D_BlinnPhong( const in float shininess, const in float dotNH ) {

	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );

}

vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {

	vec3 halfDir = normalize( lightDir + viewDir );

	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );

	vec3 F = F_Schlick( specularColor, 1.0, dotVH );

	float G = G_BlinnPhong_Implicit( /* dotNL, dotNV */ );

	float D = D_BlinnPhong( shininess, dotNH );

	return F * ( G * D );

} // validated

`;var Fh=`

#ifdef USE_IRIDESCENCE

	// XYZ to linear-sRGB color space
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);

	// Assume air interface for top
	// Note: We don't handle the case fresnel0 == 1
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {

		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );

	}

	// Conversion FO/IOR
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {

		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );

	}

	// ior is a value between 1.0 and 3.0. 1.0 is air interface
	float IorToFresnel0( float transmittedIor, float incidentIor ) {

		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));

	}

	// Fresnel equations for dielectric/dielectric interfaces.
	// Ref: https://belcour.github.io/blog/research/2017/05/01/brdf-thin-film.html
	// Evaluation XYZ sensitivity curves in Fourier space
	vec3 evalSensitivity( float OPD, vec3 shift ) {

		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );

		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;

		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;

	}

	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {

		vec3 I;

		// Force iridescenceIOR -> outsideIOR when thinFilmThickness -> 0.0
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		// Evaluate the cosTheta on the base layer (Snell law)
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );

		// Handle TIR:
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {

			return vec3( 1.0 );

		}

		float cosTheta2 = sqrt( cosTheta2Sq );

		// First interface
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;

		// Second interface
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) ); // guard against 1.0
		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;

		// Phase shift
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;

		// Compound terms
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );

		// Reflectance term for m = 0 (DC term amplitude)
		vec3 C0 = R12 + Rs;
		I = C0;

		// Reflectance term for m > 0 (pairs of diracs)
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {

			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;

		}

		// Since out of gamut colors might be produced, negative color values are clamped to 0.
		return max( I, vec3( 0.0 ) );

	}

#endif

`;var Dh=`
#ifdef USE_BUMPMAP

	uniform sampler2D bumpMap;
	uniform float bumpScale;

	// Bump Mapping Unparametrized Surfaces on the GPU by Morten S. Mikkelsen
	// https://mmikk.github.io/papers3d/mm_sfgrad_bump.pdf

	// Evaluate the derivative of the height w.r.t. screen-space using forward differencing (listing 2)

	vec2 dHdxy_fwd() {

		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );

		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;

		return vec2( dBx, dBy );

	}

	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {

		// normalize is done to ensure that the bump map looks the same regardless of the texture's scale
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm; // normalized

		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );

		float fDet = dot( vSigmaX, R1 ) * faceDirection;

		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );

	}

#endif
`;var Ih=`
#if NUM_CLIPPING_PLANES > 0

	vec4 plane;

	#ifdef ALPHA_TO_COVERAGE

		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;

		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {

			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );

			if ( clipOpacity == 0.0 ) discard;

		}
		#pragma unroll_loop_end

		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES

			float unionClipOpacity = 1.0;

			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {

				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );

			}
			#pragma unroll_loop_end

			clipOpacity *= 1.0 - unionClipOpacity;

		#endif

		diffuseColor.a *= clipOpacity;

		if ( diffuseColor.a == 0.0 ) discard;

	#else

		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {

			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;

		}
		#pragma unroll_loop_end

		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES

			bool clipped = true;

			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {

				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;

			}
			#pragma unroll_loop_end

			if ( clipped ) discard;

		#endif

	#endif

#endif
`;var kh=`
#if NUM_CLIPPING_PLANES > 0

	varying vec3 vClipPosition;

	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];

#endif
`;var Nh=`
#if NUM_CLIPPING_PLANES > 0

	varying vec3 vClipPosition;

#endif
`;var zh=`
#if NUM_CLIPPING_PLANES > 0

	vClipPosition = - mvPosition.xyz;

#endif
`;var Bh=`
#if defined( USE_COLOR_ALPHA )

	diffuseColor *= vColor;

#elif defined( USE_COLOR )

	diffuseColor.rgb *= vColor;

#endif
`;var Oh=`
#if defined( USE_COLOR_ALPHA )

	varying vec4 vColor;

#elif defined( USE_COLOR )

	varying vec3 vColor;

#endif
`;var Gh=`
#if defined( USE_COLOR_ALPHA )

	varying vec4 vColor;

#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )

	varying vec3 vColor;

#endif
`;var Vh=`
#if defined( USE_COLOR_ALPHA )

	vColor = vec4( 1.0 );

#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )

	vColor = vec3( 1.0 );

#endif

#ifdef USE_COLOR

	vColor *= color;

#endif

#ifdef USE_INSTANCING_COLOR

	vColor.xyz *= instanceColor.xyz;

#endif

#ifdef USE_BATCHING_COLOR

	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );

	vColor.xyz *= batchingColor.xyz;

#endif
`;var Hh=`
#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6

#ifndef saturate
// <tonemapping_pars_fragment> may have defined saturate() already
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )

float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }

// expects values in the range of [0,1]x[0,1], returns values in the [0,1] range.
// do not collapse into a single function per: http://byteblacksmith.com/improvements-to-the-canonical-one-liner-glsl-rand-for-opengl-es-2-0/
highp float rand( const in vec2 uv ) {

	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );

	return fract( sin( sn ) * c );

}

#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif

struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};

struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};

#ifdef USE_ALPHAHASH

	varying vec3 vPosition;

#endif

vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

}

vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {

	// dir can be either a direction vector or a normal vector
	// upper-left 3x3 of matrix is assumed to be orthogonal

	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );

}

mat3 transposeMat3( const in mat3 m ) {

	mat3 tmp;

	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );

	return tmp;

}

bool isPerspectiveMatrix( mat4 m ) {

	return m[ 2 ][ 3 ] == - 1.0;

}

vec2 equirectUv( in vec3 dir ) {

	// dir is assumed to be unit length

	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;

	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;

	return vec2( u, v );

}

vec3 BRDF_Lambert( const in vec3 diffuseColor ) {

	return RECIPROCAL_PI * diffuseColor;

} // validated

vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {

	// Original approximation by Christophe Schlick '94
	// float fresnel = pow( 1.0 - dotVH, 5.0 );

	// Optimized variant (presented by Epic at SIGGRAPH '13)
	// https://cdn2.unrealengine.com/Resources/files/2013SiggraphPresentationsNotes-26915738.pdf
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );

	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );

} // validated

float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {

	// Original approximation by Christophe Schlick '94
	// float fresnel = pow( 1.0 - dotVH, 5.0 );

	// Optimized variant (presented by Epic at SIGGRAPH '13)
	// https://cdn2.unrealengine.com/Resources/files/2013SiggraphPresentationsNotes-26915738.pdf
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );

	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );

} // validated
`;var Wh=`
#ifdef ENVMAP_TYPE_CUBE_UV

	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0

	// These shader functions convert between the UV coordinates of a single face of
	// a cubemap, the 0-5 integer index of a cube face, and the direction vector for
	// sampling a textureCube (not generally normalized ).

	float getFace( vec3 direction ) {

		vec3 absDirection = abs( direction );

		float face = - 1.0;

		if ( absDirection.x > absDirection.z ) {

			if ( absDirection.x > absDirection.y )

				face = direction.x > 0.0 ? 0.0 : 3.0;

			else

				face = direction.y > 0.0 ? 1.0 : 4.0;

		} else {

			if ( absDirection.z > absDirection.y )

				face = direction.z > 0.0 ? 2.0 : 5.0;

			else

				face = direction.y > 0.0 ? 1.0 : 4.0;

		}

		return face;

	}

	// RH coordinate system; PMREM face-indexing convention
	vec2 getUV( vec3 direction, float face ) {

		vec2 uv;

		if ( face == 0.0 ) {

			uv = vec2( direction.z, direction.y ) / abs( direction.x ); // pos x

		} else if ( face == 1.0 ) {

			uv = vec2( - direction.x, - direction.z ) / abs( direction.y ); // pos y

		} else if ( face == 2.0 ) {

			uv = vec2( - direction.x, direction.y ) / abs( direction.z ); // pos z

		} else if ( face == 3.0 ) {

			uv = vec2( - direction.z, direction.y ) / abs( direction.x ); // neg x

		} else if ( face == 4.0 ) {

			uv = vec2( - direction.x, direction.z ) / abs( direction.y ); // neg y

		} else {

			uv = vec2( direction.x, direction.y ) / abs( direction.z ); // neg z

		}

		return 0.5 * ( uv + 1.0 );

	}

	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {

		float face = getFace( direction );

		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );

		mipInt = max( mipInt, cubeUV_minMipLevel );

		float faceSize = exp2( mipInt );

		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0; // #25071

		if ( face > 2.0 ) {

			uv.y += faceSize;

			face -= 3.0;

		}

		uv.x += face * faceSize;

		uv.x += filterInt * 3.0 * cubeUV_minTileSize;

		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );

		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;

		#ifdef texture2DGradEXT

			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb; // disable anisotropic filtering

		#else

			return texture2D( envMap, uv ).rgb;

		#endif

	}

	// These defines must match with PMREMGenerator

	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0

	float roughnessToMip( float roughness ) {

		float mip = 0.0;

		if ( roughness >= cubeUV_r1 ) {

			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;

		} else if ( roughness >= cubeUV_r4 ) {

			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;

		} else if ( roughness >= cubeUV_r5 ) {

			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;

		} else if ( roughness >= cubeUV_r6 ) {

			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;

		} else {

			mip = - 2.0 * log2( 1.16 * roughness ); // 1.16 = 1.79^0.25
		}

		return mip;

	}

	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {

		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );

		float mipF = fract( mip );

		float mipInt = floor( mip );

		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );

		if ( mipF == 0.0 ) {

			return vec4( color0, 1.0 );

		} else {

			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );

			return vec4( mix( color0, color1, mipF ), 1.0 );

		}

	}

#endif
`;var Xh=`

vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT

	vec3 transformedTangent = objectTangent;

#endif

#ifdef USE_BATCHING

	// this is in lieu of a per-instance normal-matrix
	// shear transforms in the instance matrix are not supported

	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;

	#ifdef USE_TANGENT

		transformedTangent = bm * transformedTangent;

	#endif

#endif

#ifdef USE_INSTANCING

	// this is in lieu of a per-instance normal-matrix
	// shear transforms in the instance matrix are not supported

	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;

	#ifdef USE_TANGENT

		transformedTangent = im * transformedTangent;

	#endif

#endif

transformedNormal = normalMatrix * transformedNormal;

#ifdef FLIP_SIDED

	transformedNormal = - transformedNormal;

#endif

#ifdef USE_TANGENT

	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;

	#ifdef FLIP_SIDED

		transformedTangent = - transformedTangent;

	#endif

#endif
`;var qh=`
#ifdef USE_DISPLACEMENTMAP

	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;

#endif
`;var Yh=`
#ifdef USE_DISPLACEMENTMAP

	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );

#endif
`;var Kh=`
#ifdef USE_EMISSIVEMAP

	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );

	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE

		// use inline sRGB decode until browsers properly support SRGB8_ALPHA8 with video textures (#26516)

		emissiveColor = sRGBTransferEOTF( emissiveColor );

	#endif

	totalEmissiveRadiance *= emissiveColor.rgb;

#endif
`;var jh=`
#ifdef USE_EMISSIVEMAP

	uniform sampler2D emissiveMap;

#endif
`;var Zh=`
gl_FragColor = linearToOutputTexel( gl_FragColor );
`;var Jh=`

vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}

vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}

vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}

`;var $h=`
#ifdef USE_ENVMAP

	#ifdef ENV_WORLDPOS

		vec3 cameraToFrag;

		if ( isOrthographic ) {

			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );

		} else {

			cameraToFrag = normalize( vWorldPosition - cameraPosition );

		}

		// Transforming Normal Vectors with the Inverse Transformation
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );

		#ifdef ENVMAP_MODE_REFLECTION

			vec3 reflectVec = reflect( cameraToFrag, worldNormal );

		#else

			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );

		#endif

	#else

		vec3 reflectVec = vReflect;

	#endif

	#ifdef ENVMAP_TYPE_CUBE

		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );

	#else

		vec4 envColor = vec4( 0.0 );

	#endif

	#ifdef ENVMAP_BLENDING_MULTIPLY

		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );

	#elif defined( ENVMAP_BLENDING_MIX )

		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );

	#elif defined( ENVMAP_BLENDING_ADD )

		outgoingLight += envColor.xyz * specularStrength * reflectivity;

	#endif

#endif
`;var Qh=`
#ifdef USE_ENVMAP

	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;

	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif
`;var eu=`
#ifdef USE_ENVMAP

	uniform float reflectivity;

	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )

		#define ENV_WORLDPOS

	#endif

	#ifdef ENV_WORLDPOS

		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif

#endif
`;var tu=`
#ifdef USE_ENVMAP

	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )

		#define ENV_WORLDPOS

	#endif

	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;

	#else

		varying vec3 vReflect;
		uniform float refractionRatio;

	#endif

#endif
`;var iu=`
#ifdef USE_ENVMAP

	#ifdef ENV_WORLDPOS

		vWorldPosition = worldPosition.xyz;

	#else

		vec3 cameraToVertex;

		if ( isOrthographic ) {

			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );

		} else {

			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );

		}

		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );

		#ifdef ENVMAP_MODE_REFLECTION

			vReflect = reflect( cameraToVertex, worldNormal );

		#else

			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );

		#endif

	#endif

#endif
`;var ru=`
#ifdef USE_FOG

	vFogDepth = - mvPosition.z;

#endif
`;var nu=`
#ifdef USE_FOG

	varying float vFogDepth;

#endif
`;var ou=`
#ifdef USE_FOG

	#ifdef FOG_EXP2

		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );

	#else

		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );

	#endif

	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );

#endif
`;var su=`
#ifdef USE_FOG

	uniform vec3 fogColor;
	varying float vFogDepth;

	#ifdef FOG_EXP2

		uniform float fogDensity;

	#else

		uniform float fogNear;
		uniform float fogFar;

	#endif

#endif
`;var au=`

#ifdef USE_GRADIENTMAP

	uniform sampler2D gradientMap;

#endif

vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {

	// dotNL will be from -1.0 to 1.0
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );

	#ifdef USE_GRADIENTMAP

		return vec3( texture2D( gradientMap, coord ).r );

	#else

		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );

	#endif

}
`;var lu=`
#ifdef USE_LIGHTMAP

	uniform sampler2D lightMap;
	uniform float lightMapIntensity;

#endif
`;var cu=`
LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;
`;var hu=`
varying vec3 vViewPosition;

struct LambertMaterial {

	vec3 diffuseColor;
	float specularStrength;

};

void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {

	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;

	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );

}

void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {

	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );

}

#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert
`;var uu=`
uniform bool receiveShadow;
uniform vec3 ambientLightColor;

#if defined( USE_LIGHT_PROBES )

	uniform vec3 lightProbe[ 9 ];

#endif

// get the irradiance (radiance convolved with cosine lobe) at the point 'normal' on the unit sphere
// source: https://graphics.stanford.edu/papers/envmap/envmap.pdf
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {

	// normal is assumed to have unit length

	float x = normal.x, y = normal.y, z = normal.z;

	// band 0
	vec3 result = shCoefficients[ 0 ] * 0.886227;

	// band 1
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;

	// band 2
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );

	return result;

}

vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {

	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );

	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );

	return irradiance;

}

vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {

	vec3 irradiance = ambientLightColor;

	return irradiance;

}

float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {

	// based upon Frostbite 3 Moving to Physically-based Rendering
	// page 32, equation 26: E[window1]
	// https://seblagarde.files.wordpress.com/2015/07/course_notes_moving_frostbite_to_pbr_v32.pdf
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );

	if ( cutoffDistance > 0.0 ) {

		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );

	}

	return distanceFalloff;

}

float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {

	return smoothstep( coneCosine, penumbraCosine, angleCosine );

}

#if NUM_DIR_LIGHTS > 0

	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};

	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];

	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {

		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;

	}

#endif


#if NUM_POINT_LIGHTS > 0

	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};

	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];

	// light is an out parameter as having it as a return value caused compiler errors on some devices
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {

		vec3 lVector = pointLight.position - geometryPosition;

		light.direction = normalize( lVector );

		float lightDistance = length( lVector );

		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );

	}

#endif


#if NUM_SPOT_LIGHTS > 0

	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};

	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];

	// light is an out parameter as having it as a return value caused compiler errors on some devices
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {

		vec3 lVector = spotLight.position - geometryPosition;

		light.direction = normalize( lVector );

		float angleCos = dot( light.direction, spotLight.direction );

		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );

		if ( spotAttenuation > 0.0 ) {

			float lightDistance = length( lVector );

			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );

		} else {

			light.color = vec3( 0.0 );
			light.visible = false;

		}

	}

#endif


#if NUM_RECT_AREA_LIGHTS > 0

	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};

	// Pre-computed values of LinearTransformedCosine approximation of BRDF
	// BRDF approximation Texture is 64x64
	uniform sampler2D ltc_1; // RGBA Float
	uniform sampler2D ltc_2; // RGBA Float

	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];

#endif


#if NUM_HEMI_LIGHTS > 0

	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};

	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];

	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {

		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;

		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );

		return irradiance;

	}

#endif
`;var fu=`
#ifdef USE_ENVMAP

	vec3 getIBLIrradiance( const in vec3 normal ) {

		#ifdef ENVMAP_TYPE_CUBE_UV

			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );

			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );

			return PI * envMapColor.rgb * envMapIntensity;

		#else

			return vec3( 0.0 );

		#endif

	}

	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {

		#ifdef ENVMAP_TYPE_CUBE_UV

			vec3 reflectVec = reflect( - viewDir, normal );

			// Mixing the reflection with the normal is more accurate and keeps rough objects from gathering light from behind their tangent plane.
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );

			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );

			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );

			return envMapColor.rgb * envMapIntensity;

		#else

			return vec3( 0.0 );

		#endif

	}

	#ifdef USE_ANISOTROPY

		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {

			#ifdef ENVMAP_TYPE_CUBE_UV

			  // https://google.github.io/filament/Filament.md.html#lighting/imagebasedlights/anisotropy
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );

				return getIBLRadiance( viewDir, bentNormal, roughness );

			#else

				return vec3( 0.0 );

			#endif

		}

	#endif

#endif
`;var du=`
ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;
`;var pu=`
varying vec3 vViewPosition;

struct ToonMaterial {

	vec3 diffuseColor;

};

void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {

	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;

	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );

}

void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {

	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );

}

#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon
`;var mu=`
BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;
`;var gu=`
varying vec3 vViewPosition;

struct BlinnPhongMaterial {

	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;

};

void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {

	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;

	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );

	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;

}

void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {

	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );

}

#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong
`;var vu=`
PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );

vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );

material.roughness = max( roughnessFactor, 0.0525 );// 0.0525 corresponds to the base mip of a 256 cubemap.
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );

#ifdef IOR

	material.ior = ior;

	#ifdef USE_SPECULAR

		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;

		#ifdef USE_SPECULAR_COLORMAP

			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;

		#endif

		#ifdef USE_SPECULAR_INTENSITYMAP

			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;

		#endif

		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );

	#else

		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;

	#endif

	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );

#else

	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;

#endif

#ifdef USE_CLEARCOAT

	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;

	#ifdef USE_CLEARCOATMAP

		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;

	#endif

	#ifdef USE_CLEARCOAT_ROUGHNESSMAP

		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;

	#endif

	material.clearcoat = saturate( material.clearcoat ); // Burley clearcoat model
	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );

#endif

#ifdef USE_DISPERSION

	material.dispersion = dispersion;

#endif

#ifdef USE_IRIDESCENCE

	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;

	#ifdef USE_IRIDESCENCEMAP

		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;

	#endif

	#ifdef USE_IRIDESCENCE_THICKNESSMAP

		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;

	#else

		material.iridescenceThickness = iridescenceThicknessMaximum;

	#endif

#endif

#ifdef USE_SHEEN

	material.sheenColor = sheenColor;

	#ifdef USE_SHEEN_COLORMAP

		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;

	#endif

	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );

	#ifdef USE_SHEEN_ROUGHNESSMAP

		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;

	#endif

#endif

#ifdef USE_ANISOTROPY

	#ifdef USE_ANISOTROPYMAP

		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;

	#else

		vec2 anisotropyV = anisotropyVector;

	#endif

	material.anisotropy = length( anisotropyV );

	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}

	// Roughness along the anisotropy bitangent is the material roughness, while the tangent roughness increases with anisotropy.
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );

	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;

#endif
`;var xu=`

struct PhysicalMaterial {

	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;

	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif

	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif

	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif

	#ifdef IOR
		float ior;
	#endif

	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif

	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif

};

// temporary
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );

vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );

    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}

// Moving Frostbite to Physically Based Rendering 3.0 - page 12, listing 2
// https://seblagarde.files.wordpress.com/2015/07/course_notes_moving_frostbite_to_pbr_v32.pdf
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {

	float a2 = pow2( alpha );

	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );

	return 0.5 / max( gv + gl, EPSILON );

}

// Microfacet Models for Refraction through Rough Surfaces - equation (33)
// http://graphicrants.blogspot.com/2013/08/specular-brdf-reference.html
// alpha is "roughness squared" in Disney\u2019s reparameterization
float D_GGX( const in float alpha, const in float dotNH ) {

	float a2 = pow2( alpha );

	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0; // avoid alpha = 0 with dotNH = 1

	return RECIPROCAL_PI * a2 / pow2( denom );

}

// https://google.github.io/filament/Filament.md.html#materialsystem/anisotropicmodel/anisotropicspecularbrdf
#ifdef USE_ANISOTROPY

	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {

		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );

		return saturate(v);

	}

	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {

		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;

		return RECIPROCAL_PI * a2 * pow2 ( w2 );

	}

#endif

#ifdef USE_CLEARCOAT

	// GGX Distribution, Schlick Fresnel, GGX_SmithCorrelated Visibility
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {

		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;

		float alpha = pow2( roughness ); // UE4's roughness

		vec3 halfDir = normalize( lightDir + viewDir );

		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );

		vec3 F = F_Schlick( f0, f90, dotVH );

		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );

		float D = D_GGX( alpha, dotNH );

		return F * ( V * D );

	}

#endif

vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {

	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;

	float alpha = pow2( roughness ); // UE4's roughness

	vec3 halfDir = normalize( lightDir + viewDir );

	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );

	vec3 F = F_Schlick( f0, f90, dotVH );

	#ifdef USE_IRIDESCENCE

		F = mix( F, material.iridescenceFresnel, material.iridescence );

	#endif

	#ifdef USE_ANISOTROPY

		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );

		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );

		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );

	#else

		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );

		float D = D_GGX( alpha, dotNH );

	#endif

	return F * ( V * D );

}

// Rect Area Light

// Real-Time Polygonal-Light Shading with Linearly Transformed Cosines
// by Eric Heitz, Jonathan Dupuy, Stephen Hill and David Neubelt
// code: https://github.com/selfshadow/ltc_code/

vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {

	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;

	float dotNV = saturate( dot( N, V ) );

	// texture parameterized by sqrt( GGX alpha ) and sqrt( 1 - cos( theta ) )
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );

	uv = uv * LUT_SCALE + LUT_BIAS;

	return uv;

}

float LTC_ClippedSphereFormFactor( const in vec3 f ) {

	// Real-Time Area Lighting: a Journey from Research to Production (p.102)
	// An approximation of the form factor of a horizon-clipped rectangle.

	float l = length( f );

	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );

}

vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {

	float x = dot( v1, v2 );

	float y = abs( x );

	// rational polynomial approximation to theta / sin( theta ) / 2PI
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;

	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;

	return cross( v1, v2 ) * theta_sintheta;

}

vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {

	// bail if point is on back side of plane of light
	// assumes ccw winding order of light vertices
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );

	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );

	// construct orthonormal basis around N
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 ); // negated from paper; possibly due to a different handedness of world coordinate system

	// compute transform
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );

	// transform rect
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );

	// project rect onto sphere
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );

	// calculate vector form factor
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );

	// adjust for horizon clipping
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );

/*
	// alternate method of adjusting for horizon clipping (see reference)
	// refactoring required
	float len = length( vectorFormFactor );
	float z = vectorFormFactor.z / len;

	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;

	// tabulated horizon-clipped sphere, apparently...
	vec2 uv = vec2( z * 0.5 + 0.5, len );
	uv = uv * LUT_SCALE + LUT_BIAS;

	float scale = texture2D( ltc_2, uv ).w;

	float result = len * scale;
*/

	return vec3( result );

}

// End Rect Area Light

#if defined( USE_SHEEN )

// https://github.com/google/filament/blob/master/shaders/src/brdf.fs
float D_Charlie( float roughness, float dotNH ) {

	float alpha = pow2( roughness );

	// Estevez and Kulla 2017, "Production Friendly Microfacet Sheen BRDF"
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 ); // 2^(-14/2), so sin2h^2 > 0 in fp16

	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );

}

// https://github.com/google/filament/blob/master/shaders/src/brdf.fs
float V_Neubelt( float dotNV, float dotNL ) {

	// Neubelt and Pettineo 2013, "Crafting a Next-gen Material Pipeline for The Order: 1886"
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );

}

vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {

	vec3 halfDir = normalize( lightDir + viewDir );

	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );

	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );

	return sheenColor * ( D * V );

}

#endif

// This is a curve-fit approximation to the "Charlie sheen" BRDF integrated over the hemisphere from
// Estevez and Kulla 2017, "Production Friendly Microfacet Sheen BRDF". The analysis can be found
// in the Sheen section of https://drive.google.com/file/d/1T0D1VSyR4AllqIJTQAraEIzjlb5h4FKH/view?usp=sharing
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {

	float dotNV = saturate( dot( normal, viewDir ) );

	float r2 = roughness * roughness;

	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;

	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;

	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );

	return saturate( DG * RECIPROCAL_PI );

}

// Analytical approximation of the DFG LUT, one half of the
// split-sum approximation used in indirect specular lighting.
// via 'environmentBRDF' from "Physically Based Shading on Mobile"
// https://www.unrealengine.com/blog/physically-based-shading-on-mobile
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {

	float dotNV = saturate( dot( normal, viewDir ) );

	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );

	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );

	vec4 r = roughness * c0 + c1;

	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;

	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;

	return fab;

}

vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {

	vec2 fab = DFGApprox( normal, viewDir, roughness );

	return specularColor * fab.x + specularF90 * fab.y;

}

// Fdez-Ag\xFCera's "Multiple-Scattering Microfacet Model for Real-Time Image Based Lighting"
// Approximates multiscattering in order to preserve energy.
// http://www.jcgt.org/published/0008/01/03/
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif

	vec2 fab = DFGApprox( normal, viewDir, roughness );

	#ifdef USE_IRIDESCENCE

		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );

	#else

		vec3 Fr = specularColor;

	#endif

	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;

	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;

	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619; // 1/21
	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );

	singleScatter += FssEss;
	multiScatter += Fms * Ems;

}

#if NUM_RECT_AREA_LIGHTS > 0

	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {

		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;

		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight; // counterclockwise; light shines in local neg z direction
		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;

		vec2 uv = LTC_Uv( normal, viewDir, roughness );

		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );

		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);

		// LTC Fresnel Approximation by Stephen Hill
		// http://blog.selfshadow.com/publications/s2016-advances/s2016_ltc_fresnel.pdf
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );

		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );

		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );

	}

#endif

void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {

	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );

	vec3 irradiance = dotNL * directLight.color;

	#ifdef USE_CLEARCOAT

		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );

		vec3 ccIrradiance = dotNLcc * directLight.color;

		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );

	#endif

	#ifdef USE_SHEEN

		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );

	#endif

	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );

	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}

void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {

	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );

}

void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {

	#ifdef USE_CLEARCOAT

		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );

	#endif

	#ifdef USE_SHEEN

		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );

	#endif

	// Both indirect specular and indirect diffuse light accumulate here

	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;

	#ifdef USE_IRIDESCENCE

		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );

	#else

		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );

	#endif

	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );

	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;

	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;

}

#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical

// ref: https://seblagarde.files.wordpress.com/2015/07/course_notes_moving_frostbite_to_pbr_v32.pdf
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {

	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );

}
`;var _u=`
/**
 * This is a template that can be used to light a material, it uses pluggable
 * RenderEquations (RE)for specific lighting scenarios.
 *
 * Instructions for use:
 * - Ensure that both RE_Direct, RE_IndirectDiffuse and RE_IndirectSpecular are defined
 * - Create a material parameter that is to be passed as the third parameter to your lighting functions.
 *
 * TODO:
 * - Add area light support.
 * - Add sphere light support.
 * - Add diffuse light probe (irradiance cubemap) support.
 */

vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );

vec3 geometryClearcoatNormal = vec3( 0.0 );

#ifdef USE_CLEARCOAT

	geometryClearcoatNormal = clearcoatNormal;

#endif

#ifdef USE_IRIDESCENCE

	float dotNVi = saturate( dot( normal, geometryViewDir ) );

	if ( material.iridescenceThickness == 0.0 ) {

		material.iridescence = 0.0;

	} else {

		material.iridescence = saturate( material.iridescence );

	}

	if ( material.iridescence > 0.0 ) {

		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );

		// Iridescence F0 approximation
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );

	}

#endif

IncidentLight directLight;

#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )

	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif

	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {

		pointLight = pointLights[ i ];

		getPointLightInfo( pointLight, geometryPosition, directLight );

		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif

		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

	}
	#pragma unroll_loop_end

#endif

#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )

	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;

	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif

	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {

		spotLight = spotLights[ i ];

		getSpotLightInfo( spotLight, geometryPosition, directLight );

		// spot lights are ordered [shadows with maps, shadows without maps, maps without shadows, none]
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif

		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif

		#undef SPOT_LIGHT_MAP_INDEX

		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif

		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

	}
	#pragma unroll_loop_end

#endif

#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )

	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif

	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {

		directionalLight = directionalLights[ i ];

		getDirectionalLightInfo( directionalLight, directLight );

		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif

		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

	}
	#pragma unroll_loop_end

#endif

#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )

	RectAreaLight rectAreaLight;

	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {

		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

	}
	#pragma unroll_loop_end

#endif

#if defined( RE_IndirectDiffuse )

	vec3 iblIrradiance = vec3( 0.0 );

	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );

	#if defined( USE_LIGHT_PROBES )

		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );

	#endif

	#if ( NUM_HEMI_LIGHTS > 0 )

		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {

			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );

		}
		#pragma unroll_loop_end

	#endif

#endif

#if defined( RE_IndirectSpecular )

	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );

#endif
`;var yu=`
#if defined( RE_IndirectDiffuse )

	#ifdef USE_LIGHTMAP

		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;

		irradiance += lightMapIrradiance;

	#endif

	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )

		iblIrradiance += getIBLIrradiance( geometryNormal );

	#endif

#endif

#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )

	#ifdef USE_ANISOTROPY

		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );

	#else

		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );

	#endif

	#ifdef USE_CLEARCOAT

		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );

	#endif

#endif
`;var bu=`
#if defined( RE_IndirectDiffuse )

	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

#endif

#if defined( RE_IndirectSpecular )

	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

#endif
`;var Mu=`
#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )

	// Doing a strict comparison with == 1.0 can cause noise artifacts
	// on some platforms. See issue #17623.
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;

#endif
`;var wu=`
#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )

	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;

#endif
`;var Su=`
#ifdef USE_LOGARITHMIC_DEPTH_BUFFER

	varying float vFragDepth;
	varying float vIsPerspective;

#endif
`;var Eu=`
#ifdef USE_LOGARITHMIC_DEPTH_BUFFER

	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );

#endif
`;var Au=`
#ifdef USE_MAP

	vec4 sampledDiffuseColor = texture2D( map, vMapUv );

	#ifdef DECODE_VIDEO_TEXTURE

		// use inline sRGB decode until browsers properly support SRGB8_ALPHA8 with video textures (#26516)

		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );

	#endif

	diffuseColor *= sampledDiffuseColor;

#endif
`;var Tu=`
#ifdef USE_MAP

	uniform sampler2D map;

#endif
`;var Ru=`
#if defined( USE_MAP ) || defined( USE_ALPHAMAP )

	#if defined( USE_POINTS_UV )

		vec2 uv = vUv;

	#else

		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;

	#endif

#endif

#ifdef USE_MAP

	diffuseColor *= texture2D( map, uv );

#endif

#ifdef USE_ALPHAMAP

	diffuseColor.a *= texture2D( alphaMap, uv ).g;

#endif
`;var Cu=`
#if defined( USE_POINTS_UV )

	varying vec2 vUv;

#else

	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )

		uniform mat3 uvTransform;

	#endif

#endif

#ifdef USE_MAP

	uniform sampler2D map;

#endif

#ifdef USE_ALPHAMAP

	uniform sampler2D alphaMap;

#endif
`;var Pu=`
float metalnessFactor = metalness;

#ifdef USE_METALNESSMAP

	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );

	// reads channel B, compatible with a combined OcclusionRoughnessMetallic (RGB) texture
	metalnessFactor *= texelMetalness.b;

#endif
`;var Lu=`
#ifdef USE_METALNESSMAP

	uniform sampler2D metalnessMap;

#endif
`;var Uu=`
#ifdef USE_INSTANCING_MORPH

	float morphTargetInfluences[ MORPHTARGETS_COUNT ];

	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;

	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {

		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;

	}
#endif
`;var Fu=`
#if defined( USE_MORPHCOLORS )

	// morphTargetBaseInfluence is set based on BufferGeometry.morphTargetsRelative value:
	// When morphTargetsRelative is false, this is set to 1 - sum(influences); this results in normal = sum((target - base) * influence)
	// When morphTargetsRelative is true, this is set to 1; as a result, all morph targets are simply added to the base after weighting
	vColor *= morphTargetBaseInfluence;

	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {

		#if defined( USE_COLOR_ALPHA )

			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];

		#elif defined( USE_COLOR )

			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];

		#endif

	}

#endif
`;var Du=`
#ifdef USE_MORPHNORMALS

	// morphTargetBaseInfluence is set based on BufferGeometry.morphTargetsRelative value:
	// When morphTargetsRelative is false, this is set to 1 - sum(influences); this results in normal = sum((target - base) * influence)
	// When morphTargetsRelative is true, this is set to 1; as a result, all morph targets are simply added to the base after weighting
	objectNormal *= morphTargetBaseInfluence;

	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {

		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];

	}

#endif
`;var Iu=`
#ifdef USE_MORPHTARGETS

	#ifndef USE_INSTANCING_MORPH

		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];

	#endif

	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;

	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {

		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;

		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );

	}

#endif
`;var ku=`
#ifdef USE_MORPHTARGETS

	// morphTargetBaseInfluence is set based on BufferGeometry.morphTargetsRelative value:
	// When morphTargetsRelative is false, this is set to 1 - sum(influences); this results in position = sum((target - base) * influence)
	// When morphTargetsRelative is true, this is set to 1; as a result, all morph targets are simply added to the base after weighting
	transformed *= morphTargetBaseInfluence;

	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {

		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];

	}

#endif
`;var Nu=`
float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;

#ifdef FLAT_SHADED

	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );

#else

	vec3 normal = normalize( vNormal );

	#ifdef DOUBLE_SIDED

		normal *= faceDirection;

	#endif

#endif

#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )

	#ifdef USE_TANGENT

		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );

	#else

		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);

	#endif

	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )

		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;

	#endif

#endif

#ifdef USE_CLEARCOAT_NORMALMAP

	#ifdef USE_TANGENT

		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );

	#else

		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );

	#endif

	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )

		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;

	#endif

#endif

// non perturbed normal for clearcoat among others

vec3 nonPerturbedNormal = normal;

`;var zu=`

#ifdef USE_NORMALMAP_OBJECTSPACE

	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0; // overrides both flatShading and attribute normals

	#ifdef FLIP_SIDED

		normal = - normal;

	#endif

	#ifdef DOUBLE_SIDED

		normal = normal * faceDirection;

	#endif

	normal = normalize( normalMatrix * normal );

#elif defined( USE_NORMALMAP_TANGENTSPACE )

	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;

	normal = normalize( tbn * mapN );

#elif defined( USE_BUMPMAP )

	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );

#endif
`;var Bu=`
#ifndef FLAT_SHADED

	varying vec3 vNormal;

	#ifdef USE_TANGENT

		varying vec3 vTangent;
		varying vec3 vBitangent;

	#endif

#endif
`;var Ou=`
#ifndef FLAT_SHADED

	varying vec3 vNormal;

	#ifdef USE_TANGENT

		varying vec3 vTangent;
		varying vec3 vBitangent;

	#endif

#endif
`;var Gu=`
#ifndef FLAT_SHADED // normal is computed with derivatives when FLAT_SHADED

	vNormal = normalize( transformedNormal );

	#ifdef USE_TANGENT

		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );

	#endif

#endif
`;var Vu=`
#ifdef USE_NORMALMAP

	uniform sampler2D normalMap;
	uniform vec2 normalScale;

#endif

#ifdef USE_NORMALMAP_OBJECTSPACE

	uniform mat3 normalMatrix;

#endif

#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )

	// Normal Mapping Without Precomputed Tangents
	// http://www.thetenthplanet.de/archives/1180

	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {

		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );

		vec3 N = surf_norm; // normalized

		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );

		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;

		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );

		return mat3( T * scale, B * scale, N );

	}

#endif
`;var Hu=`
#ifdef USE_CLEARCOAT

	vec3 clearcoatNormal = nonPerturbedNormal;

#endif
`;var Wu=`
#ifdef USE_CLEARCOAT_NORMALMAP

	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;

	clearcoatNormal = normalize( tbn2 * clearcoatMapN );

#endif
`;var Xu=`

#ifdef USE_CLEARCOATMAP

	uniform sampler2D clearcoatMap;

#endif

#ifdef USE_CLEARCOAT_NORMALMAP

	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;

#endif

#ifdef USE_CLEARCOAT_ROUGHNESSMAP

	uniform sampler2D clearcoatRoughnessMap;

#endif
`;var qu=`

#ifdef USE_IRIDESCENCEMAP

	uniform sampler2D iridescenceMap;

#endif

#ifdef USE_IRIDESCENCE_THICKNESSMAP

	uniform sampler2D iridescenceThicknessMap;

#endif
`;var Yu=`
#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif

#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif

gl_FragColor = vec4( outgoingLight, diffuseColor.a );
`;var Ku=`
vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}

vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}

const float PackUpscale = 256. / 255.; // fraction -> 0..1 (including 1)
const float UnpackDownscale = 255. / 256.; // 0..1 -> fraction (excluding 1)
const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;

const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );

const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );

vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}

vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	// the 0.9999 tweak is unimportant, very tiny empirical improvement
	// return vec3( vuf * Inv255, gf * PackUpscale, bf * 0.9999 );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}

vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}

float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}

float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}

float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}

vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}

vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}

// NOTE: viewZ, the z-coordinate in camera space, is negative for points in front of the camera

float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	// -near maps to 0; -far maps to 1
	return ( viewZ + near ) / ( near - far );
}

float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	// maps orthographic depth in [ 0, 1 ] to viewZ
	return depth * ( near - far ) - near;
}

// NOTE: https://twitter.com/gonnavis/status/1377183786949959682

float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	// -near maps to 0; -far maps to 1
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}

float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	// maps perspective depth in [ 0, 1 ] to viewZ
	return ( near * far ) / ( ( far - near ) * depth - far );
}
`;var ju=`
#ifdef PREMULTIPLIED_ALPHA

	// Get normal blending with premultipled, use with CustomBlending, OneFactor, OneMinusSrcAlphaFactor, AddEquation.
	gl_FragColor.rgb *= gl_FragColor.a;

#endif
`;var Zu=`
vec4 mvPosition = vec4( transformed, 1.0 );

#ifdef USE_BATCHING

	mvPosition = batchingMatrix * mvPosition;

#endif

#ifdef USE_INSTANCING

	mvPosition = instanceMatrix * mvPosition;

#endif

mvPosition = modelViewMatrix * mvPosition;

gl_Position = projectionMatrix * mvPosition;
`;var Ju=`
#ifdef DITHERING

	gl_FragColor.rgb = dithering( gl_FragColor.rgb );

#endif
`;var $u=`
#ifdef DITHERING

	// based on https://www.shadertoy.com/view/MslGR8
	vec3 dithering( vec3 color ) {
		//Calculate grid position
		float grid_position = rand( gl_FragCoord.xy );

		//Shift the individual colors differently, thus making it even harder to see the dithering pattern
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );

		//modify shift according to grid position.
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );

		//shift the color by dither_shift
		return color + dither_shift_RGB;
	}

#endif
`;var Qu=`
float roughnessFactor = roughness;

#ifdef USE_ROUGHNESSMAP

	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );

	// reads channel G, compatible with a combined OcclusionRoughnessMetallic (RGB) texture
	roughnessFactor *= texelRoughness.g;

#endif
`;var ef=`
#ifdef USE_ROUGHNESSMAP

	uniform sampler2D roughnessMap;

#endif
`;var tf=`
#if NUM_SPOT_LIGHT_COORDS > 0

	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];

#endif

#if NUM_SPOT_LIGHT_MAPS > 0

	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];

#endif

#ifdef USE_SHADOWMAP

	#if NUM_DIR_LIGHT_SHADOWS > 0

		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];

		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};

		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];

	#endif

	#if NUM_SPOT_LIGHT_SHADOWS > 0

		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];

		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};

		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];

	#endif

	#if NUM_POINT_LIGHT_SHADOWS > 0

		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];

		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};

		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];

	#endif

	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {

		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );

		#ifdef USE_REVERSED_DEPTH_BUFFER

			return step( depth, compare );

		#else

			return step( compare, depth );

		#endif

	}

	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {

		return unpackRGBATo2Half( texture2D( shadow, uv ) );

	}

	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {

		float occlusion = 1.0;

		vec2 distribution = texture2DDistribution( shadow, uv );

		#ifdef USE_REVERSED_DEPTH_BUFFER

			float hard_shadow = step( distribution.x, compare );

		#else

			float hard_shadow = step( compare, distribution.x );

		#endif

		if ( hard_shadow != 1.0 ) {

			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance ); // Chebeyshevs inequality
			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 ); // 0.3 reduces light bleed
			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );

		}
		return occlusion;

	}

	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {

		float shadow = 1.0;

		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;

		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;

		if ( frustumTest ) {

		#if defined( SHADOWMAP_TYPE_PCF )

			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;

			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;

			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );

		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )

			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;

			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;

			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );

		#elif defined( SHADOWMAP_TYPE_VSM )

			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );

		#else // no percentage-closer filtering:

			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );

		#endif

		}

		return mix( 1.0, shadow, shadowIntensity );

	}

	// cubeToUV() maps a 3D direction vector suitable for cube texture mapping to a 2D
	// vector suitable for 2D texture mapping. This code uses the following layout for the
	// 2D texture:
	//
	// xzXZ
	//  y Y
	//
	// Y - Positive y direction
	// y - Negative y direction
	// X - Positive x direction
	// x - Negative x direction
	// Z - Positive z direction
	// z - Negative z direction
	//
	// Source and test bed:
	// https://gist.github.com/tschw/da10c43c467ce8afd0c4

	vec2 cubeToUV( vec3 v, float texelSizeY ) {

		// Number of texels to avoid at the edge of each square

		vec3 absV = abs( v );

		// Intersect unit cube

		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;

		// Apply scale to avoid seams

		// two texels less per square (one texel will do for NEAREST)
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );

		// Unwrap

		// space: -1 ... 1 range for each square
		//
		// #X##		dim    := ( 4 , 2 )
		//  # #		center := ( 1 , 1 )

		vec2 planar = v.xy;

		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;

		if ( absV.z >= almostOne ) {

			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;

		} else if ( absV.x >= almostOne ) {

			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;

		} else if ( absV.y >= almostOne ) {

			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;

		}

		// Transform to UV space

		// scale := 0.5 / dim
		// translate := ( center + 0.5 ) / dim
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );

	}

	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {

		float shadow = 1.0;

		// for point lights, the uniform @vShadowCoord is re-purposed to hold
		// the vector from the light to the world-space position of the fragment.
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );

		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {

			// dp = normalized distance from light to fragment position
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear ); // need to clamp?
			dp += shadowBias;

			// bd3D = base direction 3D
			vec3 bd3D = normalize( lightToPosition );

			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );

			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )

				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;

				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );

			#else // no percentage-closer filtering

				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );

			#endif

		}

		return mix( 1.0, shadow, shadowIntensity );

	}

#endif
`;var rf=`

#if NUM_SPOT_LIGHT_COORDS > 0

	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];

#endif

#ifdef USE_SHADOWMAP

	#if NUM_DIR_LIGHT_SHADOWS > 0

		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];

		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};

		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];

	#endif

	#if NUM_SPOT_LIGHT_SHADOWS > 0

		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};

		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];

	#endif

	#if NUM_POINT_LIGHT_SHADOWS > 0

		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];

		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};

		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];

	#endif

	/*
	#if NUM_RECT_AREA_LIGHTS > 0

		// TODO (abelnation): uniforms for area light shadows

	#endif
	*/

#endif
`;var nf=`

#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )

	// Offsetting the position used for querying occlusion along the world normal can be used to reduce shadow acne.
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;

#endif

#if defined( USE_SHADOWMAP )

	#if NUM_DIR_LIGHT_SHADOWS > 0

		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {

			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;

		}
		#pragma unroll_loop_end

	#endif

	#if NUM_POINT_LIGHT_SHADOWS > 0

		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {

			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;

		}
		#pragma unroll_loop_end

	#endif

	/*
	#if NUM_RECT_AREA_LIGHTS > 0

		// TODO (abelnation): update vAreaShadowCoord with area light info

	#endif
	*/

#endif

// spot lights can be evaluated without active shadow mapping (when SpotLight.map is used)

#if NUM_SPOT_LIGHT_COORDS > 0

	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {

		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;

	}
	#pragma unroll_loop_end

#endif


`;var of=`
float getShadowMask() {

	float shadow = 1.0;

	#ifdef USE_SHADOWMAP

	#if NUM_DIR_LIGHT_SHADOWS > 0

	DirectionalLightShadow directionalLight;

	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {

		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;

	}
	#pragma unroll_loop_end

	#endif

	#if NUM_SPOT_LIGHT_SHADOWS > 0

	SpotLightShadow spotLight;

	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {

		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;

	}
	#pragma unroll_loop_end

	#endif

	#if NUM_POINT_LIGHT_SHADOWS > 0

	PointLightShadow pointLight;

	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {

		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;

	}
	#pragma unroll_loop_end

	#endif

	/*
	#if NUM_RECT_AREA_LIGHTS > 0

		// TODO (abelnation): update shadow for Area light

	#endif
	*/

	#endif

	return shadow;

}
`;var sf=`
#ifdef USE_SKINNING

	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );

#endif
`;var af=`
#ifdef USE_SKINNING

	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;

	uniform highp sampler2D boneTexture;

	mat4 getBoneMatrix( const in float i ) {

		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );

		return mat4( v1, v2, v3, v4 );

	}

#endif
`;var lf=`
#ifdef USE_SKINNING

	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );

	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;

	transformed = ( bindMatrixInverse * skinned ).xyz;

#endif
`;var cf=`
#ifdef USE_SKINNING

	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;

	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;

	#ifdef USE_TANGENT

		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;

	#endif

#endif
`;var hf=`
float specularStrength;

#ifdef USE_SPECULARMAP

	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;

#else

	specularStrength = 1.0;

#endif
`;var uf=`
#ifdef USE_SPECULARMAP

	uniform sampler2D specularMap;

#endif
`;var ff=`
#if defined( TONE_MAPPING )

	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );

#endif
`;var df=`
#ifndef saturate
// <common> may have defined saturate() already
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif

uniform float toneMappingExposure;

// exposure only
vec3 LinearToneMapping( vec3 color ) {

	return saturate( toneMappingExposure * color );

}

// source: https://www.cs.utah.edu/docs/techreports/2002/pdf/UUCS-02-001.pdf
vec3 ReinhardToneMapping( vec3 color ) {

	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );

}

// source: http://filmicworlds.com/blog/filmic-tonemapping-operators/
vec3 CineonToneMapping( vec3 color ) {

	// filmic operator by Jim Hejl and Richard Burgess-Dawson
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );

}

// source: https://github.com/selfshadow/ltc_code/blob/master/webgl/shaders/ltc/ltc_blit.fs
vec3 RRTAndODTFit( vec3 v ) {

	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;

}

// this implementation of ACES is modified to accommodate a brighter viewing environment.
// the scale factor of 1/0.6 is subjective. see discussion in #19621.

vec3 ACESFilmicToneMapping( vec3 color ) {

	// sRGB => XYZ => D65_2_D60 => AP1 => RRT_SAT
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ), // transposed from source
		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);

	// ODT_SAT => XYZ => D60_2_D65 => sRGB
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ), // transposed from source
		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);

	color *= toneMappingExposure / 0.6;

	color = ACESInputMat * color;

	// Apply RRT and ODT
	color = RRTAndODTFit( color );

	color = ACESOutputMat * color;

	// Clamp to [0, 1]
	return saturate( color );

}

// Matrices for rec 2020 <> rec 709 color space conversion
// matrix provided in row-major order so it has been transposed
// https://www.itu.int/pub/R-REP-BT.2407-2017
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);

const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);

// https://iolite-engine.com/blog_posts/minimal_agx_implementation
// Mean error^2: 3.6705141e-06
vec3 agxDefaultContrastApprox( vec3 x ) {

	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;

	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;

}

// AgX Tone Mapping implementation based on Filament, which in turn is based
// on Blender's implementation using rec 2020 primaries
// https://github.com/google/filament/pull/7236
// Inputs and outputs are encoded as Linear-sRGB.

vec3 AgXToneMapping( vec3 color ) {

	// AgX constants
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);

	// explicit AgXOutsetMatrix generated from Filaments AgXOutsetMatrixInv
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);

	// LOG2_MIN      = -10.0
	// LOG2_MAX      =  +6.5
	// MIDDLE_GRAY   =  0.18
	const float AgxMinEv = - 12.47393;  // log2( pow( 2, LOG2_MIN ) * MIDDLE_GRAY )
	const float AgxMaxEv = 4.026069;    // log2( pow( 2, LOG2_MAX ) * MIDDLE_GRAY )

	color *= toneMappingExposure;

	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;

	color = AgXInsetMatrix * color;

	// Log2 encoding
	color = max( color, 1e-10 ); // avoid 0 or negative numbers for log2
	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );

	color = clamp( color, 0.0, 1.0 );

	// Apply sigmoid
	color = agxDefaultContrastApprox( color );

	// Apply AgX look
	// v = agxLook(v, look);

	color = AgXOutsetMatrix * color;

	// Linearize
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );

	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;

	// Gamut mapping. Simple clamp for now.
	color = clamp( color, 0.0, 1.0 );

	return color;

}

// https://modelviewer.dev/examples/tone-mapping

vec3 NeutralToneMapping( vec3 color ) {

	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;

	color *= toneMappingExposure;

	float x = min( color.r, min( color.g, color.b ) );

	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;

	color -= offset;

	float peak = max( color.r, max( color.g, color.b ) );

	if ( peak < StartCompression ) return color;

	float d = 1. - StartCompression;

	float newPeak = 1. - d * d / ( peak + d - StartCompression );

	color *= newPeak / peak;

	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );

	return mix( color, vec3( newPeak ), g );

}

vec3 CustomToneMapping( vec3 color ) { return color; }
`;var pf=`
#ifdef USE_TRANSMISSION

	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;

	#ifdef USE_TRANSMISSIONMAP

		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;

	#endif

	#ifdef USE_THICKNESSMAP

		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;

	#endif

	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );

	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );

	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );

	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );

#endif
`;var mf=`
#ifdef USE_TRANSMISSION

	// Transmission code is based on glTF-Sampler-Viewer
	// https://github.com/KhronosGroup/glTF-Sample-Viewer

	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;

	#ifdef USE_TRANSMISSIONMAP

		uniform sampler2D transmissionMap;

	#endif

	#ifdef USE_THICKNESSMAP

		uniform sampler2D thicknessMap;

	#endif

	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;

	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;

	varying vec3 vWorldPosition;

	// Mipped Bicubic Texture Filtering by N8
	// https://www.shadertoy.com/view/Dl2SDW

	float w0( float a ) {

		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );

	}

	float w1( float a ) {

		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );

	}

	float w2( float a ){

		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );

	}

	float w3( float a ) {

		return ( 1.0 / 6.0 ) * ( a * a * a );

	}

	// g0 and g1 are the two amplitude functions
	float g0( float a ) {

		return w0( a ) + w1( a );

	}

	float g1( float a ) {

		return w2( a ) + w3( a );

	}

	// h0 and h1 are the two offset functions
	float h0( float a ) {

		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );

	}

	float h1( float a ) {

		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );

	}

	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {

		uv = uv * texelSize.zw + 0.5;

		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );

		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );

		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;

		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );

	}

	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {

		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );

	}

	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {

		// Direction of refracted light.
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );

		// Compute rotation-independent scaling of the model matrix.
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );

		// The thickness is specified in local space.
		return normalize( refractionVector ) * thickness * modelScale;

	}

	float applyIorToRoughness( const in float roughness, const in float ior ) {

		// Scale roughness with IOR so that an IOR of 1.0 results in no microfacet refraction and
		// an IOR of 1.5 results in the default amount of microfacet refraction.
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );

	}

	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {

		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );

	}

	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {

		if ( isinf( attenuationDistance ) ) {

			// Attenuation distance is +\u221E, i.e. the transmitted color is not attenuated at all.
			return vec3( 1.0 );

		} else {

			// Compute light attenuation using Beer's law.
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance ); // Beer's law
			return transmittance;

		}

	}

	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {

		vec4 transmittedLight;
		vec3 transmittance;

		#ifdef USE_DISPERSION

			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );

			for ( int i = 0; i < 3; i ++ ) {

				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;

				// Project refracted vector on the framebuffer, while mapping to normalized device coordinates.
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;

				// Sample framebuffer to get pixel the refracted ray hits.
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;

				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];

			}

			transmittedLight.a /= 3.0;

		#else

			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;

			// Project refracted vector on the framebuffer, while mapping to normalized device coordinates.
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;

			// Sample framebuffer to get pixel the refracted ray hits.
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );

		#endif

		vec3 attenuatedColor = transmittance * transmittedLight.rgb;

		// Get the specular component.
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );

		// As less light is transmitted, the opacity should be increased. This simple approximation does a decent job
		// of modulating a CSS background, and has no effect when the buffer is opaque, due to a solid object or clear color.
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;

		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );

	}
#endif
`;var gf=`
#if defined( USE_UV ) || defined( USE_ANISOTROPY )

	varying vec2 vUv;

#endif
#ifdef USE_MAP

	varying vec2 vMapUv;

#endif
#ifdef USE_ALPHAMAP

	varying vec2 vAlphaMapUv;

#endif
#ifdef USE_LIGHTMAP

	varying vec2 vLightMapUv;

#endif
#ifdef USE_AOMAP

	varying vec2 vAoMapUv;

#endif
#ifdef USE_BUMPMAP

	varying vec2 vBumpMapUv;

#endif
#ifdef USE_NORMALMAP

	varying vec2 vNormalMapUv;

#endif
#ifdef USE_EMISSIVEMAP

	varying vec2 vEmissiveMapUv;

#endif
#ifdef USE_METALNESSMAP

	varying vec2 vMetalnessMapUv;

#endif
#ifdef USE_ROUGHNESSMAP

	varying vec2 vRoughnessMapUv;

#endif
#ifdef USE_ANISOTROPYMAP

	varying vec2 vAnisotropyMapUv;

#endif
#ifdef USE_CLEARCOATMAP

	varying vec2 vClearcoatMapUv;

#endif
#ifdef USE_CLEARCOAT_NORMALMAP

	varying vec2 vClearcoatNormalMapUv;

#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP

	varying vec2 vClearcoatRoughnessMapUv;

#endif
#ifdef USE_IRIDESCENCEMAP

	varying vec2 vIridescenceMapUv;

#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP

	varying vec2 vIridescenceThicknessMapUv;

#endif
#ifdef USE_SHEEN_COLORMAP

	varying vec2 vSheenColorMapUv;

#endif
#ifdef USE_SHEEN_ROUGHNESSMAP

	varying vec2 vSheenRoughnessMapUv;

#endif
#ifdef USE_SPECULARMAP

	varying vec2 vSpecularMapUv;

#endif
#ifdef USE_SPECULAR_COLORMAP

	varying vec2 vSpecularColorMapUv;

#endif
#ifdef USE_SPECULAR_INTENSITYMAP

	varying vec2 vSpecularIntensityMapUv;

#endif
#ifdef USE_TRANSMISSIONMAP

	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;

#endif
#ifdef USE_THICKNESSMAP

	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;

#endif
`;var vf=`
#if defined( USE_UV ) || defined( USE_ANISOTROPY )

	varying vec2 vUv;

#endif
#ifdef USE_MAP

	uniform mat3 mapTransform;
	varying vec2 vMapUv;

#endif
#ifdef USE_ALPHAMAP

	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;

#endif
#ifdef USE_LIGHTMAP

	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;

#endif
#ifdef USE_AOMAP

	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;

#endif
#ifdef USE_BUMPMAP

	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;

#endif
#ifdef USE_NORMALMAP

	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;

#endif
#ifdef USE_DISPLACEMENTMAP

	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;

#endif
#ifdef USE_EMISSIVEMAP

	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;

#endif
#ifdef USE_METALNESSMAP

	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;

#endif
#ifdef USE_ROUGHNESSMAP

	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;

#endif
#ifdef USE_ANISOTROPYMAP

	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;

#endif
#ifdef USE_CLEARCOATMAP

	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;

#endif
#ifdef USE_CLEARCOAT_NORMALMAP

	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;

#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP

	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;

#endif
#ifdef USE_SHEEN_COLORMAP

	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;

#endif
#ifdef USE_SHEEN_ROUGHNESSMAP

	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;

#endif
#ifdef USE_IRIDESCENCEMAP

	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;

#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP

	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;

#endif
#ifdef USE_SPECULARMAP

	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;

#endif
#ifdef USE_SPECULAR_COLORMAP

	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;

#endif
#ifdef USE_SPECULAR_INTENSITYMAP

	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;

#endif
#ifdef USE_TRANSMISSIONMAP

	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;

#endif
#ifdef USE_THICKNESSMAP

	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;

#endif
`;var xf=`
#if defined( USE_UV ) || defined( USE_ANISOTROPY )

	vUv = vec3( uv, 1 ).xy;

#endif
#ifdef USE_MAP

	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;

#endif
#ifdef USE_ALPHAMAP

	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_LIGHTMAP

	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_AOMAP

	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_BUMPMAP

	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_NORMALMAP

	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_DISPLACEMENTMAP

	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_EMISSIVEMAP

	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_METALNESSMAP

	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_ROUGHNESSMAP

	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_ANISOTROPYMAP

	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_CLEARCOATMAP

	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_CLEARCOAT_NORMALMAP

	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP

	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_IRIDESCENCEMAP

	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP

	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_SHEEN_COLORMAP

	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_SHEEN_ROUGHNESSMAP

	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_SPECULARMAP

	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_SPECULAR_COLORMAP

	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_SPECULAR_INTENSITYMAP

	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_TRANSMISSIONMAP

	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_THICKNESSMAP

	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;

#endif
`;var _f=`
#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0

	vec4 worldPosition = vec4( transformed, 1.0 );

	#ifdef USE_BATCHING

		worldPosition = batchingMatrix * worldPosition;

	#endif

	#ifdef USE_INSTANCING

		worldPosition = instanceMatrix * worldPosition;

	#endif

	worldPosition = modelMatrix * worldPosition;

#endif
`;var yf=`
varying vec2 vUv;
uniform mat3 uvTransform;

void main() {

	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;

	gl_Position = vec4( position.xy, 1.0, 1.0 );

}
`,bf=`
uniform sampler2D t2D;
uniform float backgroundIntensity;

varying vec2 vUv;

void main() {

	vec4 texColor = texture2D( t2D, vUv );

	#ifdef DECODE_VIDEO_TEXTURE

		// use inline sRGB decode until browsers properly support SRGB8_ALPHA8 with video textures

		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );

	#endif

	texColor.rgb *= backgroundIntensity;

	gl_FragColor = texColor;

	#include <tonemapping_fragment>
	#include <colorspace_fragment>

}
`;var Mf=`
varying vec3 vWorldDirection;

#include <common>

void main() {

	vWorldDirection = transformDirection( position, modelMatrix );

	#include <begin_vertex>
	#include <project_vertex>

	gl_Position.z = gl_Position.w; // set z to camera.far

}
`,wf=`

#ifdef ENVMAP_TYPE_CUBE

	uniform samplerCube envMap;

#elif defined( ENVMAP_TYPE_CUBE_UV )

	uniform sampler2D envMap;

#endif

uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;

varying vec3 vWorldDirection;

#include <cube_uv_reflection_fragment>

void main() {

	#ifdef ENVMAP_TYPE_CUBE

		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );

	#elif defined( ENVMAP_TYPE_CUBE_UV )

		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );

	#else

		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );

	#endif

	texColor.rgb *= backgroundIntensity;

	gl_FragColor = texColor;

	#include <tonemapping_fragment>
	#include <colorspace_fragment>

}
`;var Sf=`
varying vec3 vWorldDirection;

#include <common>

void main() {

	vWorldDirection = transformDirection( position, modelMatrix );

	#include <begin_vertex>
	#include <project_vertex>

	gl_Position.z = gl_Position.w; // set z to camera.far

}
`,Ef=`
uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;

varying vec3 vWorldDirection;

void main() {

	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );

	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;

	#include <tonemapping_fragment>
	#include <colorspace_fragment>

}
`;var Af=`
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>

// This is used for computing an equivalent of gl_FragCoord.z that is as high precision as possible.
// Some platforms compute gl_FragCoord at a lower precision which makes the manually computed value better for
// depth-based postprocessing effects. Reproduced on iPad with A10 processor / iPadOS 13.3.1.
varying vec2 vHighPrecisionZW;

void main() {

	#include <uv_vertex>

	#include <batching_vertex>
	#include <skinbase_vertex>

	#include <morphinstance_vertex>

	#ifdef USE_DISPLACEMENTMAP

		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>

	#endif

	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>

	vHighPrecisionZW = gl_Position.zw;

}
`,Tf=`
#if DEPTH_PACKING == 3200

	uniform float opacity;

#endif

#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>

varying vec2 vHighPrecisionZW;

void main() {

	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>

	#if DEPTH_PACKING == 3200

		diffuseColor.a = opacity;

	#endif

	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>

	#include <logdepthbuf_fragment>

	// Higher precision equivalent of gl_FragCoord.z

	#ifdef USE_REVERSED_DEPTH_BUFFER

		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];

	#else

		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;

	#endif

	#if DEPTH_PACKING == 3200

		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );

	#elif DEPTH_PACKING == 3201

		gl_FragColor = packDepthToRGBA( fragCoordZ );

	#elif DEPTH_PACKING == 3202

		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );

	#elif DEPTH_PACKING == 3203

		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );

	#endif

}
`;var Rf=`
#define DISTANCE

varying vec3 vWorldPosition;

#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>

void main() {

	#include <uv_vertex>

	#include <batching_vertex>
	#include <skinbase_vertex>

	#include <morphinstance_vertex>

	#ifdef USE_DISPLACEMENTMAP

		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>

	#endif

	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>

	vWorldPosition = worldPosition.xyz;

}
`,Cf=`
#define DISTANCE

uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;

#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>

void main () {

	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>

	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>

	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist ); // clamp to [ 0, 1 ]

	gl_FragColor = packDepthToRGBA( dist );

}
`;var Pf=`
varying vec3 vWorldDirection;

#include <common>

void main() {

	vWorldDirection = transformDirection( position, modelMatrix );

	#include <begin_vertex>
	#include <project_vertex>

}
`,Lf=`
uniform sampler2D tEquirect;

varying vec3 vWorldDirection;

#include <common>

void main() {

	vec3 direction = normalize( vWorldDirection );

	vec2 sampleUV = equirectUv( direction );

	gl_FragColor = texture2D( tEquirect, sampleUV );

	#include <tonemapping_fragment>
	#include <colorspace_fragment>

}
`;var Uf=`
uniform float scale;
attribute float lineDistance;

varying float vLineDistance;

#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>

void main() {

	vLineDistance = scale * lineDistance;

	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>

}
`,Ff=`
uniform vec3 diffuse;
uniform float opacity;

uniform float dashSize;
uniform float totalSize;

varying float vLineDistance;

#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>

void main() {

	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>

	if ( mod( vLineDistance, totalSize ) > dashSize ) {

		discard;

	}

	vec3 outgoingLight = vec3( 0.0 );

	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>

	outgoingLight = diffuseColor.rgb; // simple shader

	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>

}
`;var Df=`
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>

void main() {

	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>

	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )

		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>

	#endif

	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>

	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>

}
`,If=`
uniform vec3 diffuse;
uniform float opacity;

#ifndef FLAT_SHADED

	varying vec3 vNormal;

#endif

#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>

void main() {

	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>

	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>

	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );

	// accumulation (baked indirect lighting only)
	#ifdef USE_LIGHTMAP

		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;

	#else

		reflectedLight.indirectDiffuse += vec3( 1.0 );

	#endif

	// modulation
	#include <aomap_fragment>

	reflectedLight.indirectDiffuse *= diffuseColor.rgb;

	vec3 outgoingLight = reflectedLight.indirectDiffuse;

	#include <envmap_fragment>

	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>

}
`;var kf=`
#define LAMBERT

varying vec3 vViewPosition;

#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>

void main() {

	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>

	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>

	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>

	vViewPosition = - mvPosition.xyz;

	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>

}
`,Nf=`
#define LAMBERT

uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;

#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>

void main() {

	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>

	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;

	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>

	// accumulation
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>

	// modulation
	#include <aomap_fragment>

	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;

	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>

}
`;var zf=`
#define MATCAP

varying vec3 vViewPosition;

#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>

#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>

void main() {

	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>

	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>

	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>

	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>

	vViewPosition = - mvPosition.xyz;

}
`,Bf=`
#define MATCAP

uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;

varying vec3 vViewPosition;

#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>

void main() {

	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>

	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>

	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5; // 0.495 to remove artifacts caused by undersized matcap disks

	#ifdef USE_MATCAP

		vec4 matcapColor = texture2D( matcap, uv );

	#else

		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 ); // default if matcap is missing

	#endif

	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;

	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>

}
`;var Of=`
#define NORMAL

#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )

	varying vec3 vViewPosition;

#endif

#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>

void main() {

	#include <uv_vertex>
	#include <batching_vertex>

	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>

	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>

#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )

	vViewPosition = - mvPosition.xyz;

#endif

}
`,Gf=`
#define NORMAL

uniform float opacity;

#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )

	varying vec3 vViewPosition;

#endif

#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>

void main() {

	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );

	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>

	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );

	#ifdef OPAQUE

		gl_FragColor.a = 1.0;

	#endif

}
`;var Vf=`
#define PHONG

varying vec3 vViewPosition;

#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>

void main() {

	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>

	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>

	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>

	vViewPosition = - mvPosition.xyz;

	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>

}
`,Hf=`
#define PHONG

uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;

#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>

void main() {

	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>

	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;

	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>

	// accumulation
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>

	// modulation
	#include <aomap_fragment>

	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;

	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>

}
`;var Wf=`
#define STANDARD

varying vec3 vViewPosition;

#ifdef USE_TRANSMISSION

	varying vec3 vWorldPosition;

#endif

#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>

void main() {

	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>

	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>

	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>

	vViewPosition = - mvPosition.xyz;

	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>

#ifdef USE_TRANSMISSION

	vWorldPosition = worldPosition.xyz;

#endif
}
`,Xf=`
#define STANDARD

#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif

uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;

#ifdef IOR
	uniform float ior;
#endif

#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;

	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif

	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif

#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif

#ifdef USE_DISPERSION
	uniform float dispersion;
#endif

#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif

#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;

	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif

	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif

#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;

	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif

varying vec3 vViewPosition;

#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>

void main() {

	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>

	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;

	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>

	// accumulation
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>

	// modulation
	#include <aomap_fragment>

	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;

	#include <transmission_fragment>

	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;

	#ifdef USE_SHEEN

		// Sheen energy compensation approximation calculation can be found at the end of
		// https://drive.google.com/file/d/1T0D1VSyR4AllqIJTQAraEIzjlb5h4FKH/view?usp=sharing
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );

		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;

	#endif

	#ifdef USE_CLEARCOAT

		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );

		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );

		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;

	#endif

	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>

}
`;var qf=`
#define TOON

varying vec3 vViewPosition;

#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>

void main() {

	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>

	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>

	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>

	vViewPosition = - mvPosition.xyz;

	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>

}
`,Yf=`
#define TOON

uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;

#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>

void main() {

	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>

	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;

	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>

	// accumulation
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>

	// modulation
	#include <aomap_fragment>

	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;

	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>

}
`;var Kf=`
uniform float size;
uniform float scale;

#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>

#ifdef USE_POINTS_UV

	varying vec2 vUv;
	uniform mat3 uvTransform;

#endif

void main() {

	#ifdef USE_POINTS_UV

		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;

	#endif

	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>

	gl_PointSize = size;

	#ifdef USE_SIZEATTENUATION

		bool isPerspective = isPerspectiveMatrix( projectionMatrix );

		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );

	#endif

	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>

}
`,jf=`
uniform vec3 diffuse;
uniform float opacity;

#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>

void main() {

	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>

	vec3 outgoingLight = vec3( 0.0 );

	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>

	outgoingLight = diffuseColor.rgb;

	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>

}
`;var Zf=`
#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>

void main() {

	#include <batching_vertex>

	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>

	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>

	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>

}
`,Jf=`
uniform vec3 color;
uniform float opacity;

#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>

void main() {

	#include <logdepthbuf_fragment>

	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );

	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>

}
`;var $f=`
uniform float rotation;
uniform vec2 center;

#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>

void main() {

	#include <uv_vertex>

	vec4 mvPosition = modelViewMatrix[ 3 ];

	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );

	#ifndef USE_SIZEATTENUATION

		bool isPerspective = isPerspectiveMatrix( projectionMatrix );

		if ( isPerspective ) scale *= - mvPosition.z;

	#endif

	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;

	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;

	mvPosition.xy += rotatedPosition;

	gl_Position = projectionMatrix * mvPosition;

	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>

}
`,Qf=`
uniform vec3 diffuse;
uniform float opacity;

#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>

void main() {

	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>

	vec3 outgoingLight = vec3( 0.0 );

	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>

	outgoingLight = diffuseColor.rgb;

	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>

}
`;var He={alphahash_fragment:yh,alphahash_pars_fragment:bh,alphamap_fragment:Mh,alphamap_pars_fragment:wh,alphatest_fragment:Sh,alphatest_pars_fragment:Eh,aomap_fragment:Ah,aomap_pars_fragment:Th,batching_pars_vertex:Rh,batching_vertex:Ch,begin_vertex:Ph,beginnormal_vertex:Lh,bsdfs:Uh,iridescence_fragment:Fh,bumpmap_pars_fragment:Dh,clipping_planes_fragment:Ih,clipping_planes_pars_fragment:kh,clipping_planes_pars_vertex:Nh,clipping_planes_vertex:zh,color_fragment:Bh,color_pars_fragment:Oh,color_pars_vertex:Gh,color_vertex:Vh,common:Hh,cube_uv_reflection_fragment:Wh,defaultnormal_vertex:Xh,displacementmap_pars_vertex:qh,displacementmap_vertex:Yh,emissivemap_fragment:Kh,emissivemap_pars_fragment:jh,colorspace_fragment:Zh,colorspace_pars_fragment:Jh,envmap_fragment:$h,envmap_common_pars_fragment:Qh,envmap_pars_fragment:eu,envmap_pars_vertex:tu,envmap_physical_pars_fragment:fu,envmap_vertex:iu,fog_vertex:ru,fog_pars_vertex:nu,fog_fragment:ou,fog_pars_fragment:su,gradientmap_pars_fragment:au,lightmap_pars_fragment:lu,lights_lambert_fragment:cu,lights_lambert_pars_fragment:hu,lights_pars_begin:uu,lights_toon_fragment:du,lights_toon_pars_fragment:pu,lights_phong_fragment:mu,lights_phong_pars_fragment:gu,lights_physical_fragment:vu,lights_physical_pars_fragment:xu,lights_fragment_begin:_u,lights_fragment_maps:yu,lights_fragment_end:bu,logdepthbuf_fragment:Mu,logdepthbuf_pars_fragment:wu,logdepthbuf_pars_vertex:Su,logdepthbuf_vertex:Eu,map_fragment:Au,map_pars_fragment:Tu,map_particle_fragment:Ru,map_particle_pars_fragment:Cu,metalnessmap_fragment:Pu,metalnessmap_pars_fragment:Lu,morphinstance_vertex:Uu,morphcolor_vertex:Fu,morphnormal_vertex:Du,morphtarget_pars_vertex:Iu,morphtarget_vertex:ku,normal_fragment_begin:Nu,normal_fragment_maps:zu,normal_pars_fragment:Bu,normal_pars_vertex:Ou,normal_vertex:Gu,normalmap_pars_fragment:Vu,clearcoat_normal_fragment_begin:Hu,clearcoat_normal_fragment_maps:Wu,clearcoat_pars_fragment:Xu,iridescence_pars_fragment:qu,opaque_fragment:Yu,packing:Ku,premultiplied_alpha_fragment:ju,project_vertex:Zu,dithering_fragment:Ju,dithering_pars_fragment:$u,roughnessmap_fragment:Qu,roughnessmap_pars_fragment:ef,shadowmap_pars_fragment:tf,shadowmap_pars_vertex:rf,shadowmap_vertex:nf,shadowmask_pars_fragment:of,skinbase_vertex:sf,skinning_pars_vertex:af,skinning_vertex:lf,skinnormal_vertex:cf,specularmap_fragment:hf,specularmap_pars_fragment:uf,tonemapping_fragment:ff,tonemapping_pars_fragment:df,transmission_fragment:pf,transmission_pars_fragment:mf,uv_pars_fragment:gf,uv_pars_vertex:vf,uv_vertex:xf,worldpos_vertex:_f,background_vert:yf,background_frag:bf,backgroundCube_vert:Mf,backgroundCube_frag:wf,cube_vert:Sf,cube_frag:Ef,depth_vert:Af,depth_frag:Tf,distanceRGBA_vert:Rf,distanceRGBA_frag:Cf,equirect_vert:Pf,equirect_frag:Lf,linedashed_vert:Uf,linedashed_frag:Ff,meshbasic_vert:Df,meshbasic_frag:If,meshlambert_vert:kf,meshlambert_frag:Nf,meshmatcap_vert:zf,meshmatcap_frag:Bf,meshnormal_vert:Of,meshnormal_frag:Gf,meshphong_vert:Vf,meshphong_frag:Hf,meshphysical_vert:Wf,meshphysical_frag:Xf,meshtoon_vert:qf,meshtoon_frag:Yf,points_vert:Kf,points_frag:jf,shadow_vert:Zf,shadow_frag:Jf,sprite_vert:$f,sprite_frag:Qf};var le={common:{diffuse:{value:new Be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Fe}},envmap:{envMap:{value:null},envMapRotation:{value:new Fe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Fe},normalScale:{value:new pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Be(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0},uvTransform:{value:new Fe}},sprite:{diffuse:{value:new Be(16777215)},opacity:{value:1},center:{value:new pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}}};var Ei={basic:{uniforms:Kt([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.fog]),vertexShader:He.meshbasic_vert,fragmentShader:He.meshbasic_frag},lambert:{uniforms:Kt([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.fog,le.lights,{emissive:{value:new Be(0)}}]),vertexShader:He.meshlambert_vert,fragmentShader:He.meshlambert_frag},phong:{uniforms:Kt([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.fog,le.lights,{emissive:{value:new Be(0)},specular:{value:new Be(1118481)},shininess:{value:30}}]),vertexShader:He.meshphong_vert,fragmentShader:He.meshphong_frag},standard:{uniforms:Kt([le.common,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.roughnessmap,le.metalnessmap,le.fog,le.lights,{emissive:{value:new Be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag},toon:{uniforms:Kt([le.common,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.gradientmap,le.fog,le.lights,{emissive:{value:new Be(0)}}]),vertexShader:He.meshtoon_vert,fragmentShader:He.meshtoon_frag},matcap:{uniforms:Kt([le.common,le.bumpmap,le.normalmap,le.displacementmap,le.fog,{matcap:{value:null}}]),vertexShader:He.meshmatcap_vert,fragmentShader:He.meshmatcap_frag},points:{uniforms:Kt([le.points,le.fog]),vertexShader:He.points_vert,fragmentShader:He.points_frag},dashed:{uniforms:Kt([le.common,le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:He.linedashed_vert,fragmentShader:He.linedashed_frag},depth:{uniforms:Kt([le.common,le.displacementmap]),vertexShader:He.depth_vert,fragmentShader:He.depth_frag},normal:{uniforms:Kt([le.common,le.bumpmap,le.normalmap,le.displacementmap,{opacity:{value:1}}]),vertexShader:He.meshnormal_vert,fragmentShader:He.meshnormal_frag},sprite:{uniforms:Kt([le.sprite,le.fog]),vertexShader:He.sprite_vert,fragmentShader:He.sprite_frag},background:{uniforms:{uvTransform:{value:new Fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:He.background_vert,fragmentShader:He.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Fe}},vertexShader:He.backgroundCube_vert,fragmentShader:He.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:He.cube_vert,fragmentShader:He.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:He.equirect_vert,fragmentShader:He.equirect_frag},distanceRGBA:{uniforms:Kt([le.common,le.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:He.distanceRGBA_vert,fragmentShader:He.distanceRGBA_frag},shadow:{uniforms:Kt([le.lights,le.fog,{color:{value:new Be(0)},opacity:{value:1}}]),vertexShader:He.shadow_vert,fragmentShader:He.shadow_frag}};Ei.physical={uniforms:Kt([Ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Fe},clearcoatNormalScale:{value:new pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Fe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Fe},sheen:{value:0},sheenColor:{value:new Be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Fe},transmissionSamplerSize:{value:new pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Fe},attenuationDistance:{value:0},attenuationColor:{value:new Be(0)},specularColor:{value:new Be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Fe},anisotropyVector:{value:new pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Fe}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag};var Ks={r:0,b:0,g:0},Vr=new ai,h0=new Ke;function ed(n,e,t,i,r,o,s){let a=new Be(0),l=o===!0?0:1,c,h,u=null,d=0,p=null;function g(_){let y=_.isScene===!0?_.background:null;return y&&y.isTexture&&(y=(_.backgroundBlurriness>0?t:e).get(y)),y}function v(_){let y=!1,b=g(_);b===null?f(a,l):b&&b.isColor&&(f(b,1),y=!0);let A=n.xr.getEnvironmentBlendMode();A==="additive"?i.buffers.color.setClear(0,0,0,1,s):A==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,s),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(_,y){let b=g(y);b&&(b.isCubeTexture||b.mapping===hr)?(h===void 0&&(h=new je(new wr(1,1,1),new Wt({name:"BackgroundCubeMaterial",uniforms:sr(Ei.backgroundCube.uniforms),vertexShader:Ei.backgroundCube.vertexShader,fragmentShader:Ei.backgroundCube.fragmentShader,side:bt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,T,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),Vr.copy(y.backgroundRotation),Vr.x*=-1,Vr.y*=-1,Vr.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Vr.y*=-1,Vr.z*=-1),h.material.uniforms.envMap.value=b,h.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(h0.makeRotationFromEuler(Vr)),h.material.toneMapped=qe.getTransfer(b.colorSpace)!==tt,(u!==b||d!==b.version||p!==n.toneMapping)&&(h.material.needsUpdate=!0,u=b,d=b.version,p=n.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new je(new Pn(2,2),new Wt({name:"BackgroundMaterial",uniforms:sr(Ei.background.uniforms),vertexShader:Ei.background.vertexShader,fragmentShader:Ei.background.fragmentShader,side:Jt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=qe.getTransfer(b.colorSpace)!==tt,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||d!==b.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,u=b,d=b.version,p=n.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function f(_,y){_.getRGB(Ks,Ns(n)),i.buffers.color.setClear(Ks.r,Ks.g,Ks.b,y,s)}function x(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,y=1){a.set(_),l=y,f(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,f(a,l)},render:v,addToRenderList:m,dispose:x}}function td(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=d(null),o=r,s=!1;function a(w,C,F,D,k){let G=!1,N=u(D,F,C);o!==N&&(o=N,c(o.object)),G=p(w,D,F,k),G&&g(w,D,F,k),k!==null&&e.update(k,n.ELEMENT_ARRAY_BUFFER),(G||s)&&(s=!1,y(w,C,F,D),k!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return n.createVertexArray()}function c(w){return n.bindVertexArray(w)}function h(w){return n.deleteVertexArray(w)}function u(w,C,F){let D=F.wireframe===!0,k=i[w.id];k===void 0&&(k={},i[w.id]=k);let G=k[C.id];G===void 0&&(G={},k[C.id]=G);let N=G[D];return N===void 0&&(N=d(l()),G[D]=N),N}function d(w){let C=[],F=[],D=[];for(let k=0;k<t;k++)C[k]=0,F[k]=0,D[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:F,attributeDivisors:D,object:w,attributes:{},index:null}}function p(w,C,F,D){let k=o.attributes,G=C.attributes,N=0,H=F.getAttributes();for(let O in H)if(H[O].location>=0){let Q=k[O],oe=G[O];if(oe===void 0&&(O==="instanceMatrix"&&w.instanceMatrix&&(oe=w.instanceMatrix),O==="instanceColor"&&w.instanceColor&&(oe=w.instanceColor)),Q===void 0||Q.attribute!==oe||oe&&Q.data!==oe.data)return!0;N++}return o.attributesNum!==N||o.index!==D}function g(w,C,F,D){let k={},G=C.attributes,N=0,H=F.getAttributes();for(let O in H)if(H[O].location>=0){let Q=G[O];Q===void 0&&(O==="instanceMatrix"&&w.instanceMatrix&&(Q=w.instanceMatrix),O==="instanceColor"&&w.instanceColor&&(Q=w.instanceColor));let oe={};oe.attribute=Q,Q&&Q.data&&(oe.data=Q.data),k[O]=oe,N++}o.attributes=k,o.attributesNum=N,o.index=D}function v(){let w=o.newAttributes;for(let C=0,F=w.length;C<F;C++)w[C]=0}function m(w){f(w,0)}function f(w,C){let F=o.newAttributes,D=o.enabledAttributes,k=o.attributeDivisors;F[w]=1,D[w]===0&&(n.enableVertexAttribArray(w),D[w]=1),k[w]!==C&&(n.vertexAttribDivisor(w,C),k[w]=C)}function x(){let w=o.newAttributes,C=o.enabledAttributes;for(let F=0,D=C.length;F<D;F++)C[F]!==w[F]&&(n.disableVertexAttribArray(F),C[F]=0)}function _(w,C,F,D,k,G,N){N===!0?n.vertexAttribIPointer(w,C,F,k,G):n.vertexAttribPointer(w,C,F,D,k,G)}function y(w,C,F,D){v();let k=D.attributes,G=F.getAttributes(),N=C.defaultAttributeValues;for(let H in G){let O=G[H];if(O.location>=0){let J=k[H];if(J===void 0&&(H==="instanceMatrix"&&w.instanceMatrix&&(J=w.instanceMatrix),H==="instanceColor"&&w.instanceColor&&(J=w.instanceColor)),J!==void 0){let Q=J.normalized,oe=J.itemSize,me=e.get(J);if(me===void 0)continue;let Ie=me.buffer,Ze=me.type,Ve=me.bytesPerElement,K=Ze===n.INT||Ze===n.UNSIGNED_INT||J.gpuType===Zr;if(J.isInterleavedBufferAttribute){let j=J.data,ee=j.stride,Me=J.offset;if(j.isInstancedInterleavedBuffer){for(let fe=0;fe<O.locationSize;fe++)f(O.location+fe,j.meshPerAttribute);w.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let fe=0;fe<O.locationSize;fe++)m(O.location+fe);n.bindBuffer(n.ARRAY_BUFFER,Ie);for(let fe=0;fe<O.locationSize;fe++)_(O.location+fe,oe/O.locationSize,Ze,Q,ee*Ve,(Me+oe/O.locationSize*fe)*Ve,K)}else{if(J.isInstancedBufferAttribute){for(let j=0;j<O.locationSize;j++)f(O.location+j,J.meshPerAttribute);w.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let j=0;j<O.locationSize;j++)m(O.location+j);n.bindBuffer(n.ARRAY_BUFFER,Ie);for(let j=0;j<O.locationSize;j++)_(O.location+j,oe/O.locationSize,Ze,Q,oe*Ve,oe/O.locationSize*j*Ve,K)}}else if(N!==void 0){let Q=N[H];if(Q!==void 0)switch(Q.length){case 2:n.vertexAttrib2fv(O.location,Q);break;case 3:n.vertexAttrib3fv(O.location,Q);break;case 4:n.vertexAttrib4fv(O.location,Q);break;default:n.vertexAttrib1fv(O.location,Q)}}}}x()}function b(){L();for(let w in i){let C=i[w];for(let F in C){let D=C[F];for(let k in D)h(D[k].object),delete D[k];delete C[F]}delete i[w]}}function A(w){if(i[w.id]===void 0)return;let C=i[w.id];for(let F in C){let D=C[F];for(let k in D)h(D[k].object),delete D[k];delete C[F]}delete i[w.id]}function T(w){for(let C in i){let F=i[C];if(F[w.id]===void 0)continue;let D=F[w.id];for(let k in D)h(D[k].object),delete D[k];delete F[w.id]}}function L(){S(),s=!0,o!==r&&(o=r,c(o.object))}function S(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:L,resetDefaultState:S,dispose:b,releaseStatesOfGeometry:A,releaseStatesOfProgram:T,initAttributes:v,enableAttribute:m,disableUnusedAttributes:x}}function id(n,e,t){let i;function r(c){i=c}function o(c,h){n.drawArrays(i,c,h),t.update(h,i,1)}function s(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),t.update(h,i,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];t.update(p,i,1)}function l(c,h,u,d){if(u===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)s(c[g],h[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*d[v];t.update(g,i,1)}}this.setMode=r,this.render=o,this.renderInstances=s,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function rd(n,e,t,i){let r;function o(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function s(T){return!(T!==at&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let L=T===Gi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==ht&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Vt&&!L)}function l(T){if(T==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),b=g>0,A=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:s,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:x,maxVaryings:_,maxFragmentUniforms:y,vertexTextures:b,maxSamples:A}}function nd(n){let e=this,t=null,i=0,r=!1,o=!1,s=new ki,a=new Fe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||i!==0||r;return r=d,i=u.length,p},this.beginShadows=function(){o=!0,h(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,p){let g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,f=n.get(u);if(!r||g===null||g.length===0||o&&!m)o?h(null):c();else{let x=o?0:i,_=x*4,y=f.clippingState||null;l.value=y,y=h(g,d,_,p);for(let b=0;b!==_;++b)y[b]=t[b];f.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,p,g){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=l.value,g!==!0||m===null){let f=p+v*4,x=d.matrixWorldInverse;a.getNormalMatrix(x),(m===null||m.length<f)&&(m=new Float32Array(f));for(let _=0,y=p;_!==v;++_,y+=4)s.copy(u[_]).applyMatrix4(x,a),s.normal.toArray(m,y),m[y+3]=s.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function od(n){let e=new WeakMap;function t(s,a){return a===qn?s.mapping=Ci:a===Yn&&(s.mapping=Oi),s}function i(s){if(s&&s.isTexture){let a=s.mapping;if(a===qn||a===Yn)if(e.has(s)){let l=e.get(s).texture;return t(l,s.mapping)}else{let l=s.image;if(l&&l.height>0){let c=new Bs(l.height);return c.fromEquirectangularTexture(n,s),e.set(s,c),s.addEventListener("dispose",r),t(c.texture,s.mapping)}else return null}}return s}function r(s){let a=s.target;a.removeEventListener("dispose",r);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function o(){e=new WeakMap}return{get:i,dispose:o}}var Un=4,sd=[.125,.215,.35,.446,.526,.582],Wr=20,fl=new gi,ad=new Be,dl=null,pl=0,ml=0,gl=!1,Hr=(1+Math.sqrt(5))/2,Ln=1/Hr,ld=[new P(-Hr,Ln,0),new P(Hr,Ln,0),new P(-Ln,0,Hr),new P(Ln,0,Hr),new P(0,Hr,-Ln),new P(0,Hr,Ln),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],u0=new P,Do=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,o={}){let{size:s=256,position:a=u0}=o;dl=this._renderer.getRenderTarget(),pl=this._renderer.getActiveCubeFace(),ml=this._renderer.getActiveMipmapLevel(),gl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(s);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,r,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ud(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(dl,pl,ml),this._renderer.xr.enabled=gl,e.scissorTest=!1,js(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ci||e.mapping===Oi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),dl=this._renderer.getRenderTarget(),pl=this._renderer.getActiveCubeFace(),ml=this._renderer.getActiveMipmapLevel(),gl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:pt,minFilter:pt,generateMipmaps:!1,type:Gi,format:at,colorSpace:ri,depthBuffer:!1},r=cd(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=cd(e,t,i);let{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=f0(o)),this._blurMaterial=d0(o,e,t)}return r}_compileMaterial(e){let t=new je(this._lodPlanes[0],e);this._renderer.compile(t,fl)}_sceneToCubeUV(e,t,i,r,o){let l=new Ft(90,1,t,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,p=u.toneMapping;u.getClearColor(ad),u.toneMapping=ii,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(r),u.clearDepth(),u.setRenderTarget(null));let v=new xn({name:"PMREM.Background",side:bt,depthWrite:!1,depthTest:!1}),m=new je(new wr,v),f=!1,x=e.background;x?x.isColor&&(v.color.copy(x),e.background=null,f=!0):(v.color.copy(ad),f=!0);for(let _=0;_<6;_++){let y=_%3;y===0?(l.up.set(0,c[_],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x+h[_],o.y,o.z)):y===1?(l.up.set(0,0,c[_]),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y+h[_],o.z)):(l.up.set(0,c[_],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y,o.z+h[_]));let b=this._cubeSize;js(r,y*b,_>2?b:0,b,b),u.setRenderTarget(r),f&&u.render(m,l),u.render(e,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=p,u.autoClear=d,e.background=x}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===Ci||e.mapping===Oi;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=ud()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=hd());let o=r?this._cubemapMaterial:this._equirectMaterial,s=new je(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=e;let l=this._cubeSize;js(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(s,fl)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let o=1;o<r;o++){let s=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=ld[(r-o-1)%ld.length];this._blur(e,o-1,o,s,a)}t.autoClear=i}_blur(e,t,i,r,o){let s=this._pingPongRenderTarget;this._halfBlur(e,s,t,i,r,"latitudinal",o),this._halfBlur(s,e,i,i,r,"longitudinal",o)}_halfBlur(e,t,i,r,o,s,a){let l=this._renderer,c=this._blurMaterial;s!=="latitudinal"&&s!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new je(this._lodPlanes[r],c),d=c.uniforms,p=this._sizeLods[i]-1,g=isFinite(o)?Math.PI/(2*p):2*Math.PI/(2*Wr-1),v=o/g,m=isFinite(o)?1+Math.floor(h*v):Wr;m>Wr&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Wr}`);let f=[],x=0;for(let T=0;T<Wr;++T){let L=T/v,S=Math.exp(-L*L/2);f.push(S),T===0?x+=S:T<m&&(x+=2*S)}for(let T=0;T<f.length;T++)f[T]=f[T]/x;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=s==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:_}=this;d.dTheta.value=g,d.mipInt.value=_-i;let y=this._sizeLods[r],b=3*y*(r>_-Un?r-_+Un:0),A=4*(this._cubeSize-y);js(t,b,A,3*y,2*y),l.setRenderTarget(t),l.render(u,fl)}};function f0(n){let e=[],t=[],i=[],r=n,o=n-Un+1+sd.length;for(let s=0;s<o;s++){let a=Math.pow(2,r);t.push(a);let l=1/a;s>n-Un?l=sd[s-n+Un-1]:s===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,v=3,m=2,f=1,x=new Float32Array(v*g*p),_=new Float32Array(m*g*p),y=new Float32Array(f*g*p);for(let A=0;A<p;A++){let T=A%3*2/3-1,L=A>2?0:-1,S=[T,L,0,T+2/3,L,0,T+2/3,L+1,0,T,L,0,T+2/3,L+1,0,T,L+1,0];x.set(S,v*g*A),_.set(d,m*g*A);let w=[A,A,A,A,A,A];y.set(w,f*g*A)}let b=new it;b.setAttribute("position",new ye(x,v)),b.setAttribute("uv",new ye(_,m)),b.setAttribute("faceIndex",new ye(y,f)),e.push(b),r>Un&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function cd(n,e,t){let i=new vt(n,e,t);return i.texture.mapping=hr,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function js(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function d0(n,e,t){let i=new Float32Array(Wr),r=new P(0,1,0);return new Wt({name:"SphericalGaussianBlur",defines:{n:Wr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:vl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Bt,depthTest:!1,depthWrite:!1})}function hd(){return new Wt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:vl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Bt,depthTest:!1,depthWrite:!1})}function ud(){return new Wt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:vl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Bt,depthTest:!1,depthWrite:!1})}function vl(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function fd(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===qn||l===Yn,h=l===Ci||l===Oi;if(c||h){let u=e.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Do(n)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let p=a.image;return c&&p&&p.height>0||h&&p&&r(p)?(t===null&&(t=new Do(n)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",o),u.texture):null}}}return a}function r(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function o(a){let l=a.target;l.removeEventListener("dispose",o);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function s(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:s}}function dd(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&pr("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function pd(n,e,t,i){let r={},o=new WeakMap;function s(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",s),delete r[d.id];let p=o.get(d);p&&(e.remove(p),o.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return r[d.id]===!0||(d.addEventListener("dispose",s),r[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let p in d)e.update(d[p],n.ARRAY_BUFFER)}function c(u){let d=[],p=u.index,g=u.attributes.position,v=0;if(p!==null){let x=p.array;v=p.version;for(let _=0,y=x.length;_<y;_+=3){let b=x[_+0],A=x[_+1],T=x[_+2];d.push(b,A,A,T,T,b)}}else if(g!==void 0){let x=g.array;v=g.version;for(let _=0,y=x.length/3-1;_<y;_+=3){let b=_+0,A=_+1,T=_+2;d.push(b,A,A,T,T,b)}}else return;let m=new(gs(d)?yn:_n)(d,1);m.version=v;let f=o.get(u);f&&e.remove(f),o.set(u,m)}function h(u){let d=o.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&c(u)}else c(u);return o.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function md(n,e,t){let i;function r(d){i=d}let o,s;function a(d){o=d.type,s=d.bytesPerElement}function l(d,p){n.drawElements(i,p,o,d*s),t.update(p,i,1)}function c(d,p,g){g!==0&&(n.drawElementsInstanced(i,p,o,d*s,g),t.update(p,i,g))}function h(d,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,o,d,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];t.update(m,i,1)}function u(d,p,g,v){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)c(d[f]/s,p[f],v[f]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,o,d,0,v,0,g);let f=0;for(let x=0;x<g;x++)f+=p[x]*v[x];t.update(f,i,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function gd(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,s,a){switch(t.calls++,s){case n.TRIANGLES:t.triangles+=a*(o/3);break;case n.LINES:t.lines+=a*(o/2);break;case n.LINE_STRIP:t.lines+=a*(o-1);break;case n.LINE_LOOP:t.lines+=a*o;break;case n.POINTS:t.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",s);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function vd(n,e,t){let i=new WeakMap,r=new Je;function o(s,a,l){let c=s.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==u){let S=function(){T.dispose(),i.delete(a),a.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],_=0;p===!0&&(_=1),g===!0&&(_=2),v===!0&&(_=3);let y=a.attributes.position.count*_,b=1;y>e.maxTextureSize&&(b=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let A=new Float32Array(y*b*4*u),T=new Ui(A,y,b,u);T.type=Vt,T.needsUpdate=!0;let L=_*4;for(let w=0;w<u;w++){let C=m[w],F=f[w],D=x[w],k=y*b*4*w;for(let G=0;G<C.count;G++){let N=G*L;p===!0&&(r.fromBufferAttribute(C,G),A[k+N+0]=r.x,A[k+N+1]=r.y,A[k+N+2]=r.z,A[k+N+3]=0),g===!0&&(r.fromBufferAttribute(F,G),A[k+N+4]=r.x,A[k+N+5]=r.y,A[k+N+6]=r.z,A[k+N+7]=0),v===!0&&(r.fromBufferAttribute(D,G),A[k+N+8]=r.x,A[k+N+9]=r.y,A[k+N+10]=r.z,A[k+N+11]=D.itemSize===4?r.w:1)}}d={count:u,texture:T,size:new pe(y,b)},i.set(a,d),a.addEventListener("dispose",S)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",s.morphTexture,t);else{let p=0;for(let v=0;v<c.length;v++)p+=c[v];let g=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:o}}function xd(n,e,t,i){let r=new WeakMap;function o(l){let c=i.render.frame,h=l.geometry,u=e.get(l,h);if(r.get(u)!==c&&(e.update(u),r.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==c&&(d.update(),r.set(d,c))}return u}function s(){r=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:o,dispose:s}}var Ad=new Mt,_d=new Ni(1,1),Td=new Ui,Rd=new _s,Cd=new En,yd=[],bd=[],Md=new Float32Array(16),wd=new Float32Array(9),Sd=new Float32Array(4);function Fn(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,o=yd[r];if(o===void 0&&(o=new Float32Array(r),yd[r]=o),e!==0){i.toArray(o,0);for(let s=1,a=0;s!==e;++s)a+=t,n[s].toArray(o,a)}return o}function Nt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function zt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Zs(n,e){let t=bd[e];t===void 0&&(t=new Int32Array(e),bd[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function p0(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function m0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;n.uniform2fv(this.addr,e),zt(t,e)}}function g0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Nt(t,e))return;n.uniform3fv(this.addr,e),zt(t,e)}}function v0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;n.uniform4fv(this.addr,e),zt(t,e)}}function x0(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Nt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),zt(t,e)}else{if(Nt(t,i))return;Sd.set(i),n.uniformMatrix2fv(this.addr,!1,Sd),zt(t,i)}}function _0(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Nt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),zt(t,e)}else{if(Nt(t,i))return;wd.set(i),n.uniformMatrix3fv(this.addr,!1,wd),zt(t,i)}}function y0(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Nt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),zt(t,e)}else{if(Nt(t,i))return;Md.set(i),n.uniformMatrix4fv(this.addr,!1,Md),zt(t,i)}}function b0(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function M0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;n.uniform2iv(this.addr,e),zt(t,e)}}function w0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nt(t,e))return;n.uniform3iv(this.addr,e),zt(t,e)}}function S0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;n.uniform4iv(this.addr,e),zt(t,e)}}function E0(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function A0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;n.uniform2uiv(this.addr,e),zt(t,e)}}function T0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nt(t,e))return;n.uniform3uiv(this.addr,e),zt(t,e)}}function R0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;n.uniform4uiv(this.addr,e),zt(t,e)}}function C0(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let o;this.type===n.SAMPLER_2D_SHADOW?(_d.compareFunction=sn,o=_d):o=Ad,t.setTexture2D(e||o,r)}function P0(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Rd,r)}function L0(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||Cd,r)}function U0(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Td,r)}function F0(n){switch(n){case 5126:return p0;case 35664:return m0;case 35665:return g0;case 35666:return v0;case 35674:return x0;case 35675:return _0;case 35676:return y0;case 5124:case 35670:return b0;case 35667:case 35671:return M0;case 35668:case 35672:return w0;case 35669:case 35673:return S0;case 5125:return E0;case 36294:return A0;case 36295:return T0;case 36296:return R0;case 35678:case 36198:case 36298:case 36306:case 35682:return C0;case 35679:case 36299:case 36307:return P0;case 35680:case 36300:case 36308:case 36293:return L0;case 36289:case 36303:case 36311:case 36292:return U0}}function D0(n,e){n.uniform1fv(this.addr,e)}function I0(n,e){let t=Fn(e,this.size,2);n.uniform2fv(this.addr,t)}function k0(n,e){let t=Fn(e,this.size,3);n.uniform3fv(this.addr,t)}function N0(n,e){let t=Fn(e,this.size,4);n.uniform4fv(this.addr,t)}function z0(n,e){let t=Fn(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function B0(n,e){let t=Fn(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function O0(n,e){let t=Fn(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function G0(n,e){n.uniform1iv(this.addr,e)}function V0(n,e){n.uniform2iv(this.addr,e)}function H0(n,e){n.uniform3iv(this.addr,e)}function W0(n,e){n.uniform4iv(this.addr,e)}function X0(n,e){n.uniform1uiv(this.addr,e)}function q0(n,e){n.uniform2uiv(this.addr,e)}function Y0(n,e){n.uniform3uiv(this.addr,e)}function K0(n,e){n.uniform4uiv(this.addr,e)}function j0(n,e,t){let i=this.cache,r=e.length,o=Zs(t,r);Nt(i,o)||(n.uniform1iv(this.addr,o),zt(i,o));for(let s=0;s!==r;++s)t.setTexture2D(e[s]||Ad,o[s])}function Z0(n,e,t){let i=this.cache,r=e.length,o=Zs(t,r);Nt(i,o)||(n.uniform1iv(this.addr,o),zt(i,o));for(let s=0;s!==r;++s)t.setTexture3D(e[s]||Rd,o[s])}function J0(n,e,t){let i=this.cache,r=e.length,o=Zs(t,r);Nt(i,o)||(n.uniform1iv(this.addr,o),zt(i,o));for(let s=0;s!==r;++s)t.setTextureCube(e[s]||Cd,o[s])}function $0(n,e,t){let i=this.cache,r=e.length,o=Zs(t,r);Nt(i,o)||(n.uniform1iv(this.addr,o),zt(i,o));for(let s=0;s!==r;++s)t.setTexture2DArray(e[s]||Td,o[s])}function Q0(n){switch(n){case 5126:return D0;case 35664:return I0;case 35665:return k0;case 35666:return N0;case 35674:return z0;case 35675:return B0;case 35676:return O0;case 5124:case 35670:return G0;case 35667:case 35671:return V0;case 35668:case 35672:return H0;case 35669:case 35673:return W0;case 5125:return X0;case 36294:return q0;case 36295:return Y0;case 36296:return K0;case 35678:case 36198:case 36298:case 36306:case 35682:return j0;case 35679:case 36299:case 36307:return Z0;case 35680:case 36300:case 36308:case 36293:return J0;case 36289:case 36303:case 36311:case 36292:return $0}}var _l=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=F0(t.type)}},yl=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Q0(t.type)}},bl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let o=0,s=r.length;o!==s;++o){let a=r[o];a.setValue(e,t[a.id],i)}}},xl=/(\w+)(\])?(\[|\.)?/g;function Ed(n,e){n.seq.push(e),n.map[e.id]=e}function eg(n,e,t){let i=n.name,r=i.length;for(xl.lastIndex=0;;){let o=xl.exec(i),s=xl.lastIndex,a=o[1],l=o[2]==="]",c=o[3];if(l&&(a=a|0),c===void 0||c==="["&&s+2===r){Ed(t,c===void 0?new _l(a,n,e):new yl(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new bl(a),Ed(t,u)),t=u}}}var Er=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let o=e.getActiveUniform(t,r),s=e.getUniformLocation(t,o.name);eg(o,s,this)}}setValue(e,t,i,r){let o=this.map[t];o!==void 0&&o.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let o=0,s=t.length;o!==s;++o){let a=t[o],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,o=e.length;r!==o;++r){let s=e[r];s.id in t&&i.push(s)}return i}};function Ml(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var tg=37297,ig=0;function rg(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),o=Math.min(e+6,t.length);for(let s=r;s<o;s++){let a=s+1;i.push(`${a===e?">":" "} ${a}: ${t[s]}`)}return i.join(`
`)}var Pd=new Fe;function ng(n){qe._getMatrix(Pd,qe.workingColorSpace,n);let e=`mat3( ${Pd.elements.map(t=>t.toFixed(4))} )`;switch(qe.getTransfer(n)){case Dr:return[e,"LinearTransferOETF"];case tt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Ld(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),o=(n.getShaderInfoLog(e)||"").trim();if(i&&o==="")return"";let s=/ERROR: 0:(\d+)/.exec(o);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+o+`

`+rg(n.getShaderSource(e),a)}else return o}function og(n,e){let t=ng(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function sg(n,e){let t;switch(e){case Cc:t="Linear";break;case Pc:t="Reinhard";break;case Lc:t="Cineon";break;case Uc:t="ACESFilmic";break;case Dc:t="AgX";break;case Ic:t="Neutral";break;case Fc:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Js=new P;function ag(){qe.getLuminanceCoefficients(Js);let n=Js.x.toFixed(4),e=Js.y.toFixed(4),t=Js.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function lg(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Io).join(`
`)}function cg(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function hg(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let o=n.getActiveAttrib(e,r),s=o.name,a=1;o.type===n.FLOAT_MAT2&&(a=2),o.type===n.FLOAT_MAT3&&(a=3),o.type===n.FLOAT_MAT4&&(a=4),t[s]={type:o.type,location:n.getAttribLocation(e,s),locationSize:a}}return t}function Io(n){return n!==""}function Ud(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Fd(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var ug=/^[ \t]*#include +<([\w\d./]+)>/gm;function wl(n){return n.replace(ug,dg)}var fg=new Map;function dg(n,e){let t=He[e];if(t===void 0){let i=fg.get(e);if(i!==void 0)t=He[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return wl(t)}var pg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Dd(n){return n.replace(pg,mg)}function mg(n,e,t,i){let r="";for(let o=parseInt(e);o<parseInt(t);o++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return r}function Id(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function gg(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===$o?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===lc?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Ri&&(e="SHADOWMAP_TYPE_VSM"),e}function vg(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ci:case Oi:e="ENVMAP_TYPE_CUBE";break;case hr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function xg(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Oi&&(e="ENVMAP_MODE_REFRACTION"),e}function _g(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case ss:e="ENVMAP_BLENDING_MULTIPLY";break;case Tc:e="ENVMAP_BLENDING_MIX";break;case Rc:e="ENVMAP_BLENDING_ADD";break}return e}function yg(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function kd(n,e,t,i){let r=n.getContext(),o=t.defines,s=t.vertexShader,a=t.fragmentShader,l=gg(t),c=vg(t),h=xg(t),u=_g(t),d=yg(t),p=lg(t),g=cg(o),v=r.createProgram(),m,f,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Io).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Io).join(`
`),f.length>0&&(f+=`
`)):(m=[Id(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Io).join(`
`),f=[Id(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ii?"#define TONE_MAPPING":"",t.toneMapping!==ii?He.tonemapping_pars_fragment:"",t.toneMapping!==ii?sg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",He.colorspace_pars_fragment,og("linearToOutputTexel",t.outputColorSpace),ag(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Io).join(`
`)),s=wl(s),s=Ud(s,t),s=Fd(s,t),a=wl(a),a=Ud(a,t),a=Fd(a,t),s=Dd(s),a=Dd(a),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===ni?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ni?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let _=x+m+s,y=x+f+a,b=Ml(r,r.VERTEX_SHADER,_),A=Ml(r,r.FRAGMENT_SHADER,y);r.attachShader(v,b),r.attachShader(v,A),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function T(C){if(n.debug.checkShaderErrors){let F=r.getProgramInfoLog(v)||"",D=r.getShaderInfoLog(b)||"",k=r.getShaderInfoLog(A)||"",G=F.trim(),N=D.trim(),H=k.trim(),O=!0,J=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(O=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,v,b,A);else{let Q=Ld(r,b,"vertex"),oe=Ld(r,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+G+`
`+Q+`
`+oe)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(N===""||H==="")&&(J=!1);J&&(C.diagnostics={runnable:O,programLog:G,vertexShader:{log:N,prefix:m},fragmentShader:{log:H,prefix:f}})}r.deleteShader(b),r.deleteShader(A),L=new Er(r,v),S=hg(r,v)}let L;this.getUniforms=function(){return L===void 0&&T(this),L};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=r.getProgramParameter(v,tg)),w},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ig++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=b,this.fragmentShader=A,this}var bg=0,$s=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),o=this._getShaderStage(i),s=this._getShaderCacheForMaterial(e);return s.has(r)===!1&&(s.add(r),r.usedTimes++),s.has(o)===!1&&(s.add(o),o.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Sl(e),t.set(e,i)),i}},Sl=class{constructor(e){this.id=bg++,this.code=e,this.usedTimes=0}};function Nd(n,e,t,i,r,o,s){let a=new dn,l=new $s,c=new Set,h=[],u=r.logarithmicDepthBuffer,d=r.vertexTextures,p=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,w,C,F,D){let k=F.fog,G=D.geometry,N=S.isMeshStandardMaterial?F.environment:null,H=(S.isMeshStandardMaterial?t:e).get(S.envMap||N),O=H&&H.mapping===hr?H.image.height:null,J=g[S.type];S.precision!==null&&(p=r.getMaxPrecision(S.precision),p!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));let Q=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,oe=Q!==void 0?Q.length:0,me=0;G.morphAttributes.position!==void 0&&(me=1),G.morphAttributes.normal!==void 0&&(me=2),G.morphAttributes.color!==void 0&&(me=3);let Ie,Ze,Ve,K;if(J){let st=Ei[J];Ie=st.vertexShader,Ze=st.fragmentShader}else Ie=S.vertexShader,Ze=S.fragmentShader,l.update(S),Ve=l.getVertexShaderID(S),K=l.getFragmentShaderID(S);let j=n.getRenderTarget(),ee=n.state.buffers.depth.getReversed(),Me=D.isInstancedMesh===!0,fe=D.isBatchedMesh===!0,Ye=!!S.map,Pt=!!S.matcap,U=!!H,ut=!!S.aoMap,ke=!!S.lightMap,Ue=!!S.bumpMap,xe=!!S.normalMap,ot=!!S.displacementMap,ge=!!S.emissiveMap,Oe=!!S.metalnessMap,Lt=!!S.roughnessMap,Ct=S.anisotropy>0,R=S.clearcoat>0,M=S.dispersion>0,V=S.iridescence>0,Y=S.sheen>0,$=S.transmission>0,q=Ct&&!!S.anisotropyMap,Te=R&&!!S.clearcoatMap,se=R&&!!S.clearcoatNormalMap,Se=R&&!!S.clearcoatRoughnessMap,Ee=V&&!!S.iridescenceMap,re=V&&!!S.iridescenceThicknessMap,ue=Y&&!!S.sheenColorMap,Ne=Y&&!!S.sheenRoughnessMap,Ae=!!S.specularMap,ce=!!S.specularColorMap,We=!!S.specularIntensityMap,I=$&&!!S.transmissionMap,ne=$&&!!S.thicknessMap,ae=!!S.gradientMap,ve=!!S.alphaMap,te=S.alphaTest>0,Z=!!S.alphaHash,be=!!S.extensions,Ge=ii;S.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Ge=n.toneMapping);let mt={shaderID:J,shaderType:S.type,shaderName:S.name,vertexShader:Ie,fragmentShader:Ze,defines:S.defines,customVertexShaderID:Ve,customFragmentShaderID:K,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:fe,batchingColor:fe&&D._colorsTexture!==null,instancing:Me,instancingColor:Me&&D.instanceColor!==null,instancingMorph:Me&&D.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:j===null?n.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:ri,alphaToCoverage:!!S.alphaToCoverage,map:Ye,matcap:Pt,envMap:U,envMapMode:U&&H.mapping,envMapCubeUVHeight:O,aoMap:ut,lightMap:ke,bumpMap:Ue,normalMap:xe,displacementMap:d&&ot,emissiveMap:ge,normalMapObjectSpace:xe&&S.normalMapType===Oc,normalMapTangentSpace:xe&&S.normalMapType===Bc,metalnessMap:Oe,roughnessMap:Lt,anisotropy:Ct,anisotropyMap:q,clearcoat:R,clearcoatMap:Te,clearcoatNormalMap:se,clearcoatRoughnessMap:Se,dispersion:M,iridescence:V,iridescenceMap:Ee,iridescenceThicknessMap:re,sheen:Y,sheenColorMap:ue,sheenRoughnessMap:Ne,specularMap:Ae,specularColorMap:ce,specularIntensityMap:We,transmission:$,transmissionMap:I,thicknessMap:ne,gradientMap:ae,opaque:S.transparent===!1&&S.blending===Ki&&S.alphaToCoverage===!1,alphaMap:ve,alphaTest:te,alphaHash:Z,combine:S.combine,mapUv:Ye&&v(S.map.channel),aoMapUv:ut&&v(S.aoMap.channel),lightMapUv:ke&&v(S.lightMap.channel),bumpMapUv:Ue&&v(S.bumpMap.channel),normalMapUv:xe&&v(S.normalMap.channel),displacementMapUv:ot&&v(S.displacementMap.channel),emissiveMapUv:ge&&v(S.emissiveMap.channel),metalnessMapUv:Oe&&v(S.metalnessMap.channel),roughnessMapUv:Lt&&v(S.roughnessMap.channel),anisotropyMapUv:q&&v(S.anisotropyMap.channel),clearcoatMapUv:Te&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:se&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Se&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Ee&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:re&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:ue&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:Ne&&v(S.sheenRoughnessMap.channel),specularMapUv:Ae&&v(S.specularMap.channel),specularColorMapUv:ce&&v(S.specularColorMap.channel),specularIntensityMapUv:We&&v(S.specularIntensityMap.channel),transmissionMapUv:I&&v(S.transmissionMap.channel),thicknessMapUv:ne&&v(S.thicknessMap.channel),alphaMapUv:ve&&v(S.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(xe||Ct),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!G.attributes.uv&&(Ye||ve),fog:!!k,useFog:S.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ee,skinning:D.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:oe,morphTextureStride:me,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ge,decodeVideoTexture:Ye&&S.map.isVideoTexture===!0&&qe.getTransfer(S.map.colorSpace)===tt,decodeVideoTextureEmissive:ge&&S.emissiveMap.isVideoTexture===!0&&qe.getTransfer(S.emissiveMap.colorSpace)===tt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===ct,flipSided:S.side===bt,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:be&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(be&&S.extensions.multiDraw===!0||fe)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return mt.vertexUv1s=c.has(1),mt.vertexUv2s=c.has(2),mt.vertexUv3s=c.has(3),c.clear(),mt}function f(S){let w=[];if(S.shaderID?w.push(S.shaderID):(w.push(S.customVertexShaderID),w.push(S.customFragmentShaderID)),S.defines!==void 0)for(let C in S.defines)w.push(C),w.push(S.defines[C]);return S.isRawShaderMaterial===!1&&(x(w,S),_(w,S),w.push(n.outputColorSpace)),w.push(S.customProgramCacheKey),w.join()}function x(S,w){S.push(w.precision),S.push(w.outputColorSpace),S.push(w.envMapMode),S.push(w.envMapCubeUVHeight),S.push(w.mapUv),S.push(w.alphaMapUv),S.push(w.lightMapUv),S.push(w.aoMapUv),S.push(w.bumpMapUv),S.push(w.normalMapUv),S.push(w.displacementMapUv),S.push(w.emissiveMapUv),S.push(w.metalnessMapUv),S.push(w.roughnessMapUv),S.push(w.anisotropyMapUv),S.push(w.clearcoatMapUv),S.push(w.clearcoatNormalMapUv),S.push(w.clearcoatRoughnessMapUv),S.push(w.iridescenceMapUv),S.push(w.iridescenceThicknessMapUv),S.push(w.sheenColorMapUv),S.push(w.sheenRoughnessMapUv),S.push(w.specularMapUv),S.push(w.specularColorMapUv),S.push(w.specularIntensityMapUv),S.push(w.transmissionMapUv),S.push(w.thicknessMapUv),S.push(w.combine),S.push(w.fogExp2),S.push(w.sizeAttenuation),S.push(w.morphTargetsCount),S.push(w.morphAttributeCount),S.push(w.numDirLights),S.push(w.numPointLights),S.push(w.numSpotLights),S.push(w.numSpotLightMaps),S.push(w.numHemiLights),S.push(w.numRectAreaLights),S.push(w.numDirLightShadows),S.push(w.numPointLightShadows),S.push(w.numSpotLightShadows),S.push(w.numSpotLightShadowsWithMaps),S.push(w.numLightProbes),S.push(w.shadowMapType),S.push(w.toneMapping),S.push(w.numClippingPlanes),S.push(w.numClipIntersection),S.push(w.depthPacking)}function _(S,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),w.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),S.push(a.mask)}function y(S){let w=g[S.type],C;if(w){let F=Ei[w];C=ph.clone(F.uniforms)}else C=S.uniforms;return C}function b(S,w){let C;for(let F=0,D=h.length;F<D;F++){let k=h[F];if(k.cacheKey===w){C=k,++C.usedTimes;break}}return C===void 0&&(C=new kd(n,w,S,o),h.push(C)),C}function A(S){if(--S.usedTimes===0){let w=h.indexOf(S);h[w]=h[h.length-1],h.pop(),S.destroy()}}function T(S){l.remove(S)}function L(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:y,acquireProgram:b,releaseProgram:A,releaseShaderCache:T,programs:h,dispose:L}}function zd(){let n=new WeakMap;function e(s){return n.has(s)}function t(s){let a=n.get(s);return a===void 0&&(a={},n.set(s,a)),a}function i(s){n.delete(s)}function r(s,a,l){n.get(s)[a]=l}function o(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:o}}function Mg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Bd(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Od(){let n=[],e=0,t=[],i=[],r=[];function o(){e=0,t.length=0,i.length=0,r.length=0}function s(u,d,p,g,v,m){let f=n[e];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},n[e]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=g,f.renderOrder=u.renderOrder,f.z=v,f.group=m),e++,f}function a(u,d,p,g,v,m){let f=s(u,d,p,g,v,m);p.transmission>0?i.push(f):p.transparent===!0?r.push(f):t.push(f)}function l(u,d,p,g,v,m){let f=s(u,d,p,g,v,m);p.transmission>0?i.unshift(f):p.transparent===!0?r.unshift(f):t.unshift(f)}function c(u,d){t.length>1&&t.sort(u||Mg),i.length>1&&i.sort(d||Bd),r.length>1&&r.sort(d||Bd)}function h(){for(let u=e,d=n.length;u<d;u++){let p=n[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:r,init:o,push:a,unshift:l,finish:h,sort:c}}function Gd(){let n=new WeakMap;function e(i,r){let o=n.get(i),s;return o===void 0?(s=new Od,n.set(i,[s])):r>=o.length?(s=new Od,o.push(s)):s=o[r],s}function t(){n=new WeakMap}return{get:e,dispose:t}}function wg(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new P,color:new Be};break;case"SpotLight":t={position:new P,direction:new P,color:new Be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new Be,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new Be,groundColor:new Be};break;case"RectAreaLight":t={color:new Be,position:new P,halfWidth:new P,halfHeight:new P};break}return n[e.id]=t,t}}}function Sg(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Eg=0;function Ag(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Vd(n){let e=new wg,t=Sg(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new P);let r=new P,o=new Ke,s=new Ke;function a(c){let h=0,u=0,d=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let p=0,g=0,v=0,m=0,f=0,x=0,_=0,y=0,b=0,A=0,T=0;c.sort(Ag);for(let S=0,w=c.length;S<w;S++){let C=c[S],F=C.color,D=C.intensity,k=C.distance,G=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=F.r*D,u+=F.g*D,d+=F.b*D;else if(C.isLightProbe){for(let N=0;N<9;N++)i.probe[N].addScaledVector(C.sh.coefficients[N],D);T++}else if(C.isDirectionalLight){let N=e.get(C);if(N.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let H=C.shadow,O=t.get(C);O.shadowIntensity=H.intensity,O.shadowBias=H.bias,O.shadowNormalBias=H.normalBias,O.shadowRadius=H.radius,O.shadowMapSize=H.mapSize,i.directionalShadow[p]=O,i.directionalShadowMap[p]=G,i.directionalShadowMatrix[p]=C.shadow.matrix,x++}i.directional[p]=N,p++}else if(C.isSpotLight){let N=e.get(C);N.position.setFromMatrixPosition(C.matrixWorld),N.color.copy(F).multiplyScalar(D),N.distance=k,N.coneCos=Math.cos(C.angle),N.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),N.decay=C.decay,i.spot[v]=N;let H=C.shadow;if(C.map&&(i.spotLightMap[b]=C.map,b++,H.updateMatrices(C),C.castShadow&&A++),i.spotLightMatrix[v]=H.matrix,C.castShadow){let O=t.get(C);O.shadowIntensity=H.intensity,O.shadowBias=H.bias,O.shadowNormalBias=H.normalBias,O.shadowRadius=H.radius,O.shadowMapSize=H.mapSize,i.spotShadow[v]=O,i.spotShadowMap[v]=G,y++}v++}else if(C.isRectAreaLight){let N=e.get(C);N.color.copy(F).multiplyScalar(D),N.halfWidth.set(C.width*.5,0,0),N.halfHeight.set(0,C.height*.5,0),i.rectArea[m]=N,m++}else if(C.isPointLight){let N=e.get(C);if(N.color.copy(C.color).multiplyScalar(C.intensity),N.distance=C.distance,N.decay=C.decay,C.castShadow){let H=C.shadow,O=t.get(C);O.shadowIntensity=H.intensity,O.shadowBias=H.bias,O.shadowNormalBias=H.normalBias,O.shadowRadius=H.radius,O.shadowMapSize=H.mapSize,O.shadowCameraNear=H.camera.near,O.shadowCameraFar=H.camera.far,i.pointShadow[g]=O,i.pointShadowMap[g]=G,i.pointShadowMatrix[g]=C.shadow.matrix,_++}i.point[g]=N,g++}else if(C.isHemisphereLight){let N=e.get(C);N.skyColor.copy(C.color).multiplyScalar(D),N.groundColor.copy(C.groundColor).multiplyScalar(D),i.hemi[f]=N,f++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=le.LTC_FLOAT_1,i.rectAreaLTC2=le.LTC_FLOAT_2):(i.rectAreaLTC1=le.LTC_HALF_1,i.rectAreaLTC2=le.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let L=i.hash;(L.directionalLength!==p||L.pointLength!==g||L.spotLength!==v||L.rectAreaLength!==m||L.hemiLength!==f||L.numDirectionalShadows!==x||L.numPointShadows!==_||L.numSpotShadows!==y||L.numSpotMaps!==b||L.numLightProbes!==T)&&(i.directional.length=p,i.spot.length=v,i.rectArea.length=m,i.point.length=g,i.hemi.length=f,i.directionalShadow.length=x,i.directionalShadowMap.length=x,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=x,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=y+b-A,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=T,L.directionalLength=p,L.pointLength=g,L.spotLength=v,L.rectAreaLength=m,L.hemiLength=f,L.numDirectionalShadows=x,L.numPointShadows=_,L.numSpotShadows=y,L.numSpotMaps=b,L.numLightProbes=T,i.version=Eg++)}function l(c,h){let u=0,d=0,p=0,g=0,v=0,m=h.matrixWorldInverse;for(let f=0,x=c.length;f<x;f++){let _=c[f];if(_.isDirectionalLight){let y=i.directional[u];y.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(m),u++}else if(_.isSpotLight){let y=i.spot[p];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(m),p++}else if(_.isRectAreaLight){let y=i.rectArea[g];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),s.identity(),o.copy(_.matrixWorld),o.premultiply(m),s.extractRotation(o),y.halfWidth.set(_.width*.5,0,0),y.halfHeight.set(0,_.height*.5,0),y.halfWidth.applyMatrix4(s),y.halfHeight.applyMatrix4(s),g++}else if(_.isPointLight){let y=i.point[d];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),d++}else if(_.isHemisphereLight){let y=i.hemi[v];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(m),v++}}}return{setup:a,setupView:l,state:i}}function Hd(n){let e=new Vd(n),t=[],i=[];function r(h){c.camera=h,t.length=0,i.length=0}function o(h){t.push(h)}function s(h){i.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:o,pushShadow:s}}function Wd(n){let e=new WeakMap;function t(r,o=0){let s=e.get(r),a;return s===void 0?(a=new Hd(n),e.set(r,[a])):o>=s.length?(a=new Hd(n),s.push(a)):a=s[o],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var Xd=`
void main() {

	gl_Position = vec4( position, 1.0 );

}
`,qd=`
uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;

#include <packing>

void main() {

	const float samples = float( VSM_SAMPLES );

	float mean = 0.0;
	float squared_mean = 0.0;

	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {

		float uvOffset = uvStart + i * uvStride;

		#ifdef HORIZONTAL_PASS

			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;

		#else

			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;

		#endif

	}

	mean = mean / samples;
	squared_mean = squared_mean / samples;

	float std_dev = sqrt( squared_mean - mean * mean );

	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );

}
`;function Yd(n,e,t){let i=new Rn,r=new pe,o=new pe,s=new Je,a=new Ws({depthPacking:zc}),l=new Xs,c={},h=t.maxTextureSize,u={[Jt]:bt,[bt]:Jt,[ct]:ct},d=new Wt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pe},radius:{value:4}},vertexShader:Xd,fragmentShader:qd}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new it;g.setAttribute("position",new ye(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new je(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$o;let f=this.type;this.render=function(A,T,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let S=n.getRenderTarget(),w=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),F=n.state;F.setBlending(Bt),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let D=f!==Ri&&this.type===Ri,k=f===Ri&&this.type!==Ri;for(let G=0,N=A.length;G<N;G++){let H=A[G],O=H.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",H,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;r.copy(O.mapSize);let J=O.getFrameExtents();if(r.multiply(J),o.copy(O.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(o.x=Math.floor(h/J.x),r.x=o.x*J.x,O.mapSize.x=o.x),r.y>h&&(o.y=Math.floor(h/J.y),r.y=o.y*J.y,O.mapSize.y=o.y)),O.map===null||D===!0||k===!0){let oe=this.type!==Ri?{minFilter:nt,magFilter:nt}:{};O.map!==null&&O.map.dispose(),O.map=new vt(r.x,r.y,oe),O.map.texture.name=H.name+".shadowMap",O.camera.updateProjectionMatrix()}n.setRenderTarget(O.map),n.clear();let Q=O.getViewportCount();for(let oe=0;oe<Q;oe++){let me=O.getViewport(oe);s.set(o.x*me.x,o.y*me.y,o.x*me.z,o.y*me.w),F.viewport(s),O.updateMatrices(H,oe),i=O.getFrustum(),y(T,L,O.camera,H,this.type)}O.isPointLightShadow!==!0&&this.type===Ri&&x(O,L),O.needsUpdate=!1}f=this.type,m.needsUpdate=!1,n.setRenderTarget(S,w,C)};function x(A,T){let L=e.update(v);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new vt(r.x,r.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(T,null,L,d,v,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(T,null,L,p,v,null)}function _(A,T,L,S){let w=null,C=L.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(C!==void 0)w=C;else if(w=L.isPointLight===!0?l:a,n.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let F=w.uuid,D=T.uuid,k=c[F];k===void 0&&(k={},c[F]=k);let G=k[D];G===void 0&&(G=w.clone(),k[D]=G,T.addEventListener("dispose",b)),w=G}if(w.visible=T.visible,w.wireframe=T.wireframe,S===Ri?w.side=T.shadowSide!==null?T.shadowSide:T.side:w.side=T.shadowSide!==null?T.shadowSide:u[T.side],w.alphaMap=T.alphaMap,w.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,w.map=T.map,w.clipShadows=T.clipShadows,w.clippingPlanes=T.clippingPlanes,w.clipIntersection=T.clipIntersection,w.displacementMap=T.displacementMap,w.displacementScale=T.displacementScale,w.displacementBias=T.displacementBias,w.wireframeLinewidth=T.wireframeLinewidth,w.linewidth=T.linewidth,L.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let F=n.properties.get(w);F.light=L}return w}function y(A,T,L,S,w){if(A.visible===!1)return;if(A.layers.test(T.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&w===Ri)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,A.matrixWorld);let D=e.update(A),k=A.material;if(Array.isArray(k)){let G=D.groups;for(let N=0,H=G.length;N<H;N++){let O=G[N],J=k[O.materialIndex];if(J&&J.visible){let Q=_(A,J,S,w);A.onBeforeShadow(n,A,T,L,D,Q,O),n.renderBufferDirect(L,null,D,Q,A,O),A.onAfterShadow(n,A,T,L,D,Q,O)}}}else if(k.visible){let G=_(A,k,S,w);A.onBeforeShadow(n,A,T,L,D,G,null),n.renderBufferDirect(L,null,D,G,A,null),A.onAfterShadow(n,A,T,L,D,G,null)}}let F=A.children;for(let D=0,k=F.length;D<k;D++)y(F[D],T,L,S,w)}function b(A){A.target.removeEventListener("dispose",b);for(let L in c){let S=c[L],w=A.target.uuid;w in S&&(S[w].dispose(),delete S[w])}}}var Rg={[Qo]:es,[ts]:ns,[is]:os,[cr]:rs,[es]:Qo,[ns]:ts,[os]:is,[rs]:cr};function Kd(n,e){function t(){let I=!1,ne=new Je,ae=null,ve=new Je(0,0,0,0);return{setMask:function(te){ae!==te&&!I&&(n.colorMask(te,te,te,te),ae=te)},setLocked:function(te){I=te},setClear:function(te,Z,be,Ge,mt){mt===!0&&(te*=Ge,Z*=Ge,be*=Ge),ne.set(te,Z,be,Ge),ve.equals(ne)===!1&&(n.clearColor(te,Z,be,Ge),ve.copy(ne))},reset:function(){I=!1,ae=null,ve.set(-1,0,0,0)}}}function i(){let I=!1,ne=!1,ae=null,ve=null,te=null;return{setReversed:function(Z){if(ne!==Z){let be=e.get("EXT_clip_control");Z?be.clipControlEXT(be.LOWER_LEFT_EXT,be.ZERO_TO_ONE_EXT):be.clipControlEXT(be.LOWER_LEFT_EXT,be.NEGATIVE_ONE_TO_ONE_EXT),ne=Z;let Ge=te;te=null,this.setClear(Ge)}},getReversed:function(){return ne},setTest:function(Z){Z?j(n.DEPTH_TEST):ee(n.DEPTH_TEST)},setMask:function(Z){ae!==Z&&!I&&(n.depthMask(Z),ae=Z)},setFunc:function(Z){if(ne&&(Z=Rg[Z]),ve!==Z){switch(Z){case Qo:n.depthFunc(n.NEVER);break;case es:n.depthFunc(n.ALWAYS);break;case ts:n.depthFunc(n.LESS);break;case cr:n.depthFunc(n.LEQUAL);break;case is:n.depthFunc(n.EQUAL);break;case rs:n.depthFunc(n.GEQUAL);break;case ns:n.depthFunc(n.GREATER);break;case os:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ve=Z}},setLocked:function(Z){I=Z},setClear:function(Z){te!==Z&&(ne&&(Z=1-Z),n.clearDepth(Z),te=Z)},reset:function(){I=!1,ae=null,ve=null,te=null,ne=!1}}}function r(){let I=!1,ne=null,ae=null,ve=null,te=null,Z=null,be=null,Ge=null,mt=null;return{setTest:function(st){I||(st?j(n.STENCIL_TEST):ee(n.STENCIL_TEST))},setMask:function(st){ne!==st&&!I&&(n.stencilMask(st),ne=st)},setFunc:function(st,qi,Bi){(ae!==st||ve!==qi||te!==Bi)&&(n.stencilFunc(st,qi,Bi),ae=st,ve=qi,te=Bi)},setOp:function(st,qi,Bi){(Z!==st||be!==qi||Ge!==Bi)&&(n.stencilOp(st,qi,Bi),Z=st,be=qi,Ge=Bi)},setLocked:function(st){I=st},setClear:function(st){mt!==st&&(n.clearStencil(st),mt=st)},reset:function(){I=!1,ne=null,ae=null,ve=null,te=null,Z=null,be=null,Ge=null,mt=null}}}let o=new t,s=new i,a=new r,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,p=[],g=null,v=!1,m=null,f=null,x=null,_=null,y=null,b=null,A=null,T=new Be(0,0,0),L=0,S=!1,w=null,C=null,F=null,D=null,k=null,G=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,H=0,O=n.getParameter(n.VERSION);O.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(O)[1]),N=H>=1):O.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),N=H>=2);let J=null,Q={},oe=n.getParameter(n.SCISSOR_BOX),me=n.getParameter(n.VIEWPORT),Ie=new Je().fromArray(oe),Ze=new Je().fromArray(me);function Ve(I,ne,ae,ve){let te=new Uint8Array(4),Z=n.createTexture();n.bindTexture(I,Z),n.texParameteri(I,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(I,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let be=0;be<ae;be++)I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY?n.texImage3D(ne,0,n.RGBA,1,1,ve,0,n.RGBA,n.UNSIGNED_BYTE,te):n.texImage2D(ne+be,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,te);return Z}let K={};K[n.TEXTURE_2D]=Ve(n.TEXTURE_2D,n.TEXTURE_2D,1),K[n.TEXTURE_CUBE_MAP]=Ve(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[n.TEXTURE_2D_ARRAY]=Ve(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),K[n.TEXTURE_3D]=Ve(n.TEXTURE_3D,n.TEXTURE_3D,1,1),o.setClear(0,0,0,1),s.setClear(1),a.setClear(0),j(n.DEPTH_TEST),s.setFunc(cr),Ue(!1),xe(Na),j(n.CULL_FACE),ut(Bt);function j(I){h[I]!==!0&&(n.enable(I),h[I]=!0)}function ee(I){h[I]!==!1&&(n.disable(I),h[I]=!1)}function Me(I,ne){return u[I]!==ne?(n.bindFramebuffer(I,ne),u[I]=ne,I===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=ne),I===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=ne),!0):!1}function fe(I,ne){let ae=p,ve=!1;if(I){ae=d.get(ne),ae===void 0&&(ae=[],d.set(ne,ae));let te=I.textures;if(ae.length!==te.length||ae[0]!==n.COLOR_ATTACHMENT0){for(let Z=0,be=te.length;Z<be;Z++)ae[Z]=n.COLOR_ATTACHMENT0+Z;ae.length=te.length,ve=!0}}else ae[0]!==n.BACK&&(ae[0]=n.BACK,ve=!0);ve&&n.drawBuffers(ae)}function Ye(I){return g!==I?(n.useProgram(I),g=I,!0):!1}let Pt={[ji]:n.FUNC_ADD,[hc]:n.FUNC_SUBTRACT,[uc]:n.FUNC_REVERSE_SUBTRACT};Pt[fc]=n.MIN,Pt[dc]=n.MAX;let U={[pc]:n.ZERO,[mc]:n.ONE,[gc]:n.SRC_COLOR,[Wn]:n.SRC_ALPHA,[Mc]:n.SRC_ALPHA_SATURATE,[yc]:n.DST_COLOR,[xc]:n.DST_ALPHA,[vc]:n.ONE_MINUS_SRC_COLOR,[Xn]:n.ONE_MINUS_SRC_ALPHA,[bc]:n.ONE_MINUS_DST_COLOR,[_c]:n.ONE_MINUS_DST_ALPHA,[wc]:n.CONSTANT_COLOR,[Sc]:n.ONE_MINUS_CONSTANT_COLOR,[Ec]:n.CONSTANT_ALPHA,[Ac]:n.ONE_MINUS_CONSTANT_ALPHA};function ut(I,ne,ae,ve,te,Z,be,Ge,mt,st){if(I===Bt){v===!0&&(ee(n.BLEND),v=!1);return}if(v===!1&&(j(n.BLEND),v=!0),I!==cc){if(I!==m||st!==S){if((f!==ji||y!==ji)&&(n.blendEquation(n.FUNC_ADD),f=ji,y=ji),st)switch(I){case Ki:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case za:n.blendFunc(n.ONE,n.ONE);break;case Ba:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Oa:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case Ki:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case za:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Ba:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Oa:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}x=null,_=null,b=null,A=null,T.set(0,0,0),L=0,m=I,S=st}return}te=te||ne,Z=Z||ae,be=be||ve,(ne!==f||te!==y)&&(n.blendEquationSeparate(Pt[ne],Pt[te]),f=ne,y=te),(ae!==x||ve!==_||Z!==b||be!==A)&&(n.blendFuncSeparate(U[ae],U[ve],U[Z],U[be]),x=ae,_=ve,b=Z,A=be),(Ge.equals(T)===!1||mt!==L)&&(n.blendColor(Ge.r,Ge.g,Ge.b,mt),T.copy(Ge),L=mt),m=I,S=!1}function ke(I,ne){I.side===ct?ee(n.CULL_FACE):j(n.CULL_FACE);let ae=I.side===bt;ne&&(ae=!ae),Ue(ae),I.blending===Ki&&I.transparent===!1?ut(Bt):ut(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),s.setFunc(I.depthFunc),s.setTest(I.depthTest),s.setMask(I.depthWrite),o.setMask(I.colorWrite);let ve=I.stencilWrite;a.setTest(ve),ve&&(a.setMask(I.stencilWriteMask),a.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),a.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),ge(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?j(n.SAMPLE_ALPHA_TO_COVERAGE):ee(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ue(I){w!==I&&(I?n.frontFace(n.CW):n.frontFace(n.CCW),w=I)}function xe(I){I!==sc?(j(n.CULL_FACE),I!==C&&(I===Na?n.cullFace(n.BACK):I===ac?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ee(n.CULL_FACE),C=I}function ot(I){I!==F&&(N&&n.lineWidth(I),F=I)}function ge(I,ne,ae){I?(j(n.POLYGON_OFFSET_FILL),(D!==ne||k!==ae)&&(n.polygonOffset(ne,ae),D=ne,k=ae)):ee(n.POLYGON_OFFSET_FILL)}function Oe(I){I?j(n.SCISSOR_TEST):ee(n.SCISSOR_TEST)}function Lt(I){I===void 0&&(I=n.TEXTURE0+G-1),J!==I&&(n.activeTexture(I),J=I)}function Ct(I,ne,ae){ae===void 0&&(J===null?ae=n.TEXTURE0+G-1:ae=J);let ve=Q[ae];ve===void 0&&(ve={type:void 0,texture:void 0},Q[ae]=ve),(ve.type!==I||ve.texture!==ne)&&(J!==ae&&(n.activeTexture(ae),J=ae),n.bindTexture(I,ne||K[I]),ve.type=I,ve.texture=ne)}function R(){let I=Q[J];I!==void 0&&I.type!==void 0&&(n.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function M(){try{n.compressedTexImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function V(){try{n.compressedTexImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Y(){try{n.texSubImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function $(){try{n.texSubImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function q(){try{n.compressedTexSubImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Te(){try{n.compressedTexSubImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function se(){try{n.texStorage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Se(){try{n.texStorage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Ee(){try{n.texImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function re(){try{n.texImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ue(I){Ie.equals(I)===!1&&(n.scissor(I.x,I.y,I.z,I.w),Ie.copy(I))}function Ne(I){Ze.equals(I)===!1&&(n.viewport(I.x,I.y,I.z,I.w),Ze.copy(I))}function Ae(I,ne){let ae=c.get(ne);ae===void 0&&(ae=new WeakMap,c.set(ne,ae));let ve=ae.get(I);ve===void 0&&(ve=n.getUniformBlockIndex(ne,I.name),ae.set(I,ve))}function ce(I,ne){let ve=c.get(ne).get(I);l.get(ne)!==ve&&(n.uniformBlockBinding(ne,ve,I.__bindingPointIndex),l.set(ne,ve))}function We(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),s.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},J=null,Q={},u={},d=new WeakMap,p=[],g=null,v=!1,m=null,f=null,x=null,_=null,y=null,b=null,A=null,T=new Be(0,0,0),L=0,S=!1,w=null,C=null,F=null,D=null,k=null,Ie.set(0,0,n.canvas.width,n.canvas.height),Ze.set(0,0,n.canvas.width,n.canvas.height),o.reset(),s.reset(),a.reset()}return{buffers:{color:o,depth:s,stencil:a},enable:j,disable:ee,bindFramebuffer:Me,drawBuffers:fe,useProgram:Ye,setBlending:ut,setMaterial:ke,setFlipSided:Ue,setCullFace:xe,setLineWidth:ot,setPolygonOffset:ge,setScissorTest:Oe,activeTexture:Lt,bindTexture:Ct,unbindTexture:R,compressedTexImage2D:M,compressedTexImage3D:V,texImage2D:Ee,texImage3D:re,updateUBOMapping:Ae,uniformBlockBinding:ce,texStorage2D:se,texStorage3D:Se,texSubImage2D:Y,texSubImage3D:$,compressedTexSubImage2D:q,compressedTexSubImage3D:Te,scissor:ue,viewport:Ne,reset:We}}function jd(n,e,t,i,r,o,s){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new pe,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,M){return p?new OffscreenCanvas(R,M):an("canvas")}function v(R,M,V){let Y=1,$=Ct(R);if(($.width>V||$.height>V)&&(Y=V/Math.max($.width,$.height)),Y<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let q=Math.floor(Y*$.width),Te=Math.floor(Y*$.height);u===void 0&&(u=g(q,Te));let se=M?g(q,Te):u;return se.width=q,se.height=Te,se.getContext("2d").drawImage(R,0,0,q,Te),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+q+"x"+Te+")."),se}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),R;return R}function m(R){return R.generateMipmaps}function f(R){n.generateMipmap(R)}function x(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function _(R,M,V,Y,$=!1){if(R!==null){if(n[R]!==void 0)return n[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let q=M;if(M===n.RED&&(V===n.FLOAT&&(q=n.R32F),V===n.HALF_FLOAT&&(q=n.R16F),V===n.UNSIGNED_BYTE&&(q=n.R8)),M===n.RED_INTEGER&&(V===n.UNSIGNED_BYTE&&(q=n.R8UI),V===n.UNSIGNED_SHORT&&(q=n.R16UI),V===n.UNSIGNED_INT&&(q=n.R32UI),V===n.BYTE&&(q=n.R8I),V===n.SHORT&&(q=n.R16I),V===n.INT&&(q=n.R32I)),M===n.RG&&(V===n.FLOAT&&(q=n.RG32F),V===n.HALF_FLOAT&&(q=n.RG16F),V===n.UNSIGNED_BYTE&&(q=n.RG8)),M===n.RG_INTEGER&&(V===n.UNSIGNED_BYTE&&(q=n.RG8UI),V===n.UNSIGNED_SHORT&&(q=n.RG16UI),V===n.UNSIGNED_INT&&(q=n.RG32UI),V===n.BYTE&&(q=n.RG8I),V===n.SHORT&&(q=n.RG16I),V===n.INT&&(q=n.RG32I)),M===n.RGB_INTEGER&&(V===n.UNSIGNED_BYTE&&(q=n.RGB8UI),V===n.UNSIGNED_SHORT&&(q=n.RGB16UI),V===n.UNSIGNED_INT&&(q=n.RGB32UI),V===n.BYTE&&(q=n.RGB8I),V===n.SHORT&&(q=n.RGB16I),V===n.INT&&(q=n.RGB32I)),M===n.RGBA_INTEGER&&(V===n.UNSIGNED_BYTE&&(q=n.RGBA8UI),V===n.UNSIGNED_SHORT&&(q=n.RGBA16UI),V===n.UNSIGNED_INT&&(q=n.RGBA32UI),V===n.BYTE&&(q=n.RGBA8I),V===n.SHORT&&(q=n.RGBA16I),V===n.INT&&(q=n.RGBA32I)),M===n.RGB&&(V===n.UNSIGNED_INT_5_9_9_9_REV&&(q=n.RGB9_E5),V===n.UNSIGNED_INT_10F_11F_11F_REV&&(q=n.R11F_G11F_B10F)),M===n.RGBA){let Te=$?Dr:qe.getTransfer(Y);V===n.FLOAT&&(q=n.RGBA32F),V===n.HALF_FLOAT&&(q=n.RGBA16F),V===n.UNSIGNED_BYTE&&(q=Te===tt?n.SRGB8_ALPHA8:n.RGBA8),V===n.UNSIGNED_SHORT_4_4_4_4&&(q=n.RGBA4),V===n.UNSIGNED_SHORT_5_5_5_1&&(q=n.RGB5_A1)}return(q===n.R16F||q===n.R32F||q===n.RG16F||q===n.RG32F||q===n.RGBA16F||q===n.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function y(R,M){let V;return R?M===null||M===kt||M===Ji?V=n.DEPTH24_STENCIL8:M===Vt?V=n.DEPTH32F_STENCIL8:M===Zi&&(V=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===kt||M===Ji?V=n.DEPTH_COMPONENT24:M===Vt?V=n.DEPTH_COMPONENT32F:M===Zi&&(V=n.DEPTH_COMPONENT16),V}function b(R,M){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==nt&&R.minFilter!==pt?Math.log2(Math.max(M.width,M.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?M.mipmaps.length:1}function A(R){let M=R.target;M.removeEventListener("dispose",A),L(M),M.isVideoTexture&&h.delete(M)}function T(R){let M=R.target;M.removeEventListener("dispose",T),w(M)}function L(R){let M=i.get(R);if(M.__webglInit===void 0)return;let V=R.source,Y=d.get(V);if(Y){let $=Y[M.__cacheKey];$.usedTimes--,$.usedTimes===0&&S(R),Object.keys(Y).length===0&&d.delete(V)}i.remove(R)}function S(R){let M=i.get(R);n.deleteTexture(M.__webglTexture);let V=R.source,Y=d.get(V);delete Y[M.__cacheKey],s.memory.textures--}function w(R){let M=i.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),i.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(M.__webglFramebuffer[Y]))for(let $=0;$<M.__webglFramebuffer[Y].length;$++)n.deleteFramebuffer(M.__webglFramebuffer[Y][$]);else n.deleteFramebuffer(M.__webglFramebuffer[Y]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[Y])}else{if(Array.isArray(M.__webglFramebuffer))for(let Y=0;Y<M.__webglFramebuffer.length;Y++)n.deleteFramebuffer(M.__webglFramebuffer[Y]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let Y=0;Y<M.__webglColorRenderbuffer.length;Y++)M.__webglColorRenderbuffer[Y]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[Y]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let V=R.textures;for(let Y=0,$=V.length;Y<$;Y++){let q=i.get(V[Y]);q.__webglTexture&&(n.deleteTexture(q.__webglTexture),s.memory.textures--),i.remove(V[Y])}i.remove(R)}let C=0;function F(){C=0}function D(){let R=C;return R>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+r.maxTextures),C+=1,R}function k(R){let M=[];return M.push(R.wrapS),M.push(R.wrapT),M.push(R.wrapR||0),M.push(R.magFilter),M.push(R.minFilter),M.push(R.anisotropy),M.push(R.internalFormat),M.push(R.format),M.push(R.type),M.push(R.generateMipmaps),M.push(R.premultiplyAlpha),M.push(R.flipY),M.push(R.unpackAlignment),M.push(R.colorSpace),M.join()}function G(R,M){let V=i.get(R);if(R.isVideoTexture&&Oe(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&V.__version!==R.version){let Y=R.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(V,R,M);return}}else R.isExternalTexture&&(V.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,V.__webglTexture,n.TEXTURE0+M)}function N(R,M){let V=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&V.__version!==R.version){K(V,R,M);return}t.bindTexture(n.TEXTURE_2D_ARRAY,V.__webglTexture,n.TEXTURE0+M)}function H(R,M){let V=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&V.__version!==R.version){K(V,R,M);return}t.bindTexture(n.TEXTURE_3D,V.__webglTexture,n.TEXTURE0+M)}function O(R,M){let V=i.get(R);if(R.version>0&&V.__version!==R.version){j(V,R,M);return}t.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+M)}let J={[ur]:n.REPEAT,[Pi]:n.CLAMP_TO_EDGE,[Kn]:n.MIRRORED_REPEAT},Q={[nt]:n.NEAREST,[kc]:n.NEAREST_MIPMAP_NEAREST,[jn]:n.NEAREST_MIPMAP_LINEAR,[pt]:n.LINEAR,[as]:n.LINEAR_MIPMAP_NEAREST,[It]:n.LINEAR_MIPMAP_LINEAR},oe={[Gc]:n.NEVER,[Yc]:n.ALWAYS,[Vc]:n.LESS,[sn]:n.LEQUAL,[Hc]:n.EQUAL,[qc]:n.GEQUAL,[Wc]:n.GREATER,[Xc]:n.NOTEQUAL};function me(R,M){if(M.type===Vt&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===pt||M.magFilter===as||M.magFilter===jn||M.magFilter===It||M.minFilter===pt||M.minFilter===as||M.minFilter===jn||M.minFilter===It)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,J[M.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,J[M.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,J[M.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,Q[M.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,Q[M.minFilter]),M.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,oe[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===nt||M.minFilter!==jn&&M.minFilter!==It||M.type===Vt&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let V=e.get("EXT_texture_filter_anisotropic");n.texParameterf(R,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,r.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function Ie(R,M){let V=!1;R.__webglInit===void 0&&(R.__webglInit=!0,M.addEventListener("dispose",A));let Y=M.source,$=d.get(Y);$===void 0&&($={},d.set(Y,$));let q=k(M);if(q!==R.__cacheKey){$[q]===void 0&&($[q]={texture:n.createTexture(),usedTimes:0},s.memory.textures++,V=!0),$[q].usedTimes++;let Te=$[R.__cacheKey];Te!==void 0&&($[R.__cacheKey].usedTimes--,Te.usedTimes===0&&S(M)),R.__cacheKey=q,R.__webglTexture=$[q].texture}return V}function Ze(R,M,V){return Math.floor(Math.floor(R/V)/M)}function Ve(R,M,V,Y){let q=R.updateRanges;if(q.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,M.width,M.height,V,Y,M.data);else{q.sort((re,ue)=>re.start-ue.start);let Te=0;for(let re=1;re<q.length;re++){let ue=q[Te],Ne=q[re],Ae=ue.start+ue.count,ce=Ze(Ne.start,M.width,4),We=Ze(ue.start,M.width,4);Ne.start<=Ae+1&&ce===We&&Ze(Ne.start+Ne.count-1,M.width,4)===ce?ue.count=Math.max(ue.count,Ne.start+Ne.count-ue.start):(++Te,q[Te]=Ne)}q.length=Te+1;let se=n.getParameter(n.UNPACK_ROW_LENGTH),Se=n.getParameter(n.UNPACK_SKIP_PIXELS),Ee=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,M.width);for(let re=0,ue=q.length;re<ue;re++){let Ne=q[re],Ae=Math.floor(Ne.start/4),ce=Math.ceil(Ne.count/4),We=Ae%M.width,I=Math.floor(Ae/M.width),ne=ce,ae=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,We),n.pixelStorei(n.UNPACK_SKIP_ROWS,I),t.texSubImage2D(n.TEXTURE_2D,0,We,I,ne,ae,V,Y,M.data)}R.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,se),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Se),n.pixelStorei(n.UNPACK_SKIP_ROWS,Ee)}}function K(R,M,V){let Y=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(Y=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(Y=n.TEXTURE_3D);let $=Ie(R,M),q=M.source;t.bindTexture(Y,R.__webglTexture,n.TEXTURE0+V);let Te=i.get(q);if(q.version!==Te.__version||$===!0){t.activeTexture(n.TEXTURE0+V);let se=qe.getPrimaries(qe.workingColorSpace),Se=M.colorSpace===yi?null:qe.getPrimaries(M.colorSpace),Ee=M.colorSpace===yi||se===Se?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee);let re=v(M.image,!1,r.maxTextureSize);re=Lt(M,re);let ue=o.convert(M.format,M.colorSpace),Ne=o.convert(M.type),Ae=_(M.internalFormat,ue,Ne,M.colorSpace,M.isVideoTexture);me(Y,M);let ce,We=M.mipmaps,I=M.isVideoTexture!==!0,ne=Te.__version===void 0||$===!0,ae=q.dataReady,ve=b(M,re);if(M.isDepthTexture)Ae=y(M.format===Qi,M.type),ne&&(I?t.texStorage2D(n.TEXTURE_2D,1,Ae,re.width,re.height):t.texImage2D(n.TEXTURE_2D,0,Ae,re.width,re.height,0,ue,Ne,null));else if(M.isDataTexture)if(We.length>0){I&&ne&&t.texStorage2D(n.TEXTURE_2D,ve,Ae,We[0].width,We[0].height);for(let te=0,Z=We.length;te<Z;te++)ce=We[te],I?ae&&t.texSubImage2D(n.TEXTURE_2D,te,0,0,ce.width,ce.height,ue,Ne,ce.data):t.texImage2D(n.TEXTURE_2D,te,Ae,ce.width,ce.height,0,ue,Ne,ce.data);M.generateMipmaps=!1}else I?(ne&&t.texStorage2D(n.TEXTURE_2D,ve,Ae,re.width,re.height),ae&&Ve(M,re,ue,Ne)):t.texImage2D(n.TEXTURE_2D,0,Ae,re.width,re.height,0,ue,Ne,re.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){I&&ne&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ve,Ae,We[0].width,We[0].height,re.depth);for(let te=0,Z=We.length;te<Z;te++)if(ce=We[te],M.format!==at)if(ue!==null)if(I){if(ae)if(M.layerUpdates.size>0){let be=hl(ce.width,ce.height,M.format,M.type);for(let Ge of M.layerUpdates){let mt=ce.data.subarray(Ge*be/ce.data.BYTES_PER_ELEMENT,(Ge+1)*be/ce.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,te,0,0,Ge,ce.width,ce.height,1,ue,mt)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,te,0,0,0,ce.width,ce.height,re.depth,ue,ce.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,te,Ae,ce.width,ce.height,re.depth,0,ce.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else I?ae&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,te,0,0,0,ce.width,ce.height,re.depth,ue,Ne,ce.data):t.texImage3D(n.TEXTURE_2D_ARRAY,te,Ae,ce.width,ce.height,re.depth,0,ue,Ne,ce.data)}else{I&&ne&&t.texStorage2D(n.TEXTURE_2D,ve,Ae,We[0].width,We[0].height);for(let te=0,Z=We.length;te<Z;te++)ce=We[te],M.format!==at?ue!==null?I?ae&&t.compressedTexSubImage2D(n.TEXTURE_2D,te,0,0,ce.width,ce.height,ue,ce.data):t.compressedTexImage2D(n.TEXTURE_2D,te,Ae,ce.width,ce.height,0,ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):I?ae&&t.texSubImage2D(n.TEXTURE_2D,te,0,0,ce.width,ce.height,ue,Ne,ce.data):t.texImage2D(n.TEXTURE_2D,te,Ae,ce.width,ce.height,0,ue,Ne,ce.data)}else if(M.isDataArrayTexture)if(I){if(ne&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ve,Ae,re.width,re.height,re.depth),ae)if(M.layerUpdates.size>0){let te=hl(re.width,re.height,M.format,M.type);for(let Z of M.layerUpdates){let be=re.data.subarray(Z*te/re.data.BYTES_PER_ELEMENT,(Z+1)*te/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Z,re.width,re.height,1,ue,Ne,be)}M.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,ue,Ne,re.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ae,re.width,re.height,re.depth,0,ue,Ne,re.data);else if(M.isData3DTexture)I?(ne&&t.texStorage3D(n.TEXTURE_3D,ve,Ae,re.width,re.height,re.depth),ae&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,ue,Ne,re.data)):t.texImage3D(n.TEXTURE_3D,0,Ae,re.width,re.height,re.depth,0,ue,Ne,re.data);else if(M.isFramebufferTexture){if(ne)if(I)t.texStorage2D(n.TEXTURE_2D,ve,Ae,re.width,re.height);else{let te=re.width,Z=re.height;for(let be=0;be<ve;be++)t.texImage2D(n.TEXTURE_2D,be,Ae,te,Z,0,ue,Ne,null),te>>=1,Z>>=1}}else if(We.length>0){if(I&&ne){let te=Ct(We[0]);t.texStorage2D(n.TEXTURE_2D,ve,Ae,te.width,te.height)}for(let te=0,Z=We.length;te<Z;te++)ce=We[te],I?ae&&t.texSubImage2D(n.TEXTURE_2D,te,0,0,ue,Ne,ce):t.texImage2D(n.TEXTURE_2D,te,Ae,ue,Ne,ce);M.generateMipmaps=!1}else if(I){if(ne){let te=Ct(re);t.texStorage2D(n.TEXTURE_2D,ve,Ae,te.width,te.height)}ae&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ue,Ne,re)}else t.texImage2D(n.TEXTURE_2D,0,Ae,ue,Ne,re);m(M)&&f(Y),Te.__version=q.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function j(R,M,V){if(M.image.length!==6)return;let Y=Ie(R,M),$=M.source;t.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+V);let q=i.get($);if($.version!==q.__version||Y===!0){t.activeTexture(n.TEXTURE0+V);let Te=qe.getPrimaries(qe.workingColorSpace),se=M.colorSpace===yi?null:qe.getPrimaries(M.colorSpace),Se=M.colorSpace===yi||Te===se?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se);let Ee=M.isCompressedTexture||M.image[0].isCompressedTexture,re=M.image[0]&&M.image[0].isDataTexture,ue=[];for(let Z=0;Z<6;Z++)!Ee&&!re?ue[Z]=v(M.image[Z],!0,r.maxCubemapSize):ue[Z]=re?M.image[Z].image:M.image[Z],ue[Z]=Lt(M,ue[Z]);let Ne=ue[0],Ae=o.convert(M.format,M.colorSpace),ce=o.convert(M.type),We=_(M.internalFormat,Ae,ce,M.colorSpace),I=M.isVideoTexture!==!0,ne=q.__version===void 0||Y===!0,ae=$.dataReady,ve=b(M,Ne);me(n.TEXTURE_CUBE_MAP,M);let te;if(Ee){I&&ne&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ve,We,Ne.width,Ne.height);for(let Z=0;Z<6;Z++){te=ue[Z].mipmaps;for(let be=0;be<te.length;be++){let Ge=te[be];M.format!==at?Ae!==null?I?ae&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,be,0,0,Ge.width,Ge.height,Ae,Ge.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,be,We,Ge.width,Ge.height,0,Ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):I?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,be,0,0,Ge.width,Ge.height,Ae,ce,Ge.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,be,We,Ge.width,Ge.height,0,Ae,ce,Ge.data)}}}else{if(te=M.mipmaps,I&&ne){te.length>0&&ve++;let Z=Ct(ue[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ve,We,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(re){I?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,ue[Z].width,ue[Z].height,Ae,ce,ue[Z].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,We,ue[Z].width,ue[Z].height,0,Ae,ce,ue[Z].data);for(let be=0;be<te.length;be++){let mt=te[be].image[Z].image;I?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,be+1,0,0,mt.width,mt.height,Ae,ce,mt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,be+1,We,mt.width,mt.height,0,Ae,ce,mt.data)}}else{I?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,Ae,ce,ue[Z]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,We,Ae,ce,ue[Z]);for(let be=0;be<te.length;be++){let Ge=te[be];I?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,be+1,0,0,Ae,ce,Ge.image[Z]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,be+1,We,Ae,ce,Ge.image[Z])}}}m(M)&&f(n.TEXTURE_CUBE_MAP),q.__version=$.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function ee(R,M,V,Y,$,q){let Te=o.convert(V.format,V.colorSpace),se=o.convert(V.type),Se=_(V.internalFormat,Te,se,V.colorSpace),Ee=i.get(M),re=i.get(V);if(re.__renderTarget=M,!Ee.__hasExternalTextures){let ue=Math.max(1,M.width>>q),Ne=Math.max(1,M.height>>q);$===n.TEXTURE_3D||$===n.TEXTURE_2D_ARRAY?t.texImage3D($,q,Se,ue,Ne,M.depth,0,Te,se,null):t.texImage2D($,q,Se,ue,Ne,0,Te,se,null)}t.bindFramebuffer(n.FRAMEBUFFER,R),ge(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Y,$,re.__webglTexture,0,ot(M)):($===n.TEXTURE_2D||$>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Y,$,re.__webglTexture,q),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Me(R,M,V){if(n.bindRenderbuffer(n.RENDERBUFFER,R),M.depthBuffer){let Y=M.depthTexture,$=Y&&Y.isDepthTexture?Y.type:null,q=y(M.stencilBuffer,$),Te=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,se=ot(M);ge(M)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,se,q,M.width,M.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,se,q,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,q,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Te,n.RENDERBUFFER,R)}else{let Y=M.textures;for(let $=0;$<Y.length;$++){let q=Y[$],Te=o.convert(q.format,q.colorSpace),se=o.convert(q.type),Se=_(q.internalFormat,Te,se,q.colorSpace),Ee=ot(M);V&&ge(M)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ee,Se,M.width,M.height):ge(M)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ee,Se,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,Se,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function fe(R,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,R),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Y=i.get(M.depthTexture);Y.__renderTarget=M,(!Y.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),G(M.depthTexture,0);let $=Y.__webglTexture,q=ot(M);if(M.depthTexture.format===$i)ge(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,$,0,q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,$,0);else if(M.depthTexture.format===Qi)ge(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,$,0,q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,$,0);else throw new Error("Unknown depthTexture format")}function Ye(R){let M=i.get(R),V=R.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==R.depthTexture){let Y=R.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),Y){let $=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,Y.removeEventListener("dispose",$)};Y.addEventListener("dispose",$),M.__depthDisposeCallback=$}M.__boundDepthTexture=Y}if(R.depthTexture&&!M.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");let Y=R.texture.mipmaps;Y&&Y.length>0?fe(M.__webglFramebuffer[0],R):fe(M.__webglFramebuffer,R)}else if(V){M.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[Y]),M.__webglDepthbuffer[Y]===void 0)M.__webglDepthbuffer[Y]=n.createRenderbuffer(),Me(M.__webglDepthbuffer[Y],R,!1);else{let $=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,q=M.__webglDepthbuffer[Y];n.bindRenderbuffer(n.RENDERBUFFER,q),n.framebufferRenderbuffer(n.FRAMEBUFFER,$,n.RENDERBUFFER,q)}}else{let Y=R.texture.mipmaps;if(Y&&Y.length>0?t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),Me(M.__webglDepthbuffer,R,!1);else{let $=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,q=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,q),n.framebufferRenderbuffer(n.FRAMEBUFFER,$,n.RENDERBUFFER,q)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Pt(R,M,V){let Y=i.get(R);M!==void 0&&ee(Y.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),V!==void 0&&Ye(R)}function U(R){let M=R.texture,V=i.get(R),Y=i.get(M);R.addEventListener("dispose",T);let $=R.textures,q=R.isWebGLCubeRenderTarget===!0,Te=$.length>1;if(Te||(Y.__webglTexture===void 0&&(Y.__webglTexture=n.createTexture()),Y.__version=M.version,s.memory.textures++),q){V.__webglFramebuffer=[];for(let se=0;se<6;se++)if(M.mipmaps&&M.mipmaps.length>0){V.__webglFramebuffer[se]=[];for(let Se=0;Se<M.mipmaps.length;Se++)V.__webglFramebuffer[se][Se]=n.createFramebuffer()}else V.__webglFramebuffer[se]=n.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){V.__webglFramebuffer=[];for(let se=0;se<M.mipmaps.length;se++)V.__webglFramebuffer[se]=n.createFramebuffer()}else V.__webglFramebuffer=n.createFramebuffer();if(Te)for(let se=0,Se=$.length;se<Se;se++){let Ee=i.get($[se]);Ee.__webglTexture===void 0&&(Ee.__webglTexture=n.createTexture(),s.memory.textures++)}if(R.samples>0&&ge(R)===!1){V.__webglMultisampledFramebuffer=n.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let se=0;se<$.length;se++){let Se=$[se];V.__webglColorRenderbuffer[se]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,V.__webglColorRenderbuffer[se]);let Ee=o.convert(Se.format,Se.colorSpace),re=o.convert(Se.type),ue=_(Se.internalFormat,Ee,re,Se.colorSpace,R.isXRRenderTarget===!0),Ne=ot(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ne,ue,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+se,n.RENDERBUFFER,V.__webglColorRenderbuffer[se])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(V.__webglDepthRenderbuffer=n.createRenderbuffer(),Me(V.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(q){t.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture),me(n.TEXTURE_CUBE_MAP,M);for(let se=0;se<6;se++)if(M.mipmaps&&M.mipmaps.length>0)for(let Se=0;Se<M.mipmaps.length;Se++)ee(V.__webglFramebuffer[se][Se],R,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Se);else ee(V.__webglFramebuffer[se],R,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0);m(M)&&f(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Te){for(let se=0,Se=$.length;se<Se;se++){let Ee=$[se],re=i.get(Ee),ue=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ue=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ue,re.__webglTexture),me(ue,Ee),ee(V.__webglFramebuffer,R,Ee,n.COLOR_ATTACHMENT0+se,ue,0),m(Ee)&&f(ue)}t.unbindTexture()}else{let se=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(se=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(se,Y.__webglTexture),me(se,M),M.mipmaps&&M.mipmaps.length>0)for(let Se=0;Se<M.mipmaps.length;Se++)ee(V.__webglFramebuffer[Se],R,M,n.COLOR_ATTACHMENT0,se,Se);else ee(V.__webglFramebuffer,R,M,n.COLOR_ATTACHMENT0,se,0);m(M)&&f(se),t.unbindTexture()}R.depthBuffer&&Ye(R)}function ut(R){let M=R.textures;for(let V=0,Y=M.length;V<Y;V++){let $=M[V];if(m($)){let q=x(R),Te=i.get($).__webglTexture;t.bindTexture(q,Te),f(q),t.unbindTexture()}}}let ke=[],Ue=[];function xe(R){if(R.samples>0){if(ge(R)===!1){let M=R.textures,V=R.width,Y=R.height,$=n.COLOR_BUFFER_BIT,q=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Te=i.get(R),se=M.length>1;if(se)for(let Ee=0;Ee<M.length;Ee++)t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer);let Se=R.texture.mipmaps;Se&&Se.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Te.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let Ee=0;Ee<M.length;Ee++){if(R.resolveDepthBuffer&&(R.depthBuffer&&($|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&($|=n.STENCIL_BUFFER_BIT)),se){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Te.__webglColorRenderbuffer[Ee]);let re=i.get(M[Ee]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,re,0)}n.blitFramebuffer(0,0,V,Y,0,0,V,Y,$,n.NEAREST),l===!0&&(ke.length=0,Ue.length=0,ke.push(n.COLOR_ATTACHMENT0+Ee),R.depthBuffer&&R.resolveDepthBuffer===!1&&(ke.push(q),Ue.push(q),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Ue)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ke))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),se)for(let Ee=0;Ee<M.length;Ee++){t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.RENDERBUFFER,Te.__webglColorRenderbuffer[Ee]);let re=i.get(M[Ee]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.TEXTURE_2D,re,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){let M=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function ot(R){return Math.min(r.maxSamples,R.samples)}function ge(R){let M=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Oe(R){let M=s.render.frame;h.get(R)!==M&&(h.set(R,M),R.update())}function Lt(R,M){let V=R.colorSpace,Y=R.format,$=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||V!==ri&&V!==yi&&(qe.getTransfer(V)===tt?(Y!==at||$!==ht)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),M}function Ct(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=D,this.resetTextureUnits=F,this.setTexture2D=G,this.setTexture2DArray=N,this.setTexture3D=H,this.setTextureCube=O,this.rebindTextures=Pt,this.setupRenderTarget=U,this.updateRenderTargetMipmap=ut,this.updateMultisampleRenderTarget=xe,this.setupDepthRenderbuffer=Ye,this.setupFrameBufferTexture=ee,this.useMultisampledRTT=ge}function Zd(n,e){function t(i,r=yi){let o,s=qe.getTransfer(r);if(i===ht)return n.UNSIGNED_BYTE;if(i===Jr)return n.UNSIGNED_SHORT_4_4_4_4;if(i===$r)return n.UNSIGNED_SHORT_5_5_5_1;if(i===hs)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===us)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===ls)return n.BYTE;if(i===cs)return n.SHORT;if(i===Zi)return n.UNSIGNED_SHORT;if(i===Zr)return n.INT;if(i===kt)return n.UNSIGNED_INT;if(i===Vt)return n.FLOAT;if(i===Gi)return n.HALF_FLOAT;if(i===fs)return n.ALPHA;if(i===ds)return n.RGB;if(i===at)return n.RGBA;if(i===$i)return n.DEPTH_COMPONENT;if(i===Qi)return n.DEPTH_STENCIL;if(i===fr)return n.RED;if(i===er)return n.RED_INTEGER;if(i===dr)return n.RG;if(i===Qr)return n.RG_INTEGER;if(i===en)return n.RGBA_INTEGER;if(i===tn||i===rn||i===nn||i===on)if(s===tt)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===tn)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===rn)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===nn)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===on)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===tn)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===rn)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===nn)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===on)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Zn||i===Jn||i===$n||i===Qn)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===Zn)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Jn)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===$n)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Qn)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===eo||i===to||i===io)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(i===eo||i===to)return s===tt?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===io)return s===tt?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===ro||i===no||i===oo||i===so||i===ao||i===lo||i===co||i===ho||i===uo||i===fo||i===po||i===mo||i===go||i===vo)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(i===ro)return s===tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===no)return s===tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===oo)return s===tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===so)return s===tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ao)return s===tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===lo)return s===tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===co)return s===tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ho)return s===tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===uo)return s===tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===fo)return s===tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===po)return s===tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===mo)return s===tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===go)return s===tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===vo)return s===tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===xo||i===_o||i===yo)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(i===xo)return s===tt?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===_o)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===yo)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===bo||i===Mo||i===wo||i===So)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(i===bo)return o.COMPRESSED_RED_RGTC1_EXT;if(i===Mo)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===wo)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===So)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ji?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Cg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Pg=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Qs=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Cn(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Wt({vertexShader:Cg,fragmentShader:Pg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new je(new Pn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}};var ea=class extends oi{constructor(e,t){super();let i=this,r=null,o=1,s=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,g=null,v=typeof XRWebGLBinding<"u",m=new Qs,f={},x=t.getContextAttributes(),_=null,y=null,b=[],A=[],T=new pe,L=null,S=new Ft;S.viewport=new Je;let w=new Ft;w.viewport=new Je;let C=[S,w],F=new qs,D=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let j=b[K];return j===void 0&&(j=new An,b[K]=j),j.getTargetRaySpace()},this.getControllerGrip=function(K){let j=b[K];return j===void 0&&(j=new An,b[K]=j),j.getGripSpace()},this.getHand=function(K){let j=b[K];return j===void 0&&(j=new An,b[K]=j),j.getHandSpace()};function G(K){let j=A.indexOf(K.inputSource);if(j===-1)return;let ee=b[j];ee!==void 0&&(ee.update(K.inputSource,K.frame,c||s),ee.dispatchEvent({type:K.type,data:K.inputSource}))}function N(){r.removeEventListener("select",G),r.removeEventListener("selectstart",G),r.removeEventListener("selectend",G),r.removeEventListener("squeeze",G),r.removeEventListener("squeezestart",G),r.removeEventListener("squeezeend",G),r.removeEventListener("end",N),r.removeEventListener("inputsourceschange",H);for(let K=0;K<b.length;K++){let j=A[K];j!==null&&(A[K]=null,b[K].disconnect(j))}D=null,k=null,m.reset();for(let K in f)delete f[K];e.setRenderTarget(_),p=null,d=null,u=null,r=null,y=null,Ve.stop(),i.isPresenting=!1,e.setPixelRatio(L),e.setSize(T.width,T.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){o=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||s},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(K){if(r=K,r!==null){if(_=e.getRenderTarget(),r.addEventListener("select",G),r.addEventListener("selectstart",G),r.addEventListener("selectend",G),r.addEventListener("squeeze",G),r.addEventListener("squeezestart",G),r.addEventListener("squeezeend",G),r.addEventListener("end",N),r.addEventListener("inputsourceschange",H),x.xrCompatible!==!0&&await t.makeXRCompatible(),L=e.getPixelRatio(),e.getSize(T),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ee=null,Me=null,fe=null;x.depth&&(fe=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ee=x.stencil?Qi:$i,Me=x.stencil?Ji:kt);let Ye={colorFormat:t.RGBA8,depthFormat:fe,scaleFactor:o};u=this.getBinding(),d=u.createProjectionLayer(Ye),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new vt(d.textureWidth,d.textureHeight,{format:at,type:ht,depthTexture:new Ni(d.textureWidth,d.textureHeight,Me,void 0,void 0,void 0,void 0,void 0,void 0,ee),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let ee={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:o};p=new XRWebGLLayer(r,t,ee),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new vt(p.framebufferWidth,p.framebufferHeight,{format:at,type:ht,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,s=await r.requestReferenceSpace(a),Ve.setContext(r),Ve.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function H(K){for(let j=0;j<K.removed.length;j++){let ee=K.removed[j],Me=A.indexOf(ee);Me>=0&&(A[Me]=null,b[Me].disconnect(ee))}for(let j=0;j<K.added.length;j++){let ee=K.added[j],Me=A.indexOf(ee);if(Me===-1){for(let Ye=0;Ye<b.length;Ye++)if(Ye>=A.length){A.push(ee),Me=Ye;break}else if(A[Ye]===null){A[Ye]=ee,Me=Ye;break}if(Me===-1)break}let fe=b[Me];fe&&fe.connect(ee)}}let O=new P,J=new P;function Q(K,j,ee){O.setFromMatrixPosition(j.matrixWorld),J.setFromMatrixPosition(ee.matrixWorld);let Me=O.distanceTo(J),fe=j.projectionMatrix.elements,Ye=ee.projectionMatrix.elements,Pt=fe[14]/(fe[10]-1),U=fe[14]/(fe[10]+1),ut=(fe[9]+1)/fe[5],ke=(fe[9]-1)/fe[5],Ue=(fe[8]-1)/fe[0],xe=(Ye[8]+1)/Ye[0],ot=Pt*Ue,ge=Pt*xe,Oe=Me/(-Ue+xe),Lt=Oe*-Ue;if(j.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(Lt),K.translateZ(Oe),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),fe[10]===-1)K.projectionMatrix.copy(j.projectionMatrix),K.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{let Ct=Pt+Oe,R=U+Oe,M=ot-Lt,V=ge+(Me-Lt),Y=ut*U/R*Ct,$=ke*U/R*Ct;K.projectionMatrix.makePerspective(M,V,Y,$,Ct,R),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function oe(K,j){j===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(j.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(r===null)return;let j=K.near,ee=K.far;m.texture!==null&&(m.depthNear>0&&(j=m.depthNear),m.depthFar>0&&(ee=m.depthFar)),F.near=w.near=S.near=j,F.far=w.far=S.far=ee,(D!==F.near||k!==F.far)&&(r.updateRenderState({depthNear:F.near,depthFar:F.far}),D=F.near,k=F.far),F.layers.mask=K.layers.mask|6,S.layers.mask=F.layers.mask&3,w.layers.mask=F.layers.mask&5;let Me=K.parent,fe=F.cameras;oe(F,Me);for(let Ye=0;Ye<fe.length;Ye++)oe(fe[Ye],Me);fe.length===2?Q(F,S,w):F.projectionMatrix.copy(S.projectionMatrix),me(K,F,Me)};function me(K,j,ee){ee===null?K.matrix.copy(j.matrixWorld):(K.matrix.copy(ee.matrixWorld),K.matrix.invert(),K.matrix.multiply(j.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(j.projectionMatrix),K.projectionMatrixInverse.copy(j.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=To*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(K){l=K,d!==null&&(d.fixedFoveation=K),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(F)},this.getCameraTexture=function(K){return f[K]};let Ie=null;function Ze(K,j){if(h=j.getViewerPose(c||s),g=j,h!==null){let ee=h.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let Me=!1;ee.length!==F.cameras.length&&(F.cameras.length=0,Me=!0);for(let U=0;U<ee.length;U++){let ut=ee[U],ke=null;if(p!==null)ke=p.getViewport(ut);else{let xe=u.getViewSubImage(d,ut);ke=xe.viewport,U===0&&(e.setRenderTargetTextures(y,xe.colorTexture,xe.depthStencilTexture),e.setRenderTarget(y))}let Ue=C[U];Ue===void 0&&(Ue=new Ft,Ue.layers.enable(U),Ue.viewport=new Je,C[U]=Ue),Ue.matrix.fromArray(ut.transform.matrix),Ue.matrix.decompose(Ue.position,Ue.quaternion,Ue.scale),Ue.projectionMatrix.fromArray(ut.projectionMatrix),Ue.projectionMatrixInverse.copy(Ue.projectionMatrix).invert(),Ue.viewport.set(ke.x,ke.y,ke.width,ke.height),U===0&&(F.matrix.copy(Ue.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Me===!0&&F.cameras.push(Ue)}let fe=r.enabledFeatures;if(fe&&fe.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){u=i.getBinding();let U=u.getDepthInformation(ee[0]);U&&U.isValid&&U.texture&&m.init(U,r.renderState)}if(fe&&fe.includes("camera-access")&&v){e.state.unbindTexture(),u=i.getBinding();for(let U=0;U<ee.length;U++){let ut=ee[U].camera;if(ut){let ke=f[ut];ke||(ke=new Cn,f[ut]=ke);let Ue=u.getCameraImage(ut);ke.sourceTexture=Ue}}}}for(let ee=0;ee<b.length;ee++){let Me=A[ee],fe=b[ee];Me!==null&&fe!==void 0&&fe.update(Me,j,c||s)}Ie&&Ie(K,j),j.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:j}),g=null}let Ve=new Ys;Ve.setAnimationLoop(Ze),this.setAnimationLoop=function(K){Ie=K},this.dispose=function(){}}};var Xr=new ai,Lg=new Ke;function Jd(n,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function i(m,f){f.color.getRGB(m.fogColor.value,Ns(n)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function r(m,f,x,_,y){f.isMeshBasicMaterial||f.isMeshLambertMaterial?o(m,f):f.isMeshToonMaterial?(o(m,f),u(m,f)):f.isMeshPhongMaterial?(o(m,f),h(m,f)):f.isMeshStandardMaterial?(o(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,y)):f.isMeshMatcapMaterial?(o(m,f),g(m,f)):f.isMeshDepthMaterial?o(m,f):f.isMeshDistanceMaterial?(o(m,f),v(m,f)):f.isMeshNormalMaterial?o(m,f):f.isLineBasicMaterial?(s(m,f),f.isLineDashedMaterial&&a(m,f)):f.isPointsMaterial?l(m,f,x,_):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function o(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===bt&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===bt&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let x=e.get(f),_=x.envMap,y=x.envMapRotation;_&&(m.envMap.value=_,Xr.copy(y),Xr.x*=-1,Xr.y*=-1,Xr.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Xr.y*=-1,Xr.z*=-1),m.envMapRotation.value.setFromMatrix4(Lg.makeRotationFromEuler(Xr)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function s(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,x,_){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*x,m.scale.value=_*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,x){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===bt&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function v(m,f){let x=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function $d(n,e,t,i){let r={},o={},s=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,_){let y=_.program;i.uniformBlockBinding(x,y)}function c(x,_){let y=r[x.id];y===void 0&&(g(x),y=h(x),r[x.id]=y,x.addEventListener("dispose",m));let b=_.program;i.updateUBOMapping(x,b);let A=e.render.frame;o[x.id]!==A&&(d(x),o[x.id]=A)}function h(x){let _=u();x.__bindingPointIndex=_;let y=n.createBuffer(),b=x.__size,A=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,b,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,_,y),y}function u(){for(let x=0;x<a;x++)if(s.indexOf(x)===-1)return s.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(x){let _=r[x.id],y=x.uniforms,b=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let A=0,T=y.length;A<T;A++){let L=Array.isArray(y[A])?y[A]:[y[A]];for(let S=0,w=L.length;S<w;S++){let C=L[S];if(p(C,A,S,b)===!0){let F=C.__offset,D=Array.isArray(C.value)?C.value:[C.value],k=0;for(let G=0;G<D.length;G++){let N=D[G],H=v(N);typeof N=="number"||typeof N=="boolean"?(C.__data[0]=N,n.bufferSubData(n.UNIFORM_BUFFER,F+k,C.__data)):N.isMatrix3?(C.__data[0]=N.elements[0],C.__data[1]=N.elements[1],C.__data[2]=N.elements[2],C.__data[3]=0,C.__data[4]=N.elements[3],C.__data[5]=N.elements[4],C.__data[6]=N.elements[5],C.__data[7]=0,C.__data[8]=N.elements[6],C.__data[9]=N.elements[7],C.__data[10]=N.elements[8],C.__data[11]=0):(N.toArray(C.__data,k),k+=H.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,F,C.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(x,_,y,b){let A=x.value,T=_+"_"+y;if(b[T]===void 0)return typeof A=="number"||typeof A=="boolean"?b[T]=A:b[T]=A.clone(),!0;{let L=b[T];if(typeof A=="number"||typeof A=="boolean"){if(L!==A)return b[T]=A,!0}else if(L.equals(A)===!1)return L.copy(A),!0}return!1}function g(x){let _=x.uniforms,y=0,b=16;for(let T=0,L=_.length;T<L;T++){let S=Array.isArray(_[T])?_[T]:[_[T]];for(let w=0,C=S.length;w<C;w++){let F=S[w],D=Array.isArray(F.value)?F.value:[F.value];for(let k=0,G=D.length;k<G;k++){let N=D[k],H=v(N),O=y%b,J=O%H.boundary,Q=O+J;y+=J,Q!==0&&b-Q<H.storage&&(y+=b-Q),F.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=y,y+=H.storage}}}let A=y%b;return A>0&&(y+=b-A),x.__size=y,x.__cache={},this}function v(x){let _={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(_.boundary=4,_.storage=4):x.isVector2?(_.boundary=8,_.storage=8):x.isVector3||x.isColor?(_.boundary=16,_.storage=12):x.isVector4?(_.boundary=16,_.storage=16):x.isMatrix3?(_.boundary=48,_.storage=48):x.isMatrix4?(_.boundary=64,_.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),_}function m(x){let _=x.target;_.removeEventListener("dispose",m);let y=s.indexOf(_.__bindingPointIndex);s.splice(y,1),n.deleteBuffer(r[_.id]),delete r[_.id],delete o[_.id]}function f(){for(let x in r)n.deleteBuffer(r[x]);s=[],r={},o={}}return{bind:l,update:c,dispose:f}}var ko=class{constructor(e={}){let{canvas:t=Jc(),context:i=null,depth:r=!0,stencil:o=!1,alpha:s=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=s;let g=new Uint32Array(4),v=new Int32Array(4),m=null,f=null,x=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ii,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,b=!1;this._outputColorSpace=$t;let A=0,T=0,L=null,S=-1,w=null,C=new Je,F=new Je,D=null,k=new Be(0),G=0,N=t.width,H=t.height,O=1,J=null,Q=null,oe=new Je(0,0,N,H),me=new Je(0,0,N,H),Ie=!1,Ze=new Rn,Ve=!1,K=!1,j=new Ke,ee=new P,Me=new Je,fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ye=!1;function Pt(){return L===null?O:1}let U=i;function ut(E,z){return t.getContext(E,z)}try{let E={alpha:!0,depth:r,stencil:o,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",ae,!1),t.addEventListener("webglcontextrestored",ve,!1),t.addEventListener("webglcontextcreationerror",te,!1),U===null){let z="webgl2";if(U=ut(z,E),U===null)throw ut(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let ke,Ue,xe,ot,ge,Oe,Lt,Ct,R,M,V,Y,$,q,Te,se,Se,Ee,re,ue,Ne,Ae,ce,We;function I(){ke=new dd(U),ke.init(),Ae=new Zd(U,ke),Ue=new rd(U,ke,e,Ae),xe=new Kd(U,ke),Ue.reversedDepthBuffer&&d&&xe.buffers.depth.setReversed(!0),ot=new gd(U),ge=new zd,Oe=new jd(U,ke,xe,ge,Ue,Ae,ot),Lt=new od(y),Ct=new fd(y),R=new _h(U),ce=new td(U,R),M=new pd(U,R,ot,ce),V=new xd(U,M,R,ot),re=new vd(U,Ue,Oe),se=new nd(ge),Y=new Nd(y,Lt,Ct,ke,Ue,ce,se),$=new Jd(y,ge),q=new Gd,Te=new Wd(ke),Ee=new ed(y,Lt,Ct,xe,V,p,l),Se=new Yd(y,V,Ue),We=new $d(U,ot,Ue,xe),ue=new id(U,ke,ot),Ne=new md(U,ke,ot),ot.programs=Y.programs,y.capabilities=Ue,y.extensions=ke,y.properties=ge,y.renderLists=q,y.shadowMap=Se,y.state=xe,y.info=ot}I();let ne=new ea(y,U);this.xr=ne,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let E=ke.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=ke.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(E){E!==void 0&&(O=E,this.setSize(N,H,!1))},this.getSize=function(E){return E.set(N,H)},this.setSize=function(E,z,W=!0){if(ne.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=E,H=z,t.width=Math.floor(E*O),t.height=Math.floor(z*O),W===!0&&(t.style.width=E+"px",t.style.height=z+"px"),this.setViewport(0,0,E,z)},this.getDrawingBufferSize=function(E){return E.set(N*O,H*O).floor()},this.setDrawingBufferSize=function(E,z,W){N=E,H=z,O=W,t.width=Math.floor(E*W),t.height=Math.floor(z*W),this.setViewport(0,0,E,z)},this.getCurrentViewport=function(E){return E.copy(C)},this.getViewport=function(E){return E.copy(oe)},this.setViewport=function(E,z,W,X){E.isVector4?oe.set(E.x,E.y,E.z,E.w):oe.set(E,z,W,X),xe.viewport(C.copy(oe).multiplyScalar(O).round())},this.getScissor=function(E){return E.copy(me)},this.setScissor=function(E,z,W,X){E.isVector4?me.set(E.x,E.y,E.z,E.w):me.set(E,z,W,X),xe.scissor(F.copy(me).multiplyScalar(O).round())},this.getScissorTest=function(){return Ie},this.setScissorTest=function(E){xe.setScissorTest(Ie=E)},this.setOpaqueSort=function(E){J=E},this.setTransparentSort=function(E){Q=E},this.getClearColor=function(E){return E.copy(Ee.getClearColor())},this.setClearColor=function(){Ee.setClearColor(...arguments)},this.getClearAlpha=function(){return Ee.getClearAlpha()},this.setClearAlpha=function(){Ee.setClearAlpha(...arguments)},this.clear=function(E=!0,z=!0,W=!0){let X=0;if(E){let B=!1;if(L!==null){let ie=L.texture.format;B=ie===en||ie===Qr||ie===er}if(B){let ie=L.texture.type,he=ie===ht||ie===kt||ie===Zi||ie===Ji||ie===Jr||ie===$r,_e=Ee.getClearColor(),de=Ee.getClearAlpha(),De=_e.r,ze=_e.g,Pe=_e.b;he?(g[0]=De,g[1]=ze,g[2]=Pe,g[3]=de,U.clearBufferuiv(U.COLOR,0,g)):(v[0]=De,v[1]=ze,v[2]=Pe,v[3]=de,U.clearBufferiv(U.COLOR,0,v))}else X|=U.COLOR_BUFFER_BIT}z&&(X|=U.DEPTH_BUFFER_BIT),W&&(X|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ae,!1),t.removeEventListener("webglcontextrestored",ve,!1),t.removeEventListener("webglcontextcreationerror",te,!1),Ee.dispose(),q.dispose(),Te.dispose(),ge.dispose(),Lt.dispose(),Ct.dispose(),V.dispose(),ce.dispose(),We.dispose(),Y.dispose(),ne.dispose(),ne.removeEventListener("sessionstart",Bi),ne.removeEventListener("sessionend",ec),Ur.stop()};function ae(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function ve(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let E=ot.autoReset,z=Se.enabled,W=Se.autoUpdate,X=Se.needsUpdate,B=Se.type;I(),ot.autoReset=E,Se.enabled=z,Se.autoUpdate=W,Se.needsUpdate=X,Se.type=B}function te(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Z(E){let z=E.target;z.removeEventListener("dispose",Z),be(z)}function be(E){Ge(E),ge.remove(E)}function Ge(E){let z=ge.get(E).programs;z!==void 0&&(z.forEach(function(W){Y.releaseProgram(W)}),E.isShaderMaterial&&Y.releaseShaderCache(E))}this.renderBufferDirect=function(E,z,W,X,B,ie){z===null&&(z=fe);let he=B.isMesh&&B.matrixWorld.determinant()<0,_e=ym(E,z,W,X,B);xe.setMaterial(X,he);let de=W.index,De=1;if(X.wireframe===!0){if(de=M.getWireframeAttribute(W),de===void 0)return;De=2}let ze=W.drawRange,Pe=W.attributes.position,Qe=ze.start*De,ft=(ze.start+ze.count)*De;ie!==null&&(Qe=Math.max(Qe,ie.start*De),ft=Math.min(ft,(ie.start+ie.count)*De)),de!==null?(Qe=Math.max(Qe,0),ft=Math.min(ft,de.count)):Pe!=null&&(Qe=Math.max(Qe,0),ft=Math.min(ft,Pe.count));let Et=ft-Qe;if(Et<0||Et===1/0)return;ce.setup(B,X,_e,W,de);let gt,dt=ue;if(de!==null&&(gt=R.get(de),dt=Ne,dt.setIndex(gt)),B.isMesh)X.wireframe===!0?(xe.setLineWidth(X.wireframeLinewidth*Pt()),dt.setMode(U.LINES)):dt.setMode(U.TRIANGLES);else if(B.isLine){let Le=X.linewidth;Le===void 0&&(Le=1),xe.setLineWidth(Le*Pt()),B.isLineSegments?dt.setMode(U.LINES):B.isLineLoop?dt.setMode(U.LINE_LOOP):dt.setMode(U.LINE_STRIP)}else B.isPoints?dt.setMode(U.POINTS):B.isSprite&&dt.setMode(U.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)pr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),dt.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(ke.get("WEBGL_multi_draw"))dt.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let Le=B._multiDrawStarts,_t=B._multiDrawCounts,rt=B._multiDrawCount,hi=de?R.get(de).bytesPerElement:1,jr=ge.get(X).currentProgram.getUniforms();for(let ui=0;ui<rt;ui++)jr.setValue(U,"_gl_DrawID",ui),dt.render(Le[ui]/hi,_t[ui])}else if(B.isInstancedMesh)dt.renderInstances(Qe,Et,B.count);else if(W.isInstancedBufferGeometry){let Le=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,_t=Math.min(W.instanceCount,Le);dt.renderInstances(Qe,Et,_t)}else dt.render(Qe,Et)};function mt(E,z,W){E.transparent===!0&&E.side===ct&&E.forceSinglePass===!1?(E.side=bt,E.needsUpdate=!0,Jo(E,z,W),E.side=Jt,E.needsUpdate=!0,Jo(E,z,W),E.side=ct):Jo(E,z,W)}this.compile=function(E,z,W=null){W===null&&(W=E),f=Te.get(W),f.init(z),_.push(f),W.traverseVisible(function(B){B.isLight&&B.layers.test(z.layers)&&(f.pushLight(B),B.castShadow&&f.pushShadow(B))}),E!==W&&E.traverseVisible(function(B){B.isLight&&B.layers.test(z.layers)&&(f.pushLight(B),B.castShadow&&f.pushShadow(B))}),f.setupLights();let X=new Set;return E.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let ie=B.material;if(ie)if(Array.isArray(ie))for(let he=0;he<ie.length;he++){let _e=ie[he];mt(_e,W,B),X.add(_e)}else mt(ie,W,B),X.add(ie)}),f=_.pop(),X},this.compileAsync=function(E,z,W=null){let X=this.compile(E,z,W);return new Promise(B=>{function ie(){if(X.forEach(function(he){ge.get(he).currentProgram.isReady()&&X.delete(he)}),X.size===0){B(E);return}setTimeout(ie,10)}ke.get("KHR_parallel_shader_compile")!==null?ie():setTimeout(ie,10)})};let st=null;function qi(E){st&&st(E)}function Bi(){Ur.stop()}function ec(){Ur.start()}let Ur=new Ys;Ur.setAnimationLoop(qi),typeof self<"u"&&Ur.setContext(self),this.setAnimationLoop=function(E){st=E,ne.setAnimationLoop(E),E===null?Ur.stop():Ur.start()},ne.addEventListener("sessionstart",Bi),ne.addEventListener("sessionend",ec),this.render=function(E,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),ne.enabled===!0&&ne.isPresenting===!0&&(ne.cameraAutoUpdate===!0&&ne.updateCamera(z),z=ne.getCamera()),E.isScene===!0&&E.onBeforeRender(y,E,z,L),f=Te.get(E,_.length),f.init(z),_.push(f),j.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),Ze.setFromProjectionMatrix(j,Qt,z.reversedDepth),K=this.localClippingEnabled,Ve=se.init(this.clippingPlanes,K),m=q.get(E,x.length),m.init(),x.push(m),ne.enabled===!0&&ne.isPresenting===!0){let ie=y.xr.getDepthSensingMesh();ie!==null&&Ia(ie,z,-1/0,y.sortObjects)}Ia(E,z,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(J,Q),Ye=ne.enabled===!1||ne.isPresenting===!1||ne.hasDepthSensing()===!1,Ye&&Ee.addToRenderList(m,E),this.info.render.frame++,Ve===!0&&se.beginShadows();let W=f.state.shadowsArray;Se.render(W,E,z),Ve===!0&&se.endShadows(),this.info.autoReset===!0&&this.info.reset();let X=m.opaque,B=m.transmissive;if(f.setupLights(),z.isArrayCamera){let ie=z.cameras;if(B.length>0)for(let he=0,_e=ie.length;he<_e;he++){let de=ie[he];ic(X,B,E,de)}Ye&&Ee.render(E);for(let he=0,_e=ie.length;he<_e;he++){let de=ie[he];tc(m,E,de,de.viewport)}}else B.length>0&&ic(X,B,E,z),Ye&&Ee.render(E),tc(m,E,z);L!==null&&T===0&&(Oe.updateMultisampleRenderTarget(L),Oe.updateRenderTargetMipmap(L)),E.isScene===!0&&E.onAfterRender(y,E,z),ce.resetDefaultState(),S=-1,w=null,_.pop(),_.length>0?(f=_[_.length-1],Ve===!0&&se.setGlobalState(y.clippingPlanes,f.state.camera)):f=null,x.pop(),x.length>0?m=x[x.length-1]:m=null};function Ia(E,z,W,X){if(E.visible===!1)return;if(E.layers.test(z.layers)){if(E.isGroup)W=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(z);else if(E.isLight)f.pushLight(E),E.castShadow&&f.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||Ze.intersectsSprite(E)){X&&Me.setFromMatrixPosition(E.matrixWorld).applyMatrix4(j);let he=V.update(E),_e=E.material;_e.visible&&m.push(E,he,_e,W,Me.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||Ze.intersectsObject(E))){let he=V.update(E),_e=E.material;if(X&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Me.copy(E.boundingSphere.center)):(he.boundingSphere===null&&he.computeBoundingSphere(),Me.copy(he.boundingSphere.center)),Me.applyMatrix4(E.matrixWorld).applyMatrix4(j)),Array.isArray(_e)){let de=he.groups;for(let De=0,ze=de.length;De<ze;De++){let Pe=de[De],Qe=_e[Pe.materialIndex];Qe&&Qe.visible&&m.push(E,he,Qe,W,Me.z,Pe)}}else _e.visible&&m.push(E,he,_e,W,Me.z,null)}}let ie=E.children;for(let he=0,_e=ie.length;he<_e;he++)Ia(ie[he],z,W,X)}function tc(E,z,W,X){let B=E.opaque,ie=E.transmissive,he=E.transparent;f.setupLightsView(W),Ve===!0&&se.setGlobalState(y.clippingPlanes,W),X&&xe.viewport(C.copy(X)),B.length>0&&Zo(B,z,W),ie.length>0&&Zo(ie,z,W),he.length>0&&Zo(he,z,W),xe.buffers.depth.setTest(!0),xe.buffers.depth.setMask(!0),xe.buffers.color.setMask(!0),xe.setPolygonOffset(!1)}function ic(E,z,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[X.id]===void 0&&(f.state.transmissionRenderTarget[X.id]=new vt(1,1,{generateMipmaps:!0,type:ke.has("EXT_color_buffer_half_float")||ke.has("EXT_color_buffer_float")?Gi:ht,minFilter:It,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:qe.workingColorSpace}));let ie=f.state.transmissionRenderTarget[X.id],he=X.viewport||C;ie.setSize(he.z*y.transmissionResolutionScale,he.w*y.transmissionResolutionScale);let _e=y.getRenderTarget(),de=y.getActiveCubeFace(),De=y.getActiveMipmapLevel();y.setRenderTarget(ie),y.getClearColor(k),G=y.getClearAlpha(),G<1&&y.setClearColor(16777215,.5),y.clear(),Ye&&Ee.render(W);let ze=y.toneMapping;y.toneMapping=ii;let Pe=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),f.setupLightsView(X),Ve===!0&&se.setGlobalState(y.clippingPlanes,X),Zo(E,W,X),Oe.updateMultisampleRenderTarget(ie),Oe.updateRenderTargetMipmap(ie),ke.has("WEBGL_multisampled_render_to_texture")===!1){let Qe=!1;for(let ft=0,Et=z.length;ft<Et;ft++){let gt=z[ft],dt=gt.object,Le=gt.geometry,_t=gt.material,rt=gt.group;if(_t.side===ct&&dt.layers.test(X.layers)){let hi=_t.side;_t.side=bt,_t.needsUpdate=!0,rc(dt,W,X,Le,_t,rt),_t.side=hi,_t.needsUpdate=!0,Qe=!0}}Qe===!0&&(Oe.updateMultisampleRenderTarget(ie),Oe.updateRenderTargetMipmap(ie))}y.setRenderTarget(_e,de,De),y.setClearColor(k,G),Pe!==void 0&&(X.viewport=Pe),y.toneMapping=ze}function Zo(E,z,W){let X=z.isScene===!0?z.overrideMaterial:null;for(let B=0,ie=E.length;B<ie;B++){let he=E[B],_e=he.object,de=he.geometry,De=he.group,ze=he.material;ze.allowOverride===!0&&X!==null&&(ze=X),_e.layers.test(W.layers)&&rc(_e,z,W,de,ze,De)}}function rc(E,z,W,X,B,ie){E.onBeforeRender(y,z,W,X,B,ie),E.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),B.onBeforeRender(y,z,W,X,E,ie),B.transparent===!0&&B.side===ct&&B.forceSinglePass===!1?(B.side=bt,B.needsUpdate=!0,y.renderBufferDirect(W,z,X,B,E,ie),B.side=Jt,B.needsUpdate=!0,y.renderBufferDirect(W,z,X,B,E,ie),B.side=ct):y.renderBufferDirect(W,z,X,B,E,ie),E.onAfterRender(y,z,W,X,B,ie)}function Jo(E,z,W){z.isScene!==!0&&(z=fe);let X=ge.get(E),B=f.state.lights,ie=f.state.shadowsArray,he=B.state.version,_e=Y.getParameters(E,B.state,ie,z,W),de=Y.getProgramCacheKey(_e),De=X.programs;X.environment=E.isMeshStandardMaterial?z.environment:null,X.fog=z.fog,X.envMap=(E.isMeshStandardMaterial?Ct:Lt).get(E.envMap||X.environment),X.envMapRotation=X.environment!==null&&E.envMap===null?z.environmentRotation:E.envMapRotation,De===void 0&&(E.addEventListener("dispose",Z),De=new Map,X.programs=De);let ze=De.get(de);if(ze!==void 0){if(X.currentProgram===ze&&X.lightsStateVersion===he)return oc(E,_e),ze}else _e.uniforms=Y.getUniforms(E),E.onBeforeCompile(_e,y),ze=Y.acquireProgram(_e,de),De.set(de,ze),X.uniforms=_e.uniforms;let Pe=X.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Pe.clippingPlanes=se.uniform),oc(E,_e),X.needsLights=Mm(E),X.lightsStateVersion=he,X.needsLights&&(Pe.ambientLightColor.value=B.state.ambient,Pe.lightProbe.value=B.state.probe,Pe.directionalLights.value=B.state.directional,Pe.directionalLightShadows.value=B.state.directionalShadow,Pe.spotLights.value=B.state.spot,Pe.spotLightShadows.value=B.state.spotShadow,Pe.rectAreaLights.value=B.state.rectArea,Pe.ltc_1.value=B.state.rectAreaLTC1,Pe.ltc_2.value=B.state.rectAreaLTC2,Pe.pointLights.value=B.state.point,Pe.pointLightShadows.value=B.state.pointShadow,Pe.hemisphereLights.value=B.state.hemi,Pe.directionalShadowMap.value=B.state.directionalShadowMap,Pe.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Pe.spotShadowMap.value=B.state.spotShadowMap,Pe.spotLightMatrix.value=B.state.spotLightMatrix,Pe.spotLightMap.value=B.state.spotLightMap,Pe.pointShadowMap.value=B.state.pointShadowMap,Pe.pointShadowMatrix.value=B.state.pointShadowMatrix),X.currentProgram=ze,X.uniformsList=null,ze}function nc(E){if(E.uniformsList===null){let z=E.currentProgram.getUniforms();E.uniformsList=Er.seqWithValue(z.seq,E.uniforms)}return E.uniformsList}function oc(E,z){let W=ge.get(E);W.outputColorSpace=z.outputColorSpace,W.batching=z.batching,W.batchingColor=z.batchingColor,W.instancing=z.instancing,W.instancingColor=z.instancingColor,W.instancingMorph=z.instancingMorph,W.skinning=z.skinning,W.morphTargets=z.morphTargets,W.morphNormals=z.morphNormals,W.morphColors=z.morphColors,W.morphTargetsCount=z.morphTargetsCount,W.numClippingPlanes=z.numClippingPlanes,W.numIntersection=z.numClipIntersection,W.vertexAlphas=z.vertexAlphas,W.vertexTangents=z.vertexTangents,W.toneMapping=z.toneMapping}function ym(E,z,W,X,B){z.isScene!==!0&&(z=fe),Oe.resetTextureUnits();let ie=z.fog,he=X.isMeshStandardMaterial?z.environment:null,_e=L===null?y.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:ri,de=(X.isMeshStandardMaterial?Ct:Lt).get(X.envMap||he),De=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,ze=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Pe=!!W.morphAttributes.position,Qe=!!W.morphAttributes.normal,ft=!!W.morphAttributes.color,Et=ii;X.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(Et=y.toneMapping);let gt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,dt=gt!==void 0?gt.length:0,Le=ge.get(X),_t=f.state.lights;if(Ve===!0&&(K===!0||E!==w)){let Zt=E===w&&X.id===S;se.setState(X,E,Zt)}let rt=!1;X.version===Le.__version?(Le.needsLights&&Le.lightsStateVersion!==_t.state.version||Le.outputColorSpace!==_e||B.isBatchedMesh&&Le.batching===!1||!B.isBatchedMesh&&Le.batching===!0||B.isBatchedMesh&&Le.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Le.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Le.instancing===!1||!B.isInstancedMesh&&Le.instancing===!0||B.isSkinnedMesh&&Le.skinning===!1||!B.isSkinnedMesh&&Le.skinning===!0||B.isInstancedMesh&&Le.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Le.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Le.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Le.instancingMorph===!1&&B.morphTexture!==null||Le.envMap!==de||X.fog===!0&&Le.fog!==ie||Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==se.numPlanes||Le.numIntersection!==se.numIntersection)||Le.vertexAlphas!==De||Le.vertexTangents!==ze||Le.morphTargets!==Pe||Le.morphNormals!==Qe||Le.morphColors!==ft||Le.toneMapping!==Et||Le.morphTargetsCount!==dt)&&(rt=!0):(rt=!0,Le.__version=X.version);let hi=Le.currentProgram;rt===!0&&(hi=Jo(X,z,B));let jr=!1,ui=!1,Hn=!1,yt=hi.getUniforms(),xi=Le.uniforms;if(xe.useProgram(hi.program)&&(jr=!0,ui=!0,Hn=!0),X.id!==S&&(S=X.id,ui=!0),jr||w!==E){xe.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),yt.setValue(U,"projectionMatrix",E.projectionMatrix),yt.setValue(U,"viewMatrix",E.matrixWorldInverse);let ti=yt.map.cameraPosition;ti!==void 0&&ti.setValue(U,ee.setFromMatrixPosition(E.matrixWorld)),Ue.logarithmicDepthBuffer&&yt.setValue(U,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&yt.setValue(U,"isOrthographic",E.isOrthographicCamera===!0),w!==E&&(w=E,ui=!0,Hn=!0)}if(B.isSkinnedMesh){yt.setOptional(U,B,"bindMatrix"),yt.setOptional(U,B,"bindMatrixInverse");let Zt=B.skeleton;Zt&&(Zt.boneTexture===null&&Zt.computeBoneTexture(),yt.setValue(U,"boneTexture",Zt.boneTexture,Oe))}B.isBatchedMesh&&(yt.setOptional(U,B,"batchingTexture"),yt.setValue(U,"batchingTexture",B._matricesTexture,Oe),yt.setOptional(U,B,"batchingIdTexture"),yt.setValue(U,"batchingIdTexture",B._indirectTexture,Oe),yt.setOptional(U,B,"batchingColorTexture"),B._colorsTexture!==null&&yt.setValue(U,"batchingColorTexture",B._colorsTexture,Oe));let _i=W.morphAttributes;if((_i.position!==void 0||_i.normal!==void 0||_i.color!==void 0)&&re.update(B,W,hi),(ui||Le.receiveShadow!==B.receiveShadow)&&(Le.receiveShadow=B.receiveShadow,yt.setValue(U,"receiveShadow",B.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(xi.envMap.value=de,xi.flipEnvMap.value=de.isCubeTexture&&de.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&z.environment!==null&&(xi.envMapIntensity.value=z.environmentIntensity),ui&&(yt.setValue(U,"toneMappingExposure",y.toneMappingExposure),Le.needsLights&&bm(xi,Hn),ie&&X.fog===!0&&$.refreshFogUniforms(xi,ie),$.refreshMaterialUniforms(xi,X,O,H,f.state.transmissionRenderTarget[E.id]),Er.upload(U,nc(Le),xi,Oe)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Er.upload(U,nc(Le),xi,Oe),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&yt.setValue(U,"center",B.center),yt.setValue(U,"modelViewMatrix",B.modelViewMatrix),yt.setValue(U,"normalMatrix",B.normalMatrix),yt.setValue(U,"modelMatrix",B.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let Zt=X.uniformsGroups;for(let ti=0,ka=Zt.length;ti<ka;ti++){let Fr=Zt[ti];We.update(Fr,hi),We.bind(Fr,hi)}}return hi}function bm(E,z){E.ambientLightColor.needsUpdate=z,E.lightProbe.needsUpdate=z,E.directionalLights.needsUpdate=z,E.directionalLightShadows.needsUpdate=z,E.pointLights.needsUpdate=z,E.pointLightShadows.needsUpdate=z,E.spotLights.needsUpdate=z,E.spotLightShadows.needsUpdate=z,E.rectAreaLights.needsUpdate=z,E.hemisphereLights.needsUpdate=z}function Mm(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(E,z,W){let X=ge.get(E);X.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),ge.get(E.texture).__webglTexture=z,ge.get(E.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:W,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,z){let W=ge.get(E);W.__webglFramebuffer=z,W.__useDefaultFramebuffer=z===void 0};let wm=U.createFramebuffer();this.setRenderTarget=function(E,z=0,W=0){L=E,A=z,T=W;let X=!0,B=null,ie=!1,he=!1;if(E){let de=ge.get(E);if(de.__useDefaultFramebuffer!==void 0)xe.bindFramebuffer(U.FRAMEBUFFER,null),X=!1;else if(de.__webglFramebuffer===void 0)Oe.setupRenderTarget(E);else if(de.__hasExternalTextures)Oe.rebindTextures(E,ge.get(E.texture).__webglTexture,ge.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Pe=E.depthTexture;if(de.__boundDepthTexture!==Pe){if(Pe!==null&&ge.has(Pe)&&(E.width!==Pe.image.width||E.height!==Pe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Oe.setupDepthRenderbuffer(E)}}let De=E.texture;(De.isData3DTexture||De.isDataArrayTexture||De.isCompressedArrayTexture)&&(he=!0);let ze=ge.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(ze[z])?B=ze[z][W]:B=ze[z],ie=!0):E.samples>0&&Oe.useMultisampledRTT(E)===!1?B=ge.get(E).__webglMultisampledFramebuffer:Array.isArray(ze)?B=ze[W]:B=ze,C.copy(E.viewport),F.copy(E.scissor),D=E.scissorTest}else C.copy(oe).multiplyScalar(O).floor(),F.copy(me).multiplyScalar(O).floor(),D=Ie;if(W!==0&&(B=wm),xe.bindFramebuffer(U.FRAMEBUFFER,B)&&X&&xe.drawBuffers(E,B),xe.viewport(C),xe.scissor(F),xe.setScissorTest(D),ie){let de=ge.get(E.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+z,de.__webglTexture,W)}else if(he){let de=z;for(let De=0;De<E.textures.length;De++){let ze=ge.get(E.textures[De]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+De,ze.__webglTexture,W,de)}}else if(E!==null&&W!==0){let de=ge.get(E.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,de.__webglTexture,W)}S=-1},this.readRenderTargetPixels=function(E,z,W,X,B,ie,he,_e=0){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let de=ge.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&he!==void 0&&(de=de[he]),de){xe.bindFramebuffer(U.FRAMEBUFFER,de);try{let De=E.textures[_e],ze=De.format,Pe=De.type;if(!Ue.textureFormatReadable(ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ue.textureTypeReadable(Pe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=E.width-X&&W>=0&&W<=E.height-B&&(E.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+_e),U.readPixels(z,W,X,B,Ae.convert(ze),Ae.convert(Pe),ie))}finally{let De=L!==null?ge.get(L).__webglFramebuffer:null;xe.bindFramebuffer(U.FRAMEBUFFER,De)}}},this.readRenderTargetPixelsAsync=async function(E,z,W,X,B,ie,he,_e=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let de=ge.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&he!==void 0&&(de=de[he]),de)if(z>=0&&z<=E.width-X&&W>=0&&W<=E.height-B){xe.bindFramebuffer(U.FRAMEBUFFER,de);let De=E.textures[_e],ze=De.format,Pe=De.type;if(!Ue.textureFormatReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ue.textureTypeReadable(Pe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Qe=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Qe),U.bufferData(U.PIXEL_PACK_BUFFER,ie.byteLength,U.STREAM_READ),E.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+_e),U.readPixels(z,W,X,B,Ae.convert(ze),Ae.convert(Pe),0);let ft=L!==null?ge.get(L).__webglFramebuffer:null;xe.bindFramebuffer(U.FRAMEBUFFER,ft);let Et=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await $c(U,Et,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Qe),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,ie),U.deleteBuffer(Qe),U.deleteSync(Et),ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,z=null,W=0){let X=Math.pow(2,-W),B=Math.floor(E.image.width*X),ie=Math.floor(E.image.height*X),he=z!==null?z.x:0,_e=z!==null?z.y:0;Oe.setTexture2D(E,0),U.copyTexSubImage2D(U.TEXTURE_2D,W,0,0,he,_e,B,ie),xe.unbindTexture()};let Sm=U.createFramebuffer(),Em=U.createFramebuffer();this.copyTextureToTexture=function(E,z,W=null,X=null,B=0,ie=null){ie===null&&(B!==0?(pr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ie=B,B=0):ie=0);let he,_e,de,De,ze,Pe,Qe,ft,Et,gt=E.isCompressedTexture?E.mipmaps[ie]:E.image;if(W!==null)he=W.max.x-W.min.x,_e=W.max.y-W.min.y,de=W.isBox3?W.max.z-W.min.z:1,De=W.min.x,ze=W.min.y,Pe=W.isBox3?W.min.z:0;else{let _i=Math.pow(2,-B);he=Math.floor(gt.width*_i),_e=Math.floor(gt.height*_i),E.isDataArrayTexture?de=gt.depth:E.isData3DTexture?de=Math.floor(gt.depth*_i):de=1,De=0,ze=0,Pe=0}X!==null?(Qe=X.x,ft=X.y,Et=X.z):(Qe=0,ft=0,Et=0);let dt=Ae.convert(z.format),Le=Ae.convert(z.type),_t;z.isData3DTexture?(Oe.setTexture3D(z,0),_t=U.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(Oe.setTexture2DArray(z,0),_t=U.TEXTURE_2D_ARRAY):(Oe.setTexture2D(z,0),_t=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,z.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,z.unpackAlignment);let rt=U.getParameter(U.UNPACK_ROW_LENGTH),hi=U.getParameter(U.UNPACK_IMAGE_HEIGHT),jr=U.getParameter(U.UNPACK_SKIP_PIXELS),ui=U.getParameter(U.UNPACK_SKIP_ROWS),Hn=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,gt.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,gt.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,De),U.pixelStorei(U.UNPACK_SKIP_ROWS,ze),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Pe);let yt=E.isDataArrayTexture||E.isData3DTexture,xi=z.isDataArrayTexture||z.isData3DTexture;if(E.isDepthTexture){let _i=ge.get(E),Zt=ge.get(z),ti=ge.get(_i.__renderTarget),ka=ge.get(Zt.__renderTarget);xe.bindFramebuffer(U.READ_FRAMEBUFFER,ti.__webglFramebuffer),xe.bindFramebuffer(U.DRAW_FRAMEBUFFER,ka.__webglFramebuffer);for(let Fr=0;Fr<de;Fr++)yt&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ge.get(E).__webglTexture,B,Pe+Fr),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ge.get(z).__webglTexture,ie,Et+Fr)),U.blitFramebuffer(De,ze,he,_e,Qe,ft,he,_e,U.DEPTH_BUFFER_BIT,U.NEAREST);xe.bindFramebuffer(U.READ_FRAMEBUFFER,null),xe.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(B!==0||E.isRenderTargetTexture||ge.has(E)){let _i=ge.get(E),Zt=ge.get(z);xe.bindFramebuffer(U.READ_FRAMEBUFFER,Sm),xe.bindFramebuffer(U.DRAW_FRAMEBUFFER,Em);for(let ti=0;ti<de;ti++)yt?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,_i.__webglTexture,B,Pe+ti):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,_i.__webglTexture,B),xi?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Zt.__webglTexture,ie,Et+ti):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Zt.__webglTexture,ie),B!==0?U.blitFramebuffer(De,ze,he,_e,Qe,ft,he,_e,U.COLOR_BUFFER_BIT,U.NEAREST):xi?U.copyTexSubImage3D(_t,ie,Qe,ft,Et+ti,De,ze,he,_e):U.copyTexSubImage2D(_t,ie,Qe,ft,De,ze,he,_e);xe.bindFramebuffer(U.READ_FRAMEBUFFER,null),xe.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else xi?E.isDataTexture||E.isData3DTexture?U.texSubImage3D(_t,ie,Qe,ft,Et,he,_e,de,dt,Le,gt.data):z.isCompressedArrayTexture?U.compressedTexSubImage3D(_t,ie,Qe,ft,Et,he,_e,de,dt,gt.data):U.texSubImage3D(_t,ie,Qe,ft,Et,he,_e,de,dt,Le,gt):E.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,ie,Qe,ft,he,_e,dt,Le,gt.data):E.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,ie,Qe,ft,gt.width,gt.height,dt,gt.data):U.texSubImage2D(U.TEXTURE_2D,ie,Qe,ft,he,_e,dt,Le,gt);U.pixelStorei(U.UNPACK_ROW_LENGTH,rt),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,hi),U.pixelStorei(U.UNPACK_SKIP_PIXELS,jr),U.pixelStorei(U.UNPACK_SKIP_ROWS,ui),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Hn),ie===0&&z.generateMipmaps&&U.generateMipmap(_t),xe.unbindTexture()},this.initRenderTarget=function(E){ge.get(E).__webglFramebuffer===void 0&&Oe.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Oe.setTextureCube(E,0):E.isData3DTexture?Oe.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Oe.setTexture2DArray(E,0):Oe.setTexture2D(E,0),xe.unbindTexture()},this.resetState=function(){A=0,T=0,L=null,xe.reset(),ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=qe._getDrawingBufferColorSpace(e),t.unpackColorSpace=qe._getUnpackColorSpace()}};var Qd=(n,e)=>Math.round(Math.sqrt(n*e)/72),ep=n=>n==="sculptures",El={x:-50,z:-5,distance:360,heading:-73,tilt:67};ar();var Tr=4,Dn=Math.ceil((xt-we)/Tr),Al=Math.ceil((Dt-Ce)/Tr),No=Math.PI/180,rp=[66,58,50,42],ta=class{tops=null;world;trees;constructor(e,t){this.world=e,this.trees=t}grid(){if(this.tops)return this.tops;let e=new Float32Array(Dn*Al).fill(-1e4),t=this.trees();for(let i=0;i<t.length;i+=8){let r=t[i+4]*.42,o=t[i+1]+t[i+3];for(let s=Math.floor((t[i+2]-r-Ce)/Tr);s<=(t[i+2]+r-Ce)/Tr;s++)for(let a=Math.floor((t[i]-r-we)/Tr);a<=(t[i]+r-we)/Tr;a++)a>=0&&s>=0&&a<Dn&&s<Al&&(e[s*Dn+a]=Math.max(e[s*Dn+a],o))}return this.tops=e}best(e,t,i,r){let o=this.grid(),{x:s,z:a,radius:l}=e,c=e.low,h=Math.max(3,e.high-e.low),u=e.front===null?Array.from({length:24},(g,v)=>v*15):[-40,-30,-22,-14,0,14,22,30,40].map(g=>e.front+g),d={heading:i,tilt:58},p=-1e9;for(let g of u){let v=-Math.sin(g*No),m=Math.cos(g*No),f=Math.abs((g-i+540)%360-180),x=e.front===null?-.22*(f/180):-.16*(Math.abs(Math.abs(g-e.front)-22)/22),_=Math.max(-.4,v*r.x+m*r.z)*.14;for(let y of rp){let b=s+v*t*Math.sin(y*No),A=a+m*t*Math.sin(y*No),T=c+h*.3+t*Math.cos(y*No),L=0,S=0;for(let C of[-.7,-.35,0,.35,.7])for(let F of[.2,.55,.9]){let D=s+v*l*.45+m*C*l*.8,k=a+m*l*.45-v*C*l*.8,G=c+h*F,N=Math.hypot(b-D,T-G,A-k),H=!0;for(let O=5;O<N-1&&H;O+=4){let J=O/N,Q=D+(b-D)*J,oe=G+(T-G)*J,me=k+(A-k)*J,Ie=Math.floor((Q-we)/Tr),Ze=Math.floor((me-Ce)/Tr);(Ie>=0&&Ze>=0&&Ie<Dn&&Ze<Al&&o[Ze*Dn+Ie]>oe||(!e.inside||Math.hypot(Q-s,me-a)>l*1.02)&&this.world.topAt(Q,me)>oe)&&(H=!1)}S++,H&&L++}let w=L/S+x+_-rp.indexOf(y)*.035;w>p&&([p,d]=[w,{heading:(g%360+360)%360,tilt:y}])}}return d}};var zo=[{name:"curves",more:{}},{name:"contact",more:{contact:!0},from:["high","top"]},{name:"curves farther",more:{fineReach:22,fineRoom:40},from:["mid"]},{name:"textures",more:{surface:768},from:["mid"]},{name:"trees",more:{treeReach:66},from:["mid"]},{name:"shadows",more:{shadowNear:3072},from:["high","top"]},{name:"whole",more:{},from:["high"]},{name:"trees",more:{treeReach:170},from:["high","top"]},{name:"ground",more:{groundReach:380,closeReach:320,budget:13e5},from:["high","top"]},{name:"curves farther",more:{fineReach:110,fineRoom:220},from:["high","top"]}],ra=9;var Fg=45e3,ia=class{taken=[];failed=new Map;quiet=0;next(e,t){return t<this.quiet?null:zo.find(i=>!this.taken.includes(i)&&(this.failed.get(i)??0)<2&&(!i.from||i.from.includes(e)))??null}open(e){return zo.some(t=>!this.taken.includes(t)&&(this.failed.get(t)??0)<2&&(!t.from||t.from.includes(e)))}take(e){this.taken.push(e)}back(e){let t=this.taken.pop();return t?(this.failed.set(t,(this.failed.get(t)??0)+1),this.quiet=e+Fg,t):null}over(e){let t={...e};for(let i of this.taken)(!i.from||i.from.includes(e.name))&&Object.assign(t,i.more);return t}};var np=`uniform sampler2D uStyles;
in vec3 vPos;
in vec3 vNor;
in vec2 vUv;
flat in vec4 vWall;
in float vOpen;
flat in int vKind;
flat in vec3 vTint;
flat in float vWho;
flat in float vPiece;
out vec4 color;
vec4 style(int row, int k) { return texelFetch(uStyles, ivec2(k, row), 0); }
float cover(float x, float h, float f) { return clamp((min(x + f * 0.5, h) - max(x - f * 0.5, -h)) / f, 0.0, 1.0); }
float cover2(vec2 p, vec2 h, vec2 f) { return cover(p.x, h.x, f.x) * cover(p.y, h.y, f.y); }
vec4 tex(int layer, vec2 uv) { return texture(uSurfaces, vec3(uv, float(layer))); }
vec3 bend(vec3 n, vec2 t, float k, vec3 right, vec3 up) { return normalize(n + (right * (t.x - 0.5) + up * (t.y - 0.5)) * k); }
vec3 brickFace(vec3 tint) { return tint * vec3(0.76, 0.58, 0.46); }
vec3 wallColor(int pattern, vec2 p, vec3 tint, inout vec3 n, vec3 right, vec3 up, float close, float px) {
if (pattern == 0) {
vec2 uv = p / vec2(2.44, 2.032);
vec4 t = tex(0, uv);
t.xy = mix(t.xy, textureLod(uSurfaces, vec3(uv, 0.0), 12.0).xy, smoothstep(0.05, 0.20, px));
n = bend(n, t.zw, 1.1 * close, right, up);
float wide = tex(8, p / 23.0).r;
return mix(brickFace(tint) * (0.24 + 1.48 * t.r), vec3(0.330, 0.262, 0.200), t.y) * (0.93 + 0.14 * wide);
}
if (pattern == 1) {
vec4 t = tex(7, p / 1.28);
n = bend(n, t.zw, 0.8 * close, right, up);
return tint * (0.82 + 0.3 * t.r);
}
if (pattern == 4) return tint * (0.93 + 0.12 * smoothstep(0.0, 0.08, abs(fract(p.x / 0.4) - 0.5)));
vec4 t = tex(5, p / 3.1);
n = bend(n, t.zw, 0.25 * close, right, up);
if (pattern == 3) {
vec2 b = vec2(p.x / 0.9 + 0.5 * floor(p.y / 0.42), p.y / 0.42), e = abs(fract(b) - 0.5) * vec2(0.9, 0.42);
return tint * (0.8 + 0.3 * t.r) * (0.93 + 0.13 * hash1(floor(b))) * (1.0 - 0.25 * close * smoothstep(0.012, 0.0, min(0.45 - e.x, 0.21 - e.y)));
}
return tint * (0.84 + 0.3 * t.r);
}
void glass(inout Skin s, vec2 id, vec2 q, float h, vec3 n, float close, float share) {
float r = hash1(id + 3.1), blind = step(0.55, r) * mix(0.25, 0.75, hash1(id * 1.7));
float top = clamp((q.y + h * 0.5) / h, 0.0, 1.0);
vec3 room = mix(vec3(0.020, 0.024, 0.028), vec3(0.055, 0.060, 0.062), top);
room = mix(room, vec3(0.30, 0.29, 0.26), smoothstep(1.0 - blind - 0.01, 1.0 - blind + 0.01, top) * 0.55 * step(0.01, blind));
s.color = room;
s.normal = normalize(n + (vec3(hash1(id), hash1(id + 9.0), hash1(id + 17.0)) - 0.5) * 0.012);
s.shine = 0.94;
s.metal = 0.0;
float lit = step(1.0 - share * uNight, hash1(id * 2.3 + 0.7)) * uNight;
if (share > 0.99) {
float up = fract(vPos.y / 4.2);
s.glow = vec3(1.0, 0.74, 0.46) * uNight * (0.52 + 0.30 * smoothstep(0.1, 0.95, up) + 0.26 * (tex(8, vec2(vPos.x + vPos.z, vPos.y) / 19.0).r - 0.5));
return;
}
vec3 warm = mix(vec3(1.0, 0.62, 0.30), vec3(1.0, 0.80, 0.55), hash1(id + 5.0));
s.glow = warm * lit * (0.50 + 0.6 * top) * (blind > 0.0 ? 0.72 : 1.0) * (0.55 + 0.5 * hash1(id * 1.3 + 11.0));
}
void facade(inout Skin s, vec3 right, vec3 up, vec3 toEye, vec2 fw, float close) {
int row = int(vWall.x + 0.5);
vec4 a = style(row, 0), b = style(row, 1), trim = style(row, 2);
float bay = a.x, tall = a.y, bays = vWall.y, floors = vWall.z, top = floors * tall + vWall.w / 50.0;
vec3 white = toLinear(trim.rgb), flat_ = s.normal;
s.color = wallColor(int(a.z + 0.5), vUv, vTint, s.normal, right, up, close, max(fw.x, fw.y));
vec2 p = vUv;
if (a.w > 0.0) {
float table = cover(p.y + 0.02, 0.09, fw.y);
s.color = mix(s.color, white * 0.88, table);
if (p.y < -0.05) s.color *= 0.93;
}
if (b.x > 0.0 && floors > 0.0) {
float k = cover(p.y - (top - b.x * 0.5), b.x * 0.5, fw.y);
s.color = mix(s.color, white, k);
if (k > 0.5) s.normal = flat_;
float t = (top - p.y) / b.x;
if (k > 0.5 && close > 0.0) {
s.color *= 1.0 - 0.30 * close * (cover(t - 0.34, 0.035, fw.y / b.x) + cover(t - 0.78, 0.03, fw.y / b.x));
float d = cover(fract(p.x / 0.56) - 0.5, 0.27, fw.x / 0.56), row_ = cover(t - 0.29, 0.13, fw.y / b.x);
s.color *= 1.0 - 0.42 * close * row_ * (1.0 - d);
}
s.color *= 1.0 - 0.22 * smoothstep(0.5, 0.0, (top - b.x - p.y)) * step(p.y, top - b.x);
}
bool under = b.z > 0.5 && p.y < 0.0;
float j = under ? 0.0 : floor(p.y / tall), i = floor(p.x / bay);
if (bays < 0.5 || i < 0.0 || i >= bays || (!under && (j < 0.0 || j >= floors))) return;
if (b.y > 0.0 && !under && j > 0.0) s.color = mix(s.color, white, cover(p.y - j * tall, b.y * 0.5, fw.y));
vec4 w = style(row, 3), look = style(row, 4);
if (under && b.z > 2.0) { w = vec4(1.0, style(row, 5).y, b.z - 2.0, 1.25 - b.z); look = vec4(4.0, 4.0, 1.0, 0.0); }
else if (under) { w = vec4(1.0, style(row, 5).y * 0.86, 0.75, -1.45); look = vec4(4.0, 2.0, 1.0, 0.0); }
else if (j < 0.5) { w = style(row, 5); look = style(row, 6); }
else if (j > floors - 1.5) w = style(row, 7);
int kind = int(w.x + 0.5);
if (kind == 0) return;
vec2 q = vec2(p.x - (i + 0.5) * bay, p.y - j * tall - w.w - w.z * 0.5);
vec2 id = vec2(i + vWho * 7.0, j + (vPiece > 0.5 ? vPiece * 3.0 : floor(dot(flat_, vec3(3.0, 0.0, 5.0)) * 4.0)));
int group = int(look.z + 0.5), sillKind = (group >> 8) & 3, thin = (group >> 3) & 31;
float n = max(float(group & 7), 1.0);
if (n > 1.5) {
float step_ = w.y + 0.16, at = clamp(floor(q.x / step_ + n * 0.5), 0.0, n - 1.0);
id.x += at * 0.37;
q.x -= (at - (n - 1.0) * 0.5) * step_;
}
vec2 h = w.yz * 0.5;
float frame = thin > 0 ? float(thin) * 0.01 : kind == 3 ? 0.07 : 0.10;
if (kind == 4) {
float o = cover2(q, h, fw);
s.color = mix(s.color, vec3(0.03), o);
s.open = mix(s.open, 0.4, o);
if (o > 0.5) s.glow = vec3(1.0, 0.85, 0.6) * uNight * 0.25;
return;
}
float inside, ring, away;
if (kind == 2 || kind == 5) {
vec2 m = q;
float r = h.x;
if (kind == 5) { r = min(h.x, h.y); m = q; } else m.y -= h.y - r;
float d = (kind == 5 || m.y > 0.0) ? length(m) - r : max(abs(q.x) - h.x, -h.y - q.y);
float f = max(fw.x, fw.y);
inside = clamp(0.5 - d / f, 0.0, 1.0);
ring = clamp(0.5 - (d - frame) / f, 0.0, 1.0);
away = d;
} else {
inside = cover2(q, h, fw);
ring = cover2(q, h + frame, fw);
away = max(abs(q.x) - h.x, abs(q.y) - h.y);
}
if (b.w > 0.0 && !under) {
float c = style(row, 2).w, edge = clamp(0.5 - (away - frame - b.w) / max(fw.x, fw.y), 0.0, 1.0) * step(-h.y - frame, q.y);
s.color = mix(s.color, pow(vec3(floor(c / 65536.0), mod(floor(c / 256.0), 256.0), mod(c, 256.0)) / 255.0, vec3(2.2)), edge);
}
int bits = int(round(look.w)), over = bits & 7, fan = kind == 2 ? (bits >> 4) & 7 : 0, dye = (bits >> 7) - 1;
vec3 stone = dye < 0 ? white : toLinear(vec3(float(dye >> 11) / 31.0, float((dye >> 5) & 63) / 63.0, float(dye & 31) / 31.0));
if (over > 0 && over < 4 && kind != 5 && !under) {
float lift_ = kind == 2 ? 0.0 : 0.12;
float bar = cover2(q - vec2(0.0, h.y + frame + 0.11), vec2(h.x + 0.22, 0.13), fw);
if (kind != 2) s.color = mix(s.color, over == 2 ? s.color * vec3(0.82, 0.80, 0.80) : over == 3 ? s.color * vec3(0.90, 0.86, 0.84) : stone * 0.92, bar);
if (over == 3) s.color = mix(s.color, stone, cover2(q - vec2(0.0, h.y + frame + 0.13), vec2(0.11, 0.19 + lift_ * 0.3), fw));
}
if (over == 5 && kind == 2) {
vec2 m = vec2(q.x, q.y - h.y + h.x);
float f = max(fw.x, fw.y), wide = min(0.5, h.x * 0.42), r = length(m) - h.x - frame, u = atan(m.x, m.y) * (h.x + wide) / 0.09;
float arc = clamp(0.5 - (abs(r - wide * 0.5) - wide * 0.5) / f, 0.0, 1.0) * step(0.0, m.y);
float joint = cover(fract(u) - 0.5, 0.40, max(f / 0.09, 0.001));
s.color = mix(s.color, brickFace(vTint) * (0.86 + 0.34 * hash1(vec2(floor(u), 3.0))) * mix(1.0, 0.72 + 0.28 * joint, close), arc);
s.color = mix(s.color, stone * 0.95, clamp(0.5 - (abs(q.x) - 0.10 - max(r, 0.0) * 0.16) / f, 0.0, 1.0) * cover(r - wide * 0.5 - 0.03, wide * 0.5 + 0.03, f) * step(0.0, m.y));
}
if ((over == 6 || over == 7) && kind != 2 && kind != 5 && !under) {
float tall_ = clamp(w.y * 0.2, 0.28, 0.6), v = q.y - h.y - frame, f = max(fw.x, fw.y);
float top_ = clamp(0.5 - (abs(q.x) - h.x - 0.06 - v * 0.55) / f, 0.0, 1.0) * cover(v - tall_ * 0.5, tall_ * 0.5, fw.y);
s.color = mix(s.color, stone * 0.95, top_);
if (over == 7) {
float side_ = abs(q.x) - 0.11 - v * 0.14, key = clamp(0.5 - side_ / f, 0.0, 1.0) * cover(v - tall_ * 0.62, tall_ * 0.62, fw.y);
s.color = mix(s.color, stone, key) * (1.0 - 0.35 * close * top_ * cover(side_, 0.012, f));
}
}
if (kind != 2 && kind != 5 && !under && (bits & 16) > 0) {
float wide = h.x * 0.46, off = abs(q.x) - h.x - frame - 0.02 - wide;
float leaf = cover2(vec2(off, q.y), vec2(wide, h.y + 0.04), fw), slat = cover(fract(q.y / 0.075) - 0.5, 0.36, fw.y / 0.075);
vec3 dark = vec3(0.013, 0.015, 0.017) * mix(1.0, 0.72 + 0.6 * slat * cover2(vec2(off, abs(abs(q.y) - h.y * 0.5)), vec2(wide * 0.74, h.y * 0.42), fw), close);
s.color = mix(s.color, dark, leaf);
s.color *= 1.0 - 0.30 * close * cover2(vec2(off - wide - 0.03, q.y + 0.04), vec2(0.03, h.y), fw) * step(0.0, q.x);
}
if (kind != 3 && !under) {
float ear = sillKind == 0 ? 0.2 : frame + 0.02, sill = cover2(q + vec2(0.0, h.y + frame + 0.05), vec2(h.x + ear, 0.07), fw);
s.color = mix(s.color, sillKind == 1 ? s.color * (0.80 + 0.12 * cover(fract(q.x / 0.075) - 0.5, 0.40, fw.x / 0.075)) : white * 0.93, sill);
s.color *= 1.0 - 0.35 * close * cover2(q + vec2(0.0, h.y + frame + 0.17), vec2(h.x + ear, 0.05), fw);
}
if (ring <= 0.0) return;
s.color = mix(s.color, white, ring);
if (ring > 0.5) s.normal = flat_;
if (inside <= 0.0) return;
Skin g = s;
float deep = kind == 3 ? 0.10 : 0.13;
vec3 t = vec3(dot(toEye, right), dot(toEye, up), max(dot(toEye, flat_), 0.12));
vec2 q2 = q - t.xy / t.z * deep * close;
bool side = close > 0.0 && (abs(q2.x) > h.x || abs(q2.y) > h.y);
glass(g, id, q, w.z, flat_, close, kind == 3 ? 1.0 : 0.76);
vec2 cells = max(look.xy, vec2(1.0)), cell = vec2(w.y, fan > 0 ? w.z - h.x : w.z) / cells, c = abs(fract((q2 + h) / cell) - 0.5) * cell;
float bar = kind == 3 ? 0.035 : (group & 1024) > 0 ? 0.030 : 0.016;
vec2 near = cell * 0.5 - c;
float lines = max(cover(near.x, bar, fw.x), cover(near.y, bar, fw.y));
vec2 m2 = vec2(q2.x, q2.y - h.y + h.x);
if (fan > 0 && m2.y > 0.0) {
float f = max(fw.x, fw.y), r = length(m2), part = PI / float(fan + 1), spoke = abs(fract(atan(m2.y, m2.x) / part + 0.5) - 0.5) * part * r;
lines = (bits & 8) > 0 ? max(cover(spoke, bar * 1.2, f), cover(r - h.x * 0.48, bar * 1.2, f)) : max(cover(spoke, bar * 1.2, f) * step(h.x * 0.2, r), max(cover(r - h.x * 0.2, bar * 1.2, f), cover(r - h.x * 0.62, bar * 1.2, f)));
lines = max(lines, cover(m2.y, bar * 1.4, fw.y));
}
float blur = smoothstep(0.35, 0.9, max(fw.x / cell.x, fw.y / cell.y));
lines = mix(lines, clamp(2.0 * bar / cell.x + 2.0 * bar / cell.y, 0.0, 1.0), blur);
if (kind == 1) lines = max(lines, cover(q2.y, 0.035, fw.y));
lines = max(lines, 1.0 - cover2(q2, h - 0.045, fw));
g.color = mix(g.color, white * 0.95, lines);
g.glow *= 1.0 - lines;
g.shine *= 1.0 - lines;
if (side) {
g.color = white * 0.72;
g.shine = 0.0;
g.glow *= 0.35;
g.open *= 0.75;
} else {
float in_ = min(h.x - abs(q.x), h.y - q.y);
g.open *= 1.0 - 0.35 * close * smoothstep(0.22, 0.0, in_);
}
s.color = mix(s.color, g.color, inside);
s.glow = mix(s.glow, g.glow, inside);
s.shine = mix(s.shine, g.shine, inside);
s.open = mix(s.open, g.open, inside);
if (inside > 0.5) s.normal = g.normal;
}
void main() {
vec3 flat_ = normalize(gl_FrontFacing ? vNor : -vNor);
vec3 toEye = normalize(uEye - vPos);
vec3 right = abs(flat_.y) > 0.999 ? vec3(1.0, 0.0, 0.0) : normalize(cross(vec3(0.0, 1.0, 0.0), flat_));
vec3 up = cross(flat_, right);
vec2 fw = max(fwidth(vUv), vec2(1e-4));
float far_ = distance(uEye, vPos);
float close = 1.0 - smoothstep(60.0, 260.0, far_);
Skin s = Skin(vTint, flat_, vKind == 1 ? 1.0 : vOpen, 0.0, 0.0, 0.0, vec3(0.0));
if (vKind == 1) facade(s, right, up, toEye, fw, close);
else if (vKind == 0) { s.shine = 0.12; s.color *= 0.96 + 0.06 * tex(8, vPos.xz * 0.21 + vPos.y * 0.13).r; }
else if (vKind == 2) s.color = wallColor(0, vUv, vTint, s.normal, right, up, close, max(fw.x, fw.y));
else if (vKind == 3) {
vec4 t = tex(1, vUv / 2.4);
s.normal = bend(flat_, t.zw, 0.9 * close, right, up);
s.color *= (0.72 + 0.52 * t.r) * (0.88 + 0.24 * tex(8, vPos.xz / 31.0).r);
}
else if (vKind == 4) { s.color *= 0.90 + 0.12 * tex(8, vPos.xz / 47.0).r; s.color *= 1.0 - 0.10 * close * smoothstep(0.03, 0.0, abs(fract(vUv.x / 3.0) - 0.5) * 3.0); }
else if (vKind == 5) {
float seam = cover(abs(fract(vUv.x / 0.45) - 0.5) * 0.45, 0.018, fw.x);
s.color *= (0.88 + 0.2 * tex(8, vPos.xz / 5.0 + vPos.y * 0.1).r) * (1.0 - 0.28 * seam);
s.shine = 0.35;
s.metal = 0.25;
}
else if (vKind == 6) {
glass(s, floor(vPos.xz * 0.4) + floor(vPos.y * 0.3), vec2(0.0), 1.0, flat_, close, 1.0);
s.color = mix(s.color, vTint, 0.35);
}
else if (vKind == 7 || vKind == 8) s.color = wallColor(vKind == 7 ? 3 : 2, vUv, vTint, s.normal, right, up, close, max(fw.x, fw.y));
else if (vKind == 22) {
s.color = flagstone(vUv, max(fw.x, fw.y)) * (0.86 + 0.28 * tex(5, vUv / 2.7).r);
s.shine = 0.10;
}
else if (vKind == 9) {
vec4 t = tex(3, (abs(flat_.y) > 0.5 ? vPos.xz : vUv) / 2.4384);
s.normal = bend(flat_, t.zw, 0.7 * close, right, up);
s.color *= mix(vec3(0.38, 0.44, 0.50), vec3(1.30, 1.18, 1.14), t.r);
}
else if (vKind == 14) {
vec4 t = tex(6, vUv / 1.3 + vPos.xz * 0.2);
s.normal = bend(flat_, t.zw, 2.2, right, up);
s.color *= 0.55 + 0.9 * t.r;
s.through = 0.3;
}
else if (vKind == 15) { s.normal = bend(flat_, tex(9, vPos.xz / 3.0).zw, 0.12, vec3(1.0, 0.0, 0.0), vec3(0.0, 0.0, 1.0)); s.shine = 0.95; }
else if (vKind == 17) s.color *= 0.75 + 0.4 * tex(7, vUv.yx / 1.9).r;
else if (vKind == 18) { s.glow = vTint * uNight * 6.0; s.shine = 0.3; }
else if (vKind == 19) { s.through = 0.5; }
else if (vKind == 20) {
float y = reflect(-toEye, flat_).y;
s.shine = 0.97;
s.metal = 1.0;
s.color *= mix(0.16, 1.0, smoothstep(-0.75, -0.05, y)) * (1.0 - 0.6 * smoothstep(-0.05, 0.0, y) * smoothstep(0.13 + 0.05 * tex(8, vPos.xz * 0.35).r, 0.06, y));
}
else if (vKind == 21) {
vec2 pane = vec2(0.61, 0.79), at = vec2(vUv.x / pane.x, vUv.y / pane.y);
at.y += 0.28 * mod(floor(at.x), 2.0);
vec2 id = floor(at), d = (0.5 - abs(fract(at) - 0.5)) * pane;
float wide = 1.0 - smoothstep(0.25, 0.75, fw.x / pane.x), high = 1.0 - smoothstep(0.25, 0.75, fw.y / pane.y);
float up_ = mix(0.10, cover(d.x, 0.030, fw.x), wide), over = mix(0.045, cover(d.y, 0.016, fw.y), high), bar = max(up_, over);
float bright = hash1(id + 3.7);
s.color = mix(vTint * (0.90 + 0.17 * mix(0.5, bright, wide * high)), vec3(0.72, 0.74, 0.73), bar);
s.normal = normalize(flat_ + (vec3(bright, hash1(id + 8.0), hash1(id + 21.0)) - 0.5) * 0.02 * wide * high);
s.shine = mix(0.62, 0.15, bar);
s.glow = mix(vec3(0.27, 0.14, 0.86), vec3(0.42, 0.16, 0.90), mix(0.5, bright, wide * high)) * uNight * (0.80 + 0.35 * tex(8, vPos.xz / 9.0).r) * (1.0 - 0.72 * bar);
}
vec3 c = shade(s, vPos, flat_, toEye);
if (uLift.y > 0.0 && abs(vWho - uLift.x) < 0.5) c = lifted(c, s.normal, toEye, uLift.y);
color = vec4(finish(c, vPos), 1.0);
#ifdef FADE
if (faded()) discard;
#endif
}
`;var na=`uniform mat4 modelMatrix;
uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;
in vec4 aPos;
in vec4 aNor;
in vec2 aUv;
in vec4 aWall;
in vec4 aSurf;
out vec3 vPos;
out vec3 vNor;
out vec2 vUv;
flat out vec4 vWall;
out float vOpen;
flat out int vKind;
flat out vec3 vTint;
flat out float vWho;
flat out float vPiece;
void main() {
vec4 p = modelMatrix * vec4(aPos.xyz, 1.0);
vPos = p.xyz;
vNor = aNor.xyz / 127.0;
float more = floor(aWall.z / 64.0);
vWall = vec4(aWall.x + 256.0 * more, aWall.y, aWall.z - 64.0 * more, aWall.w);
vOpen = aWall.w / 255.0;
vKind = int(aSurf.x + 0.5);
if (vKind == 1) vUv = aUv * 0.01;
else if (aNor.w > 0.5) {
vUv = vec2(aUv.x * 0.01, aNor.w > 1.5 ? p.y : aUv.y * 0.01);
if (vKind == 2 && aWall.x > 0.5) vUv = vUv.yx;
}
else if (vKind == 2 && aWall.y > 0.5) vUv = (aWall.x > 0.5 ? aUv.yx : aUv) * 0.01;
else {
vec3 n = normalize(vNor), right = abs(n.y) > 0.999 ? vec3(1.0, 0.0, 0.0) : normalize(vec3(n.z, 0.0, -n.x));
vUv = vec2(dot(p.xyz, right), dot(p.xyz, cross(n, right)));
if (vKind == 2 && aWall.x > 0.5) vUv = vUv.yx;
}
vTint = pow(aSurf.yzw / 255.0, vec3(2.2));
vWho = aPos.w;
vPiece = vKind == 1 ? aNor.w : 0.0;
gl_Position = projectionMatrix * viewMatrix * p;
}
`;var oa=`
precision highp float;
precision highp int;
precision highp sampler2DArray;
precision highp sampler2DShadow;
uniform vec3 uEye;
uniform vec3 uSun;
uniform vec3 uSunColor;
uniform vec3 uZenith;
uniform vec3 uHorizon;
uniform vec3 uBounce;
uniform float uNight;
uniform float uExposure;
uniform float uSkyGain;
uniform float uHaze;
uniform sampler2DArray uSurfaces;
#ifndef PICTURE
uniform sampler2DShadow uShadowFar;
uniform sampler2DShadow uShadowNear;
uniform sampler2DShadow uShadowOld;
uniform sampler2D uContactMap;
uniform float uContact;
#endif
uniform mat4 uToFar;
uniform mat4 uToNear;
uniform mat4 uToOld;
uniform vec2 uShadowMix;
uniform vec4 uShadowSize;
uniform sampler2D uLamps;
uniform vec4 uLift;
uniform float uMarks;
const float PI = 3.14159265;
#ifdef FADE
uniform vec2 uFade;
bool faded() {
float n = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
return uFade.y > 0.0 ? n >= uFade.x : n < uFade.x;
}
#endif
float hash1(vec2 p) { p = fract(p * vec2(0.1031, 0.1137)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }
vec2 hash2(vec2 p) { vec3 q = fract(p.xyx * vec3(0.1031, 0.1030, 0.0973)); q += dot(q, q.yzx + 33.33); return fract((q.xx + q.yz) * q.zy); }
vec3 flagstone(vec2 p, float px) {
p /= 1.22;
p.x += 0.37 * mod(floor(p.y), 3.0);
vec2 cell = floor(p), f = p - cell;
if (hash1(cell + 1.3) > 0.5) f.x = 1.0 - f.x;
float s = 0.30 + 0.14 * hash1(cell + 5.1), id = 4.0;
vec4 r = vec4(s, s, 1.0 - s, 1.0 - s);
if (f.x < 1.0 - s && f.y < s) { r = vec4(0.0, 0.0, 1.0 - s, s); id = 0.0; }
else if (f.x >= 1.0 - s && f.y < 1.0 - s) { r = vec4(1.0 - s, 0.0, 1.0, 1.0 - s); id = 1.0; }
else if (f.x >= s && f.y >= 1.0 - s) { r = vec4(s, 1.0 - s, 1.0, 1.0); id = 2.0; }
else if (f.x < s && f.y >= s) { r = vec4(0.0, s, s, 1.0); id = 3.0; }
vec2 d = min(f - r.xy, r.zw - f) * 1.22;
float h = hash1(cell + id * 7.3 + 2.0), far_ = smoothstep(0.08, 0.35, px), e = min(d.x, d.y);
vec3 c = h < 0.52 ? vec3(0.170, 0.205, 0.228) : h < 0.72 ? vec3(0.232, 0.240, 0.225) : h < 0.89 ? vec3(0.270, 0.222, 0.160) : vec3(0.178, 0.132, 0.096);
c = mix(c * (0.80 + 0.45 * hash1(cell * 1.7 + id * 3.1 + 9.0)), vec3(0.205, 0.210, 0.203), far_);
return mix(c, vec3(0.330, 0.315, 0.280), smoothstep(0.007 + px, 0.004, e) * min(1.0, 0.014 / max(px, 0.014)) * (1.0 - far_));
}
vec3 toLinear(vec3 c) { return pow(c, vec3(2.2)); }
vec3 skyColor(vec3 d, float sunDisc) {
float up = max(d.y, 0.0);
vec3 c = mix(uHorizon, uZenith, 1.0 - exp(-up * 3.4));
if (uNight > 0.0) {
float side = dot(normalize(d.xz + vec2(1e-4)), normalize(uSun.xz)) * 0.5 + 0.5;
c += uNight * (vec3(0.50, 0.225, 0.070) * side * side * side * exp(-up * 7.0) + vec3(0.050, 0.030, 0.022) * side * side * exp(-up * 2.6));
}
float s = max(dot(d, uSun), 0.0);
c += uSunColor * (0.030 * pow(s, 6.0) + 0.09 * pow(s, 60.0)) * smoothstep(-0.12, 0.05, uSun.y);
c += uSunColor * sunDisc * (smoothstep(0.999955, 0.999985, s) * 12.0 + 0.5 * pow(s, 2600.0) + 0.22 * pow(s, 420.0)) * smoothstep(-0.05, 0.02, uSun.y);
return c * uSkyGain;
}
vec3 reflected(vec3 d) {
vec3 sky = skyColor(normalize(vec3(d.x, abs(d.y) + 0.02, d.z)), 0.0);
vec3 land = uBounce * 0.55 + uHorizon * 0.10;
return mix(land, sky, smoothstep(-0.03, 0.10, d.y));
}
struct Skin {
vec3 color;
vec3 normal;
float open;
float shine;
float metal;
float through;
vec3 glow;
};
vec3 along(vec3 n) {
float a = floor(atan(n.x, -n.z) / 0.3926991 + 0.5) * 0.3926991;
return vec3(cos(a), 0.0, sin(a));
}
vec3 bank(vec3 p, vec3 dx, vec3 dy, vec3 n, out vec3 bump) {
vec3 way = along(n);
vec2 size = vec2(2.44, 2.032), q = vec2(dot(p, way), p.y) / size, qx = vec2(dot(dx, way), dx.y) / size, qy = vec2(dot(dy, way), dy.y) / size;
float far = smoothstep(0.05, 0.20, max(length(dx), length(dy)));
vec4 t = textureGrad(uSurfaces, vec3(q, 0.0), qx, qy);
t.xy = mix(t.xy, textureLod(uSurfaces, vec3(q, 0.0), 12.0).xy, far);
bump = normalize(n + (way * (t.z - 0.5) + vec3(0.0, t.w - 0.5, 0.0)) * (1.0 - far));
return mix(vec3(0.226, 0.064, 0.031) * (0.24 + 1.48 * t.r), vec3(0.330, 0.262, 0.200), t.y);
}
#ifndef PICTURE
float shadowFar(vec3 p) {
vec4 q = uToFar * vec4(p, 1.0);
vec3 s = q.xyz * 0.5 + 0.5;
if (s.x < 0.0 || s.y < 0.0 || s.x > 1.0 || s.y > 1.0 || s.z > 1.0) return 1.0;
vec2 t = 1.0 / vec2(textureSize(uShadowFar, 0));
return 0.25 * (texture(uShadowFar, vec3(s.xy + t * vec2(-0.5, -0.5), s.z)) + texture(uShadowFar, vec3(s.xy + t * vec2(0.5, -0.5), s.z))
+ texture(uShadowFar, vec3(s.xy + t * vec2(-0.5, 0.5), s.z)) + texture(uShadowFar, vec3(s.xy + t * vec2(0.5, 0.5), s.z)));
}
float softly(sampler2DShadow map, vec3 s) {
if (uShadowSize.w < 0.5) return texture(map, s);
vec2 t = 1.6 / vec2(textureSize(map, 0));
return 0.2 * (texture(map, vec3(s.xy + vec2(0.35, 0.10) * t, s.z)) + texture(map, vec3(s.xy + vec2(-0.65, 0.55) * t, s.z)) + texture(map, vec3(s.xy + vec2(-0.20, -0.95) * t, s.z))
+ texture(map, vec3(s.xy + vec2(1.05, 0.75) * t, s.z)) + texture(map, vec3(s.xy + vec2(0.85, -0.80) * t, s.z)));
}
vec2 sharpSun(sampler2DShadow map, mat4 to, float texel, vec3 p, vec3 n, float slope) {
vec4 q = to * vec4(p + n * texel * (0.6 + 1.8 * slope), 1.0);
vec3 s = q.xyz * 0.5 + 0.5;
vec2 e = abs(s.xy - 0.5);
float edge = max(e.x, e.y);
return edge < 0.5 && s.z < 1.0 ? vec2(softly(map, s), (1.0 - smoothstep(0.42, 0.495, edge)) * uShadowSize.z) : vec2(0.0);
}
float sunlight(vec3 p, vec3 n) {
float facing = dot(n, uSun);
if (facing <= 0.0 || uSun.y < 0.0) return 0.0;
float slope = sqrt(1.0 - facing * facing), mixed = uShadowMix.x;
#ifdef FADE
mixed = uFade.y > 0.0 ? 1.0 : 0.0;
if (uShadowMix.x >= 1.0) mixed = 1.0;
#endif
vec2 now = vec2(0.0), old = vec2(0.0);
if (uShadowSize.z > 0.0) {
if (mixed > 0.0) now = sharpSun(uShadowNear, uToNear, uShadowSize.y, p, n, slope);
if (mixed < 1.0) old = sharpSun(uShadowOld, uToOld, uShadowMix.y, p, n, slope);
}
float known = mix(old.y, now.y, mixed), sun = mix(old.x * old.y, now.x * now.y, mixed);
return known >= 1.0 ? sun : sun + (1.0 - known) * shadowFar(p + n * uShadowSize.x * (0.8 + 1.6 * slope));
}
float contact(vec3 p) {
if (uContact <= 0.0) return 1.0;
float d = distance(p, uEye) / 90.0;
if (d >= 0.98) return 1.0;
vec2 at = gl_FragCoord.xy * 0.5 - 0.5, f = fract(at);
ivec2 i = ivec2(floor(at)), top = textureSize(uContactMap, 0) - 1;
float sum = 0.0, all = 0.0, room = 0.0012 + d * 0.02;
for (int n = 0; n < 4; n++) {
ivec2 o = ivec2(n & 1, n >> 1);
vec4 t = texelFetch(uContactMap, clamp(i + o, ivec2(0), top), 0);
float w = (o.x == 1 ? f.x : 1.0 - f.x) * (o.y == 1 ? f.y : 1.0 - f.y) + 0.03, same = max(0.0, 1.0 - abs(dot(t.gba, vec3(1.0, 1.0 / 255.0, 1.0 / 65025.0)) - d) / room);
w *= same;
sum += t.r * w;
all += w;
}
if (all < 0.0001) return 1.0;
return mix(1.0, sum / all, uContact * (1.0 - smoothstep(0.7, 0.98, d)));
}
vec3 shade(Skin s, vec3 p, vec3 flat_, vec3 toEye) {
#ifdef CONTACT
return vec3(0.0);
#endif
s.open *= contact(p);
float sun = sunlight(p, flat_);
float facing = max(dot(s.normal, uSun), 0.0);
vec3 up = mix(uBounce, mix(uHorizon, uZenith, 0.55), s.normal.y * 0.5 + 0.5);
up *= 1.45 + 0.18 * dot(s.normal.xz, uSun.xz);
up = mix(up, vec3(dot(up, vec3(0.30, 0.55, 0.15))) * vec3(1.03, 1.0, 0.95), 0.5);
vec3 light = uSunColor * sun * facing + up * s.open;
if (s.through > 0.0) light += uSunColor * sun * s.through * (0.35 + 0.65 * pow(max(dot(-toEye, uSun), 0.0), 3.0)) * max(0.25, 1.0 - facing);
if (uNight > 0.0) {
vec2 l = texture(uLamps, (p.xz + vec2(1280.0, 1920.0)) / vec2(1664.0, 2688.0)).rg;
light += vec3(1.0, 0.58, 0.25) * (uNight * l.r * 1.9 * exp(-max(0.0, p.y - (l.g * 102.0 - 40.0) - 2.6) * 0.34) * (0.62 + 0.38 * s.normal.y));
}
vec3 c = s.color * light;
if (s.shine > 0.01) {
vec3 r = reflect(-toEye, s.normal);
float f = pow(1.0 - max(dot(s.normal, toEye), 0.0), 5.0);
vec3 f0 = mix(vec3(0.04), s.color, s.metal);
vec3 k = f0 + (1.0 - f0) * f * s.shine;
c *= 1.0 - s.metal * 0.7;
c += reflected(r) * k * s.shine * mix(0.5, 1.0, s.open);
float g = pow(max(dot(r, uSun), 0.0), mix(12.0, 900.0, s.shine * s.shine));
c += uSunColor * sun * k * g * mix(0.4, 5.0, s.shine);
}
return c + s.glow;
}
#endif
vec3 finish(vec3 c, vec3 p) {
float d = distance(p, uEye);
vec3 dir = (p - uEye) / max(d, 0.001);
float low = exp(-max(uEye.y - 20.0, 0.0) * 0.0009);
float h = 1.0 - exp(-pow(d * uHaze, 1.35) * mix(0.55, 1.0, low));
vec3 air = mix(uHorizon * uSkyGain, skyColor(normalize(vec3(dir.x, 0.03, dir.z)), 0.0), 0.7);
c = mix(c, air, h) * uExposure;
c = mix(c, 0.62 + 0.38 * (1.0 - exp(-(c - 0.62) / 0.38)), step(0.62, c));
return mix(c * 12.92, 1.055 * pow(max(c, vec3(0.0)), vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c));
}
vec3 lifted(vec3 c, vec3 n, vec3 toEye, float k) {
float rim = pow(1.0 - max(dot(n, toEye), 0.0), 4.0);
return mix(c, c * 1.30 + vec3(0.018, 0.012, 0.030) + vec3(0.20, 0.13, 0.34) * rim, k);
}
`;var op=`
precision highp float;
uniform int uLayer;
uniform float uSize;
in vec2 vUv;
out vec4 color;
float h1(vec2 p) { p = fract(p * vec2(0.1031, 0.1137)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }
vec2 h2(vec2 p) { vec3 q = fract(p.xyx * vec3(0.1031, 0.1030, 0.0973)); q += dot(q, q.yzx + 33.33); return fract((q.xx + q.yz) * q.zy); }
float noise(vec2 p, float n) {
vec2 i = floor(p), f = p - i;
f = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
return mix(mix(h1(mod(i, n)), h1(mod(i + vec2(1, 0), n)), f.x), mix(h1(mod(i + vec2(0, 1), n)), h1(mod(i + vec2(1, 1), n)), f.x), f.y);
}
float clouds(vec2 uv, float n, int steps) {
float s = 0.0, a = 0.5, t = 0.0;
for (int i = 0; i < steps; i++) { s += a * noise(uv * n + float(i) * 7.0, n); t += a; a *= 0.5; n *= 2.0; }
return s / t;
}
vec3 dots(vec2 uv, float n) {
vec2 p = uv * n, i = floor(p), f = p - i;
vec3 r = vec3(9.0, 9.0, 0.0);
for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
vec2 g = vec2(x, y), c = mod(i + g, n), o = g + 0.15 + 0.7 * h2(c) - f;
float d = length(o);
if (d < r.x) r = vec3(d, r.x, h1(c + 0.5)); else if (d < r.y) r.y = d;
}
return r;
}
vec2 blades(vec2 uv, float n, float len, float wide) {
vec2 p = uv * n, i = floor(p), f = p - i, best = vec2(0.0);
for (int y = -2; y <= 2; y++) for (int x = -2; x <= 2; x++) {
vec2 g = vec2(x, y), c = mod(i + g, n), r = h2(c), o = f - g - r;
float a = h1(c + 3.3) * 6.2832, z = h1(c + 8.1);
vec2 q = vec2(o.x * cos(a) + o.y * sin(a), o.y * cos(a) - o.x * sin(a)) / vec2(len, wide);
float d = dot(q, q);
if (d < 1.0) { float h = z + (1.0 - d) * 0.35; if (h > best.x) best = vec2(h, h1(c + 5.7)); }
}
return best;
}
vec3 surface(vec2 uv) {
if (uLayer == 0) {
float row = floor(uv.y * 30.0), v = fract(uv.y * 30.0) * 0.0677, u = fract(uv.x + (mod(row, 2.0) * 0.5) / 8.0) * 8.0, pair = floor(u);
float x = fract(u) * 0.305, cut = 0.2033, short_ = step(cut, x);
float left = short_ > 0.5 ? x - cut : x, len = short_ > 0.5 ? 0.1017 : cut;
float e = min(min(left, len - left), min(v, 0.0677 - v)), joint = smoothstep(0.0035, 0.0065, e);
vec2 id = vec2(pair * 2.0 + short_, row);
float grain = clouds(uv, 64.0, 3), tone = h1(id);
float fired = step(0.90, h1(id + 40.0));
return vec3(joint * (0.75 + 0.25 * grain), mix(0.30 + 0.38 * tone + 0.24 * grain, 0.10 + 0.10 * grain, fired), 1.0 - joint);
}
if (uLayer == 1) {
float row = floor(uv.y * 17.0), v = fract(uv.y * 17.0), u = uv.x * 14.0 + h1(vec2(row, 2.0)) * 5.0, tab = floor(u), gap = min(fract(u), 1.0 - fract(u));
float tone = h1(vec2(mod(tab, 14.0), row)), grit = noise(uv * 256.0, 256.0);
float slot = smoothstep(0.0, 0.045, gap), lip = smoothstep(0.0, 0.16, v);
return vec3((1.0 - v) * 0.8 * slot, (0.26 + 0.42 * tone + 0.22 * grit) * mix(0.5, 1.0, slot) * mix(0.45, 1.0, lip), tone);
}
if (uLayer == 2) {
vec2 b = blades(uv, 58.0, 1.25, 0.16), c = blades(uv + 0.31, 41.0, 1.2, 0.18);
float h = max(b.x, c.x * 0.8);
return vec3(h * 0.7, 0.16 + 0.55 * h + 0.22 * clouds(uv, 6.0, 4), b.y);
}
if (uLayer == 3) {
vec2 q = uv * 24.0, c = floor(q), f = q - c;
float k = mod(c.x - c.y, 4.0);
bool lies = k < 1.5;
vec2 at = lies ? vec2(f.x + step(0.5, k), f.y) : vec2(f.y + step(k, 2.5), f.x), first = lies ? c - vec2(step(0.5, k), 0.0) : c - vec2(0.0, step(k, 2.5)), e = min(at, vec2(2.0, 1.0) - at) * 0.1016;
vec2 id = mod(first, 24.0) + (lies ? 0.0 : 50.0);
float joint = smoothstep(0.0012, 0.0050, min(e.x, e.y)), grain = clouds(uv, 48.0, 4), tone = h1(id + 0.7), dark = step(h1(id + 21.0), 0.13);
float face = mix(0.60 + 0.30 * tone, 0.26 + 0.20 * tone, dark) + 0.20 * (grain - 0.5);
return vec3(joint * (0.8 + 0.2 * grain), face * mix(0.30, 1.0, joint), tone);
}
if (uLayer == 4) {
vec3 a = dots(uv, 90.0), b = dots(uv + 0.5, 47.0);
float stone = smoothstep(0.55, 0.15, a.x);
return vec3(stone * 0.6, 0.30 + 0.34 * stone * a.z + 0.16 * step(0.86, b.z) * smoothstep(0.4, 0.2, b.x) + 0.24 * clouds(uv, 8.0, 5), b.z);
}
if (uLayer == 5) {
float c = clouds(uv, 5.0, 6), g = noise(uv * 200.0, 200.0), pit = smoothstep(0.12, 0.05, dots(uv, 60.0).x);
return vec3(0.5 + 0.2 * g - 0.3 * pit, 0.42 + 0.36 * c + 0.12 * g - 0.22 * pit, c);
}
if (uLayer == 6) {
vec2 a = blades(uv, 15.0, 0.95, 0.42), b = blades(uv + 0.43, 24.0, 0.9, 0.40);
float h = max(a.x, b.x * 0.75);
return vec3(h, h * (0.45 + 0.55 * (a.x > b.x * 0.75 ? a.y : b.y)), a.y);
}
if (uLayer == 7) {
float v = fract(uv.y * 8.0);
return vec3(1.0 - v, 0.62 + 0.10 * clouds(uv * vec2(1.0, 1.0), 8.0, 4) - 0.55 * smoothstep(0.92, 1.0, v) + 0.12 * (1.0 - v), 0.5);
}
if (uLayer == 9) {
float a = clouds(uv + 0.05 * vec2(clouds(uv, 4.0, 3), clouds(uv + 0.5, 4.0, 3)), 7.0, 5);
return vec3(a, a, a);
}
float a = clouds(uv, 4.0, 7), b = clouds(uv + 0.37, 6.0, 6);
return vec3(a, smoothstep(0.22, 0.78, a), smoothstep(0.22, 0.78, b));
}
void sprig(inout vec4 best, inout float z, vec2 uv, float seed, bool needles) {
if (abs(uv.x - 0.5) > 0.56 || abs(uv.y - 0.5) > 0.56) return;
int n = needles ? 130 : 96;
for (int i = 0; i < n; i++) {
vec2 r = h2(vec2(float(i) * 1.7 + seed * 13.0, needles ? 4.0 : 9.0)), at = vec2(cos(r.x * 6.2832), sin(r.x * 6.2832)) * sqrt(r.y) * 0.45 + 0.5;
float a = needles ? atan(at.y - 0.5, at.x - 0.5) + (h1(r * 91.0) - 0.5) * 1.6 : h1(r * 91.0) * 6.2832;
vec2 o = uv - at, q = vec2(o.x * cos(a) + o.y * sin(a), o.y * cos(a) - o.x * sin(a)) / (needles ? vec2(0.110, 0.0115) : vec2(0.066, 0.033 * (1.0 + 0.0)));
if (!needles) q.y /= max(0.35, 1.0 - 0.55 * max(q.x, 0.0));
float d = dot(q, q), h = h1(r * 37.0) * 0.9 + 0.1 * h1(vec2(seed, 3.0));
if (d < 1.35 && h > z) {
float cover = smoothstep(1.15, 0.85, d);
if (cover > 0.3) { z = h; best = vec4(0.16 + 0.80 * h + 0.10 * q.y - 0.14 * smoothstep(0.12, 0.0, abs(q.y)), h1(r * 53.0 + seed), cover, 1.0); }
else best.z = max(best.z, cover);
}
}
}
vec4 clump(vec2 uv, bool needles) {
vec4 best = vec4(0.0);
float z = -1.0;
vec2 g = uv * 2.0, c = floor(min(g, 1.99));
sprig(best, z, g - c, 1.0 + c.x + c.y * 2.0, needles);
sprig(best, z, g - 0.5, 7.0, needles);
return best;
}
void main() {
if (uLayer >= 10) { color = clump(vUv, uLayer == 11); return; }
vec3 c = surface(vUv);
float e = 1.0 / uSize;
vec2 lean = vec2(surface(fract(vUv - vec2(e, 0.0))).x - surface(fract(vUv + vec2(e, 0.0))).x, surface(fract(vUv - vec2(0.0, e))).x - surface(fract(vUv + vec2(0.0, e))).x);
color = vec4(clamp(c.yz, 0.0, 1.0), clamp(0.5 + lean * 0.55, 0.0, 1.0));
}
`;var Rr={low:{name:"low",rich:!1,keep:!1,surface:256,shadowFar:2048,shadowNear:1024,softShadow:!1,farCell:32,groundLevel:2,tileReach:260,groundReach:160,closeReach:80,fineReach:0,fineRoom:0,budget:9e4,fineShadows:!1,contact:!1,pictures:9,treeReach:35,treePixels:96,maxRatio:1.5},mid:{name:"mid",rich:!1,keep:!1,surface:512,shadowFar:2048,shadowNear:2048,softShadow:!0,farCell:16,groundLevel:2,tileReach:360,groundReach:120,closeReach:95,fineReach:12,fineRoom:24,budget:13e4,fineShadows:!1,contact:!1,pictures:12,treeReach:48,treePixels:128,maxRatio:2},high:{name:"high",rich:!0,keep:!1,surface:1024,shadowFar:4096,shadowNear:2048,softShadow:!0,farCell:8,groundLevel:1,tileReach:540,groundReach:260,closeReach:240,fineReach:45,fineRoom:90,budget:9e5,fineShadows:!0,contact:!1,pictures:30,treeReach:120,treePixels:160,maxRatio:2},top:{name:"top",rich:!0,keep:!0,surface:1024,shadowFar:4096,shadowNear:2048,softShadow:!0,farCell:8,groundLevel:1,tileReach:900,groundReach:250,closeReach:240,fineReach:60,fineRoom:160,budget:7e5,fineShadows:!0,contact:!1,pictures:30,treeReach:120,treePixels:160,maxRatio:2}},Re={uEye:{value:new P},uSun:{value:new P(0,1,0)},uSunColor:{value:new Be},uZenith:{value:new Be},uHorizon:{value:new Be},uBounce:{value:new Be},uNight:{value:0},uExposure:{value:1},uSkyGain:{value:1},uHaze:{value:1/5200},uFall:{value:0},uClear:{value:new pe(1.8,3)},uLamps:{value:null},uSurfaces:{value:null},uShadowFar:{value:null},uShadowNear:{value:null},uShadowOld:{value:null},uToFar:{value:new Ke},uToNear:{value:new Ke},uToOld:{value:new Ke},uShadowMix:{value:new pe(1,1)},uShadowSize:{value:new Je(1,1,0,1)},uContact:{value:0},uContactMap:{value:null},uLift:{value:new Je},uMarks:{value:0}};function wt(n,e,t={},i={}){let r=new ci({glslVersion:ni,vertexShader:`precision highp float;
precision highp int;
${n}`,fragmentShader:[i.picture?"#define PICTURE":"",oa,...i.parts??[],e].join(`
`),uniforms:{...Re,...t},side:i.side??Jt});return i.smoothAlpha&&(r.alphaToCoverage=!0),r}function sp(n,e={},t=ct){return new ci({glslVersion:ni,vertexShader:`precision highp float;
precision highp int;
${n}`,fragmentShader:`precision lowp float;
out vec4 color;
void main() { color = vec4(1.0); }`,uniforms:e,side:t,polygonOffset:!0,polygonOffsetFactor:1.6,polygonOffsetUnits:3})}var Rl=`in vec2 aCorner;
out vec2 vUv;
void main() { vUv = aCorner * 0.5 + 0.5; gl_Position = vec4(aCorner, 0.0, 1.0); }`;function Bo(n){let e=new it;e.setAttribute("aCorner",new ye(new Float32Array([-1,-1,3,-1,-1,3]),2)),e.setDrawRange(0,3);let t=new je(e,n);return t.frustumCulled=!1,t}var Tl=12;async function aa(n,e,t){let i=new gr(e,e,Tl,{depthBuffer:!1,format:at,type:ht,minFilter:It,magFilter:pt,wrapS:ur,wrapT:ur,anisotropy:Math.min(8,n.capabilities.getMaxAnisotropy())}),r={uLayer:{value:0},uSize:{value:e}},o=new ci({glslVersion:ni,vertexShader:`precision highp float;
${Rl}`,fragmentShader:op,uniforms:r,depthTest:!1,depthWrite:!1,blending:Bt}),s=Bo(o),a=new li,l=new gi;a.add(s),i.texture.generateMipmaps=!1;let c=n.getRenderTarget();for(let h=0;h<Tl;h++)r.uLayer.value=h,i.texture.generateMipmaps=h===Tl-1,n.setRenderTarget(i,h),n.render(a,l),n.setRenderTarget(c),await t();return s.geometry.dispose(),o.dispose(),i}function ap(n){let e=n.length/32,t=new mi(n,8,e,at,Vt);return t.minFilter=t.magFilter=nt,t.needsUpdate=!0,wt(na,np,{uStyles:{value:t}})}var lp={day:{sun:[148,47],sunColor:[3.35,3.05,2.62],zenith:[.2,.42,.92],horizon:[.74,.88,1.06],bounce:[.23,.22,.17],exposure:.375,sky:2.1,night:0,haze:1/9500},golden:{sun:[118,17],sunColor:[3.9,2.62,1.52],zenith:[.2,.36,.72],horizon:[.92,.76,.6],bounce:[.24,.18,.12],exposure:.43,sky:1.9,night:0,haze:1/7600},evening:{sun:[276,4],sunColor:[.42,.19,.1],zenith:[.036,.066,.19],horizon:[.135,.15,.235],bounce:[.036,.036,.048],exposure:1.55,sky:1.05,night:1,haze:1/6e3}};function cp(n,[e,t,i,r],o){let a=i/2,l=r/2,c=15,h=4.4,u=new Float32Array(a*l),d=new Uint8Array(a*l*2);for(let g=0;g<n.length;g+=2){let v=n[g],m=n[g+1],f=Math.round((o(v,m)+40)/102*255);for(let x=Math.max(0,Math.floor((m-c-t)/2));x<=Math.min(l-1,(m+c-t)/2);x++)for(let _=Math.max(0,Math.floor((v-c-e)/2));_<=Math.min(a-1,(v+c-e)/2);_++){let y=(e+(_+.5)*2-v)**2+(t+(x+.5)*2-m)**2,b=x*a+_;y>c*c||(u[b]+=h**3/(h*h+y)**1.5*(1-y/(c*c)),d[b*2]=Math.min(255,u[b]*200),d[b*2+1]=Math.min(255,Math.max(0,f)))}}let p=new mi(d,a,l,dr,ht);return p.magFilter=p.minFilter=pt,p.needsUpdate=!0,p}function hp([n,e]){let t=n*Math.PI/180,i=e*Math.PI/180;return new P(Math.sin(t)*Math.cos(i),Math.sin(i),-Math.cos(t)*Math.cos(i))}var Cl=.35,zg=3,sa=class{scene=new li;far;near;old;farCamera=new gi;nearCamera=new gi;at=new P(NaN,0,0);reach=0;gl;stale=!0;part=0;soon=new Ke;next={at:new P,reach:0};before=()=>{};constructor(e,t){this.gl=e,this.far=this.target(t.shadowFar),this.near=this.target(t.shadowNear),this.old=this.target(this.wide=t.shadowNear),this.scene.matrixWorldAutoUpdate=!0,Re.uShadowFar.value=this.far.depthTexture,Re.uShadowNear.value=this.near.depthTexture,Re.uShadowOld.value=this.old.depthTexture,Re.uShadowMix.value.x=1,Re.uShadowSize.value.w=t.softShadow?1:0}size(e){e!==this.wide&&(this.wide=e,this.stale=!0)}wide=0;target(e){let t=new Ni(e,e,kt);return t.compareFunction=sn,t.minFilter=t.magFilter=pt,new vt(e,e,{depthTexture:t,format:fr,type:ht,minFilter:nt,magFilter:nt,generateMipmaps:!1})}aim(e,t,i,r,o,s){let a=Re.uSun.value,l=i*2/o;e.left=e.bottom=-i,e.right=e.top=i,e.near=1,e.far=r*2,e.position.copy(t).addScaledVector(a,r),e.up.set(0,1,0),e.lookAt(t),e.updateMatrixWorld(!0);let c=new P().setFromMatrixColumn(e.matrixWorld,0),h=new P().setFromMatrixColumn(e.matrixWorld,1),u=t.dot(c),d=t.dot(h);e.position.addScaledVector(c,Math.round(u/l)*l-u).addScaledVector(h,Math.round(d/l)*l-d),e.updateMatrixWorld(!0),e.updateProjectionMatrix(),s.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse)}draw(e,t,i){let r=this.gl.getRenderTarget();this.gl.setRenderTarget(e),i===void 0?t.layers.enableAll():t.layers.set(i),i||this.gl.clear(!0,!0,!1),this.gl.render(this.scene,t),this.gl.setRenderTarget(r)}drawFar(){this.aim(this.farCamera,new P(-448,25,-576),1500,2400,this.far.width,Re.uToFar.value),Re.uShadowSize.value.x=3e3/this.far.width,this.before(null,0),this.draw(this.far,this.farCamera),this.stale=!0}get busy(){return this.part>0}get fading(){return Re.uShadowMix.value.x<1}tick(e){let t=Re.uShadowMix.value;return t.x>=1?!1:(t.x=Math.min(1,t.x+e/Cl),!0)}follow(e,t,i=!1){let r=Math.min(1,Math.max(0,(620-t)/140)),o=Re;if(o.uShadowSize.value.z=r,r===0&&!i){this.part&&(this.stale=!0),this.part=0;return}if(i){this.part=0,this.stale=!1,this.begin(e,t,this.near),this.draw(this.near,this.nearCamera),this.done(),o.uShadowMix.value.x=1,this.gl.initRenderTarget(this.old);return}if(this.part)return this.draw(this.old,this.nearCamera,this.part++),this.part<zg?void 0:(this.part=0,[this.near,this.old]=[this.old,this.near],o.uShadowNear.value=this.near.depthTexture,o.uShadowOld.value=this.old.depthTexture,o.uToOld.value.copy(o.uToNear.value),o.uShadowMix.value.set(0,o.uShadowSize.value.y),this.done());if(this.fading)return;let s=this.at.distanceTo(e)/this.reach,a=s<.16&&t<this.reach*1.02&&t>this.reach*.62;!this.stale&&a||(this.old.width!==this.wide&&(this.old.dispose(),this.old=this.target(this.wide)),this.stale=!1,this.begin(e,t,this.old),this.draw(this.old,this.nearCamera,this.part++))}begin(e,t,i){this.next.at.copy(e),this.next.reach=t*1.2,this.aim(this.nearCamera,e,this.next.reach,700,i.width,this.soon),this.before(e,this.next.reach)}done(){this.at.copy(this.next.at),this.reach=this.next.reach,Re.uToNear.value.copy(this.soon),Re.uShadowSize.value.y=this.reach*2/this.near.width}dispose(){this.far.dispose(),this.near.dispose(),this.old.dispose()}};var up=`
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
`;var fp=`
uniform highp sampler2D uDepth;
uniform vec4 uLens;
uniform vec2 uRange;
out vec4 color;
const float REACH = 1.15, FAR = 90.0;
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
vec3 n = normalize(cross(abs(r.z) < abs(l.z) ? r : l, abs(u.z) < abs(d.z) ? u : d));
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
float open = clamp(1.0 - sum / float(TAPS) * 3.4, 0.0, 1.0), m = far / FAR;
vec3 pack = fract(m * vec3(1.0, 255.0, 65025.0));
pack.xy -= pack.yz / 255.0;
color = vec4(open, pack);
}
`;var Pl=90,dp=.45,la=class{on=!1;gl;twins=new Map;depth=null;raw=null;out=null;flat=new gi(-1,1,1,-1,0,1);own={uDepth:{value:null},uLens:{value:new Je},uRange:{value:new pe}};raws={uRaw:{value:null}};find=this.pass(fp,this.own);blur=this.pass(up,this.raws);much=0;constructor(e){this.gl=e}pass(e,t){let i=new li;return i.add(Bo(new ci({glslVersion:ni,vertexShader:`precision highp float;
${Rl}`,fragmentShader:`precision highp float;
precision highp int;
${e}`,uniforms:t,depthTest:!1,depthWrite:!1,blending:Bt}))),i}twin(e){let t=this.twins.get(e);if(t!==void 0)return t;let i=e;return t=!i.isRawShaderMaterial||i.transparent||!i.depthWrite||i.userData.noContact?null:new ci({glslVersion:ni,vertexShader:`#define CONTACT
${i.vertexShader}`,fragmentShader:i.userData.holes?`#define CONTACT
${i.fragmentShader}`:`precision lowp float;
out vec4 color;
void main() { color = vec4(1.0); }`,uniforms:i.uniforms,side:i.side}),this.twins.set(e,t),t}plain(e,t,i){let r=[],o=[];e.traverseVisible(s=>{let a=s;if(!a.isMesh)return;let l=Array.isArray(a.material)?null:this.twin(a.material),c=a.geometry.boundingSphere,h=a.matrixWorld.elements;!l||a.frustumCulled&&c&&Math.hypot(c.center.x+h[12]-t.x,c.center.y+h[13]-t.y,c.center.z+h[14]-t.z)-c.radius>Pl?r.push(a):o.push([a,a.material])});for(let s of r)s.visible=!1;for(let[s,a]of o)s.material=this.twins.get(a);try{return i()}finally{for(let s of r)s.visible=!0;for(let[s,a]of o)s.material=a}}async ready(e,t){await Promise.all([this.plain(e,t.position,()=>this.gl.compileAsync(e,t)),this.gl.compileAsync(this.find,this.flat),this.gl.compileAsync(this.blur,this.flat)]),this.on=!0}size(e,t){if(this.depth?.width===e&&this.depth.height===t)return;this.free();let i=new Ni(e,t,kt),r={minFilter:nt,magFilter:nt,generateMipmaps:!1,type:ht};i.minFilter=i.magFilter=nt,this.depth=new vt(e,t,{...r,format:fr,depthTexture:i}),this.raw=new vt(e,t,{...r,format:at,depthBuffer:!1}),this.out=new vt(e,t,{...r,format:at,depthBuffer:!1}),this.own.uDepth.value=i,this.raws.uRaw.value=this.raw.texture,Re.uContactMap.value=this.out.texture}tick(e){let t=this.on?1:0;return this.much===t?!1:(this.much=t>this.much?Math.min(t,this.much+e/dp):Math.max(t,this.much-e/dp),this.much||this.free(),!0)}draw(e,t,i){let r=this.much*Math.min(1,Math.max(0,(Pl*.8-i)/(Pl*.3)));if(Re.uContact.value=0,r<=0)return;let{gl:o}=this,s=o.getDrawingBufferSize(new pe),a=t.projectionMatrix.elements,l=o.getRenderTarget();this.size(Math.ceil(s.x/2),Math.ceil(s.y/2)),o.setRenderTarget(this.depth),o.clear(!0,!0,!1),this.plain(e,t.position,()=>o.render(e,t)),this.own.uLens.value.set(1/a[0],1/a[5],a[8]/a[0],a[9]/a[5]),this.own.uRange.value.set(a[10],a[14]),o.setRenderTarget(this.raw),o.render(this.find,this.flat),o.setRenderTarget(this.out),o.render(this.blur,this.flat),o.setRenderTarget(l),Re.uContact.value=r}free(){for(let e of[this.depth,this.raw,this.out])e?.dispose();this.depth?.depthTexture?.dispose(),this.depth=this.raw=this.out=null,Re.uContactMap.value=null,Re.uContact.value=0}};var ca=class{ratio;half=!1;beat=1e3/60;over=0;top;seen=[];skip=0;good=0;fail=1/0;failed=0;constructor(e,t){this.top=e,this.ratio=Math.min(e,t)}limit(e,t){this.top=e,this.ratio=Math.min(e,t),this.fail=1/0,this.clear()}begin(){this.clear()}clear(){this.seen.length=0,this.skip=3}frame(e,t){if(this.skip>0)return this.skip--,!1;if(e>250||(this.seen.push(e),this.seen.length<24))return!1;let i=this.seen.splice(0),r=[...i].sort((l,c)=>l-c),o=r[Math.floor(24/5)];!this.half&&o<12.5&&(this.beat=Math.max(1e3/165,Math.min(this.beat,o)));let s=this.due,a=i.filter(l=>l>s*1.4).length;if(a<3){if(this.over=0,this.good+=24,this.good<360||this.ratio>=this.top)return!1;this.good=0,t-this.failed>9e4&&(this.fail=1/0);let l=Math.min(this.top,this.ratio*1.08);return l>this.fail*.97?!1:(this.ratio=l,this.changed())}return this.good=0,!this.half&&this.beat<12.5?(this.half=!0,this.changed()):this.ratio<=.8?(this.over++,!1):(this.fail=this.ratio,this.failed=t,this.ratio=Math.max(.8,this.ratio*(a>24*.6?.78:.88)),this.changed())}changed(){return this.clear(),!0}get due(){return this.half?this.beat*2:Math.max(this.beat,1)}};function pp(n,e,t,i,r){let o=Math.sqrt((i?3.8:1)*1e6/Math.max(1,e*t)),s=r&&r.ratio*Math.sqrt((10.5-2)/Math.max(.5,(r.ms-2)*1.35));return Math.min(n,Math.max(1,s??o))}ar();var Tt=Math.PI/180,et=(n,e,t)=>Math.max(e,Math.min(t,n)),Gt=(n,e)=>((e-n)%360+540)%360-180,ha=n=>n<.5?4*n*n*n:1-(-2*n+2)**3/2,mp=1.7,Oo=14,Go=2900,ua=24,xp=80,In=.6,Ll=n=>/^Key[WASD]$/.test(n.code)?n.code[3].toLowerCase():n.key,Ul=7.5,gp=14,vp=10.5,fa=class{camera=new Ft(38,1,1,14e3);look;mode="fly";walk={x:0,z:0,heading:0,pitch:0};moving=!1;goal=null;walks=null;rail=null;stood=null;going=null;turned=!0;aside={x:0,z:0};free=!1;height=null;clock=0;strode=0;last={x:0,z:0};about={x:0,z:0,gaze:0};slid=null;bend=0;settling=null;world;host;on;cover={top:0,right:0,bottom:0,left:0};shift={x:0,y:0};move=null;blend=null;pointers=new Map;grab=null;twist=null;drift={x:0,z:0};spin={heading:0,tilt:0};zoomTo=null;sweep=null;left={heading:0,tilt:0};pinch=null;lastTap={t:0,x:0,y:0};keys=new Set;pressed=new Map;right=!1;spent=!1;apart=0;pinched=0;landed=null;asked=0;leaning=0;sticks=null;wantTilt=0;lookSpeed={heading:0,pitch:0};off=[];reduced;constructor(e,t,i,r,o){this.host=e,this.world=t,this.look={...i},this.wantTilt=i.tilt,this.reduced=r,this.on=o,this.listen()}maxTilt(e){return e>1400?58:e>160?58+28*Math.log(1400/e)/Math.log(1400/160):86}settleLook(){let e=this.look;e.distance=et(e.distance,Oo,Go),[e.x,e.z]=this.world.nearCampus(e.x,e.z,110),e.tilt=et(Math.min(this.wantTilt,this.maxTilt(e.distance)),0,86),e.heading=(e.heading%360+360)%360}flyPose(e){let t=e.heading*Tt,i=e.tilt*Tt,r=this.world.groundAt(e.x,e.z),o=new P(e.x-Math.sin(t)*Math.sin(i)*e.distance,r+Math.cos(i)*e.distance+1.2,e.z+Math.cos(t)*Math.sin(i)*e.distance),s=0;for(let[h,u]of[[0,0],[5,0],[-5,0],[0,5],[0,-5]])s=Math.max(s,this.world.topAt(o.x+h,o.z+u));let a=Math.max(0,s+3.2-o.y);o.y+=a;let l=Math.hypot(e.x-o.x,e.z-o.z),c=a>0?-Math.atan2(o.y-r-1.2,Math.max(l,.01))/Tt:e.tilt-90;return{eye:o,heading:e.heading,pitch:c}}walkPose(){let e=this.walk;return{eye:new P(e.x,(this.settling??this.floor())+mp,e.z),heading:e.heading,pitch:e.pitch}}floor(){let e=this.walk,t=this.world.groundAt(e.x,e.z),i=this.free||this.riding?null:this.foot(),r=this.open();if(this.riding&&this.height!==null&&(this.height<t-In||this.height>t+In))return this.height;if(i&&i.y<t-In)return i.y;let o=r?.rise(e.x,e.z,i?i.y:this.height??t)??null;if(o!==null)return o<t&&o>t-.6?t:o;if(this.free&&this.height!==null&&Math.abs(t-this.height)>.75){let s=this.walks.near(e.x,e.z,1.7,e.heading);if(s&&Math.abs(s.y-this.height)<.4)return this.height}return(i?.raised||i?.floor)&&i.y>t-.5&&i.y<t+9?Math.max(t,i.y):t}open(){let e=this.walks?.room??null;return e&&(e.ground=this.world.groundAt.bind(this.world)),e}loose(e,t,i){this.walk.x=e,this.walk.z=t,this.height=i,this.free=!0,this.riding=!1,this.stood=null,this.aside={x:0,z:0}}foot(){let e=this.walk,t=this.stood;if(!this.walks)return null;if(t&&Math.hypot(t.x+this.aside.x-e.x,t.z+this.aside.z-e.z)<.05)return t;if(this.free||this.riding){let i=this.walks.near(e.x,e.z,3.5,e.heading);return this.aside=i?{x:e.x-i.x,z:e.z-i.z}:{x:0,z:0},this.stood=i}return this.arrive(),this.stood=this.walks.near(e.x,e.z,6,e.heading)}arrive(){this.free=this.riding=!1,this.height=null,this.aside={x:0,z:0},this.going=this.slid=null,this.last={x:0,z:0},this.about={x:1e9,z:0,gaze:0},this.rail&&([this.rail.d,this.rail.done]=[null,!1])}put(e,t=null){let i=t||!this.walks?e:this.walks.spot(e.edge,e.along);this.stood={...i,y:e.y},this.aside=t??{x:e.x-i.x,z:e.z-i.z},this.free=this.riding=!1,this.walk.x=i.x+this.aside.x,this.walk.z=i.z+this.aside.z}pose(){return this.blend??(this.mode==="walk"?this.walkPose():this.flyPose(this.look))}apply(){let e=this.pose(),t=e.heading*Tt,i=e.pitch*Tt,r=this.camera,o=this.host.clientWidth||1,s=this.host.clientHeight||1;r.position.copy(e.eye),r.up.set(0,1,0),e.pitch<-89.5&&r.up.set(Math.sin(t),0,-Math.cos(t)),r.lookAt(e.eye.x+Math.sin(t)*Math.cos(i),e.eye.y+Math.sin(i),e.eye.z-Math.cos(t)*Math.cos(i));let a=Math.max(2,e.eye.y-this.world.groundAt(e.eye.x,e.eye.z));r.near=et(a*.12,.12,12),r.far=14e3,r.fov=this.mode==="walk"&&!this.blend?58:this.blend?r.fov:38,r.aspect=o/s,r.updateProjectionMatrix(),r.projectionMatrix.elements[8]=-this.shift.x,r.projectionMatrix.elements[9]=-this.shift.y,r.projectionMatrixInverse.copy(r.projectionMatrix).invert(),r.updateMatrixWorld(!0)}setCover(e){this.cover=e,this.moving=!0}coverShift(){let e=this.host.clientWidth||1,t=this.host.clientHeight||1,i=this.cover;return{x:et((i.left-i.right)/e,-.6,.6),y:et((i.bottom-i.top)/t,-.6,.6)}}room(e){let t=this.host.clientWidth||1,i=this.host.clientHeight||1,r=this.cover,o=this.coverShift(),s=t*(.5+o.x/2),a=i*(.5-o.y/2),l=2*Math.tan(19*Tt)/i,c=r.top,h=r.bottom;for(let[d,p,g,v]of t<900?r.boxes??[]:[])g-d>90&&v-p<80&&(p<i*.3?c=Math.max(c,v-8):v<i&&(h=Math.max(h,i-p-8)));let u=d=>Math.max(30,d-e)*l;return{left:u(s-r.left),right:u(t-r.right-s),up:u(a-c),down:u(i-h-a)}}ray(e,t){let i=this.host.getBoundingClientRect(),r=new P((e-i.left)/i.width*2-1,1-(t-i.top)/i.height*2,.5).applyMatrix4(this.camera.projectionMatrixInverse).applyMatrix4(this.camera.matrixWorld);return{from:this.camera.position.clone(),dir:r.sub(this.camera.position).normalize()}}groundUnder(e,t){let{from:i,dir:r}=this.ray(e,t);return this.world.hit(i,r)}thingUnder(e,t){let{from:i,dir:r}=this.ray(e,t),o=this.world.touch(i,r);return o&&i.y-o.y>this.look.distance*.12?o:this.world.hit(i,r)}stop(e="interrupted"){let t=this.move;this.move=null,this.goal=null,this.zoomTo=null,this.drift.x=this.drift.z=0,this.spin.heading=this.spin.tilt=0,this.left.heading=this.left.tilt=0,this.lookSpeed.heading=this.lookSpeed.pitch=0,this.bend=0,this.blend&&e==="interrupted"&&(this.blend=null),t?.end(e)}start(e,t){return this.stop(),this.moving=!0,new Promise(i=>{this.move={at:t,seconds:e,began:performance.now(),end:i}})}flyTo(e,t={}){let i={...this.look},r={...i,...e};if(r.distance=et(r.distance,Oo,Go),r.tilt=et(r.tilt,0,this.maxTilt(r.distance)),t.cut||this.reduced)return this.stop(),this.look=r,this.wantTilt=r.tilt,this.settleLook(),this.moving=!0,Promise.resolve("done");let o=Math.hypot(r.x-i.x,r.z-i.z),s=Gt(i.heading,r.heading),a=Math.log(r.distance/i.distance),l=Math.max(0,Math.log((o*1.05+1)/Math.max(i.distance,r.distance)))*.9,c=t.seconds??et(.75+o/850+Math.abs(a)*.32+Math.abs(s)/260,.7,3.4),h=this.start(c,u=>{let d=ha(u),p=Math.sin(Math.PI*d)**2*l,g=this.look;g.distance=Math.exp(Math.log(i.distance)+a*d+p),g.x=i.x+(r.x-i.x)*d,g.z=i.z+(r.z-i.z)*d,g.heading=i.heading+s*d,this.wantTilt=i.tilt+(r.tilt-i.tilt)*d-p*9,this.settleLook(),u>=1&&(this.wantTilt=r.tilt)});return this.goal={eye:this.flyPose(r).eye,at:new P(r.x,this.world.groundAt(r.x,r.z),r.z)},h}setMode(e,t,i={},r=190){let o=this.pose();if(e!==this.mode&&(this.spent=this.pointers.size>0,this.zoomTo=this.pinch=this.twist=this.grab=null,this.pinched=0,this.sweep&&(this.sweep.kind="spent"),this.landed=null,e==="walk"&&t&&performance.now()-this.asked<6e3&&(this.landed={x:t.x,z:t.z})),e==="walk"){let p=t?.x??this.look.x,g=t?.z??this.look.z,v=this.walks?.near(p,g);v&&([p,g]=[v.x,v.z]),this.stood=v??null,this.arrive(),this.settling=null,this.walk={x:p,z:g,heading:t?.heading??o.heading,pitch:0}}else this.mode==="walk"&&(this.look={x:t?.x??this.walk.x,z:t?.z??this.walk.z,distance:r,heading:this.walk.heading,tilt:58},this.wantTilt=58,this.settleLook());let s=this.mode;if(this.mode=e,e!=="walk"&&this.release(),this.moving=!0,s===e&&e==="walk"&&t&&this.stop(),s===e||s!=="walk"&&e!=="walk")return Promise.resolve("done");if(i.cut||this.reduced)return this.stop(),Promise.resolve("done");let a=e==="walk"?this.walkPose():this.flyPose(this.look),l=Gt(o.heading,a.heading),c=o.eye.distanceTo(a.eye),h=this.camera.fov,u=e==="walk"?58:38,d=this.start(et(1.1+c/420,1.2,3.2),p=>{let g=ha(p),v=o.eye.clone().lerp(a.eye,g),m=this.world.topAt(v.x,v.z)+2.5;p<.97&&v.y<m&&g<.92&&(v.y=m),this.blend=p>=1?null:{eye:v,heading:o.heading+l*g,pitch:o.pitch+(a.pitch-o.pitch)*g},this.camera.fov=h+(u-h)*g});return this.goal={eye:a.eye.clone(),at:a.eye.clone()},d}follow(e,t){return this.start(e,t)}lead(e,t){let i=this.start(e,t);return this.ledBy=this.move,this.looked=-1e9,i}ledBy=null;looked=-1e9;get leading(){return!!this.move&&this.move===this.ledBy}get looking(){return this.pointers.size>0||performance.now()-this.looked<2200}setLook(e){this.look=e,this.wantTilt=e.tilt,this.settleLook()}glide(e,t=!1){let i=[0];for(let f=1;f<e.length;f++)i.push(i[f-1]+Math.hypot(e[f].x-e[f-1].x,e[f].z-e[f-1].z));let r=i[i.length-1],o=e[e.length-1];if(r<.2)return Promise.resolve("done");let s=f=>{let x=1;for(;x<i.length-1&&i[x]<f;)x++;let _=e[x-1],y=e[x],b=et((f-i[x-1])/Math.max(.001,i[x]-i[x-1]),0,1);return{i:x,x:_.x+(y.x-_.x)*b,y:_.y+(y.y-_.y)*b,z:_.z+(y.z-_.z)*b}},a=f=>{let x=s(Math.max(0,Math.min(f,r-1))),_=s(Math.min(r,Math.max(f,0)+5));return(Math.atan2(_.x-x.x,x.z-_.z)/Tt+360)%360};if(this.reduced)return this.stop(),this.walk.heading=a(r-1),this.walk.pitch=0,t?this.loose(o.x,o.z,o.y):this.put(o),this.settling=null,this.moving=!0,Promise.resolve("done");let l=et(r/vp+.6,.8,12),c=Math.min(.3,.7/l),h=1/(1-c),u=f=>f<c?h*f*f/(2*c):f>1-c?1-h*(1-f)**2/(2*c):h*(f-c/2),d=this.walk.pitch,p=0,g=this.start(l,f=>{let x=u(f)*r,_=s(x),y=(f-p)*l,b=Gt(this.walk.heading,a(x));p=f,t?this.loose(_.x,_.z,this.open()?.level(_.x,_.z,this.height??_.y)??_.y):this.put(f>=1?o:{...e[_.i],x:_.x,y:_.y,z:_.z}),this.walk.heading+=b*(1-Math.exp(-y*3.4)),this.walk.pitch=d*(1-Math.min(1,f*2))}),v=this.world.groundAt(o.x,o.z),m=o.raised||o.floor&&o.y>v||o.y<v-In?o.y:v;return this.goal={eye:new P(o.x,m+mp,o.z),at:new P(o.x,m,o.z)},g}fromHere(e,t){let{x:i,z:r}=this.walk;return Math.hypot(i-e.x,r-e.z)>.1?[{...e,x:i,z:r},...t.slice(t.length>2?1:0)]:t}take(e){if(e.edge<0)return this.walkTo(this.walk.x+Math.sin(e.heading*Tt)*e.meters,this.walk.z-Math.cos(e.heading*Tt)*e.meters);let t=this.foot();return t&&this.walks?this.glide(this.fromHere(t,this.walks.leave(t,e))):Promise.resolve("done")}across(){let{walks:e,walk:t}=this,i=this.open();if(!e||!i)return[];let r={x:t.x,z:t.z,y:this.floor()},o=e.near(t.x,t.z,60),s=o?Math.hypot(o.x-t.x,o.z-t.z):0,a=o?(Math.atan2(o.x-t.x,t.z-o.z)/Tt+360)%360:Math.round(t.heading/90)*90;return[0,90,180,270].flatMap(l=>{let c=(a+l)%360,h=[...!l&&o?[s]:[],12,8,5,3].find(u=>e.clear(r,t.x+Math.sin(c*Tt)*u,t.z-Math.cos(c*Tt)*u));return h?[{heading:c,edge:-1,forward:!0,kind:"open",name:null,meters:h}]:[]})}walkTo(e,t){if(this.walks){let l=this.walk,c=this.rail,h=Math.hypot(e-l.x,t-l.z),u=this.open(),d=this.floor();if(this.riding&&c?.d!=null){let m=this.beside(e,t,14);if(m===null||Math.abs(m-c.d)<.3)return Promise.resolve("done");let f=Math.max(1,Math.ceil(Math.abs(m-c.d)/2)),x=c.d;return this.rideTo(Array.from({length:f+1},(_,y)=>x+(m-x)*y/f))}if(u&&h>.5&&h<90&&this.walks.clear({x:l.x,z:l.z,y:d},e,t)){let m={edge:0,along:0,heading:0,raised:!1,floor:!1};return this.glide([{...m,x:l.x,y:d,z:l.z},{...m,x:e,y:u.level(e,t,this.world.groundAt(e,t))??d,z:t}],!0)}let p=this.foot(),g=this.walks.near(e,t,14),v=p&&g&&this.walks.way(p,g,Math.max(60,Math.hypot(g.x-p.x,g.z-p.z)*3));return v?this.glide(this.fromHere(p,v)):Promise.resolve("done")}let i={...this.walk},r=Math.hypot(e-i.x,t-i.z),o=(Math.atan2(e-i.x,-(t-i.z))/Tt+360)%360,s=Gt(i.heading,o);if(this.reduced)return this.walk={x:e,z:t,heading:o,pitch:0},this.moving=!0,Promise.resolve("done");let a=et(r/vp,.5,9);return this.start(a,l=>{let c=ha(l);if(!this.step(i.x+(e-i.x)*c,i.z+(t-i.z)*c)){let h=this.move;this.move=null,h?.end("done");return}this.walk.heading=i.heading+s*Math.min(1,ha(Math.min(1,l*2.4))),this.walk.pitch=i.pitch*(1-c)})}setRail(e){this.rail=e&&{...e,d:null,way:0,done:!1},this.riding&&this.loose(this.walk.x,this.walk.z,this.floor())}riding=!1;carry(e){let t=this.place(e),i=this.rail;return this.loose(t.x,t.z,t.y),[this.free,this.riding,i.d,i.way,i.done]=[!1,!0,e,1,!1],t}get onRoute(){return this.mode==="walk"&&this.riding?this.rail?.d??null:null}place(e){let{line:t,at:i}=this.rail,r=1;for(;r<i.length-1&&i[r]<e;)r++;let o=et((e-i[r-1])/Math.max(.001,i[r]-i[r-1]),0,1),s=a=>t[(r-1)*3+a]+(t[r*3+a]-t[(r-1)*3+a])*o;return{x:s(0),y:s(1),z:s(2)}}bearing(e){let t=this.rail.at[this.rail.at.length-1],i=this.place(Math.max(0,Math.min(e,t)-1)),r=this.place(Math.min(t,e+1.5));return Math.atan2(r.x-i.x,i.z-r.z)/Tt}ways(e){let t=this.riding?this.rail?.d??null:null;if(t===null)return e;let i=this.bearing(t);return e.filter(r=>{let o=Math.abs(Gt(i,r.heading));return o<50||o>130})}beside(e,t,i){let{line:r,at:o,d:s}=this.rail,a=i,l=null;for(let c=1;c<o.length;c++){let h=r[c*3-3],u=r[c*3-1],d=r[c*3]-h,p=r[c*3+2]-u,g=et(((e-h)*d+(t-u)*p)/(d*d+p*p||1),0,1),v=o[c-1]+(o[c]-o[c-1])*g,m=Math.hypot(h+d*g-e,u+p*g-t)+(s===null?0:Math.abs(v-s)*.05);m<a&&([a,l]=[m,v])}return l}rideTo(e){let t=e.map(o=>({edge:0,along:0,heading:0,raised:!1,floor:!1,...this.place(o)})),i=this.glide(t,!0),r=this.rail;return i.then(o=>(this.rail===r&&r&&(r.d=this.beside(this.walk.x,this.walk.z,3),r.d!==null&&([this.riding,this.height]=[!0,this.place(r.d).y])),o))}ride(e,t,i,r=0){let o=this.rail,s=this.walk;if(!o||o.done)return null;if(o.d===null||!this.riding){o.d=null;let v=this.beside(s.x,s.z,3),m=v===null?90:Math.abs(Gt(this.bearing(v),e));if(m>50&&m<130)return null;o.d=v,o.way=0}let a=o.at[o.at.length-1],l=this.bearing(o.d),c=Math.abs(Gt(l,e)),h=this.place(o.d);if(Math.abs(r)>50&&c>50&&c<130)return!1;(!o.way||Math.abs(c-90)>15)&&(o.way=c<=90?1:-1);let u=et(o.d+o.way*t,0,a),d=this.place(u),p=Math.hypot(s.x-h.x,s.z-h.z),g=Math.max(0,1-t*.35/(p||1));return Math.abs(u-o.d)<1e-4?(o.way>0&&(o.done=!0),o.way>0?null:!1):([s.x,s.z]=[d.x+(s.x-h.x)*g,d.z+(s.z-h.z)*g],this.stood=null,this.free=!1,this.riding=!0,this.height=d.y,i||(this.bend+=Gt(l,this.bearing(u))),o.d=u,!0)}along(e,t,i=0){let r=this.walk,o=e<0,s=o?180:0,a=Math.abs(e),l=this.open();if(!this.walks)return!1;this.strode=this.clock;let c=this.ride(r.heading+s+i,a,t,i);if(c!==null)return c;let h=this.free||this.riding?null:this.foot(),u=!!h&&h.y<this.world.groundAt(r.x,r.z)-In;if(l&&!u){let d=this.floor(),p=r.heading+s+i,g=l.level(r.x,r.z,d)!==null;if(g||this.slid?.way||this.walks.near(r.x,r.z,1.7,p)){let v=this.walks.roam({x:r.x,z:r.z,y:d},p,a,this.slid),m=this.slid;if(v)return this.loose(v.x,v.z,v.y),this.slid=v.slid??(m&&!m.way&&Math.abs(Gt(m.gaze,p))<10?m:null),this.going=null,this.bend=0,!0;if(!g)return this.led(o,s,a,t,i);let f=this.walks.near(r.x,r.z,1.8,p),x=f&&this.walks.follow(f,p,3).stand;if(!f||!x||x.y>this.world.groundAt(x.x,x.z)-In)return!1;this.put(f,{x:r.x-f.x,z:r.z-f.z})}}return this.led(o,s,a,t,i)}led(e,t,i,r,o){let s=this.foot(),a=this.walk,l=this.walks;if(!s)return!1;let c=a.heading+this.bend+t+o,h=this.going,u=l.follow(s,c,i,h&&h.edge===s.edge&&h.back===e?h.forward:null,!this.turned&&!r);if(u.left>i-.001)return!1;let d=u.stand.x-s.x,p=u.stand.z-s.z;if(h||(this.last={x:0,z:0}),d*this.last.x+p*this.last.z<-.7*Math.hypot(d,p)*Math.hypot(this.last.x,this.last.z)){if(Math.hypot(this.about.x-s.x,this.about.z-s.z)<.4&&Math.abs(Gt(this.about.gaze,c))<12)return!1;this.about={x:s.x,z:s.z,gaze:c}}this.last={x:d,z:p};let g=Math.hypot(this.aside.x,this.aside.z),v=x=>g<.02?0:1-Math.min(x,g)/g,m=this.open(),f=v(.9*i);if(g*f>.15&&m?.level(u.stand.x+this.aside.x*f,u.stand.z+this.aside.z*f,u.stand.y)===null&&(f=v(2.5*i)),this.put(u.stand,{x:this.aside.x*f,z:this.aside.z*f}),this.going={edge:u.stand.edge,forward:u.forward,back:e},this.turned=!1,r||Math.abs(o)>25)this.bend=0;else if(u.took)this.bend=Gt(a.heading+t,u.heading);else{let x=Gt(c,u.heading),_=Gt(c+u.bent,u.heading),y=Math.abs(_)<Math.abs(x),b=y?_:x;y&&Math.abs(b)<=50&&(this.bend+=u.bent),Math.abs(b)<12&&(this.bend+=b*Math.min(1,i*.12))}return!0}step(e,t){let i=this.walk;return this.world.topAt(e,t)-this.world.groundAt(e,t)>2.2&&this.world.topAt(i.x,i.z)-this.world.groundAt(i.x,i.z)<=2.2?!1:(i.x=et(e,we+60,xt-60),i.z=et(t,Ce+60,Dt-60),!0)}zoomBy(e,t,i=null){if(this.mode==="walk")return e>1?this.on.rise():void 0;let r=this.zoomTo?.distance??this.look.distance,o=this.look,s=t??new P(o.x,this.world.groundAt(o.x,o.z),o.z);e<1&&r*e<ua&&this.land(s),this.move&&this.stop(),this.zoomTo={distance:et(r*e,Oo,Go),anchor:s,at:t?i:null},this.reduced&&this.zoomStep(1),this.moving=!0}land(e){this.blend||performance.now()-this.asked<900||(this.asked=performance.now(),this.on.land(e.x,e.z,this.look.heading))}zoomStep(e){let t=this.zoomTo,i=this.look,r=Math.exp(Math.log(i.distance)+Math.log(t.distance/i.distance)*e),o=r/i.distance;i.distance=r,i.x=t.anchor.x+(i.x-t.anchor.x)*o,i.z=t.anchor.z+(i.z-t.anchor.z)*o,this.settleLook(),t.at&&this.pull(t.at.x,t.at.y,t.anchor),Math.abs(Math.log(t.distance/i.distance))<.002&&(this.zoomTo=null)}tick(e,t){let i=this.moving;this.moving=!1,this.clock=e,e-this.strode>300&&(this.going=null);let r=this.coverShift(),o=this.reduced?1:1-Math.exp(-t*11);if(Math.abs(r.x-this.shift.x)+Math.abs(r.y-this.shift.y)>6e-4&&(this.shift.x+=(r.x-this.shift.x)*o,this.shift.y+=(r.y-this.shift.y)*o,i=!0),this.move){let a=this.move,l=Math.min(1,(e-a.began)/1e3/a.seconds);a.at(l),l>=1&&this.move===a&&(this.move=null,this.goal=null,a.end("done")),i=!0}if(this.zoomTo&&(this.zoomStep(1-Math.exp(-t*13)),i=!0),Math.abs(this.left.heading)+Math.abs(this.left.tilt)>.01){let a=this.reduced?1:1-Math.exp(-t*20),l=this.left.heading*a,c=this.left.tilt*a;this.left.heading-=l,this.left.tilt-=c,this.mode==="walk"?(this.walk.heading+=l,this.walk.pitch=et(this.walk.pitch+c,-60,60)):(this.look.heading+=l,this.wantTilt=et(this.wantTilt+c,0,86),this.settleLook()),i=!0}let s=this.pointers.size>0;if(!s&&Math.hypot(this.drift.x,this.drift.z)>this.look.distance*.0025){this.look.x+=this.drift.x*t,this.look.z+=this.drift.z*t;let a=Math.exp(-t*3.6);this.drift.x*=a,this.drift.z*=a,this.settleLook(),i=!0}if(!s&&Math.abs(this.spin.heading)+Math.abs(this.spin.tilt)>.6){this.look.heading+=this.spin.heading*t,this.wantTilt=et(this.wantTilt+this.spin.tilt*t,0,86);let a=Math.exp(-t*5);this.spin.heading*=a,this.spin.tilt*=a,this.settleLook(),i=!0}if(!s&&Math.abs(this.lookSpeed.heading)+Math.abs(this.lookSpeed.pitch)>.4){this.walk.heading+=this.lookSpeed.heading*t,this.walk.pitch=et(this.walk.pitch+this.lookSpeed.pitch*t,-60,60);let a=Math.exp(-t*6);this.lookSpeed.heading*=a,this.lookSpeed.pitch*=a,i=!0}if(this.keys.size&&(i=this.keyStep(t)||i),this.sticks&&(i=this.stickStep(t,this.sticks)||i),this.mode==="walk"&&Math.abs(this.bend)>.02){let a=this.bend*(this.reduced?1:1-Math.exp(-t*4.5));this.walk.heading+=a,this.bend-=a,i=!0}if(this.mode==="walk"&&!this.blend){let a=this.floor(),l=a-(this.settling??a);this.settling=this.reduced||Math.abs(l)<.004||Math.abs(l)>3?a:a-l*Math.exp(-t*9),this.settling!==a&&(this.moving=!0)}return i}stickStep(e,t){let i=Math.min(1,Math.hypot(t.x,t.y));if(!i&&!t.turn&&!t.tilt&&!t.zoom||this.blend)return!1;if(i&&this.clock-this.steered>400&&this.on.grab(),i&&(this.steered=this.clock),this.move&&!(this.leading&&!i&&!t.zoom&&!t.thumb)&&(this.on.grab(),this.stop()),this.mode==="walk"){let a=this.walk;return(t.turn||t.tilt)&&(this.leading&&(this.looked=performance.now()),a.heading+=t.turn*150*e,a.pitch=et(a.pitch-t.tilt*95*e,-60,60),this.bend=0,this.turned=!0),i&&this.stride(Math.atan2(t.x,-t.y)/Tt,i*(Ul+(gp-Ul)*t.run)*e,!!t.turn),t.zoom<-.5&&this.on.rise(),!0}let r=this.look,o=r.heading*Tt,s=r.distance*.85*e;return r.x+=(Math.cos(o)*t.x-Math.sin(o)*t.y)*s,r.z+=(Math.sin(o)*t.x+Math.cos(o)*t.y)*s,r.heading+=t.turn*105*e,this.wantTilt=et(this.wantTilt-t.tilt*60*e,0,86),t.zoom&&(r.distance*=Math.exp(-t.zoom*1.7*e),t.zoom>0&&r.distance<ua&&this.land(new P(r.x,0,r.z))),this.settleLook(),!0}paces(e,t,i=0){let r=Math.max(1,Math.ceil(Math.abs(e)/.07)),o=!1;for(let s=0;s<r;s++)o=this.along(e/r,t,i)||o;return o}steered=-1e9;stride(e,t,i){let r=this.walk,o=Math.abs(e)>120,s=o?Gt(180,e):e;if(Math.abs(s-this.leaning)>12&&(this.turned=!0),this.leaning=s,this.walks)return this.paces(o?-t:t,i,s);let a=(r.heading+e)*Tt;return this.step(r.x+Math.sin(a)*t,r.z-Math.cos(a)*t)}hold(){if(!(this.caught||this.pointers.size||!this.host.requestPointerLock||!matchMedia("(any-pointer: fine)").matches))try{Promise.resolve(this.host.requestPointerLock()).catch(()=>{})}catch{}}release(){this.caught&&document.exitPointerLock()}get caught(){return document.pointerLockElement===this.host}keyStep(e){let t=this.keys,i=(a,l)=>(t.has(a)?1:0)-(t.has(l)?1:0),r=i("ArrowRight","ArrowLeft")+i("d","a"),o=i("ArrowUp","ArrowDown")+i("w","s");if(!r&&!o)return!1;if(this.move&&(this.on.grab(),this.stop()),this.mode==="walk"){let a=(t.has("Shift")?gp:Ul)*e,l=i("ArrowRight","ArrowLeft"),c=i("d","a"),h=i("w","s")+i("ArrowUp","ArrowDown");return this.walk.heading+=l*95*e,l&&(this.bend=0),(c||h)&&this.stride(Math.atan2(c,h)/Tt,a,!!l||this.caught),!0}let s=this.look;if(t.has("Shift"))s.heading+=r*75*e,this.wantTilt=et(this.wantTilt+o*45*e,0,86);else{let a=s.heading*Tt,l=s.distance*.75*e;s.x+=(Math.cos(a)*r+Math.sin(a)*o)*l,s.z+=(Math.sin(a)*r-Math.cos(a)*o)*l}return this.settleLook(),!0}get busy(){return!!this.move||!!this.zoomTo||!!this.sticks||!!this.pinch||Math.abs(this.left.heading)+Math.abs(this.left.tilt)>.01||this.pointers.size>0||this.keys.size>0||Math.hypot(this.drift.x,this.drift.z)>this.look.distance*.0025||Math.abs(this.spin.heading)>.6||Math.abs(this.lookSpeed.heading)>.4}listen(){let e=this.host,t=(o,s,a,l)=>{o.addEventListener(s,a,l),this.off.push(()=>o.removeEventListener(s,a,l))};e.style.touchAction="none",t(e,"contextmenu",o=>o.preventDefault()),t(e,"pointerdown",o=>this.down(o)),t(e,"pointermove",o=>this.drag(o)),t(e,"pointerup",o=>this.up(o)),t(e,"pointercancel",o=>this.up(o,!0)),t(e,"wheel",o=>this.wheel(o),{passive:!1});for(let o of["gesturestart","gesturechange","gestureend"])t(e,o,s=>this.gesture(o,s),{passive:!1});t(e,"keydown",o=>{if(!(o.metaKey||o.ctrlKey||o.altKey)){if(o.key==="+"||o.key==="=")this.zoomBy(.7);else if(o.key==="-"||o.key==="_")this.zoomBy(1/.7);else if(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Shift","w","a","s","d"].includes(Ll(o))){let s=Ll(o);this.keys.has(s)||this.pressed.set(s,performance.now()),this.keys.add(s),s.length===1&&this.mode==="walk"&&this.hold()}else return;this.moving=!0,this.on.moved(),o.preventDefault()}}),t(e,"keyup",o=>{let s=Ll(o),a=this.pressed.get(s),l=120-(performance.now()-(a??0)),c=()=>{this.pressed.get(s)===a&&this.keys.delete(s)};l>0?setTimeout(c,l):c()}),t(e,"blur",()=>this.keys.clear());let i=o=>{!this.caught||this.mode!=="walk"||Math.abs(o.movementX)+Math.abs(o.movementY)>400||(this.walk.heading+=o.movementX*.11,this.walk.pitch=et(this.walk.pitch-o.movementY*.11,-60,60),this.bend=0,this.turned=this.moving=!0,this.leading&&(this.looked=performance.now()),this.on.moved())},r=()=>{this.caught||this.keys.clear(),this.on.caught(this.caught)};document.addEventListener("mousemove",i),document.addEventListener("pointerlockchange",r),this.off.push(()=>{this.release(),document.removeEventListener("mousemove",i),document.removeEventListener("pointerlockchange",r)})}down(e){if(!(e.pointerType==="mouse"&&e.button>2)){if(this.caught)return void(e.button||this.on.middle());this.host.setPointerCapture(e.pointerId),this.leading&&!this.pointers.size?this.lookSpeed.heading=this.lookSpeed.pitch=0:((this.move||this.zoomTo)&&this.on.grab(!0),this.stop()),this.pointers.set(e.pointerId,{x:e.clientX,y:e.clientY,x0:e.clientX,y0:e.clientY,t0:performance.now()}),this.right=e.button===2||e.pointerType==="mouse"&&(e.ctrlKey||e.shiftKey),this.host.focus({preventScroll:!0}),this.regrab(),this.on.moved()}}regrab(){let e=[...this.pointers.values()];if(this.grab=null,this.twist=null,this.mode==="walk")return void(this.apart=e.length===2?Math.hypot(e[1].x-e[0].x,e[1].y-e[0].y):0);if(e.length)if(e.length===1){let t=this.thingUnder(e[0].x,e[0].y);t&&(this.grab={anchor:t,height:t.y})}else{let[t,i]=e,r=this.groundUnder((t.x+i.x)/2,(t.y+i.y)/2)??new P(this.look.x,0,this.look.z),o=Math.atan2(i.y-t.y,i.x-t.x);this.twist={gap:Math.max(20,Math.hypot(i.x-t.x,i.y-t.y)),angle:o,angle0:o,y:(t.y+i.y)/2,kind:"",heading:this.look.heading,tilt:this.wantTilt,distance:this.look.distance,anchor:r}}}pull(e,t,i){this.apply();let{from:r,dir:o}=this.ray(e,t),s=Math.min(o.y,-.045),a=(i.y-r.y)/s,l=i.x-(r.x+o.x*a),c=i.z-(r.z+o.z*a),h=this.look.distance*.6,u=Math.hypot(l,c),d=u>h?h/u:1;return this.look.x+=l*d,this.look.z+=c*d,this.settleLook(),{x:l*d,z:c*d}}drag(e){let t=this.pointers.get(e.pointerId);if(!t)return;let i=e.clientX-t.x,r=e.clientY-t.y,o=Math.max(.004,(performance.now()-(this.lastDrag||performance.now()-16))/1e3);if(t.x=e.clientX,t.y=e.clientY,this.pointers.size===1&&Math.hypot(t.x-t.x0,t.y-t.y0)<5&&performance.now()-t.t0<250||(this.lastDrag=performance.now(),this.spent))return;if(this.mode==="walk"&&this.pointers.size>1){let[a,l]=[...this.pointers.values()];this.apart>60&&Math.hypot(l.x-a.x,l.y-a.y)<this.apart*.72&&this.on.rise();return}this.moving=!0;let s=Math.min(1,o*18);if(this.leading&&(this.looked=performance.now()),this.leading&&this.mode!=="walk")this.look.heading-=i*.2,this.wantTilt=et(this.wantTilt+r*-.18,0,80),this.settleLook();else if(this.mode==="walk"){let a=this.camera.fov/this.host.clientHeight;this.bend=0,this.turned=!0,this.walk.heading-=i*a,this.walk.pitch=et(this.walk.pitch+r*a,-60,60),this.lookSpeed.heading+=(-i*a/o-this.lookSpeed.heading)*s,this.lookSpeed.pitch+=(r*a/o-this.lookSpeed.pitch)*s}else if(this.pointers.size===1&&this.right)this.look.heading+=i*.28,this.wantTilt=et(this.wantTilt+r*-.24,0,86),this.spin.heading+=(i*.28/o-this.spin.heading)*s,this.spin.tilt+=(r*-.24/o-this.spin.tilt)*s,this.settleLook();else if(this.pointers.size===1)if(this.grab){let a=this.pull(t.x,t.y,this.grab.anchor);this.drift.x+=(a.x/o-this.drift.x)*s,this.drift.z+=(a.z/o-this.drift.z)*s}else this.look.heading-=i*.15,this.settleLook();else this.two();this.on.moved()}lastDrag=0;two(){let e=this.twist,[t,i]=[...this.pointers.values()];if(!e||!i)return;let r=Math.max(20,Math.hypot(i.x-t.x,i.y-t.y)),o=Math.atan2(i.y-t.y,i.x-t.x),s=(t.y+i.y)/2,a=(t.x+i.x)/2,l=[t.y-t.y0,i.y-i.y0],c=Math.abs(Math.log(r/e.gap)),h=Math.abs(Gt(e.angle0*180/Math.PI,o*180/Math.PI));if(!e.kind)if(Math.sign(l[0])===Math.sign(l[1])&&Math.min(Math.abs(l[0]),Math.abs(l[1]))>9&&c<.07&&h<6)e.kind="tilt";else if(c>.05||h>5||Math.hypot(a-(t.x0+i.x0)/2,0)>14)e.kind="turn";else return;if(e.kind==="tilt"){this.wantTilt=et(e.tilt-(s-e.y)*.22,0,86),this.settleLook();return}r>e.gap*1.06&&e.distance*e.gap/r<ua&&this.land(e.anchor);let u=this.look,d=et(e.distance*e.gap/r,Oo,Go),p=d/u.distance;u.distance=d,u.x=e.anchor.x+(u.x-e.anchor.x)*p,u.z=e.anchor.z+(u.z-e.anchor.z)*p;let g=Gt(e.angle0*180/Math.PI,o*180/Math.PI),v=Math.abs(g)<7?0:g-Math.sign(g)*7,m=e.heading-v,f=Gt(u.heading,m)*Tt,x=Math.cos(f),_=Math.sin(f),y=u.x-e.anchor.x,b=u.z-e.anchor.z;u.x=e.anchor.x+y*x-b*_,u.z=e.anchor.z+y*_+b*x,u.heading=m,this.settleLook(),this.pull(a,s,e.anchor)}up(e,t=!1){let i=this.pointers.get(e.pointerId);if(!i)return;if(this.pointers.delete(e.pointerId),this.spent){this.spent=this.pointers.size>0;return}let r=performance.now(),o=Math.hypot(i.x-i.x0,i.y-i.y0)<8&&r-i.t0<420;if(this.pointers.size){this.regrab(),this.drift.x=this.drift.z=0;return}this.moving=!0,(t||r-this.lastDrag>70)&&(this.drift.x=this.drift.z=0,this.spin.heading=this.spin.tilt=0,this.lookSpeed.heading=this.lookSpeed.pitch=0);let s=this.look.distance*3.2,a=Math.hypot(this.drift.x,this.drift.z);if(a>s&&(this.drift.x*=s/a,this.drift.z*=s/a),this.reduced&&(this.drift.x=this.drift.z=this.spin.heading=this.spin.tilt=this.lookSpeed.heading=this.lookSpeed.pitch=0),this.grab=null,this.twist=null,!(t||!o||this.right||this.leading)){if(this.drift.x=this.drift.z=0,this.mode!=="walk"&&r-this.lastTap.t<320&&Math.hypot(i.x-this.lastTap.x,i.y-this.lastTap.y)<34){this.lastTap.t=0,this.zoomBy(.45,this.thingUnder(i.x,i.y),{x:i.x,y:i.y});return}this.lastTap={t:r,x:i.x,y:i.y},this.on.tap(i.x,i.y)}}turnBy(e,t=0){this.move&&this.stop(),this.left.heading+=e,e&&(this.bend=0,this.turned=!0),this.left.tilt+=t,this.moving=!0}wheel(e){e.preventDefault();let t=e.deltaMode===1?16:e.deltaMode===2?400:1,i=et(e.deltaX*t,-240,240),r=et(e.deltaY*t,-240,240),o=performance.now(),s=this.sweep;this.move&&this.on.grab(),(!s||o-s.t>180||Math.hypot(e.clientX-s.x,e.clientY-s.y)>24)&&(s=this.sweep={t:o,x:e.clientX,y:e.clientY,sx:0,sy:0,kind:"",anchor:null});let a=Math.exp(-(o-s.t)/90);if(s.t=o,s.sx=s.sx*a+Math.abs(i),s.sy=s.sy*a+Math.abs(r),s.kind!=="spent"){if(e.ctrlKey?s.kind="zoom":s.kind?s.kind==="zoom"&&s.sx>s.sy*2.5?s.kind="turn":s.kind==="turn"&&s.sy>s.sx*2.5&&(s.kind="zoom"):s.kind=s.sx+s.sy<3?"":s.sx>s.sy?"turn":"zoom",this.on.moved(),this.moving=!0,e.altKey&&!e.ctrlKey)return this.turnBy(0,-r*.12);if(e.shiftKey&&!e.ctrlKey)return this.turnBy(-(Math.abs(i)>Math.abs(r)?i:r)*.2);if(s.kind==="turn")return this.turnBy(-i*.2);if(s.kind==="zoom"){if(this.mode==="walk"){if(this.landed&&Math.hypot(this.walk.x-this.landed.x,this.walk.z-this.landed.z)>2.5&&(this.landed=null),(e.ctrlKey||this.landed)&&r>0){(this.pinched+=r)>24&&this.on.rise();return}this.pinched=0;let l=this.walk.heading*Tt,c=et(-r*.02,-2.4,2.4);this.move&&this.stop(),this.walks?this.paces(c,!1):this.step(this.walk.x+Math.sin(l)*c,this.walk.z-Math.cos(l)*c);return}s.anchor??=this.thingUnder(e.clientX,e.clientY),this.zoomBy(Math.exp(r*(e.ctrlKey?.0105:.0021)),s.anchor,{x:s.x,y:s.y})}}}gesture(e,t){if(t.preventDefault(),this.pointers.size)return;if(this.mode==="walk")return void(e==="gesturechange"&&!this.blend&&t.scale<.75&&this.on.rise());if(e==="gesturestart"){this.move&&this.on.grab(),this.stop();let g=this.look;this.pinch={distance:g.distance,heading:g.heading,anchor:this.thingUnder(t.clientX,t.clientY)??new P(g.x,this.world.groundAt(g.x,g.z),g.z),x:t.clientX,y:t.clientY}}let i=this.pinch,r=this.look;if(!i)return;e==="gestureend"&&(this.pinch=null),t.scale>1.06&&i.distance/t.scale<ua&&this.land(i.anchor);let o=et(i.distance/Math.max(.05,t.scale),Oo,Go),s=o/r.distance,a=Math.abs(t.rotation)<6?0:t.rotation-Math.sign(t.rotation)*6,l=i.heading-a,c=Gt(r.heading,l)*Tt,h=Math.cos(c),u=Math.sin(c),d=(r.x-i.anchor.x)*s,p=(r.z-i.anchor.z)*s;r.distance=o,r.x=i.anchor.x+d*h-p*u,r.z=i.anchor.z+d*u+p*h,r.heading=l,this.settleLook(),this.pull(i.x,i.y,i.anchor),this.moving=!0,this.on.moved()}dispose(){this.stop();for(let e of this.off)e()}};var _p=["a","b","x","y","lb","rb","","","back","start","","look","up","down","left","right"];function yp(n,e){let t=Math.hypot(n,e);if(!(t>.16))return[0,0];let i=Math.min(1,(t-.16)/(.96-.16))**1.7/t;return[n*i,e*i]}var da=class{on;raf=0;held=new Set;fast=!1;busy=!1;met=!1;constructor(e){this.on=e,addEventListener("gamepadconnected",this.wake),document.addEventListener("visibilitychange",this.wake),this.wake()}wake=()=>{!this.raf&&!document.hidden&&this.find()&&(this.raf=requestAnimationFrame(this.read))};find(){let e=[...navigator.getGamepads?.()??[]].filter(t=>t?.connected&&t.axes.length>=2);return e.find(t=>t.mapping==="standard")??e[0]??null}read=()=>{this.raf=0;let e=document.hidden?null:this.find();if(!e)return this.rest();let t=e.mapping==="standard",i=h=>e.buttons[h]?.value??0,[r,o]=yp(e.axes[0],e.axes[1]),[s,a]=t?yp(e.axes[2]??0,e.axes[3]??0):[0,0],l=t?i(7)-i(6):0;this.met||(this.met=!0,this.on.press("here"));for(let h=0;h<Math.min(16,e.buttons.length);h++){let u=e.buttons[h].pressed;u&&!this.held.has(h)?(this.held.add(h),h===10?this.fast=!this.fast:_p[h]&&(t||h<4)&&this.on.press(_p[h])):u||this.held.delete(h)}!r&&!o&&(this.fast=!1);let c=!!(r||o||s||a||Math.abs(l)>.06);c?this.on.sticks({x:r,y:o,turn:s,tilt:a,zoom:Math.abs(l)>.06?l:0,run:this.fast||l>.4?1:0}):this.busy&&this.on.sticks(null),c&&!this.busy&&this.on.press("move"),this.busy=c,this.raf=requestAnimationFrame(this.read)};rest(){this.busy&&this.on.sticks(null),this.busy=this.met=this.fast=!1,this.held.clear()}dispose(){cancelAnimationFrame(this.raf),removeEventListener("gamepadconnected",this.wake),document.removeEventListener("visibilitychange",this.wake),this.rest()}};var bp=`uniform mat4 uUnproject;
in vec2 vAt;
out vec4 color;
float puff(vec2 p) {
float a = texture(uSurfaces, vec3(p, 8.0)).r, b = texture(uSurfaces, vec3(p * 2.7 + 0.3, 8.0)).r;
return a * 0.68 + b * 0.32;
}
void main() {
vec4 q = uUnproject * vec4(vAt, 0.5, 1.0);
vec3 d = normalize(q.xyz / q.w - uEye), c = skyColor(d, 1.0);
if (d.y > 0.015) {
vec2 p = d.xz / (d.y + 0.16) * 0.11;
float w = puff(p + 0.13), lit = puff(p + 0.13 + uSun.xz * 0.012);
float k = smoothstep(0.50, 0.74, w) * smoothstep(0.02, 0.20, d.y) * 0.78;
vec3 cloud = mix(uHorizon * 0.95, uSunColor * 0.38 + uHorizon * 0.45, clamp(0.55 + (w - lit) * 5.0, 0.0, 1.0));
c = mix(c, cloud, k);
}
color = vec4(finish(c, uEye + d), 1.0);
}
`;var Mp=`in vec2 vQ;
out vec4 color;
void main() {
float d = length(vQ), f = fwidth(d) * 1.2 + 1e-4;
float disc = 1.0 - smoothstep(1.0 - f, 1.0, d), core = 1.0 - smoothstep(0.80 - f, 0.80, d), shade = smoothstep(1.4, 0.85, d) * 0.40;
vec2 q = vec2(abs(vQ.x), vQ.y);
vec2 tip = vec2(0.0, 0.56), corner = vec2(0.40, -0.42), notch = vec2(0.0, -0.20), a = corner - tip, b = notch - corner;
float outer = (a.x * (q.y - tip.y) - a.y * (q.x - tip.x)) / length(a), inner = (b.x * (q.y - corner.y) - b.y * (q.x - corner.x)) / length(b);
float arrow = 1.0 - smoothstep(-f, f, max(outer, inner));
vec3 c = mix(vec3(1.0), vec3(0.310, 0.170, 0.560), core);
c = mix(c, vec3(1.0), arrow * core);
color = vec4(mix(vec3(0.03, 0.0, 0.06), c, disc), max(disc, shade));
}
`;var wp=`
uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;
uniform vec4 uAt;
uniform float uSize;
in vec3 aPos;
out vec2 vQ;
void main() {
vQ = aPos.xy * 1.4;
float c = cos(uAt.w), s = sin(uAt.w);
vec2 p = vQ * uSize;
vec3 w = uAt.xyz + vec3(p.x * c + p.y * s, 0.15, p.x * s - p.y * c);
gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0);
}
`;var Sp=`uniform float uGhost;
uniform float uProgress;
uniform float uLength;
in vec3 vPos;
in float vAcross;
in float vAlong;
in float vWide;
in float vStair;
out vec4 color;
vec2 mark(float least, float want) {
float level = max(0.0, log2(want / least)), n = floor(level), gap = least * exp2(n), i = floor(vAlong / gap + 0.5);
float odd = abs(mod(i, 2.0) - 1.0) < 0.5 ? 1.0 : 0.0;
return vec2(vAlong - i * gap, 1.0 - odd * smoothstep(0.35, 0.75, level - n));
}
void main() {
float a = abs(vAcross), f = fwidth(vAcross) + 1e-4;
if (uGhost > 0.5) {
vec2 m = mark(2.0, vWide * 3.2);
float d = length(vec2(vAcross * vWide, m.x)) / (vWide * 0.62), w = length(vec2(dFdx(vAcross), dFdy(vAcross))) / 0.62, k = (1.0 - smoothstep(1.0 - w * 1.5, 1.0, d)) * m.y;
color = vec4(vec3(0.66, 0.52, 0.92), k * 0.50);
return;
}
float edge = 1.0 - smoothstep(1.0 - f * 1.5, 1.0, a), core = 1.0 - smoothstep(0.70 - f, 0.70 + f, a);
vec3 purple = mix(vec3(0.360, 0.205, 0.640), vec3(0.440, 0.270, 0.760), 1.0 - a);
vec2 m = mark(6.0, vWide * 8.0);
float arrow = m.y * (1.0 - smoothstep(0.16, 0.24, abs(m.x + a * vWide * 0.55) / vWide)) * (1.0 - smoothstep(0.42, 0.50, a));
vec3 c = mix(vec3(1.0), purple, core);
c = mix(c, vec3(1.0), arrow * 0.92 * core * (1.0 - vStair));
vec2 b = mark(0.9, vWide * 0.75);
float half_ = max(0.12 * vWide, 0.2), soft = fwidth(vAlong) + 1e-4;
c = mix(c, vec3(1.0), core * step(0.5, vStair) * b.y * (1.0 - smoothstep(half_ - soft, half_ + soft, abs(b.x))) * 0.85);
c = mix(c, c * 0.62 + 0.30, step(vAlong, uProgress - 1.0) * core * 0.55);
color = vec4(c, edge * 0.97);
}
`;var Ep=`uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;
uniform float uGhost;
uniform vec3 uEye;
in vec3 aPos;
in vec3 aSide;
in float aStair;
out vec3 vPos;
out float vAcross;
out float vAlong;
out float vWide;
out float vStair;
void main() {
float away = distance(uEye, aPos);
float wide = clamp(away * 0.0068, 0.75, 14.0);
vec3 p = aPos + vec3(aSide.x, 0.0, aSide.y) * wide;
p.y += 0.14 + away * 0.0022;
vPos = p;
vAcross = dot(aSide.xy, aSide.xy) > 0.0 ? (gl_VertexID % 2 == 0 ? -1.0 : 1.0) : 0.0;
vAlong = aSide.z;
vWide = wide;
vStair = aStair;
gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}
`;var qg=new URL(import.meta.url).search||"?v=0",Fl=(n,e)=>new URL(n+qg,e);Dl();var wa=class{worker=null;waiting=new Map;next=1;base;bytes=0;traffic={bytes:0,ms:0};constructor(e){this.base=e;try{this.worker=new Worker(Fl("worker.js",e),{type:"module"}),this.worker.onmessage=t=>{let i=this.waiting.get(t.data.id);this.waiting.delete(t.data.id),this.bytes=t.data.bytes??this.bytes,this.traffic=t.data.traffic??this.traffic,t.data.error?i?.fail(new Error(t.data.error)):i?.done(t.data.result)},this.worker.onerror=()=>this.fallBack()}catch{this.worker=null}}fallBack(){this.worker?.terminate(),this.worker=null;let e=[...this.waiting.values()];this.waiting.clear();for(let t of e)this.here(t.job).then(t.done,t.fail)}async here(e){let{run:t}=await Promise.resolve().then(()=>(Vl(),Zp));return t(e)}ask(e,t,i,r,o,s,a){let l={id:this.next++,what:e,url:Fl(`model/${t}`,this.base).href,body:o,tile:i,cell:r,sharp:s};return a?.addEventListener("abort",()=>this.waiting.has(l.id)&&this.worker?.postMessage({cancel:l.id}),{once:!0}),this.worker?new Promise((c,h)=>{this.waiting.set(l.id,{job:l,done:c,fail:h}),this.worker.postMessage(l,o?[o]:[])}):this.here(l)}campus=async(e,t)=>this.ask("campus","campus.bin",0,e,await t);ground=()=>this.ask("ground","ground.bin",0,0);marks=()=>this.ask("marks","marks.bin",0,0);tile=async(e,t,i,r)=>{let o=await this.ask("tile",`t/${e%13}_${Math.floor(e/13)}.bin`,e,t,void 0,i,r);return Object.setPrototypeOf(o.terrain,kn.prototype),o};near=(e,t)=>this.ask("near",`n/${e%13}_${Math.floor(e/13)}.bin`,e,0,void 0,void 0,t);fine=(e,t)=>this.ask("fine",`f/${e%13}_${Math.floor(e/13)}.bin`,e,0,void 0,void 0,t);keep=(e,t)=>this.ask("keep",`f/${e%13}_${Math.floor(e/13)}.bin`,e,0,void 0,void 0,t);destroy(){this.worker?.terminate(),this.waiting.clear()}};var Hl=`in vec3 vPos;
in vec2 vUv;
flat in vec4 vPanel;
out vec4 color;
float cover(float x, float h, float f) { return clamp((min(x + f * 0.5, h) - max(x - f * 0.5, -h)) / f, 0.0, 1.0); }
float bars(float x, float every, float h, float f) {
float near = cover((fract(x / every + 0.5) - 0.5) * every, h, f);
return mix(near, min(1.0, 2.0 * h / every), smoothstep(0.35, 0.9, f / every));
}
float spear(float x, float y, float size, vec2 f) {
y *= 0.24 / size;
float w = y < 0.055 ? 0.021 : y < 0.085 ? 0.008 : y < 0.125 ? mix(0.010, 0.029, (y - 0.085) / 0.04) : y < 0.135 ? 0.013 : mix(0.014, 0.0, (y - 0.135) / 0.105);
return cover(x, max(w, 0.0), f.x) * step(0.0, y) * step(y, 0.24);
}
float rail(float x, float half_, float look) {
if (look > 6.5) return 1.9 + 0.325 * (1.0 + cos(3.14159265 * clamp((half_ - x - 0.1) / 1.35, 0.0, 1.0)));
float u = min(1.0, abs(x) / half_);
return look < 5.5 ? 1.91 + 0.36 * (1.0 + cos(3.14159265 * min(1.0, u / 0.82))) : 1.8 + 0.3 * (1.0 - u * u);
}
float speck(vec2 p) {
vec2 i = floor(p), k = fract(p);
k *= k * (3.0 - 2.0 * k);
return mix(mix(hash1(i), hash1(i + vec2(1.0, 0.0)), k.x), mix(hash1(i + vec2(0.0, 1.0)), hash1(i + 1.0), k.x), k.y);
}
float water(float x, float y, float half_, float tall, float seed, float px) {
float t = clamp(y / tall, 0.0, 1.0), u = abs(x) / half_, fine = smoothstep(0.06, 0.02, px);
float streak = mix(0.55, speck(vec2(x * 26.0 + seed, y * 3.2 - seed)), fine), drops = mix(0.45, speck(vec2(x * 34.0 - seed, y * 21.0 + seed)), fine), wave = speck(vec2(seed, y * 2.4 + seed)) - 0.5;
float rope = smoothstep(1.0, 0.25, abs(x / half_ + wave * 0.16 * t) / mix(0.17, 0.30, smoothstep(0.1, 0.8, t)));
rope *= mix(1.0, smoothstep(0.30, 0.62, drops), smoothstep(0.45, 1.0, t)) * (1.0 - smoothstep(0.90, 1.0, t + 0.10 * streak));
float veil = smoothstep(1.0, 0.35, u / max(0.02, sqrt(1.0 - t) * (0.62 + 0.38 * (1.0 - t)))) * smoothstep(0.42, 0.85, 0.55 * streak + 0.45 * drops) * (0.75 - 0.35 * t);
return clamp(max(rope * 0.9, veil) + 0.35 * smoothstep(0.10, 0.0, t) * smoothstep(1.0, 0.2, u), 0.0, 0.92);
}
void main() {
vec3 toEye = normalize(uEye - vPos), along = vec3(cos(vPanel.w), 0.0, sin(vPanel.w)), face = vec3(-along.z, 0.0, along.x);
if (dot(face, toEye) < 0.0) face = -face;
vec2 f = max(fwidth(vUv), vec2(1e-4));
float turn = min(6.0, abs(dot(toEye, along)) / max(abs(dot(toEye, face)), 0.02));
float a, gold = 0.0, tall = vPanel.y;
if (vPanel.z > 7.5 && vPanel.z < 8.95) {
#ifdef CAST
discard;
#endif
a = water(vUv.x, vUv.y, vPanel.x, tall, fract(vPanel.z) * 97.0, max(f.x, f.y));
if (a < 0.02) discard;
Skin w = Skin(vec3(0.80, 0.86, 0.88), normalize(vec3(face.x * 0.4, 1.0, face.z * 0.4)), 1.0, 0.2, 0.4, 0.0, vec3(0.0));
color = vec4(finish(shade(w, vPos, w.normal, toEye), vPos), a * uMarks);
return;
}
if (vPanel.z > 8.95) {
float every = tall / 10.0, up = (fract(vUv.y / every + 0.5) - 0.5) * every;
a = cover(up, 0.0035, f.y) * step(every * 0.5, vUv.y) * step(vUv.y, tall - every * 0.5);
} else if (vPanel.z < 0.5) {
float neck = tall - 0.10, point = smoothstep(0.0, 0.10, tall - vUv.y), wide = 0.009 * (1.0 + turn);
a = bars(vUv.x, 0.115, vUv.y > neck ? mix(0.002, 0.016, point) : min(wide, 0.05), f.x);
a = max(a, cover(vUv.y - 0.14, 0.016, f.y));
a = max(a, cover(vUv.y - neck + 0.09, 0.016, f.y));
a = max(a, bars(vUv.x + 1.3, 2.6, 0.026 * (1.0 + 0.6 * turn), f.x) * step(vUv.y, tall - 0.02));
} else if (vPanel.z > 4.5) {
bool bell = vPanel.z < 5.5 || vPanel.z > 6.5;
float half_ = vPanel.x, every = 2.0 * half_ / floor(2.0 * half_ / 0.151 + 0.5), band = bell ? 0.155 : 0.16, x = vUv.x + half_, y = vUv.y, fr = max(f.x, f.y);
float bay = floor(x / every), bar = (floor(x / every + 0.5) * every), dx = x - bar, mid = (bay + 0.5) * every, ex = x - mid, wide = min(0.0135 * (1.0 + 0.7 * turn), 0.05);
float top = rail(bar - half_, half_, vPanel.z), far = smoothstep(0.35, 0.9, f.x / every), ring = min(every * 0.5 - 0.016, band * 0.5 - 0.021);
a = bars(x, every, wide, f.x) * step(y, top + (bell ? 0.045 : 0.0));
a = max(a, bars(x + every * 0.5, every, wide, f.x) * step(y, 0.75));
a = max(a, mix(cover(length(vec2(ex * (1.0 + 0.25 * turn), y - rail(mid - half_, half_, vPanel.z) + band * 0.5)) - ring, 0.008, fr), 0.0, smoothstep(0.03, 0.08, fr)));
a = max(a, mix(cover(length(vec2((fract(x / every * 2.0) - 0.5) * every * 0.5, y - 0.11)) - min(every * 0.25 - 0.012, 0.04), 0.006, fr), 0.0, smoothstep(0.02, 0.05, fr)));
gold = max(bell ? spear(dx, y - top - 0.04, 0.175, f) : 0.0, spear(ex, y - 0.74, 0.175, f));
gold = mix(gold, 0.14 * max(bell ? step(0.0, y - top - 0.04) * step(y, top + 0.215) : 0.0, step(0.74, y) * step(y, 0.915)), far);
if (abs(vUv.x) > half_ - 0.03) gold = 0.0;
a = max(a, gold);
} else if (vPanel.z > 3.5) {
float half_ = vPanel.x, every = 0.13, x = (fract(vUv.x / every + 0.5) - 0.5) * every, ex = (fract(vUv.x / every) - 0.5) * every, fr = max(f.x, f.y), low = tall - 0.34, high = tall - 0.21, wide = min(0.009 * (1.0 + turn), 0.05);
float part = 2.0 * half_ / max(1.0, floor(half_ / 0.95 + 0.5)), far = smoothstep(0.35, 0.9, f.x / every);
a = bars(vUv.x, every, wide, f.x) * step(vUv.y, tall - 0.2);
a = max(a, max(cover(vUv.y - low, 0.013, f.y), cover(vUv.y - high, 0.013, f.y)));
a = max(a, mix(cover(length(vec2(ex * (1.0 + 0.25 * turn), vUv.y - (low + high) * 0.5)) - 0.045, 0.006, fr), 0.0, smoothstep(0.02, 0.06, fr)));
a = max(a, bars(vUv.x + half_, part, 0.025 * (1.0 + 0.6 * turn), f.x) * step(vUv.y, tall - 0.16));
gold = mix(spear(x, vUv.y - tall + 0.2, 0.2, f), 0.13 * step(tall - 0.2, vUv.y), far);
a = max(a, gold);
} else if (vPanel.z > 2.5) {
float top = tall - 0.07, wide = min(0.008 * (1.0 + turn), 0.05), half_ = vPanel.x, every = 2.0 * half_ / max(1.0, floor(half_ / 1.2 + 0.5));
a = bars(vUv.x, 0.115, wide, f.x) * step(vUv.y, top);
a = max(a, cover(vUv.y - top, 0.019, f.y));
a = max(a, cover(vUv.y - top + 0.15, 0.015, f.y));
a = max(a, cover(vUv.y - 0.09, 0.015, f.y));
a = max(a, bars(vUv.x + half_, every, 0.025 * (1.0 + 0.6 * turn), f.x));
} else if (vPanel.z > 1.5) {
float half_ = vPanel.x, pitch = 2.0 * half_ / max(1.0, floor(2.0 * half_ / 0.172 + 0.5));
float ring = pitch * 0.5 - 0.011, mid = tall - 0.13, wide = 0.008 * (1.0 + turn), up = vUv.y - mid, x = (fract((vUv.x + half_) / pitch) - 0.5) * pitch;
float r = length(vec2(x * (1.0 + 0.25 * turn), up)), fr = max(f.x, f.y);
float rings = mix(cover(r - ring, 0.009, fr), 0.32 * step(abs(up), ring), smoothstep(0.04, 0.10, fr));
a = bars(vUv.x + half_, pitch * (2.0 / 3.0), min(wide, 0.05), f.x) * step(vUv.y, mid - 0.08);
a = max(a, rings);
a = max(a, cover(vUv.y - tall + 0.02, 0.022, f.y));
a = max(a, cover(vUv.y - mid + 0.09, 0.013, f.y));
a = max(a, cover(vUv.y - 0.07, 0.013, f.y));
a = max(a, bars(vUv.x + half_, 2.0 * half_, 0.024 * (1.0 + 0.6 * turn), f.x));
} else {
a = 0.20 + 0.05 * turn;
a = max(a, cover(vUv.y - tall + 0.03, 0.025, f.y));
a = max(a, bars(vUv.x + 1.3, 2.6, 0.030, f.x));
}
#ifdef CAST
if (a < fract(dot(floor(gl_FragCoord.xy), vec2(0.7548777, 0.5698403)))) discard;
color = vec4(1.0);
#else
if (a < 0.004) discard;
Skin s = Skin(mix(vec3(0.010, 0.010, 0.011), vec3(0.50, 0.33, 0.10), clamp(gold / max(a, 0.001), 0.0, 1.0)), face, 1.0, 0.25, 0.0, 0.0, vec3(0.0));
color = vec4(finish(shade(s, vPos, face, toEye), vPos), a * uMarks);
#endif
}
`;var Wl=`
uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;
uniform vec3 uEye;
in vec2 aCorner;
in vec3 iA;
in vec3 iB;
in vec2 iLook;
out vec3 vPos;
out vec2 vUv;
flat out vec4 vPanel;
void main() {
vec2 along = iB.xz - iA.xz;
float len = max(length(along), 0.01);
vPos = mix(iA, iB, aCorner.x) + vec3(0.0, aCorner.y * iLook.x, 0.0);
vUv = vec2((aCorner.x - 0.5) * len, aCorner.y * iLook.x);
vPanel = vec4(len * 0.5, iLook.x, iLook.y, atan(along.y, along.x));
if (iLook.y > 7.5 && iLook.y < 8.5) {
vec2 eye = uEye.xz - iA.xz, side = normalize(vec2(-eye.y, eye.x) + vec2(1e-5, 0.0));
vPos = iA + vec3(side.x * vUv.x, aCorner.y * iLook.x, side.y * vUv.x);
vPanel.z += 0.9 * fract(iA.x * 0.37 + iA.z * 0.73);
vPanel.w = atan(side.y, side.x);
}
gl_Position = projectionMatrix * viewMatrix * vec4(vPos, 1.0);
}
`;var Jp=`in vec3 vPos;
in float vStrong;
flat in vec3 vColor;
out vec4 color;
void main() {
vec3 up = vec3(0.0, 1.0, 0.0);
Skin s = Skin(toLinear(vColor) * (0.9 + 0.15 * texture(uSurfaces, vec3(vPos.xz * 0.7, 8.0)).r), up, 1.0, 0.0, 0.0, 0.0, vec3(0.0));
color = vec4(finish(shade(s, vPos, up, normalize(uEye - vPos)), vPos), vStrong * 0.92 * uMarks);
}
`;var $p=`uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;
uniform vec3 uEye;
uniform float uPixel;
uniform vec2 uReach;
in vec2 aCorner;
in vec3 iA;
in vec3 iB;
in vec2 iC;
out vec3 vPos;
out float vStrong;
flat out vec3 vColor;
void main() {
vec3 p = mix(iA, iB, aCorner.x);
vec2 d = normalize(iB.xz - iA.xz);
float away = distance(uEye, p), real = abs(iC.x) * 0.5, reach = iC.x < 0.0 ? uReach.y : uReach.x;
float half_ = max(real, away * uPixel * 0.62);
vStrong = real / half_ * smoothstep(reach * 0.86, reach * 0.62, away);
p.xz += vec2(-d.y, d.x) * aCorner.y * half_ + d * (aCorner.x * 2.0 - 1.0) * min(real, 0.06);
vPos = p;
vColor = vec3(floor(iC.y / 65536.0), mod(floor(iC.y / 256.0), 256.0), mod(iC.y, 256.0)) / 255.0;
vec3 q = mix(p, uEye, (0.05 + away * 0.004) / max(away, 0.1));
gl_Position = projectionMatrix * viewMatrix * vec4(q, 1.0);
}
`;function Qp(n){let e=new vi,t=new Fo(n.ends,6);e.setAttribute("aCorner",new ye(new Float32Array([0,0,1,0,1,1,0,1]),2)),e.setIndex([0,1,2,0,2,3]),e.setAttribute("iA",new Tn(t,3,0)),e.setAttribute("iB",new Tn(t,3,3)),e.setAttribute("iLook",new jt(n.look,2)),e.instanceCount=n.look.length/2;let i=wt(Wl,Hl,{},{side:ct}),r=wt(Wl,`#define CAST
${Hl}`,{},{side:ct});i.transparent=!0,i.depthWrite=!1,r.polygonOffset=!0,r.polygonOffsetFactor=1.6,r.polygonOffsetUnits=3;let o=new je(e,i),s=new je(e,r);o.renderOrder=6;for(let a of[o,s])a.matrixAutoUpdate=!1,a.frustumCulled=!1;return{mesh:o,cast:s}}var Sa=class{mesh;all;reach;at=new P(NaN,0,0);pixel={value:.001};g=new vi;a;b;c;constructor(e,t){this.all=e,this.reach=t.rich?420:170;let i=e.look.length/2,r=s=>new jt(new Float32Array(i*s),s).setUsage(Ao);this.g.setAttribute("aCorner",new ye(new Float32Array([0,-1,1,-1,1,1,0,1]),2)),this.g.setIndex([0,2,1,0,3,2]),this.g.setAttribute("iA",this.a=r(3)),this.g.setAttribute("iB",this.b=r(3)),this.g.setAttribute("iC",this.c=r(2));let o=wt($p,Jp,{uPixel:this.pixel,uReach:{value:new pe(this.reach,Math.sqrt(17e5))}});o.transparent=!0,o.depthWrite=!1,this.mesh=new je(this.g,o),this.mesh.frustumCulled=!1,this.mesh.renderOrder=5}follow(e,t,i){if(this.pixel.value=2*Math.tan(t.fov*Math.PI/360)/Math.max(1,i),this.at.distanceTo(e)<this.reach*.12)return;this.at.copy(e);let{ends:r,look:o,fields:s}=this.all,a=o.length/2,l=this.reach**2,c=0;for(let h=0;h<a;h++){let u=r[h*6],d=r[h*6+1],p=r[h*6+2];(u-e.x)**2+(d-e.y)**2+(p-e.z)**2>(h<s?17e5:l)||(this.a.setXYZ(c,u,d,p),this.b.setXYZ(c,r[h*6+3],r[h*6+4],r[h*6+5]),this.c.setXY(c++,o[h*2]*(h<s?-1:1),o[h*2+1]))}this.g.instanceCount=c,this.mesh.visible=c>0;for(let h of[this.a,this.b,this.c])h.clearUpdateRanges(),h.addUpdateRange(0,c*h.itemSize),h.needsUpdate=!0}};var pv=`
.pins{position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:1}
.pin{position:absolute;left:0;top:0;display:flex;align-items:center;gap:6px;min-height:28px;max-width:12rem;padding:0;border:0;background:none;color:#232127;font:600 .8125rem/1.2 Poppins,system-ui,sans-serif;text-align:left;pointer-events:auto;cursor:pointer;opacity:0;visibility:hidden;transition:opacity .3s,visibility .3s;will-change:transform;-webkit-tap-highlight-color:transparent;touch-action:none}
.pin::before{content:"";position:absolute;inset:-8px -6px}
.pin.on{opacity:1;visibility:visible}
.pin i{box-sizing:border-box;flex:none;width:11px;height:11px;border-radius:50%;background:#45434b;border:2px solid #fff;box-shadow:0 1px 3px rgba(20,18,26,.4)}
/* a thin edge and a soft glow keep a name readable on brick, grass and roofs without an outline one can see */
.pin span{paint-order:stroke;-webkit-text-stroke:2.25px rgba(255,255,255,.92);text-shadow:0 0 2px #fff,0 0 5px #fff,0 0 9px rgba(255,255,255,.75);overflow-wrap:break-word}
.pin.back{flex-direction:row-reverse;text-align:right}
/* purple is for what the visitor chose */
.pin.up i,.pin[data-kind=end] i,.pin[data-kind=stop] i{width:20px;height:20px;border-width:3px;background:#4f2c7e}
.pin.up span,.pin[data-kind=end] span,.pin[data-kind=start] span{font-size:1rem}
.pin[data-kind=start] i{width:16px;height:16px;border-width:4px;background:#fff;border-color:#4f2c7e}
.pin:focus-visible{outline:3px solid #4f2c7e;outline-offset:3px;border-radius:8px;background:#fff}
.pin-me{position:absolute;left:0;top:0;width:20px;height:20px;border-radius:50%;background:#1a6fd4;border:4px solid #fff;box-shadow:0 1px 5px rgba(0,0,0,.45);margin:-10px;pointer-events:none}
@media (max-width:600px){.pin{max-width:9.5rem}}
@media (prefers-reduced-motion:reduce){.pin{transition:none}}
`,em=[1e9,1e9,330,190,110,60],mv=[1e9,90,70,45,30,20],gv=12,tm=[14,9],im=[.045,.03],Ea=class{box=document.createElement("div");tags=new Map;up=null;me=null;meEl=document.createElement("div");pick;cover={top:0,right:0,bottom:0,left:0};constructor(e,t,i){this.pick=t,document.fonts?.ready.then(()=>{this.measure(this.tags.values()),i()}),this.box.className="pins";let r=document.createElement("style");r.textContent=pv,this.meEl.className="pin-me",this.meEl.hidden=!0,this.box.append(r,this.meEl),e.append(this.box)}get=e=>this.tags.get(e)?.pin;setCover(e){this.cover=e}set(e){let t=new Set(e.map(r=>r.id));for(let[r,o]of this.tags)t.has(r)||(o.el.remove(),this.tags.delete(r));let i=[];for(let r of e){let o=this.tags.get(r.id);if(o&&o.pin.label===r.label&&o.pin.kind===r.kind){o.pin=r;continue}o?.el.remove();let s=document.createElement("button");s.type="button",s.className="pin",s.dataset.kind=r.kind,s.tabIndex=-1;let a=document.createElement("i"),l=document.createElement("span");l.textContent=r.label,s.append(a,l),s.setAttribute("aria-label",r.label),s.addEventListener("click",h=>h.detail||this.pick(r.id)),this.box.append(s);let c={pin:r,el:s,w:0,h:0,r:0,shown:!1,back:!1};this.tags.set(r.id,c),i.push(c)}this.measure(i),this.up&&this.highlight(this.up)}measure(e){for(let t of e)t.w=t.el.offsetWidth,t.h=t.el.offsetHeight,t.r=t.el.firstChild.offsetWidth/2}highlight(e){let t=this.tags.get(this.up??""),i=this.tags.get(e??"");t?.el.classList.remove("up"),this.up=e,i?.el.classList.add("up"),this.measure([t,i].filter(r=>!!r))}setMe(e){this.me=e,this.meEl.hidden=!e}place(e,t,i,r,o,s){let a=new P,l=this.cover,c=[...l.boxes??[]],h=[...this.tags.values()].map(x=>({t:x,d:Math.hypot(x.pin.x-o.x,x.pin.z-o.z)})).sort((x,_)=>(x.t.pin.id===this.up?-1:0)-(_.t.pin.id===this.up?-1:0)||x.t.pin.priority-_.t.pin.priority||x.d*(x.t.shown?.75:1)-_.d*(_.t.shown?.75:1)),u=Math.max(0,o.y-r(o.x,o.z)),d=Math.round(Qd(t,i)*(1-.45*Math.min(1,Math.max(0,u-150)/400))),p=this.tags.size<60,g=p?0:Math.min(700,Math.max(0,u-150)),v=tm[0]+g*im[0],m=tm[1]+g*im[1],f=0;for(let{t:x,d:_}of h){a.set(x.pin.x,r(x.pin.x,x.pin.z)+2,x.pin.z).project(e);let y=(a.x*.5+.5)*t,b=(.5-a.y*.5)*i,A=x.pin.priority===0||x.pin.id===this.up,T=a.z<1&&(A||u<em[Math.min(5,x.pin.priority)])&&y>l.left-8&&y<t-l.right+8&&b>l.top&&b<i-l.bottom+8&&(A||p&&x.pin.priority===1||f<d),L=!A&&!(p&&x.pin.priority===1);if(T&&L&&ep(x.pin.kind)?T=!!s&&_<gv&&Math.abs(a.x)<.4:T&&L&&!s&&(T=Math.hypot(_,u)<em[Math.min(5,x.pin.priority)]*2),T&&s&&!A&&(T=_<mv[Math.min(5,x.pin.priority)]&&s(x.pin.x,x.pin.z)),T){let S=F=>F?[y+x.r-x.w,b-x.h/2,y+x.r,b+x.h/2]:[y-x.r,b-x.h/2,y+x.w-x.r,b+x.h/2],w=(F,D=[F[0]-v,F[1]-m,F[2]+v,F[3]+m])=>F[0]>l.left+4&&F[2]<t-4&&!c.some(k=>D[0]<k[2]&&D[2]>k[0]&&D[1]<k[3]&&D[3]>k[1]),C=[x.back&&x.shown,!(x.back&&x.shown)].find(F=>w(S(F)));if(T=A||C!==void 0,T){let F=k=>(Math.max(0,l.left-k[0])+Math.max(0,k[2]-t))*x.h+c.reduce((G,N)=>G+Math.max(0,Math.min(k[2],N[2])-Math.max(k[0],N[0]))*Math.max(0,Math.min(k[3],N[3])-Math.max(k[1],N[1])),0),D=C??F(S(!0))<F(S(!1));D!==x.back&&x.el.classList.toggle("back",x.back=D),c.push(S(D)),A||f++,x.el.style.transform=`translate(${(D?y+x.r-x.w:y-x.r).toFixed(1)}px,${(b-x.h/2).toFixed(1)}px)`}}T!==x.shown&&(x.shown=T,x.el.classList.toggle("on",T))}this.me&&(a.set(this.me.x,r(this.me.x,this.me.z)+.5,this.me.z).project(e),this.meEl.style.transform=`translate(${((a.x*.5+.5)*t).toFixed(1)}px,${((.5-a.y*.5)*i).toFixed(1)}px)`,this.meEl.style.visibility=a.z<1?"visible":"hidden")}under(e,t){let i=document.elementFromPoint(e,t)?.closest(".pin");return(i&&[...this.tags.values()].find(r=>r.el===i)?.pin.id)??null}dispose(){this.box.remove()}};var vv=`uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;
in vec3 aPos;
in vec2 aUv;
out vec3 vPos;
out vec2 vUv;
void main() { vPos = aPos; vUv = aUv; gl_Position = projectionMatrix * viewMatrix * vec4(aPos, 1.0); }`,xv=`uniform sampler2D uText;
uniform vec3 uFace;
uniform vec3 uInk;
uniform float uShow;
in vec3 vPos;
in vec2 vUv;
out vec4 color;
void main() {
  float a = texture(uText, vUv).a * uShow;
  if (a < 0.02) discard;
  Skin s = Skin(uInk, uFace, 0.9, 0.0, 0.0, 0.0, uInk * uNight * 0.4);
  color = vec4(finish(shade(s, vPos, uFace, normalize(uEye - vPos)), vPos), a);
}`;function _v(n,e,t,i,r){let o=[0];for(let p=1;p<e.length;p++)o.push(o[p-1]+Math.hypot(e[p][0]-e[p-1][0],e[p][1]-e[p-1][1]));let s=o[o.length-1],a=Math.min(r,s*.95),l=i*a/r,c=40,h=[],u=[],d=[];for(let p=0,g=0;p<=c;p++){let v=(s-a)/2+a*p/c;for(;g<o.length-2&&o[g+1]<v;)g++;let m=(v-o[g])/(o[g+1]-o[g]||1),f=e[g][0]+(e[g+1][0]-e[g][0])*m,x=e[g][1]+(e[g+1][1]-e[g][1])*m;h.push(f,t-l/2,x,f,t+l/2,x),u.push(p/c,0,p/c,1),p&&d.push(p*2-2,p*2,p*2+1,p*2-2,p*2+1,p*2-1)}n.setAttribute("aPos",new ye(new Float32Array(h),3)),n.setAttribute("aUv",new ye(new Float32Array(u),2)),n.setIndex(d)}function yv(n,[e,t,i],[r,o],s,a,l){let h=[],u=[],d=[];for(let p=0;p<=24;p++){let g=l/s*(p/24-.5);for(let v of[0,1]){let m=s+(v-.5)*a,f=m*Math.sin(g);h.push(e+r*f,t-s+m*Math.cos(g),i+o*f),u.push(p/24,v)}p&&d.push(p*2-2,p*2,p*2+1,p*2-2,p*2+1,p*2-1)}n.setAttribute("aPos",new ye(new Float32Array(h),3)),n.setAttribute("aUv",new ye(new Float32Array(u),2)),n.setIndex(d)}var Aa=class{group=new Si;tiles=new Map;gl;constructor(e){this.gl=e,document.fonts.load("600 72px Bitter")}set(e,t){for(let i of this.tiles.get(e)??[]){this.group.remove(i),i.geometry.dispose();let r=i.material;r.uniforms.uText.value.dispose(),r.dispose()}this.tiles.delete(e),t&&this.tiles.set(e,t.map(i=>this.make(i)))}show(e,t){for(let i of this.tiles.get(e)??[])i.material.uniforms.uShow.value=t}lay(e){let t=e.lines??[{text:e.text,size:e.size,y:0,caps:e.caps}],i=Math.max(...t.map(c=>c.size)),r=(e.lines?34:46)/i,o=document.createElement("canvas"),s=o.getContext("2d"),a=e.wide??1,l=e.lines?a:i*1.7;o.width=Math.min(2048,Math.ceil(a*r)),o.height=Math.ceil(l*r),s.fillStyle="#fff",s.textBaseline="alphabetic";for(let c of t){let h=c.size/.7*r,u=(x,_,y)=>{for(let b of c.text.split(" "))[...b].forEach((A,T)=>{s.font=`600 ${c.caps&&T?h*(e.lines?.8:.9):h}px Bitter, Georgia, serif`,_&&s.fillText(A,x,(l/2-c.y+c.size*(c.caps?.42:.5))*r),x+=s.measureText(A).width+y}),x+=h*.28;return x-h*.28-y},d=u(0,!1,0),p=c.text.replaceAll(" ","").length-1,g=c.size>i*.8,v=o.width*.985,m=g?Math.min(1,v*(e.lines?.97:.86)/d):1,f=g?(v/m-d)/Math.max(1,p):h*.08;s.setTransform(m,0,0,1,0,0),u((o.width/m-u(0,!1,f))/2,!0,f)}return{c:o,tall:l,wide:a}}make(e){let t=e.wide?this.lay(e):null,i=t?.c??document.createElement("canvas"),r=i.getContext("2d"),o=72,s=`600 ${o}px Bitter, Georgia, serif`,a=`${Math.round((e.spacing??.12)*o*.7)}px`;if(!t){r.font=s,r.letterSpacing=a;let L=Math.ceil(r.measureText(e.text).width)+16;i.width=Math.min(2048,L),i.height=96,r.font=s,r.letterSpacing=a,r.textBaseline="middle",r.fillStyle="#fff",r.fillText(e.text,8,50,i.width-16)}let l=new Uo(i);l.minFilter=It,l.magFilter=pt,l.anisotropy=Math.min(8,this.gl.capabilities.getMaxAnisotropy());let c=t?.tall??e.size/.7*(96/o),h=t?.wide??c*i.width/96,u=e.face*Math.PI/180,d=Math.cos(u)*h*.5,p=-Math.sin(u)*h*.5,g=Math.sin(u),v=Math.cos(u),[m,f,x]=[e.at[0]+g*.03,e.at[1],e.at[2]+v*.03],_=new it;_.setAttribute("aPos",new ye(new Float32Array([m-d,f-c/2,x-p,m+d,f-c/2,x+p,m+d,f+c/2,x+p,m-d,f+c/2,x-p]),3)),_.setAttribute("aUv",new ye(new Float32Array([0,0,1,0,1,1,0,1]),2)),_.setIndex([0,1,2,0,2,3]),e.path?_v(_,e.path,e.at[1],c,h):e.bow&&yv(_,[m,f,x],[Math.cos(u),-Math.sin(u)],e.bow,c,h);let y=parseInt(e.color.slice(1),16),b=[y>>16&255,y>>8&255,y&255].map(L=>(L/255)**2.2),A=wt(vv,xv,{uText:{value:l},uFace:{value:[g,0,v]},uInk:{value:b},uShow:{value:0}});A.transparent=!0,A.depthWrite=!1,A.polygonOffset=!0,A.polygonOffsetFactor=-1,A.polygonOffsetUnits=-2;let T=new je(_,A);return T.frustumCulled=!1,T.renderOrder=7,this.group.add(T),T}dispose(){for(let e of[...this.tiles.keys()])this.set(e,null)}};var Xl=`uniform int uPass;
uniform sampler2DArray uTreeColor;
uniform sampler2DArray uTreeLean;
uniform vec2 uClear;
in vec3 vPos;
in vec4 vAt1;
in vec4 vAt2;
flat in vec4 vCell;
uniform float uGrid;
flat in vec2 vKind;
flat in float vTurn;
flat in float vFade;
flat in vec3 vMid;
out vec4 color;
void main() {
vec2 much = uPass == 3 ? step(0.5, vCell.zw) : smoothstep(0.2, 0.8, vCell.zw), pick = step(1.0 - much, vec2(hash1(gl_FragCoord.xy + vKind.y * 61.0), hash1(gl_FragCoord.yx + 17.0 + vKind.y * 43.0)));
vec2 at = pick.y < 0.5 ? (pick.x < 0.5 ? vAt1.xy : vAt1.zw) : (pick.x < 0.5 ? vAt2.xy : vAt2.zw), dx = dFdx(vAt1.xy) * 0.5 / uGrid, dy = dFdy(vAt1.xy) * 0.5 / uGrid;
if (max(abs(at.x), abs(at.y)) > 1.0) discard;
vec3 pic = vec3((vCell.xy + pick + at * 0.5 + 0.5) / uGrid, floor(mod(vKind.x, 8.0) + 0.5));
vec4 t = textureGrad(uTreeColor, pic, dx, dy);
float need = uPass == 3 ? 0.35 : mix(0.5, 0.28, clamp(max(length(dx), length(dy)) * 200.0, 0.0, 1.0));
if (t.a < need) discard;
if (uPass == 3) { color = vec4(1.0); return; }
#ifndef PICTURE
if (vFade < 0.999 && vFade <= 1.0 - hash1(gl_FragCoord.xy + vKind.y * 97.0)) discard;
t.rgb /= max(t.a, 0.01);
if (distance(uEye, vPos) < uClear.x + uClear.y * hash1(gl_FragCoord.xy + 31.0)) discard;
vec4 l = textureGrad(uTreeLean, pic, dx, dy) / max(t.a, 0.01);
vec3 n = normalize(l.xyz * 2.0 - 1.0), toEye = normalize(uEye - vPos);
float c = cos(vTurn), s_ = sin(vTurn);
n.xz = mat2(c, -s_, s_, c) * n.xz;
Skin s = Skin(vec3(0.0), n, mix(0.26, 1.0, l.a * l.a), 0.0, 0.0, 0.55 * l.a * t.b, vec3(0.0));
vec3 leaf = leafColor(vKind.x, vKind.y, t.r * 0.72 + t.g * 0.28);
s.color = mix(vec3(0.110, 0.086, 0.066), leaf, clamp(t.b, 0.0, 1.0));
vec3 p = vPos + uSun * min(length(vPos - vMid) + 1.5, 5.0) * 0.8;
color = vec4(finish(shade(s, p, normalize(mix(n, uSun, 0.6)), toEye), vPos), 1.0);
#endif
}
`;var ql=`
uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;
uniform vec3 uEyeTree;
uniform vec3 uFrom;
uniform vec2 uSwap;
uniform float uGrid;
uniform float uSpreads[6];
in vec2 aCorner;
in vec4 iA;
in vec4 iB;
out vec3 vPos;
out vec4 vAt1;
out vec4 vAt2;
flat out vec4 vCell;
flat out vec2 vKind;
flat out float vTurn;
flat out float vFade;
flat out vec3 vMid;
vec2 toGrid(vec3 d) {
d.y = max(d.y, 0.0);
vec2 p = d.xz / (abs(d.x) + abs(d.y) + abs(d.z));
return vec2(p.x + p.y, p.x - p.y);
}
vec3 fromGrid(vec2 e) {
vec2 t = vec2(e.x + e.y, e.x - e.y) * 0.5;
return normalize(vec3(t.x, 1.0 - abs(t.x) - abs(t.y), t.y));
}
void main() {
int k = int(mod(iB.z, 8.0) + 0.5);
float spread = uSpreads[k], away = distance(uEyeTree, iA.xyz);
vec3 scale = vec3(iB.x / spread, iA.w, iB.x / spread), mid = iA.xyz + vec3(0.0, iA.w * 0.5, 0.0);
vec3 d = dot(uFrom, uFrom) > 0.0 ? uFrom : normalize(uEyeTree - mid);
float c = cos(iB.y), s = sin(iB.y);
mat2 back = mat2(c, s, -s, c);
vec3 local = d;
local.xz = back * local.xz;
vec2 g = clamp(toGrid(local) * 0.5 + 0.5, 0.0, 1.0) * (uGrid - 1.0), cell = min(floor(g), uGrid - 2.0);
vCell = vec4(cell, g - cell);
local.y = max(local.y, 0.0);
local = normalize(local);
vec3 r = normalize(cross(vec3(0.0, 1.0, 0.0001), local)), u = cross(local, r);
vec3 p = (r * aCorner.x + u * aCorner.y) * 0.58;
vec2 at[4];
for (int i = 0; i < 4; i++) {
vec3 f = fromGrid((cell + vec2(i & 1, i >> 1)) / (uGrid - 1.0) * 2.0 - 1.0), a = normalize(cross(vec3(0.0, 1.0, 0.0001), f));
at[i] = vec2(dot(p, a), dot(p, cross(f, a))) / 0.58;
}
vAt1 = vec4(at[0], at[1]);
vAt2 = vec4(at[2], at[3]);
p *= scale;
p.xz = mat2(c, -s, s, c) * p.xz;
vMid = mid;
vPos = mid + p;
vKind = vec2(iB.z, iB.w);
vTurn = iB.y;
bool shadow = dot(uFrom, uFrom) > 0.0;
vFade = shadow ? step(uSwap.x, away) : smoothstep(uSwap.x, uSwap.y, away);
gl_Position = projectionMatrix * viewMatrix * vec4(vPos, 1.0);
if (vFade <= 0.0) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
}
`;var On=`
uniform float uFall;
vec3 leafColor(float kind, float chance, float tone) {
bool ours = kind > 7.5;
if (kind > 15.5) return (kind > 31.5 ? mix(vec3(0.235, 0.028, 0.030), vec3(0.300, 0.042, 0.040), chance) : mix(vec3(0.092, 0.050, 0.034), vec3(0.128, 0.066, 0.042), chance)) * (0.42 + 1.12 * tone);
int k = int(mod(kind, 8.0) + 0.5);
vec3 c;
if (k == 2) c = mix(vec3(0.028, 0.058, 0.022), vec3(0.050, 0.086, 0.030), chance);
else if (k == 3) c = mix(vec3(0.026, 0.056, 0.020), vec3(0.045, 0.078, 0.026), chance);
else if (k == 4) c = mix(vec3(0.030, 0.066, 0.026), vec3(0.042, 0.082, 0.030), chance);
else if (k == 5) {
vec3 fall = mix(vec3(0.30, 0.145, 0.032), vec3(0.20, 0.080, 0.028), chance);
c = mix(mix(vec3(0.070, 0.122, 0.026), vec3(0.092, 0.146, 0.032), chance), fall, uFall);
}
else {
vec3 spring = mix(vec3(0.058, 0.116, 0.026), vec3(0.106, 0.166, 0.038), chance);
if (k == 1 && ours && chance > 0.82) spring = chance > 0.88 ? vec3(0.60, 0.34, 0.42) : vec3(0.70, 0.66, 0.60);
vec3 fall = chance < 0.30 ? vec3(0.36, 0.13, 0.025) : chance < 0.52 ? vec3(0.42, 0.24, 0.035) : chance < 0.70 ? vec3(0.25, 0.050, 0.025) : mix(vec3(0.16, 0.13, 0.035), vec3(0.32, 0.19, 0.04), fract(chance * 7.0));
c = mix(spring, fall, uFall);
}
return c * (0.42 + 1.12 * tone);
}
`;var Ta=`uniform int uPass;
uniform vec2 uClear;
in vec3 vPos;
in vec3 vNor;
in vec3 vUv;
in float vDeep;
flat in vec2 vKind;
flat in float vFade;
out vec4 color;
void main() {
vec4 t = vUv.z > 0.5 ? texture(uSurfaces, vec3(vUv.xy, vUv.z > 1.5 ? 11.0 : 10.0)) : vec4(1.0);
if (vUv.z > 0.5 && t.b < 0.42) discard;
if (uPass == 3) { color = vec4(1.0); return; }
vec3 n = normalize(vNor);
if (uPass == 2) { color = vec4(n * 0.5 + 0.5, vDeep); return; }
if (uPass == 1) { color = vec4(vUv.z > 0.5 ? t.r : 0.5, vUv.z > 0.5 ? t.g : 0.0, vUv.z > 0.5 ? 1.0 : 0.0, 1.0); return; }
#ifndef PICTURE
if (vUv.z > 0.5 && distance(uEye, vPos) < uClear.x + uClear.y * fract(t.g * 5.0)) discard;
if (vFade < 0.999 && vFade < hash1(gl_FragCoord.xy + vKind.y * 97.0)) discard;
vec3 toEye = normalize(uEye - vPos);
Skin s = Skin(vec3(0.0), n, 1.0, 0.0, 0.0, 0.0, vec3(0.0));
if (vUv.z > 0.5) {
s.color = leafColor(vKind.x, vKind.y, t.r * 0.72 + t.g * 0.28);
s.color *= mix(vec3(0.92, 0.97, 1.0), vec3(1.14, 1.05, 0.88), t.g * vDeep);
s.normal = normalize(n + (vec3(t.g, t.r, fract(t.g * 7.0)) - 0.5) * 1.0);
s.shine = 0.10 * vDeep;
s.open = mix(0.22, 1.0, vDeep * vDeep);
s.through = 0.55 * vDeep;
} else {
float bark = texture(uSurfaces, vec3(vUv.xy * vec2(1.0, 0.35), 8.0)).g;
s.color = (mod(vKind.x, 8.0) > 4.5 ? vec3(0.112, 0.100, 0.088) : vec3(0.125, 0.098, 0.074)) * (0.55 + 0.8 * bark);
s.open = 0.55;
}
color = vec4(finish(shade(s, vPos, vUv.z > 0.5 ? normalize(mix(n, uSun, 0.55)) : n, toEye), vPos), 1.0);
#endif
}
`;var Ra=`
uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;
uniform vec3 uEyeTree;
uniform vec2 uSwap;
in vec3 aPos;
in vec3 aNor;
in vec3 aUv;
in float aDeep;
in vec4 iA;
in vec4 iB;
out vec3 vPos;
out vec3 vNor;
out vec3 vUv;
out float vDeep;
flat out vec2 vKind;
flat out float vFade;
uniform float uSpread;
void main() {
float c = cos(iB.y), s = sin(iB.y);
vec3 p = aPos * vec3(iB.x / uSpread, iA.w, iB.x / uSpread);
if (aUv.z > 0.5 && mod(iB.z, 8.0) < 1.5 && iA.w > 5.5 && p.y < 2.9) p.y = mix(2.9, p.y, 0.3);
p.xz = mat2(c, -s, s, c) * p.xz;
vNor = aNor;
vNor.xz = mat2(c, -s, s, c) * vNor.xz;
vPos = p + iA.xyz;
vUv = aUv;
vDeep = aDeep;
vKind = vec2(iB.z, iB.w);
vFade = 1.0 - smoothstep(uSwap.x, uSwap.y, distance(uEyeTree, iA.xyz));
gl_Position = projectionMatrix * viewMatrix * vec4(vPos, 1.0);
}
`;var Gn=6,lr=6,Vn=[.3,.42,.2,.34,.14,.44];function Av(n){let e=n;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function rm(n,e){let t=Av(n*101+7),i=[],r=[],o=[],s=[],a=[],l=Vn[n],c=(F,D,k,G,N,H)=>(i.push(F.x,F.y,F.z),r.push(D.x,D.y,D.z),o.push(k,G,N),s.push(H),i.length/3-1),h=(F,D,k,G,N)=>{let H=D.clone().sub(F).normalize(),O=new P(1,.01,.02).cross(H).normalize(),J=H.clone().cross(O),Q=i.length/3;for(let oe=0;oe<=N;oe++){let me=oe/N*Math.PI*2,Ie=O.clone().multiplyScalar(Math.cos(me)).addScaledVector(J,Math.sin(me));c(F.clone().addScaledVector(Ie,k),Ie,oe/N,F.y*4,0,.5),c(D.clone().addScaledVector(Ie,G),Ie,oe/N,D.y*4,0,.5)}for(let oe=0;oe<N;oe++){let me=Q+oe*2;a.push(me,me+2,me+1,me+1,me+2,me+3)}},u=n===5,d=n<2||u,p=u?{low:.2,mid:.58}:n===0?{low:.24,mid:.6}:n===1?{low:.24,mid:.6}:n===2?{low:.2,mid:.42}:n===3?{low:.05,mid:.42}:{low:.03,mid:.36},g=new P(0,p.mid,0),v=e>.6?7:5,m=n===0?.017:.014,f=F=>{let D=Math.min(1,Math.max(0,(F-p.low)/(1-p.low)));return n===0?Math.pow(Math.sin(Math.PI*Math.pow(D*.96+.02,.78)),.62):u?Math.pow(Math.sin(Math.PI*Math.pow(D*.95+.03,.8)),.5):n===1?Math.pow(Math.sin(Math.PI*Math.pow(D*.96+.02,.85)),.55):n===2?Math.pow(1-D,.72)*Math.min(1,.35+D*5):n===3?Math.pow(1-D,.55)*Math.min(1,.6+D*3):Math.pow(1-D,.42)*Math.min(1,.7+D*4)};if(u){let D=(N,H,O)=>new P(Math.cos(N)*l*H,O,Math.sin(N)*l*H),k=new P(.006,.17,.004),G=N=>{N.y=Math.min(N.y,.8);let H=Math.hypot(N.x,N.z),O=Math.max(0,f(N.y)*l-.09);return H>O?N.set(N.x*O/H,N.y,N.z*O/H):N};h(new P(0,-.01,0),new P(0,.035,0),.024*1.9,.024*1.12,v+1),h(new P(0,.035,0),k,.024*1.12,.024*.98,v+1);for(let N=0;N<5;N++){let H=N*1.62+t()*.5,O=N===4,J=k.clone().setY(.135+.02*(N%3)),Q=O?new P(.012,.46,-.01):D(H,.3+.08*t(),.36+.07*t()),oe=G(O?new P(-.02,.8,.015):D(H+.2*(t()-.5),.6+.12*t(),.63+.12*t()));h(J,Q,.024*.7,.024*.46,v),h(Q,oe,.024*.46,.024*.12,4);for(let me=0;me<(e>.6?3:1);me++){let Ie=H+(me%2?-1:1)*(.5+.35*t()),Ze=Q.clone().lerp(oe,.12+.24*me);h(Ze,G(D(Ie,.66+.24*t(),Ze.y+.08+.12*t())),.024*.26,.024*.06,4)}}}else h(new P(0,0,0),new P(.004,p.low+.08,.002),m*1.25,m*.85,v),h(new P(.004,p.low+.08,.002),new P(0,n>1?.95:.74,0),m*.85,m*.2,v);if(n<2)for(let F=0;F<(e>.6?9:5);F++){let D=F*2.4+t(),k=p.low+.04+.34*t(),G=l*(.5+.35*t());h(new P(0,k,0),new P(Math.cos(D)*G,k+.14+.16*t(),Math.sin(D)*G),m*.5,m*.12,4)}let x=Math.round([620,420,460,420,260,1150][n]*e),_=[.074,.096,.068,.078,.048,.06][n]/Math.sqrt(e)**1.05,y=n===2||n===4?2:1,b=[],A=[17,13,26,18,14,34][n];for(let F=0;F<A;F++){let D=(F+.5)/A,k=F*2.39996+t()*.9;if(d){let G=p.low+(1-p.low)*(.14+.72*Math.pow(D,.9)),N=l*(u?.24+.15*t():.36+.2*t())*(1.05-.35*D),H=Math.max(0,f(G)*l-N*.72)*(.55+.45*Math.sqrt(t()));b.push({c:new P(Math.cos(k)*H,Math.min(G,1-N*.85),Math.sin(k)*H),r:N})}else{let G=p.low+(1-p.low)*Math.pow(D,1.15)*.93,N=f(G)*l,H=Math.max(l*.2,N*(n===2?.52:.6));b.push({c:new P(Math.cos(k)*N*.55,G,Math.sin(k)*N*.55),r:H})}}let T=b.map(F=>F.r*F.r),L=T.reduce((F,D)=>F+D,0),S=[];b.forEach((F,D)=>{for(let k=0;k<Math.max(3,Math.round(x*T[D]/L));k++)S.push(D)});let w=Math.max(...b.map(F=>F.c.y+F.r));for(let F of S){let D=b[F],k=t()*1.7-.7,G=t()*Math.PI*2,N=Math.sqrt(Math.max(0,1-k*k)),H=new P(N*Math.cos(G),k,N*Math.sin(G)),O=.62+.38*t(),J=D.c.clone().add(new P(H.x*D.r*O,H.y*D.r*O*(d?.78:.55)/1,H.z*D.r*O)),Q=new P(J.x/l,(J.y-g.y)/(1-p.low)*1.4,J.z/l).normalize(),oe=H.clone().multiplyScalar(.62).addScaledVector(Q,.5).add(new P(0,.18,0)).normalize(),me=oe.clone().add(new P(t()-.5,t()-.5,t()-.5).multiplyScalar(1.3)).normalize(),Ie=new P(t()-.5,t()-.5,t()-.5).cross(me).normalize(),Ze=me.clone().cross(Ie),Ve=_*(.75+.5*t()),K=(J.y-p.low)/(w-p.low),j=Math.min(1,Math.max(0,(.3+.45*(H.y*.5+.5)+.32*K)*(.55+.45*O)*1.12)),ee=[];for(let[Me,fe]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let Ye=J.clone().addScaledVector(Ie,Me*Ve).addScaledVector(Ze,fe*Ve),Pt=oe.clone().addScaledVector(Ie,Me*.3).addScaledVector(Ze,fe*.3).normalize();ee.push(c(Ye,Pt,Me*.5+.5,fe*.5+.5,y,j))}a.push(ee[0],ee[1],ee[2],ee[0],ee[2],ee[3])}let C=new it;return C.setAttribute("aPos",new ye(new Float32Array(i),3)),C.setAttribute("aNor",new ye(new Float32Array(r),3)),C.setAttribute("aUv",new ye(new Float32Array(o),3)),C.setAttribute("aDeep",new ye(new Float32Array(s),1)),C.setIndex(a),C}function nm(n,e){let t=new vi;t.index=n.index;for(let[i,r]of Object.entries(n.attributes))t.setAttribute(i,r);return t.setAttribute("iA",new jt(new Float32Array(e*4),4)),t.setAttribute("iB",new jt(new Float32Array(e*4),4)),t.instanceCount=0,t}var om=260,Ca=class{parts=[];shade=[];casting=()=>{};triangles=0;color;lean;close=[];data=new Float32Array(0);eye={value:new P};swap={value:new pe};last=new P(NaN,0,0);reach;perCell=new Map;gl;q;constructor(e,t){this.gl=e,this.q=t,this.reach=t.treeReach,this.swap.value.set(t.treeReach*.82,t.treeReach);let i=t.treePixels*lr,r={depthBuffer:!0,minFilter:It,magFilter:pt,anisotropy:1};this.color=new gr(i,i,Gn,r),this.lean=new gr(i,i,Gn,r)}plant(e,t){let i=this.q;this.data=e;let r=e.length/8;for(let m=0;m<r;m++){let f=Yo(e[m*8],e[m*8+2]),x=this.perCell.get(f);x?x.push(m):this.perCell.set(f,[m])}let o=i.rich,s=new vi,a=new Float32Array(r*4),l=new Float32Array(r*4);for(let m=0;m<r;m++)a.set(e.subarray(m*8,m*8+4),m*4),l.set(e.subarray(m*8+4,m*8+8),m*4);s.setAttribute("aCorner",new ye(new Float32Array([-1,-1,1,-1,1,1,-1,1]),2)),s.setIndex([0,1,2,0,2,3]),s.setAttribute("iA",new jt(a,4)),s.setAttribute("iB",new jt(l,4));let c=r;if(!i.rich){c=t;for(let m=t;m<r;m+=2,c++)for(let f=0;f<4;f++)a[c*4+f]=a[m*4+f],l[c*4+f]=l[m*4+f]*(f?1:1.35)}s.instanceCount=c;let h={uEyeTree:this.eye,uSwap:this.swap,uGrid:{value:lr},uSpreads:{value:Vn},uTreeColor:{value:this.color.texture},uTreeLean:{value:this.lean.texture},uFrom:{value:new P},uPass:{value:0}},u=new je(s,wt(ql,Xl,h,{side:ct,parts:[On],smoothAlpha:!1})),d=new vi,p=new jt(new Float32Array(t*4),4),g=new jt(new Float32Array(t*4),4);d.setAttribute("aCorner",s.getAttribute("aCorner")),d.setIndex(s.index),d.setAttribute("iA",p),d.setAttribute("iB",g),this.casting=(m,f)=>{let x=0,_=y=>{for(let b=0;b<4;b++)p.array[x*4+b]=e[y*8+b],g.array[x*4+b]=e[y*8+4+b];x++};if(m){let y=Re.uSun.value,b=f*1.45,A=Math.min(220,32/Math.max(.12,y.y)),T=m.x-b+Math.min(0,y.x*A),L=m.x+b+Math.max(0,y.x*A),S=m.z-b+Math.min(0,y.z*A),w=m.z+b+Math.max(0,y.z*A),C=Yo(T,S),F=Yo(L,w);for(let D=Math.floor(C/1e3);D<=Math.floor(F/1e3);D++)for(let k=C%1e3;k<=F%1e3;k++)for(let G of this.perCell.get(D*1e3+k)??[])G<t&&x<t&&_(G)}else for(let y=0;y<t;y++)_(y);d.instanceCount=x,p.clearUpdateRanges(),g.clearUpdateRanges(),p.addUpdateRange(0,x*4),g.addUpdateRange(0,x*4),p.needsUpdate=g.needsUpdate=!0};let v=new je(d,wt(ql,Xl,{...h,uSwap:o?this.swap:{value:new pe},uFrom:Re.uSun,uPass:{value:3}},{side:ct,parts:[On],picture:!0}));u.frustumCulled=v.frustumCulled=!1,u.renderOrder=3,this.parts.push(u),v.layers.set(1),this.shade.push(v),this.triangles=c*2;for(let m=0;m<Gn;m++){let f=nm(rm(m,i.rich?1:.42),om),x=new je(f,wt(Ra,Ta,{uEyeTree:this.eye,uSwap:this.swap,uSpread:{value:Vn[m]},uPass:{value:0}},{side:ct,parts:[On]}));x.frustumCulled=!1,x.visible=!1,x.renderOrder=1;let _=new je(f,wt(Ra,Ta,{uEyeTree:this.eye,uSwap:this.swap,uSpread:{value:Vn[m]},uPass:{value:3}},{side:ct,parts:[On],picture:!0}));_.frustumCulled=!1,_.visible=!1,this.close.push({mesh:x,cast:_,g:f}),this.parts.push(x),_.layers.set(2),o&&this.shade.push(_)}}async bake(e){let t=new li,i=new gi(-.58,.58,.58,-.58,.01,4),r=this.gl,o=r.getRenderTarget(),s=this.color.width/lr,a=r.getClearAlpha();r.setClearAlpha(0);for(let l of[this.color,this.lean]){let c=l===this.color?1:2;for(let h=0;h<Gn;h++){let u=nm(rm(h,1),1),d={...Re,uEyeTree:{value:new P},uSwap:{value:new pe(1e6,2e6)},uSpread:{value:Vn[h]},uPass:{value:c}};u.getAttribute("iA").setXYZW(0,0,0,0,1),u.getAttribute("iB").setXYZW(0,Vn[h],0,h,.5),u.instanceCount=1;let p=new ci({glslVersion:ni,vertexShader:`precision highp float;
precision highp int;
${Ra}`,fragmentShader:`#define PICTURE
${oa}
${On}
${Ta}`,uniforms:d,side:ct,blending:Bt}),g=new je(u,p);g.frustumCulled=!1,t.add(g),l.texture.generateMipmaps=!1,l.scissorTest=!0;for(let v=0;v<lr;v++)for(let m=0;m<lr;m++){let f=m/(lr-1)*2-1,x=v/(lr-1)*2-1,_=(f+x)*.5,y=(f-x)*.5,b=new P(_,1-Math.abs(_)-Math.abs(y),y).normalize(),A=new P(0,1,1e-4).cross(b).normalize(),T=b.clone().cross(A);i.matrixAutoUpdate=!1,i.matrix.copy(new Ke().makeBasis(A,T,b)).setPosition(b.x*2,.5+b.y*2,b.z*2),i.updateMatrixWorld(!0),l.viewport.set(m*s,v*s,s,s),l.scissor.set(m*s,v*s,s,s),l.texture.generateMipmaps=h===Gn-1&&m===lr-1&&v===lr-1,r.setRenderTarget(l,h),r.clear(!0,!0,!1),r.render(t,i)}r.setRenderTarget(o),t.remove(g),u.dispose(),p.dispose(),await e()}l.scissorTest=!1}r.setClearAlpha(a)}far(e){e!==this.reach&&(this.reach=e,this.last.set(NaN,0,0))}follow(e,t){if(this.eye.value.copy(e),this.last.distanceTo(e)<this.reach*.06)return;this.last.copy(e);let i=new Array(Gn).fill(0),r=this.reach*1.08,o=Yo(e.x-r,e.z-r),s=Yo(e.x+r,e.z+r),a=[];for(let c=Math.floor(o/1e3);c<=Math.floor(s/1e3);c++)for(let h=o%1e3;h<=s%1e3;h++)for(let u of this.perCell.get(c*1e3+h)??[]){let d=Math.hypot(this.data[u*8]-e.x,this.data[u*8+1]-e.y,this.data[u*8+2]-e.z);d<r&&a.push([d,u])}a.sort((c,h)=>c[0]-h[0]);let l=this.reach;for(let[c,h]of a){let u=this.data[h*8+6]%8,d=i[u];if(d>=om){l=Math.min(l,c);continue}i[u]++;let p=this.data[h*8],g=this.data[h*8+2];this.close[u].g.getAttribute("iA").setXYZW(d,p,Math.min(this.data[h*8+1]+.6,t(p,g)-.12),g,this.data[h*8+3]),this.close[u].g.getAttribute("iB").set(this.data.subarray(h*8+4,h*8+8),d*4)}this.swap.value.set(l*.82,l),this.close.forEach(({mesh:c,cast:h,g:u},d)=>{c.visible=h.visible=i[d]>0,u.instanceCount=i[d],u.getAttribute("iA").needsUpdate=u.getAttribute("iB").needsUpdate=!0})}dispose(){this.color.dispose(),this.lean.dispose();for(let e of[...this.parts,...this.shade])e.geometry.dispose(),e.material.dispose()}},Yo=(n,e)=>Math.floor((e+2e3)/32)*1e3+Math.floor((n+1400)/32);ar();Xo();var sm=`uniform float uFall;
in vec3 vPos;
in vec3 vNor;
in vec3 vUv;
flat in vec2 vSort;
in float vLow;
out vec4 color;
void main() {
bool sprig = vUv.z > 0.5;
vec4 t = sprig ? texture(uSurfaces, vec3(vUv.xy, 10.0)) : vec4(texture(uSurfaces, vec3(vPos.xz * 1.7 + vPos.y * vec2(0.9, 1.3), 6.0)).rg * 0.5, 1.0, 1.0);
if (sprig && t.b < 0.42) discard;
vec3 n = normalize(vNor), toEye = normalize(uEye - vPos);
int sort = int(vSort.x + 0.5);
vec3 leaf = sort == 0 ? mix(vec3(0.026, 0.054, 0.018), vec3(0.044, 0.078, 0.024), vSort.y) : sort == 1 ? vec3(0.046, 0.082, 0.022) : sort == 2 ? vec3(0.060, 0.095, 0.034) : sort == 3 ? vec3(0.050, 0.084, 0.036) : vec3(0.080, 0.112, 0.030);
if (sort == 1) leaf = mix(leaf, vec3(0.200, 0.042, 0.022), uFall * 0.8);
if (sort == 4) leaf = mix(leaf, vec3(0.190, 0.110, 0.030), uFall * 0.7);
vec3 skin = leaf * (0.45 + 1.15 * (t.r * 0.72 + t.g * 0.28));
float much = sort == 1 ? 0.30 * (1.0 - uFall) : sort == 2 ? 0.55 : 0.0;
if (sort >= 5) {
vec3 petal = sort == 5 ? vec3(0.13, 0.045, 0.34) : sort == 6 ? vec3(0.60, 0.085, 0.26) : sort == 7 ? vec3(0.76, 0.75, 0.69) : sort == 8 ? vec3(0.78, 0.50, 0.05) : sort == 9 ? vec3(0.50, 0.035, 0.04) : sort == 10 ? vec3(0.36, 0.22, 0.56) : sort == 11 ? vec3(0.66, 0.022, 0.23) : vec3(0.10, 0.155, 0.045);
leaf = vec3(0.050, 0.092, 0.026) * (0.45 + 1.15 * (t.r * 0.72 + t.g * 0.28));
skin = mix(leaf, petal * (0.50 + 0.65 * t.r) * (0.85 + 0.3 * vSort.y), sprig ? smoothstep(0.34, 0.42, fract(t.g * 5.0 + vUv.x * 0.3)) * smoothstep(0.12, 0.42, vLow) : 0.0);
}
if (sort >= 13) skin = (sort == 13 ? mix(vec3(0.085, 0.016, 0.030), vec3(0.130, 0.024, 0.044), vSort.y) : mix(vec3(0.170, 0.190, 0.034), vec3(0.260, 0.070, 0.028), smoothstep(0.62, 0.70, vSort.y))) * (0.45 + 1.15 * (t.r * 0.72 + t.g * 0.28));
if (sprig && much > 0.0) {
vec3 petal = sort == 1 ? (vSort.y < 0.45 ? vec3(0.66, 0.17, 0.32) : vSort.y < 0.75 ? vec3(0.74, 0.69, 0.68) : vec3(0.56, 0.08, 0.19))
: mix(vSort.y < 0.62 ? vec3(0.17, 0.06, 0.42) : vec3(0.76, 0.74, 0.71), vSort.y < 0.62 ? vec3(0.28, 0.06, 0.30) : vec3(0.68, 0.33, 0.05), uFall);
skin = mix(skin, petal * (0.55 + 0.6 * t.r), smoothstep(1.0 - much - 0.06, 1.0 - much + 0.06, fract(t.g * 5.0 + vUv.x * 0.3)) * smoothstep(0.1, 0.4, vLow));
}
Skin s = Skin(skin, sprig ? normalize(n + (vec3(t.g, t.r, fract(t.g * 7.0)) - 0.5) * 0.9) : n, (sprig ? 0.34 : 0.12) + 0.66 * smoothstep(0.0, 0.85, vLow) * (sprig ? 1.0 : 0.4), 0.0, 0.0, 0.06, vec3(0.0));
s.through = sprig ? 0.25 : 0.0;
color = vec4(finish(shade(s, vPos, n, toEye), vPos), 1.0);
}
`;var am=`
uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;
uniform vec3 uEyeBed;
uniform float uGrown;
uniform vec2 uFade;
uniform vec2 uThin;
in vec3 aPos;
in vec3 aNor;
in vec3 aOut;
in vec3 aUv;
in vec4 iA;
in vec4 iB;
out vec3 vPos;
out vec3 vNor;
out vec3 vUv;
flat out vec2 vSort;
out float vLow;
void main() {
float c = cos(iB.y), s = sin(iB.y), away = distance(iA.xyz, uEyeBed), far_ = uGrown * smoothstep(uFade.y, uFade.x, away), thin = smoothstep(uThin.x, uThin.y, away);
float a = atan(aPos.z, aPos.x), lump = 1.0 + 0.13 * sin(a * 2.0 + iB.w * 40.0) + 0.09 * sin(a * 5.0 + iB.w * 90.0);
vec3 p = aPos * vec3(iB.x * lump, iA.w * (1.0 + 0.10 * sin(a * 3.0 + iB.w * 17.0)), iB.x * lump) + aOut * (0.06 + 0.25 * min(iB.x, iA.w)) * (aUv.z > 1.5 ? 1.0 - thin : 1.0 + 0.6 * thin), n = normalize(aNor);
p.y = max(p.y, 0.0);
p.xz = vec2(p.x * c + p.z * s, p.z * c - p.x * s);
n.xz = vec2(n.x * c + n.z * s, n.z * c - n.x * s);
vPos = iA.xyz + p * far_ + vec3(0.0, -0.04, 0.0);
vNor = n;
vUv = aUv;
vSort = iB.zw;
vLow = aPos.y;
gl_Position = projectionMatrix * viewMatrix * vec4(vPos, 1.0);
}
`;var lm=`in vec3 vPos;
flat in float vTone;
out vec4 color;
void main() {
vec3 n = normalize(cross(dFdx(vPos), dFdy(vPos))), toEye = normalize(uEye - vPos);
if (dot(n, toEye) < 0.0) n = -n;
float grain = texture(uSurfaces, vec3((abs(n.y) > 0.6 ? vPos.xz : abs(n.x) > abs(n.z) ? vPos.zy : vPos.xy) * 0.9, 8.0)).r;
vec3 skin = mix(vec3(0.50, 0.40, 0.27), vec3(0.62, 0.55, 0.44), vTone) * (0.62 + 0.62 * grain);
Skin s = Skin(skin, n, 0.45 + 0.55 * smoothstep(-0.4, 0.7, n.y), 0.0, 0.0, 0.0, vec3(0.0));
color = vec4(finish(shade(s, vPos, n, toEye), vPos), 1.0);
}
`;var cm=`
uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;
uniform vec3 uEyeBed;
uniform float uGrown;
uniform vec2 uFade;
in vec3 aPos;
in vec4 iA;
out vec3 vPos;
flat out float vTone;
void main() {
float k = fract(iA.x * 7.13 + iA.z * 3.71), a = k * 6.283, c = cos(a), s = sin(a), far_ = uGrown * smoothstep(uFade.y, uFade.x, distance(iA.xyz, uEyeBed));
vec3 q = aPos, dent = sin(q.zxy * 2.6 + k * 40.0) * 0.16 + sin(q.yzx * 5.1 + k * 90.0) * 0.07;
vec3 p = q * (1.0 + dent) * vec3(1.15 + 0.35 * fract(k * 5.0), 0.62 + 0.25 * fract(k * 11.0), 0.85 + 0.2 * fract(k * 17.0));
p.y = min(p.y, 0.55 + 0.1 * fract(k * 23.0));
p.xz = vec2(p.x * c + p.z * s, p.z * c - p.x * s);
vPos = iA.xyz + (p * iA.w + vec3(0.0, iA.w * 0.12, 0.0)) * far_ - vec3(0.0, 0.05, 0.0);
vTone = fract(k * 31.0);
gl_Position = projectionMatrix * viewMatrix * vec4(vPos, 1.0);
}
`;var jl=n=>n.rich?130:n.name==="mid"?60:42,Lr=1.15,hm=new pe(36,52);function Yl(n,e,t=1,i=!1){let r=[],o=[],s=[],a=[],l=[],h=(g,v,m,f,x,_)=>(r.push(...g),o.push(...v),s.push(...m),a.push(f,x,_),r.length/3-1);for(let g=0;g<2;g++)for(let v=0;v<e;v++){let m=v/e*Math.PI*2,f=g?.62:0,x=g?.6:.7;h([Math.cos(m)*x,f,Math.sin(m)*x],[Math.cos(m),.4*g,Math.sin(m)],[0,0,0],0,0,0)}h([0,.84,0],[0,1,0],[0,0,0],0,0,0);for(let g=0;g<e;g++){let v=(g+1)%e;l.push(g,g+e,v,v,g+e,v+e,g+e,2*e,v+e)}let u=7,d=()=>(u=u*16807%2147483647)/2147483647;for(let g=0;g<n;g++){let v=g%t===0,m=1-(g+.5)/n*1.12,f=g*2.39996,x=Math.sqrt(Math.max(.02,1-m*m)),_=[x*Math.cos(f),Math.max(.12,m),x*Math.sin(f)],y=.8+.18*d(),b=[_[0]*y,Math.max(.1,m*y*.96),_[2]*y],A=Math.hypot(..._),T=_.map(O=>O/A+(d()-.5)*1.1),L=.8+.5*d(),S=d()*6.28,w=Math.hypot(...T),C=T.map(O=>O/w),F=Math.hypot(C[2],C[0])||1,D=[C[2]/F,0,-C[0]/F],k=[C[1]*D[2]-C[2]*D[1],C[2]*D[0]-C[0]*D[2],C[0]*D[1]-C[1]*D[0]],G=Math.cos(S)*L,N=Math.sin(S)*L,H=[];if(!(i&&!v)){for(let[O,J]of[[-1,-1],[1,-1],[1,1],[-1,1]])H.push(h(b,_.map(Q=>Q/A),[0,1,2].map(Q=>D[Q]*(O*G-J*N)+k[Q]*(O*N+J*G)),O*.5+.5,J*.5+.5,v?1:2));l.push(H[0],H[1],H[2],H[0],H[2],H[3])}}let p=new it;return p.setAttribute("aPos",new ye(new Float32Array(r),3)),p.setAttribute("aNor",new ye(new Float32Array(o),3)),p.setAttribute("aOut",new ye(new Float32Array(s),3)),p.setAttribute("aUv",new ye(new Float32Array(a),3)),p.setIndex(l),p}var Wi=(n,e,t)=>{let i=Math.sin(n*127.1+e*311.7+t*74.7)*43758.5453;return i-Math.floor(i)},Kl=(n,e)=>Math.floor(n/8)*1e4+Math.floor(e/8),um=(n,e)=>Wi(Math.floor(n/6.5+.3*Math.sin(e/5)),Math.floor(e/6.5+.3*Math.sin(n/5)),3),Pa=class{rocks;stones=new vi;sa;far;many;rows;plants=new Si;eye={value:new P};last=new P(NaN,0,0);room;reach;edges=null;wide=1;cell=1;keep=new Set;dug=new Set;real=new Map;sure=new Set;sown=new Map;kinds=null;constructor(e){this.reach=jl(e),this.room=e.rich?3600:e.name==="mid"?900:420;let t=wt(am,sm,{uEyeBed:this.eye,uGrown:Re.uMarks,uFade:{value:new pe(this.reach*.7,this.reach*.98)},uThin:{value:e.rich?hm:new pe(1e5,2e5)}},{side:ct});t.userData.holes=!0,this.rows=(e.rich?[Yl(52,7,3),Yl(52,7,3,!0)]:[Yl(18,5)]).map(r=>{let o=new vi,s=()=>new jt(new Float32Array(this.room*4),4).setUsage(Ao),a=s(),l=s(),c=new je(o,t);for(let[h,u]of Object.entries(r.attributes))o.setAttribute(h,u);return o.setIndex(r.index),o.setAttribute("iA",a),o.setAttribute("iB",l),o.instanceCount=0,c.frustumCulled=!1,c.renderOrder=2,this.plants.add(c),{g:o,a,b:l,mesh:c}}),this.plants.visible=!1,this.far=e.rich?240:70,this.many=e.rich?1600:260;let i=new Hs(1,e.rich?1:0);this.stones.setAttribute("aPos",i.getAttribute("position")),this.stones.setIndex(Array.from({length:i.getAttribute("position").count},(r,o)=>o)),this.stones.setAttribute("iA",this.sa=new jt(new Float32Array(this.many*4),4).setUsage(Ao)),this.stones.instanceCount=0,this.rocks=new je(this.stones,wt(cm,lm,{uEyeBed:this.eye,uGrown:Re.uMarks,uFade:{value:new pe(this.far*.75,this.far*.98)}})),this.rocks.frustumCulled=!1,this.rocks.visible=!1,this.rocks.renderOrder=2}ground(e,t){this.edges=e,this.wide=(xt-we)/t,this.cell=t,this.last.x=NaN,this.work=null}leave(e,t,i,r,o=t.length){for(let s=0;s+1<t.length;s+=2)this.keep.add(t[s]*1e4+t[s+1]),s<o&&this.dug.add(t[s]*1e4+t[s+1]);for(let s=0;s+3<i.length;s+=4){let a=Kl(i[s],i[s+1]),l=this.real.get(a);s<r*4&&this.sure.add(`${i[s]},${i[s+1]}`),l?l.push(i[s],i[s+1],i[s+2],i[s+3]):this.real.set(a,[i[s],i[s+1],i[s+2],i[s+3]])}for(let s=0;s+1<e.length;s+=2)for(let a=-2;a<=2;a++)for(let l=-2;l<=2;l++)this.keep.add(Math.round(e[s]+l)*1e4+Math.round(e[s+1]+a));this.last.x=NaN,this.work=null}sow(e){for(let t=0;t+5<e.length;t+=6){let i=Kl(e[t],e[t+1]),r=this.sown.get(i)??[];r.push(e[t],e[t+1],e[t+2],e[t+3],e[t+4],e[t+5]),this.sown.set(i,r)}this.last.x=NaN,this.work=null}at(e,t,i){let r=(e-we)/this.cell-.5,o=(t-Ce)/this.cell-.5,s=Math.floor(r),a=Math.floor(o),l=r-s,c=o-a,h=this.edges,u=(a*this.wide+s)*4+i,d=this.wide*4;return((h[u]*(1-l)+h[u+4]*l)*(1-c)+(h[u+d]*(1-l)+h[u+d+4]*l)*c-128)/Wo}work=null;from=new P(NaN,0,0);get busy(){return!!this.work}*strew(e,t,i){let r=Math.sqrt(Math.max(0,t)),o=[],s=xt-we;if(this.kinds&&t>0){for(let a=Math.max(1,Math.floor(e.z-r-Ce));a<=Math.min(Dt-Ce-2,e.z+r-Ce);a++)for(let l=Math.max(1,Math.floor(e.x-r-we));l<=Math.min(s-2,e.x+r-we);l++)if(l%128===0&&(yield),this.kinds[a*s+l]===10)for(let c=0;c<2;c++){let h=Wi(l,a,11+c),u=we+l+Wi(l,a,21+c),d=Ce+a+Wi(l,a,31+c),p=(u-e.x)**2+(d-e.z)**2;p>t||c&&h>.75||this.at(u,d,2)<.15||this.at(u,d,0)>-.3||this.at(u,d,1)>-.3||this.at(u,d,3)>-.3||o.push([p,u,i(u,d),d,c?.18+.18*h:h>.72?.5+.3*(h-.72)/.28:.3+.24*h])}}o.length>this.many&&(o.sort((a,l)=>a[0]-l[0]).length=this.many),o.forEach((a,l)=>this.sa.setXYZW(l,a[1],a[2],a[3],a[4])),this.stones.instanceCount=o.length,this.rocks.visible=o.length>0,this.sa.clearUpdateRanges(),this.sa.addUpdateRange(0,o.length*4),this.sa.needsUpdate=!0}crowded(e,t){for(let i of[-1.2,1.2])for(let r of[-1.2,1.2]){let o=this.real.get(Kl(e+i,t+r));if(o){for(let s=0;s<o.length;s+=4)if(Math.hypot(o[s]-e,o[s+1]-t)<o[s+3]+.2)return!0}}return!1}follow(e,t,i){if(this.eye.value.copy(e),!this.edges)return;let r=e.y-t(e.x,e.z),o=this.reach**2-r**2,s=this.far**2-r**2;if(this.plants.visible=o>0&&this.rows.some(l=>l.g.instanceCount>0),this.rocks.visible=s>0&&this.stones.instanceCount>0,Math.max(o,s)<=0)return void(this.work=null);if(!this.work){if(this.last.distanceTo(e)<this.reach*.05)return;this.last.copy(e),this.work=this.pick(e.clone(),o,s,t,i)}let a=performance.now()+(this.from.distanceTo(e)<this.reach*.5?1.2:8);do if(this.work.next().done)return void(this.work=null);while(performance.now()<a)}*pick(e,t,i,r,o){let s=this.reach**2-t;if(yield*this.strew(e,i,r),t<=0)return void this.from.copy(e);let a=Math.sqrt(t),l=[];for(let h=Math.floor((e.z-a)/8);h<=(e.z+a)/8;h++)for(let u=Math.floor((e.x-a)/8);u<=(e.x+a)/8;u++){u%6===0&&(yield);let d=this.real.get(u*1e4+h),p=this.sown.get(u*1e4+h);if(p)for(let g=0;g<p.length;g+=6){let v=p[g],m=p[g+1],f=(v-e.x)**2+(m-e.z)**2;f<=t&&l.push([f,v,p[g+5]||r(v,m),m,p[g+2],p[g+3],Wi(v,m,1)*6.283,5+p[g+4],Wi(v,m,5)])}if(d)for(let g=0;g<d.length;g+=4){let v=d[g],m=d[g+1],f=(v-e.x)**2+(m-e.z)**2;if(f>t)continue;let x=r(v,m),_=Wi(v,m,1),y=um(v,m);if(!this.sure.has(`${v},${m}`)&&(this.dug.has(Math.round(v)*1e4+Math.round(m))||this.at(v,m,0)>0||this.at(v,m,1)>0||this.at(v,m,3)>0||o(v,m)>x+2.6))continue;let A=d[g+2]>1.5||y<.5?0:y<.68?3:y<.84?1:4;l.push([f,v,x,m,d[g+2],d[g+3],_*6.283,A,A===1?(y-.68)/.16:_])}}for(let h=Math.floor((e.z-a)/Lr);h<=(e.z+a)/Lr;h++)for(let u=Math.floor((e.x-a)/Lr);u<=(e.x+a)/Lr;u++){u%48===0&&(yield);let d=um((u+.5)*Lr,(h+.5)*Lr),p=Wi(u,h,4);if(p>.9)continue;let g=Wi(u,h,1),v=(u+.5+(g-.5)*.55)*Lr,m=(h+.5+(Wi(u,h,2)-.5)*.55)*Lr,f=(v-e.x)**2+(m-e.z)**2;if(f>t||v<we+4||m<Ce+4||v>xt-4||m>Dt-4||this.kinds?.[Math.floor(m-Ce)*(xt-we)+Math.floor(v-we)]===10)continue;let x=this.at(v,m,2),_=x<1.1;if(x<.3||this.at(v,m,0)>-.3||this.at(v,m,1)>-1||this.at(v,m,3)>-.3||this.keep.has(Math.round(v)*1e4+Math.round(m))||this.crowded(v,m))continue;let y=r(v,m);if(o(v,m)>y+1.5&&o(v+2.4,m)>y+1.5&&o(v-2.4,m)>y+1.5&&o(v,m+2.4)>y+1.5&&o(v,m-2.4)>y+1.5)continue;let b=_?d<.45?2:0:d<.62?0:d<.8?3:4;l.push([f,v,y,m,_?.18+.12*g:.36+.26*g,_?.34+.16*p:.44+.22*p,g*6.283,b,_?Math.min(1,d/.45):g])}yield,l.length>this.room&&(l.sort((h,u)=>h[0]-u[0]).length=this.room),yield;let c=(hm.y+this.reach*.1)**2-s;this.rows.forEach((h,u)=>{let d=0;for(let p of l)this.rows.length>1&&p[0]>c!=u>0||(h.a.setXYZW(d,p[1],p[2],p[3],p[4]),h.b.setXYZW(d++,p[5],p[6],p[7],p[8]));h.g.instanceCount=d,h.mesh.visible=d>0;for(let p of[h.a,h.b])p.clearUpdateRanges(),p.addUpdateRange(0,d*4),p.needsUpdate=!0}),this.plants.visible=l.length>0,this.from.copy(e)}dispose(){for(let e of[...this.rows.map(t=>t.mesh),this.rocks])e.geometry.dispose(),e.material.dispose()}};Xo();ar();ar();var Lv=new Ke,Ko=new Float64Array(16),fm=.5;function Uv(n){let e=Lv.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse).elements;for(let t=0;t<4;t++)for(let i=0;i<4;i++)Ko[t*4+i]=e[i*4+3]+(t&1?-1:1)*e[i*4+(t>>1)]}var Ti=class n extends je{isBatchedMesh=!0;_multiDrawInstances=null;_colorsTexture=null;colorTexture=null;_multiDrawStarts;_multiDrawCounts;_multiDrawCount=0;parts;off;before=()=>{};box=null;constructor(e,t,i,r){super(e,t);let o=i.at.length/2;this.parts=i,this.off=r??new Uint8Array(o),this._multiDrawStarts=new Int32Array(o),this._multiDrawCounts=new Int32Array(o),this.onBeforeRender=(s,a,l)=>{this.before(),this.pick(l)}}one(e,t){return new n(this.geometry,t,{at:this.parts.at.slice(e*2,e*2+2),box:this.parts.box.slice(e*6,e*6+6)})}place(){let e=this.matrixWorld.elements;return this.parts.box.map((t,i)=>t*e[i%3*5]+e[12+i%3]+(i%6<3?-fm:fm))}pick(e){let t=this.box??=this.place(),{at:i}=this.parts,{off:r,_multiDrawStarts:o,_multiDrawCounts:s}=this,a=this.geometry.index.array.BYTES_PER_ELEMENT,l=0,c=-1;Uv(e);for(let h=0;h<r.length;h++){if(r[h]||!i[h*2+1])continue;let u=!1;for(let g=0;g<16&&!u;g+=4){let v=Ko[g],m=Ko[g+1],f=Ko[g+2],x=h*6;u=v*t[v>0?x+3:x]+m*t[m>0?x+4:x+1]+f*t[f>0?x+5:x+2]+Ko[g+3]<0}if(u)continue;let d=i[h*2],p=i[h*2+1];d===c?s[l-1]+=p:(o[l]=d*a,s[l++]=p),c=d+p}this._multiDrawCount=l}};Vl();Xo();var dm=`
uniform sampler2D uGroundFar;
uniform sampler2DArray uGroundNear;
uniform highp usampler2D uKind;
uniform sampler2D uKindEdge;
uniform float uKindSharp;
uniform highp usampler2D uSlabs;
uniform sampler2D uTileLayer;
uniform sampler2D uGroundFirst;
uniform float uGroundNew;
uniform vec4 uArea;
uniform float uFall;
uniform float uPlants;
in vec3 vPos;
in vec3 vNor;
in float vPart;
out vec4 color;
vec4 tex(int layer, vec2 uv) { return texture(uSurfaces, vec3(uv, float(layer))); }
vec4 edges(vec2 p, vec2 dx, vec2 dy) {
vec2 t = (p - uArea.xy) / 128.0, id = floor(t);
vec2 layer = vec2(0.0), sharp = vec2(0.0);
if (id.x >= 0.0 && id.y >= 0.0 && id.x < 13.0 && id.y < 21.0) layer = texelFetch(uTileLayer, ivec2(id), 0).rg;
float show = layer.r * 255.0 > 0.5 ? layer.g * (1.0 - smoothstep(0.6, 1.3, max(length(dx), length(dy)))) : 0.0;
vec4 near = vec4(0.0);
if (show > 0.0) {
vec2 uv = ((t - id) * 512.0 + 4.0) / 520.0;
vec2 k = vec2(4.0 / 520.0);
float sheet = floor(layer.r * 255.0 + 0.5) - 1.0, close = 1.0 - smoothstep(0.03, 0.08, max(length(dx), length(dy)));
near = close < 1.0 ? textureGrad(uGroundNear, vec3(uv, sheet), dx * k, dy * k) : vec4(0.0);
if (close > 0.0) {
vec2 q = uv * 520.0 - 0.5, b = floor(q), f = q - b, g = 1.0 - f, w1 = (4.0 - 6.0 * f * f + 3.0 * f * f * f) / 6.0, w3 = f * f * f / 6.0;
vec2 a = g * g * g / 6.0 + w1, lo = (b - 0.5 + w1 / a) / 520.0, hi = (b + 1.5 + w3 / (1.0 - a)) / 520.0;
vec4 curve = mix(mix(textureLod(uGroundNear, vec3(hi, sheet), 0.0), textureLod(uGroundNear, vec3(lo.x, hi.y, sheet), 0.0), a.x),
mix(textureLod(uGroundNear, vec3(hi.x, lo.y, sheet), 0.0), textureLod(uGroundNear, vec3(lo, sheet), 0.0), a.x), a.y);
near = mix(near, curve, close);
}
near = (near * 255.0 - 128.0) / 150.0;
if (show >= 1.0) return near;
}
vec2 uv = (p - uArea.xy) / uArea.zw, ux = dx / uArea.zw, uy = dy / uArea.zw;
vec4 far = textureGrad(uGroundFar, uv, ux, uy);
if (uGroundNew < 1.0) far = mix(textureGrad(uGroundFirst, uv, ux, uy), far, uGroundNew);
return mix((far * 255.0 - 128.0) / 40.0, near, show);
}
const int LAYER[15] = int[15](3, 0, 0, 1, 2, 0, 1, 0, 3, 2, 3, 1, 2, 3, 2);
uint kindAt(vec2 p, vec2 dx, vec2 dy, float f, out bool rock, out uint other, out float share) {
vec2 g = p - uArea.xy, b = floor(g), r = g - b - 0.5;
ivec2 i = ivec2(b), hi = ivec2(uArea.zw) - 1;
uint k[9];
bool same = true;
rock = false;
share = 0.0;
for (int n = 0; n < 9; n++) {
k[n] = texelFetch(uKind, clamp(i + ivec2(n % 3 - 1, n / 3 - 1), ivec2(0), hi), 0).r;
same = same && k[n] == k[0];
rock = rock || k[n] == 10u;
}
other = k[4];
if (same) return k[0];
vec3 wx = vec3(0.5 * (0.5 - r.x) * (0.5 - r.x), 0.75 - r.x * r.x, 0.5 * (0.5 + r.x) * (0.5 + r.x)), wz = vec3(0.5 * (0.5 - r.y) * (0.5 - r.y), 0.75 - r.y * r.y, 0.5 * (0.5 + r.y) * (0.5 + r.y));
uint best = k[4], held[4] = uint[4](99u, 99u, 99u, 99u);
float most = 0.0;
vec4 top = vec4(0.0);
for (int n = 0; n < 9; n++) {
float sum = 0.0;
for (int m = 0; m < 9; m++) if (k[m] == k[n]) sum += wx[m % 3] * wz[m / 3];
if (sum > most) { most = sum; best = k[n]; }
int l = LAYER[min(k[n], 14u)];
if (sum > top[l] && k[n] != 8u) { top[l] = sum; held[l] = k[n]; }
}
if (uKindSharp < 0.5 || best == 8u) return best;
vec4 d = textureGrad(uKindEdge, g / uArea.zw, dx / uArea.zw, dy / uArea.zw) * 4.048;
int one = 3, two = -1;
for (int l = 0; l < 3; l++) if (d[l] > d[one]) one = l;
for (int l = 0; l < 4; l++) if (l != one && (two < 0 || d[l] > d[two])) two = l;
if (held[one] == 99u) return best;
if (held[two] != 99u) { other = held[two]; share = clamp(0.5 - 0.5 * (d[one] - d[two]) / f, 0.0, 0.5); }
return held[one];
}
Skin sort(uint kind, Skin s, vec3 flat_, vec2 p, float mid, float fine) {
if (kind == 1u) {
vec3 leaf = mix(vec3(0.085, 0.060, 0.034), vec3(0.150, 0.100, 0.052), tex(6, p / 2.1).r);
s.color = mix(leaf, s.color * 0.7, 0.35 * mid);
s.through = 0.0;
} else if (kind == 2u) { s.color = vec3(0.030, 0.105, 0.034) * (0.86 + 0.28 * fine); s.normal = flat_; }
else if (kind == 3u) s.color = vec3(0.32, 0.135, 0.062) * (0.85 + 0.3 * fine);
else if (kind == 4u) { s.color = vec3(0.104, 0.053, 0.335) * (0.96 + 0.08 * fine); s.normal = flat_; s.through = 0.0; }
else if (kind == 5u) { s.color = vec3(0.100, 0.042, 0.215) * (0.94 + 0.12 * fine); s.normal = flat_; s.through = 0.0; }
else if (kind == 6u) { s.color = vec3(0.045, 0.080, 0.062) * (0.94 + 0.12 * fine); s.normal = flat_; s.through = 0.0; }
else if (kind == 7u) s.color = vec3(0.60, 0.50, 0.34) * (0.86 + 0.28 * fine);
else if (kind == 9u) s.color = vec3(0.34, 0.195, 0.115) * (0.75 + 0.5 * mid);
else if (kind == 11u) { s.color = vec3(0.42, 0.11, 0.10); s.normal = flat_; s.through = 0.0; }
else if (kind == 12u) { s.color = vec3(0.05, 0.14, 0.34); s.normal = flat_; s.through = 0.0; }
return s;
}
void main() {
vec3 flat_ = normalize(vNor), toEye = normalize(uEye - vPos);
vec3 ax = dFdx(vPos), ay = dFdy(vPos), lean = normalize(cross(ax, ay));
if (lean.y < 0.0) lean = -lean;
float steep = smoothstep(0.78, 0.70, lean.y);
vec2 p = vPos.xz, dx = ax.xz, dy = ay.xz;
float px = max(length(dx), length(dy)), away = distance(uEye, vPos), close = 1.0 - smoothstep(40.0, 180.0, away);
bool inArea = p.x > uArea.x && p.y > uArea.y && p.x < uArea.x + uArea.z && p.y < uArea.y + uArea.w;
float wide = tex(8, p / 190.0).r, mid = tex(8, p / 37.0).g, fine = tex(8, p / 7.0).r;
Skin s = Skin(vec3(0.0), flat_, 1.0, 0.0, 0.0, 0.0, vec3(0.0));
float underfoot = 1.0 - smoothstep(4.0, 22.0, away);
vec4 g = tex(2, p / 3.7), g2 = tex(2, p.yx / 11.3);
if (underfoot > 0.0) g = mix(g, tex(2, p / 1.05), underfoot);
vec3 lawn = mix(vec3(0.060, 0.115, 0.022), vec3(0.105, 0.165, 0.036), 0.55 * wide + 0.45 * mid);
lawn = mix(lawn, lawn * vec3(1.35, 1.08, 0.75), uFall * 0.45);
s.color = lawn * (0.62 + 0.52 * mix(0.75, g.r, close * (1.0 - 0.3 * underfoot)) + 0.26 * mix(g2.r, mid, underfoot));
s.normal = normalize(flat_ + vec3(g.z - 0.5, 0.0, g.w - 0.5) * 0.9 * close);
s.through = 0.10;
bool rock = false;
uint other = 0u;
float share = 0.0;
uint kind = inArea ? kindAt(p, dx, dy, clamp(px, 0.012, 1.5), rock, other, share) : 0u;
bool past = !inArea || kind == 14u;
if (past) {
s.color = vec3(0.585, 0.565, 0.515);
vec2 rim = min(p - uArea.xy, uArea.xy + uArea.zw - p);
float inner = smoothstep(0.0, 260.0, min(rim.x, rim.y));
s.normal = normalize(mix(vec3(0.0, 1.0, 0.0), flat_, 0.45 * inner));
s.through = 0.0;
if (inArea) {
float f = clamp(px, 0.05, 2.0), street = edges(p, dx, dy).g, k = clamp(street / f + 0.5, 0.0, 1.0) * inner;
s.color = mix(s.color, mix(vec3(0.455, 0.438, 0.400), vec3(0.860, 0.848, 0.815), clamp((street - max(0.3, px * 0.7)) / f + 0.5, 0.0, 1.0)), k);
}
} else {
Skin lawn_ = s;
s = sort(kind, lawn_, flat_, p, mid, fine);
if (share > 0.0 && other != 14u) {
Skin o = sort(other, lawn_, flat_, p, mid, fine);
s.color = mix(s.color, o.color, share);
s.normal = normalize(mix(s.normal, o.normal, share));
s.through = mix(s.through, o.through, share);
}
}
if (!past && kind != 8u) {
vec4 d = edges(p, dx, dy);
float f = clamp(px, 0.012, 1.5);
vec4 k = clamp(d / f + 0.5, 0.0, 1.0);
if (k.b > 0.0) {
vec4 t = mix(tex(6, p / 1.6), tex(6, p / 0.62), underfoot);
if (steep > 0.0) {
vec3 way = along(lean);
t = mix(t, textureGrad(uSurfaces, vec3(vec2(dot(vPos, way), vPos.y) / 1.6, 6.0), vec2(dot(ax, way), ax.y) / 1.6, vec2(dot(ay, way), ay.y) / 1.6), steep);
}
vec3 bed = mix(vec3(0.046, 0.027, 0.018), vec3(0.098, 0.056, 0.036), t.r) * (0.9 + 0.2 * mid);
float grown = smoothstep(uPlants * 0.70, uPlants * 0.98, away) * smoothstep(0.15, 0.45, d.b);
if (grown > 0.0) {
float clump = tex(8, p / 4.3).r, leafy = smoothstep(0.38, 0.47, clump);
bed = mix(bed, mix(vec3(0.028, 0.056, 0.018), vec3(0.052, 0.090, 0.027), 0.5 * mid + 0.5 * smoothstep(0.45, 0.68, clump)), leafy * grown);
}
if (rock) bed = vec3(0.27, 0.225, 0.165) * (0.7 + 0.6 * tex(4, p / 1.7).r);
s.color = mix(s.color, bed * (1.0 - 0.45 * smoothstep(0.18, 0.0, d.b)), k.b);
s.normal = normalize(mix(s.normal, normalize(flat_ + vec3(t.z - 0.5, 0.0, t.w - 0.5) * close), k.b));
s.through *= 1.0 - k.b;
}
if (k.g > 0.0) {
vec4 t = tex(4, p / 2.9);
vec3 road = mix(vec3(0.150, 0.148, 0.140), vec3(0.200, 0.196, 0.184), 0.6 * wide + 0.4 * mid) * (0.72 + 0.56 * t.r);
s.color = mix(s.color, road, k.g);
s.normal = normalize(mix(s.normal, normalize(flat_ + vec3(t.z - 0.5, 0.0, t.w - 0.5) * 0.35 * close), k.g));
s.shine = 0.10 * k.g;
s.through *= 1.0 - k.g;
}
float walk = k.a;
if (walk > 0.0) {
vec4 t = tex(5, p / 2.7);
float joint = 0.0;
if (close > 0.0) {
vec2 q = (p - uArea.xy) * 0.5, b = floor(q);
uint v = texelFetch(uSlabs, ivec2(b), 0).r;
if (v != 0u) {
float a = float(v & 1023u) * 0.0030679616, w = 0.9 + 0.1 * float(v >> 28);
vec2 u = vec2(cos(a), sin(a)), o = (q - b - 0.5) * 2.0;
float s = dot(o, u) / 1.524 + float((v >> 10) & 511u) / 512.0, r = dot(o, vec2(-u.y, u.x)) / w + float((v >> 19) & 511u) / 512.0;
float gap = (0.5 - abs(fract(s) - 0.5)) * 1.524;
if ((v >> 28) != 0u) gap = min(gap, (0.5 - abs(fract(r) - 0.5)) * w);
joint = close * smoothstep(0.012 + px, 0.0, gap);
}
}
vec3 slab = vec3(0.475, 0.445, 0.385) * (0.78 + 0.30 * t.r) * (0.90 + 0.2 * mid) * (1.0 - 0.35 * joint);
s.color = mix(s.color, slab, walk);
s.normal = normalize(mix(s.normal, flat_, walk));
s.shine *= 1.0 - walk;
s.through *= 1.0 - walk;
}
if (k.r > 0.0) {
vec4 t = tex(3, p / 2.4384);
t.r = mix(t.r, textureLod(uSurfaces, vec3(p, 3.0), 12.0).r, smoothstep(0.05, 0.20, px));
vec3 brick = mix(vec3(0.098, 0.070, 0.058), vec3(0.400, 0.150, 0.092), t.r) * (0.92 + 0.16 * mid);
float border = clamp((max(0.22, px * 0.9) - d.r) / f + 0.5, 0.0, 1.0) * mix(1.0, 0.55, smoothstep(0.1, 0.9, px)) * smoothstep(2.2, 1.1, px);
brick = mix(brick, brick * vec3(0.66, 0.60, 0.60), border);
brick *= 1.0 - 0.5 * clamp((0.006 - abs(d.r - 0.22)) / f + 0.5, 0.0, 1.0) * smoothstep(0.03, 0.01, px);
s.color = mix(s.color, brick, k.r);
s.normal = normalize(mix(s.normal, normalize(flat_ + vec3(t.z - 0.5, 0.0, t.w - 0.5) * 0.45 * close), k.r));
s.shine = mix(s.shine, 0.08, k.r);
s.through *= 1.0 - k.r;
}
float wall = steep * max(k.r, walk);
if (wall > 0.0) {
vec3 bump, bricks = bank(vPos, ax, ay, lean, bump);
s.color = mix(s.color, bricks, wall);
s.normal = normalize(mix(s.normal, bump, wall));
}
}
if (kind == 8u) {
vec4 a = tex(9, p / 5.3), b = tex(9, p.yx / 2.1 + 0.37);
s.normal = normalize(vec3((a.z + b.z - 1.0) * 0.045, 1.0, (a.w + b.w - 1.0) * 0.045));
s.color = mix(vec3(0.020, 0.040, 0.036), vec3(0.045, 0.070, 0.055), wide);
s.shine = 1.0;
s.through = 0.0;
}
if (vPart > 1.5 && vPart < 2.5) {
vec3 face = normalize(cross(dFdx(vPos), dFdy(vPos)));
if (face.y < 0.0) face = -face;
s = Skin(vec3(0.440, 0.412, 0.356) * (0.78 + 0.30 * tex(5, p / 2.7).r) * (0.90 + 0.2 * mid), face, 1.0, 0.0, 0.0, 0.0, vec3(0.0));
flat_ = face;
}
color = vec4(finish(shade(s, vPos, flat_, toEye), vPos), 1.0);
#ifdef FADE
if (faded()) discard;
#endif
}
`;var pm=`uniform mat4 modelMatrix;
uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;
uniform vec3 uEye;
in vec3 aPos;
in vec2 aNor;
out vec3 vPos;
out vec3 vNor;
out float vPart;
void main() {
vec4 p = modelMatrix * vec4(aPos, 1.0);
vPos = p.xyz;
vPart = floor((aNor.x + 2.0) / 4.0);
vec2 n = vec2(aNor.x - vPart * 4.0, aNor.y);
vNor = vec3(n.x, sqrt(max(0.0, 1.0 - dot(n, n))), n.y);
#ifndef CONTACT
if (vPart > 0.5 && vPart < 2.5) {
float away = distance(uEye, vPos);
float steep = max(0.12, (uEye.y - vPos.y) / max(away, 0.1));
float near = max((0.09 + away * 0.0004) / steep, 0.055 + away * 0.0032);
p.xyz = mix(p.xyz, uEye, min(0.5, near / max(away, 0.1)));
}
#endif
gl_Position = projectionMatrix * viewMatrix * p;
}
`;var mm=`in vec3 vPos;
in float vSide;
flat in vec4 vLook;
out vec4 color;
vec4 tex(int layer, vec2 uv) { return texture(uSurfaces, vec3(uv, float(layer))); }
void main() {
#ifdef FADE
if (faded()) discard;
#endif
vec3 up = vec3(0.0, 1.0, 0.0), toEye = normalize(uEye - vPos), ax = dFdx(vPos), ay = dFdy(vPos), lean = normalize(cross(ax, ay));
if (lean.y < 0.0) lean = -lean;
float deep = vLook.w - abs(vSide), f = max(fwidth(vSide), 0.004), away = distance(uEye, vPos), close = 1.0 - smoothstep(40.0, 180.0, away);
float c = cos(vLook.y), s_ = sin(vLook.y), mid = tex(8, vPos.xz / 37.0).g;
vec2 p = vec2(vPos.x * s_ - vPos.z * c, vPos.x * c + vPos.z * s_);
Skin s = Skin(vec3(0.0), up, 1.0, 0.06, 0.0, 0.0, vec3(0.0));
vec4 t = tex(3, p / 2.4384), slab = tex(5, vPos.xz / 2.7);
t.r = mix(t.r, textureLod(uSurfaces, vec3(p, 3.0), 12.0).r, smoothstep(0.06, 0.24, max(length(dFdx(p)), length(dFdy(p)))));
vec3 stone = vec3(0.430, 0.395, 0.330) * (0.80 + 0.30 * slab.r);
bool crossing = vLook.x > 4.5 && vLook.x < 5.5, sand = vLook.x > 10.5 && vLook.x < 11.5, rosy = (vLook.x > 1.5 && vLook.x < 2.5) || vLook.x > 11.5, brick = crossing || sand || rosy;
if (vLook.x > 9.5 && !brick) s.color = flagstone(p, max(length(dFdx(p)), length(dFdy(p)))) * (0.86 + 0.28 * slab.r);
else if (vLook.x > 5.5 && !brick) {
vec3 loose = vLook.x < 6.5 ? vec3(0.400, 0.376, 0.299) : vLook.x < 7.5 ? vec3(0.675, 0.620, 0.524) : vLook.x < 8.5 ? vec3(0.140, 0.092, 0.071) : vec3(0.105, 0.135, 0.058);
s.color = loose * (0.72 + 0.50 * tex(4, vPos.xz / 1.3).r);
} else if (vLook.x > 3.5 && !brick) s.color = stone;
else {
vec3 dark = crossing ? vec3(0.100, 0.052, 0.038) : vLook.x < 0.5 ? vec3(0.120, 0.058, 0.040) : vLook.x < 1.5 ? vec3(0.150, 0.092, 0.070) : rosy ? vec3(0.222, 0.150, 0.107) : sand ? vec3(0.370, 0.280, 0.185) : vec3(0.210, 0.200, 0.185);
vec3 pale = crossing ? vec3(0.340, 0.150, 0.098) : vLook.x < 0.5 ? vec3(0.420, 0.170, 0.106) : vLook.x < 1.5 ? vec3(0.262, 0.172, 0.132) : rosy ? vec3(0.405, 0.286, 0.211) : sand ? vec3(0.560, 0.446, 0.312) : vec3(0.360, 0.345, 0.320);
s.color = mix(dark, pale, t.r) * (0.90 + 0.20 * mid);
s.normal = normalize(up + vec3(t.z - 0.5, 0.0, t.w - 0.5) * 0.45 * close);
float wide = max(vLook.z, vLook.z > 0.0 ? f * 0.9 : 0.0);
s.color = mix(s.color, stone, vLook.z > 0.0 ? 1.0 - clamp((deep - wide) / f + 0.5, 0.0, 1.0) : 0.0);
}
float steep = vLook.x > 5.5 && !brick ? 0.0 : smoothstep(0.78, 0.70, lean.y);
if (steep > 0.0) {
vec3 bump, wall = bank(vPos, ax, ay, lean, bump);
s.color = mix(s.color, wall, steep);
s.normal = normalize(mix(s.normal, bump, steep));
}
color = vec4(finish(shade(s, vPos, up, toEye), vPos), clamp(deep / f + 0.5, 0.0, 1.0) * uMarks);
}
`;var gm=`uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;
uniform vec3 uEye;
in vec3 aPos;
in vec3 aLook;
in vec2 aSide;
out vec3 vPos;
out float vSide;
flat out vec4 vLook;
void main() {
vPos = aPos;
vSide = aSide.x;
float strip = step(127.5, aLook.x);
vLook = vec4(aLook.x - 128.0 * strip, radians(aLook.y), aLook.z / 100.0, aSide.y);
float away = distance(uEye, aPos), near = 0.04 + away * 0.003;
float steep = max(0.12, (uEye.y - aPos.y) / max(away, 0.1));
near += strip * (0.09 + away * 0.0004) / steep;
gl_Position = projectionMatrix * viewMatrix * vec4(mix(aPos, uEye, min(0.5, near / max(away, 0.1))), 1.0);
}
`;var Nv=`uniform mat4 modelMatrix;
uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;
in vec4 aPos;
void main() { gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4(aPos.xyz, 1.0); }`;function Zl(n){let e=new it;e.setAttribute("aPos",new ye(n.pos,4)),e.setAttribute("aNor",new ye(n.nor,4)),e.setAttribute("aUv",new ye(n.uv,2)),e.setAttribute("aWall",new ye(n.wall,4)),e.setAttribute("aSurf",new ye(n.surf,4)),e.setIndex(new ye(n.idx,1));let t=1e9,i=-1e9,r=1e9,o=-1e9,s=1e9,a=-1e9;for(let l=0;l<n.pos.length;l+=4)t=Math.min(t,n.pos[l]),i=Math.max(i,n.pos[l]),r=Math.min(r,n.pos[l+1]),o=Math.max(o,n.pos[l+1]),s=Math.min(s,n.pos[l+2]),a=Math.max(a,n.pos[l+2]);return e.boundingSphere=new fi(new P((t+i)/2,(r+o)/2,(s+a)/2),Math.hypot(i-t,o-r,a-s)/2),e}function Jl(n){let e=new it;e.setAttribute("aPos",new ye(n.pos,3)),e.setAttribute("aNor",new ye(n.nor,2)),e.setIndex(new ye(n.idx,1));let t=1e9,i=-1e9,r=1e9,o=-1e9,s=1e9,a=-1e9;for(let l=0;l<n.pos.length;l+=3)t=Math.min(t,n.pos[l]),i=Math.max(i,n.pos[l]),r=Math.min(r,n.pos[l+1]),o=Math.max(o,n.pos[l+1]),s=Math.min(s,n.pos[l+2]),a=Math.max(a,n.pos[l+2]);return e.boundingSphere=new fi(new P((t+i)/2,(r+o)/2,(s+a)/2),Math.hypot(i-t,o-r,a-s)/2),e}var La=1.35,Ua=1.25,Fa=1.9,zv=()=>{},Bv={at:new Uint32Array(0),box:new Float32Array(0)},jo=class{mesh;tiles;alone=new Map;casters=new Map;constructor(e,t,i,r){this.mesh=new Ti(e,t,r),this.mesh.matrixAutoUpdate=!1,this.tiles=i.map(o=>o[0])}hide(e){this.tiles.forEach((t,i)=>this.mesh.off[i]=+e.has(t)),this.mesh.visible=this.mesh.off.includes(0)}part(e,t){return this.single(this.alone,e,t,this.mesh.material)}cast(e,t,i){return this.single(this.casters,e,t,i)}single(e,t,i,r){let o=this.tiles.indexOf(t);if(e.has(t)||o<0||!this.mesh.parts.at[o*2+1])return e.get(t)??null;let s=this.mesh.one(o,r);return s.matrixAutoUpdate=!1,s.matrix.copy(this.mesh.matrix),s.matrixWorldNeedsUpdate=!0,s.renderOrder=this.mesh.renderOrder,s.visible=!1,e.set(t,s),i.add(s),s}},Da=class{scene=new li;meta;building;ground;onChange=()=>{};onSigns=()=>{};onSignsShow=()=>{};wait=!1;changes=0;dropped=0;depth;casters;heights;home=[];tops;models=[];grounds=[];paving=Ov();pavingFade=$l(this.paving);paves=[];paveOf=new Map;modelCasts=[];blockOf=new Map;held=new Map;landed=0;core=new Set;last=null;buildingFade;groundFade;early;gl;gone=!1;due=!1;asked=new Set;pictures;layers;freeLayers=[];q;loader;has;hasNear;cost=new Map;round=new Map;stops=new Map;saved=new Set;failed=new Map;pace=new P;was=null;way=new P(0,0,-1);finer=!1;idle=!1;cancelled=0;constructor(e,t,i,r,o){this.meta=e.meta,this.q=t,this.gl=o,this.early=t.name==="high"?new Map:null,this.loader=i,this.casters=r,this.heights=e.heights,this.tops=e.tops,this.has=new Set(e.meta.tiles),this.hasNear=new Set(e.meta.near),e.meta.tiles.forEach((u,d)=>this.cost.set(u,[e.meta.cost[d][0]*100,e.meta.cost[d][1]*100])),(e.meta.fine??[]).forEach((u,d)=>this.round.set(u,e.meta.fineCost[d]*100)),this.scene.matrixWorldAutoUpdate=!0,this.building=ap(e.styles),this.buildingFade=$l(this.building),this.depth=sp(Nv);let[s,a]=e.meta.far,l=this.picture(e.ground,xa);for(let u=16;u<a;u+=32)for(let d=16;d<s;d+=32)e.kind[u*s+d]!==zl&&this.home.push([we+d,Ce+u]);for(let u=0;u<a;u+=4)for(let d=0;d<s;d+=4)e.kind[u*s+d]!==zl&&this.core.add(Math.floor(u/$e)*At+Math.floor(d/$e));for(let u of this.core)this.has.has(u)||this.core.delete(u);let c=new mi(e.kind,s,a,er,ht);c.internalFormat="R8UI",c.minFilter=c.magFilter=nt,c.unpackAlignment=1,c.needsUpdate=!0,this.makeRoom(),this.layers=new mi(new Uint8Array(At*Ar*2),At,Ar,dr,ht),this.layers.unpackAlignment=1,this.layers.minFilter=this.layers.magFilter=nt,this.layers.needsUpdate=!0,this.ground=wt(pm,dm,{uPlants:{value:jl(t)},uGroundFar:{value:l},uGroundFirst:{value:l},uGroundNew:{value:1},uGroundNear:{value:this.pictures},uKind:{value:c},uKindEdge:{value:this.picture(null,1)},uKindSharp:{value:0},uSlabs:{value:this.panels(new Uint32Array(1),1)},uTileLayer:{value:this.layers},uArea:{value:new Je(we,Ce,xt-we,Dt-Ce)}}),this.groundFade=$l(this.ground);for(let u of[this.buildingFade,this.groundFade,this.pavingFade]){let d=new Ti(new it,u,Bv);d.visible=!1,this.scene.add(d)}for(let u of e.blocks){let d=new jo(Jl(u.ground),this.ground,u.groundTiles,u.ground.parts);d.mesh.renderOrder=5,this.grounds.push(d),this.scene.add(d.mesh);let p=u.model?this.stand(u.x,u.z,u.model,u.modelTiles):null;for(let[g]of u.groundTiles)this.blockOf.set(g,[d,p])}let h=new Ti(Jl(e.apron),this.ground,e.apron.parts);h.matrixAutoUpdate=!1,h.frustumCulled=!1,h.renderOrder=6,this.scene.add(h)}stand(e,t,i,r){let o=new jo(Zl(i),this.building,r,i.parts),s=new Ti(o.mesh.geometry,this.depth,i.parts,o.mesh.off);for(let a of[o.mesh,s])a.matrixAutoUpdate=!1,a.position.set(e,0,t),a.scale.setScalar(1/va),a.updateMatrix();return this.models.push(o),this.modelCasts.push(s),this.scene.add(o.mesh),this.casters.add(s),o}makeRoom(){let e=this.q.keep?this.core.size:this.q.pictures,t=new Ui(null,Yr,Yr,e);t.minFilter=t.magFilter=pt,t.generateMipmaps=!1,t.source.dataReady=!1,t.needsUpdate=!0,this.pictures=t,this.freeLayers=Array.from({length:e},(i,r)=>e-r)}put(e,t){let i=new mi(t,Yr,Yr,at,ht);this.gl.copyTextureToTexture(i,this.pictures,null,new P(0,0,e-1)),i.dispose()}mark(e){this.layers.image.data.set([e.layer,Math.round(e.sharp*255)],e.tile*2),this.layers.needsUpdate=!0}picture(e,t){let[i,r]=this.meta.far,o=e?new mi(e,i/t,r/t,at,ht):new mi(new Uint8Array(4),1,1,at);return o.magFilter=pt,o.minFilter=e?It:pt,o.generateMipmaps=!!e,o.anisotropy=4,o.needsUpdate=!0,o}panels(e,t){let i=new mi(e,t,e.length/t,er,kt);return i.internalFormat="R32UI",i.minFilter=i.magFilter=nt,i.needsUpdate=!0,i}sharpen(e,t,i){let r=this.ground.uniforms;i&&(r.uSlabs.value=this.panels(i,this.meta.far[0]/2)),t&&(r.uKindEdge.value=this.picture(t,1),r.uKindSharp.value=1),r.uGroundFar.value=this.picture(e,Nn),r.uGroundNew.value=0,this.onChange(!1)}groundAt(e,t,i=!1){let r=Math.floor((e-we)/$e),o=Math.floor((t-Ce)/$e),s=r>=0&&o>=0&&r<At&&o<Ar?this.held.get(o*At+r):void 0;if(!s)return Bn(this.heights,e,t);let a=s.terrain.at(e,t);if(i||s.firm>=1)return a;let l=Bn(this.heights,e,t);return l+(a-l)*s.firm*s.firm*(3-2*s.firm)}nearCampus(e,t,i){let r=1e9,o=this.home[0];if(!o)return[e,t];for(let a of this.home){let l=Math.hypot(a[0]-e,a[1]-t);if(!(l>=r)&&(r=l,o=a,r<=i))return[e,t]}let s=i/r;return[o[0]+(e-o[0])*s,o[1]+(t-o[1])*s]}topAt(e,t){let i=(xt-we)/zi+1,r=Math.round((e-we)/zi),o=Math.round((t-Ce)/zi);return r<0||o<0||r>=i||o>=this.tops.length/i?this.groundAt(e,t):Math.max(this.tops[o*i+r],this.groundAt(e,t))}hit(e,t,i=9e3){let r=e.clone(),o=0,s=0;for(let a=0;a<160;a++){r.copy(e).addScaledVector(t,o);let l=r.y-this.groundAt(r.x,r.z);if(l<.02){let c=s,h=o;for(let u=0;u<14;u++){let d=(c+h)/2;r.copy(e).addScaledVector(t,d),r.y>this.groundAt(r.x,r.z)?c=d:h=d}return r}if(s=o,o+=Math.max(.4,l*(t.y<-.3?.9:.6)),o>i||t.y>=0&&r.y>70)return null}return null}sees(e,t,i){let r=Math.hypot(t-e.x,i-e.z),o=this.groundAt(t,i)+4;for(let s=3;s<r-25;s+=2){let a=s/r;if(this.topAt(e.x+(t-e.x)*a,e.z+(i-e.z)*a)>e.y+(o-e.y)*a+.5)return!1}return!0}touch(e,t){let i=this.hit(e,t),r=e.clone(),o=i?i.distanceTo(e):3e3,s=t.y<0?Math.max(0,(e.y-95)/-t.y):0;for(let a=0;a<700&&s<o;a++){if(r.copy(e).addScaledVector(t,s),r.y<this.topAt(r.x,r.z)-.3){let l=Math.max(0,s-Math.max(1,s*.004)),c=s;for(let h=0;h<8;h++){let u=(l+c)/2;r.copy(e).addScaledVector(t,u),r.y>this.topAt(r.x,r.z)-.3?l=u:c=u}return r}s+=Math.max(1,s*.004)}return i}stream(e,t,i=null){let r=performance.now();if(!this.was||r-this.was.time>120){let o=this.was?(r-this.was.time)/1e3:0,s=this.was?e.clone().sub(this.was.at):new P;this.pace.lerp(o>0&&o<1&&s.length()<60?s.divideScalar(o):new P,.4),this.was={at:e.clone(),time:r}}this.way.copy(t).sub(e).setY(0),this.way.lengthSq()<1&&this.way.copy(this.facing),this.way.normalize(),this.last={eye:e.clone(),at:t.clone(),goal:i&&{eye:i.eye.clone(),at:i.at.clone()}},this.show(e,t),this.fetch(e,t,i)}facing=new P(0,0,-1);again(){this.last&&!this.gone&&this.stream(this.last.eye,this.last.at,this.last.goal)}away(e,t,i){let r=we+(e%At+.5)*$e,o=Ce+(Math.floor(e/At)+.5)*$e,s=Math.max(0,t.y-this.groundAt(r,o)),a=l=>Math.hypot(Math.max(0,Math.abs(l.x-r)-$e/2),Math.max(0,Math.abs(l.z-o)-$e/2));return Math.min(Math.hypot(a(t),s*.9),Math.hypot(a(i),t.distanceTo(i)*.85))}show(e,t){let{tileReach:i,groundReach:r,closeReach:o,budget:s}=this.q,a=[...this.held.values()].map(d=>[this.away(d.tile,e,t),d]).sort((d,p)=>d[0]-p[0]),l=this.wait||a.some(([,d])=>d.t<1),c=[],h=0;if(a.forEach(([d,p],g)=>{let[v,m]=this.cost.get(p.tile),f=p.level,x=(y,b)=>h+y<=s*(b?1.15:1),_=0;if(!p.leaving&&d<i*(f>0?La:1)&&(g<4||x(v,f>0))&&(_=d<r*(f>1?La:1)?2:1,h+=v,p.near&&_===2&&d<o*(f>2?La:1)&&x(m,f>2))){_=3,h+=m;let y=(this.round.get(p.tile)??0)-m;p.fine&&this.finer&&d<this.q.fineReach*(f>3?La:1)&&x(y,f>3)&&(_=4,h+=y)}_!==f&&c.push([p,_])}),l||!c.length)return void(this.due=c.length>0);this.due=!1;let u=c.some(([d,p])=>Math.min(3,p)!==Math.min(3,d.level));for(let[d,p]of c)this.change(d,p);this.farBlocks(),this.casts(),this.onChange(u)}fetch(e,t,i){let{tileReach:r,closeReach:o,budget:s,pictures:a,keep:l}=this.q,c=[...this.has].map(u=>{let d=this.away(u,e,t);return{t:u,here:d,d:i?this.away(u,i.eye,i.at):d}}).sort((u,d)=>u.d-d.d),h=0;if(c.forEach(({t:u,here:d,d:p},g)=>{let v=this.held.get(u),[m,f]=this.cost.get(u),x=Math.min(p,d),_=l&&this.core.has(u),y=(L,S)=>h+L<=s*(S?1.15:1);if(!(_||g<(v||l?a:a-2)&&(g<4||y(m,!!v)))){v&&(!i||d>o)&&(v.leaving=!0);return}let A=p<r*Ua,T=p<o*Ua&&y(m+f,!!v?.near);if(A&&(h+=m+(T?f:0)),!v){A&&(_||l||this.held.size+[...this.asked].filter(L=>L[0]==="t").length<a)&&this.askTile(u);return}v.leaving=!_&&(x>r*Fa||v.leaving&&!A),T&&!v.near?this.askNear(u):!l&&v.near&&v.level<3&&v.t>=1&&x>o*Fa&&this.dropNear(v)}),!l){for(let{t:u,here:d,d:p}of c)if(Math.min(d,p)>r*Fa)for(let g of[`t${u}`,`n${u}`])this.callOff(g)}if(this.fetchFine(c,e),this.rest.length&&this.asked.size<2){for(let{t:u}of c)if(this.core.has(u)&&(this.held.has(u)?this.held.get(u).near||this.askNear(u):this.askTile(u),this.asked.size>1))break}for(let u of this.held.values())if(u.leaving)return this.onChange(!1)}fetchFine(e,t){let{fineReach:i,fineRoom:r,keep:o}=this.q;if(!this.finer||!i)return;let s=this.was.at.clone().addScaledVector(this.pace,5),a=this.pace.length()>.4,l=[],c=0;for(let{t:g,d:v}of e){let m=this.held.get(g);if(m?.fine&&(c+=m.fine.bytes),!this.round.has(g)||(this.failed.get(g)??0)>2)continue;let f=we+(g%At+.5)*$e,x=Ce+(Math.floor(g/At)+.5)*$e,_=f-t.x,y=x-t.z,b=Math.hypot(_,y)||1,A=b<$e||(_*this.way.x+y*this.way.z)/b>.5,T=a?this.away(g,s,s):v,L=Math.min(v,T+10);L<i*Ua?l.push([L+(A?0:40)+(v<i*Ua?0:20),g,v<12||T<v-1||(_*this.way.x+y*this.way.z)/b>.2]):(this.callOff(`f${g}`),m?.fine&&m.level<4&&m.t>=1&&L>i*Fa&&this.dropFine(m))}if(l.sort((g,v)=>g[0]-v[0]),c>r*1e6)for(let[,g]of l.slice().reverse()){let v=this.held.get(g);if(!(!v?.fine||v.level>3||v.t<1)&&(c-=v.fine.bytes,this.dropFine(v),c<=r*1e6))break}let h=[...this.asked],u=h.filter(g=>g[0]==="f"||g[0]==="k").length;if(h.length-u>0||u>1)return;let d=2-u;for(let[g,[,v,m]]of l.entries()){if(!d)return;if(g&&!m&&!o)continue;let f=this.held.get(v);!f?.near||f.fine||this.asked.has(`f${v}`)||c+this.round.get(v)*60>r*1e6||(d--,this.request(`f${v}`,x=>this.loader.fine(v,x).then(_=>{this.saved.add(v),this.addFine(_)}),v))}if(d<2||!this.idle||this.rest.length)return;let p=e.find(({t:g,here:v})=>this.round.has(g)&&!this.saved.has(g)&&!this.asked.has(`k${g}`)&&(this.failed.get(g)??0)<3&&(o||v<100));p&&this.request(`k${p.t}`,g=>this.loader.keep(p.t,g).then(()=>{this.saved.add(p.t)}),p.t)}callOff(e){let t=this.stops.get(e);!t||t.signal.aborted||(t.abort(),this.cancelled++)}addFine(e){let t=this.held.get(e.tile);if(!t?.near||t.fine||this.gone)return;let i=e.model,r=this.stood(new Ti(Zl(i),this.building,i.parts),e.tile);this.scene.add(r),t.fine={mesh:r,bytes:[i.pos,i.nor,i.uv,i.wall,i.surf,i.idx].reduce((o,s)=>o+s.byteLength,0)}}dropFine(e){e.fine&&(this.scene.remove(e.fine.mesh),e.fine.mesh.geometry.dispose(),e.fine=null)}get rest(){return this.q.keep?[...this.core].filter(e=>!this.held.has(e)||this.hasNear.has(e)&&!this.held.get(e).near):[]}askTile(e){this.request(`t${e}`,t=>this.loader.tile(e,this.q.groundLevel,this.core.has(e),t).then(i=>this.addTile(i)))}askNear(e){this.hasNear.has(e)&&this.request(`n${e}`,t=>this.loader.near(e,t).then(i=>this.addNear(i)))}request(e,t,i){if(this.asked.has(e)||this.asked.size>=4)return;let r=new AbortController;this.asked.add(e),this.stops.set(e,r),t(r.signal).catch(()=>{if(!r.signal.aborted)return i!==void 0&&this.failed.set(i,(this.failed.get(i)??0)+1),new Promise(o=>setTimeout(o,3e3))}).finally(()=>{this.asked.delete(e),this.stops.delete(e),this.again()})}get loading(){return this.asked.size>0}get busy(){return[...this.asked].some(e=>e[0]!=="k")||this.fading||this.rest.length>0}get fading(){if(this.due||this.ground.uniforms.uGroundNew.value<1)return!0;for(let e of this.held.values())if(e.t<1||e.leaving||e.firm<1||e.sharp!==(e.layer?1:0))return!0;return!1}tick(e){let t=e/Cl,i=this.ground.uniforms,r=!1;i.uGroundNew.value<1&&(i.uGroundNew.value=Math.min(1,i.uGroundNew.value+t),r=!0,i.uGroundNew.value===1&&(i.uGroundFirst.value.dispose(),i.uGroundFirst.value=i.uGroundFar.value));for(let o of[...this.held.values()]){let s=o.layer&&!o.leaving?1:0;o.sharp!==s&&(o.sharp=s?Math.min(1,o.sharp+t):Math.max(0,o.sharp-t),this.mark(o),r=!0);let a=o.leaving?0:1;o.firm!==a&&(o.firm=a?Math.min(1,o.firm+t):Math.max(0,o.firm-t),r=!0),o.t<1?(o.t=Math.min(1,o.t+t),o.level>2!=o.from>2&&this.onSignsShow(o.tile,o.level>2?o.t:1-o.t),o.t===1&&this.settle(o),r=!0):o.leaving&&o.level===0&&o.sharp===0&&o.firm===0&&this.dropTile(o)}return r}made(e,t){let[i,r]=this.blockOf.get(e.tile);return[t>1?e.ground:i.part(e.tile,this.scene),t>1?e.pave:this.paveOf.get(e.tile)?.part(e.tile,this.scene),t>3&&e.fine?e.fine.mesh:t>2&&e.near?e.near.mesh:t?e.mid?.mesh:r?.part(e.tile,this.scene)].filter(o=>!!o)}change(e,t){let i=this.made(e,e.level),r=this.made(e,t),o=(s,a)=>{let l=s.material===this.ground?this.groundFade:s.material===this.paving?this.pavingFade:this.buildingFade;s.material=l,s.visible=!0,s.before=()=>{l.uniforms.uFade.value.set(e.t,a),l.uniformsNeedUpdate=!0}};e.from=e.level,e.level=t,e.t=0,this.changes++;for(let s of r)i.includes(s)||o(s,1);for(let s of i)r.includes(s)||o(s,-1);t>2&&e.from<3&&e.near.signs.length&&this.onSigns(e.tile,e.near.signs)}settle(e){let t=this.made(e,e.level);for(let i of new Set([...this.made(e,e.from),...t,e.ground,...e.pave?[e.pave]:[]]))i.material=i.material===this.groundFade?this.ground:i.material===this.pavingFade?this.paving:i.material===this.buildingFade?this.building:i.material,i.before=zv,i.visible=t.includes(i)&&(i===e.ground||i===e.pave||i===e.mid?.mesh||i===e.near?.mesh||i===e.fine?.mesh);e.from>2&&e.level<3&&this.onSigns(e.tile,null),this.farBlocks(),this.casts(),this.onChange(!1)}farBlocks(){let e=new Set,t=new Set;for(let i of this.held.values()){let r=i.t<1?Math.max(i.level,i.from):i.level;r>1&&e.add(i.tile),r>0&&t.add(i.tile)}for(let i of[...this.grounds,...this.paves])i.hide(e);for(let i of this.models)i.hide(t)}wide=!1;shadeOver(e){this.wide!==e>250&&(this.wide=e>250,this.casts())}casts(e=!1){for(let t of this.held.values()){let i=this.q.fineShadows&&!this.wide&&t.level>2&&!!t.near,r=!e&&t.level>0,o=this.blockOf.get(t.tile)[1]?.cast(t.tile,this.casters,this.depth);o&&(o.visible=!e&&t.level===0&&t.t<1&&t.from>0),t.near&&(t.near.cast.visible=r&&i),t.mid&&(t.mid.cast.visible=r&&!i)}this.modelCasts.forEach((t,i)=>t.visible=this.models[i].mesh.visible)}place(e,t){let i=Zl(e),r=new Ti(i,this.building,e.parts),o=new Ti(i,this.depth,e.parts);for(let s of[r,o])this.stood(s,t);return this.scene.add(r),this.casters.add(o),{mesh:r,cast:o}}stood(e,t){return e.matrixAutoUpdate=!1,e.position.set(we+(t%At+.5)*$e,0,Ce+(Math.floor(t/At)+.5)*$e),e.scale.setScalar(1/qr),e.updateMatrix(),e.visible=!1,e}addTile(e){if(this.held.has(e.tile)||this.gone)return;let t=new Ti(Jl(e.ground),this.ground,e.ground.parts);t.matrixAutoUpdate=!1,t.renderOrder=4,t.visible=!1,this.scene.add(t);let i=e.paving&&new Ti(vm(e.paving),this.paving,e.paving.parts);i&&(i.matrixAutoUpdate=!1,i.renderOrder=4,i.visible=!1,this.scene.add(i));let r=0;e.picture&&this.freeLayers.length&&(r=this.freeLayers.pop(),this.put(r,e.picture),this.early?.set(e.tile,e.picture));let o={tile:e.tile,ground:t,pave:i,mid:e.model?this.place(e.model,e.tile):null,near:null,fine:null,terrain:e.terrain,layer:r,sharp:0,firm:0,level:0,from:0,t:1,leaving:!1};this.held.set(e.tile,o),this.landed++,this.mark(o),this.onChange(!1)}lay(e){for(let t of e){let i=new jo(vm(t),this.paving,t.tiles,t.parts);i.mesh.renderOrder=4,this.paves.push(i),this.scene.add(i.mesh);for(let[r]of t.tiles)this.paveOf.set(r,i)}this.farBlocks(),this.onChange(!1)}addNear(e){let t=this.held.get(e.tile);t&&!t.near&&!this.gone&&(t.near={...this.place(e.model,e.tile),signs:e.signs})}throwOut(e){e&&(this.scene.remove(e.mesh),this.casters.remove(e.cast),e.mesh.geometry.dispose())}dropNear(e){this.dropFine(e),this.throwOut(e.near),e.near=null}dropTile(e){this.dropNear(e),this.throwOut(e.mid),this.scene.remove(e.ground),e.ground.geometry.dispose(),e.pave&&(this.scene.remove(e.pave),e.pave.geometry.dispose()),e.layer&&this.freeLayers.push(e.layer),e.layer=e.sharp=0,this.mark(e),this.early?.delete(e.tile),this.held.delete(e.tile),this.dropped++}use(e,t=!0){let i=this.q.keep!==e.keep&&this.early?this.pictures:null;if(this.q=e,i){this.makeRoom();for(let r of this.held.values())r.layer&&(r.layer=this.freeLayers.pop(),this.put(r.layer,this.early.get(r.tile)),this.mark(r));this.ground.uniforms.uGroundNear.value=this.groundFade.uniforms.uGroundNear.value=this.pictures,i.dispose()}t&&(this.early=null),this.again()}empty(){for(let e of[...this.held.values()])e.t=1,e.from=e.level,this.settle(e),e.level>2&&this.onSigns(e.tile,null),e.level=0,this.dropTile(e);this.farBlocks(),this.casts()}farOnly(e){if(e)for(let t of this.models)t.hide(new Set);else this.farBlocks();this.casts(e),this.onChange(!0)}stats(){let e=[...this.held.values()];return{fine:e.filter(t=>t.level>3).length,fineHeld:e.filter(t=>t.fine).length,fineMB:+(e.reduce((t,i)=>t+(i.fine?.bytes??0),0)/1e6).toFixed(1),fineSaved:this.saved.size,fineAll:this.round.size,cancelled:this.cancelled,tiles:e.length,close:e.filter(t=>t.near).length,drawn:e.filter(t=>t.level>0).length,campus:this.core.size,left:this.rest.length,changes:this.changes,dropped:this.dropped}}dispose(){this.gone=!0;for(let e of this.stops.values())e.abort();for(let e of[...this.held.values()])this.dropTile(e);this.scene.traverse(e=>e.geometry?.dispose()),this.pictures.dispose(),this.layers.dispose();for(let e of["uGroundFar","uKind","uKindEdge","uSlabs"])this.ground.uniforms[e].value.dispose();this.building.uniforms.uStyles.value.dispose();for(let e of[this.building,this.buildingFade,this.ground,this.groundFade,this.paving,this.pavingFade])e.dispose();this.depth.dispose()}};function Ov(){let n=wt(gm,mm);return n.transparent=!0,n.depthWrite=!1,n}function vm(n){let e=new it;return e.setAttribute("aPos",new ye(n.pos,3)),e.setAttribute("aLook",new ye(n.look,3)),e.setAttribute("aSide",new ye(n.side,2)),e.setIndex(new ye(n.idx,1)),e.boundingSphere=new Mi().setFromArray(n.pos).getBoundingSphere(new fi),e}function $l(n){return new ci({glslVersion:ni,vertexShader:n.vertexShader,fragmentShader:`#define FADE
${n.fragmentShader}`,uniforms:{...n.uniforms,uFade:{value:new pe(1,1)}},side:n.side,transparent:n.transparent,depthWrite:n.depthWrite})}var Xi=()=>new Promise(n=>{let e=new MessageChannel;e.port1.onmessage=()=>n(),requestAnimationFrame(()=>e.port2.postMessage(0)),setTimeout(n,120)}),_m=()=>Rr[new URLSearchParams(location.search).get("quality")];function Gv(n){let e=_m();if(e)return e;let t=matchMedia("(pointer: coarse)").matches,i=Math.min(screen.width,screen.height)<820,r=navigator.deviceMemory??8;return n.capabilities.maxTextureSize<8192||r<=3?Rr.low:t||i&&(r<8||(navigator.hardwareConcurrency??8)<=4)?Rr.mid:Rr.high}var Ql=class{kind="3d";gl;canvas;host;setup;q;loader;world;trees;beds;lamps=null;sun;contact;rig;pad;cover={top:0,right:0,bottom:0,left:0};pins;signs;lines=null;surfaces;sky;front=new li;handlers={};raf=0;last=0;dirty=!0;ratio=1;slow=0;fast=0;lastMoved=0;faced=1e9;settled=!0;dead=!1;waiting;marksIn=!1;live=!1;puck=null;litAt=0;route=null;playing=!1;playedTo=0;pickMaterial=null;pickTarget=null;pageLook;frames=[];constructor(e){this.setup=e,this.host=e.host,this.pageLook={...e.look??El},this.canvas=document.createElement("canvas"),this.canvas.style.cssText="position:absolute;inset:0;width:100%;height:100%;display:block;outline:none;opacity:0;transition:opacity .5s ease",this.canvas.setAttribute("aria-hidden","true"),this.gl=new ko({canvas:this.canvas,antialias:!0,alpha:!1,stencil:!1,powerPreference:"high-performance",failIfMajorPerformanceCaveat:!/[?&]software=1/.test(location.search)}),this.gl.toneMapping=ii,this.gl.outputColorSpace=ri,this.gl.autoClear=!1,this.gl.info.autoReset=!1,this.gl.shadowMap.enabled=!1,this.q=this.plain=Gv(this.gl),this.loader=new wa(new URL(e.base,location.href).href)}async start(){let{host:e,loading:t}=this.setup;this.setLight("day"),Re.uMarks.value=0;let i=this.loader.campus(this.q.farCell,this.setup.early);t?.(.1),this.surfaces=await aa(this.gl,this.q.surface,Xi),Re.uSurfaces.value=this.surfaces.texture,t?.(.3),this.trees=new Ca(this.gl,this.q),await this.trees.bake(Xi);let r=await i;t?.(.7),this.sun=new sa(this.gl,this.q),await Xi(),this.world=new Da(r,this.q,this.loader,this.sun.scene,this.gl),this.world.onChange=o=>{o&&(this.sun.stale=!0),this.dirty=!0,this.wake()},await Xi(),this.trees.plant(r.trees,r.realTrees),this.sun.before=(o,s)=>{o&&this.world.shadeOver(s),this.trees.casting(o,s)},this.contact=new la(this.gl);for(let o of this.trees.parts)o.traverse(s=>{let a=s.material;a&&(a.userData.noContact=!0)});return this.world.scene.add(...this.trees.parts),this.beds=new Pa(this.q),this.beds.kinds=r.kind,this.world.scene.add(this.beds.plants,this.beds.rocks),this.sun.scene.add(...this.trees.shade),this.sky=Bo(wt(`in vec2 aCorner;
out vec2 vAt;
void main() { vAt = aCorner; gl_Position = vec4(aCorner, 1.0, 1.0); }`,bp,{uUnproject:{value:new Ke}})),this.sky.material.depthWrite=!1,this.sky.renderOrder=10,this.world.scene.add(this.sky),e.append(this.canvas),e.tabIndex<0&&(e.tabIndex=0),this.rig=new fa(e,this.world,this.pageLook,this.setup.reducedMotion,{tap:(o,s)=>this.tap(o,s),grab:o=>this.grabbed(o),caught:o=>this.emit("caught",{on:o}),middle:()=>this.act(),moved:()=>this.wake(),land:(o,s,a)=>this.emit("land",{x:o,z:s,heading:a}),rise:()=>{this.setMode("fly",void 0,xp)}}),this.pad=new da({sticks:o=>this.push(o),press:o=>this.emit("button",{button:o})}),this.pins=new Ea(e,o=>{let s=this.pins.get(o);s&&this.emit("pick",{place:o,x:s.x,z:s.z,screenX:0,screenY:0})},()=>{this.dirty=!0,this.wake()}),this.signs=new Aa(this.gl),this.world.scene.add(this.signs.group),this.world.onSigns=(o,s)=>this.signs.set(o,s),this.world.onSignsShow=(o,s)=>this.signs.show(o,s),this.resize(),this.rig.apply(),this.gl.extensions.has("KHR_parallel_shader_compile")?await this.gl.compileAsync(this.world.scene,this.rig.camera):this.gl.compile(this.world.scene,this.rig.camera),await Xi(),this.sun.drawFar(),this.sun.follow(new P(this.pageLook.x,25,this.pageLook.z),400,!0),await Xi(),this.canvas.addEventListener("webglcontextlost",this.lost),this.canvas.addEventListener("webglcontextrestored",this.found),document.addEventListener("visibilitychange",this.wake),this.live=!0,this.draw(),this.canvas.style.opacity="1",t?.(1),this.wake(),this.emit("ready",{}),this.loader.ground().then(o=>{this.dead||(this.world.sharpen(o.far,o.kinds,o.slabs),this.beds.ground(o.far,Nn))},()=>{}),this.loader.marks().then(o=>{if(this.dead)return;this.lines=new Sa(o,this.q),this.world.scene.add(this.lines.mesh),this.world.lay(o.paving);let s=Qp(o.iron);this.world.scene.add(s.mesh),this.q.fineShadows&&this.sun.scene.add(s.cast),this.sun.stale=!0,this.beds.leave(o.spots,o.bare,o.shrubs,o.hand,o.dug),this.beds.sow(o.blooms),this.lamps=o.lamps,this.lightLamps(),this.marksIn=!0,this.dirty=!0,this.wake()},()=>{this.marksIn=!0}),this.gauge(),this}async measure(){let e=this.gl.getContext(),t=new Uint8Array(4),i=[];for(let o=0;o<6&&!this.dead;o++){let s=performance.now();this.draw(),e.readPixels(0,0,1,1,e.RGBA,e.UNSIGNED_BYTE,t),o&&i.push(performance.now()-s),await Xi()}let r=i.sort((o,s)=>o-s)[2]??99;return this.priced={ms:r,ratio:this.ratio},this.retune(),r}async rested(e){for(let t=performance.now();!this.dead&&performance.now()-t<e;)await new Promise(i=>setTimeout(i,200)),(document.hidden||this.rig.busy||this.world.busy||this.sun.fading||performance.now()-this.lastMoved<300)&&(t=performance.now())}async gauge(){let e=navigator.connection,t=_m(),i=this.gl.getContext(),r=navigator.deviceMemory??8,o=!!e?.saveData,s=r>=8&&!o&&i.getParameter(i.MAX_ARRAY_TEXTURE_LAYERS)>=this.world.stats().campus;if(await new Promise(h=>setTimeout(h,900)),await this.rested(300),t){this.climb.take(zo[0]);let h=zo.find(u=>u.name==="contact"&&u.from.includes(t.name));return h&&!o&&/[?&]contact=1/.test(location.search)&&(this.climb.take(h),this.corners(!0)),this.world.finer=!o&&t.fineReach>0,this.world.idle=this.world.finer&&!/[?&]idle=0/.test(location.search),this.world.again()}let a=await this.measure(),l=()=>this.loader.traffic.bytes*8/Math.max(1,this.loader.traffic.ms)/1e3,c=()=>this.loader.traffic.bytes>3e5&&l()>8;if(this.gauged={frame:a,megabits:l()},!this.dead){if(a>30){let h=Rr[this.q.name==="high"?"mid":"low"];return this.settleFor({...this.q,tileReach:h.tileReach,groundReach:h.groundReach,closeReach:h.closeReach,budget:h.budget,fineReach:0,maxRatio:Math.min(this.q.maxRatio,1.5)})}if(s&&this.q.name==="high"&&a<=ra&&c()?this.settleFor(Rr.top):this.settleFor(this.q,!s),!(o||!this.q.fineReach)){for(this.world.idle=!0;!this.dead&&this.climb.open(this.plain.name);){await this.rested(1200);let h=this.climb.next(this.plain.name,performance.now());if(!h||this.dead){await new Promise(u=>setTimeout(u,3e3));continue}if(a=await this.measure(),this.gauged={frame:a,megabits:l()},a>ra||h.name==="whole"&&!(s&&c())){if(h.name==="whole"&&!s){this.climb.take(h);continue}let u=this.look();for(;!this.dead&&Math.hypot(this.look().x-u.x,this.look().z-u.z)<30&&!(h.name==="whole"&&c()&&a<=ra);)await new Promise(d=>setTimeout(d,1500));continue}this.climb.take(h),h.name==="curves"?(this.world.finer=!0,this.world.again()):await this.apply(h.name==="whole"?Rr.top:this.plain)}this.world.use(this.q)}}}gauged=null;climb=new ia;plain;settleFor(e,t=!0){this.plain=e,this.q=this.climb.over(e),this.world.use(this.q,t)}async apply(e){let t=this.q,i=this.climb.over(e),r=i.surface!==t.surface?await aa(this.gl,i.surface,Xi):null;this.dead||(this.plain=e,this.q=i,this.sun.size(i.shadowNear),this.corners(i.contact&&/[?&]contact=1/.test(location.search)),(r||i.treeReach!==t.treeReach)&&this.under(()=>{r&&(this.surfaces.dispose(),this.surfaces=r,Re.uSurfaces.value=r.texture),this.trees.far(i.treeReach)}),this.world.use(i,i.name!=="high"),this.dirty=!0,this.wake())}async corners(e){e!==this.contact.on&&(e?await this.contact.ready(this.world.scene,this.rig.camera):this.contact.on=!1,this.dirty=!0,this.wake())}ease(){let e=this.climb.back(performance.now());if(e){if(e.name==="curves")return this.world.finer=!1,this.world.again();e.name!=="whole"&&this.apply(this.plain)}}get calm(){return!this.world.busy&&!this.sun.fading&&!this.sun.busy&&!this.beds.busy&&!this.rig.busy&&!this.moving&&Re.uMarks.value===1}on(e,t){let i=this.handlers[e]??=new Set;return i.add(t),()=>{i.delete(t)}}emit(e,t){for(let i of this.handlers[e]??[])i(t)}grabbed(e){this.playing=!1,this.emit("grab",e?{look:e}:{})}wake=()=>{!this.raf&&this.live&&!this.dead&&!document.hidden&&(this.last=performance.now(),this.raf=requestAnimationFrame(this.frame))};frame=e=>{if(this.raf=0,this.dead||document.hidden)return;if(this.moving&&this.pace.half&&e-this.last<this.pace.beat*1.5)return void(this.raf=requestAnimationFrame(this.frame));let t=Math.min(.05,Math.max(.001,(e-this.last)/1e3)),i=e-this.last;if(this.last=e,this.litAt){let c=Math.min(1,Math.max(0,(e-this.litAt-1500)/1200));Re.uLift.value.y=1-.86*c*c*(3-2*c),c===1&&(this.litAt=0),c>0&&(this.dirty=!0)}this.marksIn&&Re.uMarks.value<1&&(Re.uMarks.value=Math.min(1,Re.uMarks.value+t/.6),this.dirty=!0);let r=this.world.tick(t),o=this.sun.tick(t),s=this.contact.tick(t);(r||o||s||this.beds.busy||this.sun.busy)&&(this.dirty=!0);let a=this.rig.tick(e,t);a&&(this.lastMoved=e,this.settled=!1,this.keepUp(i,e)),(a||this.dirty)&&this.draw();let l=this.rig.pose().heading;Math.abs(l-this.faced)>.01&&this.emit("heading",{heading:this.faced=l}),(this.rig.mode==="walk"||this.told)&&this.tellWalk(),!this.raf&&(a||this.rig.busy||this.world.fading||this.sun.fading||s||this.dirty||this.marksIn&&Re.uMarks.value<1||this.litAt||this.beds.busy||this.sun.busy||!this.settled&&e-this.lastMoved<900)&&(this.raf=requestAnimationFrame(this.frame)),!this.settled&&!this.rig.busy&&e-this.lastMoved>(this.moving?380:180)&&(this.settled=!0,this.sharpen(),this.emit("settle",this.look()))};keepUp(e,t){if(this.frames.push(e),this.frames.length>240&&this.frames.shift(),!this.moving){if(++this.steps<2)return;this.moving=!0,this.pace.begin(),this.ratio!==this.pace.ratio&&this.setRatio(this.pace.ratio);return}this.pace.frame(e,t)&&(this.flown=!0,this.setRatio(this.pace.ratio)),this.pace.over>1&&(this.pace.over=0,this.tooMuch=!0)}moving=!1;steps=0;tooMuch=!1;drawnAt=0;pace=new ca(1,1);priced=null;retune(e=!1){let t=pp(this.top,this.host.clientWidth||1,this.host.clientHeight||1,this.q.rich,this.priced);this.pace.limit(this.top,e||!this.flown?t:Math.min(t,this.pace.ratio))}flown=!1;get top(){return Math.min(devicePixelRatio,this.q.maxRatio)}setRatio(e){e!==this.ratio&&(this.ratio=e,this.gl.setPixelRatio(e),this.dirty=!0)}sharpen(){this.moving=!1,this.steps=0,this.tooMuch&&(this.tooMuch=!1,this.ease()),!(this.ratio>=this.top)&&(this.under(()=>this.gl.setPixelRatio(this.top)),this.ratio=this.top)}under(e){this.draw();let t=document.createElement("canvas");t.width=this.canvas.width,t.height=this.canvas.height,t.getContext("2d").drawImage(this.canvas,0,0),t.style.cssText="position:absolute;inset:0;width:100%;height:100%;pointer-events:none",t.setAttribute("aria-hidden","true"),this.canvas.after(t),e(),this.draw(),t.animate([{opacity:1},{opacity:0}],{duration:300,easing:"ease-out",fill:"forwards"}).finished.finally(()=>t.remove())}draw(){this.dirty=!1;let{gl:e,rig:t,world:i}=this,r=t.camera;e.info.reset(),t.apply();let o=r.position,s=t.mode==="walk",a=s?new P(o.x,o.y-1.7,o.z):new P(t.look.x,i.groundAt(t.look.x,t.look.z),t.look.z);Re.uEye.value.copy(o);let l=Math.min(1,Math.max(0,(58-r.fov)/20));if(Re.uClear.value.set(1.8+l*(Math.min(11,t.look.distance*.42)-1.8),3+l*(Math.min(3,t.look.distance*.1)-3)),i.wait=this.sun.fading,s&&r.getWorldDirection(i.facing),i.stream(o,a,t.goal),this.lines?.follow(o,r,this.host.clientHeight*this.ratio),this.layRoute(),this.trees.follow(o,(c,h)=>i.groundAt(c,h)),this.beds.follow(o,(c,h)=>i.groundAt(c,h),(c,h)=>i.topAt(c,h)),Re.uSun.value.y>0){let c=new P;r.getWorldDirection(c);let h=s?75:Math.min(700,Math.max(60,o.distanceTo(a)*.72)),u=s?a.clone().addScaledVector(c,45):a;this.sun.follow(u,h,this.relit),this.relit=!1}this.sky.material.uniforms.uUnproject.value=r.matrixWorld.clone().multiply(r.projectionMatrixInverse),this.contact.draw(i.scene,r,o.y-i.groundAt(o.x,o.z)),e.setRenderTarget(null),e.clear(!0,!0,!1),e.render(i.scene,r),this.front.children.length&&e.render(this.front,r),this.pins.place(r,this.host.clientWidth,this.host.clientHeight,(c,h)=>i.groundAt(c,h),o,s?(c,h)=>i.sees(o,c,h):void 0)}look(){let e=this.rig;return e.mode!=="walk"?{...e.look}:{x:e.walk.x,z:e.walk.z,distance:0,heading:(e.walk.heading%360+360)%360,tilt:90+e.walk.pitch}}async moveTo(e,t){this.dead&&(t={...t,cut:!0}),this.rig.mode==="walk"&&await this.setMode("fly");let i=this.rig.flyTo(e,t);return this.wake(),i}show(e,t){if(e==="campus")return this.moveTo(this.fit(El),t);if("building"in e){let i=this.world.meta.buildings.find(u=>u[0]===e.building);if(!i)return Promise.resolve("done");let[,r,o,s,a,l,c]=i,h=this.reach(Math.max(s*1.08,(l-a)*1.25));return this.moveTo({x:r,z:o,distance:h,...this.side({x:r,z:o,radius:s,low:a,high:l,front:c,inside:!0},h)},t)}if(e.points.length===1){let[i,r]=e.points[0],o=e.around??34,s=this.world.topAt(i,r),a=this.reach(o);return this.moveTo({x:i,z:r,distance:a,...this.side({x:i,z:r,radius:o*.5,low:s,high:s+Math.min(8,o*.35),front:null,inside:!1},a)},t)}return this.moveTo(this.frameAll(e.points,!!e.way),t)}frameAll(e,t){let i=Math.PI/180,r=this.rig.room(t?34:26),o=this.rig.look.heading,s=42,a=e.map(([h,u])=>new P(h,this.world.groundAt(h,u)+1,u)),l={x:0,z:0,distance:1e9,heading:o,tilt:s},c=1/0;for(let h of t?Array.from({length:24},(u,d)=>d*15):[o]){let u=h*i,d=(s-90)*i,p=new P(Math.sin(u)*Math.cos(d),Math.sin(d),-Math.cos(u)*Math.cos(d)),g=new P(Math.cos(u),0,Math.sin(u)),v=g.clone().cross(p),m=-1/0,f=1/0,x=-1/0,_=1/0;for(let C of a){let F=C.dot(g),D=C.dot(v),k=C.dot(p);m=Math.max(m,F-r.right*k),f=Math.min(f,F+r.left*k),x=Math.max(x,D-r.up*k),_=Math.min(_,D+r.down*k)}let y=Math.min((f-m)/(r.left+r.right),(_-x)/(r.up+r.down)),b=g.clone().multiplyScalar((f+m+(r.right-r.left)*y)/2).addScaledVector(v,(x+_+(r.up-r.down)*y)/2).addScaledVector(p,y),A=b.clone(),T=0;for(let C=0,F=a[0].y;C<3;C++,F=this.world.groundAt(A.x,A.z))A.copy(b).addScaledVector(p,T=(F-b.y)/p.y);let L=Math.abs((h-o+540)%360-180)/180,S=t&&a[0].dot(p)>a[a.length-1].dot(p)?.12:0,w=Math.max(T,90)*(1+.1*L+S);w<c&&([c,l]=[w,{x:A.x,z:A.z,distance:Math.max(90,T),heading:h,tilt:s}])}return l}reach(e){let t=this.host.clientWidth||1,i=this.host.clientHeight||1,r=Math.tan(38*Math.PI/360),o=Math.min(1,t/i*1);return Math.max(32,e/(r*o)*1.12)}aim=null;side(e,t){this.aim??=new ta(this.world,()=>this.trees.data);let i=Re.uSun.value;return this.aim.best(e,t,this.rig.look.heading,i)}fit(e){let t=this.host.clientWidth||1,i=this.host.clientHeight||1;return{...e,distance:e.distance*Math.min(1.9,Math.max(1,1.15/(t/i)))}}zoom(e){this.rig.zoomBy(.6**e),this.wake()}turn(e){this.rig.turnBy(e),this.wake()}north(){this.rig.mode!=="walk"&&this.moveTo({heading:0},{seconds:.6})}setCover(e){this.cover=e,this.rig.setCover(e),this.pins.setCover(e),this.wake()}setPins(e){this.pins.set(e),this.dirty=!0,this.wake()}highlight(e){let t=e?.building?this.world.meta.buildings.findIndex(i=>i[0]===e.building):-1;Re.uLift.value.set(t,t<0?0:1,0,0),this.litAt=t<0?0:performance.now(),this.pins.highlight(e?.place??null),this.dirty=!0,this.wake()}layRoute(){let e=this.route;if(!e||e.laid===this.world.landed)return;e.laid=this.world.landed;let t=e.mesh.geometry,i=t.getAttribute("aPos"),r=t.getAttribute("aSide");for(let o=0;o<i.count;o++){let s=(o>>1)*3,a=e.line[s],l=e.line[s+2];i.setY(o,Math.max(e.line[s+1],this.world.groundAt(a,l,!0),this.world.groundAt(a+r.getX(o)*.375,l+r.getY(o)*.375,!0)))}i.needsUpdate=!0,this.dirty=!0}setRoute(e){if(this.route&&(this.world.scene.remove(this.route.mesh),this.front.remove(this.route.ghost),this.route.mesh.geometry.dispose(),this.route.mesh.material.dispose(),this.route.ghost.material.dispose(),this.route=null,this.rig.setRail(null)),this.playing=!1,this.playedTo=this.strolled=0,this.mark(null),e&&e.line.length>=6){let{line:t,at:i}=xm(e.line),r=i.length,o=new Float32Array(r*6),s=new Float32Array(r*6),a=[],l=new Float32Array(r*2),c=this.stairShare(e,t,i);for(let f=0;f<r;f++){let x=Math.max(0,f-1),_=Math.min(r-1,f+1),y=t[_*3]-t[x*3],b=t[_*3+2]-t[x*3+2],A=Math.hypot(y,b)||1;for(let T of[0,1])o.set([t[f*3],t[f*3+1],t[f*3+2]],(f*2+T)*3),s.set([-b/A*(T?1:-1),y/A*(T?1:-1),i[f]],(f*2+T)*3),l[f*2+T]=c[f];f+1<r&&a.push(f*2,f*2+1,f*2+2,f*2+2,f*2+1,f*2+3)}let h=new it;h.setAttribute("aPos",new ye(o,3)),h.setAttribute("aSide",new ye(s,3)),h.setAttribute("aStair",new ye(l,1)),h.setIndex(a);let u={value:0},d=f=>{let x=wt(Ep,Sp,{uGhost:{value:f?1:0},uProgress:u,uLength:{value:i[r-1]}},{side:ct});x.transparent=!0,x.depthWrite=!1,x.depthTest=!f;let _=new je(h,x);return _.frustumCulled=!1,_.renderOrder=f?1:8,_},p=d(!1),g=d(!0);this.world.scene.add(p),this.front.add(g);let v=0,m=e.steps.map((f,x)=>{let _=e.line[f.point*3],y=e.line[f.point*3+2],b=v,A=1e9;for(let T=v;T<r;T++){let L=Math.hypot(t[T*3]-_,t[T*3+2]-y);if(L<A)[A,b]=[L,T];else if(A<3&&L>A+12)break}return v=x===e.steps.length-1?r-1:b,{point:v,heading:f.heading}});this.route={line:t,at:i,steps:m,mesh:p,ghost:g,progress:u,laid:-1},this.rig.setRail({line:t,at:i}),this.layRoute()}this.dirty=!0,this.wake()}mark(e,t=2.6){if(!e)return void(this.puck&&(this.puck.visible=!1));if(!this.puck){let r=new it,o=wt(wp,Mp,{uAt:{value:new Je},uSize:{value:1}},{side:ct});r.setAttribute("aPos",new ye(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),r.setIndex([0,1,2,0,2,3]),o.transparent=!0,o.depthWrite=o.depthTest=!1,this.puck=new je(r,o),this.puck.frustumCulled=!1,this.puck.renderOrder=3,this.front.add(this.puck)}let i=this.puck.material.uniforms;this.puck.visible=!0,i.uAt.value.set(e.x,this.world.groundAt(e.x,e.z),e.z,e.heading*Math.PI/180),i.uSize.value=t}stairShare(e,t,i){let r=new Float32Array(i.length);for(let[o,s]of e.stairs){let a=[e.line[o*3],e.line[o*3+2]],l=[e.line[s*3],e.line[s*3+2]],c=(h,u)=>{let d=0,p=1e9;for(let g=0;g<i.length;g++){let v=Math.hypot(t[g*3]-h,t[g*3+2]-u);v<p&&([p,d]=[v,g])}return d};for(let h=c(a[0],a[1]);h<=c(l[0],l[1]);h++)r[h]=1}return r}along(e){let{line:t,at:i}=this.route,r=i[i.length-1],o=Math.min(r,Math.max(0,e)),s=1;for(;s<i.length-1&&i[s]<o;)s++;let a=(o-i[s-1])/Math.max(.001,i[s]-i[s-1]),l=d=>t[(s-1)*3+d]+(t[s*3+d]-t[(s-1)*3+d])*a,c=s;for(;c<i.length-1&&i[c]<o+14;)c++;let h=l(0),u=l(2);return{x:h,y:l(1),z:u,heading:Math.atan2(t[c*3]-h,-(t[c*3+2]-u))*180/Math.PI}}clear(e,t,i,r,o){let s=i*Math.PI/180,a=this.world.groundAt(e,t)+1.5;for(let l=o;l>6;l-=6){let c=Math.sin(l*Math.PI/180),h=Math.cos(l*Math.PI/180),u=!0;for(let d=3;d<=r+2&&u;d+=2.5)u=this.world.topAt(e-Math.sin(s)*d*c,t+Math.cos(s)*d*c)<a+d*h-1;if(u)return l}return 6}showStep(e,t){let i=this.route,r=i?.steps[e];if(!i||!r)return Promise.resolve("done");this.playing=!1;let o=Math.min(i.line.length/3-1,r.point);this.mark({x:i.line[o*3],z:i.line[o*3+2],heading:r.heading});let s=i.at[i.at.length-1],{x:a,z:l}=this.along(Math.max(Math.min(9,s*.3),Math.min(s-Math.min(10,s*.3),i.at[o]))),c=r.heading*Math.PI/180,h=r.heading,u=0,d=-1/0;for(let p of[0,20,-20,40,-40,60,-60,80,-80]){let g=Math.min(this.clear(a,l,r.heading+p,66,62),this.clear(a+Math.sin(c)*12,l-Math.cos(c)*12,r.heading+p,74,62)),v=g-Math.abs(p)*.42;v>d&&([d,h,u]=[v,r.heading+p,g])}return this.moveTo({x:a,z:l,heading:h,distance:66,tilt:u},t)}previewRoute(e){if(this.playing=e,!e)return this.rig.stop();let t=this.route;if(!t)return;let i=t.at[t.at.length-1],r=this.playedTo>=.995?0:this.playedTo,o=Math.min(70,Math.max(9,i/13))*(1-r);(async()=>{let s=this.along(r*i),a={x:s.x,z:s.z,heading:s.heading,distance:78,tilt:this.clear(s.x,s.z,s.heading,78,64)};if(await this.moveTo(a)!=="done"||!this.playing)return;let l=s.heading,c=a.tilt,h=0;await this.rig.lead(o,d=>{let p=r+(1-r)*(d<.04?d*d*12.5+0:d),g=this.along(Math.min(1,p)*i),v=(d-h)*o;h=d,l+=(((g.heading-l)%360+540)%360-180)*(1-Math.exp(-v*1.6));let m=64;for(let x of[0,12,26]){let _=this.along(Math.min(1,p)*i+x);m=Math.min(m,this.clear(_.x,_.z,l,78,64))}c+=(m-c)*(1-Math.exp(-v*(m<c?2.4:.8))),this.rig.looking&&([l,c]=[this.rig.look.heading,this.rig.look.tilt]),this.rig.setLook({x:g.x,z:g.z,heading:l,distance:78,tilt:c}),this.mark({x:g.x,z:g.z,heading:g.heading},3),t.progress.value=p*i,this.playedTo=p;let f=0;t.steps.forEach((x,_)=>{t.at[Math.min(t.at.length-1,x.point)]<=p*i+6&&(f=_)}),this.emit("progress",{at:p,step:f})})==="done"&&(this.playing=!1,this.playedTo=1,this.emit("progress",{at:1,step:t.steps.length-1}))})(),this.wake()}setMe(e){this.pins.setMe(e),this.dirty=!0,this.wake()}setWalks(e){this.rig.walks=e}take(e){let t=this.rig.take(e);return this.wake(),t}tellWalk(){let e=this.rig,t=e.mode==="walk"?e.foot():null,i=!e.busy;if(e.mode!=="walk"||!e.walks)return void(this.told=null);let r=this.told,{x:o,z:s}=e.walk;r&&r.still===i&&Math.hypot(r.x-o,r.z-s)<(i?.05:.4)||(this.told={x:o,z:s,still:i},this.emit("walk",{x:o,z:s,heading:e.walk.heading,exits:t?e.ways(e.walks.exits(t)):i?e.across():[],still:i}))}told=null;setMode(e,t,i){let r=this.rig.mode,o=this.rig.setMode(e,t,{},i);return r!==e&&this.emit("mode",{mode:e}),this.wake(),o}setSeason(e){Re.uFall.value=e==="fall"?1:0,this.dirty=!0,this.wake()}relit=!1;setDaylight(e){this.setLight(e),this.relit=!0,this.world.farOnly(!0),this.sun.drawFar(),this.world.farOnly(!1),this.dirty=!0,this.wake()}lightLamps(){!this.lamps||!Re.uNight.value||Re.uLamps.value||(Re.uLamps.value=cp(this.lamps,[we,Ce,xt-we,Dt-Ce],(e,t)=>this.world.groundAt(e,t,!0)))}setLight(e){let t=lp[e];Re.uSun.value.copy(hp(t.sun));for(let[i,r]of[["uSunColor",t.sunColor],["uZenith",t.zenith],["uHorizon",t.horizon],["uBounce",t.bounce]])Re[i].value.setRGB(...r,ri);Re.uExposure.value=t.exposure,Re.uSkyGain.value=t.sky,Re.uNight.value=t.night,this.lightLamps(),Re.uHaze.value=t.haze}push(e){this.rig.sticks=e,this.wake()}act(){let e=this.host.getBoundingClientRect(),t=this.cover,i=e.left+(e.width+t.left-t.right)/2,r=e.top+(e.height+t.top-t.bottom)/2;this.tap(i,this.rig.mode==="walk"&&!this.buildingAt(i,r)?r+e.height*.13:r)}tap(e,t){let i=this.pins.under(e,t),r=i===null?void 0:this.pins.get(i);if(i!==null&&r)return this.emit("pick",{place:i,x:r.x,z:r.z,screenX:e,screenY:t});let o=this.buildingAt(e,t),s=o?.startsWith("@")?o.slice(1):null,a=s===null?o:null,l=this.rig.groundUnder(e,t);if(s&&l)return this.emit("pick",{place:s,x:l.x,z:l.z,screenX:e,screenY:t});if(!(this.rig.mode==="walk"&&l&&(!a||l.distanceTo(this.rig.camera.position)<60)&&(this.rig.walkTo(l.x,l.z),this.wake(),!a)))if(a){let c=this.world.meta.buildings.find(h=>h[0]===a);this.emit("pick",{building:a,x:c[1],z:c[2],screenX:e,screenY:t})}else l&&this.emit("pick",{x:l.x,z:l.z,screenX:e,screenY:t})}buildingAt(e,t){let{gl:i,world:r,rig:o}=this,s=this.host.getBoundingClientRect(),a=o.camera;this.pickMaterial??=wt(na,`in vec3 vPos;
flat in float vWho;
out vec4 color;
void main() { float n = vWho + 1.0; color = vec4(mod(n, 256.0), floor(n / 256.0), 0.0, 255.0) / 255.0; }`),this.pickTarget??=new vt(1,1,{format:at,type:ht,generateMipmaps:!1});let l=a.projectionMatrix.clone(),c=s.width,h=s.height,u=(e-s.left)/c*2-1,d=1-(t-s.top)/h*2,p=a.projectionMatrix,g=p.elements;for(let b=0;b<4;b++){let A=g[b*4+3];g[b*4]=(g[b*4]-u*A)*c,g[b*4+1]=(g[b*4+1]-d*A)*h}let v=b=>b.material===r.building||b.material===r.buildingFade,m=r.scene.children.filter(b=>!v(b)&&b.visible),f=r.scene.children.filter(b=>v(b)),x=f.map(b=>b.material);m.forEach(b=>b.visible=!1),f.forEach(b=>b.material=this.pickMaterial),i.setRenderTarget(this.pickTarget),i.setClearColor(0,0),i.clear(!0,!0,!1),i.render(r.scene,a);let _=new Uint8Array(4);i.readRenderTargetPixels(this.pickTarget,0,0,1,1,_),i.setRenderTarget(null),m.forEach(b=>b.visible=!0),f.forEach((b,A)=>b.material=x[A]),a.projectionMatrix.copy(l);let y=_[0]+_[1]*256-1;return y>=r.meta.site.first&&y<6e4?`@${r.meta.site.ids[y-r.meta.site.first]??""}`:y>=0&&y<r.meta.buildings.length?r.meta.buildings[y][0]:null}lost=e=>{e.preventDefault(),cancelAnimationFrame(this.raf),this.raf=0,this.dead=!0,this.world.empty(),this.waiting=setTimeout(()=>this.dead&&this.emit("failed",{reason:"the graphics did not come back"}),4e3)};found=async()=>{clearTimeout(this.waiting);try{this.surfaces=await aa(this.gl,this.q.surface,Xi),Re.uSurfaces.value=this.surfaces.texture,await this.trees.bake(Xi),this.world.farOnly(!0),this.sun.drawFar(),this.world.farOnly(!1),this.dead=!1,this.dirty=!0,this.wake()}catch(e){this.emit("failed",{reason:String(e)})}};resize(){let e=this.host.clientWidth||1,t=this.host.clientHeight||1;this.ratio=this.top,this.gl.setPixelRatio(this.ratio),this.gl.setSize(e,t,!1),this.moving=!1,this.steps=0,this.retune(!0),this.dirty=!0,this.wake()}async walkRoute(){let e=this.route,t=this.rig.walk;if(!e)return"done";let i=e.at[e.at.length-1],r=this.rig.onRoute??this.strolled*i;r>i-1.5&&(r=0);let o=this.along(r),s=this.rig.mode==="walk"?Math.hypot(o.x-t.x,o.z-t.z):1/0;if(s>40&&await this.setMode("walk",{x:o.x,z:o.z,heading:o.heading}),this.route!==e||this.rig.mode!=="walk")return"interrupted";let a=Math.max(1,(i-r)/9),l=Math.min(.3,1.2/a),c={x:t.x,z:t.z},h=s>40?0:Math.min(3,s/5),u=0,d=await this.rig.lead(a+l*a+h,p=>{let g=p*(a*(1+l)+h),v=g-u,m=Math.max(0,g-h)/a,f=r+(i-r)*Math.min(1,m<2*l?m*m/(4*l):m-l);u=g;let x=this.rig.carry(f),_=h?Math.max(0,1-g/h)**2:0;[t.x,t.z]=[x.x+(c.x-o.x)*_,x.z+(c.z-o.z)*_],this.strolled=f/i;let y=this.along(Math.min(i,f+7)),b=Math.atan2(y.x-x.x,x.z-y.z)*180/Math.PI;if(this.rig.looking||i-f<2)return;let A=1-Math.exp(-v*3);t.heading+=(((b-t.heading)%360+540)%360-180)*A,t.pitch*=1-A});return d==="done"&&(this.strolled=0),d}strolled=0;get walked(){return this.strolled}walkAlong(e,t){let{line:i,at:r}=xm(e.flatMap(([h,u])=>[h,this.world.groundAt(h,u),u])),o=r[r.length-1],s=this.rig.walk,a=1,l=1,c=this.rig.follow(t,h=>{let u=h*o;for(;a<r.length-1&&r[a]<u;)a++;for(;l<r.length-1&&r[l]<u+7;)l++;let d=(u-r[a-1])/Math.max(.001,r[a]-r[a-1]);s.x=i[(a-1)*3]+(i[a*3]-i[(a-1)*3])*d,s.z=i[(a-1)*3+2]+(i[a*3+2]-i[(a-1)*3+2])*d;let p=Math.atan2(i[l*3]-s.x,-(i[l*3+2]-s.z))*180/Math.PI,g=((p-s.heading)%360+540)%360-180;h<.97&&(s.heading+=g*.06),s.pitch*=.95});return this.wake(),c}stats(){let e=this.gl.info,t=[...this.frames].sort((r,o)=>r-o),i=r=>t[Math.min(t.length-1,Math.floor(t.length*r))]??0;return{quality:this.q.name,bytes:this.loader.bytes,ratio:+this.ratio.toFixed(2),calls:e.render.calls,triangles:e.render.triangles,geometries:e.memory.geometries,textures:e.memory.textures,frame:{middle:i(.5),p95:i(.95),worst:i(1)},gauged:this.gauged,steps:this.climb.taken.map(r=>r.name),...this.world.stats()}}destroy(){this.dead=!0,clearTimeout(this.waiting),cancelAnimationFrame(this.raf),document.removeEventListener("visibilitychange",this.wake),this.setRoute(null),this.rig?.dispose(),this.pad?.dispose(),this.pins?.dispose(),this.signs?.dispose(),this.trees?.dispose(),this.beds?.dispose(),Re.uLamps.value?.dispose(),Re.uLamps.value=null,this.sun?.dispose(),this.world?.dispose(),this.surfaces?.dispose(),this.loader.destroy(),this.gl.dispose(),this.canvas.remove()}};function xm(n){let e=[];for(let s=0;s<n.length;s+=3){let a=new P(n[s],n[s+1],n[s+2]);(!e.length||e[e.length-1].distanceTo(a)>.05)&&e.push(a)}let t=e;for(let s=0;s<2&&t.length>2;s++){let a=[t[0]];for(let l=0;l+1<t.length;l++){let c=t[l],h=t[l+1],u=Math.min(.25,2.2/Math.max(.01,c.distanceTo(h)));l>0&&a.push(c.clone().lerp(h,u)),l+2<t.length&&a.push(c.clone().lerp(h,1-u))}a.push(t[t.length-1]),t=a}let i=[],r=[],o=0;for(let s=0;s<t.length;s++)if(s){let a=t[s-1],l=t[s],c=a.distanceTo(l),h=Math.max(1,Math.ceil(c/2));for(let u=1;u<=h;u++){let d=a.clone().lerp(l,u/h);i.push(d.x,d.y,d.z),r.push(o+c*u/h)}o+=c}else i.push(t[0].x,t[0].y,t[0].z),r.push(0);return{line:new Float32Array(i),at:new Float32Array(r)}}var Vv=n=>new Ql(n).start(),kC=Vv;export{kC as default,Vv as makeView};
