import{x as E,f as wt,b as Mt,g as st,l as z,h as xt,o as ot,d as rt,k as V,m as yt,R as bt,r as At,e as St,s as Z,L as Ct,v as H,i as tt,j as ct,n as zt,c as lt}from"./view-CM24ZCX4.js";import{x as Lt}from"./physics-CBR0zTtM.js";import"./engine-8vOxlI_K.js";/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dt={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ht=([t,e,n])=>{const i=document.createElementNS("http://www.w3.org/2000/svg",t);return Object.keys(e).forEach(c=>{i.setAttribute(c,String(e[c]))}),n?.length&&n.forEach(c=>{const p=ht(c);i.appendChild(p)}),i},Tt=(t,e={})=>{const i={...dt,...e};return ht(["svg",i,t])};/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Et=t=>Array.from(t.attributes).reduce((e,n)=>(e[n.name]=n.value,e),{}),Ht=t=>typeof t=="string"?t:!t||!t.class?"":t.class&&typeof t.class=="string"?t.class.split(" "):t.class&&Array.isArray(t.class)?t.class:"",kt=t=>t.flatMap(Ht).map(n=>n.trim()).filter(Boolean).filter((n,i,c)=>c.indexOf(n)===i).join(" "),Nt=t=>t.replace(/(\w)(\w*)(_|-|\s*)/g,(e,n,i)=>n.toUpperCase()+i.toLowerCase()),et=(t,{nameAttr:e,icons:n,attrs:i})=>{const c=t.getAttribute(e);if(c==null)return;const p=Nt(c),f=n[p];if(!f)return console.warn(`${t.outerHTML} icon name was not found in the provided icons object.`);const d=Et(t),l={...dt,"data-lucide":c,...i,...d},h=kt(["lucide",`lucide-${c}`,d,i]);h&&Object.assign(l,{class:h});const M=Tt(f,l);return t.parentNode?.replaceChild(M,t)};/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qt=[["path",{d:"m12 19-7-7 7-7"}],["path",{d:"M19 12H5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rt=[["path",{d:"M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z"}],["circle",{cx:"12",cy:"13",r:"3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vt=[["path",{d:"m15 18-6-6 6-6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Pt=[["path",{d:"m9 18 6-6-6-6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jt=[["path",{d:"m6 17 5-5-5-5"}],["path",{d:"m13 17 5-5-5-5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const It=[["path",{d:"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"}],["path",{d:"M16 14v6"}],["path",{d:"M8 14v6"}],["path",{d:"M12 16v6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kt=[["line",{x1:"6",x2:"10",y1:"11",y2:"11"}],["line",{x1:"8",x2:"8",y1:"9",y2:"13"}],["line",{x1:"15",x2:"15.01",y1:"12",y2:"12"}],["line",{x1:"18",x2:"18.01",y1:"10",y2:"10"}],["path",{d:"M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bt=[["path",{d:"m12 14 4-4"}],["path",{d:"M3.34 19a10 10 0 1 1 17.32 0"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ft=[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ot=[["path",{d:"M10 8h.01"}],["path",{d:"M12 12h.01"}],["path",{d:"M14 8h.01"}],["path",{d:"M16 12h.01"}],["path",{d:"M18 8h.01"}],["path",{d:"M6 8h.01"}],["path",{d:"M7 16h10"}],["path",{d:"M8 12h.01"}],["rect",{width:"20",height:"16",x:"2",y:"4",rx:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jt=[["path",{d:"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"}],["path",{d:"M15 5.764v15"}],["path",{d:"M9 3.236v15"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Dt=[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gt=[["path",{d:"M8 3v3a2 2 0 0 1-2 2H3"}],["path",{d:"M21 8h-3a2 2 0 0 1-2-2V3"}],["path",{d:"M3 16h3a2 2 0 0 1 2 2v3"}],["path",{d:"M16 21v-3a2 2 0 0 1 2-2h3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $t=[["rect",{width:"20",height:"14",x:"2",y:"3",rx:"2"}],["line",{x1:"8",x2:"16",y1:"21",y2:"21"}],["line",{x1:"12",x2:"12",y1:"17",y2:"21"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xt=[["path",{d:"m8 3 4 8 5-5 5 15H2L8 3z"}],["path",{d:"M4.14 15.08c2.62-1.57 5.24-1.43 7.86.42 2.74 1.94 5.49 2 8.23.19"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ut=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wt=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qt=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _t=[["circle",{cx:"6",cy:"19",r:"3"}],["path",{d:"M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15"}],["circle",{cx:"18",cy:"5",r:"3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yt=[["path",{d:"M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915"}],["circle",{cx:"12",cy:"12",r:"3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zt=[["path",{d:"M2 20h.01"}],["path",{d:"M7 20v-4"}],["path",{d:"M12 20v-8"}],["path",{d:"M17 20V8"}],["path",{d:"M22 4v16"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const te=[["path",{d:"M10 5H3"}],["path",{d:"M12 19H3"}],["path",{d:"M14 3v4"}],["path",{d:"M16 17v4"}],["path",{d:"M21 12h-9"}],["path",{d:"M21 19h-5"}],["path",{d:"M21 5h-7"}],["path",{d:"M8 10v4"}],["path",{d:"M8 12H3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ee=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 2v2"}],["path",{d:"M12 20v2"}],["path",{d:"m4.93 4.93 1.41 1.41"}],["path",{d:"m17.66 17.66 1.41 1.41"}],["path",{d:"M2 12h2"}],["path",{d:"M20 12h2"}],["path",{d:"m6.34 17.66-1.41 1.41"}],["path",{d:"m19.07 4.93-1.41 1.41"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ne=[["line",{x1:"10",x2:"14",y1:"2",y2:"2"}],["line",{x1:"12",x2:"15",y1:"14",y2:"11"}],["circle",{cx:"12",cy:"14",r:"8"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ae=[["path",{d:"M10 14.66v1.626a2 2 0 0 1-.976 1.696A5 5 0 0 0 7 21.978"}],["path",{d:"M14 14.66v1.626a2 2 0 0 0 .976 1.696A5 5 0 0 1 17 21.978"}],["path",{d:"M18 9h1.5a1 1 0 0 0 0-5H18"}],["path",{d:"M4 22h16"}],["path",{d:"M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z"}],["path",{d:"M6 9H4.5a1 1 0 0 1 0-5H6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ie=[["path",{d:"m2 8 2 2-2 2 2 2-2 2"}],["path",{d:"m22 8-2 2 2 2-2 2 2 2"}],["rect",{width:"8",height:"14",x:"8",y:"5",rx:"1"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const se=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["path",{d:"M16 9a5 5 0 0 1 0 6"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oe=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["line",{x1:"22",x2:"16",y1:"9",y2:"15"}],["line",{x1:"16",x2:"22",y1:"9",y2:"15"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const re=({icons:t={},nameAttr:e="data-lucide",attrs:n={},root:i=document}={})=>{if(!Object.values(t).length)throw new Error(`Please provide an icons object.
If you want to use all the icons you can import it like:
 \`import { createIcons, icons } from 'lucide';
lucide.createIcons({icons});\``);if(typeof i>"u")throw new Error("`createIcons()` only works in a browser environment.");const c=i.querySelectorAll(`[${e}]`);if(Array.from(c).forEach(p=>et(p,{nameAttr:e,icons:t,attrs:n})),e==="data-lucide"){const p=i.querySelectorAll("[icon-name]");p.length>0&&(console.warn("[Lucide] Some icons were found with the now deprecated icon-name attribute. These will still be replaced for backwards compatibility, but will no longer be supported in v1.0 and you should switch to data-lucide"),Array.from(p).forEach(f=>et(f,{nameAttr:"icon-name",icons:t,attrs:n})))}};class ce{start;frames=0;reset(){this.start=void 0,this.frames=0}sample(e){if(this.start===void 0){this.start=e;return}this.frames++;const n=e-this.start;if(n<500)return;const i=Math.round(this.frames*1e3/n);return this.start=e,this.frames=0,i}}function le(t,e){const n=t.getContext("2d");if(!n)return;const{z:i,a:c}=e,p=E(i)+c,f=2.1,d=u=>80+(u-p)*f,l=u=>114+(i-u)*f,h=Math.max(0,i-24),M=Math.min(z,i+57);n.setTransform(t.width/160,0,0,t.height/160,0,0),n.clearRect(0,0,160,160),n.lineCap="round",n.lineJoin="round";const b=(u,x)=>{n.lineWidth=x,n.strokeStyle=u,n.stroke()};for(const u of wt)if(!(u.z<h||u.z>M)){n.beginPath();for(let x=-10;x<=10;x+=.5){const g=u.x+x;n.lineTo(d(g),l(Mt(u,g).center))}b("#62cfea",u.width*f*2)}const j=(u,x)=>{n.beginPath();for(let g=u;g<x;g+=.65)n.lineTo(d(E(g)),l(g));n.lineTo(d(E(x)),l(x))};j(h,M),b("#071510c9",9),b("#fffdf2",5),j(h,i),b("#ff753e",5);for(const u of st)!u||u<h||u>M||(n.beginPath(),n.arc(d(E(u)),l(u),5,0,Math.PI*2),n.fillStyle="#102119",n.fill(),b(u<i?"#ff753e":"#fffdf2",2.5));if(M===z){const u=d(E(z)),x=l(z);for(let g=0;g<10;g++)n.fillStyle=g%2?"#fffdf2":"#122219",n.fillRect(u-12.5+g%5*5,x-5+Math.floor(g/5)*5,5,5)}n.save(),n.translate(80,114),n.rotate(xt(i)+e.yawError+e.rearSlip),n.beginPath(),n.moveTo(0,-13),n.lineTo(9,10),n.lineTo(0,6),n.lineTo(-9,10),n.closePath(),b("#0e201b",6),b("#fffdf2",3),n.fillStyle="#ff6029",n.fill(),n.restore()}class de{ctx;master;wind;tire;chain;rub;rain;spray;brook;mud;lastClick=0;lastPlank=0;lastKick=0;volume=.65;init(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}const e=this.ctx=new AudioContext;this.master=e.createGain(),this.master.connect(e.destination),this.master.gain.value=this.volume;const n=e.createBuffer(1,e.sampleRate*3,e.sampleRate),i=n.getChannelData(0);for(let p=0;p<i.length;p++)i[p]=Math.random()*2-1;const c=(p,f)=>{const d=e.createBufferSource(),l=e.createBiquadFilter(),h=e.createGain();return d.buffer=n,d.loop=!0,l.type="bandpass",l.frequency.value=p,l.Q.value=f,h.gain.value=0,d.connect(l).connect(h).connect(this.master),d.start(),h};this.wind=c(265,.54),this.tire=c(960,.69),this.chain=c(4900,1.1),this.rub=c(1540,6),this.rain=c(2350,.42),this.spray=c(3930,.78),this.brook=c(1060,.76),this.mud=c(416,.87)}tone(e,n,i,c=e*.6,p=0){const f=this.ctx;if(!f)return;const d=f.currentTime+p,l=f.createOscillator(),h=f.createGain();l.frequency.setValueAtTime(e,d),l.frequency.exponentialRampToValueAtTime(c,d+n),h.gain.setValueAtTime(1e-4,d),h.gain.linearRampToValueAtTime(i,d+.003),h.gain.exponentialRampToValueAtTime(1e-4,d+n),l.connect(h).connect(this.master),l.start(d),l.stop(d+n)}mix(e,n,i){const c=this.ctx;if(!c)return;const p=c.currentTime,f=n&&!e.cooldown?e.v/16:0,d=ot(e.z),l=e.air>0?0:f,h=(j,u)=>j.gain.setTargetAtTime(u,p,.055);h(this.master,this.volume),h(this.wind,e.impact?.age?.065+.37*Math.exp(-e.impact.age*2.1):.023+(e.air>0?.89:.58)*f*f),h(this.tire,l*(d?.043:rt(e.z)?.3:.17)),h(this.chain,l*.042),h(this.rub,l*(i*.12+e.carve*.18+Math.min(.4,e.slide*.12+e.slipStrength*.19))),h(this.rain,e.raining&&n?.084:0);const M=e.streams.active,b=M?Math.abs(M.ford.z-e.z):100;h(this.brook,n&&M?(.084+.1*Math.abs(M.current))/(1+(b/4)**2):0),h(this.spray,l*e.water*(.34+.15*e.landingForce)),h(this.mud,l*e.mud*(.17+.11*e.slide)),l&&e.roll-this.lastClick>.85&&(this.tone(1950,.014,.026,460),this.lastClick=e.roll),d&&l&&Math.floor(e.z/.216)!==this.lastPlank&&(this.tone(143,.068,.115,64),this.lastPlank=Math.floor(e.z/.216)),e.kick>this.lastKick+.008&&this.tone(117,.25,.13+.34*e.landingForce,38),e.roll<this.lastClick&&(this.lastClick=0),this.lastKick=e.kick}}const r=t=>document.querySelector(t),T=()=>re({icons:{Play:Wt,Pause:Ut,Route:_t,MountainSnow:Xt,Signal:Zt,ChevronsRight:jt,Trophy:ae,Keyboard:Ot,Gamepad2:Kt,Timer:ne,Volume2:se,VolumeX:oe,Maximize:Dt,Minimize:Gt,Settings:Yt,RotateCcw:Qt,Home:Ft,ArrowLeft:qt,ChevronLeft:Vt,ChevronRight:Pt,Monitor:$t,Gauge:Bt,Map:Jt,SlidersHorizontal:te,Vibrate:ie,Camera:Rt,Sun:ee,CloudRain:It}}),A=t=>'<i data-lucide="'+t+'"></i>',ut="understory:v1",s={quality:1,fps:!1,minimap:!1,volume:6,sensitivity:5,assist:5,rumble:7,shake:6,weather:0,rainBest:0,best:0,muted:!1};try{Object.assign(s,JSON.parse(localStorage.getItem(ut)||"{}"))}catch{}function I(){try{localStorage.setItem(ut,JSON.stringify(s))}catch{}}const L=t=>{const e=Math.round(t*1e3);return String(Math.floor(e/6e4)).padStart(2,"0")+":"+String(Math.floor(e/1e3)%60).padStart(2,"0")+"."+String(e%1e3).padStart(3,"0")};let C=0;const m=new de,k=new Ct,ft=new ce,he=r("#fps"),pt=r("#fps b"),mt=r("#minimap");let G=-1/0;const $=["晴天","雨天"];function gt(){C=0,a.reset(),k.reset(),a.raining=s.weather===1;const t=a.raining?s.rainBest:s.best;r("#best").textContent=t?L(t):"--:--.---",r("#conditions").innerHTML=A(a.raining?"cloud-rain":"sun")+"<small>"+$[Number(a.raining)]+"</small>",T()}const X=[["weather","天气","sun"],["quality","画质","monitor"],["fps","帧数显示","gauge"],["minimap","小地图","map"],["volume","音量","volume-2"],["assist","转向辅助","route"],["sensitivity","摇杆灵敏度","sliders-horizontal"],["rumble","手柄震动","vibrate"],["shake","镜头晃动","camera"],["back","返回","arrow-left"]],ue=[["resume","继续骑行","play"],["start","重新开始","rotate-ccw"],["options","设置","settings"],["home","返回起点","home"]],fe=[["start","再次挑战","rotate-ccw"],["home","返回起点","home"]],U=["start","sound","options","full"],pe={tree:"撞到树干",rock:"撞到岩石",edge:"冲出林道",bridge:"冲出木桥",reset:"检查点复位",landing:"落地失衡"};let W=0,o="loading",N="home",Q="race",w=0,S=3,K=0,B=0,nt=0,at=0,a,q,y=null;function R(t,e=1.25){r("#notice").textContent=t,K=e}function _(){m.volume=s.muted?0:s.volume/10,r("#sound").innerHTML=A(m.volume?"volume-2":"volume-x"),r("#sound").title=m.volume?"静音":"开启声音",r("#sound").setAttribute("aria-label",r("#sound").title)}function me(t){t||(O(),k.reset(),R("手柄已断开",2)),document.body.classList.toggle("pad",!!t),r("#device").innerHTML=t?A("gamepad-2")+" Xbox":A("keyboard")+" 键盘",r(".startIcon").innerHTML=t?"A":A("play"),T()}const ge=zt(me,t=>{o!=="loading"&&J(t)});function F(){return o==="options"?X:o==="paused"?ue:fe}function P(t){const e=o==="home"?U.length:F().length;if(w=(t+e)%e,document.querySelectorAll(".chosen").forEach(n=>n.classList.remove("chosen")),o==="home")w>0&&document.querySelector('[data-action="'+U[w]+'"]')?.classList.add("chosen");else{const n=r("#actions").children[w];n?.classList.add("chosen"),o==="options"&&n?.scrollIntoView({block:"nearest"})}}function Y(){const t=o==="options",e=o==="finished";r("#heading").textContent=t?"设置":e?"完成速降":"已暂停",r("#kicker").textContent=t?"骑行偏好":e?$[Number(a.raining)]+" · 900 m":ct(a.z)+" · "+L(a.time),r("#result").hidden=!e,r("#actions").innerHTML=F().map(([n,i,c],p)=>{let f="",d="";if(n==="fps"||n==="minimap")d=' role="switch" aria-checked="'+s[n]+'"',f='<span aria-hidden="true">'+(s[n]?"开启":"关闭")+"</span>";else if(t&&n!=="back"){const l=n==="weather"?$[s.weather]:n==="quality"?["流畅","标准","高"][s.quality]:String(Number(s[n])*10)+"%";f='<span><i data-inc="-1" title="降低">'+A("chevron-left")+"</i>"+l+'<i data-inc="1" title="提高">'+A("chevron-right")+"</i></span>"}return'<button class="line"'+d+' data-index="'+p+'" data-action="'+n+'">'+A(n==="weather"&&s.weather===1?"cloud-rain":c)+(n==="weather"&&N==="paused"?"下局天气":i)+f+"</button>"}).join(""),P(w),T()}function v(t){o=t,document.body.dataset.mode=t,(t==="race"||t==="count")&&(he.hidden=!s.fps,mt.hidden=!s.minimap,ft.reset(),pt.textContent="--",G=-1/0),w=0,B=0,R("",0),r("#count").textContent="",r("#menu").hidden=!["paused","options","finished"].includes(t),r("#menu").hidden?t==="home"&&(gt(),P(0)):Y(),t==="count"&&(r("#count").textContent=String(Math.ceil(S)))}function O(){(o==="race"||o==="count")&&(a.cancelJump(),Q=o,v("paused"))}function ve(){document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>R("浏览器未允许全屏"))}document.addEventListener("fullscreenchange",()=>{r("#full").innerHTML=A(document.fullscreenElement?"minimize":"maximize"),r("#full").title=document.fullscreenElement?"退出全屏":"全屏",T()});function J(t,e=1){if(o==="loading"||document.hidden)return;if(m.init(),o==="runout"){["enter","accept","jump","pause","back"].includes(t)&&v("finished");return}if(t==="pause"||t==="back"){o==="paused"?v(Q):o==="options"?v(N):o==="finished"?v("home"):O();return}if(o==="race"||o==="count"){o==="race"&&(t==="jump"||t==="accept")&&a.jump(),o==="race"&&t==="releaseJump"&&!V.has("Space")&&a.releaseJump(),o==="race"&&t==="reset"&&a.crash("reset");return}const n=t==="left"||t==="right";if(["up","down","left","right"].includes(t))if(e=t==="up"||t==="left"?-1:1,o==="options"&&w<X.length-1&&(t==="left"||t==="right"))t=F()[w][0];else{P(w+e);return}if(t==="enter"||t==="accept"){J(o==="home"?U[w]:F()[w][0]);return}if(t==="options")N=o,v("options");else if(t==="start")W=0,gt(),S=3,v("count"),m.tone(500,.14,.16,500);else if(t==="resume")v(Q);else if(t==="home")v("home");else if(t==="full")ve();else if(t==="sound")s.muted=!s.muted,s.volume||(s.volume=6,s.muted=!1),_(),T(),I();else if(o==="options"&&X.some(([i])=>i===t)){if(t==="fps"||t==="minimap"){s[t]=n?e>0:!s[t],I(),Y();return}const i=t;i==="weather"?(s.weather=1-s.weather,N==="home"&&(a.raining=s.weather===1)):s[i]=lt(s[i]+e,0,i==="quality"?2:10),i==="assist"&&(a.assist=s.assist/10),i==="quality"&&q.resize(s.quality),i==="volume"&&(s.muted=!1,_(),m.tone(490,.14,.1)),i==="rumble"&&H(y,s.rumble/10,95),I(),Y()}}function we(){const t=a.time,e=a.raining?"rainBest":"best",n=s[e],i=!n||t<n;i&&(s[e]=t,I());const c=n?" · "+(t<n?"−":"+")+Math.abs(t-n).toFixed(3)+" s":"";r("#result").innerHTML="<strong>"+L(t)+"</strong><p>"+(i?"个人新纪录":"个人最佳 "+L(n))+c+"</p><div>最高速度<b>"+(a.peak*3.6).toFixed(1)+" km/h</b></div><div>复位罚时<b>+"+a.penalty+" s</b></div>",m.tone(690,.25,.14,690),m.tone(1040,.54,.13,1040,.15),v("runout")}const D={Enter:"enter",Escape:"pause",KeyR:"reset",Space:"jump",ArrowUp:"up",ArrowDown:"down",ArrowLeft:"left",ArrowRight:"right",KeyW:"up",KeyS:"down",KeyA:"left",KeyD:"right"};window.addEventListener("keydown",t=>{t.ctrlKey||t.altKey||t.metaKey||(V.add(t.code),(D[t.code]||t.code==="Space")&&t.preventDefault(),!t.repeat&&D[t.code]&&J(D[t.code]))});window.addEventListener("keyup",t=>{V.delete(t.code),t.code==="Space"&&o==="race"&&!y?.buttons[0]?.pressed&&a.releaseJump()});window.addEventListener("blur",()=>{V.clear(),O(),m.ctx?.suspend()});window.addEventListener("focus",()=>{m.ctx?.resume()});document.addEventListener("visibilitychange",()=>{document.hidden&&(V.clear(),O())});document.addEventListener("pointermove",t=>{const e=t.target.closest("[data-index]");e?.dataset.index&&Number(e.dataset.index)!==w&&P(Number(e.dataset.index))});document.addEventListener("click",t=>{const e=t.target,n=e.closest("[data-action]");n&&(n.dataset.index&&P(Number(n.dataset.index)),J(n.dataset.action,Number(e.closest("[data-inc]")?.dataset.inc??1)),n.blur())});function it(){r("#charge").hidden=!a.charging,r("#charge b").style.transform="scaleX("+a.charge+")",r("#clock").textContent=L(a.time),r("#penalty").textContent=a.penalty?"+"+a.penalty+" s":"",r("#speed").textContent=String(Math.round(a.v*3.6)),r("#place").textContent=ct(a.z),r("#distance").textContent=Math.floor(a.z)+" / 900 m",r("#bar b").style.width=a.z/z*100+"%"}function vt(t){const e=lt((t-nt)*.001,0,.25);if(nt=t,y=ge(),(o==="race"||o==="count")&&s.fps){const i=ft.sample(t);i!==void 0&&(pt.textContent=String(i))}const n={...St(y,s.sensitivity*.1),balance:At(y)};if(K>0&&(K-=e,K<=0&&(r("#notice").textContent="")),o==="count"){const i=Math.ceil(S);S-=e,S<=0?(v("race"),m.tone(900,.32,.21,900)):Math.ceil(S)!==i&&(r("#count").textContent=String(Math.ceil(S)),m.tone(500,.14,.16,500)),it()}else if(o==="race"){const i=a.gate,c=a.air;for(B+=e;B>=Z&&!a.finished;)a.tick(n),B-=Z;a.cooldown?k.reset():k.update(y,e),a.penalty>W?(W=a.penalty,R(pe[a.cause]+"  +3 s",1.14),m.tone(142,.37,.5,31),H(y,s.rumble/10,230)):!a.cooldown&&a.gate>i&&R("检查点  "+String(a.gate).padStart(2,"0")+"  ·  "+L(a.time),1),!a.cooldown&&c===0&&a.air>0?(m.tone(72,.135,.11,172),H(y,s.rumble*.025,58)):!a.cooldown&&c>0&&!a.air?H(y,s.rumble*(.022+.073*a.landingForce),145):!a.cooldown&&t-at>115&&!a.air&&a.v>4&&(rt(a.z)||ot(a.z)||a.slide>.3||a.carve>.25||a.water>.22)&&(at=t,H(y,s.rumble*(.026+.024*a.carve+.033*a.water+.085*a.slipStrength),67)),it(),a.finished&&we()}else o==="runout"&&!document.hidden&&(C=Math.min(tt,C+e),C>=tt&&v("finished"));document.body.classList.toggle("wreck",!!a.impact||a.cause!=="reset"&&a.cooldown>.18),(o==="race"||o==="count")&&s.minimap&&t-G>=1e3/30&&(le(mt,a),G=t),m.mix(a,o==="race",a.brakePressure),q.draw(a,o==="home"||o==="options"&&N==="home"?t*.001:a.elapsed+C*.3,s.shake/6,a.brakePressure,k,C),requestAnimationFrame(vt)}async function Me(){_(),T();const[t]=await Promise.all([yt(r("#trail")),Lt.init()]);q=t,a=new bt,a.assist=s.assist/10,q.resize(s.quality);for(const e of st.slice(1))r("#bar").insertAdjacentHTML("beforeend",'<em style="left:'+e/z*100+'%"></em>');addEventListener("resize",()=>q.resize(s.quality)),v("home"),vt(performance.now())}Me().catch(t=>{console.error(t),document.body.dataset.mode="loading",r("#status").textContent="载入失败，请使用开启硬件加速的 Chrome 或 Edge 重试。"});
