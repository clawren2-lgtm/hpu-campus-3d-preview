var tm=Object.defineProperty;var Xi=(n,e,t)=>()=>{if(t)throw t[0];try{return n&&(e=n(n=0)),e}catch(i){throw t=[i],i}};var im=(n,e)=>{for(var t in e)tm(n,t,{get:e[t],enumerable:!0})};var zd,kd=Xi(()=>{zd={about:"The one place that says how map coordinates become scene coordinates. Read by pipeline/common.py and by the TypeScript code.",crs:"EPSG:6543, NAD83(2011) North Carolina, US survey feet. Heights NAVD88 (GEOID18), US survey feet.",metersPerFoot:.3048006096012192,originEastFt:1706050,originNorthFt:810190,originHeightFt:800,axes:"x is meters east of the origin, y is meters up from the origin height, z is meters south of the origin. three.js convention.",boundary:{south:35.966,north:35.9885,west:-80.0065,east:-79.9895},core:{south:35.9665,north:35.9825,west:-80.0065,east:-79.9895},lonLatShiftFt:[1.8,-2.6],lonLat:"WGS84 longitude and latitude go through EPSG:4326 to EPSG:6543 in pyproj with no datum shift, then move by lonLatShiftFt (east, north). Proof in docs/COORDINATES.md.",lonLatFormula:{about:"u = (lon - lon0) * 100, v = (lat - lat0) * 100, then x and z are the six numbers times 1, u, v, u*v, u*u, v*v. The way back uses s = x / 1000, t = z / 1000.",lon0:-79.9984,lat0:35.977,x:[-443.08228094,901.81023683,11.1588345,-.11176342,45666e-8,2164e-8],z:[-554.36450644,9.07017539,-1109.47702067,-.00112364,-.04542188,-.00215269],lon:[.004974272706,.01108701041,.0001109546243,-1238288833e-15,1245065891e-17,-1245065898e-17],lat:[-.004956066979,9019238988e-14,-.009012365779,-9803289178e-18,-5033066605e-16,-1581024486e-17]}}});var ET,Te,wt,Ce,It,Qe,Lt,Er,or=Xi(()=>{"use strict";kd();ET=zd.lonLatFormula,Te=-1280,wt=384,Ce=-1920,It=768,Qe=128,Lt=13,Er=21});var _g,bt,Et,ra,yg,rp,Dn,gl=Xi(()=>{"use strict";or();_g=512,bt=_g,Et=bt+1,ra=Qe/bt,yg=(n,e)=>(n%e+Math.floor(n/e))%2,rp=n=>n?[[bt,0,0,bt,bt,bt],[0,bt,bt,0,0,0]]:[[0,0,bt,bt,bt,0],[bt,bt,0,0,0,bt]],Dn=class{x;z;y;east;south;idx;count=0;flip;table;mask;x0;z0;constructor(e,t,i,r,o,s){this.flip=yg(t,i),this.x0=r,this.z0=o;let a=e.low.length+4,l=1024;for(;l<a*2;)l*=2;this.mask=l-1,this.table=new Int32Array(l).fill(-1),this.x=new Uint16Array(a),this.z=new Uint16Array(a),this.y=new Float32Array(a),this.east=new Int8Array(a),this.south=new Int8Array(a);let c=new Int32Array(Et*Et),u=new Uint8Array(Et*Et),h=[];[0,bt,bt*Et,bt*Et+bt].forEach((v,_)=>{c[v]=e.corners[_],u[v]=1,this.put(v%Et,Math.floor(v/Et),e.corners[_])});let f=e.moved,m=new Uint16Array(f?.which.length?Et*Et:0),g=0,x=0,p=0,d=new Int32Array(384*4);for(let v of rp(this.flip)){let _=0,y=(S,A,T,L,w,M,P)=>{d[_++]=A*Et+S,d[_++]=L*Et+T,d[_++]=M*Et+w,d[_++]=P};for(y(v[0],v[1],v[2],v[3],v[4],v[5],0);_;){let S=d[--_],A=d[--_],T=d[--_],L=d[--_],w=L%Et,M=(L-w)/Et,P=T%Et,D=(T-P)/Et,F=A%Et,N=(A-F)/Et,O=(w+P)%2===0&&(M+D)%2===0,k=O?e.marks[g>>2]>>(g&3)*2&3:0;O&&g++;let X=k>=s;if(!X&&!S&&h.push(this.find(w,M),this.find(P,D),this.find(F,N)),!k)continue;let G=(w+P)/2,J=(M+D)/2,Q=J*Et+G;if(!u[Q]){let fe=e.low[x]|e.high[x]<<8;f&&f.which[p]===x&&(m[Q]=f.east[p]<<8|f.south[p++]),x++,u[Q]=1,c[Q]=Math.floor((c[L]+c[T])/2)+(fe>>1^-(fe&1))}X&&!S&&this.find(G,J)<0&&this.put(G,J,c[Q],m[Q]);let ae=S||!X?1:0;y(P,D,F,N,G,J,ae),y(F,N,w,M,G,J,ae)}}this.idx=Uint32Array.from(h)}put(e,t,i,r=0){let o=t*Et+e,s=Math.imul(o,2654435761)>>>7&this.mask;for(;this.table[s]>=0;)s=s+1&this.mask;this.table[s]=this.count,this.x[this.count]=e,this.z[this.count]=t,r&&(this.east[this.count]=(r>>8)-128,this.south[this.count]=(r&255)-128),this.y[this.count++]=i/100}find(e,t){let i=Math.imul(t*Et+e,2654435761)>>>7&this.mask;for(;;){let r=this.table[i];if(r<0||this.x[r]===e&&this.z[r]===t)return r;i=i+1&this.mask}}placeX(e){return this.x0+this.x[e]*ra+this.east[e]/100}placeZ(e){return this.z0+this.z[e]*ra+this.south[e]/100}leaf(e,t){let i=Math.min(bt,Math.max(0,(e-this.x0)/ra)),r=Math.min(bt,Math.max(0,(t-this.z0)/ra)),o=this.flip?i+r>bt:i>r,[s,a,l,c,u,h]=rp(this.flip)[o?0:1];for(;;){let f=s+l,m=a+c;if((f%2||m%2?-1:this.find(f/2,m/2))<0)break;let x=f/2,p=m/2,d=(i-x)*(h-p)-(r-p)*(u-x),v=(l-x)*(h-p)-(c-p)*(u-x);d*v>=0?[s,a,l,c,u,h]=[l,c,u,h,x,p]:[s,a,l,c,u,h]=[u,h,s,a,x,p]}return[this.find(s,a),this.find(l,c),this.find(u,h)]}over([e,t,i],r,o,s){let a=this.placeX(e),l=this.placeZ(e),c=this.placeX(t)-a,u=this.placeZ(t)-l,h=this.placeX(i)-a,f=this.placeZ(i)-l,m=c*f-u*h;if(Math.abs(m)<1e-4)return NaN;let g=((r-a)*f-(o-l)*h)/m,x=(c*(o-l)-u*(r-a))/m;return g<-s||x<-s||g+x>1+s?NaN:this.y[e]+(this.y[t]-this.y[e])*g+(this.y[i]-this.y[e])*x}at(e,t){let i=Math.min(this.x0+Qe,Math.max(this.x0,e)),r=Math.min(this.z0+Qe,Math.max(this.z0,t)),o=this.leaf(i,r);if(o.every(c=>!this.east[c]&&!this.south[c]))return this.over(o,i,r,1/0);let a=this.over(o,i,r,1e-6);if(a===a)return a;for(let c of[.17,.35])for(let u=0;u<8;u++){let h=this.over(this.leaf(i+Math.cos(u*Math.PI/4)*c,r+Math.sin(u*Math.PI/4)*c),i,r,1e-6);if(h===h)return h}let l=o.reduce((c,u)=>Math.hypot(this.placeX(u)-i,this.placeZ(u)-r)<Math.hypot(this.placeX(c)-i,this.placeZ(c)-r)?u:c);return this.y[l]}lean(e,t,i=.8,r=this.at(e,t)){let o=(s,a)=>s*a<=0?Math.min(Math.abs(s),Math.abs(a))<.4?(s+a)/2:0:Math.abs(s-a)<.35?(s+a)/2:Math.abs(s)<Math.abs(a)?s:a;return[o((r-this.at(e-i,t))/i,(this.at(e+i,t)-r)/i),o((r-this.at(e,t-i))/i,(this.at(e,t+i)-r)/i)]}rim(e){let t=[],[i,r,o]=e<2?[this.x,this.z,e?bt:0]:[this.z,this.x,e===3?bt:0];for(let s=0;s<this.count;s++)r[s]===o&&t.push(s);return t.sort((s,a)=>i[s]-i[a])}}});function vl(n,e,t,i){let r=i.length/2,o=new Float32Array(r*6);for(let s=0;s<r;s++){let a=1/0,l=1/0,c=1/0,u=-1/0,h=-1/0,f=-1/0;for(let m=i[s*2],g=m+i[s*2+1];m<g;m++){let x=t[m]*e,p=n[x],d=n[x+1],v=n[x+2];p<a&&(a=p),p>u&&(u=p),d<l&&(l=d),d>h&&(h=d),v<c&&(c=v),v>f&&(f=v)}o.set([a,l,c,u,h,f],s*6)}return{at:i,box:o}}function xl(n,e,t,i=160){let r=[];for(let o=0;o<t.length;o+=i*3)r.push(o,Math.min(i*3,t.length-o));return vl(n,e,t,Uint32Array.from(r))}function oa(n,e,t,i){let r=t.length/3,o=(d,v)=>(n[t[d*3]*e+v]+n[t[d*3+1]*e+v]+n[t[d*3+2]*e+v])/3,s=1/0,a=1/0,l=-1/0,c=-1/0;for(let d=0;d<r;d++){let v=o(d,0),_=o(d,2);v<s&&(s=v),v>l&&(l=v),_<a&&(a=_),_>c&&(c=_)}if(!r)return{at:new Uint32Array(0),box:new Float32Array(0)};let u=Math.max(1,Math.ceil((l-s)/i)),h=Math.max(1,Math.ceil((c-a)/i)),f=new Uint32Array(r),m=new Uint32Array(u*h);for(let d=0;d<r;d++){let v=Math.min(u-1,Math.floor((o(d,0)-s)/i)),_=Math.min(h-1,Math.floor((o(d,2)-a)/i));m[f[d]=_*u+(_%2?u-1-v:v)]++}let g=new Uint32Array(u*h),x=[],p=t.slice();for(let d=0,v=0;d<m.length;v+=m[d++])g[d]=v,m[d]&&x.push(v*3,m[d]*3);for(let d=0;d<r;d++)t.set(p.subarray(d*3,d*3+3),g[f[d]]++*3);return vl(n,e,t,Uint32Array.from(x))}var na,np=Xi(()=>{"use strict";na=(n,e,t,i)=>vl(n,e,t,Uint32Array.from(i.flatMap(([,r,o])=>[r,o])))});function Hr(n){let e=new DataView(n.buffer,n.byteOffset).getUint32(0,!0),t=4+e,{meta:i,entries:r}=JSON.parse(new TextDecoder().decode(n.subarray(4,t))),o={};for(let[s,a,l,c,u,h,f]of r){let m=new Mg[a](c),g=m.BYTES_PER_ELEMENT,x=new Uint8Array(m.buffer),p=c/u,d=t+l;for(let v=0;v<u;v++)for(let _=0;_<g;_++){let y=d+(v*g+_)*p;for(let S=0,A=v*g+_;S<p;S++,A+=u*g)x[A]=n[y+S]}if(f)for(let v=0,_=0;v<c;v++)m[v]=_-m[v],m[v]===_&&_++;else if(h){let v=h*u;for(let _=u;_<v;_++)m[_]+=m[_-u];for(let _=v;_<c;_+=v){for(let y=_;y<_+u;y++)m[y]+=m[y-v];for(let y=_+u;y<_+v;y++)m[y]+=bg(m[y-u],m[y-v],m[y-v-u])}}else for(let v=u;v<c;v++)m[v]+=m[v-u];o[s]=m}return{meta:i,arrays:o}}var Mg,bg,No,sa,ko,op,bi,zo,Ii,Bo,aa,sp,_l,ap,lp,yl,la=Xi(()=>{"use strict";Mg={u8:Uint8Array,i8:Int8Array,u16:Uint16Array,i16:Int16Array,u32:Uint32Array},bg=(n,e,t)=>t>=(n>e?n:e)?n<e?n:e:t<=(n<e?n:e)?n>e?n:e:n+e-t;No=(n,e)=>{for(let t=0;t<n.length;t++)n[t]=128+(n[t]-e)*2;return n},sa=20,ko=200,op=40,bi=4,zo=8,Ii=4,Bo=520,aa=2,sp=4,_l=12,ap=13,lp=63,yl=14});function cp(n,e,t,i,r){let o=n.at.length/2,s=new Float32Array(o*18),a=new Float32Array(o*12),l=o-n.runs.length,c=new Uint32Array(Math.max(0,l)*24);for(let f=0;f<o;f++){let m=e-10+n.at[f*2]/100,g=t-10+n.at[f*2+1]/100,x=n.up[f*5]/1800*Math.PI,p=Math.cos(x),d=Math.sin(x),v=n.up[f*5+1]/100-100,_=v+n.up[f*5+2]/100-10,y=n.up[f*5+3]/100,S=_+n.up[f*5+4]/100-100,[A,T]=r.lean(m+p*y,g+d*y),L=1/Math.hypot(A,1,T);[[-.12,v,8],[.45,v,8],[.45+.02,_,8],[.45+.15,_,8],[.45+.15,_,4],[y,S,4]].forEach(([w,M,P],D)=>{s.set([m+p*w,M,g+d*w],(f*6+D)*3),a.set(P===4?[4-A*L,-T*L]:[8,0],(f*6+D)*2)})}let u=0,h=0;for(let f of n.runs){for(let m=u;m+1<u+f;m++)for(let g of[0,1,2,4]){let x=i+m*6+g,p=x+1,d=x+6,v=d+1,_=(S,A)=>s[(S-i)*3+A],y=(_(p,2)-_(x,2))*(_(d,0)-_(x,0))-(_(p,0)-_(x,0))*(_(d,2)-_(x,2))>0;c.set(y?[x,p,d,d,p,v]:[x,d,p,d,v,p],h),h+=6}u+=f}return{pos:s,nor:a,idx:c}}var hp=Xi(()=>{"use strict"});function Ml(n,e,t,i,r,o){let s=[];for(let g=0;g<n.idx.length;g+=3){let[x,p,d]=[n.idx[g]*2,n.idx[g+1]*2,n.idx[g+2]*2],v=n.at;Math.max(v[x],v[p],v[d])>r&&Math.min(v[x],v[p],v[d])<r+Qe&&Math.max(v[x+1],v[p+1],v[d+1])>o&&Math.min(v[x+1],v[p+1],v[d+1])<o+Qe&&s.push(g)}if(!s.length)return null;let a=g=>Math.min(Oo-1,Math.max(0,Math.floor(g/up))),l=Array.from({length:Oo*Oo},()=>[]);for(let g=0;g<i;g+=3){let[x,p,d]=[t[g]*3,t[g+1]*3,t[g+2]*3];for(let v=a(Math.min(e[x+2],e[p+2],e[d+2])-o),_=a(Math.max(e[x+2],e[p+2],e[d+2])-o-1e-4);v<=_;v++)for(let y=a(Math.min(e[x],e[p],e[d])-r),S=a(Math.max(e[x],e[p],e[d])-r-1e-4);y<=S;y++)l[v*Oo+y].push(g)}let c=[],u=[],h=[],f=[],m=new Int32Array(i).fill(-1);for(let g of s){let x=[n.idx[g],n.idx[g+1],n.idx[g+2]],p=x.map(M=>[n.at[M*2],n.at[M*2+1],n.side[M*2]]),d=x[0]*3,v=n.side[x[0]*2+1],_=new Map,y=p.map(M=>M[0]),S=p.map(M=>M[1]),A=Math.min(...y),T=Math.max(...y),L=Math.min(...S),w=Math.max(...S);for(let M=a(L-o);M<=a(w-o);M++)for(let P=a(A-r);P<=a(T-r);P++)for(let D of l[M*Oo+P]){if(m[D]===g)continue;m[D]=g;let F=[t[D]*3,t[D+1]*3,t[D+2]*3],[N,O,k]=[e[F[0]],e[F[0]+1],e[F[0]+2]],[X,G,J]=[e[F[1]],e[F[1]+1],e[F[1]+2]],[Q,ae,fe]=[e[F[2]],e[F[2]+1],e[F[2]+2]];if(Math.max(N,X,Q)<=A||Math.min(N,X,Q)>=T||Math.max(k,J,fe)<=L||Math.min(k,J,fe)>=w)continue;let ke=(X-N)*(fe-k)-(J-k)*(Q-N);if(Math.abs(ke)<1e-9)continue;let Oe=p;for(let[Y,oe,Ee,ge]of[[N,k,X,J],[X,J,Q,fe],[Q,fe,N,k]]){let Ke=Math.sign(ke)/Math.hypot(Ee-Y,ge-oe),At=Oe.map(rt=>((Ee-Y)*(rt[1]-oe)-(ge-oe)*(rt[0]-Y))*Ke),U=[];if(Oe.forEach((rt,ze)=>{let Le=(ze+1)%Oe.length,de=At[ze],lt=At[Le];de>-1e-5&&U.push(rt),(de>1e-5&&lt<-1e-5||de<-1e-5&&lt>1e-5)&&U.push(rt.map((ve,Ve)=>ve+(Oe[Le][Ve]-ve)*de/(de-lt)))}),Oe=U,Oe.length<3)break}if(Oe.length<3)continue;let $e=(Y,oe)=>O+((G-O)*((Y-N)*(fe-k)-(oe-k)*(Q-N))+(ae-O)*((X-N)*(oe-k)-(J-k)*(Y-N)))/ke,q=Oe.map(Y=>{let oe=`${Math.round(Y[0]*500)},${Math.round(Y[1]*500)}`,Ee=_.get(oe);return Ee===void 0&&(_.set(oe,Ee=c.length/3),c.push(Y[0],$e(Y[0],Y[1]),Y[1]),u.push(n.look[d],n.look[d+1],n.look[d+2]),h.push(Y[2],v)),Ee});for(let Y=1;Y+1<q.length;Y++)q[0]!==q[Y]&&q[Y]!==q[Y+1]&&q[0]!==q[Y+1]&&f.push(q[0],q[Y],q[Y+1])}}return f.length?{pos:new Float32Array(c),look:new Uint8Array(u),side:new Float32Array(h),idx:new Uint32Array(f)}:null}var up,Oo,fp=Xi(()=>{"use strict";or();up=4,Oo=Qe/up});function dp(n,e,t){let i=[],r=[],o=[],s=n.pos.length/3,a=h=>[n.pos[h*3],n.pos[h*3+1],n.pos[h*3+2],n.nor[h*2],n.nor[h*2+1]],l=Array.from({length:t.length/8},(h,f)=>{let m=Array.from({length:4},(d,v)=>[t[f*8+v*2],t[f*8+v*2+1]]),g=m.reduce((d,v,_)=>d+v[0]*m[(_+1)%4][1]-m[(_+1)%4][0]*v[1],0)<0?-1:1,x=m.map(d=>d[0]),p=m.map(d=>d[1]);return{p:m,turn:g,x0:Math.min(...x),x1:Math.max(...x),z0:Math.min(...p),z1:Math.max(...p)}}),c=h=>Math.abs(h.reduce((f,m,g)=>{let x=h[(g+1)%h.length];return f+m[0]*x[2]-x[0]*m[2]},0))/2;for(let h=0;h<e;h+=3){let f=[a(n.idx[h]),a(n.idx[h+1]),a(n.idx[h+2])],m=l.filter(p=>!(f.every(d=>d[0]<=p.x0)||f.every(d=>d[0]>=p.x1)||f.every(d=>d[2]<=p.z0)||f.every(d=>d[2]>=p.z1))),g=[f],x=!0;for(let p of m)g=g.flatMap(d=>{let v=[],_=d;for(let y=0;y<4&&_.length>2;y++){let[S,A]=[p.p[y],p.p[(y+1)%4]],T=_.map(M=>((A[0]-S[0])*(M[2]-S[1])-(A[1]-S[1])*(M[0]-S[0]))*p.turn),L=[],w=[];_.forEach((M,P)=>{let D=(P+1)%_.length,F=T[P],N=T[D];if(F>=0&&L.push(M),F<=0&&w.push(M),F*N<0){let O=M.map((k,X)=>k+(_[D][X]-k)*F/(F-N));L.push(O),w.push(O)}}),w.length>2&&c(w)>1e-6&&v.push(w),_=L}return _.length<3||c(_)<1e-6?[d]:(x=!1,v)});if(x){o.push(n.idx[h],n.idx[h+1],n.idx[h+2]);continue}for(let p of g){let d=s+i.length/3;for(let v of p)i.push(v[0],v[1],v[2]),r.push(v[3],v[4]);for(let v=2;v<p.length;v++)o.push(d,d+v-1,d+v)}}let u={pos:new Float32Array(n.pos.length+i.length),nor:new Float32Array(n.nor.length+r.length),idx:new Uint32Array(o.length+n.idx.length-e),count:o.length};return u.pos.set(n.pos),u.pos.set(i,n.pos.length),u.nor.set(n.nor),u.nor.set(r,n.nor.length),u.idx.set(o),u.idx.set(n.idx.subarray(e),o.length),u}var pp=Xi(()=>{"use strict"});var bp={};im(bp,{heightFrom:()=>Nn,loadCampus:()=>xp,loadNear:()=>Mp,loadTile:()=>yp,run:()=>Ug,traffic:()=>Wr});async function In(n,e){let t;if(e?.byteLength)t=new Uint8Array(e);else{Wr.open++||(Wr.since=performance.now());try{let i=await fetch(n);if(!i.ok)throw new Error(`${i.status} for ${n}`);t=new Uint8Array(await i.arrayBuffer()),Wr.bytes+=t.length}finally{--Wr.open||(Wr.ms+=performance.now()-Wr.since)}}return t[0]!==31||t[1]!==139?t:new Uint8Array(await new Response(new Blob([t]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer())}function Nn(n,e,t){let i=Math.min(ca-1.001,Math.max(0,(e-Te)/zo)),r=Math.min(Sg-1.001,Math.max(0,(t-Ce)/zo)),o=Math.floor(i),s=Math.floor(r),a=i-o,l=r-s,c=s*ca+o;return(n[c]*(1-a)+n[c+1]*a)*(1-l)+(n[c+ca]*(1-a)+n[c+ca+1]*a)*l}function wg(n,e,t,i){let r=n.count,o=[0,1,2,3].map(g=>n.rim(g)),s=o.reduce((g,x)=>g+x.length,0),a=new Float32Array((r+s)*3),l=new Float32Array((r+s)*2),c=new Uint32Array(n.idx.length+o.reduce((g,x)=>g+(x.length-1)*12,0));for(let g=0;g<r;g++){let x=n.placeX(g),p=n.placeZ(g),[d,v]=n.lean(x,p,.8,n.y[g]),_=1/Math.hypot(d,1,v);a[g*3]=x,a[g*3+1]=n.y[g],a[g*3+2]=p,l[g*2]=-d*_,l[g*2+1]=-v*_}c.set(n.idx);let u=r,h=n.idx.length;for(let g of o)g.forEach((x,p)=>{if(a.set([a[x*3],a[x*3+1]-4,a[x*3+2]],(u+p)*3),l[(u+p)*2]=12,!p)return;let d=g[p-1],v=x,_=u+p-1,y=u+p;c.set([d,_,v,v,_,y,d,v,_,v,y,_],h),h+=12}),u+=g.length;if(!i)return{pos:a,nor:l,idx:c};let f=cp(i,e,t,u,n),m={pos:new Float32Array(a.length+f.pos.length),nor:new Float32Array(l.length+f.nor.length),idx:new Uint32Array(c.length+f.idx.length)};for(let g of["pos","nor","idx"])m[g].set({pos:a,nor:l,idx:c}[g]),m[g].set(f[g],{pos:a,nor:l,idx:c}[g].length);return m}function vp(n,e,t,i,r,o,s){let a=t/r+1,l=i/r+1,c=s?2*(a+l):0,u=new Float32Array((a*l+c)*3),h=new Float32Array((a*l+c)*2),f=new Uint32Array(((a-1)*(l-1)+(c?4*(a+l-2):0))*6),m=0,g=0,x=0,p=(d,v,_)=>{let y=(o(d-r,v)-o(d+r,v))/(2*r),S=(o(d,v-r)-o(d,v+r))/(2*r),A=1/Math.hypot(y,1,S);u[m++]=d,u[m++]=o(d,v)-_,u[m++]=v,h[g++]=y*A,h[g++]=S*A};for(let d=0;d<l;d++)for(let v=0;v<a;v++)p(n+v*r,e+d*r,0);for(let d=0;d<l-1;d++)for(let v=0;v<a-1;v++){let _=d*a+v,y=_+1,S=_+a,A=S+1;Math.abs(u[_*3+1]-u[A*3+1])<Math.abs(u[y*3+1]-u[S*3+1])?f.set([_,S,A,_,A,y],x):f.set([_,S,y,y,S,A],x),x+=6}if(c){let d=a*l,v=(_,y)=>{for(let S=0;S<_;S++){let A=y(S)*3;p(u[A],u[A+2],s),h[g-2]=12}for(let S=0;S+1<_;S++){let A=y(S),T=y(S+1),L=d+S,w=L+1;f.set([A,L,T,T,L,w,A,T,L,T,w,L],x),x+=12}d+=_};v(a,_=>_),v(a,_=>(l-1)*a+_),v(l,_=>_*a),v(l,_=>_*a+a-1)}return{pos:u,nor:h,idx:f}}function Eg(n,e,t){let i=Math.min(wt,Math.max(Te,n)),r=Math.min(It,Math.max(Ce,e)),o=Math.hypot(n-i,e-r),s=Math.min(1,o/700);return t(i,r)*(1-s)+(24+9*Math.sin(n/910)*Math.cos(e/1230)+14*Math.sin(n/2700+1)*Math.sin(e/3100)*Math.min(1,o/3e3))*s}function Ag(n){let e=[0,40,130,320,700,1400,2800,6e3,12e3],t=[],i=[],r=[],o=[],s=64;for(let h=Te;h<wt;h+=s)o.push([h,Ce,0,-1]);for(let h=Ce;h<It;h+=s)o.push([wt,h,1,0]);for(let h=wt;h>Te;h-=s)o.push([h,It,0,1]);for(let h=It;h>Ce;h-=s)o.push([Te,h,-1,0]);let a=o.length,l=(Te+wt)/2,c=(Ce+It)/2;for(let h of e)for(let[f,m,,]of o){let g=Math.hypot(f-l,m-c),x=f+(f-l)/g*h,p=m+(m-c)/g*h;t.push(x,Eg(x,p,n),p),i.push(0,0)}for(let h=0;h+1<e.length;h++)for(let f=0;f<a;f++){let m=h*a+f,g=h*a+(f+1)%a,x=m+a,p=g+a;r.push(m,g,x,g,p,x)}let u=t.length/3;for(let h=0;h<a;h++){t.push(t[h*3],t[h*3+1]-9,t[h*3+2]),i.push(0,0);let f=(h+1)%a;r.push(h,u+h,f,f,u+h,u+f,h,f,u+h,f,u+f,u+h)}return{pos:new Float32Array(t),nor:new Float32Array(i),idx:new Uint32Array(r)}}function Tg(n,e,t,i,r){for(let o=0;o<e.idx.length;o+=3){let s=e.idx[o]*4,a=e.idx[o+1]*4,l=e.idx[o+2]*4;if(e.nor[s+1]<20)continue;let c=[s,a,l].map(d=>(e.pos[d]/r+t-Te)/Ii),u=[s,a,l].map(d=>(e.pos[d+2]/r+i-Ce)/Ii),h=Math.max(e.pos[s+1],e.pos[a+1],e.pos[l+1])/r,f=Math.sign((c[1]-c[0])*(u[2]-u[0])-(u[1]-u[0])*(c[2]-c[0])),m=Math.max(0,Math.floor(Math.min(...c))),g=Math.min(Fn-1,Math.ceil(Math.max(...c))),x=Math.max(0,Math.floor(Math.min(...u))),p=Math.min(gp-1,Math.ceil(Math.max(...u)));for(let d=x;d<=p;d++)for(let v=m;v<=g;v++){let _=!0;for(let y=0;y<3&&_;y++){let S=(y+1)%3,A=c[S]-c[y],T=u[S]-u[y];_=f*((u[y]-d)*A-(c[y]-v)*T)<=.5*Math.hypot(A,T)}_&&h>n[d*Fn+v]&&(n[d*Fn+v]=h)}}}function Rg(n,e){let t=0;return new Map(n.map(i=>{let r=i.tiles.reduce((s,a)=>s+a[2],0),o={...wl(e,i.first,i.corners),idx:e.idx.slice(t,t+r).map(s=>s-i.first)};return t+=r,[`${i.i},${i.j}`,{model:o,tiles:i.tiles,x:Te+(i.i+.5)*bi*Qe,z:Ce+(i.j+.5)*bi*Qe}]}))}async function xp(n,e,t){let{meta:i,arrays:r}=Hr(await In(n,t)),o=Float32Array.from(r.heights,d=>d/op);Sl={heights:o.slice(),cell:e};let s=(d,v)=>Nn(o,d,v),a=Float32Array.from({length:Fn*gp},(d,v)=>s(Te+v%Fn*Ii,Ce+Math.floor(v/Fn)*Ii)),l=[],c=bi*Qe,u=Rg(i.blocks,r);for(let d=0;d<Math.ceil(Er/bi);d++)for(let v=0;v<Math.ceil(Lt/bi);v++){let _=Te+(v+.5)*c,y=Ce+(d+.5)*c,S=u.get(`${v},${d}`),A=[],T=[],L=0,w=0;for(let F=d*bi;F<Math.min(Er,(d+1)*bi);F++)for(let N=v*bi;N<Math.min(Lt,(v+1)*bi);N++){let O=vp(Te+N*Qe,Ce+F*Qe,Qe,Qe,e,s,4);for(let k=0;k<O.idx.length;k++)O.idx[k]+=L;T.push([F*Lt+N,w,O.idx.length]),L+=O.pos.length/3,w+=O.idx.length,A.push(O)}let M={pos:new Float32Array(L*3),nor:new Float32Array(L*2),idx:new Uint32Array(w)},P=0,D=0;for(let F of A)M.pos.set(F.pos,P*3),M.nor.set(F.nor,P*2),M.idx.set(F.idx,D),P+=F.pos.length/3,D+=F.idx.length;S&&Tg(a,S.model,_,y,sa),l.push({x:_,z:y,model:S?{...S.model,parts:na(S.model.pos,4,S.model.idx,S.tiles)}:null,modelTiles:S?.tiles??[],ground:{...M,parts:na(M.pos,3,M.idx,T)},groundTiles:T})}let h=r.trees,f=r.treeKinds,m=r.treeUp,g=h.length/4,x=new Float32Array(g*8);for(let d=0;d<g;d++){let v=h[d*4]/30+Te,_=h[d*4+1]/24+Ce,y=Math.sin(v*12.9898+_*78.233)*43758.5453,S=y-Math.floor(y);x.set([v,s(v,_)+m[d]/20-.15,_,h[d*4+2]/100,h[d*4+3]/100,S*6.2832*7,f[d*2]+(f[d*2+1]?8:0),S],d*8)}let p=Ag(s);return{meta:i,blocks:l,apron:{...p,parts:xl(p.pos,3,p.idx,p.idx.length)},heights:o,tops:a,realTrees:g,trees:x,styles:new Float32Array(r.styles.buffer),kind:r.kind,ground:r.ground?No(r.ground,_l):null}}function Cg(n){if(!n||!Sl)return[];let{heights:e,cell:t}=Sl,i=new Map,r=(o,s)=>Nn(e,o,s);for(let o=0;o<Lt*Er;o++){let s=o%Lt,a=Math.floor(o/Lt),l=Te+s*Qe,c=Ce+a*Qe,u=!1;for(let x=0;x<n.at.length&&!u;x+=2)u=n.at[x]>l-40&&n.at[x]<l+Qe+40&&n.at[x+1]>c-40&&n.at[x+1]<c+Qe+40;if(!u)continue;let h=vp(l,c,Qe,Qe,t,r,0),f=Ml(n,h.pos,h.idx,h.idx.length,l,c),m=`${Math.floor(s/bi)},${Math.floor(a/bi)}`;if(!f)continue;let g=i.get(m)??{parts:[],tiles:[],block:null};i.set(m,g),g.tiles.push([o,g.parts.reduce((x,p)=>x+p.idx.length,0),f.idx.length]),g.parts.push(f)}return[...i.values()].map(({parts:o,tiles:s})=>{let a=h=>o.reduce((f,m)=>f+m[h].length,0),l={pos:new Float32Array(a("pos")),look:new Uint8Array(a("look")),side:new Float32Array(a("side")),idx:new Uint32Array(a("idx"))},c=0,u=0;for(let h of o)l.pos.set(h.pos,c*3),l.look.set(h.look,c*3),l.side.set(h.side,c*2),l.idx.set(h.idx.map(f=>f+c),u),c+=h.pos.length/3,u+=h.idx.length;return{...l,tiles:s,parts:na(l.pos,3,l.idx,s)}})}async function yp(n,e,t,i=!0){let[r,o]=await Promise.all([In(n),i?In(n.replace("/t/","/g/")).catch(()=>null):null]),{arrays:s}=Hr(r),a=Te+e%Lt*Qe,l=Ce+Math.floor(e/Lt)*Qe,c=s.idx,u=new Dn({corners:Int32Array.from(s.gc,d=>d-1e5),marks:s.gm,low:s.gl,high:s.gh,...s.gs?{moved:{which:s.gs,east:s.ge,south:s.gn}}:{}},e,Lt,a,l,t>1?2:1),h=wg(u,a,l,s.cr?{at:s.ca,up:s.cu,runs:s.cr}:null),f=_p(s),m=s.ho,{count:g,...x}=m?dp(h,u.idx.length,Float32Array.from(m,(d,v)=>d/100+(v%2?Ce:Te))):{...h,count:u.idx.length},p=f&&Ml(f,x.pos,x.idx,g,a,l);return{tile:e,model:c.length?{...wl(s,0,s.pos.length/4),idx:c,parts:oa(s.pos,4,c,bl*ko)}:null,ground:{...x,parts:oa(x.pos,3,x.idx,bl)},paving:p&&{...p,parts:xl(p.pos,3,p.idx)},terrain:u,picture:o&&No(Hr(o).arrays.ground,ap)}}async function Mp(n,e){let{meta:t,arrays:i}=Hr(await In(n)),r=i.idx;return{tile:e,model:{...wl(i,0,i.pos.length/4),idx:r,parts:oa(i.pos,4,r,bl*ko)},signs:t.signs}}async function Pg(n){let{meta:e,arrays:t}=Hr(await In(n)),i=t.line,r=t.rise,o=t.look,s=i.length/4,a=new Float32Array(s*6),l=new Float32Array(s*2);for(let f=0;f<s;f++)a.set([i[f*4]/100+Te,r[f*2]/100-100,i[f*4+1]/100+Ce,i[f*4+2]/100+Te,r[f*2+1]/100-100,i[f*4+3]/100+Ce],f*6),l.set([o[f*4]/100,o[f*4+1]*65536+o[f*4+2]*256+o[f*4+3]],f*2);let c=f=>Float32Array.from(t[f]??[],(m,g)=>m/10+(g%2?Ce:Te)),u=t.ironEnds,h=t.ironUp;return{fields:e.fields,ends:a,look:l,iron:{ends:Float32Array.from({length:u.length/4*6},(f,m)=>{let g=Math.floor(m/6),x=m%6;return x===1||x===4?h[g*2+(x>1?1:0)]/100-100:u[g*4+[0,0,1,2,0,3][x]]/100+(x===0||x===3?Te:Ce)}),look:Float32Array.from(t.ironLook,(f,m)=>m%2?f:f/100)},spots:c("spots"),bare:Float32Array.from(t.bare??[],(f,m)=>f+(m%2?Ce:Te)),shrubs:Float32Array.from({length:(t.shrubs?.length??0)/3*4},(f,m)=>{let g=Math.floor(m/4)*3,x=m%4,p=t.shrubs;return x===0?p[g]/10+Te:x===1?p[g+1]/10+Ce:x===2?(p[g+2]>>8)/100:(p[g+2]&255)/100}),blooms:Float32Array.from({length:(t.blooms?.length??0)/3*5},(f,m)=>{let g=Math.floor(m/5)*3,x=m%5,p=t.blooms;return x===0?p[g]/20+Te:x===1?p[g+1]/20+Ce:x===2?(p[g+2]>>7&63)/100:x===3?(p[g+2]&127)/100:p[g+2]>>13}),lamps:c("lamps"),paving:Cg(_p(t))}}function Lg(n){let e=Hr(n).arrays;return{far:No(e.ground,_l),kinds:e.kinds&&No(e.kinds,lp)}}function Ug(n){return n.what==="campus"?xp(n.url,n.cell,n.body):n.what==="ground"?In(n.url).then(Lg):n.what==="marks"?Pg(n.url):n.what==="tile"?yp(n.url,n.tile,n.cell,n.sharp):Mp(n.url,n.tile)}var Wr,ca,Sg,Fn,gp,wl,bl,Sl,_p,El=Xi(()=>{"use strict";or();np();la();hp();fp();pp();gl();Wr={bytes:0,ms:0,open:0,since:0};ca=(wt-Te)/zo+1,Sg=(It-Ce)/zo+1,Fn=(wt-Te)/Ii+1,gp=(It-Ce)/Ii+1;wl=(n,e,t)=>({pos:n.pos.slice(e*4,(e+t)*4),nor:n.nor.slice(e*4,(e+t)*4),uv:n.uv.slice(e*2,(e+t)*2),wall:n.wall.slice(e*4,(e+t)*4),surf:n.surf.slice(e*4,(e+t)*4)}),bl=32;Sl=null;_p=n=>n.paveIdx?{at:Float32Array.from(n.pavePos,(e,t)=>e/100+(t%2?Ce:Te)),look:n.paveLook,side:Float32Array.from(n.paveSide,e=>e/100),idx:n.paveIdx}:null});var Vl=0,Ma=1,Hl=2;var qo=1,Wl=2,Si=3,jt=0,_t=1,at=2,Ht=0,qi=1,ba=2,Sa=3,wa=4,Xl=5,Yi=100,ql=101,Yl=102,Kl=103,jl=104,Zl=200,Jl=201,$l=202,Ql=203,Gn=204,Vn=205,ec=206,tc=207,ic=208,rc=209,nc=210,oc=211,sc=212,ac=213,lc=214,Yo=0,Ko=1,jo=2,lr=3,Zo=4,Jo=5,$o=6,Qo=7,es=0,cc=1,hc=2,ti=0,uc=1,fc=2,dc=3,pc=4,mc=5,gc=6,vc=7;var Ea=300,wi=301,zi=302,Hn=303,Wn=304,cr=306,hr=1e3,Ei=1001,Xn=1002,mt=1003,xc=1004;var qn=1005;var ut=1006,ts=1007;var Ut=1008;var ft=1009,is=1010,rs=1011,Ki=1012,qr=1013,Zt=1014,Bt=1015,Bi=1016,Yr=1017,Kr=1018,ji=1020,ns=35902,os=35899,ss=1021,as=1022,dt=1023,Zi=1026,Ji=1027,jr=1028,ur=1029,fr=1030,Zr=1031;var Jr=1033,$r=33776,Qr=33777,en=33778,tn=33779,Yn=35840,Kn=35841,jn=35842,Zn=35843,Jn=36196,$n=37492,Qn=37496,eo=37808,to=37809,io=37810,ro=37811,no=37812,oo=37813,so=37814,ao=37815,lo=37816,co=37817,ho=37818,uo=37819,fo=37820,po=37821,mo=36492,go=36494,vo=36495,xo=36283,_o=36284,yo=36285,Mo=36286;var _c=3200,yc=3201;var Mc=0,bc=1,mi="",Jt="srgb",ii="srgb-linear",Pr="linear",et="srgb";var Lr=7680;var Aa=519,Sc=512,wc=513,Ec=514,rn=515,Ac=516,Tc=517,Rc=518,Cc=519,bo=35044,nn=35048;var Ai="300 es",$t=2e3,Ur=2001;var ri=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let o=r.indexOf(t);o!==-1&&r.splice(o,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let o=0,s=r.length;o<s;o++)r[o].call(this,e);e.target=null}}};var Wt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ls=Math.PI/180,So=180/Math.PI;function ni(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Wt[n&255]+Wt[n>>8&255]+Wt[n>>16&255]+Wt[n>>24&255]+"-"+Wt[e&255]+Wt[e>>8&255]+"-"+Wt[e>>16&15|64]+Wt[e>>24&255]+"-"+Wt[t&63|128]+Wt[t>>8&255]+"-"+Wt[t>>16&255]+Wt[t>>24&255]+Wt[i&255]+Wt[i>>8&255]+Wt[i>>16&255]+Wt[i>>24&255]).toLowerCase()}function Xe(n,e,t){return Math.max(e,Math.min(t,n))}function Pc(n,e){return(n%e+e)%e}function cs(n,e,t){return(1-t)*n+t*e}function gi(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function ot(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var ye=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Xe(this.x,e.x,t.x),this.y=Xe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Xe(this.x,e,t),this.y=Xe(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Xe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Xe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),o=this.x-e.x,s=this.y-e.y;return this.x=o*i-s*r+e.x,this.y=o*r+s*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};var Oi=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,o,s,a){let l=i[r+0],c=i[r+1],u=i[r+2],h=i[r+3],f=o[s+0],m=o[s+1],g=o[s+2],x=o[s+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=f,e[t+1]=m,e[t+2]=g,e[t+3]=x;return}if(h!==x||l!==f||c!==m||u!==g){let p=1-a,d=l*f+c*m+u*g+h*x,v=d>=0?1:-1,_=1-d*d;if(_>Number.EPSILON){let S=Math.sqrt(_),A=Math.atan2(S,d*v);p=Math.sin(p*A)/S,a=Math.sin(a*A)/S}let y=a*v;if(l=l*p+f*y,c=c*p+m*y,u=u*p+g*y,h=h*p+x*y,p===1-a){let S=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=S,c*=S,u*=S,h*=S}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,r,o,s){let a=i[r],l=i[r+1],c=i[r+2],u=i[r+3],h=o[s],f=o[s+1],m=o[s+2],g=o[s+3];return e[t]=a*g+u*h+l*m-c*f,e[t+1]=l*g+u*f+c*h-a*m,e[t+2]=c*g+u*m+a*f-l*h,e[t+3]=u*g-a*h-l*f-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,o=e._z,s=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(r/2),h=a(o/2),f=l(i/2),m=l(r/2),g=l(o/2);switch(s){case"XYZ":this._x=f*u*h+c*m*g,this._y=c*m*h-f*u*g,this._z=c*u*g+f*m*h,this._w=c*u*h-f*m*g;break;case"YXZ":this._x=f*u*h+c*m*g,this._y=c*m*h-f*u*g,this._z=c*u*g-f*m*h,this._w=c*u*h+f*m*g;break;case"ZXY":this._x=f*u*h-c*m*g,this._y=c*m*h+f*u*g,this._z=c*u*g+f*m*h,this._w=c*u*h-f*m*g;break;case"ZYX":this._x=f*u*h-c*m*g,this._y=c*m*h+f*u*g,this._z=c*u*g-f*m*h,this._w=c*u*h+f*m*g;break;case"YZX":this._x=f*u*h+c*m*g,this._y=c*m*h+f*u*g,this._z=c*u*g-f*m*h,this._w=c*u*h-f*m*g;break;case"XZY":this._x=f*u*h-c*m*g,this._y=c*m*h-f*u*g,this._z=c*u*g+f*m*h,this._w=c*u*h+f*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],o=t[8],s=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=i+a+h;if(f>0){let m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(u-l)*m,this._y=(o-c)*m,this._z=(s-r)*m}else if(i>a&&i>h){let m=2*Math.sqrt(1+i-a-h);this._w=(u-l)/m,this._x=.25*m,this._y=(r+s)/m,this._z=(o+c)/m}else if(a>h){let m=2*Math.sqrt(1+a-i-h);this._w=(o-c)/m,this._x=(r+s)/m,this._y=.25*m,this._z=(l+u)/m}else{let m=2*Math.sqrt(1+h-i-a);this._w=(s-r)/m,this._x=(o+c)/m,this._y=(l+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Xe(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,o=e._z,s=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+s*a+r*c-o*l,this._y=r*u+s*l+o*a-i*c,this._z=o*u+s*c+i*l-r*a,this._w=s*u-i*a-r*l-o*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,o=this._z,s=this._w,a=s*e._w+i*e._x+r*e._y+o*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=s,this._x=i,this._y=r,this._z=o,this;let l=1-a*a;if(l<=Number.EPSILON){let m=1-t;return this._w=m*s+t*this._w,this._x=m*i+t*this._x,this._y=m*r+t*this._y,this._z=m*o+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-t)*u)/c,f=Math.sin(t*u)/c;return this._w=s*h+this._w*f,this._x=i*h+this._x*f,this._y=r*h+this._y*f,this._z=o*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),o=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),o*Math.sin(t),o*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}};var C=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Lc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Lc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,o=e.elements;return this.x=o[0]*t+o[3]*i+o[6]*r,this.y=o[1]*t+o[4]*i+o[7]*r,this.z=o[2]*t+o[5]*i+o[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,o=e.elements,s=1/(o[3]*t+o[7]*i+o[11]*r+o[15]);return this.x=(o[0]*t+o[4]*i+o[8]*r+o[12])*s,this.y=(o[1]*t+o[5]*i+o[9]*r+o[13])*s,this.z=(o[2]*t+o[6]*i+o[10]*r+o[14])*s,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,o=e.x,s=e.y,a=e.z,l=e.w,c=2*(s*r-a*i),u=2*(a*t-o*r),h=2*(o*i-s*t);return this.x=t+l*c+s*h-a*u,this.y=i+l*u+a*c-o*h,this.z=r+l*h+o*u-s*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r,this.y=o[1]*t+o[5]*i+o[9]*r,this.z=o[2]*t+o[6]*i+o[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Xe(this.x,e.x,t.x),this.y=Xe(this.y,e.y,t.y),this.z=Xe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Xe(this.x,e,t),this.y=Xe(this.y,e,t),this.z=Xe(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Xe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,o=e.z,s=t.x,a=t.y,l=t.z;return this.x=r*l-o*a,this.y=o*s-i*l,this.z=i*a-r*s,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ta.copy(this).projectOnVector(e),this.sub(Ta)}reflect(e){return this.sub(Ta.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Xe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ta=new C,Lc=new Oi;var Ue=class n{constructor(e,t,i,r,o,s,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,o,s,a,l,c)}set(e,t,i,r,o,s,a,l,c){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=o,u[5]=l,u[6]=i,u[7]=s,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,o=this.elements,s=i[0],a=i[3],l=i[6],c=i[1],u=i[4],h=i[7],f=i[2],m=i[5],g=i[8],x=r[0],p=r[3],d=r[6],v=r[1],_=r[4],y=r[7],S=r[2],A=r[5],T=r[8];return o[0]=s*x+a*v+l*S,o[3]=s*p+a*_+l*A,o[6]=s*d+a*y+l*T,o[1]=c*x+u*v+h*S,o[4]=c*p+u*_+h*A,o[7]=c*d+u*y+h*T,o[2]=f*x+m*v+g*S,o[5]=f*p+m*_+g*A,o[8]=f*d+m*y+g*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],o=e[3],s=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*s*u-t*a*c-i*o*u+i*a*l+r*o*c-r*s*l}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],o=e[3],s=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*s-a*c,f=a*l-u*o,m=c*o-s*l,g=t*h+i*f+r*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=h*x,e[1]=(r*c-u*i)*x,e[2]=(a*i-r*s)*x,e[3]=f*x,e[4]=(u*t-r*l)*x,e[5]=(r*o-a*t)*x,e[6]=m*x,e[7]=(i*l-c*t)*x,e[8]=(s*t-i*o)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,o,s,a){let l=Math.cos(o),c=Math.sin(o);return this.set(i*l,i*c,-i*(l*s+c*a)+s+e,-r*c,r*l,-r*(-c*s+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Ra.makeScale(e,t)),this}rotate(e){return this.premultiply(Ra.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ra.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ra=new Ue;function hs(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function on(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Dc(){let n=on("canvas");return n.style.display="block",n}var Uc={};function dr(n){n in Uc||(Uc[n]=!0,console.warn(n))}function Fc(n,e,t){return new Promise(function(i,r){function o(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(o,t);break;default:i()}}setTimeout(o,t)})}var Ic=new Ue().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Nc=new Ue().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function rm(){let n={enabled:!0,workingColorSpace:ii,spaces:{},convert:function(r,o,s){return this.enabled===!1||o===s||!o||!s||(this.spaces[o].transfer===et&&(r.r=Ti(r.r),r.g=Ti(r.g),r.b=Ti(r.b)),this.spaces[o].primaries!==this.spaces[s].primaries&&(r.applyMatrix3(this.spaces[o].toXYZ),r.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===et&&(r.r=Dr(r.r),r.g=Dr(r.g),r.b=Dr(r.b))),r},workingToColorSpace:function(r,o){return this.convert(r,this.workingColorSpace,o)},colorSpaceToWorking:function(r,o){return this.convert(r,o,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===mi?Pr:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,o=this.workingColorSpace){return r.fromArray(this.spaces[o].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,o,s){return r.copy(this.spaces[o].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,o){return dr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,o)},toWorkingColorSpace:function(r,o){return dr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,o)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ii]:{primaries:e,whitePoint:i,transfer:Pr,toXYZ:Ic,fromXYZ:Nc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Jt},outputColorSpaceConfig:{drawingBufferColorSpace:Jt}},[Jt]:{primaries:e,whitePoint:i,transfer:et,toXYZ:Ic,fromXYZ:Nc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Jt}}}),n}var qe=rm();function Ti(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Dr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var sn,us=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{sn===void 0&&(sn=on("canvas")),sn.width=e.width,sn.height=e.height;let r=sn.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=sn}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=on("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),o=r.data;for(let s=0;s<o.length;s++)o[s]=Ti(o[s]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ti(t[i]/255)*255):t[i]=Ti(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}};var nm=0,pr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:nm++}),this.uuid=ni(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let o;if(Array.isArray(r)){o=[];for(let s=0,a=r.length;s<a;s++)r[s].isDataTexture?o.push(Ca(r[s].image)):o.push(Ca(r[s]))}else o=Ca(r);i.url=o}return t||(e.images[this.uuid]=i),i}};function Ca(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?us.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var om=0,Pa=new C,yt=class n extends ri{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Ei,r=Ei,o=ut,s=Ut,a=dt,l=ft,c=n.DEFAULT_ANISOTROPY,u=mi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:om++}),this.uuid=ni(),this.name="",this.source=new pr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=o,this.minFilter=s,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ye(0,0),this.repeat=new ye(1,1),this.center=new ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ue,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Pa).x}get height(){return this.source.getSize(Pa).y}get depth(){return this.source.getSize(Pa).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ea)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case hr:e.x=e.x-Math.floor(e.x);break;case Ei:e.x=e.x<0?0:1;break;case Xn:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case hr:e.y=e.y-Math.floor(e.y);break;case Ei:e.y=e.y<0?0:1;break;case Xn:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};yt.DEFAULT_IMAGE=null;yt.DEFAULT_MAPPING=Ea;yt.DEFAULT_ANISOTROPY=1;var Je=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,o=this.w,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r+s[12]*o,this.y=s[1]*t+s[5]*i+s[9]*r+s[13]*o,this.z=s[2]*t+s[6]*i+s[10]*r+s[14]*o,this.w=s[3]*t+s[7]*i+s[11]*r+s[15]*o,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,o,l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],m=l[5],g=l[9],x=l[2],p=l[6],d=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+x)<.1&&Math.abs(g+p)<.1&&Math.abs(c+m+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,y=(m+1)/2,S=(d+1)/2,A=(u+f)/4,T=(h+x)/4,L=(g+p)/4;return _>y&&_>S?_<.01?(i=0,r=.707106781,o=.707106781):(i=Math.sqrt(_),r=A/i,o=T/i):y>S?y<.01?(i=.707106781,r=0,o=.707106781):(r=Math.sqrt(y),i=A/r,o=L/r):S<.01?(i=.707106781,r=.707106781,o=0):(o=Math.sqrt(S),i=T/o,r=L/o),this.set(i,r,o,t),this}let v=Math.sqrt((p-g)*(p-g)+(h-x)*(h-x)+(f-u)*(f-u));return Math.abs(v)<.001&&(v=1),this.x=(p-g)/v,this.y=(h-x)/v,this.z=(f-u)/v,this.w=Math.acos((c+m+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Xe(this.x,e.x,t.x),this.y=Xe(this.y,e.y,t.y),this.z=Xe(this.z,e.z,t.z),this.w=Xe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Xe(this.x,e,t),this.y=Xe(this.y,e,t),this.z=Xe(this.z,e,t),this.w=Xe(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Xe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};var fs=class extends ri{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ut,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Je(0,0,e,t),this.scissorTest=!1,this.viewport=new Je(0,0,e,t);let r={width:e,height:t,depth:i.depth},o=new yt(r);this.textures=[];let s=i.count;for(let a=0;a<s;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:ut,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new pr(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Rt=class extends fs{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}};var Ri=class extends yt{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=mt,this.minFilter=mt,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var mr=class extends Rt{constructor(e=1,t=1,i=1,r={}){super(e,t,r),this.isWebGLArrayRenderTarget=!0,this.depth=i,this.texture=new Ri(null,e,t,i),this._setTextureOptions(r),this.texture.isRenderTargetTexture=!0}};var ds=class extends yt{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=mt,this.minFilter=mt,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var vi=class{constructor(e=new C(1/0,1/0,1/0),t=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ci.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ci.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Ci.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let o=i.getAttribute("position");if(t===!0&&o!==void 0&&e.isInstancedMesh!==!0)for(let s=0,a=o.count;s<a;s++)e.isMesh===!0?e.getVertexPosition(s,Ci):Ci.fromBufferAttribute(o,s),Ci.applyMatrix4(e.matrixWorld),this.expandByPoint(Ci);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ps.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ps.copy(i.boundingBox)),ps.applyMatrix4(e.matrixWorld),this.union(ps)}let r=e.children;for(let o=0,s=r.length;o<s;o++)this.expandByObject(r[o],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ci),Ci.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(wo),ms.subVectors(this.max,wo),an.subVectors(e.a,wo),ln.subVectors(e.b,wo),cn.subVectors(e.c,wo),gr.subVectors(ln,an),vr.subVectors(cn,ln),Fr.subVectors(an,cn);let t=[0,-gr.z,gr.y,0,-vr.z,vr.y,0,-Fr.z,Fr.y,gr.z,0,-gr.x,vr.z,0,-vr.x,Fr.z,0,-Fr.x,-gr.y,gr.x,0,-vr.y,vr.x,0,-Fr.y,Fr.x,0];return!La(t,an,ln,cn,ms)||(t=[1,0,0,0,1,0,0,0,1],!La(t,an,ln,cn,ms))?!1:(gs.crossVectors(gr,vr),t=[gs.x,gs.y,gs.z],La(t,an,ln,cn,ms))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ci).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ci).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:($i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),$i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),$i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),$i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),$i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),$i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),$i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),$i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints($i),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},$i=[new C,new C,new C,new C,new C,new C,new C,new C],Ci=new C,ps=new vi,an=new C,ln=new C,cn=new C,gr=new C,vr=new C,Fr=new C,wo=new C,ms=new C,gs=new C,Ir=new C;function La(n,e,t,i,r){for(let o=0,s=n.length-3;o<=s;o+=3){Ir.fromArray(n,o);let a=r.x*Math.abs(Ir.x)+r.y*Math.abs(Ir.y)+r.z*Math.abs(Ir.z),l=e.dot(Ir),c=t.dot(Ir),u=i.dot(Ir);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var sm=new vi,Eo=new C,Ua=new C,ci=class{constructor(e=new C,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):sm.setFromPoints(e).getCenter(i);let r=0;for(let o=0,s=e.length;o<s;o++)r=Math.max(r,i.distanceToSquared(e[o]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Eo.subVectors(e,this.center);let t=Eo.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Eo,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ua.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Eo.copy(e.center).add(Ua)),this.expandByPoint(Eo.copy(e.center).sub(Ua))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}};var Qi=new C,Da=new C,vs=new C,xr=new C,Fa=new C,xs=new C,Ia=new C,_s=class{constructor(e=new C,t=new C(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Qi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Qi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Qi.copy(this.origin).addScaledVector(this.direction,t),Qi.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Da.copy(e).add(t).multiplyScalar(.5),vs.copy(t).sub(e).normalize(),xr.copy(this.origin).sub(Da);let o=e.distanceTo(t)*.5,s=-this.direction.dot(vs),a=xr.dot(this.direction),l=-xr.dot(vs),c=xr.lengthSq(),u=Math.abs(1-s*s),h,f,m,g;if(u>0)if(h=s*l-a,f=s*a-l,g=o*u,h>=0)if(f>=-g)if(f<=g){let x=1/u;h*=x,f*=x,m=h*(h+s*f+2*a)+f*(s*h+f+2*l)+c}else f=o,h=Math.max(0,-(s*f+a)),m=-h*h+f*(f+2*l)+c;else f=-o,h=Math.max(0,-(s*f+a)),m=-h*h+f*(f+2*l)+c;else f<=-g?(h=Math.max(0,-(-s*o+a)),f=h>0?-o:Math.min(Math.max(-o,-l),o),m=-h*h+f*(f+2*l)+c):f<=g?(h=0,f=Math.min(Math.max(-o,-l),o),m=f*(f+2*l)+c):(h=Math.max(0,-(s*o+a)),f=h>0?o:Math.min(Math.max(-o,-l),o),m=-h*h+f*(f+2*l)+c);else f=s>0?-o:o,h=Math.max(0,-(s*f+a)),m=-h*h+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Da).addScaledVector(vs,f),m}intersectSphere(e,t){Qi.subVectors(e.center,this.origin);let i=Qi.dot(this.direction),r=Qi.dot(Qi)-i*i,o=e.radius*e.radius;if(r>o)return null;let s=Math.sqrt(o-r),a=i-s,l=i+s;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,o,s,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,r=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,r=(e.min.x-f.x)*c),u>=0?(o=(e.min.y-f.y)*u,s=(e.max.y-f.y)*u):(o=(e.max.y-f.y)*u,s=(e.min.y-f.y)*u),i>s||o>r||((o>i||isNaN(i))&&(i=o),(s<r||isNaN(r))&&(r=s),h>=0?(a=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Qi)!==null}intersectTriangle(e,t,i,r,o){Fa.subVectors(t,e),xs.subVectors(i,e),Ia.crossVectors(Fa,xs);let s=this.direction.dot(Ia),a;if(s>0){if(r)return null;a=1}else if(s<0)a=-1,s=-s;else return null;xr.subVectors(this.origin,e);let l=a*this.direction.dot(xs.crossVectors(xr,xs));if(l<0)return null;let c=a*this.direction.dot(Fa.cross(xr));if(c<0||l+c>s)return null;let u=-a*xr.dot(Ia);return u<0?null:this.at(u/s,o)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}};var je=class n{constructor(e,t,i,r,o,s,a,l,c,u,h,f,m,g,x,p){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,o,s,a,l,c,u,h,f,m,g,x,p)}set(e,t,i,r,o,s,a,l,c,u,h,f,m,g,x,p){let d=this.elements;return d[0]=e,d[4]=t,d[8]=i,d[12]=r,d[1]=o,d[5]=s,d[9]=a,d[13]=l,d[2]=c,d[6]=u,d[10]=h,d[14]=f,d[3]=m,d[7]=g,d[11]=x,d[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/hn.setFromMatrixColumn(e,0).length(),o=1/hn.setFromMatrixColumn(e,1).length(),s=1/hn.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*o,t[5]=i[5]*o,t[6]=i[6]*o,t[7]=0,t[8]=i[8]*s,t[9]=i[9]*s,t[10]=i[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,o=e.z,s=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(o),h=Math.sin(o);if(e.order==="XYZ"){let f=s*u,m=s*h,g=a*u,x=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=m+g*c,t[5]=f-x*c,t[9]=-a*l,t[2]=x-f*c,t[6]=g+m*c,t[10]=s*l}else if(e.order==="YXZ"){let f=l*u,m=l*h,g=c*u,x=c*h;t[0]=f+x*a,t[4]=g*a-m,t[8]=s*c,t[1]=s*h,t[5]=s*u,t[9]=-a,t[2]=m*a-g,t[6]=x+f*a,t[10]=s*l}else if(e.order==="ZXY"){let f=l*u,m=l*h,g=c*u,x=c*h;t[0]=f-x*a,t[4]=-s*h,t[8]=g+m*a,t[1]=m+g*a,t[5]=s*u,t[9]=x-f*a,t[2]=-s*c,t[6]=a,t[10]=s*l}else if(e.order==="ZYX"){let f=s*u,m=s*h,g=a*u,x=a*h;t[0]=l*u,t[4]=g*c-m,t[8]=f*c+x,t[1]=l*h,t[5]=x*c+f,t[9]=m*c-g,t[2]=-c,t[6]=a*l,t[10]=s*l}else if(e.order==="YZX"){let f=s*l,m=s*c,g=a*l,x=a*c;t[0]=l*u,t[4]=x-f*h,t[8]=g*h+m,t[1]=h,t[5]=s*u,t[9]=-a*u,t[2]=-c*u,t[6]=m*h+g,t[10]=f-x*h}else if(e.order==="XZY"){let f=s*l,m=s*c,g=a*l,x=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+x,t[5]=s*u,t[9]=m*h-g,t[2]=g*h-m,t[6]=a*u,t[10]=x*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(am,e,lm)}lookAt(e,t,i){let r=this.elements;return hi.subVectors(e,t),hi.lengthSq()===0&&(hi.z=1),hi.normalize(),_r.crossVectors(i,hi),_r.lengthSq()===0&&(Math.abs(i.z)===1?hi.x+=1e-4:hi.z+=1e-4,hi.normalize(),_r.crossVectors(i,hi)),_r.normalize(),ys.crossVectors(hi,_r),r[0]=_r.x,r[4]=ys.x,r[8]=hi.x,r[1]=_r.y,r[5]=ys.y,r[9]=hi.y,r[2]=_r.z,r[6]=ys.z,r[10]=hi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,o=this.elements,s=i[0],a=i[4],l=i[8],c=i[12],u=i[1],h=i[5],f=i[9],m=i[13],g=i[2],x=i[6],p=i[10],d=i[14],v=i[3],_=i[7],y=i[11],S=i[15],A=r[0],T=r[4],L=r[8],w=r[12],M=r[1],P=r[5],D=r[9],F=r[13],N=r[2],O=r[6],k=r[10],X=r[14],G=r[3],J=r[7],Q=r[11],ae=r[15];return o[0]=s*A+a*M+l*N+c*G,o[4]=s*T+a*P+l*O+c*J,o[8]=s*L+a*D+l*k+c*Q,o[12]=s*w+a*F+l*X+c*ae,o[1]=u*A+h*M+f*N+m*G,o[5]=u*T+h*P+f*O+m*J,o[9]=u*L+h*D+f*k+m*Q,o[13]=u*w+h*F+f*X+m*ae,o[2]=g*A+x*M+p*N+d*G,o[6]=g*T+x*P+p*O+d*J,o[10]=g*L+x*D+p*k+d*Q,o[14]=g*w+x*F+p*X+d*ae,o[3]=v*A+_*M+y*N+S*G,o[7]=v*T+_*P+y*O+S*J,o[11]=v*L+_*D+y*k+S*Q,o[15]=v*w+_*F+y*X+S*ae,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],o=e[12],s=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],m=e[14],g=e[3],x=e[7],p=e[11],d=e[15];return g*(+o*l*h-r*c*h-o*a*f+i*c*f+r*a*m-i*l*m)+x*(+t*l*m-t*c*f+o*s*f-r*s*m+r*c*u-o*l*u)+p*(+t*c*h-t*a*m-o*s*h+i*s*m+o*a*u-i*c*u)+d*(-r*a*u-t*l*h+t*a*f+r*s*h-i*s*f+i*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],o=e[3],s=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],m=e[11],g=e[12],x=e[13],p=e[14],d=e[15],v=h*p*c-x*f*c+x*l*m-a*p*m-h*l*d+a*f*d,_=g*f*c-u*p*c-g*l*m+s*p*m+u*l*d-s*f*d,y=u*x*c-g*h*c+g*a*m-s*x*m-u*a*d+s*h*d,S=g*h*l-u*x*l-g*a*f+s*x*f+u*a*p-s*h*p,A=t*v+i*_+r*y+o*S;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/A;return e[0]=v*T,e[1]=(x*f*o-h*p*o-x*r*m+i*p*m+h*r*d-i*f*d)*T,e[2]=(a*p*o-x*l*o+x*r*c-i*p*c-a*r*d+i*l*d)*T,e[3]=(h*l*o-a*f*o-h*r*c+i*f*c+a*r*m-i*l*m)*T,e[4]=_*T,e[5]=(u*p*o-g*f*o+g*r*m-t*p*m-u*r*d+t*f*d)*T,e[6]=(g*l*o-s*p*o-g*r*c+t*p*c+s*r*d-t*l*d)*T,e[7]=(s*f*o-u*l*o+u*r*c-t*f*c-s*r*m+t*l*m)*T,e[8]=y*T,e[9]=(g*h*o-u*x*o-g*i*m+t*x*m+u*i*d-t*h*d)*T,e[10]=(s*x*o-g*a*o+g*i*c-t*x*c-s*i*d+t*a*d)*T,e[11]=(u*a*o-s*h*o-u*i*c+t*h*c+s*i*m-t*a*m)*T,e[12]=S*T,e[13]=(u*x*r-g*h*r+g*i*f-t*x*f-u*i*p+t*h*p)*T,e[14]=(g*a*r-s*x*r-g*i*l+t*x*l+s*i*p-t*a*p)*T,e[15]=(s*h*r-u*a*r+u*i*l-t*h*l-s*i*f+t*a*f)*T,this}scale(e){let t=this.elements,i=e.x,r=e.y,o=e.z;return t[0]*=i,t[4]*=r,t[8]*=o,t[1]*=i,t[5]*=r,t[9]*=o,t[2]*=i,t[6]*=r,t[10]*=o,t[3]*=i,t[7]*=r,t[11]*=o,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),o=1-i,s=e.x,a=e.y,l=e.z,c=o*s,u=o*a;return this.set(c*s+i,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+i,u*l-r*s,0,c*l-r*a,u*l+r*s,o*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,o,s){return this.set(1,i,o,0,e,1,s,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,o=t._x,s=t._y,a=t._z,l=t._w,c=o+o,u=s+s,h=a+a,f=o*c,m=o*u,g=o*h,x=s*u,p=s*h,d=a*h,v=l*c,_=l*u,y=l*h,S=i.x,A=i.y,T=i.z;return r[0]=(1-(x+d))*S,r[1]=(m+y)*S,r[2]=(g-_)*S,r[3]=0,r[4]=(m-y)*A,r[5]=(1-(f+d))*A,r[6]=(p+v)*A,r[7]=0,r[8]=(g+_)*T,r[9]=(p-v)*T,r[10]=(1-(f+x))*T,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,o=hn.set(r[0],r[1],r[2]).length(),s=hn.set(r[4],r[5],r[6]).length(),a=hn.set(r[8],r[9],r[10]).length();this.determinant()<0&&(o=-o),e.x=r[12],e.y=r[13],e.z=r[14],Pi.copy(this);let c=1/o,u=1/s,h=1/a;return Pi.elements[0]*=c,Pi.elements[1]*=c,Pi.elements[2]*=c,Pi.elements[4]*=u,Pi.elements[5]*=u,Pi.elements[6]*=u,Pi.elements[8]*=h,Pi.elements[9]*=h,Pi.elements[10]*=h,t.setFromRotationMatrix(Pi),i.x=o,i.y=s,i.z=a,this}makePerspective(e,t,i,r,o,s,a=$t,l=!1){let c=this.elements,u=2*o/(t-e),h=2*o/(i-r),f=(t+e)/(t-e),m=(i+r)/(i-r),g,x;if(l)g=o/(s-o),x=s*o/(s-o);else if(a===$t)g=-(s+o)/(s-o),x=-2*s*o/(s-o);else if(a===Ur)g=-s/(s-o),x=-s*o/(s-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,o,s,a=$t,l=!1){let c=this.elements,u=2/(t-e),h=2/(i-r),f=-(t+e)/(t-e),m=-(i+r)/(i-r),g,x;if(l)g=1/(s-o),x=s/(s-o);else if(a===$t)g=-2/(s-o),x=-(s+o)/(s-o);else if(a===Ur)g=-1/(s-o),x=-o/(s-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},hn=new C,Pi=new je,am=new C(0,0,0),lm=new C(1,1,1),_r=new C,ys=new C,hi=new C;var kc=new je,zc=new Oi,oi=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,o=r[0],s=r[4],a=r[8],l=r[1],c=r[5],u=r[9],h=r[2],f=r[6],m=r[10];switch(t){case"XYZ":this._y=Math.asin(Xe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-s,o)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Xe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,o),this._z=0);break;case"ZXY":this._x=Math.asin(Xe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,m),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-Xe(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin(Xe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,o)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-Xe(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return kc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(kc,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return zc.setFromEuler(this),this.setFromQuaternion(zc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};oi.DEFAULT_ORDER="XYZ";var un=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}};var cm=0,Bc=new C,fn=new Oi,er=new je,Ms=new C,Ao=new C,hm=new C,um=new Oi,Oc=new C(1,0,0),Gc=new C(0,1,0),Vc=new C(0,0,1),Hc={type:"added"},fm={type:"removed"},dn={type:"childadded",child:null},Na={type:"childremoved",child:null},Ot=class n extends ri{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:cm++}),this.uuid=ni(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new C,t=new oi,i=new Oi,r=new C(1,1,1);function o(){i.setFromEuler(t,!1)}function s(){t.setFromQuaternion(i,void 0,!1)}t._onChange(o),i._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new je},normalMatrix:{value:new Ue}}),this.matrix=new je,this.matrixWorld=new je,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new un,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return fn.setFromAxisAngle(e,t),this.quaternion.multiply(fn),this}rotateOnWorldAxis(e,t){return fn.setFromAxisAngle(e,t),this.quaternion.premultiply(fn),this}rotateX(e){return this.rotateOnAxis(Oc,e)}rotateY(e){return this.rotateOnAxis(Gc,e)}rotateZ(e){return this.rotateOnAxis(Vc,e)}translateOnAxis(e,t){return Bc.copy(e).applyQuaternion(this.quaternion),this.position.add(Bc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Oc,e)}translateY(e){return this.translateOnAxis(Gc,e)}translateZ(e){return this.translateOnAxis(Vc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(er.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ms.copy(e):Ms.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Ao.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?er.lookAt(Ao,Ms,this.up):er.lookAt(Ms,Ao,this.up),this.quaternion.setFromRotationMatrix(er),r&&(er.extractRotation(r.matrixWorld),fn.setFromRotationMatrix(er),this.quaternion.premultiply(fn.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Hc),dn.child=e,this.dispatchEvent(dn),dn.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(fm),Na.child=e,this.dispatchEvent(Na),Na.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),er.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),er.multiply(e.parent.matrixWorld)),e.applyMatrix4(er),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Hc),dn.child=e,this.dispatchEvent(dn),dn.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let s=this.children[i].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let o=0,s=r.length;o<s;o++)r[o].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ao,e,hm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ao,um,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let o=0,s=r.length;o<s;o++)r[o].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function o(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=o(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];o(e.shapes,h)}else o(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(o(e.materials,this.material[l]));r.material=a}else r.material=o(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(o(e.animations,l))}}if(t){let a=s(e.geometries),l=s(e.materials),c=s(e.textures),u=s(e.images),h=s(e.shapes),f=s(e.skeletons),m=s(e.animations),g=s(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),m.length>0&&(i.animations=m),g.length>0&&(i.nodes=g)}return i.object=r,i;function s(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};Ot.DEFAULT_UP=new C(0,1,0);Ot.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ot.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Li=new C,tr=new C,ka=new C,ir=new C,pn=new C,mn=new C,Wc=new C,za=new C,Ba=new C,Oa=new C,Ga=new Je,Va=new Je,Ha=new Je,yr=class n{constructor(e=new C,t=new C,i=new C){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Li.subVectors(e,t),r.cross(Li);let o=r.lengthSq();return o>0?r.multiplyScalar(1/Math.sqrt(o)):r.set(0,0,0)}static getBarycoord(e,t,i,r,o){Li.subVectors(r,t),tr.subVectors(i,t),ka.subVectors(e,t);let s=Li.dot(Li),a=Li.dot(tr),l=Li.dot(ka),c=tr.dot(tr),u=tr.dot(ka),h=s*c-a*a;if(h===0)return o.set(0,0,0),null;let f=1/h,m=(c*l-a*u)*f,g=(s*u-a*l)*f;return o.set(1-m-g,g,m)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,ir)===null?!1:ir.x>=0&&ir.y>=0&&ir.x+ir.y<=1}static getInterpolation(e,t,i,r,o,s,a,l){return this.getBarycoord(e,t,i,r,ir)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,ir.x),l.addScaledVector(s,ir.y),l.addScaledVector(a,ir.z),l)}static getInterpolatedAttribute(e,t,i,r,o,s){return Ga.setScalar(0),Va.setScalar(0),Ha.setScalar(0),Ga.fromBufferAttribute(e,t),Va.fromBufferAttribute(e,i),Ha.fromBufferAttribute(e,r),s.setScalar(0),s.addScaledVector(Ga,o.x),s.addScaledVector(Va,o.y),s.addScaledVector(Ha,o.z),s}static isFrontFacing(e,t,i,r){return Li.subVectors(i,t),tr.subVectors(e,t),Li.cross(tr).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Li.subVectors(this.c,this.b),tr.subVectors(this.a,this.b),Li.cross(tr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,o){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,o)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,o=this.c,s,a;pn.subVectors(r,i),mn.subVectors(o,i),za.subVectors(e,i);let l=pn.dot(za),c=mn.dot(za);if(l<=0&&c<=0)return t.copy(i);Ba.subVectors(e,r);let u=pn.dot(Ba),h=mn.dot(Ba);if(u>=0&&h<=u)return t.copy(r);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0)return s=l/(l-u),t.copy(i).addScaledVector(pn,s);Oa.subVectors(e,o);let m=pn.dot(Oa),g=mn.dot(Oa);if(g>=0&&m<=g)return t.copy(o);let x=m*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(i).addScaledVector(mn,a);let p=u*g-m*h;if(p<=0&&h-u>=0&&m-g>=0)return Wc.subVectors(o,r),a=(h-u)/(h-u+(m-g)),t.copy(r).addScaledVector(Wc,a);let d=1/(p+x+f);return s=x*d,a=f*d,t.copy(i).addScaledVector(pn,s).addScaledVector(mn,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}};var Xc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Mr={h:0,s:0,l:0},bs={h:0,s:0,l:0};function Wa(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Be=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Jt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,qe.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=qe.workingColorSpace){return this.r=e,this.g=t,this.b=i,qe.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=qe.workingColorSpace){if(e=Pc(e,1),t=Xe(t,0,1),i=Xe(i,0,1),t===0)this.r=this.g=this.b=i;else{let o=i<=.5?i*(1+t):i+t-i*t,s=2*i-o;this.r=Wa(s,o,e+1/3),this.g=Wa(s,o,e),this.b=Wa(s,o,e-1/3)}return qe.colorSpaceToWorking(this,r),this}setStyle(e,t=Jt){function i(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let o,s=r[1],a=r[2];switch(s){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,t);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,t);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let o=r[1],s=o.length;if(s===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(o,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Jt){let i=Xc[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ti(e.r),this.g=Ti(e.g),this.b=Ti(e.b),this}copyLinearToSRGB(e){return this.r=Dr(e.r),this.g=Dr(e.g),this.b=Dr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Jt){return qe.workingToColorSpace(Xt.copy(this),e),Math.round(Xe(Xt.r*255,0,255))*65536+Math.round(Xe(Xt.g*255,0,255))*256+Math.round(Xe(Xt.b*255,0,255))}getHexString(e=Jt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=qe.workingColorSpace){qe.workingToColorSpace(Xt.copy(this),t);let i=Xt.r,r=Xt.g,o=Xt.b,s=Math.max(i,r,o),a=Math.min(i,r,o),l,c,u=(a+s)/2;if(a===s)l=0,c=0;else{let h=s-a;switch(c=u<=.5?h/(s+a):h/(2-s-a),s){case i:l=(r-o)/h+(r<o?6:0);break;case r:l=(o-i)/h+2;break;case o:l=(i-r)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=qe.workingColorSpace){return qe.workingToColorSpace(Xt.copy(this),t),e.r=Xt.r,e.g=Xt.g,e.b=Xt.b,e}getStyle(e=Jt){qe.workingToColorSpace(Xt.copy(this),e);let t=Xt.r,i=Xt.g,r=Xt.b;return e!==Jt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Mr),this.setHSL(Mr.h+e,Mr.s+t,Mr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Mr),e.getHSL(bs);let i=cs(Mr.h,bs.h,t),r=cs(Mr.s,bs.s,t),o=cs(Mr.l,bs.l,t);return this.setHSL(i,r,o),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,o=e.elements;return this.r=o[0]*t+o[3]*i+o[6]*r,this.g=o[1]*t+o[4]*i+o[7]*r,this.b=o[2]*t+o[5]*i+o[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Xt=new Be;Be.NAMES=Xc;var dm=0,Gi=class extends ri{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:dm++}),this.uuid=ni(),this.name="",this.type="Material",this.blending=qi,this.side=jt,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Gn,this.blendDst=Vn,this.blendEquation=Yi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Be(0,0,0),this.blendAlpha=0,this.depthFunc=lr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Aa,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Lr,this.stencilZFail=Lr,this.stencilZPass=Lr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==qi&&(i.blending=this.blending),this.side!==jt&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Gn&&(i.blendSrc=this.blendSrc),this.blendDst!==Vn&&(i.blendDst=this.blendDst),this.blendEquation!==Yi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==lr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Aa&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Lr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Lr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Lr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(o){let s=[];for(let a in o){let l=o[a];delete l.metadata,s.push(l)}return s}if(t){let o=r(e.textures),s=r(e.images);o.length>0&&(i.textures=o),s.length>0&&(i.images=s)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let o=0;o!==r;++o)i[o]=t[o].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var gn=class extends Gi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.combine=es,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Ct=new C,Ss=new ye,pm=0,we=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:pm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=bo,this.updateRanges=[],this.gpuType=Bt,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,o=this.itemSize;r<o;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ss.fromBufferAttribute(this,t),Ss.applyMatrix3(e),this.setXY(t,Ss.x,Ss.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ct.fromBufferAttribute(this,t),Ct.applyMatrix3(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ct.fromBufferAttribute(this,t),Ct.applyMatrix4(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ct.fromBufferAttribute(this,t),Ct.applyNormalMatrix(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ct.fromBufferAttribute(this,t),Ct.transformDirection(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=gi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=ot(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=gi(t,this.array)),t}setX(e,t){return this.normalized&&(t=ot(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=gi(t,this.array)),t}setY(e,t){return this.normalized&&(t=ot(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=gi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ot(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=gi(t,this.array)),t}setW(e,t){return this.normalized&&(t=ot(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=ot(t,this.array),i=ot(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=ot(t,this.array),i=ot(i,this.array),r=ot(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,o){return e*=this.itemSize,this.normalized&&(t=ot(t,this.array),i=ot(i,this.array),r=ot(r,this.array),o=ot(o,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=o,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==bo&&(e.usage=this.usage),e}};var vn=class extends we{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var xn=class extends we{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var qt=class extends we{constructor(e,t,i){super(new Float32Array(e),t,i)}};var mm=0,xi=new je,Xa=new Ot,_n=new C,ui=new vi,To=new vi,kt=new C,tt=class n extends ri{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:mm++}),this.uuid=ni(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(hs(e)?xn:vn)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let o=new Ue().getNormalMatrix(e);i.applyNormalMatrix(o),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return xi.makeRotationFromQuaternion(e),this.applyMatrix4(xi),this}rotateX(e){return xi.makeRotationX(e),this.applyMatrix4(xi),this}rotateY(e){return xi.makeRotationY(e),this.applyMatrix4(xi),this}rotateZ(e){return xi.makeRotationZ(e),this.applyMatrix4(xi),this}translate(e,t,i){return xi.makeTranslation(e,t,i),this.applyMatrix4(xi),this}scale(e,t,i){return xi.makeScale(e,t,i),this.applyMatrix4(xi),this}lookAt(e){return Xa.lookAt(e),Xa.updateMatrix(),this.applyMatrix4(Xa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_n).negate(),this.translate(_n.x,_n.y,_n.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,o=e.length;r<o;r++){let s=e[r];i.push(s.x,s.y,s.z||0)}this.setAttribute("position",new qt(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let o=e[r];t.setXYZ(r,o.x,o.y,o.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let o=t[i];ui.setFromBufferAttribute(o),this.morphTargetsRelative?(kt.addVectors(this.boundingBox.min,ui.min),this.boundingBox.expandByPoint(kt),kt.addVectors(this.boundingBox.max,ui.max),this.boundingBox.expandByPoint(kt)):(this.boundingBox.expandByPoint(ui.min),this.boundingBox.expandByPoint(ui.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ci);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(e){let i=this.boundingSphere.center;if(ui.setFromBufferAttribute(e),t)for(let o=0,s=t.length;o<s;o++){let a=t[o];To.setFromBufferAttribute(a),this.morphTargetsRelative?(kt.addVectors(ui.min,To.min),ui.expandByPoint(kt),kt.addVectors(ui.max,To.max),ui.expandByPoint(kt)):(ui.expandByPoint(To.min),ui.expandByPoint(To.max))}ui.getCenter(i);let r=0;for(let o=0,s=e.count;o<s;o++)kt.fromBufferAttribute(e,o),r=Math.max(r,i.distanceToSquared(kt));if(t)for(let o=0,s=t.length;o<s;o++){let a=t[o],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)kt.fromBufferAttribute(a,c),l&&(_n.fromBufferAttribute(e,c),kt.add(_n)),r=Math.max(r,i.distanceToSquared(kt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,o=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new we(new Float32Array(4*i.count),4));let s=this.getAttribute("tangent"),a=[],l=[];for(let L=0;L<i.count;L++)a[L]=new C,l[L]=new C;let c=new C,u=new C,h=new C,f=new ye,m=new ye,g=new ye,x=new C,p=new C;function d(L,w,M){c.fromBufferAttribute(i,L),u.fromBufferAttribute(i,w),h.fromBufferAttribute(i,M),f.fromBufferAttribute(o,L),m.fromBufferAttribute(o,w),g.fromBufferAttribute(o,M),u.sub(c),h.sub(c),m.sub(f),g.sub(f);let P=1/(m.x*g.y-g.x*m.y);isFinite(P)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(h,-m.y).multiplyScalar(P),p.copy(h).multiplyScalar(m.x).addScaledVector(u,-g.x).multiplyScalar(P),a[L].add(x),a[w].add(x),a[M].add(x),l[L].add(p),l[w].add(p),l[M].add(p))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let L=0,w=v.length;L<w;++L){let M=v[L],P=M.start,D=M.count;for(let F=P,N=P+D;F<N;F+=3)d(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let _=new C,y=new C,S=new C,A=new C;function T(L){S.fromBufferAttribute(r,L),A.copy(S);let w=a[L];_.copy(w),_.sub(S.multiplyScalar(S.dot(w))).normalize(),y.crossVectors(A,w);let P=y.dot(l[L])<0?-1:1;s.setXYZW(L,_.x,_.y,_.z,P)}for(let L=0,w=v.length;L<w;++L){let M=v[L],P=M.start,D=M.count;for(let F=P,N=P+D;F<N;F+=3)T(e.getX(F+0)),T(e.getX(F+1)),T(e.getX(F+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new we(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,m=i.count;f<m;f++)i.setXYZ(f,0,0,0);let r=new C,o=new C,s=new C,a=new C,l=new C,c=new C,u=new C,h=new C;if(e)for(let f=0,m=e.count;f<m;f+=3){let g=e.getX(f+0),x=e.getX(f+1),p=e.getX(f+2);r.fromBufferAttribute(t,g),o.fromBufferAttribute(t,x),s.fromBufferAttribute(t,p),u.subVectors(s,o),h.subVectors(r,o),u.cross(h),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,p),a.add(u),l.add(u),c.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,m=t.count;f<m;f+=3)r.fromBufferAttribute(t,f+0),o.fromBufferAttribute(t,f+1),s.fromBufferAttribute(t,f+2),u.subVectors(s,o),h.subVectors(r,o),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)kt.fromBufferAttribute(e,t),kt.normalize(),e.setXYZ(t,kt.x,kt.y,kt.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u),m=0,g=0;for(let x=0,p=l.length;x<p;x++){a.isInterleavedBufferAttribute?m=l[x]*a.data.stride+a.offset:m=l[x]*u;for(let d=0;d<u;d++)f[g++]=c[m++]}return new we(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=e(l,i);t.setAttribute(a,c)}let o=this.morphAttributes;for(let a in o){let l=[],c=o[a];for(let u=0,h=c.length;u<h;u++){let f=c[u],m=e(f,i);l.push(m)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let a=0,l=s.length;a<l;a++){let c=s[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},o=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let m=c[h];u.push(m.toJSON(e.data))}u.length>0&&(r[l]=u,o=!0)}o&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(t))}let o=e.morphAttributes;for(let c in o){let u=[],h=o[c];for(let f=0,m=h.length;f<m;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let s=e.groups;for(let c=0,u=s.length;c<u;c++){let h=s[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}};var qc=new je,Nr=new _s,ws=new ci,Yc=new C,Es=new C,As=new C,Ts=new C,qa=new C,Rs=new C,Kc=new C,Cs=new C,Ye=class extends Ot{constructor(e=new tt,t=new gn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,s=r.length;o<s;o++){let a=r[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,o=i.morphAttributes.position,s=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(o&&a){Rs.set(0,0,0);for(let l=0,c=o.length;l<c;l++){let u=a[l],h=o[l];u!==0&&(qa.fromBufferAttribute(h,e),s?Rs.addScaledVector(qa,u):Rs.addScaledVector(qa.sub(t),u))}t.add(Rs)}return t}raycast(e,t){let i=this.geometry,r=this.material,o=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ws.copy(i.boundingSphere),ws.applyMatrix4(o),Nr.copy(e.ray).recast(e.near),!(ws.containsPoint(Nr.origin)===!1&&(Nr.intersectSphere(ws,Yc)===null||Nr.origin.distanceToSquared(Yc)>(e.far-e.near)**2))&&(qc.copy(o).invert(),Nr.copy(e.ray).applyMatrix4(qc),!(i.boundingBox!==null&&Nr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Nr)))}_computeIntersections(e,t,i){let r,o=this.geometry,s=this.material,a=o.index,l=o.attributes.position,c=o.attributes.uv,u=o.attributes.uv1,h=o.attributes.normal,f=o.groups,m=o.drawRange;if(a!==null)if(Array.isArray(s))for(let g=0,x=f.length;g<x;g++){let p=f[g],d=s[p.materialIndex],v=Math.max(p.start,m.start),_=Math.min(a.count,Math.min(p.start+p.count,m.start+m.count));for(let y=v,S=_;y<S;y+=3){let A=a.getX(y),T=a.getX(y+1),L=a.getX(y+2);r=Ps(this,d,e,i,c,u,h,A,T,L),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{let g=Math.max(0,m.start),x=Math.min(a.count,m.start+m.count);for(let p=g,d=x;p<d;p+=3){let v=a.getX(p),_=a.getX(p+1),y=a.getX(p+2);r=Ps(this,s,e,i,c,u,h,v,_,y),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(s))for(let g=0,x=f.length;g<x;g++){let p=f[g],d=s[p.materialIndex],v=Math.max(p.start,m.start),_=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let y=v,S=_;y<S;y+=3){let A=y,T=y+1,L=y+2;r=Ps(this,d,e,i,c,u,h,A,T,L),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{let g=Math.max(0,m.start),x=Math.min(l.count,m.start+m.count);for(let p=g,d=x;p<d;p+=3){let v=p,_=p+1,y=p+2;r=Ps(this,s,e,i,c,u,h,v,_,y),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}}};function gm(n,e,t,i,r,o,s,a){let l;if(e.side===_t?l=i.intersectTriangle(s,o,r,!0,a):l=i.intersectTriangle(r,o,s,e.side===jt,a),l===null)return null;Cs.copy(a),Cs.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Cs);return c<t.near||c>t.far?null:{distance:c,point:Cs.clone(),object:n}}function Ps(n,e,t,i,r,o,s,a,l,c){n.getVertexPosition(a,Es),n.getVertexPosition(l,As),n.getVertexPosition(c,Ts);let u=gm(n,e,t,i,Es,As,Ts,Kc);if(u){let h=new C;yr.getBarycoord(Kc,Es,As,Ts,h),r&&(u.uv=yr.getInterpolatedAttribute(r,a,l,c,h,new ye)),o&&(u.uv1=yr.getInterpolatedAttribute(o,a,l,c,h,new ye)),s&&(u.normal=yr.getInterpolatedAttribute(s,a,l,c,h,new C),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new C,materialIndex:0};yr.getNormal(Es,As,Ts,f.normal),u.face=f,u.barycoord=h}return u}var br=class n extends tt{constructor(e=1,t=1,i=1,r=1,o=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:o,depthSegments:s};let a=this;r=Math.floor(r),o=Math.floor(o),s=Math.floor(s);let l=[],c=[],u=[],h=[],f=0,m=0;g("z","y","x",-1,-1,i,t,e,s,o,0),g("z","y","x",1,-1,i,t,-e,s,o,1),g("x","z","y",1,1,e,i,t,r,s,2),g("x","z","y",1,-1,e,i,-t,r,s,3),g("x","y","z",1,-1,e,t,i,r,o,4),g("x","y","z",-1,-1,e,t,-i,r,o,5),this.setIndex(l),this.setAttribute("position",new qt(c,3)),this.setAttribute("normal",new qt(u,3)),this.setAttribute("uv",new qt(h,2));function g(x,p,d,v,_,y,S,A,T,L,w){let M=y/T,P=S/L,D=y/2,F=S/2,N=A/2,O=T+1,k=L+1,X=0,G=0,J=new C;for(let Q=0;Q<k;Q++){let ae=Q*P-F;for(let fe=0;fe<O;fe++){let ke=fe*M-D;J[x]=ke*v,J[p]=ae*_,J[d]=N,c.push(J.x,J.y,J.z),J[x]=0,J[p]=0,J[d]=A>0?1:-1,u.push(J.x,J.y,J.z),h.push(fe/T),h.push(1-Q/L),X+=1}}for(let Q=0;Q<L;Q++)for(let ae=0;ae<T;ae++){let fe=f+ae+O*Q,ke=f+ae+O*(Q+1),Oe=f+(ae+1)+O*(Q+1),$e=f+(ae+1)+O*Q;l.push(fe,ke,$e),l.push(ke,Oe,$e),G+=6}a.addGroup(m,G,w),m+=G,f+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function rr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function Yt(n){let e={};for(let t=0;t<n.length;t++){let i=rr(n[t]);for(let r in i)e[r]=i[r]}return e}function jc(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Ls(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:qe.workingColorSpace}var Zc={clone:rr,merge:Yt};var Jc=`
void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}
`;var $c=`
void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}
`;var Gt=class extends Gi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Jc,this.fragmentShader=$c,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=rr(e.uniforms),this.uniformsGroups=jc(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let s=this.uniforms[r].value;s&&s.isTexture?t.uniforms[r]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[r]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[r]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[r]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[r]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[r]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[r]={type:"m4",value:s.toArray()}:t.uniforms[r]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}};var yn=class extends Ot{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new je,this.projectionMatrix=new je,this.projectionMatrixInverse=new je,this.coordinateSystem=$t,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}};var Sr=new C,Qc=new ye,eh=new ye,Pt=class extends yn{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=So*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ls*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return So*2*Math.atan(Math.tan(ls*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Sr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Sr.x,Sr.y).multiplyScalar(-e/Sr.z),Sr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Sr.x,Sr.y).multiplyScalar(-e/Sr.z)}getViewSize(e,t){return this.getViewBounds(e,Qc,eh),t.subVectors(eh,Qc)}setViewOffset(e,t,i,r,o,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=o,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ls*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,o=-.5*r,s=this.view;if(this.view!==null&&this.view.enabled){let l=s.fullWidth,c=s.fullHeight;o+=s.offsetX*r/l,t-=s.offsetY*i/c,r*=s.width/l,i*=s.height/c}let a=this.filmOffset;a!==0&&(o+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Mn=-90,bn=1,Us=class extends Ot{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Pt(Mn,bn,e,t);r.layers=this.layers,this.add(r);let o=new Pt(Mn,bn,e,t);o.layers=this.layers,this.add(o);let s=new Pt(Mn,bn,e,t);s.layers=this.layers,this.add(s);let a=new Pt(Mn,bn,e,t);a.layers=this.layers,this.add(a);let l=new Pt(Mn,bn,e,t);l.layers=this.layers,this.add(l);let c=new Pt(Mn,bn,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,o,s,a,l]=t;for(let c of t)this.remove(c);if(e===$t)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ur)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[o,s,a,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,o),e.setRenderTarget(i,1,r),e.render(t,s),e.setRenderTarget(i,2,r),e.render(t,a),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(i,4,r),e.render(t,c),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,r),e.render(t,u),e.setRenderTarget(h,f,m),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}};var Sn=class extends yt{constructor(e=[],t=wi,i,r,o,s,a,l,c,u){super(e,t,i,r,o,s,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var Ds=class extends Rt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Sn(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new br(5,5,5),o=new Gt({name:"CubemapFromEquirect",uniforms:rr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:_t,blending:Ht});o.uniforms.tEquirect.value=t;let s=new Ye(r,o),a=t.minFilter;return t.minFilter===Ut&&(t.minFilter=ut),new Us(1,10,this).update(e,s),t.minFilter=a,s.geometry.dispose(),s.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let o=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,i,r);e.setRenderTarget(o)}};var Vi=class extends Ot{constructor(){super(),this.isGroup=!0,this.type="Group"}};var vm={type:"move"},wn=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Vi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Vi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Vi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,o=null,s=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){s=!0;for(let x of e.hand.values()){let p=t.getJointPose(x,i),d=this._getHandJoint(c,x);p!==null&&(d.matrix.fromArray(p.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=p.radius),d.visible=p!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),m=.02,g=.005;c.inputState.pinching&&f>m+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=m-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(o=t.getPose(e.gripSpace,i),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&o!==null&&(r=o),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(vm)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=o!==null),c!==null&&(c.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Vi;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var _i=class extends Ot{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new oi,this.environmentIntensity=1,this.environmentRotation=new oi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Fs=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=bo,this.updateRanges=[],this.version=0,this.uuid=ni()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,o=this.stride;r<o;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ni()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ni()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}};var Qt=new C,En=class n{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix4(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Qt.fromBufferAttribute(this,t),Qt.applyNormalMatrix(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Qt.fromBufferAttribute(this,t),Qt.transformDirection(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=gi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=ot(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=ot(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ot(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ot(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ot(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=gi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=gi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=gi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=gi(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=ot(t,this.array),i=ot(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ot(t,this.array),i=ot(i,this.array),r=ot(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,o){return e=e*this.data.stride+this.offset,this.normalized&&(t=ot(t,this.array),i=ot(i,this.array),r=ot(r,this.array),o=ot(o,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=o,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)t.push(this.data.array[r+o])}return new we(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)t.push(this.data.array[r+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var yi=class extends yt{constructor(e=null,t=1,i=1,r,o,s,a,l,c=mt,u=mt,h,f){super(null,s,a,l,c,u,r,o,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Vt=class extends we{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};var Ya=new C,xm=new C,_m=new Ue,Ui=class{constructor(e=new C(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Ya.subVectors(i,t).cross(xm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Ya),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return o<0||o>1?null:t.copy(e.start).addScaledVector(i,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||_m.getNormalMatrix(e),r=this.coplanarPoint(Ya).applyMatrix4(e),o=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(o),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}};var kr=new ci,ym=new ye(.5,.5),Is=new C,An=class{constructor(e=new Ui,t=new Ui,i=new Ui,r=new Ui,o=new Ui,s=new Ui){this.planes=[e,t,i,r,o,s]}set(e,t,i,r,o,s){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(o),a[5].copy(s),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=$t,i=!1){let r=this.planes,o=e.elements,s=o[0],a=o[1],l=o[2],c=o[3],u=o[4],h=o[5],f=o[6],m=o[7],g=o[8],x=o[9],p=o[10],d=o[11],v=o[12],_=o[13],y=o[14],S=o[15];if(r[0].setComponents(c-s,m-u,d-g,S-v).normalize(),r[1].setComponents(c+s,m+u,d+g,S+v).normalize(),r[2].setComponents(c+a,m+h,d+x,S+_).normalize(),r[3].setComponents(c-a,m-h,d-x,S-_).normalize(),i)r[4].setComponents(l,f,p,y).normalize(),r[5].setComponents(c-l,m-f,d-p,S-y).normalize();else if(r[4].setComponents(c-l,m-f,d-p,S-y).normalize(),t===$t)r[5].setComponents(c+l,m+f,d+p,S+y).normalize();else if(t===Ur)r[5].setComponents(l,f,p,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),kr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),kr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(kr)}intersectsSprite(e){kr.center.set(0,0,0);let t=ym.distanceTo(e.center);return kr.radius=.7071067811865476+t,kr.applyMatrix4(e.matrixWorld),this.intersectsSphere(kr)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let o=0;o<6;o++)if(t[o].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(Is.x=r.normal.x>0?e.max.x:e.min.x,Is.y=r.normal.y>0?e.max.y:e.min.y,Is.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Is)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ro=class extends yt{constructor(e,t,i,r,o,s,a,l,c){super(e,t,i,r,o,s,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var nr=class extends yt{constructor(e,t,i=Zt,r,o,s,a=mt,l=mt,c,u=Zi,h=1){if(u!==Zi&&u!==Ji)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,r,o,s,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new pr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}};var Tn=class extends yt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Ns=class n extends tt{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};let o=[],s=[];a(r),c(i),u(),this.setAttribute("position",new qt(o,3)),this.setAttribute("normal",new qt(o.slice(),3)),this.setAttribute("uv",new qt(s,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let _=new C,y=new C,S=new C;for(let A=0;A<t.length;A+=3)m(t[A+0],_),m(t[A+1],y),m(t[A+2],S),l(_,y,S,v)}function l(v,_,y,S){let A=S+1,T=[];for(let L=0;L<=A;L++){T[L]=[];let w=v.clone().lerp(y,L/A),M=_.clone().lerp(y,L/A),P=A-L;for(let D=0;D<=P;D++)D===0&&L===A?T[L][D]=w:T[L][D]=w.clone().lerp(M,D/P)}for(let L=0;L<A;L++)for(let w=0;w<2*(A-L)-1;w++){let M=Math.floor(w/2);w%2===0?(f(T[L][M+1]),f(T[L+1][M]),f(T[L][M])):(f(T[L][M+1]),f(T[L+1][M+1]),f(T[L+1][M]))}}function c(v){let _=new C;for(let y=0;y<o.length;y+=3)_.x=o[y+0],_.y=o[y+1],_.z=o[y+2],_.normalize().multiplyScalar(v),o[y+0]=_.x,o[y+1]=_.y,o[y+2]=_.z}function u(){let v=new C;for(let _=0;_<o.length;_+=3){v.x=o[_+0],v.y=o[_+1],v.z=o[_+2];let y=p(v)/2/Math.PI+.5,S=d(v)/Math.PI+.5;s.push(y,1-S)}g(),h()}function h(){for(let v=0;v<s.length;v+=6){let _=s[v+0],y=s[v+2],S=s[v+4],A=Math.max(_,y,S),T=Math.min(_,y,S);A>.9&&T<.1&&(_<.2&&(s[v+0]+=1),y<.2&&(s[v+2]+=1),S<.2&&(s[v+4]+=1))}}function f(v){o.push(v.x,v.y,v.z)}function m(v,_){let y=v*3;_.x=e[y+0],_.y=e[y+1],_.z=e[y+2]}function g(){let v=new C,_=new C,y=new C,S=new C,A=new ye,T=new ye,L=new ye;for(let w=0,M=0;w<o.length;w+=9,M+=6){v.set(o[w+0],o[w+1],o[w+2]),_.set(o[w+3],o[w+4],o[w+5]),y.set(o[w+6],o[w+7],o[w+8]),A.set(s[M+0],s[M+1]),T.set(s[M+2],s[M+3]),L.set(s[M+4],s[M+5]),S.copy(v).add(_).add(y).divideScalar(3);let P=p(S);x(A,M+0,v,P),x(T,M+2,_,P),x(L,M+4,y,P)}}function x(v,_,y,S){S<0&&v.x===1&&(s[_]=v.x-1),y.x===0&&y.z===0&&(s[_]=S/2/Math.PI+.5)}function p(v){return Math.atan2(v.z,-v.x)}function d(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}};var ks=class n extends Ns{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,o,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var Rn=class n extends tt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let o=e/2,s=t/2,a=Math.floor(i),l=Math.floor(r),c=a+1,u=l+1,h=e/a,f=t/l,m=[],g=[],x=[],p=[];for(let d=0;d<u;d++){let v=d*f-s;for(let _=0;_<c;_++){let y=_*h-o;g.push(y,-v,0),x.push(0,0,1),p.push(_/a),p.push(1-d/l)}}for(let d=0;d<l;d++)for(let v=0;v<a;v++){let _=v+c*d,y=v+c*(d+1),S=v+1+c*(d+1),A=v+1+c*d;m.push(_,y,A),m.push(y,S,A)}this.setIndex(m),this.setAttribute("position",new qt(g,3)),this.setAttribute("normal",new qt(x,3)),this.setAttribute("uv",new qt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Di=class extends Gt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var zs=class extends Gi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=_c,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}};var Bs=class extends Gi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};var Fi=class extends yn{constructor(e=-1,t=1,i=1,r=-1,o=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=o,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,o,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=o,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,o=i-e,s=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=c*this.view.offsetX,s=o+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(o,s,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var fi=class extends tt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Os=class extends Pt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Co=class extends Fs{constructor(e,t,i=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}};function Ka(n,e,t,i){let r=Mm(i);switch(t){case ss:return n*e;case jr:return n*e/r.components*r.byteLength;case ur:return n*e/r.components*r.byteLength;case fr:return n*e*2/r.components*r.byteLength;case Zr:return n*e*2/r.components*r.byteLength;case as:return n*e*3/r.components*r.byteLength;case dt:return n*e*4/r.components*r.byteLength;case Jr:return n*e*4/r.components*r.byteLength;case $r:case Qr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case en:case tn:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Kn:case Zn:return Math.max(n,16)*Math.max(e,8)/4;case Yn:case jn:return Math.max(n,8)*Math.max(e,8)/2;case Jn:case $n:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Qn:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case eo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case to:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case io:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case ro:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case no:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case oo:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case so:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case ao:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case lo:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case co:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case ho:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case uo:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case fo:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case po:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case mo:case go:case vo:return Math.ceil(n/4)*Math.ceil(e/4)*16;case xo:case _o:return Math.ceil(n/4)*Math.ceil(e/4)*8;case yo:case Mo:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Mm(n){switch(n){case ft:case is:return{byteLength:1,components:1};case Ki:case rs:case Bi:return{byteLength:2,components:1};case Yr:case Kr:return{byteLength:2,components:4};case Zt:case qr:case Bt:return{byteLength:4,components:1};case ns:case os:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Gs(){let n=null,e=!1,t=null,i=null;function r(o,s){t(o,s),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(o){t=o},setContext:function(o){n=o}}}function th(n){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,h=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,u),a.onUploadCallback();let m;if(c instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)m=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=n.SHORT;else if(c instanceof Uint32Array)m=n.UNSIGNED_INT;else if(c instanceof Int32Array)m=n.INT;else if(c instanceof Int8Array)m=n.BYTE;else if(c instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,c){let u=l.array,h=l.updateRanges;if(n.bindBuffer(c,a),h.length===0)n.bufferSubData(c,0,u);else{h.sort((m,g)=>m.start-g.start);let f=0;for(let m=1;m<h.length;m++){let g=h[f],x=h[m];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,h[f]=x)}h.length=f+1;for(let m=0,g=h.length;m<g;m++){let x=h[m];n.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function s(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:o,update:s}}var ih=`
#ifdef USE_ALPHAHASH

	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;

#endif
`;var rh=`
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
`;var nh=`
#ifdef USE_ALPHAMAP

	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;

#endif
`;var oh=`
#ifdef USE_ALPHAMAP

	uniform sampler2D alphaMap;

#endif
`;var sh=`
#ifdef USE_ALPHATEST

	#ifdef ALPHA_TO_COVERAGE

	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;

	#else

	if ( diffuseColor.a < alphaTest ) discard;

	#endif

#endif
`;var ah=`
#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif
`;var lh=`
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
`;var ch=`
#ifdef USE_AOMAP

	uniform sampler2D aoMap;
	uniform float aoMapIntensity;

#endif
`;var hh=`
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
`;var uh=`
#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif
`;var fh=`
vec3 transformed = vec3( position );

#ifdef USE_ALPHAHASH

	vPosition = vec3( position );

#endif
`;var dh=`
vec3 objectNormal = vec3( normal );

#ifdef USE_TANGENT

	vec3 objectTangent = vec3( tangent.xyz );

#endif
`;var ph=`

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

`;var mh=`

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

`;var gh=`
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
`;var vh=`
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
`;var xh=`
#if NUM_CLIPPING_PLANES > 0

	varying vec3 vClipPosition;

	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];

#endif
`;var _h=`
#if NUM_CLIPPING_PLANES > 0

	varying vec3 vClipPosition;

#endif
`;var yh=`
#if NUM_CLIPPING_PLANES > 0

	vClipPosition = - mvPosition.xyz;

#endif
`;var Mh=`
#if defined( USE_COLOR_ALPHA )

	diffuseColor *= vColor;

#elif defined( USE_COLOR )

	diffuseColor.rgb *= vColor;

#endif
`;var bh=`
#if defined( USE_COLOR_ALPHA )

	varying vec4 vColor;

#elif defined( USE_COLOR )

	varying vec3 vColor;

#endif
`;var Sh=`
#if defined( USE_COLOR_ALPHA )

	varying vec4 vColor;

#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )

	varying vec3 vColor;

#endif
`;var wh=`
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
`;var Eh=`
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
`;var Ah=`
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
`;var Th=`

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
`;var Rh=`
#ifdef USE_DISPLACEMENTMAP

	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;

#endif
`;var Ch=`
#ifdef USE_DISPLACEMENTMAP

	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );

#endif
`;var Ph=`
#ifdef USE_EMISSIVEMAP

	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );

	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE

		// use inline sRGB decode until browsers properly support SRGB8_ALPHA8 with video textures (#26516)

		emissiveColor = sRGBTransferEOTF( emissiveColor );

	#endif

	totalEmissiveRadiance *= emissiveColor.rgb;

#endif
`;var Lh=`
#ifdef USE_EMISSIVEMAP

	uniform sampler2D emissiveMap;

#endif
`;var Uh=`
gl_FragColor = linearToOutputTexel( gl_FragColor );
`;var Dh=`

vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}

vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}

vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}

`;var Fh=`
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
`;var Ih=`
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
`;var Nh=`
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
`;var kh=`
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
`;var zh=`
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
`;var Bh=`
#ifdef USE_FOG

	vFogDepth = - mvPosition.z;

#endif
`;var Oh=`
#ifdef USE_FOG

	varying float vFogDepth;

#endif
`;var Gh=`
#ifdef USE_FOG

	#ifdef FOG_EXP2

		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );

	#else

		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );

	#endif

	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );

#endif
`;var Vh=`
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
`;var Hh=`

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
`;var Wh=`
#ifdef USE_LIGHTMAP

	uniform sampler2D lightMap;
	uniform float lightMapIntensity;

#endif
`;var Xh=`
LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;
`;var qh=`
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
`;var Yh=`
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
`;var Kh=`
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
`;var jh=`
ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;
`;var Zh=`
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
`;var Jh=`
BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;
`;var $h=`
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
`;var Qh=`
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
`;var eu=`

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
`;var tu=`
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
`;var iu=`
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
`;var ru=`
#if defined( RE_IndirectDiffuse )

	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

#endif

#if defined( RE_IndirectSpecular )

	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

#endif
`;var nu=`
#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )

	// Doing a strict comparison with == 1.0 can cause noise artifacts
	// on some platforms. See issue #17623.
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;

#endif
`;var ou=`
#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )

	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;

#endif
`;var su=`
#ifdef USE_LOGARITHMIC_DEPTH_BUFFER

	varying float vFragDepth;
	varying float vIsPerspective;

#endif
`;var au=`
#ifdef USE_LOGARITHMIC_DEPTH_BUFFER

	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );

#endif
`;var lu=`
#ifdef USE_MAP

	vec4 sampledDiffuseColor = texture2D( map, vMapUv );

	#ifdef DECODE_VIDEO_TEXTURE

		// use inline sRGB decode until browsers properly support SRGB8_ALPHA8 with video textures (#26516)

		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );

	#endif

	diffuseColor *= sampledDiffuseColor;

#endif
`;var cu=`
#ifdef USE_MAP

	uniform sampler2D map;

#endif
`;var hu=`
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
`;var uu=`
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
`;var fu=`
float metalnessFactor = metalness;

#ifdef USE_METALNESSMAP

	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );

	// reads channel B, compatible with a combined OcclusionRoughnessMetallic (RGB) texture
	metalnessFactor *= texelMetalness.b;

#endif
`;var du=`
#ifdef USE_METALNESSMAP

	uniform sampler2D metalnessMap;

#endif
`;var pu=`
#ifdef USE_INSTANCING_MORPH

	float morphTargetInfluences[ MORPHTARGETS_COUNT ];

	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;

	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {

		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;

	}
#endif
`;var mu=`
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
`;var gu=`
#ifdef USE_MORPHNORMALS

	// morphTargetBaseInfluence is set based on BufferGeometry.morphTargetsRelative value:
	// When morphTargetsRelative is false, this is set to 1 - sum(influences); this results in normal = sum((target - base) * influence)
	// When morphTargetsRelative is true, this is set to 1; as a result, all morph targets are simply added to the base after weighting
	objectNormal *= morphTargetBaseInfluence;

	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {

		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];

	}

#endif
`;var vu=`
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
`;var xu=`
#ifdef USE_MORPHTARGETS

	// morphTargetBaseInfluence is set based on BufferGeometry.morphTargetsRelative value:
	// When morphTargetsRelative is false, this is set to 1 - sum(influences); this results in position = sum((target - base) * influence)
	// When morphTargetsRelative is true, this is set to 1; as a result, all morph targets are simply added to the base after weighting
	transformed *= morphTargetBaseInfluence;

	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {

		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];

	}

#endif
`;var _u=`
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

`;var yu=`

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
`;var Mu=`
#ifndef FLAT_SHADED

	varying vec3 vNormal;

	#ifdef USE_TANGENT

		varying vec3 vTangent;
		varying vec3 vBitangent;

	#endif

#endif
`;var bu=`
#ifndef FLAT_SHADED

	varying vec3 vNormal;

	#ifdef USE_TANGENT

		varying vec3 vTangent;
		varying vec3 vBitangent;

	#endif

#endif
`;var Su=`
#ifndef FLAT_SHADED // normal is computed with derivatives when FLAT_SHADED

	vNormal = normalize( transformedNormal );

	#ifdef USE_TANGENT

		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );

	#endif

#endif
`;var wu=`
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
`;var Eu=`
#ifdef USE_CLEARCOAT

	vec3 clearcoatNormal = nonPerturbedNormal;

#endif
`;var Au=`
#ifdef USE_CLEARCOAT_NORMALMAP

	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;

	clearcoatNormal = normalize( tbn2 * clearcoatMapN );

#endif
`;var Tu=`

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
`;var Ru=`

#ifdef USE_IRIDESCENCEMAP

	uniform sampler2D iridescenceMap;

#endif

#ifdef USE_IRIDESCENCE_THICKNESSMAP

	uniform sampler2D iridescenceThicknessMap;

#endif
`;var Cu=`
#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif

#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif

gl_FragColor = vec4( outgoingLight, diffuseColor.a );
`;var Pu=`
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
`;var Lu=`
#ifdef PREMULTIPLIED_ALPHA

	// Get normal blending with premultipled, use with CustomBlending, OneFactor, OneMinusSrcAlphaFactor, AddEquation.
	gl_FragColor.rgb *= gl_FragColor.a;

#endif
`;var Uu=`
vec4 mvPosition = vec4( transformed, 1.0 );

#ifdef USE_BATCHING

	mvPosition = batchingMatrix * mvPosition;

#endif

#ifdef USE_INSTANCING

	mvPosition = instanceMatrix * mvPosition;

#endif

mvPosition = modelViewMatrix * mvPosition;

gl_Position = projectionMatrix * mvPosition;
`;var Du=`
#ifdef DITHERING

	gl_FragColor.rgb = dithering( gl_FragColor.rgb );

#endif
`;var Fu=`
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
`;var Iu=`
float roughnessFactor = roughness;

#ifdef USE_ROUGHNESSMAP

	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );

	// reads channel G, compatible with a combined OcclusionRoughnessMetallic (RGB) texture
	roughnessFactor *= texelRoughness.g;

#endif
`;var Nu=`
#ifdef USE_ROUGHNESSMAP

	uniform sampler2D roughnessMap;

#endif
`;var ku=`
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
`;var zu=`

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
`;var Bu=`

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


`;var Ou=`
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
`;var Gu=`
#ifdef USE_SKINNING

	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );

#endif
`;var Vu=`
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
`;var Hu=`
#ifdef USE_SKINNING

	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );

	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;

	transformed = ( bindMatrixInverse * skinned ).xyz;

#endif
`;var Wu=`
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
`;var Xu=`
float specularStrength;

#ifdef USE_SPECULARMAP

	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;

#else

	specularStrength = 1.0;

#endif
`;var qu=`
#ifdef USE_SPECULARMAP

	uniform sampler2D specularMap;

#endif
`;var Yu=`
#if defined( TONE_MAPPING )

	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );

#endif
`;var Ku=`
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
`;var ju=`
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
`;var Zu=`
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
`;var Ju=`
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
`;var $u=`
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
`;var Qu=`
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
`;var ef=`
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
`;var tf=`
varying vec2 vUv;
uniform mat3 uvTransform;

void main() {

	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;

	gl_Position = vec4( position.xy, 1.0, 1.0 );

}
`,rf=`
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
`;var nf=`
varying vec3 vWorldDirection;

#include <common>

void main() {

	vWorldDirection = transformDirection( position, modelMatrix );

	#include <begin_vertex>
	#include <project_vertex>

	gl_Position.z = gl_Position.w; // set z to camera.far

}
`,of=`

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
`;var sf=`
varying vec3 vWorldDirection;

#include <common>

void main() {

	vWorldDirection = transformDirection( position, modelMatrix );

	#include <begin_vertex>
	#include <project_vertex>

	gl_Position.z = gl_Position.w; // set z to camera.far

}
`,af=`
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
`;var lf=`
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
`,cf=`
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
`;var hf=`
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
`,uf=`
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
`;var ff=`
varying vec3 vWorldDirection;

#include <common>

void main() {

	vWorldDirection = transformDirection( position, modelMatrix );

	#include <begin_vertex>
	#include <project_vertex>

}
`,df=`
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
`;var pf=`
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
`,mf=`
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
`;var gf=`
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
`,vf=`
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
`;var xf=`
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
`,_f=`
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
`;var yf=`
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
`,Mf=`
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
`;var bf=`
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
`,Sf=`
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
`;var wf=`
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
`,Ef=`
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
`;var Af=`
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
`,Tf=`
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
`;var Rf=`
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
`,Cf=`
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
`;var Pf=`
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
`,Lf=`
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
`;var Uf=`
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
`,Df=`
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
`;var Ff=`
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
`,If=`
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
`;var He={alphahash_fragment:ih,alphahash_pars_fragment:rh,alphamap_fragment:nh,alphamap_pars_fragment:oh,alphatest_fragment:sh,alphatest_pars_fragment:ah,aomap_fragment:lh,aomap_pars_fragment:ch,batching_pars_vertex:hh,batching_vertex:uh,begin_vertex:fh,beginnormal_vertex:dh,bsdfs:ph,iridescence_fragment:mh,bumpmap_pars_fragment:gh,clipping_planes_fragment:vh,clipping_planes_pars_fragment:xh,clipping_planes_pars_vertex:_h,clipping_planes_vertex:yh,color_fragment:Mh,color_pars_fragment:bh,color_pars_vertex:Sh,color_vertex:wh,common:Eh,cube_uv_reflection_fragment:Ah,defaultnormal_vertex:Th,displacementmap_pars_vertex:Rh,displacementmap_vertex:Ch,emissivemap_fragment:Ph,emissivemap_pars_fragment:Lh,colorspace_fragment:Uh,colorspace_pars_fragment:Dh,envmap_fragment:Fh,envmap_common_pars_fragment:Ih,envmap_pars_fragment:Nh,envmap_pars_vertex:kh,envmap_physical_pars_fragment:Kh,envmap_vertex:zh,fog_vertex:Bh,fog_pars_vertex:Oh,fog_fragment:Gh,fog_pars_fragment:Vh,gradientmap_pars_fragment:Hh,lightmap_pars_fragment:Wh,lights_lambert_fragment:Xh,lights_lambert_pars_fragment:qh,lights_pars_begin:Yh,lights_toon_fragment:jh,lights_toon_pars_fragment:Zh,lights_phong_fragment:Jh,lights_phong_pars_fragment:$h,lights_physical_fragment:Qh,lights_physical_pars_fragment:eu,lights_fragment_begin:tu,lights_fragment_maps:iu,lights_fragment_end:ru,logdepthbuf_fragment:nu,logdepthbuf_pars_fragment:ou,logdepthbuf_pars_vertex:su,logdepthbuf_vertex:au,map_fragment:lu,map_pars_fragment:cu,map_particle_fragment:hu,map_particle_pars_fragment:uu,metalnessmap_fragment:fu,metalnessmap_pars_fragment:du,morphinstance_vertex:pu,morphcolor_vertex:mu,morphnormal_vertex:gu,morphtarget_pars_vertex:vu,morphtarget_vertex:xu,normal_fragment_begin:_u,normal_fragment_maps:yu,normal_pars_fragment:Mu,normal_pars_vertex:bu,normal_vertex:Su,normalmap_pars_fragment:wu,clearcoat_normal_fragment_begin:Eu,clearcoat_normal_fragment_maps:Au,clearcoat_pars_fragment:Tu,iridescence_pars_fragment:Ru,opaque_fragment:Cu,packing:Pu,premultiplied_alpha_fragment:Lu,project_vertex:Uu,dithering_fragment:Du,dithering_pars_fragment:Fu,roughnessmap_fragment:Iu,roughnessmap_pars_fragment:Nu,shadowmap_pars_fragment:ku,shadowmap_pars_vertex:zu,shadowmap_vertex:Bu,shadowmask_pars_fragment:Ou,skinbase_vertex:Gu,skinning_pars_vertex:Vu,skinning_vertex:Hu,skinnormal_vertex:Wu,specularmap_fragment:Xu,specularmap_pars_fragment:qu,tonemapping_fragment:Yu,tonemapping_pars_fragment:Ku,transmission_fragment:ju,transmission_pars_fragment:Zu,uv_pars_fragment:Ju,uv_pars_vertex:$u,uv_vertex:Qu,worldpos_vertex:ef,background_vert:tf,background_frag:rf,backgroundCube_vert:nf,backgroundCube_frag:of,cube_vert:sf,cube_frag:af,depth_vert:lf,depth_frag:cf,distanceRGBA_vert:hf,distanceRGBA_frag:uf,equirect_vert:ff,equirect_frag:df,linedashed_vert:pf,linedashed_frag:mf,meshbasic_vert:gf,meshbasic_frag:vf,meshlambert_vert:xf,meshlambert_frag:_f,meshmatcap_vert:yf,meshmatcap_frag:Mf,meshnormal_vert:bf,meshnormal_frag:Sf,meshphong_vert:wf,meshphong_frag:Ef,meshphysical_vert:Af,meshphysical_frag:Tf,meshtoon_vert:Rf,meshtoon_frag:Cf,points_vert:Pf,points_frag:Lf,shadow_vert:Uf,shadow_frag:Df,sprite_vert:Ff,sprite_frag:If};var le={common:{diffuse:{value:new Be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ue},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ue}},envmap:{envMap:{value:null},envMapRotation:{value:new Ue},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ue}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ue}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ue},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ue},normalScale:{value:new ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ue},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ue}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ue}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ue}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Be(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0},uvTransform:{value:new Ue}},sprite:{diffuse:{value:new Be(16777215)},opacity:{value:1},center:{value:new ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ue},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0}}};var Mi={basic:{uniforms:Yt([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.fog]),vertexShader:He.meshbasic_vert,fragmentShader:He.meshbasic_frag},lambert:{uniforms:Yt([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.fog,le.lights,{emissive:{value:new Be(0)}}]),vertexShader:He.meshlambert_vert,fragmentShader:He.meshlambert_frag},phong:{uniforms:Yt([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.fog,le.lights,{emissive:{value:new Be(0)},specular:{value:new Be(1118481)},shininess:{value:30}}]),vertexShader:He.meshphong_vert,fragmentShader:He.meshphong_frag},standard:{uniforms:Yt([le.common,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.roughnessmap,le.metalnessmap,le.fog,le.lights,{emissive:{value:new Be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag},toon:{uniforms:Yt([le.common,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.gradientmap,le.fog,le.lights,{emissive:{value:new Be(0)}}]),vertexShader:He.meshtoon_vert,fragmentShader:He.meshtoon_frag},matcap:{uniforms:Yt([le.common,le.bumpmap,le.normalmap,le.displacementmap,le.fog,{matcap:{value:null}}]),vertexShader:He.meshmatcap_vert,fragmentShader:He.meshmatcap_frag},points:{uniforms:Yt([le.points,le.fog]),vertexShader:He.points_vert,fragmentShader:He.points_frag},dashed:{uniforms:Yt([le.common,le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:He.linedashed_vert,fragmentShader:He.linedashed_frag},depth:{uniforms:Yt([le.common,le.displacementmap]),vertexShader:He.depth_vert,fragmentShader:He.depth_frag},normal:{uniforms:Yt([le.common,le.bumpmap,le.normalmap,le.displacementmap,{opacity:{value:1}}]),vertexShader:He.meshnormal_vert,fragmentShader:He.meshnormal_frag},sprite:{uniforms:Yt([le.sprite,le.fog]),vertexShader:He.sprite_vert,fragmentShader:He.sprite_frag},background:{uniforms:{uvTransform:{value:new Ue},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:He.background_vert,fragmentShader:He.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ue}},vertexShader:He.backgroundCube_vert,fragmentShader:He.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:He.cube_vert,fragmentShader:He.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:He.equirect_vert,fragmentShader:He.equirect_frag},distanceRGBA:{uniforms:Yt([le.common,le.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:He.distanceRGBA_vert,fragmentShader:He.distanceRGBA_frag},shadow:{uniforms:Yt([le.lights,le.fog,{color:{value:new Be(0)},opacity:{value:1}}]),vertexShader:He.shadow_vert,fragmentShader:He.shadow_frag}};Mi.physical={uniforms:Yt([Mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ue},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ue},clearcoatNormalScale:{value:new ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ue},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ue},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ue},sheen:{value:0},sheenColor:{value:new Be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ue},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ue},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ue},transmissionSamplerSize:{value:new ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ue},attenuationDistance:{value:0},attenuationColor:{value:new Be(0)},specularColor:{value:new Be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ue},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ue},anisotropyVector:{value:new ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ue}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag};var Vs={r:0,b:0,g:0},zr=new oi,Bm=new je;function Nf(n,e,t,i,r,o,s){let a=new Be(0),l=o===!0?0:1,c,u,h=null,f=0,m=null;function g(_){let y=_.isScene===!0?_.background:null;return y&&y.isTexture&&(y=(_.backgroundBlurriness>0?t:e).get(y)),y}function x(_){let y=!1,S=g(_);S===null?d(a,l):S&&S.isColor&&(d(S,1),y=!0);let A=n.xr.getEnvironmentBlendMode();A==="additive"?i.buffers.color.setClear(0,0,0,1,s):A==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,s),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(_,y){let S=g(y);S&&(S.isCubeTexture||S.mapping===cr)?(u===void 0&&(u=new Ye(new br(1,1,1),new Gt({name:"BackgroundCubeMaterial",uniforms:rr(Mi.backgroundCube.uniforms),vertexShader:Mi.backgroundCube.vertexShader,fragmentShader:Mi.backgroundCube.fragmentShader,side:_t,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(A,T,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),zr.copy(y.backgroundRotation),zr.x*=-1,zr.y*=-1,zr.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(zr.y*=-1,zr.z*=-1),u.material.uniforms.envMap.value=S,u.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Bm.makeRotationFromEuler(zr)),u.material.toneMapped=qe.getTransfer(S.colorSpace)!==et,(h!==S||f!==S.version||m!==n.toneMapping)&&(u.material.needsUpdate=!0,h=S,f=S.version,m=n.toneMapping),u.layers.enableAll(),_.unshift(u,u.geometry,u.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new Ye(new Rn(2,2),new Gt({name:"BackgroundMaterial",uniforms:rr(Mi.background.uniforms),vertexShader:Mi.background.vertexShader,fragmentShader:Mi.background.fragmentShader,side:jt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=qe.getTransfer(S.colorSpace)!==et,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(h!==S||f!==S.version||m!==n.toneMapping)&&(c.material.needsUpdate=!0,h=S,f=S.version,m=n.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function d(_,y){_.getRGB(Vs,Ls(n)),i.buffers.color.setClear(Vs.r,Vs.g,Vs.b,y,s)}function v(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,y=1){a.set(_),l=y,d(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,d(a,l)},render:x,addToRenderList:p,dispose:v}}function kf(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null),o=r,s=!1;function a(M,P,D,F,N){let O=!1,k=h(F,D,P);o!==k&&(o=k,c(o.object)),O=m(M,F,D,N),O&&g(M,F,D,N),N!==null&&e.update(N,n.ELEMENT_ARRAY_BUFFER),(O||s)&&(s=!1,y(M,P,D,F),N!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function l(){return n.createVertexArray()}function c(M){return n.bindVertexArray(M)}function u(M){return n.deleteVertexArray(M)}function h(M,P,D){let F=D.wireframe===!0,N=i[M.id];N===void 0&&(N={},i[M.id]=N);let O=N[P.id];O===void 0&&(O={},N[P.id]=O);let k=O[F];return k===void 0&&(k=f(l()),O[F]=k),k}function f(M){let P=[],D=[],F=[];for(let N=0;N<t;N++)P[N]=0,D[N]=0,F[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:D,attributeDivisors:F,object:M,attributes:{},index:null}}function m(M,P,D,F){let N=o.attributes,O=P.attributes,k=0,X=D.getAttributes();for(let G in X)if(X[G].location>=0){let Q=N[G],ae=O[G];if(ae===void 0&&(G==="instanceMatrix"&&M.instanceMatrix&&(ae=M.instanceMatrix),G==="instanceColor"&&M.instanceColor&&(ae=M.instanceColor)),Q===void 0||Q.attribute!==ae||ae&&Q.data!==ae.data)return!0;k++}return o.attributesNum!==k||o.index!==F}function g(M,P,D,F){let N={},O=P.attributes,k=0,X=D.getAttributes();for(let G in X)if(X[G].location>=0){let Q=O[G];Q===void 0&&(G==="instanceMatrix"&&M.instanceMatrix&&(Q=M.instanceMatrix),G==="instanceColor"&&M.instanceColor&&(Q=M.instanceColor));let ae={};ae.attribute=Q,Q&&Q.data&&(ae.data=Q.data),N[G]=ae,k++}o.attributes=N,o.attributesNum=k,o.index=F}function x(){let M=o.newAttributes;for(let P=0,D=M.length;P<D;P++)M[P]=0}function p(M){d(M,0)}function d(M,P){let D=o.newAttributes,F=o.enabledAttributes,N=o.attributeDivisors;D[M]=1,F[M]===0&&(n.enableVertexAttribArray(M),F[M]=1),N[M]!==P&&(n.vertexAttribDivisor(M,P),N[M]=P)}function v(){let M=o.newAttributes,P=o.enabledAttributes;for(let D=0,F=P.length;D<F;D++)P[D]!==M[D]&&(n.disableVertexAttribArray(D),P[D]=0)}function _(M,P,D,F,N,O,k){k===!0?n.vertexAttribIPointer(M,P,D,N,O):n.vertexAttribPointer(M,P,D,F,N,O)}function y(M,P,D,F){x();let N=F.attributes,O=D.getAttributes(),k=P.defaultAttributeValues;for(let X in O){let G=O[X];if(G.location>=0){let J=N[X];if(J===void 0&&(X==="instanceMatrix"&&M.instanceMatrix&&(J=M.instanceMatrix),X==="instanceColor"&&M.instanceColor&&(J=M.instanceColor)),J!==void 0){let Q=J.normalized,ae=J.itemSize,fe=e.get(J);if(fe===void 0)continue;let ke=fe.buffer,Oe=fe.type,$e=fe.bytesPerElement,q=Oe===n.INT||Oe===n.UNSIGNED_INT||J.gpuType===qr;if(J.isInterleavedBufferAttribute){let Y=J.data,oe=Y.stride,Ee=J.offset;if(Y.isInstancedInterleavedBuffer){for(let ge=0;ge<G.locationSize;ge++)d(G.location+ge,Y.meshPerAttribute);M.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let ge=0;ge<G.locationSize;ge++)p(G.location+ge);n.bindBuffer(n.ARRAY_BUFFER,ke);for(let ge=0;ge<G.locationSize;ge++)_(G.location+ge,ae/G.locationSize,Oe,Q,oe*$e,(Ee+ae/G.locationSize*ge)*$e,q)}else{if(J.isInstancedBufferAttribute){for(let Y=0;Y<G.locationSize;Y++)d(G.location+Y,J.meshPerAttribute);M.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let Y=0;Y<G.locationSize;Y++)p(G.location+Y);n.bindBuffer(n.ARRAY_BUFFER,ke);for(let Y=0;Y<G.locationSize;Y++)_(G.location+Y,ae/G.locationSize,Oe,Q,ae*$e,ae/G.locationSize*Y*$e,q)}}else if(k!==void 0){let Q=k[X];if(Q!==void 0)switch(Q.length){case 2:n.vertexAttrib2fv(G.location,Q);break;case 3:n.vertexAttrib3fv(G.location,Q);break;case 4:n.vertexAttrib4fv(G.location,Q);break;default:n.vertexAttrib1fv(G.location,Q)}}}}v()}function S(){L();for(let M in i){let P=i[M];for(let D in P){let F=P[D];for(let N in F)u(F[N].object),delete F[N];delete P[D]}delete i[M]}}function A(M){if(i[M.id]===void 0)return;let P=i[M.id];for(let D in P){let F=P[D];for(let N in F)u(F[N].object),delete F[N];delete P[D]}delete i[M.id]}function T(M){for(let P in i){let D=i[P];if(D[M.id]===void 0)continue;let F=D[M.id];for(let N in F)u(F[N].object),delete F[N];delete D[M.id]}}function L(){w(),s=!0,o!==r&&(o=r,c(o.object))}function w(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:L,resetDefaultState:w,dispose:S,releaseStatesOfGeometry:A,releaseStatesOfProgram:T,initAttributes:x,enableAttribute:p,disableUnusedAttributes:v}}function zf(n,e,t){let i;function r(c){i=c}function o(c,u){n.drawArrays(i,c,u),t.update(u,i,1)}function s(c,u,h){h!==0&&(n.drawArraysInstanced(i,c,u,h),t.update(u,i,h))}function a(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,h);let m=0;for(let g=0;g<h;g++)m+=u[g];t.update(m,i,1)}function l(c,u,h,f){if(h===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<c.length;g++)s(c[g],u[g],f[g]);else{m.multiDrawArraysInstancedWEBGL(i,c,0,u,0,f,0,h);let g=0;for(let x=0;x<h;x++)g+=u[x]*f[x];t.update(g,i,1)}}this.setMode=r,this.render=o,this.renderInstances=s,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Bf(n,e,t,i){let r;function o(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function s(T){return!(T!==dt&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let L=T===Bi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==ft&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Bt&&!L)}function l(T){if(T==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),S=g>0,A=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:s,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:m,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:d,maxVertexUniforms:v,maxVaryings:_,maxFragmentUniforms:y,vertexTextures:S,maxSamples:A}}function Of(n){let e=this,t=null,i=0,r=!1,o=!1,s=new Ui,a=new Ue,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let m=h.length!==0||f||i!==0||r;return r=f,i=h.length,m},this.beginShadows=function(){o=!0,u(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,m){let g=h.clippingPlanes,x=h.clipIntersection,p=h.clipShadows,d=n.get(h);if(!r||g===null||g.length===0||o&&!p)o?u(null):c();else{let v=o?0:i,_=v*4,y=d.clippingState||null;l.value=y,y=u(g,f,_,m);for(let S=0;S!==_;++S)y[S]=t[S];d.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,f,m,g){let x=h!==null?h.length:0,p=null;if(x!==0){if(p=l.value,g!==!0||p===null){let d=m+x*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(p===null||p.length<d)&&(p=new Float32Array(d));for(let _=0,y=m;_!==x;++_,y+=4)s.copy(h[_]).applyMatrix4(v,a),s.normal.toArray(p,y),p[y+3]=s.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,p}}function Gf(n){let e=new WeakMap;function t(s,a){return a===Hn?s.mapping=wi:a===Wn&&(s.mapping=zi),s}function i(s){if(s&&s.isTexture){let a=s.mapping;if(a===Hn||a===Wn)if(e.has(s)){let l=e.get(s).texture;return t(l,s.mapping)}else{let l=s.image;if(l&&l.height>0){let c=new Ds(l.height);return c.fromEquirectangularTexture(n,s),e.set(s,c),s.addEventListener("dispose",r),t(c.texture,s.mapping)}else return null}}return s}function r(s){let a=s.target;a.removeEventListener("dispose",r);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function o(){e=new WeakMap}return{get:i,dispose:o}}var Pn=4,Vf=[.125,.215,.35,.446,.526,.582],Or=20,Za=new Fi,Hf=new Be,Ja=null,$a=0,Qa=0,el=!1,Br=(1+Math.sqrt(5))/2,Cn=1/Br,Wf=[new C(-Br,Cn,0),new C(Br,Cn,0),new C(-Cn,0,Br),new C(Cn,0,Br),new C(0,Br,-Cn),new C(0,Br,Cn),new C(-1,1,-1),new C(1,1,-1),new C(-1,1,1),new C(1,1,1)],Om=new C,Po=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,o={}){let{size:s=256,position:a=Om}=o;Ja=this._renderer.getRenderTarget(),$a=this._renderer.getActiveCubeFace(),Qa=this._renderer.getActiveMipmapLevel(),el=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(s);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,r,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=qf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ja,$a,Qa),this._renderer.xr.enabled=el,e.scissorTest=!1,Hs(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===wi||e.mapping===zi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ja=this._renderer.getRenderTarget(),$a=this._renderer.getActiveCubeFace(),Qa=this._renderer.getActiveMipmapLevel(),el=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:ut,minFilter:ut,generateMipmaps:!1,type:Bi,format:dt,colorSpace:ii,depthBuffer:!1},r=Xf(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Xf(e,t,i);let{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Gm(o)),this._blurMaterial=Vm(o,e,t)}return r}_compileMaterial(e){let t=new Ye(this._lodPlanes[0],e);this._renderer.compile(t,Za)}_sceneToCubeUV(e,t,i,r,o){let l=new Pt(90,1,t,i),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,m=h.toneMapping;h.getClearColor(Hf),h.toneMapping=ti,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(r),h.clearDepth(),h.setRenderTarget(null));let x=new gn({name:"PMREM.Background",side:_t,depthWrite:!1,depthTest:!1}),p=new Ye(new br,x),d=!1,v=e.background;v?v.isColor&&(x.color.copy(v),e.background=null,d=!0):(x.color.copy(Hf),d=!0);for(let _=0;_<6;_++){let y=_%3;y===0?(l.up.set(0,c[_],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x+u[_],o.y,o.z)):y===1?(l.up.set(0,0,c[_]),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y+u[_],o.z)):(l.up.set(0,c[_],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y,o.z+u[_]));let S=this._cubeSize;Hs(r,y*S,_>2?S:0,S,S),h.setRenderTarget(r),d&&h.render(p,l),h.render(e,l)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=m,h.autoClear=f,e.background=v}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===wi||e.mapping===zi;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=qf());let o=r?this._cubemapMaterial:this._equirectMaterial,s=new Ye(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=e;let l=this._cubeSize;Hs(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(s,Za)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let o=1;o<r;o++){let s=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=Wf[(r-o-1)%Wf.length];this._blur(e,o-1,o,s,a)}t.autoClear=i}_blur(e,t,i,r,o){let s=this._pingPongRenderTarget;this._halfBlur(e,s,t,i,r,"latitudinal",o),this._halfBlur(s,e,i,i,r,"longitudinal",o)}_halfBlur(e,t,i,r,o,s,a){let l=this._renderer,c=this._blurMaterial;s!=="latitudinal"&&s!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new Ye(this._lodPlanes[r],c),f=c.uniforms,m=this._sizeLods[i]-1,g=isFinite(o)?Math.PI/(2*m):2*Math.PI/(2*Or-1),x=o/g,p=isFinite(o)?1+Math.floor(u*x):Or;p>Or&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Or}`);let d=[],v=0;for(let T=0;T<Or;++T){let L=T/x,w=Math.exp(-L*L/2);d.push(w),T===0?v+=w:T<p&&(v+=2*w)}for(let T=0;T<d.length;T++)d[T]=d[T]/v;f.envMap.value=e.texture,f.samples.value=p,f.weights.value=d,f.latitudinal.value=s==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:_}=this;f.dTheta.value=g,f.mipInt.value=_-i;let y=this._sizeLods[r],S=3*y*(r>_-Pn?r-_+Pn:0),A=4*(this._cubeSize-y);Hs(t,S,A,3*y,2*y),l.setRenderTarget(t),l.render(h,Za)}};function Gm(n){let e=[],t=[],i=[],r=n,o=n-Pn+1+Vf.length;for(let s=0;s<o;s++){let a=Math.pow(2,r);t.push(a);let l=1/a;s>n-Pn?l=Vf[s-n+Pn-1]:s===0&&(l=0),i.push(l);let c=1/(a-2),u=-c,h=1+c,f=[u,u,h,u,h,h,u,u,h,h,u,h],m=6,g=6,x=3,p=2,d=1,v=new Float32Array(x*g*m),_=new Float32Array(p*g*m),y=new Float32Array(d*g*m);for(let A=0;A<m;A++){let T=A%3*2/3-1,L=A>2?0:-1,w=[T,L,0,T+2/3,L,0,T+2/3,L+1,0,T,L,0,T+2/3,L+1,0,T,L+1,0];v.set(w,x*g*A),_.set(f,p*g*A);let M=[A,A,A,A,A,A];y.set(M,d*g*A)}let S=new tt;S.setAttribute("position",new we(v,x)),S.setAttribute("uv",new we(_,p)),S.setAttribute("faceIndex",new we(y,d)),e.push(S),r>Pn&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Xf(n,e,t){let i=new Rt(n,e,t);return i.texture.mapping=cr,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Hs(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function Vm(n,e,t){let i=new Float32Array(Or),r=new C(0,1,0);return new Gt({name:"SphericalGaussianBlur",defines:{n:Or,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:tl(),fragmentShader:`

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
		`,blending:Ht,depthTest:!1,depthWrite:!1})}function qf(){return new Gt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:tl(),fragmentShader:`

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
		`,blending:Ht,depthTest:!1,depthWrite:!1})}function Yf(){return new Gt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:tl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ht,depthTest:!1,depthWrite:!1})}function tl(){return`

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
	`}function Kf(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===Hn||l===Wn,u=l===wi||l===zi;if(c||u){let h=e.get(a),f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Po(n)),h=c?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let m=a.image;return c&&m&&m.height>0||u&&m&&r(m)?(t===null&&(t=new Po(n)),h=c?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",o),h.texture):null}}}return a}function r(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function o(a){let l=a.target;l.removeEventListener("dispose",o);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function s(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:s}}function jf(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&dr("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function Zf(n,e,t,i){let r={},o=new WeakMap;function s(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",s),delete r[f.id];let m=o.get(f);m&&(e.remove(m),o.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(h,f){return r[f.id]===!0||(f.addEventListener("dispose",s),r[f.id]=!0,t.memory.geometries++),f}function l(h){let f=h.attributes;for(let m in f)e.update(f[m],n.ARRAY_BUFFER)}function c(h){let f=[],m=h.index,g=h.attributes.position,x=0;if(m!==null){let v=m.array;x=m.version;for(let _=0,y=v.length;_<y;_+=3){let S=v[_+0],A=v[_+1],T=v[_+2];f.push(S,A,A,T,T,S)}}else if(g!==void 0){let v=g.array;x=g.version;for(let _=0,y=v.length/3-1;_<y;_+=3){let S=_+0,A=_+1,T=_+2;f.push(S,A,A,T,T,S)}}else return;let p=new(hs(f)?xn:vn)(f,1);p.version=x;let d=o.get(h);d&&e.remove(d),o.set(h,p)}function u(h){let f=o.get(h);if(f){let m=h.index;m!==null&&f.version<m.version&&c(h)}else c(h);return o.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function Jf(n,e,t){let i;function r(f){i=f}let o,s;function a(f){o=f.type,s=f.bytesPerElement}function l(f,m){n.drawElements(i,m,o,f*s),t.update(m,i,1)}function c(f,m,g){g!==0&&(n.drawElementsInstanced(i,m,o,f*s,g),t.update(m,i,g))}function u(f,m,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,o,f,0,g);let p=0;for(let d=0;d<g;d++)p+=m[d];t.update(p,i,1)}function h(f,m,g,x){if(g===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let d=0;d<f.length;d++)c(f[d]/s,m[d],x[d]);else{p.multiDrawElementsInstancedWEBGL(i,m,0,o,f,0,x,0,g);let d=0;for(let v=0;v<g;v++)d+=m[v]*x[v];t.update(d,i,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function $f(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,s,a){switch(t.calls++,s){case n.TRIANGLES:t.triangles+=a*(o/3);break;case n.LINES:t.lines+=a*(o/2);break;case n.LINE_STRIP:t.lines+=a*(o-1);break;case n.LINE_LOOP:t.lines+=a*o;break;case n.POINTS:t.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",s);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function Qf(n,e,t){let i=new WeakMap,r=new Je;function o(s,a,l){let c=s.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=i.get(a);if(f===void 0||f.count!==h){let w=function(){T.dispose(),i.delete(a),a.removeEventListener("dispose",w)};f!==void 0&&f.texture.dispose();let m=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],_=0;m===!0&&(_=1),g===!0&&(_=2),x===!0&&(_=3);let y=a.attributes.position.count*_,S=1;y>e.maxTextureSize&&(S=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let A=new Float32Array(y*S*4*h),T=new Ri(A,y,S,h);T.type=Bt,T.needsUpdate=!0;let L=_*4;for(let M=0;M<h;M++){let P=p[M],D=d[M],F=v[M],N=y*S*4*M;for(let O=0;O<P.count;O++){let k=O*L;m===!0&&(r.fromBufferAttribute(P,O),A[N+k+0]=r.x,A[N+k+1]=r.y,A[N+k+2]=r.z,A[N+k+3]=0),g===!0&&(r.fromBufferAttribute(D,O),A[N+k+4]=r.x,A[N+k+5]=r.y,A[N+k+6]=r.z,A[N+k+7]=0),x===!0&&(r.fromBufferAttribute(F,O),A[N+k+8]=r.x,A[N+k+9]=r.y,A[N+k+10]=r.z,A[N+k+11]=F.itemSize===4?r.w:1)}}f={count:h,texture:T,size:new ye(y,S)},i.set(a,f),a.addEventListener("dispose",w)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",s.morphTexture,t);else{let m=0;for(let x=0;x<c.length;x++)m+=c[x];let g=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:o}}function ed(n,e,t,i){let r=new WeakMap;function o(l){let c=i.render.frame,u=l.geometry,h=e.get(l,u);if(r.get(h)!==c&&(e.update(h),r.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==c&&(f.update(),r.set(f,c))}return h}function s(){r=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:o,dispose:s}}var ld=new yt,td=new nr(1,1),cd=new Ri,hd=new ds,ud=new Sn,id=[],rd=[],nd=new Float32Array(16),od=new Float32Array(9),sd=new Float32Array(4);function Ln(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,o=id[r];if(o===void 0&&(o=new Float32Array(r),id[r]=o),e!==0){i.toArray(o,0);for(let s=1,a=0;s!==e;++s)a+=t,n[s].toArray(o,a)}return o}function Dt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Ft(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ws(n,e){let t=rd[e];t===void 0&&(t=new Int32Array(e),rd[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Hm(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Wm(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;n.uniform2fv(this.addr,e),Ft(t,e)}}function Xm(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Dt(t,e))return;n.uniform3fv(this.addr,e),Ft(t,e)}}function qm(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;n.uniform4fv(this.addr,e),Ft(t,e)}}function Ym(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Dt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Ft(t,e)}else{if(Dt(t,i))return;sd.set(i),n.uniformMatrix2fv(this.addr,!1,sd),Ft(t,i)}}function Km(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Dt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Ft(t,e)}else{if(Dt(t,i))return;od.set(i),n.uniformMatrix3fv(this.addr,!1,od),Ft(t,i)}}function jm(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Dt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Ft(t,e)}else{if(Dt(t,i))return;nd.set(i),n.uniformMatrix4fv(this.addr,!1,nd),Ft(t,i)}}function Zm(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Jm(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;n.uniform2iv(this.addr,e),Ft(t,e)}}function $m(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dt(t,e))return;n.uniform3iv(this.addr,e),Ft(t,e)}}function Qm(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;n.uniform4iv(this.addr,e),Ft(t,e)}}function e0(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function t0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;n.uniform2uiv(this.addr,e),Ft(t,e)}}function i0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dt(t,e))return;n.uniform3uiv(this.addr,e),Ft(t,e)}}function r0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;n.uniform4uiv(this.addr,e),Ft(t,e)}}function n0(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let o;this.type===n.SAMPLER_2D_SHADOW?(td.compareFunction=rn,o=td):o=ld,t.setTexture2D(e||o,r)}function o0(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||hd,r)}function s0(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||ud,r)}function a0(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||cd,r)}function l0(n){switch(n){case 5126:return Hm;case 35664:return Wm;case 35665:return Xm;case 35666:return qm;case 35674:return Ym;case 35675:return Km;case 35676:return jm;case 5124:case 35670:return Zm;case 35667:case 35671:return Jm;case 35668:case 35672:return $m;case 35669:case 35673:return Qm;case 5125:return e0;case 36294:return t0;case 36295:return i0;case 36296:return r0;case 35678:case 36198:case 36298:case 36306:case 35682:return n0;case 35679:case 36299:case 36307:return o0;case 35680:case 36300:case 36308:case 36293:return s0;case 36289:case 36303:case 36311:case 36292:return a0}}function c0(n,e){n.uniform1fv(this.addr,e)}function h0(n,e){let t=Ln(e,this.size,2);n.uniform2fv(this.addr,t)}function u0(n,e){let t=Ln(e,this.size,3);n.uniform3fv(this.addr,t)}function f0(n,e){let t=Ln(e,this.size,4);n.uniform4fv(this.addr,t)}function d0(n,e){let t=Ln(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function p0(n,e){let t=Ln(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function m0(n,e){let t=Ln(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function g0(n,e){n.uniform1iv(this.addr,e)}function v0(n,e){n.uniform2iv(this.addr,e)}function x0(n,e){n.uniform3iv(this.addr,e)}function _0(n,e){n.uniform4iv(this.addr,e)}function y0(n,e){n.uniform1uiv(this.addr,e)}function M0(n,e){n.uniform2uiv(this.addr,e)}function b0(n,e){n.uniform3uiv(this.addr,e)}function S0(n,e){n.uniform4uiv(this.addr,e)}function w0(n,e,t){let i=this.cache,r=e.length,o=Ws(t,r);Dt(i,o)||(n.uniform1iv(this.addr,o),Ft(i,o));for(let s=0;s!==r;++s)t.setTexture2D(e[s]||ld,o[s])}function E0(n,e,t){let i=this.cache,r=e.length,o=Ws(t,r);Dt(i,o)||(n.uniform1iv(this.addr,o),Ft(i,o));for(let s=0;s!==r;++s)t.setTexture3D(e[s]||hd,o[s])}function A0(n,e,t){let i=this.cache,r=e.length,o=Ws(t,r);Dt(i,o)||(n.uniform1iv(this.addr,o),Ft(i,o));for(let s=0;s!==r;++s)t.setTextureCube(e[s]||ud,o[s])}function T0(n,e,t){let i=this.cache,r=e.length,o=Ws(t,r);Dt(i,o)||(n.uniform1iv(this.addr,o),Ft(i,o));for(let s=0;s!==r;++s)t.setTexture2DArray(e[s]||cd,o[s])}function R0(n){switch(n){case 5126:return c0;case 35664:return h0;case 35665:return u0;case 35666:return f0;case 35674:return d0;case 35675:return p0;case 35676:return m0;case 5124:case 35670:return g0;case 35667:case 35671:return v0;case 35668:case 35672:return x0;case 35669:case 35673:return _0;case 5125:return y0;case 36294:return M0;case 36295:return b0;case 36296:return S0;case 35678:case 36198:case 36298:case 36306:case 35682:return w0;case 35679:case 36299:case 36307:return E0;case 35680:case 36300:case 36308:case 36293:return A0;case 36289:case 36303:case 36311:case 36292:return T0}}var rl=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=l0(t.type)}},nl=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=R0(t.type)}},ol=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let o=0,s=r.length;o!==s;++o){let a=r[o];a.setValue(e,t[a.id],i)}}},il=/(\w+)(\])?(\[|\.)?/g;function ad(n,e){n.seq.push(e),n.map[e.id]=e}function C0(n,e,t){let i=n.name,r=i.length;for(il.lastIndex=0;;){let o=il.exec(i),s=il.lastIndex,a=o[1],l=o[2]==="]",c=o[3];if(l&&(a=a|0),c===void 0||c==="["&&s+2===r){ad(t,c===void 0?new rl(a,n,e):new nl(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new ol(a),ad(t,h)),t=h}}}var wr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let o=e.getActiveUniform(t,r),s=e.getUniformLocation(t,o.name);C0(o,s,this)}}setValue(e,t,i,r){let o=this.map[t];o!==void 0&&o.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let o=0,s=t.length;o!==s;++o){let a=t[o],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,o=e.length;r!==o;++r){let s=e[r];s.id in t&&i.push(s)}return i}};function sl(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var P0=37297,L0=0;function U0(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),o=Math.min(e+6,t.length);for(let s=r;s<o;s++){let a=s+1;i.push(`${a===e?">":" "} ${a}: ${t[s]}`)}return i.join(`
`)}var fd=new Ue;function D0(n){qe._getMatrix(fd,qe.workingColorSpace,n);let e=`mat3( ${fd.elements.map(t=>t.toFixed(4))} )`;switch(qe.getTransfer(n)){case Pr:return[e,"LinearTransferOETF"];case et:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function dd(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),o=(n.getShaderInfoLog(e)||"").trim();if(i&&o==="")return"";let s=/ERROR: 0:(\d+)/.exec(o);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+o+`

`+U0(n.getShaderSource(e),a)}else return o}function F0(n,e){let t=D0(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function I0(n,e){let t;switch(e){case uc:t="Linear";break;case fc:t="Reinhard";break;case dc:t="Cineon";break;case pc:t="ACESFilmic";break;case gc:t="AgX";break;case vc:t="Neutral";break;case mc:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Xs=new C;function N0(){qe.getLuminanceCoefficients(Xs);let n=Xs.x.toFixed(4),e=Xs.y.toFixed(4),t=Xs.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function k0(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Lo).join(`
`)}function z0(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function B0(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let o=n.getActiveAttrib(e,r),s=o.name,a=1;o.type===n.FLOAT_MAT2&&(a=2),o.type===n.FLOAT_MAT3&&(a=3),o.type===n.FLOAT_MAT4&&(a=4),t[s]={type:o.type,location:n.getAttribLocation(e,s),locationSize:a}}return t}function Lo(n){return n!==""}function pd(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function md(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var O0=/^[ \t]*#include +<([\w\d./]+)>/gm;function al(n){return n.replace(O0,V0)}var G0=new Map;function V0(n,e){let t=He[e];if(t===void 0){let i=G0.get(e);if(i!==void 0)t=He[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return al(t)}var H0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gd(n){return n.replace(H0,W0)}function W0(n,e,t,i){let r="";for(let o=parseInt(e);o<parseInt(t);o++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return r}function vd(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function X0(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===qo?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Wl?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Si&&(e="SHADOWMAP_TYPE_VSM"),e}function q0(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case wi:case zi:e="ENVMAP_TYPE_CUBE";break;case cr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Y0(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===zi&&(e="ENVMAP_MODE_REFRACTION"),e}function K0(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case es:e="ENVMAP_BLENDING_MULTIPLY";break;case cc:e="ENVMAP_BLENDING_MIX";break;case hc:e="ENVMAP_BLENDING_ADD";break}return e}function j0(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function xd(n,e,t,i){let r=n.getContext(),o=t.defines,s=t.vertexShader,a=t.fragmentShader,l=X0(t),c=q0(t),u=Y0(t),h=K0(t),f=j0(t),m=k0(t),g=z0(o),x=r.createProgram(),p,d,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Lo).join(`
`),p.length>0&&(p+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Lo).join(`
`),d.length>0&&(d+=`
`)):(p=[vd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Lo).join(`
`),d=[vd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ti?"#define TONE_MAPPING":"",t.toneMapping!==ti?He.tonemapping_pars_fragment:"",t.toneMapping!==ti?I0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",He.colorspace_pars_fragment,F0("linearToOutputTexel",t.outputColorSpace),N0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Lo).join(`
`)),s=al(s),s=pd(s,t),s=md(s,t),a=al(a),a=pd(a,t),a=md(a,t),s=gd(s),a=gd(a),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,d=["#define varying in",t.glslVersion===Ai?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ai?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let _=v+p+s,y=v+d+a,S=sl(r,r.VERTEX_SHADER,_),A=sl(r,r.FRAGMENT_SHADER,y);r.attachShader(x,S),r.attachShader(x,A),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function T(P){if(n.debug.checkShaderErrors){let D=r.getProgramInfoLog(x)||"",F=r.getShaderInfoLog(S)||"",N=r.getShaderInfoLog(A)||"",O=D.trim(),k=F.trim(),X=N.trim(),G=!0,J=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(G=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,x,S,A);else{let Q=dd(r,S,"vertex"),ae=dd(r,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+O+`
`+Q+`
`+ae)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(k===""||X==="")&&(J=!1);J&&(P.diagnostics={runnable:G,programLog:O,vertexShader:{log:k,prefix:p},fragmentShader:{log:X,prefix:d}})}r.deleteShader(S),r.deleteShader(A),L=new wr(r,x),w=B0(r,x)}let L;this.getUniforms=function(){return L===void 0&&T(this),L};let w;this.getAttributes=function(){return w===void 0&&T(this),w};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=r.getProgramParameter(x,P0)),M},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=L0++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=S,this.fragmentShader=A,this}var Z0=0,qs=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),o=this._getShaderStage(i),s=this._getShaderCacheForMaterial(e);return s.has(r)===!1&&(s.add(r),r.usedTimes++),s.has(o)===!1&&(s.add(o),o.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new ll(e),t.set(e,i)),i}},ll=class{constructor(e){this.id=Z0++,this.code=e,this.usedTimes=0}};function _d(n,e,t,i,r,o,s){let a=new un,l=new qs,c=new Set,u=[],h=r.logarithmicDepthBuffer,f=r.vertexTextures,m=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return c.add(w),w===0?"uv":`uv${w}`}function p(w,M,P,D,F){let N=D.fog,O=F.geometry,k=w.isMeshStandardMaterial?D.environment:null,X=(w.isMeshStandardMaterial?t:e).get(w.envMap||k),G=X&&X.mapping===cr?X.image.height:null,J=g[w.type];w.precision!==null&&(m=r.getMaxPrecision(w.precision),m!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",m,"instead."));let Q=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,ae=Q!==void 0?Q.length:0,fe=0;O.morphAttributes.position!==void 0&&(fe=1),O.morphAttributes.normal!==void 0&&(fe=2),O.morphAttributes.color!==void 0&&(fe=3);let ke,Oe,$e,q;if(J){let nt=Mi[J];ke=nt.vertexShader,Oe=nt.fragmentShader}else ke=w.vertexShader,Oe=w.fragmentShader,l.update(w),$e=l.getVertexShaderID(w),q=l.getFragmentShaderID(w);let Y=n.getRenderTarget(),oe=n.state.buffers.depth.getReversed(),Ee=F.isInstancedMesh===!0,ge=F.isBatchedMesh===!0,Ke=!!w.map,At=!!w.matcap,U=!!X,rt=!!w.aoMap,ze=!!w.lightMap,Le=!!w.bumpMap,de=!!w.normalMap,lt=!!w.displacementMap,ve=!!w.emissiveMap,Ve=!!w.metalnessMap,Nt=!!w.roughnessMap,Tt=w.anisotropy>0,R=w.clearcoat>0,b=w.dispersion>0,V=w.iridescence>0,j=w.sheen>0,$=w.transmission>0,K=Tt&&!!w.anisotropyMap,Ae=R&&!!w.clearcoatMap,ne=R&&!!w.clearcoatNormalMap,Me=R&&!!w.clearcoatRoughnessMap,be=V&&!!w.iridescenceMap,ie=V&&!!w.iridescenceThicknessMap,ue=j&&!!w.sheenColorMap,Fe=j&&!!w.sheenRoughnessMap,Se=!!w.specularMap,ce=!!w.specularColorMap,We=!!w.specularIntensityMap,I=$&&!!w.transmissionMap,re=$&&!!w.thicknessMap,se=!!w.gradientMap,me=!!w.alphaMap,ee=w.alphaTest>0,Z=!!w.alphaHash,_e=!!w.extensions,Ge=ti;w.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(Ge=n.toneMapping);let pt={shaderID:J,shaderType:w.type,shaderName:w.name,vertexShader:ke,fragmentShader:Oe,defines:w.defines,customVertexShaderID:$e,customFragmentShaderID:q,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:m,batching:ge,batchingColor:ge&&F._colorsTexture!==null,instancing:Ee,instancingColor:Ee&&F.instanceColor!==null,instancingMorph:Ee&&F.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Y===null?n.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:ii,alphaToCoverage:!!w.alphaToCoverage,map:Ke,matcap:At,envMap:U,envMapMode:U&&X.mapping,envMapCubeUVHeight:G,aoMap:rt,lightMap:ze,bumpMap:Le,normalMap:de,displacementMap:f&&lt,emissiveMap:ve,normalMapObjectSpace:de&&w.normalMapType===bc,normalMapTangentSpace:de&&w.normalMapType===Mc,metalnessMap:Ve,roughnessMap:Nt,anisotropy:Tt,anisotropyMap:K,clearcoat:R,clearcoatMap:Ae,clearcoatNormalMap:ne,clearcoatRoughnessMap:Me,dispersion:b,iridescence:V,iridescenceMap:be,iridescenceThicknessMap:ie,sheen:j,sheenColorMap:ue,sheenRoughnessMap:Fe,specularMap:Se,specularColorMap:ce,specularIntensityMap:We,transmission:$,transmissionMap:I,thicknessMap:re,gradientMap:se,opaque:w.transparent===!1&&w.blending===qi&&w.alphaToCoverage===!1,alphaMap:me,alphaTest:ee,alphaHash:Z,combine:w.combine,mapUv:Ke&&x(w.map.channel),aoMapUv:rt&&x(w.aoMap.channel),lightMapUv:ze&&x(w.lightMap.channel),bumpMapUv:Le&&x(w.bumpMap.channel),normalMapUv:de&&x(w.normalMap.channel),displacementMapUv:lt&&x(w.displacementMap.channel),emissiveMapUv:ve&&x(w.emissiveMap.channel),metalnessMapUv:Ve&&x(w.metalnessMap.channel),roughnessMapUv:Nt&&x(w.roughnessMap.channel),anisotropyMapUv:K&&x(w.anisotropyMap.channel),clearcoatMapUv:Ae&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:ne&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Me&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:be&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:ie&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:ue&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:Fe&&x(w.sheenRoughnessMap.channel),specularMapUv:Se&&x(w.specularMap.channel),specularColorMapUv:ce&&x(w.specularColorMap.channel),specularIntensityMapUv:We&&x(w.specularIntensityMap.channel),transmissionMapUv:I&&x(w.transmissionMap.channel),thicknessMapUv:re&&x(w.thicknessMap.channel),alphaMapUv:me&&x(w.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(de||Tt),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!O.attributes.uv&&(Ke||me),fog:!!N,useFog:w.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:oe,skinning:F.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:ae,morphTextureStride:fe,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:w.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ge,decodeVideoTexture:Ke&&w.map.isVideoTexture===!0&&qe.getTransfer(w.map.colorSpace)===et,decodeVideoTextureEmissive:ve&&w.emissiveMap.isVideoTexture===!0&&qe.getTransfer(w.emissiveMap.colorSpace)===et,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===at,flipSided:w.side===_t,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:_e&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(_e&&w.extensions.multiDraw===!0||ge)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return pt.vertexUv1s=c.has(1),pt.vertexUv2s=c.has(2),pt.vertexUv3s=c.has(3),c.clear(),pt}function d(w){let M=[];if(w.shaderID?M.push(w.shaderID):(M.push(w.customVertexShaderID),M.push(w.customFragmentShaderID)),w.defines!==void 0)for(let P in w.defines)M.push(P),M.push(w.defines[P]);return w.isRawShaderMaterial===!1&&(v(M,w),_(M,w),M.push(n.outputColorSpace)),M.push(w.customProgramCacheKey),M.join()}function v(w,M){w.push(M.precision),w.push(M.outputColorSpace),w.push(M.envMapMode),w.push(M.envMapCubeUVHeight),w.push(M.mapUv),w.push(M.alphaMapUv),w.push(M.lightMapUv),w.push(M.aoMapUv),w.push(M.bumpMapUv),w.push(M.normalMapUv),w.push(M.displacementMapUv),w.push(M.emissiveMapUv),w.push(M.metalnessMapUv),w.push(M.roughnessMapUv),w.push(M.anisotropyMapUv),w.push(M.clearcoatMapUv),w.push(M.clearcoatNormalMapUv),w.push(M.clearcoatRoughnessMapUv),w.push(M.iridescenceMapUv),w.push(M.iridescenceThicknessMapUv),w.push(M.sheenColorMapUv),w.push(M.sheenRoughnessMapUv),w.push(M.specularMapUv),w.push(M.specularColorMapUv),w.push(M.specularIntensityMapUv),w.push(M.transmissionMapUv),w.push(M.thicknessMapUv),w.push(M.combine),w.push(M.fogExp2),w.push(M.sizeAttenuation),w.push(M.morphTargetsCount),w.push(M.morphAttributeCount),w.push(M.numDirLights),w.push(M.numPointLights),w.push(M.numSpotLights),w.push(M.numSpotLightMaps),w.push(M.numHemiLights),w.push(M.numRectAreaLights),w.push(M.numDirLightShadows),w.push(M.numPointLightShadows),w.push(M.numSpotLightShadows),w.push(M.numSpotLightShadowsWithMaps),w.push(M.numLightProbes),w.push(M.shadowMapType),w.push(M.toneMapping),w.push(M.numClippingPlanes),w.push(M.numClipIntersection),w.push(M.depthPacking)}function _(w,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),w.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),w.push(a.mask)}function y(w){let M=g[w.type],P;if(M){let D=Mi[M];P=Zc.clone(D.uniforms)}else P=w.uniforms;return P}function S(w,M){let P;for(let D=0,F=u.length;D<F;D++){let N=u[D];if(N.cacheKey===M){P=N,++P.usedTimes;break}}return P===void 0&&(P=new xd(n,M,w,o),u.push(P)),P}function A(w){if(--w.usedTimes===0){let M=u.indexOf(w);u[M]=u[u.length-1],u.pop(),w.destroy()}}function T(w){l.remove(w)}function L(){l.dispose()}return{getParameters:p,getProgramCacheKey:d,getUniforms:y,acquireProgram:S,releaseProgram:A,releaseShaderCache:T,programs:u,dispose:L}}function yd(){let n=new WeakMap;function e(s){return n.has(s)}function t(s){let a=n.get(s);return a===void 0&&(a={},n.set(s,a)),a}function i(s){n.delete(s)}function r(s,a,l){n.get(s)[a]=l}function o(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:o}}function J0(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Md(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function bd(){let n=[],e=0,t=[],i=[],r=[];function o(){e=0,t.length=0,i.length=0,r.length=0}function s(h,f,m,g,x,p){let d=n[e];return d===void 0?(d={id:h.id,object:h,geometry:f,material:m,groupOrder:g,renderOrder:h.renderOrder,z:x,group:p},n[e]=d):(d.id=h.id,d.object=h,d.geometry=f,d.material=m,d.groupOrder=g,d.renderOrder=h.renderOrder,d.z=x,d.group=p),e++,d}function a(h,f,m,g,x,p){let d=s(h,f,m,g,x,p);m.transmission>0?i.push(d):m.transparent===!0?r.push(d):t.push(d)}function l(h,f,m,g,x,p){let d=s(h,f,m,g,x,p);m.transmission>0?i.unshift(d):m.transparent===!0?r.unshift(d):t.unshift(d)}function c(h,f){t.length>1&&t.sort(h||J0),i.length>1&&i.sort(f||Md),r.length>1&&r.sort(f||Md)}function u(){for(let h=e,f=n.length;h<f;h++){let m=n[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:r,init:o,push:a,unshift:l,finish:u,sort:c}}function Sd(){let n=new WeakMap;function e(i,r){let o=n.get(i),s;return o===void 0?(s=new bd,n.set(i,[s])):r>=o.length?(s=new bd,o.push(s)):s=o[r],s}function t(){n=new WeakMap}return{get:e,dispose:t}}function $0(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new C,color:new Be};break;case"SpotLight":t={position:new C,direction:new C,color:new Be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new C,color:new Be,distance:0,decay:0};break;case"HemisphereLight":t={direction:new C,skyColor:new Be,groundColor:new Be};break;case"RectAreaLight":t={color:new Be,position:new C,halfWidth:new C,halfHeight:new C};break}return n[e.id]=t,t}}}function Q0(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var eg=0;function tg(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function wd(n){let e=new $0,t=Q0(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new C);let r=new C,o=new je,s=new je;function a(c){let u=0,h=0,f=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let m=0,g=0,x=0,p=0,d=0,v=0,_=0,y=0,S=0,A=0,T=0;c.sort(tg);for(let w=0,M=c.length;w<M;w++){let P=c[w],D=P.color,F=P.intensity,N=P.distance,O=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)u+=D.r*F,h+=D.g*F,f+=D.b*F;else if(P.isLightProbe){for(let k=0;k<9;k++)i.probe[k].addScaledVector(P.sh.coefficients[k],F);T++}else if(P.isDirectionalLight){let k=e.get(P);if(k.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let X=P.shadow,G=t.get(P);G.shadowIntensity=X.intensity,G.shadowBias=X.bias,G.shadowNormalBias=X.normalBias,G.shadowRadius=X.radius,G.shadowMapSize=X.mapSize,i.directionalShadow[m]=G,i.directionalShadowMap[m]=O,i.directionalShadowMatrix[m]=P.shadow.matrix,v++}i.directional[m]=k,m++}else if(P.isSpotLight){let k=e.get(P);k.position.setFromMatrixPosition(P.matrixWorld),k.color.copy(D).multiplyScalar(F),k.distance=N,k.coneCos=Math.cos(P.angle),k.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),k.decay=P.decay,i.spot[x]=k;let X=P.shadow;if(P.map&&(i.spotLightMap[S]=P.map,S++,X.updateMatrices(P),P.castShadow&&A++),i.spotLightMatrix[x]=X.matrix,P.castShadow){let G=t.get(P);G.shadowIntensity=X.intensity,G.shadowBias=X.bias,G.shadowNormalBias=X.normalBias,G.shadowRadius=X.radius,G.shadowMapSize=X.mapSize,i.spotShadow[x]=G,i.spotShadowMap[x]=O,y++}x++}else if(P.isRectAreaLight){let k=e.get(P);k.color.copy(D).multiplyScalar(F),k.halfWidth.set(P.width*.5,0,0),k.halfHeight.set(0,P.height*.5,0),i.rectArea[p]=k,p++}else if(P.isPointLight){let k=e.get(P);if(k.color.copy(P.color).multiplyScalar(P.intensity),k.distance=P.distance,k.decay=P.decay,P.castShadow){let X=P.shadow,G=t.get(P);G.shadowIntensity=X.intensity,G.shadowBias=X.bias,G.shadowNormalBias=X.normalBias,G.shadowRadius=X.radius,G.shadowMapSize=X.mapSize,G.shadowCameraNear=X.camera.near,G.shadowCameraFar=X.camera.far,i.pointShadow[g]=G,i.pointShadowMap[g]=O,i.pointShadowMatrix[g]=P.shadow.matrix,_++}i.point[g]=k,g++}else if(P.isHemisphereLight){let k=e.get(P);k.skyColor.copy(P.color).multiplyScalar(F),k.groundColor.copy(P.groundColor).multiplyScalar(F),i.hemi[d]=k,d++}}p>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=le.LTC_FLOAT_1,i.rectAreaLTC2=le.LTC_FLOAT_2):(i.rectAreaLTC1=le.LTC_HALF_1,i.rectAreaLTC2=le.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=f;let L=i.hash;(L.directionalLength!==m||L.pointLength!==g||L.spotLength!==x||L.rectAreaLength!==p||L.hemiLength!==d||L.numDirectionalShadows!==v||L.numPointShadows!==_||L.numSpotShadows!==y||L.numSpotMaps!==S||L.numLightProbes!==T)&&(i.directional.length=m,i.spot.length=x,i.rectArea.length=p,i.point.length=g,i.hemi.length=d,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=y+S-A,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=T,L.directionalLength=m,L.pointLength=g,L.spotLength=x,L.rectAreaLength=p,L.hemiLength=d,L.numDirectionalShadows=v,L.numPointShadows=_,L.numSpotShadows=y,L.numSpotMaps=S,L.numLightProbes=T,i.version=eg++)}function l(c,u){let h=0,f=0,m=0,g=0,x=0,p=u.matrixWorldInverse;for(let d=0,v=c.length;d<v;d++){let _=c[d];if(_.isDirectionalLight){let y=i.directional[h];y.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(p),h++}else if(_.isSpotLight){let y=i.spot[m];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(p),y.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(p),m++}else if(_.isRectAreaLight){let y=i.rectArea[g];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(p),s.identity(),o.copy(_.matrixWorld),o.premultiply(p),s.extractRotation(o),y.halfWidth.set(_.width*.5,0,0),y.halfHeight.set(0,_.height*.5,0),y.halfWidth.applyMatrix4(s),y.halfHeight.applyMatrix4(s),g++}else if(_.isPointLight){let y=i.point[f];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(p),f++}else if(_.isHemisphereLight){let y=i.hemi[x];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(p),x++}}}return{setup:a,setupView:l,state:i}}function Ed(n){let e=new wd(n),t=[],i=[];function r(u){c.camera=u,t.length=0,i.length=0}function o(u){t.push(u)}function s(u){i.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:o,pushShadow:s}}function Ad(n){let e=new WeakMap;function t(r,o=0){let s=e.get(r),a;return s===void 0?(a=new Ed(n),e.set(r,[a])):o>=s.length?(a=new Ed(n),s.push(a)):a=s[o],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var Td=`
void main() {

	gl_Position = vec4( position, 1.0 );

}
`,Rd=`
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
`;function Cd(n,e,t){let i=new An,r=new ye,o=new ye,s=new Je,a=new zs({depthPacking:yc}),l=new Bs,c={},u=t.maxTextureSize,h={[jt]:_t,[_t]:jt,[at]:at},f=new Gt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ye},radius:{value:4}},vertexShader:Td,fragmentShader:Rd}),m=f.clone();m.defines.HORIZONTAL_PASS=1;let g=new tt;g.setAttribute("position",new we(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ye(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=qo;let d=this.type;this.render=function(A,T,L){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||A.length===0)return;let w=n.getRenderTarget(),M=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),D=n.state;D.setBlending(Ht),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let F=d!==Si&&this.type===Si,N=d===Si&&this.type!==Si;for(let O=0,k=A.length;O<k;O++){let X=A[O],G=X.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;r.copy(G.mapSize);let J=G.getFrameExtents();if(r.multiply(J),o.copy(G.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(o.x=Math.floor(u/J.x),r.x=o.x*J.x,G.mapSize.x=o.x),r.y>u&&(o.y=Math.floor(u/J.y),r.y=o.y*J.y,G.mapSize.y=o.y)),G.map===null||F===!0||N===!0){let ae=this.type!==Si?{minFilter:mt,magFilter:mt}:{};G.map!==null&&G.map.dispose(),G.map=new Rt(r.x,r.y,ae),G.map.texture.name=X.name+".shadowMap",G.camera.updateProjectionMatrix()}n.setRenderTarget(G.map),n.clear();let Q=G.getViewportCount();for(let ae=0;ae<Q;ae++){let fe=G.getViewport(ae);s.set(o.x*fe.x,o.y*fe.y,o.x*fe.z,o.y*fe.w),D.viewport(s),G.updateMatrices(X,ae),i=G.getFrustum(),y(T,L,G.camera,X,this.type)}G.isPointLightShadow!==!0&&this.type===Si&&v(G,L),G.needsUpdate=!1}d=this.type,p.needsUpdate=!1,n.setRenderTarget(w,M,P)};function v(A,T){let L=e.update(x);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,m.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Rt(r.x,r.y)),f.uniforms.shadow_pass.value=A.map.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(T,null,L,f,x,null),m.uniforms.shadow_pass.value=A.mapPass.texture,m.uniforms.resolution.value=A.mapSize,m.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(T,null,L,m,x,null)}function _(A,T,L,w){let M=null,P=L.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(P!==void 0)M=P;else if(M=L.isPointLight===!0?l:a,n.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let D=M.uuid,F=T.uuid,N=c[D];N===void 0&&(N={},c[D]=N);let O=N[F];O===void 0&&(O=M.clone(),N[F]=O,T.addEventListener("dispose",S)),M=O}if(M.visible=T.visible,M.wireframe=T.wireframe,w===Si?M.side=T.shadowSide!==null?T.shadowSide:T.side:M.side=T.shadowSide!==null?T.shadowSide:h[T.side],M.alphaMap=T.alphaMap,M.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,M.map=T.map,M.clipShadows=T.clipShadows,M.clippingPlanes=T.clippingPlanes,M.clipIntersection=T.clipIntersection,M.displacementMap=T.displacementMap,M.displacementScale=T.displacementScale,M.displacementBias=T.displacementBias,M.wireframeLinewidth=T.wireframeLinewidth,M.linewidth=T.linewidth,L.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let D=n.properties.get(M);D.light=L}return M}function y(A,T,L,w,M){if(A.visible===!1)return;if(A.layers.test(T.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&M===Si)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,A.matrixWorld);let F=e.update(A),N=A.material;if(Array.isArray(N)){let O=F.groups;for(let k=0,X=O.length;k<X;k++){let G=O[k],J=N[G.materialIndex];if(J&&J.visible){let Q=_(A,J,w,M);A.onBeforeShadow(n,A,T,L,F,Q,G),n.renderBufferDirect(L,null,F,Q,A,G),A.onAfterShadow(n,A,T,L,F,Q,G)}}}else if(N.visible){let O=_(A,N,w,M);A.onBeforeShadow(n,A,T,L,F,O,null),n.renderBufferDirect(L,null,F,O,A,null),A.onAfterShadow(n,A,T,L,F,O,null)}}let D=A.children;for(let F=0,N=D.length;F<N;F++)y(D[F],T,L,w,M)}function S(A){A.target.removeEventListener("dispose",S);for(let L in c){let w=c[L],M=A.target.uuid;M in w&&(w[M].dispose(),delete w[M])}}}var rg={[Yo]:Ko,[jo]:$o,[Zo]:Qo,[lr]:Jo,[Ko]:Yo,[$o]:jo,[Qo]:Zo,[Jo]:lr};function Pd(n,e){function t(){let I=!1,re=new Je,se=null,me=new Je(0,0,0,0);return{setMask:function(ee){se!==ee&&!I&&(n.colorMask(ee,ee,ee,ee),se=ee)},setLocked:function(ee){I=ee},setClear:function(ee,Z,_e,Ge,pt){pt===!0&&(ee*=Ge,Z*=Ge,_e*=Ge),re.set(ee,Z,_e,Ge),me.equals(re)===!1&&(n.clearColor(ee,Z,_e,Ge),me.copy(re))},reset:function(){I=!1,se=null,me.set(-1,0,0,0)}}}function i(){let I=!1,re=!1,se=null,me=null,ee=null;return{setReversed:function(Z){if(re!==Z){let _e=e.get("EXT_clip_control");Z?_e.clipControlEXT(_e.LOWER_LEFT_EXT,_e.ZERO_TO_ONE_EXT):_e.clipControlEXT(_e.LOWER_LEFT_EXT,_e.NEGATIVE_ONE_TO_ONE_EXT),re=Z;let Ge=ee;ee=null,this.setClear(Ge)}},getReversed:function(){return re},setTest:function(Z){Z?Y(n.DEPTH_TEST):oe(n.DEPTH_TEST)},setMask:function(Z){se!==Z&&!I&&(n.depthMask(Z),se=Z)},setFunc:function(Z){if(re&&(Z=rg[Z]),me!==Z){switch(Z){case Yo:n.depthFunc(n.NEVER);break;case Ko:n.depthFunc(n.ALWAYS);break;case jo:n.depthFunc(n.LESS);break;case lr:n.depthFunc(n.LEQUAL);break;case Zo:n.depthFunc(n.EQUAL);break;case Jo:n.depthFunc(n.GEQUAL);break;case $o:n.depthFunc(n.GREATER);break;case Qo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}me=Z}},setLocked:function(Z){I=Z},setClear:function(Z){ee!==Z&&(re&&(Z=1-Z),n.clearDepth(Z),ee=Z)},reset:function(){I=!1,se=null,me=null,ee=null,re=!1}}}function r(){let I=!1,re=null,se=null,me=null,ee=null,Z=null,_e=null,Ge=null,pt=null;return{setTest:function(nt){I||(nt?Y(n.STENCIL_TEST):oe(n.STENCIL_TEST))},setMask:function(nt){re!==nt&&!I&&(n.stencilMask(nt),re=nt)},setFunc:function(nt,Wi,ki){(se!==nt||me!==Wi||ee!==ki)&&(n.stencilFunc(nt,Wi,ki),se=nt,me=Wi,ee=ki)},setOp:function(nt,Wi,ki){(Z!==nt||_e!==Wi||Ge!==ki)&&(n.stencilOp(nt,Wi,ki),Z=nt,_e=Wi,Ge=ki)},setLocked:function(nt){I=nt},setClear:function(nt){pt!==nt&&(n.clearStencil(nt),pt=nt)},reset:function(){I=!1,re=null,se=null,me=null,ee=null,Z=null,_e=null,Ge=null,pt=null}}}let o=new t,s=new i,a=new r,l=new WeakMap,c=new WeakMap,u={},h={},f=new WeakMap,m=[],g=null,x=!1,p=null,d=null,v=null,_=null,y=null,S=null,A=null,T=new Be(0,0,0),L=0,w=!1,M=null,P=null,D=null,F=null,N=null,O=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,X=0,G=n.getParameter(n.VERSION);G.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(G)[1]),k=X>=1):G.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),k=X>=2);let J=null,Q={},ae=n.getParameter(n.SCISSOR_BOX),fe=n.getParameter(n.VIEWPORT),ke=new Je().fromArray(ae),Oe=new Je().fromArray(fe);function $e(I,re,se,me){let ee=new Uint8Array(4),Z=n.createTexture();n.bindTexture(I,Z),n.texParameteri(I,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(I,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let _e=0;_e<se;_e++)I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY?n.texImage3D(re,0,n.RGBA,1,1,me,0,n.RGBA,n.UNSIGNED_BYTE,ee):n.texImage2D(re+_e,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ee);return Z}let q={};q[n.TEXTURE_2D]=$e(n.TEXTURE_2D,n.TEXTURE_2D,1),q[n.TEXTURE_CUBE_MAP]=$e(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[n.TEXTURE_2D_ARRAY]=$e(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),q[n.TEXTURE_3D]=$e(n.TEXTURE_3D,n.TEXTURE_3D,1,1),o.setClear(0,0,0,1),s.setClear(1),a.setClear(0),Y(n.DEPTH_TEST),s.setFunc(lr),Le(!1),de(Ma),Y(n.CULL_FACE),rt(Ht);function Y(I){u[I]!==!0&&(n.enable(I),u[I]=!0)}function oe(I){u[I]!==!1&&(n.disable(I),u[I]=!1)}function Ee(I,re){return h[I]!==re?(n.bindFramebuffer(I,re),h[I]=re,I===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=re),I===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=re),!0):!1}function ge(I,re){let se=m,me=!1;if(I){se=f.get(re),se===void 0&&(se=[],f.set(re,se));let ee=I.textures;if(se.length!==ee.length||se[0]!==n.COLOR_ATTACHMENT0){for(let Z=0,_e=ee.length;Z<_e;Z++)se[Z]=n.COLOR_ATTACHMENT0+Z;se.length=ee.length,me=!0}}else se[0]!==n.BACK&&(se[0]=n.BACK,me=!0);me&&n.drawBuffers(se)}function Ke(I){return g!==I?(n.useProgram(I),g=I,!0):!1}let At={[Yi]:n.FUNC_ADD,[ql]:n.FUNC_SUBTRACT,[Yl]:n.FUNC_REVERSE_SUBTRACT};At[Kl]=n.MIN,At[jl]=n.MAX;let U={[Zl]:n.ZERO,[Jl]:n.ONE,[$l]:n.SRC_COLOR,[Gn]:n.SRC_ALPHA,[nc]:n.SRC_ALPHA_SATURATE,[ic]:n.DST_COLOR,[ec]:n.DST_ALPHA,[Ql]:n.ONE_MINUS_SRC_COLOR,[Vn]:n.ONE_MINUS_SRC_ALPHA,[rc]:n.ONE_MINUS_DST_COLOR,[tc]:n.ONE_MINUS_DST_ALPHA,[oc]:n.CONSTANT_COLOR,[sc]:n.ONE_MINUS_CONSTANT_COLOR,[ac]:n.CONSTANT_ALPHA,[lc]:n.ONE_MINUS_CONSTANT_ALPHA};function rt(I,re,se,me,ee,Z,_e,Ge,pt,nt){if(I===Ht){x===!0&&(oe(n.BLEND),x=!1);return}if(x===!1&&(Y(n.BLEND),x=!0),I!==Xl){if(I!==p||nt!==w){if((d!==Yi||y!==Yi)&&(n.blendEquation(n.FUNC_ADD),d=Yi,y=Yi),nt)switch(I){case qi:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ba:n.blendFunc(n.ONE,n.ONE);break;case Sa:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case wa:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case qi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ba:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Sa:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case wa:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}v=null,_=null,S=null,A=null,T.set(0,0,0),L=0,p=I,w=nt}return}ee=ee||re,Z=Z||se,_e=_e||me,(re!==d||ee!==y)&&(n.blendEquationSeparate(At[re],At[ee]),d=re,y=ee),(se!==v||me!==_||Z!==S||_e!==A)&&(n.blendFuncSeparate(U[se],U[me],U[Z],U[_e]),v=se,_=me,S=Z,A=_e),(Ge.equals(T)===!1||pt!==L)&&(n.blendColor(Ge.r,Ge.g,Ge.b,pt),T.copy(Ge),L=pt),p=I,w=!1}function ze(I,re){I.side===at?oe(n.CULL_FACE):Y(n.CULL_FACE);let se=I.side===_t;re&&(se=!se),Le(se),I.blending===qi&&I.transparent===!1?rt(Ht):rt(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),s.setFunc(I.depthFunc),s.setTest(I.depthTest),s.setMask(I.depthWrite),o.setMask(I.colorWrite);let me=I.stencilWrite;a.setTest(me),me&&(a.setMask(I.stencilWriteMask),a.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),a.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),ve(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?Y(n.SAMPLE_ALPHA_TO_COVERAGE):oe(n.SAMPLE_ALPHA_TO_COVERAGE)}function Le(I){M!==I&&(I?n.frontFace(n.CW):n.frontFace(n.CCW),M=I)}function de(I){I!==Vl?(Y(n.CULL_FACE),I!==P&&(I===Ma?n.cullFace(n.BACK):I===Hl?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):oe(n.CULL_FACE),P=I}function lt(I){I!==D&&(k&&n.lineWidth(I),D=I)}function ve(I,re,se){I?(Y(n.POLYGON_OFFSET_FILL),(F!==re||N!==se)&&(n.polygonOffset(re,se),F=re,N=se)):oe(n.POLYGON_OFFSET_FILL)}function Ve(I){I?Y(n.SCISSOR_TEST):oe(n.SCISSOR_TEST)}function Nt(I){I===void 0&&(I=n.TEXTURE0+O-1),J!==I&&(n.activeTexture(I),J=I)}function Tt(I,re,se){se===void 0&&(J===null?se=n.TEXTURE0+O-1:se=J);let me=Q[se];me===void 0&&(me={type:void 0,texture:void 0},Q[se]=me),(me.type!==I||me.texture!==re)&&(J!==se&&(n.activeTexture(se),J=se),n.bindTexture(I,re||q[I]),me.type=I,me.texture=re)}function R(){let I=Q[J];I!==void 0&&I.type!==void 0&&(n.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function b(){try{n.compressedTexImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function V(){try{n.compressedTexImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function j(){try{n.texSubImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function $(){try{n.texSubImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function K(){try{n.compressedTexSubImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Ae(){try{n.compressedTexSubImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ne(){try{n.texStorage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Me(){try{n.texStorage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function be(){try{n.texImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ie(){try{n.texImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ue(I){ke.equals(I)===!1&&(n.scissor(I.x,I.y,I.z,I.w),ke.copy(I))}function Fe(I){Oe.equals(I)===!1&&(n.viewport(I.x,I.y,I.z,I.w),Oe.copy(I))}function Se(I,re){let se=c.get(re);se===void 0&&(se=new WeakMap,c.set(re,se));let me=se.get(I);me===void 0&&(me=n.getUniformBlockIndex(re,I.name),se.set(I,me))}function ce(I,re){let me=c.get(re).get(I);l.get(re)!==me&&(n.uniformBlockBinding(re,me,I.__bindingPointIndex),l.set(re,me))}function We(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),s.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},J=null,Q={},h={},f=new WeakMap,m=[],g=null,x=!1,p=null,d=null,v=null,_=null,y=null,S=null,A=null,T=new Be(0,0,0),L=0,w=!1,M=null,P=null,D=null,F=null,N=null,ke.set(0,0,n.canvas.width,n.canvas.height),Oe.set(0,0,n.canvas.width,n.canvas.height),o.reset(),s.reset(),a.reset()}return{buffers:{color:o,depth:s,stencil:a},enable:Y,disable:oe,bindFramebuffer:Ee,drawBuffers:ge,useProgram:Ke,setBlending:rt,setMaterial:ze,setFlipSided:Le,setCullFace:de,setLineWidth:lt,setPolygonOffset:ve,setScissorTest:Ve,activeTexture:Nt,bindTexture:Tt,unbindTexture:R,compressedTexImage2D:b,compressedTexImage3D:V,texImage2D:be,texImage3D:ie,updateUBOMapping:Se,uniformBlockBinding:ce,texStorage2D:ne,texStorage3D:Me,texSubImage2D:j,texSubImage3D:$,compressedTexSubImage2D:K,compressedTexSubImage3D:Ae,scissor:ue,viewport:Fe,reset:We}}function Ld(n,e,t,i,r,o,s){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ye,u=new WeakMap,h,f=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,b){return m?new OffscreenCanvas(R,b):on("canvas")}function x(R,b,V){let j=1,$=Tt(R);if(($.width>V||$.height>V)&&(j=V/Math.max($.width,$.height)),j<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let K=Math.floor(j*$.width),Ae=Math.floor(j*$.height);h===void 0&&(h=g(K,Ae));let ne=b?g(K,Ae):h;return ne.width=K,ne.height=Ae,ne.getContext("2d").drawImage(R,0,0,K,Ae),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+K+"x"+Ae+")."),ne}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),R;return R}function p(R){return R.generateMipmaps}function d(R){n.generateMipmap(R)}function v(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function _(R,b,V,j,$=!1){if(R!==null){if(n[R]!==void 0)return n[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let K=b;if(b===n.RED&&(V===n.FLOAT&&(K=n.R32F),V===n.HALF_FLOAT&&(K=n.R16F),V===n.UNSIGNED_BYTE&&(K=n.R8)),b===n.RED_INTEGER&&(V===n.UNSIGNED_BYTE&&(K=n.R8UI),V===n.UNSIGNED_SHORT&&(K=n.R16UI),V===n.UNSIGNED_INT&&(K=n.R32UI),V===n.BYTE&&(K=n.R8I),V===n.SHORT&&(K=n.R16I),V===n.INT&&(K=n.R32I)),b===n.RG&&(V===n.FLOAT&&(K=n.RG32F),V===n.HALF_FLOAT&&(K=n.RG16F),V===n.UNSIGNED_BYTE&&(K=n.RG8)),b===n.RG_INTEGER&&(V===n.UNSIGNED_BYTE&&(K=n.RG8UI),V===n.UNSIGNED_SHORT&&(K=n.RG16UI),V===n.UNSIGNED_INT&&(K=n.RG32UI),V===n.BYTE&&(K=n.RG8I),V===n.SHORT&&(K=n.RG16I),V===n.INT&&(K=n.RG32I)),b===n.RGB_INTEGER&&(V===n.UNSIGNED_BYTE&&(K=n.RGB8UI),V===n.UNSIGNED_SHORT&&(K=n.RGB16UI),V===n.UNSIGNED_INT&&(K=n.RGB32UI),V===n.BYTE&&(K=n.RGB8I),V===n.SHORT&&(K=n.RGB16I),V===n.INT&&(K=n.RGB32I)),b===n.RGBA_INTEGER&&(V===n.UNSIGNED_BYTE&&(K=n.RGBA8UI),V===n.UNSIGNED_SHORT&&(K=n.RGBA16UI),V===n.UNSIGNED_INT&&(K=n.RGBA32UI),V===n.BYTE&&(K=n.RGBA8I),V===n.SHORT&&(K=n.RGBA16I),V===n.INT&&(K=n.RGBA32I)),b===n.RGB&&(V===n.UNSIGNED_INT_5_9_9_9_REV&&(K=n.RGB9_E5),V===n.UNSIGNED_INT_10F_11F_11F_REV&&(K=n.R11F_G11F_B10F)),b===n.RGBA){let Ae=$?Pr:qe.getTransfer(j);V===n.FLOAT&&(K=n.RGBA32F),V===n.HALF_FLOAT&&(K=n.RGBA16F),V===n.UNSIGNED_BYTE&&(K=Ae===et?n.SRGB8_ALPHA8:n.RGBA8),V===n.UNSIGNED_SHORT_4_4_4_4&&(K=n.RGBA4),V===n.UNSIGNED_SHORT_5_5_5_1&&(K=n.RGB5_A1)}return(K===n.R16F||K===n.R32F||K===n.RG16F||K===n.RG32F||K===n.RGBA16F||K===n.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function y(R,b){let V;return R?b===null||b===Zt||b===ji?V=n.DEPTH24_STENCIL8:b===Bt?V=n.DEPTH32F_STENCIL8:b===Ki&&(V=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Zt||b===ji?V=n.DEPTH_COMPONENT24:b===Bt?V=n.DEPTH_COMPONENT32F:b===Ki&&(V=n.DEPTH_COMPONENT16),V}function S(R,b){return p(R)===!0||R.isFramebufferTexture&&R.minFilter!==mt&&R.minFilter!==ut?Math.log2(Math.max(b.width,b.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?b.mipmaps.length:1}function A(R){let b=R.target;b.removeEventListener("dispose",A),L(b),b.isVideoTexture&&u.delete(b)}function T(R){let b=R.target;b.removeEventListener("dispose",T),M(b)}function L(R){let b=i.get(R);if(b.__webglInit===void 0)return;let V=R.source,j=f.get(V);if(j){let $=j[b.__cacheKey];$.usedTimes--,$.usedTimes===0&&w(R),Object.keys(j).length===0&&f.delete(V)}i.remove(R)}function w(R){let b=i.get(R);n.deleteTexture(b.__webglTexture);let V=R.source,j=f.get(V);delete j[b.__cacheKey],s.memory.textures--}function M(R){let b=i.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),i.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(b.__webglFramebuffer[j]))for(let $=0;$<b.__webglFramebuffer[j].length;$++)n.deleteFramebuffer(b.__webglFramebuffer[j][$]);else n.deleteFramebuffer(b.__webglFramebuffer[j]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[j])}else{if(Array.isArray(b.__webglFramebuffer))for(let j=0;j<b.__webglFramebuffer.length;j++)n.deleteFramebuffer(b.__webglFramebuffer[j]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let j=0;j<b.__webglColorRenderbuffer.length;j++)b.__webglColorRenderbuffer[j]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[j]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let V=R.textures;for(let j=0,$=V.length;j<$;j++){let K=i.get(V[j]);K.__webglTexture&&(n.deleteTexture(K.__webglTexture),s.memory.textures--),i.remove(V[j])}i.remove(R)}let P=0;function D(){P=0}function F(){let R=P;return R>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+r.maxTextures),P+=1,R}function N(R){let b=[];return b.push(R.wrapS),b.push(R.wrapT),b.push(R.wrapR||0),b.push(R.magFilter),b.push(R.minFilter),b.push(R.anisotropy),b.push(R.internalFormat),b.push(R.format),b.push(R.type),b.push(R.generateMipmaps),b.push(R.premultiplyAlpha),b.push(R.flipY),b.push(R.unpackAlignment),b.push(R.colorSpace),b.join()}function O(R,b){let V=i.get(R);if(R.isVideoTexture&&Ve(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&V.__version!==R.version){let j=R.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(V,R,b);return}}else R.isExternalTexture&&(V.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,V.__webglTexture,n.TEXTURE0+b)}function k(R,b){let V=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&V.__version!==R.version){q(V,R,b);return}t.bindTexture(n.TEXTURE_2D_ARRAY,V.__webglTexture,n.TEXTURE0+b)}function X(R,b){let V=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&V.__version!==R.version){q(V,R,b);return}t.bindTexture(n.TEXTURE_3D,V.__webglTexture,n.TEXTURE0+b)}function G(R,b){let V=i.get(R);if(R.version>0&&V.__version!==R.version){Y(V,R,b);return}t.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+b)}let J={[hr]:n.REPEAT,[Ei]:n.CLAMP_TO_EDGE,[Xn]:n.MIRRORED_REPEAT},Q={[mt]:n.NEAREST,[xc]:n.NEAREST_MIPMAP_NEAREST,[qn]:n.NEAREST_MIPMAP_LINEAR,[ut]:n.LINEAR,[ts]:n.LINEAR_MIPMAP_NEAREST,[Ut]:n.LINEAR_MIPMAP_LINEAR},ae={[Sc]:n.NEVER,[Cc]:n.ALWAYS,[wc]:n.LESS,[rn]:n.LEQUAL,[Ec]:n.EQUAL,[Rc]:n.GEQUAL,[Ac]:n.GREATER,[Tc]:n.NOTEQUAL};function fe(R,b){if(b.type===Bt&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===ut||b.magFilter===ts||b.magFilter===qn||b.magFilter===Ut||b.minFilter===ut||b.minFilter===ts||b.minFilter===qn||b.minFilter===Ut)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,J[b.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,J[b.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,J[b.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,Q[b.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,Q[b.minFilter]),b.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,ae[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===mt||b.minFilter!==qn&&b.minFilter!==Ut||b.type===Bt&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let V=e.get("EXT_texture_filter_anisotropic");n.texParameterf(R,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,r.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function ke(R,b){let V=!1;R.__webglInit===void 0&&(R.__webglInit=!0,b.addEventListener("dispose",A));let j=b.source,$=f.get(j);$===void 0&&($={},f.set(j,$));let K=N(b);if(K!==R.__cacheKey){$[K]===void 0&&($[K]={texture:n.createTexture(),usedTimes:0},s.memory.textures++,V=!0),$[K].usedTimes++;let Ae=$[R.__cacheKey];Ae!==void 0&&($[R.__cacheKey].usedTimes--,Ae.usedTimes===0&&w(b)),R.__cacheKey=K,R.__webglTexture=$[K].texture}return V}function Oe(R,b,V){return Math.floor(Math.floor(R/V)/b)}function $e(R,b,V,j){let K=R.updateRanges;if(K.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,b.width,b.height,V,j,b.data);else{K.sort((ie,ue)=>ie.start-ue.start);let Ae=0;for(let ie=1;ie<K.length;ie++){let ue=K[Ae],Fe=K[ie],Se=ue.start+ue.count,ce=Oe(Fe.start,b.width,4),We=Oe(ue.start,b.width,4);Fe.start<=Se+1&&ce===We&&Oe(Fe.start+Fe.count-1,b.width,4)===ce?ue.count=Math.max(ue.count,Fe.start+Fe.count-ue.start):(++Ae,K[Ae]=Fe)}K.length=Ae+1;let ne=n.getParameter(n.UNPACK_ROW_LENGTH),Me=n.getParameter(n.UNPACK_SKIP_PIXELS),be=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,b.width);for(let ie=0,ue=K.length;ie<ue;ie++){let Fe=K[ie],Se=Math.floor(Fe.start/4),ce=Math.ceil(Fe.count/4),We=Se%b.width,I=Math.floor(Se/b.width),re=ce,se=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,We),n.pixelStorei(n.UNPACK_SKIP_ROWS,I),t.texSubImage2D(n.TEXTURE_2D,0,We,I,re,se,V,j,b.data)}R.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ne),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Me),n.pixelStorei(n.UNPACK_SKIP_ROWS,be)}}function q(R,b,V){let j=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(j=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(j=n.TEXTURE_3D);let $=ke(R,b),K=b.source;t.bindTexture(j,R.__webglTexture,n.TEXTURE0+V);let Ae=i.get(K);if(K.version!==Ae.__version||$===!0){t.activeTexture(n.TEXTURE0+V);let ne=qe.getPrimaries(qe.workingColorSpace),Me=b.colorSpace===mi?null:qe.getPrimaries(b.colorSpace),be=b.colorSpace===mi||ne===Me?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,be);let ie=x(b.image,!1,r.maxTextureSize);ie=Nt(b,ie);let ue=o.convert(b.format,b.colorSpace),Fe=o.convert(b.type),Se=_(b.internalFormat,ue,Fe,b.colorSpace,b.isVideoTexture);fe(j,b);let ce,We=b.mipmaps,I=b.isVideoTexture!==!0,re=Ae.__version===void 0||$===!0,se=K.dataReady,me=S(b,ie);if(b.isDepthTexture)Se=y(b.format===Ji,b.type),re&&(I?t.texStorage2D(n.TEXTURE_2D,1,Se,ie.width,ie.height):t.texImage2D(n.TEXTURE_2D,0,Se,ie.width,ie.height,0,ue,Fe,null));else if(b.isDataTexture)if(We.length>0){I&&re&&t.texStorage2D(n.TEXTURE_2D,me,Se,We[0].width,We[0].height);for(let ee=0,Z=We.length;ee<Z;ee++)ce=We[ee],I?se&&t.texSubImage2D(n.TEXTURE_2D,ee,0,0,ce.width,ce.height,ue,Fe,ce.data):t.texImage2D(n.TEXTURE_2D,ee,Se,ce.width,ce.height,0,ue,Fe,ce.data);b.generateMipmaps=!1}else I?(re&&t.texStorage2D(n.TEXTURE_2D,me,Se,ie.width,ie.height),se&&$e(b,ie,ue,Fe)):t.texImage2D(n.TEXTURE_2D,0,Se,ie.width,ie.height,0,ue,Fe,ie.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){I&&re&&t.texStorage3D(n.TEXTURE_2D_ARRAY,me,Se,We[0].width,We[0].height,ie.depth);for(let ee=0,Z=We.length;ee<Z;ee++)if(ce=We[ee],b.format!==dt)if(ue!==null)if(I){if(se)if(b.layerUpdates.size>0){let _e=Ka(ce.width,ce.height,b.format,b.type);for(let Ge of b.layerUpdates){let pt=ce.data.subarray(Ge*_e/ce.data.BYTES_PER_ELEMENT,(Ge+1)*_e/ce.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ee,0,0,Ge,ce.width,ce.height,1,ue,pt)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ee,0,0,0,ce.width,ce.height,ie.depth,ue,ce.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ee,Se,ce.width,ce.height,ie.depth,0,ce.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else I?se&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ee,0,0,0,ce.width,ce.height,ie.depth,ue,Fe,ce.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ee,Se,ce.width,ce.height,ie.depth,0,ue,Fe,ce.data)}else{I&&re&&t.texStorage2D(n.TEXTURE_2D,me,Se,We[0].width,We[0].height);for(let ee=0,Z=We.length;ee<Z;ee++)ce=We[ee],b.format!==dt?ue!==null?I?se&&t.compressedTexSubImage2D(n.TEXTURE_2D,ee,0,0,ce.width,ce.height,ue,ce.data):t.compressedTexImage2D(n.TEXTURE_2D,ee,Se,ce.width,ce.height,0,ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):I?se&&t.texSubImage2D(n.TEXTURE_2D,ee,0,0,ce.width,ce.height,ue,Fe,ce.data):t.texImage2D(n.TEXTURE_2D,ee,Se,ce.width,ce.height,0,ue,Fe,ce.data)}else if(b.isDataArrayTexture)if(I){if(re&&t.texStorage3D(n.TEXTURE_2D_ARRAY,me,Se,ie.width,ie.height,ie.depth),se)if(b.layerUpdates.size>0){let ee=Ka(ie.width,ie.height,b.format,b.type);for(let Z of b.layerUpdates){let _e=ie.data.subarray(Z*ee/ie.data.BYTES_PER_ELEMENT,(Z+1)*ee/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Z,ie.width,ie.height,1,ue,Fe,_e)}b.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,ue,Fe,ie.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Se,ie.width,ie.height,ie.depth,0,ue,Fe,ie.data);else if(b.isData3DTexture)I?(re&&t.texStorage3D(n.TEXTURE_3D,me,Se,ie.width,ie.height,ie.depth),se&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,ue,Fe,ie.data)):t.texImage3D(n.TEXTURE_3D,0,Se,ie.width,ie.height,ie.depth,0,ue,Fe,ie.data);else if(b.isFramebufferTexture){if(re)if(I)t.texStorage2D(n.TEXTURE_2D,me,Se,ie.width,ie.height);else{let ee=ie.width,Z=ie.height;for(let _e=0;_e<me;_e++)t.texImage2D(n.TEXTURE_2D,_e,Se,ee,Z,0,ue,Fe,null),ee>>=1,Z>>=1}}else if(We.length>0){if(I&&re){let ee=Tt(We[0]);t.texStorage2D(n.TEXTURE_2D,me,Se,ee.width,ee.height)}for(let ee=0,Z=We.length;ee<Z;ee++)ce=We[ee],I?se&&t.texSubImage2D(n.TEXTURE_2D,ee,0,0,ue,Fe,ce):t.texImage2D(n.TEXTURE_2D,ee,Se,ue,Fe,ce);b.generateMipmaps=!1}else if(I){if(re){let ee=Tt(ie);t.texStorage2D(n.TEXTURE_2D,me,Se,ee.width,ee.height)}se&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ue,Fe,ie)}else t.texImage2D(n.TEXTURE_2D,0,Se,ue,Fe,ie);p(b)&&d(j),Ae.__version=K.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function Y(R,b,V){if(b.image.length!==6)return;let j=ke(R,b),$=b.source;t.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+V);let K=i.get($);if($.version!==K.__version||j===!0){t.activeTexture(n.TEXTURE0+V);let Ae=qe.getPrimaries(qe.workingColorSpace),ne=b.colorSpace===mi?null:qe.getPrimaries(b.colorSpace),Me=b.colorSpace===mi||Ae===ne?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me);let be=b.isCompressedTexture||b.image[0].isCompressedTexture,ie=b.image[0]&&b.image[0].isDataTexture,ue=[];for(let Z=0;Z<6;Z++)!be&&!ie?ue[Z]=x(b.image[Z],!0,r.maxCubemapSize):ue[Z]=ie?b.image[Z].image:b.image[Z],ue[Z]=Nt(b,ue[Z]);let Fe=ue[0],Se=o.convert(b.format,b.colorSpace),ce=o.convert(b.type),We=_(b.internalFormat,Se,ce,b.colorSpace),I=b.isVideoTexture!==!0,re=K.__version===void 0||j===!0,se=$.dataReady,me=S(b,Fe);fe(n.TEXTURE_CUBE_MAP,b);let ee;if(be){I&&re&&t.texStorage2D(n.TEXTURE_CUBE_MAP,me,We,Fe.width,Fe.height);for(let Z=0;Z<6;Z++){ee=ue[Z].mipmaps;for(let _e=0;_e<ee.length;_e++){let Ge=ee[_e];b.format!==dt?Se!==null?I?se&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,_e,0,0,Ge.width,Ge.height,Se,Ge.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,_e,We,Ge.width,Ge.height,0,Ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):I?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,_e,0,0,Ge.width,Ge.height,Se,ce,Ge.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,_e,We,Ge.width,Ge.height,0,Se,ce,Ge.data)}}}else{if(ee=b.mipmaps,I&&re){ee.length>0&&me++;let Z=Tt(ue[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,me,We,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(ie){I?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,ue[Z].width,ue[Z].height,Se,ce,ue[Z].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,We,ue[Z].width,ue[Z].height,0,Se,ce,ue[Z].data);for(let _e=0;_e<ee.length;_e++){let pt=ee[_e].image[Z].image;I?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,_e+1,0,0,pt.width,pt.height,Se,ce,pt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,_e+1,We,pt.width,pt.height,0,Se,ce,pt.data)}}else{I?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,Se,ce,ue[Z]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,We,Se,ce,ue[Z]);for(let _e=0;_e<ee.length;_e++){let Ge=ee[_e];I?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,_e+1,0,0,Se,ce,Ge.image[Z]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,_e+1,We,Se,ce,Ge.image[Z])}}}p(b)&&d(n.TEXTURE_CUBE_MAP),K.__version=$.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function oe(R,b,V,j,$,K){let Ae=o.convert(V.format,V.colorSpace),ne=o.convert(V.type),Me=_(V.internalFormat,Ae,ne,V.colorSpace),be=i.get(b),ie=i.get(V);if(ie.__renderTarget=b,!be.__hasExternalTextures){let ue=Math.max(1,b.width>>K),Fe=Math.max(1,b.height>>K);$===n.TEXTURE_3D||$===n.TEXTURE_2D_ARRAY?t.texImage3D($,K,Me,ue,Fe,b.depth,0,Ae,ne,null):t.texImage2D($,K,Me,ue,Fe,0,Ae,ne,null)}t.bindFramebuffer(n.FRAMEBUFFER,R),ve(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,j,$,ie.__webglTexture,0,lt(b)):($===n.TEXTURE_2D||$>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,j,$,ie.__webglTexture,K),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ee(R,b,V){if(n.bindRenderbuffer(n.RENDERBUFFER,R),b.depthBuffer){let j=b.depthTexture,$=j&&j.isDepthTexture?j.type:null,K=y(b.stencilBuffer,$),Ae=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ne=lt(b);ve(b)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ne,K,b.width,b.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,ne,K,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,K,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ae,n.RENDERBUFFER,R)}else{let j=b.textures;for(let $=0;$<j.length;$++){let K=j[$],Ae=o.convert(K.format,K.colorSpace),ne=o.convert(K.type),Me=_(K.internalFormat,Ae,ne,K.colorSpace),be=lt(b);V&&ve(b)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,be,Me,b.width,b.height):ve(b)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,be,Me,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,Me,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ge(R,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,R),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let j=i.get(b.depthTexture);j.__renderTarget=b,(!j.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),O(b.depthTexture,0);let $=j.__webglTexture,K=lt(b);if(b.depthTexture.format===Zi)ve(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,$,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,$,0);else if(b.depthTexture.format===Ji)ve(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,$,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,$,0);else throw new Error("Unknown depthTexture format")}function Ke(R){let b=i.get(R),V=R.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==R.depthTexture){let j=R.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),j){let $=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,j.removeEventListener("dispose",$)};j.addEventListener("dispose",$),b.__depthDisposeCallback=$}b.__boundDepthTexture=j}if(R.depthTexture&&!b.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");let j=R.texture.mipmaps;j&&j.length>0?ge(b.__webglFramebuffer[0],R):ge(b.__webglFramebuffer,R)}else if(V){b.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[j]),b.__webglDepthbuffer[j]===void 0)b.__webglDepthbuffer[j]=n.createRenderbuffer(),Ee(b.__webglDepthbuffer[j],R,!1);else{let $=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,K=b.__webglDepthbuffer[j];n.bindRenderbuffer(n.RENDERBUFFER,K),n.framebufferRenderbuffer(n.FRAMEBUFFER,$,n.RENDERBUFFER,K)}}else{let j=R.texture.mipmaps;if(j&&j.length>0?t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),Ee(b.__webglDepthbuffer,R,!1);else{let $=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,K=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,K),n.framebufferRenderbuffer(n.FRAMEBUFFER,$,n.RENDERBUFFER,K)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function At(R,b,V){let j=i.get(R);b!==void 0&&oe(j.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),V!==void 0&&Ke(R)}function U(R){let b=R.texture,V=i.get(R),j=i.get(b);R.addEventListener("dispose",T);let $=R.textures,K=R.isWebGLCubeRenderTarget===!0,Ae=$.length>1;if(Ae||(j.__webglTexture===void 0&&(j.__webglTexture=n.createTexture()),j.__version=b.version,s.memory.textures++),K){V.__webglFramebuffer=[];for(let ne=0;ne<6;ne++)if(b.mipmaps&&b.mipmaps.length>0){V.__webglFramebuffer[ne]=[];for(let Me=0;Me<b.mipmaps.length;Me++)V.__webglFramebuffer[ne][Me]=n.createFramebuffer()}else V.__webglFramebuffer[ne]=n.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){V.__webglFramebuffer=[];for(let ne=0;ne<b.mipmaps.length;ne++)V.__webglFramebuffer[ne]=n.createFramebuffer()}else V.__webglFramebuffer=n.createFramebuffer();if(Ae)for(let ne=0,Me=$.length;ne<Me;ne++){let be=i.get($[ne]);be.__webglTexture===void 0&&(be.__webglTexture=n.createTexture(),s.memory.textures++)}if(R.samples>0&&ve(R)===!1){V.__webglMultisampledFramebuffer=n.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let ne=0;ne<$.length;ne++){let Me=$[ne];V.__webglColorRenderbuffer[ne]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,V.__webglColorRenderbuffer[ne]);let be=o.convert(Me.format,Me.colorSpace),ie=o.convert(Me.type),ue=_(Me.internalFormat,be,ie,Me.colorSpace,R.isXRRenderTarget===!0),Fe=lt(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,Fe,ue,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ne,n.RENDERBUFFER,V.__webglColorRenderbuffer[ne])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(V.__webglDepthRenderbuffer=n.createRenderbuffer(),Ee(V.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(K){t.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture),fe(n.TEXTURE_CUBE_MAP,b);for(let ne=0;ne<6;ne++)if(b.mipmaps&&b.mipmaps.length>0)for(let Me=0;Me<b.mipmaps.length;Me++)oe(V.__webglFramebuffer[ne][Me],R,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Me);else oe(V.__webglFramebuffer[ne],R,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0);p(b)&&d(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ae){for(let ne=0,Me=$.length;ne<Me;ne++){let be=$[ne],ie=i.get(be),ue=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ue=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ue,ie.__webglTexture),fe(ue,be),oe(V.__webglFramebuffer,R,be,n.COLOR_ATTACHMENT0+ne,ue,0),p(be)&&d(ue)}t.unbindTexture()}else{let ne=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ne=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ne,j.__webglTexture),fe(ne,b),b.mipmaps&&b.mipmaps.length>0)for(let Me=0;Me<b.mipmaps.length;Me++)oe(V.__webglFramebuffer[Me],R,b,n.COLOR_ATTACHMENT0,ne,Me);else oe(V.__webglFramebuffer,R,b,n.COLOR_ATTACHMENT0,ne,0);p(b)&&d(ne),t.unbindTexture()}R.depthBuffer&&Ke(R)}function rt(R){let b=R.textures;for(let V=0,j=b.length;V<j;V++){let $=b[V];if(p($)){let K=v(R),Ae=i.get($).__webglTexture;t.bindTexture(K,Ae),d(K),t.unbindTexture()}}}let ze=[],Le=[];function de(R){if(R.samples>0){if(ve(R)===!1){let b=R.textures,V=R.width,j=R.height,$=n.COLOR_BUFFER_BIT,K=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ae=i.get(R),ne=b.length>1;if(ne)for(let be=0;be<b.length;be++)t.bindFramebuffer(n.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ae.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer);let Me=R.texture.mipmaps;Me&&Me.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let be=0;be<b.length;be++){if(R.resolveDepthBuffer&&(R.depthBuffer&&($|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&($|=n.STENCIL_BUFFER_BIT)),ne){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ae.__webglColorRenderbuffer[be]);let ie=i.get(b[be]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ie,0)}n.blitFramebuffer(0,0,V,j,0,0,V,j,$,n.NEAREST),l===!0&&(ze.length=0,Le.length=0,ze.push(n.COLOR_ATTACHMENT0+be),R.depthBuffer&&R.resolveDepthBuffer===!1&&(ze.push(K),Le.push(K),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Le)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ze))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ne)for(let be=0;be<b.length;be++){t.bindFramebuffer(n.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.RENDERBUFFER,Ae.__webglColorRenderbuffer[be]);let ie=i.get(b[be]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ae.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.TEXTURE_2D,ie,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){let b=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function lt(R){return Math.min(r.maxSamples,R.samples)}function ve(R){let b=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Ve(R){let b=s.render.frame;u.get(R)!==b&&(u.set(R,b),R.update())}function Nt(R,b){let V=R.colorSpace,j=R.format,$=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||V!==ii&&V!==mi&&(qe.getTransfer(V)===et?(j!==dt||$!==ft)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),b}function Tt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=D,this.setTexture2D=O,this.setTexture2DArray=k,this.setTexture3D=X,this.setTextureCube=G,this.rebindTextures=At,this.setupRenderTarget=U,this.updateRenderTargetMipmap=rt,this.updateMultisampleRenderTarget=de,this.setupDepthRenderbuffer=Ke,this.setupFrameBufferTexture=oe,this.useMultisampledRTT=ve}function Ud(n,e){function t(i,r=mi){let o,s=qe.getTransfer(r);if(i===ft)return n.UNSIGNED_BYTE;if(i===Yr)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Kr)return n.UNSIGNED_SHORT_5_5_5_1;if(i===ns)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===os)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===is)return n.BYTE;if(i===rs)return n.SHORT;if(i===Ki)return n.UNSIGNED_SHORT;if(i===qr)return n.INT;if(i===Zt)return n.UNSIGNED_INT;if(i===Bt)return n.FLOAT;if(i===Bi)return n.HALF_FLOAT;if(i===ss)return n.ALPHA;if(i===as)return n.RGB;if(i===dt)return n.RGBA;if(i===Zi)return n.DEPTH_COMPONENT;if(i===Ji)return n.DEPTH_STENCIL;if(i===jr)return n.RED;if(i===ur)return n.RED_INTEGER;if(i===fr)return n.RG;if(i===Zr)return n.RG_INTEGER;if(i===Jr)return n.RGBA_INTEGER;if(i===$r||i===Qr||i===en||i===tn)if(s===et)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===$r)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Qr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===en)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===tn)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===$r)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Qr)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===en)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===tn)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Yn||i===Kn||i===jn||i===Zn)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===Yn)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Kn)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===jn)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Zn)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Jn||i===$n||i===Qn)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(i===Jn||i===$n)return s===et?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===Qn)return s===et?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===eo||i===to||i===io||i===ro||i===no||i===oo||i===so||i===ao||i===lo||i===co||i===ho||i===uo||i===fo||i===po)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(i===eo)return s===et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===to)return s===et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===io)return s===et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ro)return s===et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===no)return s===et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===oo)return s===et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===so)return s===et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ao)return s===et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===lo)return s===et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===co)return s===et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ho)return s===et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===uo)return s===et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===fo)return s===et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===po)return s===et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===mo||i===go||i===vo)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(i===mo)return s===et?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===go)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===vo)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===xo||i===_o||i===yo||i===Mo)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(i===xo)return o.COMPRESSED_RED_RGTC1_EXT;if(i===_o)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===yo)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Mo)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ji?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var ng=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,og=`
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

}`,Ys=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Tn(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Gt({vertexShader:ng,fragmentShader:og,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ye(new Rn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}};var Ks=class extends ri{constructor(e,t){super();let i=this,r=null,o=1,s=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,m=null,g=null,x=typeof XRWebGLBinding<"u",p=new Ys,d={},v=t.getContextAttributes(),_=null,y=null,S=[],A=[],T=new ye,L=null,w=new Pt;w.viewport=new Je;let M=new Pt;M.viewport=new Je;let P=[w,M],D=new Os,F=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let Y=S[q];return Y===void 0&&(Y=new wn,S[q]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(q){let Y=S[q];return Y===void 0&&(Y=new wn,S[q]=Y),Y.getGripSpace()},this.getHand=function(q){let Y=S[q];return Y===void 0&&(Y=new wn,S[q]=Y),Y.getHandSpace()};function O(q){let Y=A.indexOf(q.inputSource);if(Y===-1)return;let oe=S[Y];oe!==void 0&&(oe.update(q.inputSource,q.frame,c||s),oe.dispatchEvent({type:q.type,data:q.inputSource}))}function k(){r.removeEventListener("select",O),r.removeEventListener("selectstart",O),r.removeEventListener("selectend",O),r.removeEventListener("squeeze",O),r.removeEventListener("squeezestart",O),r.removeEventListener("squeezeend",O),r.removeEventListener("end",k),r.removeEventListener("inputsourceschange",X);for(let q=0;q<S.length;q++){let Y=A[q];Y!==null&&(A[q]=null,S[q].disconnect(Y))}F=null,N=null,p.reset();for(let q in d)delete d[q];e.setRenderTarget(_),m=null,f=null,h=null,r=null,y=null,$e.stop(),i.isPresenting=!1,e.setPixelRatio(L),e.setSize(T.width,T.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){o=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||s},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(q){if(r=q,r!==null){if(_=e.getRenderTarget(),r.addEventListener("select",O),r.addEventListener("selectstart",O),r.addEventListener("selectend",O),r.addEventListener("squeeze",O),r.addEventListener("squeezestart",O),r.addEventListener("squeezeend",O),r.addEventListener("end",k),r.addEventListener("inputsourceschange",X),v.xrCompatible!==!0&&await t.makeXRCompatible(),L=e.getPixelRatio(),e.getSize(T),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let oe=null,Ee=null,ge=null;v.depth&&(ge=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,oe=v.stencil?Ji:Zi,Ee=v.stencil?ji:Zt);let Ke={colorFormat:t.RGBA8,depthFormat:ge,scaleFactor:o};h=this.getBinding(),f=h.createProjectionLayer(Ke),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new Rt(f.textureWidth,f.textureHeight,{format:dt,type:ft,depthTexture:new nr(f.textureWidth,f.textureHeight,Ee,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let oe={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:o};m=new XRWebGLLayer(r,t,oe),r.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),y=new Rt(m.framebufferWidth,m.framebufferHeight,{format:dt,type:ft,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,s=await r.requestReferenceSpace(a),$e.setContext(r),$e.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function X(q){for(let Y=0;Y<q.removed.length;Y++){let oe=q.removed[Y],Ee=A.indexOf(oe);Ee>=0&&(A[Ee]=null,S[Ee].disconnect(oe))}for(let Y=0;Y<q.added.length;Y++){let oe=q.added[Y],Ee=A.indexOf(oe);if(Ee===-1){for(let Ke=0;Ke<S.length;Ke++)if(Ke>=A.length){A.push(oe),Ee=Ke;break}else if(A[Ke]===null){A[Ke]=oe,Ee=Ke;break}if(Ee===-1)break}let ge=S[Ee];ge&&ge.connect(oe)}}let G=new C,J=new C;function Q(q,Y,oe){G.setFromMatrixPosition(Y.matrixWorld),J.setFromMatrixPosition(oe.matrixWorld);let Ee=G.distanceTo(J),ge=Y.projectionMatrix.elements,Ke=oe.projectionMatrix.elements,At=ge[14]/(ge[10]-1),U=ge[14]/(ge[10]+1),rt=(ge[9]+1)/ge[5],ze=(ge[9]-1)/ge[5],Le=(ge[8]-1)/ge[0],de=(Ke[8]+1)/Ke[0],lt=At*Le,ve=At*de,Ve=Ee/(-Le+de),Nt=Ve*-Le;if(Y.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(Nt),q.translateZ(Ve),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),ge[10]===-1)q.projectionMatrix.copy(Y.projectionMatrix),q.projectionMatrixInverse.copy(Y.projectionMatrixInverse);else{let Tt=At+Ve,R=U+Ve,b=lt-Nt,V=ve+(Ee-Nt),j=rt*U/R*Tt,$=ze*U/R*Tt;q.projectionMatrix.makePerspective(b,V,j,$,Tt,R),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function ae(q,Y){Y===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(Y.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(r===null)return;let Y=q.near,oe=q.far;p.texture!==null&&(p.depthNear>0&&(Y=p.depthNear),p.depthFar>0&&(oe=p.depthFar)),D.near=M.near=w.near=Y,D.far=M.far=w.far=oe,(F!==D.near||N!==D.far)&&(r.updateRenderState({depthNear:D.near,depthFar:D.far}),F=D.near,N=D.far),D.layers.mask=q.layers.mask|6,w.layers.mask=D.layers.mask&3,M.layers.mask=D.layers.mask&5;let Ee=q.parent,ge=D.cameras;ae(D,Ee);for(let Ke=0;Ke<ge.length;Ke++)ae(ge[Ke],Ee);ge.length===2?Q(D,w,M):D.projectionMatrix.copy(w.projectionMatrix),fe(q,D,Ee)};function fe(q,Y,oe){oe===null?q.matrix.copy(Y.matrixWorld):(q.matrix.copy(oe.matrixWorld),q.matrix.invert(),q.matrix.multiply(Y.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(Y.projectionMatrix),q.projectionMatrixInverse.copy(Y.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=So*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(f===null&&m===null))return l},this.setFoveation=function(q){l=q,f!==null&&(f.fixedFoveation=q),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=q)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(D)},this.getCameraTexture=function(q){return d[q]};let ke=null;function Oe(q,Y){if(u=Y.getViewerPose(c||s),g=Y,u!==null){let oe=u.views;m!==null&&(e.setRenderTargetFramebuffer(y,m.framebuffer),e.setRenderTarget(y));let Ee=!1;oe.length!==D.cameras.length&&(D.cameras.length=0,Ee=!0);for(let U=0;U<oe.length;U++){let rt=oe[U],ze=null;if(m!==null)ze=m.getViewport(rt);else{let de=h.getViewSubImage(f,rt);ze=de.viewport,U===0&&(e.setRenderTargetTextures(y,de.colorTexture,de.depthStencilTexture),e.setRenderTarget(y))}let Le=P[U];Le===void 0&&(Le=new Pt,Le.layers.enable(U),Le.viewport=new Je,P[U]=Le),Le.matrix.fromArray(rt.transform.matrix),Le.matrix.decompose(Le.position,Le.quaternion,Le.scale),Le.projectionMatrix.fromArray(rt.projectionMatrix),Le.projectionMatrixInverse.copy(Le.projectionMatrix).invert(),Le.viewport.set(ze.x,ze.y,ze.width,ze.height),U===0&&(D.matrix.copy(Le.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Ee===!0&&D.cameras.push(Le)}let ge=r.enabledFeatures;if(ge&&ge.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){h=i.getBinding();let U=h.getDepthInformation(oe[0]);U&&U.isValid&&U.texture&&p.init(U,r.renderState)}if(ge&&ge.includes("camera-access")&&x){e.state.unbindTexture(),h=i.getBinding();for(let U=0;U<oe.length;U++){let rt=oe[U].camera;if(rt){let ze=d[rt];ze||(ze=new Tn,d[rt]=ze);let Le=h.getCameraImage(rt);ze.sourceTexture=Le}}}}for(let oe=0;oe<S.length;oe++){let Ee=A[oe],ge=S[oe];Ee!==null&&ge!==void 0&&ge.update(Ee,Y,c||s)}ke&&ke(q,Y),Y.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Y}),g=null}let $e=new Gs;$e.setAnimationLoop(Oe),this.setAnimationLoop=function(q){ke=q},this.dispose=function(){}}};var Gr=new oi,sg=new je;function Dd(n,e){function t(p,d){p.matrixAutoUpdate===!0&&p.updateMatrix(),d.value.copy(p.matrix)}function i(p,d){d.color.getRGB(p.fogColor.value,Ls(n)),d.isFog?(p.fogNear.value=d.near,p.fogFar.value=d.far):d.isFogExp2&&(p.fogDensity.value=d.density)}function r(p,d,v,_,y){d.isMeshBasicMaterial||d.isMeshLambertMaterial?o(p,d):d.isMeshToonMaterial?(o(p,d),h(p,d)):d.isMeshPhongMaterial?(o(p,d),u(p,d)):d.isMeshStandardMaterial?(o(p,d),f(p,d),d.isMeshPhysicalMaterial&&m(p,d,y)):d.isMeshMatcapMaterial?(o(p,d),g(p,d)):d.isMeshDepthMaterial?o(p,d):d.isMeshDistanceMaterial?(o(p,d),x(p,d)):d.isMeshNormalMaterial?o(p,d):d.isLineBasicMaterial?(s(p,d),d.isLineDashedMaterial&&a(p,d)):d.isPointsMaterial?l(p,d,v,_):d.isSpriteMaterial?c(p,d):d.isShadowMaterial?(p.color.value.copy(d.color),p.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function o(p,d){p.opacity.value=d.opacity,d.color&&p.diffuse.value.copy(d.color),d.emissive&&p.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(p.map.value=d.map,t(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.bumpMap&&(p.bumpMap.value=d.bumpMap,t(d.bumpMap,p.bumpMapTransform),p.bumpScale.value=d.bumpScale,d.side===_t&&(p.bumpScale.value*=-1)),d.normalMap&&(p.normalMap.value=d.normalMap,t(d.normalMap,p.normalMapTransform),p.normalScale.value.copy(d.normalScale),d.side===_t&&p.normalScale.value.negate()),d.displacementMap&&(p.displacementMap.value=d.displacementMap,t(d.displacementMap,p.displacementMapTransform),p.displacementScale.value=d.displacementScale,p.displacementBias.value=d.displacementBias),d.emissiveMap&&(p.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,p.emissiveMapTransform)),d.specularMap&&(p.specularMap.value=d.specularMap,t(d.specularMap,p.specularMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest);let v=e.get(d),_=v.envMap,y=v.envMapRotation;_&&(p.envMap.value=_,Gr.copy(y),Gr.x*=-1,Gr.y*=-1,Gr.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Gr.y*=-1,Gr.z*=-1),p.envMapRotation.value.setFromMatrix4(sg.makeRotationFromEuler(Gr)),p.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=d.reflectivity,p.ior.value=d.ior,p.refractionRatio.value=d.refractionRatio),d.lightMap&&(p.lightMap.value=d.lightMap,p.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,p.lightMapTransform)),d.aoMap&&(p.aoMap.value=d.aoMap,p.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,p.aoMapTransform))}function s(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,d.map&&(p.map.value=d.map,t(d.map,p.mapTransform))}function a(p,d){p.dashSize.value=d.dashSize,p.totalSize.value=d.dashSize+d.gapSize,p.scale.value=d.scale}function l(p,d,v,_){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.size.value=d.size*v,p.scale.value=_*.5,d.map&&(p.map.value=d.map,t(d.map,p.uvTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function c(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.rotation.value=d.rotation,d.map&&(p.map.value=d.map,t(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function u(p,d){p.specular.value.copy(d.specular),p.shininess.value=Math.max(d.shininess,1e-4)}function h(p,d){d.gradientMap&&(p.gradientMap.value=d.gradientMap)}function f(p,d){p.metalness.value=d.metalness,d.metalnessMap&&(p.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,p.metalnessMapTransform)),p.roughness.value=d.roughness,d.roughnessMap&&(p.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,p.roughnessMapTransform)),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)}function m(p,d,v){p.ior.value=d.ior,d.sheen>0&&(p.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),p.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(p.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,p.sheenColorMapTransform)),d.sheenRoughnessMap&&(p.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,p.sheenRoughnessMapTransform))),d.clearcoat>0&&(p.clearcoat.value=d.clearcoat,p.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(p.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,p.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(p.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===_t&&p.clearcoatNormalScale.value.negate())),d.dispersion>0&&(p.dispersion.value=d.dispersion),d.iridescence>0&&(p.iridescence.value=d.iridescence,p.iridescenceIOR.value=d.iridescenceIOR,p.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(p.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,p.iridescenceMapTransform)),d.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),d.transmission>0&&(p.transmission.value=d.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),d.transmissionMap&&(p.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,p.transmissionMapTransform)),p.thickness.value=d.thickness,d.thicknessMap&&(p.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=d.attenuationDistance,p.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(p.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(p.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=d.specularIntensity,p.specularColor.value.copy(d.specularColor),d.specularColorMap&&(p.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,p.specularColorMapTransform)),d.specularIntensityMap&&(p.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,d){d.matcap&&(p.matcap.value=d.matcap)}function x(p,d){let v=e.get(d).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function Fd(n,e,t,i){let r={},o={},s=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,_){let y=_.program;i.uniformBlockBinding(v,y)}function c(v,_){let y=r[v.id];y===void 0&&(g(v),y=u(v),r[v.id]=y,v.addEventListener("dispose",p));let S=_.program;i.updateUBOMapping(v,S);let A=e.render.frame;o[v.id]!==A&&(f(v),o[v.id]=A)}function u(v){let _=h();v.__bindingPointIndex=_;let y=n.createBuffer(),S=v.__size,A=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,S,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,_,y),y}function h(){for(let v=0;v<a;v++)if(s.indexOf(v)===-1)return s.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){let _=r[v.id],y=v.uniforms,S=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let A=0,T=y.length;A<T;A++){let L=Array.isArray(y[A])?y[A]:[y[A]];for(let w=0,M=L.length;w<M;w++){let P=L[w];if(m(P,A,w,S)===!0){let D=P.__offset,F=Array.isArray(P.value)?P.value:[P.value],N=0;for(let O=0;O<F.length;O++){let k=F[O],X=x(k);typeof k=="number"||typeof k=="boolean"?(P.__data[0]=k,n.bufferSubData(n.UNIFORM_BUFFER,D+N,P.__data)):k.isMatrix3?(P.__data[0]=k.elements[0],P.__data[1]=k.elements[1],P.__data[2]=k.elements[2],P.__data[3]=0,P.__data[4]=k.elements[3],P.__data[5]=k.elements[4],P.__data[6]=k.elements[5],P.__data[7]=0,P.__data[8]=k.elements[6],P.__data[9]=k.elements[7],P.__data[10]=k.elements[8],P.__data[11]=0):(k.toArray(P.__data,N),N+=X.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,D,P.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(v,_,y,S){let A=v.value,T=_+"_"+y;if(S[T]===void 0)return typeof A=="number"||typeof A=="boolean"?S[T]=A:S[T]=A.clone(),!0;{let L=S[T];if(typeof A=="number"||typeof A=="boolean"){if(L!==A)return S[T]=A,!0}else if(L.equals(A)===!1)return L.copy(A),!0}return!1}function g(v){let _=v.uniforms,y=0,S=16;for(let T=0,L=_.length;T<L;T++){let w=Array.isArray(_[T])?_[T]:[_[T]];for(let M=0,P=w.length;M<P;M++){let D=w[M],F=Array.isArray(D.value)?D.value:[D.value];for(let N=0,O=F.length;N<O;N++){let k=F[N],X=x(k),G=y%S,J=G%X.boundary,Q=G+J;y+=J,Q!==0&&S-Q<X.storage&&(y+=S-Q),D.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=y,y+=X.storage}}}let A=y%S;return A>0&&(y+=S-A),v.__size=y,v.__cache={},this}function x(v){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=48,_.storage=48):v.isMatrix4?(_.boundary=64,_.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),_}function p(v){let _=v.target;_.removeEventListener("dispose",p);let y=s.indexOf(_.__bindingPointIndex);s.splice(y,1),n.deleteBuffer(r[_.id]),delete r[_.id],delete o[_.id]}function d(){for(let v in r)n.deleteBuffer(r[v]);s=[],r={},o={}}return{bind:l,update:c,dispose:d}}var Uo=class{constructor(e={}){let{canvas:t=Dc(),context:i=null,depth:r=!0,stencil:o=!1,alpha:s=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=s;let g=new Uint32Array(4),x=new Int32Array(4),p=null,d=null,v=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ti,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,S=!1;this._outputColorSpace=Jt;let A=0,T=0,L=null,w=-1,M=null,P=new Je,D=new Je,F=null,N=new Be(0),O=0,k=t.width,X=t.height,G=1,J=null,Q=null,ae=new Je(0,0,k,X),fe=new Je(0,0,k,X),ke=!1,Oe=new An,$e=!1,q=!1,Y=new je,oe=new C,Ee=new Je,ge={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ke=!1;function At(){return L===null?G:1}let U=i;function rt(E,z){return t.getContext(E,z)}try{let E={alpha:!0,depth:r,stencil:o,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",se,!1),t.addEventListener("webglcontextrestored",me,!1),t.addEventListener("webglcontextcreationerror",ee,!1),U===null){let z="webgl2";if(U=rt(z,E),U===null)throw rt(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let ze,Le,de,lt,ve,Ve,Nt,Tt,R,b,V,j,$,K,Ae,ne,Me,be,ie,ue,Fe,Se,ce,We;function I(){ze=new jf(U),ze.init(),Se=new Ud(U,ze),Le=new Bf(U,ze,e,Se),de=new Pd(U,ze),Le.reversedDepthBuffer&&f&&de.buffers.depth.setReversed(!0),lt=new $f(U),ve=new yd,Ve=new Ld(U,ze,de,ve,Le,Se,lt),Nt=new Gf(y),Tt=new Kf(y),R=new th(U),ce=new kf(U,R),b=new Zf(U,R,lt,ce),V=new ed(U,b,R,lt),ie=new Qf(U,Le,Ve),ne=new Of(ve),j=new _d(y,Nt,Tt,ze,Le,ce,ne),$=new Dd(y,ve),K=new Sd,Ae=new Ad(ze),be=new Nf(y,Nt,Tt,de,V,m,l),Me=new Cd(y,V,Le),We=new Fd(U,lt,Le,de),ue=new zf(U,ze,lt),Fe=new Jf(U,ze,lt),lt.programs=j.programs,y.capabilities=Le,y.extensions=ze,y.properties=ve,y.renderLists=K,y.shadowMap=Me,y.state=de,y.info=lt}I();let re=new Ks(y,U);this.xr=re,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let E=ze.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=ze.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(E){E!==void 0&&(G=E,this.setSize(k,X,!1))},this.getSize=function(E){return E.set(k,X)},this.setSize=function(E,z,H=!0){if(re.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=E,X=z,t.width=Math.floor(E*G),t.height=Math.floor(z*G),H===!0&&(t.style.width=E+"px",t.style.height=z+"px"),this.setViewport(0,0,E,z)},this.getDrawingBufferSize=function(E){return E.set(k*G,X*G).floor()},this.setDrawingBufferSize=function(E,z,H){k=E,X=z,G=H,t.width=Math.floor(E*H),t.height=Math.floor(z*H),this.setViewport(0,0,E,z)},this.getCurrentViewport=function(E){return E.copy(P)},this.getViewport=function(E){return E.copy(ae)},this.setViewport=function(E,z,H,W){E.isVector4?ae.set(E.x,E.y,E.z,E.w):ae.set(E,z,H,W),de.viewport(P.copy(ae).multiplyScalar(G).round())},this.getScissor=function(E){return E.copy(fe)},this.setScissor=function(E,z,H,W){E.isVector4?fe.set(E.x,E.y,E.z,E.w):fe.set(E,z,H,W),de.scissor(D.copy(fe).multiplyScalar(G).round())},this.getScissorTest=function(){return ke},this.setScissorTest=function(E){de.setScissorTest(ke=E)},this.setOpaqueSort=function(E){J=E},this.setTransparentSort=function(E){Q=E},this.getClearColor=function(E){return E.copy(be.getClearColor())},this.setClearColor=function(){be.setClearColor(...arguments)},this.getClearAlpha=function(){return be.getClearAlpha()},this.setClearAlpha=function(){be.setClearAlpha(...arguments)},this.clear=function(E=!0,z=!0,H=!0){let W=0;if(E){let B=!1;if(L!==null){let te=L.texture.format;B=te===Jr||te===Zr||te===ur}if(B){let te=L.texture.type,he=te===ft||te===Zt||te===Ki||te===ji||te===Yr||te===Kr,xe=be.getClearColor(),pe=be.getClearAlpha(),De=xe.r,Ie=xe.g,Re=xe.b;he?(g[0]=De,g[1]=Ie,g[2]=Re,g[3]=pe,U.clearBufferuiv(U.COLOR,0,g)):(x[0]=De,x[1]=Ie,x[2]=Re,x[3]=pe,U.clearBufferiv(U.COLOR,0,x))}else W|=U.COLOR_BUFFER_BIT}z&&(W|=U.DEPTH_BUFFER_BIT),H&&(W|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",se,!1),t.removeEventListener("webglcontextrestored",me,!1),t.removeEventListener("webglcontextcreationerror",ee,!1),be.dispose(),K.dispose(),Ae.dispose(),ve.dispose(),Nt.dispose(),Tt.dispose(),V.dispose(),ce.dispose(),We.dispose(),j.dispose(),re.dispose(),re.removeEventListener("sessionstart",ki),re.removeEventListener("sessionend",Nl),Rr.stop()};function se(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function me(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let E=lt.autoReset,z=Me.enabled,H=Me.autoUpdate,W=Me.needsUpdate,B=Me.type;I(),lt.autoReset=E,Me.enabled=z,Me.autoUpdate=H,Me.needsUpdate=W,Me.type=B}function ee(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Z(E){let z=E.target;z.removeEventListener("dispose",Z),_e(z)}function _e(E){Ge(E),ve.remove(E)}function Ge(E){let z=ve.get(E).programs;z!==void 0&&(z.forEach(function(H){j.releaseProgram(H)}),E.isShaderMaterial&&j.releaseShaderCache(E))}this.renderBufferDirect=function(E,z,H,W,B,te){z===null&&(z=ge);let he=B.isMesh&&B.matrixWorld.determinant()<0,xe=jp(E,z,H,W,B);de.setMaterial(W,he);let pe=H.index,De=1;if(W.wireframe===!0){if(pe=b.getWireframeAttribute(H),pe===void 0)return;De=2}let Ie=H.drawRange,Re=H.attributes.position,Ze=Ie.start*De,ct=(Ie.start+Ie.count)*De;te!==null&&(Ze=Math.max(Ze,te.start*De),ct=Math.min(ct,(te.start+te.count)*De)),pe!==null?(Ze=Math.max(Ze,0),ct=Math.min(ct,pe.count)):Re!=null&&(Ze=Math.max(Ze,0),ct=Math.min(ct,Re.count));let St=ct-Ze;if(St<0||St===1/0)return;ce.setup(B,W,xe,H,pe);let gt,ht=ue;if(pe!==null&&(gt=R.get(pe),ht=Fe,ht.setIndex(gt)),B.isMesh)W.wireframe===!0?(de.setLineWidth(W.wireframeLinewidth*At()),ht.setMode(U.LINES)):ht.setMode(U.TRIANGLES);else if(B.isLine){let Pe=W.linewidth;Pe===void 0&&(Pe=1),de.setLineWidth(Pe*At()),B.isLineSegments?ht.setMode(U.LINES):B.isLineLoop?ht.setMode(U.LINE_LOOP):ht.setMode(U.LINE_STRIP)}else B.isPoints?ht.setMode(U.POINTS):B.isSprite&&ht.setMode(U.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)dr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ht.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(ze.get("WEBGL_multi_draw"))ht.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let Pe=B._multiDrawStarts,vt=B._multiDrawCounts,it=B._multiDrawCount,ai=pe?R.get(pe).bytesPerElement:1,Xr=ve.get(W).currentProgram.getUniforms();for(let li=0;li<it;li++)Xr.setValue(U,"_gl_DrawID",li),ht.render(Pe[li]/ai,vt[li])}else if(B.isInstancedMesh)ht.renderInstances(Ze,St,B.count);else if(H.isInstancedBufferGeometry){let Pe=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,vt=Math.min(H.instanceCount,Pe);ht.renderInstances(Ze,St,vt)}else ht.render(Ze,St)};function pt(E,z,H){E.transparent===!0&&E.side===at&&E.forceSinglePass===!1?(E.side=_t,E.needsUpdate=!0,Xo(E,z,H),E.side=jt,E.needsUpdate=!0,Xo(E,z,H),E.side=at):Xo(E,z,H)}this.compile=function(E,z,H=null){H===null&&(H=E),d=Ae.get(H),d.init(z),_.push(d),H.traverseVisible(function(B){B.isLight&&B.layers.test(z.layers)&&(d.pushLight(B),B.castShadow&&d.pushShadow(B))}),E!==H&&E.traverseVisible(function(B){B.isLight&&B.layers.test(z.layers)&&(d.pushLight(B),B.castShadow&&d.pushShadow(B))}),d.setupLights();let W=new Set;return E.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let te=B.material;if(te)if(Array.isArray(te))for(let he=0;he<te.length;he++){let xe=te[he];pt(xe,H,B),W.add(xe)}else pt(te,H,B),W.add(te)}),d=_.pop(),W},this.compileAsync=function(E,z,H=null){let W=this.compile(E,z,H);return new Promise(B=>{function te(){if(W.forEach(function(he){ve.get(he).currentProgram.isReady()&&W.delete(he)}),W.size===0){B(E);return}setTimeout(te,10)}ze.get("KHR_parallel_shader_compile")!==null?te():setTimeout(te,10)})};let nt=null;function Wi(E){nt&&nt(E)}function ki(){Rr.stop()}function Nl(){Rr.start()}let Rr=new Gs;Rr.setAnimationLoop(Wi),typeof self<"u"&&Rr.setContext(self),this.setAnimationLoop=function(E){nt=E,re.setAnimationLoop(E),E===null?Rr.stop():Rr.start()},re.addEventListener("sessionstart",ki),re.addEventListener("sessionend",Nl),this.render=function(E,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),re.enabled===!0&&re.isPresenting===!0&&(re.cameraAutoUpdate===!0&&re.updateCamera(z),z=re.getCamera()),E.isScene===!0&&E.onBeforeRender(y,E,z,L),d=Ae.get(E,_.length),d.init(z),_.push(d),Y.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),Oe.setFromProjectionMatrix(Y,$t,z.reversedDepth),q=this.localClippingEnabled,$e=ne.init(this.clippingPlanes,q),p=K.get(E,v.length),p.init(),v.push(p),re.enabled===!0&&re.isPresenting===!0){let te=y.xr.getDepthSensingMesh();te!==null&&_a(te,z,-1/0,y.sortObjects)}_a(E,z,0,y.sortObjects),p.finish(),y.sortObjects===!0&&p.sort(J,Q),Ke=re.enabled===!1||re.isPresenting===!1||re.hasDepthSensing()===!1,Ke&&be.addToRenderList(p,E),this.info.render.frame++,$e===!0&&ne.beginShadows();let H=d.state.shadowsArray;Me.render(H,E,z),$e===!0&&ne.endShadows(),this.info.autoReset===!0&&this.info.reset();let W=p.opaque,B=p.transmissive;if(d.setupLights(),z.isArrayCamera){let te=z.cameras;if(B.length>0)for(let he=0,xe=te.length;he<xe;he++){let pe=te[he];zl(W,B,E,pe)}Ke&&be.render(E);for(let he=0,xe=te.length;he<xe;he++){let pe=te[he];kl(p,E,pe,pe.viewport)}}else B.length>0&&zl(W,B,E,z),Ke&&be.render(E),kl(p,E,z);L!==null&&T===0&&(Ve.updateMultisampleRenderTarget(L),Ve.updateRenderTargetMipmap(L)),E.isScene===!0&&E.onAfterRender(y,E,z),ce.resetDefaultState(),w=-1,M=null,_.pop(),_.length>0?(d=_[_.length-1],$e===!0&&ne.setGlobalState(y.clippingPlanes,d.state.camera)):d=null,v.pop(),v.length>0?p=v[v.length-1]:p=null};function _a(E,z,H,W){if(E.visible===!1)return;if(E.layers.test(z.layers)){if(E.isGroup)H=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(z);else if(E.isLight)d.pushLight(E),E.castShadow&&d.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||Oe.intersectsSprite(E)){W&&Ee.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Y);let he=V.update(E),xe=E.material;xe.visible&&p.push(E,he,xe,H,Ee.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||Oe.intersectsObject(E))){let he=V.update(E),xe=E.material;if(W&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ee.copy(E.boundingSphere.center)):(he.boundingSphere===null&&he.computeBoundingSphere(),Ee.copy(he.boundingSphere.center)),Ee.applyMatrix4(E.matrixWorld).applyMatrix4(Y)),Array.isArray(xe)){let pe=he.groups;for(let De=0,Ie=pe.length;De<Ie;De++){let Re=pe[De],Ze=xe[Re.materialIndex];Ze&&Ze.visible&&p.push(E,he,Ze,H,Ee.z,Re)}}else xe.visible&&p.push(E,he,xe,H,Ee.z,null)}}let te=E.children;for(let he=0,xe=te.length;he<xe;he++)_a(te[he],z,H,W)}function kl(E,z,H,W){let B=E.opaque,te=E.transmissive,he=E.transparent;d.setupLightsView(H),$e===!0&&ne.setGlobalState(y.clippingPlanes,H),W&&de.viewport(P.copy(W)),B.length>0&&Wo(B,z,H),te.length>0&&Wo(te,z,H),he.length>0&&Wo(he,z,H),de.buffers.depth.setTest(!0),de.buffers.depth.setMask(!0),de.buffers.color.setMask(!0),de.setPolygonOffset(!1)}function zl(E,z,H,W){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[W.id]===void 0&&(d.state.transmissionRenderTarget[W.id]=new Rt(1,1,{generateMipmaps:!0,type:ze.has("EXT_color_buffer_half_float")||ze.has("EXT_color_buffer_float")?Bi:ft,minFilter:Ut,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:qe.workingColorSpace}));let te=d.state.transmissionRenderTarget[W.id],he=W.viewport||P;te.setSize(he.z*y.transmissionResolutionScale,he.w*y.transmissionResolutionScale);let xe=y.getRenderTarget(),pe=y.getActiveCubeFace(),De=y.getActiveMipmapLevel();y.setRenderTarget(te),y.getClearColor(N),O=y.getClearAlpha(),O<1&&y.setClearColor(16777215,.5),y.clear(),Ke&&be.render(H);let Ie=y.toneMapping;y.toneMapping=ti;let Re=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),d.setupLightsView(W),$e===!0&&ne.setGlobalState(y.clippingPlanes,W),Wo(E,H,W),Ve.updateMultisampleRenderTarget(te),Ve.updateRenderTargetMipmap(te),ze.has("WEBGL_multisampled_render_to_texture")===!1){let Ze=!1;for(let ct=0,St=z.length;ct<St;ct++){let gt=z[ct],ht=gt.object,Pe=gt.geometry,vt=gt.material,it=gt.group;if(vt.side===at&&ht.layers.test(W.layers)){let ai=vt.side;vt.side=_t,vt.needsUpdate=!0,Bl(ht,H,W,Pe,vt,it),vt.side=ai,vt.needsUpdate=!0,Ze=!0}}Ze===!0&&(Ve.updateMultisampleRenderTarget(te),Ve.updateRenderTargetMipmap(te))}y.setRenderTarget(xe,pe,De),y.setClearColor(N,O),Re!==void 0&&(W.viewport=Re),y.toneMapping=Ie}function Wo(E,z,H){let W=z.isScene===!0?z.overrideMaterial:null;for(let B=0,te=E.length;B<te;B++){let he=E[B],xe=he.object,pe=he.geometry,De=he.group,Ie=he.material;Ie.allowOverride===!0&&W!==null&&(Ie=W),xe.layers.test(H.layers)&&Bl(xe,z,H,pe,Ie,De)}}function Bl(E,z,H,W,B,te){E.onBeforeRender(y,z,H,W,B,te),E.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),B.onBeforeRender(y,z,H,W,E,te),B.transparent===!0&&B.side===at&&B.forceSinglePass===!1?(B.side=_t,B.needsUpdate=!0,y.renderBufferDirect(H,z,W,B,E,te),B.side=jt,B.needsUpdate=!0,y.renderBufferDirect(H,z,W,B,E,te),B.side=at):y.renderBufferDirect(H,z,W,B,E,te),E.onAfterRender(y,z,H,W,B,te)}function Xo(E,z,H){z.isScene!==!0&&(z=ge);let W=ve.get(E),B=d.state.lights,te=d.state.shadowsArray,he=B.state.version,xe=j.getParameters(E,B.state,te,z,H),pe=j.getProgramCacheKey(xe),De=W.programs;W.environment=E.isMeshStandardMaterial?z.environment:null,W.fog=z.fog,W.envMap=(E.isMeshStandardMaterial?Tt:Nt).get(E.envMap||W.environment),W.envMapRotation=W.environment!==null&&E.envMap===null?z.environmentRotation:E.envMapRotation,De===void 0&&(E.addEventListener("dispose",Z),De=new Map,W.programs=De);let Ie=De.get(pe);if(Ie!==void 0){if(W.currentProgram===Ie&&W.lightsStateVersion===he)return Gl(E,xe),Ie}else xe.uniforms=j.getUniforms(E),E.onBeforeCompile(xe,y),Ie=j.acquireProgram(xe,pe),De.set(pe,Ie),W.uniforms=xe.uniforms;let Re=W.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Re.clippingPlanes=ne.uniform),Gl(E,xe),W.needsLights=Jp(E),W.lightsStateVersion=he,W.needsLights&&(Re.ambientLightColor.value=B.state.ambient,Re.lightProbe.value=B.state.probe,Re.directionalLights.value=B.state.directional,Re.directionalLightShadows.value=B.state.directionalShadow,Re.spotLights.value=B.state.spot,Re.spotLightShadows.value=B.state.spotShadow,Re.rectAreaLights.value=B.state.rectArea,Re.ltc_1.value=B.state.rectAreaLTC1,Re.ltc_2.value=B.state.rectAreaLTC2,Re.pointLights.value=B.state.point,Re.pointLightShadows.value=B.state.pointShadow,Re.hemisphereLights.value=B.state.hemi,Re.directionalShadowMap.value=B.state.directionalShadowMap,Re.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Re.spotShadowMap.value=B.state.spotShadowMap,Re.spotLightMatrix.value=B.state.spotLightMatrix,Re.spotLightMap.value=B.state.spotLightMap,Re.pointShadowMap.value=B.state.pointShadowMap,Re.pointShadowMatrix.value=B.state.pointShadowMatrix),W.currentProgram=Ie,W.uniformsList=null,Ie}function Ol(E){if(E.uniformsList===null){let z=E.currentProgram.getUniforms();E.uniformsList=wr.seqWithValue(z.seq,E.uniforms)}return E.uniformsList}function Gl(E,z){let H=ve.get(E);H.outputColorSpace=z.outputColorSpace,H.batching=z.batching,H.batchingColor=z.batchingColor,H.instancing=z.instancing,H.instancingColor=z.instancingColor,H.instancingMorph=z.instancingMorph,H.skinning=z.skinning,H.morphTargets=z.morphTargets,H.morphNormals=z.morphNormals,H.morphColors=z.morphColors,H.morphTargetsCount=z.morphTargetsCount,H.numClippingPlanes=z.numClippingPlanes,H.numIntersection=z.numClipIntersection,H.vertexAlphas=z.vertexAlphas,H.vertexTangents=z.vertexTangents,H.toneMapping=z.toneMapping}function jp(E,z,H,W,B){z.isScene!==!0&&(z=ge),Ve.resetTextureUnits();let te=z.fog,he=W.isMeshStandardMaterial?z.environment:null,xe=L===null?y.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:ii,pe=(W.isMeshStandardMaterial?Tt:Nt).get(W.envMap||he),De=W.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Ie=!!H.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Re=!!H.morphAttributes.position,Ze=!!H.morphAttributes.normal,ct=!!H.morphAttributes.color,St=ti;W.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(St=y.toneMapping);let gt=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,ht=gt!==void 0?gt.length:0,Pe=ve.get(W),vt=d.state.lights;if($e===!0&&(q===!0||E!==M)){let Kt=E===M&&W.id===w;ne.setState(W,E,Kt)}let it=!1;W.version===Pe.__version?(Pe.needsLights&&Pe.lightsStateVersion!==vt.state.version||Pe.outputColorSpace!==xe||B.isBatchedMesh&&Pe.batching===!1||!B.isBatchedMesh&&Pe.batching===!0||B.isBatchedMesh&&Pe.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Pe.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Pe.instancing===!1||!B.isInstancedMesh&&Pe.instancing===!0||B.isSkinnedMesh&&Pe.skinning===!1||!B.isSkinnedMesh&&Pe.skinning===!0||B.isInstancedMesh&&Pe.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Pe.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Pe.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Pe.instancingMorph===!1&&B.morphTexture!==null||Pe.envMap!==pe||W.fog===!0&&Pe.fog!==te||Pe.numClippingPlanes!==void 0&&(Pe.numClippingPlanes!==ne.numPlanes||Pe.numIntersection!==ne.numIntersection)||Pe.vertexAlphas!==De||Pe.vertexTangents!==Ie||Pe.morphTargets!==Re||Pe.morphNormals!==Ze||Pe.morphColors!==ct||Pe.toneMapping!==St||Pe.morphTargetsCount!==ht)&&(it=!0):(it=!0,Pe.__version=W.version);let ai=Pe.currentProgram;it===!0&&(ai=Xo(W,z,B));let Xr=!1,li=!1,On=!1,xt=ai.getUniforms(),di=Pe.uniforms;if(de.useProgram(ai.program)&&(Xr=!0,li=!0,On=!0),W.id!==w&&(w=W.id,li=!0),Xr||M!==E){de.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),xt.setValue(U,"projectionMatrix",E.projectionMatrix),xt.setValue(U,"viewMatrix",E.matrixWorldInverse);let ei=xt.map.cameraPosition;ei!==void 0&&ei.setValue(U,oe.setFromMatrixPosition(E.matrixWorld)),Le.logarithmicDepthBuffer&&xt.setValue(U,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&xt.setValue(U,"isOrthographic",E.isOrthographicCamera===!0),M!==E&&(M=E,li=!0,On=!0)}if(B.isSkinnedMesh){xt.setOptional(U,B,"bindMatrix"),xt.setOptional(U,B,"bindMatrixInverse");let Kt=B.skeleton;Kt&&(Kt.boneTexture===null&&Kt.computeBoneTexture(),xt.setValue(U,"boneTexture",Kt.boneTexture,Ve))}B.isBatchedMesh&&(xt.setOptional(U,B,"batchingTexture"),xt.setValue(U,"batchingTexture",B._matricesTexture,Ve),xt.setOptional(U,B,"batchingIdTexture"),xt.setValue(U,"batchingIdTexture",B._indirectTexture,Ve),xt.setOptional(U,B,"batchingColorTexture"),B._colorsTexture!==null&&xt.setValue(U,"batchingColorTexture",B._colorsTexture,Ve));let pi=H.morphAttributes;if((pi.position!==void 0||pi.normal!==void 0||pi.color!==void 0)&&ie.update(B,H,ai),(li||Pe.receiveShadow!==B.receiveShadow)&&(Pe.receiveShadow=B.receiveShadow,xt.setValue(U,"receiveShadow",B.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(di.envMap.value=pe,di.flipEnvMap.value=pe.isCubeTexture&&pe.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&z.environment!==null&&(di.envMapIntensity.value=z.environmentIntensity),li&&(xt.setValue(U,"toneMappingExposure",y.toneMappingExposure),Pe.needsLights&&Zp(di,On),te&&W.fog===!0&&$.refreshFogUniforms(di,te),$.refreshMaterialUniforms(di,W,G,X,d.state.transmissionRenderTarget[E.id]),wr.upload(U,Ol(Pe),di,Ve)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(wr.upload(U,Ol(Pe),di,Ve),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&xt.setValue(U,"center",B.center),xt.setValue(U,"modelViewMatrix",B.modelViewMatrix),xt.setValue(U,"normalMatrix",B.normalMatrix),xt.setValue(U,"modelMatrix",B.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){let Kt=W.uniformsGroups;for(let ei=0,ya=Kt.length;ei<ya;ei++){let Cr=Kt[ei];We.update(Cr,ai),We.bind(Cr,ai)}}return ai}function Zp(E,z){E.ambientLightColor.needsUpdate=z,E.lightProbe.needsUpdate=z,E.directionalLights.needsUpdate=z,E.directionalLightShadows.needsUpdate=z,E.pointLights.needsUpdate=z,E.pointLightShadows.needsUpdate=z,E.spotLights.needsUpdate=z,E.spotLightShadows.needsUpdate=z,E.rectAreaLights.needsUpdate=z,E.hemisphereLights.needsUpdate=z}function Jp(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(E,z,H){let W=ve.get(E);W.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),ve.get(E.texture).__webglTexture=z,ve.get(E.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:H,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,z){let H=ve.get(E);H.__webglFramebuffer=z,H.__useDefaultFramebuffer=z===void 0};let $p=U.createFramebuffer();this.setRenderTarget=function(E,z=0,H=0){L=E,A=z,T=H;let W=!0,B=null,te=!1,he=!1;if(E){let pe=ve.get(E);if(pe.__useDefaultFramebuffer!==void 0)de.bindFramebuffer(U.FRAMEBUFFER,null),W=!1;else if(pe.__webglFramebuffer===void 0)Ve.setupRenderTarget(E);else if(pe.__hasExternalTextures)Ve.rebindTextures(E,ve.get(E.texture).__webglTexture,ve.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Re=E.depthTexture;if(pe.__boundDepthTexture!==Re){if(Re!==null&&ve.has(Re)&&(E.width!==Re.image.width||E.height!==Re.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ve.setupDepthRenderbuffer(E)}}let De=E.texture;(De.isData3DTexture||De.isDataArrayTexture||De.isCompressedArrayTexture)&&(he=!0);let Ie=ve.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ie[z])?B=Ie[z][H]:B=Ie[z],te=!0):E.samples>0&&Ve.useMultisampledRTT(E)===!1?B=ve.get(E).__webglMultisampledFramebuffer:Array.isArray(Ie)?B=Ie[H]:B=Ie,P.copy(E.viewport),D.copy(E.scissor),F=E.scissorTest}else P.copy(ae).multiplyScalar(G).floor(),D.copy(fe).multiplyScalar(G).floor(),F=ke;if(H!==0&&(B=$p),de.bindFramebuffer(U.FRAMEBUFFER,B)&&W&&de.drawBuffers(E,B),de.viewport(P),de.scissor(D),de.setScissorTest(F),te){let pe=ve.get(E.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+z,pe.__webglTexture,H)}else if(he){let pe=z;for(let De=0;De<E.textures.length;De++){let Ie=ve.get(E.textures[De]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+De,Ie.__webglTexture,H,pe)}}else if(E!==null&&H!==0){let pe=ve.get(E.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,pe.__webglTexture,H)}w=-1},this.readRenderTargetPixels=function(E,z,H,W,B,te,he,xe=0){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let pe=ve.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&he!==void 0&&(pe=pe[he]),pe){de.bindFramebuffer(U.FRAMEBUFFER,pe);try{let De=E.textures[xe],Ie=De.format,Re=De.type;if(!Le.textureFormatReadable(Ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Le.textureTypeReadable(Re)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=E.width-W&&H>=0&&H<=E.height-B&&(E.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+xe),U.readPixels(z,H,W,B,Se.convert(Ie),Se.convert(Re),te))}finally{let De=L!==null?ve.get(L).__webglFramebuffer:null;de.bindFramebuffer(U.FRAMEBUFFER,De)}}},this.readRenderTargetPixelsAsync=async function(E,z,H,W,B,te,he,xe=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let pe=ve.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&he!==void 0&&(pe=pe[he]),pe)if(z>=0&&z<=E.width-W&&H>=0&&H<=E.height-B){de.bindFramebuffer(U.FRAMEBUFFER,pe);let De=E.textures[xe],Ie=De.format,Re=De.type;if(!Le.textureFormatReadable(Ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Le.textureTypeReadable(Re))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ze=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Ze),U.bufferData(U.PIXEL_PACK_BUFFER,te.byteLength,U.STREAM_READ),E.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+xe),U.readPixels(z,H,W,B,Se.convert(Ie),Se.convert(Re),0);let ct=L!==null?ve.get(L).__webglFramebuffer:null;de.bindFramebuffer(U.FRAMEBUFFER,ct);let St=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Fc(U,St,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Ze),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,te),U.deleteBuffer(Ze),U.deleteSync(St),te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,z=null,H=0){let W=Math.pow(2,-H),B=Math.floor(E.image.width*W),te=Math.floor(E.image.height*W),he=z!==null?z.x:0,xe=z!==null?z.y:0;Ve.setTexture2D(E,0),U.copyTexSubImage2D(U.TEXTURE_2D,H,0,0,he,xe,B,te),de.unbindTexture()};let Qp=U.createFramebuffer(),em=U.createFramebuffer();this.copyTextureToTexture=function(E,z,H=null,W=null,B=0,te=null){te===null&&(B!==0?(dr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),te=B,B=0):te=0);let he,xe,pe,De,Ie,Re,Ze,ct,St,gt=E.isCompressedTexture?E.mipmaps[te]:E.image;if(H!==null)he=H.max.x-H.min.x,xe=H.max.y-H.min.y,pe=H.isBox3?H.max.z-H.min.z:1,De=H.min.x,Ie=H.min.y,Re=H.isBox3?H.min.z:0;else{let pi=Math.pow(2,-B);he=Math.floor(gt.width*pi),xe=Math.floor(gt.height*pi),E.isDataArrayTexture?pe=gt.depth:E.isData3DTexture?pe=Math.floor(gt.depth*pi):pe=1,De=0,Ie=0,Re=0}W!==null?(Ze=W.x,ct=W.y,St=W.z):(Ze=0,ct=0,St=0);let ht=Se.convert(z.format),Pe=Se.convert(z.type),vt;z.isData3DTexture?(Ve.setTexture3D(z,0),vt=U.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(Ve.setTexture2DArray(z,0),vt=U.TEXTURE_2D_ARRAY):(Ve.setTexture2D(z,0),vt=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,z.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,z.unpackAlignment);let it=U.getParameter(U.UNPACK_ROW_LENGTH),ai=U.getParameter(U.UNPACK_IMAGE_HEIGHT),Xr=U.getParameter(U.UNPACK_SKIP_PIXELS),li=U.getParameter(U.UNPACK_SKIP_ROWS),On=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,gt.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,gt.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,De),U.pixelStorei(U.UNPACK_SKIP_ROWS,Ie),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Re);let xt=E.isDataArrayTexture||E.isData3DTexture,di=z.isDataArrayTexture||z.isData3DTexture;if(E.isDepthTexture){let pi=ve.get(E),Kt=ve.get(z),ei=ve.get(pi.__renderTarget),ya=ve.get(Kt.__renderTarget);de.bindFramebuffer(U.READ_FRAMEBUFFER,ei.__webglFramebuffer),de.bindFramebuffer(U.DRAW_FRAMEBUFFER,ya.__webglFramebuffer);for(let Cr=0;Cr<pe;Cr++)xt&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ve.get(E).__webglTexture,B,Re+Cr),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ve.get(z).__webglTexture,te,St+Cr)),U.blitFramebuffer(De,Ie,he,xe,Ze,ct,he,xe,U.DEPTH_BUFFER_BIT,U.NEAREST);de.bindFramebuffer(U.READ_FRAMEBUFFER,null),de.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(B!==0||E.isRenderTargetTexture||ve.has(E)){let pi=ve.get(E),Kt=ve.get(z);de.bindFramebuffer(U.READ_FRAMEBUFFER,Qp),de.bindFramebuffer(U.DRAW_FRAMEBUFFER,em);for(let ei=0;ei<pe;ei++)xt?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,pi.__webglTexture,B,Re+ei):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,pi.__webglTexture,B),di?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Kt.__webglTexture,te,St+ei):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Kt.__webglTexture,te),B!==0?U.blitFramebuffer(De,Ie,he,xe,Ze,ct,he,xe,U.COLOR_BUFFER_BIT,U.NEAREST):di?U.copyTexSubImage3D(vt,te,Ze,ct,St+ei,De,Ie,he,xe):U.copyTexSubImage2D(vt,te,Ze,ct,De,Ie,he,xe);de.bindFramebuffer(U.READ_FRAMEBUFFER,null),de.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else di?E.isDataTexture||E.isData3DTexture?U.texSubImage3D(vt,te,Ze,ct,St,he,xe,pe,ht,Pe,gt.data):z.isCompressedArrayTexture?U.compressedTexSubImage3D(vt,te,Ze,ct,St,he,xe,pe,ht,gt.data):U.texSubImage3D(vt,te,Ze,ct,St,he,xe,pe,ht,Pe,gt):E.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,te,Ze,ct,he,xe,ht,Pe,gt.data):E.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,te,Ze,ct,gt.width,gt.height,ht,gt.data):U.texSubImage2D(U.TEXTURE_2D,te,Ze,ct,he,xe,ht,Pe,gt);U.pixelStorei(U.UNPACK_ROW_LENGTH,it),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ai),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Xr),U.pixelStorei(U.UNPACK_SKIP_ROWS,li),U.pixelStorei(U.UNPACK_SKIP_IMAGES,On),te===0&&z.generateMipmaps&&U.generateMipmap(vt),de.unbindTexture()},this.initRenderTarget=function(E){ve.get(E).__webglFramebuffer===void 0&&Ve.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Ve.setTextureCube(E,0):E.isData3DTexture?Ve.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Ve.setTexture2DArray(E,0):Ve.setTexture2D(E,0),de.unbindTexture()},this.resetState=function(){A=0,T=0,L=null,de.reset(),ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $t}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=qe._getDrawingBufferColorSpace(e),t.unpackColorSpace=qe._getUnpackColorSpace()}};var Id=(n,e)=>Math.round(Math.sqrt(n*e)/72),Nd=n=>n==="sculptures",cl={x:-210,z:-120,distance:1150,heading:-28,tilt:56};or();var Ar=4,Un=Math.ceil((wt-Te)/Ar),hl=Math.ceil((It-Ce)/Ar),Do=Math.PI/180,Bd=[66,58,50,42],js=class{tops=null;world;trees;constructor(e,t){this.world=e,this.trees=t}grid(){if(this.tops)return this.tops;let e=new Float32Array(Un*hl).fill(-1e4),t=this.trees();for(let i=0;i<t.length;i+=8){let r=t[i+4]*.42,o=t[i+1]+t[i+3];for(let s=Math.floor((t[i+2]-r-Ce)/Ar);s<=(t[i+2]+r-Ce)/Ar;s++)for(let a=Math.floor((t[i]-r-Te)/Ar);a<=(t[i]+r-Te)/Ar;a++)a>=0&&s>=0&&a<Un&&s<hl&&(e[s*Un+a]=Math.max(e[s*Un+a],o))}return this.tops=e}best(e,t,i,r){let o=this.grid(),{x:s,z:a,radius:l}=e,c=e.low,u=Math.max(3,e.high-e.low),h=e.front===null?Array.from({length:24},(g,x)=>x*15):[-40,-30,-22,-14,0,14,22,30,40].map(g=>e.front+g),f={heading:i,tilt:58},m=-1e9;for(let g of h){let x=-Math.sin(g*Do),p=Math.cos(g*Do),d=Math.abs((g-i+540)%360-180),v=e.front===null?-.22*(d/180):-.16*(Math.abs(Math.abs(g-e.front)-22)/22),_=Math.max(-.4,x*r.x+p*r.z)*.14;for(let y of Bd){let S=s+x*t*Math.sin(y*Do),A=a+p*t*Math.sin(y*Do),T=c+u*.3+t*Math.cos(y*Do),L=0,w=0;for(let P of[-.7,-.35,0,.35,.7])for(let D of[.2,.55,.9]){let F=s+x*l*.45+p*P*l*.8,N=a+p*l*.45-x*P*l*.8,O=c+u*D,k=Math.hypot(S-F,T-O,A-N),X=!0;for(let G=5;G<k-1&&X;G+=4){let J=G/k,Q=F+(S-F)*J,ae=O+(T-O)*J,fe=N+(A-N)*J,ke=Math.floor((Q-Te)/Ar),Oe=Math.floor((fe-Ce)/Ar);(ke>=0&&Oe>=0&&ke<Un&&Oe<hl&&o[Oe*Un+ke]>ae||(!e.inside||Math.hypot(Q-s,fe-a)>l*1.02)&&this.world.topAt(Q,fe)>ae)&&(X=!1)}w++,X&&L++}let M=L/w+v+_-Bd.indexOf(y)*.035;M>m&&([m,f]=[M,{heading:(g%360+360)%360,tilt:y}])}}return f}};or();var zt=Math.PI/180,st=(n,e,t)=>Math.max(e,Math.min(t,n)),si=(n,e)=>((e-n)%360+540)%360-180,Zs=n=>n<.5?4*n*n*n:1-(-2*n+2)**3/2,Od=1.7,Fo=14,Io=2900,Js=24,Vd=80,Gd=.6,$s=class{camera=new Pt(38,1,1,14e3);look;mode="fly";walk={x:0,z:0,heading:0,pitch:0};moving=!1;goal=null;walks=null;stood=null;going=null;turned=!0;aside={x:0,z:0};free=!1;held=null;clock=0;strode=0;last={x:0,z:0};tried={x:1e9,z:0,gaze:0};about={x:0,z:0,gaze:0};slid=null;bend=0;settling=null;world;host;on;cover={top:0,right:0,bottom:0,left:0};shift={x:0,y:0};move=null;blend=null;pointers=new Map;grab=null;twist=null;drift={x:0,z:0};spin={heading:0,tilt:0};zoomTo=null;sweep=null;left={heading:0,tilt:0};pinch=null;lastTap={t:0,x:0,y:0};keys=new Set;pressed=new Map;right=!1;spent=!1;apart=0;pinched=0;landed=null;asked=0;leaning=0;sticks=null;wantTilt=0;lookSpeed={heading:0,pitch:0};off=[];reduced;constructor(e,t,i,r,o){this.host=e,this.world=t,this.look={...i},this.wantTilt=i.tilt,this.reduced=r,this.on=o,this.listen()}maxTilt(e){return e>1400?58:e>160?58+28*Math.log(1400/e)/Math.log(1400/160):86}settleLook(){let e=this.look;e.distance=st(e.distance,Fo,Io),[e.x,e.z]=this.world.nearCampus(e.x,e.z,110),e.tilt=st(Math.min(this.wantTilt,this.maxTilt(e.distance)),0,86),e.heading=(e.heading%360+360)%360}flyPose(e){let t=e.heading*zt,i=e.tilt*zt,r=this.world.groundAt(e.x,e.z),o=new C(e.x-Math.sin(t)*Math.sin(i)*e.distance,r+Math.cos(i)*e.distance+1.2,e.z+Math.cos(t)*Math.sin(i)*e.distance),s=0;for(let[u,h]of[[0,0],[5,0],[-5,0],[0,5],[0,-5]])s=Math.max(s,this.world.topAt(o.x+u,o.z+h));let a=Math.max(0,s+3.2-o.y);o.y+=a;let l=Math.hypot(e.x-o.x,e.z-o.z),c=a>0?-Math.atan2(o.y-r-1.2,Math.max(l,.01))/zt:e.tilt-90;return{eye:o,heading:e.heading,pitch:c}}walkPose(){let e=this.walk;return{eye:new C(e.x,(this.settling??this.floor())+Od,e.z),heading:e.heading,pitch:e.pitch}}floor(){let e=this.walk,t=this.world.groundAt(e.x,e.z),i=this.foot();return i&&i.y<t-Gd?i.y:i?.raised&&i.y>t-.5&&i.y<t+9?Math.max(t,i.y):t}foot(){let e=this.walk,t=this.stood;return this.walks?t&&Math.hypot(t.x+this.aside.x-e.x,t.z+this.aside.z-e.z)<.05?t:(this.arrive(),this.stood=this.walks.near(e.x,e.z,6)):null}arrive(){this.free=!1,this.aside={x:0,z:0},this.going=this.held=this.slid=null,this.last={x:0,z:0},this.tried={x:1e9,z:0,gaze:0},this.about={x:1e9,z:0,gaze:0}}put(e,t=null,i=!1){let r=t||!this.walks?e:this.walks.spot(e.edge,e.along);this.stood={...r,y:e.y},this.aside=t??{x:e.x-r.x,z:e.z-r.z},this.free=i,this.walk.x=r.x+this.aside.x,this.walk.z=r.z+this.aside.z}pose(){return this.blend??(this.mode==="walk"?this.walkPose():this.flyPose(this.look))}apply(){let e=this.pose(),t=e.heading*zt,i=e.pitch*zt,r=this.camera,o=this.host.clientWidth||1,s=this.host.clientHeight||1;r.position.copy(e.eye),r.up.set(0,1,0),e.pitch<-89.5&&r.up.set(Math.sin(t),0,-Math.cos(t)),r.lookAt(e.eye.x+Math.sin(t)*Math.cos(i),e.eye.y+Math.sin(i),e.eye.z-Math.cos(t)*Math.cos(i));let a=Math.max(2,e.eye.y-this.world.groundAt(e.eye.x,e.eye.z));r.near=st(a*.12,.12,12),r.far=14e3,r.fov=this.mode==="walk"&&!this.blend?58:this.blend?r.fov:38,r.aspect=o/s,r.updateProjectionMatrix(),r.projectionMatrix.elements[8]=-this.shift.x,r.projectionMatrix.elements[9]=-this.shift.y,r.projectionMatrixInverse.copy(r.projectionMatrix).invert(),r.updateMatrixWorld(!0)}setCover(e){this.cover=e,this.moving=!0}coverShift(){let e=this.host.clientWidth||1,t=this.host.clientHeight||1,i=this.cover;return{x:st((i.left-i.right)/e,-.6,.6),y:st((i.bottom-i.top)/t,-.6,.6)}}room(e){let t=this.host.clientWidth||1,i=this.host.clientHeight||1,r=this.cover,o=this.coverShift(),s=t*(.5+o.x/2),a=i*(.5-o.y/2),l=2*Math.tan(19*zt)/i,c=r.top,u=r.bottom;for(let[f,m,g,x]of t<900?r.boxes??[]:[])g-f>90&&x-m<80&&(m<i*.3?c=Math.max(c,x-8):x<i&&(u=Math.max(u,i-m-8)));let h=f=>Math.max(30,f-e)*l;return{left:h(s-r.left),right:h(t-r.right-s),up:h(a-c),down:h(i-u-a)}}ray(e,t){let i=this.host.getBoundingClientRect(),r=new C((e-i.left)/i.width*2-1,1-(t-i.top)/i.height*2,.5).applyMatrix4(this.camera.projectionMatrixInverse).applyMatrix4(this.camera.matrixWorld);return{from:this.camera.position.clone(),dir:r.sub(this.camera.position).normalize()}}groundUnder(e,t){let{from:i,dir:r}=this.ray(e,t);return this.world.hit(i,r)}thingUnder(e,t){let{from:i,dir:r}=this.ray(e,t),o=this.world.touch(i,r);return o&&i.y-o.y>this.look.distance*.12?o:this.world.hit(i,r)}stop(e="interrupted"){let t=this.move;this.move=null,this.goal=null,this.zoomTo=null,this.drift.x=this.drift.z=0,this.spin.heading=this.spin.tilt=0,this.left.heading=this.left.tilt=0,this.lookSpeed.heading=this.lookSpeed.pitch=0,this.bend=0,this.blend&&e==="interrupted"&&(this.blend=null),t?.end(e)}start(e,t){return this.stop(),this.moving=!0,new Promise(i=>{this.move={at:t,seconds:e,began:performance.now(),end:i}})}flyTo(e,t={}){let i={...this.look},r={...i,...e};if(r.distance=st(r.distance,Fo,Io),r.tilt=st(r.tilt,0,this.maxTilt(r.distance)),t.cut||this.reduced)return this.stop(),this.look=r,this.wantTilt=r.tilt,this.settleLook(),this.moving=!0,Promise.resolve("done");let o=Math.hypot(r.x-i.x,r.z-i.z),s=si(i.heading,r.heading),a=Math.log(r.distance/i.distance),l=Math.max(0,Math.log((o*1.05+1)/Math.max(i.distance,r.distance)))*.9,c=t.seconds??st(.75+o/850+Math.abs(a)*.32+Math.abs(s)/260,.7,3.4),u=this.start(c,h=>{let f=Zs(h),m=Math.sin(Math.PI*f)**2*l,g=this.look;g.distance=Math.exp(Math.log(i.distance)+a*f+m),g.x=i.x+(r.x-i.x)*f,g.z=i.z+(r.z-i.z)*f,g.heading=i.heading+s*f,this.wantTilt=i.tilt+(r.tilt-i.tilt)*f-m*9,this.settleLook(),h>=1&&(this.wantTilt=r.tilt)});return this.goal={eye:this.flyPose(r).eye,at:new C(r.x,this.world.groundAt(r.x,r.z),r.z)},u}setMode(e,t,i={},r=190){let o=this.pose();if(e!==this.mode&&(this.spent=this.pointers.size>0,this.zoomTo=this.pinch=this.twist=this.grab=null,this.pinched=0,this.sweep&&(this.sweep.kind="spent"),this.landed=null,e==="walk"&&t&&performance.now()-this.asked<6e3&&(this.landed={x:t.x,z:t.z})),e==="walk"){let m=t?.x??this.look.x,g=t?.z??this.look.z,x=this.walks?.near(m,g);x&&([m,g]=[x.x,x.z]),this.stood=x??null,this.arrive(),this.settling=null,this.walk={x:m,z:g,heading:t?.heading??o.heading,pitch:0}}else this.mode==="walk"&&(this.look={x:t?.x??this.walk.x,z:t?.z??this.walk.z,distance:r,heading:this.walk.heading,tilt:58},this.wantTilt=58,this.settleLook());let s=this.mode;if(this.mode=e,this.moving=!0,s===e&&e==="walk"&&t&&this.stop(),s===e||s!=="walk"&&e!=="walk")return Promise.resolve("done");if(i.cut||this.reduced)return this.stop(),Promise.resolve("done");let a=e==="walk"?this.walkPose():this.flyPose(this.look),l=si(o.heading,a.heading),c=o.eye.distanceTo(a.eye),u=this.camera.fov,h=e==="walk"?58:38,f=this.start(st(1.1+c/420,1.2,3.2),m=>{let g=Zs(m),x=o.eye.clone().lerp(a.eye,g),p=this.world.topAt(x.x,x.z)+2.5;m<.97&&x.y<p&&g<.92&&(x.y=p),this.blend=m>=1?null:{eye:x,heading:o.heading+l*g,pitch:o.pitch+(a.pitch-o.pitch)*g},this.camera.fov=u+(h-u)*g});return this.goal={eye:a.eye.clone(),at:a.eye.clone()},f}follow(e,t){return this.start(e,t)}setLook(e){this.look=e,this.wantTilt=e.tilt,this.settleLook()}glide(e){let t=[0];for(let p=1;p<e.length;p++)t.push(t[p-1]+Math.hypot(e[p].x-e[p-1].x,e[p].z-e[p-1].z));let i=t[t.length-1],r=e[e.length-1];if(i<.2)return Promise.resolve("done");let o=p=>{let d=1;for(;d<t.length-1&&t[d]<p;)d++;let v=e[d-1],_=e[d],y=st((p-t[d-1])/Math.max(.001,t[d]-t[d-1]),0,1);return{i:d,x:v.x+(_.x-v.x)*y,y:v.y+(_.y-v.y)*y,z:v.z+(_.z-v.z)*y}},s=p=>{let d=o(Math.max(0,Math.min(p,i-1))),v=o(Math.min(i,Math.max(p,0)+5));return(Math.atan2(v.x-d.x,d.z-v.z)/zt+360)%360};if(this.reduced)return this.stop(),this.walk.heading=s(i-1),this.walk.pitch=0,this.put(r),this.settling=null,this.moving=!0,Promise.resolve("done");let a=st(i/6.5+.6,.8,12),l=Math.min(.3,.7/a),c=1/(1-l),u=p=>p<l?c*p*p/(2*l):p>1-l?1-c*(1-p)**2/(2*l):c*(p-l/2),h=this.walk.pitch,f=0,m=this.start(a,p=>{let d=u(p)*i,v=o(d),_=(p-f)*a,y=si(this.walk.heading,s(d));f=p,this.put(p>=1?r:{...e[v.i],x:v.x,y:v.y,z:v.z}),this.walk.heading+=y*(1-Math.exp(-_*3.4)),this.walk.pitch=h*(1-Math.min(1,p*2))}),g=this.world.groundAt(r.x,r.z),x=r.raised||r.y<g-Gd?r.y:g;return this.goal={eye:new C(r.x,x+Od,r.z),at:new C(r.x,x,r.z)},m}fromHere(e,t){let{x:i,z:r}=this.walk;return Math.hypot(i-e.x,r-e.z)>.1?[{...e,x:i,z:r},...t.slice(t.length>2?1:0)]:t}take(e){let t=this.foot();return t&&this.walks?this.glide(this.fromHere(t,this.walks.leave(t,e))):Promise.resolve("done")}walkTo(e,t){if(this.walks){let l=this.foot(),c=this.walks.near(e,t,14),u=l&&c&&this.walks.way(l,c,Math.max(60,Math.hypot(c.x-l.x,c.z-l.z)*3)),h=this.walks.room,f=this.walk,m=Math.hypot(e-f.x,t-f.z),g=h?.wide(e,t)&&m>.5&&m<60?this.walks.near(e,t):null;return l&&g&&h.reach(f.x,f.z,(Math.atan2(e-f.x,f.z-t)/zt+360)%360,m)>=m-.3?this.glide([{...l,x:f.x,z:f.z},{...g,x:e,z:t,raised:!1}]):u?this.glide(this.fromHere(l,u)):Promise.resolve("done")}let i={...this.walk},r=Math.hypot(e-i.x,t-i.z),o=(Math.atan2(e-i.x,-(t-i.z))/zt+360)%360,s=si(i.heading,o);if(this.reduced)return this.walk={x:e,z:t,heading:o,pitch:0},this.moving=!0,Promise.resolve("done");let a=st(r/5.5,.5,9);return this.start(a,l=>{let c=Zs(l);if(!this.step(i.x+(e-i.x)*c,i.z+(t-i.z)*c)){let u=this.move;this.move=null,u?.end("done");return}this.walk.heading=i.heading+s*Math.min(1,Zs(Math.min(1,l*2.4))),this.walk.pitch=i.pitch*(1-c)})}along(e,t,i=0){let r=this.foot(),o=this.walk;if(!r||!this.walks)return!1;this.strode=this.clock;let s=e<0,a=s?180:0,l=o.heading+this.bend+a+i,c=Math.abs(e),u=this.going,h=this.walks.follow(r,l,c,u&&u.edge===r.edge&&u.back===s?u.forward:null,!this.turned&&!t),f=h.left>c-.001,m=Math.hypot(h.stand.x-r.x,h.stand.z-r.z),g=this.walks.cross({stand:r,aside:this.aside,free:this.free,held:this.held,slid:this.slid},l,c,f?l+90:m>.02?Math.atan2(h.stand.x-r.x,r.z-h.stand.z)/zt:h.heading),x=y=>{let S=Math.hypot(y.stand.x+y.aside.x-o.x,y.stand.z+y.aside.z-o.z)>.001;return this.put({...y.stand,raised:!1},y.aside,!0),this.going=null,this.held=y.held,this.slid=y.slid,this.bend=0,S||!!y.held};if(g?.free)return x(g);let p=y=>{if(Math.hypot(this.tried.x-o.x,this.tried.z-o.z)<1.2&&Math.abs(si(this.tried.gaze,l))<20)return!1;this.tried={x:o.x,z:o.z,gaze:l};let S=y.raised?null:this.walks.cross({stand:y,aside:this.aside,free:!0,held:null,slid:this.slid},l,c,l+90);return!!S?.free&&x(S)};if(g&&(this.held=g.held,this.slid=null,this.put(g.stand,g.aside),this.last={x:0,z:0},h=this.walks.follow(g.stand,l,c)),h.left>c-.001)return p(g?g.stand:r);let d=h.stand.x-r.x,v=h.stand.z-r.z;if(u||(this.last={x:0,z:0}),d*this.last.x+v*this.last.z<-.7*Math.hypot(d,v)*Math.hypot(this.last.x,this.last.z)){if(Math.hypot(this.about.x-r.x,this.about.z-r.z)<.4&&Math.abs(si(this.about.gaze,l))<12)return p(g?g.stand:r);this.about={x:r.x,z:r.z,gaze:l}}this.last={x:d,z:v};let _=this.walks.drift(h.stand,this.aside,c);if(this.walks.tight(h.stand,_)){let y=Math.max(0,1-c/Math.hypot(this.aside.x,this.aside.z));return this.put(g?g.stand:r,{x:this.aside.x*y,z:this.aside.z*y}),this.held={gaze:l,meters:0,over:!0},!0}if(this.held&&(this.held.meters+=c),this.put(h.stand,_),this.going={edge:h.stand.edge,forward:h.forward,back:s},this.turned=!1,t||Math.abs(i)>25)this.bend=0;else if(h.took)this.bend=si(o.heading+a,h.heading);else{let y=si(l,h.heading),S=si(l+h.bent,h.heading),A=Math.abs(S)<Math.abs(y),T=A?S:y;A&&Math.abs(T)<=50&&(this.bend+=h.bent),Math.abs(T)<12&&(this.bend+=T*Math.min(1,Math.abs(e)*.12))}return!0}step(e,t){let i=this.walk;return this.world.topAt(e,t)-this.world.groundAt(e,t)>2.2&&this.world.topAt(i.x,i.z)-this.world.groundAt(i.x,i.z)<=2.2?!1:(i.x=st(e,Te+60,wt-60),i.z=st(t,Ce+60,It-60),!0)}zoomBy(e,t,i=null){if(this.mode==="walk")return e>1?this.on.rise():void 0;let r=this.zoomTo?.distance??this.look.distance,o=this.look,s=t??new C(o.x,this.world.groundAt(o.x,o.z),o.z);e<1&&r*e<Js&&this.land(s),this.move&&this.stop(),this.zoomTo={distance:st(r*e,Fo,Io),anchor:s,at:t?i:null},this.reduced&&this.zoomStep(1),this.moving=!0}land(e){this.blend||performance.now()-this.asked<900||(this.asked=performance.now(),this.on.land(e.x,e.z,this.look.heading))}zoomStep(e){let t=this.zoomTo,i=this.look,r=Math.exp(Math.log(i.distance)+Math.log(t.distance/i.distance)*e),o=r/i.distance;i.distance=r,i.x=t.anchor.x+(i.x-t.anchor.x)*o,i.z=t.anchor.z+(i.z-t.anchor.z)*o,this.settleLook(),t.at&&this.pull(t.at.x,t.at.y,t.anchor),Math.abs(Math.log(t.distance/i.distance))<.002&&(this.zoomTo=null)}tick(e,t){let i=this.moving;this.moving=!1,this.clock=e,e-this.strode>300&&(this.going=null);let r=this.coverShift(),o=this.reduced?1:1-Math.exp(-t*11);if(Math.abs(r.x-this.shift.x)+Math.abs(r.y-this.shift.y)>6e-4&&(this.shift.x+=(r.x-this.shift.x)*o,this.shift.y+=(r.y-this.shift.y)*o,i=!0),this.move){let a=this.move,l=Math.min(1,(e-a.began)/1e3/a.seconds);a.at(l),l>=1&&this.move===a&&(this.move=null,this.goal=null,a.end("done")),i=!0}if(this.zoomTo&&(this.zoomStep(1-Math.exp(-t*13)),i=!0),Math.abs(this.left.heading)+Math.abs(this.left.tilt)>.01){let a=this.reduced?1:1-Math.exp(-t*20),l=this.left.heading*a,c=this.left.tilt*a;this.left.heading-=l,this.left.tilt-=c,this.mode==="walk"?(this.walk.heading+=l,this.walk.pitch=st(this.walk.pitch+c,-60,60)):(this.look.heading+=l,this.wantTilt=st(this.wantTilt+c,0,86),this.settleLook()),i=!0}let s=this.pointers.size>0;if(!s&&Math.hypot(this.drift.x,this.drift.z)>this.look.distance*.0025){this.look.x+=this.drift.x*t,this.look.z+=this.drift.z*t;let a=Math.exp(-t*3.6);this.drift.x*=a,this.drift.z*=a,this.settleLook(),i=!0}if(!s&&Math.abs(this.spin.heading)+Math.abs(this.spin.tilt)>.6){this.look.heading+=this.spin.heading*t,this.wantTilt=st(this.wantTilt+this.spin.tilt*t,0,86);let a=Math.exp(-t*5);this.spin.heading*=a,this.spin.tilt*=a,this.settleLook(),i=!0}if(!s&&Math.abs(this.lookSpeed.heading)+Math.abs(this.lookSpeed.pitch)>.4){this.walk.heading+=this.lookSpeed.heading*t,this.walk.pitch=st(this.walk.pitch+this.lookSpeed.pitch*t,-60,60);let a=Math.exp(-t*6);this.lookSpeed.heading*=a,this.lookSpeed.pitch*=a,i=!0}if(this.keys.size&&(i=this.keyStep(t)||i),this.sticks&&(i=this.stickStep(t,this.sticks)||i),this.mode==="walk"&&Math.abs(this.bend)>.02){let a=this.bend*(this.reduced?1:1-Math.exp(-t*4.5));this.walk.heading+=a,this.bend-=a,i=!0}if(this.mode==="walk"&&!this.blend){let a=this.floor(),l=a-(this.settling??a);this.settling=this.reduced||Math.abs(l)<.004||Math.abs(l)>3?a:a-l*Math.exp(-t*9),this.settling!==a&&(this.moving=!0)}return i}stickStep(e,t){let i=Math.min(1,Math.hypot(t.x,t.y));if(!i&&!t.turn&&!t.tilt&&!t.zoom||this.blend)return!1;if(this.move&&(this.on.grab(),this.stop()),this.mode==="walk"){let a=this.walk;if((t.turn||t.tilt)&&(a.heading+=t.turn*150*e,a.pitch=st(a.pitch-t.tilt*95*e,-60,60),this.bend=0,this.turned=!0),i){let l=Math.atan2(t.x,-t.y)/zt,c=Math.abs(l)>120,u=c?si(180,l):l,h=(c?-1:1)*i*(4.2+4.8*t.run)*e;if(Math.abs(u-this.leaning)>12&&(this.turned=!0),this.leaning=u,this.walks)this.along(h,!!t.turn,u);else{let f=(a.heading+l)*zt;this.step(a.x+Math.sin(f)*Math.abs(h),a.z-Math.cos(f)*Math.abs(h))}}return t.zoom<-.5&&this.on.rise(),!0}let r=this.look,o=r.heading*zt,s=r.distance*.85*e;return r.x+=(Math.cos(o)*t.x-Math.sin(o)*t.y)*s,r.z+=(Math.sin(o)*t.x+Math.cos(o)*t.y)*s,r.heading+=t.turn*105*e,this.wantTilt=st(this.wantTilt-t.tilt*60*e,0,86),t.zoom&&(r.distance*=Math.exp(-t.zoom*1.7*e),t.zoom>0&&r.distance<Js&&this.land(new C(r.x,0,r.z))),this.settleLook(),!0}keyStep(e){let t=this.keys,i=(a,l)=>(t.has(a)?1:0)-(t.has(l)?1:0),r=i("ArrowRight","ArrowLeft")+i("d","a"),o=i("ArrowUp","ArrowDown")+i("w","s");if(!r&&!o)return!1;if(this.move&&this.stop(),this.mode==="walk"){this.walk.heading+=r*95*e;let a=this.walk.heading*zt,l=o*(t.has("Shift")?9:4.2)*e;return r&&(this.bend=0),o&&this.walks?this.along(l,!!r):o&&this.step(this.walk.x+Math.sin(a)*l,this.walk.z-Math.cos(a)*l),!0}let s=this.look;if(t.has("Shift"))s.heading+=r*75*e,this.wantTilt=st(this.wantTilt+o*45*e,0,86);else{let a=s.heading*zt,l=s.distance*.75*e;s.x+=(Math.cos(a)*r+Math.sin(a)*o)*l,s.z+=(Math.sin(a)*r-Math.cos(a)*o)*l}return this.settleLook(),!0}get busy(){return!!this.move||!!this.zoomTo||!!this.sticks||!!this.pinch||Math.abs(this.left.heading)+Math.abs(this.left.tilt)>.01||this.pointers.size>0||this.keys.size>0||Math.hypot(this.drift.x,this.drift.z)>this.look.distance*.0025||Math.abs(this.spin.heading)>.6||Math.abs(this.lookSpeed.heading)>.4}listen(){let e=this.host,t=(i,r,o,s)=>{i.addEventListener(r,o,s),this.off.push(()=>i.removeEventListener(r,o,s))};e.style.touchAction="none",t(e,"contextmenu",i=>i.preventDefault()),t(e,"pointerdown",i=>this.down(i)),t(e,"pointermove",i=>this.drag(i)),t(e,"pointerup",i=>this.up(i)),t(e,"pointercancel",i=>this.up(i,!0)),t(e,"wheel",i=>this.wheel(i),{passive:!1});for(let i of["gesturestart","gesturechange","gestureend"])t(e,i,r=>this.gesture(i,r),{passive:!1});t(e,"keydown",i=>{if(!(i.metaKey||i.ctrlKey||i.altKey)){if(i.key==="+"||i.key==="=")this.zoomBy(.7);else if(i.key==="-"||i.key==="_")this.zoomBy(1/.7);else if(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Shift","w","a","s","d"].includes(i.key))this.keys.has(i.key)||this.pressed.set(i.key,performance.now()),this.keys.add(i.key);else return;this.moving=!0,this.on.moved(),i.preventDefault()}}),t(e,"keyup",i=>{let r=this.pressed.get(i.key),o=120-(performance.now()-(r??0)),s=()=>{this.pressed.get(i.key)===r&&(this.keys.delete(i.key),i.key==="Shift"&&this.keys.clear())};o>0?setTimeout(s,o):s()}),t(e,"blur",()=>this.keys.clear())}down(e){e.pointerType==="mouse"&&e.button>2||(this.host.setPointerCapture(e.pointerId),(this.move||this.zoomTo)&&this.on.grab(),this.stop(),this.pointers.set(e.pointerId,{x:e.clientX,y:e.clientY,x0:e.clientX,y0:e.clientY,t0:performance.now()}),this.right=e.button===2||e.pointerType==="mouse"&&(e.ctrlKey||e.shiftKey),this.host.focus({preventScroll:!0}),this.regrab(),this.on.moved())}regrab(){let e=[...this.pointers.values()];if(this.grab=null,this.twist=null,this.mode==="walk")return void(this.apart=e.length===2?Math.hypot(e[1].x-e[0].x,e[1].y-e[0].y):0);if(e.length)if(e.length===1){let t=this.thingUnder(e[0].x,e[0].y);t&&(this.grab={anchor:t,height:t.y})}else{let[t,i]=e,r=this.groundUnder((t.x+i.x)/2,(t.y+i.y)/2)??new C(this.look.x,0,this.look.z),o=Math.atan2(i.y-t.y,i.x-t.x);this.twist={gap:Math.max(20,Math.hypot(i.x-t.x,i.y-t.y)),angle:o,angle0:o,y:(t.y+i.y)/2,kind:"",heading:this.look.heading,tilt:this.wantTilt,distance:this.look.distance,anchor:r}}}pull(e,t,i){this.apply();let{from:r,dir:o}=this.ray(e,t),s=Math.min(o.y,-.045),a=(i.y-r.y)/s,l=i.x-(r.x+o.x*a),c=i.z-(r.z+o.z*a),u=this.look.distance*.6,h=Math.hypot(l,c),f=h>u?u/h:1;return this.look.x+=l*f,this.look.z+=c*f,this.settleLook(),{x:l*f,z:c*f}}drag(e){let t=this.pointers.get(e.pointerId);if(!t)return;let i=e.clientX-t.x,r=e.clientY-t.y,o=Math.max(.004,(performance.now()-(this.lastDrag||performance.now()-16))/1e3);if(t.x=e.clientX,t.y=e.clientY,this.pointers.size===1&&Math.hypot(t.x-t.x0,t.y-t.y0)<5&&performance.now()-t.t0<250||(this.lastDrag=performance.now(),this.spent))return;if(this.mode==="walk"&&this.pointers.size>1){let[a,l]=[...this.pointers.values()];this.apart>60&&Math.hypot(l.x-a.x,l.y-a.y)<this.apart*.72&&this.on.rise();return}this.moving=!0;let s=Math.min(1,o*18);if(this.mode==="walk"){let a=this.camera.fov/this.host.clientHeight;this.bend=0,this.turned=!0,this.walk.heading-=i*a,this.walk.pitch=st(this.walk.pitch+r*a,-60,60),this.lookSpeed.heading+=(-i*a/o-this.lookSpeed.heading)*s,this.lookSpeed.pitch+=(r*a/o-this.lookSpeed.pitch)*s}else if(this.pointers.size===1&&this.right)this.look.heading+=i*.28,this.wantTilt=st(this.wantTilt+r*-.24,0,86),this.spin.heading+=(i*.28/o-this.spin.heading)*s,this.spin.tilt+=(r*-.24/o-this.spin.tilt)*s,this.settleLook();else if(this.pointers.size===1)if(this.grab){let a=this.pull(t.x,t.y,this.grab.anchor);this.drift.x+=(a.x/o-this.drift.x)*s,this.drift.z+=(a.z/o-this.drift.z)*s}else this.look.heading-=i*.15,this.settleLook();else this.two();this.on.moved()}lastDrag=0;two(){let e=this.twist,[t,i]=[...this.pointers.values()];if(!e||!i)return;let r=Math.max(20,Math.hypot(i.x-t.x,i.y-t.y)),o=Math.atan2(i.y-t.y,i.x-t.x),s=(t.y+i.y)/2,a=(t.x+i.x)/2,l=[t.y-t.y0,i.y-i.y0],c=Math.abs(Math.log(r/e.gap)),u=Math.abs(si(e.angle0*180/Math.PI,o*180/Math.PI));if(!e.kind)if(Math.sign(l[0])===Math.sign(l[1])&&Math.min(Math.abs(l[0]),Math.abs(l[1]))>9&&c<.07&&u<6)e.kind="tilt";else if(c>.05||u>5||Math.hypot(a-(t.x0+i.x0)/2,0)>14)e.kind="turn";else return;if(e.kind==="tilt"){this.wantTilt=st(e.tilt-(s-e.y)*.22,0,86),this.settleLook();return}r>e.gap*1.06&&e.distance*e.gap/r<Js&&this.land(e.anchor);let h=this.look,f=st(e.distance*e.gap/r,Fo,Io),m=f/h.distance;h.distance=f,h.x=e.anchor.x+(h.x-e.anchor.x)*m,h.z=e.anchor.z+(h.z-e.anchor.z)*m;let g=si(e.angle0*180/Math.PI,o*180/Math.PI),x=Math.abs(g)<7?0:g-Math.sign(g)*7,p=e.heading-x,d=si(h.heading,p)*zt,v=Math.cos(d),_=Math.sin(d),y=h.x-e.anchor.x,S=h.z-e.anchor.z;h.x=e.anchor.x+y*v-S*_,h.z=e.anchor.z+y*_+S*v,h.heading=p,this.settleLook(),this.pull(a,s,e.anchor)}up(e,t=!1){let i=this.pointers.get(e.pointerId);if(!i)return;if(this.pointers.delete(e.pointerId),this.spent){this.spent=this.pointers.size>0;return}let r=performance.now(),o=Math.hypot(i.x-i.x0,i.y-i.y0)<8&&r-i.t0<420;if(this.pointers.size){this.regrab(),this.drift.x=this.drift.z=0;return}this.moving=!0,(t||r-this.lastDrag>70)&&(this.drift.x=this.drift.z=0,this.spin.heading=this.spin.tilt=0,this.lookSpeed.heading=this.lookSpeed.pitch=0);let s=this.look.distance*3.2,a=Math.hypot(this.drift.x,this.drift.z);if(a>s&&(this.drift.x*=s/a,this.drift.z*=s/a),this.reduced&&(this.drift.x=this.drift.z=this.spin.heading=this.spin.tilt=this.lookSpeed.heading=this.lookSpeed.pitch=0),this.grab=null,this.twist=null,!(t||!o||this.right)){if(this.drift.x=this.drift.z=0,this.mode!=="walk"&&r-this.lastTap.t<320&&Math.hypot(i.x-this.lastTap.x,i.y-this.lastTap.y)<34){this.lastTap.t=0,this.zoomBy(.45,this.thingUnder(i.x,i.y),{x:i.x,y:i.y});return}this.lastTap={t:r,x:i.x,y:i.y},this.on.tap(i.x,i.y)}}turnBy(e,t=0){this.move&&this.stop(),this.left.heading+=e,e&&(this.bend=0,this.turned=!0),this.left.tilt+=t,this.moving=!0}wheel(e){e.preventDefault();let t=e.deltaMode===1?16:e.deltaMode===2?400:1,i=st(e.deltaX*t,-240,240),r=st(e.deltaY*t,-240,240),o=performance.now(),s=this.sweep;this.move&&this.on.grab(),(!s||o-s.t>180||Math.hypot(e.clientX-s.x,e.clientY-s.y)>24)&&(s=this.sweep={t:o,x:e.clientX,y:e.clientY,sx:0,sy:0,kind:"",anchor:null});let a=Math.exp(-(o-s.t)/90);if(s.t=o,s.sx=s.sx*a+Math.abs(i),s.sy=s.sy*a+Math.abs(r),s.kind!=="spent"){if(e.ctrlKey?s.kind="zoom":s.kind?s.kind==="zoom"&&s.sx>s.sy*2.5?s.kind="turn":s.kind==="turn"&&s.sy>s.sx*2.5&&(s.kind="zoom"):s.kind=s.sx+s.sy<3?"":s.sx>s.sy?"turn":"zoom",this.on.moved(),this.moving=!0,e.altKey&&!e.ctrlKey)return this.turnBy(0,-r*.12);if(e.shiftKey&&!e.ctrlKey)return this.turnBy(-(Math.abs(i)>Math.abs(r)?i:r)*.2);if(s.kind==="turn")return this.turnBy(-i*.2);if(s.kind==="zoom"){if(this.mode==="walk"){if(this.landed&&Math.hypot(this.walk.x-this.landed.x,this.walk.z-this.landed.z)>2.5&&(this.landed=null),(e.ctrlKey||this.landed)&&r>0){(this.pinched+=r)>24&&this.on.rise();return}this.pinched=0;let l=this.walk.heading*zt,c=st(-r*.012,-1.6,1.6);this.move&&this.stop(),this.walks?this.along(c,!1):this.step(this.walk.x+Math.sin(l)*c,this.walk.z-Math.cos(l)*c);return}s.anchor??=this.thingUnder(e.clientX,e.clientY),this.zoomBy(Math.exp(r*(e.ctrlKey?.0105:.0021)),s.anchor,{x:s.x,y:s.y})}}}gesture(e,t){if(t.preventDefault(),this.pointers.size)return;if(this.mode==="walk")return void(e==="gesturechange"&&!this.blend&&t.scale<.75&&this.on.rise());if(e==="gesturestart"){this.move&&this.on.grab(),this.stop();let g=this.look;this.pinch={distance:g.distance,heading:g.heading,anchor:this.thingUnder(t.clientX,t.clientY)??new C(g.x,this.world.groundAt(g.x,g.z),g.z),x:t.clientX,y:t.clientY}}let i=this.pinch,r=this.look;if(!i)return;e==="gestureend"&&(this.pinch=null),t.scale>1.06&&i.distance/t.scale<Js&&this.land(i.anchor);let o=st(i.distance/Math.max(.05,t.scale),Fo,Io),s=o/r.distance,a=Math.abs(t.rotation)<6?0:t.rotation-Math.sign(t.rotation)*6,l=i.heading-a,c=si(r.heading,l)*zt,u=Math.cos(c),h=Math.sin(c),f=(r.x-i.anchor.x)*s,m=(r.z-i.anchor.z)*s;r.distance=o,r.x=i.anchor.x+f*u-m*h,r.z=i.anchor.z+f*h+m*u,r.heading=l,this.settleLook(),this.pull(i.x,i.y,i.anchor),this.moving=!0,this.on.moved()}dispose(){this.stop();for(let e of this.off)e()}};var Hd=["a","b","x","y","lb","rb","","","back","start","","look","up","down","left","right"];function Wd(n,e){let t=Math.hypot(n,e);if(!(t>.16))return[0,0];let i=Math.min(1,(t-.16)/(.96-.16))**1.7/t;return[n*i,e*i]}var Qs=class{on;raf=0;held=new Set;fast=!1;busy=!1;met=!1;constructor(e){this.on=e,addEventListener("gamepadconnected",this.wake),document.addEventListener("visibilitychange",this.wake),this.wake()}wake=()=>{!this.raf&&!document.hidden&&this.find()&&(this.raf=requestAnimationFrame(this.read))};find(){let e=[...navigator.getGamepads?.()??[]].filter(t=>t?.connected&&t.axes.length>=2);return e.find(t=>t.mapping==="standard")??e[0]??null}read=()=>{this.raf=0;let e=document.hidden?null:this.find();if(!e)return this.rest();let t=e.mapping==="standard",i=u=>e.buttons[u]?.value??0,[r,o]=Wd(e.axes[0],e.axes[1]),[s,a]=t?Wd(e.axes[2]??0,e.axes[3]??0):[0,0],l=t?i(7)-i(6):0;this.met||(this.met=!0,this.on.press("here"));for(let u=0;u<Math.min(16,e.buttons.length);u++){let h=e.buttons[u].pressed;h&&!this.held.has(u)?(this.held.add(u),u===10?this.fast=!this.fast:Hd[u]&&(t||u<4)&&this.on.press(Hd[u])):h||this.held.delete(u)}!r&&!o&&(this.fast=!1);let c=!!(r||o||s||a||Math.abs(l)>.06);c?this.on.sticks({x:r,y:o,turn:s,tilt:a,zoom:Math.abs(l)>.06?l:0,run:this.fast||l>.4?1:0}):this.busy&&this.on.sticks(null),c&&!this.busy&&this.on.press("move"),this.busy=c,this.raf=requestAnimationFrame(this.read)};rest(){this.busy&&this.on.sticks(null),this.busy=this.met=this.fast=!1,this.held.clear()}dispose(){cancelAnimationFrame(this.raf),removeEventListener("gamepadconnected",this.wake),document.removeEventListener("visibilitychange",this.wake),this.rest()}};var Xd=`uniform mat4 uUnproject;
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
`;var qd=`in vec2 vQ;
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
`;var Yd=`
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
`;var Kd=`uniform float uGhost;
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
`;var jd=`uniform mat4 viewMatrix;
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
`;var ea=`uniform mat4 modelMatrix;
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
void main() {
vec4 p = modelMatrix * vec4(aPos.xyz, 1.0);
vPos = p.xyz;
vNor = aNor.xyz / 127.0;
vWall = aWall;
vOpen = aWall.w / 255.0;
vKind = int(aSurf.x + 0.5);
if (vKind == 1) vUv = aUv * 0.01;
else {
vec3 n = normalize(vNor), right = abs(n.y) > 0.999 ? vec3(1.0, 0.0, 0.0) : normalize(vec3(n.z, 0.0, -n.x));
vUv = vec2(dot(p.xyz, right), dot(p.xyz, cross(n, right)));
if (vKind == 2 && aWall.x > 0.5) vUv = vUv.yx;
}
vTint = pow(aSurf.yzw / 255.0, vec3(2.2));
vWho = aPos.w;
gl_Position = projectionMatrix * viewMatrix * p;
}
`;var Zd=`uniform sampler2D uStyles;
in vec3 vPos;
in vec3 vNor;
in vec2 vUv;
flat in vec4 vWall;
in float vOpen;
flat in int vKind;
flat in vec3 vTint;
flat in float vWho;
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
void glass(inout Skin s, vec2 id, vec2 q, float h, vec3 n, float close) {
float r = hash1(id + 3.1), blind = step(0.55, r) * mix(0.25, 0.75, hash1(id * 1.7));
float top = clamp((q.y + h * 0.5) / h, 0.0, 1.0);
vec3 room = mix(vec3(0.020, 0.024, 0.028), vec3(0.055, 0.060, 0.062), top);
room = mix(room, vec3(0.30, 0.29, 0.26), smoothstep(1.0 - blind - 0.01, 1.0 - blind + 0.01, top) * 0.55 * step(0.01, blind));
s.color = room;
s.normal = normalize(n + (vec3(hash1(id), hash1(id + 9.0), hash1(id + 17.0)) - 0.5) * 0.012);
s.shine = 0.94;
s.metal = 0.0;
float lit = step(1.0 - 0.62 * uNight, hash1(id * 2.3 + 0.7)) * uNight;
vec3 warm = mix(vec3(1.0, 0.62, 0.30), vec3(1.0, 0.80, 0.55), hash1(id + 5.0));
s.glow = warm * lit * (0.55 + 0.7 * top) * (blind > 0.0 ? 0.75 : 1.0) * 0.9;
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
vec2 id = vec2(i + vWho * 7.0, j + floor(dot(flat_, vec3(3.0, 0.0, 5.0)) * 4.0));
int group = int(look.z + 0.5), sillKind = group >> 8, thin = (group >> 3) & 31;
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
glass(g, id, q, w.z, flat_, close);
vec2 cells = max(look.xy, vec2(1.0)), cell = vec2(w.y, fan > 0 ? w.z - h.x : w.z) / cells, c = abs(fract((q2 + h) / cell) - 0.5) * cell;
float bar = kind == 3 ? 0.035 : 0.016;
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
glass(s, floor(vPos.xz * 0.4) + floor(vPos.y * 0.3), vec2(0.0), 1.0, flat_, close);
s.color = mix(s.color, vTint, 0.35);
}
else if (vKind == 7 || vKind == 8) s.color = wallColor(vKind == 7 ? 3 : 2, vUv, vTint, s.normal, right, up, close, max(fw.x, fw.y));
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
vec3 c = shade(s, vPos, flat_, toEye);
if (uLift.y > 0.0 && abs(vWho - uLift.x) < 0.5) c = lifted(c, s.normal, toEye, uLift.y);
color = vec4(finish(c, vPos), 1.0);
#ifdef FADE
if (faded()) discard;
#endif
}
`;var ta=`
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
return mix(vec3(0.297, 0.074, 0.031) * (0.24 + 1.48 * t.r), vec3(0.330, 0.262, 0.200), t.y);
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
vec3 shade(Skin s, vec3 p, vec3 flat_, vec3 toEye) {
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
`;var Jd=`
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
`;var Vr={low:{name:"low",rich:!1,keep:!1,surface:256,shadowFar:2048,shadowNear:1024,softShadow:!1,farCell:32,groundLevel:2,tileReach:260,groundReach:160,closeReach:80,budget:9e4,fineShadows:!1,pictures:9,treeReach:35,treePixels:96,maxRatio:1.5},mid:{name:"mid",rich:!1,keep:!1,surface:512,shadowFar:2048,shadowNear:2048,softShadow:!0,farCell:16,groundLevel:2,tileReach:360,groundReach:120,closeReach:95,budget:13e4,fineShadows:!1,pictures:12,treeReach:48,treePixels:128,maxRatio:2},high:{name:"high",rich:!0,keep:!1,surface:1024,shadowFar:4096,shadowNear:2048,softShadow:!0,farCell:8,groundLevel:1,tileReach:540,groundReach:260,closeReach:240,budget:9e5,fineShadows:!0,pictures:30,treeReach:120,treePixels:160,maxRatio:2},top:{name:"top",rich:!0,keep:!0,surface:1024,shadowFar:4096,shadowNear:2048,softShadow:!0,farCell:8,groundLevel:1,tileReach:900,groundReach:250,closeReach:240,budget:7e5,fineShadows:!0,pictures:30,treeReach:120,treePixels:160,maxRatio:2}},Ne={uEye:{value:new C},uSun:{value:new C(0,1,0)},uSunColor:{value:new Be},uZenith:{value:new Be},uHorizon:{value:new Be},uBounce:{value:new Be},uNight:{value:0},uExposure:{value:1},uSkyGain:{value:1},uHaze:{value:1/5200},uFall:{value:0},uClear:{value:new ye(1.8,3)},uLamps:{value:null},uSurfaces:{value:null},uShadowFar:{value:null},uShadowNear:{value:null},uShadowOld:{value:null},uToFar:{value:new je},uToNear:{value:new je},uToOld:{value:new je},uShadowMix:{value:new ye(1,1)},uShadowSize:{value:new Je(1,1,0,1)},uLift:{value:new Je},uMarks:{value:0}};function Mt(n,e,t={},i={}){let r=new Di({glslVersion:Ai,vertexShader:`precision highp float;
precision highp int;
${n}`,fragmentShader:[i.picture?"#define PICTURE":"",ta,...i.parts??[],e].join(`
`),uniforms:{...Ne,...t},side:i.side??jt});return i.smoothAlpha&&(r.alphaToCoverage=!0),r}function $d(n,e={},t=at){return new Di({glslVersion:Ai,vertexShader:`precision highp float;
precision highp int;
${n}`,fragmentShader:`precision lowp float;
out vec4 color;
void main() { color = vec4(1.0); }`,uniforms:e,side:t,polygonOffset:!0,polygonOffsetFactor:1.6,polygonOffsetUnits:3})}var vg=`in vec2 aCorner;
out vec2 vUv;
void main() { vUv = aCorner * 0.5 + 0.5; gl_Position = vec4(aCorner, 0.0, 1.0); }`;function fl(n){let e=new tt;e.setAttribute("aCorner",new we(new Float32Array([-1,-1,3,-1,-1,3]),2)),e.setDrawRange(0,3);let t=new Ye(e,n);return t.frustumCulled=!1,t}var ul=12;async function dl(n,e,t){let i=new mr(e,e,ul,{depthBuffer:!1,format:dt,type:ft,minFilter:Ut,magFilter:ut,wrapS:hr,wrapT:hr,anisotropy:Math.min(8,n.capabilities.getMaxAnisotropy())}),r={uLayer:{value:0},uSize:{value:e}},o=new Di({glslVersion:Ai,vertexShader:`precision highp float;
${vg}`,fragmentShader:Jd,uniforms:r,depthTest:!1,depthWrite:!1,blending:Ht}),s=fl(o),a=new _i,l=new Fi;a.add(s),i.texture.generateMipmaps=!1;let c=n.getRenderTarget();for(let u=0;u<ul;u++)r.uLayer.value=u,i.texture.generateMipmaps=u===ul-1,n.setRenderTarget(i,u),n.render(a,l),n.setRenderTarget(c),await t();return s.geometry.dispose(),o.dispose(),i}function Qd(n){let e=n.length/32,t=new yi(n,8,e,dt,Bt);return t.minFilter=t.magFilter=mt,t.needsUpdate=!0,Mt(ea,Zd,{uStyles:{value:t}})}var ep={day:{sun:[148,47],sunColor:[3.35,3.05,2.62],zenith:[.2,.42,.92],horizon:[.74,.88,1.06],bounce:[.23,.22,.17],exposure:.375,sky:2.1,night:0,haze:1/9500},golden:{sun:[118,17],sunColor:[3.9,2.62,1.52],zenith:[.2,.36,.72],horizon:[.92,.76,.6],bounce:[.24,.18,.12],exposure:.43,sky:1.9,night:0,haze:1/7600},evening:{sun:[276,4],sunColor:[.42,.19,.1],zenith:[.036,.066,.19],horizon:[.135,.15,.235],bounce:[.036,.036,.048],exposure:1.55,sky:1.05,night:1,haze:1/6e3}};function tp(n,[e,t,i,r],o){let a=i/2,l=r/2,c=15,u=4.4,h=new Float32Array(a*l),f=new Uint8Array(a*l*2);for(let g=0;g<n.length;g+=2){let x=n[g],p=n[g+1],d=Math.round((o(x,p)+40)/102*255);for(let v=Math.max(0,Math.floor((p-c-t)/2));v<=Math.min(l-1,(p+c-t)/2);v++)for(let _=Math.max(0,Math.floor((x-c-e)/2));_<=Math.min(a-1,(x+c-e)/2);_++){let y=(e+(_+.5)*2-x)**2+(t+(v+.5)*2-p)**2,S=v*a+_;y>c*c||(h[S]+=u**3/(u*u+y)**1.5*(1-y/(c*c)),f[S*2]=Math.min(255,h[S]*200),f[S*2+1]=Math.min(255,Math.max(0,d)))}}let m=new yi(f,a,l,fr,ft);return m.magFilter=m.minFilter=ut,m.needsUpdate=!0,m}function ip([n,e]){let t=n*Math.PI/180,i=e*Math.PI/180;return new C(Math.sin(t)*Math.cos(i),Math.sin(i),-Math.cos(t)*Math.cos(i))}var pl=.35,ia=class{scene=new _i;far;near;old;farCamera=new Fi;nearCamera=new Fi;at=new C(NaN,0,0);reach=0;gl;stale=!0;before=()=>{};constructor(e,t){this.gl=e,this.far=this.target(t.shadowFar),this.near=this.target(t.shadowNear),this.old=this.target(t.shadowNear),this.scene.matrixWorldAutoUpdate=!0,Ne.uShadowFar.value=this.far.depthTexture,Ne.uShadowNear.value=this.near.depthTexture,Ne.uShadowOld.value=this.old.depthTexture,Ne.uShadowMix.value.x=1,Ne.uShadowSize.value.w=t.softShadow?1:0}target(e){let t=new nr(e,e,Zt);return t.compareFunction=rn,t.minFilter=t.magFilter=ut,new Rt(e,e,{depthTexture:t,format:jr,type:ft,minFilter:mt,magFilter:mt,generateMipmaps:!1})}aim(e,t,i,r,o,s){let a=Ne.uSun.value,l=i*2/o;e.left=e.bottom=-i,e.right=e.top=i,e.near=1,e.far=r*2,e.position.copy(t).addScaledVector(a,r),e.up.set(0,1,0),e.lookAt(t),e.updateMatrixWorld(!0);let c=new C().setFromMatrixColumn(e.matrixWorld,0),u=new C().setFromMatrixColumn(e.matrixWorld,1),h=t.dot(c),f=t.dot(u);e.position.addScaledVector(c,Math.round(h/l)*l-h).addScaledVector(u,Math.round(f/l)*l-f),e.updateMatrixWorld(!0),e.updateProjectionMatrix(),s.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse)}draw(e,t){let i=this.gl.getRenderTarget();this.gl.setRenderTarget(e),this.gl.clear(!0,!0,!1),this.gl.render(this.scene,t),this.gl.setRenderTarget(i)}drawFar(){this.aim(this.farCamera,new C(-448,25,-576),1500,2400,this.far.width,Ne.uToFar.value),Ne.uShadowSize.value.x=3e3/this.far.width,this.before(null,0),this.draw(this.far,this.farCamera),this.stale=!0}get fading(){return Ne.uShadowMix.value.x<1}tick(e){let t=Ne.uShadowMix.value;return t.x>=1?!1:(t.x=Math.min(1,t.x+e/pl),!0)}follow(e,t,i=!1){let r=Math.min(1,Math.max(0,(620-t)/140)),o=Ne;if(o.uShadowSize.value.z=r,r===0)return;let s=this.at.distanceTo(e)/this.reach,a=s<.16&&t<this.reach*1.02&&t>this.reach*.62;if(!(!this.stale&&a&&!i)){if(this.fading&&!i){if(s<.3&&t<this.reach*1.3&&!this.stale)return}else i||([this.near,this.old]=[this.old,this.near],o.uShadowNear.value=this.near.depthTexture,o.uShadowOld.value=this.old.depthTexture,o.uToOld.value.copy(o.uToNear.value),o.uShadowMix.value.set(0,o.uShadowSize.value.y));i&&(o.uShadowMix.value.x=1,this.gl.initRenderTarget(this.old)),this.stale=!1,this.at.copy(e),this.reach=t*1.2,this.aim(this.nearCamera,e,this.reach,700,this.near.width,o.uToNear.value),o.uShadowSize.value.y=this.reach*2/this.near.width,this.before(e,this.reach),this.draw(this.near,this.nearCamera)}}dispose(){this.far.dispose(),this.near.dispose(),this.old.dispose()}};var xg=new URL(import.meta.url).search||"?v=0",ml=(n,e)=>new URL(n+xg,e);gl();var ha=class{worker=null;waiting=new Map;next=1;base;bytes=0;traffic={bytes:0,ms:0};constructor(e){this.base=e;try{this.worker=new Worker(ml("worker.js",e),{type:"module"}),this.worker.onmessage=t=>{let i=this.waiting.get(t.data.id);this.waiting.delete(t.data.id),this.bytes=t.data.bytes??this.bytes,this.traffic=t.data.traffic??this.traffic,t.data.error?i?.fail(new Error(t.data.error)):i?.done(t.data.result)},this.worker.onerror=()=>this.fallBack()}catch{this.worker=null}}fallBack(){this.worker?.terminate(),this.worker=null;let e=[...this.waiting.values()];this.waiting.clear();for(let t of e)this.here(t.job).then(t.done,t.fail)}async here(e){let{run:t}=await Promise.resolve().then(()=>(El(),bp));return t(e)}ask(e,t,i,r,o,s){let a={id:this.next++,what:e,url:ml(`model/${t}`,this.base).href,body:o,tile:i,cell:r,sharp:s};return this.worker?new Promise((l,c)=>{this.waiting.set(a.id,{job:a,done:l,fail:c}),this.worker.postMessage(a,o?[o]:[])}):this.here(a)}campus=async(e,t)=>this.ask("campus","campus.bin",0,e,await t);ground=()=>this.ask("ground","ground.bin",0,0);marks=()=>this.ask("marks","marks.bin",0,0);tile=async(e,t,i)=>{let r=await this.ask("tile",`t/${e%13}_${Math.floor(e/13)}.bin`,e,t,void 0,i);return Object.setPrototypeOf(r.terrain,Dn.prototype),r};near=e=>this.ask("near",`n/${e%13}_${Math.floor(e/13)}.bin`,e,0);destroy(){this.worker?.terminate(),this.waiting.clear()}};var Al=`in vec3 vPos;
in vec2 vUv;
flat in vec4 vPanel;
out vec4 color;
float cover(float x, float h, float f) { return clamp((min(x + f * 0.5, h) - max(x - f * 0.5, -h)) / f, 0.0, 1.0); }
float bars(float x, float every, float h, float f) {
float near = cover((fract(x / every + 0.5) - 0.5) * every, h, f);
return mix(near, min(1.0, 2.0 * h / every), smoothstep(0.35, 0.9, f / every));
}
void main() {
vec3 toEye = normalize(uEye - vPos), along = vec3(cos(vPanel.w), 0.0, sin(vPanel.w)), face = vec3(-along.z, 0.0, along.x);
if (dot(face, toEye) < 0.0) face = -face;
vec2 f = max(fwidth(vUv), vec2(1e-4));
float turn = min(6.0, abs(dot(toEye, along)) / max(abs(dot(toEye, face)), 0.02));
float a, tall = vPanel.y;
if (vPanel.z < 0.5) {
float neck = tall - 0.10, point = smoothstep(0.0, 0.10, tall - vUv.y), wide = 0.009 * (1.0 + turn);
a = bars(vUv.x, 0.115, vUv.y > neck ? mix(0.002, 0.016, point) : min(wide, 0.05), f.x);
a = max(a, cover(vUv.y - 0.14, 0.016, f.y));
a = max(a, cover(vUv.y - neck + 0.09, 0.016, f.y));
a = max(a, bars(vUv.x + 1.3, 2.6, 0.026 * (1.0 + 0.6 * turn), f.x) * step(vUv.y, tall - 0.02));
} else if (vPanel.z > 2.5) {
float top = tall - 0.07, wide = min(0.008 * (1.0 + turn), 0.05), half_ = vPanel.x, every = 2.0 * half_ / max(1.0, floor(half_ / 1.2 + 0.5));
a = bars(vUv.x, 0.115, wide, f.x) * step(vUv.y, top);
a = max(a, cover(vUv.y - top, 0.019, f.y));
a = max(a, cover(vUv.y - top + 0.15, 0.015, f.y));
a = max(a, cover(vUv.y - 0.09, 0.015, f.y));
a = max(a, bars(vUv.x + half_, every, 0.025 * (1.0 + 0.6 * turn), f.x));
} else if (vPanel.z > 1.5) {
float ring = 0.075, mid = tall - 0.13, wide = 0.008 * (1.0 + turn), up = vUv.y - mid, x = (fract(vUv.x / 0.172 + 0.5) - 0.5) * 0.172;
float r = length(vec2(x * (1.0 + 0.25 * turn), up)), fr = max(f.x, f.y);
float rings = mix(cover(r - ring, 0.009, fr), 0.32 * step(abs(up), ring), smoothstep(0.04, 0.10, fr));
a = bars(vUv.x, 0.115, min(wide, 0.05), f.x) * step(vUv.y, mid - 0.08);
a = max(a, rings);
a = max(a, cover(vUv.y - tall + 0.02, 0.022, f.y));
a = max(a, cover(vUv.y - mid + 0.09, 0.013, f.y));
a = max(a, cover(vUv.y - 0.07, 0.013, f.y));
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
Skin s = Skin(vec3(0.010, 0.010, 0.011), face, 1.0, 0.25, 0.0, 0.0, vec3(0.0));
color = vec4(finish(shade(s, vPos, face, toEye), vPos), a * uMarks);
#endif
}
`;var Tl=`
uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;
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
gl_Position = projectionMatrix * viewMatrix * vec4(vPos, 1.0);
}
`;var Sp=`in vec3 vPos;
in float vStrong;
flat in vec3 vColor;
out vec4 color;
void main() {
vec3 up = vec3(0.0, 1.0, 0.0);
Skin s = Skin(toLinear(vColor) * (0.9 + 0.15 * texture(uSurfaces, vec3(vPos.xz * 0.7, 8.0)).r), up, 1.0, 0.0, 0.0, 0.0, vec3(0.0));
color = vec4(finish(shade(s, vPos, up, normalize(uEye - vPos)), vPos), vStrong * 0.92 * uMarks);
}
`;var wp=`uniform mat4 viewMatrix;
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
`;function Ep(n){let e=new fi,t=new Co(n.ends,6);e.setAttribute("aCorner",new we(new Float32Array([0,0,1,0,1,1,0,1]),2)),e.setIndex([0,1,2,0,2,3]),e.setAttribute("iA",new En(t,3,0)),e.setAttribute("iB",new En(t,3,3)),e.setAttribute("iLook",new Vt(n.look,2)),e.instanceCount=n.look.length/2;let i=Mt(Tl,Al,{},{side:at}),r=Mt(Tl,`#define CAST
${Al}`,{},{side:at});i.transparent=!0,i.depthWrite=!1,r.polygonOffset=!0,r.polygonOffsetFactor=1.6,r.polygonOffsetUnits=3;let o=new Ye(e,i),s=new Ye(e,r);o.renderOrder=6;for(let a of[o,s])a.matrixAutoUpdate=!1,a.frustumCulled=!1;return{mesh:o,cast:s}}var ua=class{mesh;all;reach;at=new C(NaN,0,0);pixel={value:.001};g=new fi;a;b;c;constructor(e,t){this.all=e,this.reach=t.rich?420:170;let i=e.look.length/2,r=s=>new Vt(new Float32Array(i*s),s).setUsage(nn);this.g.setAttribute("aCorner",new we(new Float32Array([0,-1,1,-1,1,1,0,1]),2)),this.g.setIndex([0,2,1,0,3,2]),this.g.setAttribute("iA",this.a=r(3)),this.g.setAttribute("iB",this.b=r(3)),this.g.setAttribute("iC",this.c=r(2));let o=Mt(wp,Sp,{uPixel:this.pixel,uReach:{value:new ye(this.reach,Math.sqrt(17e5))}});o.transparent=!0,o.depthWrite=!1,this.mesh=new Ye(this.g,o),this.mesh.frustumCulled=!1,this.mesh.renderOrder=5}follow(e,t,i){if(this.pixel.value=2*Math.tan(t.fov*Math.PI/360)/Math.max(1,i),this.at.distanceTo(e)<this.reach*.12)return;this.at.copy(e);let{ends:r,look:o,fields:s}=this.all,a=o.length/2,l=this.reach**2,c=0;for(let u=0;u<a;u++){let h=r[u*6],f=r[u*6+1],m=r[u*6+2];(h-e.x)**2+(f-e.y)**2+(m-e.z)**2>(u<s?17e5:l)||(this.a.setXYZ(c,h,f,m),this.b.setXYZ(c,r[u*6+3],r[u*6+4],r[u*6+5]),this.c.setXY(c++,o[u*2]*(u<s?-1:1),o[u*2+1]))}this.g.instanceCount=c,this.mesh.visible=c>0;for(let u of[this.a,this.b,this.c])u.clearUpdateRanges(),u.addUpdateRange(0,c*u.itemSize),u.needsUpdate=!0}};var kg=`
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
`,Ap=[1e9,1e9,330,190,110,60],zg=[1e9,90,70,45,30,20],Bg=12,Tp=[14,9],Rp=[.045,.03],fa=class{box=document.createElement("div");tags=new Map;up=null;me=null;meEl=document.createElement("div");pick;cover={top:0,right:0,bottom:0,left:0};constructor(e,t,i){this.pick=t,document.fonts?.ready.then(()=>{this.measure(this.tags.values()),i()}),this.box.className="pins";let r=document.createElement("style");r.textContent=kg,this.meEl.className="pin-me",this.meEl.hidden=!0,this.box.append(r,this.meEl),e.append(this.box)}get=e=>this.tags.get(e)?.pin;setCover(e){this.cover=e}set(e){let t=new Set(e.map(r=>r.id));for(let[r,o]of this.tags)t.has(r)||(o.el.remove(),this.tags.delete(r));let i=[];for(let r of e){let o=this.tags.get(r.id);if(o&&o.pin.label===r.label&&o.pin.kind===r.kind){o.pin=r;continue}o?.el.remove();let s=document.createElement("button");s.type="button",s.className="pin",s.dataset.kind=r.kind,s.tabIndex=-1;let a=document.createElement("i"),l=document.createElement("span");l.textContent=r.label,s.append(a,l),s.setAttribute("aria-label",r.label),s.addEventListener("click",u=>u.detail||this.pick(r.id)),this.box.append(s);let c={pin:r,el:s,w:0,h:0,r:0,shown:!1,back:!1};this.tags.set(r.id,c),i.push(c)}this.measure(i),this.up&&this.highlight(this.up)}measure(e){for(let t of e)t.w=t.el.offsetWidth,t.h=t.el.offsetHeight,t.r=t.el.firstChild.offsetWidth/2}highlight(e){let t=this.tags.get(this.up??""),i=this.tags.get(e??"");t?.el.classList.remove("up"),this.up=e,i?.el.classList.add("up"),this.measure([t,i].filter(r=>!!r))}setMe(e){this.me=e,this.meEl.hidden=!e}place(e,t,i,r,o,s){let a=new C,l=this.cover,c=[...l.boxes??[]],u=[...this.tags.values()].map(v=>({t:v,d:Math.hypot(v.pin.x-o.x,v.pin.z-o.z)})).sort((v,_)=>(v.t.pin.id===this.up?-1:0)-(_.t.pin.id===this.up?-1:0)||v.t.pin.priority-_.t.pin.priority||v.d*(v.t.shown?.75:1)-_.d*(_.t.shown?.75:1)),h=Math.max(0,o.y-r(o.x,o.z)),f=Math.round(Id(t,i)*(1-.45*Math.min(1,Math.max(0,h-150)/400))),m=this.tags.size<60,g=m?0:Math.min(700,Math.max(0,h-150)),x=Tp[0]+g*Rp[0],p=Tp[1]+g*Rp[1],d=0;for(let{t:v,d:_}of u){a.set(v.pin.x,r(v.pin.x,v.pin.z)+2,v.pin.z).project(e);let y=(a.x*.5+.5)*t,S=(.5-a.y*.5)*i,A=v.pin.priority===0||v.pin.id===this.up,T=a.z<1&&(A||h<Ap[Math.min(5,v.pin.priority)])&&y>l.left-8&&y<t-l.right+8&&S>l.top&&S<i-l.bottom+8&&(A||m&&v.pin.priority===1||d<f),L=!A&&!(m&&v.pin.priority===1);if(T&&L&&Nd(v.pin.kind)?T=!!s&&_<Bg&&Math.abs(a.x)<.4:T&&L&&!s&&(T=Math.hypot(_,h)<Ap[Math.min(5,v.pin.priority)]*2),T&&s&&!A&&(T=_<zg[Math.min(5,v.pin.priority)]&&s(v.pin.x,v.pin.z)),T){let w=D=>D?[y+v.r-v.w,S-v.h/2,y+v.r,S+v.h/2]:[y-v.r,S-v.h/2,y+v.w-v.r,S+v.h/2],M=(D,F=[D[0]-x,D[1]-p,D[2]+x,D[3]+p])=>D[0]>l.left+4&&D[2]<t-4&&!c.some(N=>F[0]<N[2]&&F[2]>N[0]&&F[1]<N[3]&&F[3]>N[1]),P=[v.back&&v.shown,!(v.back&&v.shown)].find(D=>M(w(D)));if(T=A||P!==void 0,T){let D=N=>(Math.max(0,l.left-N[0])+Math.max(0,N[2]-t))*v.h+c.reduce((O,k)=>O+Math.max(0,Math.min(N[2],k[2])-Math.max(N[0],k[0]))*Math.max(0,Math.min(N[3],k[3])-Math.max(N[1],k[1])),0),F=P??D(w(!0))<D(w(!1));F!==v.back&&v.el.classList.toggle("back",v.back=F),c.push(w(F)),A||d++,v.el.style.transform=`translate(${(F?y+v.r-v.w:y-v.r).toFixed(1)}px,${(S-v.h/2).toFixed(1)}px)`}}T!==v.shown&&(v.shown=T,v.el.classList.toggle("on",T))}this.me&&(a.set(this.me.x,r(this.me.x,this.me.z)+.5,this.me.z).project(e),this.meEl.style.transform=`translate(${((a.x*.5+.5)*t).toFixed(1)}px,${((.5-a.y*.5)*i).toFixed(1)}px)`,this.meEl.style.visibility=a.z<1?"visible":"hidden")}under(e,t){let i=document.elementFromPoint(e,t)?.closest(".pin");return(i&&[...this.tags.values()].find(r=>r.el===i)?.pin.id)??null}dispose(){this.box.remove()}};var Og=`uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;
in vec3 aPos;
in vec2 aUv;
out vec3 vPos;
out vec2 vUv;
void main() { vPos = aPos; vUv = aUv; gl_Position = projectionMatrix * viewMatrix * vec4(aPos, 1.0); }`,Gg=`uniform sampler2D uText;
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
}`,da=class{group=new Vi;tiles=new Map;gl;constructor(e){this.gl=e,document.fonts.load("600 72px Bitter")}set(e,t){for(let i of this.tiles.get(e)??[]){this.group.remove(i),i.geometry.dispose();let r=i.material;r.uniforms.uText.value.dispose(),r.dispose()}this.tiles.delete(e),t&&this.tiles.set(e,t.map(i=>this.make(i)))}show(e,t){for(let i of this.tiles.get(e)??[])i.material.uniforms.uShow.value=t}make(e){let t=document.createElement("canvas"),i=t.getContext("2d"),r=72,o=`600 ${r}px Bitter, Georgia, serif`,s=`${Math.round((e.spacing??.12)*r*.7)}px`;i.font=o,i.letterSpacing=s;let a=Math.ceil(i.measureText(e.text).width)+16;t.width=Math.min(2048,a),t.height=96,i.font=o,i.letterSpacing=s,i.textBaseline="middle",i.fillStyle="#fff",i.fillText(e.text,8,50,t.width-16);let l=new Ro(t);l.minFilter=Ut,l.magFilter=ut,l.anisotropy=Math.min(8,this.gl.capabilities.getMaxAnisotropy());let c=e.size/.7*(96/r),u=c*t.width/96,h=e.face*Math.PI/180,f=Math.cos(h)*u*.5,m=-Math.sin(h)*u*.5,g=Math.sin(h),x=Math.cos(h),[p,d,v]=[e.at[0]+g*.03,e.at[1],e.at[2]+x*.03],_=new tt;_.setAttribute("aPos",new we(new Float32Array([p-f,d-c/2,v-m,p+f,d-c/2,v+m,p+f,d+c/2,v+m,p-f,d+c/2,v-m]),3)),_.setAttribute("aUv",new we(new Float32Array([0,0,1,0,1,1,0,1]),2)),_.setIndex([0,1,2,0,2,3]);let y=parseInt(e.color.slice(1),16),S=[y>>16&255,y>>8&255,y&255].map(L=>(L/255)**2.2),A=Mt(Og,Gg,{uText:{value:l},uFace:{value:[g,0,x]},uInk:{value:S},uShow:{value:0}});A.transparent=!0,A.depthWrite=!1,A.polygonOffset=!0,A.polygonOffsetFactor=-1,A.polygonOffsetUnits=-2;let T=new Ye(_,A);return T.frustumCulled=!1,T.renderOrder=7,this.group.add(T),T}dispose(){for(let e of[...this.tiles.keys()])this.set(e,null)}};var Rl=`uniform int uPass;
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
`;var Cl=`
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
`;var kn=`
uniform float uFall;
vec3 leafColor(float kind, float chance, float tone) {
bool ours = kind > 7.5;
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
`;var pa=`uniform int uPass;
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
`;var ma=`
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
vKind = vec2(mod(iB.z, 8.0) + (iB.z > 7.5 ? 8.0 : 0.0), iB.w);
vFade = 1.0 - smoothstep(uSwap.x, uSwap.y, distance(uEyeTree, iA.xyz));
gl_Position = projectionMatrix * viewMatrix * vec4(vPos, 1.0);
}
`;var zn=6,sr=6,Bn=[.3,.42,.2,.34,.14,.44];function Yg(n){let e=n;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Cp(n,e){let t=Yg(n*101+7),i=[],r=[],o=[],s=[],a=[],l=Bn[n],c=(D,F,N,O,k,X)=>(i.push(D.x,D.y,D.z),r.push(F.x,F.y,F.z),o.push(N,O,k),s.push(X),i.length/3-1),u=(D,F,N,O,k)=>{let X=F.clone().sub(D).normalize(),G=new C(1,.01,.02).cross(X).normalize(),J=X.clone().cross(G),Q=i.length/3;for(let ae=0;ae<=k;ae++){let fe=ae/k*Math.PI*2,ke=G.clone().multiplyScalar(Math.cos(fe)).addScaledVector(J,Math.sin(fe));c(D.clone().addScaledVector(ke,N),ke,ae/k,D.y*4,0,.5),c(F.clone().addScaledVector(ke,O),ke,ae/k,F.y*4,0,.5)}for(let ae=0;ae<k;ae++){let fe=Q+ae*2;a.push(fe,fe+2,fe+1,fe+1,fe+2,fe+3)}},h=n===5,f=n<2||h,m=h?{low:.2,mid:.58}:n===0?{low:.24,mid:.6}:n===1?{low:.24,mid:.6}:n===2?{low:.2,mid:.42}:n===3?{low:.05,mid:.42}:{low:.03,mid:.36},g=new C(0,m.mid,0),x=e>.6?7:5,p=n===0?.017:.014,d=D=>{let F=Math.min(1,Math.max(0,(D-m.low)/(1-m.low)));return n===0?Math.pow(Math.sin(Math.PI*Math.pow(F*.96+.02,.78)),.62):h?Math.pow(Math.sin(Math.PI*Math.pow(F*.95+.03,.8)),.5):n===1?Math.pow(Math.sin(Math.PI*Math.pow(F*.96+.02,.85)),.55):n===2?Math.pow(1-F,.72)*Math.min(1,.35+F*5):n===3?Math.pow(1-F,.55)*Math.min(1,.6+F*3):Math.pow(1-F,.42)*Math.min(1,.7+F*4)};if(h){let F=(k,X,G)=>new C(Math.cos(k)*l*X,G,Math.sin(k)*l*X),N=new C(.006,.17,.004),O=k=>{k.y=Math.min(k.y,.8);let X=Math.hypot(k.x,k.z),G=Math.max(0,d(k.y)*l-.09);return X>G?k.set(k.x*G/X,k.y,k.z*G/X):k};u(new C(0,-.01,0),new C(0,.035,0),.024*1.9,.024*1.12,x+1),u(new C(0,.035,0),N,.024*1.12,.024*.98,x+1);for(let k=0;k<5;k++){let X=k*1.62+t()*.5,G=k===4,J=N.clone().setY(.135+.02*(k%3)),Q=G?new C(.012,.46,-.01):F(X,.3+.08*t(),.36+.07*t()),ae=O(G?new C(-.02,.8,.015):F(X+.2*(t()-.5),.6+.12*t(),.63+.12*t()));u(J,Q,.024*.7,.024*.46,x),u(Q,ae,.024*.46,.024*.12,4);for(let fe=0;fe<(e>.6?3:1);fe++){let ke=X+(fe%2?-1:1)*(.5+.35*t()),Oe=Q.clone().lerp(ae,.12+.24*fe);u(Oe,O(F(ke,.66+.24*t(),Oe.y+.08+.12*t())),.024*.26,.024*.06,4)}}}else u(new C(0,0,0),new C(.004,m.low+.08,.002),p*1.25,p*.85,x),u(new C(.004,m.low+.08,.002),new C(0,n>1?.95:.74,0),p*.85,p*.2,x);if(n<2)for(let D=0;D<(e>.6?9:5);D++){let F=D*2.4+t(),N=m.low+.04+.34*t(),O=l*(.5+.35*t());u(new C(0,N,0),new C(Math.cos(F)*O,N+.14+.16*t(),Math.sin(F)*O),p*.5,p*.12,4)}let v=Math.round([620,420,460,420,260,1150][n]*e),_=[.074,.096,.068,.078,.048,.06][n]/Math.sqrt(e)**1.05,y=n===2||n===4?2:1,S=[],A=[17,13,26,18,14,34][n];for(let D=0;D<A;D++){let F=(D+.5)/A,N=D*2.39996+t()*.9;if(f){let O=m.low+(1-m.low)*(.14+.72*Math.pow(F,.9)),k=l*(h?.24+.15*t():.36+.2*t())*(1.05-.35*F),X=Math.max(0,d(O)*l-k*.72)*(.55+.45*Math.sqrt(t()));S.push({c:new C(Math.cos(N)*X,Math.min(O,1-k*.85),Math.sin(N)*X),r:k})}else{let O=m.low+(1-m.low)*Math.pow(F,1.15)*.93,k=d(O)*l,X=Math.max(l*.2,k*(n===2?.52:.6));S.push({c:new C(Math.cos(N)*k*.55,O,Math.sin(N)*k*.55),r:X})}}let T=S.map(D=>D.r*D.r),L=T.reduce((D,F)=>D+F,0),w=[];S.forEach((D,F)=>{for(let N=0;N<Math.max(3,Math.round(v*T[F]/L));N++)w.push(F)});let M=Math.max(...S.map(D=>D.c.y+D.r));for(let D of w){let F=S[D],N=t()*1.7-.7,O=t()*Math.PI*2,k=Math.sqrt(Math.max(0,1-N*N)),X=new C(k*Math.cos(O),N,k*Math.sin(O)),G=.62+.38*t(),J=F.c.clone().add(new C(X.x*F.r*G,X.y*F.r*G*(f?.78:.55)/1,X.z*F.r*G)),Q=new C(J.x/l,(J.y-g.y)/(1-m.low)*1.4,J.z/l).normalize(),ae=X.clone().multiplyScalar(.62).addScaledVector(Q,.5).add(new C(0,.18,0)).normalize(),fe=ae.clone().add(new C(t()-.5,t()-.5,t()-.5).multiplyScalar(1.3)).normalize(),ke=new C(t()-.5,t()-.5,t()-.5).cross(fe).normalize(),Oe=fe.clone().cross(ke),$e=_*(.75+.5*t()),q=(J.y-m.low)/(M-m.low),Y=Math.min(1,Math.max(0,(.3+.45*(X.y*.5+.5)+.32*q)*(.55+.45*G)*1.12)),oe=[];for(let[Ee,ge]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let Ke=J.clone().addScaledVector(ke,Ee*$e).addScaledVector(Oe,ge*$e),At=ae.clone().addScaledVector(ke,Ee*.3).addScaledVector(Oe,ge*.3).normalize();oe.push(c(Ke,At,Ee*.5+.5,ge*.5+.5,y,Y))}a.push(oe[0],oe[1],oe[2],oe[0],oe[2],oe[3])}let P=new tt;return P.setAttribute("aPos",new we(new Float32Array(i),3)),P.setAttribute("aNor",new we(new Float32Array(r),3)),P.setAttribute("aUv",new we(new Float32Array(o),3)),P.setAttribute("aDeep",new we(new Float32Array(s),1)),P.setIndex(a),P}function Pp(n,e){let t=new fi;t.index=n.index;for(let[i,r]of Object.entries(n.attributes))t.setAttribute(i,r);return t.setAttribute("iA",new Vt(new Float32Array(e*4),4)),t.setAttribute("iB",new Vt(new Float32Array(e*4),4)),t.instanceCount=0,t}var Lp=260,ga=class{parts=[];shade=[];casting=()=>{};triangles=0;color;lean;close=[];data=new Float32Array(0);eye={value:new C};swap={value:new ye};last=new C(NaN,0,0);reach;perCell=new Map;gl;q;constructor(e,t){this.gl=e,this.q=t,this.reach=t.treeReach,this.swap.value.set(t.treeReach*.82,t.treeReach);let i=t.treePixels*sr,r={depthBuffer:!0,minFilter:Ut,magFilter:ut,anisotropy:1};this.color=new mr(i,i,zn,r),this.lean=new mr(i,i,zn,r)}plant(e,t){let i=this.q;this.data=e;let r=e.length/8;for(let p=0;p<r;p++){let d=Go(e[p*8],e[p*8+2]),v=this.perCell.get(d);v?v.push(p):this.perCell.set(d,[p])}let o=i.rich,s=new fi,a=new Float32Array(r*4),l=new Float32Array(r*4);for(let p=0;p<r;p++)a.set(e.subarray(p*8,p*8+4),p*4),l.set(e.subarray(p*8+4,p*8+8),p*4);s.setAttribute("aCorner",new we(new Float32Array([-1,-1,1,-1,1,1,-1,1]),2)),s.setIndex([0,1,2,0,2,3]),s.setAttribute("iA",new Vt(a,4)),s.setAttribute("iB",new Vt(l,4));let c=r;if(!i.rich){c=t;for(let p=t;p<r;p+=2,c++)for(let d=0;d<4;d++)a[c*4+d]=a[p*4+d],l[c*4+d]=l[p*4+d]*(d?1:1.35)}s.instanceCount=c;let u={uEyeTree:this.eye,uSwap:this.swap,uGrid:{value:sr},uSpreads:{value:Bn},uTreeColor:{value:this.color.texture},uTreeLean:{value:this.lean.texture},uFrom:{value:new C},uPass:{value:0}},h=new Ye(s,Mt(Cl,Rl,u,{side:at,parts:[kn],smoothAlpha:!1})),f=new fi,m=new Vt(new Float32Array(t*4),4),g=new Vt(new Float32Array(t*4),4);f.setAttribute("aCorner",s.getAttribute("aCorner")),f.setIndex(s.index),f.setAttribute("iA",m),f.setAttribute("iB",g),this.casting=(p,d)=>{let v=0,_=y=>{for(let S=0;S<4;S++)m.array[v*4+S]=e[y*8+S],g.array[v*4+S]=e[y*8+4+S];v++};if(p){let y=Ne.uSun.value,S=d*1.45,A=Math.min(220,32/Math.max(.12,y.y)),T=p.x-S+Math.min(0,y.x*A),L=p.x+S+Math.max(0,y.x*A),w=p.z-S+Math.min(0,y.z*A),M=p.z+S+Math.max(0,y.z*A),P=Go(T,w),D=Go(L,M);for(let F=Math.floor(P/1e3);F<=Math.floor(D/1e3);F++)for(let N=P%1e3;N<=D%1e3;N++)for(let O of this.perCell.get(F*1e3+N)??[])O<t&&v<t&&_(O)}else for(let y=0;y<t;y++)_(y);f.instanceCount=v,m.clearUpdateRanges(),g.clearUpdateRanges(),m.addUpdateRange(0,v*4),g.addUpdateRange(0,v*4),m.needsUpdate=g.needsUpdate=!0};let x=new Ye(f,Mt(Cl,Rl,{...u,uSwap:o?this.swap:{value:new ye},uFrom:Ne.uSun,uPass:{value:3}},{side:at,parts:[kn],picture:!0}));h.frustumCulled=x.frustumCulled=!1,h.renderOrder=3,this.parts.push(h),this.shade.push(x),this.triangles=c*2;for(let p=0;p<zn;p++){let d=Pp(Cp(p,i.rich?1:.42),Lp),v=new Ye(d,Mt(ma,pa,{uEyeTree:this.eye,uSwap:this.swap,uSpread:{value:Bn[p]},uPass:{value:0}},{side:at,parts:[kn]}));v.frustumCulled=!1,v.visible=!1,v.renderOrder=1;let _=new Ye(d,Mt(ma,pa,{uEyeTree:this.eye,uSwap:this.swap,uSpread:{value:Bn[p]},uPass:{value:3}},{side:at,parts:[kn],picture:!0}));_.frustumCulled=!1,_.visible=!1,this.close.push({mesh:v,cast:_,g:d}),this.parts.push(v),o&&this.shade.push(_)}}async bake(e){let t=new _i,i=new Fi(-.58,.58,.58,-.58,.01,4),r=this.gl,o=r.getRenderTarget(),s=this.color.width/sr,a=r.getClearAlpha();r.setClearAlpha(0);for(let l of[this.color,this.lean]){let c=l===this.color?1:2;for(let u=0;u<zn;u++){let h=Pp(Cp(u,1),1),f={...Ne,uEyeTree:{value:new C},uSwap:{value:new ye(1e6,2e6)},uSpread:{value:Bn[u]},uPass:{value:c}};h.getAttribute("iA").setXYZW(0,0,0,0,1),h.getAttribute("iB").setXYZW(0,Bn[u],0,u,.5),h.instanceCount=1;let m=new Di({glslVersion:Ai,vertexShader:`precision highp float;
precision highp int;
${ma}`,fragmentShader:`#define PICTURE
${ta}
${kn}
${pa}`,uniforms:f,side:at,blending:Ht}),g=new Ye(h,m);g.frustumCulled=!1,t.add(g),l.texture.generateMipmaps=!1,l.scissorTest=!0;for(let x=0;x<sr;x++)for(let p=0;p<sr;p++){let d=p/(sr-1)*2-1,v=x/(sr-1)*2-1,_=(d+v)*.5,y=(d-v)*.5,S=new C(_,1-Math.abs(_)-Math.abs(y),y).normalize(),A=new C(0,1,1e-4).cross(S).normalize(),T=S.clone().cross(A);i.matrixAutoUpdate=!1,i.matrix.copy(new je().makeBasis(A,T,S)).setPosition(S.x*2,.5+S.y*2,S.z*2),i.updateMatrixWorld(!0),l.viewport.set(p*s,x*s,s,s),l.scissor.set(p*s,x*s,s,s),l.texture.generateMipmaps=u===zn-1&&p===sr-1&&x===sr-1,r.setRenderTarget(l,u),r.clear(!0,!0,!1),r.render(t,i)}r.setRenderTarget(o),t.remove(g),h.dispose(),m.dispose(),await e()}l.scissorTest=!1}r.setClearAlpha(a)}follow(e,t){if(this.eye.value.copy(e),this.last.distanceTo(e)<this.reach*.06)return;this.last.copy(e);let i=new Array(zn).fill(0),r=this.reach*1.08,o=Go(e.x-r,e.z-r),s=Go(e.x+r,e.z+r),a=[];for(let c=Math.floor(o/1e3);c<=Math.floor(s/1e3);c++)for(let u=o%1e3;u<=s%1e3;u++)for(let h of this.perCell.get(c*1e3+u)??[]){let f=Math.hypot(this.data[h*8]-e.x,this.data[h*8+1]-e.y,this.data[h*8+2]-e.z);f<r&&a.push([f,h])}a.sort((c,u)=>c[0]-u[0]);let l=this.reach;for(let[c,u]of a){let h=this.data[u*8+6]%8,f=i[h];if(f>=Lp){l=Math.min(l,c);continue}i[h]++;let m=this.data[u*8],g=this.data[u*8+2];this.close[h].g.getAttribute("iA").setXYZW(f,m,Math.min(this.data[u*8+1]+.6,t(m,g)-.12),g,this.data[u*8+3]),this.close[h].g.getAttribute("iB").set(this.data.subarray(u*8+4,u*8+8),f*4)}this.swap.value.set(l*.82,l),this.close.forEach(({mesh:c,cast:u,g:h},f)=>{c.visible=u.visible=i[f]>0,h.instanceCount=i[f],h.getAttribute("iA").needsUpdate=h.getAttribute("iB").needsUpdate=!0})}dispose(){this.color.dispose(),this.lean.dispose();for(let e of[...this.parts,...this.shade])e.geometry.dispose(),e.material.dispose()}},Go=(n,e)=>Math.floor((e+2e3)/32)*1e3+Math.floor((n+1400)/32);or();var Up=`uniform float uFall;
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
vec3 petal = sort == 5 ? vec3(0.13, 0.045, 0.34) : sort == 6 ? vec3(0.60, 0.085, 0.26) : sort == 7 ? vec3(0.76, 0.75, 0.69) : sort == 8 ? vec3(0.78, 0.50, 0.05) : sort == 9 ? vec3(0.50, 0.035, 0.04) : vec3(0.36, 0.22, 0.56);
leaf = vec3(0.050, 0.092, 0.026) * (0.45 + 1.15 * (t.r * 0.72 + t.g * 0.28));
skin = mix(leaf, petal * (0.50 + 0.65 * t.r) * (0.85 + 0.3 * vSort.y), sprig ? smoothstep(0.34, 0.42, fract(t.g * 5.0 + vUv.x * 0.3)) * smoothstep(0.12, 0.42, vLow) : 0.0);
}
if (sprig && much > 0.0) {
vec3 petal = sort == 1 ? (vSort.y < 0.45 ? vec3(0.66, 0.17, 0.32) : vSort.y < 0.75 ? vec3(0.74, 0.69, 0.68) : vec3(0.56, 0.08, 0.19))
: mix(vSort.y < 0.62 ? vec3(0.17, 0.06, 0.42) : vec3(0.76, 0.74, 0.71), vSort.y < 0.62 ? vec3(0.28, 0.06, 0.30) : vec3(0.68, 0.33, 0.05), uFall);
skin = mix(skin, petal * (0.55 + 0.6 * t.r), smoothstep(1.0 - much - 0.06, 1.0 - much + 0.06, fract(t.g * 5.0 + vUv.x * 0.3)) * smoothstep(0.1, 0.4, vLow));
}
Skin s = Skin(skin, sprig ? normalize(n + (vec3(t.g, t.r, fract(t.g * 7.0)) - 0.5) * 0.9) : n, (sprig ? 0.34 : 0.12) + 0.66 * smoothstep(0.0, 0.85, vLow) * (sprig ? 1.0 : 0.4), 0.0, 0.0, 0.06, vec3(0.0));
s.through = sprig ? 0.25 : 0.0;
color = vec4(finish(shade(s, vPos, n, toEye), vPos), 1.0);
}
`;var Dp=`
uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;
uniform vec3 uEyeBed;
uniform float uGrown;
uniform vec2 uFade;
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
float c = cos(iB.y), s = sin(iB.y), far_ = uGrown * smoothstep(uFade.y, uFade.x, distance(iA.xyz, uEyeBed));
float a = atan(aPos.z, aPos.x), lump = 1.0 + 0.13 * sin(a * 2.0 + iB.w * 40.0) + 0.09 * sin(a * 5.0 + iB.w * 90.0);
vec3 p = aPos * vec3(iB.x * lump, iA.w * (1.0 + 0.10 * sin(a * 3.0 + iB.w * 17.0)), iB.x * lump) + aOut * (0.06 + 0.25 * min(iB.x, iA.w)), n = normalize(aNor);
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
`;var Fp=`in vec3 vPos;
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
`;var Ip=`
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
`;var Ll=n=>n.rich?130:n.name==="mid"?60:42,Tr=1.15;function Np(n,e){let t=[],i=[],r=[],o=[],s=[],l=(f,m,g,x,p,d)=>(t.push(...f),i.push(...m),r.push(...g),o.push(x,p,d),t.length/3-1);for(let f=0;f<2;f++)for(let m=0;m<e;m++){let g=m/e*Math.PI*2,x=f?.62:0,p=f?.6:.7;l([Math.cos(g)*p,x,Math.sin(g)*p],[Math.cos(g),.4*f,Math.sin(g)],[0,0,0],0,0,0)}l([0,.84,0],[0,1,0],[0,0,0],0,0,0);for(let f=0;f<e;f++){let m=(f+1)%e;s.push(f,f+e,m,m,f+e,m+e,f+e,2*e,m+e)}let c=7,u=()=>(c=c*16807%2147483647)/2147483647;for(let f=0;f<n;f++){let m=1-(f+.5)/n*1.12,g=f*2.39996,x=Math.sqrt(Math.max(.02,1-m*m)),p=[x*Math.cos(g),Math.max(.12,m),x*Math.sin(g)],d=.8+.18*u(),v=[p[0]*d,Math.max(.1,m*d*.96),p[2]*d],_=Math.hypot(...p),y=p.map(O=>O/_+(u()-.5)*1.1),S=.8+.5*u(),A=u()*6.28,T=Math.hypot(...y),L=y.map(O=>O/T),w=Math.hypot(L[2],L[0])||1,M=[L[2]/w,0,-L[0]/w],P=[L[1]*M[2]-L[2]*M[1],L[2]*M[0]-L[0]*M[2],L[0]*M[1]-L[1]*M[0]],D=Math.cos(A)*S,F=Math.sin(A)*S,N=[];for(let[O,k]of[[-1,-1],[1,-1],[1,1],[-1,1]])N.push(l(v,p.map(X=>X/_),[0,1,2].map(X=>M[X]*(O*D-k*F)+P[X]*(O*F+k*D)),O*.5+.5,k*.5+.5,1));s.push(N[0],N[1],N[2],N[0],N[2],N[3])}let h=new tt;return h.setAttribute("aPos",new we(new Float32Array(t),3)),h.setAttribute("aNor",new we(new Float32Array(i),3)),h.setAttribute("aOut",new we(new Float32Array(r),3)),h.setAttribute("aUv",new we(new Float32Array(o),3)),h.setIndex(s),h}var Hi=(n,e,t)=>{let i=Math.sin(n*127.1+e*311.7+t*74.7)*43758.5453;return i-Math.floor(i)},Pl=(n,e)=>Math.floor(n/8)*1e4+Math.floor(e/8),kp=(n,e)=>Hi(Math.floor(n/6.5+.3*Math.sin(e/5)),Math.floor(e/6.5+.3*Math.sin(n/5)),3),va=class{mesh;rocks;stones=new fi;sa;far;many;g=new fi;a;b;eye={value:new C};last=new C(NaN,0,0);room;reach;edges=null;wide=1;cell=1;keep=new Set;dug=new Set;real=new Map;sown=new Map;kinds=null;constructor(e){this.reach=Ll(e),this.room=e.rich?3600:e.name==="mid"?900:420;let t=e.rich?Np(52,7):Np(18,5);for(let[r,o]of Object.entries(t.attributes))this.g.setAttribute(r,o);this.g.setIndex(t.index),this.g.setAttribute("iA",this.a=new Vt(new Float32Array(this.room*4),4).setUsage(nn)),this.g.setAttribute("iB",this.b=new Vt(new Float32Array(this.room*4),4).setUsage(nn)),this.g.instanceCount=0,this.mesh=new Ye(this.g,Mt(Dp,Up,{uEyeBed:this.eye,uGrown:Ne.uMarks,uFade:{value:new ye(this.reach*.7,this.reach*.98)}},{side:at})),this.mesh.frustumCulled=!1,this.mesh.visible=!1,this.mesh.renderOrder=2,this.far=e.rich?240:70,this.many=e.rich?1600:260;let i=new ks(1,e.rich?1:0);this.stones.setAttribute("aPos",i.getAttribute("position")),this.stones.setIndex(Array.from({length:i.getAttribute("position").count},(r,o)=>o)),this.stones.setAttribute("iA",this.sa=new Vt(new Float32Array(this.many*4),4).setUsage(nn)),this.stones.instanceCount=0,this.rocks=new Ye(this.stones,Mt(Ip,Fp,{uEyeBed:this.eye,uGrown:Ne.uMarks,uFade:{value:new ye(this.far*.75,this.far*.98)}})),this.rocks.frustumCulled=!1,this.rocks.visible=!1,this.rocks.renderOrder=2}ground(e,t){this.edges=e,this.wide=(wt-Te)/t,this.cell=t,this.last.x=NaN}leave(e,t,i){for(let r=0;r+1<t.length;r+=2)this.keep.add(t[r]*1e4+t[r+1]),this.dug.add(t[r]*1e4+t[r+1]);for(let r=0;r+3<i.length;r+=4){let o=Pl(i[r],i[r+1]),s=this.real.get(o);s?s.push(i[r],i[r+1],i[r+2],i[r+3]):this.real.set(o,[i[r],i[r+1],i[r+2],i[r+3]])}for(let r=0;r+1<e.length;r+=2)for(let o=-2;o<=2;o++)for(let s=-2;s<=2;s++)this.keep.add(Math.round(e[r]+s)*1e4+Math.round(e[r+1]+o));this.last.x=NaN}sow(e){for(let t=0;t+4<e.length;t+=5){let i=Pl(e[t],e[t+1]),r=this.sown.get(i)??[];r.push(e[t],e[t+1],e[t+2],e[t+3],e[t+4]),this.sown.set(i,r)}this.last.x=NaN}at(e,t,i){let r=(e-Te)/this.cell-.5,o=(t-Ce)/this.cell-.5,s=Math.floor(r),a=Math.floor(o),l=r-s,c=o-a,u=this.edges,h=(a*this.wide+s)*4+i,f=this.wide*4;return((u[h]*(1-l)+u[h+4]*l)*(1-c)+(u[h+f]*(1-l)+u[h+f+4]*l)*c-128)/8}strew(e,t,i){let r=Math.sqrt(Math.max(0,t)),o=[],s=wt-Te;if(this.kinds&&t>0){for(let a=Math.max(1,Math.floor(e.z-r-Ce));a<=Math.min(It-Ce-2,e.z+r-Ce);a++)for(let l=Math.max(1,Math.floor(e.x-r-Te));l<=Math.min(s-2,e.x+r-Te);l++)if(this.kinds[a*s+l]===10)for(let c=0;c<2;c++){let u=Hi(l,a,11+c),h=Te+l+Hi(l,a,21+c),f=Ce+a+Hi(l,a,31+c),m=(h-e.x)**2+(f-e.z)**2;m>t||c&&u>.75||this.at(h,f,2)<.15||this.at(h,f,0)>-.3||this.at(h,f,1)>-.3||this.at(h,f,3)>-.3||o.push([m,h,i(h,f),f,c?.18+.18*u:u>.72?.5+.3*(u-.72)/.28:.3+.24*u])}}o.length>this.many&&(o.sort((a,l)=>a[0]-l[0]).length=this.many),o.forEach((a,l)=>this.sa.setXYZW(l,a[1],a[2],a[3],a[4])),this.stones.instanceCount=o.length,this.rocks.visible=o.length>0,this.sa.clearUpdateRanges(),this.sa.addUpdateRange(0,o.length*4),this.sa.needsUpdate=!0}crowded(e,t){for(let i of[-1.2,1.2])for(let r of[-1.2,1.2]){let o=this.real.get(Pl(e+i,t+r));if(o){for(let s=0;s<o.length;s+=4)if(Math.hypot(o[s]-e,o[s+1]-t)<o[s+3]+.2)return!0}}return!1}follow(e,t,i){if(this.eye.value.copy(e),!this.edges)return;let r=e.y-t(e.x,e.z),o=this.reach**2-r**2,s=this.far**2-r**2;if(this.mesh.visible=o>0&&this.g.instanceCount>0,this.rocks.visible=s>0&&this.stones.instanceCount>0,Math.max(o,s)<=0||this.last.distanceTo(e)<this.reach*.07||(this.last.copy(e),this.strew(e,s,t),o<=0))return;let a=Math.sqrt(o),l=[];for(let c=Math.floor((e.z-a)/8);c<=(e.z+a)/8;c++)for(let u=Math.floor((e.x-a)/8);u<=(e.x+a)/8;u++){let h=this.real.get(u*1e4+c),f=this.sown.get(u*1e4+c);if(f)for(let m=0;m<f.length;m+=5){let g=f[m],x=f[m+1],p=(g-e.x)**2+(x-e.z)**2;p<=o&&l.push([p,g,t(g,x),x,f[m+2],f[m+3],Hi(g,x,1)*6.283,5+f[m+4],Hi(g,x,5)])}if(h)for(let m=0;m<h.length;m+=4){let g=h[m],x=h[m+1],p=(g-e.x)**2+(x-e.z)**2;if(p>o||this.dug.has(Math.round(g)*1e4+Math.round(x))||this.at(g,x,0)>0||this.at(g,x,1)>0||this.at(g,x,3)>0)continue;let d=t(g,x),v=Hi(g,x,1),_=kp(g,x);if(i(g,x)>d+2.6)continue;let y=h[m+2]>1.5||_<.5?0:_<.68?3:_<.84?1:4;l.push([p,g,d,x,h[m+2],h[m+3],v*6.283,y,y===1?(_-.68)/.16:v])}}for(let c=Math.floor((e.z-a)/Tr);c<=(e.z+a)/Tr;c++)for(let u=Math.floor((e.x-a)/Tr);u<=(e.x+a)/Tr;u++){let h=kp((u+.5)*Tr,(c+.5)*Tr),f=Hi(u,c,4);if(f>.9)continue;let m=Hi(u,c,1),g=(u+.5+(m-.5)*.55)*Tr,x=(c+.5+(Hi(u,c,2)-.5)*.55)*Tr,p=(g-e.x)**2+(x-e.z)**2;if(p>o||g<Te+4||x<Ce+4||g>wt-4||x>It-4||this.kinds?.[Math.floor(x-Ce)*(wt-Te)+Math.floor(g-Te)]===10)continue;let d=this.at(g,x,2),v=d<1.1;if(d<.3||this.at(g,x,0)>-.3||this.at(g,x,1)>-1||this.at(g,x,3)>-.3||this.keep.has(Math.round(g)*1e4+Math.round(x))||this.crowded(g,x))continue;let _=t(g,x);if(i(g,x)>_+1.5&&i(g+2.4,x)>_+1.5&&i(g-2.4,x)>_+1.5&&i(g,x+2.4)>_+1.5&&i(g,x-2.4)>_+1.5)continue;let y=v?h<.45?2:0:h<.62?0:h<.8?3:4;l.push([p,g,_,x,v?.18+.12*m:.36+.26*m,v?.34+.16*f:.44+.22*f,m*6.283,y,v?Math.min(1,h/.45):m])}l.length>this.room&&(l.sort((c,u)=>c[0]-u[0]).length=this.room),l.forEach((c,u)=>{this.a.setXYZW(u,c[1],c[2],c[3],c[4]),this.b.setXYZW(u,c[5],c[6],c[7],c[8])}),this.g.instanceCount=l.length,this.mesh.visible=l.length>0;for(let c of[this.a,this.b])c.clearUpdateRanges(),c.addUpdateRange(0,l.length*4),c.needsUpdate=!0}dispose(){for(let e of[this.mesh,this.rocks])e.geometry.dispose(),e.material.dispose()}};la();or();or();var $g=new je,Vo=new Float64Array(16),zp=.5;function Qg(n){let e=$g.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse).elements;for(let t=0;t<4;t++)for(let i=0;i<4;i++)Vo[t*4+i]=e[i*4+3]+(t&1?-1:1)*e[i*4+(t>>1)]}var Ni=class n extends Ye{isBatchedMesh=!0;_multiDrawInstances=null;_colorsTexture=null;colorTexture=null;_multiDrawStarts;_multiDrawCounts;_multiDrawCount=0;parts;off;before=()=>{};box=null;constructor(e,t,i,r){super(e,t);let o=i.at.length/2;this.parts=i,this.off=r??new Uint8Array(o),this._multiDrawStarts=new Int32Array(o),this._multiDrawCounts=new Int32Array(o),this.onBeforeRender=(s,a,l)=>{this.before(),this.pick(l)}}one(e,t){return new n(this.geometry,t,{at:this.parts.at.slice(e*2,e*2+2),box:this.parts.box.slice(e*6,e*6+6)})}place(){let e=this.matrixWorld.elements;return this.parts.box.map((t,i)=>t*e[i%3*5]+e[12+i%3]+(i%6<3?-zp:zp))}pick(e){let t=this.box??=this.place(),{at:i}=this.parts,{off:r,_multiDrawStarts:o,_multiDrawCounts:s}=this,a=this.geometry.index.array.BYTES_PER_ELEMENT,l=0,c=-1;Qg(e);for(let u=0;u<r.length;u++){if(r[u]||!i[u*2+1])continue;let h=!1;for(let g=0;g<16&&!h;g+=4){let x=Vo[g],p=Vo[g+1],d=Vo[g+2],v=u*6;h=x*t[x>0?v+3:v]+p*t[p>0?v+4:v+1]+d*t[d>0?v+5:v+2]+Vo[g+3]<0}if(h)continue;let f=i[u*2],m=i[u*2+1];f===c?s[l-1]+=m:(o[l]=f*a,s[l++]=m),c=f+m}this._multiDrawCount=l}};El();la();var Bp=`
uniform sampler2D uGroundFar;
uniform sampler2DArray uGroundNear;
uniform highp usampler2D uKind;
uniform sampler2D uKindEdge;
uniform float uKindSharp;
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
near = (near * 255.0 - 128.0) / 32.0;
if (show >= 1.0) return near;
}
vec2 uv = (p - uArea.xy) / uArea.zw, ux = dx / uArea.zw, uy = dy / uArea.zw;
vec4 far = textureGrad(uGroundFar, uv, ux, uy);
if (uGroundNew < 1.0) far = mix(textureGrad(uGroundFirst, uv, ux, uy), far, uGroundNew);
return mix((far * 255.0 - 128.0) / 8.0, near, show);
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
else if (kind == 4u) { s.color = vec3(0.150, 0.080, 0.290) * (0.92 + 0.16 * fine); s.normal = flat_; s.through = 0.0; }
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
vec2 j = abs(fract(p / 1.52) - 0.5) * 1.52;
float joint = close * smoothstep(0.012 + px, 0.0, min(0.76 - j.x, 0.76 - j.y));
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
`;var Op=`uniform mat4 modelMatrix;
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
if (vPart > 0.5 && vPart < 2.5) {
float away = distance(uEye, vPos);
float steep = max(0.12, (uEye.y - vPos.y) / max(away, 0.1));
p.xyz = mix(p.xyz, uEye, min(0.5, ((0.09 + away * 0.0004) / steep) / max(away, 0.1)));
}
gl_Position = projectionMatrix * viewMatrix * p;
}
`;var Gp=`in vec3 vPos;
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
bool crossing = vLook.x > 4.5 && vLook.x < 5.5;
if (vLook.x > 5.5) {
vec3 loose = vLook.x < 6.5 ? vec3(0.400, 0.376, 0.299) : vLook.x < 7.5 ? vec3(0.675, 0.620, 0.524) : vLook.x < 8.5 ? vec3(0.140, 0.092, 0.071) : vec3(0.105, 0.135, 0.058);
s.color = loose * (0.72 + 0.50 * tex(4, vPos.xz / 1.3).r);
} else if (vLook.x > 3.5 && !crossing) s.color = stone;
else {
vec3 dark = crossing ? vec3(0.100, 0.052, 0.038) : vLook.x < 0.5 ? vec3(0.120, 0.058, 0.040) : vLook.x < 1.5 ? vec3(0.150, 0.092, 0.070) : vLook.x < 2.5 ? vec3(0.262, 0.212, 0.158) : vec3(0.210, 0.200, 0.185);
vec3 pale = crossing ? vec3(0.340, 0.150, 0.098) : vLook.x < 0.5 ? vec3(0.420, 0.170, 0.106) : vLook.x < 1.5 ? vec3(0.262, 0.172, 0.132) : vLook.x < 2.5 ? vec3(0.392, 0.325, 0.250) : vec3(0.360, 0.345, 0.320);
s.color = mix(dark, pale, t.r) * (0.90 + 0.20 * mid);
s.normal = normalize(up + vec3(t.z - 0.5, 0.0, t.w - 0.5) * 0.45 * close);
float wide = max(vLook.z, vLook.z > 0.0 ? f * 0.9 : 0.0);
s.color = mix(s.color, stone, vLook.z > 0.0 ? 1.0 - clamp((deep - wide) / f + 0.5, 0.0, 1.0) : 0.0);
}
float steep = vLook.x > 5.5 ? 0.0 : smoothstep(0.78, 0.70, lean.y);
if (steep > 0.0) {
vec3 bump, wall = bank(vPos, ax, ay, lean, bump);
s.color = mix(s.color, wall, steep);
s.normal = normalize(mix(s.normal, bump, steep));
}
color = vec4(finish(shade(s, vPos, up, toEye), vPos), clamp(deep / f + 0.5, 0.0, 1.0) * uMarks);
}
`;var Vp=`uniform mat4 viewMatrix;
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
vLook = vec4(aLook.x, radians(aLook.y), aLook.z / 100.0, aSide.y);
float away = distance(uEye, aPos);
gl_Position = projectionMatrix * viewMatrix * vec4(mix(aPos, uEye, (0.04 + away * 0.003) / max(away, 0.1)), 1.0);
}
`;var nv=`uniform mat4 modelMatrix;
uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;
in vec4 aPos;
void main() { gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4(aPos.xyz, 1.0); }`;function Hp(n){let e=new tt;e.setAttribute("aPos",new we(n.pos,4)),e.setAttribute("aNor",new we(n.nor,4)),e.setAttribute("aUv",new we(n.uv,2)),e.setAttribute("aWall",new we(n.wall,4)),e.setAttribute("aSurf",new we(n.surf,4)),e.setIndex(new we(n.idx,1));let t=1e9,i=-1e9,r=1e9,o=-1e9,s=1e9,a=-1e9;for(let l=0;l<n.pos.length;l+=4)t=Math.min(t,n.pos[l]),i=Math.max(i,n.pos[l]),r=Math.min(r,n.pos[l+1]),o=Math.max(o,n.pos[l+1]),s=Math.min(s,n.pos[l+2]),a=Math.max(a,n.pos[l+2]);return e.boundingSphere=new ci(new C((t+i)/2,(r+o)/2,(s+a)/2),Math.hypot(i-t,o-r,a-s)/2),e}function Ul(n){let e=new tt;e.setAttribute("aPos",new we(n.pos,3)),e.setAttribute("aNor",new we(n.nor,2)),e.setIndex(new we(n.idx,1));let t=1e9,i=-1e9,r=1e9,o=-1e9,s=1e9,a=-1e9;for(let l=0;l<n.pos.length;l+=3)t=Math.min(t,n.pos[l]),i=Math.max(i,n.pos[l]),r=Math.min(r,n.pos[l+1]),o=Math.max(o,n.pos[l+1]),s=Math.min(s,n.pos[l+2]),a=Math.max(a,n.pos[l+2]);return e.boundingSphere=new ci(new C((t+i)/2,(r+o)/2,(s+a)/2),Math.hypot(i-t,o-r,a-s)/2),e}var Dl=1.35,Wp=1.25,Xp=1.9,ov=()=>{},sv={at:new Uint32Array(0),box:new Float32Array(0)},Ho=class{mesh;tiles;alone=new Map;casters=new Map;constructor(e,t,i,r){this.mesh=new Ni(e,t,r),this.mesh.matrixAutoUpdate=!1,this.tiles=i.map(o=>o[0])}hide(e){this.tiles.forEach((t,i)=>this.mesh.off[i]=+e.has(t)),this.mesh.visible=this.mesh.off.includes(0)}part(e,t){return this.single(this.alone,e,t,this.mesh.material)}cast(e,t,i){return this.single(this.casters,e,t,i)}single(e,t,i,r){let o=this.tiles.indexOf(t);if(e.has(t)||o<0||!this.mesh.parts.at[o*2+1])return e.get(t)??null;let s=this.mesh.one(o,r);return s.matrixAutoUpdate=!1,s.matrix.copy(this.mesh.matrix),s.matrixWorldNeedsUpdate=!0,s.renderOrder=this.mesh.renderOrder,s.visible=!1,e.set(t,s),i.add(s),s}},xa=class{scene=new _i;meta;building;ground;onChange=()=>{};onSigns=()=>{};onSignsShow=()=>{};wait=!1;changes=0;dropped=0;depth;casters;heights;home=[];tops;models=[];grounds=[];paving=av();pavingFade=Fl(this.paving);paves=[];paveOf=new Map;modelCasts=[];blockOf=new Map;held=new Map;core=new Set;last=null;buildingFade;groundFade;early;gl;gone=!1;due=!1;asked=new Set;pictures;layers;freeLayers=[];q;loader;has;hasNear;cost=new Map;constructor(e,t,i,r,o){this.meta=e.meta,this.q=t,this.gl=o,this.early=t.name==="high"?new Map:null,this.loader=i,this.casters=r,this.heights=e.heights,this.tops=e.tops,this.has=new Set(e.meta.tiles),this.hasNear=new Set(e.meta.near),e.meta.tiles.forEach((h,f)=>this.cost.set(h,[e.meta.cost[f][0]*100,e.meta.cost[f][1]*100])),this.scene.matrixWorldAutoUpdate=!0,this.building=Qd(e.styles),this.buildingFade=Fl(this.building),this.depth=$d(nv);let[s,a]=e.meta.far,l=this.picture(e.ground,sp);for(let h=16;h<a;h+=32)for(let f=16;f<s;f+=32)e.kind[h*s+f]!==yl&&this.home.push([Te+f,Ce+h]);for(let h=0;h<a;h+=4)for(let f=0;f<s;f+=4)e.kind[h*s+f]!==yl&&this.core.add(Math.floor(h/Qe)*Lt+Math.floor(f/Qe));for(let h of this.core)this.has.has(h)||this.core.delete(h);let c=new yi(e.kind,s,a,ur,ft);c.internalFormat="R8UI",c.minFilter=c.magFilter=mt,c.unpackAlignment=1,c.needsUpdate=!0,this.makeRoom(),this.layers=new yi(new Uint8Array(Lt*Er*2),Lt,Er,fr,ft),this.layers.unpackAlignment=1,this.layers.minFilter=this.layers.magFilter=mt,this.layers.needsUpdate=!0,this.ground=Mt(Op,Bp,{uPlants:{value:Ll(t)},uGroundFar:{value:l},uGroundFirst:{value:l},uGroundNew:{value:1},uGroundNear:{value:this.pictures},uKind:{value:c},uKindEdge:{value:this.picture(null,1)},uKindSharp:{value:0},uTileLayer:{value:this.layers},uArea:{value:new Je(Te,Ce,wt-Te,It-Ce)}}),this.groundFade=Fl(this.ground);for(let h of[this.buildingFade,this.groundFade,this.pavingFade]){let f=new Ni(new tt,h,sv);f.visible=!1,this.scene.add(f)}for(let h of e.blocks){let f=new Ho(Ul(h.ground),this.ground,h.groundTiles,h.ground.parts);f.mesh.renderOrder=5,this.grounds.push(f),this.scene.add(f.mesh);let m=h.model?this.stand(h.x,h.z,h.model,h.modelTiles):null;for(let[g]of h.groundTiles)this.blockOf.set(g,[f,m])}let u=new Ni(Ul(e.apron),this.ground,e.apron.parts);u.matrixAutoUpdate=!1,u.frustumCulled=!1,u.renderOrder=6,this.scene.add(u)}stand(e,t,i,r){let o=new Ho(Hp(i),this.building,r,i.parts),s=new Ni(o.mesh.geometry,this.depth,i.parts,o.mesh.off);for(let a of[o.mesh,s])a.matrixAutoUpdate=!1,a.position.set(e,0,t),a.scale.setScalar(1/sa),a.updateMatrix();return this.models.push(o),this.modelCasts.push(s),this.scene.add(o.mesh),this.casters.add(s),o}makeRoom(){let e=this.q.keep?this.core.size:this.q.pictures,t=new Ri(null,Bo,Bo,e);t.minFilter=t.magFilter=ut,t.generateMipmaps=!1,t.source.dataReady=!1,t.needsUpdate=!0,this.pictures=t,this.freeLayers=Array.from({length:e},(i,r)=>e-r)}put(e,t){let i=new yi(t,Bo,Bo,dt,ft);this.gl.copyTextureToTexture(i,this.pictures,null,new C(0,0,e-1)),i.dispose()}mark(e){this.layers.image.data.set([e.layer,Math.round(e.sharp*255)],e.tile*2),this.layers.needsUpdate=!0}picture(e,t){let[i,r]=this.meta.far,o=e?new yi(e,i/t,r/t,dt,ft):new yi(new Uint8Array(4),1,1,dt);return o.magFilter=ut,o.minFilter=e?Ut:ut,o.generateMipmaps=!!e,o.anisotropy=4,o.needsUpdate=!0,o}sharpen(e,t){let i=this.ground.uniforms;t&&(i.uKindEdge.value=this.picture(t,1),i.uKindSharp.value=1),i.uGroundFar.value=this.picture(e,aa),i.uGroundNew.value=0,this.onChange(!1)}groundAt(e,t,i=!1){let r=Math.floor((e-Te)/Qe),o=Math.floor((t-Ce)/Qe),s=r>=0&&o>=0&&r<Lt&&o<Er?this.held.get(o*Lt+r):void 0;if(!s)return Nn(this.heights,e,t);let a=s.terrain.at(e,t);if(i||s.firm>=1)return a;let l=Nn(this.heights,e,t);return l+(a-l)*s.firm*s.firm*(3-2*s.firm)}nearCampus(e,t,i){let r=1e9,o=this.home[0];if(!o)return[e,t];for(let a of this.home){let l=Math.hypot(a[0]-e,a[1]-t);if(!(l>=r)&&(r=l,o=a,r<=i))return[e,t]}let s=i/r;return[o[0]+(e-o[0])*s,o[1]+(t-o[1])*s]}topAt(e,t){let i=(wt-Te)/Ii+1,r=Math.round((e-Te)/Ii),o=Math.round((t-Ce)/Ii);return r<0||o<0||r>=i||o>=this.tops.length/i?this.groundAt(e,t):Math.max(this.tops[o*i+r],this.groundAt(e,t))}hit(e,t,i=9e3){let r=e.clone(),o=0,s=0;for(let a=0;a<160;a++){r.copy(e).addScaledVector(t,o);let l=r.y-this.groundAt(r.x,r.z);if(l<.02){let c=s,u=o;for(let h=0;h<14;h++){let f=(c+u)/2;r.copy(e).addScaledVector(t,f),r.y>this.groundAt(r.x,r.z)?c=f:u=f}return r}if(s=o,o+=Math.max(.4,l*(t.y<-.3?.9:.6)),o>i||t.y>=0&&r.y>70)return null}return null}sees(e,t,i){let r=Math.hypot(t-e.x,i-e.z),o=this.groundAt(t,i)+4;for(let s=3;s<r-25;s+=2){let a=s/r;if(this.topAt(e.x+(t-e.x)*a,e.z+(i-e.z)*a)>e.y+(o-e.y)*a+.5)return!1}return!0}touch(e,t){let i=this.hit(e,t),r=e.clone(),o=i?i.distanceTo(e):3e3,s=t.y<0?Math.max(0,(e.y-95)/-t.y):0;for(let a=0;a<700&&s<o;a++){if(r.copy(e).addScaledVector(t,s),r.y<this.topAt(r.x,r.z)-.3){let l=Math.max(0,s-Math.max(1,s*.004)),c=s;for(let u=0;u<8;u++){let h=(l+c)/2;r.copy(e).addScaledVector(t,h),r.y>this.topAt(r.x,r.z)-.3?l=h:c=h}return r}s+=Math.max(1,s*.004)}return i}stream(e,t,i=null){this.last={eye:e.clone(),at:t.clone(),goal:i&&{eye:i.eye.clone(),at:i.at.clone()}},this.show(e,t),this.fetch(e,t,i)}again(){this.last&&!this.gone&&this.stream(this.last.eye,this.last.at,this.last.goal)}away(e,t,i){let r=Te+(e%Lt+.5)*Qe,o=Ce+(Math.floor(e/Lt)+.5)*Qe,s=Math.max(0,t.y-this.groundAt(r,o)),a=l=>Math.hypot(Math.max(0,Math.abs(l.x-r)-Qe/2),Math.max(0,Math.abs(l.z-o)-Qe/2));return Math.min(Math.hypot(a(t),s*.9),Math.hypot(a(i),t.distanceTo(i)*.85))}show(e,t){let{tileReach:i,groundReach:r,closeReach:o,budget:s}=this.q,a=[...this.held.values()].map(h=>[this.away(h.tile,e,t),h]).sort((h,f)=>h[0]-f[0]),l=this.wait||a.some(([,h])=>h.t<1),c=[],u=0;if(a.forEach(([h,f],m)=>{let[g,x]=this.cost.get(f.tile),p=f.level,d=(_,y)=>u+_<=s*(y?1.15:1),v=0;!f.leaving&&h<i*(p>0?Dl:1)&&(m<4||d(g,p>0))&&(v=h<r*(p>1?Dl:1)?2:1,u+=g,f.near&&v===2&&h<o*(p>2?Dl:1)&&d(x,p>2)&&(v=3,u+=x)),v!==p&&c.push([f,v])}),l||!c.length)return void(this.due=c.length>0);this.due=!1;for(let[h,f]of c)this.change(h,f);this.farBlocks(),this.casts(),this.onChange(!0)}fetch(e,t,i){let{tileReach:r,closeReach:o,budget:s,pictures:a,keep:l}=this.q,c=[...this.has].map(h=>{let f=this.away(h,e,t);return{t:h,here:f,d:i?this.away(h,i.eye,i.at):f}}).sort((h,f)=>h.d-f.d),u=0;if(c.forEach(({t:h,here:f,d:m},g)=>{let x=this.held.get(h),[p,d]=this.cost.get(h),v=Math.min(m,f),_=l&&this.core.has(h),y=(L,w)=>u+L<=s*(w?1.15:1);if(!(_||g<(x||l?a:a-2)&&(g<4||y(p,!!x)))){x&&(!i||f>o)&&(x.leaving=!0);return}let A=m<r*Wp,T=m<o*Wp&&y(p+d,!!x?.near);if(A&&(u+=p+(T?d:0)),!x){A&&(_||l||this.held.size+[...this.asked].filter(L=>L[0]==="t").length<a)&&this.askTile(h);return}x.leaving=!_&&(v>r*Xp||x.leaving&&!A),T&&!x.near?this.askNear(h):!l&&x.near&&x.level<3&&x.t>=1&&v>o*Xp&&this.dropNear(x)}),this.rest.length&&this.asked.size<2){for(let{t:h}of c)if(this.core.has(h)&&(this.held.has(h)?this.held.get(h).near||this.askNear(h):this.askTile(h),this.asked.size>1))break}for(let h of this.held.values())if(h.leaving)return this.onChange(!1)}get rest(){return this.q.keep?[...this.core].filter(e=>!this.held.has(e)||this.hasNear.has(e)&&!this.held.get(e).near):[]}askTile(e){this.request(`t${e}`,()=>this.loader.tile(e,this.q.groundLevel,this.core.has(e)).then(t=>this.addTile(t)))}askNear(e){this.hasNear.has(e)&&this.request(`n${e}`,()=>this.loader.near(e).then(t=>this.addNear(t)))}request(e,t){this.asked.has(e)||this.asked.size>=4||(this.asked.add(e),t().catch(()=>new Promise(i=>setTimeout(i,3e3))).finally(()=>{this.asked.delete(e),this.again()}))}get loading(){return this.asked.size>0}get busy(){return this.asked.size>0||this.fading||this.rest.length>0}get fading(){if(this.due||this.ground.uniforms.uGroundNew.value<1)return!0;for(let e of this.held.values())if(e.t<1||e.leaving||e.firm<1||e.sharp!==(e.layer?1:0))return!0;return!1}tick(e){let t=e/pl,i=this.ground.uniforms,r=!1;i.uGroundNew.value<1&&(i.uGroundNew.value=Math.min(1,i.uGroundNew.value+t),r=!0,i.uGroundNew.value===1&&(i.uGroundFirst.value.dispose(),i.uGroundFirst.value=i.uGroundFar.value));for(let o of[...this.held.values()]){let s=o.layer&&!o.leaving?1:0;o.sharp!==s&&(o.sharp=s?Math.min(1,o.sharp+t):Math.max(0,o.sharp-t),this.mark(o),r=!0);let a=o.leaving?0:1;o.firm!==a&&(o.firm=a?Math.min(1,o.firm+t):Math.max(0,o.firm-t),r=!0),o.t<1?(o.t=Math.min(1,o.t+t),(o.level===3||o.from===3)&&this.onSignsShow(o.tile,o.level===3?o.t:1-o.t),o.t===1&&this.settle(o),r=!0):o.leaving&&o.level===0&&o.sharp===0&&o.firm===0&&this.dropTile(o)}return r}made(e,t){let[i,r]=this.blockOf.get(e.tile);return[t>1?e.ground:i.part(e.tile,this.scene),t>1?e.pave:this.paveOf.get(e.tile)?.part(e.tile,this.scene),t>2&&e.near?e.near.mesh:t?e.mid?.mesh:r?.part(e.tile,this.scene)].filter(o=>!!o)}change(e,t){let i=this.made(e,e.level),r=this.made(e,t),o=(s,a)=>{let l=s.material===this.ground?this.groundFade:s.material===this.paving?this.pavingFade:this.buildingFade;s.material=l,s.visible=!0,s.before=()=>{l.uniforms.uFade.value.set(e.t,a),l.uniformsNeedUpdate=!0}};e.from=e.level,e.level=t,e.t=0,this.changes++;for(let s of r)i.includes(s)||o(s,1);for(let s of i)r.includes(s)||o(s,-1);t===3&&e.near.signs.length&&this.onSigns(e.tile,e.near.signs)}settle(e){let t=this.made(e,e.level);for(let i of new Set([...this.made(e,e.from),...t,e.ground,...e.pave?[e.pave]:[]]))i.material=i.material===this.groundFade?this.ground:i.material===this.pavingFade?this.paving:i.material===this.buildingFade?this.building:i.material,i.before=ov,i.visible=t.includes(i)&&(i===e.ground||i===e.pave||i===e.mid?.mesh||i===e.near?.mesh);e.from===3&&e.level<3&&this.onSigns(e.tile,null),this.farBlocks(),this.casts(),this.onChange(!1)}farBlocks(){let e=new Set,t=new Set;for(let i of this.held.values()){let r=i.t<1?Math.max(i.level,i.from):i.level;r>1&&e.add(i.tile),r>0&&t.add(i.tile)}for(let i of[...this.grounds,...this.paves])i.hide(e);for(let i of this.models)i.hide(t)}casts(e=!1){for(let t of this.held.values()){let i=this.q.fineShadows&&t.level===3&&!!t.near,r=!e&&t.level>0,o=this.blockOf.get(t.tile)[1]?.cast(t.tile,this.casters,this.depth);o&&(o.visible=!e&&t.level===0&&t.t<1&&t.from>0),t.near&&(t.near.cast.visible=r&&i),t.mid&&(t.mid.cast.visible=r&&!i)}this.modelCasts.forEach((t,i)=>t.visible=this.models[i].mesh.visible)}place(e,t){let i=Hp(e),r=new Ni(i,this.building,e.parts),o=new Ni(i,this.depth,e.parts);for(let s of[r,o])s.matrixAutoUpdate=!1,s.position.set(Te+(t%Lt+.5)*Qe,0,Ce+(Math.floor(t/Lt)+.5)*Qe),s.scale.setScalar(1/ko),s.updateMatrix(),s.visible=!1;return this.scene.add(r),this.casters.add(o),{mesh:r,cast:o}}addTile(e){if(this.held.has(e.tile)||this.gone)return;let t=new Ni(Ul(e.ground),this.ground,e.ground.parts);t.matrixAutoUpdate=!1,t.renderOrder=4,t.visible=!1,this.scene.add(t);let i=e.paving&&new Ni(qp(e.paving),this.paving,e.paving.parts);i&&(i.matrixAutoUpdate=!1,i.renderOrder=4,i.visible=!1,this.scene.add(i));let r=0;e.picture&&this.freeLayers.length&&(r=this.freeLayers.pop(),this.put(r,e.picture),this.early?.set(e.tile,e.picture));let o={tile:e.tile,ground:t,pave:i,mid:e.model?this.place(e.model,e.tile):null,near:null,terrain:e.terrain,layer:r,sharp:0,firm:0,level:0,from:0,t:1,leaving:!1};this.held.set(e.tile,o),this.mark(o),this.onChange(!1)}lay(e){for(let t of e){let i=new Ho(qp(t),this.paving,t.tiles,t.parts);i.mesh.renderOrder=4,this.paves.push(i),this.scene.add(i.mesh);for(let[r]of t.tiles)this.paveOf.set(r,i)}this.farBlocks(),this.onChange(!1)}addNear(e){let t=this.held.get(e.tile);t&&!t.near&&!this.gone&&(t.near={...this.place(e.model,e.tile),signs:e.signs})}throwOut(e){e&&(this.scene.remove(e.mesh),this.casters.remove(e.cast),e.mesh.geometry.dispose())}dropNear(e){this.throwOut(e.near),e.near=null}dropTile(e){this.dropNear(e),this.throwOut(e.mid),this.scene.remove(e.ground),e.ground.geometry.dispose(),e.pave&&(this.scene.remove(e.pave),e.pave.geometry.dispose()),e.layer&&this.freeLayers.push(e.layer),e.layer=e.sharp=0,this.mark(e),this.early?.delete(e.tile),this.held.delete(e.tile),this.dropped++}use(e){let t=this.q.keep!==e.keep?this.pictures:null;if(this.q=e,t){this.makeRoom();for(let i of this.held.values())i.layer&&(i.layer=this.freeLayers.pop(),this.put(i.layer,this.early.get(i.tile)),this.mark(i));this.ground.uniforms.uGroundNear.value=this.groundFade.uniforms.uGroundNear.value=this.pictures,t.dispose()}this.early=null,this.again()}empty(){for(let e of[...this.held.values()])e.t=1,e.from=e.level,this.settle(e),e.level===3&&this.onSigns(e.tile,null),e.level=0,this.dropTile(e);this.farBlocks(),this.casts()}farOnly(e){if(e)for(let t of this.models)t.hide(new Set);else this.farBlocks();this.casts(e),this.onChange(!0)}stats(){let e=[...this.held.values()];return{tiles:e.length,close:e.filter(t=>t.near).length,drawn:e.filter(t=>t.level>0).length,campus:this.core.size,left:this.rest.length,changes:this.changes,dropped:this.dropped}}dispose(){this.gone=!0;for(let e of[...this.held.values()])this.dropTile(e);this.scene.traverse(e=>e.geometry?.dispose()),this.pictures.dispose(),this.layers.dispose();for(let e of["uGroundFar","uKind","uKindEdge"])this.ground.uniforms[e].value.dispose();this.building.uniforms.uStyles.value.dispose();for(let e of[this.building,this.buildingFade,this.ground,this.groundFade,this.paving,this.pavingFade])e.dispose();this.depth.dispose()}};function av(){let n=Mt(Vp,Gp);return n.transparent=!0,n.depthWrite=!1,n}function qp(n){let e=new tt;return e.setAttribute("aPos",new we(n.pos,3)),e.setAttribute("aLook",new we(n.look,3)),e.setAttribute("aSide",new we(n.side,2)),e.setIndex(new we(n.idx,1)),e.boundingSphere=new vi().setFromArray(n.pos).getBoundingSphere(new ci),e}function Fl(n){return new Di({glslVersion:Ai,vertexShader:n.vertexShader,fragmentShader:`#define FADE
${n.fragmentShader}`,uniforms:{...n.uniforms,uFade:{value:new ye(1,1)}},side:n.side,transparent:n.transparent,depthWrite:n.depthWrite})}var ar=()=>new Promise(n=>{let e=new MessageChannel;e.port1.onmessage=()=>n(),requestAnimationFrame(()=>e.port2.postMessage(0)),setTimeout(n,120)}),Kp=()=>Vr[new URLSearchParams(location.search).get("quality")];function lv(n){let e=Kp();if(e)return e;let t=matchMedia("(pointer: coarse)").matches,i=Math.min(screen.width,screen.height)<820,r=navigator.deviceMemory??8;return n.capabilities.maxTextureSize<8192||r<=3?Vr.low:t||i&&(r<8||(navigator.hardwareConcurrency??8)<=4)?Vr.mid:Vr.high}var Il=class{kind="3d";gl;canvas;host;setup;q;loader;world;trees;beds;lamps=null;sun;rig;pad;cover={top:0,right:0,bottom:0,left:0};pins;signs;lines=null;surfaces;sky;front=new _i;handlers={};raf=0;last=0;dirty=!0;ratio=1;slow=0;fast=0;lastMoved=0;faced=1e9;settled=!0;dead=!1;waiting;marksIn=!1;live=!1;puck=null;litAt=0;route=null;playing=!1;playedTo=0;pickMaterial=null;pickTarget=null;pageLook;frames=[];constructor(e){this.setup=e,this.host=e.host,this.pageLook={...e.look??cl},this.canvas=document.createElement("canvas"),this.canvas.style.cssText="position:absolute;inset:0;width:100%;height:100%;display:block;outline:none;opacity:0;transition:opacity .5s ease",this.canvas.setAttribute("aria-hidden","true"),this.gl=new Uo({canvas:this.canvas,antialias:!0,alpha:!1,stencil:!1,powerPreference:"high-performance",failIfMajorPerformanceCaveat:!/[?&]software=1/.test(location.search)}),this.gl.toneMapping=ti,this.gl.outputColorSpace=ii,this.gl.autoClear=!1,this.gl.info.autoReset=!1,this.gl.shadowMap.enabled=!1,this.q=lv(this.gl),this.loader=new ha(new URL(e.base,location.href).href)}async start(){let{host:e,loading:t}=this.setup;this.setLight("day"),Ne.uMarks.value=0;let i=this.loader.campus(this.q.farCell,this.setup.early);t?.(.1),this.surfaces=await dl(this.gl,this.q.surface,ar),Ne.uSurfaces.value=this.surfaces.texture,t?.(.3),this.trees=new ga(this.gl,this.q),await this.trees.bake(ar);let r=await i;return t?.(.7),this.sun=new ia(this.gl,this.q),await ar(),this.world=new xa(r,this.q,this.loader,this.sun.scene,this.gl),this.world.onChange=o=>{o&&(this.sun.stale=!0),this.dirty=!0,this.wake()},await ar(),this.trees.plant(r.trees,r.realTrees),this.sun.before=this.trees.casting,this.world.scene.add(...this.trees.parts),this.beds=new va(this.q),this.beds.kinds=r.kind,this.world.scene.add(this.beds.mesh,this.beds.rocks),this.sun.scene.add(...this.trees.shade),this.sky=fl(Mt(`in vec2 aCorner;
out vec2 vAt;
void main() { vAt = aCorner; gl_Position = vec4(aCorner, 1.0, 1.0); }`,Xd,{uUnproject:{value:new je}})),this.sky.material.depthWrite=!1,this.sky.renderOrder=10,this.world.scene.add(this.sky),e.append(this.canvas),e.tabIndex<0&&(e.tabIndex=0),this.rig=new $s(e,this.world,this.pageLook,this.setup.reducedMotion,{tap:(o,s)=>this.tap(o,s),grab:()=>this.grabbed(),moved:()=>this.wake(),land:(o,s,a)=>this.emit("land",{x:o,z:s,heading:a}),rise:()=>{this.setMode("fly",void 0,Vd)}}),this.pad=new Qs({sticks:o=>this.push(o),press:o=>this.emit("button",{button:o})}),this.pins=new fa(e,o=>{let s=this.pins.get(o);s&&this.emit("pick",{place:o,x:s.x,z:s.z,screenX:0,screenY:0})},()=>{this.dirty=!0,this.wake()}),this.signs=new da(this.gl),this.world.scene.add(this.signs.group),this.world.onSigns=(o,s)=>this.signs.set(o,s),this.world.onSignsShow=(o,s)=>this.signs.show(o,s),this.resize(),this.rig.apply(),this.gl.extensions.has("KHR_parallel_shader_compile")?await this.gl.compileAsync(this.world.scene,this.rig.camera):this.gl.compile(this.world.scene,this.rig.camera),await ar(),this.sun.drawFar(),this.sun.follow(new C(this.pageLook.x,25,this.pageLook.z),400,!0),await ar(),this.canvas.addEventListener("webglcontextlost",this.lost),this.canvas.addEventListener("webglcontextrestored",this.found),document.addEventListener("visibilitychange",this.wake),this.live=!0,this.draw(),this.canvas.style.opacity="1",t?.(1),this.wake(),this.emit("ready",{}),this.loader.ground().then(o=>{this.dead||(this.world.sharpen(o.far,o.kinds),this.beds.ground(o.far,aa))},()=>{}),this.loader.marks().then(o=>{if(this.dead)return;this.lines=new ua(o,this.q),this.world.scene.add(this.lines.mesh),this.world.lay(o.paving);let s=Ep(o.iron);this.world.scene.add(s.mesh),this.q.fineShadows&&this.sun.scene.add(s.cast),this.sun.stale=!0,this.beds.leave(o.spots,o.bare,o.shrubs),this.beds.sow(o.blooms),this.lamps=o.lamps,this.lightLamps(),this.marksIn=!0,this.dirty=!0,this.wake()},()=>{this.marksIn=!0}),this.gauge(),this}async gauge(){if(Kp())return;let e=this.gl.getContext(),t=navigator.connection,i=navigator.deviceMemory??8,r=new Uint8Array(4);for(let o=0;o<4&&!this.dead;o++){await new Promise(h=>setTimeout(h,o?12e3:900));for(let h=0;h<40&&(this.rig.busy||this.world.loading||document.hidden);h++)await new Promise(f=>setTimeout(f,250));if(this.dead)return;let s=[];for(let h=0;h<6&&!this.dead;h++){let f=performance.now();this.draw(),e.readPixels(0,0,1,1,e.RGBA,e.UNSIGNED_BYTE,r),h&&s.push(performance.now()-f),await ar()}if(this.dead)return;let a=s.sort((h,f)=>h-f)[2],{bytes:l,ms:c}=this.loader.traffic,u=l*8/Math.max(1,c)/1e3;if(this.gauged={frame:a,megabits:u},a>30){let h=Vr[this.q.name==="high"?"mid":"low"];return this.settleFor({...this.q,tileReach:h.tileReach,groundReach:h.groundReach,closeReach:h.closeReach,budget:h.budget,maxRatio:Math.min(this.q.maxRatio,1.5)})}if(this.q.name!=="high"||a>9||i<8||t?.saveData||e.getParameter(e.MAX_ARRAY_TEXTURE_LAYERS)<this.world.stats().campus)return this.settleFor(this.q);if(l>3e5&&u>8)return this.settleFor(Vr.top)}this.dead||this.settleFor(this.q)}gauged=null;settleFor(e){this.q=e,this.world.use(e)}get calm(){return!this.world.busy&&!this.sun.fading&&!this.rig.busy&&Ne.uMarks.value===1}on(e,t){let i=this.handlers[e]??=new Set;return i.add(t),()=>{i.delete(t)}}emit(e,t){for(let i of this.handlers[e]??[])i(t)}grabbed(){this.playing=!1,this.emit("grab",{})}wake=()=>{!this.raf&&this.live&&!this.dead&&!document.hidden&&(this.last=performance.now(),this.raf=requestAnimationFrame(this.frame))};frame=e=>{if(this.raf=0,this.dead||document.hidden)return;let t=Math.min(.05,Math.max(.001,(e-this.last)/1e3));if(this.last=e,this.litAt){let a=Math.min(1,Math.max(0,(e-this.litAt-1500)/1200));Ne.uLift.value.y=1-.86*a*a*(3-2*a),a===1&&(this.litAt=0),a>0&&(this.dirty=!0)}this.marksIn&&Ne.uMarks.value<1&&(Ne.uMarks.value=Math.min(1,Ne.uMarks.value+t/.6),this.dirty=!0);let i=this.world.tick(t),r=this.sun.tick(t);(i||r)&&(this.dirty=!0);let o=this.rig.tick(e,t);o&&(this.lastMoved=e,this.settled=!1,this.pace(t)),(o||this.dirty)&&this.draw();let s=this.rig.pose().heading;Math.abs(s-this.faced)>.01&&this.emit("heading",{heading:this.faced=s}),(this.rig.mode==="walk"||this.told)&&this.tellWalk(),!this.raf&&(o||this.rig.busy||this.world.fading||this.sun.fading||this.dirty||this.marksIn&&Ne.uMarks.value<1||this.litAt||e-this.lastMoved<400)&&(this.raf=requestAnimationFrame(this.frame)),!this.settled&&!this.rig.busy&&e-this.lastMoved>180&&(this.settled=!0,this.sharpen(),this.emit("settle",this.look()))};pace(e){let t=Math.min(devicePixelRatio,this.q.maxRatio);this.frames.push(e*1e3),this.frames.length>240&&this.frames.shift(),e>.026?(this.slow++,this.fast=0):(this.fast++,this.slow=Math.max(0,this.slow-.34)),this.slow>4&&this.ratio>.8?(this.setRatio(Math.max(.8,this.ratio*.92)),this.slow=0):this.fast>150&&this.ratio<t&&(this.setRatio(Math.min(t,this.ratio*1.06)),this.fast=0)}setRatio(e){this.ratio=e,this.gl.setPixelRatio(e),this.dirty=!0}sharpen(){let e=Math.min(devicePixelRatio,this.q.maxRatio);if(this.ratio>=e)return;this.draw();let t=document.createElement("canvas");t.width=this.canvas.width,t.height=this.canvas.height,t.getContext("2d").drawImage(this.canvas,0,0),t.style.cssText="position:absolute;inset:0;width:100%;height:100%;pointer-events:none",t.setAttribute("aria-hidden","true"),this.canvas.after(t),this.gl.setPixelRatio(e),this.draw(),this.ratio=e,t.animate([{opacity:1},{opacity:0}],{duration:300,easing:"ease-out",fill:"forwards"}).finished.finally(()=>t.remove()),this.slow=2}draw(){this.dirty=!1;let{gl:e,rig:t,world:i}=this,r=t.camera;e.info.reset(),t.apply();let o=r.position,s=t.mode==="walk",a=s?new C(o.x,o.y-1.7,o.z):new C(t.look.x,i.groundAt(t.look.x,t.look.z),t.look.z);Ne.uEye.value.copy(o);let l=Math.min(1,Math.max(0,(58-r.fov)/20));if(Ne.uClear.value.set(1.8+l*(Math.min(11,t.look.distance*.42)-1.8),3+l*(Math.min(3,t.look.distance*.1)-3)),i.wait=this.sun.fading,i.stream(o,a,t.goal),this.lines?.follow(o,r,this.host.clientHeight*this.ratio),this.trees.follow(o,(c,u)=>i.groundAt(c,u)),this.beds.follow(o,(c,u)=>i.groundAt(c,u),(c,u)=>i.topAt(c,u)),Ne.uSun.value.y>0){let c=new C;r.getWorldDirection(c);let u=s?75:Math.min(700,Math.max(60,o.distanceTo(a)*.72)),h=s?a.clone().addScaledVector(c,45):a;this.sun.follow(h,u,this.relit),this.relit=!1}this.sky.material.uniforms.uUnproject.value=r.matrixWorld.clone().multiply(r.projectionMatrixInverse),e.setRenderTarget(null),e.clear(!0,!0,!1),e.render(i.scene,r),this.front.children.length&&e.render(this.front,r),this.pins.place(r,this.host.clientWidth,this.host.clientHeight,(c,u)=>i.groundAt(c,u),o,s?(c,u)=>i.sees(o,c,u):void 0)}look(){let e=this.rig;return e.mode!=="walk"?{...e.look}:{x:e.walk.x,z:e.walk.z,distance:0,heading:(e.walk.heading%360+360)%360,tilt:90+e.walk.pitch}}async moveTo(e,t){this.dead&&(t={...t,cut:!0}),this.rig.mode==="walk"&&await this.setMode("fly");let i=this.rig.flyTo(e,t);return this.wake(),i}show(e,t){if(e==="campus")return this.moveTo(this.fit(cl),t);if("building"in e){let i=this.world.meta.buildings.find(h=>h[0]===e.building);if(!i)return Promise.resolve("done");let[,r,o,s,a,l,c]=i,u=this.reach(Math.max(s*1.08,(l-a)*1.25));return this.moveTo({x:r,z:o,distance:u,...this.side({x:r,z:o,radius:s,low:a,high:l,front:c,inside:!0},u)},t)}if(e.points.length===1){let[i,r]=e.points[0],o=e.around??34,s=this.world.topAt(i,r),a=this.reach(o);return this.moveTo({x:i,z:r,distance:a,...this.side({x:i,z:r,radius:o*.5,low:s,high:s+Math.min(8,o*.35),front:null,inside:!1},a)},t)}return this.moveTo(this.frameAll(e.points,!!e.way),t)}frameAll(e,t){let i=Math.PI/180,r=this.rig.room(t?34:26),o=this.rig.look.heading,s=42,a=e.map(([u,h])=>new C(u,this.world.groundAt(u,h)+1,h)),l={x:0,z:0,distance:1e9,heading:o,tilt:s},c=1/0;for(let u of t?Array.from({length:24},(h,f)=>f*15):[o]){let h=u*i,f=(s-90)*i,m=new C(Math.sin(h)*Math.cos(f),Math.sin(f),-Math.cos(h)*Math.cos(f)),g=new C(Math.cos(h),0,Math.sin(h)),x=g.clone().cross(m),p=-1/0,d=1/0,v=-1/0,_=1/0;for(let P of a){let D=P.dot(g),F=P.dot(x),N=P.dot(m);p=Math.max(p,D-r.right*N),d=Math.min(d,D+r.left*N),v=Math.max(v,F-r.up*N),_=Math.min(_,F+r.down*N)}let y=Math.min((d-p)/(r.left+r.right),(_-v)/(r.up+r.down)),S=g.clone().multiplyScalar((d+p+(r.right-r.left)*y)/2).addScaledVector(x,(v+_+(r.up-r.down)*y)/2).addScaledVector(m,y),A=S.clone(),T=0;for(let P=0,D=a[0].y;P<3;P++,D=this.world.groundAt(A.x,A.z))A.copy(S).addScaledVector(m,T=(D-S.y)/m.y);let L=Math.abs((u-o+540)%360-180)/180,w=t&&a[0].dot(m)>a[a.length-1].dot(m)?.12:0,M=Math.max(T,90)*(1+.1*L+w);M<c&&([c,l]=[M,{x:A.x,z:A.z,distance:Math.max(90,T),heading:u,tilt:s}])}return l}reach(e){let t=this.host.clientWidth||1,i=this.host.clientHeight||1,r=Math.tan(38*Math.PI/360),o=Math.min(1,t/i*1);return Math.max(32,e/(r*o)*1.12)}aim=null;side(e,t){this.aim??=new js(this.world,()=>this.trees.data);let i=Ne.uSun.value;return this.aim.best(e,t,this.rig.look.heading,i)}fit(e){let t=this.host.clientWidth||1,i=this.host.clientHeight||1;return{...e,distance:e.distance*Math.min(1.9,Math.max(1,1.15/(t/i)))}}zoom(e){this.rig.zoomBy(.6**e),this.wake()}turn(e){this.rig.turnBy(e),this.wake()}north(){this.rig.mode!=="walk"&&this.moveTo({heading:0},{seconds:.6})}setCover(e){this.cover=e,this.rig.setCover(e),this.pins.setCover(e),this.wake()}setPins(e){this.pins.set(e),this.dirty=!0,this.wake()}highlight(e){let t=e?.building?this.world.meta.buildings.findIndex(i=>i[0]===e.building):-1;Ne.uLift.value.set(t,t<0?0:1,0,0),this.litAt=t<0?0:performance.now(),this.pins.highlight(e?.place??null),this.dirty=!0,this.wake()}setRoute(e){if(this.route&&(this.world.scene.remove(this.route.mesh),this.front.remove(this.route.ghost),this.route.mesh.geometry.dispose(),this.route.mesh.material.dispose(),this.route.ghost.material.dispose(),this.route=null),this.playing=!1,this.playedTo=0,this.mark(null),e&&e.line.length>=6){let{line:t,at:i}=Yp(e.line),r=i.length,o=new Float32Array(r*6),s=new Float32Array(r*6),a=[],l=new Float32Array(r*2),c=this.stairShare(e,t,i);for(let d=0;d<r;d++){let v=Math.max(0,d-1),_=Math.min(r-1,d+1),y=t[_*3]-t[v*3],S=t[_*3+2]-t[v*3+2],A=Math.hypot(y,S)||1;for(let T of[0,1])o.set([t[d*3],this.world.groundAt(t[d*3],t[d*3+2],!0)>t[d*3+1]?this.world.groundAt(t[d*3],t[d*3+2],!0):t[d*3+1],t[d*3+2]],(d*2+T)*3),s.set([-S/A*(T?1:-1),y/A*(T?1:-1),i[d]],(d*2+T)*3),l[d*2+T]=c[d];d+1<r&&a.push(d*2,d*2+1,d*2+2,d*2+2,d*2+1,d*2+3)}let u=new tt;u.setAttribute("aPos",new we(o,3)),u.setAttribute("aSide",new we(s,3)),u.setAttribute("aStair",new we(l,1)),u.setIndex(a);let h={value:0},f=d=>{let v=Mt(jd,Kd,{uGhost:{value:d?1:0},uProgress:h,uLength:{value:i[r-1]}},{side:at});v.transparent=!0,v.depthWrite=!1,v.depthTest=!d;let _=new Ye(u,v);return _.frustumCulled=!1,_.renderOrder=d?1:8,_},m=f(!1),g=f(!0);this.world.scene.add(m),this.front.add(g);let x=0,p=e.steps.map((d,v)=>{let _=e.line[d.point*3],y=e.line[d.point*3+2],S=x,A=1e9;for(let T=x;T<r;T++){let L=Math.hypot(t[T*3]-_,t[T*3+2]-y);if(L<A)[A,S]=[L,T];else if(A<3&&L>A+12)break}return x=v===e.steps.length-1?r-1:S,{point:x,heading:d.heading}});this.route={line:t,at:i,steps:p,mesh:m,ghost:g,progress:h}}this.dirty=!0,this.wake()}mark(e,t=2.6){if(!e)return void(this.puck&&(this.puck.visible=!1));if(!this.puck){let r=new tt,o=Mt(Yd,qd,{uAt:{value:new Je},uSize:{value:1}},{side:at});r.setAttribute("aPos",new we(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),r.setIndex([0,1,2,0,2,3]),o.transparent=!0,o.depthWrite=o.depthTest=!1,this.puck=new Ye(r,o),this.puck.frustumCulled=!1,this.puck.renderOrder=3,this.front.add(this.puck)}let i=this.puck.material.uniforms;this.puck.visible=!0,i.uAt.value.set(e.x,this.world.groundAt(e.x,e.z),e.z,e.heading*Math.PI/180),i.uSize.value=t}stairShare(e,t,i){let r=new Float32Array(i.length);for(let[o,s]of e.stairs){let a=[e.line[o*3],e.line[o*3+2]],l=[e.line[s*3],e.line[s*3+2]],c=(u,h)=>{let f=0,m=1e9;for(let g=0;g<i.length;g++){let x=Math.hypot(t[g*3]-u,t[g*3+2]-h);x<m&&([m,f]=[x,g])}return f};for(let u=c(a[0],a[1]);u<=c(l[0],l[1]);u++)r[u]=1}return r}along(e){let{line:t,at:i}=this.route,r=i[i.length-1],o=Math.min(r,Math.max(0,e)),s=1;for(;s<i.length-1&&i[s]<o;)s++;let a=(o-i[s-1])/Math.max(.001,i[s]-i[s-1]),l=f=>t[(s-1)*3+f]+(t[s*3+f]-t[(s-1)*3+f])*a,c=s;for(;c<i.length-1&&i[c]<o+14;)c++;let u=l(0),h=l(2);return{x:u,y:l(1),z:h,heading:Math.atan2(t[c*3]-u,-(t[c*3+2]-h))*180/Math.PI}}clear(e,t,i,r,o){let s=i*Math.PI/180,a=this.world.groundAt(e,t)+1.5;for(let l=o;l>6;l-=6){let c=Math.sin(l*Math.PI/180),u=Math.cos(l*Math.PI/180),h=!0;for(let f=3;f<=r+2&&h;f+=2.5)h=this.world.topAt(e-Math.sin(s)*f*c,t+Math.cos(s)*f*c)<a+f*u-1;if(h)return l}return 6}showStep(e,t){let i=this.route,r=i?.steps[e];if(!i||!r)return Promise.resolve("done");this.playing=!1;let o=Math.min(i.line.length/3-1,r.point);this.mark({x:i.line[o*3],z:i.line[o*3+2],heading:r.heading});let s=i.at[i.at.length-1],{x:a,z:l}=this.along(Math.max(Math.min(9,s*.3),Math.min(s-Math.min(10,s*.3),i.at[o]))),c=r.heading*Math.PI/180,u=r.heading,h=0,f=-1/0;for(let m of[0,20,-20,40,-40,60,-60,80,-80]){let g=Math.min(this.clear(a,l,r.heading+m,66,62),this.clear(a+Math.sin(c)*12,l-Math.cos(c)*12,r.heading+m,74,62)),x=g-Math.abs(m)*.42;x>f&&([f,u,h]=[x,r.heading+m,g])}return this.moveTo({x:a,z:l,heading:u,distance:66,tilt:h},t)}previewRoute(e){if(this.playing=e,!e)return this.rig.stop();let t=this.route;if(!t)return;let i=t.at[t.at.length-1],r=this.playedTo>=.995?0:this.playedTo,o=Math.min(70,Math.max(9,i/13))*(1-r);(async()=>{let s=this.along(r*i),a={x:s.x,z:s.z,heading:s.heading,distance:78,tilt:this.clear(s.x,s.z,s.heading,78,64)};if(await this.moveTo(a)!=="done"||!this.playing)return;let l=s.heading,c=a.tilt,u=0;await this.rig.follow(o,f=>{let m=r+(1-r)*(f<.04?f*f*12.5+0:f),g=this.along(Math.min(1,m)*i),x=(f-u)*o;u=f,l+=(((g.heading-l)%360+540)%360-180)*(1-Math.exp(-x*1.6));let p=64;for(let v of[0,12,26]){let _=this.along(Math.min(1,m)*i+v);p=Math.min(p,this.clear(_.x,_.z,l,78,64))}c+=(p-c)*(1-Math.exp(-x*(p<c?2.4:.8))),this.rig.setLook({x:g.x,z:g.z,heading:l,distance:78,tilt:c}),this.mark({x:g.x,z:g.z,heading:g.heading},3),t.progress.value=m*i,this.playedTo=m;let d=0;t.steps.forEach((v,_)=>{t.at[Math.min(t.at.length-1,v.point)]<=m*i+6&&(d=_)}),this.emit("progress",{at:m,step:d})})==="done"&&(this.playing=!1,this.playedTo=1,this.emit("progress",{at:1,step:t.steps.length-1}))})(),this.wake()}setMe(e){this.pins.setMe(e),this.dirty=!0,this.wake()}setWalks(e){this.rig.walks=e}take(e){let t=this.rig.take(e);return this.wake(),t}tellWalk(){let e=this.rig,t=e.mode==="walk"?e.foot():null,i=!e.busy;if(!t||!e.walks)return void(this.told=null);let r=this.told,{x:o,z:s}=e.walk;r&&r.still===i&&Math.hypot(r.x-o,r.z-s)<(i?.05:.4)||(this.told={x:o,z:s,still:i},this.emit("walk",{x:o,z:s,heading:e.walk.heading,exits:e.walks.exits(t),still:i}))}told=null;setMode(e,t,i){let r=this.rig.mode,o=this.rig.setMode(e,t,{},i);return r!==e&&this.emit("mode",{mode:e}),this.wake(),o}setSeason(e){Ne.uFall.value=e==="fall"?1:0,this.dirty=!0,this.wake()}relit=!1;setDaylight(e){this.setLight(e),this.relit=!0,this.world.farOnly(!0),this.sun.drawFar(),this.world.farOnly(!1),this.dirty=!0,this.wake()}lightLamps(){!this.lamps||!Ne.uNight.value||Ne.uLamps.value||(Ne.uLamps.value=tp(this.lamps,[Te,Ce,wt-Te,It-Ce],(e,t)=>this.world.groundAt(e,t,!0)))}setLight(e){let t=ep[e];Ne.uSun.value.copy(ip(t.sun));for(let[i,r]of[["uSunColor",t.sunColor],["uZenith",t.zenith],["uHorizon",t.horizon],["uBounce",t.bounce]])Ne[i].value.setRGB(...r,ii);Ne.uExposure.value=t.exposure,Ne.uSkyGain.value=t.sky,Ne.uNight.value=t.night,this.lightLamps(),Ne.uHaze.value=t.haze}push(e){this.rig.sticks=e,this.wake()}act(){let e=this.host.getBoundingClientRect(),t=this.cover,i=e.left+(e.width+t.left-t.right)/2,r=e.top+(e.height+t.top-t.bottom)/2;this.tap(i,this.rig.mode==="walk"&&!this.buildingAt(i,r)?r+e.height*.13:r)}tap(e,t){let i=this.pins.under(e,t),r=i===null?void 0:this.pins.get(i);if(i!==null&&r)return this.emit("pick",{place:i,x:r.x,z:r.z,screenX:e,screenY:t});let o=this.buildingAt(e,t),s=o?.startsWith("@")?o.slice(1):null,a=s===null?o:null,l=this.rig.groundUnder(e,t);if(s&&l)return this.emit("pick",{place:s,x:l.x,z:l.z,screenX:e,screenY:t});if(!(this.rig.mode==="walk"&&l&&(!a||l.distanceTo(this.rig.camera.position)<60)&&(this.rig.walkTo(l.x,l.z),this.wake(),!a)))if(a){let c=this.world.meta.buildings.find(u=>u[0]===a);this.emit("pick",{building:a,x:c[1],z:c[2],screenX:e,screenY:t})}else l&&this.emit("pick",{x:l.x,z:l.z,screenX:e,screenY:t})}buildingAt(e,t){let{gl:i,world:r,rig:o}=this,s=this.host.getBoundingClientRect(),a=o.camera;this.pickMaterial??=Mt(ea,`in vec3 vPos;
flat in float vWho;
out vec4 color;
void main() { float n = vWho + 1.0; color = vec4(mod(n, 256.0), floor(n / 256.0), 0.0, 255.0) / 255.0; }`),this.pickTarget??=new Rt(1,1,{format:dt,type:ft,generateMipmaps:!1});let l=a.projectionMatrix.clone(),c=s.width,u=s.height,h=(e-s.left)/c*2-1,f=1-(t-s.top)/u*2,m=a.projectionMatrix,g=m.elements;for(let S=0;S<4;S++){let A=g[S*4+3];g[S*4]=(g[S*4]-h*A)*c,g[S*4+1]=(g[S*4+1]-f*A)*u}let x=S=>S.material===r.building||S.material===r.buildingFade,p=r.scene.children.filter(S=>!x(S)&&S.visible),d=r.scene.children.filter(S=>x(S)),v=d.map(S=>S.material);p.forEach(S=>S.visible=!1),d.forEach(S=>S.material=this.pickMaterial),i.setRenderTarget(this.pickTarget),i.setClearColor(0,0),i.clear(!0,!0,!1),i.render(r.scene,a);let _=new Uint8Array(4);i.readRenderTargetPixels(this.pickTarget,0,0,1,1,_),i.setRenderTarget(null),p.forEach(S=>S.visible=!0),d.forEach((S,A)=>S.material=v[A]),a.projectionMatrix.copy(l);let y=_[0]+_[1]*256-1;return y>=r.meta.site.first&&y<6e4?`@${r.meta.site.ids[y-r.meta.site.first]??""}`:y>=0&&y<r.meta.buildings.length?r.meta.buildings[y][0]:null}lost=e=>{e.preventDefault(),cancelAnimationFrame(this.raf),this.raf=0,this.dead=!0,this.world.empty(),this.waiting=setTimeout(()=>this.dead&&this.emit("failed",{reason:"the graphics did not come back"}),4e3)};found=async()=>{clearTimeout(this.waiting);try{this.surfaces=await dl(this.gl,this.q.surface,ar),Ne.uSurfaces.value=this.surfaces.texture,await this.trees.bake(ar),this.world.farOnly(!0),this.sun.drawFar(),this.world.farOnly(!1),this.dead=!1,this.dirty=!0,this.wake()}catch(e){this.emit("failed",{reason:String(e)})}};resize(){let e=this.host.clientWidth||1,t=this.host.clientHeight||1;this.ratio=Math.min(devicePixelRatio,this.q.maxRatio),this.gl.setPixelRatio(this.ratio),this.gl.setSize(e,t,!1),this.dirty=!0,this.wake()}walkAlong(e,t){let{line:i,at:r}=Yp(e.flatMap(([u,h])=>[u,this.world.groundAt(u,h),h])),o=r[r.length-1],s=this.rig.walk,a=1,l=1,c=this.rig.follow(t,u=>{let h=u*o;for(;a<r.length-1&&r[a]<h;)a++;for(;l<r.length-1&&r[l]<h+7;)l++;let f=(h-r[a-1])/Math.max(.001,r[a]-r[a-1]);s.x=i[(a-1)*3]+(i[a*3]-i[(a-1)*3])*f,s.z=i[(a-1)*3+2]+(i[a*3+2]-i[(a-1)*3+2])*f;let m=Math.atan2(i[l*3]-s.x,-(i[l*3+2]-s.z))*180/Math.PI,g=((m-s.heading)%360+540)%360-180;u<.97&&(s.heading+=g*.06),s.pitch*=.95});return this.wake(),c}stats(){let e=this.gl.info,t=[...this.frames].sort((r,o)=>r-o),i=r=>t[Math.min(t.length-1,Math.floor(t.length*r))]??0;return{quality:this.q.name,bytes:this.loader.bytes,ratio:+this.ratio.toFixed(2),calls:e.render.calls,triangles:e.render.triangles,geometries:e.memory.geometries,textures:e.memory.textures,frame:{middle:i(.5),p95:i(.95),worst:i(1)},gauged:this.gauged,...this.world.stats()}}destroy(){this.dead=!0,clearTimeout(this.waiting),cancelAnimationFrame(this.raf),document.removeEventListener("visibilitychange",this.wake),this.setRoute(null),this.rig?.dispose(),this.pad?.dispose(),this.pins?.dispose(),this.signs?.dispose(),this.trees?.dispose(),this.beds?.dispose(),Ne.uLamps.value?.dispose(),Ne.uLamps.value=null,this.sun?.dispose(),this.world?.dispose(),this.surfaces?.dispose(),this.loader.destroy(),this.gl.dispose(),this.canvas.remove()}};function Yp(n){let e=[];for(let s=0;s<n.length;s+=3){let a=new C(n[s],n[s+1],n[s+2]);(!e.length||e[e.length-1].distanceTo(a)>.05)&&e.push(a)}let t=e;for(let s=0;s<2&&t.length>2;s++){let a=[t[0]];for(let l=0;l+1<t.length;l++){let c=t[l],u=t[l+1],h=Math.min(.25,2.2/Math.max(.01,c.distanceTo(u)));l>0&&a.push(c.clone().lerp(u,h)),l+2<t.length&&a.push(c.clone().lerp(u,1-h))}a.push(t[t.length-1]),t=a}let i=[],r=[],o=0;for(let s=0;s<t.length;s++)if(s){let a=t[s-1],l=t[s],c=a.distanceTo(l),u=Math.max(1,Math.ceil(c/2));for(let h=1;h<=u;h++){let f=a.clone().lerp(l,h/u);i.push(f.x,f.y,f.z),r.push(o+c*h/u)}o+=c}else i.push(t[0].x,t[0].y,t[0].z),r.push(0);return{line:new Float32Array(i),at:new Float32Array(r)}}var cv=n=>new Il(n).start(),HR=cv;export{HR as default,cv as makeView};
