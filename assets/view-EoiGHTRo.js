import{x as Pt}from"./physics-CBR0zTtM.js";import{V,M as Kt,a as $e,E as Ke,Q as Ot,B as es,I as Hn,b as Kn,c as be,d as Se,e as Ut,G as Ht,f as We,W as gs,D as oo,R as an,S as ys,g as re,h as Vo,i as Vs,j as Qn,F as rn,k as cn,l as Jn,L as ln,m as we,n as $n,o as ie,p as us,P as hn,q as ms,r as Lo,C as xs,s as Is,t as Es,T as Ns,u as vs,v as ta,w as dn,x as Uo,O as ea,y as sa,z as oa,A as na,H as aa,J as Ys,U as ia,K as ra,N as ca}from"./engine-dai_Uo_Q.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))i(o);new MutationObserver(o=>{for(const n of o)if(n.type==="childList")for(const a of n.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function e(o){const n={};return o.integrity&&(n.integrity=o.integrity),o.referrerPolicy&&(n.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?n.credentials="include":o.crossOrigin==="anonymous"?n.credentials="omit":n.credentials="same-origin",n}function i(o){if(o.ep)return;o.ep=!0;const n=e(o);fetch(o.href,n)}})();const xt=900,U=1/120,ws=[0,45,128,242,312,412,496,572,678,783,855],os=[[48.5,69.5],[513,538],[638,665]],zs=[35,152,202,558,747],fn=[102,285,477,611,693,815,875],Me=5;function Bo(s){for(const t of zs){const e=s-t;if(e>=-Me&&e<=0)return 1.05*((e+Me)/Me)**1.75;if(e>0&&e<3.5)return 1.05*(1-G(e/3.5))}return 0}const fe=s=>zs.some(t=>s>=t-Me&&s<=t),I=(s,t,e)=>Math.max(t,Math.min(e,s)),bs=(s,t,e)=>s+(t-s)*e;function G(s){return s=I(s,0,1),s*s*(3-2*s)}function St(s){return()=>((s=Math.imul(1664525,s)+1013904223|0)>>>0)/4294967296}function bo(s){const t=s.length,e=[0],i=[0],o=[0],n=new Float64Array(t);for(let a=1;a<t;a++)e.push(s[a][0]-s[a-1][0]);for(let a=1;a<t-1;a++){const c=e[a],r=e[a+1],d=1/(2*(c+r)-c*i[a-1]);i.push(r*d),o.push((6*((s[a+1][1]-s[a][1])/r-(s[a][1]-s[a-1][1])/c)-c*o[a-1])*d)}for(let a=t-2;a>0;a--)n[a]=o[a]-i[a]*n[a+1];return a=>{let c=0,r=t-1;for(;r-c>1;){const h=c+r>>1;s[h][0]<a?c=h:r=h}const d=(a-s[c][0])/e[r],l=1-d;return s[c][1]*l+s[r][1]*d+((l**3-l)*n[c]+(d**3-d)*n[r])*e[r]**2/6}}function Zt(s,t,e,i){const o=Math.ceil((e-s)/2);return Array.from({length:o+1},(n,a)=>[bs(s,e,a/o),bs(t,i,a/o)])}const B=bo([[-32,-4],[-10,-3],[0,0],[9,1],[17,-2.8],[24,-7.1],...Zt(31,-7.2,46,1),[54,2.4],[60,2],[68,2],[77,5],[85,9.3],...Zt(96,7,124,0),[139,5],...Zt(146,4,175,-4.5),[186,-3.7],...Zt(195,0,225,4),[242,-5],[260,-2],...Zt(279,6,299,3),[320,-6],[333,0],[347,11],[360,2],[374,-7],[390,5],[402,9],[419,-6],[433,-11],[449,5],[464,9],...Zt(473,2.8,489,-3),[500,0],[513,4],[538,4],...Zt(552,2.5,578,-8.5),[587,-9],...Zt(606,4.7,624,9),[635,6],[643,5],[665,5],[678,.2],...Zt(687,-4.5,707,-4.4),[716,.7],[730,7.5],...Zt(740,2.5,771,-4.2),[789,5],...Zt(809,-5.4,829,-5.6),[843,3],[860,1],...Zt(869,-3,889,-3),[900,1],[940,2]]),la=bo([[-32,7],[0,0],[11,-2],[21,-5.6],[31,-6.9],[39,-10.4],[46,-12],[50,-12.1],[55,-12.5],[65,-13.4],[69,-13.7],[73,-14.2],[82,-18.7],[92,-21],[98,-22.8],[103,-23.25],[112,-26.8],[121,-30],[137,-33],[160,-37],[190,-42]]),ha=bo([[124,-30],[137,-33],[155,-37],[180,-46],[218,-54],[266,-66],[301,-73],[326,-80],[372,-88],[420,-98],[460,-105],[501,-114],[515,-116],[536,-118],[558,-124],[589,-132],[626,-141],[637,-143],[664,-145],[690,-150],[725,-161],[755,-166],[795,-178],[820,-182],[855,-190],[898,-203],[942,-211]]);function Ae(s){if(s<137)return la(s)+Bo(s);let t=ha(s)+Bo(s);for(const e of fn)e<140||Math.abs(s-e)>7||(t+=1.12*Math.exp(-(((s-e)/3.1)**2)));return t}const Ss=[[124,1.26,1],[505,1.63,-1]].map(([s,t,e])=>({z:s,width:t,dir:e,x:B(s),y:Ae(s)-.105})),un=[];for(const s of Ss)for(let t=Math.floor(s.z-7);t<=s.z+7;t++)un[t]=s;const Mo=s=>un[Math.floor(s)];function Ve(s,t){const e=t-s.x,i=s.z+.23*Math.sin(e*.81+s.z)+.105*Math.sin(e*1.63-s.z),o=s.width*(1+.093*Math.cos(e*1.37+s.z)+.05*Math.sin(e*3-s.z));return{center:i,width:o,level:s.y-.008*s.dir*e}}function ce(s,t){const e=Mo(s);if(!e||Math.abs(t-e.x)>9)return 100;const i=Ve(e,t);return Math.abs(s-i.center)-i.width}function ko(s,t,e){const{center:i,width:o,level:n}=Ve(s,t),a=Math.abs(e-i)/o,c=.006*Math.sin(9*t+5*e)*Math.sin(7*e-t)+.009*Math.sin(3*t-4*e);return n-.067+.069*Math.min(1.6,a)**3+c-.024*G((Math.sin(2*t+e)*Math.cos(e*3)-.45)*2)}function pn(s,t,e){const i=Mo(t);if(!i)return s;const o=B(t)+e,n=ce(t,o);if(n>4.5)return s;const a=G((9.2-Math.abs(o-i.x))/1.8),c=t>i.z?6:5.2,r=G((c-Math.abs(t-i.z))/(c-i.width-.65)),d=ko(i,o,t),l=Ve(i,o).level+.052+.022*Math.sin(o*4+t)*G((Math.abs(e)-1.5)/2);return bs(s,bs(d,l,G((n-.05)/.35)),a*r)}const Ce=s=>Mo(s)?(it(s+.65)-it(s-.65))/1.3:(Ae(s+1)-Ae(s-1))/2,Et=s=>Math.atan((B(s+.6)-B(s-.6))/1.2),mn=s=>(Et(s+1.25)-Et(s-1.25))/2.5,Lt=s=>os.some(([t,e])=>s>=t&&s<=e);function da(s){for(const[t,e]of os)if(s>t&&s<e)return G((s-t)/5)*G((e-s)/5);return 0}const vn=-80,Hs=Float32Array.from({length:4401},(s,t)=>{const e=vn+t*.25,i=(Et(e+3.6)-Et(e-3.6))/7.2;let o=G((Math.abs(i)-.012)/.079);for(const[n,a]of os)o*=G(Math.max(n-e,e-a)/4);for(const n of zs)o*=G(Math.max(n-Me-e,e-n-1)/3.5);return Math.sign(i)*o});function gn(s){const t=I((s-vn)*4,0,Hs.length-2),e=Math.floor(t);return bs(Hs[e],Hs[e+1],t-e)}function ss(s,t){const e=gn(s),i=I(-Math.sign(e)*t,-1.6,2.3);return Math.abs(e)*(.095*i+.195*Math.max(0,i+.16)**2-.005)}function fa(s,t){return Math.atan((ss(s,t-.05)-ss(s,t+.05))/.1)}function zt(s){return Lt(s)?1.08:(1.39+.1*Math.sin(s*.35)+.08*Math.sin(s*.78)+Math.min(.55,Math.abs(mn(s))*4)+.19*Math.abs(gn(s))+(s>319&&s<500?.28:0))/Math.cos(Et(s))}function it(s,t=0){return pn(yn(s,t),s,t)}function yn(s,t){return Ae(s)+(Lt(s)?0:(.028*Math.sin(s*1.1)+.009*Math.sin(s*2.3)+.018*t*t+ss(s,t))*G(Math.min(...os.map(([e,i])=>Math.max(e-s,s-i,0)))/2))}function Vt(s,t){const e=Math.abs(t)-zt(s),i=B(s)+t,o=.42+.21*Math.sin(s*.51+i*.32)+.24*Math.sin(i*1.18-s*.57)+.13*Math.cos(i*2.8+s*.66)*Math.sin(2.22*s);return pn(yn(s,I(t,-2.3,2.3))+G((e+.21)/1.9)*(o+Math.min(10,Math.abs(t))*(.18+.14*Math.sin(.092*s+.16*i)+.16*Math.sign(t)*Math.sin(.16*s)))-da(s)*(5+Math.sin(i*.6)+Math.sin(s*.45)),s,t)}const ue=s=>s>320&&s<500,ki=s=>s<140?"林间小径":s<320?"风切长坡":s<500?"碎石回弯":s<700?"峡谷栈桥":"翠谷冲刺",xn=Array.from({length:12},(s,t)=>{const e=329+t*14.3;return{z:e,a:(t%2?1:-1)*(zt(e)-.12),r:.39+t%3*.057}}),wn=Array.from({length:260},(s,t)=>{const e=3.5*t+2;return{z:e,a:(t%2?1:-1)*(zt(e)+.59+.48*Math.sin(t*2.37)**2),r:.23+.18*Math.sin(t*4.6)**2}}).filter(({z:s,a:t})=>!Lt(s)&&ce(s,B(s)+t)>.45),js=new V(0,-1.061,-.084),ke=.172,Fe=.397,Ls=.382;class ua{angle=0;rate=0;reset(){this.angle=this.rate=0}advance(t,e,i,o,n){const a=!o&&!n&&i<.18&&e>.04&&t>.08,c=a?Math.min(10.6,2.1+t*.58)*(.56+.44*e):0;if(this.rate+=I(c-this.rate,-U*42,U*21),this.angle+=this.rate*U,!a&&this.rate===0){const r=Math.round(this.angle/Math.PI)*Math.PI-this.angle;this.angle+=I(r,-U*6,U*6)}this.angle%=2*Math.PI}}function bn(s,t,e,i){const o=new V(.136*s,-ke*s*Math.sin(t),ke*s*Math.cos(t)).add(js),n=.09*s*Math.sin(t-.65),a=new V(0,.091,-.073).applyAxisAngle(new V(1,0,0),n).add(o),c=new V(.116*s,-.469-.055*i,-.224+.057*e),r=a.clone().sub(c),d=r.length();r.normalize();const l=(d*d+Fe*Fe-Ls*Ls)/(2*d),h=new V(.128*s,0,1).projectOnPlane(r).normalize(),u=c.clone().addScaledVector(r,l).addScaledVector(h,Math.sqrt(Math.max(0,Fe*Fe-l*l)));return{hip:c,knee:u,ankle:a,pedal:o,tilt:n}}function Mn(s,t,e,i){s[0].makeRotationX(t).setPosition(js);for(const o of[-1,1]){const{hip:n,knee:a,ankle:c,pedal:r,tilt:d}=bn(o,t,e,i),l=a.clone().sub(n).normalize(),h=c.clone().sub(a).normalize(),u=h.clone().cross(l).normalize(),f=o<0?1:4;s[f].makeBasis(u,l,u.clone().cross(l)).setPosition(n),s[f+1].makeBasis(u,h,u.clone().cross(h)).setPosition(a),s[f+2].makeRotationX(d).setPosition(r)}}const nt=161,te=55,yt=.1,de=nt*te,Ye=2*U,qo=Ye/yt,Ks=9.81,It=()=>new Float32Array(de);function zo(s){const t=St(s.z*3919),e=[];for(let i=0;i<65;i++){const o=s.x+(t()-.5)*14.8,n=Ve(s,o),a=n.center+(t()*2-1)*n.width;if(Math.abs(o-B(a))<1.42)continue;const c=.09+.21*t()**2;e.push({x:o,z:a,y:ko(s,o,a)-.018,rx:c,rz:c*(.63+.53*t()),ry:c*(.55+.33*t())})}return e}const _o=new WeakMap;function kn(s){const t=_o.get(s);if(t)return t;const e={bed:It(),dry:new Float64Array(de),wet:new Float64Array(de)},i=s.x-(nt-1)*yt/2,o=s.z-(te-1)*yt/2,n=zo(s);for(let a=0;a<de;a++){const c=i+a%nt*yt,r=o+Math.floor(a/nt)*yt;let d=ko(s,c,r);for(const h of n){const u=1-((h.x-c)/h.rx)**2-((h.z-r)/h.rz)**2;u>0&&(d=Math.max(d,h.y+h.ry*Math.sqrt(u)))}e.bed[a]=d-s.y;const l=Ve(s,c).level;e.dry[a]=Math.max(0,l-d),e.wet[a]=Math.max(0,l+.021-d)}return _o.set(s,e),e}function pa(){for(const s of Ss)kn(s)}class zn{constructor(t,e){if(this.ford=t,this.rain=e,this.x0=t.x-(nt-1)*yt/2,this.z0=t.z-(te-1)*yt/2,e){const n=zo(t),a=St(317*t.z),c=(r,d,l)=>this.wakes.push({x:(r-this.x0)/yt,z:(d-this.z0)/yt,radius:l/yt,period:.74+a()*.91,offset:a()*2,spin:1.3+a()*1.5});for(const r of n)r.ry>.08&&c(r.x+t.dir*r.rx,r.z,.24+r.rx);for(let r=0;r<13;r++){const d=t.x+(r-6)*.47+a()*.24;c(d,Ve(t,d).center+(a()-.5)*t.width*1.42,.44+a()*.31)}}const i=kn(t);this.bed.set(i.bed);const o=e?i.wet:i.dry;this.rest.set(o),this.depth.set(this.rest);for(let n=0;n<de;n++)this.qx[n]=o[n]*this.current}depth=It();qx=It();qz=It();foam=It();bed=It();displaced=It();rest=It();dh=It();du=It();dv=It();bubbles=It();u=It();v=It();speed=It();x0;z0;time=0;surfaceRevision=0;phase=0;wakes=[];stir(){for(const t of this.wakes){const e=this.time/t.period+t.offset,i=e%1,o=t.x+this.ford.dir*i*t.radius*1.65,n=t.z+.32*t.radius*Math.sin(e*2.31),a=t.spin*Math.sin(Math.PI*e)*Ye,c=t.radius;for(let r=Math.max(1,Math.ceil(n-c));r<=Math.min(te-2,n+c);r++)for(let d=Math.max(1,Math.ceil(o-c));d<=Math.min(nt-2,o+c);d++){const l=r*nt+d,h=(d-o)/c,u=(r-n)/c,f=1-h*h-u*u;if(f<=0||this.depth[l]<.008)continue;const x=a*f*f*Math.abs(this.qx[l]);this.du[l]-=x*u,this.dv[l]+=x*h}}}get current(){return this.ford.dir*(this.rain?.82:.34)}sample(t,e){const i=(t-this.x0)/yt,o=(e-this.z0)/yt;if(i<0||o<0||i>=nt-1||o>=te-1)return{depth:0,vx:0,vz:0};const n=Math.floor(i),a=Math.floor(o),c=n+a*nt,r=i-n,d=o-a,l=f=>(f[c]*(1-r)+f[c+1]*r)*(1-d)+(f[c+nt]*(1-r)+f[c+nt+1]*r)*d,h=l(this.depth),u=Math.max(.002,h);return{depth:h,vx:l(this.qx)/u,vz:l(this.qz)/u}}tyre(t,e,i,o,n,a){this.surfaceRevision++;const c=(t-this.x0)/yt,r=(e-this.z0)/yt,d=Math.sin(i),l=Math.cos(i);for(let h=Math.max(1,Math.floor(r)-3);h<=Math.min(te-2,r+3);h++)for(let u=Math.max(1,Math.floor(c)-3);u<=Math.min(nt-2,c+3);u++){const f=h*nt+u,x=this.depth[f];if(x<5e-4)continue;const M=(u-c)*yt,b=(h-r)*yt,S=M*l-b*d,y=M*d+b*l,w=Math.max(0,1-(S/.112)**2-(y/.224)**2);this.displaced[f]=Math.max(this.displaced[f],.055*w);const A=Math.max(0,1-(S/.235)**2-(y/.27)**2)*Math.min(1.35,o*.065+a),m=A*(S*4.6-n*.42),p=A*(.24+a*y*3);this.qx[f]+=x*(l*m+d*p),this.qz[f]+=x*(l*p-d*m),this.foam[f]=Math.min(1,this.foam[f]+A*(.67+.33*Math.abs(n)))}}tick(){if(++this.phase%2)return;this.time+=Ye,this.surfaceRevision++;const{depth:t,qx:e,qz:i,bed:o,displaced:n,dh:a,du:c,dv:r,u:d,v:l,speed:h,foam:u,bubbles:f}=this;a.fill(0),c.fill(0),r.fill(0),f.fill(0);for(let y=0;y<de;y++){const w=1/Math.max(.001,t[y]);d[y]=I(e[y]*w,-1.45,1.45),l[y]=I(i[y]*w,-1.45,1.45),h[y]=Math.sqrt(Ks*t[y])}for(const y of[1,nt]){const w=y===1?d:l,A=y===1?c:r;for(let m=0;m<de-y;m++){const p=m+y;if(!t[m]&&!t[p]||y===1&&p%nt===0)continue;const z=o[p]+n[p]-o[m]-n[m],g=Math.max(0,t[m]-Math.max(0,z)),k=Math.max(0,t[p]+Math.min(0,z));if(!g&&!k)continue;const D=Math.max(Math.abs(w[m])+h[m],Math.abs(w[p])+h[p]),T=qo*.5*(g*(w[m]+D)+k*(w[p]-D)),P=T>0?m:p,v=T*d[P],R=T*l[P],N=T*u[P];a[m]-=T,a[p]+=T,c[m]-=v,c[p]+=v,r[m]-=R,r[p]+=R,f[m]-=N,f[p]+=N;const C=.25*Ks*qo*(g*g-k*k);A[m]+=C,A[p]+=C}}const x=this.rain?.2:.66;this.rain&&this.stir();const M=this.rain?Ye*Ks*.0125*this.ford.dir:0,b=this.time+this.ford.z,S=this.current*(this.rain?1+.095*Math.sin(b*2.4+.85*Math.sin(b*1.27))+.054*Math.sin(b*4.87):1);for(let y=0;y<de;y++){const w=y%nt;if(!w||w===nt-1){const p=!w==this.ford.dir>0,z=y+(w?-1:1);t[y]=p?this.rest[y]:.92*t[z]+.08*this.rest[y],e[y]=t[y]*(p?S:d[z]),i[y]=p?0:t[y]*l[z],u[y]=p?0:u[z];continue}const A=Math.max(0,t[y]+a[y]);if(u[y]=A<.002?0:I((u[y]*t[y]+f[y])*.979/A+Math.max(0,a[y]-.002)*5,0,1),this.rain&&A>.006&&y>=nt&&y<de-nt){const p=I((Math.abs(d[y])+.35*Math.abs(l[y]))/Math.max(.32,h[y])-.55,0,1),z=Math.max(0,d[y-1]-d[y+1]+l[y-nt]-l[y+nt]),g=Math.abs(d[y+nt]-d[y-nt])+Math.abs(l[y+1]-l[y-1]),k=p*(.47+2.8*g)+2.4*z;u[y]+=(1-u[y])*Math.min(.18,k*Ye)}const m=A<5e-4?0:1/(1+Ye*x*Math.hypot(d[y],l[y])*.07/Math.max(.01,A));e[y]=I((t[y]*d[y]+c[y]+A*M)*m,-1.4*A,1.4*A),i[y]=I((t[y]*l[y]+r[y])*m,-1.4*A,1.4*A),t[y]=A}n.fill(0)}}class ma{active;update(t,e){const i=Ss.find(o=>o.z-t<35&&t-o.z<14);i?(this.active?.ford!==i||this.active.rain!==e)&&(this.active=new zn(i,e)):this.active=void 0}at(t,e){const i=this.active;return i&&Math.abs(i.ford.z-e)<2.7&&ce(e,t)<.35?i:void 0}}const Ms=new V(0,-1.418,.71),va=new V(0,-.522,.41).sub(Ms).normalize(),ga=new Kt;function Sn(s,t,e){return s.setFromMatrix4(ga.makeRotationAxis(va,t*(.43-.27*e)))}const dt=(s=0,t=0,e=0)=>new V(s,t,e),ae=128,Qe=4*ae,no=144,Je=[.58,Fe,Ls,.2,Fe,Ls,.2,.55,.43,.115,.55,.43,.115,.26],Us=[.159,.096,.082,.062,.096,.082,.062,.1,.079,.061,.1,.079,.061,.149],An=s=>Je[s]+2*Us[s],ao=[[dt(0,-1.061,-.084),dt(0,-.86,.234),.041],[dt(0,-1.061,-.084),dt(0,-.61,-.317),.027],[dt(0,-.61,-.42),dt(0,-.61,-.214),.079],[dt(0,-.81,.031),dt(0,-.52,.41),.035]];function Tn(s,t){return(t+Us[s])/An(s)}const He=(s,t,e,i=dt(1))=>{const o=e.clone().sub(t).normalize(),n=i.clone().projectOnPlane(o).normalize();return s.makeBasis(n,o,n.clone().cross(o)).setPosition(t)},io=(s,t)=>t.sub(Ms).applyMatrix3(s).add(Ms);function ro(){return Array.from({length:Je.length+ao.length},()=>new Kt)}function Pn(s,t){He(s[0],dt(0,-.47,-.225),dt(0,-.041,.203)),He(s[13],dt(0,-.041,.203),dt(0,.268,.306));for(const e of[-1,1]){const i=e<0?7:10,o=dt(.238*e,-.237,-.206),n=dt(.568*e,-.654,.051),a=io(t,dt(.37*e,-.504,.355)),c=io(t,dt(.313*e,-.478,.456));He(s[i],o,n),He(s[i+1],n,a),He(s[i+2],a,c)}}function Oo(s,t,e,i){const o=t.x-s.x,n=t.y-s.y,a=t.z-s.z,c=o*o+a*a,r=s.x*o+s.z*a,d=s.x*s.x+s.z*s.z-i*i,l=s.y-I(s.y,0,e);if(d+l*l<=0)return 0;let h=2;const u=r*r-c*d;if(c>1e-12&&u>=0){const x=(-r-Math.sqrt(u))/c;x>=0&&s.y+x*n>=0&&s.y+x*n<=e&&(h=x)}const f=c+n*n;if(f>1e-12)for(const x of[0,e]){const M=s.y-x,b=r+M*n,S=b*b-f*(d+M*M);if(S>=0){const y=(-b-Math.sqrt(S))/f;y>=0&&y<h&&(h=y)}}return h}const Dn=.45;class ya{position=dt();velocity=dt();life=0;size=0}class xa{pixels=new Uint8Array(Qe**2);revision=0;drops=Array.from({length:no},()=>new ya);treads=[{load:0,budget:0},{load:0,budget:0}];pending=[];rnd=St(42031);next=0;rinse=0;frames=ro();previous=ro();start=dt();end=dt();strike=dt();fork=new $e;bike=new Kt;lastOrigin=dt();initialized=!1;roll=0;clearFlight(){this.pending.length=0,this.initialized=!1;for(const t of this.treads)t.load=t.budget=0;for(const t of this.drops)t.life=0}reset(){this.clearFlight(),this.rnd=St(42031),this.rinse=this.next=0,this.pixels.fill(0),this.revision++}mark(t,e,i,o){const n=this.rnd,a=.5+Math.atan2(e.x,e.z)/(2*Math.PI),c=Tn(t,e.y),r=t%4*ae,d=Math.floor(t/4)*ae,l=i*I(.94+o*.082,1,2.45),h=ae*l/(2*Math.PI*Us[t]),u=ae*l/An(t);for(let f=0;f<5;f++){const x=f===0?1:.13+.25*n(),M=ae*a+(f?(n()-.5)*h*5:0),b=ae*c+(f?(n()-.5)*u*5:0),S=Math.max(.71,h*x),y=Math.max(.71,u*x);for(let w=Math.max(0,Math.floor(b-y));w<=Math.min(ae-1,b+y);w++)for(let A=Math.floor(M-S);A<=M+S;A++){const m=((A-M)/S)**2+((w-b)/y)**2;if(m>1)continue;const p=(d+w)*Qe+r+(A+ae)%ae,z=I((1.1-m)*3,0,1)*(.63+.36*n());this.pixels[p]+=Math.ceil((255-this.pixels[p])*z)}}this.revision++}pickup(t,e,i,o){const n=this.treads[t],a=i.v*U,c=e?.water??0,r=e?.mud??0,d=(1-n.load)*r*(1-Math.exp(-a*3-o));n.load+=d,n.load*=Math.exp(-a*(.39+c*.84)-U*.18);const l=n.load*(1+.63*i.slide+.42*c)*G(i.v/7);for(n.budget+=l*(a*12+12*o);n.budget>=1;){n.budget--;const h=t===0&&this.rnd()<.095+.35*c+.17*i.slide+.23*o,u=t===0?h?1.02+this.rnd()*.73:.28+this.rnd()*1.03:1.94+this.rnd()*.94,f=h?.58+.22*c+.08*o:.22+.13*i.slide+.11*c+.17*o;this.pending.push({wheel:t,angle:u,release:u,size:.0027+(h?.005:.0095)*this.rnd()**2,spread:f}),n.load*=.973}}advance(t,e,i,o){const n=Et(t.z)+t.yawError+t.rearSlip,a=-Math.atan(Ce(t.z)*Math.cos(n))-t.pitch,c=dt(B(t.z)+t.a,t.y+1.418,t.z);this.bike.makeRotationFromEuler(new Ke(a,n,-t.lean,"YXZ")).setPosition(c),Sn(this.fork,t.steer,G(t.v/5));const r=this.previous;this.previous=this.frames,this.frames=r,Mn(this.frames,t.pedals.angle,t.balance,t.charge),Pn(this.frames,this.fork);for(const h of[3,6])this.frames[h].multiply(new Kt().makeRotationX(Math.PI/2).setPosition(0,.048,-.14));for(const[h,[u,f]]of ao.entries())He(this.frames[Je.length+h],u,f);for(const h of this.frames)h.premultiply(this.bike).invert();const d=this.initialized?Math.max(0,t.roll-this.roll):0,l=c.clone().sub(this.lastOrigin).multiplyScalar(1/U);if(this.initialized=!0,this.roll=t.roll,this.lastOrigin.copy(c),this.rinse+=U*.012+(e?.water??0)*(.003*t.v*U+.05*o),this.rinse>=.035){const h=Math.exp(-this.rinse);for(let u=0;u<this.pixels.length;u++)this.pixels[u]*=h;this.rinse=0,this.revision++}for(const h of this.drops){if(h.life<=0)continue;const u=this.end.copy(h.position).addScaledVector(h.velocity,U);h.life-=U,h.velocity.multiplyScalar(1-.33*U),h.velocity.y-=9.81*U;let f=1.00001,x=-1;for(let M=0;M<this.frames.length;M++){const b=this.start.copy(h.position).applyMatrix4(this.previous[M]),S=this.strike.copy(u).applyMatrix4(this.frames[M]),y=ao[M-Je.length],w=y?Oo(b,S,y[0].distanceTo(y[1]),y[2]+h.size):Oo(b,S,Je[M],Us[M]+h.size);w<f&&(f=w,x=M)}if(x>=Je.length)h.life=0;else if(x>=0){const M=this.start.copy(h.position).applyMatrix4(this.previous[x]),b=this.strike.copy(u).applyMatrix4(this.frames[x]),S=b.distanceTo(M)/U;this.mark(x,M.lerp(b,f),h.size,S),h.life=0}else(u.y<t.y-.14||u.z<t.z-2.2)&&(h.life=0);h.position.copy(u)}for(let h=this.pending.length-1;h>=0;h--){const u=this.pending[h];if(u.angle-=d,u.angle>0||(this.pending[h]=this.pending[this.pending.length-1],this.pending.pop(),t.v<1.2))continue;const f=this.drops[this.next++%no],x=u.release,M=Math.sin(x),b=Math.cos(x),S=this.rnd()-.5,y=f.position.set(S*.075,-1.048-.37*b,(u.wheel===0?.71:-.526)-.37*M),w=t.v*(.74+.27*this.rnd()),A=f.velocity.set(S*2*u.spread*w,w*M,-w*b);u.wheel===0&&(io(this.fork,y),A.applyMatrix3(this.fork)),y.applyMatrix4(this.bike);const m=A.length();A.transformDirection(this.bike).multiplyScalar(m).add(l),f.life=Dn,f.size=u.size}this.pickup(0,e,t,o),this.pickup(1,i,t,o)}}const Bs=11;function wa(s,t,e,i){let o=s[0]+t*.84,n=o,a=s[2]+e*.84,c=a;for(let r=0;r<s.length;r+=4)o=Math.min(o,s[r]),n=Math.max(n,s[r]),a=Math.min(a,s[r+2]),c=Math.max(c,s[r+2]);i[0]=o-.8,i[1]=a-.8,i[2]=n+.8,i[3]=c+.8}class ba{points=new Float32Array(Bs*4);ticks=0;clear(){this.points.fill(0),this.ticks=0}record(t,e,i,o){const n=this.points;if(this.ticks++%6===0&&n.copyWithin(4,0,n.length-4),n[0]=t,n[1]=e,n[2]=i,n[3]=o+U,this.ticks===1)for(let a=4;a<n.length;a+=4)n.copyWithin(a,0,4)}}const Ma=(()=>{const s=St(617885),t=Array.from({length:xt+1},()=>[]);function e(i,o,n,a,c,r=0){const d={z:i,a:o,span:n,width:a,depth:c,skew:r};for(let l=Math.max(0,Math.floor(i-n*1.4));l<=Math.min(xt,Math.floor(i+n*1.4));l++)t[l].push(d)}e(3.4,0,2.04,.92,.049,.16),e(4.26,.56,.85,.45,.029);for(let i=10;i<xt;i+=4.7+s()*10.6){const o=s(),n=(s()-.5)*1.48;if(o<.25){const a=1.6+2.7*s();e(i,n,a,.25+.16*s(),.035,.06),e(i+.58,n+(n>0?-.62:.62),a*.66,.21,.023,.05)}else{const a=.56+s()*1.96,c=.4+s()*.83;e(i,n,a,c,.024+.027*s(),(s()-.5)*.68),o>.48&&e(i+a*.81,n-(.18+.38*s())*Math.sign(n),a*.7,c*.63,.034)}}return t})();function So(s,t){if(Lt(s)||fe(s)||Math.abs(t)>2.8)return{mud:0,depth:0};const e=G((zt(s)-Math.abs(t))/.55),i=1-G(Math.max(0,ss(s,t))/.21),o=t-.23*Math.sin(s*.57)-.08*Math.sin(s*1.63),n=.52+.23*Math.cos(s*.61+o*.44)+.12*Math.sin(1.81*s+o*2.3)+.1*Math.cos(4.3*t-s*.39),a=I(n+.15*Math.cos(o*6),.13,1)*i*e*(ue(s)?.38:1),c=.1*Math.sin(11*t+1.7*s)+.077*Math.sin(6*s-3*t)+.052*Math.sin(4.5*s+22*t);let r=0;for(const d of Ma[Math.floor(s)]??[]){const l=(s-d.z)/d.span,h=(o-d.a-d.skew*l)/d.width;r=Math.max(r,d.depth*(1-h*h-l*l+c))}return r*=ue(s)?.55:1,r*=G((ce(s,B(s)+t)-.32)/.4),{mud:a,depth:Math.min(.059,r)*i*e}}function ka(s,t){const{mud:e,depth:i}=So(s,t),o=I(i/.046,0,1),n=Lt(s)||fe(s);return{mud:e,water:o,traction:n?.69:.91-.216*e-.135*o,drag:.58*e+1.34*o}}class za{dust=0;mud=0;film=0;reset(){this.dust=this.mud=this.film=0}advance(t,e,i,o,n,a,c,r){const l=(e?U*i:0)*I(i/11,0,1.55)*(1+.58*Math.min(2,c)),h=e?r:0;if(!t){const x=a*(l+h);this.dust+=(1-this.dust)*o*(1-a)*(l*.0036+h*.018),this.dust*=Math.exp(-x*.24),this.film+=(1-this.film)*x*.22,this.film*=Math.exp(-U*(.08+.006*i)),this.dust*=1-.061*h;return}const u=e?a*(l+.95*h):0,f=n*(l*.017+h*.065+.021*u);this.mud+=(1-this.mud)*f,this.mud*=Math.exp(-.009*U-.019*u-.032*h),this.film+=(1-this.film)*(U*(.17+.008*i)+u*.18),this.film*=Math.exp(-U*(.065+.004*i)-.09*h)}}const co=960;class Sa{rnd=St(9387);cursor=0;budget=0;drops=Array.from({length:co},()=>({x:0,y:0,z:0,vx:0,vy:0,vz:0,life:0,duration:0,size:0,clay:!1,kind:1}));clear(){this.budget=0;for(const t of this.drops)t.life=0}advance(t,e,i,o,n,a,c,r,d=0,l=0,h=0){for(const u of this.drops){if(u.life<=0)continue;const f=u.kind===3||u.kind===4;u.vy-=(f?1.95:9.81)*U,f&&(u.vx*=.986,u.vz*=.986,u.vy*=.984),u.x+=u.vx*U,u.y+=u.vy*U,u.z+=u.vz*U,u.life-=U,!f&&u.y<it(u.z,u.x-B(u.z))&&(u.life=0)}this.emit(t,e,i,o,n,a,c,r,d,l,h)}emit(t,e,i,o,n,a,c,r,d=0,l=0,h=0){if(i<.5&&!r||n+a+d<=0)return;const u=a+n>0;this.budget+=U*i*(a*62+n*(3+c*5));const f=r**1.3,x=Math.floor(f*(u?90*n+310*a:125*d)),M=Math.floor(this.budget);if(this.budget-=M,!M&&!x)return;const b=Et(t)+o,S=Math.sin(b),y=Math.cos(b),w=B(t)+e,A=it(t,e)+.068,m=this.rnd;for(let p=0;p<M+x;p++){const z=p>=M,g=I(i*.072+(z?1.02*r:0),.24,1.93),k=this.drops[this.cursor++%co],D=u&&m()<a/(a+n*.34+1e-5),T=m();k.kind=u?D?T<.1?4:T<(z?.235:.148)?5:1:2:T<.32?3:2,p===0&&M&&(k.kind=u&&a>0?1:2),k.clay=k.kind===2;const P=k.kind===3||k.kind===4,v=m()>.5?1:-1,R=v*(.44+m()*(z?4.4:3.65))*g,N=i*(.62+.59*m())+(z?m()*2.8:0),C=v*(.046+m()*(z?.22:.07)),_=m()*(z?.67:.11);k.x=w+y*C+S*_,k.z=t-S*C+y*_,k.y=A+.09*m(),k.vx=N*S+R*y+l,k.vz=N*y-R*S+h,k.vy=(1.55+m()*4.1)*g*(P?.73:k.clay?.81:1),k.duration=P?(u?.23:.42)+m()*(u?.21:.39):k.kind===5?.12+.1*m():.16+.31*m(),k.life=k.duration,k.size=P?(u?.055:.115)+m()*(u?.096:.16):k.kind===5?.032+.054*m():.003+m()**2*(k.clay?.015:.012)}}}const Re=(s,t,e)=>new V(s,t,e);function lo(s,t,e=0){const i=[];function o(r,d,l,h,u,f=-1,x=Re(1,0,0),M=0){const b=l.clone().sub(d),S=b.length();b.normalize();const y=x.clone().projectOnPlane(b).normalize(),w=new Ot().setFromRotationMatrix(new Kt().makeBasis(y,b,y.clone().cross(b)));return i.push({kind:r,start:d,end:l,rotation:w,length:S,radius:h,mass:u,parent:f,side:M})-1}const n=Re(0,.949-.055*e,-.225+.057*t),a=Re(0,1.377-.055*e,.203+.057*t),c=o("torso",n,a,.191,31);o("helmet",a,a.clone().add(Re(0,.309,.103)),.165,6,c);for(const r of[-1,1]){const{hip:d,knee:l,ankle:h}=bn(r,s,t,e);for(const z of[d,l,h])z.y+=1.418;const u=h.clone().sub(l).cross(l.clone().sub(d)).normalize(),f=o("thigh",d,l,.097,8,c,u,r);o("calf",l,h,.075,4,f,u,r);const x=a.clone().add(Re(r*.19,-.037,-.053)),M=Re(r*.35,1.04,.447),b=M.clone().sub(x),S=b.length();b.normalize();const y=(.281**2-.363**2+S**2)/(2*S),w=Re(r*.21,-.185,-.016).projectOnPlane(b).normalize(),A=x.clone().addScaledVector(b,y).addScaledVector(w,Math.sqrt(Math.max(0,.281**2-y**2))),m=M.clone().sub(A).cross(A.clone().sub(x)).normalize(),p=o("sleeve",x,A,.078,3.1,c,m,r);o("glove",A,M,.065,2,p,m,r)}return i}const Rn=os.flatMap(([s,t])=>{const e=Math.ceil((t-s)/2.4),i=(t-s)/e;return[-1,1].flatMap(o=>{const n=a=>{const c=a===e?t:s+a*i;return new V(B(c)+o*1.04,it(c)+.52,c)};return Array.from({length:e},(a,c)=>({a:n(c),b:n(c+1),side:o,last:c===e-1}))})}).map((s,t)=>({...s,id:100+t}));function Aa(s,t){return Rn.find(e=>e.side===t&&s>=e.a.z&&(s<e.b.z||e.last&&s===e.b.z))}const qs=.046;function Ta(s,t,e){const i=Aa(t.z,e);if(!i||t.air>.68)return;const{a:o,b:n,id:a}=i,c=o.distanceTo(n),r=n.clone().sub(o).normalize(),d=I((t.z-o.z)/(n.z-o.z),.14,.86)*c,l=o.clone().addScaledVector(r,d),h=Math.max(0,t.drift*e),u=I((h+.23*t.v)/6,.25,1.45),f=St(a*723+Math.round(d*80)),x=[];function M(b,S,y,w){const A=w===0,m=new Ot().setFromUnitVectors(new V(0,1,0),r),p=s.createRigidBody(Pt.RigidBodyDesc.dynamic().setTranslation(b.x,b.y,b.z).setRotation(m).setCcdEnabled(!0).setLinearDamping(.24).setAngularDamping(.55)),z=Pt.ColliderDesc.cuboid(y,S*.5,y).setMass(A?.024:Math.max(.21,S*2.8)).setRestitution(.27).setFriction(.68);A?z.setCollisionGroups(131073):z.setCollisionGroups(262149),s.createCollider(z,p);const g=new V(e*(A?f()*6:2.8+f()),.9+f()*(A?4.5:1.65),A?f()*6-1:1.5+f()*1.3);g.multiplyScalar(u*p.mass()),p.applyImpulseAtPoint(g,A?b:b.clone().addScaledVector(r,w*S*.33),!0),A&&p.setAngvel({x:f()*22-11,y:f()*12,z:f()*24-12},!0),x.push({body:p,length:S,radius:y,tip:w})}M(o.clone().lerp(l,.5),d,qs,1),M(n.clone().lerp(l,.5),c-d,qs,-1);for(let b=0;b<12;b++)M(l.clone().add(new V((f()-.5)*.12,(f()-.5)*.09,(f()-.5)*.19)),.045+f()*.17,.004+f()*.009,0);return{id:a,pieces:x}}var ho=(s=>(s[s.Dust=10]="Dust",s[s.Grit=11]="Grit",s[s.Clay=12]="Clay",s[s.Drop=13]="Drop",s[s.Mist=14]="Mist",s[s.Sheet=15]="Sheet",s))(ho||{});const fo=768,jo=(s,t)=>Vt(t,s-B(t));class Pa{grains=[];random;rain;stream;next=0;lastHit=new Map;constructor(t){if(this.rain=t.raining,this.stream=t.streams.active,this.random=St(7391+Math.round(73*t.z+209*t.a+31*t.v)),t.air>0||t.cause==="bridge")return;const e=Et(t.z)+t.yawError+t.rearSlip,i=Math.sin(e),o=Math.cos(e),n=I(.19+t.v*.044+t.landingForce*.32,.2,1);for(const a of[-.59,.59]){const c=B(t.z)+t.a+i*a,r=t.z+o*a,d=t.v*(a<0?-.42:.5);this.burst(c,r,i*d+t.drift*o,o*d-t.drift*i,n*(a<0?.75:1))}}contact(t,e,i,o,n,a,c){const r=Math.hypot(n,a),d=e-(this.lastHit.get(t)??-1);if(d<.055||c<.28&&r<1.25)return;const h=d>.115&&c>.55?Math.min(1,.16+Math.sqrt(c)*.15+r*.024):Math.min(.16,r*.021);h<.026||(this.lastHit.set(t,e),this.burst(i,o,n,a,h))}burst(t,e,i,o,n){if(Lt(e)||fe(e))return;const a=this.random,c=t-B(e),r=this.rain?So(e,c):{depth:0,mud:0},d=Math.max(r.depth,this.stream?.sample(t,e).depth??0),l=I(d/.044,0,1),h=this.rain||d>.005,u=Math.max(it(e,c),jo(t,e))+d+.018,f=Math.atan2(i,o),x=Math.min(9,Math.hypot(i,o)),M=Math.round(n*(h?156+61*r.mud+85*l:ue(e)?113:97)),b=2+Math.floor(5*n),S=a()*6.28;for(let y=0;y<M;y++){const w=a(),A=y%b,m=S+A*6.283/b,p=h?w<.065?14:w<.19?15:a()<.16+l*.82?13:12:w<(ue(e)?.16:.29)?10:11,z=p===10,g=p===14,k=p===15,D=z||g,T=a()**2.8,P=f+m+(a()-.5)*(k?.28:h?.76:1.32),v=(.32+.68*Math.sqrt(n))*(1-.36*T),R=v*(.55+a()*(D?2.6:h?4.95:3.9)),N=x*(.1+a()*.42),C=Math.sin(P)*R+Math.sin(f)*N,_=Math.cos(P)*R+Math.cos(f)*N,W=z?.17+a()*.27:g?.093+a()*.14:k?.026+a()*.044:.003+T*(p===12?.014:p===13?.005:.009),K=z?.72+a()*.8:g?.29+a()*.39:k?.21+a()*.18:.6+a()*.62,et=v*(.35+(.45+a()*.55)*(2.55+1.85*Math.sin(m*7.31)));this.emit({kind:p,x:t+C*.016,y:u+a()*.045,z:e+_*.016,vx:C,vy:et*(D?.69:h?1.15:1),vz:_,size:W*(D?.55+n*.45:1),duration:K,life:K,seed:a(),strength:h?l:n,bounced:!1})}}emit(t){this.grains.length<fo?this.grains.push(t):this.grains[this.next++%fo]=t}advance(t){const e=this.random;for(let i=this.grains.length-1;i>=0;i--){const o=this.grains[i],n=o.life;if(o.life-=t,o.kind===15&&n>o.duration*.35&&o.life<=o.duration*.35)for(let l=0;l<4;l++)this.emit({...o,kind:e()<o.strength?13:12,size:.002+e()*.007,vx:o.vx+e()*1.6-.8,vy:o.vy+e()-.4,vz:o.vz+e()*1.6-.8,life:.55,duration:.55,seed:e()});if(o.life<=0){const l=this.grains.pop();i<this.grains.length&&(this.grains[i]=l);continue}const a=o.kind===10||o.kind===14,c=Math.exp(-t*(a?3.35:.39+.0027/o.size)),r=Math.sin(14*o.seed+(o.duration-o.life)*4);if(o.vx=o.vx*c+(a?(.31+.21*r)*(1-c):0),o.vz=o.vz*c+(a?.22*r*(1-c):0),o.vy=o.vy*c-t*(a?.23:9.81),o.x+=t*o.vx,o.y+=t*o.vy,o.z+=t*o.vz,a)continue;const d=jo(o.x,o.z);if(!(o.y>d+o.size)){if(o.y=d+o.size,o.kind===11&&!o.bounced&&o.vy<-.8)o.vy*=-.28,o.vx*=.57,o.vz*=.57,o.bounced=!0;else if(o.life=0,o.kind===12&&o.size>.009&&o.vy<-1.3)for(const l of[-1,1])this.emit({...o,size:.0028,vx:o.vx*.28+l*.61,vy:.36+e()*.48,vz:o.vz*.24+e()-.5,life:.18,duration:.18,seed:e()})}}}}const qt=(s,t,e)=>new V(s,t,e),uo=2.55;class Da{constructor(t,e){this.world=t;const i=Et(e.z),o=Math.sign(e.a||e.drift||e.lean||1),n=I(e.v,4,21);this.direction=i,this.force=I(.5+n*.033,.62,1.12),this.side=o,this.spray=new Pa(e),e.cause==="bridge"&&(this.broken=Ta(t,e,o));const a=new Ot().setFromEuler(new Ke(-Math.atan(Ce(e.z)*Math.cos(i)),i,-e.lean*.6,"YXZ")),c=this.origin=qt(B(e.z)+e.a,e.y,e.z),r=l=>l.clone().applyQuaternion(a).add(c),d=(l,h,u)=>{const f=n*(u?.16:.41),x=this.broken?o*(u?1.32:1.78)+e.drift*.24:o*(u?-.35:-1.55)+e.drift*.13,M=qt(x,u?1.35:1.72+n*.055,f).applyAxisAngle(qt(0,1,0),i),b=qt(u?-6.2:3.7,o*(u?2.6:-.67),o*(u?-3.4:1.52)).applyAxisAngle(qt(0,1,0),i);return t.createRigidBody(Pt.RigidBodyDesc.dynamic().setTranslation(l.x,l.y,l.z).setRotation(h).setLinvel(M.x,M.y,M.z).setAngvel(b).setLinearDamping(.32).setAngularDamping(.63).setCcdEnabled(!0))};this.bike=d(r(qt(0,.5,0)),a,!0);for(const l of[-.59,.59])t.createCollider(Pt.ColliderDesc.ball(.34).setTranslation(0,-.125,l).setMass(4).setRestitution(.26).setFriction(.72),this.bike);t.createCollider(Pt.ColliderDesc.cuboid(.13,.18,.42).setMass(6).setFriction(.85),this.bike);for(const{kind:l,start:h,end:u,radius:f,mass:x,rotation:M,length:b,parent:S,side:y}of lo(e.pedals.angle,e.balance)){const w=r(h),A=M.premultiply(a),m=this.parts[S]?.body,p=d(w.clone().lerp(r(u),.5),A,!1);if(p.setAdditionalSolverIterations(6),t.createCollider(Pt.ColliderDesc.capsule(Math.max(.014,b*.5-f*.69),f).setMass(x).setRestitution(.1).setFriction(.74),p),this.parts.push({body:p,kind:l,length:b,radius:f}),m){const z=new Ot().copy(m.rotation()).invert(),g=w.clone().sub(m.translation()).applyQuaternion(z),k=qt(0,-b/2,0),D=l==="calf"||l==="glove",T=t.createImpulseJoint(D?Pt.JointData.revolute(g,k,qt(1,0,0)):Pt.JointData.spherical(g,k),m,p,!0);T.setContactsEnabled(!1);const P=l==="calf"?2.48:l==="glove"?2.54:l==="helmet"?.54:l==="thigh"?.99:1.42,v=l==="helmet"?.73:l==="thigh"?.47:.87;if(D){const R=T;R.setLimits(-P,-.055),R.configureMotorVelocity(0,.7)}this.links.push({parent:m,body:p,anchor:g,tip:k,rest:z.multiply(A),swing:P,twist:v,hinge:D,kind:l,side:y,motor:D?T:void 0})}}if(this.chest=this.parts[0].body,this.broken)for(const l of[this.bike,...this.parts.map(h=>h.body)])for(let h=0;h<l.numColliders();h++)l.collider(h).setCollisionGroups(524301)}age=0;motion=0;parts=[];broken;spray;bike;chest;side;origin;direction;links=[];constrain(){const t=new Map(this.parts.map(({body:e})=>[e,new Ot().copy(e.rotation())]));for(const{parent:e,body:i,rest:o,anchor:n,tip:a,swing:c,twist:r,hinge:d}of this.links){const l=new Ot().copy(e.rotation()),h=t.get(e).clone().invert().multiply(t.get(i));h.w<0&&h.set(-h.x,-h.y,-h.z,-h.w);const u=l.clone();if(d){const b=I(2*Math.atan2(h.x,h.w),-c,-.055);u.multiply(new Ot().setFromAxisAngle(qt(1,0,0),b))}else{h.premultiply(o.clone().invert()),h.w<0&&h.set(-h.x,-h.y,-h.z,-h.w);const b=new Ot(0,h.y,0,h.w).normalize(),S=h.multiply(b.clone().invert()),y=2*Math.acos(I(S.w,-1,1)),w=2*Math.atan2(b.y,b.w);u.multiply(o).multiply(new Ot().slerp(S,Math.min(1,c/Math.max(y,1e-6)))).multiply(b.setFromAxisAngle(qt(0,1,0),I(w,-r,r)))}const f=u.clone().multiply(t.get(i).clone().invert()),x=qt(f.x,f.y,f.z).multiplyScalar(Math.sign(f.w)),M=qt(0,0,0).copy(i.angvel()).sub(e.angvel());x.lengthSq()>1e-9&&(x.normalize(),M.addScaledVector(x,-Math.min(0,M.dot(x)))),i.setAngvel(M.clampLength(0,18).multiplyScalar(Math.exp(-this.world.timestep*3)).add(e.angvel()),!0),i.setRotation(u,!0),i.setTranslation(n.clone().applyQuaternion(l).add(e.translation()).sub(a.clone().applyQuaternion(u)),!0)}}touchedAt=1/0;force=1;brace(){const t=this.world.timestep;for(const e of this.links){const{parent:i,body:o,kind:n,side:a,rest:c,motor:r}=e,d=a===this.side,l=this.motion-(d?.048:.095),h=G(l/.115)*(1-G((this.motion-Math.min(.85,this.touchedAt))/.24))*this.force;if(h<=0){r&&r.configureMotorVelocity(0,.7);continue}const u=1-G((l-.23)/.23),f=G((l-.19)/.22),x=Math.sin(l*10+a*this.side*1.35)*(1-f);if(r){const m=n==="glove"?.65+1.09*f+(d?0:.34):1.12+.49*x+.61*f;r.configureMotorPosition(-m,155*h,.7+14*h);continue}const M=n==="helmet"?new Ke(.24,0,-this.side*.07):n==="thigh"?new Ke(-.32*x-.38*f,0,a*.14):new Ke(-.88*u-.49*f,a*.16,a*(.23*u-.34*f)),S=new Ot().copy(i.rotation()).multiply(new Ot().setFromEuler(M)).multiply(c).multiply(new Ot().copy(o.rotation()).invert()),y=qt(0,0,0).copy(o.angvel()).sub(i.angvel()),w=qt(S.x,S.y,S.z).multiplyScalar(2*Math.sign(S.w)*56).addScaledVector(y,-4.8),A=n==="helmet"?.35:n==="thigh"?1.5:1;w.clampLength(0,38).multiplyScalar(t*h*A),o.applyTorqueImpulse(w,!0),i.applyTorqueImpulse(w.negate(),!0)}}groundContacts(t){for(let e=0;e<t.numColliders();e++){const i=t.collider(e);this.world.contactPairsWith(i,o=>{if(o.shapeType()!==Pt.ShapeType.TriMesh)return;let n=-1,a;if(this.world.contactPair(i,o,r=>{if(!r.numSolverContacts())return;let d=0;for(let l=0;l<r.numContacts();l++)d+=r.contactImpulse(l);d>n&&(n=d,a=r.solverContactPoint(0))}),!a)return;t!==this.bike&&this.touchedAt===1/0&&(this.touchedAt=this.motion);const c=t.velocityAtPoint(a);this.spray.contact(i.handle,this.motion,a.x,a.z,c.x,c.z,n)})}}advance(){this.age+=U;const t=this.age<.095?0:.26+.64*G((this.age-1.45)/.72);if(t!==0){if(this.broken&&this.motion<.13&&this.motion+U*t>=.13)for(const e of this.broken.pieces)e.tip&&e.body.collider(0).setCollisionGroups(262157);this.motion+=U*t,this.world.timestep=U*t,this.brace(),this.world.step(),this.spray.advance(this.world.timestep),this.groundContacts(this.bike);for(const{body:e}of this.parts)this.groundContacts(e);this.constrain(),this.world.timestep=U}}dispose(){for(const t of this.parts)this.world.removeRigidBody(t.body);this.world.removeRigidBody(this.bike);for(const t of this.broken?.pieces??[])this.world.removeRigidBody(t.body)}}const Xo=.65;class zi{probe;world=new Pt.World({x:0,y:-9.81,z:0});rider;obstacles=new Map;z=0;a=0;v=0;drift=0;assist=.5;raining=!1;streams=new ma;spray=new Sa;brush=new ba;coating=new za;splatter=new xa;water=0;mud=0;tyre(t){const e=Et(this.z)+this.yawError+this.rearSlip,i=this.z+t*Math.cos(e),o=B(this.z)+this.a+t*Math.sin(e)-B(i),n=B(i)+o,a=this.streams.at(n,i),{depth:c,vx:r,vz:d}=a?.sample(n,i)??{depth:0,vx:0,vz:0},l=this.raining?ka(i,o):{water:0,mud:0,traction:1,drag:0};if(c<.002)return{z:i,a:o,x:n,yaw:e,...l,stream:void 0,vx:0,vz:0,depth:0};const h=I(c/.072,0,1.25),u=Math.hypot(this.v*Math.sin(e)-r,this.v*Math.cos(e)-d);return{z:i,a:o,x:n,yaw:e,stream:a,vx:r,vz:d,depth:c,water:Math.min(1,h),mud:this.raining?.16:.035,traction:(this.raining?.82:.95)-.19*h,drag:h*(.65+.104*u)}}yawError=0;rearSlip=0;get slipStrength(){return I(Math.abs(this.rearSlip)/.15,0,1)}bank=0;carve=0;brakePressure=0;steer=0;lean=0;slide=0;air=0;vy=0;kick=0;roll=0;pedals=new ua;elapsed=0;penalty=0;peak=0;gate=0;cooldown=0;impact=null;preload=0;suspension=0;suspensionSpeed=0;pitch=0;flight=0;launchSpeed=0;landingForce=0;balance=0;charging=!1;releasePending=!1;get charge(){return this.preload/Xo}jump(){!this.impact&&!this.cooldown&&!this.finished&&!this.air&&!this.releasePending&&(this.charging=!0)}releaseJump(){this.charging&&(this.charging=!1,this.releasePending=!0)}cancelJump(){this.preload=0,this.charging=!1,this.releasePending=!1}cause="reset";finished=!1;get time(){return this.elapsed+this.penalty}contact=0;get y(){return this.contact+this.air}groundHeight(){const t=new Pt.Ray({x:B(this.z)+this.a,y:it(this.z,this.a)+1,z:this.z},{x:0,y:-1,z:0}),e=this.world.castRay(t,2,!0,Pt.QueryFilterFlags.EXCLUDE_SENSORS,void 0,void 0,this.rider,i=>!this.obstacles.has(i.handle));return e?t.origin.y-e.timeOfImpact:it(this.z,this.a)}constructor(){const t=this.world;t.timestep=U,this.rider=t.createRigidBody(Pt.RigidBodyDesc.kinematicPositionBased()),t.createCollider(Pt.ColliderDesc.ball(.18).setSensor(!0),this.rider);for(const{z:o,a:n,r:a}of wn){const c=t.createCollider(Pt.ColliderDesc.cylinder(1.9,a).setTranslation(B(o)+n,Vt(o,n)+1.1,o));this.obstacles.set(c.handle,"tree")}for(const{z:o,a:n,r:a}of xn){const c=t.createCollider(Pt.ColliderDesc.ball(a).setTranslation(B(o)+n,it(o,n)+.05,o));this.obstacles.set(c.handle,"rock")}const e=[],i=[];for(let o=0;o<=xt*4+12;o++)for(let n=-10;n<=10;n++){const a=o*.25,c=Lt(a)?n*.108:n*.34,r=e.length/3;e.push(B(a)+c,it(a,c),a),o&&n>-10&&i.push(r-22,r-1,r,r-22,r,r-21)}t.createCollider(Pt.ColliderDesc.trimesh(new Float32Array(e),new Uint32Array(i))),t.step(),this.reset()}reset(){this.coating.reset(),this.splatter.reset(),this.elapsed=this.penalty=this.gate=this.peak=this.cooldown=0,this.finished=!1,this.spawn(0),this.v=0}spawn(t){this.pedals.reset(),this.splatter.clearFlight(),this.brush.clear(),this.cancelJump(),this.balance=0,this.spray.clear(),this.water=this.mud=0,this.impact?.dispose(),this.impact=null,this.flight=this.preload=this.suspension=this.suspensionSpeed=this.pitch=this.landingForce=this.launchSpeed=0,this.yawError=this.rearSlip=this.bank=this.carve=this.brakePressure=0,this.z=t,this.streams.active=void 0,this.streams.update(t,this.raining),this.v=6,this.a=this.drift=this.steer=this.lean=this.slide=this.air=this.vy=this.kick=this.roll=0,this.contact=this.groundHeight(),this.rider.setTranslation({x:B(t),y:this.y+.37,z:t},!0)}crash(t){if(!(this.cooldown||this.finished)){if(this.water=this.mud=0,this.spray.clear(),this.cancelJump(),this.splatter.clearFlight(),this.cause=t,this.penalty+=3,t==="reset"){this.cooldown=.58,this.spawn(ws[this.gate]);return}this.cooldown=uo+.32,this.impact=new Da(this.world,this)}}tick(t){if(this.finished)return;if(this.elapsed+=U,this.probe?.cpu("fluid"),this.streams.update(this.z,this.raining),this.cooldown){this.streams.active?.tick(),this.probe?.cpu("physics"),this.cooldown=Math.max(0,this.cooldown-U),this.impact&&(this.impact.advance(),this.impact.age>=uo&&this.spawn(ws[this.gate]));return}this.probe?.cpu("physics");const{turn:e,power:i}=t,o=this.brakePressure+=I(t.brake-this.brakePressure,-U*7.5,U*4.8),n=this.z,a=this.a,c=zt(n),r=mn(n),d=Et(n),l=Ce(n)*Math.cos(d),h=Lt(n),u=ue(n),f=this.air===0,x=f&&(this.raining||!!this.streams.active),M=x?this.tyre(.71):null,b=x?this.tyre(-.5):null;this.balance+=(I(t.balance??0,-1,1)-this.balance)*(f?8:6)*U;const S=.46+.27*o+.17*this.balance,y=M&&b?M.traction*S+b.traction*(1-S):1,w=M&&b?(M.drag+b.drag)*.5*I(this.v/11,0,1.75):0,A=Math.max(0,Math.abs(a)-c+.16),m=y*(h?.89:u?.79:1)/(1+A*1.2);this.steer+=(e-this.steer)*(e===0?16:10)*U,this.charging&&f&&(this.preload=Math.min(Xo,this.preload+U));const p=fa(n,a),g=(f?G((Math.abs(p)-.05)/.47):0)*G((this.v-3)/8);this.bank+=((f?p:0)-this.bank)*U*9;const k=4*o*(1-o)*.83+.17*o,D=g*k*I(this.steer*Math.sign(p)*2,0,1);this.carve+=(D-this.carve)*U*10;const T=f?o*.061*Math.min(this.v/6,1)+this.charge*.132+.026*this.balance+this.carve*.066+(M?.stream?I((M.depth-(b?.depth??0))*.17,-.012,.012)*G(this.v/9):0)+I((Ce(n+.75)-Ce(n-.75))*this.v**2*.0012,-.026,.041):-.035;this.suspensionSpeed+=((T-this.suspension)*450-this.suspensionSpeed*23)*U,this.suspension=I(this.suspension+this.suspensionSpeed*U,-.065,.2),this.landingForce*=Math.exp(-U*6);const P=l+I((ss(n+.2,a)-ss(n-.2,a))/.4*Math.cos(d)-Math.tan(p)*this.drift/Math.max(3,this.v),-.45,.45),v=-9.81*P/Math.hypot(1,P)+i*4.9*(1-this.v/22)-o*11.5*m*(1+.068*this.balance)-w-.17-.012*this.v**2-A*6-(u?.35:0)-Math.min(1.15,this.slide*.35)-Math.abs(this.drift)*.099;this.v=I(this.v+(f?v:-.08)*U,0,23),this.peak=Math.max(this.v,this.peak);const R=this.v,N=r*R*R*Math.cos(d),C=m*12.4*Math.sqrt(1-.53*o*o)+y*(g*6.7+this.carve*2.8),_=I(this.assist,0,1),W=G(R/3),K=f?R/Math.hypot(1,l):this.launchSpeed,et=K*Math.cos(d+this.yawError),Y=I(n+Math.max(0,et)*U,0,xt),X=(Et(Y)-d)/U,q=(1-y)*o**2*Math.min(R/9,1),O=N-I(N,-C,C),L=this.rearSlip*e<-.006,Z=G((R-5.5)/8),J=G((o-.26)/.56)*G((Math.abs(this.steer)-.08)/.63),mt=(.132+.18*(1-m))*(1+.21*this.balance)*(1-.38*g),At=f&&!h&&!fe(n)&&!L?Math.sign(this.steer)*Z*J*Math.min(.195,mt):0,ee=L?19:!f||h||R<5.5?15:Math.abs(At)>Math.abs(this.rearSlip)?9:6.8;this.rearSlip+=(At-this.rearSlip)*(1-Math.exp(-ee*U)),Math.abs(this.rearSlip)<1e-4&&(this.rearSlip=0);const Dt=this.slipStrength;this.slide+=((f?(Math.abs(O)*.089+A+o**3*Math.abs(this.steer)*.44+q+.67*Dt)*W:0)-this.slide)*8*U;const Bt=_*(1.35-.35*_),Rt=I(15.8/Math.max(R,6),1.04,1.98)*W*(1+.2*k+.29*this.carve)*Math.sqrt(m)*(1+.09*this.balance),le=this.steer*this.rearSlip>0&&!L?1-.21*Dt:1,he=this.steer*Rt*(1-.19*o**3-.48*q)*le,Le=Ct=>n<Ct&&Ct-n<=Me,ns=f?zs.find(Le):void 0,pe=f?fn.find(Le):void 0,Ue=ns??pe,Be=Ue===void 0?0:Z*G(1-(Ue-n)/Me),Qt=_*W*(this.yawError*(5.9+9*Be)+a*(.19+.36*Be)),lt=9.81*Math.sin(p)/Math.max(5,R)*W*(1-.68*_),qe=Math.sign(O),Te=G(this.steer*qe/.6)*G(-this.yawError*qe/.16),me=_*O*.58*(1-.7*Te)/Math.max(5,R),ut=f?he+Bt*X-Qt+lt-me:0;this.yawError=I(this.yawError+(ut-X)*U,-.86,.86),this.drift=K*Math.sin(this.yawError)/Math.max(.57,Math.cos(d));const se=f?G(R/5)*(this.steer*.41+_*N*.016+this.bank*.38+this.carve*Math.sign(p)*.16):this.steer*.15;this.lean+=(I(se,-.7,.7)-this.lean)*8*U,this.roll+=R*U/.37,this.pedals.advance(R,i,o,!f,this.charging),this.z=Y,this.a+=this.drift*U;const _e=this.contact,as=this.groundHeight();this.contact=as;const ve=ns!==void 0&&R>5.8&&this.z>=ns,Oe=pe!==void 0&&R>7&&this.z>=pe,ct=this.releasePending&&f;if(ve||Oe||ct){const Ct=ct?G(this.charge):0,ge=ve?(it(n)-it(n-.9))/.9:Ce(n),cs=ct?(1.65+2.56*Ct)*(ve||Oe||fe(n)?.62:1):0;this.launchSpeed=K,this.vy=I(ge*et+(ve?.76:Oe?.13*R:0)+cs,-2.3,4.75),this.pitch=(ct?.117+.123*Ct:.114)-this.balance*.1,this.air=.008,this.cancelJump(),this.suspensionSpeed=-1.53}if(this.air>0){if(this.flight+=U,this.vy-=9.81*U,this.air+=_e+this.vy*U-as,this.pitch+=(I(this.vy*.04-.32*this.balance,-.43,.43)-this.pitch)*4.8*U,this.air<=0){this.air=0,this.flight=0;const Ct=Math.max(0,(as-_e)/U-this.vy),ge=I(Math.abs(this.pitch+.055)*.88+.12*this.balance,-.095,.45);if(this.landingForce=I(Ct*(1+ge)/7,.07,1),this.suspensionSpeed+=I(Ct*(1+ge)*.65,.4,5.8),this.kick=.17*this.landingForce,this.v=I(this.v+I(-this.vy*.13,0,1)-Ct*(.075+Math.abs(this.lean)*.23+.16*ge),0,23),this.vy=0,Math.abs(this.lean)>.49&&Ct>6.65)return this.crash("landing")}}else this.kick*=.92,this.pitch*=.91;const is=!f&&!this.air,je=Lt(this.z)||fe(this.z)?0:ue(this.z)?1.55:1,Nt=is?this.landingForce:0,Xe=!this.air&&(this.raining||!!this.streams.active),Mt=Xe?this.tyre(.71):null,vt=Xe?this.tyre(-.5):null;this.water=Math.max(Mt?.water??0,vt?.stream?vt.water:0),this.mud=Mt?.mud??0,this.probe?.cpu("particles");const rs=this.yawError+this.rearSlip;this.spray.advance(Mt?.z??this.z,Mt?.a??this.a,this.v,rs,this.mud,Mt?.water??0,this.slide,Nt,!this.raining&&!Mt?.stream&&!vt?.stream?je:0,Mt?.vx,Mt?.vz),vt?.stream&&this.spray.emit(vt.z,vt.a,this.v,rs,vt.mud,vt.water,this.slide+this.slipStrength,Nt*.78,0,vt.vx,vt.vz),this.probe?.cpu("fluid"),Mt?.stream&&Mt.stream.tyre(Mt.x,Mt.z,Mt.yaw,this.v,this.steer*o*.33,Nt),vt?.stream&&vt.stream.tyre(vt.x,vt.z,vt.yaw,this.v,I(this.rearSlip*6,-1,1),Nt),this.streams.active?.tick(),this.probe?.cpu("particles"),this.raining&&this.splatter.advance(this,Mt,vt,Nt),this.probe?.cpu("physics"),this.coating.advance(this.raining,!this.air,this.v,je,this.mud*.72+(vt?.mud??0)*.28,(Mt?.water??0)*.72+(vt?.water??0)*.28,this.slide,Nt);const oe={x:B(this.z)+this.a,y:this.y+.34,z:this.z};this.brush.record(oe.x+.22*this.lean,this.y,this.z,this.elapsed),this.rider.setNextKinematicTranslation(oe),this.world.step();const Ge=this.world.intersectionWithShape(oe,{x:0,y:0,z:0,w:1},this.rider.collider(0).shape,Pt.QueryFilterFlags.EXCLUDE_SENSORS,void 0,void 0,this.rider,Ct=>this.obstacles.has(Ct.handle));if(Ge)return this.crash(this.obstacles.get(Ge.handle));if(Lt(this.z)&&Math.abs(this.a)>1)return this.crash("bridge");if(Math.abs(this.a)>zt(this.z)+.68)return this.crash("edge");this.z>=ws[this.gate+1]&&this.gate++,this.finished=this.z>=xt}}const jt=new Set;class Si{yaw=0;pitch=0;reset(){this.yaw=0,this.pitch=0}update(t,e){const i=(t?.axes[2]??0)+Number(jt.has("KeyL"))-Number(jt.has("KeyJ")),o=(t?.axes[3]??0)+Number(jt.has("KeyK"))-Number(jt.has("KeyI")),n=Math.hypot(i,o),a=I((n-.14)/.86,0,1)**1.3/Math.max(.14,n),c=1-Math.exp(-e*(a?14:8.5));this.yaw+=(1.3*i*a-this.yaw)*c,this.pitch+=(-(o>0?1.09:.64)*o*a-this.pitch)*c}}function Ai(s){const t=-(s?.axes[1]??0),e=I((Math.abs(t)-.15)/.85,0,1);return I(Math.sign(t)*e**1.3+Number(jt.has("KeyE"))-Number(jt.has("KeyQ")),-1,1)}function Ti(s,t){const e=s?.axes[0]??0,i=I((Math.abs(e)-.1)/.9,0,1);return{turn:I(Math.sign(e)*i**(1.65-t*.95)+Number(jt.has("KeyD")||jt.has("ArrowRight"))-Number(jt.has("KeyA")||jt.has("ArrowLeft")),-1,1),power:jt.has("KeyW")||jt.has("ArrowUp")?1:s?.buttons[7]?.value??0,brake:jt.has("KeyS")||jt.has("ArrowDown")?1:s?.buttons[6]?.value??0}}function Pi(s,t,e){const i=s?.vibrationActuator;i?.playEffect&&t>0&&i.playEffect("dual-rumble",{duration:e,weakMagnitude:Math.min(1,t*1.12),strongMagnitude:Math.min(1,t*.65)}).catch(()=>{})}function Di(s,t){let e=-1,i=[];return()=>{const o=Array.from(navigator.getGamepads?.()??[]),n=o[e]??o.find(a=>a?.connected&&a.mapping==="standard")??null;if(e!==(n?.index??-1)&&(e!==-1&&s(null),e=n?.index??-1,i=[],n&&s(n)),n){const a=n.buttons.map(r=>r.pressed),c=["accept","back","","reset","","","","","","pause","","","up","down","left","right"];for(let r=0;r<c.length;r++)a[r]&&!i[r]&&c[r]&&t(c[r]);i[0]&&!a[0]&&t("releaseJump"),i=a}return n}}function Ra(s){const t=s.index.array,e=s.attributes.kind;let i=0,o=0;for(;i<t.length;){const n=e.getX(t[i]);let a=i+3;for(;a<t.length&&e.getX(t[a])===n;)a+=3;n>=1&&n<=3&&a-i>=1024*3&&(o<i&&s.addGroup(o,i-o,0),s.addGroup(i,a-i,n),o=a),i=a}o<t.length&&s.addGroup(o,t.length-o,0)}const Ri=["流畅","标准","高","写实"];function Ea(s,t=!0){return!Number.isInteger(s)||s<0||s>3?1:s===3&&!t?2:s}function Go(s){return s===3?{quality:3,resolution:3,msaa:2,shadow:4096,filtering:2,plants:68,distance:68,grass:68,detail:68,shafts:16,contact:1,reflection:28,rain:2,leaves:2}:{quality:s,resolution:s,msaa:s===2?4:0,shadow:[1024,2048,4096][s],filtering:s,plants:[0,9,19][s],distance:[37,51,61][s],grass:17+s*7,detail:14+s*5,shafts:[8,16,26][s],contact:+(s>0),reflection:[13,24,34][s],rain:s,leaves:s}}function Na(s,t,e,i){return s===3?Math.min(i,1.5,Math.sqrt(3609600/(t*e))):Math.min(i,[.72,1,1.35][s],Math.sqrt([95e4,2073600,35e5][s]/(t*e)))}function Ca(s){const t=new Map,e=s[3],i=(o,n)=>Math.floor(o/2)*1024+Math.floor(n/2);for(let o=0;o<e.length;o+=16){const n=e[o+12],a=e[o+14],c=Math.min(3,Math.ceil(Math.hypot(e[o],e[o+2])*.42));for(let r=-c;r<=c;r++)for(let d=-c;d<=c;d++)if(r*r+d*d<=c*c){const l=i(n+2*r,a+2*d);t.set(l,(t.get(l)??0)+.18)}}return s.slice(0,3).map((o,n)=>{const a=new Float64Array(o.length/16);for(let c=0;c<o.length;c+=16){const r=o[c+12],d=o[c+14],l=r-B(d),h=Math.min(1,Math.abs(Vt(d,l+.35)-Vt(d,l-.35))/.7),u=Math.max(0,1-Math.abs(ce(d,r))/5),f=Math.min(1,t.get(i(r,d))??0),x=n===1?.66+f*.36+u*.25:n===0?.82+.23*u+.14*f:1.05-.53*f;a[c/16]=Math.min(1.1,x*(1-.33*h))}return a})}const En=new V(0,1,0),Tt=(s,t)=>s.clone().addScaledVector(En,t),Fa=[{finish:"sun",rail:new V(.42,.29,.17),chips:.14},{finish:"moss",rail:new V(.19,.24,.12),chips:.23},{finish:"patch",rail:new V(.29,.21,.15),chips:.3}],Qs=new V(.48,.36,.2),po=new V(.29,.155,.085),Ia=new V(.16,.15,.136),mo=[12,45,71,109];function Va(s,t,e,i){const o=Tt(t,.07+i()*.09),n=Tt(t,-6.52),a=Array.from({length:9},(r,d)=>{const l=2*Math.PI*d/9,h=new V(Math.cos(l),0,-Math.sin(l)),u=Tt(o,.043*i()**4-.007).addScaledVector(h,.066);return{n:h,tip:u}});for(let r=0;r<=a.length;r++){const{n:d,tip:l}=a[r%a.length];r<a.length&&s.quad(s.data.length/12);const h=r*2*Math.PI*.07/a.length;s.vertex(n.clone().addScaledVector(d,.074),d,e,h,0,2),s.vertex(l,d,e,h,l.y-n.y,2)}const c=new V(.46,.344,.21);for(let r=0;r<a.length;r++){const d=a[r].tip,l=a[(r+1)%a.length].tip,h=d.clone().sub(o).cross(l.clone().sub(o)).normalize(),u=s.data.length/12;s.idx.push(u,u+1,u+2);for(const f of[o,d,l])s.vertex(f,h,c,f.x,f.z,0)}}function La(s,t,e,i,o,n,a){const c=St(17239*Math.round(t*100)),r=o.finish==="patch"&&(mo.includes(i)||mo.includes(i-1)||c()<.05),d=o.finish==="moss"?1:0,l=new V(a*(o.finish==="patch"?.86:1),d,Number(r)),h=(g,k)=>it(k)+.016+.004*Math.sin(g*4.17),u=h(i,t-e/2),f=h(i+1,t+e/2),x=B(t)+(c()-.5)*.04,M=new V(0,1,(u-f)/e).normalize(),b=!r&&c()<o.chips?c()<.5?-1:1:0,S=.24+c()*.52,y=.16+c()*.22,w=b?[0,S-.18,S,S+.06,S+.16,1]:[0,1],A=new V(.25,.165,.093).multiplyScalar(a);function m(g,k){const D=k.clone().sub(g).cross(En).normalize();s.quad(s.data.length/12);for(const T of[g,k])s.vertex(T,D,A,T.x,T.z,0),s.vertex(Tt(T,-.12),D,A,T.x,T.z,0)}const p=w.map((g,k)=>(k+1<w.length&&s.quad(s.data.length/12),[-1,1].map(D=>{const T=D===b?g===S?y:c()*.09:0,P=D*(n-T-c()*.015),v=new V(x+P,u+(f-u)*g,t+e*(g-.5));return s.vertex(v,M,l,P,-(i+1.01+g*.98),5),v})));for(let g=1;g<p.length;g++)m(p[g-1][0],p[g][0]),m(p[g][1],p[g-1][1]);m(p[0][1],p[0][0]);const z=p[p.length-1];m(z[0],z[1])}function Ua(s,t,e){const i=t-e*1.25,o=t+e*2.25,n=new V(0,1,(it(i)-it(o))/(o-i)).normalize();for(const a of[-1,1]){const c=B(t)+a*.74;s.quad(s.data.length/12);for(const r of[i,o])for(const d of[-.039,.039])s.vertex(new V(c+d,it(r)+.026,r),n,po,d,r,0);for(let r=-1;r<=2;r++){const d=t+e*r;s.box(new V(c,it(d)+.03,d),new V(.03,.014,.03),Ia,0)}}}function Ba(s,t,e,i,o){for(const[n,[a,c]]of os.entries()){if(a>=i||c<e)continue;const r=Fa[n],d=Math.ceil((c-a)/.218),l=(c-a)/d;for(let h=0;h<d;h++){const u=a+l*(h+.5);u<e||u>=i||(La(s,u,l,h,r,o(1.06,1.105),o(.86,1.12)),r.finish==="patch"&&mo.includes(h)&&Ua(t,u,l))}for(const{a:h,b:u,last:f,id:x}of Rn){if(h.z<a||h.z>=c||h.z<e||h.z>=i)continue;const{rail:M,finish:b}=r,S=St(x*3343);for(const y of f?[h,u]:[h]){if(Va(s,y,M,S),b==="moss"){for(const m of[-.205,-.183,-.161]){const p=Qs.clone().multiplyScalar(.68+S()*.38);t.tube(Tt(y,m),Tt(y,m+.02),.079,.077,p,9,0)}const w=Tt(y,-.18);w.z-=.075;const A=Tt(w,-.08-.1*S());A.z-=.035,t.tube(w,A,.015,.008,Qs,5,0)}b==="patch"&&(t.tube(Tt(y,-.135),Tt(y,-.065),.075,.075,po,9,0),t.tube(Tt(y,-.395),Tt(y,-.345),.078,.078,po,9,0))}if(s.tube(h,u,qs,qs,M,10,x),s.tube(Tt(h,-.46),Tt(u,-.46),.055,.055,M),b==="moss"){const y=.08+S()*.11;let w=Tt(h,-.17);for(let A=1;A<=8;A++){const m=A/8,p=Tt(h.clone().lerp(u,m),-.17-y*4*m*(1-m));s.tube(w,p,.018,.018,Qs,6,0),w=p}}if(b==="patch"&&S()>.22){const y=x%2===0;s.tube(Tt(h,y?-.38:-.1),Tt(u,y?-.1:-.38),.036,.03,M)}}}}const{cos:wt,sin:tt,PI:ht}=Math,bt=new V(0,1,0),H=(s,t,e)=>new V(s,t,e),kt=(s,t=1,e=0)=>H(tt(s)*t,e,wt(s)*t),$t=(s,t)=>H(B(s)+t,Vt(s,t),s),_s=H(.32,.238,.151),qa=H(.32,.55,.12);class Os{data=[];idx=[];vertex(t,e,i,o,n,a){this.data.push(t.x,t.y,t.z,e.x,e.y,e.z,i.x,i.y,i.z,o,n,a)}quad(t,e=2){this.idx.push(t,t+1,t+e,t+1,t+e+1,t+e)}tube(t,e,i,o,n,a=7,c=2){const r=e.clone().sub(t),d=r.length();r.normalize();const l=r.clone().cross(Math.abs(r.y)>.9?H(0,0,1):bt).normalize(),h=r.clone().cross(l);for(let u=0;u<=a;u++){const f=u/a*2*ht,x=l.clone().multiplyScalar(wt(f)).addScaledVector(h,tt(f));u<a&&this.quad(this.data.length/12),this.vertex(t.clone().addScaledVector(x,i),x,n,f*i,0,c),this.vertex(e.clone().addScaledVector(x,o),x,n,f*i,d,c)}}box(t,e,i,o=5){const n=[H(e.x/2,0,0),H(0,e.y/2,0),H(0,0,e.z/2)];for(let a=0;a<3;a++)for(const c of[-1,1]){const r=t.clone().addScaledVector(n[a],c),d=n[a].clone().normalize().multiplyScalar(c);this.quad(this.data.length/12);for(const l of[-1,1])for(const h of[-1,1]){const u=r.clone().addScaledVector(n[(a+1)%3],l).addScaledVector(n[(a+2)%3],h);this.vertex(u,d,i,u.x+u.y,u.z,o)}}}rock(t,e,i,o){const n=e>.28?8:5,a=H(e*(.84+o()*.2),e*(.56+o()*.42),e*(.83+o()*.36)),c=o()*6;if(e>.28){for(let M=0;M<28;M++)o();const r=Math.abs(t.x-B(t.z))<zt(t.z)+2.85,d=r?e>.68?27:19:12,l=r?e>.68?15:11:7,h=tt(c*3.73),u=wt(c*5.22),f=.35+.32*wt(c*2.11);a.y*=.92+.24*h,a.z*=1.1+.26*u;const x=(M,b)=>{const S=wt(b),y=M+.095*tt(2*b+c),w=tt(y),A=wt(y),m=tt(b),p=1/Math.max(.75,Math.abs(w),Math.abs(A)),z=1+f*(p-1),g=m*8.1+.9*w+.66*A+c,k=Math.pow(Math.max(0,wt(g)),9),D=.93+.076*tt(3*y+c+b)+.054*wt(5*y+3*b)-.063*k+.024*tt(9*y+b*6),T=S*D*z,P=H(w*T,m,A*T);return P.x+=.14*m*u+.038*S*tt(g),P.z+=.085*m*h,P.y=Math.min(P.y,.72+.14*h+.16*P.x*u+.115*P.z)+.023*S*tt(6*y+b*8),P.x=Math.max(-.85+.09*P.z,Math.min(P.x,.84-.18*P.z+.13*P.y)),P.multiply(a).add(t)};for(let M=0;M<=d;M++)for(let b=0;b<=l;b++){const S=2*ht*M/d+c,y=-1.24+b*(ht/2+1.24)/l,w=x(S,y),A=x(S+.05,y).sub(x(S-.05,y)).cross(x(S,y+.04).sub(x(S,y-.04))).normalize();(b===l||A.lengthSq()<.1)&&A.copy(bt),M<d&&b<l&&this.quad(this.data.length/12,l+1),this.vertex(w,A,i.clone().multiplyScalar(.67+.36*tt(y)),e,c,3)}return}a.y*=.46+.29*tt(c*3)**2,a.z*=.74+.52*wt(c*2)**2;for(let r=0;r<=n;r++){const d=r*2*ht/n+c;for(let l=0;l<4;l++){const h=l*.64-.36,u=kt(d,wt(h),tt(h)),f=u.clone().multiply(a).multiplyScalar(r%n===0?1:.78+o()*.4).add(t);l<3&&r<n&&this.quad(this.data.length/12,4),this.vertex(f,u,i.clone().multiplyScalar(.46+.2*l),e,c,3)}}}mesh(){return Ao(new Float32Array(this.data),this.idx)}}function Ao(s,t){const e=new es,i=new Hn(s,12);for(const[o,n,a]of[["position",3,0],["normal",3,3],["tint",3,6],["uv",2,9],["kind",1,11]])e.setAttribute(o,new Kn(i,n,a));return e.setIndex(Array.isArray(t)?t:new be(t,1)),e}function To(s,t=!1){const e=St(73+s*711),i=new Os,o=s===1,n=s===2,a=s===3,c=a||n?8:11,r=a?t?3:1:n?t?4:2:o?t?9:5:t?13:7,d=a&&t?3:n||a?2:o?t?3:2:t?5:3;for(let l=0;l<c;l++){const h=l*2.4+e()*.4,u=kt(h),f=kt(h+1.57),x=.62+e()*.68,M=e()*1.18+.12,b=.63+e()*.63,S=e()-.5,y=qa.clone().lerp(H(.065,.26,.126),e()).multiplyScalar(.82+e()*.57);a&&y.set(.19+e()*.29,.28+e()*.34,.1+e()*.12);for(let w=0;w<=r;w++){const A=w/r,m=A*(.43+M)-b*A*A*.79,p=A*(1.12-M*.47),z=a?.55:o?.17:(n?.061:.177)*(.017+Math.pow(Math.sin(A**1.41*ht),.7));for(let g=0;g<d;g++){const k=g*2/(d-1)-1,D=a?u.clone().multiplyScalar(.3).addScaledVector(bt,.83):u.clone().multiplyScalar(1.58*A*b-.43-M).addScaledVector(bt,1.12-M*.47).addScaledVector(f,-S+.36*k),T=a?u.clone().multiplyScalar(A).addScaledVector(bt,A*(M-.67)).addScaledVector(f,k*z):u.clone().multiplyScalar(p).addScaledVector(bt,m+z*((S+A*.33)*k-.3*Math.abs(k))).addScaledVector(f,k*z+.16*A*A*S);if(t&&!a&&!n){const P=tt(l*7.3+A*32+k*1.9),v=k*k;T.y+=z*v*(.125*P-.18*A),T.addScaledVector(f,.033*P*z*k),D.addScaledVector(f,.21*k+.07*P*v).addScaledVector(u,-.085*v*wt(l*7.3+A*32+k*1.9))}g<d-1&&w<r&&i.quad(i.data.length/12,d),i.vertex(T.multiplyScalar(x),D.normalize(),y.clone().multiplyScalar(a?1:.31+.69*Math.sqrt(A)),k*.5+.5,A,a?6:o?8:4)}}}return i.mesh()}function _a(){const s=new Os,t=St(3456);for(let e=0;e<7;e++){const i=e*2.4,o=kt(i),n=kt(i+ht*.5),a=o.clone().multiplyScalar(.42+.48*t()).addScaledVector(bt,t()*.63-.22);s.tube(H(0,0,0),a,.009,.002,_s,4,18);for(let c=0;c<7;c++){const r=c%2?1:-1,d=a.clone().multiplyScalar(.21+c*.124),l=o.clone().multiplyScalar(.068+.06*t()).addScaledVector(n,r*(.074+.076*t())).addScaledVector(bt,.08*t()-.05),h=l.clone().cross(bt).normalize(),u=d.clone().addScaledVector(l,.18);s.tube(d,u,.002,.001,_s,3,18);const f=H(.149,.29,.083).lerp(H(.46,.53,.19),t()**2);for(let x=0;x<=4;x++)for(let M=-1;M<=1;M++){const b=x*.25,S=.042*tt(ht*b)**.76,y=u.clone().addScaledVector(l,b).addScaledVector(h,S*M).addScaledVector(bt,.024*tt(ht*b)-.019*b*b-.37*Math.abs(M)*S);x<4&&M<1&&s.quad(s.data.length/12,3),s.vertex(y,bt.clone().addScaledVector(h,M*.41).addScaledVector(o,b*.48-.19).normalize(),f,(M+1)*.5,b,19)}}}return s.mesh()}function Oa(){return To(3,!0)}const ze=[0,1,2,3].map(s=>To(s)),vo=[0,1,2].map(s=>To(s,!0)),Xt=18;function Js(s,t,e){const i=Math.floor(s/Xt)-2,o=Math.floor((s+e)/Xt)+2,n=Math.floor(t/Xt)-2,a=Math.floor((t+e)/Xt);return{low:i,high:o,rear:n,front:a,keeps:c=>c>=i&&c<=o||c>=n&&c<=a}}function ja(s,t){const e=s*Xt,i=e+Xt,o=St(s*3131+719),n=(m,p)=>m+(p-m)*o(),a=()=>o()<.5?-1:1,c=new Ht,r=new Os,d=new Os,l=ze.map(()=>[]),h=[],u=(m,p,z)=>{if(m!==3&&ce(p.z,p.x)<.08)return;const g=o()*6.28,k=n(.82,1.24);if(m===3){const D=Math.abs(p.x-B(p.z)),T=p.y-it(p.z);if(D<3+z*1.85&&T<4+z*1.4&&T>-1-z*1.6)return}l[m].push(new Kt().makeRotationY(g).scale(H(z,z*k,z)).setPosition(p))},f=[-56,-43,-31,-23,-18,-14,-11,-9,-8,-7,-6,-5.5,-5,-4.5,...Array.from({length:65},(m,p)=>(p-32)*.125),4.5,5,5.5,6,7,8,9,11,14,18,23,31,43,56];for(let m=0;m<=108;m++){const p=e+m/6,z=B(p),g=zt(p);for(let k=0;k<f.length;k++){const D=f[k],T=(Vt(p,D+.06)-Vt(p,D-.06))/.12,P=(Vt(p+.06,D+z-B(p+.06))-Vt(p-.06,D+z-B(p-.06)))/.12;k<f.length-1&&m<108&&r.quad(r.data.length/12,f.length);const v=So(p,D);r.vertex($t(p,D),H(-T,1,-P).normalize(),H(Math.abs(D)-g,D,(ue(p)?1:0)-G((.55-ce(p,z+D))/.55)),v.mud,v.depth,1)}}for(const m of zs){let p=function(g,k,D){return H(B(g)+k,it(g,k)+D,g)};for(let g=0;g<20;g++){const k=m-Me+g*.25;if(k<e||k>=i)continue;const D=H(.56,.411,.258).multiplyScalar(.93+.16*Math.sin(g*5.7));for(let T=-4;T<4;T++){r.quad(r.data.length/12);for(const P of[k,k+.237])for(const v of[T*1.14/4,(T+1)*1.14/4]){const R=p(P,v,.042),N=H(-.064*v,1,-(it(P+.035,v)-it(P-.035,v))/.07).normalize();r.vertex(R,N,D,v,P,5)}}for(const T of[-1,1]){const P=T*1.14;if(r.tube(p(k,P,.047),p(k+.25,P,.047),.049,.049,g%4<2?H(1,.31,.063):H(.115,.119,.1),6,12),g===18&&r.tube(p(k,P,.05),p(k,P,.54),.036,.036,H(1,.33,.056),6,12),g===4||g===10||g===16){r.quad(r.data.length/12);for(const v of[0,.15])for(const R of[T*.63,0]){const N=p(k+v+(R===0?.37:0),R,.069);r.vertex(N,bt,H(1,.72,.32),N.x,N.z,12)}}}}}Ba(r,d,e,i,n);function x(m,p,z,g,k,D,T=!1){const P=p.clone().sub(m),v=P.length(),R=P.clone().normalize(),N=R.clone().cross(bt).normalize(),C=N.clone().cross(R),_=(D()-.5)*.34,W=.045+.1*D(),K=D()*6.28,et=k?T?4:7:3,Y=k?T?5:9:5,X=L=>m.clone().addScaledVector(P,L).addScaledVector(N,v*(_*tt(ht*L)+.027*tt(ht*L*3)*wt(K))).addScaledVector(C,v*(-W*tt(ht*L)+.034*tt(ht*L*2)));let q=N.clone();const O=Array.from({length:et+1},(L,Z)=>X(Z/et));for(let L=0;L<=et;L++){const Z=L/et,J=O[L],mt=O[Math.min(et,L+1)].clone().sub(O[Math.max(0,L-1)]).normalize();q.projectOnPlane(mt).normalize();const At=mt.clone().cross(q),ee=z*(.075+.925*(1-Z)**.81)*(L===0?1.32:1);for(let Dt=0;Dt<=Y;Dt++){const Bt=2*ht*Dt/Y,Rt=q.clone().multiplyScalar(wt(Bt)).addScaledVector(At,tt(Bt)),le=tt(3*Bt+K+Z*2.3)+.48*wt(5*Bt-Z*3),he=g.clone().multiplyScalar(.94+.058*le+.08*Rt.y);Rt.y>.28&&he.lerp(H(.16,.255,.081),.38*(Rt.y-.28)),L<et&&Dt<Y&&r.quad(r.data.length/12,Y+1),r.vertex(J.clone().addScaledVector(Rt,ee*(1+.085*le)),Rt,he,Bt*z,Z*v,2)}}if(T){const L=O[2].clone().addScaledVector(N,.23).addScaledVector(R,.22).addScaledVector(bt,.24);r.tube(O[2],L,z*.47,.006,g,5);return}if(k)for(const L of[3,5]){const Z=L===3?-1:1,J=O[L].clone().addScaledVector(P,.22+.14*D()).addScaledVector(N,Z*v*(.16+.21*D())).addScaledVector(bt,.23+.72*D()),mt=z*(L===3?.44:.29);x(O[L],J,mt,g,!0,D,!0),(J.y>it(J.z)+3.85||Math.abs(J.x-B(J.z))>4.8)&&l[3].push(new Kt().makeRotationY(K+L).scale(H(1.18,.84,1.32)).setPosition(J))}}function M(m,p,z){const g=_s.clone().multiplyScalar(n(.71,1.51)),k=n(12,26),D=m.clone().add(kt(o()*6.28,n(.5,3.5),k)),T=m.clone().addScaledVector(bt,-.36),P=m.clone().lerp(D,.078);if(z&&h.push(T.x,T.y,T.z,p*1.16,D.x,D.y,D.z),z){const q=m.z*.753,O=[0,.016,.042,.078,.14,.23,.4,.67,1];for(const[L,Z]of O.entries()){const J=T.clone().lerp(D,Z).add(kt(q,.16*tt(Z*8)));for(let mt=0;mt<=19;mt++){const At=mt*ht*2/19,ee=tt(5*At+q+Z*3),Dt=tt(3*At+Z*4),Bt=Math.exp(-Z*43),Rt=p*(1-.72*Z+.057*ee+.048*Dt+Bt*(.86+.4*ee)),le=kt(At-.14*wt(5*At+q+Z*3),1,.025+Bt*.6).normalize(),he=J.clone().add(kt(At,Rt));mt<19&&L<O.length-1&&r.quad(r.data.length/12,20),r.vertex(he,le,g.clone().multiplyScalar((1+.073*ee)*(1-.43*Bt)),At*p,Z*k,2)}}}else r.tube(T,P,p*1.72,p,g,7),r.tube(P,D,p,p*.28,g,6);if(z)for(let X=0;X<5;X++){const q=m.clone().add(kt(X*1.26,n(1.9,4)*p));q.y=Vt(q.z,q.x-B(q.z))-.1;let O=m.clone().addScaledVector(bt,p*1.91);for(let L=1;L<=4;L++){const Z=L*.25,J=m.clone().lerp(q,Z).add(kt(X*1.26+1.57,p*.27*tt(Z*5)));J.y=Vt(J.z,J.x-B(J.z))+p*(1.91*(1-Z)**3-.22*Z),Math.abs(J.x-B(J.z))<zt(J.z)-.12&&(J.y-=p*.73),r.tube(O,J,p*(.61-.53*(Z-.25)),p*(.61-.53*Z),g,9),O=J}}const v=St(Math.round(m.z*11781+m.x*103));for(let X=0;X<(z?4:2);X++){const q=m.clone().lerp(D,n(.26,.65)),O=kt(o()*6.28,n(1.7,4.8),n(.45,2.9)),L=q.clone().add(O);if(q.y>it(q.z)+3.5||Math.abs(L.x-B(L.z))>3.3){if(z){const Z=(q.y-T.y)/(D.y-T.y);q.copy(T).lerp(D,Z).add(kt(m.z*.753,.16*tt(Z*8)))}x(q,L,Math.min(.207,p*.41),g,z,v)}u(3,L,n(2.8,6))}if(u(3,D,6),!z)return;const R=n(5.9,9.2),N=o()*6.28,C=n(3,7),_=X=>{const q=X/(D.y-T.y);return T.clone().lerp(D,q).add(kt(m.z*.753,.16*tt(q*8)))},W=_(R),K=_(R+1.1),et=kt(N,C*.27);Math.abs(W.x-B(W.z))<4.4&&(et.x=Math.sign(m.x-B(m.z))*Math.abs(et.x));let Y=W;for(let X=1;X<=13;X++){const q=X/13,O=W.clone().lerp(K,q).addScaledVector(et,tt(q*ht));O.y-=tt(q*ht)*1.82,O.add(kt(N+1.57,.31*tt(2*q*ht))),r.tube(Y,O,.019,.019,H(.17,.18,.08),5),Y=O}u(3,m.clone().addScaledVector(bt,4.2),2)}for(const m of wn)m.z>=e&&m.z<i&&M($t(m.z,m.a),m.r,!0);for(let m=0;m<150;m++){const p=n(e,i),z=a()*(zt(p)+(m<22?n(1.2,5.7):m<71?n(5.7,16):n(16,40))),g=n(.25,.87)**2,k=Lt(p)?Math.max(0,6.5-Math.abs(z))*.56:0,D=z+Math.sign(z)*k;ce(p,B(p)+D)>g+.2&&M($t(p,D),g,m<28)}for(const m of Ss){let p=function(g,k,D,T,P,v,R){const N=P>.085,C=N?11:7,_=N?5:3,W=z()*6.283,K=H(.21,.226,.218).lerp(H(.58,.457,.342),z()).multiplyScalar(.66+z()*.81);if(z()<.15&&K.set(.6,.578,.52),!(T<e||T>=i))for(let et=0;et<=_;et++)for(let Y=0;Y<=C;Y++){const X=-.54+et/_*(ht*.5+.54),q=Y/C*ht*2,O=H(wt(q)*wt(X),tt(X),tt(q)*wt(X)),L=O.clone().multiply(H(P,v,R)).multiplyScalar(1+.068*tt(q*3+W)*wt(X));et<_&&Y<C&&g.quad(g.data.length/12,C+1),g.vertex(L.add(H(k,D,T)),O.divide(H(P,v,R)).normalize(),K,-P,W,3)}};if(m.z+3<e||m.z-3>=i)continue;const z=St(m.z*847);for(const g of zo(m))p(r,g.x,g.y,g.z,g.rx,g.ry,g.rz);for(let g=0;g<1950;g++){const k=m.x+(z()-.5)*(g<1500?6.8:15),D=Ve(m,k),T=D.center+(z()*2-1)*(D.width+.24),P=k-B(T),v=.017+z()**1.62*.057;p(d,k,Vt(T,P)-v*.1,T,v,v*(.32+.34*z()),v*(.56+.66*z()))}}for(const m of xn)m.z>=e&&m.z<i&&r.rock($t(m.z,m.a),m.r,H(.47,.42,.34),o);const b=St(98317+s*727),S=(m,p)=>m+(p-m)*b();function y(m,p,z,g,k){for(let D=0;D<z;D++){const T=b()*ht*2,P=g*b()**1.52,v=m+P*tt(T),R=p+.58*P*wt(T);if(fe(v)||Lt(v)||Math.abs(R)<.24)continue;const N=k*(.18+.82*b()**2)*(1-.42*P/g),C=$t(v,R);C.y-=N*.068,d.rock(C,N,H(.47,.425,.37).multiplyScalar(S(.69,1.19)),b)}}for(let m=0;m<88;m++){const p=S(e,i),z=b()<.5?-1:1,g=S(.38,1.5),k=S(.02,6.9),D=z*(zt(p)+k+g*.93);if(ce(p,B(p)+D)<g+.15)continue;const T=$t(p,D);T.y-=g*.22;const P=H(.46,.435,.4).lerp(H(.46,.343,.237),.45+.43*tt(p*.088)).multiplyScalar(S(.78,1.25));if(r.rock(T,g,P,b),k<5&&h.push(T.x,T.y,T.z,g*1.09,T.x,T.y+g*.92,T.z),k<1.85&&b()<.75){const v=z*(zt(p)+.12+k*.57);if(y(p,v,8+Math.floor(b()*17),.6+g,.08+.093*g),g>.79){const R=$t(p+.52*g,z*(zt(p)+k+.36*g));R.y-=.14*g,r.rock(R,g*.48,P,b)}}}const w=ue(e+Xt*.5),A=Math.floor(S(w?16:3,w?29:9));for(let m=0;m<A;m++){const p=S(e,i),g=(b()<.5?-1:1)*(zt(p)-S(-.16,w?1.21:.73));y(p,g,Math.floor(S(6,23)),S(.42,1.76),S(.043,w?.143:.087))}for(let m=0;m<(w?75:18);m++)y(S(e,i),S(-1.25,1.25),1,.16,.048);for(const[m,p,z,g,k]of[[0,89,.32,3.5,1.44],[1,130,1,8.5,2.23],[1,73,.12,2,.9],[2,324,-.16,1.97,.46],[0,106,2,13,1.35],[2,202,-.39,1,.185]])for(let D=0;D<p;D++){const T=n(e,i),P=a()*(zt(T)+n(z,g)),v=$t(T,P);v.y-=.032,u(m,v,Math.min(k*n(.36,1.24),Math.max(.17,Math.abs(P)-.64)))}for(let m=0;m<6;m++){const p=n(e,i);if(Lt(p)||fe(p)||zt(p)>2.1)continue;const z=a()*(zt(p)+n(.09,.35));u(m%2,$t(p,z),n(1.05,1.48))}for(let m=0;m<380;m++){const p=n(e,i);if(Lt(p)||fe(p))continue;const z=$t(p,a()*(zt(p)+n(-1.39,.3))),g=n(0,6.28),k=n(.023,.17),D=H(.71,.46,.18).multiplyScalar(n(.58,1.16));if(!(ce(p,z.x)<-.07)){z.y+=.016;for(let T=0;T<=4;T++)for(let P=-1;P<=1;P++){const v=T/4,R=k*.21*tt(v*ht),N=z.clone().add(kt(g,k*(v-.5))).add(kt(g+ht/2,P*R));N.y=Vt(N.z,N.x-B(N.z))+.012+k*(.05*Math.abs(P)+.064*tt(ht*v)),T<4&&P<1&&d.quad(d.data.length/12,3),d.vertex(N,kt(g+ht/2,-P*.25,1),D,P*.5+.5,v,4)}}}for(const m of[...ws.slice(1),xt])if(e<=m&&m<i){const p=m===xt,z=p?2.15:1.15,g=zt(m)+.25;for(const k of[-1,1]){const D=$t(m,k*g);r.tube(D,D.clone().addScaledVector(bt,z),.035,.035,_s),r.box(D.clone().addScaledVector(bt,z-.17),H(.11,.36,.11),H(.99,.29,.036),12)}if(p)for(let k=0;k<24;k++)for(let D=0;D<2;D++)r.box(H(B(m)-g+(k+.5)*g/12,it(m)+2.12+D*g/12,m),H(g/12,g/12,.06),H(1,1,1).multiplyScalar((k+D)%2?.096:.95),12)}return c.userData.sight=new Float32Array(h),c.add(new Ut(r.mesh(),t),new Ut(d.mesh(),t)),l.forEach((m,p)=>{const z=new Se(ze[p],t,m.length);m.forEach((g,k)=>z.setMatrixAt(k,g)),c.add(z)}),c}function Xa(s){for(const t of s.children)t instanceof Se?t.dispose():t instanceof Ut&&t.geometry.dispose();s.removeFromParent()}function Zo(s){return new gs(s,s,{format:an,depthTexture:new oo(s,s)})}const ks=new We(49,63),Ga=ks.clone().multiplyScalar(4/3);function Wo(s,t,e,i=ks,o=10){const n=e.set(B(s+o),Ae(s+o),s+o),a=i.x/t,c=i.y/t;return n.x=Math.round((n.x-.6704545*n.y)/a)*a+.6704545*n.y,n.z=Math.round((n.z-.772727*n.y)/c)*c+.772727*n.y,n}function Za(s,t,e,i){const o=s+(i?4:14),n=Ae(o)-t.y;return e.set(B(o)-t.x-.6704545*n,o-t.z-.772727*n)}class Wa{matrices;mesh;count=0;constructor(t,e){const i=t.instanceMatrix.count;this.matrices=new Float32Array(i*16),this.mesh=new Se(t.geometry,e,i),this.mesh.instanceMatrix.setUsage(re),this.mesh.frustumCulled=!1}capture(t){this.mesh.geometry=t.geometry,this.count=t.count,this.matrices.set(t.instanceMatrix.array.subarray(0,this.count*16))}slice(t,e){const i=Math.floor(t*this.count/e),o=Math.floor((t+1)*this.count/e);if(this.mesh.count=o-i,this.mesh.visible=o>i,!this.mesh.visible)return;const n=this.mesh.instanceMatrix;n.array.set(this.matrices.subarray(i*16,o*16)),n.clearUpdateRanges(),n.addUpdateRange(0,this.mesh.count*16),n.needsUpdate=!0}}class Ya{constructor(t,e=[]){this.depth=t,this.plantDepth=e}scene=new ys;origin=new V;eye=new V;plants=[];ground=[];index=0;steps=0;get active(){return this.index<this.steps}get first(){return this.index===0}uses(t){const e=t.children[0];return this.ground.some(i=>i.geometry===e.geometry)}cancel(){this.index=this.steps=0,this.scene.clear(),this.ground.length=0}start(t,e,i,o=!1){this.cancel(),this.steps=i,this.eye.copy(e);let n=0;for(const a of t.values())if(a.visible)for(let c=0;c<a.children.length;c++){const r=a.children[c];if(!(!r.visible||!(r instanceof Ut)))if(r instanceof Se){if(!r.count)continue;let d=this.plants[n];(!d||d.matrices.length<r.count*16)&&(d?.mesh.dispose(),d=this.plants[n]=new Wa(r,this.depth)),d.capture(r),d.mesh.material=o&&this.plantDepth[c-2]||this.depth,this.scene.add(d.mesh),n++}else{const d=new Ut(r.geometry,this.depth);d.frustumCulled=!1,this.ground.push(d),this.scene.add(d)}}}prepare(){for(let t=0;t<this.plants.length;t++){const e=this.plants[t];e.mesh.parent&&e.slice((this.index+3*t)%this.steps,this.steps)}for(let t=0;t<this.ground.length;t++)this.ground[t].visible=t%this.steps===this.index}advance(){return this.index++,this.active?!1:(this.cancel(),!0)}}function Ha(s,t,e,i,o){const n=s.planes,a=e.elements;for(let r=0;r<4;r++){const d=r>>1,l=d?i.y:i.x,h=r%2?-1:1,u=n[r].normal.set(l*a[2]+h*a[d],l*a[5]+h*a[d+3],l*a[8]+h*a[d+6]).normalize();n[r].constant=-u.dot(t)}const c=n[4].normal.set(a[2],a[5],a[8]);n[4].constant=-c.dot(t)-.06,n[5].normal.copy(c).negate(),n[5].constant=c.dot(t)+o}function Ka(s,t,e,i){const{min:o,max:n}=s;return i.min.set(Math.floor(e*(.5+(o.x-t.x-.6704545*(n.y-t.y))/49))-2,Math.floor(e*(.5+(o.z-t.z-.772727*(n.y-t.y))/63))-2),i.max.set(Math.ceil(e*(.5+(n.x-t.x-.6704545*(o.y-t.y))/49))+2,Math.ceil(e*(.5+(n.z-t.z-.772727*(o.y-t.y))/63))+2),i}class Qa{previous=new Vo;current=new Vo;bounds=new Vs;part=new Vs;collect=t=>{t instanceof Ut&&(t.geometry.boundingBox||t.geometry.computeBoundingBox(),this.bounds.union(this.part.copy(t.geometry.boundingBox).applyMatrix4(t.matrixWorld)))};reset(){this.previous.makeEmpty()}update(t,e,i,o){t.updateMatrixWorld(!0),this.bounds.makeEmpty(),t.traverseVisible(this.collect);const n=Ka(this.bounds.expandByScalar(.5),e,i,this.current),{min:a,max:c}=n;if(n.isEmpty()||!Number.isFinite(a.x+a.y+c.x+c.y))return this.reset(),!1;const r=this.previous,d=!r.isEmpty();r.union(n);const l=Math.max(0,r.min.x),h=Math.max(0,r.min.y);return o.set(l,h,Math.min(i,r.max.x)-l,Math.min(i,r.max.y)-h),this.previous.copy(n),d&&o.z>0&&o.w>0}}function Yo(s,t,e,i,o=ks){const n=s.planes;n[0].setComponents(1,-.6704545,0,o.x*(.5-i.x/e)),n[1].setComponents(-1,.6704545,0,o.x*((i.x+i.z)/e-.5)),n[2].setComponents(0,-.772727,1,o.y*(.5-i.y/e)),n[3].setComponents(0,.772727,-1,o.y*((i.y+i.w)/e-.5)),n[4].setComponents(0,1,0,32.5),n[5].setComponents(0,-1,0,32.5);for(const a of n)a.normalize().translate(t)}const Ja=ze.map((s,t)=>{let e=0;for(const i of[s,vo[t]]){if(!i)continue;const o=i.attributes.position;for(let n=0;n<o.count;n++)e=Math.max(e,Math.hypot(o.getX(n),o.getY(n),o.getZ(n)))}return e}),go=new WeakMap,Ho=.18;function $a(s,t){const e=s===3,i=(Ja[s]+(e?.15:0))*t,o=1.52*1.38*Math.min(2.8,i)*(e?.039:s===1?.085:.071);return i+o+(e?0:.58)+.001}function ti(s){const t=ze[3].attributes.position,e=s.elements,i=e[1]+.222*e[2],o=e[5]+.222*e[6],n=e[9]+.222*e[10],a=e[13]+.222*e[14];for(let c=0;c<t.count;c++)if(a+i*t.getX(c)+o*t.getY(c)+n*t.getZ(c)<=12.68)return!0;return!1}class ei{source;bounds;indices;last;casters;lastCast=!1;roots=new Qn;constructor(t,e){const i=new Kt,o=new V;this.source=new Float32Array(t.instanceMatrix.array),this.indices=new Int32Array(t.count),this.bounds=new Float32Array(t.count*4),e===3&&(this.casters=new Uint8Array(t.count));for(let n=0;n<t.count;n++)t.getMatrixAt(n,i),this.casters&&(this.casters[n]=Number(ti(i))),o.setFromMatrixPosition(i).toArray(this.bounds,4*n),this.roots.expandByPoint(o),this.bounds[n*4+3]=$a(e,i.getMaxScaleOnAxis())+Ho,this.indices[n]=n;t.instanceMatrix.setUsage(re),t.computeBoundingSphere()}reusable(t){if(!this.last)return!1;const{center:e,radius:i}=this.roots;for(let o=0;o<6;o++){const n=t.planes[o],a=this.last.planes[o];if(n.distanceToPoint(e)-a.distanceToPoint(e)+i*n.normal.distanceTo(a.normal)>Ho)return!1}return!0}select(t,e,i){if(i===this.lastCast&&this.reusable(e))return t.count;this.lastCast=i;const o=i?this.casters:void 0;this.last??=new rn,this.last.copy(e);let n=0,a=!1;const c=t.instanceMatrix.array,r=this.bounds;t:for(let d=0;d<this.indices.length;d++){if(o&&!o[d])continue;const l=r[4*d],h=r[4*d+1],u=r[4*d+2],f=r[4*d+3];for(let x=0;x<6;x++){const M=e.planes[x],b=M.normal;if(b.x*l+b.y*h+b.z*u+M.constant<-f)continue t}if(this.indices[n]!==d){this.indices[n]=d;for(let x=0;x<16;x++)c[n*16+x]=this.source[d*16+x];a=!0}n++}return a&&(t.instanceMatrix.needsUpdate=!0),t.count=n,n}}function ts(s){return go.get(s)?.source??s.instanceMatrix.array}function $s(s,t,e=!1){let i=0;for(const o of s.values())if(o.visible)for(let n=2;n<o.children.length;n++){const a=o.children[n];if(!a.visible)continue;let c=go.get(a);c||(c=new ei(a,n-2),go.set(a,c)),i+=c.select(a,t,e)}return i}function si(s){const t=Oa(),e=new Se(_a(),s,112);e.instanceMatrix.setUsage(re),e.frustumCulled=!1;const i=new Kt,o=new V,n=new Map;function a(d){const l=n.get(d);if(l){for(let h=0;h<3;h++){const u=d.children[h+2];u.dispose(),u.parent=null,d.children[h+2]=l[h],l[h].parent=d}d.children[5].geometry=ze[3],n.delete(d)}}function c(d,l){if(n.has(d))return;const h=d.children.slice(2,5);n.set(d,h);const u=l??Ca(d.children.slice(2).map(ts));for(let f=0;f<3;f++){const x=h[f],M=ts(x),b=new Se(x.geometry,x.material,M.length/16);b.frustumCulled=!1;for(let S=0;S<M.length;S+=16){i.fromArray(M,S);const y=u[f][S/16];i.scale(o.set(y,y,y)),b.setMatrixAt(S/16,i)}x.parent=null,d.children[f+2]=b,b.parent=d}}function r(d,l){let h=0;for(const u of d.values()){if(!u.visible)continue;c(u);const f=u.children[5],x=ts(f);for(let M=0;M<x.length;M+=16)o.fromArray(x,M+12),!(o.distanceToSquared(l)>=225||h===e.instanceMatrix.count)&&(i.fromArray(x,M),e.setMatrixAt(h++,i));f.geometry=t}e.count=h,e.instanceMatrix.needsUpdate=!0}return{twigs:e,plant:c,update:r,restore:a,dispose(){for(const d of n.keys())a(d);e.removeFromParent(),e.dispose(),e.geometry.dispose(),t.dispose()}}}function oi(){const t=new Uint8Array(25600),e=new Float32Array(6400),i=new cn(t,80,80,Jn);i.minFilter=i.magFilter=ln;const o=new V,n=9,a=new Float32Array(80+2*n);function c(r,d){o.set(Math.floor(d.x)-40,Math.floor(d.y),Math.floor(d.z)-40);for(let l=0;l<a.length;l++)a[l]=it(o.z+l-n+.5);e.fill(0);for(const l of r.values()){const h=l.children[5],u=ts(h);for(let f=0;f<u.length;f+=16){const x=u[f+12]-o.x-.5,M=u[f+14]-o.z-.5,b=Math.round(M)+n;if(b<0||b>=a.length)continue;const S=u[f+13]-a[b];if(S<1)continue;const y=Math.hypot(u[f],u[f+1],u[f+2]),w=Math.min(n,1+.76*y+.12*S),A=1/(w*w),m=Math.min(.9,y*y*A*.62);for(let p=Math.max(0,Math.ceil(M-w));p<=Math.min(79,M+w);p++)for(let z=Math.max(0,Math.ceil(x-w));z<=Math.min(79,x+w);z++){const g=Math.max(0,1-((x-z)**2+(M-p)**2)*A);e[p*80+z]+=m*g*g}}}for(let l=0;l<80;l++){const h=o.z+l+.5,u=a[l+n],f=B(h);for(let x=0;x<80;x++){const M=l*80+x,b=Math.exp(-e[M]*.88),S=Math.exp(-Math.abs(o.x+x+.5-f)*.33);t[M*4]=255*b,t[M*4+1]=255*(1-b)*(.92-.52*S),t[M*4+2]=255*S,t[M*4+3]=Math.max(0,Math.min(255,128+4*(u-o.y)))}}i.needsUpdate=!0}return{tex:i,origin:o,bake:c}}class Ko{scale=1;slow=0;fast=0;last=0;sample(t){const e=t-this.last;if(this.last=t,e<=0||e>130)return this.fast=this.slow=0,!1;this.slow=e>17.8?this.slow+1:Math.max(0,this.slow-.45),this.fast=e<14.4?this.fast+1:Math.max(0,this.fast-3);const i=this.slow>=14?-.05:this.fast>=180?.05:0;if(!i)return!1;this.fast=this.slow=0;const o=Math.max(.8,Math.min(1,Math.round((this.scale+i)*20)/20));return o===this.scale?!1:(this.scale=o,!0)}}const Ie=`
uniform vec3 eye,offset,shadowOrigin;
uniform vec2 shadowSpan,shadowOffset;
uniform mat3 basis,steer,fork;
uniform vec3 patchPoint;
uniform vec2 lens;
#ifdef POST_RAIN
const float rain=POST_RAIN;
#else
uniform float rain;
#endif
uniform float clockTime,brakePull;
uniform float spin,farZ,crashTime,focusDepth,fade,thump,quality,shadowStep;
uniform float brokenRail;
#ifdef REAL
uniform sampler2D irradiance,dynamicMap;
uniform vec3 probeOrigin,dynamicOrigin;
uniform bool dynamicPass;
vec4 environmentAt(vec3 p){
 vec4 env=texture2D(irradiance,(p.xz-probeOrigin.xz)/80.);
 env.a=probeOrigin.y+(env.a*255.-128.)*.25;
 return env;
}
vec3 movingUV(vec3 pos){vec3 p=pos-dynamicOrigin;return vec3((p.x-.6704545*p.y)/11.,(p.z-.772727*p.y)/11.,-p.y/20.)+.5;}
#endif
uniform float filtering,contactEnabled;
uniform int shaftSamples,reflectionSteps;
uniform sampler2D mud,fern,bough,sm;
const vec3 sun=normalize(vec3(.59,.88,.68));
vec3 shadow(vec3 pos){vec3 p=pos-shadowOrigin;return vec3((p.xz-vec2(.6704545,.772727)*p.y)/shadowSpan,-p.y/65.)+.5;}
// Distance to the continuously moving window in light-space metres. Leave
// the outer guard band for the next snapped cache, including the PCF kernel.
float forestWeight(vec2 uv){
  vec2 delta=abs((uv-.5)*shadowSpan-shadowOffset);
  vec2 rim=smoothstep(vec2(17.,24.),vec2(23.,31.),delta);
  return (1.-rim.x)*(1.-rim.y);
}
float rand(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711056,.00583715))));}
float lightAt(vec3 sc){
  if(max(abs(sc.x-.5),abs(sc.y-.5))>.499)return .53;
  return step(sc.z,texture2D(sm,sc.xy).r);
}
float forestLight(vec3 sc){
  float l=lightAt(sc);
  return quality>2.5?mix(.53,l,forestWeight(sc.xy)):l;
}
`,Po=`
varying vec2 tc;
varying vec3 wp,n0,col,modelPos;
varying vec3 beadAxis;
varying vec4 kit;
#ifdef FIXED_KIND
const int k=FIXED_KIND;
#else
flat varying int k;
#endif
`,Nn=`
uniform float brushTime;
uniform vec4 brushPath[${Bs}];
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
    for(int i=0;i<${Bs};i++){
      vec4 end=brushPath[i];
      vec3 span=end.xyz-start.xyz;
      float t=clamp(dot(wp.xz-start.xz,span.xz)/max(.00001,dot(span.xz,span.xz)),0.,1.);
      vec4 contact=mix(start,end,t);
      float above=wp.y-contact.y;
      float band=smoothstep(-.12,.15,above)*(1.-smoothstep(1.18,1.66,above));
      vec2 away=wp.xz-contact.xz;
      float age=max(0.,brushTime-contact.w);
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
`,Cs=Ie+Po+`
attribute vec3 tint;attribute float kind;attribute vec4 garment;
#ifdef BATCHED_PARTS
attribute vec3 partPosition,partNormal;
#endif
uniform mat4 cranks[7];
uniform vec2 kneeFlex;
#if defined(USE_INSTANCING) && !defined(CAST)
${Nn}
#endif
void main(){
  wp=position;n0=normal;tc=uv;col=tint;
  #if defined(CAST) && defined(USE_INSTANCING) && !defined(REAL) && !defined(FIXED_KIND)
  k=int(kind+.5);
  #elif !defined(FIXED_KIND)
  #ifdef BATCHED_PARTS
  modelPos=partPosition;beadAxis=partNormal;
  #else
  modelPos=position;beadAxis=normal;
  #endif
  k=int(kind+.5);
  #endif
  #ifdef REAL
  // Millimetre-scale shoulder erosion; physical track, bridges and jumps stay unchanged.
  if(k==1 && tc.y<.0001 && col.z>=0.){
    float shoulder=smoothstep(-.95,-.07,col.r);
    wp.y+=shoulder*.014*sin(wp.x*12.+wp.z*3.)*sin(wp.z*19.);
    wp.y-=.006*exp(-58.*pow(abs(abs(col.g)-.24),2.));
  }
  #endif
  #ifndef FIXED_KIND
  // Retire only the fractured upper rail in both the colour and shadow passes.
  if(k>=100){if(k==int(brokenRail)){gl_Position=vec4(2.,2.,2.,1.);return;} k=2;}
  kit=(k==9||k==16||k==15||k>=21)?garment:vec4(0.);
  #endif
  #ifdef USE_INSTANCING
    #ifdef REAL
    vec3 anchor=instanceMatrix[3].xyz;
    float d=distance(eye,anchor);
    if(k==18||k==19){
      // Keep the stem attached while individual laminae unfold near the eye.
      float lod=1.-smoothstep(10.,15.,d);
      if(k==19)wp.y+=.011*(1.-smoothstep(3.,5.,d))*sin(tc.y*3.14159);
      wp*=lod;
    }
    if(k==6){
      // Cached shadows and visible crowns must agree at every camera distance.
      wp.y+=.145*sin(tc.y*3.14159)-.075*abs(tc.x-.5);
      n0.xz+=wp.xz*(tc.y-.5);
    }
    #endif
    wp=(instanceMatrix*vec4(wp,1.)).xyz;n0=mat3(instanceMatrix)*n0;
    #ifndef CAST
      #if defined(REAL) && !defined(FIXED_KIND)
      if(k==18||k==19){
        wp.xz+=vec2(.043,.019)*length(wp-anchor)*sin(dot(anchor.xz,vec2(.65,.39))-clockTime*2.14);
        if(k==19){wp.y+=tc.y*.025*sin(dot(wp.xz,vec2(2.14,-1.7))+clockTime*3.9);k=4;}
        else k=2;
      }else
      #endif
      foliage(instanceMatrix[3].xyz);
    #endif
  #endif
  #if defined(REAL) && !defined(CAST) && !defined(USE_INSTANCING)
    if(k==2){
      float h=smoothstep(2.,17.,wp.y-environmentAt(wp).a);
      float wave=sin(dot(wp.xz,vec2(.12,.07))-clockTime*1.28);
      wp.xz+=h*h*(1.+rain*.53)*vec2(.116,.058)*wave;
    }
  #endif
  #if !defined(FIXED_KIND) && !(defined(CAST) && defined(USE_INSTANCING) && !defined(REAL))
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
  #endif
  #ifdef CAST
    gl_Position=vec4(shadow(wp)*2.-1.,1.);
    #ifdef REAL
      if(dynamicPass)gl_Position=vec4(movingUV(wp)*2.-1.,1.);
    #endif
  #else
    vec3 p=basis*(wp-eye);gl_Position=vec4(p.xy/lens,((farZ+.06)*p.z-.12*farZ)/(farZ-.06),p.z);
  #endif
}
`,Cn=`
float leaf(){
 float f=1.;
 #ifdef REAL
 if(k==6)f=texture2D(bough,tc,-.25).r;
 if(k==8)f=texture2D(fern,tc,-.21).r;
 if(k==6||k==8){
   float edge=max(.04,fwidth(f)*.5);
   float cover=smoothstep(.29-edge,.29+edge,f);
   if(cover<.2)discard;
   f=mix(.39,f,cover);
 }
 #else
 if(k==6)f=texture2D(bough,tc,-.72).r;if(k==8)f=texture2D(fern,tc,-.62).r;if(f<.32)discard;
 #endif
 return f;
}
`,Qo=Ie+Po+Cn+`
void main(){
  vec3 p=wp;float level=p.y+.224*p.z;
  // |gap| <= 1.54. Only the transition band needs the trigonometric canopy test.
  float height=level-.002*p.z;
  if(height>12.66)discard;
  if(height>2.64){
    vec2 q=p.xz-vec2(.571,.659)*level;
    float gap=sin(q.y*.412+q.x*.25)+.34*cos(q.y*1.14-q.x*.64)+.2*sin(q.x*1.95+q.y*2.3);
    if(level>7.65-gap*2.6+sin(p.z*2.3)+.002*p.z)discard;
  }
  float f=leaf();gl_FragColor=vec4(f);
}`,Fn=`
// A staggered pair of impact fields avoids synchronised, repeating rings on the water.
vec2 ripple(vec2 p){
 vec2 cell=floor(p);
 float seed=rand(cell);
 vec2 q=fract(p)-.5+vec2(seed-.5,rand(cell.yx+2.1)-.5)*.26;
 float age=fract(clockTime*(1.75+.54*seed)+seed*7.);
 float r=length(q),d=r-.39*age;
 return q/max(.02,r)*sin(85.*d)*exp(-410.*d*d)*(1.-age)*smoothstep(0.,.13,age);
}
`,Jo=Ie+Po+Cn+Fn+`
uniform sampler2D soil,soilN,bark,barkN,stone,stoneN,boards,duff;
float hash(vec2 p){return texture2D(mud,p).a;}
float sat(float x){return clamp(x,0.,1.);}
uniform vec3 coating;
uniform sampler2D suitMud;
#ifdef REAL
uniform sampler2D soilHeight;
#endif
#ifdef REAL
// GGX with Smith masking. Keep subpixel normal detail out of the specular lobe.
vec3 surfaceBRDF(vec3 base,vec3 n,vec3 v,float r,float metal,float transmission){
 vec3 h=normalize(sun+v);
 float nl=max(0.,dot(n,sun)),nv=max(.03,dot(n,v)),nh=max(0.,dot(n,h));
 vec3 dx=dFdx(n),dy=dFdy(n);
 float a=clamp(r*r+min(.19,.15*(dot(dx,dx)+dot(dy,dy))),.055,1.);
 float a2=a*a,den=nh*nh*(a2-1.)+1.;
 float D=a2/max(.00001,3.141593*den*den);
 float vis=.5/max(.001,nl*sqrt(nv*nv*(1.-a2)+a2)+nv*sqrt(nl*nl*(1.-a2)+a2));
 vec3 f0=mix(vec3(.034),base,metal);
 vec3 F=f0+(1.-f0)*pow(clamp(1.-dot(v,h),0.,1.),5.);
 vec3 diffuse=base*(1.-metal)*(1.-F)*(nl+transmission);
 return diffuse+min(vec3(2.1),F*D*vis*nl*2.6);
}
#endif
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
 #ifndef SOLID
 if(focusDepth>0. && (k==4||k==6||k==8)){
   vec3 rel=basis*(wp-eye);
   if(rel.z<focusDepth-.15 && (rel.z<.75 || length(rel.xy*vec2(.8,1.))<1.12))discard;
 }
 float alpha=leaf();
 #else
 float alpha=1.;
 #endif
 vec3 V=normalize(eye-wp);vec3 N=normalize(n0),c=col;
 float shine=.014,gloss=27.,trans=0.,ao=1.,water=0.,slurry=0.,glint=0.;
 vec2 p=wp.xz;
 #ifndef COCKPIT
 vec4 f=texture(mud,p*.28);vec4 m=texture(mud,p*.827+vec2(.14,.3));
 if(k==1){
   float dist=col.r+.48*(f.a-.5)+.21*(m.r-.5)+.32*(hash(p*.12)-.5);
   float edge=smoothstep(-.32,.22,dist);float track=abs(col.y+.12*sin(wp.z*1.3)+.08*(f.a-.5));
   float rut=exp(-48.*pow(abs(track-.22),2.));
   float wet=smoothstep(.42,.88,f.a*.57+hash(p*.12)*.43+rut*.18+.1*(m.r-.5));
   c=mix(vec3(.431,.29,.19),vec3(.235,.165,.115),wet*.87+.23*edge);
   c=mix(c,vec3(.22,.245,.114)*(.64+f.a*.65),edge*smoothstep(.23,.64,m.a*.27+f.a*.36+hash(.074*p)*.37));
   c=mix(c,vec3(.34,.29,.246),max(0.,col.z)*.47);c*=.39+.58*m.r+.41*f.r+.23*hash(.095*p);c+=.032*rut;
   vec2 uvSoil=p*.343+vec2(.084,-.137);
   #ifdef REAL
   vec2 uv2=mat2(.68,.73,-.73,.68)*p*.116;
   float height=texture(soilHeight,uvSoil).r-.5;
   uvSoil+=.010*height*V.xz/max(.42,V.y)*(1.-smoothstep(2.,6.,distance(wp,eye)));
   #endif
   vec3 dirt=texture(soil,uvSoil).rgb;
   #ifdef REAL
   dirt=mix(dirt,texture(soil,uv2).rgb,.19+.21*hash(.18*p))*(1.+.24*height-.09*rut);
   #endif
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
   #ifdef REAL
   float crevice=smoothstep(.15,.68,abs(grooves.y)+abs(grooves.x));
   c*=1.-.16*crevice+.14*(hash(tc*.96)-.5);
   moss=sat(moss+.48*max(0.,-dot(N,sun))*(1.-smoothstep(.2,2.,tc.y)));
   #endif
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
   // Deck UVs follow the individual boards. Positive V retains the ramp material.
   vec2 woodUV=tc*vec2(.35,.33);
   float board=floor(-tc.y),t=fract(-tc.y);
   if(tc.y<0.){
     // Pick one of the 13 strips in the local timber texture, avoiding baked seams.
     woodUV=vec2(tc.x*.35+rand(vec2(board,13.)),(mod(board*5.,13.)+.43-.86*t)/13.);
   }
   vec3 timber=texture(boards,woodUV).rgb;
   if(tc.y<0.){
     float damp=col.g,repair=col.b;
     float x=abs(tc.x),side=sign(tc.x);
     float edge=smoothstep(.4,1.,x+.22*(m.a-.5));
     float wear=1.-smoothstep(.12,.61,abs(tc.x+.09*sin(wp.z*.89))+.23*(m.r-.5));
     c=mix(timber*1.17,vec3(.54,.39,.26),.22)*col.r;
     c=mix(c,vec3(dot(c,vec3(.30,.53,.17)))*vec3(1.02,1.,.92),.22+.39*damp);
     c*=1.+.1*wear-.19*edge-.18*damp;
     c=mix(c,timber*vec3(1.49,1.38,1.16),repair*.84);
     float moss=smoothstep(.39,.72,.38*m.a+.32*f.r+.42*edge-.22*wear);
     c=mix(c,vec3(.21,.29,.103)*(.59+.85*m.r),moss*(.09+.79*damp));
     // Feather the checks, nail heads and recessed seams as they recede.
     float px=max(.001,fwidth(tc.y)*.21);
     float seed=rand(vec2(board,side*19.));
     float crack=abs(t-(.2+.56*seed+.036*sin(tc.x*23.+board)+.042*(m.b-.5)))*.21;
     float split=smoothstep(.45,.94,seed)*smoothstep(.25,.98,x)*(1.-repair);
     c*=1.-.88*split*(1.-smoothstep(.002,.009+px,crack))*(1.-smoothstep(.006,.025,px));
     vec2 d=vec2(x-.838+.022*(seed-.5),(t-.45-.11*seed)*.21);
     float rust=1.-smoothstep(.012,.054,length(d*vec2(.76,1.2)));
     c=mix(c,vec3(.24,.108,.048),rust*(.27+.43*seed)*(1.-repair));
     float nail=1.-smoothstep(.012-px*.5,.016+px*.5,length(d));
     c=mix(c,vec3(.14,.123,.105)+.19*smoothstep(.002,.014,-d.y),nail*(1.-smoothstep(.01,.04,px)));
     float gap=.004+.006*rand(vec2(board+step(.5,t),3.));
     float seam=(min(t,1.-t)-.01)*.215;
     float shade=1.-smoothstep(gap-.6*px,gap+.6*px,seam);
     c*=1.-.69*shade*(1.-smoothstep(.007,.046,px));
   }else c=mix(c,timber*vec3(1.16,1.17,1.16),.77)*(.86+.22*m.r);
   N=normalize(N+.22*vec3(m.b-.5,0.,m.g-.5));shine=.014;gloss=32.;
   #ifdef REAL
   float grain=sin(wp.z*333.+4.*hash(wp.xz*3.))*(1.-smoothstep(.005,.02,fwidth(wp.z)));
   c*=.89+.16*hash(tc.y<0.?vec2(board):floor(wp.zz*4.57))+.046*grain;
   N=normalize(N+vec3(0.,0.,grain*.067));
   #endif
 }else if(k==4||k==6||k==8){
   float x=abs(tc.x-.5);float mid=exp(-x*116.);float vein=pow(max(0.,cos((tc.y-.27*x)*129.)),14.)*(1.-smoothstep(.006,.025,fwidth(tc.y)));
   if(k==4){c*=.95+.089*vein+.35*mid+.12*sin(x*21.)+.11*(f.r-.5);N=normalize(N+vec3(.084*vein,.05*mid,0));}
   else c*=.38+.72*alpha;
   float margin=smoothstep(.42,.5,x);
   c*=vec3(.95,.94,1.04)*(.90+.18*m.a);
   if(k==4){c=mix(c,c*vec3(1.18,.93,.56),margin*.56);c+=vec3(.032,.038,.006)*mid;}
   trans=.52;gloss=46.;shine=.027;
   #ifdef REAL
   float age=hash(floor(wp.xz*.71));
   float dryEdge=margin*smoothstep(.49,.83,age);
   c*=mix(vec3(.81,.88,.85),vec3(1.14,1.04,.83),age);
   c=mix(c,vec3(.49,.32,.105),dryEdge*.68);
   if(k==4 && x>.39 && distance(wp,eye)<5. && hash(floor(tc*vec2(14.,30.)))>.91 && x>.475-.055*sin(47.*tc.y))discard;
   if(dot(N,V)<0.)N=-N;
   trans=.31+.39*max(0.,-dot(N,sun));
   #endif
 }else
 #endif
 {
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
 float texelScale=shadowStep*shadowSpan.x/49.;
 float bias=(1.-abs(dot(normal,sun)))*texelScale*48.;
 vec3 sc=shadow(wp+normal*sign(dot(normal,sun))*(.012+bias));sc.z-=.00027+texelScale*.34;
 float lit=lightAt(sc);
 if(filtering>.5){
   float sz=shadowStep*(filtering>1.5?1.33:.92);
   vec3 off=vec3(sz,sz,0.);
   if(max(abs(sc.x-.5),abs(sc.y-.5))<.499-sz){
     // The whole kernel is inside the map. Keep all nine comparisons and weights.
     vec2 a=sc.xy-vec2(sz),b=sc.xy+vec2(sz);
     lit=lit*4.+2.*(step(sc.z,texture(sm,vec2(b.x,sc.y)).r)+step(sc.z,texture(sm,vec2(a.x,sc.y)).r)
                   +step(sc.z,texture(sm,vec2(sc.x,b.y)).r)+step(sc.z,texture(sm,vec2(sc.x,a.y)).r));
     lit+=step(sc.z,texture(sm,b).r)+step(sc.z,texture(sm,a).r)+step(sc.z,texture(sm,vec2(b.x,a.y)).r)+step(sc.z,texture(sm,vec2(a.x,b.y)).r);
   }else{
     lit=lit*4.+2.*(lightAt(sc+off.xzz)+lightAt(sc-off.xzz)+lightAt(sc+off.zxz)+lightAt(sc-off.zxz));
     lit+=lightAt(sc+off)+lightAt(sc-off)+lightAt(sc+vec3(sz,-sz,0))+lightAt(sc+vec3(-sz,sz,0));
   }
   lit*=.0625;
 }
 #ifdef REAL
 lit=mix(.53,lit,forestWeight(sc.xy));
 vec3 contactUV=movingUV(wp+normal*sign(dot(normal,sun))*.009);
 if(max(abs(contactUV.x-.5),abs(contactUV.y-.5))<.497 && abs(contactUV.z-.5)<.49){
   float d=contactUV.z-.00078;
   vec2 o=vec2(.00089,0.);
   float movingLit=step(d,texture2D(dynamicMap,contactUV.xy+o).x)+step(d,texture2D(dynamicMap,contactUV.xy-o).x)
                   +step(d,texture2D(dynamicMap,contactUV.xy+o.yx).x)+step(d,texture2D(dynamicMap,contactUV.xy-o.yx).x);
   lit*=.23+.1925*movingLit;
 }
 #else
 if(k==7||k==9||k==10)lit=.44*lit+.18;
 #endif
 float nd=dot(N,sun);float fres=pow(1.-sat(abs(dot(N,V))),4.);
 vec3 H=normalize(V+sun);
 float spec=pow(max(0.,dot(H,N)),gloss)*(shine+fres*.12);
 vec3 amb=mix(vec3(.108,.126,.106),vec3(.34,.435,.51),N.y*.5+.5);
 float direct=max(nd,0.)+trans*(.21+.73*max(-nd,0.)+.34*pow(max(0.,dot(-V,sun)),5.));
 // Evaluate upper foliage in the projection used by the shadow map.
 vec2 canopyCoord=wp.xz-vec2(.6704545,.772727)*wp.y;
 #ifdef REAL
 vec4 env=environmentAt(wp);
 float clearing=smoothstep(.07,.86,env.r);
 amb*=mix(.81,1.13,clearing);
 amb+=env.g*vec3(.028,.079,.019)+env.b*vec3(.086,.048,.021)*(.62-.45*N.y);
 float transmission=mix(.49,1.04,clearing);
 #else
 // At full rain both the ambient and transmission terms below are overridden.
 float clearing=1.;
 if(rain<1.)clearing=smoothstep(.37,.69,hash(canopyCoord*.032)*.7+hash(canopyCoord*.127)*.3);
 float transmission=mix(.32,.95,clearing);
 #endif
 vec3 light=vec3(3.21,2.62,1.74)*(direct*c*c+spec)*lit*mix(transmission,1.,rain);
 amb*=mix(.84,1.06,clearing);
 if(rain>.5){
   light*=.095;
   amb=mix(vec3(.18,.214,.232),vec3(.57,.69,.80),N.y*.5+.5)*(.87+.13*lit);
 }
 vec3 rgb=ao*amb*(c*c+shine*(.085+fres*.57)*smoothstep(-.3,.72,N.y))+light;
 #ifdef REAL
 float rough=.76,metal=0.;
 bool leaves=k==4||k==6||k==8;
 if(k==1)rough=mix(.92,.48,sat(shine*6.+slurry*.4+water*.5));
 else if(k==2)rough=.86-.23*rain;
 else if(k==3)rough=.82-rain*(.24+.19*max(0.,N.y));
 else if(k==5)rough=.68-.31*rain+.12*hash(floor(wp.zz*4.57));
 else if(leaves)rough=.61-.23*rain;
 else if(k==7||k==13){
   float grip=step(.27,abs(modelPos.x))*step(-.54,modelPos.y);
   metal=(1.-grip)*.68;rough=mix(.36,.84,grip)-.074*rain;
   float worn=smoothstep(.75,.95,hash(modelPos.xz*164.))*smoothstep(.55,.9,1.-abs(dot(V,N)));
   c=mix(c,vec3(.48,.49,.46),.24*worn*metal);
 }else if(k==10){
   float grain=sin(modelPos.x*1410.)*(1.-smoothstep(.001,.005,fwidth(modelPos.x)));
   c*=.97+.052*grain;rough=.87-rain*.23;
 }else if(k==9||k==15){
   vec2 uv=vec2(abs(modelPos.x)+modelPos.z*.34,modelPos.z-modelPos.y*.48);
   float weave=sin(uv.x*1490.)*sin(uv.y*1270.)*(1.-smoothstep(.0007,.003,length(fwidth(uv))));
   float wrinkle=sin(uv.y*220.+6.*sin(uv.x*53.));
   c*=.97+.093*weave+.055*wrinkle;
   N=normalize(N+vec3(.034*wrinkle,.061*weave,0.));rough=.89-.19*rain;
 }
 if(k==7||k==9||k==10||k==13||k==15){
   float clay=sat(coating.y*.83+coating.x*.4);rough=mix(rough,.83,clay);metal*=1.-clay;
 }
 vec3 baseLinear=pow(max(vec3(0.),c),vec3(2.12));
 vec3 bounce=amb*(baseLinear*(1.-metal*.66)+mix(vec3(.032),baseLinear,metal)*(.12+.36*fres)*(1.-rough*.7));
 vec3 brdf=surfaceBRDF(baseLinear,N,V,rough,metal,max(0.,direct-max(0.,nd)));
 rgb=ao*bounce+brdf*vec3(3.28,2.79,2.04)*lit*mix(transmission,.097,rain);
 #endif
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
 #ifdef REAL
 gl_FragColor=vec4(max(rgb,vec3(0.)),1.-water);
 #else
 gl_FragColor=vec4(sqrt(max(rgb,vec3(0.))*.48),1.-water);
 #endif
}`,ni=Ie+Fn+`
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
      #ifdef REAL
      vec3 rgb=filtered;
      #else
      vec3 rgb=filtered*filtered/.48;
      #endif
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
     // Height is linear along the ray. Once below this threshold all remaining weights are zero.
     if(height<=1.05)break;
     // The edge fade reaches zero at .49, before lightAt's .499 fallback.
     float opening=step(l.z,textureLod(sm,l.xy,0.).r)*smoothstep(1.05,3.8,height);
     #ifdef REAL
     opening*=forestWeight(l.xy);
     #else
     opening*=1.-smoothstep(.405,.49,max(abs(l.x-.5),abs(l.y-.5)));
     #endif
     // A fully occluded sample contributes exactly zero, but still advances the ray.
     if(opening==0.){l+=stepL;continue;}
     // Sample in the sun's projection: a gap stays aligned through the entire shaft.
     vec2 canopy=(l.xy-.5)*shadowSpan+shadowOrigin.xz-vec2(.6704545,.772727)*shadowOrigin.y;
     float gap=textureLod(mud,canopy*.082,2.).a;
     float shaft=smoothstep(.58,.78,gap)*smoothstep(.37,.66,textureLod(mud,canopy*.029+1.4,3.).a);
     #ifdef REAL
     vec3 rayPoint=eye+dir*dist;
     float canopyLight=environmentAt(rayPoint).r;
     opening*=smoothstep(.12,.57,canopyLight)*.83;
     shaft*=smoothstep(1.8,4.2,height);
     #endif
     scatter+=opening*(.13+2.85*shaft)*(1.-smoothstep(7.,31.,dist)*.76);
     l+=stepL;
   }
   scatter*=extent/float(samples);
 }
 vec3 c=raw.rgb;
 float blur=smoothstep(1.3,2.55,d)*smoothstep(.16,1.21,rr)*min(speed,1.42);
 #ifdef REAL
 blur*=.28;
 #endif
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
 #ifndef REAL
 c=c*c/.48;
 #endif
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
 #ifdef REAL
 vec3 samplePos=eye+dir*min(d,39.);
 vec4 habitat=environmentAt(samplePos);
 float groundMist=1.-smoothstep(.3,6.,samplePos.y-habitat.a);
 float ford=min(abs(samplePos.z-124.),abs(samplePos.z-505.));
 float ravine=min(abs(samplePos.z-59.),min(abs(samplePos.z-525.),abs(samplePos.z-651.)));
 float local=max(1.-smoothstep(2.,10.,ford),1.-smoothstep(8.,19.,ravine));
 float airDensity=mix(.024,.045,rain)*(.94+.23*(1.-habitat.r)+groundMist*(.16+.51*local));
 fog=1.-exp(-airDensity*d);
 sky=mix(sky,sky*vec3(.87,1.01,.91),.41*habitat.g);
 #endif
 if(z>=farZ-.1)c=sky*(1.6-.41*rain);
 c=mix(c,sky,max(fog*fog,smoothstep(farZ*.64,farZ,d)));
 if(rain<.5){
   float phase=.0028+.013*pow(nd,2.)+.032*pow(nd,6.)+.12*pow(nd,55.);
   c+=vec3(1.,.79,.44)*phase*scatter;
   c+=vec3(.37,.27,.127)*pow(nd,10.)*.078;
 }
 #ifdef REAL
 c=tonemap(c*(1.28-.23*rr)*mix(1.05,1.,rain));
 c=mix(c,vec3(dot(c,vec3(.2126,.7152,.0722))),.175);
 #else
 c=tonemap(c*(1.27-.42*rr)*mix(1.025,1.,rain));c=mix(c,vec3(dot(c,vec3(.22,.67,.11))),.159);
 #endif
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
}`,In=640;function ai(s){const{position:t,uv:e}=s.attributes;let i=1;for(;i<e.count&&e.getY(i)===0;)i++;let o=i;for(;o<e.count&&e.getY(o)>0;)o++;return{position:t,cols:i,rows:o/i,leaves:e.count/o}}const $o=new WeakMap;function ii(s,t,e,i,o){const{position:n,cols:a,rows:c}=s,r=I(e,0,1)*(a-1),d=I(i,0,1)*(c-1),l=Math.min(a-2,Math.floor(r)),h=Math.min(c-2,Math.floor(d));let u=(t*c+h)*a+l,f=r-l,x=d-h,M=1;f+x>1&&(u+=a+1,M=-1,f=1-f,x=1-x);const b=u+M,S=u+M*a,y=1-f-x;return o.set(y*n.getX(u)+f*n.getX(b)+x*n.getX(S),y*n.getY(u)+f*n.getY(b)+x*n.getY(S),y*n.getZ(u)+f*n.getZ(b)+x*n.getZ(S))}function ri(){const s=new V,t=new Kt,e=new V,i=new V,o=[];return(n,a,c,r,d)=>{let l=In;o.length=0;const h=[3.4,4.4,5.1][r];for(const[u,f]of n)if(!(!f.visible||Math.abs((u+.5)*Xt-a.z)>Xt*.5+h))for(let x=0;x<3;x++){const M=f.children[2+x];if(!M.visible)continue;const b=M.geometry;let S=$o.get(b);S||(S=ai(b),$o.set(b,S));const y=ts(M);for(let w=0;w<y.length/16;w++){s.fromArray(y,w*16+12);const A=s.distanceTo(a);A>=h||o.push({dist:A,batch:M,key:u,type:x,instance:w,grid:S})}}o.sort((u,f)=>u.dist-f.dist);for(const{dist:u,batch:f,key:x,type:M,instance:b,grid:S}of o){t.fromArray(ts(f),b*16),s.setFromMatrixPosition(t);const y=t.getMaxScaleOnAxis();if(y<.39)continue;const w=1-G((u-h+.95)/.95),A=St(4391+x*12733+b*1931+M*3719),m=Math.ceil(Math.min(1.6,y)*(M===0?43:M===1?8:4));for(let p=0;p<m;p++){const z=(Math.floor(A()*S.leaves)+p)%S.leaves,g=.4+.41*A(),k=.5+(A()-.5)*(M===1?.038:.62),D=2.8+A()*2.2,T=A(),P=.004+.0036*A(),v=c/D+T,R=Math.floor(v),N=(v-R)*D-.13,C=.37+.67*P/.0076;if(N>C+1.55)continue;if(l<6)return;const _=(J,mt,At)=>ii(S,z,J,mt,At).applyMatrix4(t),W=M===1?-1:1,K=g+.073*Math.sin(R*13.27+z);if(_(k,K,e),N<0){d(6,s,K*W,e,.0024,1.35,-10.6,.53,N,w),l--;continue}if(N<.155)for(let J=0;J<4;J++){const mt=1.57*J+T*12+R,At=.31+.26*Math.sin(mt*6.3);d(7,s,K*W,e,.0019+P*.14,At*Math.sin(mt),.67+.21*Math.cos(mt*3),At*Math.cos(mt),N,w*(1-G(N/.155))),l--}let Y=(_(k,K+.026,i).y<_(k,K-.026,e).y?1:-1)>0?1:0,X=k;if(_(k,K,e),M===0){const J=_(0,K,i).y<_(1,K,i).y?0:1;e.y-_(J,K,i).y>.016&&e.y-i.y>.28*(e.y-_(k,Y,i).y)&&(X=J,Y=K)}_(X,Y,i);const q=I(Math.sqrt(2*e.distanceToSquared(i)/Math.max(.04,3.6*(e.y-i.y))),.23,1.12),O=I((N-C)/q,0,1)**2,L=K+(Y-K)*O;_(k+(X-k)*O,L,e);const Z=N-C-q;Z<0?(d(8,s,L*W,e,P*(.52+.48*G(N/.18)),0,0,0,O,w),l--):Z<.36&&(d(9,s,L*W,e,P*.84,.084,-.22,.03,Z,w*(1-G(Z/.36))),l--)}}}}const to=4200,ci=`
${Ie}
uniform vec3 travel;
varying vec2 scatterLight;
attribute vec4 anchor;
vec3 wp,n0;vec2 tc;int k;
${Nn}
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
  scatterLight=vec2(1.,0.);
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
  }else if(kind>=10.){
    p=basis*(drop.xyz-eye);
    noiseOffset=fract(anchor.x*vec2(11.763,5.381));
    progress=clamp(1.-life/motion.w,0.,1.);
    float age=motion.w-life;
    float theta=anchor.x*6.283+(anchor.x-.5)*age*2.8;
    vec2 along=vec2(cos(theta),sin(theta));
    vec3 v=basis*motion.xyz;
    vec2 dir=v.xy-p.xy*v.z/max(.35,p.z);
    float speed=length(dir);
    bool cloud=kind==10.||kind==14.;
    bool film=kind==15.;
    if(!cloud && speed>.01)along=dir/speed;
    float radius=cloud?drop.w*(.26+1.4*sqrt(progress)):max(drop.w,p.z*.0016);
    float aspect=cloud?.81+noiseOffset.x*.48:film?1.4:1.;
    float stretch=cloud?0.:min(film?.082:.014,speed*(film?.014:kind==13.?.0028:.0016));
    p.xy+=local.x*radius*vec2(along.y,-along.x)+local.y*(radius*aspect+stretch)*along;
    opacity=smoothstep(.18,.65,p.z)*(1.-smoothstep(cloud?.3:.63,1.,progress));
    if(cloud)opacity*=smoothstep(0.,.085,progress);
    if(!cloud&&!film)opacity*=min(1.,sqrt(drop.w/radius));
    vec3 uv=shadow(drop.xyz);uv.z-=.001;
    float lit=(forestLight(uv)+forestLight(uv+vec3(.001,.001,0.))+forestLight(uv-vec3(.001,.001,0.)))/3.;
    scatterLight=vec2(mix(.77+.46*lit,.88,rain),anchor.y);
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
}`,li=`
uniform sampler2D mud;
varying vec2 scatterLight;
float lattice(vec2 p){
  vec3 h=fract(p.xyx*vec3(.1031,.103,.0973));
  h+=dot(h,h.yzx+33.33);
  return fract((h.x+h.y)*h.z);
}
float valueNoise(vec2 p){
  vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(lattice(i),lattice(i+vec2(1,0)),f.x),mix(lattice(i+vec2(0,1)),lattice(i+1.),f.x),f.y);
}
uniform float quality;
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
  else if(kind>=10.){
    vec2 uv=local+noiseOffset*11.;
    if(kind==10.||kind==14.||kind==15.){
      bool film=kind==15.;
      // Low frequencies define billows; advect the finer eddies in the opposite direction.
      vec2 drift=vec2(progress*.48,-progress*.9);
      float a=valueNoise(uv*2.4+drift);
      float b=valueNoise(uv*5.6-drift+1.43*a);
      float detail=valueNoise(uv*14.+1.7*b+drift);
      float density=.46*a+.34*b+.2*detail;
      float edge=1.-smoothstep(.05,1.,r+(.5-density)*.75);
      if(film){
        float membrane=smoothstep(.23,.49,density-.16*r-.19*progress);
        float glint=smoothstep(.59,.77,b)*smoothstep(.4,.84,detail);
        alpha*=.9*membrane;
        c=mix(vec3(.085,.041,.022),vec3(.38,.43,.42),scatterLight.y)+.044*detail+.34*glint;
      }else{
        float volume=edge*smoothstep(.13,.76,density);
        if(kind==10.){
          c=mix(vec3(.237,.153,.082),vec3(.515,.387,.256),.42+.45*density+.12*local.y);
          alpha*=volume*.24*(.58+.42*scatterLight.y);
        }else{
          c=mix(vec3(.216,.123,.055),vec3(.51,.54,.55),.1+.9*scatterLight.y);
          alpha*=volume*.27;
        }
      }
    }else{
      float chip=valueNoise(uv*3.2);
      float rim=smoothstep(.18,.91,r);
      float glint=exp(-19.*dot(local-vec2(-.24,.32),local-vec2(-.24,.32)));
      if(kind==13.){
        c=vec3(.23,.26,.251)+rim*.18+glint*.48;
        alpha*=.65+.25*rim;
      }else{
        alpha*=1.-smoothstep(.34,.82,r+.48*(chip-.5));
        c=(kind==11.?vec3(.385,.256,.147):vec3(.162,.092,.047))*(.6+chip*.6+.24*local.y);
        if(kind==12.)c=c*.61+glint*.33+.03*rim;
      }
    }
    c*=scatterLight.x;
  }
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
  if(quality>2.5)c=c*c/.48;
  gl_FragColor=vec4(c,alpha);
}`;function hi(s){const t=new Ht,e=new V,i=St(8251),o=new we({vertexShader:ci,fragmentShader:li,uniforms:{...s,travel:{value:e}},transparent:!0,depthWrite:!1});function n(l){const h=new $n;h.setAttribute("position",new ie([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),h.setIndex([0,1,2,0,2,3]);const u=new us(new Float32Array(l*4),4),f=new us(new Float32Array(l),1),x=new us(new Float32Array(l*4),4),M=new us(new Float32Array(l),1),b=new us(new Float32Array(l*4),4);h.setAttribute("anchor",b),h.setAttribute("motion",x),h.setAttribute("motionType",M),h.setAttribute("drop",u),h.setAttribute("life",f),h.instanceCount=l;const S=new Ut(h,o);return S.frustumCulled=!1,t.add(S),{geometry:h,drop:u,life:f,mesh:S,motion:x,type:M,anchor:b}}const a=n(to),c=n(co+no+In+fo);c.anchor.setUsage(re);for(let l=0;l<to;l++)a.drop.setXYZW(l,i(),i(),i(),0),a.life.setX(l,i());c.drop.setUsage(re),c.life.setUsage(re),c.motion.setUsage(re),c.type.setUsage(re),c.mesh.renderOrder=1;const r=ri();function d(l,h,u,f,x,M=h){a.mesh.visible=l.raining;const b=Et(l.z)+l.yawError,S=l.cooldown?0:l.v;e.set(S*Math.sin(b),l.air?l.vy:0,S*Math.cos(b)),a.geometry.instanceCount=[2050,3400,to][h];let y=0;if(l.impact){for(const w of[!0,!1])for(const A of l.impact.spray.grains)A.life<=0||w!==(A.kind===ho.Dust||A.kind===ho.Mist)||(c.drop.setXYZW(y,A.x,A.y,A.z,A.size),c.motion.setXYZW(y,A.vx,A.vy,A.vz,A.duration),c.anchor.setXYZW(y,A.seed,A.strength,0,0),c.type.setX(y,A.kind),c.life.setX(y++,A.life));c.anchor.needsUpdate=!0}for(const w of l.spray.drops)w.life>0&&(c.drop.setXYZW(y,w.x,w.y,w.z,w.size),c.motion.setXYZW(y,w.vx,w.vy,w.vz,w.duration),c.type.setX(y,w.kind),c.life.setX(y++,w.life));for(const w of l.splatter.drops)w.life>0&&(c.drop.setXYZW(y,w.position.x,w.position.y,w.position.z,w.size),c.motion.setXYZW(y,w.velocity.x,w.velocity.y,w.velocity.z,Dn),c.type.setX(y,2),c.life.setX(y++,w.life));l.raining&&(r(u,f,x,M,(w,A,m,p,z,g,k,D,T,P)=>{c.drop.setXYZW(y,p.x,p.y,p.z,z),c.motion.setXYZW(y,g,k,D,P),c.anchor.setXYZW(y,A.x,A.y,A.z,m),c.type.setX(y,w),c.life.setX(y++,T)}),c.anchor.needsUpdate=!0),t.visible=l.raining||y>0,c.mesh.visible=y>0,c.geometry.instanceCount=y,y>0&&(c.drop.needsUpdate=!0,c.life.needsUpdate=!0,c.motion.needsUpdate=!0,c.type.needsUpdate=!0)}return{root:t,update:d}}function di(s,t){const e=new ys,i=new gs(1,1,{depthBuffer:!1}),o=new Ut(new hn(2,2),new we({uniforms:{base:{value:t.texture}},depthWrite:!1,depthTest:!1,vertexShader:"varying vec2 coords; void main(){coords=uv;gl_Position=vec4(position,1.);}",fragmentShader:"uniform sampler2D base; varying vec2 coords; void main(){gl_FragColor=texture2D(base,coords);}"}));o.frustumCulled=!1,o.renderOrder=-1,e.add(o);const n=new es,a=new be(new Float32Array(nt*te*3),3),c=new be(new Float32Array(nt*te*4),4),r=[];for(let x=0;x<nt*te-nt;x++)x%nt<nt-1&&r.push(x,x+1,x+nt,x+1,x+nt+1,x+nt);n.setAttribute("position",a.setUsage(re)),n.setAttribute("flow",c.setUsage(re)),n.setIndex(r);const d={value:0},l=new Ut(n,new we({uniforms:{...s,base:{value:t.texture},simTime:d},side:ms,depthWrite:!1,depthTest:!1,vertexShader:Ie+`
    attribute vec4 flow; varying vec4 state; varying vec3 pos;
    void main(){
      state=flow; pos=position; vec3 p=basis*(pos-eye);
      gl_Position=vec4(p.xy/lens,((farZ+.06)*p.z-.12*farZ)/(farZ-.06),p.z);
    }`,fragmentShader:Ie+`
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
      if(quality>2.5)bend*=.54+.2*min(1.,speed);
      vec2 sampleUv=clamp(uv+bend,vec2(.001),vec2(.999));
      if(texture2D(sceneDepth,sampleUv).r<gl_FragCoord.z)sampleUv=uv;
      vec3 bottom=texture2D(base,sampleUv).rgb;
      float sunlit=forestLight(shadow(pos+vec3(0.,.043,0.)))*(1.-rain*.93);
      float caustic=smoothstep(.07,.32,length(ripples));
      bottom*=1.+sunlit*(.03+.22*caustic);
      float cover=texture2D(mud,(pos.xz+refl.xz*(3./max(.34,refl.y)))*.084).r;
      vec3 sky=mix(vec3(.13,.191,.139),vec3(.68,.8,.865),smoothstep(.37,.66,cover));
      sky=mix(sky,vec3(.43,.49,.49),rain*.47);
      vec3 silt=mix(vec3(.145,.262,.227),vec3(.29,.239,.164),rain);
      if(quality>2.5){
        sky=sky*sky/.58;
        silt=silt*silt/.52;
        bottom*=vec3(.94,.99,1.02);
      }
      vec3 color=mix(bottom,silt,1.-exp(-depth*(quality>2.5?2.05+rain*3.8:3.1+rain*5.7)));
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
      if(quality>2.5){
        float bank=smoothstep(.002,.032,depth);
        float breakup=smoothstep(.27,.78,foamTexture+.22*state.w);
        color=mix(color,vec3(.67,.735,.698),bubbles*breakup*.43*bank);
      }else color=mix(color,vec3(.62,.67,.61),min(1.,bubbles)*.53);
      gl_FragColor=vec4(mix(texture2D(base,uv).rgb,color,smoothstep(.0015,.012,depth)),1.);
    }`}));l.frustumCulled=!1,e.add(l);const h=new Vs;let u,f=-1;return(x,M,b,S)=>{if(i.texture.type!==t.texture.type&&(i.dispose(),i.texture.type=t.texture.type),i.setSize(t.width,t.height),d.value=b.time,b!==u||f!==b.surfaceRevision){u=b,f=b.surfaceRevision;let y=1/0,w=-1/0;for(let A=0;A<nt*te;A++){const m=b.depth[A],p=b.ford.y+b.bed[A]+m,z=1/Math.max(m,.004);y=Math.min(y,p),w=Math.max(w,p),a.setXYZ(A,b.x0+A%nt*yt,p,b.z0+Math.floor(A/nt)*yt),c.setXYZW(A,b.qx[A]*z,b.qz[A]*z,m,b.foam[A])}h.min.set(b.x0,y,b.z0),h.max.set(b.x0+(nt-1)*yt,w,b.z0+(te-1)*yt),h.expandByScalar(.01),a.needsUpdate=c.needsUpdate=!0}return S&&!S.intersectsBox(h)?t.texture:(x.setRenderTarget(i),x.render(e,M),i.texture)}}class fi{constructor(t){this.gl=t}pending=[];skipped=0;ready(){const t=this.gl;return this.pending.length<2?!0:t.clientWaitSync(this.pending[0],0,0)===t.TIMEOUT_EXPIRED&&this.skipped++<5?!1:(this.skipped=0,t.deleteSync(this.pending.shift()),!0)}submitted(){const t=this.gl;this.pending.length>=2&&t.deleteSync(this.pending.shift());const e=t.fenceSync(t.SYNC_GPU_COMMANDS_COMPLETE,0);e&&this.pending.push(e)}reset(){for(const t of this.pending)this.gl.deleteSync(t);this.pending.length=this.skipped=0}}function yo(s,t){const{position:e,kind:i}=s.attributes,o=new be(new Float32Array(e.count*4),4),n=ro();Pn(n,new $e);for(const c of n)c.invert();const a=new V;for(let c=0;c<e.count;c++){a.fromBufferAttribute(e,c);let r=0;if(t){i.getX(c)===13&&i.setX(c,16);const{kind:d,side:l,length:h,transform:u}=t;a.applyMatrix4(u);const f=l<0?1:4,x=l<0?7:10;a.y+=h*.5,d==="helmet"&&(r=13),d==="thigh"&&(r=f),d==="calf"&&(r=f+1,a.y>h-.034&&(r=f+2,a.set(-a.x,a.z+.074,a.y-h))),d==="sleeve"&&(r=x,a.y*=.55/h),d==="glove"&&(a.y>h-.047?(r=x+2,a.y+=.047-h):(r=x+1,a.y*=.43/h))}else{const d=i.getX(c);if(d>=21&&d<=26)r=d-20,(r===3||r===6)&&a.set(a.x,a.z+.14,.048-a.y);else if(d===9){const l=a.x<0?7:10;Math.abs(a.x)>.225&&(r=a.z>.334?l+2:a.z>.07?l+1:l),a.applyMatrix4(n[r])}else continue}o.setXYZW(c,a.x,Tn(r,a.y),a.z,r+1)}return s.setAttribute("garment",o),s}const Ee=[[-469,35,44,41],[-440,82,86,82],[-397,99,100,103],[-347,104,111,105],[-290,101,110,100],[-220,92,99,94],[-161,82,91,79],[-110,74,81,70],[-73,70,75,66],[-44,69,76,62],[0,70,79,60],[36,66,72,59],[70,63,60,66],[115,62,54,83],[153,60,49,84],[196,55,44,73],[250,45,39,53],[300,39,36,41],[338,39,37,39],[382,40,37,38],[404,32,30,31]],xo=(s,t,e)=>s+(t-s)*e;function eo(s,t){let e=1;for(;e<Ee.length-1&&s>Ee[e][0];)e++;const i=Ee[e-1],o=Ee[e],n=Ee[Math.max(0,e-2)],a=Ee[Math.min(Ee.length-1,e+1)],c=o[0]-i[0],r=(s-i[0])/c,d=c*(o[t]-n[t])/(o[0]-n[0]),l=c*(a[t]-i[t])/(a[0]-i[0]);return xo(i[t],o[t],r*r*(3-2*r))+r*(1-r)*((1-r)*d-r*l)}const Wt=(s,t)=>Math.exp(-((s/t)**2)),Vn=new V,Ln=new V;function tn(s,t){return Vn.setFromMatrixColumn(s,1).angleTo(Ln.setFromMatrixColumn(t,1))}function en(s,t){return Vn.set(0,1,0).applyQuaternion(s).angleTo(Ln.set(0,1,0).applyQuaternion(t))}function wo(s,t){const e=[],i=[],o=[],n=[],c=s?72:60;for(let d=0;d<=c;d++){const l=s?xo(-469,0,d/c):xo(0,404,d/c),h=eo(l,1),u=eo(l,2),f=eo(l,3);for(let x=0;x<48;x++){const M=x*2*Math.PI/48,b=Math.sin(M),S=Math.cos(M),y=-b*t,w=Wt(l+235,108)*Wt(y-.38,.54)*Math.max(0,S),A=Wt(l+106,52)*Wt(y+.61,.34)*Math.max(0,S),m=Wt(l-135+y*17,64)*Math.max(0,-S)*(.6+.4*Math.abs(b)),p=Wt(y-.91,.046)*Math.max(0,S)*2.1,z=(1.7*Math.sin(.22*l+4*b)+.94*Math.sin(.39*l-7*S))*(Wt(l+134,51)+Wt(l-267,66)),g=Math.abs(l-3)+18*b*b,k=Lo.smoothstep(S,.17,.61)*(1-Lo.smoothstep(g,63,87)),D=7*w+9*A+8*m+p+z,T=b*(h+D+k*2)-t*(2*Wt(l+232,93)-2.6*Wt(l-132,70)),P=S*((S>0?u:f)+D)+k*(7-2.4*Wt(g-55,4));e.push(T*.001,(s?Fe:0)+l*.001,P*.001),i.push(x/48,l*.001);const v=l+153+24*y-9*S,R=k>.4?2569271:Math.abs(l)<98?1187361:y>.68?1452076:s?1912370:1780012,N=y>.3&&v>-5&&v<4?15098921:y>.22&&v<-6&&v>-39?4281172:R,C=1+.09*w+.055*A-.22*p-.18*k*Wt(g-55,4);if(n.push((N>>16)*C/255,(N>>8&255)*C/255,(N&255)*C/255),d<c){const _=d*48+x,W=d*48+(x+1)%48;o.push(_,W,_+48,W,W+48,_+48)}}}const r=new es;return r.setAttribute("position",new ie(e,3)),r.setAttribute("uv",new ie(i,2)),r.setAttribute("tint",new ie(n,3)),r.setIndex(o),r.computeVertexNormals(),r}function sn(s,t=!1){const[e,i]=new Uint32Array(s,0,2),o=Array.from(new Float32Array(s,8,e*12)),n=Array.from(new Uint16Array(s,8+e*48,i));for(let w=0;w<95;w++)o[w*12+11]=11;const a=1119513,c=10924469,r=3619648,d=14961948;function l(w,A,m,p,z,g=7){const{position:k,normal:D,uv:T}=w.attributes,P=o.length/12;for(let v=0;v<k.count;v++)o.push(k.getX(v)+A,k.getY(v)+m,k.getZ(v)+p,D.getX(v),D.getY(v),D.getZ(v),w.attributes.tint?.getX(v)??(z>>16)/255,w.attributes.tint?.getY(v)??(z>>8&255)/255,w.attributes.tint?.getZ(v)??(z&255)/255,T.getX(v),T.getY(v),g);if(w.index)for(const v of w.index.array)n.push(v+P);else for(let v=0;v<k.count;v++)n.push(v+P);w.dispose()}function h(w,A,m,p){l(new xs(p,p*1.06,.0025,24),w,A,m,c),l(new xs(p*.54,p*.54,5e-4,6),w,A+.0013,m,a)}const u=(w,A)=>new vs(w,A,7,28).rotateX(Math.PI/2);l(u(.022,.0014),0,-.512,.41,5331808),h(0,-.508,.41,.0086);for(const w of[-1,1]){const A=.057*w;l(u(.021,.0019),A,-.6,.433,a),l(new xs(.014,.015,.006,28),A,-.598,.433,w>0?1534361:d);for(let m=0;m<18;m++){const p=m*Math.PI/9;l(new Is(.0015,.003,.0025).rotateY(p),A+.014*Math.sin(p),-.597,.433+.014*Math.cos(p),r)}h(A,-.594,.433,.0062);for(const m of[-1,1])h(.015*w,-.505,.466+m*.013,.0041);for(const m of[.19,.218])h(w*m,-.477+.065*(m-.186),.452-.2*(m-.186),.0047);for(let m=0;m<8;m++){const p=.255+m*.0031;l(u(.017,64e-5).rotateZ(Math.PI/2).rotateY(w*.194),w*p,-.501+.065*(p-.186),.453-.2*(p-.186),m===0?r:a)}if(t){const m=new Es([new V(w*.197,-.494,.465),new V(w*.16,-.534,.567),new V(w*.064,-.609,.604),new V(A,-.661,.487),new V(A,-.72,.474)]);l(new Ns(m,22,.0029,8,!1),0,0,0,a);for(const p of[.04,.08,.61,.92]){const z=m.getPoint(p);l(new vs(.0036,.001,6,14).applyQuaternion(new Ot().setFromUnitVectors(new V(0,0,1),m.getTangent(p))),z.x,z.y,z.z,p<.1?c:r)}for(let p=0;p<3;p++)l(u(.021,.0012),A,-.612-p*.003,.436+p*.001,p===2?c:a);for(let p=0;p<13;p++){const z=.278+p*.0024;l(u(.0169,52e-5).rotateZ(Math.PI/2).rotateY(w*.194),w*z,-.501+.065*(z-.186),.453-.2*(z-.186),a)}}for(let m=0;m<4;m++){const p=.314+m*.012,z=new Es([new V(w*(p+.021),-.446,.364),new V(w*p,-.426,.4),new V(w*(p-.005),-.436,.423)]);l(new Ns(z,10,.00235,7,!1),0,0,0,5516059,9)}for(let m=0;m<13;m++){const p=.54+m*.117;l(new Is(.0034,.0016,.0013).rotateZ(w*(p-1.57)),w*(.363+.033*Math.cos(p)),-.473+.033*Math.sin(p),.372-.007*Math.cos(p),13998962,9)}}const f=(w,A,m)=>new V(w,A,m);function x(w,A,m,p=11){const z=new Es(w);l(new Ns(z,Math.max(4,w.length*4),A,12,!1),0,0,0,m,p)}function M(w,A,m,p,z,g=11){l(new dn(1,20,12).scale(A,m,p),w.x,w.y,w.z,z,g)}const b=js,S=f(0,-.61,-.317),y=f(0,-1.048,-.526);x([f(0,-.81,.031),f(0,-.916,-.018),b],.036,12335131),x([f(0,-.864,.234),b],.04,9776923),x([b,S],.026,r),x([f(0,-.82,.03),f(0,-.75,-.239)],.028,11810331),M(S,.102,.041,.173,a),l(new ta(.103,.149,10,32).rotateZ(Math.PI/2).scale(1,.91,1.19),0,-.488,-.254,1648683,9),l(new vs(.336,.034,12,80).rotateY(Math.PI/2),0,y.y,y.z,a,11),l(new vs(.31,.011,9,60).rotateY(Math.PI/2),0,y.y,y.z,r,11);for(const w of[-1,1]){const A=f(.568*w,-.654,.051),m=f(.238*w,-.237,-.206),p=1587516;x([f(.51*w,-.603,.163),A,f(.52*w,-.59,-.008)],.082,p,9),M(A,.105,.112,.12,1319205,9);const z=new Es([A,f(.485*w,-.52,-.064),m]),g=new Ns(z,32,.098,18,!1),k=o.length;l(g,0,0,0,p,9);for(let C=0;C<=32;C++){const _=C===8?13158062:C>=10&&C<=13?d:0;if(_)for(let W=0;W<=18;W++){const K=k+(C*19+W)*12+6;o[K]=(_>>16)/255,o[K+1]=(_>>8&255)/255,o[K+2]=(_&255)/255}}M(m,.117,.139,.148,p,9),M(f(.608*w,-.668,.054),.086,.098,.105,1647142,9);const D=f(w*.069,y.y,y.z);x([b,f(w*.061,-1.045,-.287),D],.018,r),x([D,f(w*.04,-.746,-.232)],.014,11810073);const T=20,P=w<0?21:24,v=P+1,R=P+2,N=.085*w;x([f(0,0,0),f(N,0,0)],.021,r,T),x([f(N,0,0),f(N,0,ke*w)],.018,a,T),x([f(N,0,ke*w),f(.136*w,0,ke*w)],.01,c,T),l(new Is(.115,.021,.102),0,0,0,d,R),M(f(0,.045,-.039),.062,.043,.142,2436913,R),M(f(0,.025,-.039),.065,.016,.145,a,R),M(f(0,.081,-.073),.061,.056,.079,1712934,R);for(let C=0;C<4;C++)x([f(-.038,.093-C*.004,-.043+.019*C),f(.038,.093-C*.004,-.04+.019*C)],.004,12106154,R);l(wo(!0,w),0,0,0,a,P),l(wo(!1,w),0,0,0,a,v)}return yo(Ao(new Float32Array(o),n))}function ui(s,t=!1){const e=s[0].index!==null,i=new Set(Object.keys(s[0].attributes)),o=new Set(Object.keys(s[0].morphAttributes)),n={},a={},c=s[0].morphTargetsRelative,r=new es;let d=0;for(let l=0;l<s.length;++l){const h=s[l];let u=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in h.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;n[f]===void 0&&(n[f]=[]),n[f].push(h.attributes[f]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". Make sure all geometries have the same number of attributes."),null;if(c!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in h.morphAttributes){if(!o.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+".  .morphAttributes must be consistent throughout all geometries."),null;a[f]===void 0&&(a[f]=[]),a[f].push(h.morphAttributes[f])}if(t){let f;if(e)f=h.index.count;else if(h.attributes.position!==void 0)f=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". The geometry must have either an index or a position attribute"),null;r.addGroup(d,f,l),d+=f}}if(e){let l=0;const h=[];for(let u=0;u<s.length;++u){const f=s[u].index;for(let x=0;x<f.count;++x)h.push(f.getX(x)+l);l+=s[u].attributes.position.count}r.setIndex(h)}for(const l in n){const h=on(n[l]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+l+" attribute."),null;r.setAttribute(l,h)}for(const l in a){const h=a[l][0].length;if(h===0)break;r.morphAttributes=r.morphAttributes||{},r.morphAttributes[l]=[];for(let u=0;u<h;++u){const f=[];for(let M=0;M<a[l].length;++M)f.push(a[l][M][u]);const x=on(f);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+l+" morphAttribute."),null;r.morphAttributes[l].push(x)}}return r}function on(s){let t,e,i,o=-1,n=0;for(let d=0;d<s.length;++d){const l=s[d];if(t===void 0&&(t=l.array.constructor),t!==l.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=l.itemSize),e!==l.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=l.normalized),i!==l.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(o===-1&&(o=l.gpuType),o!==l.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;n+=l.count*e}const a=new t(n),c=new be(a,e,i);let r=0;for(let d=0;d<s.length;++d){const l=s[d];if(l.isInterleavedBufferAttribute){const h=r/e;for(let u=0,f=l.count;u<f;u++)for(let x=0;x<e;x++){const M=l.getComponent(u,x);c.setComponent(u+h,x,M)}}else a.set(l.array,r);r+=l.count*e}return o!==void 0&&(c.gpuType=o),c}const nn=2.6;function Un(s,t){const e=I(t,0,nn),i=G(e/nn),o=.24*e+.16*(1-Math.exp(-4*e)),n=Math.max(2,s.v)*o,a=xt+n*Math.cos(Et(xt))*.965,c=s.a*Math.exp(-n*.42),r=Et(a)+(s.yawError+s.rearSlip)*Math.exp(-n*.78),d=S=>{const y=a+S*Math.cos(r);return it(y,B(a)+c+S*Math.sin(r)-B(y))},l=d(.58),h=d(-.58),u=Math.max(0,s.air+s.vy*o-4.905*o**2+it(xt,s.a)-(l+h)*.5),f=s.air>0?u:0,x=new Ot().setFromEuler(new Ke(Math.atan2(h-l,1.16)-(f?s.pitch:0),r,-s.lean*.6*Math.exp(-n*.57),"YXZ")),M=new V(B(a)+c,(l+h)*.5+f,a),b=s.pedals.angle+s.pedals.rate*(1-Math.exp(-6*o))/6;return{rotation:x,origin:M,progress:i,yaw:r,crank:b,spin:s.roll+n/.373,balance:s.balance*(1-i),compression:.18*(1-i)+.06*Math.sin(e*5)}}const _t=16734489,Yt=1844778,pt=1053977,Fs=11582649,ps=15920085,Gt=1587516,F=(s=0,t=0,e=0)=>new V(s,t,e),pi=F(0,1,0);function mi(s,t,e,i,o,n){let a=0,c=1/0;for(const r of i?[-.94,-.61,-.32,-.08,.18,-1.31,-1.64,-1.98,-2.32]:[.74,.45,.2,0,-.23,-.55,-.85,1.08]){const d=t+e*(r+.05),l=-Math.sin(d)*o,h=-Math.cos(d)*o;let u=Math.abs(r-(i?-.94:.74))*.85;for(const f of n.values()){const x=f.userData.sight;if(x)for(let M=0;M<x.length;M+=7){if(Math.abs(x[M+2]-s.z)>12)continue;const b=x[M+5]-x[M+1],S=I((s.y+1-x[M+1])/b,0,1),y=x[M]+(x[M+4]-x[M])*S,w=x[M+2]+(x[M+6]-x[M+2])*S;for(const A of[0,.85,1.75,2.8,3.9]){const m=e*(i?.39:-.29)*A,p=s.x+Math.sin(t)*A+Math.cos(t)*m,z=s.z+Math.cos(t)*A-Math.sin(t)*m,g=I(((y-p)*l+(w-z)*h)/(o*o),.09,1);if(x[M+5]<s.y+1.65*g-.4||x[M+1]>s.y+1.65*g+.55)continue;const k=Math.hypot(y-p-g*l,w-z-g*h)-x[M+3];u+=Math.max(0,.86-k)**2*(A>3?2:5)}}}u<c&&(c=u,a=r)}return a}function vi(s,t){const e=s.clone().sub(t);for(let i=3;i<=12;i++){const o=i/12,n=t.x+e.x*o,a=t.z+e.z*o,c=Vt(a,n-B(a));s.y=Math.max(s.y,t.y+(c+.28+.42*o-t.y)/o)}}function gi(s,t){const e=s.children.filter(n=>n instanceof Ut),i=e.map(n=>{const a=n.geometry;return n.updateMatrix(),a.setAttribute("partPosition",a.attributes.position.clone()),a.setAttribute("partNormal",a.attributes.normal.clone()),a.index||a.setIndex(Array.from({length:a.attributes.position.count},(c,r)=>r)),a.applyMatrix4(n.matrix),a}),o=new Ut(ui(i),t);o.frustumCulled=!1,s.remove(...e),s.add(o);for(const n of i)n.dispose()}function yi(s,t){const e=new Ht,i=new Ht,o=new Ht,n=[];e.add(i,o);function a(z,g,k,D,T=13){const P=g.attributes.position.count,v=new Uo(k).convertLinearToSRGB(),R=new be(new Float32Array(P*3),3);for(let C=0;C<P;C++)R.setXYZ(C,v.r,v.g,v.b);g.attributes.tint||g.setAttribute("tint",R),g.setAttribute("kind",new be(new Float32Array(P).fill(T),1)),g.attributes.uv||g.setAttribute("uv",new be(new Float32Array(P*2),2));const N=new Ut(g,s);return N.position.copy(D),N.frustumCulled=!1,z.add(N),N}function c(z,g,k,D,T,P){return a(z,new dn(1,32,20).scale(k,D,T),P,g)}function r(z,g,k,D,T=i){a(T,new xs(k,k,z.distanceTo(g),14),D,z.clone().lerp(g,.5)).quaternion.setFromUnitVectors(pi,g.clone().sub(z).normalize())}const d=F(0,-.125,.59),l=F(0,-.125,-.59),h=F(0,.346,-.213),u=js.clone().add(F(0,.918,0)),f=F(0,.388,.38);for(const z of[d,l]){const g=new Ht;n.push(g),i.add(g),g.position.copy(z);for(const[R,N,C]of[[.331,.042,pt],[.285,.014,Yt],[.278,.005,Fs],[.088,.009,Fs],[.302,.004,_t]])a(g,new vs(R,N,12,80).rotateY(Math.PI/2),C,F());for(let R=0;R<20;R++){const N=Math.PI*R/10;r(F(R%2?.03:-.03),F(0,.28*Math.sin(N),.28*Math.cos(N)),.0026,Fs,g),R%10===0&&r(F(-.042,.332*Math.sin(N),.332*Math.cos(N)),F(-.042,.33*Math.sin(N+.31),.33*Math.cos(N+.31)),.006,ps,g)}r(F(-.09),F(.09),.032,pt,g);const k=new es,D=[],T=[],P=[],v=new Is(.053,.009,.02).toNonIndexed();for(let R=0;R<74;R++){const N=R*2*Math.PI/74,C=v.clone().rotateY((R%2?1:-1)*.27).translate(0,.373,0).rotateX(N);D.push(...C.attributes.position.array),T.push(...C.attributes.normal.array),P.push(...C.attributes.uv.array),C.dispose()}k.setAttribute("position",new ie(D,3)),k.setAttribute("normal",new ie(T,3)),k.setAttribute("uv",new ie(P,2)),a(g,k,Yt,F()),v.dispose()}const x=new Ht;x.position.copy(u),i.add(x),r(h,u,.034,_t),r(h,f,.03,_t),r(u,f,.049,_t),r(u,h.clone().lerp(f,.6),.026,pt),r(f,F(0,.561,.452),.031,pt),r(F(-.388,.561,.452),F(.388,.561,.452),.019,Yt),c(i,F(0,.392,-.23),.101,.041,.157,pt);for(const z of[-1,1]){const g=.066*z,k=F(g,-.125,.59),D=F(g,.388,.38);r(F(g,l.y,l.z),u,.019,Gt),r(F(g,l.y,l.z),h,.018,Yt),r(k,D,.023,15706950),r(k,k.clone().lerp(D,.48),.038,Yt),r(D,f,.031,pt),r(F(z*.265,.561,.452),F(z*.391,.561,.452),.027,pt),r(F(),F(z*.086,0,z*ke),.019,pt,x),r(F(z*.084,0,z*ke),F(z*.18,0,z*ke),.021,Yt,x)}function M(z,g,k){const D=[],T=[],P=[],v=[];for(let C=0;C<g.length;C++){const[_,W,K,et=0]=g[C];for(let Y=0;Y<=24;Y++){const X=2*Math.PI*Y/24,q=1+.022*Math.sin(X*8+C*1.46)+.012*Math.cos(X*14-C);D.push(Math.sin(X)*W*q,_,Math.cos(X)*K*q+et),T.push(Y/24,C/(g.length-1));const O=new Uo(k[C]).convertLinearToSRGB();if(v.push(O.r,O.g,O.b),Y<24&&C<g.length-1){const L=C*25+Y,Z=L+24+1;P.push(L,L+1,Z,Z,L+1,Z+1)}}}const N=new es;N.setAttribute("position",new ie(D,3)),N.setAttribute("uv",new ie(T,2)),N.setIndex(P),N.computeVertexNormals(),a(z,N,ps,F(),15),N.setAttribute("tint",new ie(v,3))}function b(z){for(const{kind:g,length:k,radius:D}of z){const T=new Ht,P=k*.5;if(o.add(T),g==="helmet"){c(T,F(0,.009,-.018),.152,.178,.179,_t),c(T,F(0,-.025,.074),.154,.102,.137,pt),c(T,F(0,.004,.145),.149,.068,.084,Yt),c(T,F(0,.004,.157),.14,.052,.08,9589029),c(T,F(0,.03,.202),.098,.008,.036,16764281),c(T,F(0,.079,.145),.168,.015,.148,pt).rotation.x=-.11,c(T,F(0,.093,.143),.16,.009,.14,_t).rotation.x=-.11,c(T,F(0,-.11,.166),.117,.045,.086,_t),c(T,F(0,-.106,.221),.073,.027,.034,pt);for(const v of[-1,1])c(T,F(v*.144,.005,.01),.018,.028,.128,pt),c(T,F(v*.155,.006,.016),.008,.016,.059,ps),r(F(v*.131,-.036,.015),F(v*.089,-.106,.182),.041,_t,T),r(F(v*.157,-.045,.044),F(v*.122,-.093,.153),.012,Yt,T),c(T,F(v*.071,.149,-.015),.025,.022,.088,pt),c(T,F(v*.123,.104,-.028),.011,.025,.066,Yt)}else if(g==="torso"){M(T,[[-P-.045,.139,.104],[-P,.172,.122],[-.17,.153,.111],[-.08,.152,.119],[.046,.185,.14],[.144,.224,.145],[.18,.239,.144],[.221,.225,.134],[P-.015,.125,.115],[P,.083,.08]],[pt,pt,Gt,Gt,Gt,Gt,_t,_t,Gt,pt]),c(T,F(0,-P+.012,-.012),.18,.103,.13,Yt),c(T,F(0,.055,-.117),.146,.215,.047,1386283);for(const v of[-1,1])r(F(v*.105,.163,-.147),F(v*.072,-.095,-.141),.009,4546651,T),r(F(v*.173,.132,.09),F(v*.129,-.115,.071),.007,4747370,T);for(let v=0;v<4;v++)c(T,F(0,.146-v*.046,-.157),.079-v*.004,.019,.011,v===0?_t:Yt)}else if(g==="thigh"||g==="calf"){const v=g==="thigh",R=o.children.length<=6?-1:1,N=wo(v,R).translate(0,-P,0);if(a(T,N,ps,F(),(R<0?31:34)+(v?0:1)),v){yo(N,{kind:g,side:R,length:k,transform:new Kt});continue}c(T,F(0,P,.043),.067,.067,.137,pt),c(T,F(0,P+.04,.049),.069,.019,.137,4801083);for(let C=0;C<3;C++)r(F(-.046,P-.048,.036+.03*C),F(.046,P-.048,.036+.03*C),.005,Fs,T)}else{const v=g==="sleeve";if(M(T,[[-P-.025,D*.95,D],[-P*.64,D*1.13,D*1.11],[-P*.44,D*1.07,D*1.1],[-P*.33,D*1.08,D*1.08],[P*.16,D*.99,D],[P*.66,D*.87,D*.88],[P,D*.75,D*.8]],v?[_t,_t,Gt,ps,Gt,Gt,Yt]:[pt,Gt,Gt,11814691,Gt,Gt,pt]),v)c(T,F(0,P,-.015),.075,.086,.074,pt);else{c(T,F(0,P+.017,0),.068,.083,.058,_t),c(T,F(0,P+.045,.031),.065,.063,.045,pt);for(let R=-1;R<=1;R++)r(F(.028*R,P-.011,-.051),F(.028*R,P+.055,-.049),.007,9449240,T)}}for(const v of T.children){const R=v;R.updateMatrix(),yo(R.geometry,{kind:g,side:o.children.length<=6?-1:1,length:k,transform:R.matrix})}}}b(lo(0,0));for(const z of[i,x,...n,...o.children])gi(z,t);const S=new Ht;e.add(S);function y(z){if(!S.children.length){const g=St(306);for(const{tip:k}of z){const D=new Ht;if(S.add(D),!k){a(D,new ea(.5),g()<.52?12158283:14990464,F(),14);continue}const T=new xs(1,1,1,10);a(D,T,5784107,F(),17);const P=new Ht;D.add(P);for(let v=0;v<9;v++){const R=v*2.4,N=new sa(.016,.053+g()*.09,4),C=a(P,N,v%2?12421716:15055997,F(.03*Math.sin(R),0,.03*Math.cos(R)),14);C.rotation.z=(k<0?Math.PI:0)+.27*(g()-.5)}}}z.forEach(({body:g,length:k,radius:D,tip:T},P)=>{const v=S.children[P];v.position.copy(g.translation()),v.quaternion.copy(g.rotation()),v.children[0].scale.set(D*(T?1:2),k,D),T&&(v.children[1].position.y=T*k*.5)})}function w(z,g,k,D){const{rotation:T,origin:P,yaw:v,progress:R,spin:N,crank:C,balance:_,compression:W}=Un(z,D);lo(C,_,W).forEach((L,Z)=>{const J=o.children[Z];J.position.copy(L.start).lerp(L.end,.5).applyQuaternion(T).add(P),J.quaternion.copy(T).multiply(L.rotation)}),i.position.set(0,.5,0).applyQuaternion(T).add(P),i.quaternion.copy(T);for(const L of n)L.rotation.x=N;x.rotation.x=C;const et=P.clone().add(F(0,.8,0)),Y=v+.46+R*1.32,X=3.85-.34*Math.sin(R*Math.PI);g.copy(et).addScaledVector(F(Math.sin(Y),0,Math.cos(Y)),X);const q=B(g.z);g.x=q+I(g.x-q,-1.42,1.42),g.y+=.35+R*1.05,g.y=Math.max(g.y,Vt(g.z,g.x-B(g.z))+.38);const O=et.sub(g);return{distance:O.length(),yaw:Math.atan2(O.x,O.z),pitch:Math.atan2(O.y,Math.hypot(O.x,O.z)),lens:Math.max(.438,.428/Math.max(.28,k))*X/Math.max(1.25,O.length())}}let A=null,m=0;function p(z,g,k,D,T){const P=z.impact;if(e.visible=o.visible=i.visible=!!P||z.finished,S.visible=!!P?.broken,P?.broken&&y(P.broken.pieces),z.finished)return w(z,g,k,D);if(!P){A=null;return}const v=P.motion,R=P.origin;P.parts.forEach(({body:X},q)=>{const O=o.children[q];O.position.copy(X.translation()),O.quaternion.copy(X.rotation())}),x.rotation.x=z.pedals.angle,i.position.copy(P.bike.translation()),i.quaternion.copy(P.bike.rotation());for(const X of n)X.rotation.x=z.roll+v*z.v/.37;const N=F().copy(P.chest.translation()),C=N.clone().lerp(i.position,.38);C.y+=.025;const _=I(3.23+N.distanceTo(i.position)*.58,3.65,6.8),W=!!P.broken,K=G(P.age/2.5);A!==P&&(m=mi(R.clone().add(F(0,.88,0)),P.direction,P.side,W,3.85,T),A=P);const et=P.direction+P.side*(m+.1*K);g.copy(C).addScaledVector(F(-Math.sin(et),0,-Math.cos(et)),_),g.y+=W?1.86+.38*K:1.63+.38*K,vi(g,C);const Y=C.clone().sub(g);return{distance:Y.length(),yaw:Math.atan2(Y.x,Y.z),pitch:Math.atan2(Y.y,Math.hypot(Y.x,Y.z)),lens:Math.max(W?.572:.506,(W?.58:.49)/Math.max(.4,k))}}return{root:e,draw:p}}const Ne=()=>new V;function so(s,t,e){const i=new V(Math.sin(s),0,Math.cos(s)),o=new V(i.z,0,-i.x),n=i.multiplyScalar(Math.cos(t));n.y=Math.sin(t);const a=n.clone().cross(o),c=Math.cos(e),r=Math.sin(e);return new $e().set(o.x*c-a.x*r,o.y*c-a.y*r,o.z*c-a.z*r,a.x*c+o.x*r,a.y*c+o.y*r,a.z*c+o.z*r,n.x,n.y,n.z)}async function Ei(s,t){const e=new oa({canvas:s,powerPreference:"high-performance",antialias:!1,alpha:!1}),i=new ys,o=new ys,n=new na;t?.attach(e);const a=new aa;async function c(E){const Q=await a.loadAsync("./"+E+".png");return Q.flipY=!1,Q.wrapS=Q.wrapT=Ys,Q.anisotropy=4,Q}const r={soil:"brown_mud_dry_diff",soilN:"brown_mud_dry_nor_gl",bark:"bark_brown_02_diff",barkN:"bark_brown_02_nor_gl",stone:"mossy_rock_diff",stoneN:"mossy_rock_nor_gl",duff:"forest_ground_04_diff",boards:"weathered_brown_planks_diff"},d=Promise.all(Object.entries(r).map(async([E,Q])=>{const j=await a.loadAsync("./"+Q+".jpg");return j.wrapS=j.wrapT=Ys,j.anisotropy=Math.min(8,e.capabilities.getMaxAnisotropy()),[E,{value:j}]})),[l,h,u,f,x]=await Promise.all([c("mud"),c("fern"),c("bough"),fetch("./bike.bin").then(E=>E.arrayBuffer()),d]),M=new We,b=new gs(1,1,{depthTexture:new oo(1,1,ia)});let S=Zo(2048),y=Zo(2048);const w=e.getContext(),A=new fi(w),m=!!w.getExtension("EXT_color_buffer_float")&&w.getParameter(w.MAX_TEXTURE_IMAGE_UNITS)>=16,p=m?Array.from(w.getInternalformatParameter(w.RENDERBUFFER,w.RGBA16F,w.SAMPLES)):[];let z,g,k,D=new Ko;const T=new cn(new Uint8Array(Qe*Qe),Qe,Qe,an);T.minFilter=T.magFilter=ln;let P=-1;const v={soilHeight:{value:l},suitMud:{value:T},...Object.fromEntries(x),shadowStep:{value:1/2048},dynamicPass:{value:!1},dynamicOrigin:{value:Ne()},dynamicMap:{value:null},irradiance:{value:null},probeOrigin:{value:Ne()},filtering:{value:1},contactEnabled:{value:1},shaftSamples:{value:16},reflectionSteps:{value:24},eye:{value:Ne()},offset:{value:Ne()},shadowOrigin:{value:Ne()},shadowSpan:{value:ks},shadowOffset:{value:new We},basis:{value:new $e},steer:{value:new $e},fork:{value:new $e},patchPoint:{value:Ms},spin:{value:0},kneeFlex:{value:new We},cranks:{value:Array.from({length:7},()=>new Kt)},speed:{value:0},clockTime:{value:0},brushTime:{value:0},brushPath:{value:new Float32Array(Bs*4)},brushBounds:{value:new Float32Array(4)},brushDir:{value:new We},rain:{value:0},brakePull:{value:0},coating:{value:Ne()},crashTime:{value:0},focusDepth:{value:0},brokenRail:{value:-1},fade:{value:0},thump:{value:0},farZ:{value:55},lens:{value:new We},mud:{value:l},fern:{value:h},bough:{value:u},sm:{value:S.depthTexture},scene:{value:b.texture},sceneDepth:{value:b.depthTexture},quality:{value:1}},R=Object.fromEntries(x),N=R.soil,C=R.soilN,_=[N.value,C.value];let W;function K(E){if(!E){W=void 0;for(const j of[N.value,C.value,v.soilHeight.value])!_.includes(j)&&j!==l&&j.dispose();N.value=_[0],C.value=_[1],v.soilHeight.value=l;return}const Q=Promise.allSettled(["diff","nor_gl","disp"].map(j=>a.loadAsync("./brown_mud_dry_"+j+"_2k.jpg"))).then(j=>{const st=j.flatMap(ot=>ot.status==="fulfilled"?[ot.value]:[]);if(W!==Q||st.length!==3){st.forEach(ot=>ot.dispose());return}for(const ot of st)ot.wrapS=ot.wrapT=Ys,ot.anisotropy=Math.min(12,e.capabilities.getMaxAnisotropy());[N.value,C.value,v.soilHeight.value]=st});W=Q}const et=new we({vertexShader:Cs,fragmentShader:Jo,uniforms:v,side:ms}),Y=new we({vertexShader:Cs,fragmentShader:Qo,uniforms:v,defines:{CAST:1},side:ms,colorWrite:!1}),X=E=>new we({vertexShader:Cs,fragmentShader:Jo,uniforms:v,side:ms,defines:E}),q=[et,...[1,2,3].map(E=>X({FIXED_KIND:E,SOLID:1}))],O=X({FIXED_KIND:4,SOLID:1}),L=X({FIXED_KIND:4}),Z=X({FIXED_KIND:8}),J=X({FIXED_KIND:6}),mt=[q,q,O,Z,O,J],At=[q,q,L,Z,L,J],ee=X({COCKPIT:1,SOLID:1}),Dt=new Ut(sn(f),ee);Dt.frustumCulled=!1;const Bt=X({BATCHED_PARTS:1,SOLID:1}),Rt=yi(et,Bt),le=di(v,b);pa();let he=!1,Le=!1;function ns(){const E=new ys,Q=new Se(ze[0],L,1);Q.frustumCulled=!1;const j=Rt.root.clone();j.traverse(ot=>ot.visible=!0),E.add(j,Q);const st=new gs(1,1);e.setRenderTarget(st),E.overrideMaterial=Y,e.render(E,n),E.overrideMaterial=null,e.render(E,n),e.setRenderTarget(null),st.dispose(),Q.dispose(),Le=!0}const pe=hi(v);i.add(Dt,Rt.root,pe.root);const Ue=["0.0","1.0"].map(E=>new we({vertexShader:"varying vec2 coords;void main(){coords=uv;gl_Position=vec4(position,1.);}",fragmentShader:ni,defines:{POST_RAIN:E},uniforms:v,depthTest:!1,depthWrite:!1})),Be=new Ut(new hn(2,2),Ue[0]);Be.frustumCulled=!1,o.add(Be);let Qt=-999,lt=Go(1),qe=1,Te=1;const me=Ne(),ut=new Map,se=new rn,_e=new Qa,as=new Vs,ve=E=>new we({vertexShader:Cs,fragmentShader:Qo,uniforms:v,side:ms,colorWrite:!1,defines:{CAST:1,FIXED_KIND:E}}),Oe=ve(4),ct=new Ya(Y,[Oe,ve(8),Oe,ve(6)]);let is=-999,je=-1,Nt="empty",Xe=!1,Mt=!1;function vt(E,Q){A.reset(),E=Ea(E,m);const j=E===3;if(j!==(lt.quality===3)){Le=!1,K(j),Dt.geometry.dispose(),Dt.geometry=sn(f,j),j?(k=si(et),i.add(k.twigs),z=oi(),g=new gs(768,768,{depthTexture:new oo(768,768)}),v.irradiance.value=z.tex,v.probeOrigin.value=z.origin,v.dynamicMap.value=g.depthTexture):(k?.dispose(),k=void 0,z?.tex.dispose(),g?.dispose(),z=g=void 0,v.irradiance.value=v.dynamicMap.value=null);for(const rt of[...q,O,L,Z,J,ee,Bt,Y,...Ue])j?rt.defines.REAL=1:delete rt.defines.REAL,rt.needsUpdate=!0;b.dispose(),b.texture.type=j?ra:ca}D=new Ko,lt={...Go(E),...Q?.quality===3&&!m?{}:Q},v.filtering.value=lt.filtering,v.contactEnabled.value=lt.contact,v.shaftSamples.value=lt.shafts,v.reflectionSteps.value=lt.reflection,v.quality.value=E,Te=innerWidth/innerHeight,qe=Na(lt.resolution,innerWidth,innerHeight,devicePixelRatio),e.setPixelRatio(qe),e.setSize(innerWidth,innerHeight,!1),e.getDrawingBufferSize(M);const st=j?p.includes(lt.msaa)?lt.msaa:0:Math.min(e.capabilities.maxSamples,lt.msaa);b.samples!==st&&(b.dispose(),b.samples=st),b.setSize(M.x,M.y);const ot=Math.min(e.capabilities.maxTextureSize,lt.shadow);return v.shadowStep.value=1/ot,v.shadowSpan.value=j?Ga:ks,S.setSize(ot,ot),y.setSize(ot,ot),ct.cancel(),Nt="empty",e.initRenderTarget(y),_e.reset(),Qt=-999,v.farZ.value=lt.distance,{...lt,msaa:st,shadow:ot,width:M.x,height:M.y}}const rs=new Worker(new URL(""+new URL("grow.worker-CjOxfP0T.js",import.meta.url).href,import.meta.url),{type:"module"});let oe=Js(0,0,lt.distance);const Ge=new Set;function Ct(E){ut.has(E)||Ge.has(E)||(Ge.add(E),rs.postMessage({index:E,real:!!k}))}function ge(E,Q){for(let j=0;j<2;j++)Ra(Q.children[j].geometry);Q.children.forEach(j=>j.frustumCulled=!1),ut.set(E,Q),i.add(Q)}rs.onmessage=({data:{index:E,terrain:Q,plants:j,scales:st,sight:ot}})=>{if(Ge.delete(E),!oe.keeps(E)||ut.has(E))return;const rt=new Ht;rt.userData.sight=ot;for(const ft of Q)rt.add(new Ut(Ao(ft.data,ft.idx),et));j.forEach((ft,at)=>{const $=new Se(ze[at],et,ft.length/16);$.instanceMatrix.array.set(ft),rt.add($)}),rt.visible=!1,st&&k?.plant(rt,st),ge(E,rt)};function cs(E,Q,j){const st=j?At:mt;E.visible=Q<v.farZ.value&&Q>(j?-54:-30),E.renderOrder=1+Math.abs(Q+Xt/2),E.children[0].visible=!0;for(let rt=0;rt<st.length;rt++){const ft=E.children[rt];ft.material=st[rt]}E.children[1].visible=Q<lt.detail,E.children[4].visible=Q<lt.grass;const ot=lt.plants>0&&Q<lt.plants&&(lt.quality===3||Q>-22);for(let rt=0;rt<vo.length;rt++){const ft=E.children[rt+2];ft.geometry=ot?vo[rt]:ze[rt]}}function Bn(E,Q,j){oe=Js(E,j,v.farZ.value);const{low:st,high:ot,rear:rt,front:ft}=oe;for(const[at,$]of ut)oe.keeps(at)?(at<st||at>ot)&&($.visible=!1):(ct.active&&ct.uses($)&&(ct.cancel(),Qt=-999),k?.restore($),Xa($),ut.delete(at));for(let at=st;at<=ot;at++){const $=at*Xt-E,As=$<v.farZ.value&&$>(Q?-54:-30);if(!ut.has(at))if(As)ge(at,ja(at,et));else{Ct(at);continue}cs(ut.get(at),$,Q)}for(let at=rt;at<=ft;at++)(at<st||at>ot)&&Ct(at)}function qn(E){const Q=Js(xt,xt,v.farZ.value),j=new Map;for(let st=Q.low;st<=Q.high&&st*Xt<xt+v.farZ.value;st++){const ot=ut.get(st);if(!ot||st<oe.low||st>oe.high)return;j.set(st,ot)}for(const[st,ot]of j)cs(ot,st*Xt-xt,!0);Wo(xt,S.width,ct.origin),S.scissor.set(0,0,S.width,S.height),Yo(se,ct.origin,S.width,S.scissor),$s(j,se,!0),ct.start(j,v.eye.value,8,!0),Nt="building";for(const[st,ot]of j)cs(ot,st*Xt-E,!1)}function _n(E,Q,j,st,ot,rt=0){const ft=lt.quality===3;ft&&!t?.fixedResolution&&D.sample(performance.now())&&(e.setPixelRatio(qe*D.scale),e.getDrawingBufferSize(M),b.setSize(M.x,M.y)),(P!==E.splatter.revision||T.image.data!==E.splatter.pixels)&&(T.image.data=E.splatter.pixels,T.needsUpdate=!0,P=E.splatter.revision);const at=E.elapsed+rt*.3;v.clockTime.value=Q,v.brushTime.value=at,v.rain.value=Number(E.raining),Be.material=Ue[v.rain.value],v.brakePull.value=st,v.coating.value.set(E.coating.dust,E.coating.mud,E.coating.film);const{z:$,a:As,v:Xs,lean:Ts,steer:Do,air:Gs}=E,Ro=Et($),Eo=Math.atan(Ce($)*Math.cos(Ro)),ls=Xs/14,ye=G(Xs/5),hs=Math.min(ls,1.2)*j*(Gs>0?.07:Lt($)?.42:ue($)?1.55:1),Pe=hs*(.009*Math.sin(53*at)+.005*Math.sin(91*at)+.005*Math.cos(39*at)),Zs=Ro+E.yawError,ds=Zs+E.rearSlip;v.brushPath.value=E.brush.points,v.brushDir.value.set(Math.sin(ds),Math.cos(ds)),wa(E.brush.points,v.brushDir.value.x,v.brushDir.value.y,v.brushBounds.value);const No=4.3+2.7*G((Xs-8)/8),On=Math.atan2(B($+No)-B($)-As*.32,No),jn=Zs+(On-Zs)*E.assist*.65+Do*.074*ye+.32*E.rearSlip,Xn=Math.atan2(Ae($+7)-Ae($),7),Gn=.57*Eo+.43*Xn-.321+ye*.006*Math.sin(at*2)+Pe*.35-xi(Gs,E.vy)-st*.037*Math.min(1,ls),Co=(E.kick*.34+E.suspension)*j;v.eye.value.set(B($)+As+Ts*.44,E.y+1.42-.11*E.carve+ye*.007*Math.sin(at*2.5)+Pe-Co,$);const Fo=new V(Math.sin(ds)*.116,-.042,Math.cos(ds)*.116).multiplyScalar(E.balance);if(v.eye.value.add(Fo),v.basis.value=so(jn+ot.yaw,Gn+ot.pitch-E.balance*.049+E.pitch*.26-E.suspension*.2*j,Ts*.6+E.carve*Math.sign(E.bank)*.072+ye*.006*Math.sin(at*2.4)+Pe*.35),Sn(v.fork.value,Do,ye),v.steer.value=so(ds+Pe,Eo+.014*Math.cos($*1.5)*hs+Pe*1.55+E.pitch-E.suspension*.37,Ts+.012*Math.sin(at*13)*hs+Pe).transpose(),v.offset.value.set(-Ts*.28+ye*.006*Math.sin(at*2.2),.012*Math.cos(at*11)*hs+Pe+Co*.35,-.007*Math.sin(at*5)*hs).applyMatrix3(v.steer.value).sub(Fo),!Gs&&ye<1){me.copy(Ms).applyMatrix3(v.steer.value).add(v.eye.value).add(v.offset.value);const gt=it(me.z,me.x-B(me.z));v.offset.value.y+=(gt-me.y)*(1-ye)}const Io=.909+.064*Math.min(ls,1.4)+.03*G(E.flight/.26)+E.landingForce*.025*j;v.lens.value.set(Io*Math.max(1.12,Te),Io*Math.max(1,1.12/Te)),v.speed.value=ls,v.spin.value=E.roll;const Ws=E.finished?Un(E,rt):null;Mn(v.cranks.value,Ws?.crank??E.pedals.angle,Ws?.balance??E.balance,Ws?.compression??E.charge);const fs=E.impact?.parts,Ps=v.cranks.value;fs?v.kneeFlex.value.set(en(fs[2].body.rotation(),fs[3].body.rotation()),en(fs[6].body.rotation(),fs[7].body.rotation())):v.kneeFlex.value.set(tn(Ps[1],Ps[2]),tn(Ps[4],Ps[5])),t?.cpu("terrain");const De=!!E.impact||E.finished||Math.abs(ot.yaw)>.55;Bn($,De,ws[E.gate]),t?.cpu("submit");const Ft=Rt.draw(E,v.eye.value,Te,rt,ut),ne=E.impact;v.brokenRail.value=ne?.broken?.id??-1,v.crashTime.value=ne?ne.age+.001:0,v.fade.value=ne?G((ne.age-uo+.27)/.26):E.cooldown?G(E.cooldown/(E.cause==="reset"?.58:.32)):0,v.thump.value=E.landingForce*j,v.focusDepth.value=Ft?.distance??0,Ft&&(v.basis.value=so(Ft.yaw,Ft.pitch,ne?.046*Math.exp(-ne.age*5)*ne.side*j:0),v.lens.value.set(Ft.lens*Te,Ft.lens),v.speed.value=ne?Math.exp(-ne.age*7)*1.6:.31*ls),k?.update(ut,v.eye.value),k&&(k.twigs.visible=!1);const Zn=$<is||$-is>2;is=$;const Ds=Zn||!!Ft||Mt||De!==Xe||Qt<0||ct.active&&Nt!=="building"&&$-Qt>5,Rs=!!Ft&&!ft;if(Math.abs(Qt-$)>9||Mt!==!!Ft||De!==Xe||Rs&&Qt!==$||je!==v.brokenRail.value||ct.active&&Ds||$<Qt){const gt=Rs&&E.finished&&$===xt&&Nt==="ready"&&je===v.brokenRail.value;Nt="empty",ct.cancel(),_e.reset(),je=v.brokenRail.value,Xe=De,Mt=!!Ft,Qt=$;const Jt=Wo($,S.width,ct.origin,v.shadowSpan.value,ft?De?11:21:10);if(Ds&&v.shadowOrigin.value.copy(Jt),S.scissor.set(0,0,S.width,S.height),gt||(Yo(se,Jt,S.width,S.scissor,v.shadowSpan.value),$s(ut,se,!ft)),Ds&&ft)pe.root.visible=!1,Dt.visible=!1,z?.bake(ut,Jt),Rt.root.visible=!1,i.overrideMaterial=Y,t?.begin("shadow"),e.setRenderTarget(S),e.render(i,n),t?.end(),i.overrideMaterial=null;else if(!gt){const xe=ft?12:S.width>=4096&&xt-$>5?16:S.width>=3072?8:4;ct.start(ut,v.eye.value,Ds?1:xe,!ft)}}else!ft&&!De&&!ct.active&&Nt==="empty"&&$>xt-5&&Qt+9>=xt&&qn($);if(ct.active){const gt=v.eye.value,Jt=v.shadowOrigin.value;v.eye.value=ct.eye,v.shadowOrigin.value=ct.origin,ct.prepare(),e.autoClear=ct.first,t?.begin("shadow"),e.setRenderTarget(y),e.render(ct.scene,n),t?.end(),e.autoClear=!0,v.eye.value=gt,v.shadowOrigin.value=Jt;const xe=ct.advance();if(xe&&Nt==="building")Nt="ready";else if(xe&&!Rs){const Ze=S;S=y,y=Ze,v.sm.value=S.depthTexture,Jt.copy(ct.origin),z?.bake(ut,Jt)}}if(ft&&Za($,v.shadowOrigin.value,v.shadowOffset.value,De),Rs||g){pe.root.visible=!1,Dt.visible=!Ft,Rt.root.visible=!!Ft;for(const gt of ut.values())gt.userData.shown=gt.visible,gt.visible=!1;if(i.overrideMaterial=Y,g){if(v.dynamicOrigin.value.copy(v.eye.value),Ft){const gt=v.basis.value.elements;v.dynamicOrigin.value.addScaledVector(me.set(gt[2],gt[5],gt[8]),Ft.distance)}v.dynamicPass.value=!0,t?.begin("shadow"),e.setRenderTarget(g)}else S.scissorTest=_e.update(Rt.root,v.shadowOrigin.value,S.width,S.scissor),S.scissorTest||S.scissor.set(0,0,S.width,S.height),e.autoClear=!1,t?.begin("shadow"),e.setRenderTarget(S),e.copyTextureToTexture(y.depthTexture,S.depthTexture),e.setRenderTarget(S);e.render(i,n),t?.end(),e.autoClear=!0,i.overrideMaterial=null;for(const gt of ut.values())gt.visible=gt.userData.shown;S.scissorTest=!1,v.dynamicPass.value=!1}t?.cpu("particles"),pe.update(E,lt.rain,ut,v.eye.value,Q,lt.leaves),t?.cpu("submit"),Dt.visible=!Ft,k&&(k.twigs.visible=!0),Ha(se,v.eye.value,v.basis.value,v.lens.value,v.farZ.value);for(const gt of ut.values())if(gt.visible)for(let Jt=0;Jt<2;Jt++){const xe=gt.children[Jt];if(!xe.visible)continue;const Ze=xe.geometry;Ze.boundingBox||Ze.computeBoundingBox();const Yn=ft?as.copy(Ze.boundingBox).expandByScalar(.2):Ze.boundingBox;xe.visible=se.intersectsBox(Yn)}const Wn=$s(ut,se);t?.frame&&(t.frame.instances=Wn,t.frame.width=b.width,t.frame.height=b.height),t?.begin("main"),e.setClearColor(7701630,1),e.setRenderTarget(b),e.render(i,n),t?.end(),Le||ns(),he||(E.streams.active||le(e,n,new zn(Ss[0],!1)),he=!0),E.streams.active?(t?.begin("water"),v.scene.value=le(e,n,E.streams.active,se),t?.end()):v.scene.value=b.texture,t?.begin("post"),e.setRenderTarget(null),e.render(o,n),t?.end(),A.submitted()}return{draw:_n,resize:vt,hdr:m,ready:()=>W,canDraw:()=>A.ready()}}function xi(s,t){return s>0?I(-t*.009,-.03,.078):0}export{Si as L,zi as R,mn as a,Ve as b,I as c,ue as d,Ea as e,Ss as f,ws as g,Et as h,Ti as i,nn as j,jt as k,xt as l,Ei as m,ki as n,Lt as o,Go as p,Ri as q,Ai as r,U as s,Di as t,Pi as v,B as x};
