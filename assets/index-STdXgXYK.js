import{f as ut,b as St,r as At,d as Ct,e as zt,t as Tt,g as Lt,h as ht,k as F,a as kt,m as Et,R as Ht,i as qt,j as Nt,s as ot,L as Rt,v as V,l as rt,n as Pt,c as ft,o as Vt}from"./view-BXSsEtns.js";import{x as jt}from"./physics-CBR0zTtM.js";import"./engine-Bq0tdgZu.js";/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mt={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pt=([t,e,a])=>{const s=document.createElementNS("http://www.w3.org/2000/svg",t);return Object.keys(e).forEach(r=>{s.setAttribute(r,String(e[r]))}),a?.length&&a.forEach(r=>{const u=pt(r);s.appendChild(u)}),s},Bt=(t,e={})=>{const s={...mt,...e};return pt(["svg",s,t])};/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kt=t=>Array.from(t.attributes).reduce((e,a)=>(e[a.name]=a.value,e),{}),Ft=t=>typeof t=="string"?t:!t||!t.class?"":t.class&&typeof t.class=="string"?t.class.split(" "):t.class&&Array.isArray(t.class)?t.class:"",It=t=>t.flatMap(Ft).map(a=>a.trim()).filter(Boolean).filter((a,s,r)=>r.indexOf(a)===s).join(" "),Dt=t=>t.replace(/(\w)(\w*)(_|-|\s*)/g,(e,a,s)=>a.toUpperCase()+s.toLowerCase()),ct=(t,{nameAttr:e,icons:a,attrs:s})=>{const r=t.getAttribute(e);if(r==null)return;const u=Dt(r),f=a[u];if(!f)return console.warn(`${t.outerHTML} icon name was not found in the provided icons object.`);const o=Kt(t),d={...mt,"data-lucide":r,...s,...o},h=It(["lucide",`lucide-${r}`,o,s]);h&&Object.assign(d,{class:h});const x=Bt(f,d);return t.parentNode?.replaceChild(x,t)};/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ot=[["path",{d:"m12 19-7-7 7-7"}],["path",{d:"M19 12H5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gt=[["path",{d:"M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z"}],["circle",{cx:"12",cy:"13",r:"3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jt=[["path",{d:"m15 18-6-6 6-6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $t=[["path",{d:"m9 18 6-6-6-6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ut=[["path",{d:"m6 17 5-5-5-5"}],["path",{d:"m13 17 5-5-5-5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xt=[["path",{d:"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"}],["path",{d:"M16 14v6"}],["path",{d:"M8 14v6"}],["path",{d:"M12 16v6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wt=[["line",{x1:"6",x2:"10",y1:"11",y2:"11"}],["line",{x1:"8",x2:"8",y1:"9",y2:"13"}],["line",{x1:"15",x2:"15.01",y1:"12",y2:"12"}],["line",{x1:"18",x2:"18.01",y1:"10",y2:"10"}],["path",{d:"M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qt=[["path",{d:"m12 14 4-4"}],["path",{d:"M3.34 19a10 10 0 1 1 17.32 0"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yt=[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _t=[["path",{d:"M10 8h.01"}],["path",{d:"M12 12h.01"}],["path",{d:"M14 8h.01"}],["path",{d:"M16 12h.01"}],["path",{d:"M18 8h.01"}],["path",{d:"M6 8h.01"}],["path",{d:"M7 16h10"}],["path",{d:"M8 12h.01"}],["rect",{width:"20",height:"16",x:"2",y:"4",rx:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zt=[["path",{d:"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"}],["path",{d:"M15 5.764v15"}],["path",{d:"M9 3.236v15"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const te=[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ee=[["path",{d:"M8 3v3a2 2 0 0 1-2 2H3"}],["path",{d:"M21 8h-3a2 2 0 0 1-2-2V3"}],["path",{d:"M3 16h3a2 2 0 0 1 2 2v3"}],["path",{d:"M16 21v-3a2 2 0 0 1 2-2h3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ne=[["rect",{width:"20",height:"14",x:"2",y:"3",rx:"2"}],["line",{x1:"8",x2:"16",y1:"21",y2:"21"}],["line",{x1:"12",x2:"12",y1:"17",y2:"21"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ae=[["path",{d:"m8 3 4 8 5-5 5 15H2L8 3z"}],["path",{d:"M4.14 15.08c2.62-1.57 5.24-1.43 7.86.42 2.74 1.94 5.49 2 8.23.19"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ie=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const se=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oe=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const re=[["circle",{cx:"6",cy:"19",r:"3"}],["path",{d:"M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15"}],["circle",{cx:"18",cy:"5",r:"3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ce=[["path",{d:"M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915"}],["circle",{cx:"12",cy:"12",r:"3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const le=[["path",{d:"M2 20h.01"}],["path",{d:"M7 20v-4"}],["path",{d:"M12 20v-8"}],["path",{d:"M17 20V8"}],["path",{d:"M22 4v16"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const de=[["path",{d:"M10 5H3"}],["path",{d:"M12 19H3"}],["path",{d:"M14 3v4"}],["path",{d:"M16 17v4"}],["path",{d:"M21 12h-9"}],["path",{d:"M21 19h-5"}],["path",{d:"M21 5h-7"}],["path",{d:"M8 10v4"}],["path",{d:"M8 12H3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ue=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 2v2"}],["path",{d:"M12 20v2"}],["path",{d:"m4.93 4.93 1.41 1.41"}],["path",{d:"m17.66 17.66 1.41 1.41"}],["path",{d:"M2 12h2"}],["path",{d:"M20 12h2"}],["path",{d:"m6.34 17.66-1.41 1.41"}],["path",{d:"m19.07 4.93-1.41 1.41"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const he=[["line",{x1:"10",x2:"14",y1:"2",y2:"2"}],["line",{x1:"12",x2:"15",y1:"14",y2:"11"}],["circle",{cx:"12",cy:"14",r:"8"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fe=[["path",{d:"M10 14.66v1.626a2 2 0 0 1-.976 1.696A5 5 0 0 0 7 21.978"}],["path",{d:"M14 14.66v1.626a2 2 0 0 0 .976 1.696A5 5 0 0 1 17 21.978"}],["path",{d:"M18 9h1.5a1 1 0 0 0 0-5H18"}],["path",{d:"M4 22h16"}],["path",{d:"M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z"}],["path",{d:"M6 9H4.5a1 1 0 0 1 0-5H6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const me=[["path",{d:"m2 8 2 2-2 2 2 2-2 2"}],["path",{d:"m22 8-2 2 2 2-2 2 2 2"}],["rect",{width:"8",height:"14",x:"8",y:"5",rx:"1"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pe=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["path",{d:"M16 9a5 5 0 0 1 0 6"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ge=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["line",{x1:"22",x2:"16",y1:"9",y2:"15"}],["line",{x1:"16",x2:"22",y1:"9",y2:"15"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ye=({icons:t={},nameAttr:e="data-lucide",attrs:a={},root:s=document}={})=>{if(!Object.values(t).length)throw new Error(`Please provide an icons object.
If you want to use all the icons you can import it like:
 \`import { createIcons, icons } from 'lucide';
lucide.createIcons({icons});\``);if(typeof s>"u")throw new Error("`createIcons()` only works in a browser environment.");const r=s.querySelectorAll(`[${e}]`);if(Array.from(r).forEach(u=>ct(u,{nameAttr:e,icons:t,attrs:a})),e==="data-lucide"){const u=s.querySelectorAll("[icon-name]");u.length>0&&(console.warn("[Lucide] Some icons were found with the now deprecated icon-name attribute. These will still be replaced for backwards compatibility, but will no longer be supported in v1.0 and you should switch to data-lucide"),Array.from(u).forEach(f=>ct(f,{nameAttr:"icon-name",icons:t,attrs:a})))}};class we{start;frames=0;reset(){this.start=void 0,this.frames=0}sample(e){if(this.start===void 0){this.start=e;return}this.frames++;const a=e-this.start;if(a<500)return;const s=Math.round(this.frames*1e3/a);return this.start=e,this.frames=0,s}}function ve(t,e){const{length:a,heading:s,xAt:r,gates:u,fords:f}=e.course??ut,o=t.getContext("2d");if(!o)return;const{z:d,a:h}=e,x=r(d)+h,z=2.1,L=m=>80+(m-x)*z,T=m=>114+(d-m)*z,b=Math.max(0,d-24),S=Math.min(a,d+57);o.setTransform(t.width/160,0,0,t.height/160,0,0),o.clearRect(0,0,160,160),o.lineCap="round",o.lineJoin="round";const k=(m,M)=>{o.lineWidth=M,o.strokeStyle=m,o.stroke()};for(const m of f)if(!(m.z<b||m.z>S)){o.beginPath();for(let M=-10;M<=10;M+=.5){const y=m.x+M;o.lineTo(L(y),T(St(m,y).center))}k("#62cfea",m.width*z*2)}const st=(m,M)=>{o.beginPath();for(let y=m;y<M;y+=.65)o.lineTo(L(r(y)),T(y));o.lineTo(L(r(M)),T(M))};st(b,S),k("#071510c9",9),k("#fffdf2",5),st(b,d),k("#ff753e",5);for(const m of u)!m||m<b||m>S||(o.beginPath(),o.arc(L(r(m)),T(m),5,0,Math.PI*2),o.fillStyle="#102119",o.fill(),k(m<d?"#ff753e":"#fffdf2",2.5));if(S===a){const m=L(r(a)),M=T(a);for(let y=0;y<10;y++)o.fillStyle=y%2?"#fffdf2":"#122219",o.fillRect(m-12.5+y%5*5,M-5+Math.floor(y/5)*5,5,5)}o.save(),o.translate(80,114),o.rotate(s(d)+e.yawError+e.rearSlip),o.beginPath(),o.moveTo(0,-13),o.lineTo(9,10),o.lineTo(0,6),o.lineTo(-9,10),o.closePath(),k("#0e201b",6),k("#fffdf2",3),o.fillStyle="#ff6029",o.fill(),o.restore()}class Me{ctx;master;wind;tire;chain;rub;rain;spray;brook;mud;lastClick=0;lastPlank=0;lastKick=0;echo;cityNoise;lastSteps=[0,0];reset(){this.lastKick=this.lastClick=this.lastPlank=0,this.lastSteps=[0,0]}volume=.65;init(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}const e=this.ctx=new AudioContext;this.master=e.createGain(),this.master.connect(e.destination),this.master.gain.value=this.volume;const a=e.createBuffer(1,e.sampleRate*3,e.sampleRate),s=a.getChannelData(0);for(let f=0;f<s.length;f++)s[f]=Math.random()*2-1;const r=(f,o)=>{const d=e.createBufferSource(),h=e.createBiquadFilter(),x=e.createGain();return d.buffer=a,d.loop=!0,h.type="bandpass",h.frequency.value=f,h.Q.value=o,x.gain.value=0,d.connect(h).connect(x).connect(this.master),d.start(),x};this.wind=r(265,.54),this.tire=r(960,.69),this.chain=r(4900,1.1),this.rub=r(1540,6),this.rain=r(2350,.42),this.spray=r(3930,.78),this.brook=r(1060,.76),this.mud=r(416,.87),this.cityNoise=r(113,.93);const u=e.createDelay();this.echo=e.createGain(),this.echo.gain.value=0,u.delayTime.value=.135,this.master.connect(u).connect(this.echo).connect(e.destination)}tone(e,a,s,r=e*.6,u=0){const f=this.ctx;if(!f)return;const o=f.currentTime+u,d=f.createOscillator(),h=f.createGain();d.frequency.setValueAtTime(e,o),d.frequency.exponentialRampToValueAtTime(r,o+a),h.gain.setValueAtTime(1e-4,o),h.gain.linearRampToValueAtTime(s,o+.003),h.gain.exponentialRampToValueAtTime(1e-4,o+a),d.connect(h).connect(this.master),d.start(o),d.stop(o+a)}mix(e,a,s){const r=this.ctx;if(!r)return;const u=r.currentTime,f=a&&!e.cooldown?e.v/16:0,o=e.course.onBridge(e.z),d=e.air>0?0:f,h=(b,S)=>b.gain.setTargetAtTime(S,u,.055);h(this.master,this.volume),h(this.wind,e.impact?.age?.065+.37*Math.exp(-e.impact.age*2.1):.023+(e.air>0?.89:.58)*f*f);const x=At(e.z,e.a);if(h(this.tire,d*(e.city?Ct(e.z,e.a).volume:o?.043:e.course.gravel(e.z)?.3:.17)),h(this.echo,e.city&&a?zt(e.z)?.36:x==="alley"?.14:0:0),h(this.cityNoise,e.city&&a?.076+.031*Math.cos(e.z*.048):0),e.city)for(const[b,S]of[e.frontStep,e.rearStep].entries())d&&S.count>this.lastSteps[b]&&this.tone(b?124:167,.049,.027+.062*S.hit,60),this.lastSteps[b]=S.count;h(this.chain,d*.042),h(this.rub,d*(s*.12+e.carve*.18+Math.min(.4,e.slide*.12+e.slipStrength*.19))),h(this.rain,e.raining&&a?.084:0);const z=e.streams.active,L=z?Math.abs(z.ford.z-e.z):100;h(this.brook,a&&z?(.084+.1*Math.abs(z.current))/(1+(L/4)**2):0),h(this.spray,d*e.water*(.34+.15*e.landingForce)),h(this.mud,d*e.mud*(.17+.11*e.slide)),d&&e.roll-this.lastClick>.85&&(this.tone(1950,.014,.026,460),this.lastClick=e.roll);const T=Math.floor(e.z/(e.city&&Tt(e.z)?Lt:.216));(o||e.city&&x==="race")&&d&&T!==this.lastPlank&&(this.tone(143,.068,.115,64),this.lastPlank=T),e.kick>this.lastKick+.008&&this.tone(117,.25,.13+.34*e.landingForce,38),e.roll<this.lastClick&&(this.lastClick=0),this.lastKick=e.kick}}const c=t=>document.querySelector(t),P=()=>ye({icons:{Play:se,Pause:ie,Route:re,MountainSnow:ae,Signal:le,ChevronsRight:Ut,Trophy:fe,Keyboard:_t,Gamepad2:Wt,Timer:he,Volume2:pe,VolumeX:ge,Maximize:te,Minimize:ee,Settings:ce,RotateCcw:oe,Home:Yt,ArrowLeft:Ot,ChevronLeft:Jt,ChevronRight:$t,Monitor:ne,Gauge:Qt,Map:Zt,SlidersHorizontal:de,Vibrate:me,Camera:Gt,Sun:ue,CloudRain:Xt}}),C=t=>'<i data-lucide="'+t+'"></i>',gt="understory:v1",i={quality:1,fps:!1,minimap:!1,volume:6,sensitivity:5,assist:5,rumble:7,shake:6,weather:0,dusk:!0,course:"forest",cityBest:0,cityRainBest:0,rainBest:0,best:0,muted:!1};try{Object.assign(i,JSON.parse(localStorage.getItem(gt)||"{}"))}catch{}i.quality=ht(i.quality);i.course!=="city"&&(i.course="forest");function H(){try{localStorage.setItem(gt,JSON.stringify(i))}catch{}}const N=t=>{const e=Math.round(t*1e3);return String(Math.floor(e/6e4)).padStart(2,"0")+":"+String(Math.floor(e/1e3)%60).padStart(2,"0")+"."+String(e%1e3).padStart(3,"0")};let j=0,D=0;const p=new Me,B=new Rt,yt=new we,xe=c("#fps"),wt=c("#fps b"),vt=c("#minimap");let Y=-1/0;const Mt=()=>i.dusk?"暮色":"午后",_=["晴天","雨天"];function xt(){return n.city?n.raining?"cityRainBest":"cityBest":n.raining?"rainBest":"best"}function bt(){j=0,n.reset(),B.reset(),n.raining=i.weather===1;const t=i[xt()];c("#best").textContent=t?N(t):"--:--.---",c("#conditions").innerHTML=C(n.raining?"cloud-rain":"sun")+"<small>"+_[Number(n.raining)]+(n.city?" · "+Mt():"")+"</small>",P()}const Z=[["weather","天气","sun"],["quality","画质","monitor"],["fps","帧数显示","gauge"],["minimap","小地图","map"],["volume","音量","volume-2"],["assist","转向辅助","route"],["sensitivity","摇杆灵敏度","sliders-horizontal"],["rumble","手柄震动","vibrate"],["shake","镜头晃动","camera"],["back","返回","arrow-left"]],be=[...Z.slice(0,1),["dusk","山城光照","sun"],...Z.slice(1)],Se=[["resume","继续骑行","play"],["start","重新开始","rotate-ccw"],["options","设置","settings"],["home","返回起点","home"]],Ae=[["start","再次挑战","rotate-ccw"],["home","返回起点","home"]],tt=["start","sound","options","full"],Ce={wall:"撞到墙面",rail:"撞上护栏",tree:"撞到树干",rock:"撞到岩石",edge:"冲出林道",bridge:"冲出木桥",reset:"检查点复位",landing:"落地失衡"};let U=0,l="loading",K="home",et="race",w=0,E=3,O=0,G=0,nt=0,lt=0,n,v,A=null;function R(t,e=1.25){c("#notice").textContent=t,O=e}function at(){p.volume=i.muted?0:i.volume/10,c("#sound").innerHTML=C(p.volume?"volume-2":"volume-x"),c("#sound").title=p.volume?"静音":"开启声音",c("#sound").setAttribute("aria-label",c("#sound").title)}function ze(t){t||(X(),B.reset(),R("手柄已断开",2)),document.body.classList.toggle("pad",!!t),c("#device").innerHTML=t?C("gamepad-2")+" Xbox":C("keyboard")+" 键盘",c(".startIcon").innerHTML=t?"A":C("play"),P()}const Te=Pt(ze,t=>{l!=="loading"&&W(t)});function q(){return l==="options"?n.city?be:Z:l==="paused"?Se:Ae}function I(t){const e=l==="home"?tt.length:q().length;if(w=(t+e)%e,document.querySelectorAll(".chosen").forEach(a=>a.classList.remove("chosen")),l==="home")w>0&&document.querySelector('[data-action="'+tt[w]+'"]')?.classList.add("chosen");else{const a=c("#actions").children[w];a?.classList.add("chosen"),l==="options"&&a?.scrollIntoView({block:"nearest"})}}function J(){const t=l==="options",e=l==="finished";c("#heading").textContent=t?"设置":e?"完成速降":"已暂停",c("#kicker").textContent=t?"骑行偏好":e?n.course.name+" · "+_[Number(n.raining)]+" · "+n.course.length+" m":n.course.section(n.z)+" · "+N(n.time),c("#result").hidden=!e,c("#actions").innerHTML=q().map(([a,s,r],u)=>{let f="",o="";if(a==="fps"||a==="minimap")o=' role="switch" aria-checked="'+i[a]+'"',f='<span aria-hidden="true">'+(i[a]?"开启":"关闭")+"</span>";else if(t&&a!=="back"){const d=a==="dusk"?Mt():a==="weather"?_[i.weather]:a==="quality"?Vt[i.quality]:String(Number(i[a])*10)+"%";f='<span><i data-inc="-1" title="降低">'+C("chevron-left")+"</i>"+d+'<i data-inc="1" title="提高">'+C("chevron-right")+"</i></span>"}return'<button class="line"'+o+' data-index="'+u+'" data-action="'+a+'">'+C(a==="weather"&&i.weather===1?"cloud-rain":r)+(a==="weather"&&K==="paused"?"下局天气":s)+f+"</button>"}).join(""),I(w),P()}function g(t){l=t,document.body.dataset.mode=t,(t==="race"||t==="count")&&(xe.hidden=!i.fps,vt.hidden=!i.minimap,yt.reset(),wt.textContent="--",Y=-1/0),w=0,G=0,R("",0),c("#count").textContent="",c("#menu").hidden=!["paused","options","finished"].includes(t),c("#menu").hidden?t==="home"&&(bt(),I(0)):J(),t==="count"&&(c("#count").textContent=String(Math.ceil(E)))}function X(){(l==="race"||l==="count")&&(n.cancelJump(),et=l,g("paused"))}function Le(){document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>R("浏览器未允许全屏"))}document.addEventListener("fullscreenchange",()=>{c("#full").innerHTML=C(document.fullscreenElement?"minimize":"maximize"),c("#full").title=document.fullscreenElement?"退出全屏":"全屏",P()});function W(t,e=1){if(l==="loading"||document.hidden)return;if(l==="home"&&(t==="city"||t==="forest"||w===0&&(t==="left"||t==="right"))){const s=t==="forest"||t==="city"?t:n.city?"forest":"city";s!==n.course.id&&Ee(s);return}if(p.init(),l==="runout"){["enter","accept","jump","pause","back"].includes(t)&&g("finished");return}if(t==="pause"||t==="back"){l==="paused"?g(et):l==="options"?g(K):l==="finished"?g("home"):X();return}if(l==="race"||l==="count"){l==="race"&&(t==="jump"||t==="accept")&&n.jump(),l==="race"&&t==="releaseJump"&&!F.has("Space")&&n.releaseJump(),l==="race"&&t==="reset"&&n.crash("reset");return}const a=t==="left"||t==="right";if(["up","down","left","right"].includes(t))if(e=t==="up"||t==="left"?-1:1,l==="options"&&w<q().length-1&&(t==="left"||t==="right"))t=q()[w][0];else{I(w+e);return}if(t==="enter"||t==="accept"){W(l==="home"?tt[w]:q()[w][0]);return}if(t==="options")K=l,g("options");else if(t==="start")U=0,bt(),E=3,g("count"),p.tone(500,.14,.16,500);else if(t==="resume")g(et);else if(t==="home")g("home");else if(t==="full")Le();else if(t==="sound")i.muted=!i.muted,i.volume||(i.volume=6,i.muted=!1),at(),P(),H();else if(l==="options"&&q().some(([s])=>s===t)){if(t==="dusk"){i.dusk=!i.dusk,v.setDusk(i.dusk),H(),J();return}if(t==="fps"||t==="minimap"){i[t]=a?e>0:!i[t],H(),J();return}const s=t;s==="weather"?(i.weather=1-i.weather,K==="home"&&(n.raining=i.weather===1)):i[s]=ft(i[s]+e,0,s==="quality"?v.hdr?3:2:10),s==="assist"&&(n.assist=i.assist/10),s==="quality"&&v.resize(i.quality),s==="volume"&&(i.muted=!1,at(),p.tone(490,.14,.1)),s==="rumble"&&V(A,i.rumble/10,95),H(),J()}}function ke(){const t=n.time,e=xt(),a=i[e],s=!a||t<a;s&&(i[e]=t,H());const r=a?" · "+(t<a?"−":"+")+Math.abs(t-a).toFixed(3)+" s":"";c("#result").innerHTML="<strong>"+N(t)+"</strong><p>"+(s?"个人新纪录":"个人最佳 "+N(a))+r+"</p><div>最高速度<b>"+(n.peak*3.6).toFixed(1)+" km/h</b></div><div>复位罚时<b>+"+n.penalty+" s</b></div>",p.tone(690,.25,.14,690),p.tone(1040,.54,.13,1040,.15),g("runout")}const Q={Enter:"enter",Escape:"pause",KeyR:"reset",Space:"jump",ArrowUp:"up",ArrowDown:"down",ArrowLeft:"left",ArrowRight:"right",KeyW:"up",KeyS:"down",KeyA:"left",KeyD:"right"};window.addEventListener("keydown",t=>{t.ctrlKey||t.altKey||t.metaKey||(F.add(t.code),(Q[t.code]||t.code==="Space")&&t.preventDefault(),!t.repeat&&Q[t.code]&&W(Q[t.code]))});window.addEventListener("keyup",t=>{F.delete(t.code),t.code==="Space"&&l==="race"&&!A?.buttons[0]?.pressed&&n.releaseJump()});window.addEventListener("blur",()=>{F.clear(),X(),p.ctx?.suspend()});window.addEventListener("focus",()=>{p.ctx?.resume()});document.addEventListener("visibilitychange",()=>{document.hidden&&(F.clear(),X())});document.addEventListener("pointermove",t=>{const e=t.target.closest("[data-index]");e?.dataset.index&&Number(e.dataset.index)!==w&&I(Number(e.dataset.index))});document.addEventListener("click",t=>{const e=t.target,a=e.closest("[data-action]");a&&(a.dataset.index&&I(Number(a.dataset.index)),W(a.dataset.action,Number(e.closest("[data-inc]")?.dataset.inc??1)),a.blur())});function dt(){c("#charge").hidden=!n.charging,c("#charge b").style.transform="scaleX("+n.charge+")",c("#clock").textContent=N(n.time),c("#penalty").textContent=n.penalty?"+"+n.penalty+" s":"",c("#speed").textContent=String(Math.round(n.v*3.6)),c("#place").textContent=n.course.section(n.z),c("#distance").textContent=Math.floor(n.z)+" / "+n.course.length+" m",c("#bar b").style.width=n.z/n.course.length*100+"%"}function $(t){if(l==="loading"||!v.canDraw()){requestAnimationFrame($);return}const e=ft((t-nt)*.001,0,.25);if(nt=t,A=Te(),document.body.dataset.mode==="loading"){requestAnimationFrame($);return}const a=l==="count"||l==="race";if((a||l==="home"||l==="options"&&K==="home")&&(D+=e),a&&i.fps){const r=yt.sample(t);r!==void 0&&(wt.textContent=String(r))}const s={...Nt(A,i.sensitivity*.1),balance:qt(A)};if(O>0&&(O-=e,O<=0&&(c("#notice").textContent="")),l==="count"){const r=Math.ceil(E);E-=e,E<=0?(g("race"),p.tone(900,.32,.21,900)):Math.ceil(E)!==r&&(c("#count").textContent=String(Math.ceil(E)),p.tone(500,.14,.16,500)),dt()}else if(l==="race"){const r=n.gate,u=n.air;for(G+=e;G>=ot&&!n.finished;)n.tick(s),G-=ot;n.cooldown?B.reset():B.update(A,e),n.penalty>U?(U=n.penalty,R(Ce[n.cause]+"  +3 s",1.14),p.tone(142,.37,.5,31),V(A,i.rumble/10,230)):!n.cooldown&&n.gate>r&&R("检查点  "+String(n.gate).padStart(2,"0")+"  ·  "+N(n.time),1),!n.cooldown&&u===0&&n.air>0?(p.tone(72,.135,.11,172),V(A,i.rumble*.025,58)):!n.cooldown&&u>0&&!n.air?V(A,i.rumble*(.022+.073*n.landingForce),145):!n.cooldown&&t-lt>115&&!n.air&&n.v>4&&(n.frontStep.hit>.08||n.rearStep.hit>.08||n.course.gravel(n.z)||n.course.onBridge(n.z)||n.slide>.3||n.carve>.25||n.water>.22)&&(lt=t,V(A,i.rumble*(.026+.05*n.frontStep.hit+.024*n.carve+.033*n.water+.085*n.slipStrength),67)),dt(),n.finished&&ke()}else l==="runout"&&!document.hidden&&(D+=e*.3,j=Math.min(rt,j+e),j>=rt&&g("finished"));document.body.classList.toggle("wreck",!!n.impact||n.cause!=="reset"&&n.cooldown>.18),(l==="race"||l==="count")&&i.minimap&&t-Y>=1e3/30&&(ve(vt,n),Y=t),p.mix(n,l==="race"||l==="count",n.brakePressure),v.draw(n,D,i.shake/6,n.brakePressure,B,j),requestAnimationFrame($)}async function it(t){const e=t==="city"?kt:ut;c("#status").textContent="正在载入"+e.name,v=await Et(c("#trail"),void 0,e),v.setDusk(i.dusk),n=new Ht(e),n.assist=i.assist/10,i.quality=ht(i.quality,v.hdr),v.resize(i.quality),t==="city"&&i.quality===3&&await v.ready();const{length:s,gates:r}=e;c("#bar").innerHTML="<b></b>";for(const u of r.slice(1))c("#bar").insertAdjacentHTML("beforeend",'<em style="left:'+u/s*100+'%"></em>');c("#courseName").textContent=e.name,document.title="UNDERSTORY · "+e.name,document.body.dataset.course=e.id,c("#meters").textContent=String(s),c("#drop").textContent=String(e.drop),c("#difficulty").textContent=e.difficulty;for(const u of document.querySelectorAll("#courses button"))u.setAttribute("aria-pressed",String(u.getAttribute("data-action")===e.id));D=U=0,p.reset(),g("home"),nt=performance.now()}async function Ee(t){g("loading"),v.dispose(),n.dispose();try{await it(t),i.course=t,H()}catch(e){console.error(e);try{await it(i.course),R("赛道载入失败，已返回原赛道",3)}catch{c("#status").textContent="请刷新页面重试"}}}async function He(){at(),P(),await jt.init(),await it(i.course),addEventListener("resize",()=>{l!=="loading"&&v.resize(i.quality)}),$(performance.now())}He().catch(t=>{console.error(t),document.body.dataset.mode="loading",c("#status").textContent="载入失败，请使用开启硬件加速的 Chrome 或 Edge 重试。"});
