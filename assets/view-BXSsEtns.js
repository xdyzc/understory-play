const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./cityScene-Dgsr63cv.js","./engine-Bq0tdgZu.js","./physics-CBR0zTtM.js"])))=>i.map(i=>d[i]);
import{x as Tt}from"./physics-CBR0zTtM.js";import{V as O,M as Wt,a as bs,E as vs,Q as Yt,B as As,I as un,b as pn,c as Ee,d as ke,e as Ft,G as oe,f as us,W as Ws,D as Ho,R as hi,S as Xs,g as ve,h as Da,i as go,j as mn,F as di,k as fi,l as vn,L as ui,m as Pe,n as gn,o as me,p as _s,P as pi,q as Gs,r as Ia,C as Zs,s as mo,t as Ys,T as Ks,u as He,v as yn,w as mi,x as xn,y as La,O as wn,z as bn,A as kn,H as Mn,J as zn,K as Lo,U as Sn,N as An,X as Tn,Y as Rn}from"./engine-Bq0tdgZu.js";(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))i(o);new MutationObserver(o=>{for(const n of o)if(n.type==="childList")for(const a of n.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function s(o){const n={};return o.integrity&&(n.integrity=o.integrity),o.referrerPolicy&&(n.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?n.credentials="include":o.crossOrigin==="anonymous"?n.credentials="omit":n.credentials="same-origin",n}function i(o){if(o.ep)return;o.ep=!0;const n=s(o);fetch(o.href,n)}})();const ks=900,B=1/120,vi=[0,45,128,242,312,412,496,572,678,783,855],Ps=[[48.5,69.5],[513,538],[638,665]],oo=[35,152,202,558,747],gi=[102,285,477,611,693,815,875],Ce=5;function Fa(t){for(const e of oo){const s=t-e;if(s>=-Ce&&s<=0)return 1.05*((s+Ce)/Ce)**1.75;if(s>0&&s<3.5)return 1.05*(1-V(s/3.5))}return 0}const Ms=t=>oo.some(e=>t>=e-Ce&&t<=e),F=(t,e,s)=>Math.max(e,Math.min(s,t)),Ts=(t,e,s)=>t+(e-t)*s;function V(t){return t=F(t,0,1),t*t*(3-2*t)}function Rt(t){return()=>((t=Math.imul(1664525,t)+1013904223|0)>>>0)/4294967296}function ao(t){const e=t.length,s=[0],i=[0],o=[0],n=new Float64Array(e);for(let a=1;a<e;a++)s.push(t[a][0]-t[a-1][0]);for(let a=1;a<e-1;a++){const c=s[a],r=s[a+1],h=1/(2*(c+r)-c*i[a-1]);i.push(r*h),o.push((6*((t[a+1][1]-t[a][1])/r-(t[a][1]-t[a-1][1])/c)-c*o[a-1])*h)}for(let a=e-2;a>0;a--)n[a]=o[a]-i[a]*n[a+1];return a=>{let c=0,r=e-1;for(;r-c>1;){const f=c+r>>1;t[f][0]<a?c=f:r=f}const h=(a-t[c][0])/s[r],l=1-h;return t[c][1]*l+t[r][1]*h+((l**3-l)*n[c]+(h**3-h)*n[r])*s[r]**2/6}}function ee(t,e,s,i){const o=Math.ceil((s-t)/2);return Array.from({length:o+1},(n,a)=>[Ts(t,s,a/o),Ts(e,i,a/o)])}const at=ao([[-32,-4],[-10,-3],[0,0],[9,1],[17,-2.8],[24,-7.1],...ee(31,-7.2,46,1),[54,2.4],[60,2],[68,2],[77,5],[85,9.3],...ee(96,7,124,0),[139,5],...ee(146,4,175,-4.5),[186,-3.7],...ee(195,0,225,4),[242,-5],[260,-2],...ee(279,6,299,3),[320,-6],[333,0],[347,11],[360,2],[374,-7],[390,5],[402,9],[419,-6],[433,-11],[449,5],[464,9],...ee(473,2.8,489,-3),[500,0],[513,4],[538,4],...ee(552,2.5,578,-8.5),[587,-9],...ee(606,4.7,624,9),[635,6],[643,5],[665,5],[678,.2],...ee(687,-4.5,707,-4.4),[716,.7],[730,7.5],...ee(740,2.5,771,-4.2),[789,5],...ee(809,-5.4,829,-5.6),[843,3],[860,1],...ee(869,-3,889,-3),[900,1],[940,2]]),Pn=ao([[-32,7],[0,0],[11,-2],[21,-5.6],[31,-6.9],[39,-10.4],[46,-12],[50,-12.1],[55,-12.5],[65,-13.4],[69,-13.7],[73,-14.2],[82,-18.7],[92,-21],[98,-22.8],[103,-23.25],[112,-26.8],[121,-30],[137,-33],[160,-37],[190,-42]]),En=ao([[124,-30],[137,-33],[155,-37],[180,-46],[218,-54],[266,-66],[301,-73],[326,-80],[372,-88],[420,-98],[460,-105],[501,-114],[515,-116],[536,-118],[558,-124],[589,-132],[626,-141],[637,-143],[664,-145],[690,-150],[725,-161],[755,-166],[795,-178],[820,-182],[855,-190],[898,-203],[942,-211]]);function $s(t){if(t<137)return Pn(t)+Fa(t);let e=En(t)+Fa(t);for(const s of gi)s<140||Math.abs(t-s)>7||(e+=1.12*Math.exp(-(((t-s)/3.1)**2)));return e}const io=[[124,1.26,1],[505,1.63,-1]].map(([t,e,s])=>({z:t,width:e,dir:s,x:at(t),y:$s(t)-.105})),yi=[];for(const t of io)for(let e=Math.floor(t.z-7);e<=t.z+7;e++)yi[e]=t;const ma=t=>yi[Math.floor(t)];function Je(t,e){const s=e-t.x,i=t.z+.23*Math.sin(s*.81+t.z)+.105*Math.sin(s*1.63-t.z),o=t.width*(1+.093*Math.cos(s*1.37+t.z)+.05*Math.sin(s*3-t.z));return{center:i,width:o,level:t.y-.008*t.dir*s}}function ge(t,e){const s=ma(t);if(!s||Math.abs(e-s.x)>9)return 100;const i=Je(s,e);return Math.abs(t-i.center)-i.width}function va(t,e,s){const{center:i,width:o,level:n}=Je(t,e),a=Math.abs(s-i)/o,c=.006*Math.sin(9*e+5*s)*Math.sin(7*s-e)+.009*Math.sin(3*e-4*s);return n-.067+.069*Math.min(1.6,a)**3+c-.024*V((Math.sin(2*e+s)*Math.cos(s*3)-.45)*2)}function xi(t,e,s){const i=ma(e);if(!i)return t;const o=at(e)+s,n=ge(e,o);if(n>4.5)return t;const a=V((9.2-Math.abs(o-i.x))/1.8),c=e>i.z?6:5.2,r=V((c-Math.abs(e-i.z))/(c-i.width-.65)),h=va(i,o,e),l=Je(i,o).level+.052+.022*Math.sin(o*4+e)*V((Math.abs(s)-1.5)/2);return Ts(t,Ts(h,l,V((n-.05)/.35)),a*r)}const wi=t=>ma(t)?(Dt(t+.65)-Dt(t-.65))/1.3:($s(t+1)-$s(t-1))/2,Ze=t=>Math.atan((at(t+.6)-at(t-.6))/1.2),bi=t=>(Ze(t+1.25)-Ze(t-1.25))/2.5,ye=t=>Ps.some(([e,s])=>t>=e&&t<=s);function Cn(t){for(const[e,s]of Ps)if(t>e&&t<s)return V((t-e)/5)*V((s-t)/5);return 0}const ki=-80,Fo=Float32Array.from({length:4401},(t,e)=>{const s=ki+e*.25,i=(Ze(s+3.6)-Ze(s-3.6))/7.2;let o=V((Math.abs(i)-.012)/.079);for(const[n,a]of Ps)o*=V(Math.max(n-s,s-a)/4);for(const n of oo)o*=V(Math.max(n-Ce-s,s-n-1)/3.5);return Math.sign(i)*o});function Mi(t){const e=F((t-ki)*4,0,Fo.length-2),s=Math.floor(e);return Ts(Fo[s],Fo[s+1],e-s)}function Qs(t,e){const s=Mi(t),i=F(-Math.sign(s)*e,-1.6,2.3);return Math.abs(s)*(.095*i+.195*Math.max(0,i+.16)**2-.005)}function Nn(t,e){return Math.atan((Qs(t,e-.05)-Qs(t,e+.05))/.1)}function Et(t){return ye(t)?1.08:(1.39+.1*Math.sin(t*.35)+.08*Math.sin(t*.78)+Math.min(.55,Math.abs(bi(t))*4)+.19*Math.abs(Mi(t))+(t>319&&t<500?.28:0))/Math.cos(Ze(t))}function Dt(t,e=0){return xi(zi(t,e),t,e)}function zi(t,e){return $s(t)+(ye(t)?0:(.028*Math.sin(t*1.1)+.009*Math.sin(t*2.3)+.018*e*e+Qs(t,e))*V(Math.min(...Ps.map(([s,i])=>Math.max(s-t,t-i,0)))/2))}function ae(t,e){const s=Math.abs(e)-Et(t),i=at(t)+e,o=.42+.21*Math.sin(t*.51+i*.32)+.24*Math.sin(i*1.18-t*.57)+.13*Math.cos(i*2.8+t*.66)*Math.sin(2.22*t);return xi(zi(t,F(e,-2.3,2.3))+V((s+.21)/1.9)*(o+Math.min(10,Math.abs(e))*(.18+.14*Math.sin(.092*t+.16*i)+.16*Math.sign(e)*Math.sin(.16*t)))-Cn(t)*(5+Math.sin(i*.6)+Math.sin(t*.45)),t,e)}const Js=t=>t>320&&t<500,Dn=t=>t<140?"林间小径":t<320?"风切长坡":t<500?"碎石回弯":t<700?"峡谷栈桥":"翠谷冲刺",Si=Array.from({length:12},(t,e)=>{const s=329+e*14.3;return{z:s,a:(e%2?1:-1)*(Et(s)-.12),r:.39+e%3*.057}}),Ai=Array.from({length:260},(t,e)=>{const s=3.5*e+2;return{z:s,a:(e%2?1:-1)*(Et(s)+.59+.48*Math.sin(e*2.37)**2),r:.23+.18*Math.sin(e*4.6)**2}}).filter(({z:t,a:e})=>!ye(t)&&ge(t,at(t)+e)>.45),no={id:"forest",name:"林间速降",difficulty:"中级",drop:203,length:ks,gates:vi,ramps:oo,jumps:gi,xAt:at,elevation:$s,slope:wi,heading:Ze,curve:bi,half:Et,track:Dt,hill:ae,bankHeight:Qs,bankAngle:Nn,gravel:Js,onBridge:ye,onRamp:Ms,section:t=>Dn(t),trees:Ai,rocks:Si,fords:io},Ao=new O(0,-1.061,-.084),Ne=.172,We=.397,yo=.382;class In{angle=0;rate=0;reset(){this.angle=this.rate=0}advance(e,s,i,o,n){const a=!o&&!n&&i<.18&&s>.04&&e>.08,c=a?Math.min(10.6,2.1+e*.58)*(.56+.44*s):0;if(this.rate+=F(c-this.rate,-B*42,B*21),this.angle+=this.rate*B,!a&&this.rate===0){const r=Math.round(this.angle/Math.PI)*Math.PI-this.angle;this.angle+=F(r,-B*6,B*6)}this.angle%=2*Math.PI}}function Ti(t,e,s,i){const o=new O(.136*t,-Ne*t*Math.sin(e),Ne*t*Math.cos(e)).add(Ao),n=.09*t*Math.sin(e-.65),a=new O(0,.091,-.073).applyAxisAngle(new O(1,0,0),n).add(o),c=new O(.116*t,-.469-.055*i,-.224+.057*s),r=a.clone().sub(c),h=r.length();r.normalize();const l=(h*h+We*We-yo*yo)/(2*h),f=new O(.128*t,0,1).projectOnPlane(r).normalize(),u=c.clone().addScaledVector(r,l).addScaledVector(f,Math.sqrt(Math.max(0,We*We-l*l)));return{hip:c,knee:u,ankle:a,pedal:o,tilt:n}}function Ri(t,e,s,i){t[0].makeRotationX(e).setPosition(Ao);for(const o of[-1,1]){const{hip:n,knee:a,ankle:c,pedal:r,tilt:h}=Ti(o,e,s,i),l=a.clone().sub(n).normalize(),f=c.clone().sub(a).normalize(),u=f.clone().cross(l).normalize(),d=o<0?1:4;t[d].makeBasis(u,l,u.clone().cross(l)).setPosition(n),t[d+1].makeBasis(u,f,u.clone().cross(f)).setPosition(a),t[d+2].makeRotationX(h).setPosition(r)}}const st=161,le=55,kt=.1,be=st*le,ps=2*B,Va=ps/kt,Vo=9.81,qt=()=>new Float32Array(be);function ga(t){const e=Rt(t.z*3919),s=[];for(let i=0;i<65;i++){const o=t.x+(e()-.5)*14.8,n=Je(t,o),a=n.center+(e()*2-1)*n.width;if(Math.abs(o-at(a))<1.42)continue;const c=.09+.21*e()**2;s.push({x:o,z:a,y:va(t,o,a)-.018,rx:c,rz:c*(.63+.53*e()),ry:c*(.55+.33*e())})}return s}const Ba=new WeakMap;function Pi(t){const e=Ba.get(t);if(e)return e;const s={bed:qt(),dry:new Float64Array(be),wet:new Float64Array(be)},i=t.x-(st-1)*kt/2,o=t.z-(le-1)*kt/2,n=ga(t);for(let a=0;a<be;a++){const c=i+a%st*kt,r=o+Math.floor(a/st)*kt;let h=va(t,c,r);for(const f of n){const u=1-((f.x-c)/f.rx)**2-((f.z-r)/f.rz)**2;u>0&&(h=Math.max(h,f.y+f.ry*Math.sqrt(u)))}s.bed[a]=h-t.y;const l=Je(t,c).level;s.dry[a]=Math.max(0,l-h),s.wet[a]=Math.max(0,l+.021-h)}return Ba.set(t,s),s}function Ln(){for(const t of io)Pi(t)}class Ei{constructor(e,s){if(this.ford=e,this.rain=s,this.x0=e.x-(st-1)*kt/2,this.z0=e.z-(le-1)*kt/2,s){const n=ga(e),a=Rt(317*e.z),c=(r,h,l)=>this.wakes.push({x:(r-this.x0)/kt,z:(h-this.z0)/kt,radius:l/kt,period:.74+a()*.91,offset:a()*2,spin:1.3+a()*1.5});for(const r of n)r.ry>.08&&c(r.x+e.dir*r.rx,r.z,.24+r.rx);for(let r=0;r<13;r++){const h=e.x+(r-6)*.47+a()*.24;c(h,Je(e,h).center+(a()-.5)*e.width*1.42,.44+a()*.31)}}const i=Pi(e);this.bed.set(i.bed);const o=s?i.wet:i.dry;this.rest.set(o),this.depth.set(this.rest);for(let n=0;n<be;n++)this.qx[n]=o[n]*this.current}depth=qt();qx=qt();qz=qt();foam=qt();bed=qt();displaced=qt();rest=qt();dh=qt();du=qt();dv=qt();bubbles=qt();u=qt();v=qt();speed=qt();x0;z0;time=0;surfaceRevision=0;phase=0;wakes=[];stir(){for(const e of this.wakes){const s=this.time/e.period+e.offset,i=s%1,o=e.x+this.ford.dir*i*e.radius*1.65,n=e.z+.32*e.radius*Math.sin(s*2.31),a=e.spin*Math.sin(Math.PI*s)*ps,c=e.radius;for(let r=Math.max(1,Math.ceil(n-c));r<=Math.min(le-2,n+c);r++)for(let h=Math.max(1,Math.ceil(o-c));h<=Math.min(st-2,o+c);h++){const l=r*st+h,f=(h-o)/c,u=(r-n)/c,d=1-f*f-u*u;if(d<=0||this.depth[l]<.008)continue;const p=a*d*d*Math.abs(this.qx[l]);this.du[l]-=p*u,this.dv[l]+=p*f}}}get current(){return this.ford.dir*(this.rain?.82:.34)}sample(e,s){const i=(e-this.x0)/kt,o=(s-this.z0)/kt;if(i<0||o<0||i>=st-1||o>=le-1)return{depth:0,vx:0,vz:0};const n=Math.floor(i),a=Math.floor(o),c=n+a*st,r=i-n,h=o-a,l=d=>(d[c]*(1-r)+d[c+1]*r)*(1-h)+(d[c+st]*(1-r)+d[c+st+1]*r)*h,f=l(this.depth),u=Math.max(.002,f);return{depth:f,vx:l(this.qx)/u,vz:l(this.qz)/u}}tyre(e,s,i,o,n,a){this.surfaceRevision++;const c=(e-this.x0)/kt,r=(s-this.z0)/kt,h=Math.sin(i),l=Math.cos(i);for(let f=Math.max(1,Math.floor(r)-3);f<=Math.min(le-2,r+3);f++)for(let u=Math.max(1,Math.floor(c)-3);u<=Math.min(st-2,c+3);u++){const d=f*st+u,p=this.depth[d];if(p<5e-4)continue;const m=(u-c)*kt,M=(f-r)*kt,k=m*l-M*h,x=m*h+M*l,w=Math.max(0,1-(k/.112)**2-(x/.224)**2);this.displaced[d]=Math.max(this.displaced[d],.055*w);const S=Math.max(0,1-(k/.235)**2-(x/.27)**2)*Math.min(1.35,o*.065+a),v=S*(k*4.6-n*.42),y=S*(.24+a*x*3);this.qx[d]+=p*(l*v+h*y),this.qz[d]+=p*(l*y-h*v),this.foam[d]=Math.min(1,this.foam[d]+S*(.67+.33*Math.abs(n)))}}tick(){if(++this.phase%2)return;this.time+=ps,this.surfaceRevision++;const{depth:e,qx:s,qz:i,bed:o,displaced:n,dh:a,du:c,dv:r,u:h,v:l,speed:f,foam:u,bubbles:d}=this;a.fill(0),c.fill(0),r.fill(0),d.fill(0);for(let x=0;x<be;x++){const w=1/Math.max(.001,e[x]);h[x]=F(s[x]*w,-1.45,1.45),l[x]=F(i[x]*w,-1.45,1.45),f[x]=Math.sqrt(Vo*e[x])}for(const x of[1,st]){const w=x===1?h:l,S=x===1?c:r;for(let v=0;v<be-x;v++){const y=v+x;if(!e[v]&&!e[y]||x===1&&y%st===0)continue;const z=o[y]+n[y]-o[v]-n[v],g=Math.max(0,e[v]-Math.max(0,z)),T=Math.max(0,e[y]+Math.min(0,z));if(!g&&!T)continue;const P=Math.max(Math.abs(w[v])+f[v],Math.abs(w[y])+f[y]),A=Va*.5*(g*(w[v]+P)+T*(w[y]-P)),b=A>0?v:y,R=A*h[b],C=A*l[b],D=A*u[b];a[v]-=A,a[y]+=A,c[v]-=R,c[y]+=R,r[v]-=C,r[y]+=C,d[v]-=D,d[y]+=D;const I=.25*Vo*Va*(g*g-T*T);S[v]+=I,S[y]+=I}}const p=this.rain?.2:.66;this.rain&&this.stir();const m=this.rain?ps*Vo*.0125*this.ford.dir:0,M=this.time+this.ford.z,k=this.current*(this.rain?1+.095*Math.sin(M*2.4+.85*Math.sin(M*1.27))+.054*Math.sin(M*4.87):1);for(let x=0;x<be;x++){const w=x%st;if(!w||w===st-1){const y=!w==this.ford.dir>0,z=x+(w?-1:1);e[x]=y?this.rest[x]:.92*e[z]+.08*this.rest[x],s[x]=e[x]*(y?k:h[z]),i[x]=y?0:e[x]*l[z],u[x]=y?0:u[z];continue}const S=Math.max(0,e[x]+a[x]);if(u[x]=S<.002?0:F((u[x]*e[x]+d[x])*.979/S+Math.max(0,a[x]-.002)*5,0,1),this.rain&&S>.006&&x>=st&&x<be-st){const y=F((Math.abs(h[x])+.35*Math.abs(l[x]))/Math.max(.32,f[x])-.55,0,1),z=Math.max(0,h[x-1]-h[x+1]+l[x-st]-l[x+st]),g=Math.abs(h[x+st]-h[x-st])+Math.abs(l[x+1]-l[x-1]),T=y*(.47+2.8*g)+2.4*z;u[x]+=(1-u[x])*Math.min(.18,T*ps)}const v=S<5e-4?0:1/(1+ps*p*Math.hypot(h[x],l[x])*.07/Math.max(.01,S));s[x]=F((e[x]*h[x]+c[x]+S*m)*v,-1.4*S,1.4*S),i[x]=F((e[x]*l[x]+r[x])*v,-1.4*S,1.4*S),e[x]=S}n.fill(0)}}class Fn{active;update(e,s){const i=io.find(o=>o.z-e<35&&e-o.z<14);i?(this.active?.ford!==i||this.active.rain!==s)&&(this.active=new Ei(i,s)):this.active=void 0}at(e,s){const i=this.active;return i&&Math.abs(i.ford.z-s)<2.7&&ge(s,e)<.35?i:void 0}}const to=new O(0,-1.418,.71),Vn=new O(0,-.522,.41).sub(to).normalize(),Bn=new Wt;function Ci(t,e,s){return t.setFromMatrix4(Bn.makeRotationAxis(Vn,e*(.43-.27*s)))}const vt=(t=0,e=0,s=0)=>new O(t,e,s),pe=128,gs=4*pe,Wo=144,ys=[.58,We,yo,.2,We,yo,.2,.55,.43,.115,.55,.43,.115,.26],xo=[.159,.096,.082,.062,.096,.082,.062,.1,.079,.061,.1,.079,.061,.149],Ni=t=>ys[t]+2*xo[t],Xo=[[vt(0,-1.061,-.084),vt(0,-.86,.234),.041],[vt(0,-1.061,-.084),vt(0,-.61,-.317),.027],[vt(0,-.61,-.42),vt(0,-.61,-.214),.079],[vt(0,-.81,.031),vt(0,-.52,.41),.035]];function Di(t,e){return(e+xo[t])/Ni(t)}const ms=(t,e,s,i=vt(1))=>{const o=s.clone().sub(e).normalize(),n=i.clone().projectOnPlane(o).normalize();return t.makeBasis(n,o,n.clone().cross(o)).setPosition(e)},Zo=(t,e)=>e.sub(to).applyMatrix3(t).add(to);function $o(){return Array.from({length:ys.length+Xo.length},()=>new Wt)}function Ii(t,e){ms(t[0],vt(0,-.47,-.225),vt(0,-.041,.203)),ms(t[13],vt(0,-.041,.203),vt(0,.268,.306));for(const s of[-1,1]){const i=s<0?7:10,o=vt(.238*s,-.237,-.206),n=vt(.568*s,-.654,.051),a=Zo(e,vt(.37*s,-.504,.355)),c=Zo(e,vt(.313*s,-.478,.456));ms(t[i],o,n),ms(t[i+1],n,a),ms(t[i+2],a,c)}}function Oa(t,e,s,i){const o=e.x-t.x,n=e.y-t.y,a=e.z-t.z,c=o*o+a*a,r=t.x*o+t.z*a,h=t.x*t.x+t.z*t.z-i*i,l=t.y-F(t.y,0,s);if(h+l*l<=0)return 0;let f=2;const u=r*r-c*h;if(c>1e-12&&u>=0){const p=(-r-Math.sqrt(u))/c;p>=0&&t.y+p*n>=0&&t.y+p*n<=s&&(f=p)}const d=c+n*n;if(d>1e-12)for(const p of[0,s]){const m=t.y-p,M=r+m*n,k=M*M-d*(h+m*m);if(k>=0){const x=(-M-Math.sqrt(k))/d;x>=0&&x<f&&(f=x)}}return f}const Li=.45;class On{position=vt();velocity=vt();life=0;size=0}class Un{pixels=new Uint8Array(gs**2);revision=0;drops=Array.from({length:Wo},()=>new On);treads=[{load:0,budget:0},{load:0,budget:0}];pending=[];rnd=Rt(42031);next=0;rinse=0;frames=$o();previous=$o();start=vt();end=vt();strike=vt();fork=new bs;bike=new Wt;lastOrigin=vt();initialized=!1;roll=0;clearFlight(){this.pending.length=0,this.initialized=!1;for(const e of this.treads)e.load=e.budget=0;for(const e of this.drops)e.life=0}reset(){this.clearFlight(),this.rnd=Rt(42031),this.rinse=this.next=0,this.pixels.fill(0),this.revision++}mark(e,s,i,o){const n=this.rnd,a=.5+Math.atan2(s.x,s.z)/(2*Math.PI),c=Di(e,s.y),r=e%4*pe,h=Math.floor(e/4)*pe,l=i*F(.94+o*.082,1,2.45),f=pe*l/(2*Math.PI*xo[e]),u=pe*l/Ni(e);for(let d=0;d<5;d++){const p=d===0?1:.13+.25*n(),m=pe*a+(d?(n()-.5)*f*5:0),M=pe*c+(d?(n()-.5)*u*5:0),k=Math.max(.71,f*p),x=Math.max(.71,u*p);for(let w=Math.max(0,Math.floor(M-x));w<=Math.min(pe-1,M+x);w++)for(let S=Math.floor(m-k);S<=m+k;S++){const v=((S-m)/k)**2+((w-M)/x)**2;if(v>1)continue;const y=(h+w)*gs+r+(S+pe)%pe,z=F((1.1-v)*3,0,1)*(.63+.36*n());this.pixels[y]+=Math.ceil((255-this.pixels[y])*z)}}this.revision++}pickup(e,s,i,o){const n=this.treads[e],a=i.v*B,c=s?.water??0,r=s?.mud??0,h=(1-n.load)*r*(1-Math.exp(-a*3-o));n.load+=h,n.load*=Math.exp(-a*(.39+c*.84)-B*.18);const l=n.load*(1+.63*i.slide+.42*c)*V(i.v/7);for(n.budget+=l*(a*12+12*o);n.budget>=1;){n.budget--;const f=e===0&&this.rnd()<.095+.35*c+.17*i.slide+.23*o,u=e===0?f?1.02+this.rnd()*.73:.28+this.rnd()*1.03:1.94+this.rnd()*.94,d=f?.58+.22*c+.08*o:.22+.13*i.slide+.11*c+.17*o;this.pending.push({wheel:e,angle:u,release:u,size:.0027+(f?.005:.0095)*this.rnd()**2,spread:d}),n.load*=.973}}advance(e,s,i,o){const n=Ze(e.z)+e.yawError+e.rearSlip,a=-Math.atan(wi(e.z)*Math.cos(n))-e.pitch,c=vt(at(e.z)+e.a,e.y+1.418,e.z);this.bike.makeRotationFromEuler(new vs(a,n,-e.lean,"YXZ")).setPosition(c),Ci(this.fork,e.steer,V(e.v/5));const r=this.previous;this.previous=this.frames,this.frames=r,Ri(this.frames,e.pedals.angle,e.balance,e.charge),Ii(this.frames,this.fork);for(const f of[3,6])this.frames[f].multiply(new Wt().makeRotationX(Math.PI/2).setPosition(0,.048,-.14));for(const[f,[u,d]]of Xo.entries())ms(this.frames[ys.length+f],u,d);for(const f of this.frames)f.premultiply(this.bike).invert();const h=this.initialized?Math.max(0,e.roll-this.roll):0,l=c.clone().sub(this.lastOrigin).multiplyScalar(1/B);if(this.initialized=!0,this.roll=e.roll,this.lastOrigin.copy(c),this.rinse+=B*.012+(s?.water??0)*(.003*e.v*B+.05*o),this.rinse>=.035){const f=Math.exp(-this.rinse);for(let u=0;u<this.pixels.length;u++)this.pixels[u]*=f;this.rinse=0,this.revision++}for(const f of this.drops){if(f.life<=0)continue;const u=this.end.copy(f.position).addScaledVector(f.velocity,B);f.life-=B,f.velocity.multiplyScalar(1-.33*B),f.velocity.y-=9.81*B;let d=1.00001,p=-1;for(let m=0;m<this.frames.length;m++){const M=this.start.copy(f.position).applyMatrix4(this.previous[m]),k=this.strike.copy(u).applyMatrix4(this.frames[m]),x=Xo[m-ys.length],w=x?Oa(M,k,x[0].distanceTo(x[1]),x[2]+f.size):Oa(M,k,ys[m],xo[m]+f.size);w<d&&(d=w,p=m)}if(p>=ys.length)f.life=0;else if(p>=0){const m=this.start.copy(f.position).applyMatrix4(this.previous[p]),M=this.strike.copy(u).applyMatrix4(this.frames[p]),k=M.distanceTo(m)/B;this.mark(p,m.lerp(M,d),f.size,k),f.life=0}else(u.y<e.y-.14||u.z<e.z-2.2)&&(f.life=0);f.position.copy(u)}for(let f=this.pending.length-1;f>=0;f--){const u=this.pending[f];if(u.angle-=h,u.angle>0||(this.pending[f]=this.pending[this.pending.length-1],this.pending.pop(),e.v<1.2))continue;const d=this.drops[this.next++%Wo],p=u.release,m=Math.sin(p),M=Math.cos(p),k=this.rnd()-.5,x=d.position.set(k*.075,-1.048-.37*M,(u.wheel===0?.71:-.526)-.37*m),w=e.v*(.74+.27*this.rnd()),S=d.velocity.set(k*2*u.spread*w,w*m,-w*M);u.wheel===0&&(Zo(this.fork,x),S.applyMatrix3(this.fork)),x.applyMatrix4(this.bike);const v=S.length();S.transformDirection(this.bike).multiplyScalar(v).add(l),d.life=Li,d.size=u.size}this.pickup(0,s,e,o),this.pickup(1,i,e,o)}}const wo=11;function qn(t,e,s,i){let o=t[0]+e*.84,n=o,a=t[2]+s*.84,c=a;for(let r=0;r<t.length;r+=4)o=Math.min(o,t[r]),n=Math.max(n,t[r]),a=Math.min(a,t[r+2]),c=Math.max(c,t[r+2]);i[0]=o-.8,i[1]=a-.8,i[2]=n+.8,i[3]=c+.8}class _n{points=new Float32Array(wo*4);ticks=0;clear(){this.points.fill(0),this.ticks=0}record(e,s,i,o){const n=this.points;if(this.ticks++%6===0&&n.copyWithin(4,0,n.length-4),n[0]=e,n[1]=s,n[2]=i,n[3]=o+B,this.ticks===1)for(let a=4;a<n.length;a+=4)n.copyWithin(a,0,4)}}const Ua=[[0,"roof"],[32,"race"],[41,"roof"],[58,"stairs"],[70,"roof"],[78,"stairs"],[90,"concrete"],[112,"asphalt"],[160,"alley"],[184,"stairs"],[200,"alley"],[224,"stairs"],[244,"market"],[254,"stairs"],[270,"alley"],[296,"stairs"],[316,"market"],[326,"stairs"],[344,"alley"],[390,"market"],[422,"stairs"],[440,"market"],[496,"race"],[508,"asphalt"],[568,"alley"],[582,"stairs"],[600,"concrete"],[632,"stairs"],[650,"concrete"],[658,"stairs"],[676,"roof"],[694,"race"],[713,"roof"],[741,"stairs"],[765,"concrete"],[769,"stairs"],[793,"concrete"],[797,"stairs"],[821,"concrete"],[859,"stairs"],[877,"roof"],[882,"stairs"],[900,"alley"],[916,"stairs"],[930,"alley"],[942,"stairs"],[958,"race"],[972,"asphalt"]],eo=1080,Rs=.4,Xe=.154,jn={stairs:Xe/Rs,roof:.083,concrete:.19,alley:.154,market:.118,race:.125,asphalt:.133},ya=Ua.map(([t,e],s)=>({start:t,kind:e,end:Ua[s+1]?.[0]??eo,y:0,grade:jn[e]})),xa=t=>t.end-t.start,Gn=ya.reduce((t,e)=>t+(e.kind==="stairs"?0:xa(e)*e.grade),0),Yn=ya.reduce((t,e)=>t+(e.kind==="stairs"?xa(e)*e.grade:0),0);let qa=0;const Fi=[];for(const t of ya){t.kind!=="stairs"&&(t.grade*=(228-Yn)/Gn),t.y=qa,qa-=xa(t)*t.grade;for(let e=t.start;e<t.end;e++)Fi.push(t)}const $e=t=>Fi[F(Math.floor(t),0,eo-1)],Qo=ao([[-40,0],[0,0],[16,1],[26,-1],[32,-1.6],[41,-1],[54,0],[63,.6],[80,3],[92,2],[108,-4],[126,-9],[143,-3],[155,3],[165,6.5],[176,-1.8],[184,-4],[200,-3],[209,2.5],[217,6.5],[226,3],[243,-2],[250,-5],[257,-4],[269,-.2],[281,6.5],[294,-1],[307,-5],[315,-4.2],[323,1.8],[333,5],[344,4],[356,-4],[365,-6],[378,2.8],[390,0],[399,-4],[411,4.6],[423,4],[440,-2],[453,-6.8],[469,4.65],[478,7.55],[489,4.45],[496,2.4],[505,.4],[524,-5],[543,-8],[561,3],[572,7],[584,3],[600,-1],[615,-6],[631,1],[647,4],[655,1],[671,-4],[684,3],[690,7],[699,7],[706,5.4],[728,.2],[741,-2],[766,-1],[792,2],[822,1],[841,-9.15],[855,-4],[872,3],[880,4],[892,-2],[903,-5],[915,2],[929,5],[938,1],[947,-3],[961,-4],[984,-7],[1009,0],[1034,9],[1058,7],[1080,2],[1110,-2],[1150,-3]]),wa=[39,504,707],Kn=[0,51,148,211,280,365,447,554,615,686,733,840,963],Hn=t=>wa.some(e=>t>=e-5&&t<=e);function bo(t){if(t>eo)return-228-(t-eo)*.026;const e=$e(t),s=e.y-(t-e.start)*e.grade;for(const i of wa){const o=t-i;if(o>=-5&&o<3.5)return s+.84*(o<=0?((o+5)/5)**1.8:1-V(o/3.5))}return s}const Jo=t=>Math.atan((Qo(t+.6)-Qo(t-.6))/1.2),Wn=t=>(bo(t+1)-bo(t-1))/2,Vi=t=>(Jo(t+1.25)-Jo(t-1.25))/2.5,Xn=ao([[-40,2.8],[0,2.7],[36,2.1],[63,2.35],[85,2],[104,2.5],[127,3],[145,2.7],[166,1.65],[182,2],[200,2],[214,1.93],[236,1.65],[257,1.94],[272,1.8],[287,1.5],[304,1.8],[324,1.68],[342,1.6],[364,1.35],[386,1.9],[405,2.3],[430,1.85],[456,2.15],[486,2.7],[503,2.35],[521,3],[551,2.93],[577,1.85],[590,1.74],[614,2.83],[646,2.12],[670,1.97],[692,2.24],[709,2.06],[737,2.45],[780,2.33],[810,2.3],[836,3],[867,1.81],[896,1.87],[910,1.52],[937,1.85],[959,2.34],[980,3],[1050,3],[1120,3]]),Es=t=>F(Xn(t),1.3,3),Zn=[{start:208,apex:216,end:224,side:1,lift:.74,name:"里巷回头弯"},{start:443,apex:453,end:461,side:-1,lift:1.03,name:"印厂入口"},{start:464,apex:475,end:486,side:1,lift:1.12,name:"印厂出口"},{start:686,apex:694,end:702,side:1,lift:.98,name:"临崖飞坡"},{start:828,apex:841,end:855,side:-1,lift:1.26,name:"长阶回旋弯"}],Bi=t=>Zn.find(e=>t>=e.start&&t<e.end),ta=.25,v0=.25;function vo(t,e){const s=Bi(t);if(s){const o=V((t-s.start)/(s.apex-s.start-1.5))*V((s.end-t)/(s.end-s.apex-1.5)),n=F((s.side*e/Es(t)-ta)/(1-ta),0,1);return s.lift*o*n*n}return t<=514||t>=563?0:V((t-514)/6)*V((563-t)/7)*.08*Math.max(0,-F(Vi(t)*85,-1,1)*e-.42)**2}const ko=(t,e=0)=>bo(t)+vo(t,e),_a={id:"city",name:"山城速降",difficulty:"高级",drop:228,length:eo,gates:Kn,ramps:wa,jumps:[],xAt:Qo,heading:Jo,curve:Vi,slope:Wn,elevation:bo,half:Es,track:ko,hill:ko,bankHeight:vo,bankAngle:(t,e)=>Math.atan((vo(t,e-.05)-vo(t,e+.05))/.1),gravel:()=>!1,onBridge:()=>!1,onRamp:Hn,trees:[],rocks:[],fords:[],section:t=>t<160?"云顶出发":t<390?"老城迷巷":t<600?"市井飞驰":t<900?"悬城极限":"滨江冲刺"},ba=t=>t>=352&&t<369||t>=569&&t<581||t>=610&&t<626,$n=t=>$e(t).start===184||$e(t).start===254,Oi=(t,e)=>$n(t)&&e>Es(t)-.85,Ui=(t,e)=>$e(t).kind==="stairs"&&!Oi(t,e),g0=Rs,y0=Xe;function Qn(t,e){if(!Ui(t,e))return ko(t,e);const s=$e(t),i=(t-s.start)/Rs,o=Math.floor(i),n=s.y-(o+.5)*Xe,a=(i-o)*Rs,c=.373;return Math.max(n,n+(o?Xe:Xe*.5)+Math.sqrt(Math.max(0,c*c-a*a))-c)}class ja{height=0;speed=0;hit=0;contact=!0;count=0;wasOn=!1;reset(){this.speed=this.hit=this.count=0,this.contact=!0,this.wasOn=!1}update(e,s,i,o,n){const a=o&&Ui(e,s),c=Qn(e,s);return this.hit*=Math.exp(-B*38),!a||!this.wasOn?(this.height=c,this.speed=a?-i*Xe/Rs:0,this.wasOn=a,this.contact=o,this.hit=0,0):(this.speed-=(17+n*26)*B,this.height+=this.speed*B,this.height<=c?(!this.contact&&this.speed<-.32&&(this.hit=F(-this.speed*.115,0,1),this.count++),this.contact=!0,this.height=c,this.speed=-i*Xe/Rs*.86):this.contact=!1,F(this.height-ko(e,s),-.065,.105))}}const qi={roof:{grip:1,wet:.82,drag:.06,texture:.62,volume:.095},stairs:{grip:.88,wet:.71,drag:.46,texture:1.3,volume:.144},asphalt:{grip:1.12,wet:.92,drag:0,texture:.28,volume:.078},market:{grip:.96,wet:.72,drag:.14,texture:1.18,volume:.173},alley:{grip:.98,wet:.8,drag:.09,texture:.94,volume:.135},concrete:{grip:1.03,wet:.86,drag:.04,texture:.54,volume:.108},race:{grip:.95,wet:.74,drag:.12,texture:.8,volume:.12}},Jn=[120,143,521,549,986,1017,1041,1067],tr=[126,529,1001];function _i(t,e){const s=Bi(t);return s&&s.side*e>=ta*Es(t)?"race":Oi(t,e)?"concrete":$e(t).kind}const ji=(t,e)=>qi[_i(t,e)];function er(t,e,s){const i=_i(t,e),o=qi[i],n=s&&!ba(t),a=i==="asphalt"&&Jn.some(l=>(t-l)**2+(e-.85)**2<.33**2),c=i==="asphalt"&&(tr.some(l=>t>=l&&t<l+3)?Math.abs(e)%.68<.36:Math.abs(e)<.054&&t%5<2.6||Math.abs(Math.abs(e)-2.39)<.042),r=i==="stairs"?0:V((Math.sin(t*1.66)+Math.sin(e*4-t*.56)+.63*Math.cos(e*9+t*.36)-.65)*.68),h=n?.08+.77*r:0;return{water:h,mud:0,traction:n?(a?.48:c?.58:o.wet)-h*.085:o.grip,drag:o.drag+.69*h}}const sr=(t,e)=>t<110||t>=970&&e===1||t>=628&&t<905&&e===1,Ga=(t,e)=>!sr(t,e)&&$e(t).kind==="alley",Ya=t=>Es(t)+.1,x0=t=>ba(t)?.24:t<106||t>958?.96:Ts(.42,.86,V((Es(t)-1.45)/1.5)),or=(()=>{const t=Rt(617885),e=Array.from({length:ks+1},()=>[]);function s(i,o,n,a,c,r=0){const h={z:i,a:o,span:n,width:a,depth:c,skew:r};for(let l=Math.max(0,Math.floor(i-n*1.4));l<=Math.min(ks,Math.floor(i+n*1.4));l++)e[l].push(h)}s(3.4,0,2.04,.92,.049,.16),s(4.26,.56,.85,.45,.029);for(let i=10;i<ks;i+=4.7+t()*10.6){const o=t(),n=(t()-.5)*1.48;if(o<.25){const a=1.6+2.7*t();s(i,n,a,.25+.16*t(),.035,.06),s(i+.58,n+(n>0?-.62:.62),a*.66,.21,.023,.05)}else{const a=.56+t()*1.96,c=.4+t()*.83;s(i,n,a,c,.024+.027*t(),(t()-.5)*.68),o>.48&&s(i+a*.81,n-(.18+.38*t())*Math.sign(n),a*.7,c*.63,.034)}}return e})();function ka(t,e){if(ye(t)||Ms(t)||Math.abs(e)>2.8)return{mud:0,depth:0};const s=V((Et(t)-Math.abs(e))/.55),i=1-V(Math.max(0,Qs(t,e))/.21),o=e-.23*Math.sin(t*.57)-.08*Math.sin(t*1.63),n=.52+.23*Math.cos(t*.61+o*.44)+.12*Math.sin(1.81*t+o*2.3)+.1*Math.cos(4.3*e-t*.39),a=F(n+.15*Math.cos(o*6),.13,1)*i*s*(Js(t)?.38:1),c=.1*Math.sin(11*e+1.7*t)+.077*Math.sin(6*t-3*e)+.052*Math.sin(4.5*t+22*e);let r=0;for(const h of or[Math.floor(t)]??[]){const l=(t-h.z)/h.span,f=(o-h.a-h.skew*l)/h.width;r=Math.max(r,h.depth*(1-f*f-l*l+c))}return r*=Js(t)?.55:1,r*=V((ge(t,at(t)+e)-.32)/.4),{mud:a,depth:Math.min(.059,r)*i*s}}function ar(t,e){const{mud:s,depth:i}=ka(t,e),o=F(i/.046,0,1),n=ye(t)||Ms(t);return{mud:s,water:o,traction:n?.69:.91-.216*s-.135*o,drag:.58*s+1.34*o}}class ir{dust=0;mud=0;film=0;reset(){this.dust=this.mud=this.film=0}advance(e,s,i,o,n,a,c,r){const l=(s?B*i:0)*F(i/11,0,1.55)*(1+.58*Math.min(2,c)),f=s?r:0;if(!e){const p=a*(l+f);this.dust+=(1-this.dust)*o*(1-a)*(l*.0036+f*.018),this.dust*=Math.exp(-p*.24),this.film+=(1-this.film)*p*.22,this.film*=Math.exp(-B*(.08+.006*i)),this.dust*=1-.061*f;return}const u=s?a*(l+.95*f):0,d=n*(l*.017+f*.065+.021*u);this.mud+=(1-this.mud)*d,this.mud*=Math.exp(-.009*B-.019*u-.032*f),this.film+=(1-this.film)*(B*(.17+.008*i)+u*.18),this.film*=Math.exp(-B*(.065+.004*i)-.09*f)}}const ea=960;class nr{constructor(e=no){this.course=e}rnd=Rt(9387);cursor=0;budget=0;drops=Array.from({length:ea},()=>({x:0,y:0,z:0,vx:0,vy:0,vz:0,life:0,duration:0,size:0,clay:!1,kind:1}));clear(){this.budget=0;for(const e of this.drops)e.life=0}advance(e,s,i,o,n,a,c,r,h=0,l=0,f=0){const{track:u,xAt:d}=this.course;for(const p of this.drops){if(p.life<=0)continue;const m=p.kind===3||p.kind===4;p.vy-=(m?1.95:9.81)*B,m&&(p.vx*=.986,p.vz*=.986,p.vy*=.984),p.x+=p.vx*B,p.y+=p.vy*B,p.z+=p.vz*B,p.life-=B,!m&&p.y<u(p.z,p.x-d(p.z))&&(p.life=0)}this.emit(e,s,i,o,n,a,c,r,h,l,f)}emit(e,s,i,o,n,a,c,r,h=0,l=0,f=0){if(i<.5&&!r||n+a+h<=0)return;const u=a+n>0;this.budget+=B*i*(a*62+n*(3+c*5));const d=r**1.3,p=Math.floor(d*(u?90*n+310*a:125*h)),m=Math.floor(this.budget);if(this.budget-=m,!m&&!p)return;const{heading:M,xAt:k,track:x}=this.course,w=M(e)+o,S=Math.sin(w),v=Math.cos(w),y=k(e)+s,z=x(e,s)+.068,g=this.rnd;for(let T=0;T<m+p;T++){const P=T>=m,A=F(i*.072+(P?1.02*r:0),.24,1.93),b=this.drops[this.cursor++%ea],R=u&&g()<a/(a+n*.34+1e-5),C=g();b.kind=u?R?C<.1?4:C<(P?.235:.148)?5:1:2:C<.32?3:2,T===0&&m&&(b.kind=u&&a>0?1:2),b.clay=b.kind===2;const D=b.kind===3||b.kind===4,I=g()>.5?1:-1,H=I*(.44+g()*(P?4.4:3.65))*A,$=i*(.62+.59*g())+(P?g()*2.8:0),X=I*(.046+g()*(P?.22:.07)),Q=g()*(P?.67:.11);b.x=y+v*X+S*Q,b.z=e-S*X+v*Q,b.y=z+.09*g(),b.vx=$*S+H*v+l,b.vz=$*v-H*S+f,b.vy=(1.55+g()*4.1)*A*(D?.73:b.clay?.81:1),b.duration=D?(u?.23:.42)+g()*(u?.21:.39):b.kind===5?.12+.1*g():.16+.31*g(),b.life=b.duration,b.size=D?(u?.055:.115)+g()*(u?.096:.16):b.kind===5?.032+.054*g():.003+g()**2*(b.clay?.015:.012)}}}const Ge=(t,e,s)=>new O(t,e,s);function sa(t,e,s=0){const i=[];function o(r,h,l,f,u,d=-1,p=Ge(1,0,0),m=0){const M=l.clone().sub(h),k=M.length();M.normalize();const x=p.clone().projectOnPlane(M).normalize(),w=new Yt().setFromRotationMatrix(new Wt().makeBasis(x,M,x.clone().cross(M)));return i.push({kind:r,start:h,end:l,rotation:w,length:k,radius:f,mass:u,parent:d,side:m})-1}const n=Ge(0,.949-.055*s,-.225+.057*e),a=Ge(0,1.377-.055*s,.203+.057*e),c=o("torso",n,a,.191,31);o("helmet",a,a.clone().add(Ge(0,.309,.103)),.165,6,c);for(const r of[-1,1]){const{hip:h,knee:l,ankle:f}=Ti(r,t,e,s);for(const z of[h,l,f])z.y+=1.418;const u=f.clone().sub(l).cross(l.clone().sub(h)).normalize(),d=o("thigh",h,l,.097,8,c,u,r);o("calf",l,f,.075,4,d,u,r);const p=a.clone().add(Ge(r*.19,-.037,-.053)),m=Ge(r*.35,1.04,.447),M=m.clone().sub(p),k=M.length();M.normalize();const x=(.281**2-.363**2+k**2)/(2*k),w=Ge(r*.21,-.185,-.016).projectOnPlane(M).normalize(),S=p.clone().addScaledVector(M,x).addScaledVector(w,Math.sqrt(Math.max(0,.281**2-x**2))),v=m.clone().sub(S).cross(S.clone().sub(p)).normalize(),y=o("sleeve",p,S,.078,3.1,c,v,r);o("glove",S,m,.065,2,y,v,r)}return i}const Gi=Ps.flatMap(([t,e])=>{const s=Math.ceil((e-t)/2.4),i=(e-t)/s;return[-1,1].flatMap(o=>{const n=a=>{const c=a===s?e:t+a*i;return new O(at(c)+o*1.04,Dt(c)+.52,c)};return Array.from({length:s},(a,c)=>({a:n(c),b:n(c+1),side:o,last:c===s-1}))})}).map((t,e)=>({...t,id:100+e}));function rr(t,e){return Gi.find(s=>s.side===e&&t>=s.a.z&&(t<s.b.z||s.last&&t===s.b.z))}const Mo=.046;function cr(t,e,s){const i=rr(e.z,s);if(!i||e.air>.68)return;const{a:o,b:n,id:a}=i,c=o.distanceTo(n),r=n.clone().sub(o).normalize(),h=F((e.z-o.z)/(n.z-o.z),.14,.86)*c,l=o.clone().addScaledVector(r,h),f=Math.max(0,e.drift*s),u=F((f+.23*e.v)/6,.25,1.45),d=Rt(a*723+Math.round(h*80)),p=[];function m(M,k,x,w){const S=w===0,v=new Yt().setFromUnitVectors(new O(0,1,0),r),y=t.createRigidBody(Tt.RigidBodyDesc.dynamic().setTranslation(M.x,M.y,M.z).setRotation(v).setCcdEnabled(!0).setLinearDamping(.24).setAngularDamping(.55)),z=Tt.ColliderDesc.cuboid(x,k*.5,x).setMass(S?.024:Math.max(.21,k*2.8)).setRestitution(.27).setFriction(.68);S?z.setCollisionGroups(131073):z.setCollisionGroups(262149),t.createCollider(z,y);const g=new O(s*(S?d()*6:2.8+d()),.9+d()*(S?4.5:1.65),S?d()*6-1:1.5+d()*1.3);g.multiplyScalar(u*y.mass()),y.applyImpulseAtPoint(g,S?M:M.clone().addScaledVector(r,w*k*.33),!0),S&&y.setAngvel({x:d()*22-11,y:d()*12,z:d()*24-12},!0),p.push({body:y,length:k,radius:x,tip:w})}m(o.clone().lerp(l,.5),h,Mo,1),m(n.clone().lerp(l,.5),c-h,Mo,-1);for(let M=0;M<12;M++)m(l.clone().add(new O((d()-.5)*.12,(d()-.5)*.09,(d()-.5)*.19)),.045+d()*.17,.004+d()*.009,0);return{id:a,pieces:p}}var oa=(t=>(t[t.Dust=10]="Dust",t[t.Grit=11]="Grit",t[t.Clay=12]="Clay",t[t.Drop=13]="Drop",t[t.Mist=14]="Mist",t[t.Sheet=15]="Sheet",t))(oa||{});const aa=768;class lr{grains=[];random;rain;stream;next=0;lastHit=new Map;course;floor(e,s){return this.course.hill(s,e-this.course.xAt(s))}constructor(e){this.course=e.course;const{heading:s,xAt:i}=e.course;if(this.rain=e.raining,this.stream=e.streams.active,this.random=Rt(7391+Math.round(73*e.z+209*e.a+31*e.v)),e.air>0||e.cause==="bridge")return;const o=s(e.z)+e.yawError+e.rearSlip,n=Math.sin(o),a=Math.cos(o),c=F(.19+e.v*.044+e.landingForce*.32,.2,1);for(const r of[-.59,.59]){const h=i(e.z)+e.a+n*r,l=e.z+a*r,f=e.v*(r<0?-.42:.5);this.burst(h,l,n*f+e.drift*a,a*f-e.drift*n,c*(r<0?.75:1))}}contact(e,s,i,o,n,a,c){const r=Math.hypot(n,a),h=s-(this.lastHit.get(e)??-1);if(h<.055||c<.28&&r<1.25)return;const f=h>.115&&c>.55?Math.min(1,.16+Math.sqrt(c)*.15+r*.024):Math.min(.16,r*.021);f<.026||(this.lastHit.set(e,s),this.burst(i,o,n,a,f))}burst(e,s,i,o,n){const{onBridge:a,onRamp:c,xAt:r,track:h,gravel:l}=this.course,f=this.course.id==="city";if(a(s)||c(s))return;const u=this.random,d=e-r(s),p=f?{depth:this.rain?.032:0,mud:0}:this.rain?ka(s,d):{depth:0,mud:0},m=Math.max(p.depth,this.stream?.sample(e,s).depth??0),M=F(m/.044,0,1),k=this.rain||m>.005,x=Math.max(h(s,d),this.floor(e,s))+m+.018,w=Math.atan2(i,o),S=Math.min(9,Math.hypot(i,o)),v=Math.round(n*(f?.46:1)*(k?156+61*p.mud+85*M:l(s)?113:97)),y=2+Math.floor(5*n),z=u()*6.28;for(let g=0;g<v;g++){const T=u(),P=g%y,A=z+P*6.283/y,b=f?k?T<.3?14:13:10:k?T<.065?14:T<.19?15:u()<.16+M*.82?13:12:T<(l(s)?.16:.29)?10:11,R=b===10,C=b===14,D=b===15,I=R||C,H=u()**2.8,$=w+A+(u()-.5)*(D?.28:k?.76:1.32),X=(.32+.68*Math.sqrt(n))*(1-.36*H),Q=X*(.55+u()*(I?2.6:k?4.95:3.9)),W=S*(.1+u()*.42),U=Math.sin($)*Q+Math.sin(w)*W,Y=Math.cos($)*Q+Math.cos(w)*W,Z=R?.17+u()*.27:C?.093+u()*.14:D?.026+u()*.044:.003+H*(b===12?.014:b===13?.005:.009),j=R?.72+u()*.8:C?.29+u()*.39:D?.21+u()*.18:.6+u()*.62,E=X*(.35+(.45+u()*.55)*(2.55+1.85*Math.sin(A*7.31)));this.emit({kind:b,x:e+U*.016,y:x+u()*.045,z:s+Y*.016,vx:U,vy:E*(I?.69:k?1.15:1),vz:Y,size:Z*(I?.55+n*.45:1),duration:j,life:j,seed:u(),strength:k?M:n,bounced:!1})}}emit(e){this.grains.length<aa?this.grains.push(e):this.grains[this.next++%aa]=e}advance(e){const s=this.random;for(let i=this.grains.length-1;i>=0;i--){const o=this.grains[i],n=o.life;if(o.life-=e,o.kind===15&&n>o.duration*.35&&o.life<=o.duration*.35)for(let l=0;l<4;l++)this.emit({...o,kind:s()<o.strength?13:12,size:.002+s()*.007,vx:o.vx+s()*1.6-.8,vy:o.vy+s()-.4,vz:o.vz+s()*1.6-.8,life:.55,duration:.55,seed:s()});if(o.life<=0){const l=this.grains.pop();i<this.grains.length&&(this.grains[i]=l);continue}const a=o.kind===10||o.kind===14,c=Math.exp(-e*(a?3.35:.39+.0027/o.size)),r=Math.sin(14*o.seed+(o.duration-o.life)*4);if(o.vx=o.vx*c+(a?(.31+.21*r)*(1-c):0),o.vz=o.vz*c+(a?.22*r*(1-c):0),o.vy=o.vy*c-e*(a?.23:9.81),o.x+=e*o.vx,o.y+=e*o.vy,o.z+=e*o.vz,a)continue;const h=this.floor(o.x,o.z);if(!(o.y>h+o.size)){if(o.y=h+o.size,o.kind===11&&!o.bounced&&o.vy<-.8)o.vy*=-.28,o.vx*=.57,o.vz*=.57,o.bounced=!0;else if(o.life=0,o.kind===12&&o.size>.009&&o.vy<-1.3)for(const l of[-1,1])this.emit({...o,size:.0028,vx:o.vx*.28+l*.61,vy:.36+s()*.48,vz:o.vz*.24+s()-.5,life:.18,duration:.18,seed:s()})}}}}const jt=(t,e,s)=>new O(t,e,s),ia=2.55;class hr{constructor(e,s){this.world=e;const{heading:i,slope:o,xAt:n}=s.course,a=i(s.z),c=Math.sign(s.a||s.drift||s.lean||1),r=F(s.v,4,21);this.direction=a,this.force=F(.5+r*.033,.62,1.12),this.side=c,this.spray=new lr(s),s.cause==="bridge"&&(this.broken=cr(e,s,c));const h=new Yt().setFromEuler(new vs(-Math.atan(o(s.z)*Math.cos(a)),a,-s.lean*.6,"YXZ")),l=this.origin=jt(n(s.z)+s.a,s.y,s.z),f=d=>d.clone().applyQuaternion(h).add(l),u=(d,p,m)=>{const M=r*(m?.16:.41),k=this.broken?c*(m?1.32:1.78)+s.drift*.24:c*(m?-.35:-1.55)+s.drift*.13,x=jt(k,m?1.35:1.72+r*.055,M).applyAxisAngle(jt(0,1,0),a),w=jt(m?-6.2:3.7,c*(m?2.6:-.67),c*(m?-3.4:1.52)).applyAxisAngle(jt(0,1,0),a);return e.createRigidBody(Tt.RigidBodyDesc.dynamic().setTranslation(d.x,d.y,d.z).setRotation(p).setLinvel(x.x,x.y,x.z).setAngvel(w).setLinearDamping(.32).setAngularDamping(.63).setCcdEnabled(!0))};this.bike=u(f(jt(0,.5,0)),h,!0);for(const d of[-.59,.59])e.createCollider(Tt.ColliderDesc.ball(.34).setTranslation(0,-.125,d).setMass(4).setRestitution(.26).setFriction(.72),this.bike);e.createCollider(Tt.ColliderDesc.cuboid(.13,.18,.42).setMass(6).setFriction(.85),this.bike);for(const{kind:d,start:p,end:m,radius:M,mass:k,rotation:x,length:w,parent:S,side:v}of sa(s.pedals.angle,s.balance)){const y=f(p),z=x.premultiply(h),g=this.parts[S]?.body,T=u(y.clone().lerp(f(m),.5),z,!1);if(T.setAdditionalSolverIterations(6),e.createCollider(Tt.ColliderDesc.capsule(Math.max(.014,w*.5-M*.69),M).setMass(k).setRestitution(.1).setFriction(.74),T),this.parts.push({body:T,kind:d,length:w,radius:M}),g){const P=new Yt().copy(g.rotation()).invert(),A=y.clone().sub(g.translation()).applyQuaternion(P),b=jt(0,-w/2,0),R=d==="calf"||d==="glove",C=e.createImpulseJoint(R?Tt.JointData.revolute(A,b,jt(1,0,0)):Tt.JointData.spherical(A,b),g,T,!0);C.setContactsEnabled(!1);const D=d==="calf"?2.48:d==="glove"?2.54:d==="helmet"?.54:d==="thigh"?.99:1.42,I=d==="helmet"?.73:d==="thigh"?.47:.87;if(R){const H=C;H.setLimits(-D,-.055),H.configureMotorVelocity(0,.7)}this.links.push({parent:g,body:T,anchor:A,tip:b,rest:P.multiply(z),swing:D,twist:I,hinge:R,kind:d,side:v,motor:R?C:void 0})}}if(this.chest=this.parts[0].body,this.broken)for(const d of[this.bike,...this.parts.map(p=>p.body)])for(let p=0;p<d.numColliders();p++)d.collider(p).setCollisionGroups(524301)}age=0;motion=0;parts=[];broken;spray;bike;chest;side;origin;direction;links=[];constrain(){const e=new Map(this.parts.map(({body:s})=>[s,new Yt().copy(s.rotation())]));for(const{parent:s,body:i,rest:o,anchor:n,tip:a,swing:c,twist:r,hinge:h}of this.links){const l=new Yt().copy(s.rotation()),f=e.get(s).clone().invert().multiply(e.get(i));f.w<0&&f.set(-f.x,-f.y,-f.z,-f.w);const u=l.clone();if(h){const M=F(2*Math.atan2(f.x,f.w),-c,-.055);u.multiply(new Yt().setFromAxisAngle(jt(1,0,0),M))}else{f.premultiply(o.clone().invert()),f.w<0&&f.set(-f.x,-f.y,-f.z,-f.w);const M=new Yt(0,f.y,0,f.w).normalize(),k=f.multiply(M.clone().invert()),x=2*Math.acos(F(k.w,-1,1)),w=2*Math.atan2(M.y,M.w);u.multiply(o).multiply(new Yt().slerp(k,Math.min(1,c/Math.max(x,1e-6)))).multiply(M.setFromAxisAngle(jt(0,1,0),F(w,-r,r)))}const d=u.clone().multiply(e.get(i).clone().invert()),p=jt(d.x,d.y,d.z).multiplyScalar(Math.sign(d.w)),m=jt(0,0,0).copy(i.angvel()).sub(s.angvel());p.lengthSq()>1e-9&&(p.normalize(),m.addScaledVector(p,-Math.min(0,m.dot(p)))),i.setAngvel(m.clampLength(0,18).multiplyScalar(Math.exp(-this.world.timestep*3)).add(s.angvel()),!0),i.setRotation(u,!0),i.setTranslation(n.clone().applyQuaternion(l).add(s.translation()).sub(a.clone().applyQuaternion(u)),!0)}}touchedAt=1/0;force=1;brace(){const e=this.world.timestep;for(const s of this.links){const{parent:i,body:o,kind:n,side:a,rest:c,motor:r}=s,h=a===this.side,l=this.motion-(h?.048:.095),f=V(l/.115)*(1-V((this.motion-Math.min(.85,this.touchedAt))/.24))*this.force;if(f<=0){r&&r.configureMotorVelocity(0,.7);continue}const u=1-V((l-.23)/.23),d=V((l-.19)/.22),p=Math.sin(l*10+a*this.side*1.35)*(1-d);if(r){const v=n==="glove"?.65+1.09*d+(h?0:.34):1.12+.49*p+.61*d;r.configureMotorPosition(-v,155*f,.7+14*f);continue}const m=n==="helmet"?new vs(.24,0,-this.side*.07):n==="thigh"?new vs(-.32*p-.38*d,0,a*.14):new vs(-.88*u-.49*d,a*.16,a*(.23*u-.34*d)),k=new Yt().copy(i.rotation()).multiply(new Yt().setFromEuler(m)).multiply(c).multiply(new Yt().copy(o.rotation()).invert()),x=jt(0,0,0).copy(o.angvel()).sub(i.angvel()),w=jt(k.x,k.y,k.z).multiplyScalar(2*Math.sign(k.w)*56).addScaledVector(x,-4.8),S=n==="helmet"?.35:n==="thigh"?1.5:1;w.clampLength(0,38).multiplyScalar(e*f*S),o.applyTorqueImpulse(w,!0),i.applyTorqueImpulse(w.negate(),!0)}}groundContacts(e){for(let s=0;s<e.numColliders();s++){const i=e.collider(s);this.world.contactPairsWith(i,o=>{if(o.shapeType()!==Tt.ShapeType.TriMesh)return;let n=-1,a;if(this.world.contactPair(i,o,r=>{if(!r.numSolverContacts())return;let h=0;for(let l=0;l<r.numContacts();l++)h+=r.contactImpulse(l);h>n&&(n=h,a=r.solverContactPoint(0))}),!a)return;e!==this.bike&&this.touchedAt===1/0&&(this.touchedAt=this.motion);const c=e.velocityAtPoint(a);this.spray.contact(i.handle,this.motion,a.x,a.z,c.x,c.z,n)})}}advance(){this.age+=B;const e=this.age<.095?0:.26+.64*V((this.age-1.45)/.72);if(e!==0){if(this.broken&&this.motion<.13&&this.motion+B*e>=.13)for(const s of this.broken.pieces)s.tip&&s.body.collider(0).setCollisionGroups(262157);this.motion+=B*e,this.world.timestep=B*e,this.brace(),this.world.step(),this.spray.advance(this.world.timestep),this.groundContacts(this.bike);for(const{body:s}of this.parts)this.groundContacts(s);this.constrain(),this.world.timestep=B}}dispose(){for(const e of this.parts)this.world.removeRigidBody(e.body);this.world.removeRigidBody(this.bike);for(const e of this.broken?.pieces??[])this.world.removeRigidBody(e.body)}}const Ka=.65;class w0{constructor(e=no){this.course=e;const{trees:s,rocks:i,xAt:o,track:n,half:a,hill:c,onBridge:r,length:h}=e;if(this.spray=new nr(e),this.city)for(const d of[-1,1]){const p=[],m=[];for(let k=0;k<=h;k++){const x=d*Ya(k),w=o(k)+x,S=n(k,x),v=p.length/3;p.push(w,S-.35,k,w,S+(Ga(k,d)?4:1.04),k),v&&m.push(v-2,v-1,v,v,v-1,v+1)}const M=this.world.createCollider(Tt.ColliderDesc.trimesh(new Float32Array(p),new Uint32Array(m)));this.obstacles.set(M.handle,"rail")}const l=this.world;l.timestep=B,this.rider=l.createRigidBody(Tt.RigidBodyDesc.kinematicPositionBased()),l.createCollider(Tt.ColliderDesc.ball(.18).setSensor(!0),this.rider);for(const{z:d,a:p,r:m}of s){const M=l.createCollider(Tt.ColliderDesc.cylinder(1.9,m).setTranslation(o(d)+p,c(d,p)+1.1,d));this.obstacles.set(M.handle,"tree")}for(const{z:d,a:p,r:m}of i){const M=l.createCollider(Tt.ColliderDesc.ball(m).setTranslation(o(d)+p,n(d,p)+.05,d));this.obstacles.set(M.handle,"rock")}const f=[],u=[];for(let d=0;d<=h*4+12;d++)for(let p=-10;p<=10;p++){const m=d*.25,M=this.city?p*(a(m)+.36)*.1:r(m)?p*.108:p*.34,k=f.length/3;f.push(o(m)+M,n(m,M),m),d&&p>-10&&u.push(k-22,k-1,k,k-22,k,k-21)}l.createCollider(Tt.ColliderDesc.trimesh(new Float32Array(f),new Uint32Array(u))),l.step(),this.reset()}probe;world=new Tt.World({x:0,y:-9.81,z:0});rider;obstacles=new Map;z=0;a=0;v=0;drift=0;assist=.5;raining=!1;streams=new Fn;spray;frontStep=new ja;rearStep=new ja;stairTravel=0;get city(){return this.course.id==="city"}updateSteps(){const{heading:e,xAt:s}=this.course,i=e(this.z)+this.yawError+this.rearSlip,o=(r,h,l)=>{const f=this.z+h*Math.cos(i);return r.update(f,s(this.z)+this.a+h*Math.sin(i)-s(f),Math.max(0,this.v*Math.cos(i)),!this.air,l)},n=.46+.27*this.brakePressure+.17*this.balance,a=o(this.frontStep,.71,n),c=o(this.rearStep,-.5,1-n);this.stairTravel+=(a*.75+c*.25-this.stairTravel)*.38}brush=new _n;coating=new ir;splatter=new Un;water=0;mud=0;tyre(e){const{heading:s,xAt:i}=this.course,o=s(this.z)+this.yawError+this.rearSlip,n=this.z+e*Math.cos(o),a=i(this.z)+this.a+e*Math.sin(o)-i(n),c=i(n)+a,r=this.streams.at(c,n),{depth:h,vx:l,vz:f}=r?.sample(c,n)??{depth:0,vx:0,vz:0},u=this.city?er(n,a,this.raining):this.raining?ar(n,a):{water:0,mud:0,traction:1,drag:0};if(h<.002)return{z:n,a,x:c,yaw:o,...u,stream:void 0,vx:0,vz:0,depth:0};const d=F(h/.072,0,1.25),p=Math.hypot(this.v*Math.sin(o)-l,this.v*Math.cos(o)-f);return{z:n,a,x:c,yaw:o,stream:r,vx:l,vz:f,depth:h,water:Math.min(1,d),mud:this.raining?.16:.035,traction:(this.raining?.82:.95)-.19*d,drag:d*(.65+.104*p)}}yawError=0;rearSlip=0;get slipStrength(){return F(Math.abs(this.rearSlip)/.15,0,1)}bank=0;carve=0;brakePressure=0;steer=0;lean=0;slide=0;air=0;vy=0;kick=0;roll=0;pedals=new In;elapsed=0;penalty=0;peak=0;gate=0;cooldown=0;impact=null;preload=0;suspension=0;suspensionSpeed=0;pitch=0;flight=0;launchSpeed=0;landingForce=0;balance=0;charging=!1;releasePending=!1;get charge(){return this.preload/Ka}jump(){!this.impact&&!this.cooldown&&!this.finished&&!this.air&&!this.releasePending&&(this.charging=!0)}releaseJump(){this.charging&&(this.charging=!1,this.releasePending=!0)}cancelJump(){this.preload=0,this.charging=!1,this.releasePending=!1}cause="reset";finished=!1;get time(){return this.elapsed+this.penalty}contact=0;get y(){return this.contact+this.air}groundHeight(){const{xAt:e,track:s}=this.course,i=new Tt.Ray({x:e(this.z)+this.a,y:s(this.z,this.a)+1,z:this.z},{x:0,y:-1,z:0}),o=this.world.castRay(i,2,!0,Tt.QueryFilterFlags.EXCLUDE_SENSORS,void 0,void 0,this.rider,n=>!this.obstacles.has(n.handle));return o?i.origin.y-o.timeOfImpact:s(this.z,this.a)}reset(){this.coating.reset(),this.splatter.reset(),this.elapsed=this.penalty=this.gate=this.peak=this.cooldown=0,this.finished=!1,this.spawn(0),this.v=0}dispose(){this.impact?.dispose(),this.world.free()}spawn(e){const{xAt:s}=this.course;this.frontStep.reset(),this.rearStep.reset(),this.stairTravel=0,this.pedals.reset(),this.splatter.clearFlight(),this.brush.clear(),this.cancelJump(),this.balance=0,this.spray.clear(),this.water=this.mud=0,this.impact?.dispose(),this.impact=null,this.flight=this.preload=this.suspension=this.suspensionSpeed=this.pitch=this.landingForce=this.launchSpeed=0,this.yawError=this.rearSlip=this.bank=this.carve=this.brakePressure=0,this.z=e,this.streams.active=void 0,this.city||this.streams.update(e,this.raining),this.v=6,this.a=this.drift=this.steer=this.lean=this.slide=this.air=this.vy=this.kick=this.roll=0,this.contact=this.groundHeight(),this.rider.setTranslation({x:s(e),y:this.y+.37,z:e},!0)}crash(e){const{gates:s}=this.course;if(!(this.cooldown||this.finished)){if(this.water=this.mud=0,this.spray.clear(),this.cancelJump(),this.splatter.clearFlight(),this.cause=e,this.penalty+=3,e==="reset"){this.cooldown=.58,this.spawn(s[this.gate]);return}this.cooldown=ia+.32,this.impact=new hr(this.world,this)}}tick(e){if(this.finished)return;this.elapsed+=B,this.probe?.cpu("fluid");const{length:s,gates:i,half:o,xAt:n,curve:a,heading:c,slope:r,onBridge:h,gravel:l,bankAngle:f,bankHeight:u,ramps:d,jumps:p,track:m,onRamp:M}=this.course;if(this.city||this.streams.update(this.z,this.raining),this.cooldown){this.streams.active?.tick(),this.probe?.cpu("physics"),this.cooldown=Math.max(0,this.cooldown-B),this.impact&&(this.impact.advance(),this.impact.age>=ia&&this.spawn(i[this.gate]));return}this.probe?.cpu("physics");const{turn:k,power:x}=e,w=this.brakePressure+=F(e.brake-this.brakePressure,-B*7.5,B*4.8),S=this.z,v=this.a,y=o(S),z=a(S),g=c(S),T=r(S)*Math.cos(g),P=h(S),A=l(S),b=this.air===0,R=b&&(this.city||this.raining||!!this.streams.active),C=R?this.tyre(.71):null,D=R?this.tyre(-.5):null;this.balance+=(F(e.balance??0,-1,1)-this.balance)*(b?8:6)*B;const I=.46+.27*w+.17*this.balance,H=this.city&&!this.frontStep.contact?.81:1,$=this.city&&!this.rearStep.contact?.81:1,X=C&&D?C.traction*I*H+D.traction*(1-I)*$:1,Q=C&&D?(C.drag+D.drag)*.5*F(this.v/11,0,1.75):0,W=Math.max(0,Math.abs(v)-y+.16),U=X*(P?.89:A?.79:1)/(1+W*1.2);this.steer+=(k-this.steer)*(k===0?16:10)*B,this.charging&&b&&(this.preload=Math.min(Ka,this.preload+B));const Y=f(S,v),j=(b?V((Math.abs(Y)-.05)/.47):0)*V((this.v-3)/8);this.bank+=((b?Y:0)-this.bank)*B*9;const E=4*w*(1-w)*.83+.17*w,ot=j*E*F(this.steer*Math.sign(Y)*2,0,1);this.carve+=(ot-this.carve)*B*10;const gt=b?(this.city?(this.frontStep.hit*.021+this.rearStep.hit*.011+Math.sin(S*14)*ji(S,v).texture*.005)*V(this.v/5):0)+w*.061*Math.min(this.v/6,1)+this.charge*.132+.026*this.balance+this.carve*.066+(C?.stream?F((C.depth-(D?.depth??0))*.17,-.012,.012)*V(this.v/9):0)+F((r(S+.75)-r(S-.75))*this.v**2*.0012,-.026,.041):-.035;this.suspensionSpeed+=((gt-this.suspension)*450-this.suspensionSpeed*23)*B,this.suspension=F(this.suspension+this.suspensionSpeed*B,-.065,.2),this.landingForce*=Math.exp(-B*6);const wt=T+F((u(S+.2,v)-u(S-.2,v))/.4*Math.cos(g)-Math.tan(Y)*this.drift/Math.max(3,this.v),-.45,.45),Jt=-9.81*wt/Math.hypot(1,wt)+x*4.9*(1-this.v/22)-w*11.5*U*(1+.068*this.balance)-Q-.17-.012*this.v**2-W*6-(A?.35:0)-Math.min(1.15,this.slide*.35)-Math.abs(this.drift)*.099;this.v=F(this.v+(b?Jt:-.08)*B,0,23),this.peak=Math.max(this.v,this.peak);const rt=this.v,Vt=z*rt*rt*Math.cos(g),Ct=U*12.4*Math.sqrt(1-.53*w*w)+X*(j*6.7+this.carve*2.8),St=F(this.assist,0,1),Nt=V(rt/3),ie=b?rt/Math.hypot(1,T):this.launchSpeed,Le=ie*Math.cos(g+this.yawError),Me=F(S+Math.max(0,Le)*B,0,s),Fe=(c(Me)-g)/B,Ve=Math.max(0,1-X)*w**2*Math.min(rt/9,1),Cs=Vt-F(Vt,-Ct,Ct),Ns=this.rearSlip*k<-.006,Be=V((rt-5.5)/8),xe=V((w-.26)/.56)*V((Math.abs(this.steer)-.08)/.63),ss=(.132+.18*(1-U))*(1+.21*this.balance)*(1-.38*j),we=b&&!P&&!M(S)&&!Ns?Math.sign(this.steer)*Be*xe*Math.min(.195,ss):0,Ds=Ns?19:!b||P||rt<5.5?15:Math.abs(we)>Math.abs(this.rearSlip)?9:6.8;this.rearSlip+=(we-this.rearSlip)*(1-Math.exp(-Ds*B)),Math.abs(this.rearSlip)<1e-4&&(this.rearSlip=0);const Is=this.slipStrength;this.slide+=((b?(Math.abs(Cs)*.089+W+w**3*Math.abs(this.steer)*.44+Ve+.67*Is)*Nt:0)-this.slide)*8*B;const Ls=St*(1.35-.35*St),To=F(15.8/Math.max(rt,6),1.04,1.98)*Nt*(1+.2*E+.29*this.carve)*Math.sqrt(U)*(1+.09*this.balance),os=this.steer*this.rearSlip>0&&!Ns?1-.21*Is:1,Oe=this.steer*To*(1-.19*w**3-.48*Ve)*os,as=Lt=>S<Lt&&Lt-S<=Ce,_t=b?d.find(as):void 0,ht=b?p.find(as):void 0,is=_t??ht,ze=is===void 0?0:Be*V(1-(is-S)/Ce),Se=St*Nt*(this.yawError*(5.9+9*ze)+v*(.19+.36*ze)),ut=9.81*Math.sin(Y)/Math.max(5,rt)*Nt*(1-.68*St),Bt=Math.sign(Cs),Ro=V(this.steer*Bt/.6)*V(-this.yawError*Bt/.16),te=St*Cs*.58*(1-.7*Ro)/Math.max(5,rt),Fs=b?Oe+Ls*Fe-Se+ut-te:0;this.yawError=F(this.yawError+(Fs-Fe)*B,-.86,.86),this.drift=ie*Math.sin(this.yawError)/Math.max(.57,Math.cos(g));const Po=b?V(rt/5)*(this.steer*.41+St*Vt*.016+this.bank*.38+this.carve*Math.sign(Y)*.16):this.steer*.15;this.lean+=(F(Po,-.7,.7)-this.lean)*8*B,this.roll+=rt*B/.37,this.pedals.advance(rt,x,w,!b,this.charging),this.z=Me,this.a+=this.drift*B;const ns=this.contact,rs=this.groundHeight();this.contact=rs;const lt=_t!==void 0&&rt>5.8&&this.z>=_t,Ue=ht!==void 0&&rt>7&&this.z>=ht,Ae=this.releasePending&&b;if(lt||Ue||Ae){const Lt=Ae?V(this.charge):0,qe=lt?(m(S)-m(S-.9))/.9:r(S),Eo=Ae?(1.65+2.56*Lt)*(lt||Ue||M(S)?.62:1):0;this.launchSpeed=ie,this.vy=F(qe*Le+(lt?.76:Ue?.13*rt:0)+Eo,this.city?-9:-2.3,4.75),this.pitch=(Ae?.117+.123*Lt:.114)-this.balance*.1,this.air=.008,this.cancelJump(),this.suspensionSpeed=-1.53}if(this.air>0){if(this.flight+=B,this.vy-=9.81*B,this.air+=ns+this.vy*B-rs,this.pitch+=(F(this.vy*.04-.32*this.balance,-.43,.43)-this.pitch)*4.8*B,this.air<=0){this.air=0,this.flight=0;const Lt=Math.max(0,(rs-ns)/B-this.vy),qe=F(Math.abs(this.pitch+.055)*.88+.12*this.balance,-.095,.45);if(this.landingForce=F(Lt*(1+qe)/7,.07,1),this.suspensionSpeed+=F(Lt*(1+qe)*.65,.4,5.8),this.kick=.17*this.landingForce,this.v=F(this.v+F(-this.vy*.13,0,1)-Lt*(.075+Math.abs(this.lean)*.23+.16*qe),0,23),this.vy=0,Math.abs(this.lean)>.49&&Lt>6.65)return this.crash("landing")}}else this.kick*=.92,this.pitch*=.91;const he=!b&&!this.air;this.city&&this.updateSteps();const cs=this.city||h(this.z)||M(this.z)?0:l(this.z)?1.55:1,de=he?this.landingForce:0,co=!this.air&&(this.raining||!!this.streams.active),bt=co?this.tyre(.71):null,ft=co?this.tyre(-.5):null;this.water=Math.max(bt?.water??0,ft?.stream?ft.water:0),this.mud=bt?.mud??0,this.probe?.cpu("particles");const ls=this.yawError+this.rearSlip;this.spray.advance(bt?.z??this.z,bt?.a??this.a,this.v,ls,this.mud,bt?.water??0,this.slide,de,!this.raining&&!bt?.stream&&!ft?.stream?cs:0,bt?.vx,bt?.vz),ft?.stream&&this.spray.emit(ft.z,ft.a,this.v,ls,ft.mud,ft.water,this.slide+this.slipStrength,de*.78,0,ft.vx,ft.vz),this.probe?.cpu("fluid"),bt?.stream&&bt.stream.tyre(bt.x,bt.z,bt.yaw,this.v,this.steer*w*.33,de),ft?.stream&&ft.stream.tyre(ft.x,ft.z,ft.yaw,this.v,F(this.rearSlip*6,-1,1),de),this.streams.active?.tick(),this.probe?.cpu("particles"),!this.city&&this.raining&&this.splatter.advance(this,bt,ft,de),this.probe?.cpu("physics"),this.coating.advance(this.raining,!this.air,this.v,cs,this.mud*.72+(ft?.mud??0)*.28,(bt?.water??0)*.72+(ft?.water??0)*.28,this.slide,de);const hs={x:n(this.z)+this.a,y:this.y+.34,z:this.z};this.brush.record(hs.x+.22*this.lean,this.y,this.z,this.elapsed),this.rider.setNextKinematicTranslation(hs),this.world.step();const ds=this.world.intersectionWithShape(hs,{x:0,y:0,z:0,w:1},this.rider.collider(0).shape,Tt.QueryFilterFlags.EXCLUDE_SENSORS,void 0,void 0,this.rider,Lt=>this.obstacles.has(Lt.handle));if(this.city&&(ds||Math.abs(this.a)>Ya(this.z)-.16))return this.crash(Ga(this.z,Math.sign(this.a))?"wall":"rail");if(ds)return this.crash(this.obstacles.get(ds.handle));if(h(this.z)&&Math.abs(this.a)>1)return this.crash("bridge");if(Math.abs(this.a)>o(this.z)+.68)return this.crash("edge");this.z>=i[this.gate+1]&&this.gate++,this.finished=this.z>=s}}const Kt=new Set;class b0{yaw=0;pitch=0;reset(){this.yaw=0,this.pitch=0}update(e,s){const i=(e?.axes[2]??0)+Number(Kt.has("KeyL"))-Number(Kt.has("KeyJ")),o=(e?.axes[3]??0)+Number(Kt.has("KeyK"))-Number(Kt.has("KeyI")),n=Math.hypot(i,o),a=F((n-.14)/.86,0,1)**1.3/Math.max(.14,n),c=1-Math.exp(-s*(a?14:8.5));this.yaw+=(1.3*i*a-this.yaw)*c,this.pitch+=(-(o>0?1.09:.64)*o*a-this.pitch)*c}}function k0(t){const e=-(t?.axes[1]??0),s=F((Math.abs(e)-.15)/.85,0,1);return F(Math.sign(e)*s**1.3+Number(Kt.has("KeyE"))-Number(Kt.has("KeyQ")),-1,1)}function M0(t,e){const s=t?.axes[0]??0,i=F((Math.abs(s)-.1)/.9,0,1);return{turn:F(Math.sign(s)*i**(1.65-e*.95)+Number(Kt.has("KeyD")||Kt.has("ArrowRight"))-Number(Kt.has("KeyA")||Kt.has("ArrowLeft")),-1,1),power:Kt.has("KeyW")||Kt.has("ArrowUp")?1:t?.buttons[7]?.value??0,brake:Kt.has("KeyS")||Kt.has("ArrowDown")?1:t?.buttons[6]?.value??0}}function z0(t,e,s){const i=t?.vibrationActuator;i?.playEffect&&e>0&&i.playEffect("dual-rumble",{duration:s,weakMagnitude:Math.min(1,e*1.12),strongMagnitude:Math.min(1,e*.65)}).catch(()=>{})}function S0(t,e){let s=-1,i=[];return()=>{const o=Array.from(navigator.getGamepads?.()??[]),n=o[s]??o.find(a=>a?.connected&&a.mapping==="standard")??null;if(s!==(n?.index??-1)&&(s!==-1&&t(null),s=n?.index??-1,i=[],n&&t(n)),n){const a=n.buttons.map(r=>r.pressed),c=["accept","back","","reset","","","","","","pause","","","up","down","left","right"];for(let r=0;r<c.length;r++)a[r]&&!i[r]&&c[r]&&e(c[r]);i[0]&&!a[0]&&e("releaseJump"),i=a}return n}}const dr="modulepreload",fr=function(t,e){return new URL(t,e).href},Ha={},ur=function(e,s,i){let o=Promise.resolve();if(s&&s.length>0){let h=function(l){return Promise.all(l.map(f=>Promise.resolve(f).then(u=>({status:"fulfilled",value:u}),u=>({status:"rejected",reason:u}))))};const a=document.getElementsByTagName("link"),c=document.querySelector("meta[property=csp-nonce]"),r=c?.nonce||c?.getAttribute("nonce");o=h(s.map(l=>{if(l=fr(l,i),l in Ha)return;Ha[l]=!0;const f=l.endsWith(".css"),u=f?'[rel="stylesheet"]':"";if(i)for(let p=a.length-1;p>=0;p--){const m=a[p];if(m.href===l&&(!f||m.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${l}"]${u}`))return;const d=document.createElement("link");if(d.rel=f?"stylesheet":dr,f||(d.as="script"),d.crossOrigin="",d.href=l,r&&d.setAttribute("nonce",r),document.head.appendChild(d),f)return new Promise((p,m)=>{d.addEventListener("load",p),d.addEventListener("error",()=>m(new Error(`Unable to preload CSS for ${l}`)))})}))}function n(a){const c=new Event("vite:preloadError",{cancelable:!0});if(c.payload=a,window.dispatchEvent(c),!c.defaultPrevented)throw a}return o.then(a=>{for(const c of a||[])c.status==="rejected"&&n(c.reason);return e().catch(n)})};function pr(t){const e=t.index.array,s=t.attributes.kind;let i=0,o=0;for(;i<e.length;){const n=s.getX(e[i]);let a=i+3;for(;a<e.length&&s.getX(e[a])===n;)a+=3;n>=1&&n<=3&&a-i>=1024*3&&(o<i&&t.addGroup(o,i-o,0),t.addGroup(i,a-i,n),o=a),i=a}o<e.length&&t.addGroup(o,e.length-o,0)}const A0=["流畅","标准","高","写实"];function mr(t,e=!0){return!Number.isInteger(t)||t<0||t>3?1:t===3&&!e?2:t}function Wa(t){return t===3?{quality:3,resolution:3,msaa:2,shadow:4096,filtering:2,plants:68,distance:68,grass:68,detail:68,shafts:16,contact:1,reflection:28,rain:2,leaves:2}:{quality:t,resolution:t,msaa:t===2?4:0,shadow:[1024,2048,4096][t],filtering:t,plants:[0,9,19][t],distance:[37,51,61][t],grass:17+t*7,detail:14+t*5,shafts:[8,16,26][t],contact:+(t>0),reflection:[13,24,34][t],rain:t,leaves:t}}function vr(t,e,s,i){return t===3?Math.min(i,1.5,Math.sqrt(3609600/(e*s))):Math.min(i,[.72,1,1.35][t],Math.sqrt([95e4,2073600,35e5][t]/(e*s)))}function gr(t){const e=new Map,s=t[3],i=(o,n)=>Math.floor(o/2)*1024+Math.floor(n/2);for(let o=0;o<s.length;o+=16){const n=s[o+12],a=s[o+14],c=Math.min(3,Math.ceil(Math.hypot(s[o],s[o+2])*.42));for(let r=-c;r<=c;r++)for(let h=-c;h<=c;h++)if(r*r+h*h<=c*c){const l=i(n+2*r,a+2*h);e.set(l,(e.get(l)??0)+.18)}}return t.slice(0,3).map((o,n)=>{const a=new Float64Array(o.length/16);for(let c=0;c<o.length;c+=16){const r=o[c+12],h=o[c+14],l=r-at(h),f=Math.min(1,Math.abs(ae(h,l+.35)-ae(h,l-.35))/.7),u=Math.max(0,1-Math.abs(ge(h,r))/5),d=Math.min(1,e.get(i(r,h))??0),p=n===1?.66+d*.36+u*.25:n===0?.82+.23*u+.14*d:1.05-.53*d;a[c/16]=Math.min(1.1,p*(1-.33*f))}return a})}const Yi=new O(0,1,0),Pt=(t,e)=>t.clone().addScaledVector(Yi,e),yr=[{finish:"sun",rail:new O(.42,.29,.17),chips:.14},{finish:"moss",rail:new O(.19,.24,.12),chips:.23},{finish:"patch",rail:new O(.29,.21,.15),chips:.3}],Bo=new O(.48,.36,.2),na=new O(.29,.155,.085),xr=new O(.16,.15,.136),ra=[12,45,71,109];function wr(t,e,s,i){const o=Pt(e,.07+i()*.09),n=Pt(e,-6.52),a=Array.from({length:9},(r,h)=>{const l=2*Math.PI*h/9,f=new O(Math.cos(l),0,-Math.sin(l)),u=Pt(o,.043*i()**4-.007).addScaledVector(f,.066);return{n:f,tip:u}});for(let r=0;r<=a.length;r++){const{n:h,tip:l}=a[r%a.length];r<a.length&&t.quad(t.data.length/12);const f=r*2*Math.PI*.07/a.length;t.vertex(n.clone().addScaledVector(h,.074),h,s,f,0,2),t.vertex(l,h,s,f,l.y-n.y,2)}const c=new O(.46,.344,.21);for(let r=0;r<a.length;r++){const h=a[r].tip,l=a[(r+1)%a.length].tip,f=h.clone().sub(o).cross(l.clone().sub(o)).normalize(),u=t.data.length/12;t.idx.push(u,u+1,u+2);for(const d of[o,h,l])t.vertex(d,f,c,d.x,d.z,0)}}function br(t,e,s,i,o,n,a){const c=Rt(17239*Math.round(e*100)),r=o.finish==="patch"&&(ra.includes(i)||ra.includes(i-1)||c()<.05),h=o.finish==="moss"?1:0,l=new O(a*(o.finish==="patch"?.86:1),h,Number(r)),f=(g,T)=>Dt(T)+.016+.004*Math.sin(g*4.17),u=f(i,e-s/2),d=f(i+1,e+s/2),p=at(e)+(c()-.5)*.04,m=new O(0,1,(u-d)/s).normalize(),M=!r&&c()<o.chips?c()<.5?-1:1:0,k=.24+c()*.52,x=.16+c()*.22,w=M?[0,k-.18,k,k+.06,k+.16,1]:[0,1],S=new O(.25,.165,.093).multiplyScalar(a);function v(g,T){const P=T.clone().sub(g).cross(Yi).normalize();t.quad(t.data.length/12);for(const A of[g,T])t.vertex(A,P,S,A.x,A.z,0),t.vertex(Pt(A,-.12),P,S,A.x,A.z,0)}const y=w.map((g,T)=>(T+1<w.length&&t.quad(t.data.length/12),[-1,1].map(P=>{const A=P===M?g===k?x:c()*.09:0,b=P*(n-A-c()*.015),R=new O(p+b,u+(d-u)*g,e+s*(g-.5));return t.vertex(R,m,l,b,-(i+1.01+g*.98),5),R})));for(let g=1;g<y.length;g++)v(y[g-1][0],y[g][0]),v(y[g][1],y[g-1][1]);v(y[0][1],y[0][0]);const z=y[y.length-1];v(z[0],z[1])}function kr(t,e,s){const i=e-s*1.25,o=e+s*2.25,n=new O(0,1,(Dt(i)-Dt(o))/(o-i)).normalize();for(const a of[-1,1]){const c=at(e)+a*.74;t.quad(t.data.length/12);for(const r of[i,o])for(const h of[-.039,.039])t.vertex(new O(c+h,Dt(r)+.026,r),n,na,h,r,0);for(let r=-1;r<=2;r++){const h=e+s*r;t.box(new O(c,Dt(h)+.03,h),new O(.03,.014,.03),xr,0)}}}function Mr(t,e,s,i,o){for(const[n,[a,c]]of Ps.entries()){if(a>=i||c<s)continue;const r=yr[n],h=Math.ceil((c-a)/.218),l=(c-a)/h;for(let f=0;f<h;f++){const u=a+l*(f+.5);u<s||u>=i||(br(t,u,l,f,r,o(1.06,1.105),o(.86,1.12)),r.finish==="patch"&&ra.includes(f)&&kr(e,u,l))}for(const{a:f,b:u,last:d,id:p}of Gi){if(f.z<a||f.z>=c||f.z<s||f.z>=i)continue;const{rail:m,finish:M}=r,k=Rt(p*3343);for(const x of d?[f,u]:[f]){if(wr(t,x,m,k),M==="moss"){for(const v of[-.205,-.183,-.161]){const y=Bo.clone().multiplyScalar(.68+k()*.38);e.tube(Pt(x,v),Pt(x,v+.02),.079,.077,y,9,0)}const w=Pt(x,-.18);w.z-=.075;const S=Pt(w,-.08-.1*k());S.z-=.035,e.tube(w,S,.015,.008,Bo,5,0)}M==="patch"&&(e.tube(Pt(x,-.135),Pt(x,-.065),.075,.075,na,9,0),e.tube(Pt(x,-.395),Pt(x,-.345),.078,.078,na,9,0))}if(t.tube(f,u,Mo,Mo,m,10,p),t.tube(Pt(f,-.46),Pt(u,-.46),.055,.055,m),M==="moss"){const x=.08+k()*.11;let w=Pt(f,-.17);for(let S=1;S<=8;S++){const v=S/8,y=Pt(f.clone().lerp(u,v),-.17-x*4*v*(1-v));t.tube(w,y,.018,.018,Bo,6,0),w=y}}if(M==="patch"&&k()>.22){const x=p%2===0;t.tube(Pt(f,x?-.38:-.1),Pt(u,x?-.1:-.38),.036,.03,m)}}}}const{cos:Mt,sin:tt,PI:mt}=Math,zt=new O(0,1,0),J=(t,e,s)=>new O(t,e,s),At=(t,e=1,s=0)=>J(tt(t)*e,s,Mt(t)*e),re=(t,e)=>J(at(t)+e,ae(t,e),t),zo=J(.32,.238,.151),zr=J(.32,.55,.12);class So{data=[];idx=[];vertex(e,s,i,o,n,a){this.data.push(e.x,e.y,e.z,s.x,s.y,s.z,i.x,i.y,i.z,o,n,a)}quad(e,s=2){this.idx.push(e,e+1,e+s,e+1,e+s+1,e+s)}tube(e,s,i,o,n,a=7,c=2){const r=s.clone().sub(e),h=r.length();r.normalize();const l=r.clone().cross(Math.abs(r.y)>.9?J(0,0,1):zt).normalize(),f=r.clone().cross(l);for(let u=0;u<=a;u++){const d=u/a*2*mt,p=l.clone().multiplyScalar(Mt(d)).addScaledVector(f,tt(d));u<a&&this.quad(this.data.length/12),this.vertex(e.clone().addScaledVector(p,i),p,n,d*i,0,c),this.vertex(s.clone().addScaledVector(p,o),p,n,d*i,h,c)}}box(e,s,i,o=5){const n=[J(s.x/2,0,0),J(0,s.y/2,0),J(0,0,s.z/2)];for(let a=0;a<3;a++)for(const c of[-1,1]){const r=e.clone().addScaledVector(n[a],c),h=n[a].clone().normalize().multiplyScalar(c);this.quad(this.data.length/12);for(const l of[-1,1])for(const f of[-1,1]){const u=r.clone().addScaledVector(n[(a+1)%3],l).addScaledVector(n[(a+2)%3],f);this.vertex(u,h,i,u.x+u.y,u.z,o)}}}rock(e,s,i,o){const n=s>.28?8:5,a=J(s*(.84+o()*.2),s*(.56+o()*.42),s*(.83+o()*.36)),c=o()*6;if(s>.28){for(let m=0;m<28;m++)o();const r=Math.abs(e.x-at(e.z))<Et(e.z)+2.85,h=r?s>.68?27:19:12,l=r?s>.68?15:11:7,f=tt(c*3.73),u=Mt(c*5.22),d=.35+.32*Mt(c*2.11);a.y*=.92+.24*f,a.z*=1.1+.26*u;const p=(m,M)=>{const k=Mt(M),x=m+.095*tt(2*M+c),w=tt(x),S=Mt(x),v=tt(M),y=1/Math.max(.75,Math.abs(w),Math.abs(S)),z=1+d*(y-1),g=v*8.1+.9*w+.66*S+c,T=Math.pow(Math.max(0,Mt(g)),9),P=.93+.076*tt(3*x+c+M)+.054*Mt(5*x+3*M)-.063*T+.024*tt(9*x+M*6),A=k*P*z,b=J(w*A,v,S*A);return b.x+=.14*v*u+.038*k*tt(g),b.z+=.085*v*f,b.y=Math.min(b.y,.72+.14*f+.16*b.x*u+.115*b.z)+.023*k*tt(6*x+M*8),b.x=Math.max(-.85+.09*b.z,Math.min(b.x,.84-.18*b.z+.13*b.y)),b.multiply(a).add(e)};for(let m=0;m<=h;m++)for(let M=0;M<=l;M++){const k=2*mt*m/h+c,x=-1.24+M*(mt/2+1.24)/l,w=p(k,x),S=p(k+.05,x).sub(p(k-.05,x)).cross(p(k,x+.04).sub(p(k,x-.04))).normalize();(M===l||S.lengthSq()<.1)&&S.copy(zt),m<h&&M<l&&this.quad(this.data.length/12,l+1),this.vertex(w,S,i.clone().multiplyScalar(.67+.36*tt(x)),s,c,3)}return}a.y*=.46+.29*tt(c*3)**2,a.z*=.74+.52*Mt(c*2)**2;for(let r=0;r<=n;r++){const h=r*2*mt/n+c;for(let l=0;l<4;l++){const f=l*.64-.36,u=At(h,Mt(f),tt(f)),d=u.clone().multiply(a).multiplyScalar(r%n===0?1:.78+o()*.4).add(e);l<3&&r<n&&this.quad(this.data.length/12,4),this.vertex(d,u,i.clone().multiplyScalar(.46+.2*l),s,c,3)}}}mesh(){return ro(new Float32Array(this.data),this.idx)}}function ro(t,e){const s=new As,i=new un(t,12);for(const[o,n,a]of[["position",3,0],["normal",3,3],["tint",3,6],["uv",2,9],["kind",1,11]])s.setAttribute(o,new pn(i,n,a));return s.setIndex(Array.isArray(e)?e:new Ee(e,1)),s}function Ma(t,e=!1){const s=Rt(73+t*711),i=new So,o=t===1,n=t===2,a=t===3,c=a||n?8:11,r=a?e?3:1:n?e?4:2:o?e?9:5:e?13:7,h=a&&e?3:n||a?2:o?e?3:2:e?5:3;for(let l=0;l<c;l++){const f=l*2.4+s()*.4,u=At(f),d=At(f+1.57),p=.62+s()*.68,m=s()*1.18+.12,M=.63+s()*.63,k=s()-.5,x=zr.clone().lerp(J(.065,.26,.126),s()).multiplyScalar(.82+s()*.57);a&&x.set(.19+s()*.29,.28+s()*.34,.1+s()*.12);for(let w=0;w<=r;w++){const S=w/r,v=S*(.43+m)-M*S*S*.79,y=S*(1.12-m*.47),z=a?.55:o?.17:(n?.061:.177)*(.017+Math.pow(Math.sin(S**1.41*mt),.7));for(let g=0;g<h;g++){const T=g*2/(h-1)-1,P=a?u.clone().multiplyScalar(.3).addScaledVector(zt,.83):u.clone().multiplyScalar(1.58*S*M-.43-m).addScaledVector(zt,1.12-m*.47).addScaledVector(d,-k+.36*T),A=a?u.clone().multiplyScalar(S).addScaledVector(zt,S*(m-.67)).addScaledVector(d,T*z):u.clone().multiplyScalar(y).addScaledVector(zt,v+z*((k+S*.33)*T-.3*Math.abs(T))).addScaledVector(d,T*z+.16*S*S*k);if(e&&!a&&!n){const b=tt(l*7.3+S*32+T*1.9),R=T*T;A.y+=z*R*(.125*b-.18*S),A.addScaledVector(d,.033*b*z*T),P.addScaledVector(d,.21*T+.07*b*R).addScaledVector(u,-.085*R*Mt(l*7.3+S*32+T*1.9))}g<h-1&&w<r&&i.quad(i.data.length/12,h),i.vertex(A.multiplyScalar(p),P.normalize(),x.clone().multiplyScalar(a?1:.31+.69*Math.sqrt(S)),T*.5+.5,S,a?6:o?8:4)}}}return i.mesh()}function Sr(){const t=new So,e=Rt(3456);for(let s=0;s<7;s++){const i=s*2.4,o=At(i),n=At(i+mt*.5),a=o.clone().multiplyScalar(.42+.48*e()).addScaledVector(zt,e()*.63-.22);t.tube(J(0,0,0),a,.009,.002,zo,4,18);for(let c=0;c<7;c++){const r=c%2?1:-1,h=a.clone().multiplyScalar(.21+c*.124),l=o.clone().multiplyScalar(.068+.06*e()).addScaledVector(n,r*(.074+.076*e())).addScaledVector(zt,.08*e()-.05),f=l.clone().cross(zt).normalize(),u=h.clone().addScaledVector(l,.18);t.tube(h,u,.002,.001,zo,3,18);const d=J(.149,.29,.083).lerp(J(.46,.53,.19),e()**2);for(let p=0;p<=4;p++)for(let m=-1;m<=1;m++){const M=p*.25,k=.042*tt(mt*M)**.76,x=u.clone().addScaledVector(l,M).addScaledVector(f,k*m).addScaledVector(zt,.024*tt(mt*M)-.019*M*M-.37*Math.abs(m)*k);p<4&&m<1&&t.quad(t.data.length/12,3),t.vertex(x,zt.clone().addScaledVector(f,m*.41).addScaledVector(o,M*.48-.19).normalize(),d,(m+1)*.5,M,19)}}}return t.mesh()}function Ar(){return Ma(3,!0)}const De=[0,1,2,3].map(t=>Ma(t)),ca=[0,1,2].map(t=>Ma(t,!0)),Ht=18;function Oo(t,e,s){const i=Math.floor(t/Ht)-2,o=Math.floor((t+s)/Ht)+2,n=Math.floor(e/Ht)-2,a=Math.floor((e+s)/Ht);return{low:i,high:o,rear:n,front:a,keeps:c=>c>=i&&c<=o||c>=n&&c<=a}}function Tr(t,e){const s=t*Ht,i=s+Ht,o=Rt(t*3131+719),n=(v,y)=>v+(y-v)*o(),a=()=>o()<.5?-1:1,c=new oe,r=new So,h=new So,l=De.map(()=>[]),f=[],u=(v,y,z)=>{if(v!==3&&ge(y.z,y.x)<.08)return;const g=o()*6.28,T=n(.82,1.24);if(v===3){const P=Math.abs(y.x-at(y.z)),A=y.y-Dt(y.z);if(P<3+z*1.85&&A<4+z*1.4&&A>-1-z*1.6)return}l[v].push(new Wt().makeRotationY(g).scale(J(z,z*T,z)).setPosition(y))},d=[-56,-43,-31,-23,-18,-14,-11,-9,-8,-7,-6,-5.5,-5,-4.5,...Array.from({length:65},(v,y)=>(y-32)*.125),4.5,5,5.5,6,7,8,9,11,14,18,23,31,43,56];for(let v=0;v<=108;v++){const y=s+v/6,z=at(y),g=Et(y);for(let T=0;T<d.length;T++){const P=d[T],A=(ae(y,P+.06)-ae(y,P-.06))/.12,b=(ae(y+.06,P+z-at(y+.06))-ae(y-.06,P+z-at(y-.06)))/.12;T<d.length-1&&v<108&&r.quad(r.data.length/12,d.length);const R=ka(y,P);r.vertex(re(y,P),J(-A,1,-b).normalize(),J(Math.abs(P)-g,P,(Js(y)?1:0)-V((.55-ge(y,z+P))/.55)),R.mud,R.depth,1)}}for(const v of oo){let y=function(g,T,P){return J(at(g)+T,Dt(g,T)+P,g)};for(let g=0;g<20;g++){const T=v-Ce+g*.25;if(T<s||T>=i)continue;const P=J(.56,.411,.258).multiplyScalar(.93+.16*Math.sin(g*5.7));for(let A=-4;A<4;A++){r.quad(r.data.length/12);for(const b of[T,T+.237])for(const R of[A*1.14/4,(A+1)*1.14/4]){const C=y(b,R,.042),D=J(-.064*R,1,-(Dt(b+.035,R)-Dt(b-.035,R))/.07).normalize();r.vertex(C,D,P,R,b,5)}}for(const A of[-1,1]){const b=A*1.14;if(r.tube(y(T,b,.047),y(T+.25,b,.047),.049,.049,g%4<2?J(1,.31,.063):J(.115,.119,.1),6,12),g===18&&r.tube(y(T,b,.05),y(T,b,.54),.036,.036,J(1,.33,.056),6,12),g===4||g===10||g===16){r.quad(r.data.length/12);for(const R of[0,.15])for(const C of[A*.63,0]){const D=y(T+R+(C===0?.37:0),C,.069);r.vertex(D,zt,J(1,.72,.32),D.x,D.z,12)}}}}}Mr(r,h,s,i,n);function p(v,y,z,g,T,P,A=!1){const b=y.clone().sub(v),R=b.length(),C=b.clone().normalize(),D=C.clone().cross(zt).normalize(),I=D.clone().cross(C),H=(P()-.5)*.34,$=.045+.1*P(),X=P()*6.28,Q=T?A?4:7:3,W=T?A?5:9:5,U=j=>v.clone().addScaledVector(b,j).addScaledVector(D,R*(H*tt(mt*j)+.027*tt(mt*j*3)*Mt(X))).addScaledVector(I,R*(-$*tt(mt*j)+.034*tt(mt*j*2)));let Y=D.clone();const Z=Array.from({length:Q+1},(j,E)=>U(E/Q));for(let j=0;j<=Q;j++){const E=j/Q,ot=Z[j],gt=Z[Math.min(Q,j+1)].clone().sub(Z[Math.max(0,j-1)]).normalize();Y.projectOnPlane(gt).normalize();const wt=gt.clone().cross(Y),Jt=z*(.075+.925*(1-E)**.81)*(j===0?1.32:1);for(let rt=0;rt<=W;rt++){const Vt=2*mt*rt/W,Ct=Y.clone().multiplyScalar(Mt(Vt)).addScaledVector(wt,tt(Vt)),St=tt(3*Vt+X+E*2.3)+.48*Mt(5*Vt-E*3),Nt=g.clone().multiplyScalar(.94+.058*St+.08*Ct.y);Ct.y>.28&&Nt.lerp(J(.16,.255,.081),.38*(Ct.y-.28)),j<Q&&rt<W&&r.quad(r.data.length/12,W+1),r.vertex(ot.clone().addScaledVector(Ct,Jt*(1+.085*St)),Ct,Nt,Vt*z,E*R,2)}}if(A){const j=Z[2].clone().addScaledVector(D,.23).addScaledVector(C,.22).addScaledVector(zt,.24);r.tube(Z[2],j,z*.47,.006,g,5);return}if(T)for(const j of[3,5]){const E=j===3?-1:1,ot=Z[j].clone().addScaledVector(b,.22+.14*P()).addScaledVector(D,E*R*(.16+.21*P())).addScaledVector(zt,.23+.72*P()),gt=z*(j===3?.44:.29);p(Z[j],ot,gt,g,!0,P,!0),(ot.y>Dt(ot.z)+3.85||Math.abs(ot.x-at(ot.z))>4.8)&&l[3].push(new Wt().makeRotationY(X+j).scale(J(1.18,.84,1.32)).setPosition(ot))}}function m(v,y,z){const g=zo.clone().multiplyScalar(n(.71,1.51)),T=n(12,26),P=v.clone().add(At(o()*6.28,n(.5,3.5),T)),A=v.clone().addScaledVector(zt,-.36),b=v.clone().lerp(P,.078);if(z&&f.push(A.x,A.y,A.z,y*1.16,P.x,P.y,P.z),z){const Y=v.z*.753,Z=[0,.016,.042,.078,.14,.23,.4,.67,1];for(const[j,E]of Z.entries()){const ot=A.clone().lerp(P,E).add(At(Y,.16*tt(E*8)));for(let gt=0;gt<=19;gt++){const wt=gt*mt*2/19,Jt=tt(5*wt+Y+E*3),rt=tt(3*wt+E*4),Vt=Math.exp(-E*43),Ct=y*(1-.72*E+.057*Jt+.048*rt+Vt*(.86+.4*Jt)),St=At(wt-.14*Mt(5*wt+Y+E*3),1,.025+Vt*.6).normalize(),Nt=ot.clone().add(At(wt,Ct));gt<19&&j<Z.length-1&&r.quad(r.data.length/12,20),r.vertex(Nt,St,g.clone().multiplyScalar((1+.073*Jt)*(1-.43*Vt)),wt*y,E*T,2)}}}else r.tube(A,b,y*1.72,y,g,7),r.tube(b,P,y,y*.28,g,6);if(z)for(let U=0;U<5;U++){const Y=v.clone().add(At(U*1.26,n(1.9,4)*y));Y.y=ae(Y.z,Y.x-at(Y.z))-.1;let Z=v.clone().addScaledVector(zt,y*1.91);for(let j=1;j<=4;j++){const E=j*.25,ot=v.clone().lerp(Y,E).add(At(U*1.26+1.57,y*.27*tt(E*5)));ot.y=ae(ot.z,ot.x-at(ot.z))+y*(1.91*(1-E)**3-.22*E),Math.abs(ot.x-at(ot.z))<Et(ot.z)-.12&&(ot.y-=y*.73),r.tube(Z,ot,y*(.61-.53*(E-.25)),y*(.61-.53*E),g,9),Z=ot}}const R=Rt(Math.round(v.z*11781+v.x*103));for(let U=0;U<(z?4:2);U++){const Y=v.clone().lerp(P,n(.26,.65)),Z=At(o()*6.28,n(1.7,4.8),n(.45,2.9)),j=Y.clone().add(Z);if(Y.y>Dt(Y.z)+3.5||Math.abs(j.x-at(j.z))>3.3){if(z){const E=(Y.y-A.y)/(P.y-A.y);Y.copy(A).lerp(P,E).add(At(v.z*.753,.16*tt(E*8)))}p(Y,j,Math.min(.207,y*.41),g,z,R)}u(3,j,n(2.8,6))}if(u(3,P,6),!z)return;const C=n(5.9,9.2),D=o()*6.28,I=n(3,7),H=U=>{const Y=U/(P.y-A.y);return A.clone().lerp(P,Y).add(At(v.z*.753,.16*tt(Y*8)))},$=H(C),X=H(C+1.1),Q=At(D,I*.27);Math.abs($.x-at($.z))<4.4&&(Q.x=Math.sign(v.x-at(v.z))*Math.abs(Q.x));let W=$;for(let U=1;U<=13;U++){const Y=U/13,Z=$.clone().lerp(X,Y).addScaledVector(Q,tt(Y*mt));Z.y-=tt(Y*mt)*1.82,Z.add(At(D+1.57,.31*tt(2*Y*mt))),r.tube(W,Z,.019,.019,J(.17,.18,.08),5),W=Z}u(3,v.clone().addScaledVector(zt,4.2),2)}for(const v of Ai)v.z>=s&&v.z<i&&m(re(v.z,v.a),v.r,!0);for(let v=0;v<150;v++){const y=n(s,i),z=a()*(Et(y)+(v<22?n(1.2,5.7):v<71?n(5.7,16):n(16,40))),g=n(.25,.87)**2,T=ye(y)?Math.max(0,6.5-Math.abs(z))*.56:0,P=z+Math.sign(z)*T;ge(y,at(y)+P)>g+.2&&m(re(y,P),g,v<28)}for(const v of io){let y=function(g,T,P,A,b,R,C){const D=b>.085,I=D?11:7,H=D?5:3,$=z()*6.283,X=J(.21,.226,.218).lerp(J(.58,.457,.342),z()).multiplyScalar(.66+z()*.81);if(z()<.15&&X.set(.6,.578,.52),!(A<s||A>=i))for(let Q=0;Q<=H;Q++)for(let W=0;W<=I;W++){const U=-.54+Q/H*(mt*.5+.54),Y=W/I*mt*2,Z=J(Mt(Y)*Mt(U),tt(U),tt(Y)*Mt(U)),j=Z.clone().multiply(J(b,R,C)).multiplyScalar(1+.068*tt(Y*3+$)*Mt(U));Q<H&&W<I&&g.quad(g.data.length/12,I+1),g.vertex(j.add(J(T,P,A)),Z.divide(J(b,R,C)).normalize(),X,-b,$,3)}};if(v.z+3<s||v.z-3>=i)continue;const z=Rt(v.z*847);for(const g of ga(v))y(r,g.x,g.y,g.z,g.rx,g.ry,g.rz);for(let g=0;g<1950;g++){const T=v.x+(z()-.5)*(g<1500?6.8:15),P=Je(v,T),A=P.center+(z()*2-1)*(P.width+.24),b=T-at(A),R=.017+z()**1.62*.057;y(h,T,ae(A,b)-R*.1,A,R,R*(.32+.34*z()),R*(.56+.66*z()))}}for(const v of Si)v.z>=s&&v.z<i&&r.rock(re(v.z,v.a),v.r,J(.47,.42,.34),o);const M=Rt(98317+t*727),k=(v,y)=>v+(y-v)*M();function x(v,y,z,g,T){for(let P=0;P<z;P++){const A=M()*mt*2,b=g*M()**1.52,R=v+b*tt(A),C=y+.58*b*Mt(A);if(Ms(R)||ye(R)||Math.abs(C)<.24)continue;const D=T*(.18+.82*M()**2)*(1-.42*b/g),I=re(R,C);I.y-=D*.068,h.rock(I,D,J(.47,.425,.37).multiplyScalar(k(.69,1.19)),M)}}for(let v=0;v<88;v++){const y=k(s,i),z=M()<.5?-1:1,g=k(.38,1.5),T=k(.02,6.9),P=z*(Et(y)+T+g*.93);if(ge(y,at(y)+P)<g+.15)continue;const A=re(y,P);A.y-=g*.22;const b=J(.46,.435,.4).lerp(J(.46,.343,.237),.45+.43*tt(y*.088)).multiplyScalar(k(.78,1.25));if(r.rock(A,g,b,M),T<5&&f.push(A.x,A.y,A.z,g*1.09,A.x,A.y+g*.92,A.z),T<1.85&&M()<.75){const R=z*(Et(y)+.12+T*.57);if(x(y,R,8+Math.floor(M()*17),.6+g,.08+.093*g),g>.79){const C=re(y+.52*g,z*(Et(y)+T+.36*g));C.y-=.14*g,r.rock(C,g*.48,b,M)}}}const w=Js(s+Ht*.5),S=Math.floor(k(w?16:3,w?29:9));for(let v=0;v<S;v++){const y=k(s,i),g=(M()<.5?-1:1)*(Et(y)-k(-.16,w?1.21:.73));x(y,g,Math.floor(k(6,23)),k(.42,1.76),k(.043,w?.143:.087))}for(let v=0;v<(w?75:18);v++)x(k(s,i),k(-1.25,1.25),1,.16,.048);for(const[v,y,z,g,T]of[[0,89,.32,3.5,1.44],[1,130,1,8.5,2.23],[1,73,.12,2,.9],[2,324,-.16,1.97,.46],[0,106,2,13,1.35],[2,202,-.39,1,.185]])for(let P=0;P<y;P++){const A=n(s,i),b=a()*(Et(A)+n(z,g)),R=re(A,b);R.y-=.032,u(v,R,Math.min(T*n(.36,1.24),Math.max(.17,Math.abs(b)-.64)))}for(let v=0;v<6;v++){const y=n(s,i);if(ye(y)||Ms(y)||Et(y)>2.1)continue;const z=a()*(Et(y)+n(.09,.35));u(v%2,re(y,z),n(1.05,1.48))}for(let v=0;v<380;v++){const y=n(s,i);if(ye(y)||Ms(y))continue;const z=re(y,a()*(Et(y)+n(-1.39,.3))),g=n(0,6.28),T=n(.023,.17),P=J(.71,.46,.18).multiplyScalar(n(.58,1.16));if(!(ge(y,z.x)<-.07)){z.y+=.016;for(let A=0;A<=4;A++)for(let b=-1;b<=1;b++){const R=A/4,C=T*.21*tt(R*mt),D=z.clone().add(At(g,T*(R-.5))).add(At(g+mt/2,b*C));D.y=ae(D.z,D.x-at(D.z))+.012+T*(.05*Math.abs(b)+.064*tt(mt*R)),A<4&&b<1&&h.quad(h.data.length/12,3),h.vertex(D,At(g+mt/2,-b*.25,1),P,b*.5+.5,R,4)}}}for(const v of[...vi.slice(1),ks])if(s<=v&&v<i){const y=v===ks,z=y?2.15:1.15,g=Et(v)+.25;for(const T of[-1,1]){const P=re(v,T*g);r.tube(P,P.clone().addScaledVector(zt,z),.035,.035,zo),r.box(P.clone().addScaledVector(zt,z-.17),J(.11,.36,.11),J(.99,.29,.036),12)}if(y)for(let T=0;T<24;T++)for(let P=0;P<2;P++)r.box(J(at(v)-g+(T+.5)*g/12,Dt(v)+2.12+P*g/12,v),J(g/12,g/12,.06),J(1,1,1).multiplyScalar((T+P)%2?.096:.95),12)}return c.userData.sight=new Float32Array(f),c.add(new Ft(r.mesh(),e),new Ft(h.mesh(),e)),l.forEach((v,y)=>{const z=new ke(De[y],e,v.length);v.forEach((g,T)=>z.setMatrixAt(T,g)),c.add(z)}),c}function Xa(t){for(const e of t.children)e instanceof ke?e.dispose():e instanceof Ft&&e.geometry.dispose();t.removeFromParent()}function Za(t){return new Ws(t,t,{format:hi,depthTexture:new Ho(t,t)})}const so=new us(49,63),Rr=so.clone().multiplyScalar(4/3);function $a(t,e,s,i=so,o=10,n=no){const{xAt:a,elevation:c}=n,r=s.set(a(t+o),c(t+o),t+o),h=i.x/e,l=i.y/e;return r.x=Math.round((r.x-.6704545*r.y)/h)*h+.6704545*r.y,r.z=Math.round((r.z-.772727*r.y)/l)*l+.772727*r.y,r}function Pr(t,e,s,i,o=no){const{xAt:n,elevation:a}=o,c=t+(i?4:14),r=a(c)-e.y;return s.set(n(c)-e.x-.6704545*r,c-e.z-.772727*r)}class Er{matrices;mesh;count=0;constructor(e,s){const i=e.instanceMatrix.count;this.matrices=new Float32Array(i*16),this.mesh=new ke(e.geometry,s,i),this.mesh.instanceMatrix.setUsage(ve),this.mesh.frustumCulled=!1}capture(e){this.mesh.geometry=e.geometry,this.count=e.count,this.matrices.set(e.instanceMatrix.array.subarray(0,this.count*16))}slice(e,s){const i=Math.floor(e*this.count/s),o=Math.floor((e+1)*this.count/s);if(this.mesh.count=o-i,this.mesh.visible=o>i,!this.mesh.visible)return;const n=this.mesh.instanceMatrix;n.array.set(this.matrices.subarray(i*16,o*16)),n.clearUpdateRanges(),n.addUpdateRange(0,this.mesh.count*16),n.needsUpdate=!0}}class Cr{constructor(e,s=[]){this.depth=e,this.plantDepth=s}scene=new Xs;origin=new O;eye=new O;plants=[];ground=[];index=0;steps=0;get active(){return this.index<this.steps}get first(){return this.index===0}uses(e){const s=e.children[0];return this.ground.some(i=>i.geometry===s.geometry)}cancel(){this.index=this.steps=0,this.scene.clear(),this.ground.length=0}start(e,s,i,o=!1){this.cancel(),this.steps=i,this.eye.copy(s);let n=0;for(const a of e.values())if(a.visible)for(let c=0;c<a.children.length;c++){const r=a.children[c];if(!(!r.visible||!(r instanceof Ft)))if(r instanceof ke){if(!r.count)continue;let h=this.plants[n];(!h||h.matrices.length<r.count*16)&&(h?.mesh.dispose(),h=this.plants[n]=new Er(r,this.depth)),h.capture(r),h.mesh.material=o&&this.plantDepth[c-2]||this.depth,this.scene.add(h.mesh),n++}else{const h=new Ft(r.geometry,this.depth);h.frustumCulled=!1,this.ground.push(h),this.scene.add(h)}}}dispose(){this.cancel();for(const e of this.plants)e.mesh.dispose()}prepare(){for(let e=0;e<this.plants.length;e++){const s=this.plants[e];s.mesh.parent&&s.slice((this.index+3*e)%this.steps,this.steps)}for(let e=0;e<this.ground.length;e++)this.ground[e].visible=e%this.steps===this.index}advance(){return this.index++,this.active?!1:(this.cancel(),!0)}}function Nr(t,e,s,i,o,n){const a=t.planes,c=s.elements;for(let h=0;h<4;h++){const l=h>>1,f=(l?i.y:i.x)*(n?n.getComponent(h):1),u=h%2?-1:1,d=a[h].normal.set(f*c[2]+u*c[l],f*c[5]+u*c[l+3],f*c[8]+u*c[l+6]).normalize();a[h].constant=-d.dot(e)}const r=a[4].normal.set(c[2],c[5],c[8]);a[4].constant=-r.dot(e)-.06,a[5].normal.copy(r).negate(),a[5].constant=r.dot(e)+o}function Dr(t,e,s,i){const{min:o,max:n}=t;return i.min.set(Math.floor(s*(.5+(o.x-e.x-.6704545*(n.y-e.y))/49))-2,Math.floor(s*(.5+(o.z-e.z-.772727*(n.y-e.y))/63))-2),i.max.set(Math.ceil(s*(.5+(n.x-e.x-.6704545*(o.y-e.y))/49))+2,Math.ceil(s*(.5+(n.z-e.z-.772727*(o.y-e.y))/63))+2),i}class Ir{previous=new Da;current=new Da;bounds=new go;part=new go;collect=e=>{e instanceof Ft&&(e.geometry.boundingBox||e.geometry.computeBoundingBox(),this.bounds.union(this.part.copy(e.geometry.boundingBox).applyMatrix4(e.matrixWorld)))};reset(){this.previous.makeEmpty()}update(e,s,i,o){e.updateMatrixWorld(!0),this.bounds.makeEmpty(),e.traverseVisible(this.collect);const n=Dr(this.bounds.expandByScalar(.5),s,i,this.current),{min:a,max:c}=n;if(n.isEmpty()||!Number.isFinite(a.x+a.y+c.x+c.y))return this.reset(),!1;const r=this.previous,h=!r.isEmpty();r.union(n);const l=Math.max(0,r.min.x),f=Math.max(0,r.min.y);return o.set(l,f,Math.min(i,r.max.x)-l,Math.min(i,r.max.y)-f),this.previous.copy(n),h&&o.z>0&&o.w>0}}function Qa(t,e,s,i,o=so){const n=t.planes;n[0].setComponents(1,-.6704545,0,o.x*(.5-i.x/s)),n[1].setComponents(-1,.6704545,0,o.x*((i.x+i.z)/s-.5)),n[2].setComponents(0,-.772727,1,o.y*(.5-i.y/s)),n[3].setComponents(0,.772727,-1,o.y*((i.y+i.w)/s-.5)),n[4].setComponents(0,1,0,32.5),n[5].setComponents(0,-1,0,32.5);for(const a of n)a.normalize().translate(e)}const Lr=De.map((t,e)=>{let s=0;for(const i of[t,ca[e]]){if(!i)continue;const o=i.attributes.position;for(let n=0;n<o.count;n++)s=Math.max(s,Math.hypot(o.getX(n),o.getY(n),o.getZ(n)))}return s}),la=new WeakMap,Ja=.18;function Fr(t,e){const s=t===3,i=(Lr[t]+(s?.15:0))*e,o=1.52*1.38*Math.min(2.8,i)*(s?.039:t===1?.085:.071);return i+o+(s?0:.58)+.001}function Vr(t){const e=De[3].attributes.position,s=t.elements,i=s[1]+.222*s[2],o=s[5]+.222*s[6],n=s[9]+.222*s[10],a=s[13]+.222*s[14];for(let c=0;c<e.count;c++)if(a+i*e.getX(c)+o*e.getY(c)+n*e.getZ(c)<=12.68)return!0;return!1}class Br{source;bounds;indices;last;casters;lastCast=!1;roots=new mn;constructor(e,s){const i=new Wt,o=new O;this.source=new Float32Array(e.instanceMatrix.array),this.indices=new Int32Array(e.count),this.bounds=new Float32Array(e.count*4),s===3&&(this.casters=new Uint8Array(e.count));for(let n=0;n<e.count;n++)e.getMatrixAt(n,i),this.casters&&(this.casters[n]=Number(Vr(i))),o.setFromMatrixPosition(i).toArray(this.bounds,4*n),this.roots.expandByPoint(o),this.bounds[n*4+3]=Fr(s,i.getMaxScaleOnAxis())+Ja,this.indices[n]=n;e.instanceMatrix.setUsage(ve),e.computeBoundingSphere()}reusable(e){if(!this.last)return!1;const{center:s,radius:i}=this.roots;for(let o=0;o<6;o++){const n=e.planes[o],a=this.last.planes[o];if(n.distanceToPoint(s)-a.distanceToPoint(s)+i*n.normal.distanceTo(a.normal)>Ja)return!1}return!0}select(e,s,i){if(i===this.lastCast&&this.reusable(s))return e.count;this.lastCast=i;const o=i?this.casters:void 0;this.last??=new di,this.last.copy(s);let n=0,a=!1;const c=e.instanceMatrix.array,r=this.bounds;t:for(let h=0;h<this.indices.length;h++){if(o&&!o[h])continue;const l=r[4*h],f=r[4*h+1],u=r[4*h+2],d=r[4*h+3];for(let p=0;p<6;p++){const m=s.planes[p],M=m.normal;if(M.x*l+M.y*f+M.z*u+m.constant<-d)continue t}if(this.indices[n]!==h){this.indices[n]=h;for(let p=0;p<16;p++)c[n*16+p]=this.source[h*16+p];a=!0}n++}return a&&(e.instanceMatrix.needsUpdate=!0),e.count=n,n}}function zs(t){return la.get(t)?.source??t.instanceMatrix.array}function Uo(t,e,s=!1){let i=0;for(const o of t.values())if(o.visible)for(let n=2;n<o.children.length;n++){const a=o.children[n];if(!a.visible)continue;let c=la.get(a);c||(c=new Br(a,n-2),la.set(a,c)),i+=c.select(a,e,s)}return i}function Or(t){const e=Ar(),s=new ke(Sr(),t,112);s.instanceMatrix.setUsage(ve),s.frustumCulled=!1;const i=new Wt,o=new O,n=new Map;function a(h){const l=n.get(h);if(l){for(let f=0;f<3;f++){const u=h.children[f+2];u.dispose(),u.parent=null,h.children[f+2]=l[f],l[f].parent=h}h.children[5].geometry=De[3],n.delete(h)}}function c(h,l){if(n.has(h))return;const f=h.children.slice(2,5);n.set(h,f);const u=l??gr(h.children.slice(2).map(zs));for(let d=0;d<3;d++){const p=f[d],m=zs(p),M=new ke(p.geometry,p.material,m.length/16);M.frustumCulled=!1;for(let k=0;k<m.length;k+=16){i.fromArray(m,k);const x=u[d][k/16];i.scale(o.set(x,x,x)),M.setMatrixAt(k/16,i)}p.parent=null,h.children[d+2]=M,M.parent=h}}function r(h,l){let f=0;for(const u of h.values()){if(!u.visible)continue;c(u);const d=u.children[5],p=zs(d);for(let m=0;m<p.length;m+=16)o.fromArray(p,m+12),!(o.distanceToSquared(l)>=225||f===s.instanceMatrix.count)&&(i.fromArray(p,m),s.setMatrixAt(f++,i));d.geometry=e}s.count=f,s.instanceMatrix.needsUpdate=!0}return{twigs:s,plant:c,update:r,restore:a,dispose(){for(const h of n.keys())a(h);s.removeFromParent(),s.dispose(),s.geometry.dispose(),e.dispose()}}}function Ur(){const e=new Uint8Array(25600),s=new Float32Array(6400),i=new fi(e,80,80,vn);i.minFilter=i.magFilter=ui;const o=new O,n=9,a=new Float32Array(80+2*n);function c(r,h){o.set(Math.floor(h.x)-40,Math.floor(h.y),Math.floor(h.z)-40);for(let l=0;l<a.length;l++)a[l]=Dt(o.z+l-n+.5);s.fill(0);for(const l of r.values()){const f=l.children[5],u=zs(f);for(let d=0;d<u.length;d+=16){const p=u[d+12]-o.x-.5,m=u[d+14]-o.z-.5,M=Math.round(m)+n;if(M<0||M>=a.length)continue;const k=u[d+13]-a[M];if(k<1)continue;const x=Math.hypot(u[d],u[d+1],u[d+2]),w=Math.min(n,1+.76*x+.12*k),S=1/(w*w),v=Math.min(.9,x*x*S*.62);for(let y=Math.max(0,Math.ceil(m-w));y<=Math.min(79,m+w);y++)for(let z=Math.max(0,Math.ceil(p-w));z<=Math.min(79,p+w);z++){const g=Math.max(0,1-((p-z)**2+(m-y)**2)*S);s[y*80+z]+=v*g*g}}}for(let l=0;l<80;l++){const f=o.z+l+.5,u=a[l+n],d=at(f);for(let p=0;p<80;p++){const m=l*80+p,M=Math.exp(-s[m]*.88),k=Math.exp(-Math.abs(o.x+p+.5-d)*.33);e[m*4]=255*M,e[m*4+1]=255*(1-M)*(.92-.52*k),e[m*4+2]=255*k,e[m*4+3]=Math.max(0,Math.min(255,128+4*(u-o.y)))}}i.needsUpdate=!0}return{tex:i,origin:o,bake:c}}class ti{scale=1;slow=0;fast=0;last=0;sample(e){const s=e-this.last;if(this.last=e,s<=0||s>130)return this.fast=this.slow=0,!1;this.slow=s>17.8?this.slow+1:Math.max(0,this.slow-.45),this.fast=s<14.4?this.fast+1:Math.max(0,this.fast-3);const i=this.slow>=14?-.05:this.fast>=180?.05:0;if(!i)return!1;this.fast=this.slow=0;const o=Math.max(.8,Math.min(1,Math.round((this.scale+i)*20)/20));return o===this.scale?!1:(this.scale=o,!0)}}const ha=[],Ie=(t,e,s,i="",o="#ffecca")=>{const n=ha.length;return ha.push({name:t,subtitle:i,lettering:e,background:s,ink:o}),n},$t=(t,e,s="#146258")=>Ie(t,"station",s,e),ce=(t,e,s="#213937")=>Ie(t,"brass",s,e,"#ffd69b"),Xt=(t,e="#812f20")=>Ie(t,"vertical",e),It=(t,e="#47291c")=>Ie(t,"wood",e),Qt=(t,e,s)=>Ie(t,"shop",s,e),ts=(t,e,s="#183940")=>Ie(t,"factory",s,e),es=(t,e,s="#8b2822")=>Ie(t,"theatre",s,e,"#ffde98"),T0={finish:$t("FINISH  /  终点","1080 M","#1e292d"),start:$t("山城速降    DOWNHILL","START","#1e292d"),tunnel:$t("临江里","RIVERSIDE LANE","#2a4056"),works:$t("黄桷里","HUANGJUELI","#75352d"),rail:$t("李子坝","LIZIBA    02"),bus:$t("解放碑","JIEFANGBEI    BUS","#1b5364"),cable:It("长江索道","#b82a18"),steps:Xt("十八梯","#271e17"),hongya:Xt("洪崖洞"),monument:Ie("人民解放纪念碑","monument","#f4e6d5","","#b68032"),guotai:ce("重庆国泰艺术中心","GUOTAI  ARTS  CENTER","#272529"),theatre:ce("重庆大剧院","CHONGQING  GRAND  THEATRE"),market:$t("南门菜市","NANMEN    •    FRESH MARKET","#176958"),factory:ts("山城印务二厂","PRINTWORKS    /    02","#942f22"),film:es("长江影剧院","RIVER  CINEMA"),quay:$t("朝天门客运码头","CHAOTIANMEN    /    PIER  03","#18445b"),underpass:$t("滨江路  ↗","RIVERSIDE ROAD","#175e5b")},R0={arts:[ce("山城美术馆","ART MUSEUM"),ce("回廊书店","BOOKS   &   DESIGN","#493b34")],central:[ce("半岛酒店","PENINSULA HOTEL","#473832"),ce("两江百货","DEPARTMENT STORE")],stores:[ce("南岸花房","FLORIST"),ce("渝州钟表","TIMEPIECES","#332b24"),ce("云端影像","PHOTOGRAPHY","#243443"),ce("城市展厅","CITY GALLERY"),ce("嘉陵珠宝","JEWELLERY","#45282b")]},Ki=new Map;function _(t,e,s){Ki.set(t,{sign:e,display:s})}const P0=(t,e)=>Ki.get(t*e);_(159,Qt("黄桷五金","HARDWARE","#244660"));_(165,Qt("街坊理发","BARBER","#973e2b"),"barber");_(-177,Qt("梯坎邮局","POST OFFICE","#145943"),"post");_(183,Qt("半坡小卖部","GROCERY","#9e521e"));_(-195,Qt("青竹洗衣","LAUNDRY","#206678"),"laundry");_(201,Qt("春风裁缝铺","TAILOR","#63384b"));_(-213,Qt("小周车行","BICYCLES","#9c4020"),"bike");_(219,Qt("北巷配钥匙","LOCKSMITH","#355168"));_(231,Qt("石阶杂货","GENERAL STORE","#995139"));_(-225,It("老街豆花"));_(-237,Xt("竹编社","#303e2a"),"fan");_(-249,It("山城小面","#912519"));_(255,It("石阶茶馆","#214737"));_(-261,It("砚池纸行"),"book");_(267,Xt("瓷器铺","#152d3a"),"pottery");_(-273,It("南山木作"));_(279,It("蓝印染坊","#203858"),"indigo");_(-285,Xt("蜀绣","#682c35"));_(291,It("蒲扇斋"),"fan");_(-297,It("旧书局","#354737"),"book");_(303,Xt("陶作坊"),"pottery");_(-309,Xt("巴渝伞庄","#43271e"),"fan");_(315,It("青白布庄","#24394a"),"indigo");_(-321,It("小川刻印"));_(327,Xt("竹笛坊","#263329"));_(-333,It("梯巷客栈","#782724"));_(339,It("铜器铺"),"pottery");_(-351,Qt("坡下修鞋","COBBLER","#5b4835"));_(375,Qt("社区服务站","COMMUNITY","#25526e"));_(-381,Qt("清晨花店","FLOWERS","#913849"),"flower");const qr=[["江津柑橘","produce","#b4521a"],["四季鲜蔬","produce","#245937"],["南山花市","flower","#9b3e57"],["五谷粮行","grain","#975b22"],["青溪瓜果","produce","#277765"],["山里干货","grain","#934728"],["江北菜摊","produce","#356433"],["春日鲜切花","flower","#91355a"],["渝东果品","produce","#c44420"],["石磨杂粮","grain","#78572b"],["绿叶菜园","produce","#285039"],["香料铺","grain","#9e3920"],["合川鲜桃","produce","#b95439"],["南门百合","flower","#a23e55"],["红岩脐橙","produce","#b74c17"],["高山青菜","produce","#206048"]];qr.forEach(([t,e,s],i)=>_((i%2===0?-1:1)*(393+Math.floor(i/2)*6),Qt(t,"NANMEN   /   "+String(i+1).padStart(2,"0"),s),e));_(-447,ts("铅字工场","TYPE   /   01"));_(453,ts("山间版画","SCREENPRINT   /   02","#a64326"));_(-459,ts("版房展厅","GALLERY   /   03","#2c3b57"));_(465,ts("装订车间","BINDERY   /   04","#23544b"));_(-477,ts("厂房咖啡","ROASTERY   /   05","#862b20"));_(483,ts("滚筒工作室","STUDIO   /   06"));_(-903,es("留声唱片","VINYL","#215452"),"music");_(909,Xt("电影院","#89201a"),"film");_(-915,es("山城照相馆","STUDIO","#40303b"));_(921,es("江风剧社","PLAYHOUSE","#283945"));_(-927,Xt("舞厅","#253947"));_(933,es("时光书局","BOOKS","#295142"),"book");_(-939,es("西岸琴行","PIANO","#76342b"),"piano");_(945,Xt("放映室","#993522"));_(-951,es("银幕画报","POSTERS","#213a49"),"film");_(-969,It("嘉陵客栈"));_(-975,Xt("川剧社"));_(-987,It("老灶火锅","#8d1c13"));_(-993,Xt("江上茶楼","#15312d"));_(-1011,It("巴渝戏台","#771b16"));_(-1023,Xt("灯影阁","#371c14"));_(-1029,It("码头老铺"));_(-1041,$t("行李寄存","LEFT LUGGAGE","#155366"));_(-1053,$t("轮渡售票","TICKETS","#194269"));_(-1065,$t("三号候船厅","WAITING HALL   /   03","#11546b"));_(-1077,$t("滨江驿站","RIVER STATION","#233c55"));const E0=t=>ha[t].lettering==="vertical",da=4,Hs=32,C0=Hs*da-30,_r={commuter:["渝江客运 09","#1e4840","#e5d9ad"],lighter:["渝运 217","#242e30","#e8dfca"],launch:["巡江 06","#195e79","#f0e5bd"],container:["长江货运 31","#21343f","#ddd3ad"],catamaran:["江风快线","#104b6f","#bde0e2"],tug:["渝拖 27","#792515","#efd8aa"],sundeck:["半岛观光","#971f16","#ffca86"],heritage:["山城轮渡","#124030","#ffdb94"],pavilion:["巴渝夜宴","#721706","#ffd069"],panorama:["两江星河","#0e2c4a","#a8e1ef"],ferry:["两江小渡","#125591","#fdf0d8"]},xs=736,ws=192;function N0(t,e,s){t.save(),t.scale(e/4096,s/4096),t.translate(0,4096),t.scale(1,-1),Object.entries(_r).forEach(([i,[o,n,a]],c)=>{const r=xs*(c%2),h=Math.floor(c/2)*ws;t.fillStyle=n,t.fillRect(r,h,xs,ws),t.strokeStyle=a,t.lineWidth=4,t.strokeRect(r+26,h+22,xs-52,ws-44),t.fillStyle=a,t.textAlign="center",t.textBaseline="middle",t.font=i==="pavilion"||i==="heritage"?"144px mashanzheng, KaiTi, serif":'bold 115px "Microsoft YaHei", sans-serif',t.fillText([...o].join(" "),r+xs/2,h+ws/2+8,614)}),t.restore()}const xt=(t=0,e=0,s=0)=>new O(t,e,s),D0=(t,e=0,s=0)=>xt(_a.xAt(t)+e,_a.track(t,e)+s,t),qo=6646893,ei=2633781,jr=16050639,I0=16733450,L0=13474649;var za=(t=>(t[t.Concrete=40]="Concrete",t[t.Granite=41]="Granite",t[t.Asphalt=42]="Asphalt",t[t.Plaster=43]="Plaster",t[t.Tile=44]="Tile",t[t.Steel=45]="Steel",t[t.Glass=46]="Glass",t[t.Plank=47]="Plank",t[t.Paint=48]="Paint",t[t.Rubber=49]="Rubber",t[t.Glow=50]="Glow",t[t.Fabric=51]="Fabric",t[t.Sign=52]="Sign",t[t.Leaves=53]="Leaves",t[t.Water=54]="Water",t[t.Tower=55]="Tower",t[t.Mountain=56]="Mountain",t[t.Bird=57]="Bird",t[t.Spray=58]="Spray",t[t.Train=59]="Train",t[t.Boat=60]="Boat",t[t.Drain=61]="Drain",t[t.Banner=62]="Banner",t[t.Grid=63]="Grid",t[t.Stripe=64]="Stripe",t[t.Stem=65]="Stem",t[t.Fruit=66]="Fruit",t[t.Stucco=67]="Stucco",t[t.Curtain=68]="Curtain",t[t.Cabin=69]="Cabin",t[t.CabinSign=70]="CabinSign",t[t.Timber=71]="Timber",t[t.Brick=72]="Brick",t[t.Lantern=73]="Lantern",t[t.Slate=74]="Slate",t[t.Rock=75]="Rock",t[t.Scroll=76]="Scroll",t[t.Stone=77]="Stone",t[t.Vine=78]="Vine",t[t.Apartments=79]="Apartments",t[t.Office=80]="Office",t[t.Fins=81]="Fins",t[t.Bands=82]="Bands",t[t.Theatre=83]="Theatre",t[t.Inscription=84]="Inscription",t[t.Bronze=85]="Bronze",t[t.Crown=86]="Crown",t[t.Cable=87]="Cable",t[t.Bank=88]="Bank",t[t.Mural=89]="Mural",t[t.ShopWindow=90]="ShopWindow",t[t.Paper=91]="Paper",t[t.Bulb=92]="Bulb",t[t.Foliage=93]="Foliage",t[t.Sprig=94]="Sprig",t[t.Trim=95]="Trim",t[t.RoadPaint=96]="RoadPaint",t[t.FilmSign=97]="FilmSign",t[t.Tenement=98]="Tenement",t[t.FilmAC=99]="FilmAC",t[t.Limewash=100]="Limewash",t[t.Masonry=101]="Masonry",t[t.Outcrop=102]="Outcrop",t[t.HomeGlass=103]="HomeGlass",t[t.Ivy=104]="Ivy",t[t.Porcelain=105]="Porcelain",t[t.Linen=106]="Linen",t[t.RiverGlass=107]="RiverGlass",t[t.FlutedGlass=108]="FlutedGlass",t[t.SkyLobby=109]="SkyLobby",t[t.CoveLight=110]="CoveLight",t[t.Patina=111]="Patina",t[t.Room=112]="Room",t[t.Print=113]="Print",t[t.Canvas=114]="Canvas",t[t.Quilt=115]="Quilt",t[t.Resident=116]="Resident",t[t.Cotton=117]="Cotton",t[t.Tail=118]="Tail",t[t.Enamel=119]="Enamel",t[t.LeafTip=120]="LeafTip",t[t.Oak=121]="Oak",t[t.Foundry=122]="Foundry",t[t.Zinc=123]="Zinc",t[t.Ashlar=124]="Ashlar",t[t.Render=125]="Render",t[t.Handbill=126]="Handbill",t[t.Passenger=127]="Passenger",t[t.Stroller=128]="Stroller",t))(za||{});const Hi=new Set(Object.values(za).filter(t=>typeof t=="number"));for(const t of[56,54,59,60,57,69,70,87,68,79,80,81,82,107,108,109,83,86,90,93,94,99,102,98,91])Hi.delete(t);function F0({data:t}){for(let e=11;e<t.length;e+=12)if(!Hi.has(t[e]))return!1;return!0}const _o=xt(),jo=xt();class Gr{blockers=[];fixtures=[];lights=[];fixture(e,s,i=0,o=1){const n=new Wt().makeRotationY(i).scale(typeof o=="number"?xt(o,o,o):o).setPosition(s);this.fixtures.push({model:e,matrix:n.elements})}light(e,s,i,o){const n=a=>(s>>a&255)*i/255;this.lights.push([e.x,e.y,e.z,o,n(16),n(8),n(0),0])}data=[];idx=[];packed(){return{data:new Float32Array(this.data),idx:this.data.length/12>=65535?new Uint32Array(this.idx):new Uint16Array(this.idx)}}vessel(e,s,i,o,n){const a=this.data.length/12,c=Math.sign(o),r=e.data;for(let h=0;h<r.length;h+=12){const l=r[h+11],f=l===113,u=l===103||l===46,d=(n%2*xs+15+r[h+9]*(xs-30))/4096,p=1-(Math.floor(n/2)*ws+12+r[h+10]*(ws-24))/4096;this.data.push(s+c*r[h],-233+r[h+1],i+c*r[h+2],c*r[h+3],r[h+4],c*r[h+5],f?d:r[h+6],f?p:r[h+7],r[h+8],o,u?l+r[h+10]*.4:l,60)}for(const h of e.idx)this.idx.push(a+h)}ridge(e,s,i){const o=this.data.length/12,n=e.length,a=e[0].length,c=xt(),r=xt(),h=xt();for(let l=0;l<n;l++){const f=(l+1)%n,u=(l+n-1)%n;for(let d=0;d<a;d++){const p=e[l];if(c.subVectors(e[f][d],e[u][d]),r.subVectors(p[Math.min(d+1,a-1)],p[Math.max(d-1,0)]),h.crossVectors(r,c).normalize(),this.vertex(p[d],h,i,2+s,d/(a-1),56),d+1===a)continue;const m=o+l*a+d,M=o+f*a+d;this.idx.push(m,M,m+1,M,M+1,m+1)}}}vertex(e,s,i,o,n,a){this.data.push(e.x,e.y,e.z,s.x,s.y,s.z,(i>>16&255)/255,(i>>8&255)/255,(i&255)/255,o,n,a)}quad(e,s,i,o,n,a,c,r=0){const h=this.data.length/12;c??=_o.subVectors(s,e).cross(jo.subVectors(i,e)).normalize();let l=0,f=r,u=1,d=r+1;if(a===52||a===76||a===84||a===70){const p=Math.floor(r/Hs),m=r%Hs;l=(p+.004)/da,u=(p+.996)/da,f=(m+.028)/Hs,d=(m+.972)/Hs}else if(a===97){const p=r-12,m=r<12,M=m?r*256:p%4*1024,k=m?0:1280+Math.floor(p/4)*384;l=(M+5)/4096,u=(M+(m?251:1019))/4096,f=(k+5)/4096,d=(k+(m?1275:379))/4096}else a===89&&(l=.751,u=.999,f=r===3?.0635:(r+1)/4+.001,d=r===3?.249:f+.248);this.vertex(e,c,n,l,f,a),this.vertex(s,c,n,u,f,a),this.vertex(i,c,n,l,d,a),this.vertex(o,c,n,u,d,a),this.idx.push(h,h+1,h+2,h+1,h+3,h+2)}sheet(e,s,i,o,n,a,c,r=0,h=0,l=1,f=1){const u=this.data.length/12,d=_o.subVectors(s,e).cross(jo.subVectors(i,e)).normalize(),p=m=>c+.001+.998*m;this.vertex(e,d,n,r,p(h),a),this.vertex(s,d,n,l,p(h),a),this.vertex(i,d,n,r,p(f),a),this.vertex(o,d,n,l,p(f),a),this.idx.push(u,u+1,u+2,u+1,u+3,u+2)}resident(e,s,i,o,n){const a=this.data.length/12,c=Math.cos(i),r=Math.sin(i);for(let h=0;h<e.data.length;h+=12){const l=e.data,f=l[h],u=l[h+1],d=l[h+2],p=n>0&&f>.34?Math.min(1,Math.max(0,(u-1.21)/.57)):n<0&&f<-.045&&u>.94&&u<1.37?-Math.min(1,Math.max(0,(d-.223)/.128)):0;this.data.push(s.x+o*(f*c+d*r),s.y+o*u,s.z+o*(f*r-d*c),c*l[h+3]+r*l[h+5],l[h+4],r*l[h+3]-c*l[h+5],l[h+6],l[h+7],l[h+8],u,p,l[h+11])}for(const h of e.idx)this.idx.push(a+h)}patch(e,s,i,o){const n=this.data.length/12;for(let a=0;a<4;a++)this.vertex(e[a],s[a],i,a%2,a>>1,o);this.idx.push(n,n+1,n+2,n+1,n+3,n+2)}facade(e,s,i,o,n,a,c,r,h,l){const f=this.data.length/12,u=_o.subVectors(s,e).cross(jo.subVectors(i,e)).normalize();this.vertex(e,u,n,c,(e.y-h)/l,a),this.vertex(s,u,n,c+r,(s.y-h)/l,a),this.vertex(i,u,n,c,(i.y-h)/l,a),this.vertex(o,u,n,c+r,(o.y-h)/l,a),this.idx.push(f,f+1,f+2,f+1,f+3,f+2)}box(e,s,i,o,n,a=48){s>=1.5&&o>=1.5&&i>=1.5&&(a===40||a===56||a===55||a===43||a===100||a===101||a===72||a===98)&&this.blockers.push(e.x-s/2,e.y-i/2,e.z-o/2,e.x+s/2,e.y+i/2,e.z+o/2);const c=[xt(s/2),xt(0,i/2),xt(0,0,o/2)];for(let r=0;r<3;r++)for(const h of[-1,1]){const l=e.clone().addScaledVector(c[r],h),f=c[(r+1)%3],u=c[(r+2)%3],d=(p,m)=>l.clone().addScaledVector(f,p).addScaledVector(u,m);this.quad(d(-1,-1),d(1,-1),d(-1,1),d(1,1),n,a,c[r].clone().normalize().multiplyScalar(h))}}tube(e,s,i,o,n=45,a=7,c=i,r=!1){const h=s.clone().sub(e).normalize(),l=h.clone().cross(Math.abs(h.y)>.9?xt(1):xt(0,1)).normalize(),f=h.clone().cross(l),u=this.data.length/12;for(let d=0;d<=a;d++){const p=d/a*Math.PI*2,m=l.clone().multiplyScalar(Math.cos(p)).addScaledVector(f,Math.sin(p));this.vertex(e.clone().addScaledVector(m,i),m,o,d/a,0,n),this.vertex(s.clone().addScaledVector(m,c),m,o,d/a,1,n);const M=u+d*2;d<a&&this.idx.push(M,M+1,M+2,M+1,M+3,M+2),r&&d>1&&this.idx.push(u,M,M-2,u+1,M-1,M+1)}}sag(e,s,i,o,n,a=49){let c=e;for(let r=1;r<=12;r++){const h=r/12,l=e.clone().lerp(s,h);l.y-=i*4*h*(1-h),this.tube(c,l,o,n,a,5),c=l}}sign(e,s,i,o,n,a=52){const c=o===0?s:0,r=-o*s,h=(l,f)=>e.clone().add(xt(c*l,i*f,r*l));if(a===76){this.quad(h(.5,.5),h(.5,-.5),h(-.5,.5),h(-.5,-.5),16777215,a,xt(-o,0,o?0:-1),n);return}this.quad(h(-.5,.5),h(.5,.5),h(-.5,-.5),h(.5,-.5),16777215,a,xt(-o,0,o?0:-1),n)}panel(e,s,i,o,n){this.quad(e,s,e.clone().add(xt(0,i)),s.clone().add(xt(0,i)),o,n)}}function V0(t){const e=new Gr,s=(o,n,a,c,r,h,l,f=45)=>e.box(xt(o,n,a),c,r,h,l,f),i=t===1?4481883:9801340;s(0,0,0,2.22,1.72,.13,ei),s(0,.01,.081,2.1,1.56,.038,7963776,46);for(const o of[-1.06,-.37,.37,1.06])s(o,0,.125,.047,1.65,.062,i);for(const o of[-.8,.42,.8])s(0,o,.12,2.18,.054,.064,i);if(s(0,-.88,.085,2.42,.14,.38,12498852,40),s(0,.93,.13,2.47,.12,.48,11711401,40),t===1){s(0,-1.22,.39,2.7,.2,1.04,11379338,40);for(const o of[.36,.88])for(const n of[-1,1])s(1.29*n,-.62,o,.048,1.11,.05,i);for(let o=0;o<=14;o++)s(-1.29+o*.184,-.66,.88,.025,.96,.026,i);for(const o of[-.17,-.95])s(0,o,.88,2.68,.06,.05,i);for(const o of[-1,1])s(o*1.29,-.17,.45,.062,.063,.91,i),o===1&&s(.8,-.56,.91,.77,.81,.045,11887170,51)}else if(t===2){for(let o=0;o<11;o++)s(-1.04+o*.208,0,.26,.027,1.72,.027,qo);for(const o of[-.4,.4])s(0,o,.26,2.16,.027,.03,qo);s(.51,-1.31,.21,.98,.67,.42,14078654,48),e.tube(xt(.35,-1.31,.42),xt(.35,-1.31,.45),.273,ei,49,16,.273,!0);for(let o=0;o<10;o++)s(.35,-1.55+o*.052,.457,.52,.013,.015,qo);s(.81,-1.15,.43,.21,.062,.02,5996935),e.tube(xt(.99,-1.36,.19),xt(1.26,-.55,.06),.036,jr)}return e.packed()}function B0(t,e,s){t.push(...new Wt().makeRotationY(-s*Math.PI*.5).setPosition(e).elements)}const O0=["rough_plaster_broken","rustic_stone_wall","rock_face_02","rock_face_04"].flatMap(t=>["diff","nor_gl","arm"].map(e=>t+"_"+e+"_2k.jpg"));function Yr(t){if(t.byteLength!==702068)throw Error("岩壁模型数据不完整");const s=new Float32Array(t,0,16396*3),i=new Float32Array(t,196752,16396*3),o=new Float32Array(t,393504,16396*2),n=new Float32Array(16396*12);for(let a=0;a<16396;a++){const c=a*3,r=s[c]+.905,h=s[c+1],l=Math.max(0,Math.abs(r)-.96,h-1.91,.17-h);n.set([r,h,s[c+2]-.94-l*l*7.8,i[c],i[c+1],i[c+2],1,1,1,o[2*a],1-o[2*a+1],za.Outcrop],a*12)}return ro(n,new Uint16Array(t,524672,88698))}function Kr(t){const e=new Map,s=new TextDecoder;for(let i=0;i<t.byteLength;){const o=new DataView(t,i,24),n=s.decode(new Uint8Array(t,i,16)).replace(/\0.*$/,""),a=o.getUint32(16,!0),c=o.getUint32(20,!0);i+=24;const r=new Float32Array(t,i,a);i+=r.byteLength;const h=new Uint16Array(t,i,c);i+=h.byteLength,e.set(n,ro(r,h))}return e}function U0(t,e){const s=Kr(t);return s.set("outcrop",Yr(e)),s}const Wi=32,Ss=32;function q0(t,e,s,i){const o=Math.floor(i)-2*Ss;for(let n=0;n<Ss;n++)t[2*n]=s,t[2*n+1]=0;for(let n=0;n<s;n++){const a=e[n*8+2]-o,c=e[n*8+3]+.01,r=Math.max(0,Math.floor((a-c)/4)),h=Math.min(Ss-1,Math.floor((a+c)/4));for(let l=r;l<=h;l++)t[2*l]===s&&(t[2*l]=n),t[2*l+1]=n+1}}function _0(t,e,s){const i=a=>Math.abs(a[2]-s-11)-a[3]*.36;e.sort((a,c)=>i(a)-i(c)),t.fill(0);const o=Math.min(e.length,Wi),n=e.length>o?i(e[o]):60;for(let a=0;a<o;a++){const c=e[a],r=Math.max(0,Math.min(1,(n-i(c))*.2));t.set(c,a*8);for(let h=4;h<=6;h++)t[a*8+h]*=r}return o}const Hr=`
const vec3 sunset=vec3(.721,.06,.691);
const vec3 blueHour=vec3(.47,.693,1.);
const vec3 warmBank=vec3(1.,.59,.28);
vec3 eveningHaze(vec3 rd){
 float glow=pow(clamp(dot(rd,sunset),0.,1.),5.);
 return mix(vec3(.113,.226,.339)+glow*vec3(.204,.094,.048),
   vec3(.086,.158,.245)+glow*vec3(.116,.065,.044),rain);
}
vec3 eveningAir(vec3 col,float dist,vec3 dir){
 float dens=(.001006+.00034*exp(-dir.y*2.7))*clamp(dist-1.,0.,1700.);
 dens*=mix(1.,.74,smoothstep(.015,.234,dir.y)*(1.-rain));
 dens*=1.-.31*smoothstep(.012,.63,dir.y);
 return mix(col,eveningHaze(dir),1.-exp(-dens*(.67+.725*rain)));
}
`,Xi=Hr+`
uniform sampler2D filmNoise;
vec3 eveningSky(vec3 rd){
 float elev=max(0.,rd.y);
 float sunward=clamp(dot(rd,sunset),0.,1.);
 vec2 p=rd.xz/(.15+elev);
 float cloud=textureLod(filmNoise,p*.063+vec2(.041,.3),1.).b*.65+textureLod(filmNoise,p*.125,1.).a*.32+textureLod(filmNoise,p*.33,2.).a*.13;
 float cover=smoothstep(.395,.666,cloud+.065*rain);
 vec3 blue=mix(vec3(.51,.627,.66),vec3(.046,.152,.347),smoothstep(0.,.56,pow(elev,.74)));
 vec3 pink=vec3(1.05,.355,.131)*pow(sunward,6.)*exp(-elev*3.)*(1.-.59*rain);
 vec3 clouds=mix(vec3(.188,.284,.409),vec3(.067,.144,.255),min(1.,elev*1.99))+pink*.65;
 vec3 skyCol=mix(blue+pink*1.7,clouds,cover*.85);
 skyCol+=vec3(.67,.344,.114)*pow(sunward,47.)*(1.-.45*cover);
 skyCol+=vec3(1.,.69,.28)*pow(sunward,661.)*.96;
 return mix(eveningHaze(rd)*1.55,skyCol,smoothstep(-.06,.19,rd.y))*(1.-rain*.22);
}
`,j0=Xi+`
uniform vec4 lamps[${Wi*2}];
uniform ivec2 lampRanges[${Ss}];
vec3 lampLight(vec3 w,vec3 N,vec3 V,vec3 albedo,float gloss,float shine,float fres,float metal){
 vec3 illum=vec3(0.);
 int slab=int(floor((w.z-floor(eye.z))*.25))+${Ss/2};
 ivec2 range=lampRanges[clamp(slab,0,${Ss-1})];
 for(int i=range.x;i<range.y;i++){
   vec4 p=lamps[i*2];
   vec3 l=p.xyz-w;
   float ds=dot(l,l);
   if(ds<p.w*p.w){
     l*=inversesqrt(ds+.00001);
     float a=1.-ds/(p.w*p.w);
     if(w.z>90. && p.w<4.9){
       // Recessed fittings cannot shine through the slab or adjacent party walls.
       a*=1.-smoothstep(.88,1.78,w.y-p.y);
       a*=1.-smoothstep(1.811,3.17,abs(p.z-w.z));
       a*=1.-smoothstep(1.906,3.526,abs(p.x-w.x));
     }
     vec3 ir=lamps[i*2+1].rgb*(a*a/(1.+.27*ds));
     float nd=max(0.,dot(l,N));
     float b=pow(max(0.,dot(normalize(l+V),N)),shine);
     illum+=ir*(albedo*nd*.81+gloss*(.59+1.9*fres)*b*mix(vec3(1.),albedo+.18,metal));
   }
 }
 return illum;
}
vec3 shopInterior(vec2 uv,vec3 w,vec3 tint){
 float seed=rand(floor(w.xz*.7));
 float panes=step(.075,fract(uv.x*3.));
 float shelf=step(.15,fract(uv.y*2.15+.45));
 float items=rand(floor(vec2(uv.x*10.+seed,uv.y*2.15)));
 float stock=mix(.23,1.,smoothstep(.24+.48*items,.34+.48*items,fract(uv.y*2.15+.45)));
 panes*=mix(.45,1.,shelf)*mix(stock,1.,.37)*(.5+.5*step(.12,fract(uv.y*27.1)));
 if(uv.y<.496)panes*=.24;
 if(uv.y>2.31)panes*=.45;
 return tint*panes*(.52+.51*seed)*(.39+.6*smoothstep(.4,.88,uv.y)+.18*noise2(w.xz));
}
float roomHash(vec2 p){
 vec3 q=fract(p.xyx*vec3(.1031,.11369,.13787));
 q+=dot(q,q.yzx+19.19);
 return fract((q.x+q.y)*q.z);
}
vec3 occupiedWindows(vec2 grid,vec2 footprint,bool office){
 vec2 cell=floor(grid),q=fract(grid);
 float seed=roomHash(cell+vec2(2.12,.36));
 float row=roomHash(vec2(cell.y,floor(grid.x/32.)));
 float w=roomHash(cell*1.63+18.14);
 float c=roomHash(cell.yx+923.);
 float lit=step((office?.732:.77)+.175*(row-.46),seed);
 float panel=1.-max(repeatStrip(grid.x,footprint.x,office?.143:.262),repeatStrip(grid.y,footprint.y,office?.23:.356));
 float bars=1.-.69*repeatStrip(q.x-.5,footprint.x,.044)-.39*repeatStrip(q.y-.69,footprint.y,.026);
 bars*=1.-.49*step(.72,w)*step(.51-.33*c,q.y)-.31*step(q.y,.37+.12*w);
 vec3 wc=c>.92?vec3(.41,.71,1.):mix(vec3(1.,.322,.079),vec3(1.,.761,.441),c);
 float level=(.25+1.71*pow(w,2.92))*max(.1,bars)*(office?.42+.81*row:1.);
 float fade=1.-smoothstep(.44,1.42,max(footprint.x,footprint.y));
 return mix(vec3(.033,.021,.012),wc*panel*lit*level,fade);
}
`,G0=`
    vec3 refl=reflect(-V,N);
    float fres=.035+.965*pow(1.-min(1.,nv),4.6);
    float skyView=mix(.54,1.,sky)*(.54+.26*shadowing+.2*ao);
    if(facade||id==KMountain||id==KCable)skyView=.97;
    float open=smoothstep(.46,.95,sky);
    float polish=pow(1.-min(rough,.98),2.);
    float gloss=.011+.115*polish+metal*(.045+.27*polish)+.28*water;
    float shine=8.+polish*166.+water*42.;
    float y=N.y;
    vec3 skyLight=blueHour*(.263+.41*y+.137*y*y)+.067;
    vec3 sunLight=warmBank*(.067+.42*open)*(.19+shadowing*.81)
      *max(dot(N,normalize(vec3(.72,.38,.54))),0.)*(1.-.6*rain);
    vec3 bounce=vec3(.12,.068,.031)*max(.0,.58-y)*(.31+.69*open);
    rgb=ao*albedo*(skyLight+sunLight+bounce)*skyView;
    rgb+=gloss*skyView*(.23+1.25*fres)*blueHour*sat(refl.y+.21);
    rgb+=gloss*skyView*warmBank*pow(sat(dot(refl,sunset)),shine)*1.24*(.14+.86*shadowing);
    vec3 emission=albedo*emit*.13;
    if(facade&&!horizontal&&!curtain){
      rgb*=vec3(.52,.63,.76);
      emission=occupiedWindows(grid,footprint,false);
    }else if(id==KTenement){
      vec2 d=abs(fract(uv0)-vec2(.5,.518));
      float pane=1.-smoothstep(.0,.012,max(d.x-.372,d.y-.296));
      emission=occupiedWindows(uv0+floor(w.z*.01),fwidth(uv0),false)*pane;
    }else if(id==KGlass){
      vec2 unit=uv*vec2(.79,.52);
      rgb*=.52;
      emission=occupiedWindows(unit,fwidth(unit),false)*.77;
    }else if(id==KShopWindow){
      emission=shopInterior(uv0,w,albedo)*1.49;
      rgb*=.11;
    }else if(id==KSign||id==KScroll||id==KCabinSign||id==KFilmSign){
      float ink=max(c.r,max(c.g,c.b));
      emission=albedo*(id==KFilmSign?2.16:id==KScroll?2.4:1.58)*(.87+.23*grain);
      emission+=c*.17*(1.-smoothstep(.62,.85,ink));
    }else if(id==KLantern||id==KPaper){
      emission=vec3(1.,colour.g>.48?.32:.057,.006)*3.68*(.43+.54*nv)*(.68+.32*step(.118,fract(w.y*18.)));
    }else if(id==KBulb){
      emission=albedo*(colour.g>.84?5.3:13.);
    }else if(id==KGlow){
      emission=albedo*(colour.g<.8?1.35:3.2);
    }else if(id==KCoveLight){
      emission=albedo*1.05;
    }else if(id==KTrim){
      emission=albedo*1.39;
    }else if(id==KCable){
      emission=vec3(1.,.583,.206)*.83;
    }else if(id==KTheatre){
      emission=albedo*vec3(.09,.56,.81);
    }else if(id==KMural)emission=albedo*.42;
    else if(id==KBanner || id==KRoadPaint || id==KStripe)emission=albedo*.25;
    else if(id==KPaint&&colour.r>.91&&colour.g<.46)emission=albedo*.53;
    if(id==KMountain&&dist>620.){
      float mist=smoothstep(590.,1560.,dist);
      float glow=pow(sat(dot(-V,sunset)),5.);
      rgb+=mist*(vec3(.073,.129,.216)+glow*vec3(.304,.149,.078))*(1.-.35*rain);
    }
    if(id==KTrim&&dist>165.)emission*=mix(1.,.33,smoothstep(165.,438.,dist));
    if(dist<54. && id!=KSign && id!=KScroll && id!=KBulb && id!=KWater && id!=KMountain){
      rgb+=lampLight(w,N,V,albedo,gloss,shine,fres,metal)*(1.-smoothstep(39.,54.,dist));
      if(horizontal&&abs(edge)<6.&&abs(elevation.y)<1.7){
        vec3 dv=-basis*V;
        float radial=dot(dv.xy*vec2(2.85,4.6)+vec2(0,.36),dv.xy*vec2(2.85,4.6)+vec2(0,.36));
        rgb+=vec3(.87,.95,1.)*albedo*1.34*exp(-radial*1.56)*smoothstep(.35,3.,dist)*exp(-dist*.079);
      }
    }
    if(id==KBank||id==KPlank)rgb+=albedo*vec3(.084,.096,.128);
    if(water>.08) {
      // Broad glints break into fine grain on the rough shoulders of a puddle.
      float rip=noise2(w.xz*vec2(31.,44.));
      rgb*=.793+.414*rip;
      rgb+=water*vec3(.022,.045,.073)*(.31+.78*rip)*sky;
    }
    rgb+=emission;
`,Wr=Xi+`
vec3 filmSample(vec2 st,float level){
 vec3 a=textureLod(scene,st,level).rgb;
 #ifndef REAL
 a=a*a/.48;
 #endif
 return a;
}
vec3 filmBlur(vec2 st,float level){
 vec2 off=(.52*exp2(level))/vec2(textureSize(scene,0));
 vec2 flip=vec2(off.x,-off.y);
 return .25*(filmSample(st+off,level)+filmSample(st-off,level)+filmSample(st+flip,level)+filmSample(st-flip,level));
}
vec3 gradeEvening(vec3 c,vec2 st,float radius,float dust,float z){
 vec3 glow=filmBlur(st,2.)*.24+filmBlur(st,3.)*.26+filmBlur(st,4.)*.23+filmBlur(st,5.)*.19+filmBlur(st,6.)*.13;
 c+=max(glow-.067,vec3(0))*.288;
 vec3 flare=vec3(0.);
 for(int i=-3;i<=3;i++){
   vec3 s=filmSample(st+vec2(.0057*float(i),.00011*float(i)),2.35);
   flare+=max(s-1.46,vec3(0.))*(1.-.177*abs(float(i)));
 }
 c+=flare*vec3(.012,.009,.006);
 if(z<70.)c+=clamp(filmSample(st,0.)-filmBlur(st,1.),vec3(-.16),vec3(.45))*.09;
 c*=mix(1.12,.94,smoothstep(930.,996.,eye.z))*max(.61,1.-.21*radius-.092*radius*radius);
 c=max(vec3(0.),c*vec3(1.002,1.043,1.061)-.003);
 c=clamp((c*(2.34*c+.031))/(c*(2.09*c+.73)+.17),0.,1.);
 c=mix(vec3(dot(c,vec3(.26,.63,.11))),c,1.015);
 c=pow(max(vec3(0.),c),vec3(.463));
 c+=vec3(.014,.027,.041)*pow(max(0.,1.-max(max(c.x,c.y),c.z)),2.);
 return c+.012*(dust-.5);
}
vec3 mirrorRay(vec3 c,vec3 p,vec3 dir,float water,vec3 normal,vec2 bump,float t){
 float z=p.z;
 vec3 n=normalize(normal+vec3(bump.x,0.,bump.y));
 vec3 ray=basis*reflect(dir,n);
 vec3 co=vec3(.082,.145,.21);
 float hit=0.;
 float prev=.015;
 for(int i=0;i<32;i++){
   if(i>=reflectionSteps||t>65.)break;
   vec3 pos=p+ray*t;
   if(pos.z<.1)break;
   vec2 q=screenUV(pos);
   if(any(greaterThan(abs(q-.5),vec2(.497))))break;
   float src=depthAt(q);
   float delta=pos.z-src;
   if(delta>0. && delta<max(.38,t*.58) && src>z*.96){
      float lo=prev,hi=t,hitDepth=src;
      for(int j=0;j<5;j++){
        float r=.5*(lo+hi);
        vec3 m=p+ray*r;
        float d=depthAt(screenUV(m));
        if(m.z>d){hi=r;hitDepth=d;}else lo=r;
      }
      q=screenUV(p+ray*hi);
      vec4 s=textureLod(scene,q,0.);
      if(s.a>.94&&hitDepth>z*.96){
         co=min(filmSample(q,1.28+1.35*(1.-water)),vec3(3.5));
         hit=(1.-smoothstep(.41,.497,max(abs(q.x-.5),abs(q.y-.5))))*smoothstep(.26,1.,hi);
         break;
      }
   }
   prev=t;
   t=t*1.184+.21;
 }
 float fres=.11+.92*pow(1.-clamp(abs(dot(n,dir)),0.,1.),3.);
 float f=.95*fres*water*smoothstep(1.1,2.75,z)*(1.-smoothstep(23.,45.,z));
 return c*(1.-.51*f)+mix(vec3(.058,.103,.149),co,hit)*f*.98;
}
// The central ray and both roughness samples share a surface and noise field.
vec3 roadMirror(vec3 c,vec3 p,vec3 n,vec3 dir,float water){
 float z=p.z;
 if(n.y<.5)return c;
 vec2 xz=(eye+transpose(basis)*p).xz;
 vec4 grit=textureLod(filmNoise,xz*vec2(.324,.157),.5+log2(max(1.,z*.16)));
 vec4 pat=textureLod(filmNoise,xz*vec2(.067,.036),.6);
 vec2 grain=grit.rg*.49+grit.ba*.33+pat.ga-vec2(.91);
 float strength=mix(.141,.037,water);
 vec2 wave=rain>.5?.044*ripple(xz*2.56):vec2(0.);
 float t=.21+.16*grit.r;
 vec3 center=mirrorRay(c,p,dir,water,n,grain*strength+wave,t);
 #ifdef REAL
 vec2 spread=vec2(.117,.14);
 vec3 a=mirrorRay(c,p,dir,water,n,(grain+spread)*strength+wave,t);
 vec3 b=mirrorRay(c,p,dir,water,n,(grain-spread)*strength+wave,t);
 return .4*center+.3*(a+b);
 #else
 return center;
 #endif
}
`,Qe=`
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
#ifdef CITY_DUSK
const float dusk=CITY_DUSK;
#else
uniform float dusk;
#endif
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
  #ifdef CITY
  return step(sc.z,textureLod(sm,sc.xy,0.).r);
  #else
  return step(sc.z,texture2D(sm,sc.xy).r);
  #endif
}
float forestLight(vec3 sc){
  float l=lightAt(sc);
  return quality>2.5?mix(.53,l,forestWeight(sc.xy)):l;
}
`,Sa=`
varying vec2 tc;
varying vec3 wp,n0,col,modelPos;
varying vec3 beadAxis;
varying vec4 kit;
#ifdef FIXED_KIND
const int k=FIXED_KIND;
#else
flat varying int k;
#endif
`,Zi=`
uniform float brushTime;
uniform vec4 brushPath[${wo}];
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
    for(int i=0;i<${wo};i++){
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
`,po=Qe+Sa+`
attribute vec3 tint;attribute float kind;attribute vec4 garment;
#ifdef BATCHED_PARTS
attribute vec3 partPosition,partNormal;
#endif
uniform mat4 cranks[7];
uniform vec2 kneeFlex;
#if defined(USE_INSTANCING) && !defined(CAST)
${Zi}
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
  #ifndef CITY
  // Retire only the fractured upper rail in both the colour and shadow passes.
  if(k>=100){if(k==int(brokenRail)){gl_Position=vec4(2.,2.,2.,1.);return;} k=2;}
  #endif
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
`,$i=`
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
`,si=Qe+Sa+$i+`
void main(){
  #ifdef CITY
  gl_FragColor=vec4(1.);return;
  #endif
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
}`,Qi=`
// A staggered pair of impact fields avoids synchronised, repeating rings on the water.
vec2 ripple(vec2 p){
 vec2 cell=floor(p);
 float seed=rand(cell);
 vec2 q=fract(p)-.5+vec2(seed-.5,rand(cell.yx+2.1)-.5)*.26;
 float age=fract(clockTime*(1.75+.54*seed)+seed*7.);
 float r=length(q),d=r-.39*age;
 return q/max(.02,r)*sin(85.*d)*exp(-410.*d*d)*(1.-age)*smoothstep(0.,.13,age);
}
`,oi=Qe+Sa+$i+Qi+`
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
 #ifdef CITY
 float transmission=1.;
 #else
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
 #endif
 vec3 light=vec3(3.21,2.62,1.74)*(direct*c*c+spec)*lit*mix(transmission,1.,rain);
 #ifndef CITY
 amb*=mix(.84,1.06,clearing);
 #endif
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
 #ifdef CITY
 if(dusk>.5){
    vec3 reflection=reflect(-V,N);
    float edge=pow(1.-clamp(dot(N,V),0.,1.),4.);
    float sheen=pow(max(0.,dot(reflection,normalize(vec3(-.43,.84,.22)))),18.);
    float warm=pow(max(0.,dot(reflection,normalize(vec3(.41,.37,.64)))),8.);
    rgb=rgb*vec3(.39,.48,.64)+vec3(.12,.207,.334)*edge*.39;
    rgb+=(sheen*vec3(.21,.29,.39)+warm*vec3(.17,.086,.045))*(k==7||k==10?1.:.23);
 }
 #endif
 // Inverse water coverage lets alpha-blended spray obscure the reflection too.
 #ifdef REAL
 gl_FragColor=vec4(max(rgb,vec3(0.)),1.-water);
 #else
 gl_FragColor=vec4(sqrt(max(rgb,vec3(0.))*.48),1.-water);
 #endif
}`,Xr=Qe+Qi+`
uniform highp sampler2D scene,sceneDepth;
// Undo the perspective depth mapping before evaluating fog or contact shadows.
float depthAt(vec2 uv){
  #ifdef CITY
  // The depth target has just one level. Explicit LOD also lets a lane
  // exit its reflection search without maintaining neighbour gradients.
  float d=textureLod(sceneDepth,uv,0.).x;
  #else
  float d=texture(sceneDepth,uv).x;
  #endif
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
#ifdef CITY
${Wr}
#endif
uniform float speed;
varying vec2 coords;
vec3 tonemap(vec3 x){return clamp(x*(2.51*x+.03)/(x*(2.43*x+.59)+.14),0.,1.);}
void main(){
 vec2 q=coords*2.-1.;float rr=dot(q,q*vec2(1.,.36));
 vec2 u=q*(.81+.132*rr)*.5+.5;
 #ifdef CITY
 if(dusk>.5)u=q*(.882+.077*rr+.006*rr*rr)*.5+.5;
 #endif
 vec3 D=transpose(basis)*vec3((u*2.-1.)*lens,1.);vec3 dir=normalize(D);
 #if defined(CITY) && defined(REAL)
 vec2 off=vec2(.286)/vec2(textureSize(scene,0));
 vec2 flip=vec2(off.x,-off.y);
 vec4 raw=(texture2D(scene,u+off)+texture2D(scene,u-off)+texture2D(scene,u+flip)+texture2D(scene,u-flip))*.25;
 #else
 vec4 raw=texture2D(scene,u);
 #endif
 float z=depthAt(u);float d=min(z*length(D),65.);float nd=clamp(dot(dir,sun),0.,1.);
 float dust=fract(0.754877666*gl_FragCoord.x+0.569840296*gl_FragCoord.y);vec3 l=shadow(eye);float extent=min(30.,d);
 int samples=shaftSamples;
 vec3 stepL=(shadow(eye+dir*extent)-l)/float(samples);float scatter=0.;
 l+=stepL*dust;
 if(rain<.5 && dusk<.5){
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
     #ifdef CITY
     scatter+=opening*.32*(1.-smoothstep(7.,31.,dist)*.76);
     #else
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
     #endif
     l+=stepL;
   }
   scatter*=extent/float(samples);
 }
 vec3 c=raw.rgb;
 float blur=smoothstep(1.3,2.55,d)*smoothstep(.16,1.21,rr)*min(speed,1.42);
 #ifdef REAL
 #ifdef CITY
 blur*=mix(.09,.39,dusk);
 #else
 blur*=.28;
 #endif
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
 #ifdef CITY
 // Dusk reflections and contact shade use exactly the same depth neighbours.
 vec3 origin=vec3((u*2.-1.)*lens,1.)*z;
 bool wetRoad=dusk>.5&&raw.a<.982&&z>1.1&&z<45.;
 bool needNormal=wetRoad;
 #ifdef REAL
 bool contact=contactEnabled>.5 && z>.27 && d<54.;
 needNormal=needNormal || contact;
 #endif
 vec3 roadNormal=vec3(0.);
 if(needNormal)roadNormal=surfaceNormal(u,origin);
 if(dusk>.5){
   if(wetRoad){
      c=roadMirror(c,origin,roadNormal,dir,1.-raw.a);
   }
 }else
 #endif
 if(rain>.5 && raw.a<.985 && d>2.2 && d<21.)c=puddle(c,u,z,dir,1.-raw.a);
 #if defined(CITY) && defined(REAL)
 // Estimate occlusion in view space. Small radii resolve sill returns and
 // railing feet, wider ones catch the underside of a balcony or overhang.
 if(contact && max(c.r,max(c.g,c.b))<1.47){
   vec3 n=basis*roadNormal;
   if(dot(origin,n)>0.)n=-n;
   float occ=0.;
   vec2 pixel=1./vec2(textureSize(sceneDepth,0));
   vec2 ray=vec2(.83867,.54464);
   float reach=min(1.29,.46+.047*z);
   float aperture=max(.041,.006*z);
   for(int k=0;k<21;k++){
     float t=(float(k)+.37)/21.;
     float radius=mix(aperture,reach,t*t);
     vec2 tap=u+ray*max(1.53*pixel,.5*radius/(z*lens));
     vec3 b=viewAt(tap)-origin;
     float sep=max(.001,length(b));
     float nearWeight=1.-smoothstep(reach*.27,reach*1.24,sep);
     float facing=max(0.,(dot(n,b)-(.0027+.00039*z))/sep-.078);
     occ+=nearWeight*facing;
     ray=mat2(-.73737,.67549,-.67549,-.73737)*ray;
   }
   float strength=(1.-smoothstep(23.,54.,d))*(1.-smoothstep(.43,1.47,max(c.r,max(c.g,c.b))));
   c*=1.-strength*min(.55,occ*.113);
 }
 #else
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
 #endif
 #ifdef CITY
 float reach=z*length(D);
 if(dusk>.5){
   c=z>=farZ-5.?eveningSky(dir):eveningAir(c,reach,dir);
 }else{
 vec3 haze=mix(vec3(.285,.407,.554),vec3(.174,.243,.316),rain);
 vec3 sky=mix(haze,mix(vec3(.074,.234,.532),vec3(.17,.232,.299),rain),smoothstep(-.12,.36,dir.y));
 vec2 cloud=dir.xz/max(.11,dir.y+.18);
 float wisps=textureLod(mud,cloud*.051,3.).a;
 sky=mix(sky,haze,smoothstep(.38,.73,wisps)*.53);
 sky+=vec3(1.,.77,.41)*pow(nd,11.)*.39*(1.-rain);
 float fog=1.-exp(-reach*mix(.00022+.00052*smoothstep(190.,960.,reach),.00112+.00062*smoothstep(120.,730.,reach),rain));
 c=mix(c,haze,fog);
 if(z>=farZ-5.)c=sky*1.19;
 }
 #else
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
 #endif
 #ifdef CITY
 if(dusk>.5)c=gradeEvening(c,u,rr,dust,z);
 else
 #endif
 {
 if(rain<.5){
   float phase=.0028+.013*pow(nd,2.)+.032*pow(nd,6.)+.12*pow(nd,55.);
   vec3 glow=vec3(1.,.79,.44)*phase*scatter+vec3(.37,.27,.127)*pow(nd,10.)*.078;
   #ifdef CITY
   glow*=.49;
   #endif
   c+=glow;
 }
 #ifdef REAL
 c=tonemap(c*(1.28-.23*rr)*mix(1.05,1.,rain));
 c=mix(c,vec3(dot(c,vec3(.2126,.7152,.0722))),.175);
 #else
 c=tonemap(c*(1.27-.42*rr)*mix(1.025,1.,rain));c=mix(c,vec3(dot(c,vec3(.22,.67,.11))),.159);
 #endif
 c=pow(c,vec3(.466));c+=vec3(.007,.012,.018)+.012*(dust-.5);
 }
 if(crashTime>0.){
    float pulse=exp(-crashTime*6.);
    c=mix(c,vec3(dot(c,vec3(.24,.68,.08))),.26);
    c*=1.-.24*smoothstep(.24,1.4,rr);
    c+=vec3(.21,.109,.048)*pulse;
    c*=1.-smoothstep(.89,.91,abs(q.y))*.89*smoothstep(0.,.21,crashTime);
 }
 c*=1.-thump*.25*smoothstep(.33,1.36,rr);
 gl_FragColor=vec4(c*(1.-fade),1.);
}`,Ji=640;function Zr(t){const{position:e,uv:s}=t.attributes;let i=1;for(;i<s.count&&s.getY(i)===0;)i++;let o=i;for(;o<s.count&&s.getY(o)>0;)o++;return{position:e,cols:i,rows:o/i,leaves:s.count/o}}const ai=new WeakMap;function $r(t,e,s,i,o){const{position:n,cols:a,rows:c}=t,r=F(s,0,1)*(a-1),h=F(i,0,1)*(c-1),l=Math.min(a-2,Math.floor(r)),f=Math.min(c-2,Math.floor(h));let u=(e*c+f)*a+l,d=r-l,p=h-f,m=1;d+p>1&&(u+=a+1,m=-1,d=1-d,p=1-p);const M=u+m,k=u+m*a,x=1-d-p;return o.set(x*n.getX(u)+d*n.getX(M)+p*n.getX(k),x*n.getY(u)+d*n.getY(M)+p*n.getY(k),x*n.getZ(u)+d*n.getZ(M)+p*n.getZ(k))}function Qr(){const t=new O,e=new Wt,s=new O,i=new O,o=[];return(n,a,c,r,h)=>{let l=Ji;o.length=0;const f=[3.4,4.4,5.1][r];for(const[u,d]of n)if(!(!d.visible||Math.abs((u+.5)*Ht-a.z)>Ht*.5+f))for(let p=0;p<3;p++){const m=d.children[2+p];if(!m.visible)continue;const M=m.geometry;let k=ai.get(M);k||(k=Zr(M),ai.set(M,k));const x=zs(m);for(let w=0;w<x.length/16;w++){t.fromArray(x,w*16+12);const S=t.distanceTo(a);S>=f||o.push({dist:S,batch:m,key:u,type:p,instance:w,grid:k})}}o.sort((u,d)=>u.dist-d.dist);for(const{dist:u,batch:d,key:p,type:m,instance:M,grid:k}of o){e.fromArray(zs(d),M*16),t.setFromMatrixPosition(e);const x=e.getMaxScaleOnAxis();if(x<.39)continue;const w=1-V((u-f+.95)/.95),S=Rt(4391+p*12733+M*1931+m*3719),v=Math.ceil(Math.min(1.6,x)*(m===0?43:m===1?8:4));for(let y=0;y<v;y++){const z=(Math.floor(S()*k.leaves)+y)%k.leaves,g=.4+.41*S(),T=.5+(S()-.5)*(m===1?.038:.62),P=2.8+S()*2.2,A=S(),b=.004+.0036*S(),R=c/P+A,C=Math.floor(R),D=(R-C)*P-.13,I=.37+.67*b/.0076;if(D>I+1.55)continue;if(l<6)return;const H=(ot,gt,wt)=>$r(k,z,ot,gt,wt).applyMatrix4(e),$=m===1?-1:1,X=g+.073*Math.sin(C*13.27+z);if(H(T,X,s),D<0){h(6,t,X*$,s,.0024,1.35,-10.6,.53,D,w),l--;continue}if(D<.155)for(let ot=0;ot<4;ot++){const gt=1.57*ot+A*12+C,wt=.31+.26*Math.sin(gt*6.3);h(7,t,X*$,s,.0019+b*.14,wt*Math.sin(gt),.67+.21*Math.cos(gt*3),wt*Math.cos(gt),D,w*(1-V(D/.155))),l--}let W=(H(T,X+.026,i).y<H(T,X-.026,s).y?1:-1)>0?1:0,U=T;if(H(T,X,s),m===0){const ot=H(0,X,i).y<H(1,X,i).y?0:1;s.y-H(ot,X,i).y>.016&&s.y-i.y>.28*(s.y-H(T,W,i).y)&&(U=ot,W=X)}H(U,W,i);const Y=F(Math.sqrt(2*s.distanceToSquared(i)/Math.max(.04,3.6*(s.y-i.y))),.23,1.12),Z=F((D-I)/Y,0,1)**2,j=X+(W-X)*Z;H(T+(U-T)*Z,j,s);const E=D-I-Y;E<0?(h(8,t,j*$,s,b*(.52+.48*V(D/.18)),0,0,0,Z,w),l--):E<.36&&(h(9,t,j*$,s,b*.84,.084,-.22,.03,E,w*(1-V(E/.36))),l--)}}}}const Go=4200,Jr=`
${Qe}
uniform vec3 travel;
varying vec2 scatterLight;
attribute vec4 anchor;
vec3 wp,n0;vec2 tc;int k;
${Zi}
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
}`,t0=`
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
}`;function e0(t){const e=new oe,s=new O,i=Rt(8251),o=new Pe({vertexShader:Jr,fragmentShader:t0,uniforms:{...t,travel:{value:s}},transparent:!0,depthWrite:!1});function n(l){const f=new gn;f.setAttribute("position",new me([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),f.setIndex([0,1,2,0,2,3]);const u=new _s(new Float32Array(l*4),4),d=new _s(new Float32Array(l),1),p=new _s(new Float32Array(l*4),4),m=new _s(new Float32Array(l),1),M=new _s(new Float32Array(l*4),4);f.setAttribute("anchor",M),f.setAttribute("motion",p),f.setAttribute("motionType",m),f.setAttribute("drop",u),f.setAttribute("life",d),f.instanceCount=l;const k=new Ft(f,o);return k.frustumCulled=!1,e.add(k),{geometry:f,drop:u,life:d,mesh:k,motion:p,type:m,anchor:M}}const a=n(Go),c=n(ea+Wo+Ji+aa);c.anchor.setUsage(ve);for(let l=0;l<Go;l++)a.drop.setXYZW(l,i(),i(),i(),0),a.life.setX(l,i());c.drop.setUsage(ve),c.life.setUsage(ve),c.motion.setUsage(ve),c.type.setUsage(ve),c.mesh.renderOrder=1;const r=Qr();function h(l,f,u,d,p,m=f){a.mesh.visible=l.raining&&(!l.city||!ba(l.z));const M=l.course.heading(l.z)+l.yawError,k=l.cooldown?0:l.v;s.set(k*Math.sin(M),l.air?l.vy:0,k*Math.cos(M)),a.geometry.instanceCount=[2050,3400,Go][f];let x=0;if(l.impact){for(const w of[!0,!1])for(const S of l.impact.spray.grains)S.life<=0||w!==(S.kind===oa.Dust||S.kind===oa.Mist)||(c.drop.setXYZW(x,S.x,S.y,S.z,S.size),c.motion.setXYZW(x,S.vx,S.vy,S.vz,S.duration),c.anchor.setXYZW(x,S.seed,S.strength,0,0),c.type.setX(x,S.kind),c.life.setX(x++,S.life));c.anchor.needsUpdate=!0}for(const w of l.spray.drops)w.life>0&&(c.drop.setXYZW(x,w.x,w.y,w.z,w.size),c.motion.setXYZW(x,w.vx,w.vy,w.vz,w.duration),c.type.setX(x,w.kind),c.life.setX(x++,w.life));for(const w of l.splatter.drops)w.life>0&&(c.drop.setXYZW(x,w.position.x,w.position.y,w.position.z,w.size),c.motion.setXYZW(x,w.velocity.x,w.velocity.y,w.velocity.z,Li),c.type.setX(x,2),c.life.setX(x++,w.life));l.raining&&!l.city&&(r(u,d,p,m,(w,S,v,y,z,g,T,P,A,b)=>{c.drop.setXYZW(x,y.x,y.y,y.z,z),c.motion.setXYZW(x,g,T,P,b),c.anchor.setXYZW(x,S.x,S.y,S.z,v),c.type.setX(x,w),c.life.setX(x++,A)}),c.anchor.needsUpdate=!0),e.visible=l.raining||x>0,c.mesh.visible=x>0,c.geometry.instanceCount=x,x>0&&(c.drop.needsUpdate=!0,c.life.needsUpdate=!0,c.motion.needsUpdate=!0,c.type.needsUpdate=!0)}return{root:e,update:h}}function s0(t,e){const s=new Xs,i=new Ws(1,1,{depthBuffer:!1}),o=new Ft(new pi(2,2),new Pe({uniforms:{base:{value:e.texture}},depthWrite:!1,depthTest:!1,vertexShader:"varying vec2 coords; void main(){coords=uv;gl_Position=vec4(position,1.);}",fragmentShader:"uniform sampler2D base; varying vec2 coords; void main(){gl_FragColor=texture2D(base,coords);}"}));o.frustumCulled=!1,o.renderOrder=-1,s.add(o);const n=new As,a=new Ee(new Float32Array(st*le*3),3),c=new Ee(new Float32Array(st*le*4),4),r=[];for(let m=0;m<st*le-st;m++)m%st<st-1&&r.push(m,m+1,m+st,m+1,m+st+1,m+st);n.setAttribute("position",a.setUsage(ve)),n.setAttribute("flow",c.setUsage(ve)),n.setIndex(r);const h={value:0},l=new Ft(n,new Pe({uniforms:{...t,base:{value:e.texture},simTime:h},side:Gs,depthWrite:!1,depthTest:!1,vertexShader:Qe+`
    attribute vec4 flow; varying vec4 state; varying vec3 pos;
    void main(){
      state=flow; pos=position; vec3 p=basis*(pos-eye);
      gl_Position=vec4(p.xy/lens,((farZ+.06)*p.z-.12*farZ)/(farZ-.06),p.z);
    }`,fragmentShader:Qe+`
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
    }`}));l.frustumCulled=!1,s.add(l);const f=new go;let u,d=-1;return Object.assign((m,M,k,x)=>{if(i.texture.type!==e.texture.type&&(i.dispose(),i.texture.type=e.texture.type),i.setSize(e.width,e.height),h.value=k.time,k!==u||d!==k.surfaceRevision){u=k,d=k.surfaceRevision;let w=1/0,S=-1/0;for(let v=0;v<st*le;v++){const y=k.depth[v],z=k.ford.y+k.bed[v]+y,g=1/Math.max(y,.004);w=Math.min(w,z),S=Math.max(S,z),a.setXYZ(v,k.x0+v%st*kt,z,k.z0+Math.floor(v/st)*kt),c.setXYZW(v,k.qx[v]*g,k.qz[v]*g,y,k.foam[v])}f.min.set(k.x0,w,k.z0),f.max.set(k.x0+(st-1)*kt,S,k.z0+(le-1)*kt),f.expandByScalar(.01),a.needsUpdate=c.needsUpdate=!0}return x&&!x.intersectsBox(f)?e.texture:(m.setRenderTarget(i),m.render(s,M),i.texture)},{dispose(){i.dispose(),n.dispose(),o.geometry.dispose(),l.material.dispose(),o.material.dispose()}})}class o0{constructor(e){this.gl=e}pending=[];skipped=0;ready(){const e=this.gl;return this.pending.length<2?!0:e.clientWaitSync(this.pending[0],0,0)===e.TIMEOUT_EXPIRED&&this.skipped++<5?!1:(this.skipped=0,e.deleteSync(this.pending.shift()),!0)}submitted(){const e=this.gl;this.pending.length>=2&&e.deleteSync(this.pending.shift());const s=e.fenceSync(e.SYNC_GPU_COMMANDS_COMPLETE,0);s&&this.pending.push(s)}reset(){for(const e of this.pending)this.gl.deleteSync(e);this.pending.length=this.skipped=0}}function fa(t,e){const{position:s,kind:i}=t.attributes,o=new Ee(new Float32Array(s.count*4),4),n=$o();Ii(n,new bs);for(const c of n)c.invert();const a=new O;for(let c=0;c<s.count;c++){a.fromBufferAttribute(s,c);let r=0;if(e){i.getX(c)===13&&i.setX(c,16);const{kind:h,side:l,length:f,transform:u}=e;a.applyMatrix4(u);const d=l<0?1:4,p=l<0?7:10;a.y+=f*.5,h==="helmet"&&(r=13),h==="thigh"&&(r=d),h==="calf"&&(r=d+1,a.y>f-.034&&(r=d+2,a.set(-a.x,a.z+.074,a.y-f))),h==="sleeve"&&(r=p,a.y*=.55/f),h==="glove"&&(a.y>f-.047?(r=p+2,a.y+=.047-f):(r=p+1,a.y*=.43/f))}else{const h=i.getX(c);if(h>=21&&h<=26)r=h-20,(r===3||r===6)&&a.set(a.x,a.z+.14,.048-a.y);else if(h===9){const l=a.x<0?7:10;Math.abs(a.x)>.225&&(r=a.z>.334?l+2:a.z>.07?l+1:l),a.applyMatrix4(n[r])}else continue}o.setXYZW(c,a.x,Di(r,a.y),a.z,r+1)}return t.setAttribute("garment",o),t}const Ye=[[-469,35,44,41],[-440,82,86,82],[-397,99,100,103],[-347,104,111,105],[-290,101,110,100],[-220,92,99,94],[-161,82,91,79],[-110,74,81,70],[-73,70,75,66],[-44,69,76,62],[0,70,79,60],[36,66,72,59],[70,63,60,66],[115,62,54,83],[153,60,49,84],[196,55,44,73],[250,45,39,53],[300,39,36,41],[338,39,37,39],[382,40,37,38],[404,32,30,31]],ua=(t,e,s)=>t+(e-t)*s;function Yo(t,e){let s=1;for(;s<Ye.length-1&&t>Ye[s][0];)s++;const i=Ye[s-1],o=Ye[s],n=Ye[Math.max(0,s-2)],a=Ye[Math.min(Ye.length-1,s+1)],c=o[0]-i[0],r=(t-i[0])/c,h=c*(o[e]-n[e])/(o[0]-n[0]),l=c*(a[e]-i[e])/(a[0]-i[0]);return ua(i[e],o[e],r*r*(3-2*r))+r*(1-r)*((1-r)*h-r*l)}const se=(t,e)=>Math.exp(-((t/e)**2)),tn=new O,en=new O;function ii(t,e){return tn.setFromMatrixColumn(t,1).angleTo(en.setFromMatrixColumn(e,1))}function ni(t,e){return tn.set(0,1,0).applyQuaternion(t).angleTo(en.set(0,1,0).applyQuaternion(e))}function pa(t,e){const s=[],i=[],o=[],n=[],c=t?72:60;for(let h=0;h<=c;h++){const l=t?ua(-469,0,h/c):ua(0,404,h/c),f=Yo(l,1),u=Yo(l,2),d=Yo(l,3);for(let p=0;p<48;p++){const m=p*2*Math.PI/48,M=Math.sin(m),k=Math.cos(m),x=-M*e,w=se(l+235,108)*se(x-.38,.54)*Math.max(0,k),S=se(l+106,52)*se(x+.61,.34)*Math.max(0,k),v=se(l-135+x*17,64)*Math.max(0,-k)*(.6+.4*Math.abs(M)),y=se(x-.91,.046)*Math.max(0,k)*2.1,z=(1.7*Math.sin(.22*l+4*M)+.94*Math.sin(.39*l-7*k))*(se(l+134,51)+se(l-267,66)),g=Math.abs(l-3)+18*M*M,T=Ia.smoothstep(k,.17,.61)*(1-Ia.smoothstep(g,63,87)),P=7*w+9*S+8*v+y+z,A=M*(f+P+T*2)-e*(2*se(l+232,93)-2.6*se(l-132,70)),b=k*((k>0?u:d)+P)+T*(7-2.4*se(g-55,4));s.push(A*.001,(t?We:0)+l*.001,b*.001),i.push(p/48,l*.001);const R=l+153+24*x-9*k,C=T>.4?2569271:Math.abs(l)<98?1187361:x>.68?1452076:t?1912370:1780012,D=x>.3&&R>-5&&R<4?15098921:x>.22&&R<-6&&R>-39?4281172:C,I=1+.09*w+.055*S-.22*y-.18*T*se(g-55,4);if(n.push((D>>16)*I/255,(D>>8&255)*I/255,(D&255)*I/255),h<c){const H=h*48+p,$=h*48+(p+1)%48;o.push(H,$,H+48,$,$+48,H+48)}}}const r=new As;return r.setAttribute("position",new me(s,3)),r.setAttribute("uv",new me(i,2)),r.setAttribute("tint",new me(n,3)),r.setIndex(o),r.computeVertexNormals(),r}function ri(t,e=!1){const[s,i]=new Uint32Array(t,0,2),o=Array.from(new Float32Array(t,8,s*12)),n=Array.from(new Uint16Array(t,8+s*48,i));for(let w=0;w<95;w++)o[w*12+11]=11;const a=1119513,c=10924469,r=3619648,h=14961948;function l(w,S,v,y,z,g=7){const{position:T,normal:P,uv:A}=w.attributes,b=o.length/12;for(let R=0;R<T.count;R++)o.push(T.getX(R)+S,T.getY(R)+v,T.getZ(R)+y,P.getX(R),P.getY(R),P.getZ(R),w.attributes.tint?.getX(R)??(z>>16)/255,w.attributes.tint?.getY(R)??(z>>8&255)/255,w.attributes.tint?.getZ(R)??(z&255)/255,A.getX(R),A.getY(R),g);if(w.index)for(const R of w.index.array)n.push(R+b);else for(let R=0;R<T.count;R++)n.push(R+b);w.dispose()}function f(w,S,v,y){l(new Zs(y,y*1.06,.0025,24),w,S,v,c),l(new Zs(y*.54,y*.54,5e-4,6),w,S+.0013,v,a)}const u=(w,S)=>new He(w,S,7,28).rotateX(Math.PI/2);l(u(.022,.0014),0,-.512,.41,5331808),f(0,-.508,.41,.0086);for(const w of[-1,1]){const S=.057*w;l(u(.021,.0019),S,-.6,.433,a),l(new Zs(.014,.015,.006,28),S,-.598,.433,w>0?1534361:h);for(let v=0;v<18;v++){const y=v*Math.PI/9;l(new mo(.0015,.003,.0025).rotateY(y),S+.014*Math.sin(y),-.597,.433+.014*Math.cos(y),r)}f(S,-.594,.433,.0062);for(const v of[-1,1])f(.015*w,-.505,.466+v*.013,.0041);for(const v of[.19,.218])f(w*v,-.477+.065*(v-.186),.452-.2*(v-.186),.0047);for(let v=0;v<8;v++){const y=.255+v*.0031;l(u(.017,64e-5).rotateZ(Math.PI/2).rotateY(w*.194),w*y,-.501+.065*(y-.186),.453-.2*(y-.186),v===0?r:a)}if(e){const v=new Ys([new O(w*.197,-.494,.465),new O(w*.16,-.534,.567),new O(w*.064,-.609,.604),new O(S,-.661,.487),new O(S,-.72,.474)]);l(new Ks(v,22,.0029,8,!1),0,0,0,a);for(const y of[.04,.08,.61,.92]){const z=v.getPoint(y);l(new He(.0036,.001,6,14).applyQuaternion(new Yt().setFromUnitVectors(new O(0,0,1),v.getTangent(y))),z.x,z.y,z.z,y<.1?c:r)}for(let y=0;y<3;y++)l(u(.021,.0012),S,-.612-y*.003,.436+y*.001,y===2?c:a);for(let y=0;y<13;y++){const z=.278+y*.0024;l(u(.0169,52e-5).rotateZ(Math.PI/2).rotateY(w*.194),w*z,-.501+.065*(z-.186),.453-.2*(z-.186),a)}}for(let v=0;v<4;v++){const y=.314+v*.012,z=new Ys([new O(w*(y+.021),-.446,.364),new O(w*y,-.426,.4),new O(w*(y-.005),-.436,.423)]);l(new Ks(z,10,.00235,7,!1),0,0,0,5516059,9)}for(let v=0;v<13;v++){const y=.54+v*.117;l(new mo(.0034,.0016,.0013).rotateZ(w*(y-1.57)),w*(.363+.033*Math.cos(y)),-.473+.033*Math.sin(y),.372-.007*Math.cos(y),13998962,9)}}const d=(w,S,v)=>new O(w,S,v);function p(w,S,v,y=11){const z=new Ys(w);l(new Ks(z,Math.max(4,w.length*4),S,12,!1),0,0,0,v,y)}function m(w,S,v,y,z,g=11){l(new mi(1,20,12).scale(S,v,y),w.x,w.y,w.z,z,g)}const M=Ao,k=d(0,-.61,-.317),x=d(0,-1.048,-.526);p([d(0,-.81,.031),d(0,-.916,-.018),M],.036,12335131),p([d(0,-.864,.234),M],.04,9776923),p([M,k],.026,r),p([d(0,-.82,.03),d(0,-.75,-.239)],.028,11810331),m(k,.102,.041,.173,a),l(new yn(.103,.149,10,32).rotateZ(Math.PI/2).scale(1,.91,1.19),0,-.488,-.254,1648683,9),l(new He(.336,.034,12,80).rotateY(Math.PI/2),0,x.y,x.z,a,11),l(new He(.31,.011,9,60).rotateY(Math.PI/2),0,x.y,x.z,r,11);for(const w of[-1,1]){const S=d(.568*w,-.654,.051),v=d(.238*w,-.237,-.206),y=1587516;p([d(.51*w,-.603,.163),S,d(.52*w,-.59,-.008)],.082,y,9),m(S,.105,.112,.12,1319205,9);const z=new Ys([S,d(.485*w,-.52,-.064),v]),g=new Ks(z,32,.098,18,!1),T=o.length;l(g,0,0,0,y,9);for(let I=0;I<=32;I++){const H=I===8?13158062:I>=10&&I<=13?h:0;if(H)for(let $=0;$<=18;$++){const X=T+(I*19+$)*12+6;o[X]=(H>>16)/255,o[X+1]=(H>>8&255)/255,o[X+2]=(H&255)/255}}m(v,.117,.139,.148,y,9),m(d(.608*w,-.668,.054),.086,.098,.105,1647142,9);const P=d(w*.069,x.y,x.z);p([M,d(w*.061,-1.045,-.287),P],.018,r),p([P,d(w*.04,-.746,-.232)],.014,11810073);const A=20,b=w<0?21:24,R=b+1,C=b+2,D=.085*w;p([d(0,0,0),d(D,0,0)],.021,r,A),p([d(D,0,0),d(D,0,Ne*w)],.018,a,A),p([d(D,0,Ne*w),d(.136*w,0,Ne*w)],.01,c,A),l(new mo(.115,.021,.102),0,0,0,h,C),m(d(0,.045,-.039),.062,.043,.142,2436913,C),m(d(0,.025,-.039),.065,.016,.145,a,C),m(d(0,.081,-.073),.061,.056,.079,1712934,C);for(let I=0;I<4;I++)p([d(-.038,.093-I*.004,-.043+.019*I),d(.038,.093-I*.004,-.04+.019*I)],.004,12106154,C);l(pa(!0,w),0,0,0,a,b),l(pa(!1,w),0,0,0,a,R)}return fa(ro(new Float32Array(o),n))}function a0(t,e=!1){const s=t[0].index!==null,i=new Set(Object.keys(t[0].attributes)),o=new Set(Object.keys(t[0].morphAttributes)),n={},a={},c=t[0].morphTargetsRelative,r=new As;let h=0;for(let l=0;l<t.length;++l){const f=t[l];let u=0;if(s!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in f.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;n[d]===void 0&&(n[d]=[]),n[d].push(f.attributes[d]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". Make sure all geometries have the same number of attributes."),null;if(c!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in f.morphAttributes){if(!o.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+".  .morphAttributes must be consistent throughout all geometries."),null;a[d]===void 0&&(a[d]=[]),a[d].push(f.morphAttributes[d])}if(e){let d;if(s)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". The geometry must have either an index or a position attribute"),null;r.addGroup(h,d,l),h+=d}}if(s){let l=0;const f=[];for(let u=0;u<t.length;++u){const d=t[u].index;for(let p=0;p<d.count;++p)f.push(d.getX(p)+l);l+=t[u].attributes.position.count}r.setIndex(f)}for(const l in n){const f=ci(n[l]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+l+" attribute."),null;r.setAttribute(l,f)}for(const l in a){const f=a[l][0].length;if(f===0)break;r.morphAttributes=r.morphAttributes||{},r.morphAttributes[l]=[];for(let u=0;u<f;++u){const d=[];for(let m=0;m<a[l].length;++m)d.push(a[l][m][u]);const p=ci(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+l+" morphAttribute."),null;r.morphAttributes[l].push(p)}}return r}function ci(t){let e,s,i,o=-1,n=0;for(let h=0;h<t.length;++h){const l=t[h];if(e===void 0&&(e=l.array.constructor),e!==l.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(s===void 0&&(s=l.itemSize),s!==l.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=l.normalized),i!==l.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(o===-1&&(o=l.gpuType),o!==l.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;n+=l.count*s}const a=new e(n),c=new Ee(a,s,i);let r=0;for(let h=0;h<t.length;++h){const l=t[h];if(l.isInterleavedBufferAttribute){const f=r/s;for(let u=0,d=l.count;u<d;u++)for(let p=0;p<s;p++){const m=l.getComponent(u,p);c.setComponent(u+f,p,m)}}else a.set(l.array,r);r+=l.count*s}return o!==void 0&&(c.gpuType=o),c}const li=2.6;function sn(t,e){const{length:s,heading:i,xAt:o,track:n}=t.course,a=F(e,0,li),c=V(a/li),r=.24*a+.16*(1-Math.exp(-4*a)),h=Math.max(2,t.v)*r,l=s+h*Math.cos(i(s))*.965,f=t.a*Math.exp(-h*.42),u=i(l)+(t.yawError+t.rearSlip)*Math.exp(-h*.78),d=v=>{const y=l+v*Math.cos(u);return n(y,o(l)+f+v*Math.sin(u)-o(y))},p=d(.58),m=d(-.58),M=Math.max(0,t.air+t.vy*r-4.905*r**2+n(s,t.a)-(p+m)*.5),k=t.air>0?M:0,x=new Yt().setFromEuler(new vs(Math.atan2(m-p,1.16)-(k?t.pitch:0),u,-t.lean*.6*Math.exp(-h*.57),"YXZ")),w=new O(o(l)+f,(p+m)*.5+k,l),S=t.pedals.angle+t.pedals.rate*(1-Math.exp(-6*r))/6;return{rotation:x,origin:w,progress:c,yaw:u,crank:S,spin:t.roll+h/.373,balance:t.balance*(1-c),compression:.18*(1-c)+.06*Math.sin(a*5)}}const Gt=16734489,Ut=1844778,pt=1053977,ue=11582649,js=15920085,Zt=1587516,L=(t=0,e=0,s=0)=>new O(t,e,s),i0=L(0,1,0);function n0(t,e,s,i,o,n){let a=0,c=1/0;for(const r of i?[-.94,-.61,-.32,-.08,.18,-1.31,-1.64,-1.98,-2.32]:[.74,.45,.2,0,-.23,-.55,-.85,1.08]){const h=e+s*(r+.05),l=-Math.sin(h)*o,f=-Math.cos(h)*o;let u=Math.abs(r-(i?-.94:.74))*.85;for(const d of n.values()){const p=d.userData.sight;if(p)for(let m=0;m<p.length;m+=7){if(Math.abs(p[m+2]-t.z)>12)continue;const M=p[m+5]-p[m+1],k=F((t.y+1-p[m+1])/M,0,1),x=p[m]+(p[m+4]-p[m])*k,w=p[m+2]+(p[m+6]-p[m+2])*k;for(const S of[0,.85,1.75,2.8,3.9]){const v=s*(i?.39:-.29)*S,y=t.x+Math.sin(e)*S+Math.cos(e)*v,z=t.z+Math.cos(e)*S-Math.sin(e)*v,g=F(((x-y)*l+(w-z)*f)/(o*o),.09,1);if(p[m+5]<t.y+1.65*g-.4||p[m+1]>t.y+1.65*g+.55)continue;const T=Math.hypot(x-y-g*l,w-z-g*f)-p[m+3];u+=Math.max(0,.86-T)**2*(S>3?2:5)}}}u<c&&(c=u,a=r)}return a}function r0(t,e,s){const{hill:i,xAt:o,half:n}=s;if(s.id==="city"){const c=o(t.z),r=n(t.z)-.32;t.x=c+F(t.x-c,-r,r)}const a=t.clone().sub(e);for(let c=3;c<=12;c++){const r=c/12,h=e.x+a.x*r,l=e.z+a.z*r,f=i(l,h-o(l));t.y=Math.max(t.y,e.y+(f+.28+.42*r-e.y)/r)}}function c0(t,e){const s=t.children.filter(n=>n instanceof Ft),i=s.map(n=>{const a=n.geometry;return n.updateMatrix(),a.setAttribute("partPosition",a.attributes.position.clone()),a.setAttribute("partNormal",a.attributes.normal.clone()),a.index||a.setIndex(Array.from({length:a.attributes.position.count},(c,r)=>r)),a.applyMatrix4(n.matrix),a}),o=new Ft(a0(i),e);o.frustumCulled=!1,t.remove(...s),t.add(o);for(const n of i)n.dispose()}function l0(t,e){const s=new oe,i=new oe,o=new oe,n=[];s.add(i,o);function a(z,g,T,P,A=13){const b=g.attributes.position.count,R=new La(T).convertLinearToSRGB(),C=new Ee(new Float32Array(b*3),3);for(let I=0;I<b;I++)C.setXYZ(I,R.r,R.g,R.b);g.attributes.tint||g.setAttribute("tint",C),g.setAttribute("kind",new Ee(new Float32Array(b).fill(A),1)),g.attributes.uv||g.setAttribute("uv",new Ee(new Float32Array(b*2),2));const D=new Ft(g,t);return D.position.copy(P),D.frustumCulled=!1,z.add(D),D}function c(z,g,T,P,A,b){return a(z,new mi(1,32,20).scale(T,P,A),b,g)}function r(z,g,T,P,A=i){a(A,new Zs(T,T,z.distanceTo(g),14),P,z.clone().lerp(g,.5)).quaternion.setFromUnitVectors(i0,g.clone().sub(z).normalize())}const h=L(0,-.125,.59),l=L(0,-.125,-.59),f=L(0,.346,-.213),u=Ao.clone().add(L(0,.918,0)),d=L(0,.388,.38);for(const z of[h,l]){const g=new oe;n.push(g),i.add(g),g.position.copy(z);for(const[C,D,I]of[[.331,.042,pt],[.285,.014,Ut],[.278,.005,ue],[.088,.009,ue],[.302,.004,Gt]])a(g,new He(C,D,12,80).rotateY(Math.PI/2),I,L());for(let C=0;C<20;C++){const D=Math.PI*C/10;r(L(C%2?.03:-.03),L(0,.28*Math.sin(D),.28*Math.cos(D)),.0026,ue,g),C%10===0&&r(L(-.042,.332*Math.sin(D),.332*Math.cos(D)),L(-.042,.33*Math.sin(D+.31),.33*Math.cos(D+.31)),.006,js,g)}for(let C=0;C<6;C++){const D=C*Math.PI/3;r(L(-.052,.027*Math.sin(D),.027*Math.cos(D)),L(-.052,.1*Math.sin(D+.39),.1*Math.cos(D+.39)),.006,ue,g),c(g,L(-.058,.064*Math.sin(D),.064*Math.cos(D)),.006,.006,.006,pt)}if(a(g,new xn(.081,.103,48).rotateY(-Math.PI/2),ue,L(-.052)),z===l)for(let C=0;C<6;C++)a(g,new He(.105-C*.012,.005,7,42).rotateY(Math.PI/2),ue,L(.033+C*.007));c(i,L(-.062,z.y+.082,z.z-.044),.027,.049,.037,Ut),r(L(-.09),L(.09),.032,pt,g);const T=new As,P=[],A=[],b=[],R=new mo(.053,.009,.02).toNonIndexed();for(let C=0;C<74;C++){const D=C*2*Math.PI/74,I=R.clone().rotateY((C%2?1:-1)*.27).translate(0,.373,0).rotateX(D);P.push(...I.attributes.position.array),A.push(...I.attributes.normal.array),b.push(...I.attributes.uv.array),I.dispose()}T.setAttribute("position",new me(P,3)),T.setAttribute("normal",new me(A,3)),T.setAttribute("uv",new me(b,2)),a(g,T,Ut,L()),R.dispose()}const p=new oe;p.position.copy(u),i.add(p),a(p,new He(.091,.008,7,48).rotateY(Math.PI/2),ue,L(.077));for(const z of[-1,1]){const g=l.clone().add(L(.076,.052*z)),T=u.clone().add(L(.076,.09*z));for(let A=0;A<23;A++)r(g.clone().lerp(T,A/23),g.clone().lerp(T,(A+1)/23),.0056,A%2?ue:Ut);const P=new Ys([L(z*.264,.546,.464),L(z*.182,.439,.592),L(z*.083,.292,.462),L(z*.069,-.061,.54)]);a(i,new Ks(P,23,.0045,6),pt,L()),r(L(z*.264,.546,.464),L(z*.383,.513,.512),.009,ue)}r(f,u,.034,Gt),r(f,d,.03,Gt),r(u,d,.049,Gt),r(u,f.clone().lerp(d,.6),.026,pt),r(d,L(0,.561,.452),.031,pt),r(L(-.388,.561,.452),L(.388,.561,.452),.019,Ut),c(i,L(0,.392,-.23),.101,.041,.157,pt);for(const z of[-1,1]){const g=.066*z,T=L(g,-.125,.59),P=L(g,.388,.38);r(L(g,l.y,l.z),u,.019,Zt),r(L(g,l.y,l.z),f,.018,Ut),r(T,P,.023,15706950),r(T,T.clone().lerp(P,.48),.038,Ut),r(P,d,.031,pt),r(L(z*.265,.561,.452),L(z*.391,.561,.452),.027,pt),r(L(),L(z*.086,0,z*Ne),.019,pt,p),r(L(z*.084,0,z*Ne),L(z*.18,0,z*Ne),.021,Ut,p)}function m(z,g,T){const P=[],A=[],b=[],R=[];for(let I=0;I<g.length;I++){const[H,$,X,Q=0]=g[I];for(let W=0;W<=24;W++){const U=2*Math.PI*W/24,Y=1+.022*Math.sin(U*8+I*1.46)+.012*Math.cos(U*14-I);P.push(Math.sin(U)*$*Y,H,Math.cos(U)*X*Y+Q),A.push(W/24,I/(g.length-1));const Z=new La(T[I]).convertLinearToSRGB();if(R.push(Z.r,Z.g,Z.b),W<24&&I<g.length-1){const j=I*25+W,E=j+24+1;b.push(j,j+1,E,E,j+1,E+1)}}}const D=new As;D.setAttribute("position",new me(P,3)),D.setAttribute("uv",new me(A,2)),D.setIndex(b),D.computeVertexNormals(),a(z,D,js,L(),15),D.setAttribute("tint",new me(R,3))}function M(z){for(const{kind:g,length:T,radius:P}of z){const A=new oe,b=T*.5;if(o.add(A),g==="helmet"){c(A,L(0,.009,-.018),.152,.178,.179,Gt),c(A,L(0,-.025,.074),.154,.102,.137,pt),c(A,L(0,.004,.145),.149,.068,.084,Ut),c(A,L(0,.004,.157),.14,.052,.08,9589029),c(A,L(0,.03,.202),.098,.008,.036,16764281),c(A,L(0,.079,.145),.168,.015,.148,pt).rotation.x=-.11,c(A,L(0,.093,.143),.16,.009,.14,Gt).rotation.x=-.11,c(A,L(0,-.11,.166),.117,.045,.086,Gt),c(A,L(0,-.106,.221),.073,.027,.034,pt);for(const R of[-1,1]){for(let C=0;C<3;C++)c(A,L(R*(.062+.028*C),.063,-.156+.022*C),.012,.036,.024,Ut).rotation.x=-.32;c(A,L(R*.144,.005,.01),.018,.028,.128,pt),c(A,L(R*.155,.006,.016),.008,.016,.059,js),r(L(R*.131,-.036,.015),L(R*.089,-.106,.182),.041,Gt,A),r(L(R*.157,-.045,.044),L(R*.122,-.093,.153),.012,Ut,A),c(A,L(R*.071,.149,-.015),.025,.022,.088,pt),c(A,L(R*.123,.104,-.028),.011,.025,.066,Ut)}}else if(g==="torso"){m(A,[[-b-.045,.139,.104],[-b,.172,.122],[-.17,.153,.111],[-.08,.152,.119],[.046,.185,.14],[.144,.224,.145],[.18,.239,.144],[.221,.225,.134],[b-.015,.125,.115],[b,.083,.08]],[pt,pt,Zt,Zt,Zt,Zt,Gt,Gt,Zt,pt]),c(A,L(0,-b+.012,-.012),.18,.103,.13,Ut),c(A,L(0,.055,-.117),.146,.215,.047,1386283);for(const R of[-1,1])r(L(R*.105,.163,-.147),L(R*.072,-.095,-.141),.009,4546651,A),r(L(R*.173,.132,.09),L(R*.129,-.115,.071),.007,4747370,A);for(let R=0;R<4;R++)c(A,L(0,.146-R*.046,-.157),.079-R*.004,.019,.011,R===0?Gt:Ut)}else if(g==="thigh"||g==="calf"){const R=g==="thigh",C=o.children.length<=6?-1:1,D=pa(R,C).translate(0,-b,0);if(a(A,D,js,L(),(C<0?31:34)+(R?0:1)),R){fa(D,{kind:g,side:C,length:T,transform:new Wt});continue}for(let I=-2;I<4;I++)c(A,L(0,b+.056,.041+I*.037),.065,.013,.014,pt);c(A,L(0,b,.043),.067,.067,.137,pt),c(A,L(0,b+.04,.049),.069,.019,.137,4801083);for(let I=0;I<3;I++)r(L(-.046,b-.048,.036+.03*I),L(.046,b-.048,.036+.03*I),.005,ue,A)}else{const R=g==="sleeve";if(m(A,[[-b-.025,P*.95,P],[-b*.64,P*1.13,P*1.11],[-b*.44,P*1.07,P*1.1],[-b*.33,P*1.08,P*1.08],[b*.16,P*.99,P],[b*.66,P*.87,P*.88],[b,P*.75,P*.8]],R?[Gt,Gt,Zt,js,Zt,Zt,Ut]:[pt,Zt,Zt,11814691,Zt,Zt,pt]),R)c(A,L(0,b,-.015),.075,.086,.074,pt);else{c(A,L(0,b+.017,0),.068,.083,.058,Gt),c(A,L(0,b+.045,.031),.065,.063,.045,pt);for(let C=-1;C<=1;C++)r(L(.028*C,b-.011,-.051),L(.028*C,b+.055,-.049),.007,9449240,A)}}for(const R of A.children){const C=R;C.updateMatrix(),fa(C.geometry,{kind:g,side:o.children.length<=6?-1:1,length:T,transform:C.matrix})}}}M(sa(0,0));for(const z of[i,p,...n,...o.children])c0(z,e);const k=new oe;s.add(k);function x(z){if(!k.children.length){const g=Rt(306);for(const{tip:T}of z){const P=new oe;if(k.add(P),!T){a(P,new wn(.5),g()<.52?12158283:14990464,L(),14);continue}const A=new Zs(1,1,1,10);a(P,A,5784107,L(),17);const b=new oe;P.add(b);for(let R=0;R<9;R++){const C=R*2.4,D=new bn(.016,.053+g()*.09,4),I=a(b,D,R%2?12421716:15055997,L(.03*Math.sin(C),0,.03*Math.cos(C)),14);I.rotation.z=(T<0?Math.PI:0)+.27*(g()-.5)}}}z.forEach(({body:g,length:T,radius:P,tip:A},b)=>{const R=k.children[b];R.position.copy(g.translation()),R.quaternion.copy(g.rotation()),R.children[0].scale.set(P*(A?1:2),T,P),A&&(R.children[1].position.y=A*T*.5)})}function w(z,g,T,P){const{rotation:A,origin:b,yaw:R,progress:C,spin:D,crank:I,balance:H,compression:$}=sn(z,P);sa(I,H,$).forEach((Q,W)=>{const U=o.children[W];U.position.copy(Q.start).lerp(Q.end,.5).applyQuaternion(A).add(b),U.quaternion.copy(A).multiply(Q.rotation)}),i.position.set(0,.5,0).applyQuaternion(A).add(b),i.quaternion.copy(A);for(const Q of n)Q.rotation.x=D;return p.rotation.x=I,h0(z,g,T,b,R,C)}let S=null,v=0;function y(z,g,T,P,A){const b=z.impact;if(s.visible=o.visible=i.visible=!!b||z.finished,k.visible=!!b?.broken,b?.broken&&x(b.broken.pieces),z.finished)return w(z,g,T,P);if(!b){S=null;return}const R=b.motion,C=b.origin;b.parts.forEach(({body:U},Y)=>{const Z=o.children[Y];Z.position.copy(U.translation()),Z.quaternion.copy(U.rotation())}),p.rotation.x=z.pedals.angle,i.position.copy(b.bike.translation()),i.quaternion.copy(b.bike.rotation());for(const U of n)U.rotation.x=z.roll+R*z.v/.37;const D=L().copy(b.chest.translation()),I=D.clone().lerp(i.position,.38);I.y+=.025;const H=F(3.23+D.distanceTo(i.position)*.58,3.65,6.8),$=!!b.broken,X=V(b.age/2.5);S!==b&&(v=n0(C.clone().add(L(0,.88,0)),b.direction,b.side,$,3.85,A),S=b);const Q=b.direction+b.side*(v+.1*X);g.copy(I).addScaledVector(L(-Math.sin(Q),0,-Math.cos(Q)),H),g.y+=$?1.86+.38*X:1.63+.38*X,r0(g,I,z.course);const W=I.clone().sub(g);return{distance:W.length(),yaw:Math.atan2(W.x,W.z),pitch:Math.atan2(W.y,Math.hypot(W.x,W.z)),lens:Math.max($?.572:.506,($?.58:.49)/Math.max(.4,T))}}return{root:s,draw:y}}function h0(t,e,s,i,o,n){const a=i.clone().add(L(0,.8,0)),c=o+(t.city?-1.184-n*.685:.46+n*1.32),r=3.85-.34*Math.sin(n*Math.PI);e.copy(a).addScaledVector(L(Math.sin(c),0,Math.cos(c)),r);const{xAt:h,hill:l}=t.course,f=h(e.z),u=t.city?2.51:1.42;e.x=f+F(e.x-f,-u,u),e.y+=t.city?.351+n*.25+1.875*Math.sin(n*Math.PI):.35+n*1.05,e.y=Math.max(e.y,l(e.z,e.x-h(e.z))+.38),t.city&&(a.y+=.338+.583*Math.sin(n*Math.PI));const d=a.sub(e);return{distance:d.length(),yaw:Math.atan2(d.x,d.z),pitch:Math.atan2(d.y,Math.hypot(d.x,d.z)),lens:Math.max(t.city?.524+.176*Math.sin(n*Math.PI):.438,.428/Math.max(.28,s))*r/Math.max(1.25,d.length())}}const Ke=()=>new O;function Ko(t,e,s){const i=new O(Math.sin(t),0,Math.cos(t)),o=new O(i.z,0,-i.x),n=i.multiplyScalar(Math.cos(e));n.y=Math.sin(e);const a=n.clone().cross(o),c=Math.cos(s),r=Math.sin(s);return new bs().set(o.x*c-a.x*r,o.y*c-a.y*r,o.z*c-a.z*r,a.x*c+o.x*r,a.y*c+o.y*r,a.z*c+o.z*r,n.x,n.y,n.z)}async function Y0(t,e,s=no){const{xAt:i,elevation:o,heading:n,slope:a,onBridge:c,gravel:r,track:h,gates:l,fords:f,length:u}=s,d=s.id==="city",p=new kn({canvas:t,powerPreference:"high-performance",antialias:!1,alpha:!1}),m=new Xs,M=new Xs,k=new Mn;e?.attach(p);const x=new zn;async function w(N){const K=await x.loadAsync("./"+N+".png");return K.flipY=!1,K.wrapS=K.wrapT=Lo,K.anisotropy=4,K}const S=w("mud"),v={soil:"brown_mud_dry_diff",soilN:"brown_mud_dry_nor_gl",bark:"bark_brown_02_diff",barkN:"bark_brown_02_nor_gl",stone:"mossy_rock_diff",stoneN:"mossy_rock_nor_gl",duff:"forest_ground_04_diff",boards:"weathered_brown_planks_diff"},y=Promise.all(Object.entries(v).map(async([N,K])=>{const G=d&&N!=="boards"?await S:await x.loadAsync("./"+K+".jpg");return G.wrapS=G.wrapT=Lo,G.anisotropy=Math.min(8,p.capabilities.getMaxAnisotropy()),[N,{value:G}]})),[z,g,T,P,A]=await Promise.all([S,d?S:w("fern"),d?S:w("bough"),fetch("./bike.bin").then(N=>N.arrayBuffer()),y]),b=new us,R=new Ws(1,1,{depthTexture:new Ho(1,1,Sn)});let C=Za(2048),D=Za(2048);const I=p.getContext(),H=new o0(I),$=!!I.getExtension("EXT_color_buffer_float")&&I.getParameter(I.MAX_TEXTURE_IMAGE_UNITS)>=16,X=$?Array.from(I.getInternalformatParameter(I.RENDERBUFFER,I.RGBA16F,I.SAMPLES)):[];let Q,W,U,Y=new ti;const Z=new fi(new Uint8Array(gs*gs),gs,gs,hi);Z.minFilter=Z.magFilter=ui;let j=-1;d&&(R.texture.generateMipmaps=!0,R.texture.minFilter=An);const E={dusk:{value:Number(d)},filmNoise:{value:z},soilHeight:{value:z},suitMud:{value:Z},...Object.fromEntries(A),shadowStep:{value:1/2048},dynamicPass:{value:!1},dynamicOrigin:{value:Ke()},dynamicMap:{value:null},irradiance:{value:null},probeOrigin:{value:Ke()},filtering:{value:1},contactEnabled:{value:1},shaftSamples:{value:16},reflectionSteps:{value:24},eye:{value:Ke()},offset:{value:Ke()},shadowOrigin:{value:Ke()},shadowSpan:{value:so},shadowOffset:{value:new us},basis:{value:new bs},steer:{value:new bs},fork:{value:new bs},patchPoint:{value:to},spin:{value:0},kneeFlex:{value:new us},cranks:{value:Array.from({length:7},()=>new Wt)},speed:{value:0},clockTime:{value:0},brushTime:{value:0},brushPath:{value:new Float32Array(wo*4)},brushBounds:{value:new Float32Array(4)},brushDir:{value:new us},rain:{value:0},brakePull:{value:0},coating:{value:Ke()},crashTime:{value:0},focusDepth:{value:0},brokenRail:{value:-1},fade:{value:0},thump:{value:0},farZ:{value:55},lens:{value:new us},mud:{value:z},fern:{value:g},bough:{value:T},sm:{value:C.depthTexture},scene:{value:R.texture},sceneDepth:{value:R.depthTexture},quality:{value:1}},ot=Object.fromEntries(A),gt=ot.soil,wt=ot.soilN,Jt=[gt.value,wt.value];let rt;function Vt(N){if(!N){rt=void 0;for(const G of[gt.value,wt.value,E.soilHeight.value])!Jt.includes(G)&&G!==z&&G.dispose();gt.value=Jt[0],wt.value=Jt[1],E.soilHeight.value=z;return}const K=Promise.allSettled(["diff","nor_gl","disp"].map(G=>x.loadAsync("./brown_mud_dry_"+G+"_2k.jpg"))).then(G=>{const et=G.flatMap(nt=>nt.status==="fulfilled"?[nt.value]:[]);if(rt!==K||et.length!==3){et.forEach(nt=>nt.dispose());return}for(const nt of et)nt.wrapS=nt.wrapT=Lo,nt.anisotropy=Math.min(12,p.capabilities.getMaxAnisotropy());[gt.value,wt.value,E.soilHeight.value]=et});rt=K}const Ct=new Pe({vertexShader:po,fragmentShader:oi,uniforms:E,side:Gs}),St=new Pe({vertexShader:po,fragmentShader:si,uniforms:E,defines:{CAST:1},side:Gs,colorWrite:!1}),Nt=N=>new Pe({vertexShader:po,fragmentShader:oi,uniforms:E,side:Gs,defines:N}),ie=[Ct,...[1,2,3].map(N=>Nt({FIXED_KIND:N,SOLID:1}))],Le=Nt({FIXED_KIND:4,SOLID:1}),Me=Nt({FIXED_KIND:4}),Fe=Nt({FIXED_KIND:8}),Ve=Nt({FIXED_KIND:6}),Cs=[ie,ie,Le,Fe,Le,Ve],Ns=[ie,ie,Me,Fe,Me,Ve],Be=Nt({COCKPIT:1,SOLID:1}),xe=new Ft(ri(P),Be);xe.frustumCulled=!1;const ss=Nt({BATCHED_PARTS:1,SOLID:1}),we=l0(Ct,ss),Ds=s0(E,R);d||Ln();let Is=!1,Ls=!1;function To(){const N=new Xs,K=new ke(De[0],Me,1);K.frustumCulled=!1;const G=we.root.clone();G.traverse(nt=>nt.visible=!0),N.add(G,K);const et=new Ws(1,1);p.setRenderTarget(et),N.overrideMaterial=St,p.render(N,k),N.overrideMaterial=null,p.render(N,k),p.setRenderTarget(null),et.dispose(),K.dispose(),Ls=!0}const os=e0(E);m.add(xe,we.root,os.root);const Oe=["0.0","1.0"].map(N=>new Pe({vertexShader:"varying vec2 coords;void main(){coords=uv;gl_Position=vec4(position,1.);}",fragmentShader:Xr,defines:{POST_RAIN:N},uniforms:E,depthTest:!1,depthWrite:!1})),as=new Ft(new pi(2,2),Oe[0]);as.frustumCulled=!1,M.add(as);let _t=-999,ht=Wa(1),is=1,ze=1;const Se=Ke(),ut=new Map,Bt=d?await(await ur(async()=>{const{makeCityScene:N}=await import("./cityScene-Dgsr63cv.js");return{makeCityScene:N}},__vite__mapDeps([0,1,2]),import.meta.url)).makeCityScene(m,ut,E,x,p):void 0;if(d)for(const N of[...ie,Be,ss,St,...Oe])N.defines.CITY=1;function Ro(N){!Bt||E.dusk.value===Number(N)||(E.dusk.value=Number(N),Bt.lighting(N))}const te=new di,Fs=new Ir,Po=new go,ns=N=>new Pe({vertexShader:po,fragmentShader:si,uniforms:E,side:Gs,colorWrite:!1,defines:{CAST:1,FIXED_KIND:N}}),rs=ns(4),lt=new Cr(St,[rs,ns(8),rs,ns(6)]);let Ue=-999,Ae=-1,he="empty",cs=!1,de=!1;function co(N,K){H.reset(),N=mr(N,$);const G=N===3;if(G!==(ht.quality===3)){Ls=!1,Bt?rt=Bt.detail(G):Vt(G),xe.geometry.dispose(),xe.geometry=ri(P,G),G?(d||(U=Or(Ct),m.add(U.twigs),Q=Ur(),E.irradiance.value=Q.tex,E.probeOrigin.value=Q.origin),W=new Ws(768,768,{depthTexture:new Ho(768,768)}),E.dynamicMap.value=W.depthTexture):(U?.dispose(),U=void 0,Q?.tex.dispose(),W?.dispose(),Q=W=void 0,E.irradiance.value=E.dynamicMap.value=null);for(const dt of[...ie,Le,Me,Fe,Ve,Be,ss,St,...Oe])G?dt.defines.REAL=1:delete dt.defines.REAL,dt.needsUpdate=!0;R.dispose(),R.texture.type=G?Tn:Rn}Y=new ti,ht={...Wa(N),...K?.quality===3&&!$?{}:K},E.filtering.value=ht.filtering,E.contactEnabled.value=ht.contact,E.shaftSamples.value=ht.shafts,E.reflectionSteps.value=ht.reflection,E.quality.value=N,ze=innerWidth/innerHeight,is=vr(ht.resolution,innerWidth,innerHeight,devicePixelRatio),p.setPixelRatio(is),p.setSize(innerWidth,innerHeight,!1),p.getDrawingBufferSize(b);const et=G?d&&X.includes(4)?4:X.includes(ht.msaa)?ht.msaa:0:Math.min(p.capabilities.maxSamples,ht.msaa);R.samples!==et&&(R.dispose(),R.samples=et);const nt=G&&d?Math.max(1,Math.min(1.35,Math.sqrt(65e5/(b.x*b.y)))):1;R.setSize(Math.round(b.x*nt),Math.round(b.y*nt));const ct=Math.min(p.capabilities.maxTextureSize,ht.shadow);return E.shadowStep.value=1/ct,E.shadowSpan.value=G?Rr:so,C.setSize(ct,ct),D.setSize(ct,ct),lt.cancel(),he="empty",p.initRenderTarget(D),Fs.reset(),_t=-999,E.farZ.value=d?2100:ht.distance,{...ht,msaa:et,shadow:ct,width:b.x,height:b.y,renderWidth:R.width,renderHeight:R.height}}const bt=d?null:new Worker(new URL(""+new URL("grow.worker-CjOxfP0T.js",import.meta.url).href,import.meta.url),{type:"module"});let ft=Oo(0,0,ht.distance);const ls=new Set;function hs(N){ut.has(N)||ls.has(N)||(ls.add(N),bt?.postMessage({index:N,real:!!U}))}function ds(N,K){for(let G=0;G<2;G++)pr(K.children[G].geometry);K.children.forEach(G=>G.frustumCulled=!1),ut.set(N,K),m.add(K)}bt&&(bt.onmessage=({data:{index:N,terrain:K,plants:G,scales:et,sight:nt}})=>{if(ls.delete(N),!ft.keeps(N)||ut.has(N))return;const ct=new oe;ct.userData.sight=nt;for(const dt of K)ct.add(new Ft(ro(dt.data,dt.idx),Ct));G.forEach((dt,it)=>{const q=new ke(De[it],Ct,dt.length/16);q.instanceMatrix.array.set(dt),ct.add(q)}),ct.visible=!1,et&&U?.plant(ct,et),ds(N,ct)});function Lt(N,K,G){const et=G?Ns:Cs;N.visible=K<E.farZ.value&&K>(G?-54:-30),N.renderOrder=1+Math.abs(K+Ht/2),N.children[0].visible=!0;for(let ct=0;ct<et.length;ct++){const dt=N.children[ct];dt.material=et[ct]}N.children[1].visible=K<ht.detail,N.children[4].visible=K<ht.grass;const nt=ht.plants>0&&K<ht.plants&&(ht.quality===3||K>-22);for(let ct=0;ct<ca.length;ct++){const dt=N.children[ct+2];dt.geometry=nt?ca[ct]:De[ct]}}function qe(N,K,G){if(Bt){Bt.populate(N,K,G,ht.quality,lt)&&(_t=-999);return}ft=Oo(N,G,E.farZ.value);const{low:et,high:nt,rear:ct,front:dt}=ft;for(const[it,q]of ut)ft.keeps(it)?(it<et||it>nt)&&(q.visible=!1):(lt.active&&lt.uses(q)&&(lt.cancel(),_t=-999),U?.restore(q),Xa(q),ut.delete(it));for(let it=et;it<=nt;it++){const q=it*Ht-N,Vs=q<E.farZ.value&&q>(K?-54:-30);if(!ut.has(it))if(Vs)ds(it,Tr(it,Ct));else{hs(it);continue}Lt(ut.get(it),q,K)}for(let it=ct;it<=dt;it++)(it<et||it>nt)&&hs(it)}function Eo(N){const K=Oo(u,u,E.farZ.value),G=new Map;for(let et=K.low;et<=K.high&&et*Ht<u+E.farZ.value;et++){const nt=ut.get(et);if(!nt||et<ft.low||et>ft.high)return;G.set(et,nt)}for(const[et,nt]of G)Lt(nt,et*Ht-u,!0);$a(u,C.width,lt.origin),C.scissor.set(0,0,C.width,C.height),Qa(te,lt.origin,C.width,C.scissor),Uo(G,te,!0),lt.start(G,E.eye.value,8,!0),he="building";for(const[et,nt]of G)Lt(nt,et*Ht-N,!1)}function on(N,K,G,et,nt,ct=0){const dt=ht.quality===3;dt&&!d&&!e?.fixedResolution&&Y.sample(performance.now())&&(p.setPixelRatio(is*Y.scale),p.getDrawingBufferSize(b),R.setSize(b.x,b.y)),(j!==N.splatter.revision||Z.image.data!==N.splatter.pixels)&&(Z.image.data=N.splatter.pixels,Z.needsUpdate=!0,j=N.splatter.revision);const it=N.elapsed+ct*.3;E.clockTime.value=K,E.brushTime.value=it,E.rain.value=Number(N.raining),as.material=Oe[E.rain.value],E.brakePull.value=et,E.coating.value.set(N.coating.dust,N.coating.mud,N.coating.film);const{z:q,a:Vs,v:Co,lean:lo,steer:Aa,air:No}=N,Ta=n(q),Ra=Math.atan(a(q)*Math.cos(Ta)),Bs=Co/14,Te=V(Co/5),Os=Math.min(Bs,1.2)*G*(No>0?.07:d?ji(q,Vs).texture:c(q)?.42:r(q)?1.55:1),_e=Os*(.009*Math.sin(53*it)+.005*Math.sin(91*it)+.005*Math.cos(39*it)),Do=Ta+N.yawError,Us=Do+N.rearSlip;E.brushPath.value=N.brush.points,E.brushDir.value.set(Math.sin(Us),Math.cos(Us)),qn(N.brush.points,E.brushDir.value.x,E.brushDir.value.y,E.brushBounds.value);const Pa=4.3+2.7*V((Co-8)/8),nn=Math.atan2(i(q+Pa)-i(q)-Vs*.32,Pa),rn=Do+(nn-Do)*N.assist*.65+Aa*.074*Te+.32*N.rearSlip,cn=Math.atan2(o(q+7)-o(q),7),ln=(d?.157*V((q-87)/16)*V((146-q)/19)+.143*V((q-483)/19)*V((544-q)/18)+.075*V((q-365)/13)*V((418-q)/18)+.083*V((q-417)/11)*V((454-q)/14)+.079*V((q-580)/14)*V((630-q)/17)+.094*V((q-873)/14)*V((947-q)/17):0)+.57*Ra+.43*cn-(d?.251-.054*V((93-q)/22)-.107*V((q-705)/28)*V((836-q)/24)-.08*V((q-940)/32)-.047*V((q-950)/22)*V((1026-q)/32):.321)+Te*.006*Math.sin(it*2)+_e*.35-d0(No,N.vy)-et*.037*Math.min(1,Bs),Ea=(N.kick*.34+N.suspension)*G;E.eye.value.set(i(q)+Vs+lo*.44,N.y+1.42-.11*N.carve+Te*.007*Math.sin(it*2.5)+_e-Ea+N.stairTravel*.09*G,q);const Ca=new O(Math.sin(Us)*.116,-.042,Math.cos(Us)*.116).multiplyScalar(N.balance);if(E.eye.value.add(Ca),E.basis.value=Ko(rn+nt.yaw+(d?.103*V((28-q)/28):0),ln+nt.pitch-N.balance*.049+N.pitch*.26-N.suspension*.2*G,lo*.6+N.carve*Math.sign(N.bank)*.072+Te*.006*Math.sin(it*2.4)+_e*.35),Ci(E.fork.value,Aa,Te),E.steer.value=Ko(Us+_e,Ra+.014*Math.cos(q*1.5)*Os+_e*1.55+N.pitch-N.suspension*.37,lo+.012*Math.sin(it*13)*Os+_e).transpose(),E.offset.value.set(-lo*.28+Te*.006*Math.sin(it*2.2),.012*Math.cos(it*11)*Os+_e+Ea*.35+N.stairTravel*.61*G,-.007*Math.sin(it*5)*Os).applyMatrix3(E.steer.value).sub(Ca),!No&&Te<1){Se.copy(to).applyMatrix3(E.steer.value).add(E.eye.value).add(E.offset.value);const yt=h(Se.z,Se.x-i(Se.z));E.offset.value.y+=(yt-Se.y)*(1-Te)}const Na=(d?.962:.909)+.064*Math.min(Bs,1.4)+.03*V(N.flight/.26)+N.landingForce*.025*G;E.lens.value.set(Na*Math.max(1.12,ze),Na*Math.max(1,1.12/ze)),E.speed.value=Bs,E.spin.value=N.roll;const Io=N.finished?sn(N,ct):null;Ri(E.cranks.value,Io?.crank??N.pedals.angle,Io?.balance??N.balance,Io?.compression??N.charge);const qs=N.impact?.parts,ho=E.cranks.value;qs?E.kneeFlex.value.set(ni(qs[2].body.rotation(),qs[3].body.rotation()),ni(qs[6].body.rotation(),qs[7].body.rotation())):E.kneeFlex.value.set(ii(ho[1],ho[2]),ii(ho[4],ho[5])),e?.cpu("terrain");const je=!!N.impact||N.finished||Math.abs(nt.yaw)>.55;qe(q,je,l[N.gate]),e?.cpu("submit");const Ot=we.draw(N,E.eye.value,ze,ct,ut),fe=N.impact;E.brokenRail.value=fe?.broken?.id??-1,E.crashTime.value=fe?fe.age+.001:0,E.fade.value=fe?V((fe.age-ia+.27)/.26):N.cooldown?V(N.cooldown/(N.cause==="reset"?.58:.32)):0,E.thump.value=N.landingForce*G,E.focusDepth.value=Ot?.distance??0,Ot&&(E.basis.value=Ko(Ot.yaw,Ot.pitch,fe?.046*Math.exp(-fe.age*5)*fe.side*G:0),E.lens.value.set(Ot.lens*ze,Ot.lens),E.speed.value=fe?Math.exp(-fe.age*7)*1.6:.31*Bs),U?.update(ut,E.eye.value),U&&(U.twigs.visible=!1);const hn=q<Ue||q-Ue>2;Ue=q;const fo=hn||!!Ot||de||je!==cs||_t<0||lt.active&&he!=="building"&&q-_t>5,uo=!!Ot&&!dt;if(Math.abs(_t-q)>9||de!==!!Ot||je!==cs||uo&&_t!==q||Ae!==E.brokenRail.value||lt.active&&fo||q<_t){const yt=uo&&N.finished&&q===u&&he==="ready"&&Ae===E.brokenRail.value;he="empty",lt.cancel(),Fs.reset(),Ae=E.brokenRail.value,cs=je,de=!!Ot,_t=q;const ne=$a(q,C.width,lt.origin,E.shadowSpan.value,dt?je?11:21:10,s);if(fo&&E.shadowOrigin.value.copy(ne),C.scissor.set(0,0,C.width,C.height),yt||(Qa(te,ne,C.width,C.scissor,E.shadowSpan.value),d||Uo(ut,te,!dt)),fo&&dt)os.root.visible=!1,xe.visible=!1,Q?.bake(ut,ne),we.root.visible=!1,m.overrideMaterial=St,e?.begin("shadow"),p.setRenderTarget(C),p.render(m,k),e?.end(),m.overrideMaterial=null;else if(!yt){const Re=dt?12:C.width>=4096&&u-q>5?16:C.width>=3072?8:4;lt.start(ut,E.eye.value,fo?1:Re,!dt&&!d)}}else!d&&!dt&&!je&&!lt.active&&he==="empty"&&q>u-5&&_t+9>=u&&Eo(q);if(lt.active){const yt=E.eye.value,ne=E.shadowOrigin.value;E.eye.value=lt.eye,E.shadowOrigin.value=lt.origin,lt.prepare(),p.autoClear=lt.first,e?.begin("shadow"),p.setRenderTarget(D),p.render(lt.scene,k),e?.end(),p.autoClear=!0,E.eye.value=yt,E.shadowOrigin.value=ne;const Re=lt.advance();if(Re&&he==="building")he="ready";else if(Re&&!uo){const fs=C;C=D,D=fs,E.sm.value=C.depthTexture,ne.copy(lt.origin),Q?.bake(ut,ne)}}if(dt&&Pr(q,E.shadowOrigin.value,E.shadowOffset.value,je,s),uo||W){os.root.visible=!1,xe.visible=!Ot,we.root.visible=!!Ot;for(const yt of ut.values())yt.userData.shown=yt.visible,yt.visible=!1;if(m.overrideMaterial=St,W){if(E.dynamicOrigin.value.copy(E.eye.value),Ot){const yt=E.basis.value.elements;E.dynamicOrigin.value.addScaledVector(Se.set(yt[2],yt[5],yt[8]),Ot.distance)}E.dynamicPass.value=!0,e?.begin("shadow"),p.setRenderTarget(W)}else C.scissorTest=Fs.update(we.root,E.shadowOrigin.value,C.width,C.scissor),C.scissorTest||C.scissor.set(0,0,C.width,C.height),p.autoClear=!1,e?.begin("shadow"),p.setRenderTarget(C),p.copyTextureToTexture(D.depthTexture,C.depthTexture),p.setRenderTarget(C);p.render(m,k),e?.end(),p.autoClear=!0,m.overrideMaterial=null;for(const yt of ut.values())yt.visible=yt.userData.shown;C.scissorTest=!1,E.dynamicPass.value=!1}if(e?.cpu("particles"),os.update(N,ht.rain,ut,E.eye.value,K,ht.leaves),e?.cpu("submit"),xe.visible=!Ot,U&&(U.twigs.visible=!0),Nr(te,E.eye.value,E.basis.value,E.lens.value,E.farZ.value),!Bt){for(const yt of ut.values())if(yt.visible)for(let ne=0;ne<2;ne++){const Re=yt.children[ne];if(!Re.visible)continue;const fs=Re.geometry;fs.boundingBox||fs.computeBoundingBox();const fn=dt?Po.copy(fs.boundingBox).expandByScalar(.2):fs.boundingBox;Re.visible=te.intersectsBox(fn)}}const dn=Bt?Bt.select(te):Uo(ut,te);if(e?.frame&&(e.frame.instances=dn,e.frame.width=R.width,e.frame.height=R.height),Bt){e?.begin("water");const yt=Bt.reflect(te);e?.frame&&(e.frame.riverPixels=yt),e?.end()}e?.begin("main"),p.setClearColor(7701630,1),p.setRenderTarget(R),p.render(m,k),e?.end(),Ls||To(),!d&&!Is&&(N.streams.active||Ds(p,k,new Ei(f[0],!1)),Is=!0),N.streams.active?(e?.begin("water"),E.scene.value=Ds(p,k,N.streams.active,te),e?.end()):E.scene.value=R.texture,e?.begin("post"),p.setRenderTarget(null),p.render(M,k),e?.end(),H.submitted()}function an(){H.reset(),bt?.terminate(),lt.dispose(),Ds.dispose(),rt=void 0,Bt?.dispose(),U?.dispose(),Q?.tex.dispose();for(const N of ut.values())Xa(N);ut.clear();for(const N of[m,M])N.traverse(K=>{K instanceof Ft&&(K.geometry.dispose(),Array.isArray(K.material)||K.material.dispose(),K instanceof ke&&K.dispose())});for(const N of[...ie,Le,Me,Fe,Ve,Be,ss,St,...Oe])N.dispose();for(const N of new Set([z,g,T,...Jt,...A.map(K=>K[1].value),Z,E.soilHeight.value]))N.dispose();R.dispose(),C.dispose(),D.dispose(),W?.dispose(),p.dispose()}return{draw:on,resize:co,hdr:$,dispose:an,setDusk:Ro,ready:()=>rt,canDraw:()=>H.ready()}}function d0(t,e){return t>0?F(-e*.009,-.03,.078):0}export{C0 as $,jr as A,j0 as B,G0 as C,Qe as D,Ya as E,Gr as F,D0 as G,$e as H,L0 as I,P0 as J,E0 as K,b0 as L,za as M,R0 as N,sr as O,F0 as P,g0 as Q,w0 as R,y0 as S,$n as T,I0 as U,ta as V,tr as W,Jn as X,Ga as Y,B0 as Z,ha as _,_a as a,da as a0,Hs as a1,_r as a2,O0 as a3,U0 as a4,Kr as a5,x0 as a6,V0 as a7,Ss as a8,Wi as a9,ro as aa,Oo as ab,Nr as ac,q0 as ad,Xa as ae,_0 as af,Ht as ag,Hi as ah,Je as b,F as c,ji as d,ba as e,no as f,v0 as g,mr as h,k0 as i,M0 as j,Kt as k,li as l,Y0 as m,S0 as n,A0 as o,Wa as p,Rt as q,_i as r,B as s,Bi as t,N0 as u,z0 as v,xt as w,qo as x,T0 as y,ei as z};
