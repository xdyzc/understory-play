import{x as E,f as xt,b as yt,g as rt,l as z,h as bt,o as ct,d as lt,e as dt,k as V,m as At,R as St,r as Ct,i as zt,s as et,L as Tt,v as H,j as at,n as ht,q as Lt,t as Et,c as ut}from"./view-EoiGHTRo.js";import{x as Ht}from"./physics-CBR0zTtM.js";import"./engine-dai_Uo_Q.js";/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ft={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mt=([t,e,a])=>{const i=document.createElementNS("http://www.w3.org/2000/svg",t);return Object.keys(e).forEach(o=>{i.setAttribute(o,String(e[o]))}),a?.length&&a.forEach(o=>{const u=mt(o);i.appendChild(u)}),i},kt=(t,e={})=>{const i={...ft,...e};return mt(["svg",i,t])};/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qt=t=>Array.from(t.attributes).reduce((e,a)=>(e[a.name]=a.value,e),{}),Nt=t=>typeof t=="string"?t:!t||!t.class?"":t.class&&typeof t.class=="string"?t.class.split(" "):t.class&&Array.isArray(t.class)?t.class:"",Rt=t=>t.flatMap(Nt).map(a=>a.trim()).filter(Boolean).filter((a,i,o)=>o.indexOf(a)===i).join(" "),Vt=t=>t.replace(/(\w)(\w*)(_|-|\s*)/g,(e,a,i)=>a.toUpperCase()+i.toLowerCase()),nt=(t,{nameAttr:e,icons:a,attrs:i})=>{const o=t.getAttribute(e);if(o==null)return;const u=Vt(o),m=a[u];if(!m)return console.warn(`${t.outerHTML} icon name was not found in the provided icons object.`);const d=qt(t),l={...ft,"data-lucide":o,...i,...d},h=Rt(["lucide",`lucide-${o}`,d,i]);h&&Object.assign(l,{class:h});const M=kt(m,l);return t.parentNode?.replaceChild(M,t)};/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Pt=[["path",{d:"m12 19-7-7 7-7"}],["path",{d:"M19 12H5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jt=[["path",{d:"M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z"}],["circle",{cx:"12",cy:"13",r:"3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const It=[["path",{d:"m15 18-6-6 6-6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kt=[["path",{d:"m9 18 6-6-6-6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ft=[["path",{d:"m6 17 5-5-5-5"}],["path",{d:"m13 17 5-5-5-5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bt=[["path",{d:"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"}],["path",{d:"M16 14v6"}],["path",{d:"M8 14v6"}],["path",{d:"M12 16v6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ot=[["line",{x1:"6",x2:"10",y1:"11",y2:"11"}],["line",{x1:"8",x2:"8",y1:"9",y2:"13"}],["line",{x1:"15",x2:"15.01",y1:"12",y2:"12"}],["line",{x1:"18",x2:"18.01",y1:"10",y2:"10"}],["path",{d:"M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Dt=[["path",{d:"m12 14 4-4"}],["path",{d:"M3.34 19a10 10 0 1 1 17.32 0"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jt=[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gt=[["path",{d:"M10 8h.01"}],["path",{d:"M12 12h.01"}],["path",{d:"M14 8h.01"}],["path",{d:"M16 12h.01"}],["path",{d:"M18 8h.01"}],["path",{d:"M6 8h.01"}],["path",{d:"M7 16h10"}],["path",{d:"M8 12h.01"}],["rect",{width:"20",height:"16",x:"2",y:"4",rx:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $t=[["path",{d:"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"}],["path",{d:"M15 5.764v15"}],["path",{d:"M9 3.236v15"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xt=[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ut=[["path",{d:"M8 3v3a2 2 0 0 1-2 2H3"}],["path",{d:"M21 8h-3a2 2 0 0 1-2-2V3"}],["path",{d:"M3 16h3a2 2 0 0 1 2 2v3"}],["path",{d:"M16 21v-3a2 2 0 0 1 2-2h3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wt=[["rect",{width:"20",height:"14",x:"2",y:"3",rx:"2"}],["line",{x1:"8",x2:"16",y1:"21",y2:"21"}],["line",{x1:"12",x2:"12",y1:"17",y2:"21"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qt=[["path",{d:"m8 3 4 8 5-5 5 15H2L8 3z"}],["path",{d:"M4.14 15.08c2.62-1.57 5.24-1.43 7.86.42 2.74 1.94 5.49 2 8.23.19"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _t=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yt=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zt=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const te=[["circle",{cx:"6",cy:"19",r:"3"}],["path",{d:"M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15"}],["circle",{cx:"18",cy:"5",r:"3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ee=[["path",{d:"M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915"}],["circle",{cx:"12",cy:"12",r:"3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ae=[["path",{d:"M2 20h.01"}],["path",{d:"M7 20v-4"}],["path",{d:"M12 20v-8"}],["path",{d:"M17 20V8"}],["path",{d:"M22 4v16"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ne=[["path",{d:"M10 5H3"}],["path",{d:"M12 19H3"}],["path",{d:"M14 3v4"}],["path",{d:"M16 17v4"}],["path",{d:"M21 12h-9"}],["path",{d:"M21 19h-5"}],["path",{d:"M21 5h-7"}],["path",{d:"M8 10v4"}],["path",{d:"M8 12H3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ie=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 2v2"}],["path",{d:"M12 20v2"}],["path",{d:"m4.93 4.93 1.41 1.41"}],["path",{d:"m17.66 17.66 1.41 1.41"}],["path",{d:"M2 12h2"}],["path",{d:"M20 12h2"}],["path",{d:"m6.34 17.66-1.41 1.41"}],["path",{d:"m19.07 4.93-1.41 1.41"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const se=[["line",{x1:"10",x2:"14",y1:"2",y2:"2"}],["line",{x1:"12",x2:"15",y1:"14",y2:"11"}],["circle",{cx:"12",cy:"14",r:"8"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oe=[["path",{d:"M10 14.66v1.626a2 2 0 0 1-.976 1.696A5 5 0 0 0 7 21.978"}],["path",{d:"M14 14.66v1.626a2 2 0 0 0 .976 1.696A5 5 0 0 1 17 21.978"}],["path",{d:"M18 9h1.5a1 1 0 0 0 0-5H18"}],["path",{d:"M4 22h16"}],["path",{d:"M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z"}],["path",{d:"M6 9H4.5a1 1 0 0 1 0-5H6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const re=[["path",{d:"m2 8 2 2-2 2 2 2-2 2"}],["path",{d:"m22 8-2 2 2 2-2 2 2 2"}],["rect",{width:"8",height:"14",x:"8",y:"5",rx:"1"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ce=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["path",{d:"M16 9a5 5 0 0 1 0 6"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const le=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["line",{x1:"22",x2:"16",y1:"9",y2:"15"}],["line",{x1:"16",x2:"22",y1:"9",y2:"15"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const de=({icons:t={},nameAttr:e="data-lucide",attrs:a={},root:i=document}={})=>{if(!Object.values(t).length)throw new Error(`Please provide an icons object.
If you want to use all the icons you can import it like:
 \`import { createIcons, icons } from 'lucide';
lucide.createIcons({icons});\``);if(typeof i>"u")throw new Error("`createIcons()` only works in a browser environment.");const o=i.querySelectorAll(`[${e}]`);if(Array.from(o).forEach(u=>nt(u,{nameAttr:e,icons:t,attrs:a})),e==="data-lucide"){const u=i.querySelectorAll("[icon-name]");u.length>0&&(console.warn("[Lucide] Some icons were found with the now deprecated icon-name attribute. These will still be replaced for backwards compatibility, but will no longer be supported in v1.0 and you should switch to data-lucide"),Array.from(u).forEach(m=>nt(m,{nameAttr:"icon-name",icons:t,attrs:a})))}};class he{start;frames=0;reset(){this.start=void 0,this.frames=0}sample(e){if(this.start===void 0){this.start=e;return}this.frames++;const a=e-this.start;if(a<500)return;const i=Math.round(this.frames*1e3/a);return this.start=e,this.frames=0,i}}function ue(t,e){const a=t.getContext("2d");if(!a)return;const{z:i,a:o}=e,u=E(i)+o,m=2.1,d=f=>80+(f-u)*m,l=f=>114+(i-f)*m,h=Math.max(0,i-24),M=Math.min(z,i+57);a.setTransform(t.width/160,0,0,t.height/160,0,0),a.clearRect(0,0,160,160),a.lineCap="round",a.lineJoin="round";const b=(f,x)=>{a.lineWidth=x,a.strokeStyle=f,a.stroke()};for(const f of xt)if(!(f.z<h||f.z>M)){a.beginPath();for(let x=-10;x<=10;x+=.5){const g=f.x+x;a.lineTo(d(g),l(yt(f,g).center))}b("#62cfea",f.width*m*2)}const j=(f,x)=>{a.beginPath();for(let g=f;g<x;g+=.65)a.lineTo(d(E(g)),l(g));a.lineTo(d(E(x)),l(x))};j(h,M),b("#071510c9",9),b("#fffdf2",5),j(h,i),b("#ff753e",5);for(const f of rt)!f||f<h||f>M||(a.beginPath(),a.arc(d(E(f)),l(f),5,0,Math.PI*2),a.fillStyle="#102119",a.fill(),b(f<i?"#ff753e":"#fffdf2",2.5));if(M===z){const f=d(E(z)),x=l(z);for(let g=0;g<10;g++)a.fillStyle=g%2?"#fffdf2":"#122219",a.fillRect(f-12.5+g%5*5,x-5+Math.floor(g/5)*5,5,5)}a.save(),a.translate(80,114),a.rotate(bt(i)+e.yawError+e.rearSlip),a.beginPath(),a.moveTo(0,-13),a.lineTo(9,10),a.lineTo(0,6),a.lineTo(-9,10),a.closePath(),b("#0e201b",6),b("#fffdf2",3),a.fillStyle="#ff6029",a.fill(),a.restore()}class fe{ctx;master;wind;tire;chain;rub;rain;spray;brook;mud;lastClick=0;lastPlank=0;lastKick=0;volume=.65;init(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}const e=this.ctx=new AudioContext;this.master=e.createGain(),this.master.connect(e.destination),this.master.gain.value=this.volume;const a=e.createBuffer(1,e.sampleRate*3,e.sampleRate),i=a.getChannelData(0);for(let u=0;u<i.length;u++)i[u]=Math.random()*2-1;const o=(u,m)=>{const d=e.createBufferSource(),l=e.createBiquadFilter(),h=e.createGain();return d.buffer=a,d.loop=!0,l.type="bandpass",l.frequency.value=u,l.Q.value=m,h.gain.value=0,d.connect(l).connect(h).connect(this.master),d.start(),h};this.wind=o(265,.54),this.tire=o(960,.69),this.chain=o(4900,1.1),this.rub=o(1540,6),this.rain=o(2350,.42),this.spray=o(3930,.78),this.brook=o(1060,.76),this.mud=o(416,.87)}tone(e,a,i,o=e*.6,u=0){const m=this.ctx;if(!m)return;const d=m.currentTime+u,l=m.createOscillator(),h=m.createGain();l.frequency.setValueAtTime(e,d),l.frequency.exponentialRampToValueAtTime(o,d+a),h.gain.setValueAtTime(1e-4,d),h.gain.linearRampToValueAtTime(i,d+.003),h.gain.exponentialRampToValueAtTime(1e-4,d+a),l.connect(h).connect(this.master),l.start(d),l.stop(d+a)}mix(e,a,i){const o=this.ctx;if(!o)return;const u=o.currentTime,m=a&&!e.cooldown?e.v/16:0,d=ct(e.z),l=e.air>0?0:m,h=(j,f)=>j.gain.setTargetAtTime(f,u,.055);h(this.master,this.volume),h(this.wind,e.impact?.age?.065+.37*Math.exp(-e.impact.age*2.1):.023+(e.air>0?.89:.58)*m*m),h(this.tire,l*(d?.043:lt(e.z)?.3:.17)),h(this.chain,l*.042),h(this.rub,l*(i*.12+e.carve*.18+Math.min(.4,e.slide*.12+e.slipStrength*.19))),h(this.rain,e.raining&&a?.084:0);const M=e.streams.active,b=M?Math.abs(M.ford.z-e.z):100;h(this.brook,a&&M?(.084+.1*Math.abs(M.current))/(1+(b/4)**2):0),h(this.spray,l*e.water*(.34+.15*e.landingForce)),h(this.mud,l*e.mud*(.17+.11*e.slide)),l&&e.roll-this.lastClick>.85&&(this.tone(1950,.014,.026,460),this.lastClick=e.roll),d&&l&&Math.floor(e.z/.216)!==this.lastPlank&&(this.tone(143,.068,.115,64),this.lastPlank=Math.floor(e.z/.216)),e.kick>this.lastKick+.008&&this.tone(117,.25,.13+.34*e.landingForce,38),e.roll<this.lastClick&&(this.lastClick=0),this.lastKick=e.kick}}const c=t=>document.querySelector(t),L=()=>de({icons:{Play:Yt,Pause:_t,Route:te,MountainSnow:Qt,Signal:ae,ChevronsRight:Ft,Trophy:oe,Keyboard:Gt,Gamepad2:Ot,Timer:se,Volume2:ce,VolumeX:le,Maximize:Xt,Minimize:Ut,Settings:ee,RotateCcw:Zt,Home:Jt,ArrowLeft:Pt,ChevronLeft:It,ChevronRight:Kt,Monitor:Wt,Gauge:Dt,Map:$t,SlidersHorizontal:ne,Vibrate:re,Camera:jt,Sun:ie,CloudRain:Bt}}),A=t=>'<i data-lucide="'+t+'"></i>',pt="understory:v1",s={quality:1,fps:!1,minimap:!1,volume:6,sensitivity:5,assist:5,rumble:7,shake:6,weather:0,rainBest:0,best:0,muted:!1};try{Object.assign(s,JSON.parse(localStorage.getItem(pt)||"{}"))}catch{}s.quality=dt(s.quality);function I(){try{localStorage.setItem(pt,JSON.stringify(s))}catch{}}const T=t=>{const e=Math.round(t*1e3);return String(Math.floor(e/6e4)).padStart(2,"0")+":"+String(Math.floor(e/1e3)%60).padStart(2,"0")+"."+String(e%1e3).padStart(3,"0")};let k=0,J=0;const p=new fe,q=new Tt,gt=new he,me=c("#fps"),wt=c("#fps b"),vt=c("#minimap");let $=-1/0;const X=["晴天","雨天"];function Mt(){k=0,n.reset(),q.reset(),n.raining=s.weather===1;const t=n.raining?s.rainBest:s.best;c("#best").textContent=t?T(t):"--:--.---",c("#conditions").innerHTML=A(n.raining?"cloud-rain":"sun")+"<small>"+X[Number(n.raining)]+"</small>",L()}const U=[["weather","天气","sun"],["quality","画质","monitor"],["fps","帧数显示","gauge"],["minimap","小地图","map"],["volume","音量","volume-2"],["assist","转向辅助","route"],["sensitivity","摇杆灵敏度","sliders-horizontal"],["rumble","手柄震动","vibrate"],["shake","镜头晃动","camera"],["back","返回","arrow-left"]],pe=[["resume","继续骑行","play"],["start","重新开始","rotate-ccw"],["options","设置","settings"],["home","返回起点","home"]],ge=[["start","再次挑战","rotate-ccw"],["home","返回起点","home"]],W=["start","sound","options","full"],we={tree:"撞到树干",rock:"撞到岩石",edge:"冲出林道",bridge:"冲出木桥",reset:"检查点复位",landing:"落地失衡"};let Q=0,r="loading",N="home",_="race",v=0,C=3,K=0,F=0,it=0,st=0,n,S,y=null;function R(t,e=1.25){c("#notice").textContent=t,K=e}function Y(){p.volume=s.muted?0:s.volume/10,c("#sound").innerHTML=A(p.volume?"volume-2":"volume-x"),c("#sound").title=p.volume?"静音":"开启声音",c("#sound").setAttribute("aria-label",c("#sound").title)}function ve(t){t||(O(),q.reset(),R("手柄已断开",2)),document.body.classList.toggle("pad",!!t),c("#device").innerHTML=t?A("gamepad-2")+" Xbox":A("keyboard")+" 键盘",c(".startIcon").innerHTML=t?"A":A("play"),L()}const Me=Et(ve,t=>{r!=="loading"&&D(t)});function B(){return r==="options"?U:r==="paused"?pe:ge}function P(t){const e=r==="home"?W.length:B().length;if(v=(t+e)%e,document.querySelectorAll(".chosen").forEach(a=>a.classList.remove("chosen")),r==="home")v>0&&document.querySelector('[data-action="'+W[v]+'"]')?.classList.add("chosen");else{const a=c("#actions").children[v];a?.classList.add("chosen"),r==="options"&&a?.scrollIntoView({block:"nearest"})}}function Z(){const t=r==="options",e=r==="finished";c("#heading").textContent=t?"设置":e?"完成速降":"已暂停",c("#kicker").textContent=t?"骑行偏好":e?X[Number(n.raining)]+" · 900 m":ht(n.z)+" · "+T(n.time),c("#result").hidden=!e,c("#actions").innerHTML=B().map(([a,i,o],u)=>{let m="",d="";if(a==="fps"||a==="minimap")d=' role="switch" aria-checked="'+s[a]+'"',m='<span aria-hidden="true">'+(s[a]?"开启":"关闭")+"</span>";else if(t&&a!=="back"){const l=a==="weather"?X[s.weather]:a==="quality"?Lt[s.quality]:String(Number(s[a])*10)+"%";m='<span><i data-inc="-1" title="降低">'+A("chevron-left")+"</i>"+l+'<i data-inc="1" title="提高">'+A("chevron-right")+"</i></span>"}return'<button class="line"'+d+' data-index="'+u+'" data-action="'+a+'">'+A(a==="weather"&&s.weather===1?"cloud-rain":o)+(a==="weather"&&N==="paused"?"下局天气":i)+m+"</button>"}).join(""),P(v),L()}function w(t){r=t,document.body.dataset.mode=t,(t==="race"||t==="count")&&(me.hidden=!s.fps,vt.hidden=!s.minimap,gt.reset(),wt.textContent="--",$=-1/0),v=0,F=0,R("",0),c("#count").textContent="",c("#menu").hidden=!["paused","options","finished"].includes(t),c("#menu").hidden?t==="home"&&(Mt(),P(0)):Z(),t==="count"&&(c("#count").textContent=String(Math.ceil(C)))}function O(){(r==="race"||r==="count")&&(n.cancelJump(),_=r,w("paused"))}function xe(){document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>R("浏览器未允许全屏"))}document.addEventListener("fullscreenchange",()=>{c("#full").innerHTML=A(document.fullscreenElement?"minimize":"maximize"),c("#full").title=document.fullscreenElement?"退出全屏":"全屏",L()});function D(t,e=1){if(r==="loading"||document.hidden)return;if(p.init(),r==="runout"){["enter","accept","jump","pause","back"].includes(t)&&w("finished");return}if(t==="pause"||t==="back"){r==="paused"?w(_):r==="options"?w(N):r==="finished"?w("home"):O();return}if(r==="race"||r==="count"){r==="race"&&(t==="jump"||t==="accept")&&n.jump(),r==="race"&&t==="releaseJump"&&!V.has("Space")&&n.releaseJump(),r==="race"&&t==="reset"&&n.crash("reset");return}const a=t==="left"||t==="right";if(["up","down","left","right"].includes(t))if(e=t==="up"||t==="left"?-1:1,r==="options"&&v<U.length-1&&(t==="left"||t==="right"))t=B()[v][0];else{P(v+e);return}if(t==="enter"||t==="accept"){D(r==="home"?W[v]:B()[v][0]);return}if(t==="options")N=r,w("options");else if(t==="start")Q=0,Mt(),C=3,w("count"),p.tone(500,.14,.16,500);else if(t==="resume")w(_);else if(t==="home")w("home");else if(t==="full")xe();else if(t==="sound")s.muted=!s.muted,s.volume||(s.volume=6,s.muted=!1),Y(),L(),I();else if(r==="options"&&U.some(([i])=>i===t)){if(t==="fps"||t==="minimap"){s[t]=a?e>0:!s[t],I(),Z();return}const i=t;i==="weather"?(s.weather=1-s.weather,N==="home"&&(n.raining=s.weather===1)):s[i]=ut(s[i]+e,0,i==="quality"?S.hdr?3:2:10),i==="assist"&&(n.assist=s.assist/10),i==="quality"&&S.resize(s.quality),i==="volume"&&(s.muted=!1,Y(),p.tone(490,.14,.1)),i==="rumble"&&H(y,s.rumble/10,95),I(),Z()}}function ye(){const t=n.time,e=n.raining?"rainBest":"best",a=s[e],i=!a||t<a;i&&(s[e]=t,I());const o=a?" · "+(t<a?"−":"+")+Math.abs(t-a).toFixed(3)+" s":"";c("#result").innerHTML="<strong>"+T(t)+"</strong><p>"+(i?"个人新纪录":"个人最佳 "+T(a))+o+"</p><div>最高速度<b>"+(n.peak*3.6).toFixed(1)+" km/h</b></div><div>复位罚时<b>+"+n.penalty+" s</b></div>",p.tone(690,.25,.14,690),p.tone(1040,.54,.13,1040,.15),w("runout")}const G={Enter:"enter",Escape:"pause",KeyR:"reset",Space:"jump",ArrowUp:"up",ArrowDown:"down",ArrowLeft:"left",ArrowRight:"right",KeyW:"up",KeyS:"down",KeyA:"left",KeyD:"right"};window.addEventListener("keydown",t=>{t.ctrlKey||t.altKey||t.metaKey||(V.add(t.code),(G[t.code]||t.code==="Space")&&t.preventDefault(),!t.repeat&&G[t.code]&&D(G[t.code]))});window.addEventListener("keyup",t=>{V.delete(t.code),t.code==="Space"&&r==="race"&&!y?.buttons[0]?.pressed&&n.releaseJump()});window.addEventListener("blur",()=>{V.clear(),O(),p.ctx?.suspend()});window.addEventListener("focus",()=>{p.ctx?.resume()});document.addEventListener("visibilitychange",()=>{document.hidden&&(V.clear(),O())});document.addEventListener("pointermove",t=>{const e=t.target.closest("[data-index]");e?.dataset.index&&Number(e.dataset.index)!==v&&P(Number(e.dataset.index))});document.addEventListener("click",t=>{const e=t.target,a=e.closest("[data-action]");a&&(a.dataset.index&&P(Number(a.dataset.index)),D(a.dataset.action,Number(e.closest("[data-inc]")?.dataset.inc??1)),a.blur())});function ot(){c("#charge").hidden=!n.charging,c("#charge b").style.transform="scaleX("+n.charge+")",c("#clock").textContent=T(n.time),c("#penalty").textContent=n.penalty?"+"+n.penalty+" s":"",c("#speed").textContent=String(Math.round(n.v*3.6)),c("#place").textContent=ht(n.z),c("#distance").textContent=Math.floor(n.z)+" / 900 m",c("#bar b").style.width=n.z/z*100+"%"}function tt(t){if(!S.canDraw()){requestAnimationFrame(tt);return}const e=ut((t-it)*.001,0,.25);it=t,y=Me();const a=r==="count"||r==="race";if((a||r==="home"||r==="options"&&N==="home")&&(J+=e),a&&s.fps){const o=gt.sample(t);o!==void 0&&(wt.textContent=String(o))}const i={...zt(y,s.sensitivity*.1),balance:Ct(y)};if(K>0&&(K-=e,K<=0&&(c("#notice").textContent="")),r==="count"){const o=Math.ceil(C);C-=e,C<=0?(w("race"),p.tone(900,.32,.21,900)):Math.ceil(C)!==o&&(c("#count").textContent=String(Math.ceil(C)),p.tone(500,.14,.16,500)),ot()}else if(r==="race"){const o=n.gate,u=n.air;for(F+=e;F>=et&&!n.finished;)n.tick(i),F-=et;n.cooldown?q.reset():q.update(y,e),n.penalty>Q?(Q=n.penalty,R(we[n.cause]+"  +3 s",1.14),p.tone(142,.37,.5,31),H(y,s.rumble/10,230)):!n.cooldown&&n.gate>o&&R("检查点  "+String(n.gate).padStart(2,"0")+"  ·  "+T(n.time),1),!n.cooldown&&u===0&&n.air>0?(p.tone(72,.135,.11,172),H(y,s.rumble*.025,58)):!n.cooldown&&u>0&&!n.air?H(y,s.rumble*(.022+.073*n.landingForce),145):!n.cooldown&&t-st>115&&!n.air&&n.v>4&&(lt(n.z)||ct(n.z)||n.slide>.3||n.carve>.25||n.water>.22)&&(st=t,H(y,s.rumble*(.026+.024*n.carve+.033*n.water+.085*n.slipStrength),67)),ot(),n.finished&&ye()}else r==="runout"&&!document.hidden&&(J+=e*.3,k=Math.min(at,k+e),k>=at&&w("finished"));document.body.classList.toggle("wreck",!!n.impact||n.cause!=="reset"&&n.cooldown>.18),(r==="race"||r==="count")&&s.minimap&&t-$>=1e3/30&&(ue(vt,n),$=t),p.mix(n,r==="race"||r==="count",n.brakePressure),S.draw(n,J,s.shake/6,n.brakePressure,q,k),requestAnimationFrame(tt)}async function be(){Y(),L();const[t]=await Promise.all([At(c("#trail")),Ht.init()]);S=t,n=new St,n.assist=s.assist/10,s.quality=dt(s.quality,S.hdr),S.resize(s.quality);for(const e of rt.slice(1))c("#bar").insertAdjacentHTML("beforeend",'<em style="left:'+e/z*100+'%"></em>');addEventListener("resize",()=>S.resize(s.quality)),w("home"),tt(performance.now())}be().catch(t=>{console.error(t),document.body.dataset.mode="loading",c("#status").textContent="载入失败，请使用开启硬件加速的 Chrome 或 Edge 重试。"});
