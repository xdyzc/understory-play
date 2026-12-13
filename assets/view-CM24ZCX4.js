import{x as yt}from"./physics-CBR0zTtM.js";import{V as H,M as Xt,a as ze,E as we,Q as Vt,B as Ie,I as qo,b as Ro,c as de,d as As,e as jt,G as qt,f as Rs,g as Bs,S as Bo,D as ae,F as so,h as ke,i as Io,j as Kt,k as Ne,l as hs,W as ds,P as oo,m as fs,n as Is,C as Re,o as Oe,p as os,T as as,q as Eo,r as We,s as ao,O as Es,t as _s,u as _o,v as Uo,w as jo,x as Zo,R as Us,y as Le,z as js,U as Xo,A as Lo,H as Yo,L as Oo}from"./engine-8vOxlI_K.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))a(i);new MutationObserver(i=>{for(const o of i)if(o.type==="childList")for(const n of o.addedNodes)n.tagName==="LINK"&&n.rel==="modulepreload"&&a(n)}).observe(document,{childList:!0,subtree:!0});function e(i){const o={};return i.integrity&&(o.integrity=i.integrity),i.referrerPolicy&&(o.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?o.credentials="include":i.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function a(i){if(i.ep)return;i.ep=!0;const o=e(i);fetch(i.href,o)}})();const Zt=900,_=1/120,Be=[0,45,128,242,312,412,496,572,678,783,855],Te=[[48.5,69.5],[513,538],[638,665]],ue=[35,152,202,558,747],Ps=[102,285,477,611,693,815,875],Se=5;function Zs(s){for(const t of ue){const e=s-t;if(e>=-Se&&e<=0)return 1.05*((e+Se)/Se)**1.75;if(e>0&&e<3.5)return 1.05*(1-Y(e/3.5))}return 0}const ne=s=>ue.some(t=>s>=t-Se&&s<=t),I=(s,t,e)=>Math.max(t,Math.min(e,s)),Ge=(s,t,e)=>s+(t-s)*e;function Y(s){return s=I(s,0,1),s*s*(3-2*s)}function Mt(s){return()=>((s=Math.imul(1664525,s)+1013904223|0)>>>0)/4294967296}function $e(s){const t=s.length,e=[0],a=[0],i=[0],o=new Float64Array(t);for(let n=1;n<t;n++)e.push(s[n][0]-s[n-1][0]);for(let n=1;n<t-1;n++){const r=e[n],c=e[n+1],p=1/(2*(r+c)-r*a[n-1]);a.push(c*p),i.push((6*((s[n+1][1]-s[n][1])/c-(s[n][1]-s[n-1][1])/r)-r*i[n-1])*p)}for(let n=t-2;n>0;n--)o[n]=i[n]-a[n]*o[n+1];return n=>{let r=0,c=t-1;for(;c-r>1;){const u=r+c>>1;s[u][0]<n?r=u:c=u}const p=(n-s[r][0])/e[c],h=1-p;return s[r][1]*h+s[c][1]*p+((h**3-h)*o[r]+(p**3-p)*o[c])*e[c]**2/6}}const Wo=$e([[-32,-4],[-10,-3],[0,0],[9,1],[17,-2.8],[27,-9],[36,-6],[46,1],[52,2],[60,2],[68,2],[77,5],[85,10],[94,9],[105,0],[115,-4],[124,0],[137,7],[155,3],[190,0]]),Go=$e([[-32,7],[0,0],[11,-2],[21,-5.6],[31,-6.9],[39,-10.4],[46,-12],[50,-12.1],[55,-12.5],[65,-13.4],[69,-13.7],[73,-14.2],[82,-18.7],[92,-21],[98,-22.8],[103,-22.4],[112,-26.8],[121,-30],[137,-33],[160,-37],[190,-42]]),Ko=$e([[124,0],[137,7],[155,3],[178,-5],[201,2],[220,5],[242,-5],[260,-2],[282,6],[302,2],[320,-6],[333,0],[347,11],[360,2],[374,-7],[390,5],[402,9],[419,-6],[433,-11],[449,5],[464,9],[482,-3],[500,0],[513,4],[538,4],[550,3],[568,-5],[587,-9],[603,3],[620,10],[635,6],[643,5],[665,5],[680,1],[696,-8],[716,1],[730,8],[748,-3],[762,-7],[778,1],[789,6],[807,-5],[824,-8],[843,3],[860,1],[876,-5],[894,0],[940,2]]),Qo=$e([[124,-30],[137,-33],[155,-37],[180,-46],[218,-54],[266,-66],[301,-73],[326,-80],[372,-88],[420,-98],[460,-105],[501,-114],[515,-116],[536,-118],[558,-124],[589,-132],[626,-141],[637,-143],[664,-145],[690,-150],[725,-161],[755,-166],[795,-178],[820,-182],[855,-190],[898,-203],[942,-211]]),us=s=>s<137?Wo(s):Ko(s),Ho=[...ue,...Ps].map(s=>{const t=ue.includes(s)?14:9,e=us(s-2),a=(us(s+t)-e)/(t+2);return{lip:s,span:t,start:e,rate:a}});function Z(s){const t=us(s);for(const{lip:e,span:a,start:i,rate:o}of Ho){const n=s-e;if(n<=-10||n>=a+8)continue;const r=Y((n+10)/9)*Y((a+8-n)/9);return Ge(t,i+(n+2)*o,r)}return t}function fe(s){if(s<137)return Go(s)+Zs(s);let t=Qo(s)+Zs(s);for(const e of Ps)e<140||Math.abs(s-e)>7||(t+=1.12*Math.exp(-(((s-e)/3.1)**2)));return t}const Ts=[[124,1.26,1],[505,1.63,-1]].map(([s,t,e])=>({z:s,width:t,dir:e,x:Z(s),y:fe(s)-.105})),no=[];for(const s of Ts)for(let t=Math.floor(s.z-7);t<=s.z+7;t++)no[t]=s;const Ds=s=>no[Math.floor(s)];function pe(s,t){const e=t-s.x,a=s.z+.23*Math.sin(e*.81+s.z)+.105*Math.sin(e*1.63-s.z),i=s.width*(1+.093*Math.cos(e*1.37+s.z)+.05*Math.sin(e*3-s.z));return{center:a,width:i,level:s.y-.008*s.dir*e}}function $t(s,t){const e=Ds(s);if(!e||Math.abs(t-e.x)>9)return 100;const a=pe(e,t);return Math.abs(s-a.center)-a.width}function Fs(s,t,e){const{center:a,width:i,level:o}=pe(s,t),n=Math.abs(e-a)/i,r=.006*Math.sin(9*t+5*e)*Math.sin(7*e-t)+.009*Math.sin(3*t-4*e);return o-.067+.069*Math.min(1.6,n)**3+r-.024*Y((Math.sin(2*t+e)*Math.cos(e*3)-.45)*2)}function io(s,t,e){const a=Ds(t);if(!a)return s;const i=Z(t)+e,o=$t(t,i);if(o>4.5)return s;const n=Y((9.2-Math.abs(i-a.x))/1.8),r=t>a.z?6:5.2,c=Y((r-Math.abs(t-a.z))/(r-a.width-.65)),p=Fs(a,i,t),h=pe(a,i).level+.052+.022*Math.sin(i*4+t)*Y((Math.abs(e)-1.5)/2);return Ge(s,Ge(p,h,Y((o-.05)/.35)),n*c)}const le=s=>Ds(s)?(rt(s+.65)-rt(s-.65))/1.3:(fe(s+1)-fe(s-1))/2,zt=s=>Math.atan((Z(s+.6)-Z(s-.6))/1.2),ro=s=>(zt(s+1.25)-zt(s-1.25))/2.5,Ft=s=>Te.some(([t,e])=>s>=t&&s<=e);function Jo(s){for(const[t,e]of Te)if(s>t&&s<e)return Y((s-t)/5)*Y((e-s)/5);return 0}const co=-80,ns=Float32Array.from({length:4401},(s,t)=>{const e=co+t*.25,a=(zt(e+3.6)-zt(e-3.6))/7.2;let i=Y((Math.abs(a)-.012)/.079);for(const[o,n]of Te)i*=Y(Math.max(o-e,e-n)/4);for(const o of ue)i*=Y(Math.max(o-Se-e,e-o-1)/3.5);return Math.sign(a)*i});function lo(s){const t=I((s-co)*4,0,ns.length-2),e=Math.floor(t);return Ge(ns[e],ns[e+1],t-e)}function Ae(s,t){const e=lo(s),a=I(-Math.sign(e)*t,-1.6,2.3);return Math.abs(e)*(.095*a+.195*Math.max(0,a+.16)**2-.005)}function $o(s,t){return Math.atan((Ae(s,t-.05)-Ae(s,t+.05))/.1)}function mt(s){return Ft(s)?1.08:(1.39+.1*Math.sin(s*.35)+.08*Math.sin(s*.78)+Math.min(.55,Math.abs(ro(s))*4)+.19*Math.abs(lo(s))+(s>319&&s<500?.28:0))/Math.cos(zt(s))}function rt(s,t=0){return io(ho(s,t),s,t)}function ho(s,t){return fe(s)+(Ft(s)?0:(.028*Math.sin(s*1.1)+.009*Math.sin(s*2.3)+.018*t*t+Ae(s,t))*Y(Math.min(...Te.map(([e,a])=>Math.max(e-s,s-a,0)))/2))}function _t(s,t){const e=Math.abs(t)-mt(s),a=Z(s)+t,i=.42+.21*Math.sin(s*.51+a*.32)+.24*Math.sin(a*1.18-s*.57)+.13*Math.cos(a*2.8+s*.66)*Math.sin(2.22*s);return io(ho(s,I(t,-2.3,2.3))+Y((e+.21)/1.9)*(i+Math.min(10,Math.abs(t))*(.18+.14*Math.sin(.092*s+.16*a)+.16*Math.sign(t)*Math.sin(.16*s)))-Jo(s)*(5+Math.sin(a*.6)+Math.sin(s*.45)),s,t)}const me=s=>s>320&&s<500,La=s=>s<140?"林间小径":s<320?"风切长坡":s<500?"碎石回弯":s<700?"峡谷栈桥":"翠谷冲刺",fo=Array.from({length:12},(s,t)=>{const e=329+t*14.3;return{z:e,a:(t%2?1:-1)*(mt(e)-.12),r:.39+t%3*.057}}),uo=Array.from({length:260},(s,t)=>{const e=3.5*t+2;return{z:e,a:(t%2?1:-1)*(mt(e)+.59+.48*Math.sin(t*2.37)**2),r:.23+.18*Math.sin(t*4.6)**2}}).filter(({z:s,a:t})=>!Ft(s)&&$t(s,Z(s)+t)>.45),ts=new H(0,-1.061,-.084),ie=.172,he=.397,Ke=.382;class ta{angle=0;rate=0;reset(){this.angle=this.rate=0}advance(t,e,a,i,o){const n=!i&&!o&&a<.18&&e>.04&&t>.08,r=n?Math.min(10.6,2.1+t*.58)*(.56+.44*e):0;if(this.rate+=I(r-this.rate,-_*42,_*21),this.angle+=this.rate*_,!n&&this.rate===0){const c=Math.round(this.angle/Math.PI)*Math.PI-this.angle;this.angle+=I(c,-_*6,_*6)}this.angle%=2*Math.PI}}function po(s,t,e,a){const i=new H(.136*s,-ie*s*Math.sin(t),ie*s*Math.cos(t)).add(ts),o=.09*s*Math.sin(t-.65),n=new H(0,.091,-.073).applyAxisAngle(new H(1,0,0),o).add(i),r=new H(.116*s,-.469-.055*a,-.224+.057*e),c=n.clone().sub(r),p=c.length();c.normalize();const h=(p*p+he*he-Ke*Ke)/(2*p),u=new H(.128*s,0,1).projectOnPlane(c).normalize(),d=r.clone().addScaledVector(c,h).addScaledVector(u,Math.sqrt(Math.max(0,he*he-h*h)));return{hip:r,knee:d,ankle:n,pedal:i,tilt:o}}function mo(s,t,e,a){s[0].makeRotationX(t).setPosition(ts);for(const i of[-1,1]){const{hip:o,knee:n,ankle:r,pedal:c,tilt:p}=po(i,t,e,a),h=n.clone().sub(o).normalize(),u=r.clone().sub(n).normalize(),d=u.clone().cross(h).normalize(),m=i<0?1:4;s[m].makeBasis(d,h,d.clone().cross(h)).setPosition(o),s[m+1].makeBasis(d,u,d.clone().cross(u)).setPosition(n),s[m+2].makeRotationX(p).setPosition(c)}}const J=161,te=55,bt=.1,ge=J*te,ye=2*_,Xs=ye/bt,is=9.81,At=()=>new Float32Array(ge);function vo(s){const t=Mt(s.z*3919),e=[];for(let a=0;a<65;a++){const i=s.x+(t()-.5)*14.8,o=pe(s,i),n=o.center+(t()*2-1)*o.width;if(Math.abs(i-Z(n))<1.42)continue;const r=.09+.21*t()**2;e.push({x:i,z:n,y:Fs(s,i,n)-.018,rx:r,rz:r*(.63+.53*t()),ry:r*(.55+.33*t())})}return e}class ea{constructor(t,e){this.ford=t,this.rain=e,this.x0=t.x-(J-1)*bt/2,this.z0=t.z-(te-1)*bt/2;const a=vo(t);if(e){const i=Mt(317*t.z),o=(n,r,c)=>this.wakes.push({x:(n-this.x0)/bt,z:(r-this.z0)/bt,radius:c/bt,period:.74+i()*.91,offset:i()*2,spin:1.3+i()*1.5});for(const n of a)n.ry>.08&&o(n.x+t.dir*n.rx,n.z,.24+n.rx);for(let n=0;n<13;n++){const r=t.x+(n-6)*.47+i()*.24;o(r,pe(t,r).center+(i()-.5)*t.width*1.42,.44+i()*.31)}}for(let i=0;i<ge;i++){const o=this.x0+i%J*bt,n=this.z0+Math.floor(i/J)*bt;let r=Fs(t,o,n);for(const p of a){const h=1-((p.x-o)/p.rx)**2-((p.z-n)/p.rz)**2;h>0&&(r=Math.max(r,p.y+p.ry*Math.sqrt(h)))}this.bed[i]=r-t.y;const c=this.rest[i]=this.depth[i]=Math.max(0,pe(t,o).level+(e?.021:0)-r);this.qx[i]=c*this.current}}depth=At();qx=At();qz=At();foam=At();bed=At();displaced=At();rest=At();dh=At();du=At();dv=At();bubbles=At();u=At();v=At();speed=At();x0;z0;time=0;surfaceRevision=0;phase=0;wakes=[];stir(){for(const t of this.wakes){const e=this.time/t.period+t.offset,a=e%1,i=t.x+this.ford.dir*a*t.radius*1.65,o=t.z+.32*t.radius*Math.sin(e*2.31),n=t.spin*Math.sin(Math.PI*e)*ye,r=t.radius;for(let c=Math.max(1,Math.ceil(o-r));c<=Math.min(te-2,o+r);c++)for(let p=Math.max(1,Math.ceil(i-r));p<=Math.min(J-2,i+r);p++){const h=c*J+p,u=(p-i)/r,d=(c-o)/r,m=1-u*u-d*d;if(m<=0||this.depth[h]<.008)continue;const z=n*m*m*Math.abs(this.qx[h]);this.du[h]-=z*d,this.dv[h]+=z*u}}}get current(){return this.ford.dir*(this.rain?.82:.34)}sample(t,e){const a=(t-this.x0)/bt,i=(e-this.z0)/bt;if(a<0||i<0||a>=J-1||i>=te-1)return{depth:0,vx:0,vz:0};const o=Math.floor(a),n=Math.floor(i),r=o+n*J,c=a-o,p=i-n,h=m=>(m[r]*(1-c)+m[r+1]*c)*(1-p)+(m[r+J]*(1-c)+m[r+J+1]*c)*p,u=h(this.depth),d=Math.max(.002,u);return{depth:u,vx:h(this.qx)/d,vz:h(this.qz)/d}}tyre(t,e,a,i,o,n){this.surfaceRevision++;const r=(t-this.x0)/bt,c=(e-this.z0)/bt,p=Math.sin(a),h=Math.cos(a);for(let u=Math.max(1,Math.floor(c)-3);u<=Math.min(te-2,c+3);u++)for(let d=Math.max(1,Math.floor(r)-3);d<=Math.min(J-2,r+3);d++){const m=u*J+d,z=this.depth[m];if(z<5e-4)continue;const M=(d-r)*bt,w=(u-c)*bt,A=M*h-w*p,l=M*p+w*h,P=Math.max(0,1-(A/.112)**2-(l/.224)**2);this.displaced[m]=Math.max(this.displaced[m],.055*P);const v=Math.max(0,1-(A/.235)**2-(l/.27)**2)*Math.min(1.35,i*.065+n),f=v*(A*4.6-o*.42),g=v*(.24+n*l*3);this.qx[m]+=z*(h*f+p*g),this.qz[m]+=z*(h*g-p*f),this.foam[m]=Math.min(1,this.foam[m]+v*(.67+.33*Math.abs(o)))}}tick(){if(++this.phase%2)return;this.time+=ye,this.surfaceRevision++;const{depth:t,qx:e,qz:a,bed:i,displaced:o,dh:n,du:r,dv:c,u:p,v:h,speed:u,foam:d,bubbles:m}=this;n.fill(0),r.fill(0),c.fill(0),m.fill(0);for(let l=0;l<ge;l++){const P=1/Math.max(.001,t[l]);p[l]=I(e[l]*P,-1.45,1.45),h[l]=I(a[l]*P,-1.45,1.45),u[l]=Math.sqrt(is*t[l])}for(const l of[1,J]){const P=l===1?p:h,v=l===1?r:c;for(let f=0;f<ge-l;f++){const g=f+l;if(!t[f]&&!t[g]||l===1&&g%J===0)continue;const N=i[g]+o[g]-i[f]-o[f],S=Math.max(0,t[f]-Math.max(0,N)),y=Math.max(0,t[g]+Math.min(0,N));if(!S&&!y)continue;const x=Math.max(Math.abs(P[f])+u[f],Math.abs(P[g])+u[g]),T=Xs*.5*(S*(P[f]+x)+y*(P[g]-x)),b=T>0?f:g,k=T*p[b],D=T*h[b],F=T*d[b];n[f]-=T,n[g]+=T,r[f]-=k,r[g]+=k,c[f]-=D,c[g]+=D,m[f]-=F,m[g]+=F;const q=.25*is*Xs*(S*S-y*y);v[f]+=q,v[g]+=q}}const z=this.rain?.2:.66;this.rain&&this.stir();const M=this.rain?ye*is*.0125*this.ford.dir:0,w=this.time+this.ford.z,A=this.current*(this.rain?1+.095*Math.sin(w*2.4+.85*Math.sin(w*1.27))+.054*Math.sin(w*4.87):1);for(let l=0;l<ge;l++){const P=l%J;if(!P||P===J-1){const g=!P==this.ford.dir>0,N=l+(P?-1:1);t[l]=g?this.rest[l]:.92*t[N]+.08*this.rest[l],e[l]=t[l]*(g?A:p[N]),a[l]=g?0:t[l]*h[N],d[l]=g?0:d[N];continue}const v=Math.max(0,t[l]+n[l]);if(d[l]=v<.002?0:I((d[l]*t[l]+m[l])*.979/v+Math.max(0,n[l]-.002)*5,0,1),this.rain&&v>.006&&l>=J&&l<ge-J){const g=I((Math.abs(p[l])+.35*Math.abs(h[l]))/Math.max(.32,u[l])-.55,0,1),N=Math.max(0,p[l-1]-p[l+1]+h[l-J]-h[l+J]),S=Math.abs(p[l+J]-p[l-J])+Math.abs(h[l+1]-h[l-1]),y=g*(.47+2.8*S)+2.4*N;d[l]+=(1-d[l])*Math.min(.18,y*ye)}const f=v<5e-4?0:1/(1+ye*z*Math.hypot(p[l],h[l])*.07/Math.max(.01,v));e[l]=I((t[l]*p[l]+r[l]+v*M)*f,-1.4*v,1.4*v),a[l]=I((t[l]*h[l]+c[l])*f,-1.4*v,1.4*v),t[l]=v}o.fill(0)}}class sa{active;update(t,e){const a=Ts.find(i=>i.z-t<35&&t-i.z<14);a?(this.active?.ford!==a||this.active.rain!==e)&&(this.active=new ea(a,e)):this.active=void 0}at(t,e){const a=this.active;return a&&Math.abs(a.ford.z-e)<2.7&&$t(e,t)<.35?a:void 0}}const Ee=new H(0,-1.418,.71),oa=new H(0,-.522,.41).sub(Ee).normalize(),aa=new Xt;function go(s,t,e){return s.setFromMatrix4(aa.makeRotationAxis(oa,t*(.43-.27*e)))}const nt=(s=0,t=0,e=0)=>new H(s,t,e),Gt=128,be=4*Gt,ps=144,Me=[.58,he,Ke,.2,he,Ke,.2,.55,.43,.115,.55,.43,.115,.26],Qe=[.159,.096,.082,.062,.096,.082,.062,.1,.079,.061,.1,.079,.061,.149],yo=s=>Me[s]+2*Qe[s],ms=[[nt(0,-1.061,-.084),nt(0,-.86,.234),.041],[nt(0,-1.061,-.084),nt(0,-.61,-.317),.027],[nt(0,-.61,-.42),nt(0,-.61,-.214),.079],[nt(0,-.81,.031),nt(0,-.52,.41),.035]];function xo(s,t){return(t+Qe[s])/yo(s)}const xe=(s,t,e,a=nt(1))=>{const i=e.clone().sub(t).normalize(),o=a.clone().projectOnPlane(i).normalize();return s.makeBasis(o,i,o.clone().cross(i)).setPosition(t)},vs=(s,t)=>t.sub(Ee).applyMatrix3(s).add(Ee);function gs(){return Array.from({length:Me.length+ms.length},()=>new Xt)}function wo(s,t){xe(s[0],nt(0,-.47,-.225),nt(0,-.041,.203)),xe(s[13],nt(0,-.041,.203),nt(0,.268,.306));for(const e of[-1,1]){const a=e<0?7:10,i=nt(.238*e,-.237,-.206),o=nt(.568*e,-.654,.051),n=vs(t,nt(.37*e,-.504,.355)),r=vs(t,nt(.313*e,-.478,.456));xe(s[a],i,o),xe(s[a+1],o,n),xe(s[a+2],n,r)}}function Ls(s,t,e,a){const i=t.x-s.x,o=t.y-s.y,n=t.z-s.z,r=i*i+n*n,c=s.x*i+s.z*n,p=s.x*s.x+s.z*s.z-a*a,h=s.y-I(s.y,0,e);if(p+h*h<=0)return 0;let u=2;const d=c*c-r*p;if(r>1e-12&&d>=0){const z=(-c-Math.sqrt(d))/r;z>=0&&s.y+z*o>=0&&s.y+z*o<=e&&(u=z)}const m=r+o*o;if(m>1e-12)for(const z of[0,e]){const M=s.y-z,w=c+M*o,A=w*w-m*(p+M*M);if(A>=0){const l=(-w-Math.sqrt(A))/m;l>=0&&l<u&&(u=l)}}return u}const bo=.45;class na{position=nt();velocity=nt();life=0;size=0}class ia{pixels=new Uint8Array(be**2);revision=0;drops=Array.from({length:ps},()=>new na);treads=[{load:0,budget:0},{load:0,budget:0}];pending=[];rnd=Mt(42031);next=0;rinse=0;frames=gs();previous=gs();start=nt();end=nt();strike=nt();fork=new ze;bike=new Xt;lastOrigin=nt();initialized=!1;roll=0;clearFlight(){this.pending.length=0,this.initialized=!1;for(const t of this.treads)t.load=t.budget=0;for(const t of this.drops)t.life=0}reset(){this.clearFlight(),this.rnd=Mt(42031),this.rinse=this.next=0,this.pixels.fill(0),this.revision++}mark(t,e,a,i){const o=this.rnd,n=.5+Math.atan2(e.x,e.z)/(2*Math.PI),r=xo(t,e.y),c=t%4*Gt,p=Math.floor(t/4)*Gt,h=a*I(.94+i*.082,1,2.45),u=Gt*h/(2*Math.PI*Qe[t]),d=Gt*h/yo(t);for(let m=0;m<5;m++){const z=m===0?1:.13+.25*o(),M=Gt*n+(m?(o()-.5)*u*5:0),w=Gt*r+(m?(o()-.5)*d*5:0),A=Math.max(.71,u*z),l=Math.max(.71,d*z);for(let P=Math.max(0,Math.floor(w-l));P<=Math.min(Gt-1,w+l);P++)for(let v=Math.floor(M-A);v<=M+A;v++){const f=((v-M)/A)**2+((P-w)/l)**2;if(f>1)continue;const g=(p+P)*be+c+(v+Gt)%Gt,N=I((1.1-f)*3,0,1)*(.63+.36*o());this.pixels[g]+=Math.ceil((255-this.pixels[g])*N)}}this.revision++}pickup(t,e,a,i){const o=this.treads[t],n=a.v*_,r=e?.water??0,c=e?.mud??0,p=(1-o.load)*c*(1-Math.exp(-n*3-i));o.load+=p,o.load*=Math.exp(-n*(.39+r*.84)-_*.18);const h=o.load*(1+.63*a.slide+.42*r)*Y(a.v/7);for(o.budget+=h*(n*12+12*i);o.budget>=1;){o.budget--;const u=t===0&&this.rnd()<.095+.35*r+.17*a.slide+.23*i,d=t===0?u?1.02+this.rnd()*.73:.28+this.rnd()*1.03:1.94+this.rnd()*.94,m=u?.58+.22*r+.08*i:.22+.13*a.slide+.11*r+.17*i;this.pending.push({wheel:t,angle:d,release:d,size:.0027+(u?.005:.0095)*this.rnd()**2,spread:m}),o.load*=.973}}advance(t,e,a,i){const o=zt(t.z)+t.yawError+t.rearSlip,n=-Math.atan(le(t.z)*Math.cos(o))-t.pitch,r=nt(Z(t.z)+t.a,t.y+1.418,t.z);this.bike.makeRotationFromEuler(new we(n,o,-t.lean,"YXZ")).setPosition(r),go(this.fork,t.steer,Y(t.v/5));const c=this.previous;this.previous=this.frames,this.frames=c,mo(this.frames,t.pedals.angle,t.balance,t.charge),wo(this.frames,this.fork);for(const u of[3,6])this.frames[u].multiply(new Xt().makeRotationX(Math.PI/2).setPosition(0,.048,-.14));for(const[u,[d,m]]of ms.entries())xe(this.frames[Me.length+u],d,m);for(const u of this.frames)u.premultiply(this.bike).invert();const p=this.initialized?Math.max(0,t.roll-this.roll):0,h=r.clone().sub(this.lastOrigin).multiplyScalar(1/_);if(this.initialized=!0,this.roll=t.roll,this.lastOrigin.copy(r),this.rinse+=_*.012+(e?.water??0)*(.003*t.v*_+.05*i),this.rinse>=.035){const u=Math.exp(-this.rinse);for(let d=0;d<this.pixels.length;d++)this.pixels[d]*=u;this.rinse=0,this.revision++}for(const u of this.drops){if(u.life<=0)continue;const d=this.end.copy(u.position).addScaledVector(u.velocity,_);u.life-=_,u.velocity.multiplyScalar(1-.33*_),u.velocity.y-=9.81*_;let m=1.00001,z=-1;for(let M=0;M<this.frames.length;M++){const w=this.start.copy(u.position).applyMatrix4(this.previous[M]),A=this.strike.copy(d).applyMatrix4(this.frames[M]),l=ms[M-Me.length],P=l?Ls(w,A,l[0].distanceTo(l[1]),l[2]+u.size):Ls(w,A,Me[M],Qe[M]+u.size);P<m&&(m=P,z=M)}if(z>=Me.length)u.life=0;else if(z>=0){const M=this.start.copy(u.position).applyMatrix4(this.previous[z]),w=this.strike.copy(d).applyMatrix4(this.frames[z]),A=w.distanceTo(M)/_;this.mark(z,M.lerp(w,m),u.size,A),u.life=0}else(d.y<t.y-.14||d.z<t.z-2.2)&&(u.life=0);u.position.copy(d)}for(let u=this.pending.length-1;u>=0;u--){const d=this.pending[u];if(d.angle-=p,d.angle>0||(this.pending[u]=this.pending[this.pending.length-1],this.pending.pop(),t.v<1.2))continue;const m=this.drops[this.next++%ps],z=d.release,M=Math.sin(z),w=Math.cos(z),A=this.rnd()-.5,l=m.position.set(A*.075,-1.048-.37*w,(d.wheel===0?.71:-.526)-.37*M),P=t.v*(.74+.27*this.rnd()),v=m.velocity.set(A*2*d.spread*P,P*M,-P*w);d.wheel===0&&(vs(this.fork,l),v.applyMatrix3(this.fork)),l.applyMatrix4(this.bike);const f=v.length();v.transformDirection(this.bike).multiplyScalar(f).add(h),m.life=bo,m.size=d.size}this.pickup(0,e,t,i),this.pickup(1,a,t,i)}}const He=11;function ra(s,t,e,a){let i=s[0]+t*.84,o=i,n=s[2]+e*.84,r=n;for(let c=0;c<s.length;c+=4)i=Math.min(i,s[c]),o=Math.max(o,s[c]),n=Math.min(n,s[c+2]),r=Math.max(r,s[c+2]);a[0]=i-.8,a[1]=n-.8,a[2]=o+.8,a[3]=r+.8}class ca{points=new Float32Array(He*4);ticks=0;clear(){this.points.fill(0),this.ticks=0}record(t,e,a,i){const o=this.points;if(this.ticks++%6===0&&o.copyWithin(4,0,o.length-4),o[0]=t,o[1]=e,o[2]=a,o[3]=i+_,this.ticks===1)for(let n=4;n<o.length;n+=4)o.copyWithin(n,0,4)}}const la=(()=>{const s=Mt(617885),t=Array.from({length:Zt+1},()=>[]);function e(a,i,o,n,r,c=0){const p={z:a,a:i,span:o,width:n,depth:r,skew:c};for(let h=Math.max(0,Math.floor(a-o*1.4));h<=Math.min(Zt,Math.floor(a+o*1.4));h++)t[h].push(p)}e(3.4,0,2.04,.92,.049,.16),e(4.26,.56,.85,.45,.029);for(let a=10;a<Zt;a+=4.7+s()*10.6){const i=s(),o=(s()-.5)*1.48;if(i<.25){const n=1.6+2.7*s();e(a,o,n,.25+.16*s(),.035,.06),e(a+.58,o+(o>0?-.62:.62),n*.66,.21,.023,.05)}else{const n=.56+s()*1.96,r=.4+s()*.83;e(a,o,n,r,.024+.027*s(),(s()-.5)*.68),i>.48&&e(a+n*.81,o-(.18+.38*s())*Math.sign(o),n*.7,r*.63,.034)}}return t})();function Mo(s,t){if(Ft(s)||ne(s)||Math.abs(t)>2.8)return{mud:0,depth:0};const e=Y((mt(s)-Math.abs(t))/.55),a=1-Y(Math.max(0,Ae(s,t))/.21),i=t-.23*Math.sin(s*.57)-.08*Math.sin(s*1.63),o=.52+.23*Math.cos(s*.61+i*.44)+.12*Math.sin(1.81*s+i*2.3)+.1*Math.cos(4.3*t-s*.39),n=I(o+.15*Math.cos(i*6),.13,1)*a*e*(me(s)?.38:1),r=.1*Math.sin(11*t+1.7*s)+.077*Math.sin(6*s-3*t)+.052*Math.sin(4.5*s+22*t);let c=0;for(const p of la[Math.floor(s)]??[]){const h=(s-p.z)/p.span,u=(i-p.a-p.skew*h)/p.width;c=Math.max(c,p.depth*(1-u*u-h*h+r))}return c*=me(s)?.55:1,c*=Y(($t(s,Z(s)+t)-.32)/.4),{mud:n,depth:Math.min(.059,c)*a*e}}function ha(s,t){const{mud:e,depth:a}=Mo(s,t),i=I(a/.046,0,1),o=Ft(s)||ne(s);return{mud:e,water:i,traction:o?.69:.91-.216*e-.135*i,drag:.58*e+1.34*i}}class da{dust=0;mud=0;film=0;reset(){this.dust=this.mud=this.film=0}advance(t,e,a,i,o,n,r,c){const h=(e?_*a:0)*I(a/11,0,1.55)*(1+.58*Math.min(2,r)),u=e?c:0;if(!t){const z=n*(h+u);this.dust+=(1-this.dust)*i*(1-n)*(h*.0036+u*.018),this.dust*=Math.exp(-z*.24),this.film+=(1-this.film)*z*.22,this.film*=Math.exp(-_*(.08+.006*a)),this.dust*=1-.061*u;return}const d=e?n*(h+.95*u):0,m=o*(h*.017+u*.065+.021*d);this.mud+=(1-this.mud)*m,this.mud*=Math.exp(-.009*_-.019*d-.032*u),this.film+=(1-this.film)*(_*(.17+.008*a)+d*.18),this.film*=Math.exp(-_*(.065+.004*a)-.09*u)}}const ys=960;class fa{rnd=Mt(9387);cursor=0;budget=0;drops=Array.from({length:ys},()=>({x:0,y:0,z:0,vx:0,vy:0,vz:0,life:0,duration:0,size:0,clay:!1,kind:1}));clear(){this.budget=0;for(const t of this.drops)t.life=0}advance(t,e,a,i,o,n,r,c,p=0,h=0,u=0){for(const d of this.drops){if(d.life<=0)continue;const m=d.kind===3||d.kind===4;d.vy-=(m?1.95:9.81)*_,m&&(d.vx*=.986,d.vz*=.986,d.vy*=.984),d.x+=d.vx*_,d.y+=d.vy*_,d.z+=d.vz*_,d.life-=_,!m&&d.y<rt(d.z,d.x-Z(d.z))&&(d.life=0)}this.emit(t,e,a,i,o,n,r,c,p,h,u)}emit(t,e,a,i,o,n,r,c,p=0,h=0,u=0){if(a<.5&&!c||o+n+p<=0)return;const d=n+o>0;this.budget+=_*a*(n*62+o*(3+r*5));const m=c**1.3,z=Math.floor(m*(d?90*o+310*n:125*p)),M=Math.floor(this.budget);if(this.budget-=M,!M&&!z)return;const w=zt(t)+i,A=Math.sin(w),l=Math.cos(w),P=Z(t)+e,v=rt(t,e)+.068,f=this.rnd;for(let g=0;g<M+z;g++){const N=g>=M,S=I(a*.072+(N?1.02*c:0),.24,1.93),y=this.drops[this.cursor++%ys],x=d&&f()<n/(n+o*.34+1e-5),T=f();y.kind=d?x?T<.1?4:T<(N?.235:.148)?5:1:2:T<.32?3:2,g===0&&M&&(y.kind=d&&n>0?1:2),y.clay=y.kind===2;const b=y.kind===3||y.kind===4,k=f()>.5?1:-1,D=k*(.44+f()*(N?4.4:3.65))*S,F=a*(.62+.59*f())+(N?f()*2.8:0),q=k*(.046+f()*(N?.22:.07)),C=f()*(N?.67:.11);y.x=P+l*q+A*C,y.z=t-A*q+l*C,y.y=v+.09*f(),y.vx=F*A+D*l+h,y.vz=F*l-D*A+u,y.vy=(1.55+f()*4.1)*S*(b?.73:y.clay?.81:1),y.duration=b?(d?.23:.42)+f()*(d?.21:.39):y.kind===5?.12+.1*f():.16+.31*f(),y.life=y.duration,y.size=b?(d?.055:.115)+f()*(d?.096:.16):y.kind===5?.032+.054*f():.003+f()**2*(y.clay?.015:.012)}}}const re=(s,t,e)=>new H(s,t,e);function zo(s,t,e=0){const a=[];function i(c,p,h,u,d,m=-1,z=re(1,0,0),M=0){const w=h.clone().sub(p),A=w.length();w.normalize();const l=z.clone().projectOnPlane(w).normalize(),P=new Vt().setFromRotationMatrix(new Xt().makeBasis(l,w,l.clone().cross(w)));return a.push({kind:c,start:p,end:h,rotation:P,length:A,radius:u,mass:d,parent:m,side:M})-1}const o=re(0,.949-.055*e,-.225+.057*t),n=re(0,1.377-.055*e,.203+.057*t),r=i("torso",o,n,.191,31);i("helmet",n,n.clone().add(re(0,.309,.103)),.165,6,r);for(const c of[-1,1]){const{hip:p,knee:h,ankle:u}=po(c,s,t,e);for(const N of[p,h,u])N.y+=1.418;const d=u.clone().sub(h).cross(h.clone().sub(p)).normalize(),m=i("thigh",p,h,.097,8,r,d,c);i("calf",h,u,.075,4,m,d,c);const z=n.clone().add(re(c*.19,-.037,-.053)),M=re(c*.35,1.04,.447),w=M.clone().sub(z),A=w.length();w.normalize();const l=(.281**2-.363**2+A**2)/(2*A),P=re(c*.21,-.185,-.016).projectOnPlane(w).normalize(),v=z.clone().addScaledVector(w,l).addScaledVector(P,Math.sqrt(Math.max(0,.281**2-l**2))),f=M.clone().sub(v).cross(v.clone().sub(z)).normalize(),g=i("sleeve",z,v,.078,3.1,r,f,c);i("glove",v,M,.065,2,g,f,c)}return a}const ko=Te.flatMap(([s,t])=>{const e=Math.ceil((t-s)/2.4),a=(t-s)/e;return[-1,1].flatMap(i=>{const o=n=>{const r=n===e?t:s+n*a;return new H(Z(r)+i*1.04,rt(r)+.52,r)};return Array.from({length:e},(n,r)=>({a:o(r),b:o(r+1),side:i,last:r===e-1}))})}).map((s,t)=>({...s,id:100+t}));function ua(s,t){return ko.find(e=>e.side===t&&s>=e.a.z&&(s<e.b.z||e.last&&s===e.b.z))}const Je=.046;function pa(s,t,e){const a=ua(t.z,e);if(!a||t.air>.68)return;const{a:i,b:o,id:n}=a,r=i.distanceTo(o),c=o.clone().sub(i).normalize(),p=I((t.z-i.z)/(o.z-i.z),.14,.86)*r,h=i.clone().addScaledVector(c,p),u=Math.max(0,t.drift*e),d=I((u+.23*t.v)/6,.25,1.45),m=Mt(n*723+Math.round(p*80)),z=[];function M(w,A,l,P){const v=P===0,f=new Vt().setFromUnitVectors(new H(0,1,0),c),g=s.createRigidBody(yt.RigidBodyDesc.dynamic().setTranslation(w.x,w.y,w.z).setRotation(f).setCcdEnabled(!0).setLinearDamping(.24).setAngularDamping(.55)),N=yt.ColliderDesc.cuboid(l,A*.5,l).setMass(v?.024:Math.max(.21,A*2.8)).setRestitution(.27).setFriction(.68);v?N.setCollisionGroups(131073):N.setCollisionGroups(262149),s.createCollider(N,g);const S=new H(e*(v?m()*6:2.8+m()),.9+m()*(v?4.5:1.65),v?m()*6-1:1.5+m()*1.3);S.multiplyScalar(d*g.mass()),g.applyImpulseAtPoint(S,v?w:w.clone().addScaledVector(c,P*A*.33),!0),v&&g.setAngvel({x:m()*22-11,y:m()*12,z:m()*24-12},!0),z.push({body:g,length:A,radius:l,tip:P})}M(i.clone().lerp(h,.5),p,Je,1),M(o.clone().lerp(h,.5),r-p,Je,-1);for(let w=0;w<12;w++)M(h.clone().add(new H((m()-.5)*.12,(m()-.5)*.09,(m()-.5)*.19)),.045+m()*.17,.004+m()*.009,0);return{id:n,pieces:z}}const Pt=(s,t,e)=>new H(s,t,e),xs=2.55;class ma{constructor(t,e){this.world=t;const a=zt(e.z),i=Math.sign(e.a||e.drift||e.lean||1),o=I(e.v,4,21);this.direction=a,this.force=I(.5+o*.033,.62,1.12),this.side=i,e.cause==="bridge"&&(this.broken=pa(t,e,i));const n=new Vt().setFromEuler(new we(-Math.atan(le(e.z)*Math.cos(a)),a,-e.lean*.6,"YXZ")),r=this.origin=Pt(Z(e.z)+e.a,e.y,e.z),c=h=>h.clone().applyQuaternion(n).add(r),p=(h,u,d)=>{const m=o*(d?.16:.41),z=this.broken?i*(d?1.32:1.78)+e.drift*.24:i*(d?-.35:-1.55)+e.drift*.13,M=Pt(z,d?1.35:1.72+o*.055,m).applyAxisAngle(Pt(0,1,0),a),w=Pt(d?-6.2:3.7,i*(d?2.6:-.67),i*(d?-3.4:1.52)).applyAxisAngle(Pt(0,1,0),a);return t.createRigidBody(yt.RigidBodyDesc.dynamic().setTranslation(h.x,h.y,h.z).setRotation(u).setLinvel(M.x,M.y,M.z).setAngvel(w).setLinearDamping(.32).setAngularDamping(.63).setCcdEnabled(!0))};this.bike=p(c(Pt(0,.5,0)),n,!0);for(const h of[-.59,.59])t.createCollider(yt.ColliderDesc.ball(.34).setTranslation(0,-.125,h).setMass(4).setRestitution(.26).setFriction(.72),this.bike);t.createCollider(yt.ColliderDesc.cuboid(.13,.18,.42).setMass(6).setFriction(.85),this.bike);for(const{kind:h,start:u,end:d,radius:m,mass:z,rotation:M,length:w,parent:A,side:l}of zo(e.pedals.angle,e.balance)){const P=c(u),v=M.premultiply(n),f=this.parts[A]?.body,g=p(P.clone().lerp(c(d),.5),v,!1);if(g.setAdditionalSolverIterations(6),t.createCollider(yt.ColliderDesc.capsule(Math.max(.014,w*.5-m*.69),m).setMass(z).setRestitution(.1).setFriction(.74),g),this.parts.push({body:g,kind:h,length:w,radius:m}),f){const N=new Vt().copy(f.rotation()).invert(),S=P.clone().sub(f.translation()).applyQuaternion(N),y=Pt(0,-w/2,0),x=h==="calf"||h==="glove",T=t.createImpulseJoint(x?yt.JointData.revolute(S,y,Pt(1,0,0)):yt.JointData.spherical(S,y),f,g,!0);T.setContactsEnabled(!1);const b=h==="calf"?2.48:h==="glove"?2.54:h==="helmet"?.54:h==="thigh"?.99:1.42,k=h==="helmet"?.73:h==="thigh"?.47:.87;if(x){const D=T;D.setLimits(-b,-.055),D.configureMotorVelocity(0,.7)}this.links.push({parent:f,body:g,anchor:S,tip:y,rest:N.multiply(v),swing:b,twist:k,hinge:x,kind:h,side:l,motor:x?T:void 0})}}if(this.chest=this.parts[0].body,this.broken)for(const h of[this.bike,...this.parts.map(u=>u.body)])for(let u=0;u<h.numColliders();u++)h.collider(u).setCollisionGroups(524301)}age=0;motion=0;parts=[];broken;bike;chest;side;origin;direction;links=[];constrain(){const t=new Map(this.parts.map(({body:e})=>[e,new Vt().copy(e.rotation())]));for(const{parent:e,body:a,rest:i,anchor:o,tip:n,swing:r,twist:c,hinge:p}of this.links){const h=new Vt().copy(e.rotation()),u=t.get(e).clone().invert().multiply(t.get(a));u.w<0&&u.set(-u.x,-u.y,-u.z,-u.w);const d=h.clone();if(p){const w=I(2*Math.atan2(u.x,u.w),-r,-.055);d.multiply(new Vt().setFromAxisAngle(Pt(1,0,0),w))}else{u.premultiply(i.clone().invert()),u.w<0&&u.set(-u.x,-u.y,-u.z,-u.w);const w=new Vt(0,u.y,0,u.w).normalize(),A=u.multiply(w.clone().invert()),l=2*Math.acos(I(A.w,-1,1)),P=2*Math.atan2(w.y,w.w);d.multiply(i).multiply(new Vt().slerp(A,Math.min(1,r/Math.max(l,1e-6)))).multiply(w.setFromAxisAngle(Pt(0,1,0),I(P,-c,c)))}const m=d.clone().multiply(t.get(a).clone().invert()),z=Pt(m.x,m.y,m.z).multiplyScalar(Math.sign(m.w)),M=Pt(0,0,0).copy(a.angvel()).sub(e.angvel());z.lengthSq()>1e-9&&(z.normalize(),M.addScaledVector(z,-Math.min(0,M.dot(z)))),a.setAngvel(M.clampLength(0,18).multiplyScalar(Math.exp(-this.world.timestep*3)).add(e.angvel()),!0),a.setRotation(d,!0),a.setTranslation(o.clone().applyQuaternion(h).add(e.translation()).sub(n.clone().applyQuaternion(d)),!0)}}touchedAt=1/0;force=1;brace(){const t=this.world.timestep;for(const e of this.links){const{parent:a,body:i,kind:o,side:n,rest:r,motor:c}=e,p=n===this.side,h=this.motion-(p?.048:.095),u=Y(h/.115)*(1-Y((this.motion-Math.min(.85,this.touchedAt))/.24))*this.force;if(u<=0){c&&c.configureMotorVelocity(0,.7);continue}const d=1-Y((h-.23)/.23),m=Y((h-.19)/.22),z=Math.sin(h*10+n*this.side*1.35)*(1-m);if(c){const f=o==="glove"?.65+1.09*m+(p?0:.34):1.12+.49*z+.61*m;c.configureMotorPosition(-f,155*u,.7+14*u);continue}const M=o==="helmet"?new we(.24,0,-this.side*.07):o==="thigh"?new we(-.32*z-.38*m,0,n*.14):new we(-.88*d-.49*m,n*.16,n*(.23*d-.34*m)),A=new Vt().copy(a.rotation()).multiply(new Vt().setFromEuler(M)).multiply(r).multiply(new Vt().copy(i.rotation()).invert()),l=Pt(0,0,0).copy(i.angvel()).sub(a.angvel()),P=Pt(A.x,A.y,A.z).multiplyScalar(2*Math.sign(A.w)*56).addScaledVector(l,-4.8),v=o==="helmet"?.35:o==="thigh"?1.5:1;P.clampLength(0,38).multiplyScalar(t*u*v),i.applyTorqueImpulse(P,!0),a.applyTorqueImpulse(P.negate(),!0)}}advance(){this.age+=_;const t=this.age<.095?0:.26+.64*Y((this.age-1.45)/.72);if(t!==0){if(this.broken&&this.motion<.13&&this.motion+_*t>=.13)for(const e of this.broken.pieces)e.tip&&e.body.collider(0).setCollisionGroups(262157);if(this.motion+=_*t,this.world.timestep=_*t,this.brace(),this.world.step(),this.touchedAt===1/0)for(const{body:e}of this.parts){const a=e.collider(0);if(this.world.contactPairsWith(a,i=>{i.shapeType()===yt.ShapeType.TriMesh&&this.world.contactPair(a,i,o=>{o.numSolverContacts()>0&&(this.touchedAt=this.motion)})}),this.touchedAt!==1/0)break}this.constrain(),this.world.timestep=_}}dispose(){for(const t of this.parts)this.world.removeRigidBody(t.body);this.world.removeRigidBody(this.bike);for(const t of this.broken?.pieces??[])this.world.removeRigidBody(t.body)}}const Ys=.65;class Ya{probe;world=new yt.World({x:0,y:-9.81,z:0});rider;obstacles=new Map;z=0;a=0;v=0;drift=0;assist=.5;raining=!1;streams=new sa;spray=new fa;brush=new ca;coating=new da;splatter=new ia;water=0;mud=0;tyre(t){const e=zt(this.z)+this.yawError+this.rearSlip,a=this.z+t*Math.cos(e),i=Z(this.z)+this.a+t*Math.sin(e)-Z(a),o=Z(a)+i,n=this.streams.at(o,a),{depth:r,vx:c,vz:p}=n?.sample(o,a)??{depth:0,vx:0,vz:0},h=this.raining?ha(a,i):{water:0,mud:0,traction:1,drag:0};if(r<.002)return{z:a,a:i,x:o,yaw:e,...h,stream:void 0,vx:0,vz:0,depth:0};const u=I(r/.072,0,1.25),d=Math.hypot(this.v*Math.sin(e)-c,this.v*Math.cos(e)-p);return{z:a,a:i,x:o,yaw:e,stream:n,vx:c,vz:p,depth:r,water:Math.min(1,u),mud:this.raining?.16:.035,traction:(this.raining?.82:.95)-.19*u,drag:u*(.65+.104*d)}}yawError=0;rearSlip=0;get slipStrength(){return I(Math.abs(this.rearSlip)/.15,0,1)}bank=0;carve=0;brakePressure=0;steer=0;lean=0;slide=0;air=0;vy=0;kick=0;roll=0;pedals=new ta;elapsed=0;penalty=0;peak=0;gate=0;cooldown=0;impact=null;preload=0;suspension=0;suspensionSpeed=0;pitch=0;flight=0;launchSpeed=0;landingForce=0;balance=0;charging=!1;releasePending=!1;get charge(){return this.preload/Ys}jump(){!this.impact&&!this.cooldown&&!this.finished&&!this.air&&!this.releasePending&&(this.charging=!0)}releaseJump(){this.charging&&(this.charging=!1,this.releasePending=!0)}cancelJump(){this.preload=0,this.charging=!1,this.releasePending=!1}cause="reset";finished=!1;get time(){return this.elapsed+this.penalty}contact=0;get y(){return this.contact+this.air}groundHeight(){const t=new yt.Ray({x:Z(this.z)+this.a,y:rt(this.z,this.a)+1,z:this.z},{x:0,y:-1,z:0}),e=this.world.castRay(t,2,!0,yt.QueryFilterFlags.EXCLUDE_SENSORS,void 0,void 0,this.rider,a=>!this.obstacles.has(a.handle));return e?t.origin.y-e.timeOfImpact:rt(this.z,this.a)}constructor(){const t=this.world;t.timestep=_,this.rider=t.createRigidBody(yt.RigidBodyDesc.kinematicPositionBased()),t.createCollider(yt.ColliderDesc.ball(.18).setSensor(!0),this.rider);for(const{z:i,a:o,r:n}of uo){const r=t.createCollider(yt.ColliderDesc.cylinder(1.9,n).setTranslation(Z(i)+o,_t(i,o)+1.1,i));this.obstacles.set(r.handle,"tree")}for(const{z:i,a:o,r:n}of fo){const r=t.createCollider(yt.ColliderDesc.ball(n).setTranslation(Z(i)+o,rt(i,o)+.05,i));this.obstacles.set(r.handle,"rock")}const e=[],a=[];for(let i=0;i<=Zt*4+12;i++)for(let o=-10;o<=10;o++){const n=i*.25,r=Ft(n)?o*.108:o*.34,c=e.length/3;e.push(Z(n)+r,rt(n,r),n),i&&o>-10&&a.push(c-22,c-1,c,c-22,c,c-21)}t.createCollider(yt.ColliderDesc.trimesh(new Float32Array(e),new Uint32Array(a))),t.step(),this.reset()}reset(){this.coating.reset(),this.splatter.reset(),this.elapsed=this.penalty=this.gate=this.peak=this.cooldown=0,this.finished=!1,this.spawn(0),this.v=0}spawn(t){this.pedals.reset(),this.splatter.clearFlight(),this.brush.clear(),this.cancelJump(),this.balance=0,this.spray.clear(),this.water=this.mud=0,this.impact?.dispose(),this.impact=null,this.flight=this.preload=this.suspension=this.suspensionSpeed=this.pitch=this.landingForce=this.launchSpeed=0,this.yawError=this.rearSlip=this.bank=this.carve=this.brakePressure=0,this.z=t,this.streams.active=void 0,this.streams.update(t,this.raining),this.v=6,this.a=this.drift=this.steer=this.lean=this.slide=this.air=this.vy=this.kick=this.roll=0,this.contact=this.groundHeight(),this.rider.setTranslation({x:Z(t),y:this.y+.37,z:t},!0)}crash(t){if(!(this.cooldown||this.finished)){if(this.water=this.mud=0,this.spray.clear(),this.cancelJump(),this.splatter.clearFlight(),this.cause=t,this.penalty+=3,t==="reset"){this.cooldown=.58,this.spawn(Be[this.gate]);return}this.cooldown=xs+.32,this.impact=new ma(this.world,this)}}tick(t){if(this.finished)return;if(this.elapsed+=_,this.probe?.cpu("fluid"),this.streams.update(this.z,this.raining),this.cooldown){this.streams.active?.tick(),this.probe?.cpu("physics"),this.cooldown=Math.max(0,this.cooldown-_),this.impact&&(this.impact.advance(),this.impact.age>=xs&&this.spawn(Be[this.gate]));return}this.probe?.cpu("physics");const{turn:e,power:a}=t,i=this.brakePressure+=I(t.brake-this.brakePressure,-_*7.5,_*4.8),o=this.z,n=this.a,r=mt(o),c=ro(o),p=zt(o),h=le(o)*Math.cos(p),u=Ft(o),d=me(o),m=this.air===0,z=m&&(this.raining||!!this.streams.active),M=z?this.tyre(.71):null,w=z?this.tyre(-.5):null;this.balance+=(I(t.balance??0,-1,1)-this.balance)*(m?8:6)*_;const A=.46+.27*i+.17*this.balance,l=M&&w?M.traction*A+w.traction*(1-A):1,P=M&&w?(M.drag+w.drag)*.5*I(this.v/11,0,1.75):0,v=Math.max(0,Math.abs(n)-r+.16),f=l*(u?.89:d?.79:1)/(1+v*1.2);this.steer+=(e-this.steer)*(e===0?16:10)*_,this.charging&&m&&(this.preload=Math.min(Ys,this.preload+_));const g=$o(o,n),S=(m?Y((Math.abs(g)-.05)/.47):0)*Y((this.v-3)/8);this.bank+=((m?g:0)-this.bank)*_*9;const y=4*i*(1-i)*.83+.17*i,x=S*y*I(this.steer*Math.sign(g)*2,0,1);this.carve+=(x-this.carve)*_*10;const T=m?i*.061*Math.min(this.v/6,1)+this.charge*.132+.026*this.balance+this.carve*.066+(M?.stream?I((M.depth-(w?.depth??0))*.17,-.012,.012)*Y(this.v/9):0)+I((le(o+.75)-le(o-.75))*this.v**2*.0012,-.026,.041):-.035;this.suspensionSpeed+=((T-this.suspension)*450-this.suspensionSpeed*23)*_,this.suspension=I(this.suspension+this.suspensionSpeed*_,-.065,.2),this.landingForce*=Math.exp(-_*6);const b=h+I((Ae(o+.2,n)-Ae(o-.2,n))/.4*Math.cos(p)-Math.tan(g)*this.drift/Math.max(3,this.v),-.45,.45),k=-9.81*b/Math.hypot(1,b)+a*4.9*(1-this.v/22)-i*11.5*f*(1+.068*this.balance)-P-.17-.012*this.v**2-v*6-(d?.35:0)-Math.min(1.15,this.slide*.35)-Math.abs(this.drift)*.099;this.v=I(this.v+(m?k:-.08)*_,0,23),this.peak=Math.max(this.v,this.peak);const D=this.v,F=c*D*D*Math.cos(p),q=f*12.4*Math.sqrt(1-.53*i*i)+l*(S*6.7+this.carve*2.8),C=I(this.assist,0,1),B=Y(D/3),Q=m?D/Math.hypot(1,h):this.launchSpeed,et=Q*Math.cos(p+this.yawError),tt=I(o+Math.max(0,et)*_,0,Zt),G=(zt(tt)-p)/_,U=(1-l)*i**2*Math.min(D/9,1),j=F-I(F,-q,q),E=this.rearSlip*e<-.006,X=Y((D-5.5)/8),O=Y((i-.26)/.56)*Y((Math.abs(this.steer)-.08)/.63),st=(.132+.18*(1-f))*(1+.21*this.balance)*(1-.38*S),vt=m&&!u&&!ne(o)&&!E?Math.sign(this.steer)*X*O*Math.min(.195,st):0,V=E?19:!m||u||D<5.5?15:Math.abs(vt)>Math.abs(this.rearSlip)?9:6.8;this.rearSlip+=(vt-this.rearSlip)*(1-Math.exp(-V*_)),Math.abs(this.rearSlip)<1e-4&&(this.rearSlip=0);const W=this.slipStrength;this.slide+=((m?(Math.abs(j)*.089+v+i**3*Math.abs(this.steer)*.44+U+.67*W)*B:0)-this.slide)*8*_;const $=C*(1.35-.35*C),it=I(15.8/Math.max(D,6),1.04,1.98)*B*(1+.2*y+.29*this.carve)*Math.sqrt(f)*(1+.09*this.balance),dt=this.steer*this.rearSlip>0&&!E?1-.21*W:1,xt=this.steer*it*(1-.19*i**3-.48*U)*dt,at=C*B*(this.yawError*5.9+n*.19),ot=9.81*Math.sin(g)/Math.max(5,D)*B*(1-.68*C),kt=m?xt+$*G-at+ot-C*j*.58/Math.max(5,D):0;this.yawError=I(this.yawError+(kt-G)*_,-.86,.86),this.drift=Q*Math.sin(this.yawError)/Math.max(.57,Math.cos(p));const Ht=m?Y(D/5)*(this.steer*.41+C*F*.016+this.bank*.38+this.carve*Math.sign(g)*.16):this.steer*.15;this.lean+=(I(Ht,-.7,.7)-this.lean)*8*_,this.roll+=D*_/.37,this.pedals.advance(D,a,i,!m,this.charging),this.z=tt,this.a+=this.drift*_;const Lt=this.contact,Jt=this.groundHeight();this.contact=Jt;const Nt=m&&D>5.8&&ue.some(gt=>o<gt&&this.z>=gt),ee=m&&D>7&&Ps.some(gt=>o<gt&&this.z>=gt),Yt=this.releasePending&&m;if(Nt||ee||Yt){const gt=Yt?Y(this.charge):0,oe=Nt?(rt(o)-rt(o-.9))/.9:le(o),Ze=Yt?(1.65+2.56*gt)*(Nt||ee||ne(o)?.62:1):0;this.launchSpeed=Q,this.vy=I(oe*et+(Nt?.76:ee?.13*D:0)+Ze,-2.3,4.75),this.pitch=(Yt?.117+.123*gt:.114)-this.balance*.1,this.air=.008,this.cancelJump(),this.suspensionSpeed=-1.53}if(this.air>0){if(this.flight+=_,this.vy-=9.81*_,this.air+=Lt+this.vy*_-Jt,this.pitch+=(I(this.vy*.04-.32*this.balance,-.43,.43)-this.pitch)*4.8*_,this.air<=0){this.air=0,this.flight=0;const gt=Math.max(0,(Jt-Lt)/_-this.vy),oe=I(Math.abs(this.pitch+.055)*.88+.12*this.balance,-.095,.45);if(this.landingForce=I(gt*(1+oe)/7,.07,1),this.suspensionSpeed+=I(gt*(1+oe)*.65,.4,5.8),this.kick=.17*this.landingForce,this.v=I(this.v+I(-this.vy*.13,0,1)-gt*(.075+Math.abs(this.lean)*.23+.16*oe),0,23),this.vy=0,Math.abs(this.lean)>.49&&gt>6.65)return this.crash("landing")}}else this.kick*=.92,this.pitch*=.91;const Ot=!m&&!this.air,se=Ft(this.z)||ne(this.z)?0:me(this.z)?1.55:1,St=Ot?this.landingForce:0,ve=!this.air&&(this.raining||!!this.streams.active),ct=ve?this.tyre(.71):null,ft=ve?this.tyre(-.5):null;this.water=Math.max(ct?.water??0,ft?.stream?ft.water:0),this.mud=ct?.mud??0,this.probe?.cpu("particles");const Ue=this.yawError+this.rearSlip;this.spray.advance(ct?.z??this.z,ct?.a??this.a,this.v,Ue,this.mud,ct?.water??0,this.slide,St,!this.raining&&!ct?.stream&&!ft?.stream?se:0,ct?.vx,ct?.vz),ft?.stream&&this.spray.emit(ft.z,ft.a,this.v,Ue,ft.mud,ft.water,this.slide+this.slipStrength,St*.78,0,ft.vx,ft.vz),this.probe?.cpu("fluid"),ct?.stream&&ct.stream.tyre(ct.x,ct.z,ct.yaw,this.v,this.steer*i*.33,St),ft?.stream&&ft.stream.tyre(ft.x,ft.z,ft.yaw,this.v,I(this.rearSlip*6,-1,1),St),this.streams.active?.tick(),this.probe?.cpu("particles"),this.raining&&this.splatter.advance(this,ct,ft,St),this.probe?.cpu("physics"),this.coating.advance(this.raining,!this.air,this.v,se,this.mud*.72+(ft?.mud??0)*.28,(ct?.water??0)*.72+(ft?.water??0)*.28,this.slide,St);const De={x:Z(this.z)+this.a,y:this.y+.34,z:this.z};this.brush.record(De.x+.22*this.lean,this.y,this.z,this.elapsed),this.rider.setNextKinematicTranslation(De),this.world.step();const je=this.world.intersectionWithShape(De,{x:0,y:0,z:0,w:1},this.rider.collider(0).shape,yt.QueryFilterFlags.EXCLUDE_SENSORS,void 0,void 0,this.rider,gt=>this.obstacles.has(gt.handle));if(je)return this.crash(this.obstacles.get(je.handle));if(Ft(this.z)&&Math.abs(this.a)>1)return this.crash("bridge");if(Math.abs(this.a)>mt(this.z)+.68)return this.crash("edge");this.z>=Be[this.gate+1]&&this.gate++,this.finished=this.z>=Zt}}const Dt=new Set;class Oa{yaw=0;pitch=0;reset(){this.yaw=0,this.pitch=0}update(t,e){const a=(t?.axes[2]??0)+Number(Dt.has("KeyL"))-Number(Dt.has("KeyJ")),i=(t?.axes[3]??0)+Number(Dt.has("KeyK"))-Number(Dt.has("KeyI")),o=Math.hypot(a,i),n=I((o-.14)/.86,0,1)**1.3/Math.max(.14,o),r=1-Math.exp(-e*(n?14:8.5));this.yaw+=(1.3*a*n-this.yaw)*r,this.pitch+=(-(i>0?1.09:.64)*i*n-this.pitch)*r}}function Wa(s){const t=-(s?.axes[1]??0),e=I((Math.abs(t)-.15)/.85,0,1);return I(Math.sign(t)*e**1.3+Number(Dt.has("KeyE"))-Number(Dt.has("KeyQ")),-1,1)}function Ga(s,t){const e=s?.axes[0]??0,a=I((Math.abs(e)-.1)/.9,0,1);return{turn:I(Math.sign(e)*a**(1.65-t*.95)+Number(Dt.has("KeyD")||Dt.has("ArrowRight"))-Number(Dt.has("KeyA")||Dt.has("ArrowLeft")),-1,1),power:Dt.has("KeyW")||Dt.has("ArrowUp")?1:s?.buttons[7]?.value??0,brake:Dt.has("KeyS")||Dt.has("ArrowDown")?1:s?.buttons[6]?.value??0}}function Ka(s,t,e){const a=s?.vibrationActuator;a?.playEffect&&t>0&&a.playEffect("dual-rumble",{duration:e,weakMagnitude:Math.min(1,t*1.12),strongMagnitude:Math.min(1,t*.65)}).catch(()=>{})}function Qa(s,t){let e=-1,a=[];return()=>{const i=Array.from(navigator.getGamepads?.()??[]),o=i[e]??i.find(n=>n?.connected&&n.mapping==="standard")??null;if(e!==(o?.index??-1)&&(e!==-1&&s(null),e=o?.index??-1,a=[],o&&s(o)),o){const n=o.buttons.map(c=>c.pressed),r=["accept","back","","reset","","","","","","pause","","","up","down","left","right"];for(let c=0;c<r.length;c++)n[c]&&!a[c]&&r[c]&&t(r[c]);a[0]&&!n[0]&&t("releaseJump"),a=n}return o}}function Os(s){return{quality:s,resolution:s,msaa:s===2?4:0,shadow:[1024,2048,4096][s],filtering:s,plants:[0,9,19][s],distance:[37,51,61][s],grass:17+s*7,detail:14+s*5,shafts:[8,16,26][s],contact:+(s>0),reflection:[13,24,34][s],rain:s,leaves:s}}function va(s,t,e,a){return Math.min(a,[.72,1,1.35][s],Math.sqrt([95e4,2073600,35e5][s]/(t*e)))}const Pe=`
uniform vec3 eye,offset,shadowOrigin;
uniform mat3 basis,steer,fork;
uniform vec3 patchPoint;
uniform vec2 lens;
uniform float rain,clockTime,brakePull;
uniform float spin,farZ,crashTime,focusDepth,fade,thump,quality,shadowStep;
uniform float brokenRail;
uniform float filtering,contactEnabled;
uniform int shaftSamples,reflectionSteps;
uniform sampler2D mud,fern,bough,sm;
const vec3 sun=normalize(vec3(.59,.88,.68));
vec3 shadow(vec3 pos){vec3 p=pos-shadowOrigin;return vec3((p.x-.6704545*p.y)/49.,(p.z-.772727*p.y)/63.,-p.y/65.)+.5;}
float rand(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711056,.00583715))));}
float lightAt(vec3 sc){
  if(max(abs(sc.x-.5),abs(sc.y-.5))>.499)return .53;
  return step(sc.z,texture2D(sm,sc.xy).r);
}
`,Ns=`
varying vec2 tc;
varying vec3 wp,n0,col,modelPos;
varying vec3 beadAxis;
varying vec4 kit;
flat varying int k;
`,So=`
uniform vec4 brushPath[${He}];
uniform vec4 brushBounds;
uniform vec2 brushDir;
void foliage(vec3 root){
  float flex=tc.y*tc.y;
  if(flex<.002)return;
  vec3 arm=wp-root;
  float phase=dot(root.xz,vec2(.65,.39));
  float gust=.67+.33*sin(phase*.62-clockTime*1.28);
  float breeze=sin(phase-clockTime*2.14)+.34*sin(dot(wp.xz,vec2(2.14,-1.7))+clockTime*3.9);
  float strength=gust*(1.+.38*rain)*min(2.8,length(arm))*(k==6?.039:k==8?.085:.071);
  vec3 shift=vec3(breeze,.31*sin(phase+clockTime*2.8),.52*sin(phase-clockTime*1.7))*strength;
  if(k!=6 && brushPath[0].w>0. && all(greaterThanEqual(wp.xz,brushBounds.xy)) &&
     all(lessThanEqual(wp.xz,brushBounds.zw)) && distance(brushPath[0].xz,wp.xz)<15.){
    vec4 tail=brushPath[0];
    vec4 start=tail;
    start.xz+=brushDir*.84;
    vec2 push=vec2(0.);
    float strongest=0.;
    for(int i=0;i<${He};i++){
      vec4 end=brushPath[i];
      vec3 span=end.xyz-start.xyz;
      float t=clamp(dot(wp.xz-start.xz,span.xz)/max(.00001,dot(span.xz,span.xz)),0.,1.);
      vec4 contact=mix(start,end,t);
      float above=wp.y-contact.y;
      float band=smoothstep(-.12,.15,above)*(1.-smoothstep(1.18,1.66,above));
      vec2 away=wp.xz-contact.xz;
      float age=max(0.,clockTime-contact.w);
      float radius=.52+.26*smoothstep(.22,.82,above);
      float amount=band*(1.-smoothstep(.07,radius,length(away)))*(1.-smoothstep(.015,.436,age));
      if(amount>strongest){
        strongest=amount;
        vec2 side=away+.18*(root.xz-contact.xz);
        push=(side/max(.14,length(side))*.52+brushDir*.12)*(.84+.16*cos(14.*age));
      }
      start=end;
    }
    shift+=min(1.,length(arm)*2.3)*strongest*vec3(push.x,-.25,push.y);
  }
  wp+=flex*shift;
  n0=normalize(n0-normalize(arm+vec3(0.,.0001,0.))*dot(normalize(n0),shift)*tc.y);
}
`,Ws=Pe+Ns+`
attribute vec3 tint;attribute float kind;attribute vec4 garment;
uniform mat4 cranks[7];
uniform vec2 kneeFlex;
#if defined(USE_INSTANCING) && !defined(CAST)
${So}
#endif
void main(){
  modelPos=position;wp=position;n0=normal;beadAxis=normal;tc=uv;col=tint;k=int(kind+.5);
  // Retire only the fractured upper rail in both the colour and shadow passes.
  if(k>=100){if(k==int(brokenRail)){gl_Position=vec4(2.,2.,2.,1.);return;} k=2;}
  kit=(k==9||k==16||k==15||k>=21)?garment:vec4(0.);
  #ifdef USE_INSTANCING
    wp=(instanceMatrix*vec4(wp,1.)).xyz;n0=mat3(instanceMatrix)*n0;
    #ifndef CAST
      foliage(instanceMatrix[3].xyz);
    #endif
  #endif
  // Bend a continuous cuff around a rounded centreline. Both meshes use
  // the same cross-section at t=0, even at full pedal compression.
  if((k>=21&&k<=25&&k!=23)||(k>=31&&k<=35&&k!=33)){
    bool stunt=k>=31;int part=k-(stunt?30:20);
    bool upper=part==1||part==4;
    float bend=part<=2?kneeFlex.x:kneeFlex.y;
    float t=tc.y;
    float extent=.112;
    if(abs(t)<extent){
      float u=.5+.5*t/extent;
      float a=atan(u*sin(bend),1.-u+u*cos(bend));
      vec2 along=vec2(cos(bend),-sin(bend));
      vec2 centre=extent*(u*u*along-vec2((1.-u)*(1.-u),0.));
      vec2 rim=vec2(sin(a),cos(a));
      float tuck=1.-.68*smoothstep(.7,2.4,bend)*(1.-smoothstep(.0,.11,abs(t)))*(1.-smoothstep(-.048,.0,wp.z));
      vec2 pt=centre+rim*wp.z*tuck;
      if(!upper)pt=mat2(cos(bend),sin(bend),-sin(bend),cos(bend))*pt;
      wp.yz=pt+vec2(wp.y-t,0.);
      float delta=a-(upper?0.:bend);
      n0.yz=mat2(cos(delta),-sin(delta),sin(delta),cos(delta))*n0.yz;
    }
    if(stunt)k=15;
  }
  if(k>=13){wp=(modelMatrix*vec4(wp,1.)).xyz;n0=mat3(modelMatrix)*n0;}
  if(k==17)k=2;
  if(k==10){float a=cos(spin),b=sin(spin);mat2 r=mat2(a,b,-b,a);vec2 hub=vec2(-1.048,.71);wp.yz=r*(wp.yz-hub)+hub;n0.yz=r*n0.yz;}
  if(k==7||k==9||k==10){
    // Pull the brake blade and curl the index finger onto it.
    float side=sign(wp.x), x=abs(wp.x);
    if(k==7 && x>.169 && x<.307 && wp.z>.493 && wp.y>-.524){
      float pull=brakePull*smoothstep(.17,.24,x);
      wp.z-=.054*pull;wp.y-=.008*pull;
    }
    if(k==9 && x<.446 && wp.z>.28){
      float finger=1.-smoothstep(.298,.343,x);
      float curl=brakePull*finger*smoothstep(.366,.502,wp.z);
      wp.z-=.047*curl;wp.y-=.017*curl;wp.x+=side*.006*curl;
      wp.y-=.008*brakePull*smoothstep(.34,.401,wp.z);
    }
    // The hand follows the grip while the sleeve stays with the rider.
    float follow=k==9?smoothstep(.105,.333,modelPos.z):1.;
    wp=mix(wp,patchPoint+fork*(wp-patchPoint),follow);
    n0=normalize(mix(n0,fork*n0,follow));
  }
  if(k>=20 && k<=26){
    mat4 bone=cranks[k-20];
    wp=(bone*vec4(wp,1.)).xyz;n0=mat3(bone)*n0;
    k=k==20?11:9;
  }
  if(k==11)k=7;
  if(k==7||k==9||k==10){wp=eye+offset+steer*wp;n0=steer*n0;}
  #ifdef CAST
    gl_Position=vec4(shadow(wp)*2.-1.,1.);
  #else
    vec3 p=basis*(wp-eye);gl_Position=vec4(p.xy/lens,((farZ+.06)*p.z-.12*farZ)/(farZ-.06),p.z);
  #endif
}
`,Ao=`
float leaf(){float f=1.;if(k==6)f=texture2D(bough,tc,-.72).r;if(k==8)f=texture2D(fern,tc,-.62).r;if(f<.32)discard;return f;}
`,ga=Pe+Ns+Ao+`
void main(){
  vec3 p=wp;float level=p.y+.224*p.z;
  vec2 q=p.xz-vec2(.571,.659)*level;
  float gap=sin(q.y*.412+q.x*.25)+.34*cos(q.y*1.14-q.x*.64)+.2*sin(q.x*1.95+q.y*2.3);
  if(level>7.65-gap*2.6+sin(p.z*2.3)+.002*p.z)discard;
  float f=leaf();gl_FragColor=vec4(f);
}`,Po=`
// A staggered pair of impact fields avoids synchronised, repeating rings on the water.
vec2 ripple(vec2 p){
 vec2 cell=floor(p);
 float seed=rand(cell);
 vec2 q=fract(p)-.5+vec2(seed-.5,rand(cell.yx+2.1)-.5)*.26;
 float age=fract(clockTime*(1.75+.54*seed)+seed*7.);
 float r=length(q),d=r-.39*age;
 return q/max(.02,r)*sin(85.*d)*exp(-410.*d*d)*(1.-age)*smoothstep(0.,.13,age);
}
`,ya=Pe+Ns+Ao+Po+`
uniform sampler2D soil,soilN,bark,barkN,stone,stoneN,boards,duff;
float hash(vec2 p){return texture2D(mud,p).a;}
float sat(float x){return clamp(x,0.,1.);}
uniform vec3 coating;
uniform sampler2D suitMud;
// Material coordinates are fixed before steering and wheel rotation.
float spots(vec2 p,float load,float radius){
  vec2 cell=floor(p);
  float id=rand(cell);
  vec2 off=vec2(rand(cell+31.4),rand(cell.yx+3.25))-.5;
  vec2 delta=fract(p)-.5-.51*off;
  float size=radius*(.48+.52*rand(cell-10.9))*smoothstep(id*.89,id*.89+.16,load);
  float edge=clamp(.55*length(fwidth(p)),.025,.22);
  return smoothstep(0.,edge,size)* (1.-smoothstep(size-edge,size+edge,length(delta)));
}
// Rain is evaluated in undeformed material space. The two components are
// coverage and sky reflection, filtered out as a bead becomes subpixel.
vec2 lensDrop(vec2 p,float load,float drain,float seedOffset,vec2 glint){
  float px=length(fwidth(p))*.42;
  vec2 cell=floor(p)+seedOffset;
  vec3 key=fract(vec3(cell.xyx)*vec3(.1031,.1030,.0973));
  key+=dot(key,key.yxz+33.33);
  vec3 pick=fract((key.xxy+key.yzz)*key.zyx);
  float age=fract(clockTime*(.091+.102*pick.z)+pick.y);
  float slide=drain*smoothstep(.6,.98,age);
  vec2 q=fract(p)-.5-(pick.xy-.5)*vec2(.51,.33);
  q.y+=slide*.18-.07*drain;
  q.y/=1.+.56*slide;
  float size=(.074+.15*fract(pick.x*13.45))*smoothstep(.0,.24,age)*(1.-smoothstep(.91,1.,age));
  // Thin out whole beads, not just their highlights.
  float opacity=(1.-smoothstep(.12,.39,px))*smoothstep(pick.z*.8,pick.z*.8+.15,load+.13);
  opacity*=step(fract(pick.y*37.73+pick.z*17.19),.61);
  float blur=clamp(px,.018,.26);
  float r=length(q);
  float mask=opacity*(1.-smoothstep(size-blur,size+blur,r))*smoothstep(.0,.085,size);
  vec2 d=q/max(.03,size);
  float dome=sqrt(max(0.,1.-dot(d,d)));
  float peak=exp(-dot(d-glint,d-glint)*9.);
  float edge=(1.-dome)*(.32+.23*max(0.,-d.y));
  return mask*vec2(1.,.055+edge+peak*.94);
}
vec2 raindrops(vec3 V,vec3 N){
  bool cloth=k==9||k==15;
  if(!cloth&&k!=7&&k!=10&&k!=13&&k!=16)return vec2(0.);
  vec3 p=modelPos;
  float close=1.-smoothstep(2.5,7.,length(wp-eye));
  float upward=smoothstep(-.4,.92,N.y);
  float load=(.24+.76*coating.z)*(.33+.58*upward);
  float density=cloth?92.:67.;
  float runoff=.45*(1.-upward);
  vec3 a=abs(beadAxis);
  vec2 coord=a.y>max(a.x,a.z)?p.xz:(a.z>a.x?p.xy:p.zy);
  float patchiness=hash(vec2(p.x+.72*p.y,p.z-.49*p.y)*23.);
  load*=mix(.44,1.18,patchiness);
  if(k==10)load*=.67;
  vec2 shine=vec2(-.27,.39)+.23*vec2(dot(V,vec3(.8,.0,.6)),V.y);
  vec2 water=lensDrop(coord*density,load,runoff,11.,shine);
  if(quality>.5)water+=.54*lensDrop(coord*density*1.91,load*.73,runoff*.49,43.,shine);
  return water*close*(cloth?.52:1.);
}
void deposits(inout vec3 c,inout float gloss,inout float shine){
  vec2 uv=vec2(modelPos.x+.4*modelPos.y,modelPos.z-.82*modelPos.y);
  if(k==10)uv=modelPos.yz+vec2(.54,.65)*modelPos.x;
  float high=clamp(normalize(n0).y*.5+.5,0.,1.);
  float exposure=k==10?1.28:(k==9?.64:k==13?.89:.87+.32*exp(-10.*abs(modelPos.x)));
  float grit=hash(uv*6.2)*.64+hash(uv*26.)*.36;
  float dust=clamp(coating.x*exposure*(.16+.46*high)*(.22+grit),0.,.66);
  float clay;
  if(kit.w>.5){
    float tile=floor(kit.w+.5)-1.;
    float angle=atan(kit.x,kit.z+.000001)*.15915494+.5;
    vec2 local=clamp(vec2(angle,kit.y),.00391,.99609);
    clay=texture2D(suitMud,(vec2(mod(tile,4.),floor(tile*.25))+local)*.25).r;
  }else{
    float load=clamp(coating.y*exposure,0.,1.);
    float stain=spots(uv*vec2(41.,32.),load,.37)+.84*spots(uv*vec2(107.,89.)+4.7,load,.31);
    clay=clamp(load*(.13+.75*smoothstep(.52,.81,grit))+stain,0.,.97);
  }
  float film=coating.z*(.48+.52*high);

  c=mix(c,vec3(.54,.416,.294)*(.53+.83*grit),dust);
  vec3 soilTone=kit.w>.5?vec3(.49,.313,.176):vec3(.402,.264,.138);
  c=mix(c,soilTone*(.48+grit),clay);
  c*=1.-film*(.23+.08*clay);
  shine=mix(shine,.014,max(dust,clay))+(kit.w>.5?.061:.16)*film;
  gloss=mix(gloss,19.,max(dust,clay));gloss=mix(gloss,112.,film);
}

void main(){
 if(focusDepth>0. && (k==4||k==6||k==8)){
   vec3 rel=basis*(wp-eye);
   if(rel.z<focusDepth-.15 && (rel.z<.75 || length(rel.xy*vec2(.8,1.))<1.12))discard;
 }
 float alpha=leaf();vec3 V=normalize(eye-wp);vec3 N=normalize(n0),c=col;
 float shine=.014,gloss=27.,trans=0.,ao=1.,water=0.,slurry=0.,glint=0.;
 vec2 p=wp.xz;vec4 f=texture(mud,p*.28);vec4 m=texture(mud,p*.827+vec2(.14,.3));
 if(k==1){
   float dist=col.r+.48*(f.a-.5)+.21*(m.r-.5)+.32*(hash(p*.12)-.5);
   float edge=smoothstep(-.32,.22,dist);float track=abs(col.y+.12*sin(wp.z*1.3)+.08*(f.a-.5));
   float rut=exp(-48.*pow(abs(track-.22),2.));
   float wet=smoothstep(.42,.88,f.a*.57+hash(p*.12)*.43+rut*.18+.1*(m.r-.5));
   c=mix(vec3(.431,.29,.19),vec3(.235,.165,.115),wet*.87+.23*edge);
   c=mix(c,vec3(.22,.245,.114)*(.64+f.a*.65),edge*smoothstep(.23,.64,m.a*.27+f.a*.36+hash(.074*p)*.37));
   c=mix(c,vec3(.34,.29,.246),max(0.,col.z)*.47);c*=.39+.58*m.r+.41*f.r+.23*hash(.095*p);c+=.032*rut;
   vec2 uvSoil=p*.343+vec2(.084,-.137);
   vec3 dirt=texture(soil,uvSoil).rgb;
   vec3 litter=texture(duff,p*.22).rgb;
   vec3 soilNormal=texture(soilN,uvSoil).xyz*2.-1.;
   float shoulder=smoothstep(-.52,.37,dist+hash(.63*p)*.18);
   vec3 base=mix(dirt,litter*vec3(.9,.94,.83),shoulder*.90);
   c=mix(c,base*vec3(1.08,1.,.97),.78)*(.92+.18*m.r);
   c*=1.-.25*wet-.115*rut;
   c=mix(c,c*vec3(.67,.89,.54),edge*smoothstep(.35,.75,f.a)*.87);
   N=normalize(N+vec3(soilNormal.x,0,soilNormal.y)*(.77-.28*wet)+vec3(f.b-.5,0,f.g-.5)*.20);
   ao=.99-.32*edge;shine=.009+.065*wet*wet;gloss=26.+wet*53.;
   if(col.z<0.){
     c=mix(c,texture(stone,p*.92).rgb*vec3(.54,.52,.45),-col.z*.76);
     shine+=.052*(-col.z);
   }
   if(rain>.5){
     slurry=sat(tc.x*(.83+.45*m.a+.21*rut));
     water=step(.0001,tc.y)*smoothstep(.0007,.009,tc.y+.0035*(m.a-.53));
     c*=mix(vec3(.81,.82,.84),vec3(.56,.46,.37),slurry);
     // Silt and submerged soil, in trail space. Shallow margins retain more of the bed.
     float depth=smoothstep(.002,.053,tc.y);
     float silt=sat(.21+.48*slurry+.20*depth+.30*(f.a-.5)+.17*(m.r-.5));
     vec3 bed=mix(c,base*vec3(.76,.62,.48),.48);
     vec3 suspension=mix(vec3(.195,.156,.104),vec3(.335,.23,.135),silt);
     suspension*=.76+.29*f.r+.18*hash(p*.093)+.09*m.r;
     c=mix(c,mix(bed,suspension,.26+.54*depth+.15*silt),water);
     shine=mix(shine+.04+.13*slurry,.032+.021*(1.-silt),water);
     gloss=mix(gloss+55.,18.,water);
     if(water>.001){
       vec2 wave=ripple(p*2.56)+ripple(p*3.45+4.16);
       glint=length(wave)*(.6-.35*silt);
       vec3 level=normalize(mix(normalize(n0),vec3(0,1,0),.28)+vec3(wave.x,0.,wave.y)*.105+vec3(f.b-.5,0.,f.g-.5)*.14);
       N=normalize(mix(N,level,water));
     }
   }
 }else if(k==2){
   vec2 barkUv=tc*vec2(.64,.44);barkUv.x+=.019*sin(4.1*tc.y+tc.x*2.)+.022*(hash(tc*.46)-.5);
   vec3 barkColor=texture(bark,barkUv).rgb;
   vec3 grooves=texture(barkN,barkUv).rgb*2.-1.;
   vec3 tangent=normalize(vec3(N.z,.0001,-N.x));
   N=normalize(N+.56*(grooves.x*tangent+grooves.y*cross(N,tangent)));
   float moss=smoothstep(.47,.78,hash((wp.xz+wp.y*.48)*.37)*.78+.24*f.r+.21*max(0.,N.y));
   c=barkColor*(.46+1.62*c)*vec3(.92,.95,.90);
   c=mix(c,c*vec3(.57,.91,.36),moss*.86);shine=.009;
 }else if(k==3){
   // Triplanar stone avoids horizontal smearing on cliff faces.
   vec3 w=pow(abs(N),vec3(5.));w/=max(.0001,w.x+w.y+w.z);
   vec3 uvw=wp*(.55+.105*sin(tc.y))+vec3(tc.y*.54,tc.y,.29*tc.y);
   vec3 base=texture(stone,uvw.zy).rgb*w.x+texture(stone,uvw.xz).rgb*w.y+texture(stone,uvw.xy).rgb*w.z;
   vec3 sx=texture(stoneN,uvw.zy).rgb*2.-1.,sy=texture(stoneN,uvw.xz).rgb*2.-1.,sz=texture(stoneN,uvw.xy).rgb*2.-1.;
   vec3 micro=vec3(0.,sx.y,sx.x)*w.x+vec3(sy.x,0.,sy.y)*w.y+vec3(sz.x,sz.y,0.)*w.z;
   N=normalize(N+.62*micro);
   float moss=smoothstep(.39,.74,.65*hash((wp.xz+wp.y*.25)*.33)+.26*f.a+.19*N.y);
   c=base*(.44+c*1.38)*mix(vec3(.86,.89,.9),vec3(.55,.84,.32),moss);
   ao=.84+.15*N.y;shine=.026;gloss=38.;
   if(tc.x>.28){
     // Beds are oriented per outcrop, with broken edges and pale lichen islands.
     float bed=wp.y+wp.x*.13*sin(tc.y)+wp.z*.095*cos(tc.y)+.084*(f.a-.5)+.029*m.a;
     float phase=bed*(11.+4.*cos(tc.y))+tc.y;
     float cleft=pow(max(0.,sin(phase)),17.)*smoothstep(.26,.57,f.r);
     float weathering=smoothstep(.52,.70,m.a*.53+f.a*.37+.15*N.y);
     c*=1.-.37*cleft+.043*cos(phase);
     c=mix(c,vec3(.41,.435,.275)*(.63+.54*m.r),weathering*.58);
     c=mix(c,c*vec3(.67,1.07,.48),moss*smoothstep(.19,.85,N.y)*.83);
     ao*=1.-.2*cleft;
   }else if(tc.x<0.){
     c=mix(c,col*(.68+.37*base.r),.72)*(.68+.28*max(N.y,0.));
     shine=.085;gloss=49.;
   }else c=mix(c,c*vec3(1.13,.95,.81),.54);
 }else if(k==5){
   vec3 timber=texture(boards,vec2(tc.x*.35,tc.y*.33)).rgb;
   c=mix(c,timber*vec3(1.16,1.17,1.16),.77)*(.86+.22*m.r);
   N=normalize(N+.22*vec3(m.b-.5,0.,m.g-.5));shine=.014;gloss=32.;
 }else if(k==4||k==6||k==8){
   float x=abs(tc.x-.5);float mid=exp(-x*116.);float vein=pow(max(0.,cos((tc.y-.27*x)*129.)),14.)*(1.-smoothstep(.006,.025,fwidth(tc.y)));
   if(k==4){c*=.95+.089*vein+.35*mid+.12*sin(x*21.)+.11*(f.r-.5);N=normalize(N+vec3(.084*vein,.05*mid,0));}
   else c*=.38+.72*alpha;
   float margin=smoothstep(.42,.5,x);
   c*=vec3(.95,.94,1.04)*(.90+.18*m.a);
   if(k==4){c=mix(c,c*vec3(1.18,.93,.56),margin*.56);c+=vec3(.032,.038,.006)*mid;}
   trans=.52;gloss=46.;shine=.027;
 }else{
   vec4 b=texture(mud,tc*3.5);c*=.953+.095*b.r;
   if(k==9||k==15){
     vec2 thread=vec2(abs(modelPos.x)+modelPos.z,abs(modelPos.x)-modelPos.z)*1030.;
     float stitch=sin(thread.x)*sin(thread.y)*(1.-smoothstep(1.3,3.,length(fwidth(thread))));
     float wrinkle=sin(96.*modelPos.z+88.*abs(modelPos.x)+4.*sin(modelPos.y*118.));
     c*=.69+.47*b.r+.086*stitch+.067*wrinkle;
     N=normalize(N+vec3(b.gb-.5,stitch*.18+wrinkle*.075)*.48);
   }
   gloss=k==7?98.:29.;shine=k==7?.21:.031;
   if(k==15){shine=.008;gloss=11.;}
   if(k==7&&abs(modelPos.x)<.18){c*=.89+.11*texture(mud,modelPos.xz*13.).r;}
   if(k==10){c*=.78+.45*b.a;shine=.011;}
 }
 
 if((k==7||k==9||k==10||k==13||k==15||k==16) && dot(coating,vec3(1.))>0.)deposits(c,gloss,shine);
 vec2 beads=vec2(0.);
 if(rain>.5){
   beads=raindrops(V,N);
   if(k==4||k==6||k==8){c*=.92;shine+=.045;gloss=77.;}
 }
 if(rain>.5 && (k==2||k==3||k==5)){
   c*=.73; shine+=.09*smoothstep(-.22,.9,N.y);gloss=63.;
 }
 vec3 normal=normalize(n0);
 float bias=(1.-abs(dot(normal,sun)))*shadowStep*48.;
 vec3 sc=shadow(wp+normal*sign(dot(normal,sun))*(.012+bias));sc.z-=.00027+shadowStep*.34;
 float lit=lightAt(sc);
 if(filtering>.5){
   float sz=shadowStep*(filtering>1.5?1.33:.92);
   vec3 off=vec3(sz,sz,0.);
   lit=lit*4.+2.*(lightAt(sc+off.xzz)+lightAt(sc-off.xzz)+lightAt(sc+off.zxz)+lightAt(sc-off.zxz));
   lit+=lightAt(sc+off)+lightAt(sc-off)+lightAt(sc+vec3(sz,-sz,0))+lightAt(sc+vec3(-sz,sz,0));
   lit*=.0625;
 }
 if(k==7||k==9||k==10)lit=.44*lit+.18;
 float nd=dot(N,sun);float fres=pow(1.-sat(abs(dot(N,V))),4.);
 vec3 H=normalize(V+sun);
 float spec=pow(max(0.,dot(H,N)),gloss)*(shine+fres*.12);
 vec3 amb=mix(vec3(.108,.126,.106),vec3(.34,.435,.51),N.y*.5+.5);
 float direct=max(nd,0.)+trans*(.21+.73*max(-nd,0.)+.34*pow(max(0.,dot(-V,sun)),5.));
 // Evaluate upper foliage in the projection used by the shadow map.
 vec2 canopyCoord=wp.xz-vec2(.6704545,.772727)*wp.y;
 float clearing=smoothstep(.37,.69,hash(canopyCoord*.032)*.7+hash(canopyCoord*.127)*.3);
 float transmission=mix(.32,.95,clearing);
 vec3 light=vec3(3.21,2.62,1.74)*(direct*c*c+spec)*lit*mix(transmission,1.,rain);
 amb*=mix(.84,1.06,clearing);
 if(rain>.5){
   light*=.095;
   amb=mix(vec3(.18,.214,.232),vec3(.57,.69,.80),N.y*.5+.5)*(.87+.13*lit);
 }
 vec3 rgb=ao*amb*(c*c+shine*(.085+fres*.57)*smoothstep(-.3,.72,N.y))+light;
 if(rain>.5 && (k==1||k==3||k==5)){
   vec3 reflected=reflect(-V,N);
   vec2 canopyUv=p*.062+reflected.xz*.92/max(.28,reflected.y);
   float opening=smoothstep(.31,.7,.64*hash(canopyUv)+.36*hash(canopyUv*2.9));
   vec3 sky=mix(vec3(.04,.062,.065),vec3(.45,.56,.64),.16+.84*opening);
   float exposure=smoothstep(-.12,.38,reflected.y)*(.75+.25*lit);
   rgb+=sky*exposure*(.022+.085*slurry+.13*fres)*(1.-.90*water);
   float sheen=.36+.64*opening;
   rgb+=water*(vec3(.015,.02,.022)+sheen*(.44+fres)*vec3(.02,.033,.041)+glint*vec3(.078,.083,.088));
 }
 if(k==7||k==10){
   vec3 refl=reflect(-V,N);float edge=smoothstep(-.18,.55,refl.y);
   float canopy=texture(mud,refl.xz*.37).a;
   rgb+=vec3(.075,.099,.111)*(.1+fres*.72)*edge*(.55+canopy);
   if(k==7)rgb+=vec3(.087,.104,.112)*smoothstep(.77,.95,refl.y)*(.22+fres)*(.45+canopy);
 }

 if(k==12)rgb+=c*c*.65;

 if(k>=13)rgb=rgb*.57+c*c*(.35+.41*max(0.,dot(N,sun))+.1*max(0.,N.y));
 rgb=rgb*(1.-.38*beads.x)+beads.y*vec3(.24,.33,.39)*(.58+.42*lit);
 // Inverse water coverage lets alpha-blended spray obscure the reflection too.
 gl_FragColor=vec4(sqrt(max(rgb,vec3(0.))*.48),1.-water);
}`,xa=Pe+Po+`
uniform highp sampler2D scene,sceneDepth;
// Undo the perspective depth mapping before evaluating fog or contact shadows.
float depthAt(vec2 uv){
  float d=texture(sceneDepth,uv).x;
  return .06*farZ/(farZ*(1.-d)+.06*d);
}
// View space is positive-Z. March only on puddles, before the lens warp and tone map.
vec2 screenUV(vec3 p){return .5+.5*p.xy/(lens*p.z);}
vec3 viewAt(vec2 uv){return vec3((uv*2.-1.)*lens,1.)*depthAt(uv);}
vec3 surfaceNormal(vec2 uv,vec3 centre){
  vec2 px=2./vec2(textureSize(sceneDepth,0));
  vec3 a=viewAt(uv+vec2(px.x,0))-centre,b=centre-viewAt(uv-vec2(px.x,0));
  vec3 c=viewAt(uv+vec2(0,px.y))-centre,d=centre-viewAt(uv-vec2(0,px.y));
  vec3 n=cross(abs(a.z)<abs(b.z)?a:b,abs(c.z)<abs(d.z)?c:d);
  n=transpose(basis)*normalize(n);
  return n.y<0.?-n:n;
}
vec4 traceWater(vec3 p,vec3 ray){
  float prev=.045;
  int count=reflectionSteps;
  for(int j=1;j<=34;j++){
    if(j>count)break;
    float f=float(j)/float(count);
    float t=.06+2.7*f+22.*f*f;
    vec3 q=p+ray*t;
    if(q.z<.1)break;
    vec2 uv=screenUV(q);
    vec2 edge=min(uv,1.-uv);
    if(min(edge.x,edge.y)<.003)break;
    float gap=q.z-depthAt(uv);
    if(gap>=0.){
      // Refine the depth crossing. Reject occluders between the eye and the reflected ray.
      float lo=prev,hi=t;
      for(int i=0;i<5;i++){
        float mid=(lo+hi)*.5;
        vec3 m=p+ray*mid;
        if(m.z>depthAt(screenUV(m)))hi=mid;else lo=mid;
      }
      vec3 hit=p+ray*hi;
      uv=screenUV(hit);
      gap=hit.z-depthAt(uv);
      float thick=.04+.025*hit.z;
      vec4 color=textureLod(scene,uv,0.);
      float confidence=(1.-smoothstep(thick*.5,thick*1.8,abs(gap)))*smoothstep(.55,.98,color.a);
      confidence*=smoothstep(.01,.095,min(edge.x,edge.y))*(1.-smoothstep(14.,25.,hi));
      confidence*=smoothstep(.14,.5,hi)*smoothstep(.75,1.5,hit.z);
      // A small rough footprint instead of a sharp copy of the reflected trees.
      vec2 blur=vec2(1.5+.15*hi)/vec2(textureSize(scene,0));
      vec3 filtered=color.rgb*.4;
      filtered+=.15*(textureLod(scene,uv+blur,0.).rgb+textureLod(scene,uv-blur,0.).rgb);
      blur.y=-blur.y;
      filtered+=.15*(textureLod(scene,uv+blur,0.).rgb+textureLod(scene,uv-blur,0.).rgb);
      vec3 rgb=filtered*filtered/.48;
      return vec4(mix(rgb,vec3(.148,.212,.238),1.-exp(-.035*hi)),confidence);
    }
    prev=t;
  }
  return vec4(0.);
}
vec3 puddle(vec3 base,vec2 uv,float z,vec3 dir,float mask){
  vec3 p=vec3((uv*2.-1.)*lens,1.)*z;
  vec2 xz=(eye+transpose(basis)*p).xz;
  vec2 wave=ripple(xz*2.56)+ripple(xz*3.45+4.16);
  vec3 normal=mix(surfaceNormal(uv,p),vec3(0,1,0),.2);
  normal=normalize(normal+vec3(wave.x,0.,wave.y)*.075);
  // Close to the tyre the view is steep and reflected geometry leaves the screen.
  // Return the shaded bed on misses; stretching the last screen texel causes streaks.
  float grazing=1.-clamp(-dot(dir,normal),0.,1.);
  float range=smoothstep(2.2,5.2,length(p))*(1.-smoothstep(12.,21.,length(p)));
  float weight=mask*range*(.037+.26*grazing*grazing*grazing);
  if(weight<.003)return base;
  vec3 viewRay=basis*reflect(dir,normal);
  if(viewRay.z<=.035)return base;
  vec4 hit=traceWater(p+.032*(basis*normal),viewRay);
  float clear=textureLod(mud,xz*.28,1.).a;
  return mix(base,min(hit.rgb,vec3(.32,.36,.38)),weight*hit.a*(.52+.46*clear));
}
uniform float speed;
varying vec2 coords;
vec3 tonemap(vec3 x){return clamp(x*(2.51*x+.03)/(x*(2.43*x+.59)+.14),0.,1.);}
void main(){
 vec2 q=coords*2.-1.;float rr=dot(q,q*vec2(1.,.36));
 vec2 u=q*(.81+.132*rr)*.5+.5;
 vec3 D=transpose(basis)*vec3((u*2.-1.)*lens,1.);vec3 dir=normalize(D);
 vec4 raw=texture2D(scene,u);float z=depthAt(u);float d=min(z*length(D),65.);float nd=clamp(dot(dir,sun),0.,1.);
 float dust=fract(0.754877666*gl_FragCoord.x+0.569840296*gl_FragCoord.y);vec3 l=shadow(eye);float extent=min(30.,d);
 int samples=shaftSamples;
 vec3 stepL=(shadow(eye+dir*extent)-l)/float(samples);float scatter=0.;
 l+=stepL*dust;
 if(rain<.5){
   // Integrate only up to the first visible surface, favouring gaps in the nearby canopy.
   for(int i=0;i<samples;i++){
     float dist=(float(i)+dust)*extent/float(samples);
     float height=1.42+(dir.y+.224*dir.z)*dist;
     float opening=lightAt(l)*smoothstep(1.05,3.8,height);
     opening*=1.-smoothstep(.405,.49,max(abs(l.x-.5),abs(l.y-.5)));
     // Sample in the sun's projection: a gap stays aligned through the entire shaft.
     vec2 canopy=(l.xy-.5)*vec2(49.,63.)+shadowOrigin.xz-vec2(.6704545,.772727)*shadowOrigin.y;
     float gap=textureLod(mud,canopy*.082,2.).a;
     float shaft=smoothstep(.58,.78,gap)*smoothstep(.37,.66,textureLod(mud,canopy*.029+1.4,3.).a);
     scatter+=opening*(.13+2.85*shaft)*(1.-smoothstep(7.,31.,dist)*.76);
     l+=stepL;
   }
   scatter*=extent/float(samples);
 }
 vec3 c=raw.rgb;
 float blur=smoothstep(1.3,2.55,d)*smoothstep(.16,1.21,rr)*min(speed,1.42);
 if(blur>.001){
   vec2 delta=(u-vec2(.5,.63))*.012*blur;
   vec3 acc=raw.rgb;float weight=1.;
   for(int i=0;i<8;i++){
     float t=(float(i)+dust)*.25-1.;
     float w=1.-abs(t)*.67;
     acc+=textureLod(scene,u+delta*t,0.).rgb*w;weight+=w;
   }
   c=mix(c,acc/weight,smoothstep(0.,.12,blur));
 }
 c=c*c/.48;
 if(rain>.5 && raw.a<.985 && d>2.2 && d<21.)c=puddle(c,u,z,dir,1.-raw.a);
 // Depth-pair obscurance: reject silhouettes and thin surfaces crossing the horizon.
 if(contactEnabled>.5 && d<20. && z>.23){
   vec2 size=vec2(textureSize(scene,0));
   vec2 tap=vec2(.0034,.0016)*clamp(3./z,.57,2.45);float occ=0.;
   for(int i=1;i<=6;i++){
     vec2 delta=tap*sqrt(float(i))*vec2(1.,size.x/size.y);
     vec2 gap=z-vec2(depthAt(u+delta),depthAt(u-delta));
     float mask=1.-smoothstep(.12,.69,max(abs(gap.x),abs(gap.y)));
     occ+=clamp((gap.x+gap.y)*11./max(z,1.)-.025,0.,1.)*mask;
     tap=mat2(.42,.9075,-.9075,.42)*tap;
   }
   c*=1.-.078*occ*(1.-smoothstep(12.,20.,d));
 }
 float fog=1.-exp(-.030*d);vec3 sky=mix(vec3(.119,.185,.196),vec3(.69,.76,.66),smoothstep(.02,.78,dir.y));
 sky+=vec3(1.,.82,.52)*pow(nd,6.)*.37;
 if(rain>.5){
   fog=1.-exp(-.056*d);
   sky=mix(vec3(.148,.212,.238),vec3(.43,.51,.56),smoothstep(-.05,.72,dir.y));
   c=mix(c,vec3(dot(c,vec3(.22,.67,.11))),.13)*vec3(.92,.985,1.04);
 }
 if(z>=farZ-.1)c=sky*(1.6-.41*rain);
 c=mix(c,sky,max(fog*fog,smoothstep(farZ*.64,farZ,d)));
 if(rain<.5){
   float phase=.0028+.013*pow(nd,2.)+.032*pow(nd,6.)+.12*pow(nd,55.);
   c+=vec3(1.,.79,.44)*phase*scatter;
   c+=vec3(.37,.27,.127)*pow(nd,10.)*.078;
 }
 c=tonemap(c*(1.27-.42*rr)*mix(1.025,1.,rain));c=mix(c,vec3(dot(c,vec3(.22,.67,.11))),.159);
 c=pow(c,vec3(.466));c+=vec3(.007,.012,.018)+.012*(dust-.5);
 if(crashTime>0.){
    float pulse=exp(-crashTime*6.);
    c=mix(c,vec3(dot(c,vec3(.24,.68,.08))),.26);
    c*=1.-.24*smoothstep(.24,1.4,rr);
    c+=vec3(.21,.109,.048)*pulse;
    c*=1.-smoothstep(.89,.91,abs(q.y))*.89*smoothstep(0.,.21,crashTime);
 }
 c*=1.-thump*.25*smoothstep(.33,1.36,rr);
 gl_FragColor=vec4(c*(1.-fade),1.);
}`,{cos:ut,sin:K,PI:ht}=Math,pt=new H(0,1,0),L=(s,t,e)=>new H(s,t,e),wt=(s,t=1,e=0)=>L(K(s)*t,e,ut(s)*t),Ut=(s,t)=>L(Z(s)+t,_t(s,t),s),Ce=L(.32,.238,.151),wa=L(.32,.55,.12);class ws{data=[];idx=[];vertex(t,e,a,i,o,n){this.data.push(t.x,t.y,t.z,e.x,e.y,e.z,a.x,a.y,a.z,i,o,n)}quad(t,e=2){this.idx.push(t,t+1,t+e,t+1,t+e+1,t+e)}tube(t,e,a,i,o,n=7,r=2){const c=e.clone().sub(t),p=c.length();c.normalize();const h=c.clone().cross(Math.abs(c.y)>.9?L(0,0,1):pt).normalize(),u=c.clone().cross(h);for(let d=0;d<=n;d++){const m=d/n*2*ht,z=h.clone().multiplyScalar(ut(m)).addScaledVector(u,K(m));d<n&&this.quad(this.data.length/12),this.vertex(t.clone().addScaledVector(z,a),z,o,m*a,0,r),this.vertex(e.clone().addScaledVector(z,i),z,o,m*a,p,r)}}box(t,e,a,i=5){const o=[L(e.x/2,0,0),L(0,e.y/2,0),L(0,0,e.z/2)];for(let n=0;n<3;n++)for(const r of[-1,1]){const c=t.clone().addScaledVector(o[n],r),p=o[n].clone().normalize().multiplyScalar(r);this.quad(this.data.length/12);for(const h of[-1,1])for(const u of[-1,1]){const d=c.clone().addScaledVector(o[(n+1)%3],h).addScaledVector(o[(n+2)%3],u);this.vertex(d,p,a,d.x+d.y,d.z,i)}}}rock(t,e,a,i){const o=e>.28?8:5,n=L(e*(.84+i()*.2),e*(.56+i()*.42),e*(.83+i()*.36)),r=i()*6;if(e>.28){for(let M=0;M<28;M++)i();const c=Math.abs(t.x-Z(t.z))<mt(t.z)+2.85,p=c?e>.68?27:19:12,h=c?e>.68?15:11:7,u=K(r*3.73),d=ut(r*5.22),m=.35+.32*ut(r*2.11);n.y*=.92+.24*u,n.z*=1.1+.26*d;const z=(M,w)=>{const A=ut(w),l=M+.095*K(2*w+r),P=K(l),v=ut(l),f=K(w),g=1/Math.max(.75,Math.abs(P),Math.abs(v)),N=1+m*(g-1),S=f*8.1+.9*P+.66*v+r,y=Math.pow(Math.max(0,ut(S)),9),x=.93+.076*K(3*l+r+w)+.054*ut(5*l+3*w)-.063*y+.024*K(9*l+w*6),T=A*x*N,b=L(P*T,f,v*T);return b.x+=.14*f*d+.038*A*K(S),b.z+=.085*f*u,b.y=Math.min(b.y,.72+.14*u+.16*b.x*d+.115*b.z)+.023*A*K(6*l+w*8),b.x=Math.max(-.85+.09*b.z,Math.min(b.x,.84-.18*b.z+.13*b.y)),b.multiply(n).add(t)};for(let M=0;M<=p;M++)for(let w=0;w<=h;w++){const A=2*ht*M/p+r,l=-1.24+w*(ht/2+1.24)/h,P=z(A,l),v=z(A+.05,l).sub(z(A-.05,l)).cross(z(A,l+.04).sub(z(A,l-.04))).normalize();(w===h||v.lengthSq()<.1)&&v.copy(pt),M<p&&w<h&&this.quad(this.data.length/12,h+1),this.vertex(P,v,a.clone().multiplyScalar(.67+.36*K(l)),e,r,3)}return}n.y*=.46+.29*K(r*3)**2,n.z*=.74+.52*ut(r*2)**2;for(let c=0;c<=o;c++){const p=c*2*ht/o+r;for(let h=0;h<4;h++){const u=h*.64-.36,d=wt(p,ut(u),K(u)),m=d.clone().multiply(n).multiplyScalar(c%o===0?1:.78+i()*.4).add(t);h<3&&c<o&&this.quad(this.data.length/12,4),this.vertex(m,d,a.clone().multiplyScalar(.46+.2*h),e,r,3)}}}mesh(){return Cs(new Float32Array(this.data),this.idx)}}function Cs(s,t){const e=new Ie,a=new qo(s,12);for(const[i,o,n]of[["position",3,0],["normal",3,3],["tint",3,6],["uv",2,9],["kind",1,11]])e.setAttribute(i,new Ro(a,o,n));return e.setIndex(Array.isArray(t)?t:new de(t,1)),e}function To(s,t=!1){const e=Mt(73+s*711),a=new ws,i=s===1,o=s===2,n=s===3,r=n||o?8:11,c=n?1:o?t?4:2:i?t?9:5:t?13:7,p=o||n?2:i?t?3:2:t?5:3;for(let h=0;h<r;h++){const u=h*2.4+e()*.4,d=wt(u),m=wt(u+1.57),z=.62+e()*.68,M=e()*1.18+.12,w=.63+e()*.63,A=e()-.5,l=wa.clone().lerp(L(.065,.26,.126),e()).multiplyScalar(.82+e()*.57);n&&l.set(.19+e()*.29,.28+e()*.34,.1+e()*.12);for(let P=0;P<=c;P++){const v=P/c,f=v*(.43+M)-w*v*v*.79,g=v*(1.12-M*.47),N=n?.55:i?.17:(o?.061:.177)*(.017+Math.pow(Math.sin(v**1.41*ht),.7));for(let S=0;S<p;S++){const y=S*2/(p-1)-1,x=n?d.clone().multiplyScalar(.3).addScaledVector(pt,.83):d.clone().multiplyScalar(1.58*v*w-.43-M).addScaledVector(pt,1.12-M*.47).addScaledVector(m,-A+.36*y),T=n?d.clone().multiplyScalar(v).addScaledVector(pt,v*(M-.67)).addScaledVector(m,y*N):d.clone().multiplyScalar(g).addScaledVector(pt,f+N*((A+v*.33)*y-.3*Math.abs(y))).addScaledVector(m,y*N+.16*v*v*A);if(t&&!n&&!o){const b=K(h*7.3+v*32+y*1.9),k=y*y;T.y+=N*k*(.125*b-.18*v),T.addScaledVector(m,.033*b*N*y),x.addScaledVector(m,.21*y+.07*b*k).addScaledVector(d,-.085*k*ut(h*7.3+v*32+y*1.9))}S<p-1&&P<c&&a.quad(a.data.length/12,p),a.vertex(T.multiplyScalar(z),x.normalize(),l.clone().multiplyScalar(n?1:.31+.69*Math.sqrt(v)),y*.5+.5,v,n?6:i?8:4)}}}return a.mesh()}const _e=[0,1,2,3].map(s=>To(s)),bs=[0,1,2].map(s=>To(s,!0)),Qt=18;function Gs(s,t,e){const a=Math.floor(s/Qt)-2,i=Math.floor((s+e)/Qt)+2,o=Math.floor(t/Qt)-2,n=Math.floor((t+e)/Qt);return{low:a,high:i,rear:o,front:n,keeps:r=>r>=a&&r<=i||r>=o&&r<=n}}function ba(s,t){const e=s*Qt,a=e+Qt,i=Mt(s*3131+719),o=(f,g)=>f+(g-f)*i(),n=()=>i()<.5?-1:1,r=new qt,c=new ws,p=new ws,h=_e.map(()=>[]),u=[],d=(f,g,N)=>{if(f!==3&&$t(g.z,g.x)<.08)return;const S=i()*6.28,y=o(.82,1.24);if(f===3){const x=Math.abs(g.x-Z(g.z)),T=g.y-rt(g.z);if(x<3+N*1.85&&T<4+N*1.4&&T>-1-N*1.6)return}h[f].push(new Xt().makeRotationY(S).scale(L(N,N*y,N)).setPosition(g))},m=[-56,-43,-31,-23,-18,-14,-11,-9,-8,-7,-6,-5.5,-5,-4.5,...Array.from({length:65},(f,g)=>(g-32)*.125),4.5,5,5.5,6,7,8,9,11,14,18,23,31,43,56];for(let f=0;f<=108;f++){const g=e+f/6,N=Z(g),S=mt(g);for(let y=0;y<m.length;y++){const x=m[y],T=(_t(g,x+.06)-_t(g,x-.06))/.12,b=(_t(g+.06,x+N-Z(g+.06))-_t(g-.06,x+N-Z(g-.06)))/.12;y<m.length-1&&f<108&&c.quad(c.data.length/12,m.length);const k=Mo(g,x);c.vertex(Ut(g,x),L(-T,1,-b).normalize(),L(Math.abs(x)-S,x,(me(g)?1:0)-Y((.55-$t(g,N+x))/.55)),k.mud,k.depth,1)}}for(const f of ue){let g=function(S,y,x){return L(Z(S)+y,rt(S,y)+x,S)};for(let S=0;S<20;S++){const y=f-Se+S*.25;if(y<e||y>=a)continue;const x=L(.56,.411,.258).multiplyScalar(.93+.16*Math.sin(S*5.7));for(let T=-4;T<4;T++){c.quad(c.data.length/12);for(const b of[y,y+.237])for(const k of[T*1.14/4,(T+1)*1.14/4]){const D=g(b,k,.042),F=L(-.064*k,1,-(rt(b+.035,k)-rt(b-.035,k))/.07).normalize();c.vertex(D,F,x,k,b,5)}}for(const T of[-1,1]){const b=T*1.14;if(c.tube(g(y,b,.047),g(y+.25,b,.047),.049,.049,S%4<2?L(1,.31,.063):L(.115,.119,.1),6,12),S===18&&c.tube(g(y,b,.05),g(y,b,.54),.036,.036,L(1,.33,.056),6,12),S===4||S===10||S===16){c.quad(c.data.length/12);for(const k of[0,.15])for(const D of[T*.63,0]){const F=g(y+k+(D===0?.37:0),D,.069);c.vertex(F,pt,L(1,.72,.32),F.x,F.z,12)}}}}}for(const[f,g]of Te){const N=Math.ceil((g-f)/.218),S=(g-f)/N;for(let y=0;y<N;y++){const x=f+S*(y+.5);if(!(x<e||x>=a)){c.box(L(Z(x),rt(x)-.051,x),L(o(2.12,2.21),.128,S-.009),L(.51,.38,.238).multiplyScalar(o(.87,1.28)));for(const T of[-1,1])p.box(L(Z(x)+T*.84,rt(x)+.014,x),L(.031,.01,.033),L(.19,.18,.156),11)}}}for(const f of ko){const{a:g,b:N}=f;if(!(g.z<e||g.z>=a)){for(const S of f.last?[g,N]:[g])c.tube(S.clone().addScaledVector(pt,-6.52),S.clone().addScaledVector(pt,.1),.074,.066,Ce,9);c.tube(g,N,Je,Je,Ce,10,f.id),c.tube(g.clone().addScaledVector(pt,-.46),N.clone().addScaledVector(pt,-.46),.055,.055,Ce)}}function z(f,g,N,S,y,x,T=!1){const b=g.clone().sub(f),k=b.length(),D=b.clone().normalize(),F=D.clone().cross(pt).normalize(),q=F.clone().cross(D),C=(x()-.5)*.34,B=.045+.1*x(),Q=x()*6.28,et=y?T?4:7:3,tt=y?T?5:9:5,G=E=>f.clone().addScaledVector(b,E).addScaledVector(F,k*(C*K(ht*E)+.027*K(ht*E*3)*ut(Q))).addScaledVector(q,k*(-B*K(ht*E)+.034*K(ht*E*2)));let U=F.clone();const j=Array.from({length:et+1},(E,X)=>G(X/et));for(let E=0;E<=et;E++){const X=E/et,O=j[E],st=j[Math.min(et,E+1)].clone().sub(j[Math.max(0,E-1)]).normalize();U.projectOnPlane(st).normalize();const vt=st.clone().cross(U),V=N*(.075+.925*(1-X)**.81)*(E===0?1.32:1);for(let W=0;W<=tt;W++){const $=2*ht*W/tt,it=U.clone().multiplyScalar(ut($)).addScaledVector(vt,K($)),dt=K(3*$+Q+X*2.3)+.48*ut(5*$-X*3),xt=S.clone().multiplyScalar(.94+.058*dt+.08*it.y);it.y>.28&&xt.lerp(L(.16,.255,.081),.38*(it.y-.28)),E<et&&W<tt&&c.quad(c.data.length/12,tt+1),c.vertex(O.clone().addScaledVector(it,V*(1+.085*dt)),it,xt,$*N,X*k,2)}}if(T){const E=j[2].clone().addScaledVector(F,.23).addScaledVector(D,.22).addScaledVector(pt,.24);c.tube(j[2],E,N*.47,.006,S,5);return}if(y)for(const E of[3,5]){const X=E===3?-1:1,O=j[E].clone().addScaledVector(b,.22+.14*x()).addScaledVector(F,X*k*(.16+.21*x())).addScaledVector(pt,.23+.72*x()),st=N*(E===3?.44:.29);z(j[E],O,st,S,!0,x,!0),(O.y>rt(O.z)+3.85||Math.abs(O.x-Z(O.z))>4.8)&&h[3].push(new Xt().makeRotationY(Q+E).scale(L(1.18,.84,1.32)).setPosition(O))}}function M(f,g,N){const S=Ce.clone().multiplyScalar(o(.71,1.51)),y=o(12,26),x=f.clone().add(wt(i()*6.28,o(.5,3.5),y)),T=f.clone().addScaledVector(pt,-.36),b=f.clone().lerp(x,.078);if(N&&u.push(T.x,T.y,T.z,g*1.16,x.x,x.y,x.z),N){const U=f.z*.753,j=[0,.016,.042,.078,.14,.23,.4,.67,1];for(const[E,X]of j.entries()){const O=T.clone().lerp(x,X).add(wt(U,.16*K(X*8)));for(let st=0;st<=19;st++){const vt=st*ht*2/19,V=K(5*vt+U+X*3),W=K(3*vt+X*4),$=Math.exp(-X*43),it=g*(1-.72*X+.057*V+.048*W+$*(.86+.4*V)),dt=wt(vt-.14*ut(5*vt+U+X*3),1,.025+$*.6).normalize(),xt=O.clone().add(wt(vt,it));st<19&&E<j.length-1&&c.quad(c.data.length/12,20),c.vertex(xt,dt,S.clone().multiplyScalar((1+.073*V)*(1-.43*$)),vt*g,X*y,2)}}}else c.tube(T,b,g*1.72,g,S,7),c.tube(b,x,g,g*.28,S,6);if(N)for(let G=0;G<5;G++){const U=f.clone().add(wt(G*1.26,o(1.9,4)*g));U.y=_t(U.z,U.x-Z(U.z))-.1;let j=f.clone().addScaledVector(pt,g*1.91);for(let E=1;E<=4;E++){const X=E*.25,O=f.clone().lerp(U,X).add(wt(G*1.26+1.57,g*.27*K(X*5)));O.y=_t(O.z,O.x-Z(O.z))+g*(1.91*(1-X)**3-.22*X),Math.abs(O.x-Z(O.z))<mt(O.z)-.12&&(O.y-=g*.73),c.tube(j,O,g*(.61-.53*(X-.25)),g*(.61-.53*X),S,9),j=O}}const k=Mt(Math.round(f.z*11781+f.x*103));for(let G=0;G<(N?4:2);G++){const U=f.clone().lerp(x,o(.26,.65)),j=wt(i()*6.28,o(1.7,4.8),o(.45,2.9)),E=U.clone().add(j);if(U.y>rt(U.z)+3.5||Math.abs(E.x-Z(E.z))>3.3){if(N){const X=(U.y-T.y)/(x.y-T.y);U.copy(T).lerp(x,X).add(wt(f.z*.753,.16*K(X*8)))}z(U,E,Math.min(.207,g*.41),S,N,k)}d(3,E,o(2.8,6))}if(d(3,x,6),!N)return;const D=o(5.9,9.2),F=i()*6.28,q=o(3,7),C=G=>{const U=G/(x.y-T.y);return T.clone().lerp(x,U).add(wt(f.z*.753,.16*K(U*8)))},B=C(D),Q=C(D+1.1),et=wt(F,q*.27);Math.abs(B.x-Z(B.z))<4.4&&(et.x=Math.sign(f.x-Z(f.z))*Math.abs(et.x));let tt=B;for(let G=1;G<=13;G++){const U=G/13,j=B.clone().lerp(Q,U).addScaledVector(et,K(U*ht));j.y-=K(U*ht)*1.82,j.add(wt(F+1.57,.31*K(2*U*ht))),c.tube(tt,j,.019,.019,L(.17,.18,.08),5),tt=j}d(3,f.clone().addScaledVector(pt,4.2),2)}for(const f of uo)f.z>=e&&f.z<a&&M(Ut(f.z,f.a),f.r,!0);for(let f=0;f<150;f++){const g=o(e,a),N=n()*(mt(g)+(f<22?o(1.2,5.7):f<71?o(5.7,16):o(16,40))),S=o(.25,.87)**2,y=Ft(g)?Math.max(0,6.5-Math.abs(N))*.56:0,x=N+Math.sign(N)*y;$t(g,Z(g)+x)>S+.2&&M(Ut(g,x),S,f<28)}for(const f of Ts){let g=function(S,y,x,T,b,k,D){const F=b>.085,q=F?11:7,C=F?5:3,B=N()*6.283,Q=L(.21,.226,.218).lerp(L(.58,.457,.342),N()).multiplyScalar(.66+N()*.81);if(N()<.15&&Q.set(.6,.578,.52),!(T<e||T>=a))for(let et=0;et<=C;et++)for(let tt=0;tt<=q;tt++){const G=-.54+et/C*(ht*.5+.54),U=tt/q*ht*2,j=L(ut(U)*ut(G),K(G),K(U)*ut(G)),E=j.clone().multiply(L(b,k,D)).multiplyScalar(1+.068*K(U*3+B)*ut(G));et<C&&tt<q&&S.quad(S.data.length/12,q+1),S.vertex(E.add(L(y,x,T)),j.divide(L(b,k,D)).normalize(),Q,-b,B,3)}};if(f.z+3<e||f.z-3>=a)continue;const N=Mt(f.z*847);for(const S of vo(f))g(c,S.x,S.y,S.z,S.rx,S.ry,S.rz);for(let S=0;S<1950;S++){const y=f.x+(N()-.5)*(S<1500?6.8:15),x=pe(f,y),T=x.center+(N()*2-1)*(x.width+.24),b=y-Z(T),k=.017+N()**1.62*.057;g(p,y,_t(T,b)-k*.1,T,k,k*(.32+.34*N()),k*(.56+.66*N()))}}for(const f of fo)f.z>=e&&f.z<a&&c.rock(Ut(f.z,f.a),f.r,L(.47,.42,.34),i);const w=Mt(98317+s*727),A=(f,g)=>f+(g-f)*w();function l(f,g,N,S,y){for(let x=0;x<N;x++){const T=w()*ht*2,b=S*w()**1.52,k=f+b*K(T),D=g+.58*b*ut(T);if(ne(k)||Ft(k)||Math.abs(D)<.24)continue;const F=y*(.18+.82*w()**2)*(1-.42*b/S),q=Ut(k,D);q.y-=F*.068,p.rock(q,F,L(.47,.425,.37).multiplyScalar(A(.69,1.19)),w)}}for(let f=0;f<88;f++){const g=A(e,a),N=w()<.5?-1:1,S=A(.38,1.5),y=A(.02,6.9),x=N*(mt(g)+y+S*.93);if($t(g,Z(g)+x)<S+.15)continue;const T=Ut(g,x);T.y-=S*.22;const b=L(.46,.435,.4).lerp(L(.46,.343,.237),.45+.43*K(g*.088)).multiplyScalar(A(.78,1.25));if(c.rock(T,S,b,w),y<5&&u.push(T.x,T.y,T.z,S*1.09,T.x,T.y+S*.92,T.z),y<1.85&&w()<.75){const k=N*(mt(g)+.12+y*.57);if(l(g,k,8+Math.floor(w()*17),.6+S,.08+.093*S),S>.79){const D=Ut(g+.52*S,N*(mt(g)+y+.36*S));D.y-=.14*S,c.rock(D,S*.48,b,w)}}}const P=me(e+Qt*.5),v=Math.floor(A(P?16:3,P?29:9));for(let f=0;f<v;f++){const g=A(e,a),S=(w()<.5?-1:1)*(mt(g)-A(-.16,P?1.21:.73));l(g,S,Math.floor(A(6,23)),A(.42,1.76),A(.043,P?.143:.087))}for(let f=0;f<(P?75:18);f++)l(A(e,a),A(-1.25,1.25),1,.16,.048);for(const[f,g,N,S,y]of[[0,89,.32,3.5,1.44],[1,130,1,8.5,2.23],[1,73,.12,2,.9],[2,324,-.16,1.97,.46],[0,106,2,13,1.35],[2,202,-.39,1,.185]])for(let x=0;x<g;x++){const T=o(e,a),b=n()*(mt(T)+o(N,S)),k=Ut(T,b);k.y-=.032,d(f,k,Math.min(y*o(.36,1.24),Math.max(.17,Math.abs(b)-.64)))}for(let f=0;f<6;f++){const g=o(e,a);if(Ft(g)||ne(g)||mt(g)>2.1)continue;const N=n()*(mt(g)+o(.09,.35));d(f%2,Ut(g,N),o(1.05,1.48))}for(let f=0;f<380;f++){const g=o(e,a);if(Ft(g)||ne(g))continue;const N=Ut(g,n()*(mt(g)+o(-1.39,.3))),S=o(0,6.28),y=o(.023,.17),x=L(.71,.46,.18).multiplyScalar(o(.58,1.16));if(!($t(g,N.x)<-.07)){N.y+=.016;for(let T=0;T<=4;T++)for(let b=-1;b<=1;b++){const k=T/4,D=y*.21*K(k*ht),F=N.clone().add(wt(S,y*(k-.5))).add(wt(S+ht/2,b*D));F.y=_t(F.z,F.x-Z(F.z))+.012+y*(.05*Math.abs(b)+.064*K(ht*k)),T<4&&b<1&&p.quad(p.data.length/12,3),p.vertex(F,wt(S+ht/2,-b*.25,1),x,b*.5+.5,k,4)}}}for(const f of[...Be.slice(1),Zt])if(e<=f&&f<a){const g=f===Zt,N=g?2.15:1.15,S=mt(f)+.25;for(const y of[-1,1]){const x=Ut(f,y*S);c.tube(x,x.clone().addScaledVector(pt,N),.035,.035,Ce),c.box(x.clone().addScaledVector(pt,N-.17),L(.11,.36,.11),L(.99,.29,.036),12)}if(g)for(let y=0;y<24;y++)for(let x=0;x<2;x++)c.box(L(Z(f)-S+(y+.5)*S/12,rt(f)+2.12+x*S/12,f),L(S/12,S/12,.06),L(1,1,1).multiplyScalar((y+x)%2?.096:.95),12)}return r.userData.sight=new Float32Array(u),r.add(new jt(c.mesh(),t),new jt(p.mesh(),t)),h.forEach((f,g)=>{const N=new As(_e[g],t,f.length);f.forEach((S,y)=>N.setMatrixAt(y,S)),r.add(N)}),r}function Ma(s){for(const t of s.children)t instanceof As?t.dispose():t instanceof jt&&t.geometry.dispose();s.removeFromParent()}function za(s,t,e,a,i){const o=s.planes,n=e.elements;for(let c=0;c<4;c++){const p=c>>1,h=p?a.y:a.x,u=c%2?-1:1,d=o[c].normal.set(h*n[2]+u*n[p],h*n[5]+u*n[p+3],h*n[8]+u*n[p+6]).normalize();o[c].constant=-d.dot(t)}const r=o[4].normal.set(n[2],n[5],n[8]);o[4].constant=-r.dot(t)-.06,o[5].normal.copy(r).negate(),o[5].constant=r.dot(t)+i}function ka(s,t,e,a){const{min:i,max:o}=s;return a.min.set(Math.floor(e*(.5+(i.x-t.x-.6704545*(o.y-t.y))/49))-2,Math.floor(e*(.5+(i.z-t.z-.772727*(o.y-t.y))/63))-2),a.max.set(Math.ceil(e*(.5+(o.x-t.x-.6704545*(i.y-t.y))/49))+2,Math.ceil(e*(.5+(o.z-t.z-.772727*(i.y-t.y))/63))+2),a}class Sa{previous=new Rs;current=new Rs;bounds=new Bs;part=new Bs;collect=t=>{t instanceof jt&&(t.geometry.boundingBox||t.geometry.computeBoundingBox(),this.bounds.union(this.part.copy(t.geometry.boundingBox).applyMatrix4(t.matrixWorld)))};reset(){this.previous.makeEmpty()}update(t,e,a,i){t.updateMatrixWorld(!0),this.bounds.makeEmpty(),t.traverseVisible(this.collect);const o=ka(this.bounds.expandByScalar(.5),e,a,this.current),{min:n,max:r}=o;if(o.isEmpty()||!Number.isFinite(n.x+n.y+r.x+r.y))return this.reset(),!1;const c=this.previous,p=!c.isEmpty();c.union(o);const h=Math.max(0,c.min.x),u=Math.max(0,c.min.y);return i.set(h,u,Math.min(a,c.max.x)-h,Math.min(a,c.max.y)-u),this.previous.copy(o),p&&i.z>0&&i.w>0}}function Aa(s,t,e,a){const i=s.planes;i[0].setComponents(1,-.6704545,0,49*(.5-a.x/e)),i[1].setComponents(-1,.6704545,0,49*((a.x+a.z)/e-.5)),i[2].setComponents(0,-.772727,1,63*(.5-a.y/e)),i[3].setComponents(0,.772727,-1,63*((a.y+a.w)/e-.5)),i[4].setComponents(0,1,0,32.5),i[5].setComponents(0,-1,0,32.5);for(const o of i)o.normalize().translate(t)}const Pa=_e.map((s,t)=>{let e=0;for(const a of[s,bs[t]]){if(!a)continue;const i=a.attributes.position;for(let o=0;o<i.count;o++)e=Math.max(e,Math.hypot(i.getX(o),i.getY(o),i.getZ(o)))}return e}),Ms=new WeakMap,Ks=.55;class Ta{source;bounds;indices;last;roots=new Bo;constructor(t,e){const a=new Xt,i=new H;this.source=new Float32Array(t.instanceMatrix.array),this.indices=new Int32Array(t.count),this.bounds=new Float32Array(t.count*4);for(let o=0;o<t.count;o++)t.getMatrixAt(o,a),i.setFromMatrixPosition(a).toArray(this.bounds,4*o),this.roots.expandByPoint(i),this.bounds[o*4+3]=Pa[e]*a.getMaxScaleOnAxis()+1.25+Ks,this.indices[o]=o;t.instanceMatrix.setUsage(ae),t.computeBoundingSphere()}reusable(t){if(!this.last)return!1;const{center:e,radius:a}=this.roots;for(let i=0;i<6;i++){const o=t.planes[i],n=this.last.planes[i];if(o.distanceToPoint(e)-n.distanceToPoint(e)+a*o.normal.distanceTo(n.normal)>Ks)return!1}return!0}select(t,e){if(this.reusable(e))return t.count;this.last??=new so,this.last.copy(e);let a=0,i=!1;const o=t.instanceMatrix.array,n=this.bounds;t:for(let r=0;r<this.indices.length;r++){const c=n[4*r],p=n[4*r+1],h=n[4*r+2],u=n[4*r+3];for(let d=0;d<6;d++){const m=e.planes[d],z=m.normal;if(z.x*c+z.y*p+z.z*h+m.constant<-u)continue t}if(this.indices[a]!==r){this.indices[a]=r;for(let d=0;d<16;d++)o[a*16+d]=this.source[r*16+d];i=!0}a++}return i&&(t.instanceMatrix.needsUpdate=!0),t.count=a,a}}function Qs(s){return Ms.get(s)?.source??s.instanceMatrix.array}function Hs(s,t){let e=0;for(const a of s.values())if(a.visible)for(let i=2;i<a.children.length;i++){const o=a.children[i];if(!o.visible)continue;let n=Ms.get(o);n||(n=new Ta(o,i-2),Ms.set(o,n)),e+=n.select(o,t)}return e}const Do=640;function Da(s){const{position:t,uv:e}=s.attributes;let a=1;for(;a<e.count&&e.getY(a)===0;)a++;let i=a;for(;i<e.count&&e.getY(i)>0;)i++;return{position:t,cols:a,rows:i/a,leaves:e.count/i}}const Js=new WeakMap;function Fa(s,t,e,a,i){const{position:o,cols:n,rows:r}=s,c=I(e,0,1)*(n-1),p=I(a,0,1)*(r-1),h=Math.min(n-2,Math.floor(c)),u=Math.min(r-2,Math.floor(p));let d=(t*r+u)*n+h,m=c-h,z=p-u,M=1;m+z>1&&(d+=n+1,M=-1,m=1-m,z=1-z);const w=d+M,A=d+M*n,l=1-m-z;return i.set(l*o.getX(d)+m*o.getX(w)+z*o.getX(A),l*o.getY(d)+m*o.getY(w)+z*o.getY(A),l*o.getZ(d)+m*o.getZ(w)+z*o.getZ(A))}function Na(){const s=new H,t=new Xt,e=new H,a=new H,i=[];return(o,n,r,c,p)=>{let h=Do;i.length=0;const u=[3.4,4.4,5.1][c];for(const[d,m]of o)if(!(!m.visible||Math.abs((d+.5)*Qt-n.z)>Qt*.5+u))for(let z=0;z<3;z++){const M=m.children[2+z];if(!M.visible)continue;const w=M.geometry;let A=Js.get(w);A||(A=Da(w),Js.set(w,A));const l=Qs(M);for(let P=0;P<l.length/16;P++){s.fromArray(l,P*16+12);const v=s.distanceTo(n);v>=u||i.push({dist:v,batch:M,key:d,type:z,instance:P,grid:A})}}i.sort((d,m)=>d.dist-m.dist);for(const{dist:d,batch:m,key:z,type:M,instance:w,grid:A}of i){t.fromArray(Qs(m),w*16),s.setFromMatrixPosition(t);const l=t.getMaxScaleOnAxis();if(l<.39)continue;const P=1-Y((d-u+.95)/.95),v=Mt(4391+z*12733+w*1931+M*3719),f=Math.ceil(Math.min(1.6,l)*(M===0?43:M===1?8:4));for(let g=0;g<f;g++){const N=(Math.floor(v()*A.leaves)+g)%A.leaves,S=.4+.41*v(),y=.5+(v()-.5)*(M===1?.038:.62),x=2.8+v()*2.2,T=v(),b=.004+.0036*v(),k=r/x+T,D=Math.floor(k),F=(k-D)*x-.13,q=.37+.67*b/.0076;if(F>q+1.55)continue;if(h<6)return;const C=(O,st,vt)=>Fa(A,N,O,st,vt).applyMatrix4(t),B=M===1?-1:1,Q=S+.073*Math.sin(D*13.27+N);if(C(y,Q,e),F<0){p(6,s,Q*B,e,.0024,1.35,-10.6,.53,F,P),h--;continue}if(F<.155)for(let O=0;O<4;O++){const st=1.57*O+T*12+D,vt=.31+.26*Math.sin(st*6.3);p(7,s,Q*B,e,.0019+b*.14,vt*Math.sin(st),.67+.21*Math.cos(st*3),vt*Math.cos(st),F,P*(1-Y(F/.155))),h--}let tt=(C(y,Q+.026,a).y<C(y,Q-.026,e).y?1:-1)>0?1:0,G=y;if(C(y,Q,e),M===0){const O=C(0,Q,a).y<C(1,Q,a).y?0:1;e.y-C(O,Q,a).y>.016&&e.y-a.y>.28*(e.y-C(y,tt,a).y)&&(G=O,tt=Q)}C(G,tt,a);const U=I(Math.sqrt(2*e.distanceToSquared(a)/Math.max(.04,3.6*(e.y-a.y))),.23,1.12),j=I((F-q)/U,0,1)**2,E=Q+(tt-Q)*j;C(y+(G-y)*j,E,e);const X=F-q-U;X<0?(p(8,s,E*B,e,b*(.52+.48*Y(F/.18)),0,0,0,j,P),h--):X<.36&&(p(9,s,E*B,e,b*.84,.084,-.22,.03,X,P*(1-Y(X/.36))),h--)}}}}const rs=4200,Ca=`
uniform vec3 eye, travel;
uniform mat3 basis;
uniform vec2 lens;
uniform float farZ,clockTime,rain;
attribute vec4 anchor;
vec3 wp,n0;vec2 tc;int k;
${So}
attribute vec4 drop;
attribute float life;
attribute vec4 motion;
attribute float motionType;
varying float progress;
varying vec2 noiseOffset;
varying vec2 local;
varying float opacity;
flat varying float kind;
void main(){
  local=position.xy;
  kind=drop.w==0.?0.:motionType;
  progress=0.;noiseOffset=fract(vec2(.38197,.75488)*float(gl_InstanceID));
  vec3 p;
  if(kind==0.){
    float r=life;
    vec3 wind=vec3(1.25+.48*r,-9.-r*4.5,.53);
    vec3 box=vec3(26.,15.,26.);
    vec3 toDrop=mod(drop.xyz*box+wind*clockTime-eye,box)-box*.5;
    p=basis*toDrop;
    vec3 trail=basis*(wind-travel);
    vec2 axis=trail.xy-p.xy*trail.z/max(.5,p.z);
    float len=length(axis);
    vec2 along=axis/max(.001,len);
    float width=max(.004,p.z*.00215);
    p.xy+=local.x*width*vec2(along.y,-along.x)+local.y*along*(.012+min(21.,len)*(.003+.003*r));
    opacity=(.27+.30*r)*smoothstep(.45,2.,p.z)*(1.-smoothstep(7.,13.,length(toDrop)));
  }else if(kind>=6.){
    wp=drop.xyz;tc=vec2(.5,anchor.w);k=anchor.w<0.?8:4;tc.y=abs(tc.y);n0=vec3(0.,1.,0.);
    foliage(anchor.xyz);
    float age=life;
    if(kind!=8.){
      wp+=motion.xyz*age;
      if(kind!=6.)wp.y-=4.905*age*age;
    }
    wp.y+=drop.w*.67;
    p=basis*(wp-eye);
    // Avoid z-fighting at the contact patch of a double-sided leaf.
    if(kind==8.)p*=1.-min(.04,drop.w*1.25/max(.12,p.z));
    float radius=max(drop.w,p.z*.00125);
    vec3 dir=basis*motion.xyz;
    vec2 along=dir.xy/max(.01,length(dir.xy));
    if(kind==8.)along=vec2(0.,1.);
    float elongation=kind==6.?.026:kind==9.?.004:0.;
    p.xy+=local.x*radius*vec2(along.y,-along.x)+local.y*(radius+elongation)*along;
    opacity=motion.w*smoothstep(.15,.48,p.z)*(1.-smoothstep(2.1,5.2,length(wp-eye)));
  }else{
    p=basis*(drop.xyz-eye);
    vec3 vel=basis*(motion.xyz-travel);
    vec2 projected=vel.xy-p.xy*vel.z/max(.35,p.z);
    float len=length(projected);
    vec2 along=len>.01?projected/len:vec2(0.,1.);
    float age=clamp(1.-life/motion.w,0.,1.);
    progress=age;
    bool cloud=kind==3.||kind==4.;
    float radius=drop.w*(cloud?.38+age*1.9:1.);
    float trail=cloud?radius*.16:(kind==5.?.012:.0019)*min(16.,len);
    p.xy+=local.x*radius*vec2(along.y,-along.x)+local.y*along*(radius+trail);
    opacity=smoothstep(.17,.52,p.z)*(1.-smoothstep(.38,1.,age));
    if(cloud)opacity*=smoothstep(0.,.1,age);
  }
  gl_Position=vec4(p.xy/lens,((farZ+.06)*p.z-.12*farZ)/(farZ-.06),p.z);
}`,Va=`
uniform sampler2D mud;
varying float progress;
varying vec2 noiseOffset;
varying vec2 local;
varying float opacity;
flat varying float kind;
void main(){
  float r=dot(local,local);
  float alpha=opacity*(1.-smoothstep(.44,1.,r));
  vec3 c=vec3(.48,.56,.62);
  if(kind==0.)alpha*=1.-abs(local.x);
  else if(kind>=6.){
    float lobe=exp(-16.*dot(local-vec2(-.29,.32),local-vec2(-.29,.32)));
    float rim=smoothstep(.27,.84,r);
    c=vec3(.064,.115,.12)+vec3(.38,.51,.55)*(rim*.81+lobe*1.64);
    if(kind==8.)alpha*=.64+.36*rim+.46*lobe;
    else {c+=vec3(.21,.26,.31);alpha*=kind==6.?.54:.85;}
  }
  else if(kind==2.){
    float lump=texture2D(mud,local*.28+noiseOffset).a;
    alpha*=smoothstep(.04,.36,lump-r*.23);
    c=vec3(.183,.112,.058)*(.47+.73*lump+.18*local.y);
  }else if(kind==3.||kind==4.||kind==5.){
    float plume=texture2D(mud,local*.27+noiseOffset+progress*.073).a;
    plume+=.45*texture2D(mud,local*.67-noiseOffset).r;
    alpha*=smoothstep(.25,.92,plume)*max(0.,1.-r);
    if(kind==3.){c=vec3(.46,.342,.218)*(.74+.41*plume);alpha*=.29;}
    else if(kind==4.){c=vec3(.46,.51,.515);alpha*=.19;}
    else{c=vec3(.39,.407,.383)*(.73+.3*plume);alpha*=.45*smoothstep(.32,.74,plume);}
  }else{
    float shine=1.-smoothstep(.02,.35,dot(local-vec2(.21,.34),local-vec2(.21,.34)));
    c=vec3(.3,.347,.353)+.28*shine;
    alpha*=.49+.32*r+.34*shine;
  }
  gl_FragColor=vec4(c,alpha);
}`;function qa(s){const t=new qt,e=new H,a=Mt(8251),i=new ke({vertexShader:Ca,fragmentShader:Va,uniforms:{...s,travel:{value:e}},transparent:!0,depthWrite:!1});function o(h){const u=new Io;u.setAttribute("position",new Kt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),u.setIndex([0,1,2,0,2,3]);const d=new Ne(new Float32Array(h*4),4),m=new Ne(new Float32Array(h),1),z=new Ne(new Float32Array(h*4),4),M=new Ne(new Float32Array(h),1),w=new Ne(new Float32Array(h*4),4);u.setAttribute("anchor",w),u.setAttribute("motion",z),u.setAttribute("motionType",M),u.setAttribute("drop",d),u.setAttribute("life",m),u.instanceCount=h;const A=new jt(u,i);return A.frustumCulled=!1,t.add(A),{geometry:u,drop:d,life:m,mesh:A,motion:z,type:M,anchor:w}}const n=o(rs),r=o(ys+ps+Do);r.anchor.setUsage(ae);for(let h=0;h<rs;h++)n.drop.setXYZW(h,a(),a(),a(),0),n.life.setX(h,a());r.drop.setUsage(ae),r.life.setUsage(ae),r.motion.setUsage(ae),r.type.setUsage(ae),r.mesh.renderOrder=1;const c=Na();function p(h,u,d,m,z,M=u){n.mesh.visible=h.raining;const w=zt(h.z)+h.yawError,A=h.cooldown?0:h.v;e.set(A*Math.sin(w),h.air?h.vy:0,A*Math.cos(w)),n.geometry.instanceCount=[2050,3400,rs][u];let l=0;for(const P of h.spray.drops)P.life>0&&(r.drop.setXYZW(l,P.x,P.y,P.z,P.size),r.motion.setXYZW(l,P.vx,P.vy,P.vz,P.duration),r.type.setX(l,P.kind),r.life.setX(l++,P.life));for(const P of h.splatter.drops)P.life>0&&(r.drop.setXYZW(l,P.position.x,P.position.y,P.position.z,P.size),r.motion.setXYZW(l,P.velocity.x,P.velocity.y,P.velocity.z,bo),r.type.setX(l,2),r.life.setX(l++,P.life));h.raining&&(c(d,m,z,M,(P,v,f,g,N,S,y,x,T,b)=>{r.drop.setXYZW(l,g.x,g.y,g.z,N),r.motion.setXYZW(l,S,y,x,b),r.anchor.setXYZW(l,v.x,v.y,v.z,f),r.type.setX(l,P),r.life.setX(l++,T)}),r.anchor.needsUpdate=!0),t.visible=h.raining||l>0,r.mesh.visible=l>0,r.geometry.instanceCount=l,l>0&&(r.drop.needsUpdate=!0,r.life.needsUpdate=!0,r.motion.needsUpdate=!0,r.type.needsUpdate=!0)}return{root:t,update:p}}function Ra(s,t){const e=new hs,a=new ds(1,1,{depthBuffer:!1}),i=new jt(new oo(2,2),new ke({uniforms:{base:{value:t.texture}},depthWrite:!1,depthTest:!1,vertexShader:"varying vec2 coords; void main(){coords=uv;gl_Position=vec4(position,1.);}",fragmentShader:"uniform sampler2D base; varying vec2 coords; void main(){gl_FragColor=texture2D(base,coords);}"}));i.frustumCulled=!1,i.renderOrder=-1,e.add(i);const o=new Ie,n=new de(new Float32Array(J*te*3),3),r=new de(new Float32Array(J*te*4),4),c=[];for(let m=0;m<J*te-J;m++)m%J<J-1&&c.push(m,m+1,m+J,m+1,m+J+1,m+J);o.setAttribute("position",n.setUsage(ae)),o.setAttribute("flow",r.setUsage(ae)),o.setIndex(c);const p={value:0},h=new jt(o,new ke({uniforms:{...s,base:{value:t.texture},simTime:p},side:fs,depthWrite:!1,depthTest:!1,vertexShader:Pe+`
    attribute vec4 flow; varying vec4 state; varying vec3 pos;
    void main(){
      state=flow; pos=position; vec3 p=basis*(pos-eye);
      gl_Position=vec4(p.xy/lens,((farZ+.06)*p.z-.12*farZ)/(farZ-.06),p.z);
    }`,fragmentShader:Pe+`
    uniform sampler2D base,sceneDepth;
    uniform float simTime;
    varying vec4 state; varying vec3 pos;
    vec2 rippleField(vec2 p,vec2 velocity,float phase){
      vec2 q=p-velocity*phase;
      return texture2D(mud,q*vec2(.91,1.57)).gb-.5+
             .48*(texture2D(mud,q.yx*vec2(2.37,1.39)).gb-.5);
    }
    // Advect broken ribbons along each local jet; fade between two offset
    // samples to limit texture stretching where the flow turns around rocks.
    float whitewater(vec2 p, vec2 vel, float phase){
      // Each layer picks a new patch while its blend weight is zero.
      vec2 offset=fract(floor(phase)*vec2(.381966,.714139));
      vec2 q=(p-vel*(fract(phase)/1.3))*vec2(1.38,4.4)+offset;
      vec4 noise=texture2D(mud,q);
      return noise.r*.62+noise.a*.38;
    }
    void main(){
      vec2 uv=gl_FragCoord.xy/vec2(textureSize(base,0));
      float depth=state.z;
      vec3 normal=normalize(cross(dFdx(pos),dFdy(pos)));
      if(normal.y<0.)normal=-normal;
      if(depth<.0015||texture2D(sceneDepth,uv).r<gl_FragCoord.z)discard;
      vec3 view=normalize(eye-pos);
      vec2 vel=state.xy;
      float phase=fract(simTime*.66);
      vec2 ripples=mix(rippleField(pos.xz,vel,phase*1.515),rippleField(pos.xz,vel,fract(phase+.5)*1.515),abs(phase*2.-1.));
      float speed=length(vel);
      float fine=.094+speed*.21+.052*rain+.21*state.w;
      vec3 N=normalize(vec3(clamp(normal.xz,vec2(-.4),vec2(.4))+ripples*fine,1.).xzy);
      vec3 refl=reflect(-view,N);
      float grazing=pow(1.-clamp(dot(view,N),0.,1.),3.);
      vec2 bend=(basis*vec3(N.x,0.,N.z)).xy*(min(.1,depth)*.6)/lens;
      vec2 sampleUv=clamp(uv+bend,vec2(.001),vec2(.999));
      if(texture2D(sceneDepth,sampleUv).r<gl_FragCoord.z)sampleUv=uv;
      vec3 bottom=texture2D(base,sampleUv).rgb;
      float sunlit=lightAt(shadow(pos+vec3(0.,.043,0.)))*(1.-rain*.93);
      float caustic=smoothstep(.07,.32,length(ripples));
      bottom*=1.+sunlit*(.03+.22*caustic);
      float cover=texture2D(mud,(pos.xz+refl.xz*(3./max(.34,refl.y)))*.084).r;
      vec3 sky=mix(vec3(.13,.191,.139),vec3(.68,.8,.865),smoothstep(.37,.66,cover));
      sky=mix(sky,vec3(.43,.49,.49),rain*.47);
      vec3 silt=mix(vec3(.145,.262,.227),vec3(.29,.239,.164),rain);
      vec3 color=mix(bottom,silt,1.-exp(-depth*(3.1+rain*5.7)));
      color=mix(color,sky,.08+.41*grazing+min(.086,length(ripples)*.18));
      color+=sunlit*pow(max(0.,dot(refl,sun)),225.)*.15;
      float froth=state.w+smoothstep(.38,.68,speed)*(1.-smoothstep(.018,.07,depth))*.46;
      float foamTexture=texture2D(mud,pos.xz*vec2(2.7,3.7)-ripples*.6).r;
      float bubbles=smoothstep(.26,.86,froth*(.19+.56*caustic+.61*foamTexture));
      if(rain>.5){
        float t=simTime*1.3;
        vec2 warp=texture2D(mud,(pos.xz-vel*.14)*vec2(.31,.55)).gb-.5;
        vec2 p=pos.xz+.07*ripples+.14*warp;
        float flecks=mix(whitewater(p,vel,t),whitewater(p,vel,t+.5),abs(2.*fract(t)-1.));
        float jet=smoothstep(.37,.92,speed);
        float crest=smoothstep(.11,.52,state.w)*smoothstep(.008,.034,depth);
        float streak=smoothstep(.51,.71,flecks+.07*caustic);
        bubbles=max(bubbles,crest*(.10+.68*streak)+.14*jet*streak);
      }
      color=mix(color,vec3(.62,.67,.61),min(1.,bubbles)*.53);
      gl_FragColor=vec4(mix(texture2D(base,uv).rgb,color,smoothstep(.0015,.012,depth)),1.);
    }`}));h.frustumCulled=!1,e.add(h);let u,d=-1;return(m,z,M)=>{if(a.setSize(t.width,t.height),p.value=M.time,M!==u||d!==M.surfaceRevision){u=M,d=M.surfaceRevision;for(let w=0;w<J*te;w++){const A=M.depth[w],l=1/Math.max(A,.004);n.setXYZ(w,M.x0+w%J*bt,M.ford.y+M.bed[w]+A,M.z0+Math.floor(w/J)*bt),r.setXYZW(w,M.qx[w]*l,M.qz[w]*l,A,M.foam[w])}n.needsUpdate=r.needsUpdate=!0}return m.setRenderTarget(a),m.render(e,z),a.texture}}function zs(s,t){const{position:e,kind:a}=s.attributes,i=new de(new Float32Array(e.count*4),4),o=gs();wo(o,new ze);for(const r of o)r.invert();const n=new H;for(let r=0;r<e.count;r++){n.fromBufferAttribute(e,r);let c=0;if(t){a.getX(r)===13&&a.setX(r,16);const{kind:p,side:h,length:u,transform:d}=t;n.applyMatrix4(d);const m=h<0?1:4,z=h<0?7:10;n.y+=u*.5,p==="helmet"&&(c=13),p==="thigh"&&(c=m),p==="calf"&&(c=m+1,n.y>u-.034&&(c=m+2,n.set(-n.x,n.z+.074,n.y-u))),p==="sleeve"&&(c=z,n.y*=.55/u),p==="glove"&&(n.y>u-.047?(c=z+2,n.y+=.047-u):(c=z+1,n.y*=.43/u))}else{const p=a.getX(r);if(p>=21&&p<=26)c=p-20,(c===3||c===6)&&n.set(n.x,n.z+.14,.048-n.y);else if(p===9){const h=n.x<0?7:10;Math.abs(n.x)>.225&&(c=n.z>.334?h+2:n.z>.07?h+1:h),n.applyMatrix4(o[c])}else continue}i.setXYZW(r,n.x,xo(c,n.y),n.z,c+1)}return s.setAttribute("garment",i),s}const ce=[[-469,35,44,41],[-440,82,86,82],[-397,99,100,103],[-347,104,111,105],[-290,101,110,100],[-220,92,99,94],[-161,82,91,79],[-110,74,81,70],[-73,70,75,66],[-44,69,76,62],[0,70,79,60],[36,66,72,59],[70,63,60,66],[115,62,54,83],[153,60,49,84],[196,55,44,73],[250,45,39,53],[300,39,36,41],[338,39,37,39],[382,40,37,38],[404,32,30,31]],ks=(s,t,e)=>s+(t-s)*e;function cs(s,t){let e=1;for(;e<ce.length-1&&s>ce[e][0];)e++;const a=ce[e-1],i=ce[e],o=ce[Math.max(0,e-2)],n=ce[Math.min(ce.length-1,e+1)],r=i[0]-a[0],c=(s-a[0])/r,p=r*(i[t]-o[t])/(i[0]-o[0]),h=r*(n[t]-a[t])/(n[0]-a[0]);return ks(a[t],i[t],c*c*(3-2*c))+c*(1-c)*((1-c)*p-c*h)}const It=(s,t)=>Math.exp(-((s/t)**2)),Fo=new H,No=new H;function $s(s,t){return Fo.setFromMatrixColumn(s,1).angleTo(No.setFromMatrixColumn(t,1))}function to(s,t){return Fo.set(0,1,0).applyQuaternion(s).angleTo(No.set(0,1,0).applyQuaternion(t))}function Ss(s,t){const e=[],a=[],i=[],o=[],r=s?72:60;for(let p=0;p<=r;p++){const h=s?ks(-469,0,p/r):ks(0,404,p/r),u=cs(h,1),d=cs(h,2),m=cs(h,3);for(let z=0;z<48;z++){const M=z*2*Math.PI/48,w=Math.sin(M),A=Math.cos(M),l=-w*t,P=It(h+235,108)*It(l-.38,.54)*Math.max(0,A),v=It(h+106,52)*It(l+.61,.34)*Math.max(0,A),f=It(h-135+l*17,64)*Math.max(0,-A)*(.6+.4*Math.abs(w)),g=It(l-.91,.046)*Math.max(0,A)*2.1,N=(1.7*Math.sin(.22*h+4*w)+.94*Math.sin(.39*h-7*A))*(It(h+134,51)+It(h-267,66)),S=Math.abs(h-3)+18*w*w,y=Is.smoothstep(A,.17,.61)*(1-Is.smoothstep(S,63,87)),x=7*P+9*v+8*f+g+N,T=w*(u+x+y*2)-t*(2*It(h+232,93)-2.6*It(h-132,70)),b=A*((A>0?d:m)+x)+y*(7-2.4*It(S-55,4));e.push(T*.001,(s?he:0)+h*.001,b*.001),a.push(z/48,h*.001);const k=h+153+24*l-9*A,D=y>.4?2569271:Math.abs(h)<98?1187361:l>.68?1452076:s?1912370:1780012,F=l>.3&&k>-5&&k<4?15098921:l>.22&&k<-6&&k>-39?4281172:D,q=1+.09*P+.055*v-.22*g-.18*y*It(S-55,4);if(o.push((F>>16)*q/255,(F>>8&255)*q/255,(F&255)*q/255),p<r){const C=p*48+z,B=p*48+(z+1)%48;i.push(C,B,C+48,B,B+48,C+48)}}}const c=new Ie;return c.setAttribute("position",new Kt(e,3)),c.setAttribute("uv",new Kt(a,2)),c.setAttribute("tint",new Kt(o,3)),c.setIndex(i),c.computeVertexNormals(),c}function Ba(s){const[t,e]=new Uint32Array(s,0,2),a=Array.from(new Float32Array(s,8,t*12)),i=Array.from(new Uint16Array(s,8+t*48,e));for(let l=0;l<95;l++)a[l*12+11]=11;const o=1119513,n=10924469,r=3619648,c=14961948;function p(l,P,v,f,g,N=7){const{position:S,normal:y,uv:x}=l.attributes,T=a.length/12;for(let b=0;b<S.count;b++)a.push(S.getX(b)+P,S.getY(b)+v,S.getZ(b)+f,y.getX(b),y.getY(b),y.getZ(b),l.attributes.tint?.getX(b)??(g>>16)/255,l.attributes.tint?.getY(b)??(g>>8&255)/255,l.attributes.tint?.getZ(b)??(g&255)/255,x.getX(b),x.getY(b),N);if(l.index)for(const b of l.index.array)i.push(b+T);else for(let b=0;b<S.count;b++)i.push(b+T);l.dispose()}function h(l,P,v,f){p(new Re(f,f*1.06,.0025,24),l,P,v,n),p(new Re(f*.54,f*.54,5e-4,6),l,P+.0013,v,o)}const u=(l,P)=>new We(l,P,7,28).rotateX(Math.PI/2);p(u(.022,.0014),0,-.512,.41,5331808),h(0,-.508,.41,.0086);for(const l of[-1,1]){const P=.057*l;p(u(.021,.0019),P,-.6,.433,o),p(new Re(.014,.015,.006,28),P,-.598,.433,l>0?1534361:c);for(let v=0;v<18;v++){const f=v*Math.PI/9;p(new Oe(.0015,.003,.0025).rotateY(f),P+.014*Math.sin(f),-.597,.433+.014*Math.cos(f),r)}h(P,-.594,.433,.0062);for(const v of[-1,1])h(.015*l,-.505,.466+v*.013,.0041);for(const v of[.19,.218])h(l*v,-.477+.065*(v-.186),.452-.2*(v-.186),.0047);for(let v=0;v<8;v++){const f=.255+v*.0031;p(u(.017,64e-5).rotateZ(Math.PI/2).rotateY(l*.194),l*f,-.501+.065*(f-.186),.453-.2*(f-.186),v===0?r:o)}for(let v=0;v<4;v++){const f=.314+v*.012,g=new os([new H(l*(f+.021),-.446,.364),new H(l*f,-.426,.4),new H(l*(f-.005),-.436,.423)]);p(new as(g,10,.00235,7,!1),0,0,0,5516059,9)}for(let v=0;v<13;v++){const f=.54+v*.117;p(new Oe(.0034,.0016,.0013).rotateZ(l*(f-1.57)),l*(.363+.033*Math.cos(f)),-.473+.033*Math.sin(f),.372-.007*Math.cos(f),13998962,9)}}const d=(l,P,v)=>new H(l,P,v);function m(l,P,v,f=11){const g=new os(l);p(new as(g,Math.max(4,l.length*4),P,12,!1),0,0,0,v,f)}function z(l,P,v,f,g,N=11){p(new ao(1,20,12).scale(P,v,f),l.x,l.y,l.z,g,N)}const M=ts,w=d(0,-.61,-.317),A=d(0,-1.048,-.526);m([d(0,-.81,.031),d(0,-.916,-.018),M],.036,12335131),m([d(0,-.864,.234),M],.04,9776923),m([M,w],.026,r),m([d(0,-.82,.03),d(0,-.75,-.239)],.028,11810331),z(w,.102,.041,.173,o),p(new Eo(.103,.149,10,32).rotateZ(Math.PI/2).scale(1,.91,1.19),0,-.488,-.254,1648683,9),p(new We(.336,.034,12,80).rotateY(Math.PI/2),0,A.y,A.z,o,11),p(new We(.31,.011,9,60).rotateY(Math.PI/2),0,A.y,A.z,r,11);for(const l of[-1,1]){const P=d(.568*l,-.654,.051),v=d(.238*l,-.237,-.206),f=1587516;m([d(.51*l,-.603,.163),P,d(.52*l,-.59,-.008)],.082,f,9),z(P,.105,.112,.12,1319205,9);const g=new os([P,d(.485*l,-.52,-.064),v]),N=new as(g,32,.098,18,!1),S=a.length;p(N,0,0,0,f,9);for(let F=0;F<=32;F++){const q=F===8?13158062:F>=10&&F<=13?c:0;if(q)for(let C=0;C<=18;C++){const B=S+(F*19+C)*12+6;a[B]=(q>>16)/255,a[B+1]=(q>>8&255)/255,a[B+2]=(q&255)/255}}z(v,.117,.139,.148,f,9),z(d(.608*l,-.668,.054),.086,.098,.105,1647142,9);const y=d(l*.069,A.y,A.z);m([M,d(l*.061,-1.045,-.287),y],.018,r),m([y,d(l*.04,-.746,-.232)],.014,11810073);const x=20,T=l<0?21:24,b=T+1,k=T+2,D=.085*l;m([d(0,0,0),d(D,0,0)],.021,r,x),m([d(D,0,0),d(D,0,ie*l)],.018,o,x),m([d(D,0,ie*l),d(.136*l,0,ie*l)],.01,n,x),p(new Oe(.115,.021,.102),0,0,0,c,k),z(d(0,.045,-.039),.062,.043,.142,2436913,k),z(d(0,.025,-.039),.065,.016,.145,o,k),z(d(0,.081,-.073),.061,.056,.079,1712934,k);for(let F=0;F<4;F++)m([d(-.038,.093-F*.004,-.043+.019*F),d(.038,.093-F*.004,-.04+.019*F)],.004,12106154,k);p(Ss(!0,l),0,0,0,o,T),p(Ss(!1,l),0,0,0,o,b)}return zs(Cs(new Float32Array(a),i))}const eo=2.6;function Co(s,t){const e=I(t,0,eo),a=Y(e/eo),i=.24*e+.16*(1-Math.exp(-4*e)),o=Math.max(2,s.v)*i,n=Zt+o*Math.cos(zt(Zt))*.965,r=s.a*Math.exp(-o*.42),c=zt(n)+(s.yawError+s.rearSlip)*Math.exp(-o*.78),p=A=>{const l=n+A*Math.cos(c);return rt(l,Z(n)+r+A*Math.sin(c)-Z(l))},h=p(.58),u=p(-.58),d=Math.max(0,s.air+s.vy*i-4.905*i**2+rt(Zt,s.a)-(h+u)*.5),m=s.air>0?d:0,z=new Vt().setFromEuler(new we(Math.atan2(u-h,1.16)-(m?s.pitch:0),c,-s.lean*.6*Math.exp(-o*.57),"YXZ")),M=new H(Z(n)+r,(h+u)*.5+m,n),w=s.pedals.angle+s.pedals.rate*(1-Math.exp(-6*i))/6;return{rotation:z,origin:M,progress:a,yaw:c,crank:w,spin:s.roll+o/.373,balance:s.balance*(1-a),compression:.18*(1-a)+.06*Math.sin(e*5)}}const Tt=16734489,Et=1844778,lt=1053977,Ye=11582649,Ve=15920085,Ct=1587516,R=(s=0,t=0,e=0)=>new H(s,t,e),Ia=R(0,1,0);function Ea(s,t,e,a,i,o){let n=0,r=1/0;for(const c of a?[-.94,-.61,-.32,-.08,.18,-1.31,-1.64,-1.98,-2.32]:[.74,.45,.2,0,-.23,-.55,-.85,1.08]){const p=t+e*(c+.05),h=-Math.sin(p)*i,u=-Math.cos(p)*i;let d=Math.abs(c-(a?-.94:.74))*.85;for(const m of o.values()){const z=m.userData.sight;if(z)for(let M=0;M<z.length;M+=7){if(Math.abs(z[M+2]-s.z)>12)continue;const w=z[M+5]-z[M+1],A=I((s.y+1-z[M+1])/w,0,1),l=z[M]+(z[M+4]-z[M])*A,P=z[M+2]+(z[M+6]-z[M+2])*A;for(const v of[0,.85,1.75,2.8,3.9]){const f=e*(a?.39:-.29)*v,g=s.x+Math.sin(t)*v+Math.cos(t)*f,N=s.z+Math.cos(t)*v-Math.sin(t)*f,S=I(((l-g)*h+(P-N)*u)/(i*i),.09,1);if(z[M+5]<s.y+1.65*S-.4||z[M+1]>s.y+1.65*S+.55)continue;const y=Math.hypot(l-g-S*h,P-N-S*u)-z[M+3];d+=Math.max(0,.86-y)**2*(v>3?2:5)}}}d<r&&(r=d,n=c)}return n}function _a(s,t){const e=s.clone().sub(t);for(let a=3;a<=12;a++){const i=a/12,o=t.x+e.x*i,n=t.z+e.z*i,r=_t(n,o-Z(n));s.y=Math.max(s.y,t.y+(r+.28+.42*i-t.y)/i)}}function Ua(s){const t=new qt,e=new qt,a=new qt,i=[];t.add(e,a);function o(y,x,T,b,k=13){const D=x.attributes.position.count,F=new _s(T).convertLinearToSRGB(),q=new de(new Float32Array(D*3),3);for(let B=0;B<D;B++)q.setXYZ(B,F.r,F.g,F.b);x.attributes.tint||x.setAttribute("tint",q),x.setAttribute("kind",new de(new Float32Array(D).fill(k),1)),x.attributes.uv||x.setAttribute("uv",new de(new Float32Array(D*2),2));const C=new jt(x,s);return C.position.copy(b),C.frustumCulled=!1,y.add(C),C}function n(y,x,T,b,k,D){return o(y,new ao(1,32,20).scale(T,b,k),D,x)}function r(y,x,T,b,k=e){o(k,new Re(T,T,y.distanceTo(x),14),b,y.clone().lerp(x,.5)).quaternion.setFromUnitVectors(Ia,x.clone().sub(y).normalize())}const c=R(0,-.125,.59),p=R(0,-.125,-.59),h=R(0,.346,-.213),u=ts.clone().add(R(0,.918,0)),d=R(0,.388,.38);for(const y of[c,p]){const x=new qt;i.push(x),e.add(x),x.position.copy(y);for(const[q,C,B]of[[.331,.042,lt],[.285,.014,Et],[.278,.005,Ye],[.088,.009,Ye],[.302,.004,Tt]])o(x,new We(q,C,12,80).rotateY(Math.PI/2),B,R());for(let q=0;q<20;q++){const C=Math.PI*q/10;r(R(q%2?.03:-.03),R(0,.28*Math.sin(C),.28*Math.cos(C)),.0026,Ye,x),q%10===0&&r(R(-.042,.332*Math.sin(C),.332*Math.cos(C)),R(-.042,.33*Math.sin(C+.31),.33*Math.cos(C+.31)),.006,Ve,x)}r(R(-.09),R(.09),.032,lt,x);const T=new Ie,b=[],k=[],D=[],F=new Oe(.053,.009,.02).toNonIndexed();for(let q=0;q<74;q++){const C=q*2*Math.PI/74,B=F.clone().rotateY((q%2?1:-1)*.27).translate(0,.373,0).rotateX(C);b.push(...B.attributes.position.array),k.push(...B.attributes.normal.array),D.push(...B.attributes.uv.array),B.dispose()}T.setAttribute("position",new Kt(b,3)),T.setAttribute("normal",new Kt(k,3)),T.setAttribute("uv",new Kt(D,2)),o(x,T,Et,R()),F.dispose()}const m=new qt;m.position.copy(u),e.add(m),r(h,u,.034,Tt),r(h,d,.03,Tt),r(u,d,.049,Tt),r(u,h.clone().lerp(d,.6),.026,lt),r(d,R(0,.561,.452),.031,lt),r(R(-.388,.561,.452),R(.388,.561,.452),.019,Et),n(e,R(0,.392,-.23),.101,.041,.157,lt);for(const y of[-1,1]){const x=.066*y,T=R(x,-.125,.59),b=R(x,.388,.38);r(R(x,p.y,p.z),u,.019,Ct),r(R(x,p.y,p.z),h,.018,Et),r(T,b,.023,15706950),r(T,T.clone().lerp(b,.48),.038,Et),r(b,d,.031,lt),r(R(y*.265,.561,.452),R(y*.391,.561,.452),.027,lt),r(R(),R(y*.086,0,y*ie),.019,lt,m),r(R(y*.084,0,y*ie),R(y*.18,0,y*ie),.021,Et,m)}function z(y,x,T){const b=[],k=[],D=[],F=[];for(let B=0;B<x.length;B++){const[Q,et,tt,G=0]=x[B];for(let U=0;U<=24;U++){const j=2*Math.PI*U/24,E=1+.022*Math.sin(j*8+B*1.46)+.012*Math.cos(j*14-B);b.push(Math.sin(j)*et*E,Q,Math.cos(j)*tt*E+G),k.push(U/24,B/(x.length-1));const X=new _s(T[B]).convertLinearToSRGB();if(F.push(X.r,X.g,X.b),U<24&&B<x.length-1){const O=B*25+U,st=O+24+1;D.push(O,O+1,st,st,O+1,st+1)}}}const C=new Ie;C.setAttribute("position",new Kt(b,3)),C.setAttribute("uv",new Kt(k,2)),C.setIndex(D),C.computeVertexNormals(),o(y,C,Ve,R(),15),C.setAttribute("tint",new Kt(F,3))}function M(y){for(const{kind:x,length:T,radius:b}of y){const k=new qt,D=T*.5;if(a.add(k),x==="helmet"){n(k,R(0,.009,-.018),.152,.178,.179,Tt),n(k,R(0,-.025,.074),.154,.102,.137,lt),n(k,R(0,.004,.145),.149,.068,.084,Et),n(k,R(0,.004,.157),.14,.052,.08,9589029),n(k,R(0,.03,.202),.098,.008,.036,16764281),n(k,R(0,.079,.145),.168,.015,.148,lt).rotation.x=-.11,n(k,R(0,.093,.143),.16,.009,.14,Tt).rotation.x=-.11,n(k,R(0,-.11,.166),.117,.045,.086,Tt),n(k,R(0,-.106,.221),.073,.027,.034,lt);for(const F of[-1,1])n(k,R(F*.144,.005,.01),.018,.028,.128,lt),n(k,R(F*.155,.006,.016),.008,.016,.059,Ve),r(R(F*.131,-.036,.015),R(F*.089,-.106,.182),.041,Tt,k),r(R(F*.157,-.045,.044),R(F*.122,-.093,.153),.012,Et,k),n(k,R(F*.071,.149,-.015),.025,.022,.088,lt),n(k,R(F*.123,.104,-.028),.011,.025,.066,Et)}else if(x==="torso"){z(k,[[-D-.045,.139,.104],[-D,.172,.122],[-.17,.153,.111],[-.08,.152,.119],[.046,.185,.14],[.144,.224,.145],[.18,.239,.144],[.221,.225,.134],[D-.015,.125,.115],[D,.083,.08]],[lt,lt,Ct,Ct,Ct,Ct,Tt,Tt,Ct,lt]),n(k,R(0,-D+.012,-.012),.18,.103,.13,Et),n(k,R(0,.055,-.117),.146,.215,.047,1386283);for(const F of[-1,1])r(R(F*.105,.163,-.147),R(F*.072,-.095,-.141),.009,4546651,k),r(R(F*.173,.132,.09),R(F*.129,-.115,.071),.007,4747370,k);for(let F=0;F<4;F++)n(k,R(0,.146-F*.046,-.157),.079-F*.004,.019,.011,F===0?Tt:Et)}else if(x==="thigh"||x==="calf"){const F=x==="thigh",q=a.children.length<=6?-1:1,C=Ss(F,q).translate(0,-D,0);if(o(k,C,Ve,R(),(q<0?31:34)+(F?0:1)),F){zs(C,{kind:x,side:q,length:T,transform:new Xt});continue}n(k,R(0,D,.043),.067,.067,.137,lt),n(k,R(0,D+.04,.049),.069,.019,.137,4801083);for(let B=0;B<3;B++)r(R(-.046,D-.048,.036+.03*B),R(.046,D-.048,.036+.03*B),.005,Ye,k)}else{const F=x==="sleeve";if(z(k,[[-D-.025,b*.95,b],[-D*.64,b*1.13,b*1.11],[-D*.44,b*1.07,b*1.1],[-D*.33,b*1.08,b*1.08],[D*.16,b*.99,b],[D*.66,b*.87,b*.88],[D,b*.75,b*.8]],F?[Tt,Tt,Ct,Ve,Ct,Ct,Et]:[lt,Ct,Ct,11814691,Ct,Ct,lt]),F)n(k,R(0,D,-.015),.075,.086,.074,lt);else{n(k,R(0,D+.017,0),.068,.083,.058,Tt),n(k,R(0,D+.045,.031),.065,.063,.045,lt);for(let q=-1;q<=1;q++)r(R(.028*q,D-.011,-.051),R(.028*q,D+.055,-.049),.007,9449240,k)}}for(const F of k.children){const q=F;q.updateMatrix(),zs(q.geometry,{kind:x,side:a.children.length<=6?-1:1,length:T,transform:q.matrix})}}}const w=new qt;t.add(w);function A(y){if(!w.children.length){const x=Mt(306);for(const{tip:T}of y){const b=new qt;if(w.add(b),!T){o(b,new Es(.5),x()<.52?12158283:14990464,R(),14);continue}const k=new Re(1,1,1,10);o(b,k,5784107,R(),17);const D=new qt;b.add(D);for(let F=0;F<9;F++){const q=F*2.4,C=new _o(.016,.053+x()*.09,4),B=o(D,C,F%2?12421716:15055997,R(.03*Math.sin(q),0,.03*Math.cos(q)),14);B.rotation.z=(T<0?Math.PI:0)+.27*(x()-.5)}}}y.forEach(({body:x,length:T,radius:b,tip:k},D)=>{const F=w.children[D];F.position.copy(x.translation()),F.quaternion.copy(x.rotation()),F.children[0].scale.set(b*(k?1:2),T,b),k&&(F.children[1].position.y=k*T*.5)})}const l=new qt;t.add(l);const P=Mt(23),v=Array.from({length:62},(y,x)=>({m:o(l,new Es(1),[10774068,10196804,14855525,5456696][x%4],R(),14),vel:R(P()*9-4.5,1+P()*5,P()*8-3),size:.018+P()*.035}));function f(y,x,T,b){const{rotation:k,origin:D,yaw:F,progress:q,spin:C,crank:B,balance:Q,compression:et}=Co(y,b),tt=zo(B,Q,et);a.children.length||M(tt),tt.forEach((X,O)=>{const st=a.children[O];st.position.copy(X.start).lerp(X.end,.5).applyQuaternion(k).add(D),st.quaternion.copy(k).multiply(X.rotation)}),e.position.set(0,.5,0).applyQuaternion(k).add(D),e.quaternion.copy(k);for(const X of i)X.rotation.x=C;m.rotation.x=B;const G=D.clone().add(R(0,.8,0)),U=F+.46+q*1.32,j=3.85-.34*Math.sin(q*Math.PI);x.copy(G).addScaledVector(R(Math.sin(U),0,Math.cos(U)),j),x.y+=-.24+q*.76,x.y=Math.max(x.y,_t(x.z,x.x-Z(x.z))+.38);const E=G.sub(x);return{distance:E.length(),yaw:Math.atan2(E.x,E.z),pitch:Math.atan2(E.y,Math.hypot(E.x,E.z)),lens:Math.max(.438,.428/Math.max(.28,T))}}let g=null,N=0;function S(y,x,T,b,k){const D=y.impact;if(t.visible=a.visible=e.visible=!!D||y.finished,w.visible=!!D?.broken,D?.broken&&A(D.broken.pieces),l.visible=!!D&&!D.broken,y.finished)return f(y,x,T,b);if(!D){g=null;return}const F=D.motion,q=D.origin;for(const{m:j,vel:E,size:X}of v)j.position.copy(q).addScaledVector(E,F),j.position.y+=.09-4.905*F*F,j.visible=j.position.y>q.y&&F<1.18,j.visible&&(j.rotation.set(F*E.x*3,F*E.z*2,F*7),j.scale.set(1,.47,1.56).multiplyScalar(X*(1-F*.78)));a.children.length||M(D.parts),D.parts.forEach(({body:j},E)=>{const X=a.children[E];X.position.copy(j.translation()),X.quaternion.copy(j.rotation())}),m.rotation.x=y.pedals.angle,e.position.copy(D.bike.translation()),e.quaternion.copy(D.bike.rotation());for(const j of i)j.rotation.x=y.roll+F*y.v/.37;const C=R().copy(D.chest.translation()),B=C.clone().lerp(e.position,.38);B.y+=.025;const Q=I(3.23+C.distanceTo(e.position)*.58,3.65,6.8),et=!!D.broken,tt=Y(D.age/2.5);g!==D&&(N=Ea(q.clone().add(R(0,.88,0)),D.direction,D.side,et,3.85,k),g=D);const G=D.direction+D.side*(N+.1*tt);x.copy(B).addScaledVector(R(-Math.sin(G),0,-Math.cos(G)),Q),x.y+=et?1.86+.38*tt:1.63+.38*tt,_a(x,B);const U=B.clone().sub(x);return{distance:U.length(),yaw:Math.atan2(U.x,U.z),pitch:Math.atan2(U.y,Math.hypot(U.x,U.z)),lens:Math.max(et?.572:.506,(et?.58:.49)/Math.max(.4,T))}}return{root:t,draw:S}}const qe=()=>new H;function ls(s,t,e){const a=new H(Math.sin(s),0,Math.cos(s)),i=new H(a.z,0,-a.x),o=a.multiplyScalar(Math.cos(t));o.y=Math.sin(t);const n=o.clone().cross(i),r=Math.cos(e),c=Math.sin(e);return new ze().set(i.x*r-n.x*c,i.y*r-n.y*c,i.z*r-n.z*c,n.x*r+i.x*c,n.y*r+i.y*c,n.z*r+i.z*c,o.x,o.y,o.z)}async function Ha(s,t){const e=new Uo({canvas:s,powerPreference:"high-performance",antialias:!1,alpha:!1}),a=new hs,i=new hs,o=new jo;t?.attach(e);const n=new Zo;async function r(V){const W=await n.loadAsync("./"+V+".png");return W.flipY=!1,W.wrapS=W.wrapT=Us,W.anisotropy=4,W}const c={soil:"brown_mud_dry_diff",soilN:"brown_mud_dry_nor_gl",bark:"bark_brown_02_diff",barkN:"bark_brown_02_nor_gl",stone:"mossy_rock_diff",stoneN:"mossy_rock_nor_gl",duff:"forest_ground_04_diff",boards:"weathered_brown_planks_diff"},p=Promise.all(Object.entries(c).map(async([V,W])=>{const $=await n.loadAsync("./"+W+".jpg");return $.wrapS=$.wrapT=Us,$.anisotropy=Math.min(8,e.capabilities.getMaxAnisotropy()),[V,{value:$}]})),[h,u,d,m,z]=await Promise.all([r("mud"),r("fern"),r("bough"),fetch("./bike.bin").then(V=>V.arrayBuffer()),p]),M=new Le,w=new ds(1,1,{depthTexture:new js(1,1,Xo)}),A=new ds(2048,2048,{depthTexture:new js(2048,2048)}),l=new Lo(new Uint8Array(be*be),be,be,Yo);l.minFilter=l.magFilter=Oo;let P=-1;const v={suitMud:{value:l},...Object.fromEntries(z),shadowStep:{value:1/2048},filtering:{value:1},contactEnabled:{value:1},shaftSamples:{value:16},reflectionSteps:{value:24},eye:{value:qe()},offset:{value:qe()},shadowOrigin:{value:qe()},basis:{value:new ze},steer:{value:new ze},fork:{value:new ze},patchPoint:{value:Ee},spin:{value:0},kneeFlex:{value:new Le},cranks:{value:Array.from({length:7},()=>new Xt)},speed:{value:0},clockTime:{value:0},brushPath:{value:new Float32Array(He*4)},brushBounds:{value:new Float32Array(4)},brushDir:{value:new Le},rain:{value:0},brakePull:{value:0},coating:{value:qe()},crashTime:{value:0},focusDepth:{value:0},brokenRail:{value:-1},fade:{value:0},thump:{value:0},farZ:{value:55},lens:{value:new Le},mud:{value:h},fern:{value:u},bough:{value:d},sm:{value:A.depthTexture},scene:{value:w.texture},sceneDepth:{value:w.depthTexture},quality:{value:1}},f=new ke({vertexShader:Ws,fragmentShader:ya,uniforms:v,side:fs}),g=new ke({vertexShader:Ws,fragmentShader:ga,uniforms:v,defines:{CAST:1},side:fs,colorWrite:!1}),N=new jt(Ba(m),f);N.frustumCulled=!1;const S=Ua(f),y=Ra(v,w),x=qa(v);a.add(N,S.root,x.root);const T=new jt(new oo(2,2),new ke({vertexShader:"varying vec2 coords;void main(){coords=uv;gl_Position=vec4(position,1.);}",fragmentShader:xa,uniforms:v,depthTest:!1,depthWrite:!1}));T.frustumCulled=!1,i.add(T);let b=-999,k=Os(1),D=1,F=1;const q=qe(),C=new Map,B=new so,Q=new Sa;let et=!1,tt=!1;function G(V,W){k={...Os(V),...W},v.filtering.value=k.filtering,v.contactEnabled.value=k.contact,v.shaftSamples.value=k.shafts,v.reflectionSteps.value=k.reflection,v.quality.value=V,F=innerWidth/innerHeight,D=va(k.resolution,innerWidth,innerHeight,devicePixelRatio),e.setPixelRatio(D),e.setSize(innerWidth,innerHeight,!1),e.getDrawingBufferSize(M);const $=Math.min(e.capabilities.maxSamples,k.msaa);w.samples!==$&&(w.dispose(),w.samples=$),w.setSize(M.x,M.y);const it=Math.min(e.capabilities.maxTextureSize,k.shadow);return v.shadowStep.value=1/it,A.setSize(it,it),Q.reset(),b=-999,v.farZ.value=k.distance,{...k,msaa:$,shadow:it,width:M.x,height:M.y}}const U=new Worker(new URL(""+new URL("grow.worker-BE1xcr-8.js",import.meta.url).href,import.meta.url),{type:"module"});let j=Gs(0,0,k.distance);const E=new Set;function X(V){C.has(V)||E.has(V)||(E.add(V),U.postMessage(V))}function O(V,W){W.children.forEach($=>$.frustumCulled=!1),C.set(V,W),a.add(W)}U.onmessage=({data:{index:V,terrain:W,plants:$,sight:it}})=>{if(E.delete(V),!j.keeps(V)||C.has(V))return;const dt=new qt;dt.userData.sight=it;for(const xt of W)dt.add(new jt(Cs(xt.data,xt.idx),f));$.forEach((xt,at)=>{const ot=new As(_e[at],f,xt.length/16);ot.instanceMatrix.array.set(xt),dt.add(ot)}),dt.visible=!1,O(V,dt)};function st(V,W,$){j=Gs(V,$,v.farZ.value);const{low:it,high:dt,rear:xt,front:at}=j;for(const[ot,kt]of C)j.keeps(ot)?(ot<it||ot>dt)&&(kt.visible=!1):(Ma(kt),C.delete(ot));for(let ot=it;ot<=dt;ot++){const kt=ot*Qt-V,Ht=kt<v.farZ.value&&kt>(W?-54:-30);if(!C.has(ot))if(Ht)O(ot,ba(ot,f));else{X(ot);continue}const Lt=C.get(ot);Lt.visible=Ht,Lt.children[1].visible=kt<k.detail,Lt.children[4].visible=kt<k.grass;const Jt=k.plants>0&&kt<k.plants&&kt>-22;for(let Nt=0;Nt<bs.length;Nt++){const ee=Lt.children[Nt+2];ee.geometry=Jt?bs[Nt]:_e[Nt]}}for(let ot=xt;ot<=at;ot++)(ot<it||ot>dt)&&X(ot)}function vt(V,W,$,it,dt,xt=0){(P!==V.splatter.revision||l.image.data!==V.splatter.pixels)&&(l.image.data=V.splatter.pixels,l.needsUpdate=!0,P=V.splatter.revision),v.clockTime.value=W,v.rain.value=Number(V.raining),v.brakePull.value=it,v.coating.value.set(V.coating.dust,V.coating.mud,V.coating.film);const{z:at,a:ot,v:kt,lean:Ht,steer:Lt,air:Jt}=V,Nt=zt(at),ee=Math.atan(le(at)*Math.cos(Nt)),Yt=kt/14,Ot=Y(kt/5),se=Math.min(Yt,1.2)*$*(Jt>0?.07:Ft(at)?.42:me(at)?1.55:1),St=se*(.009*Math.sin(53*W)+.005*Math.sin(91*W)+.005*Math.cos(39*W)),ve=Nt+V.yawError,ct=ve+V.rearSlip;v.brushPath.value=V.brush.points,v.brushDir.value.set(Math.sin(ct),Math.cos(ct)),ra(V.brush.points,v.brushDir.value.x,v.brushDir.value.y,v.brushBounds.value);const ft=Math.atan2(Z(at+4.3)-Z(at)-ot*.32,4.3),Ue=ve+(ft-ve)*V.assist*.65+Lt*.074*Ot+.32*V.rearSlip,De=Math.atan2(fe(at+7)-fe(at),7),je=.57*ee+.43*De-.321+Ot*.006*Math.sin(W*2)+St*.35-ja(Jt,V.vy)-it*.037*Math.min(1,Yt),gt=(V.kick*.34+V.suspension)*$;v.eye.value.set(Z(at)+ot+Ht*.44,V.y+1.42-.11*V.carve+Ot*.007*Math.sin(W*2.5)+St-gt,at);const oe=new H(Math.sin(ct)*.116,-.042,Math.cos(ct)*.116).multiplyScalar(V.balance);if(v.eye.value.add(oe),v.basis.value=ls(Ue+dt.yaw,je+dt.pitch-V.balance*.049+V.pitch*.26-V.suspension*.2*$,Ht*.6+V.carve*Math.sign(V.bank)*.072+Ot*.006*Math.sin(W*2.4)+St*.35),go(v.fork.value,Lt,Ot),v.steer.value=ls(ct+St,ee+.014*Math.cos(at*1.5)*se+St*1.55+V.pitch-V.suspension*.37,Ht+.012*Math.sin(W*13)*se+St).transpose(),v.offset.value.set(-Ht*.28+Ot*.006*Math.sin(W*2.2),.012*Math.cos(W*11)*se+St+gt*.35,-.007*Math.sin(W*5)*se).applyMatrix3(v.steer.value).sub(oe),!Jt&&Ot<1){q.copy(Ee).applyMatrix3(v.steer.value).add(v.eye.value).add(v.offset.value);const Bt=rt(q.z,q.x-Z(q.z));v.offset.value.y+=(Bt-q.y)*(1-Ot)}const Ze=.909+.064*Math.min(Yt,1.4)+.03*Y(V.flight/.26)+V.landingForce*.025*$;v.lens.value.set(Ze*Math.max(1.12,F),Ze*Math.max(1,1.12/F)),v.speed.value=Yt,v.spin.value=V.roll;const es=V.finished?Co(V,xt):null;mo(v.cranks.value,es?.crank??V.pedals.angle,es?.balance??V.balance,es?.compression??V.charge);const Fe=V.impact?.parts,Xe=v.cranks.value;Fe?v.kneeFlex.value.set(to(Fe[2].body.rotation(),Fe[3].body.rotation()),to(Fe[6].body.rotation(),Fe[7].body.rotation())):v.kneeFlex.value.set($s(Xe[1],Xe[2]),$s(Xe[4],Xe[5])),t?.cpu("terrain");const ss=!!V.impact||V.finished||Math.abs(dt.yaw)>.55;st(at,ss,Be[V.gate]),t?.cpu("submit");const Rt=S.draw(V,v.eye.value,F,xt,C),Wt=V.impact;if(v.brokenRail.value=Wt?.broken?.id??-1,v.crashTime.value=Wt?Wt.age+.001:0,v.fade.value=Wt?Y((Wt.age-xs+.27)/.26):V.cooldown?Y(V.cooldown/(V.cause==="reset"?.58:.32)):0,v.thump.value=V.landingForce*$,v.focusDepth.value=Rt?.distance??0,Rt&&(v.basis.value=ls(Rt.yaw,Rt.pitch,Wt?.046*Math.exp(-Wt.age*5)*Wt.side*$:0),v.lens.value.set(Rt.lens*F,Rt.lens),v.speed.value=Wt?Math.exp(-Wt.age*7)*1.6:.31*Yt),Rt||Math.abs(b-at)>9||tt){(!Rt||b!==at||ss!==et)&&Q.reset(),et=ss,tt=!!Rt,b=at;const Bt=v.shadowOrigin.value.set(Z(at+10),fe(at+10),at+10),Vs=49/A.width,qs=63/A.height;Bt.x=Math.round((Bt.x-.6704545*Bt.y)/Vs)*Vs+.6704545*Bt.y,Bt.z=Math.round((Bt.z-.772727*Bt.y)/qs)*qs+.772727*Bt.y,x.root.visible=!1,N.visible=!1,S.root.visible=!!Rt,A.scissorTest=!!Rt&&Q.update(S.root,Bt,A.width,A.scissor),A.scissorTest||A.scissor.set(0,0,A.width,A.height),Aa(B,Bt,A.width,A.scissor),Hs(C,B),a.overrideMaterial=g,t?.begin("shadow"),e.setRenderTarget(A),e.render(a,o),t?.end(),a.overrideMaterial=null,A.scissorTest=!1}t?.cpu("particles"),x.update(V,k.rain,C,v.eye.value,W,k.leaves),t?.cpu("submit"),N.visible=!Rt,za(B,v.eye.value,v.basis.value,v.lens.value,v.farZ.value);const Vo=Hs(C,B);t?.frame&&(t.frame.instances=Vo),t?.begin("main"),e.setClearColor(7701630,1),e.setRenderTarget(w),e.render(a,o),t?.end(),V.streams.active?(t?.begin("water"),v.scene.value=y(e,o,V.streams.active),t?.end()):v.scene.value=w.texture,t?.begin("post"),e.setRenderTarget(null),e.render(i,o),t?.end()}return{draw:vt,resize:G}}function ja(s,t){return s>0?I(-t*.009,-.03,.078):0}export{Oa as L,Ya as R,ro as a,pe as b,I as c,me as d,Ga as e,Ts as f,Be as g,zt as h,eo as i,La as j,Dt as k,Zt as l,Ha as m,Qa as n,Ft as o,Os as p,Wa as r,_ as s,Ka as v,Z as x};
