import{a as B,M as n,q as s0,u as jo,w as p,x as j,y as y0,z as A,A as Z,B as To,g as g1,C as Ko,D as _t,E as I0,F as O1,G as K0,H as ct,I as v0,J as p1,K as Qe,N as Je,O as lt,P as Ro,Q as $1,S as _e,T as qt,U as v1,t as I1,V as e1,W as Ct,X as Ao,Y as Go,Z as Fo,_ as ze,$ as No,a0 as go,a1 as $e,a2 as Bo,a3 as Lo,a4 as Eo,a5 as Io,a6 as Vo,a7 as Oo,a8 as Do,a9 as Ho,aa as _o,ab as jt,ac as $o,ad as Wo,ae as Uo,af as Zo,ag as Yo,ah as Xo}from"./view-BXSsEtns.js";import{Z as ft,W as ut,m as b1,q as h1,S as Ke,e as c1,H as dt,_ as Qo,K as et,L as Jo,N as bt,y as zo,$ as e2,a0 as t2,i as Y1,V as j1,j as Tt,F as o2,a1 as n2,D as a2,R as s2,U as i2,G as Kt,B as Rt,c as At,d as fe,g as r2}from"./engine-Bq0tdgZu.js";import"./physics-CBR0zTtM.js";const U1=80,me=48,$t=48,Wt=U1*me*$t,c2=2.5,l2=e=>[B.xAt(e*18+9)-16,B.elevation(e*18+9)-5,e*18-.6],f2=Wt*2*58,u2=new Set([n.Render,n.Ashlar,n.Oak,n.Foundry,n.Zinc,n.Enamel,n.Paint,n.Concrete,n.Granite,n.Tile,n.Steel,n.Plaster,n.Timber,n.Porcelain,n.Rubber,n.Stone,n.Brick,n.Plank,n.Bank]);function d2(e,{data:u},t){if(e<5||e>=63)return;const[c,r,a]=l2(e);for(let s=0;s<u.length;s+=12){if(!u2.has(u[s+11]))continue;const i=(w,M)=>(u[s+w]+.239*u[s+3+w]-M)*c2-.5,o=i(0,c),l=i(1,r),f=i(2,a);if(o<0||l<0||f<0||o>=U1-1||l>=me-1||f>=$t-1)continue;const d=2*((e-5)*Wt+Math.floor(o)+U1*(Math.floor(l)+me*Math.floor(f))),b=o%1,h=l%1,m=f%1,v=w=>t[w]*(1-b)+t[w+2]*b,x=w=>v(w)*(1-h)+v(w+2*U1)*h,k=w=>(x(w)*(1-m)+x(w+2*U1*me)*m)/255,y=1-.358*k(d),S=.129*k(d+1);u[s+6]*=y+S,u[s+7]*=y+.654*S,u[s+8]*=y+.38*S}}const b2=["weathered_brown_planks","rusty_metal_02","corrugated_iron"].flatMap(e=>["diff","nor_gl","arm","disp"].map(u=>e+"_"+u+"_2k.jpg"));function h2(){const e=document.createElement("canvas");e.width=e.height=2048;const u=e.getContext("2d"),t=s0(169),c="#e9dbb9",r="#183c42",a="#9b3625",s="#db9f47",i=(d,b,h,m,v)=>{u.fillStyle=v,u.fillRect(d,b,h,m)},o=(d,b,h,m,v,x,k=!1)=>{u.save(),u.font="bold 100px "+(k?'"KaiTi",':"")+'"Microsoft YaHei",sans-serif',u.textBaseline="middle",u.textAlign="center",u.fillStyle=x,u.translate(b,h),u.scale(m/Math.max(1,u.measureText(d).width),v*.01),u.fillText(d,0,0),u.restore()},l=(d,b,h,m)=>{u.beginPath(),u.arc(d,b,h,0,Math.PI*2),u.fillStyle=m,u.fill()},f=["寄存须知","两江轮渡","候船须知","失物招领","上 船 口","重庆轮渡","朝天门  ③","江北嘴  →","渡 江","夏 日 江 风","雾都留影","放映时间","街道公告","铅印车间","小心台阶","临江路"];for(let d=0;d<16;d++){u.save(),u.translate(d%4*512,Math.floor(d/4)*512),u.beginPath(),u.rect(0,0,512,512),u.clip();const b=[c,r,c,c,r,a,"#144b67",r,a,r,c,"#262321",c,"#772920","#cd992d",r][d],h=b===c||d===14?r:c;if(i(0,0,512,512,b),u.strokeStyle=h,u.lineWidth=5,u.strokeRect(14,14,484,484),[4,5,6,7,13,14,15].includes(d))o(f[d],256,207,422,277,h,d===5||d===13),o(["","","","","BOARDING   /   03","CHONGQING    FERRY","CHAOTIANMEN    PIER","JIANGBEIZUI","","","","","","安全生产    ·    质量第一","MIND     THE     STEP","LINJIANG     ROAD"][d],256,412,379,68,h);else if(d>=8&&d<=10){l(336,139,92,s);for(let m=0;m<3;m++)for(let v=18;v<493;v+=6){const x=262+m*53+63*Math.sin(m+v/96)-t()*57;i(v,x,6,473-x,["#c39562","#755e51","#222f33"][m]),t()<.36&&i(v,x+8,2,2,c)}for(let m=0;m<14;m++)i(20,389+6*m,472,1,"#a1ae98");u.lineWidth=5,u.strokeStyle=s,u.beginPath(),u.arc(248,395,189,3.14,6.28),u.stroke(),i(16,318,478,7,a),o(f[d],133,82,184,84,h,!0),o("山 城 影 片   "+(1977+d),259,434,317,32,c)}else if(o(f[d],256,76,374,68,d===1?c:a,!0),i(35,130,442,4,h),d===1||d===11)for(let m=0;m<5;m++){const v=d===1?["江北嘴","弹子石","大竹林","洪崖洞","朝天门"][m]:["渡江","雾都留影","山城往事","夏日江风","江畔"][m];o(v,144,174+m*62,152,39,c),o(m*2+9+":"+(m%2?"45":"30")+"    0"+(m%3+1),362,174+m*62,193,44,m===1?s:c),i(47,201+m*62,412,2,"#9b927e")}else{for(let m=0;m<12;m++)for(let v=0;v<24;v++){let x=44+v*17.4,k=161+m*21;if(!(v<2&&m%4===0||m%4===3&&v>14))for(let y=0;y<5;y++)i(x+t()*6,k+t()*13,6+t()*4,2,r),i(x+t()*11,k+t()*7,2,6+t()*3,r)}o(d===12?"街道居民委员会":"轮渡站服务处",346,450,196,33,r),u.strokeStyle=a,u.beginPath(),u.arc(409,425,38,0,6.284),u.stroke()}for(let m=0;m<2200;m++)i(t()*512,t()*512,1+4*t(),1+t(),t()<.5?"#09080220":"#fffeda1b");u.restore()}return new ft(e)}const m2=`
 }else if(id==KHandbill){
  float i=floor(uv0.y);vec2 q=vec2(uv0.x,fract(uv0.y));
  vec2 tile=(vec2(mod(i,4.),3.-floor(i/4.))+.011+.978*q)/4.;
  c*=texture(surfaces,vec3(tile,35.)).rgb*(.91+.117*grain);
  rough=.6-.22*damp;
  interior=c*c*vec3(.48,.39,.263)*(.18+.74*dusk);
 }else if(id==KOak||id==KFoundry||id==KZinc||id==KAshlar||id==KRender){
  bool plank=id==KOak;bool rock=id==KAshlar;bool lime=id==KRender;
  float layer=plank?23.:rock?9.:lime?6.:id==KFoundry?27.:31.;
  vec2 st=(plank?uv.yx:uv)*(rock?.31:lime?.347:plank?.514:.49);
  if(id==KZinc&&horizontal)st=uv.yx*.67;
  vec2 gradX=dFdx(st),gradY=dFdy(st);
  if(layer>=23.&&dist<19.){
    float h=textureGrad(surfaces,vec3(st,layer+3.),gradX,gradY).r;
    vec3 off=V*min(.019,.005/max(.07,dot(N,V)));
    vec2 dir=horizontal?off.xz:axis.x>axis.z?off.zy:off.xy;
    st+=(h-.52)*(plank?dir.yx:dir);
  }
  vec3 paint=textureGrad(surfaces,vec3(st,layer),gradX,gradY).rgb;
  vec3 b=textureGrad(surfaces,vec3(st,layer+1.),gradX,gradY).rgb;
  vec3 arm=textureGrad(surfaces,vec3(st,layer+2.),gradX,gradY).rgb;
  float drip=noise2(uv*vec2(6.8,.22)+grain*.049);
  float wear=smoothstep(.42,.79,drip*.61+grain*.39);
  float tide=1.-smoothstep(-232.97,-231.51,w.y+.19*grain);
  float weather=max(tide,damp);
  N=reliefNormal(w,N,st,b*2.-1.,rock?.82:plank?.66:.47);
  float l=dot(paint,vec3(.28,.58,.14));
  c*=mix(vec3(.86+.24*grain),paint*(lime?1.49:rock?1.59:1.71),plank?.84:rock||lime?.94:.54);
  if(id==KFoundry)c=mix(c,paint,.68*wear*(1.-.63*l));
  c*=1.-.169*wear-.34*tide;
  if(rock){
   float patina=noise2(uv*.271)*.52+drip*.177+grain*.303;
   c=mix(c,vec3(dot(c,vec3(.24,.56,.2))),.55)*(.692+.53*patina);
   c=mix(c,c*vec3(.47,.694,.418),tide*drip);
  }
  ao*=.51+.49*arm.r;
  rough=clamp(arm.g*(plank?1.03:.9)+.093*wear-.257*weather,.205,.96);
  water=.35*weather;
  metal=rock||lime||plank?0.:.39+.35*arm.b-.32*wear;
`;function p2(){const e=document.createElement("canvas");e.width=e.height=2048;const u=e.getContext("2d"),t=s0(752918),c="#f6e6bb",r="#ffcf71",a="#342b24",s="#af241a";function i(d,b,h,m,v){u.fillStyle=v,u.fillRect(d,b,h,m)}function o(d,b,h,m,v,x=!1){u.save(),u.font="bold 100px "+(x?'"KaiTi", "STKaiti", ':"")+'"Microsoft YaHei",sans-serif',u.textBaseline="middle",u.textAlign="center",u.translate(256,b),u.scale(h/Math.max(1,u.measureText(d).width),m/100),u.fillStyle=v,u.fillText(d,0,0),u.restore()}function l(d,b=14){u.strokeStyle=d,u.lineWidth=6,u.strokeRect(b,b,512-2*b,512-2*b)}function f(d,b,h,m){u.fillStyle=m,u.beginPath(),u.arc(d,b,h,0,Math.PI*2),u.fill()}for(let d=0;d<16;d++){if(u.save(),u.translate(d%4*512,Math.floor(d/4)*512),u.beginPath(),u.rect(0,0,512,512),u.clip(),d<2){i(0,0,512,512,s),l("#e99946",22);const b=d?"春风入户喜盈门":"江水绕城人长乐";for(let h=0;h<7;h++)u.save(),u.translate(256,46+h*70),u.rotate(.06*(t()-.5)),u.translate(-256,0),o(b[h],0,352,60,r,!0),u.restore()}else if(d===2||d===3)i(0,0,512,512,s),l("#de952e",24),o(d===2?"平安是福":"福",269,410,378,r,!0);else if(d===4)i(0,0,512,512,"#115073"),l("#dddac2"),o("枇 杷 巷",94,331,91,c),i(44,156,424,5,c),o("17",330,290,340,"#fff6dc");else if(d===5)i(0,0,512,512,"#cd422a"),l(a,8),l("#ecaf51",26),o("山 城",108,259,122,c,!0),o("冰粉",302,370,270,c,!0),o("冰 凉 解 暑",460,350,35,r);else if(d===6){i(0,0,512,512,"#174740"),l(a,14),o("今 日 供 应",83,407,74,c,!0);for(const[b,h]of["凉 糕    伍 元","豆 花    叁 元","橘子汽水   叁 元","老 荫 茶   壹 元"].entries())i(60,145+b*88,398,2,"#eee0ad80"),o(h,186+b*88,366,49,b===2?r:c,!0)}else if(d===7)i(0,0,512,512,"#114443"),l("#e1c797"),l("#b59c71",26),o("街 坊 副 食",255,427,312,c,!0);else if(d===8||d===9){i(0,0,512,512,d===8?"#e3c897":"#c9cbb0"),l(d===8?s:a),o(d===8?"乘 凉 会":"水 费 通 知",75,394,64,d===8?s:a),i(47,121,420,5,a);for(let b=0;b<10;b++)for(let h=0;h<(b===9?16:28);h++)t()>.09&&i(48+h*15,147+25*b,7+6*t(),10+7*t(),a);u.strokeStyle=s,u.lineWidth=5,u.beginPath(),u.arc(393,401,52,0,6.29),u.stroke(),o("枇杷巷　居民小组",451,250,28,"#612e23")}else if(d===10||d===11){i(0,0,512,512,d===10?"#ab2f32":"#12445d");for(let b=0;b<6;b++)for(let h=0;h<5;h++){const m=18+118*h+b%2*54,v=21+b*95;u.save(),u.translate(m,v),u.rotate(t()*5);for(let x=0;x<3;x++)u.rotate(2.09),u.fillStyle=d===10?"#889357":"#6198a0",u.beginPath(),u.ellipse(28,12,18,7,.39,0,6.29),u.fill(),f(16,-25,5,c);for(let x=0;x<8;x++)u.rotate(.785),u.fillStyle=d===10?"#e9a598":"#d1dbc2",u.beginPath(),u.ellipse(15,0,14,8,0,0,6.29),u.fill();f(0,0,11,d===10?"#e6af5a":"#5b7780"),f(2,2,4,c),u.restore()}}else d===12?(i(0,0,512,512,"#f1ddaf"),l("#3c4f56"),o("修车铺",221,455,273,"#192f31",!0),o("补 胎  ·  打 气  ·  换 链 条",425,399,57,"#ae3623")):d===13?(i(0,0,512,512,"#aa4926"),l("#efcc77"),o("老 荫 茶",235,413,276,c,!0),o("开 水 免 费",427,300,66,r)):d===14?(i(0,0,512,512,"#20495b"),l(c),o("枇杷巷",230,404,249,c),o("PIPA  XIANG",421,380,59,c)):(i(0,0,512,512,"#e1c9a1"),l(s),o("雄 起 ！",253,414,368,s,!0));for(let b=0;b<4400;b++)i(t()*512,t()*512,t()**5*6+.4,t()**4*9+.2,t()<.48?"#ffdab333":"#190d1125");u.restore()}return new ft(e)}const Ut=`
vec2 roofUV(vec2 p){return (p+vec2(768.,352.))/2048.;}
`,v2=Ut+`
uniform sampler2D districtRoofs;
vec4 roofSample(vec2 p,float blur){
  vec2 u=roofUV(p);
  vec4 texel=textureLod(districtRoofs,u,blur);
  if(any(lessThan(u,vec2(.0)))||any(greaterThan(u,vec2(1.))))texel=vec4(0.);
  return vec4(texel.x*460.-250.,texel.yzw);
}
// A leaning facade can sit under its own crown in the vertical capture.
// Walk through that short overhang before testing *other* buildings.
vec3 outsideFacade(vec3 p,vec3 n){
  vec2 dir=normalize(n.xz);
  float gap=0.;
  if(n.y<.005){
    for(int i=0;i<8;i++){
      float d=1.+2.32*float(i);
      float rise=roofSample(p.xz+dir*d,.0).x-p.y;
      if(rise<.3)break;
      gap=d;
    }
  }
  return p+vec3(dir.x,0.,dir.y)*gap;
}
float exposureAlong(vec3 p,vec2 dir){
  float open=1.;
  for(int i=0;i<5;i++){
    float d=9.*exp2(.96*float(i));
    float rise=roofSample(p.xz+dir*d,float(i)*.73+.33).x-p.y;
    open=min(open,1.-smoothstep(-.34,1.66,rise/d));
    if(open==0.)break;
  }
  return open;
}
float openSky(vec3 p,vec3 n){
  vec2 forward=normalize(n.xz),side=vec2(forward.y,-forward.x);
  vec3 origin=p+n*2.87;
  float middle=exposureAlong(origin,forward);
  vec2 a=forward*.574,b=side*.819;
  return .424*middle+.288*(exposureAlong(origin,a+b)+exposureAlong(origin,a-b));
}
// Project the same low sun that lights the clouds between the towers.
float settingLight(vec3 p,vec3 n){
  vec2 l=normalize(sunset.xz);
  float visibility=1.;
  for(int i=0;i<14;i++){
    float t=float(i);
    float d=5.+t*(4.46+t*1.32);
    float roof=roofSample(p.xz+n.xz*1.5+l*d,clamp(log2(d*.043),0.,2.8)).x;
    float gap=p.y+sunset.y*d/length(sunset.xz)-roof;
    float spread=.87+d*.026;
    visibility=min(visibility,smoothstep(-spread,spread,gap));
    if(visibility==0.)break;
  }
  return visibility;
}
vec3 reflectedSky(vec3 p,vec3 r,float frost){
  float y=max(r.y,0.);
  vec2 clouds=r.xz/(.22+y);
  float vapour=textureLod(filmNoise,clouds*.077+vec2(.052,.26),1.18+frost).b*.69+
    textureLod(filmNoise,clouds*.17,1.36+frost).a*.31;
  vec3 sky;
  if(dusk<=.5){
  sky=mix(vec3(.46,.62,.81),vec3(.076,.235,.476),smoothstep(.0,.58,y));
  // Cool, polarized sky and a brighter bank of sunlit cumulus.
  float highCloud=.63*vapour+.37*noise2(vec2(r.x*16.,r.y*33.));
  float sunward=smoothstep(.02,.37,r.x)*smoothstep(.6,.912,-r.z);
  sky*=mix(vec3(.51,.738,.94),vec3(.89,.95,.996),sunward);
  sky=mix(sky,vec3(.963,.918,.847),(.23+.61*sunward)*smoothstep(.368,.637,highCloud));
  sky+=vec3(1.82,1.24,.743)*pow(max(0.,dot(r,sun)),58.);
  sky=mix(sky,vec3(.264,.392,.537)*(.82+.33*vapour),rain);
  }else{
    sky=eveningSky(r)*vec3(.61,.77,.93);
    // Warm, broken cloud banks opposite the sunset. The arc is fixed in
    // world space, so only a narrow range of facade orientations catches it.
    float side=(r.x+.215)*8.17;
    float azimuth=exp(-side*side)*smoothstep(.61,.926,-r.z);
    float edge=r.y+.052*(vapour-.47);
    float streak=noise2(vec2(r.x*6.8,edge*71.4)+vapour*.8);
    float bank=smoothstep(-.081,.024,edge)*exp(-abs(edge-.062)*11.3);
    vec3 amber=mix(vec3(1.56,.198,.081),vec3(4.19,1.36,.296),streak);
    sky+=amber*bank*azimuth*(.36+.86*smoothstep(.31,.65,vapour))*(1.-rain*.98);
  }
  // A distant ridgeline behind the local roof field. Look up the terrain
  // from the pane position, letting the ridge fall away on the upper floors.
  vec2 slope=p.xz+r.xz*1040.;
  float ridge=noise2(slope*.0043)*.077+noise2(slope*.013)*.049+noise2(slope*.043)*.014-.039;
  float softness=.012+.014*frost;
  float clearing=smoothstep(ridge-softness,ridge+softness,r.y+p.y/1040.);
  vec3 rock=(dusk>.5?vec3(.045,.094,.166):vec3(.117,.21,.309))*(.73+.43*vapour);
  return mix(rock,sky,clearing);
}
vec3 mirrorDistrict(vec3 p,vec3 n,vec3 r,float frost){
  vec3 sky=reflectedSky(p,r,frost);
  vec3 ray=r/max(.18,length(r.xz));
  vec3 start=p+n*2.48;
  float visibility=0.,hit=0.;
  vec4 data=vec4(-250.,.2,.22,.24);
  // The ray cone grows with travel, blurring distant occluders. Keep the
  // first roof crossing and soften its projected edge to avoid flicker.
  for(int i=0;i<29;i++){
    float t=float(i);
    float d=2.2+t*(2.37+.399*t);
    vec3 q=start+ray*d;
    float lod=clamp(log2(1.+d*(.014+.006*frost)),0.,3.15);
    vec4 roof=roofSample(q.xz,lod);
    float gap=roof.x-q.y;
    float softness=1.27+.023*d;
    float crossing=smoothstep(-softness,softness,gap);
    float take=max(0.,crossing-visibility);
    data=mix(data,roof,take/max(.0001,crossing));
    hit+=d*take;
    visibility+=take;
    if(visibility>.998)break;
  }
  if(visibility<.001)return sky;
  float depth=hit/visibility;
  vec3 q=start+ray*depth;
  float drop=max(.0,data.x-q.y);
  float crown=1.-smoothstep(1.18,6.9,drop);
  float shade=.39+.49*exp(-drop*.012);
  float row=noise2(vec2(q.y*.414,.041*(q.x+q.z)));
  float field=noise2(q.xz*vec2(.026,.042));
  vec3 reflected=mix(vec3(.119,.18,.226),data.yzw*vec3(.217,.265,.323),.64);
  reflected*=shade*(.61+.62*field+.31*row);
  if(dusk>.5){
    reflected*=vec3(.33,.41,.58);
    reflected+=vec3(.226,.135,.068)*(.55*crown+.54*smoothstep(.61,.93,row))*(.19+field);
  }
  reflected=mix(reflected,sky*.63,smoothstep(29.,421.,depth)*.66);
  return mix(sky,reflected,visibility);
}

// A tenant usually lights several adjoining bays. Integrate thin strips over
// the pixel footprint before grading and fade subpixel interiors into blocks.
vec3 officeLight(vec2 grid,vec2 fw,float key,float pane,bool lobby,bool hotel){
  float row=floor(grid.y);
  vec2 id=vec2(floor((grid.x+key*2.2)/(hotel?2.:3.)),row);
  float suite=roomHash(id+key*19.69);
  float floorSeed=roomHash(vec2(row,key*52.8));
  float block=roomHash(vec2(floor(row/4.),key*31.1));
  float desk=roomHash(floor(grid)+key*26.39);
  float occupied=smoothstep(.521,.79,suite*.42+floorSeed*.31+block*.128+.142*desk);
  if(hotel)occupied*=step(.56,desk);
  if(lobby)occupied=.75+.25*suite;
  float broad=smoothstep(.43,.94,block);
  float blind=repeatStrip(grid.x,fw.x,.165);
  float ceiling=repeatStrip(grid.y-.728,fw.y,.093);
  float panel=repeatStrip(grid.y-.496,fw.y,.354);
  float power=occupied*(.34+.66*pow(suite,1.33))*(.26+.74*broad);
  float deskLevel=mix(.63,.18+.94*desk,1.-smoothstep(.67,1.45,fw.x));
  power*=(.095+.51*panel+1.34*ceiling)*deskLevel*(1.-.75*blind);
  power+=step(.968,desk)*.84*panel*occupied;
  float grouped=1.-smoothstep(.51,1.63,max(fw.x*.27,fw.y));
  power=mix(.008+.029*broad,power,grouped);
  float warmth=roomHash(vec2(key*13.37,floor(row/5.)));
  vec3 tone=mix(vec3(1.,.47,.162),vec3(1.,.737,.472),warmth);
  if(!hotel&&warmth>.78)tone=vec3(.49,.79,1.);
  return power*tone*(.055+.945*pane)*mix(.052,.98,dusk)*(lobby?3.91:1.34);
}

vec3 curtainWall(vec3 w,vec3 N,vec3 V,vec2 grid,vec2 fw,vec3 tint,float direct,int family){
  bool sail=family==KRiverGlass,fluted=family==KFlutedGlass;
  bool fins=family==KFins,lobby=family==KSkyLobby,hotel=family==KBands;
  float key=roomHash(tint.rg*179.+tint.b*273.);
  float paneSize=max(fw.x,fw.y);
  float resolved=1.-smoothstep(.23,.97,paneSize);
  float broad=1.-smoothstep(.66,2.34,max(fw.x*.29,fw.y*.29));
  float bay=roomHash(floor(grid)+key*7.77);
  float floorSeed=roomHash(vec2(key*57.42,floor(grid.y)));
  float zone=roomHash(floor(grid*vec2(.238,.272))+key*18.27);
  float wave=noise2(grid*vec2(.166,.095));
  float body=noise2(vec2(w.y*.017,dot(w.xz,vec2(.023,.047))));
  float normalSpread=(.012*(bay-.5)*resolved+.012*(zone-.5)*broad+.017*(wave-.5));
  vec3 T=normalize(vec3(-N.z,0.,N.x));
  vec3 paneN=normalize(N+T*normalSpread+vec3(0.,.014*resolved*(floorSeed-.5)+.012*(wave-.48),0.));
  float facing=clamp(dot(V,paneN),0.,1.);
  vec3 r=reflect(-V,paneN);
  float d=distance(w,eye);
  float frost=.41*key+.44*rain+.62*smoothstep(148.,682.,d);
  vec3 directDir=dusk>.5?normalize(sunset):sun;
  float primary=max(0.,dot(N,directDir));
  vec3 outside=outsideFacade(w,N);
  float sky=openSky(outside,N);
  vec3 env=mirrorDistrict(outside,paneN,r,frost);
  float vis=dusk>.5&&primary>.003?settingLight(outside,N):direct;
  float light=primary*vis*(1.-.87*rain);
  float reveal=clamp(.5+.5*dot(N,normalize(vec3(.86,.03,-.41))),0.,1.);
  float solar=dusk>.5?.66+.34*reveal+.48*light:.63+.45*reveal+.29*light;

  float uprights=repeatStrip(grid.x,fw.x,fins?.144:.067);
  float mullion=repeatStrip(grid.x/4.,fw.x/4.,fluted?.163:fins?.122:.037);
  float spandrel=repeatStrip(grid.y,fw.y,sail?.214:hotel?.237:.147);
  float lip=repeatStrip(grid.y-.137,fw.y,sail?.074:.038);
  float head=repeatStrip(grid.y+.196,fw.y,.125);
  float skin=max(max(uprights,mullion),max(lip,spandrel));
  float strip=repeatStrip(grid.x/12.,fw.x/12.,.149);
  float pane=1.-skin;
  float tx=smoothstep(.43,.82,key);
  vec3 alloy=mix(vec3(.208,.264,.315),vec3(.525,.493,.432),tx);
  vec3 sunColour=dusk>.5?vec3(1.25,.553,.261):vec3(1.28,1.03,.81);
  vec3 diffuse=alloy*(mix(vec3(.117,.169,.276),vec3(.357,.444,.568),sky)+sunColour*light);
  if(dusk>.5)diffuse*=.53;
  float fres=.106+.74*pow(1.-facing,4.);
  float tone=.704+.21*wave+.101*body+.177*(bay-.5)*resolved+.235*(zone-.5)*broad+.156*(floorSeed-.5)*broad;
  float blind=step(.72,bay)*step(.61,zone)*resolved;
  vec3 backing=tint*tint*(.127+.12*light)*(.17+.83*sky);
  if(dusk>.5)backing*=.49;
  vec3 coating=mix(vec3(.29,.611,.892),vec3(.989,.805,.657),key);
  coating=mix(coating,tint*1.49,.4);
  if(sail)coating=mix(vec3(.374,.663,.915),vec3(.812,.913,.989),smoothstep(.286,.416,tint.r));
  float reflectance=(.135+.233*key+fres)*tone;
  if(sail)reflectance=(.282+fres)*tone;
  if(dusk<.5)reflectance*=mix(.66,1.,rain)+.11*key;
  vec3 glass=env*coating*reflectance*(.61+.39*sky)+backing;
  glass*=mix(1.,solar,.93-.49*rain);
  glass*=1.-.23*head-.132*strip-.25*blind;
  // Reflections break at every gasket. The vertical secondary framing has
  // a sunlit edge and a return in shadow against the pane.
  float bevel=repeatStrip((grid.x+.213)/4.,fw.x/4.,fluted?.078:.029);
  glass*=1.-bevel*(fluted?.51:.26);
  glass+=diffuse*.18*blind;
  if(dusk<.5){
    float sheen=pow(max(0.,dot(r,normalize(vec3(.086,.106,-.99)))),156.);
    glass+=vec3(.53,.455,.33)*sheen*(.28+.72*wave)*sky*sky*(1.-rain);
  }
  float glint=pow(max(0.,dot(r,directDir)),222.);
  glass+=sunColour*glint*vis*(1.-rain)*1.65;
  // Recessed liner below each floor and a metal cap at its edge.
  vec3 finish=mix(glass,glass*.24+diffuse*.17,spandrel);
  finish=mix(finish,diffuse*(.76+.39*body),max(lip,max(uprights*.69,mullion)));
  float recess=repeatStrip(grid.y+.109,fw.y,.077);
  finish*=1.-.29*recess;
  finish+=sunColour*(.077*bevel+.093*lip)*vis*primary*sky*(1.-rain);
  finish*=.55+.45*sky;
  finish+=vec3(.046,.027,.014)*(1.-sky)*(.41+.59*light);
  vec3 rooms=officeLight(grid,fw,key,pane,lobby,hotel);
  return finish+rooms*(1.-.38*head);
}
`;function x2(e){const{width:u,height:t}=e[0].image,c=document.createElement("canvas");c.width=u,c.height=t;const r=c.getContext("2d",{willReadFrequently:!0});r.translate(0,t),r.scale(1,-1);const a=new Uint8Array(u*t*4*e.length);for(const[i,o]of e.entries())r.clearRect(0,0,u,t),i===6&&r.setTransform(1,0,0,-1,0,t),i===4&&r.setTransform(1,0,0,1,0,0),r.drawImage(o.image,0,0,u,t),i===5&&jo(r,u,t),a.set(r.getImageData(0,0,u,t).data,u*t*4*i),i<4&&o.dispose();const s=new Qo(a,u,t,e.length);return s.wrapS=s.wrapT=et,s.magFilter=Jo,s.minFilter=bt,s.generateMipmaps=!0,s.needsUpdate=!0,s}function w2(e,u){const t=new e2(512,{generateMipmaps:!0,minFilter:bt}),c=new t2(.36,900,t);c.position.set(-6,-92.4,521);const r=new Ke,a=new b1({side:h1,vertexShader:`
      attribute vec3 tint;
      attribute float kind;
      varying vec3 surface,world,axis;
      flat varying int type;
      void main(){
        surface=tint;type=int(kind+.5);world=position;axis=normal;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      varying vec3 surface,world,axis;
      flat varying int type;
      void main(){
        if(type==${n.Mountain}||type==${n.Water}||type==${n.Bird}||type==${n.Crown}||type==${n.Boat})discard;
        vec3 c=surface;
        vec3 n=normalize(axis);
        if(dot(n,cameraPosition-world)<0.)n=-n;
        float light=max(0.,dot(n,normalize(vec3(.59,.88,.68))));
        c*=.52+.59*light;
        vec2 grid=vec2(abs(n.x)>.55?world.z:world.x,world.y)*vec2(.52,.30);
        if(type==${n.Tower}||type==${n.Curtain}||(type>=${n.Apartments}&&type<=${n.Bands})){
          vec2 pane=smoothstep(vec2(.34,.39),vec2(.4,.42),abs(fract(grid)-.5));
          c*=.61+.39*max(pane.x,pane.y);
        }
        gl_FragColor=vec4(c,1.);
      }`});r.add(new c1(u,a));const s=e.getClearAlpha();return e.setClearAlpha(0),c.update(e,r),e.setClearAlpha(s),a.dispose(),t}function y2(e,u){const t=Math.min(3072,e.capabilities.maxTextureSize),c=new ut(t,t,{generateMipmaps:!0,minFilter:bt}),r=new Ke,a=[n.Mountain,n.Water,n.Bird,n.Train,n.Boat,n.Cabin,n.CabinSign,n.Crown,n.Cable,n.Foliage,n.Leaves],s=new b1({side:h1,vertexShader:Ut+`
    attribute float kind;
    attribute vec3 tint;
    varying vec4 roofData;
    void main(){
      float h=(position.y+250.)/460.;
      roofData=vec4(h,tint);
      gl_Position=vec4(roofUV(position.xz)*2.-1.,1.-2.*h,1.);
      if(${a.map(d=>"kind=="+d+".").join("||")})gl_Position=vec4(2.,2.,2.,1.);
    }`,fragmentShader:`
      varying vec4 roofData;
      void main(){gl_FragColor=roofData;}`}),i=new c1(u,s);i.frustumCulled=!1,r.add(i);const o=e.getRenderTarget(),l=e.getClearColor(new zo),f=e.getClearAlpha();return e.setRenderTarget(c),e.setClearColor(0,0),e.clear(),e.render(r,new dt),e.setRenderTarget(o),e.setClearColor(l,f),s.dispose(),c}function S2(e,u,t){const c=y2(e,u);t.uniforms.districtRoofs={value:c.texture};const r=w2(e,u),a=new ut(1280,768);a.scissorTest=!0,t.uniforms.facadeView={value:r.texture};const s=new b1({vertexShader:t.vertexShader,fragmentShader:t.fragmentShader,side:h1,uniforms:{...t.uniforms},defines:{RIVER_PASS:1}});t.uniforms.riverImage={value:a.texture};const i=new Ke,o=new c1(u,[s]);o.frustumCulled=!1,i.add(o);const l=new dt;function f(){const d=e.getRenderTarget();e.setRenderTarget(a),e.setClearColor(t.uniforms.dusk.value?6584727:11188932,1),e.render(i,l),e.setRenderTarget(d)}return{draw:f,water:a,reflected:s,dispose(){s.dispose(),r.dispose(),c.dispose(),a.dispose()}}}const M2=[n.Water,n.Bird,n.Train,n.Boat,n.Cabin,n.CabinSign,n.Crown].map(e=>"kind=="+e+".").join("||"),Zt=`
vec3 districtUV(vec3 pos) {
  vec2 q=pos.xz-vec2(.6704545,.772727)*pos.y;
  return vec3((q-vec2(-384.,-180.))/vec2(1536.,2130.),.5-pos.y/1000.);
}
`,k2=Zt+`
attribute float kind;
void main(){
  vec3 d=districtUV(position);
  gl_Position=vec4(d*2.-1.,1.);
  // Birds and vehicles are animated in the main pass.
  if(${M2})
    gl_Position=vec4(2.,2.,2.,1.);
}`,P2=Zt+`
uniform sampler2D districtDepth;
uniform samplerCube facadeView;
float districtLight(vec3 p,vec3 n) {
  vec3 q=districtUV(p+n*.46);
  if(any(lessThan(q.xy,vec2(.001)))||any(greaterThan(q.xy,vec2(.999))))return 1.;
  vec2 scale=1./vec2(textureSize(districtDepth,0));
  vec2 delta=fract(q.xy/scale-.5);
  vec2 low=q.xy-delta*scale;
  float z=q.z-.00057;
  float a=step(z,textureLod(districtDepth,low,0.).r);
  float b=step(z,textureLod(districtDepth,low+vec2(scale.x,0.),0.).r);
  float c=step(z,textureLod(districtDepth,low+vec2(0.,scale.y),0.).r);
  float d=step(z,textureLod(districtDepth,low+scale,0.).r);
  return mix(mix(a,b,delta.x),mix(c,d,delta.x),delta.y);
}

// Analytically integrate repeating strips over one pixel footprint. A distant
// window grille converges to its mean coverage instead of sparkling as we move.
float stripIntegral(float x,float width){
  return floor(x)*width+min(fract(x),width);
}
float repeatStrip(float x,float span,float width){
  float u=x+width*.5;
  float r=max(.0001,span*.52);
  return clamp((stripIntegral(u+r,width)-stripIntegral(u-r,width))/(2.*r),0.,1.);
}
vec3 skylineReflection(vec3 dir,vec3 w,float roughness){
  float angle=atan(dir.x,dir.z);
  vec2 st=vec2(angle*11.+w.x*.007+w.z*.004,dir.y*12.+w.y*.009);
  float field=noise2(st*vec2(.84,.24));
  float horizon=.23*field+.19*noise2(floor(st.xx*1.7)*.43)-.1;
  float edge=smoothstep(horizon-roughness*.54,horizon+roughness*.54,dir.y);
  float lower=.29+.57*noise2(vec2(st.x*1.22,st.y*.08))+.12*noise2(st*.45);
  vec3 sky=mix(vec3(.83,.856,.872),vec3(.35,.61,.81),smoothstep(.1,.83,dir.y));
  sky+=vec3(.88,.71,.44)*pow(max(0.,dot(dir,sun)),27.)*(1.-rain);
  vec3 synthetic=mix(vec3(.26,.351,.411)*lower,sky*(.78+.24*field),edge);
  vec4 reflected=textureLod(facadeView,dir,roughness*15.);
  vec3 block=reflected.rgb+vec3(.055,.092,.115);
  return mix(synthetic,block,.76*reflected.a);
}
void apartmentSkin(inout vec3 c,inout float metal,inout float rough,inout float emit,
 vec3 w,vec3 V,vec3 N,vec2 grid,vec2 footprint){
  float visibility=1.-smoothstep(.21,.91,max(footprint.x,footprint.y));
  float cell=mix(.5,rand(floor(grid)),visibility);
  float blinds=mix(.5,rand(floor(grid*vec2(.34,1.))),visibility);
  float coarse=noise2(grid*vec2(.105,.16));
  float panel=mix(.5,rand(floor(vec2(grid.x/3.,grid.y/4.))),1.-smoothstep(.63,2.9,footprint.x));
  // Small variations in glazing angle pick up neighbouring buildings.
  vec3 reflectedDir=reflect(-V,N);
  reflectedDir.xz+=(vec2(panel,cell)-.5)*vec2(.061,.033)*visibility;
  vec3 reflected=skylineReflection(normalize(reflectedDir),w,.064);
  float grazing=pow(1.-abs(dot(N,V)),3.);
  float mullion=repeatStrip(grid.x,footprint.x,.238);
  float beam=repeatStrip(grid.y,footprint.y,.325);
  float sill=repeatStrip(grid.y-.185,footprint.y,.032);
  float rowShade=repeatStrip(grid.y+.108,footprint.y,.129);
  float vertical=repeatStrip(grid.x/4.,footprint.x/4.,.027);
  float trim=max(beam,mullion);
  float transom=repeatStrip(grid.y-.34,footprint.y,.019);
  float middle=repeatStrip(grid.x*2.,footprint.x*2.,.051);
  float pane=mix(.46,.91,cell)*(.78+.31*panel);
  float fade=mix(.52,1.,smoothstep(-3.,9.,grid.y));
  {
    vec3 concrete=c*(.79+.17*coarse+.12*panel);
    vec3 glass=mix(vec3(.097,.137,.159),reflected,pane*.55+grazing*.18);
    float curtain=step(.61,blinds)*step(.52,cell)*visibility;
    glass=mix(glass,vec3(.601,.543,.452)*(.58+.55*blinds),curtain*.69);
    glass=mix(glass,vec3(.55,.554,.524),max(middle,transom)*.73);
    float interior=step(.938,cell)*visibility;
    glass=mix(glass,vec3(.98,.73,.42),interior*(.34+.45*rain));
    c=mix(glass,concrete,trim);
    c*=1.-.35*rowShade-.25*sill;
    c*=.79+.21*repeatStrip(grid.x*.32,footprint.x*.32,.84);
    c+=vec3(.09)*vertical;
    emit=(.13+.66*rain)*interior*(1.-trim);
    rough=.42+.28*trim;
    metal=.17*(1.-trim);
  }
  c*=fade;
}
`,q2=`
  if(id==KResident || id==KCotton){
    float beat=time*(w.x>0.?1.64:w.z<13.?1.21:1.06)+(w.z<13.?0.:1.91);
    float lean=smoothstep(.79,1.65,uv.x);
    float stir=max(0.,-uv.y);
    w.xz+=stir*vec2(.056*cos(time*3.11),.088*sin(time*3.11));
    w.y+=.017*stir*cos(time*6.22);
    float gesture=max(0.,uv.y)*(.22+.78*pow(.5+.5*cos(time*1.13),2.));
    w.x+=.028*lean*sin(beat)+.052*gesture*sin(4.75*time);
    w.z+=.036*lean*cos(beat*.71)+.176*gesture*sin(4.75*time);
    w.y+=.008*lean*cos(beat)-.03*gesture*abs(sin(4.75*time));
  }else if(id==KTail){
    w.x+=.113*uv.y*uv.y*sin(time*2.9+uv.y*2.);
    w.z+=.048*uv.y*cos(time*2.13);
  }else if(id==KQuilt||id==KCanvas){
    float flap=(1.-fract(uv.y))*(id==KQuilt?.105:.022);
    float phase=w.z*3.3+w.x*1.36+time*2.35;
    w.xz+=vec2(1.,.28)*flap*(sin(phase)+.32*sin(phase*2.58))*(1.+.68*rain);
  }else if(id==KLeafTip){
    w.xz+=vec2(.018,.009)*uv.y*sin(w.y*4.14+w.x*2.8+time*2.7);
  }
`,C2=`
 }else if(id==KPatina||id==KRoom||id==KPrint||id==KQuilt){
   float key=floor(uv0.y);
   vec2 q=vec2(uv0.x,fract(uv0.y));
   vec2 tile=vec2(mod(key,2.),1.-floor(key*.5));
   vec2 st=(tile+mix(vec2(.013),vec2(.987),q))*.5;
   if(id==KPatina){
     // Worn enamel, exposed limewash and broken brick all have different
     // responses to glancing sun. Drive relief with the same flaked edges.
     vec3 paint=texture(surfaces,vec3(st,20.)).rgb;
     vec3 luma=vec3(.28,.55,.17);
     float x=dot(paint,luma);
     float hu=dot(textureOffset(surfaces,vec3(st,20.),ivec2(1,0)).rgb,luma);
     float hv=dot(textureOffset(surfaces,vec3(st,20.),ivec2(0,1)).rgb,luma);
     float oxidized=smoothstep(.01,.24,paint.r-paint.b);
     float enamel=key==2.?1.-oxidized:0.;
     float seep=.5*noise2(uv*vec2(13.,.62))+.5*noise2(uv*vec2(4.,.31));
     vec3 bump=texture(surfaces,vec3(uv*.57,7.)).rgb*2.-1.;
     N=reliefNormal(w,N,st,vec3((vec2(x-hu,x-hv)*2.4+bump.xy*.26),1.),.83-.44*enamel);
     c*=paint*(.985+.125*grain)*(.86+.17*seep);
     rough=.86-.49*enamel-.17*damp;metal=.48*enamel;
     ao*=.71+.29*smoothstep(.04,.43,x);
   }else if(id==KRoom){
     // Rear walls are recessed behind actual openings, shelves and people.
     float bottom=key<2.?.551:.011;
     st.y=mix(bottom,key<2.?.986:.534,q.y);
     vec3 shelf=texture(surfaces,vec3(st,21.)).rgb;
     float edgeShade=1.-.53*pow(max(abs(q.x-.5),abs(q.y-.5))*2.,3.);
     c*=shelf*(.57+.24*edgeShade);
     interior=shelf*shelf*edgeShade*(.34+.53*dusk+.17*rain)*vec3(1.,.812,.637);
     ao*=.65;
   }else{
     st=(vec2(mod(key,4.),3.-floor(key*.25))+mix(vec2(.019),vec2(.981),q))*.25;
     c*=texture(surfaces,vec3(st,22.)).rgb*(.94+.13*grain);
     float fold=min(q.x,1.-q.x);
     if(id==KQuilt){
       c*=.74+.19*sin(q.x*32.+w.y*.67)+.067*cos(q.x*11.);
       c=mix(vec3(.886,.742,.561),c,smoothstep(.011,.019,min(fold,q.y)));
       N=normalize(N+vec3(.03,.035,.15*cos(q.x*32.)));
       rough=.92;
     }else{
       rough=key==4.||key==14.?.35:.78;
       float torn=1.-smoothstep(.001,.063*grain,min(fold,min(q.y,1.-q.y)));
       c=mix(c,c*.36+vec3(.32,.26,.16),torn);
       interior=c*c*(.04+.22*dusk);
     }
   }
 }else if(id==KCanvas){
   vec2 q=vec2(uv0.x,fract(uv0.y));
   float rib=sin(q.x*131.75);
   float stripe=smoothstep(.115,.131,abs(fract(q.x*10.5)-.5));
   if(uv0.y<1.)c=mix(vec3(.92,.842,.705),c,stripe);
   c*=.83+.21*grain+.049*rib+.078*noise2(uv*21.);
   c*=1.-.26*max(0.,.9-q.y)*noise2(uv*vec2(14.,1.));
   N=normalize(N+vec3(.038,.03,.045)*rib);
   rough=.71-.28*rain;
 }else if(id==KResident||id==KCotton){
   if(id==KCotton){
     float crease=sin(uv0.x*57.+w.x*6.9+w.z*5.62+2.68*noise2(uv*5.));
     N=normalize(N+vec3(.054,.147,.071)*crease);
     c*=.943+.092*crease;
     float weave=noise2(uv*87.);
     float plaid=repeatStrip(uv.x*17.,fwidth(uv.x*17.),.112)+repeatStrip(w.y*16.,fwidth(w.y*16.),.096);
     c*=.86+.21*weave+.086*grain;
     if(c.b>c.r*1.2)c+=.073*plaid;
   }
   if(id==KResident && c.r>c.b*1.25){
     float chin=1.-smoothstep(.08,.21,abs(uv0.x-1.557));
     c*=vec3(.901,.885,.878)*(.93+.122*grain);
     ao*=1.-.25*chin*smoothstep(1.533,1.604,uv0.x);
   }
   rough=id==KResident?.61:.89;
   interior=c*c*vec3(.18,.127,.084)*(.29+.75*dusk);
 }else if(id==KEnamel){
   vec2 q=uv*vec2(5.,1.3);
   float patina=noise2(q)*.32+noise2(uv*64.)*.41+.27*grain;
   float rust=smoothstep(.654,.768,patina);
   c=mix(c*(.8+.24*patina),vec3(.512,.246,.12),rust);
   rough=.36+.46*rust-.13*damp;metal=.59-.39*rust;
 }else if(id==KLeafTip){
   vec2 q=uv0;
   float h=sin(3.14159*pow(q.y,.82));
   float rib=abs(2.*q.x-1.);
   if(rib>pow(max(h,.0),.69)*(.89+.064*sin(q.y*38.)))discard;
   N=normalize(N+vec3(.47*(q.x-.5),.42*rib-.18,.12*grain));
   c*=.71+.32*q.y+.13*grain+.16*exp(-rib*26.);
   interior=c*c*vec3(.047,.109,.026);
   rough=.55-.16*damp;
`,j2=`
       // Randomly reflect and quarter-turn repairs within their own
       // expansion joints. Smaller chips follow the drainage gradient.
       vec2 cell=fract(tile);
       if(slab>.5)cell=cell.yx;
       if(fract(slab*5.8)>.5)cell.x=1.-cell.x;
       if(fract(slab*3.2)>.5)cell.y=1.-cell.y;
       vec2 cover=vec2(.512,.012)+.476*cell;
       vec3 chipTex=textureGrad(surfaces,vec3(cover,20.),dFdx(tile)*.476,dFdy(tile)*.476).rgb;
       float grit=dot(chipTex,vec3(.31,.54,.15));
       float nearEdge=1.-smoothstep(.15,1.19,abs(edge));
       float repair=smoothstep(.31,.68,stain*.64+repairs*.19+nearEdge*.36);
       c*=mix(vec3(1.),min(vec3(1.35),chipTex*1.92),.19+repair*.62);
       float jointDist=min(joint.x,joint.y*1.49);
       c*=.674+.326*smoothstep(.0007,.008,jointDist);
       c*=vec3(1.,.974,.936)*(.97+.121*slab);
       float track=sin(w.z*.33)*.44+elevation.x;
       float wornPath=exp(-pow(abs(track)*2.9,2.))*(.42+.58*grain);
       c*=1.-.133*wornPath;
       N=normalize(N+vec3(n.x,0.,n.y)*.21*(1.-wornPath));
       water*=.69+.27*grit+.15*wornPath;
       rough=clamp(rough-.11*wornPath+.14*(.53-grit),.24,.96);
`,T2=`
 if(eye.z<13. && w.z>3. && w.x<-.6){
   vec3 pot=vec3(-4.23,1.225,7.91);
   float t=dot(eye-pot,V);
   vec3 q=eye-V*t-pot;
   if(t>0.&&t<dist+.08&&dot(q,q)<1.4){
     vec3 haze=vec3(0.);
     for(int i=-4;i<=4;i++){
       float s=float(i)*.093;
       vec3 f=q-s*V;
       float h=f.y;
       f.x+=.041*sin(h*11.-clockTime*2.)-.13*h;
       f.z+=.073*cos(6.*h-1.86*clockTime);
       float mist=noise2(vec2(f.x+f.z,h-.44*clockTime)*6.2);
       float r=.087+.19*max(h,0.)+.095*mist;
       float opacity=exp(-dot(f.xz,f.xz)/(r*r))*smoothstep(.0,.14,h)*(1.-smoothstep(.28,1.,h));
       haze+=vec3(.94,.847,.699)*opacity*mist*step(t+s,dist);
     }
     rgb+=haze*(.061+.018*dusk);
   }
 }
`,K2=`
vec3 reliefNormal(vec3 p,vec3 n,vec2 st,vec3 detail,float amount){
  vec3 px=dFdx(p),py=dFdy(p);
  vec2 dx=dFdx(st),dy=dFdy(st);
  vec3 a=cross(py,n), b=cross(n,px);
  vec3 t=a*dx.x+b*dy.x, v=a*dx.y+b*dy.y;
  float signUV=dot(t,px*dx.x+py*dy.x)<0.?-1.:1.;
  t*=inversesqrt(max(1.e-18,dot(t,t)));
  v*=inversesqrt(max(1.e-18,dot(v,v)));
  return normalize(n + amount*signUV*(t*detail.x+v*detail.y)/max(detail.z,.42));
}

// Virtual reveal behind a real window opening. The near fabric and the deeper
// rear wall slide at different rates as the eye passes the window.
void homeWindow(inout vec3 c,inout vec3 light,vec3 N,vec3 V,vec3 w,vec2 tex){
  float seed=floor(tex.y+.00001);
  vec2 q=vec2(tex.x,tex.y-seed);
  float a=roomHash(vec2(seed,13.)), b=roomHash(vec2(seed,29.)), h=roomHash(vec2(seed,51.));
  float nv=max(.045,dot(N,V));
  vec2 slope=vec2(abs(N.z)>.58?V.x:V.z,V.y)/nv;
  vec2 drape=q-.046*slope;
  vec2 inner=q-.47*slope;
  float fallback=smoothstep(.036,.27,max(fwidth(tex.x),fwidth(tex.y)));
  float reveal=min(min(q.x,1.-q.x),min(q.y,1.-q.y));
  float shade=mix(.39,1.,smoothstep(.0,.092,reveal));
  float back=smoothstep(.0,.07,min(min(inner.x,1.-inner.x),min(inner.y,1.-inner.y)));
  float shelf=step(inner.y,.37*roomHash(vec2(floor(inner.x*6.),seed))+.084);
  float wall=mix(.48,1.,back)*(.58+.42*smoothstep(.1,.87,inner.y));
  wall*=1.-.66*shelf;
  float gathers=.61+.18*sin(drape.x*93.+a*5.)+.135*sin(drape.x*49.+drape.y*.7);
  float curtain=1.-smoothstep(.02,.052,min(drape.x-.48*a,1.-drape.x-.44*h)+sin(q.y*3.1)*.046);
  float blind=step(.64,b)*smoothstep(.0,.021,drape.y-.92+.64*h);
  float woven=.62+.27*sin(drape.y*137.);
  float room=mix(mix(wall,gathers,curtain),woven,blind);
  room=mix(shade*room,.49,fallback);
  float fry=pow(1.-nv,4.);
  vec3 env=skylineReflection(reflect(-V,N),w,.048+.063*h);
  vec3 glass=env*mix(vec3(.66,.8,.87),vec3(.91,.91,.77),a);
  c=mix(vec3(.074,.112,.121)+.12*room,glass,.53+.41*fry);
  c*=.78+.22*shade;
  float on=step(.54,a);
  vec3 tungsten=mix(vec3(1.,.54,.232),vec3(.644,.839,1.),smoothstep(.64,.92,b));
  light=tungsten*room*(.18+1.34*h)*(1.-.86*fry)*on*mix(.043,1.,dusk);
  // At distance a whole reveal can be just a few pixels. Keep some
  // variation from the drapes instead of turning it into a luminous tile.
  light*=mix(1.,(.39+.41*shade)*(.51+.49*gathers),fallback);
  light+=env*env*(.06+.22*fry)*(.72+.28*shade);
}

// The transit windows travel with the carriage; world-space grids would slide
// over them. The glass carries the ceiling lights and the silhouettes of seats.
vec3 transitGlass(vec2 q,vec3 V,vec3 N){
  float x=q.x,y=q.y;
  float rim=smoothstep(0.,.08,min(min(q.x,1.-q.x),min(q.y,1.-q.y)));
  float crowd=roomHash(vec2(floor(x*11.3),4.));
  float head=length(vec2(fract(x*11.3)-.5,(y-.43-.19*crowd)*2.4));
  float rider=max(1.-smoothstep(.136,.218,head),1.-smoothstep(.31,.44,y-.18*crowd));
  float ceiling=exp(-abs(y-.878)*33.);
  return vec3(1.,.706,.394)*(.46+1.74*ceiling-.34*rider)*(.16+.84*rim)*
    (.42+.58*abs(dot(V,N)))*mix(.109,1.,dusk);
}
`,R2=`
 }else if(id==KHomeGlass){
   homeWindow(c,interior,N,V,w,uv0);
   metal=.32; rough=.2;
 }else if((id==KTrain||id==KCabin)&&colour.r<.29&&colour.b>colour.r+.067){
   c=mix(c,skylineReflection(reflect(-V,N),w,.073),.43);
   if(abs(N.z)>.5)interior=transitGlass(uv0,V,N);
   metal=.47;rough=.23;
 }else if(id==KLimewash||id==KMasonry||id==KOutcrop||id==KPorcelain||id==KRock){
   bool scan=id==KOutcrop;
   bool rock=id==KRock;
   bool courses=id==KMasonry;
   bool porcelain=id==KPorcelain;
   float layer=scan?12.:rock?15.:courses?9.:6.;
   // A continuous projection across the rock's curved faces. Abrupt changes
   // of dominant axis would introduce square seams in the bedding.
   if(rock)uv=vec2(w.z-.079*w.x,w.y+.19*w.x);
   vec2 surface=scan?uv0:uv*(courses?.231:rock?.156:.194);
   float broad=noise2(uv*.27+3.77);
   float detail=noise2(uv*1.53);
   float runoff=noise2(uv*vec2(3.37,.24)+.32*detail)*.58+
       noise2(uv*vec2(14.2,.59))*.23+noise2(uv*vec2(.47,.075))*.19;
   if(!scan){
     surface+=vec2(.071,-.063)*broad;
     if(courses)surface.y=uv.y*.231+.009*broad;
     if(rock)surface+=vec2(detail*.018,sin(.81*uv.x+uv.y)*.024);
   }
   vec3 base=texture(surfaces,vec3(surface,layer)).rgb;
   vec3 n=texture(surfaces,vec3(surface,layer+1.)).rgb*2.-1.;
   vec3 arm=texture(surfaces,vec3(surface,layer+2.)).rgb;
   float weather=smoothstep(.35,.83,.39*broad+.18*detail+.43*runoff);
   float grime=smoothstep(.53,.86,runoff)*(.52+.48*detail);
   float dry=dot(base,vec3(.3,.59,.11));
   if(scan){
     c=base*vec3(.887,.893,.89)*(.91+.11*broad);
     ao*=.69+.31*arm.r;
   }else if(courses||rock){
     float silt=smoothstep(.46,.76,.53*weather+.31*detail+.16*grain);
     c*=mix(vec3(dry),base,.62)*(courses?1.43:1.94);
     c*=.81+.26*broad+.16*detail;
     if(rock){
       vec3 strata=texture(surfaces,vec3(surface*2.31+1.3,15.)).rgb;
       c*=.813+.64*strata;
     }
     c=mix(c,c*vec3(.403,.644,.358),silt*.81);
     ao*=.28+.72*arm.r;
   }else{
     vec3 plaster=mix(vec3(dry),base,.17)*1.52;
     float breakage=porcelain?.18:.19+.72*weather;
     vec3 clean=texture(cement,uv*.413+vec2(.19,.07)).rgb;
     clean=vec3(dot(clean,vec3(.32,.5,.18)))*1.44;
     c*=mix(clean,plaster,breakage)*(.91+.15*broad);
     n.xy*=.25+.92*breakage;
     ao*=mix(1.,arm.x,breakage);
     if(porcelain){
       // Fine glazed mosaic with slightly proud, independently tilted tiles.
       vec2 tile=uv*vec2(5.84,10.4);
       float coverage=1.-smoothstep(.28,.81,max(fwidth(tile.x),fwidth(tile.y)));
       float joint=max(repeatStrip(tile.x,fwidth(tile.x),.043),repeatStrip(tile.y,fwidth(tile.y),.072))*coverage;
       float tint=roomHash(floor(tile))-.5;
       c*=1.-.39*joint+.114*tint*coverage;
       n.xy+=(fract(tile)-.5)*coverage*.069+vec2(.053,-.03)*tint*coverage;
       ao*=1.-.23*joint;
     }
   }
   c*=1.-grime*(scan?.11:.36);
   float seep=smoothstep(.36,.99,weather+.39*grime)*(.24+.76*damp);
   rough=clamp((porcelain?.36:arm.g)-seep*.25,.19,.96);
   c*=1.-.22*seep;
   N=reliefNormal(w,N,surface,n,(scan?.84:courses?.84:rock?1.04:.59)*(1.-.67*farFade));
 }else if(id==KIvy){
   float u=uv0.x*2.-1., t=uv0.y;
   bool petal=colour.r>.59;
   float halfSpan=petal?pow(max(0.,sin(pow(t,1.38)*3.14159)),.61)*.83:
     pow(max(0.,sin(pow(t,.68)*3.14159)),.85)*(.87+.102*cos(13.*t));
   if(abs(u)>halfSpan||t<.11*exp(-u*u*16.))discard;
   float vein=exp(-abs(u)*49.)+.48*exp(-abs(fract((t-abs(u)*.39)*5.)-.5)*25.);
   c*=.74+.3*t+.28*vein+.15*grain;
   N=normalize(N+vec3(.093*grain,.32*abs(u),u*.47));
   rough=.49-.18*rain;emit=petal?.172:.083;
   if(petal)c*=vec3(1.,.71+.37*t,.68+.54*t);
`,j0=14537918,V0=11164478,O0=7697515,X1=3891549;function n0(e,u,t=0){const c=(d,b,h=0)=>u.clone().add(t?p(t*h,b,d):p(d,b,-h));function r(d,b,h,m,v,x,k,y=n.Paint){e.box(c(d,b,h),t?x:m,v,t?m:x,k,y)}function a(d,b,h,m,v,x){e.quad(c(d-m/2,b,h),c(d+m/2,b,h),c(d-m/2,b+v,h),c(d+m/2,b+v,h),16777215,n.HomeGlass,void 0,x)}function s(d,b,h,m,v,x,k=.27,y=j0){const S=s0(x*4241+52),w=S()<.41?10263434:S()<.48?5596004:3883069;a(d,b,h+.02,m,v,x);for(const T of[-1,1])r(d+T*(m*.5+.065),b+v*.5,h+k*.5,.137,v,k,y,n.Limewash),r(d,b+(T===1?v+.072:-.072),h+k*.5,m+.41,.147,k+.12,y,n.Concrete);const M=m>2.5?4:m>1.45?3:2;for(let T=0;T<=M;T++)r(d+(T/M-.5)*m,b+v*.5,h+.057,.052,v,.072,w,n.Steel);r(d,b+v*(x%5===0?.29:.746),h+.052,m,.049,.064,w,n.Steel),r(d,b-.02,h+k+.05,m+.47,.066,.157,y,n.Concrete)}function i(d,b,h,m,v,x=A){for(const y of[0,v])e.tube(c(d-m*.5,b+y,h),c(d+m*.5,b+y,h),.029,x,n.Steel,6);const k=Math.ceil(m/.173);for(let y=0;y<=k;y++){const S=d+(y/k-.5)*m;e.tube(c(S,b,h),c(S,b+v,h),y%5?.012:.023,x,n.Steel,4)}}function o(d,b,h){r(d,b,h+.224,.925,.615,.43,13092279,n.Paint),r(d-.1,b,h+.445,.656,.567,.037,7502193,n.Steel),e.tube(c(d-.1,b,h+.465),c(d-.1,b,h+.478),.26,2370865,n.Steel,18,.26,!0),e.tube(c(d-.1,b,h+.47),c(d-.1,b,h+.49),.057,7502197,n.Steel,9,.057,!0);for(let m=-5;m<=5;m++)r(d-.1,b+m*.051,h+.493,.677,.018,.015,12435122,n.Steel);for(const m of[-1,1])r(d+.29*m,b-.348,h+.24,.048,.07,.56,j,n.Steel),e.tube(c(d+.29*m,b-.69,h),c(d+.29*m,b-.36,h+.44),.021,j,n.Steel,5);e.sag(c(d+.43,b-.18,h+.09),c(d+.66,b+.37,h),.266,.032,9601644),r(d+.33,b+.15,h+.442,.143,.054,.013,9850940)}function l(d,b,h,m,v=8815224){e.tube(c(d,b,h),c(d,b+m,h),.064,v,n.Steel,9);for(let x=.7;x<m;x+=2.86)e.tube(c(d,b+x,h),c(d,b+x+.112,h),.083,O0,n.Steel,9),r(d,b+x+.069,h*.5,.123,.066,h,j,n.Steel)}function f(d,b,h,m,v,x){const k=d-m/2,y=d+m/2,S=b-v*.36;e.quad(c(k,S,h+v),c(y,S,h+v),c(k,b,h),c(y,b,h),x,n.Paint),e.panel(c(k,S,h+v),c(y,S,h+v),-.105,x,n.Paint);for(let w=0;w<=10;w++){const M=k+m*w*.1;e.tube(c(M,S,h+v),c(M,b,h),.017,x,n.Paint,4)}for(const w of[k+.132,y-.132])e.tube(c(w,S-.47,h),c(w,S,h+v*.92),.023,j)}return{p:c,box:r,glass:a,reveal:s,bars:i,ac:o,pipe:l,canopy:f}}function A2(e,u,t,c,r,a){const s=(l,f)=>{const d=l<5?-1:1,b=(l<5?l:9-l)*Math.PI/8;return p(u+d*(r*.5-.67+.67*Math.cos(b)),t+f,c-.67*Math.sin(b))},i=a%7<2;for(let l=0;l<9;l++){const f=s(l,0),d=s(l+1,0);e.panel(f,d,.53,a%3?j0:12038809,n.Porcelain),e.panel(s(l,.02),s(l+1,.02),.09,V0,n.Porcelain),e.quad(f,d,p(f.x,t,c+.01),p(d.x,t,c+.01),O0,n.Concrete),e.tube(s(l,.53),s(l+1,.53),.036,O0,n.Steel,5),e.tube(s(l,1.11),s(l+1,1.11),.038,X1,n.Steel,6),i&&e.quad(s(l,.54),s(l+1,.54),s(l,3.23),s(l+1,3.23),Z,n.HomeGlass,void 0,a);const b=l===4?i?5:15:1;for(let h=0;h<b;h++){const m=s(l,.49).lerp(s(l+1,.49),h/b);e.tube(m,m.clone().add(p(0,i?2.74:.63)),i?.034:.016,i?j0:X1,n.Steel,4)}}const o=n0(e,p(u,t,c));o.box(0,.09,-.73,r,.18,1.5,j0,n.Porcelain);for(const l of[-1,1])o.box(l*r/2,.28,-.681,.125,.56,1.4,j0,n.Porcelain),e.tube(o.p(l*r/2,1.11),o.p(l*r/2,1.11,-1.4),.042,X1);if(!i&&a%3!==0){const l=s0(a*81);o.box(.54,.654,.52,1.34,.27,.32,a%4?9326130:O0,n.Limewash);for(let f=0;f<14;f++){const d=o.p(l()*1.23-.104,.78,.51),b=d.clone().add(p(l()*.43-.22,.14+l()*.39,l()*.37-.26));e.tube(d,b,.081+l()*.068,f%3?3691575:6647872,n.Stem,5,.013)}}}function G2(e,u,t){const c=n0(e,p(21,t,u-8)),r=c.p,a=c.box,s=155222;a(0,-28,-8,30,54,16,12037789,n.Limewash),a(0,-.68,-8,31.1,1.16,17.84,10061172,n.Concrete),a(0,5.88,-8,31.21,1.46,17.64,j0,n.Porcelain);for(const o of[-1,1]){const l=o>0?0:-16;a(0,2.41,l-o*1.68,30.52,5.51,.64,2305583),a(0,4.94,l+o*.88,31.87,.43,2.16,s,n.Porcelain),a(0,5.36,l+o*.81,32.04,.15,2.68,j0,n.Concrete),a(0,.07,l+o*.48,31.8,.53,2.33,V0,n.Porcelain);for(let f=0;f<16;f++){const d=f*1.89-14.175;c.glass(d,.44,l+o*.28,1.87,4.24,33+f),a(d-.943,2.55,l+o*.35,.089,4.41,.13,11710110,n.Steel),a(d,3.62,l+o*.36,1.89,.072,.11,j,n.Steel),f%4===0&&a(d,4.68,l+o*.89,1.56,.069,.186,16769452,n.Glow)}for(const f of[-14.68,-5.11,5.11,14.68])a(f,2.33,l-o*1.13,1.06,6.08,3.46,11182224,n.Concrete);a(o*15.4,5.19,-8,.59,.44,17.98,s);for(const f of[-13.54,-2.33])a(o*15.17,2.35,f,1.13,5.84,2.42,13484714,n.Porcelain);for(let f=0;f<4;f++)a(o*14.19,5.11,-11+f*1.89,1.94,.087,.18,16765834,n.Glow)}a(-7.14,2.55,1.37,11.44,2.86,.41,2436651,n.Steel),e.sign(r(-7.14,2.55,1.59),11.12,2.65,0,y0.rail);for(const o of[-11,-3])a(o,3.66,1.1,.12,2.34,.23,A,n.Steel);a(0,19.58,-8.58,29.72,26.11,14.84,12496272,n.Limewash),a(1.8,21.54,-5.74,4.23,30.14,12.26,11762265,n.Porcelain),a(-8.1,34.27,-8.45,13.44,3.34,14.06,12036502,n.Limewash),a(1.8,36.72,-5.74,4.66,.34,12.68,j0,n.Concrete);for(let o=0;o<18;o++){const l=6.61+o*1.624;c.glass(1.8,l+.27,.419,1.98,1.21,5+o),a(1.8,l+.21,.56,2.22,.115,.45,j0,n.Concrete);for(let f=-2;f<=2;f++)a(1.8+f*.497,l+.84,.5,.058,1.32,.13,j,n.Steel)}c.pipe(.34,6.38,.66,30.14),c.pipe(3.36,6.38,.69,30.14);const i=n0(e,p(6.12,t,u),-1);for(let o=-6;o<=8;o++){const l=o<0?o*3.24-1.11:6.57+o*3.24,f=o<0?0:o===8?-1.414:-1.16,d=82+10*o;for(let b=0;b<5;b++){if(o===8&&b>2)continue;const h=[-12.04,-7.19,-2.52,6.57,11.66][b],m=b===0||b===3,v=b===1||b===4?13746081:14865852;if(a(h,l+1.61,f+.215,m?4.6:4.01,3.24,.47,v,n.Porcelain),m)c.reveal(h,l+.27,f+.46,3.37,2.53,d+b,.207,O0),A2(e,21+h,t+l,u-8-f-1.64,4.5,d+b);else{const x=b===2?.22:.549;c.reveal(h,l+.81,f+.46,b===2?2.41:3.09,1.91,d+b,x),o>-4&&o<6&&(d+b)%3===1&&c.ac(h+.81,l+.33,f+.56),(d+b)%5===2&&c.canopy(h,l+2.97,f+.54,3.42,.83,o%2?X1:V0),(d+b)%4===1&&c.bars(h,l+.88,f+x+.6,3,.76,j)}}o<0&&c.reveal(1.9,l+.89,.042,2.39,1.89,d+7);for(let b=0;b<4;b++){const h=b*3.73-5.45;o===8&&b===0||(i.box(h,l+1.62,.132,3.52,3.24,.42,b===2?V0:j0,n.Porcelain),i.reveal(h,l+.72,.358,b===2?1.66:2.71,2.02,d+4+b,b%2?.27:.54),(b===2||o%3===b)&&i.ac(h,l+.314,.393),o%4===b&&i.canopy(h,l+2.93,.4,3.2,.94,b%2?X1:V0))}i.box(.19,l+.13,.427,14.87,.22,.61,O0,n.Concrete)}for(const o of[-3.62,.16,3.94])i.pipe(o,6.55,.61,29.22);for(const o of[-9.52,-5.03,9.18,14.04])c.pipe(o,6.51,.16,o<0?29:25.94);for(const[o,l,f]of[[-7.68,35.9,14.41],[9.31,32.7,11.17]]){a(o,l,-7.84,f,.45,17.79,j0,n.Concrete),a(o,l+.536,-7.81,f-.38,.63,16.96,O0,n.Limewash),c.bars(o,l+.78,.68,f-.41,.68,j);for(const d of[o-2.1,o+1.74])e.tube(r(d,l+.81,-5),r(d,l+2.39,-5),1.02,j,n.Steel,18,1.02,!0),e.tube(r(d,l+2.36,-5),r(d,l+2.71,-5),1.06,O0,n.Steel,18,.26,!0)}for(const[o,l]of[[-11,36.63],[3,36.56],[8,33.49]]){e.tube(r(o,l,-8),r(o,l+5.52,-8),.089,j,n.Steel,7,.041);for(const f of[-1,1])e.tube(r(o,l+4.36,-8),r(o+f*2.74,l,-8),.016,A),a(o+f*.413,l+3.97,-8,.2,1.52,.31,j0),a(o,l+3.67,-8,1.12,.073,.1,j)}}function F2(e,u,t){const c=u<0?1:-1,r=n0(e,p(u,t,57),c),{p:a,box:s}=r;s(0,-126,-1.65,17.5,239,7.84,11379855,n.Limewash),s(0,-2.56,-4.68,17.82,8.33,2.76,9780530,n.Porcelain);for(let o=0;o<7;o++){const l=-10.11-o*3.61;s(0,l+.091,1.46,18.47,.27,8.52,j0,n.Concrete);for(let f=0;f<5;f++){const d=(f-2)*3.36;r.reveal(d,l+.87,2.29,2.89,2.26,481+o*5+f,.56,12960431),(f===0||f===4)&&r.ac(d,l+.485,2.47)}if(o===0||o===2||o===5){s(0,l+.14,4.731,18.72,.43,3.7,12034431,n.Porcelain),r.bars(0,l+.28,6.52,18.52,1.11);for(const f of[-8.38,-4,0,4,8.38])e.tube(a(f,l-1.88,2.25),a(f,l-.04,5.99),.125,O0,n.Steel,6)}}for(const o of[-8.61,-5.1,5.1,8.61])s(o,-18.95,3,.391,24.6,1.76,V0,n.Porcelain);for(const o of[-7.36,3.86])r.pipe(o,-31,3.15,24.63);const i=n0(e,p(u,t,48.24));for(let o=0;o<5;o++){const l=-10.08-o*3.61;for(const f of[-3.9,-.96,1.19])i.reveal(f,l+.74,.04,1.78,2.13,114+5*o+Math.round(f),.28)}s(0,-6.45,.17,19.1,.58,13.97,O0,n.Concrete);for(const o of[-8.49,0,8.49]){for(const l of[-2.5,5.71])s(o,-2.39,l,.64,8.23,.78,j0,n.Concrete);for(const l of[-5.43,.55])s(o,l,1.72,.375,.32,9.18,V0,n.Steel);e.tube(a(o,-6,1.23),a(o,-2.33,5.71),.13,V0),e.tube(a(o,-2.43,5.71),a(o,.6,7.6),.16,V0);for(let l=0;l<6;l++){const f=1.8*l-3.2;e.tube(a(o,l%2?.35:1.48,f),a(o,l%2?1.48:.35,f+1.8),.072,j)}}for(const o of[-4.8,4.8]){e.tube(a(o-.196,-.84,-.67),a(o+.196,-.84,-.67),.86,7025697,n.Steel,19,.86,!0);for(let l=0;l<6;l++){const f=l*1.41-2.49;e.tube(a(o-.34,-.29,f),a(o+.34,-.29,f),.24,O0,n.Steel,12,.24,!0)}s(o,-5.99,1.42,7.58,.22,10.77,13020798,n.Concrete),s(o,-5.8,6.79,7.44,.13,.14,15444553);for(const l of[-2.84,2.84])s(o+l,.36,1.6,.23,.18,10.74,16769186,n.Glow),r.bars(o+l,-5.92,6.72,1.67,1.24,V0)}for(let o=0;o<24;o++){const l=(f,d,b=0)=>a(f-12,1.76+.0063*(f-12)**2+.027*d+b,d);e.quad(l(o,-7),l(o+1,-7),l(o,8.42),l(o+1,8.42),7041905,n.Steel);for(const f of[-7,8.42])e.panel(l(o,f),l(o+1,f),-.47,V0,n.Porcelain),e.tube(l(o,f,-.46),l(o+1,f,-.46),.054,j0);o%2===0&&e.tube(l(o,-7,-.2),l(o,8.42,-.2),.16,O0,n.Steel,4)}for(const o of[-12,12])s(o,2.43,.68,.13,.52,15.42,V0,n.Porcelain),s(o,2.22,.68,.17,.07,15.43,Z);for(const o of[-9.23,9.23]){s(o,-2.13,.42,.33,8.32,11.43,5717042,n.Porcelain);for(let l=0;l<4;l++){const f=l*2.13-3.12;s(o,-3.1,f,.42,4.17,1.97,2703174,n.Glass),s(o,-3.1,f,.56,4.24,.073,j)}for(const l of[-5.46,-.72,.25,.79,1.31])s(o,l,.59,.75,.136,11.34,j0,n.Steel)}i.box(0,-1.93,1.18,10.23,2.89,.65,4466977,n.Steel),e.sign(p(u,t-1.93,46.71),9.94,2.64,0,y0.cable);for(const o of[-4.6,4.6])i.box(o,-.23,1.22,.106,.94,.16,A),i.box(o,.25,1.41,.14,.089,.72,j),i.box(o,.18,1.78,.43,.116,.28,16764809,n.Glow)}const tt=e=>B.elevation(e)+10.8;function N2(e,u){const t=tt(u);u===110&&G2(e,u,t);const c=(s,i,o,l,f,d,b,h=n.Train)=>e.box(p(s,t+i,u+o),l,f,d,b,h);for(const s of[-2.1,2.1]){c(128,0,s,538,1.46,.87,10130310,n.Concrete),c(128,.68,s,538,.17,.9,6446421,n.Steel);for(const i of[-.5,.5])c(128,.06,s+i,538,.148,.12,A,n.Steel)}for(const s of[-1,1]){const i=(o,l,f=0)=>p(o,t+l,u+s*(3.08+f));c(-3,-.513,s*3.061,49,.148,1.018,7766147,n.Foundry);for(let o=-27;o<22;o+=2)e.tube(i(o,-.484,.366),i(o,.556,.366),.031,j),e.tube(i(o,-.542,.331),i(o,-.393,-1.262),.068,j),e.box(i(o,-.586,-.28),.171,.253,1.36,7688246,n.Foundry);for(const o of[-.064,.531])e.tube(i(-27,o,.366),i(21,o,.366),.034,j);for(const o of[-.711,-.866])e.tube(i(-27,o,-.312),i(21,o,-.312),.053,A)}c(128,-.28,0,538,.28,3.69,8683642,n.Concrete);for(let s=-4;s<14;s++){const i=s*29+7;if(!(u===110&&i>0&&i<50)){c(i,-123,0,1.65,242,1.89,11050379,n.Concrete),c(i,-1.46,0,2.8,1.46,6.5,10196878,n.Concrete);for(const o of[-1,1])c(i,-.777,o*2.1,2.31,.29,1.45,A,n.Steel),c(i,-1.44,o*3.24,2.01,.68,.095,12695712,n.Porcelain);c(i+.675,-19,-1.011,.162,34,.146,j,n.Steel);for(let o=0;o<9;o++)c(i,-3.61-o*3.35,0,1.72,.081,1.97,7894121,n.Concrete);for(const o of[-1,1])e.tube(p(i,t-4,u),p(i,t-1.71,u+o*2.39),.71,11247757,n.Concrete,6,.91)}}const r=(s,i,o)=>p(s,t+i,u+o);c(389,-118,0,26,226,19,4413029,n.Curtain);for(let s=0;s<6;s++)c(389,-5-s*3.43,0,28,.67,21,10723736,n.Concrete);c(390,-2.54,0,39,3.24,22,6712423,n.Concrete),c(401,6.9,0,6,16,19,5597036,n.Curtain);for(const s of[-1,1]){c(388,.13,s*6.8,36,1.97,5.23,12695971,n.Concrete),c(388,3.06,s*9.4,36,4.12,.21,4218992,n.Curtain);for(let o=0;o<10;o++)c(371+o*3.49,3.1,s*9.6,.25,6.1,.57,9279128,n.Steel);c(388,5.21,s*9.7,36,.41,.24,16429667,n.CoveLight);const i=(o,l)=>r(o,7.32-1.79*l*l,l*11.6*s);for(let o=0;o<6;o++){const l=o/6,f=(o+1)/6;e.quad(i(369,l),i(405,l),i(369,f),i(405,f),9279900,n.Steel),e.tube(i(369,l),i(369,f),.25,Z,n.Paint)}}const a=15789798;for(let s=0;s<6;s++){const i=s*11.85;c(i,2.73,-2.1,11.63,3.22,2.99,a),c(i,1.23,-2.1,11.38,.7,2.73,1478046),c(i,2.07,-2.1,11.65,.46,3.04,1351337),c(i,1.72,-2.1,11.65,.14,3.05,1662343),c(i,4.48,-2.1,7.68,.32,2.51,13028805),c(i,3.03,-2.1,11.69,1.54,3.03,2172714),s&&c(i-5.94,2.7,-2.1,.24,2.88,2.64,A);for(let o=-2;o<=2;o++){const l=i+o*2.1;if(Math.abs(o)===1){c(l,2.67,-2.1,1.32,2.75,3.08,14082783);for(const f of[-1,1])c(l+f*.292,3.06,-2.1,.46,1.47,3.09,A)}else c(l,3.09,-2.1,1.87,1.21,3.06,3756891),c(l,3.12,-2.1,.09,1.36,3.085,2240052)}if(!s||s===5){const o=s?1:-1;c(i+o*5.83,3,-2.1,.58,1.71,2.81,1387318),c(i+o*5.84,2.01,-2.1,.43,.45,2.66,1935774);for(const l of[-1,1])c(i+o*6.08,2.16,-2.1+l,.15,.22,.38,16770716)}}}function Yt(e,u,t){function a(s,i,o,l,f,d,b,h=1,m=0,v=0){const x=(k,y,S)=>u(s+k*l*.5*(y?h:1),i+f*y,o+S*d*.5+(y?S>0?-m:v:0));for(const k of[-1,1]){e.quad(x(k,0,-1),x(k,0,1),x(k,1,-1),x(k,1,1),b,n.Paint),e.quad(x(-1,0,k),x(1,0,k),x(-1,1,k),x(1,1,k),b,n.Paint);const y=k>0?1:0;e.quad(x(-1,y,-1),x(-1,y,1),x(1,y,-1),x(1,y,1),b,n.Paint)}}a(0,.23,0,1.72,.24,4.31,t,1.04),a(0,.47,0,1.8,.4,4.4,t,.96,.19,.14),a(0,.87,-.16,1.71,.58,3.03,1651521,.81,.72,.63),a(0,1.45,-.21,1.42,.09,1.74,t,.95,.09,.076);for(const s of[-1,1]){const i=s*.86,o=s*.7;for(const[l,f]of[[1.32,.63],[-.22,-.22],[-1.65,-1.04]])e.tube(u(i,.871,l),u(o,1.445,f),.043,t,n.Paint,5);a(s*.91,.92,.91,.237,.121,.185,t),a(s*.889,.671,.03,.019,.076,2.12,3230025),a(s*.56,.63,-2.169,.45,.14,.125,12265755),a(s*.56,.661,2.076,.51,.114,.128,16772305);for(const l of[-1.4,1.4])e.tube(u(s*.67,.315,l),u(s*.923,.315,l),.318,1513498,n.Rubber,12,.318,!0),e.tube(u(s*.926,.315,l),u(s*.935,.315,l),.174,11314070,n.Steel,10,.174,!0),e.tube(u(s*.936,.315,l),u(s*.94,.315,l),.088,j,n.Steel,6,.088,!0);a(0,.445,s*2.18,.41,.124,.055,3301769)}if(t===Me){a(0,1.533,0,.612,.169,.29,1150846,.87,.08,.08);for(const s of[-1,1])a(0,1.58,s*.123,.37,.073,.03,Z)}}const Me=16755977;function g2(e,u){const t=(c,r,a)=>p(B.xAt(u+a)+B.half(u+a)+1.65+c,B.track(u+a,B.half(u+a))+.145+r,u+a);Yt(e,t,Me);for(let c=-4;c<4;c++)e.quad(t(-1.45,0,c),t(1.96,0,c),t(-1.45,0,c+1),t(1.96,0,c+1),7828072,n.Asphalt),e.quad(t(-1.1,.017,c),t(-1.05,.017,c),t(-1.1,.017,c+1),t(-1.05,.017,c+1),Z,n.Paint)}function B2(e){const u=(t,c,r)=>p(37+t+5.27*Math.sin((r-664)*.031),-201-.062*(r-705)+c,r);for(let t=660;t<908;t+=4)for(const c of[-1,1]){e.quad(u(0,0,t),u(8*c,0,t),u(0,0,t+4),u(8*c,0,t+4),5526104,n.Paint),e.panel(u(c*8,-1.52,t),u(c*8,-1.52,t+4),2.19,11905433,n.Concrete);for(const r of[0,4,7.45]){const a=c*r,s=t+(r===4?2.4:4);e.quad(u(a,.028,t),u(a+.135,.028,t),u(a,.028,s),u(a+.135,.028,s),r?Z:Me,n.Paint)}t%20===0&&(e.tube(u(c*7.89,.58,t),u(c*7.89,7,t),.108,j,n.Steel,5),e.tube(u(c*7.89,7,t),u(c*6.27,7.4,t),.112,j,n.Steel,5),e.box(u(c*6.21,7.4,t),1.07,.29,.51,16762234,n.Glow),e.box(u(c*4,-24,t),2.27,46.23,2.68,10000520,n.Concrete),e.box(u(c*4,-1.74,t),8.51,1.18,4.7,9604740,n.Concrete))}for(let t=0;t<31;t++){const c=671+t*7.4+2*Math.sin(t*7.5),r=t%2?1:-1,a=t%4>=2?2:6;Yt(e,(s,i,o)=>u(r*(a+s),i,c+r*o),[Me,Z,4871256,9582636,3688787][t%5])}}const B1=7833226,Q1=12890778,K1=4345688,l1=2437690,L2=16760183;function ht(e,u,t,c){const r=Math.cos(c),a=Math.sin(c);return(s,i,o)=>p(e+s*r+o*a,u+i,t-s*a+o*r)}function L1(e,u=3){const t=[];for(let c=0;c<4;c++){const r=(c-1)*Math.PI/2;for(let a=0;a<=u;a++){const s=r+a*Math.PI*.5/u;t.push([(c<2?1:-1)*(1-e)+e*Math.cos(s),(c===0||c===3?-1:1)*(1-e)+e*Math.sin(s)])}}return t}const E2=Array.from({length:24},(e,u)=>[Math.cos(u*Math.PI/12),Math.sin(u*Math.PI/12)]),I2=[[-1,-.27],[-.83,-.69],[-.36,-1],[.52,-.93],[.84,-.65],[1,-.03],[.82,.68],[.23,1],[-.64,.76],[-1,.51]],V2=[[-1,-.59],[-.59,-1],[0,-.84],[.65,-1],[1,-.72],[1,.54],[.71,.91],[.13,1],[-.57,.96],[-1,.61]],O2=[[-1,-.71],[-.74,-1],[-.27,-1],[-.22,-.76],[.18,-.76],[.22,-1],[.86,-1],[1,-.8],[1,.77],[.72,1],[-.68,1],[-1,.68]];function mt(e,u,t,c,r=3.86,a=1.68){const s=([h,m],[v,x,k,y=0,S=0,w=0,M=0])=>{const T=Math.cos(w),G=Math.sin(w);return u(y+h*x*T+m*k*G,v+M*h,S-h*x*G+m*k*T)},i=h=>t.map(m=>s(m,h));let o=0,l=0;const f=(h,m,v,x)=>{o||(o=h[1],l=h[2]);const k=i(h),y=i(m);let S=c*161;for(let w=0;w<k.length;w++){const M=(w+1)%k.length,T=t[w][0]-t[M][0],G=t[w][1]-t[M][1],L=Math.max(1,Math.round(Math.hypot(T*o,G*l)/a));e.facade(k[w],k[M],y[w],y[M],v,x,S,L,u(0,0,0).y,r),S+=L}};return{sample:s,ring:i,side:f,cap:(h,m)=>{const v=i(h),x=s([0,0],h);for(let k=0;k<v.length;k++)e.quad(v[k],v[(k+1)%v.length],x,x,m,n.Paint)},band:(h,m,v,x,k=n.Paint)=>{const y=[...h];y[1]+=v,y[2]+=v;const S=[...y];S[0]+=m,f(y,S,x,k)}}}function We(e,u,t,c,r,a,s=!1){const i=ht(u.x,u.y,u.z,t),o=L1(.203);s&&o.push([-.5,-1.009],[-.22,-1.014],[.22,-1.014],[.5,-1.009]);const{sample:l,side:f,band:d,cap:b}=mt(e,i,o,a,3.74,1.57),h=s?17:12,m=w=>{const M=w/c,T=1+.085*Math.sin(M*Math.PI)-.102*M;return[w,r*T,r*(1.15-.133*M),Math.sign(a%2-.5)*1.13*M*M,-h*M*M,.014*M]},v=s?a%2?5272201:6721443:[7703702,5007739,5993861,7835801][a%4],x=c-5.21,k=s?15:10;for(let w=0;w<k;w++){const M=m(17+(x-17)*w/k),T=m(17+(x-17)*(w+1)/k);f(M,T,v,n.RiverGlass);for(const G of[-1,1]){for(const L of[-1,1]){const U=(C,P)=>l([G*P,L*1.021],C);e.quad(U(M,.72),U(M,.809),U(T,.72),U(T,.809),12960957,n.Paint);const z=(C,P)=>l([G*1.012,L*P],C);e.quad(z(M,.646),z(M,.783),z(T,.646),z(T,.783),7963525,n.Paint),s&&e.tube(U(M,.72),U(T,.72),.197,14138770,n.CoveLight,4)}for(const L of[-.46,.46]){const U=l([G*1.017,L],M),z=l([G*1.017,L],T);e.tube(U,z,.344,B1,n.Paint,4)}}}if(s)for(let w=7;w<x/3.74;w++){const M=m(w*3.74),T=L=>l([L,-1.016],M),G=L=>l([L,-1.048],M);e.quad(T(-.717),T(.717),G(-.717),G(.717),5791847,n.Paint),e.panel(G(-.717),G(.717),.165,12829370,n.Paint)}for(let w=39;w<x-8;w+=s?48.62:41.14)d(m(w),3.05,.413,l1),d(m(w+.36),.31,.65,9937312),d(m(w+2.94),.49,.55,12893353),w>c*.55&&d(m(w+1.26),.35,.62,14782030,n.CoveLight);if(s){const w=m(x-4.52),M=m(x+.43);for(const T of[-1,1]){const G=(U,z)=>l([T*1.032,U],z);e.quad(G(-.65,w),G(.65,w),G(-.65,M),G(.65,M),l1,n.Paint);for(let U=-8;U<=8;U++){const z=l([T*1.039,U*.079],w),C=l([T*1.039,U*.079],M);e.tube(z,C,.24,Q1,n.Paint,4)}const L=(U,z)=>l([U,T*1.039],z);e.tube(L(-.8,w),L(.8,w),.264,16235126,n.CoveLight,4)}}b(m(x),K1),d(m(x-.61),1.36,.19,10857131),d(m(x+.78),2.83,-.082,l1),d(m(x+3.5),.351,.038,Q1);const y=m(c-.65);for(let w=0;w<4;w++)d(m(c-3.28+w*.631),.21,.176,w===3?15122581:B1,w===3?n.CoveLight:n.Paint);b(y,l1);const S=[...y];if(S[1]*=.666,S[2]*=.74,d(S,2.38,0,B1),S[0]+=2.38,b(S,K1),s)for(const w of[-1,1]){const M=l([w*.57,-.61],S);e.tube(M,M.clone().add(p(0,3.14)),.078,B1),e.tube(M.clone().add(p(0,3.14)),M.clone().add(p(0,3.52)),.179,16732727,n.Glow,6)}}function D2(e){const u=ht(279,-224,369,.394),t=mt(e,u,L1(.317,5),173,4.27,2.47),c=(s,i,o)=>[s,i,o,0,3];t.side(c(-14,148,94),c(0,146,93),8616041,n.Concrete);for(let s=0;s<5;s++){const i=s*4.37,o=141-s*2.19,l=89-s*1.79,f=c(i,o,l),d=c(i+4.37,o,l);t.side(f,d,5335922,n.Bands),t.band(f,1.34,1.02,11840150),t.band(c(i+1.37,o,l),.347,.71,L2,n.CoveLight),t.cap(d,10000264)}for(const s of[-1,1])We(e,u(35.4*s,0,-42),.382+s*.111,344+s*1.19,19.7,s===1?23:24,!0),We(e,u(116*s,0,59),.421+s*.136,s<0?197:212,15.34,s===1?25:26);const r=s=>.00252*s*s;for(const[s,i]of[-84,-28,28,84].entries())We(e,u(i,0,r(i)+10),.394-.0032*i,254.4,16.14,28+s);const a=(s,i,o=1)=>u(s,261.7+10.8*Math.cos(i)*o,r(s)+17.3*Math.sin(i)*o);for(let s=-30;s<30;s++){const i=s*3.74;for(let o=0;o<18;o++){const l=o*Math.PI/9,f=(o+1)*Math.PI/9;if(e.facade(a(i,l),a(i+3.74,l),a(i,f),a(i+3.74,f),5466486,n.Bands,388+2*s,2,28,4.1),(o>8||s%2===0)&&e.tube(a(i,l,1.025),a(i,f,1.025),.237,s%4===0?14267016:9477804,s%4===0?n.CoveLight:n.Paint,5),(o===4||o===14)&&e.tube(a(i,l,1.031),a(i+3.74,l,1.031),.274,16101473,n.CoveLight,5),s===-30||s===29){const d=i+(s>0?3.74:0),b=u(d,261.7,r(d));e.quad(a(d,l),a(d,f),b,b,3623512,n.Curtain),e.tube(a(d,l),b,.165,K1,n.Steel,4)}}for(const o of[-1,1])e.panel(u(i,251,r(i)+11.9*o),u(i+3.74,251,r(i+3.74)+11.9*o),3.44,l1,n.Paint)}}const H2=[[316,854,54,45,319,.31,"ridge"],[361,781,44,46,288,.59,"terrace"],[486,874,50,43,279,-.35,"hotel"],[424,667,49,46,313,.43,"petal"],[536,813,43,42,286,-.66,"pin"],[550,689,52,43,254,.52,"dawn"],[422,529,39,46,263,.97,"lantern"],[588,487,56,49,313,.56,"twist"],[527,393,53,44,273,.59,"hotel"],[397,272,56,51,299,-.35,"dawn"],[326,175,42,38,255,.84,"lantern"],[518,244,53,47,317,1.15,"ridge"],[424,161,52,39,279,.63,"terrace"],[536,152,49,52,256,.97,"petal"],[578,70,55,42,322,-.53,"pin"],[462,44,46,39,238,.48,"hotel"],[345,3,54,42,284,.57,"twist"],[479,-108,43,47,275,-.31,"ridge"],[527,1016,59,43,281,.22,"petal"],[593,1154,41,38,229,.41,"lantern"],[647,600,45,51,271,.723,"ridge"],[661,356,52,56,277,.35,"terrace"],[611,296,41,53,246,-.293,"hotel"],[732,273,45,51,311,.216,"twist"],[454,596,38,37,223,.65,"hotel"],[286,548,39,34,206,.87,"dawn"],[348,505,32,41,221,.14,"hotel"],[454,347,47,41,276,.38,"petal"],[282,224,37,36,257,-.24,"ridge"],[281,65,34,33,232,.55,"terrace"],[250,1485,46,41,324,.51,"dawn"],[-26,1502,57,41,261,-.42,"twist"],[-219,1391,46,53,233,.67,"hotel"],[508,1451,65,45,262,-.76,"terrace"],[282,-79,41,34,282,.53,"petal"],[278,152,31,32,243,.22,"hotel"]],_2={dawn:V2,lantern:L1(.35),petal:E2,ridge:I2,pin:L1(.27,1),terrace:O2,twist:L1(.56),hotel:L1(.12,1)};function ot(e,u,t,c=-224){const[r,a,s,i,o,l,f]=u,d=s0(7113+t*607),b=ht(r,c,a,l),h=s/2,m=i/2,v=_2[f],x=f==="hotel"?3.26:3.7+.47*d(),{sample:k,ring:y,cap:S,band:w,side:M}=mt(e,b,v,60+t,x,1.42+d()*.54),T=[3040895,4552822,9674143,3754086,10520681,4490899,6123921,4020065],G=T[Math.floor(d()*T.length)]+t%7,L=[15905640,10406364,16768933,15702118][t%4],U=t%4===0?Q1:B1,z=f==="hotel"?n.Bands:f==="petal"||f==="ridge"?n.FlutedGlass:f==="terrace"?n.Fins:n.Office,C=d()>.5?1:-1,P=[],q=(K,N,I,H=0,J=0,D=0,$=0)=>P.push([o*K,h*N,m*I,H*h,J*m,D,$]),g=.65+.18*d();switch(q(-.03,1,1),f){case"dawn":q(.52,.94,1.07,-.08),q(.79,.91,.89,.034,0,.07),q(.92,.77,.79,.16,0,.076,C*9),q(1,.64,.553,.25,0,.084,C*12);break;case"terrace":for(const[K,N]of[[g-.16,1],[g,.812],[.873,.642],[.971,.43]]){const I=C*(1-N);q(K,N,.68+.32*N,I),q(K,N-.134,.61+.32*N,I+C*.124)}q(1,.296,.714,C*.694);break;case"petal":case"twist":for(let K=1;K<=12;K++){const N=K/12;f==="petal"?q(N,1-.14*N+.11*Math.sin(N*4),1-.038*N,.212*N*N,-.16*N*N,N*.17,(7.6+t%4)*N**6*C):q(N,1-.14*Math.sin(N*Math.PI),1-.1*N,0,0,C*N*.85,3.25*N**6)}break;case"ridge":q(.42,1.02,.93,.082),q(.84,.69,.91,.185,.04,-.11),q(1,.52,.74,.291,.11,-.19,C*(14.6+1.9*(t%4)));break;case"pin":q(.49,.88,.93),q(.83,.73,.81),q(.94,.56,.62),q(.96,.38,.46),q(1,.192,.326);break;case"hotel":q(g,1,1),q(g,.89,.94,-.106),q(.93,.89,.94,-.106),q(.93,.7,.83,-.066),q(1,.7,.83,-.066);break;case"lantern":q(.77,.829,.74),q(.802,.805,.72),q(.861,.978,.91),q(.965,.978,.91),q(1,.853,.866);break}const V=(K,N,I)=>Array.from({length:7},(H,J)=>(K[J]??0)*(1-I)+(N[J]??0)*I),F=x*(10+Math.floor(d()*8));for(let K=1;K<P.length;K++){const N=P[K-1],I=P[K],H=I[0]-N[0];if(H===0){M(N,I,K1,n.Paint);continue}M(N,I,G,z);const J=y(N),D=y(I);for(let $=0;$<v.length;$++){if(f==="petal"&&$%3||f==="twist"&&$%4||f==="lantern"&&$%3!==1)continue;const a0=J[$],d0=D[$],S0=f==="dawn"||f==="pin"?.358:.19;if(e.tube(a0,d0,S0,U,n.Paint,4),f==="pin"&&$%2===0||f==="twist"&&$%8===4){const P0=([o1,_1],n1)=>k([o1*1.024,_1*1.024],n1);e.tube(P0(v[$],N),P0(v[$],I),.164,L,n.CoveLight,4)}}for(let $=F;$<o-5;$+=F){if($<N[0]||$>=I[0])continue;const a0=V(N,I,($-N[0])/H),d0=f==="hotel"?2.61:1.74;w(a0,d0,.17,l1),a0[0]+=d0,w(a0,.52,.47,U),$>o*.47&&f==="lantern"&&w(a0,.36,.52,L,n.CoveLight)}if(f==="dawn"||f==="terrace"||f==="hotel"){const $=f==="dawn"?1:f==="hotel"?0:2,a0=($+1)%v.length,d0=(S0,P0)=>k([v[$][0]*(1-S0)+v[a0][0]*S0,(v[$][1]*(1-S0)+v[a0][1]*S0)*1.023],P0);for(let S0=0;S0<6;S0++){const P0=S0*.169;e.quad(d0(P0,N),d0(P0+.033,N),d0(P0,I),d0(P0+.033,I),U,n.Paint)}}}const R=P[P.length-1];S(R,K1);const O=[...R];O[0]-=f==="lantern"?9.22:4.19;const Y=[...O];Y[1]+=.26,Y[2]+=.26;const _=[...Y];_[0]=R[0];const W=f==="lantern"||f==="hotel"||f==="twist";if(M(Y,_,W?L:U,W?n.SkyLobby:n.Paint),w(R,.645,.63,L,n.CoveLight),f==="terrace"||f==="petal"||f==="pin"||f==="twist"){w(Y,.57,.46,L,n.CoveLight);const K=y(Y),N=y(_);for(let I=0;I<v.length;I++){const H=(I+1)%v.length,J=Math.ceil(K[I].distanceTo(K[H])/2.43);for(let D=0;D<J;D++)e.tube(K[I].clone().lerp(K[H],D/J),N[I].clone().lerp(N[H],D/J),.23,l1,n.Paint,4)}}if(f==="dawn"||f==="ridge"){const K=y(R),N=k([0,0],R).add(p(0,2.81));for(let H=0;H<K.length;H++){const J=(H+1)%K.length;e.quad(K[H],K[J],N,N,H%3===2?7900821:5071470,n.Steel),e.tube(K[H],N,.25,U,n.Paint,5),e.tube(K[H].clone().lerp(N,.28),K[J].clone().lerp(N,.28),.193,U,n.Paint,4),e.tube(K[H].clone().lerp(N,.64),K[J].clone().lerp(N,.64),.177,L,n.CoveLight,4)}const I=y(O);for(let H=0;H<K.length;H++){const J=(H+1)%K.length,D=Math.ceil(K[H].distanceTo(K[J])/1.83);for(let $=0;$<D;$++)e.tube(I[H].clone().lerp(I[J],$/D),K[H].clone().lerp(K[J],$/D),.164,K1,n.Steel,4)}}else{const K=[...R];if(K[1]*=.7,K[2]*=.73,f==="petal"||f==="twist"){const N=y(R),I=[...K];I[0]+=4.14,I[1]*=1.08,I[2]*=1.08;const H=y(I);for(let D=0;D<N.length;D++){const $=(D+1)%N.length;e.tube(H[D],H[$],.224,U,n.Paint,4),e.tube(N[D],H[$],.182,Q1,n.Paint,4),D%2===0&&e.tube(H[D],N[$],.155,K1,n.Steel,4)}const J=(D,$)=>{const a0=f==="petal"?Math.sqrt(1-D*D):Math.pow(1-D**4,.25);return k([D,$*a0*.91],I)};for(let D=-7;D<=7;D++){const $=D*.116,a0=Math.abs(D)<3;e.quad(J($-.056,-1),J($-.056,1),J($+.056,-1),J($+.056,1),a0?5797251:D%2?8489351:5002328,a0?n.Curtain:n.Steel),e.tube(J($,-1),J($,1),.207,U,n.Paint,4)}}if(w(K,3.86,0,B1),K[0]+=3.86,S(K,l1),f==="hotel"||f==="terrace"||f==="pin"){const N=k([.24,.32],K),I=N.clone().add(p(0,f==="pin"?23.5:8.44));e.tube(N,I,.419,$2,n.Steel,6,.088),e.tube(I,I.clone().add(p(0,.615)),.287,16729883,n.Glow,7)}}if(f==="hotel")for(const K of[-1,1])for(let N=2;N<o*g/x;N+=2){const I=N*x;for(const H of[-1,1]){const J=b(K*h*.19,I,H*(m+.62)),D=b(K*h*.855,I,H*(m+.62));e.panel(J,D,1.09,Q1,n.Paint),e.quad(J,D,b(K*h*.19,I,H*m),b(K*h*.855,I,H*m),l1,n.Paint)}}}const $2=8555146,Ue=14703399,R1=14999248,W2=1154,U2=-207,F1=104,Z2=.22;function Y2(e){const u=(c,r,a=0)=>p(c,r+U2,W2+c*Z2+a);for(let c=-22;c<40;c++){const r=c*12;for(const a of[-6.8,0]){for(const s of[a-.9,a])e.quad(u(r,s,-9),u(r+12,s,-9),u(r,s,9),u(r+12,s,9),8681577,n.Steel);for(const s of[-9,9]){const i=s*1.016;e.tube(u(r,a+.035,i),u(r+12,a+.035,i),.146,16756568,n.Trim,5),e.panel(u(r,a-.98,s),u(r+12,a-.98,s),1.21,Ue,n.Paint),e.tube(u(r,a-.79,s),u(r+12,a-.79,s),.21,Ue,n.Steel,5)}}for(const a of[-1,1]){const s=(i,o)=>u(r+i,o,8.71*a);for(const i of[0,12])e.tube(s(i,-6.97),s(6,-.52),.44,Ue,n.Paint,5),e.tube(s(i,-6.97),s(6,-.52),.46,11879706,n.Steel,4,.43);for(let i=0;i<12;i+=2)e.tube(s(i,0),s(i,1.29),.075,j,n.Steel,4);for(const i of[.5,1.2])e.tube(s(0,i),s(12,i),.077,R1,n.Steel,5);c%2===0&&(e.tube(s(0,0),s(0,5.6),.092,j),e.tube(s(0,5.6),u(r,6.3,a*6.93),.092,j),e.box(u(r,6.24,a*6.77),.48,.13,1.25,16765565,n.Glow))}c%5===0&&(r<0||r>=275)&&(e.box(u(r,-24),3.4,35,14.6,12104878,n.Concrete),e.box(u(r,-9),4.5,3.6,20,13814711,n.Concrete))}const t=[[-21,1,7.2,5.2],[-16,4,5.9,4.8],[-10,10.4,4.5,4.25],[-4,14,3.6,3.8],[6,15.1,3.05,3.58],[16,14.3,2.7,3.3],[28,11.8,2.55,3.1],[44,7,2.1,2.7],[57,2.22,2.04,2.54],[63,1.55,1.51,2.35],[91,1.16,1.01,1.78]];for(const c of[-1,1]){const r=([a,s,i,o],l)=>{const f=Math.PI/4+l*Math.PI*.5;return u(F1+Math.cos(f)*o*1.414,a,c*s+Math.sin(f)*i*1.414)};for(let a=1;a<t.length;a++)for(let s=0;s<4;s++){const i=t[a-1],o=t[a];e.quad(r(i,s),r(i,s+1),r(o,s),r(o,s+1),R1,n.Paint),e.tube(r(i,s),r(o,s),.096,16763525,n.Trim,5)}e.box(u(F1,91.2,c*1.15),1.71,.46,1.23,16535581,n.Glow);for(let a=0;a<12;a++)e.tube(u(F1,88-a*2.48),u(F1+c*(167-a*11.3),.3),.189,14444088,n.Cable,8)}e.box(u(F1,-25),11,16,19,R1,n.Paint),e.box(u(F1,-24.9),16,2.1,23,9081742,n.Concrete)}const Xt=-.20899,nt=51e-5,Ze=e=>9.2-nt*19*268+e*(Xt+nt*e);function X2(e){for(const u of[-1,1]){const t=57+u*4.8,c=i=>p(i,Ze(i),t);for(const i of[-.28,0,.28])for(let o=0;o<48;o++){const l=o*287/48-19;e.tube(c(l).add(p(0,0,i)),c(l+287/48).add(p(0,0,i)),i?.041:.069,A,n.Steel,6)}const r=(i,o,l)=>p(i,o+Ze(0),t+l),a=(i,o,l,f,d,b,h)=>e.box(r(i,o,l),f,d,b,h,n.Cabin),s=u===1?11413018:13382171;a(0,-4.67,0,6.1,1.48,3.01,s),a(0,-3.2,0,6.02,1.49,2.98,2242883),a(0,-2.41,0,6.29,.23,3.12,R1),a(0,-2.25,0,6.02,.18,2.92,s),a(0,-3.93,0,6.13,.14,3.05,15973713);for(const i of[-3.79,-2.78])a(0,i,0,6.06,.056,3.025,j);a(0,-4.971,0,6.15,.059,3.038,14528887);for(const i of[-.22,.22]){a(i,-3.21,0,.06,1.46,3.043,R1);for(const o of[-1.1,-.61,.61,1.1])e.tube(r(o,-.124,i-.042),r(o,-.124,i+.042),.194,j,n.Cabin,11,.194,!0)}a(0,-5.45,0,6.1,.17,2.97,A);for(let i=-3;i<=3;i++)a(i,-3.21,0,.078,1.51,3.04,R1);for(const i of[-1,1]){a(0,-3.21,i*.63,6.07,1.6,.078,R1),e.tube(r(i*1.36,-2.3,0),r(0,0,0),.098,A,n.Cabin),a(i*.7,.05,0,1.36,.27,.64,j);for(const o of[-2.42,2.42])a(o,-4.37,i*1.53,.31,.29,.06,Z)}e.sign(r(0,-4.64,-1.514),4.05,.98,0,y0.cable,n.CabinSign)}for(const u of[-19,268])F2(e,u,Ze(u))}function Q2({data:e}){const u=new Y1,t=new j1;for(let c=0;c<e.length;c+=12)u.expandByPoint(t.fromArray(e,c));return[u.min.toArray(),u.max.toArray()]}const J2=new Set([n.Concrete,n.Granite,n.Asphalt,n.Plaster,n.Tile,n.Steel,n.Glass,n.Plank,n.Paint,n.Rubber,n.Glow,n.Sign,n.Drain,n.Grid,n.Timber,n.Brick,n.Slate,n.Rock,n.Stone,n.Bank,n.Trim,n.RoadPaint,n.Tower,n.Limewash,n.Masonry,n.HomeGlass,n.Porcelain,n.Patina,n.Room,n.Print,n.Apartments,n.Curtain,n.Bands,n.Fins,n.Office,n.RiverGlass,n.FlutedGlass,n.SkyLobby]);function Qt({data:e,idx:u},t=.025){const c=[],r=(a,s)=>e[a]-e[s];for(let a=0;a<u.length;a+=3){const s=12*u[a],i=12*u[a+1],o=12*u[a+2];if(!J2.has(e[s+11]))continue;const l=r(i,s),f=r(i+1,s+1),d=r(i+2,s+2),b=r(o,s),h=r(o+1,s+1),m=r(o+2,s+2);(f*m-d*h)**2+(d*b-l*m)**2+(l*h-f*b)**2<(2*t)**2||c.push(e[s],e[s+1],e[s+2],e[i],e[i+1],e[i+2],e[o],e[o+1],e[o+2])}return new Float32Array(c)}const Jt=`
vec4 cityClip(vec3 w){
  vec3 p=basis*(w-eye);
  return vec4(p.xy/lens,((farZ+.06)*p.z-.12*farZ)/(farZ-.06),p.z);
}
`,z2=`
vec3 ridgeColour(vec3 w, vec3 n, vec3 view, vec2 ridge) {
  float layer=clamp((ridge.x-2.)/3.,0.,1.);
  float shoulder=1.-smoothstep(.0,.61,ridge.y);
  vec2 st=vec2(w.x*.73-w.z*.68,w.y*.97+.41*w.z+.32*w.x);
  vec2 wind=vec2(w.x*.68+w.z*.32,w.y*.63+w.z*.74);
  vec4 veil=textureLod(filmNoise,wind*.00093+st*.00067,1.2);
  vec4 rock=textureLod(filmNoise,st*.0046+veil.ba*.175,1.3);
  vec4 trees=textureLod(filmNoise,(st+wind*.39)*.016,.78);
  float sunward=pow(sat(dot(-view,sunset)),4.);
  float forest=.55*trees.g+.25*trees.b+.20*rock.b;
  float ridgeLight=dot(n,normalize(vec3(-.67,.42,.56)));
  float cut=smoothstep(-.13,.81,ridgeLight+.76*(rock.b-.5)+.43*(forest-.5));
  float ripples=clamp(.32+forest*.74+.39*(rock.a-.45)+.42*(veil.a-.53),.17,1.3);
  float light=(.09+.91*cut)*(.27+.73*shoulder)*(1.-.76*rain);
  vec3 hue=mix(vec3(.008,.026,.037),vec3(.026,.065,.067),ripples);
  vec3 sunHit=vec3(.125,.073,.033)*(.43+sunward)+vec3(.022,.026,.005);
  if(dusk<.5) {
    hue=mix(vec3(.016,.047,.046),vec3(.066,.116,.078),ripples);
    sunHit=vec3(.131,.136,.078);
  }
  vec3 c=hue*(.42+.45*ripples)+sunHit*light*ripples;
  // Humid air gathers below the crests. Break it into long banks, keeping
  // gaps between wisps and letting the sun edge just the highest shoulders.
  float pockets=veil.b*.65+veil.a*.35;
  float alt=w.y-(ridge.x-2.)*66.+31.;
  float h=alt-52.*(pockets-.52)-16.*(rock.a-.5);
  float band=exp(-abs(h+48.-29.*rain)*.032)*smoothstep(.30,.70,pockets);
  float fog=1.-smoothstep(-124.,27.,h);
  float gold=sunward*(1.-.79*rain);
  vec3 skyTint=dusk>.5 ? vec3(.186,.245,.331)+gold*vec3(.401,.138,.071) : vec3(.288,.392,.485);
  vec3 blue=dusk>.5 ? vec3(.126,.17,.24)+gold*vec3(.23,.084,.045) : vec3(.223,.302,.398);
  vec3 back=mix(blue,skyTint,layer*layer);
  c=mix(c,back,layer*.68);
  c=mix(c,skyTint,clamp(.012+.259*fog+.388*band+rain*.066,0.,.71));
  c+=vec3(.195,.092,.033)*gold*cut*exp(-ridge.y*23.)*(.24+.76*forest);
  return max(c,vec3(.0));
}
`,e3=`
vec3 vesselColour(vec3 w,vec3 n,vec3 view,vec2 detail,vec3 colour){
  int surface=int(detail.y+.5);
  if(surface==KPrint){
    vec3 letters=texture(surfaces,vec3(colour.rg,5.)).rgb;
    return pow(letters,vec3(2.12))*mix(.91,1.12,dusk);
  }
  if(surface==KWater){
    float bubbles=textureLod(filmNoise,w.xz*.079-vec2(.015,.062)*clockTime,1.).g;
    if(bubbles<.54-.17*detail.x) discard;
    return mix(vec3(.088,.146,.169),vec3(.49,.63,.61),bubbles*detail.x)*mix(1.,.57,dusk);
  }
  vec3 albedo=pow(colour,vec3(2.15));
  vec3 sky=mix(vec3(.44,.52,.59),vec3(.197,.28,.388),dusk)*(.89+.36*n.y);
  vec3 lit=mix(vec3(1.57,1.39,1.11),vec3(.42,.207,.093),dusk);
  vec3 source=dusk>.5?normalize(vec3(.72,.32,.69)):sun;
  vec3 rgb=albedo*(sky+lit*max(0.,dot(source,n))*(1.-.84*rain));
  if(surface==KGlass||surface==KHomeGlass){
    float v=sat((detail.y-float(surface))*2.5);
    vec3 r=reflect(-view,n);
    float glint=pow(sat(dot(r,sunset)),13.);
    rgb=mix(vec3(.008,.022,.036),vec3(.083,.167,.248),sat(.21+1.4*r.y+.23*v));
    rgb+=glint*vec3(.34,.164,.057)*(1.-.6*rain);
    if(surface==KHomeGlass){
      float pane=floor((detail.x*.78+w.x*.71)*1.25);
      float seat=roomHash(vec2(pane,floor(w.y*.32)));
      float interior=mix(.086,.9,smoothstep(.12+.24*seat,.44+.13*seat,v))*(.4+.6*seat);
      float sill=smoothstep(.02,.10,abs(v-.76));
      rgb+=albedo*interior*mix(.04,1.31,dusk)*mix(.42,1.,sill);
    }
    rgb*=.28+.72*smoothstep(.0,.13,min(v,1.-v));
  }else if(surface==KGlow){
    rgb+=albedo*mix(.18,1.87,dusk);
  }else if(surface==KGrid){
    float groove=.5+.5*cos(detail.x*20.+w.x*12.);
    rgb*=.73+.35*groove;
  }else if(surface==KPaint||surface==KSteel){
    float wear=textureLod(filmNoise,vec2(detail.x+w.x,w.y)*.029,1.3).b;
    rgb*=.84+.22*wear;
    rgb+=vec3(.057,.065,.072)*pow(1.-sat(dot(view,n)),3.)*(.74+.31*wear);
  }else if(surface==KBanner){
    rgb+=albedo*.37;
  }
  return rgb*mix(.45,1.,smoothstep(-233.,-231.26,w.y));
}
`,t3=Object.keys(n).filter(e=>isNaN(+e)).map(e=>"const int K"+e+"="+n[e]+";").join(`
`);function Gt(e){const u=t=>t.replace(/\bid(==|!=)K(\w+)\b/g,(c,r,a)=>{const s=n[a];return typeof s=="number"&&!e.has(s)?String(r==="!="):c});return{vertexShader:u(eo),fragmentShader:u(to)}}const zt=`#define CITY 1
`+_t+t3+`
varying vec3 worldPos,N0,colour;
varying vec2 uv0;
varying vec3 elevation;
varying float enclosure;
flat varying int id;
uniform float rideZ;
float trainLead(float z,float t){return -28.+102.*sin((t-(z<300.?7.:60.))*.12);}
`,eo=zt+Jt+`
uniform vec4 streetField[200];
attribute vec3 tint;
attribute float kind;
void main(){
  vec3 w=position;
  N0=normal;
  #ifdef USE_INSTANCING
    int skin=int(kind+.5);
    if(skin==KPassenger||skin==KStroller){
      float phase=clockTime+instanceMatrix[3].z*5.17;
      bool moving=skin==KStroller;
      float stride=phase*.437;
      float walk=sin(stride*14.)*abs(cos(stride));
      float joint=uv.x;
      bool leg=joint==3.||joint==4.;
      float y=leg?.932:1.365;
      float a=leg?walk*(joint==3.?-.342:.342):joint>4.?walk*(joint==5.?.26:-.26):.036*sin(phase*1.371);
      float b=joint==1.?.247*sin(phase*.721):.026*cos(phase);
      a*=uv.y;b*=uv.y;
      mat2 pitch=mat2(cos(a),sin(a),-sin(a),cos(a));
      mat2 turn=mat2(cos(b),sin(b),-sin(b),cos(b));
      w.y-=y;w.yz=pitch*w.yz;w.y+=y;w.xz=turn*w.xz;
      N0.yz=pitch*N0.yz;N0.xz=turn*N0.xz;
      if(moving){
        float angle=3.14159*smoothstep(-.198,.198,cos(stride));
        mat2 spin=mat2(cos(angle),sin(angle),-sin(angle),cos(angle));
        w.xz=spin*w.xz;
        N0.xz=spin*N0.xz;
        w.z+=1.84*sin(stride);
        w.y+=.012*walk*walk;
      }
    }
    w=(instanceMatrix*vec4(w,1.)).xyz;
    mat3 transform=mat3(instanceMatrix);
    N0=transform*(N0/vec3(dot(transform[0],transform[0]),dot(transform[1],transform[1]),dot(transform[2],transform[2])));
  #endif
  colour=tint; id=int(kind+.5); uv0=uv;
  if(id==KPassenger||id==KStroller)id=KResident;
  float time=clockTime;
  #ifndef USE_INSTANCING
  ${q2}
  #endif
  if(id==KLinen){
    w.xz+=vec2(.077,.017)*sin(w.z*2.5+w.y*1.74+time*2.68);
  }
  if(id==KIvy || id==KFabric || id==KBanner || id==KLeaves || id==KVine){
    float gust=sin(w.x*2.71+w.z*1.67+time*3.28)+.45*sin(w.z*6.87+time*4.31);
    w.xz+=vec2(.049,.023)*gust*(1.+.55*rain)*(id==KBanner?uv.x:id==KIvy?uv.y*.21:uv.y);
  }
  if(id==KCabin||id==KCabinSign){
    float t=cos(time*.087+.48);
    float x=124.5+(w.z<57.?-1.:1.)*140.*t;
    w.x+=x;w.y+=x*(${nt}*x+(${Xt}));
  }
  if(id==KCable) w+=N0*clamp(distance(eye,w)*.00065-.118,0.,.23);
  if(id==KTrain) w.x+=trainLead(w.z,time);
  if(id==KBoat){
    // The crossing eases into the berth without reversing the ship.
    float run=uv.x;
    float progress=tanh(.018*(time-62.-8.*sin(abs(run)*6.4)));
    uv0.x=position.z;
    w.z+=run*progress;
    if(abs(uv.y-float(KWater))<.5){
      #ifdef RIVER_PASS
        gl_Position=vec4(2.);return;
      #endif
      uv0.x=1.-progress*progress;
    }else{
      w.y+=.059*sin(run+time*1.58);
    }
  }
  if(id==KBird){
    float seed=floor(tint.b*255.+.5)-48.;
    float t=smoothstep(-11.-seed,6.,rideZ-w.z);
    w+=vec3(sin(seed*1.6)*5.,6.2+cos(seed*.94)*2.,12.)*t;
    w.y+=.115*sin(clockTime*23.+seed)*smoothstep(0.,.27,t)*uv.y;
  }
  if(id==KSpray){
    if(rain<.5){gl_Position=vec4(2.);return;}
    w.y-=mod(time*6.+w.x*.17+w.z*15.,2.03);
  }
  worldPos=w;
  int i=int(clamp(floor(w.z)-floor(rideZ)+60.,0.,198.));
  vec4 profile=mix(streetField[i],streetField[i+1],fract(w.z));
  elevation=vec3(w.x-profile.x,w.y-profile.y,profile.z);
  enclosure=profile.w;
  if(w.z<rideZ-55.||w.z>rideZ+138.)elevation=vec3(100.,30.,3.);
  #ifdef RIVER_PASS
    if(id==KWater){gl_Position=vec4(2.,2.,2.,1.);return;}
    w.y=-466.-w.y;
  #endif
  gl_Position=cityClip(w);
}`,o3=`
float sat(float x){return clamp(x,0.,1.);}
float roomHash(vec2 p);
float noise2(vec2 p){
  vec2 q=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(roomHash(q),roomHash(q+vec2(1,0)),f.x),mix(roomHash(q+vec2(0,1)),roomHash(q+1.),f.x),f.y);
}
`,to=zt+`
uniform sampler2D cement,cementN,granite,graniteN,asphalt,asphaltN,boards,signs;
uniform highp sampler2DArray surfaces;
#ifndef RIVER_PASS
uniform sampler2D riverImage;
#endif
${o3}
float occlusion(float z){
  float covered=max(max(smoothstep(350.,353.,z)-smoothstep(368.,371.,z),smoothstep(567.,570.,z)-smoothstep(580.,583.,z)),smoothstep(608.,611.,z)-smoothstep(625.,629.,z));
  float built=smoothstep(112.,156.,z)-smoothstep(589.,608.,z)+smoothstep(891.,903.,z)-smoothstep(945.,964.,z);
  float open=smoothstep(491.,510.,z)-smoothstep(551.,571.,z);
  return (1.-.49*built+.37*open)*(1.-covered*.56);
}
${P2}
${To}
${v2}
${K2}
${z2}
${e3}
void main(){
 vec3 w=worldPos,N=normalize(N0), V=normalize(eye-w);
 #ifdef RIVER_PASS
   if(w.y<-232.97)discard;
   V=normalize(vec3(eye.x,-466.-eye.y,eye.z)-w);
 #endif
 if(dot(N,V)<0.)N=-N;
 vec3 flatN=N;
 float dist=distance(w,eye), farFade=smoothstep(36.,104.,dist);
 if(id==KBoat || (id==KMountain && uv0.x>1.5)){
   vec3 riverRGB;
   if(id==KBoat)riverRGB=vesselColour(w,N,V,uv0,colour);
   else riverRGB=ridgeColour(w,normalize(N0),V,uv0);
   #ifdef RIVER_PASS
     float haze=1.-exp(-dist*mix(.00046,.00141,rain));
     riverRGB=dusk>.5?eveningAir(riverRGB,dist,-V):mix(riverRGB,vec3(.262,.342,.417),haze);
     gl_FragColor=vec4(sqrt(riverRGB*.67),1.);
   #elif defined(REAL)
     gl_FragColor=vec4(riverRGB,1.);
   #else
     gl_FragColor=vec4(sqrt(riverRGB*.48),1.);
   #endif
   return;
 }
 vec3 axis=abs(N);
 bool horizontal=axis.y>.62;
 vec2 uv=horizontal?w.xz:axis.x>axis.z?vec2(w.z,w.y):w.xy;
 vec3 c=colour,interior=vec3(0.);
 float rough=.72,metal=0.,ao=1.,water=0.,emit=0.;
 float sky=mix(occlusion(w.z),enclosure,.32);
 float edge=abs(elevation.x)-elevation.z;
 float baseShade=smoothstep(-.32,2.66,elevation.y);
 float kerb=smoothstep(.04,1.18,abs(edge));
 if(id!=KTower&&id!=KWater&&id!=KMountain){
    ao*=mix(.46+.54*kerb,1.,baseShade);
    ao*=mix(.73,1.,max(1.-smoothstep(-.2,1.2,edge),baseShade));
 }
 float damp=max(rain,.83*dusk)*smoothstep(.11,.47,sky);
 float grain=noise2(uv*7.3);
 if(w.z>90. && abs(elevation.x)<16. && (w.z<962.||elevation.x<0.)){
  float shelter=(1.-smoothstep(2.72,4.31,elevation.y))*smoothstep(.72,2.28,edge);
  float shed=step(1035.,w.z)*(1.-step(1083.,w.z))*step(elevation.x,0.);
  damp*=1.-.91*max(shelter,shed*smoothstep(.15,1.84,edge)*(1.-smoothstep(3.53,4.53,elevation.y)));
 }
 bool facade=id==KTower||id==KCurtain||id==KApartments||id==KOffice||id==KBands||id==KFins||id==KRiverGlass||id==KFlutedGlass||id==KSkyLobby;
 bool curtain=facade&&!horizontal&&id!=KTower&&id!=KApartments;
 vec2 grid=(id==KTower||id==KCurtain)?(uv*vec2(id==KTower?.39:.63,.302)+vec2(0.,100.)):uv0;
 vec2 footprint=fwidth(grid);
 if(facade){
   sky=1.;
   if(!horizontal&&!curtain)apartmentSkin(c,metal,rough,emit,w,V,N,grid,footprint);
   else c*=.84;
 ${C2}
 ${m2}
 }else if(id==KFilmSign){
    // Film atlas pixels were stored bottom-up by textures.py.
    c=texture(surfaces,vec3(uv0.x,1.-uv0.y,5.)).rgb;
    emit=.38+.96*rain;
 }else if(id==KFilmAC){
    c*=texture(surfaces,vec3(uv0,5.)).rgb;
    metal=.41;rough=.46;
 }else if(id==KTenement){
    vec2 q=fract(uv0);
    float row=rand(floor(uv0)+vec2(17.,3.));
    vec2 d=abs(q-vec2(.5,.518));
    float pane=1.-smoothstep(.0,.012,max(d.x-.372,d.y-.296));
    float frame=1.-smoothstep(.0,.012,max(d.x-.415,d.y-.32));
    c*=.61+.23*grain+.19*row+.11*noise2(uv*vec2(1.,.14));
    c*=1.-.64*frame;
    float bars=max(repeatStrip(uv0.x-.5,fwidth(uv0.x),.037),repeatStrip(uv0.y-.69,fwidth(uv0.y),.024));
    c=mix(c,vec3(.123,.215,.291)*(.66+.68*row)*(1.-.75*bars),pane);
    rough=.52-.25*pane;metal=.36*pane;
 }else if(id==KSprig){
    vec4 leaf=texture(surfaces,vec3(uv0,4.));
    if(leaf.a<.43)discard;
    c*=leaf.rgb*1.08;
    N=normalize(N*.69+(vec3(noise2(uv*8.),grain,noise2(uv*6.))-.5)*1.28+vec3(0,.25,0));
 }else if(id==KFoliage){
    float foliage=noise2(uv*9.)*.63+grain*.37;
    if(foliage<.44+.13*(1.-abs(dot(N,V))))discard;
    c*=.46+foliage;
 }else if(id==KPaper){
    c*=.8+.2*step(.118,fract(uv0.y*10.));
    emit=.49+rain*1.32;
 }else if(id==KShopWindow){
    c*=.84;
    emit=.45+rain*.77;
 }else if(id==KBulb){
    emit=.78+rain*1.55;
 }else if(id==KTrim){
    c=mix(vec3(.824,.81,.75),colour,.36);
 }else if(id==KRoadPaint){
    c*=.86+.14*grain;
    water=damp*.37;
    rough=.36;
 }else if(id==KTheatre){
   vec2 wall=horizontal?uv:vec2(uv.x+w.y*(axis.x>axis.z?-.181:.098),w.y);
   vec2 unit=wall*vec2(.512,.458);
   vec2 fw=fwidth(unit);
   float seam=max(repeatStrip(unit.x,fw.x,.037),repeatStrip(unit.y,fw.y,.034));
   float rib=repeatStrip(unit.x*.2,fw.x*.2,.017);
   float shade=noise2(wall*.116);
   float pane=mix(.5,rand(floor(unit)),1.-smoothstep(.33,1.,max(fw.x,fw.y)));
   c*=.76+.18*shade+.17*pane;
   c=mix(c,skylineReflection(reflect(-V,N),w,.18),.24);
   c*=1.-.57*max(seam,rib);
   c*=.65+.35*smoothstep(-224.,-197.,w.y);
   metal=.13;rough=.24;
   emit=.19+.19*rain;
 }else if(id==KMural){
   vec3 ink=texture(signs,uv0).rgb;
   float wear=noise2(uv*4.2)*.54+.46*noise2(uv*18.);
   c=mix(ink,vec3(.58,.48,.38),.55*smoothstep(.7,.94,wear));
   c*=texture(cement,uv*.67).rgb*1.08+.32;
   rough=.89;emit=.19;
 }else if(id==KInscription){
   c=texture(signs,uv0).rgb;
   rough=.58;
 }else if(id==KBronze){
   c*=.83+.24*grain;metal=.72;rough=.29;
 }else if(id==KCrown){
   vec2 pos=2.*uv0-1.;
   float thickness=noise2(uv0*9.6+w.xz*.35);
   float detail=noise2(uv0*25.+w.xz*.63);
   float leaf=.48*thickness+.33*detail+.19*noise2(uv0*56.+w.xz);
   if(dot(pos,pos)>.12+1.08*leaf)discard;
   N=normalize(vec3(pos.x*.31,pos.y*.66+.48,-.51));
   c*=(.4+.83*leaf+.11*detail)*(.66+.46*uv0.y);
   emit=.095;
 }else if(id==KCable){
   c=mix(c,vec3(.51,.49,.46),smoothstep(195.,450.,dist)*.5);
 }else if(id==KMountain){
   float ravine=noise2(vec2(w.x+w.z*.41,w.z)*.023+noise2(w.xz*.013)*.49);
   c*=.48+.37*noise2(w.xz*.118)+.44*ravine+.19*grain;
   c=mix(c,vec3(.37,.415,.426),.21*(1.-smoothstep(-115.,38.,w.y)));
   // Distant tree cover softens the thin triangles of the river ridges.
   // Vary the canopy with broad spurs and shade the valley floor in haze.
   float ridge=smoothstep(374.,681.,dist);
   vec3 hill=normalize(vec3(-w.x,0.,522.-w.z)+vec3(.0,768.,.0));
   vec3 canopy=vec3(ravine-.5,.17*(grain-.5),noise2(w.xz*.026)-.5);
   N=normalize(mix(N,normalize(hill+.48*canopy),.94*ridge));
   c*=mix(1.,.77+.46*noise2(w.xz*.012),ridge);
   sky=.76;
 }else if(id==KWater){
   float wave=noise2(w.xz*vec2(.42,1.72)+clockTime*vec2(.33,.7));
   float wave2=noise2(w.xz*vec2(.089,.38)+clockTime*.17);
   N=normalize(N+vec3(wave-.5,0.,wave2-.5)*.39);
   c=mix(vec3(.225,.244,.211),vec3(.52,.506,.37),.42*wave+.28*wave2);
   sky=.96;rough=.19;metal=.31;
${R2}
 }else if(id==KConcrete||id==KGranite||id==KPlaster||id==KTile||id==KAsphalt){
   vec2 st=uv*.48;
   vec3 t,n,arm;
   if(id==KAsphalt){
     st*=.87;
     t=texture(asphalt,st).rgb;n=texture(asphaltN,st).rgb;arm=texture(surfaces,vec3(st,2.)).rgb;
     t=mix(t,vec3(dot(t,vec3(.26,.63,.11))),.64)*vec3(.62,.67,.716);
   }else if(id==KGranite||id==KTile){
     t=texture(granite,st).rgb;n=texture(graniteN,st).rgb;arm=texture(surfaces,vec3(st,1.)).rgb;
     t*=id==KTile?vec3(.86,.86,.86):vec3(1.05,1.08,1.09);
   }else if(id==KPlaster){
     st*=.51;
     t=texture(surfaces,vec3(st,18.)).rgb;n=texture(surfaces,vec3(st,19.)).rgb;arm=texture(surfaces,vec3(st,3.)).rgb;
     t=mix(vec3(dot(t,vec3(.36,.5,.14))),t,.28)*1.11;
     vec2 weatherUV=uv*.189+.09*noise2(uv*.42);
     float wear=smoothstep(.33,.75,noise2(uv*.37)*.5+noise2(uv*vec2(2.6,.32))*.5);
     vec3 weathered=texture(surfaces,vec3(weatherUV,6.)).rgb;
     t=mix(t,mix(vec3(dot(weathered,vec3(.33,.49,.18))),weathered,.21)*1.42,.72*wear);
     n=mix(n,texture(surfaces,vec3(weatherUV,7.)).rgb,.66*wear);
     t*=1.-.17*noise2(vec2(uv.x*3.8,uv.y*.24));
   }else{
     t=texture(cement,st).rgb;n=texture(cementN,st).rgb;arm=texture(surfaces,vec3(st,0.)).rgb;
   }
   float stain=noise2(uv*.362)*.61+noise2(uv*1.57)*.39;
   c*=t*(.82+.29*stain);
   rough=max(.3,arm.g);ao*=arm.r;
   if(id==KPlaster){
     c*=.8+.21*grain;
     c=mix(c,vec3(.148,.174,.098),(.47+.27*stain)*(1.-smoothstep(.1,1.72,elevation.y+.47*stain)) );
     c*=.94+.11*noise2(uv*.64);
   }
   n=n*2.-1.;
   vec3 tangent=horizontal?vec3(1,0,0):axis.x>axis.z?vec3(0,0,1):vec3(1,0,0);
   vec3 bitan=horizontal?vec3(0,0,1):vec3(0,1,0);
   N=normalize(N+(tangent*n.x+bitan*n.y)*(1.-farFade)*.82);
   if(horizontal){
     // The asphalt crown drains to irregular pools beside the gutters.
     vec2 drainage=vec2(elevation.x,w.z);
     float pool=.55*noise2(drainage*vec2(1.62,.61))+.32*noise2(w.xz*vec2(4.3,1.87))+.13*grain;
     pool+=.135*(1.-smoothstep(.19,.98,abs(edge+.32)));
     water=damp*(.14+.64*smoothstep(.61,.81,pool)+.13*stain);
     if(dusk>.5){
       float wet=smoothstep(.499,.68,pool+.085*noise2(w.xz*.75));
       water=damp*(.32+.25*grain+.42*wet);
       if(id==KConcrete && w.z<=58.) water*=.69;
       if(id==KAsphalt){
         if(w.z>90.){
          vec2 resurfaced=vec2(elevation.x*.33,w.z*.197);
          resurfaced+=.059*noise2(w.xz*4.)+.023*grain;
          vec2 cell=abs(fract(resurfaced)-.5);
          float margin=max(cell.x-.247,cell.y-.279);
          float repave=step(.731,rand(floor(resurfaced)))*(1.-smoothstep(-.018,.014,margin));
          c*=mix(vec3(1.),vec3(.72,.71,.685)*(.66+.34*smoothstep(-.054,-.013,-margin)),repave);
          water*=1.-.39*repave;
          float seam=abs(noise2(w.xz*vec2(1.3,.4)+.166*grain)-.513);
          c*=1.-.434*(1.-smoothstep(.003,.014,seam))*smoothstep(.51,.68,noise2(w.xz*.36));
         }
         float track=smoothstep(.19,.75,abs(mod(abs(elevation.x)+.18,1.85)-.96));
         c*=vec3(.98,1.,1.03)*(.88+.19*track);
       }
       if(id==KTile && edge<.04){
         vec2 q=vec2(elevation.x/.614+.5*mod(floor(w.z/.276),2.),w.z/.276);
         float stone=rand(floor(q));
         vec2 seam=.5-abs(fract(q)-.5);
         c*=mix(vec3(.81,.84,.9),vec3(1.,.936,.839),stone)*(.79+.39*stone)*(.72+.28*smoothstep(.0,.033,min(seam.x,seam.y*.46)));
       }
     }
     c*=.78+.25*kerb;
     c*=1.-.24*(1.-kerb)*grain;
     c*=.85+.19*noise2(w.xz*vec2(3.5,.18));
     c*=1.-.21*damp;
     N=normalize(mix(N,flatN,water*.72));
     rough=mix(rough,.19,water);
     if(id==KGranite && ((w.z>=218.&&w.z<342.)||(w.z>=898.&&w.z<957.))){
        vec2 u=vec2(w.x*1.3+floor(w.z*2.5)*.47,w.z*2.5);
        c*=vec3(.84,.81,.74)*(.73+.41*grain)*(.78+.3*rand(floor(u)));
        c*=.44+.56*smoothstep(.006,.027,abs(fract(u.x)-.5));
     }
     if(id==KGranite){
       ao*=.46+.54*smoothstep(0.,.27,uv0.y);
       c*=vec3(.96,1.,1.043)*(.82+.18*smoothstep(.04,.66,uv0.y));
     }
     if(id==KConcrete&&w.z<91.&&edge<.02){
       // Waterproof roof seams, faded paint and repair patches.
       vec2 tile=vec2((w.x+.42)*.37,w.z*.249);
       tile+=.0017*(grain-.5);
       float slab=roomHash(floor(tile));
       vec2 joint=abs(fract(tile-.5)-.5);
       float repairs=smoothstep(.41,.61,noise2(w.xz*.61)*.61+noise2(w.xz*2.8)*.22+grain*.17);
       vec3 worn=texture(surfaces,vec3(w.xz*.203+.05*stain,6.)).rgb;
       c*=vec3(.932,.947,.978)*(.916+.119*slab)*(.821+.151*grain+.153*stain);
       c*=mix(vec3(1.),vec3(dot(worn,vec3(.42,.75,.27))),.45*repairs);
       c*=.65+.35*smoothstep(.0007,.004,min(joint.x,joint.y*1.49));
       ${j2}
       float paint=smoothstep(.26,.6,grain*.52+noise2(w.xz*61.)*.48);
       if(abs(edge+.18)<.05&&fract(w.z*.39)<.82)c=mix(c,vec3(.96,.6,.146),.86*paint);
       float arrow=w.z+abs(elevation.x)*.54;
       if(w.z>3.&&w.z<32.&&fract(arrow*.076)<.04&&abs(elevation.x)<1.04)c=mix(c,vec3(.98,.758,.271),paint*.82);
     }
     if(id==KTile)c*=vec3(1.02,1.12,1.18);
   }else c*=1.-.14*damp;
 }else if(id==KTimber){
   vec2 u=vec2(uv.x*2.9,uv.y*.45);
   float veins=noise2(u*3.+noise2(u*1.9)*.8);
   c*=.59+.63*veins+.2*grain;
   c*=.54+.74*texture(boards,uv*.43).rgb;
   c*=1.-damp*.19;rough=.6-damp*.26;
 }else if(id==KSlate){
   vec2 pitch=vec2(w.z*5.,w.x*4.4);
   float roll=.35+.65*abs(sin(pitch.x*3.14159));
   c*=.44+.38*roll+.19*grain+.21*noise2(uv*1.31);
   c*=.72+.28*smoothstep(.0,.11,fract(pitch.y));
   rough=.68-damp*.38;
 }else if(id==KStone||id==KBrick){
   vec2 u=uv*vec2(1.03,2.69);
   if(id==KBrick)u*=2.85;
   u+=vec2(noise2(uv*12.3)-.5,noise2(uv*6.7)-.5)*.054;
   u.x+=floor(u.y)*.493;
   vec2 cell=fract(u),df=min(cell,1.-cell);
   float relief=smoothstep(.019,.077,min(df.x*2.36,df.y));
   float stain=noise2(uv*.84)+.27*noise2(uv*3.2)+.14*grain;
   c*=texture(cement,uv*.75).rgb*(1.07+.35*grain);
   c*=.5+.62*stain;
   c*=.84+.29*roomHash(floor(u));
   c*=.55+.45*relief;
   vec3 ns=texture(cementN,uv*.94).rgb*2.-1.;
   ns.xy+=(cell-.5)*vec2(.47,1.3)*(1.-relief);
   N=reliefNormal(w,N,uv,ns,.63);
   float moss=smoothstep(.71,1.24,stain+.19*grain-.14*relief);
   c=mix(c,vec3(.137,.206,.071)*(.52+.87*grain),moss*.78);
   c*=1.-.28*damp;
 }else if(id==KLantern){
   c*=.71+.29*pow(abs(cos(uv0.x*43.9823)),.41);
   c*=.73+.27*abs(dot(V,N));
   c*=.87+.13*abs(sin(w.y*137.));
   emit=.51+rain*1.3;
   rough=.53;
 }else if(id==KVine){
   c*=.64+.36*grain+.34*uv0.y;
   c*=.7+.42*smoothstep(.04,.43,abs(uv0.x-uv0.y));
   rough=.37;emit=.12;
 }else if(id==KGlass){
   vec3 R=reflect(-V,N);
   vec2 u=uv*vec2(.72,.42);
   float blinds=noise2(floor(u)*.733);
   float vert=repeatStrip(u.x,fwidth(u.x),.058);
   float lintel=repeatStrip(u.y,fwidth(u.y),.064);
   vec3 reflection=skylineReflection(R,w,.087);
   vec3 inside=mix(vec3(.064,.081,.083),vec3(.42,.362,.28),smoothstep(.57,.79,blinds));
   c=mix(inside,reflection,.38+.42*pow(1.-abs(dot(N,V)),2.));
   c+=vec3(.036,.066,.073);
   c*=.83+.23*blinds;
   c*=1.-.51*max(vert,lintel);
   emit=.19+.28*rain*blinds;metal=.43;rough=.21;
 }else if(id==KStem){
   c*=.53+.56*noise2(w.xz*74.+w.y*3.);
 }else if(id==KFruit){
   c*=(.7+.47*N.y)*(.93+.13*grain);rough=.52;emit=.09;
 }else if(id==KSign||id==KCabinSign||id==KScroll){
   vec2 p=uv0;
   c=texture(signs,p).rgb;
   emit=id==KCabinSign?.34:id==KScroll?.56+rain*.9:.38+rain*.96;
 }else if(id==KSteel||id==KGrid||id==KDrain){
   c*=.84+.24*grain;
   metal=.62;rough=.48-.22*rain;
   if(id==KGrid)c*=.71+.29*smoothstep(.18,.36,fract((horizontal?w.x:w.y)*16.));
   if(id==KDrain){
     c*=.5+.5*step(.28,fract(w.z*9.));
     c+=damp*vec3(.06,.14,.15)*(.54+.46*sin(23.*w.z-19.*clockTime));
     water=damp;
   }
 }else if(id==KBank){
   float t=w.z/${g1};
   vec2 cut=vec2(elevation.x*.37+rand(vec2(floor(t),4.)),fract(t)*.13+floor(t)*.187);
   vec3 wood=textureGrad(boards,cut,dFdx(vec2(elevation.x*.37,t*.13)),dFdy(vec2(elevation.x*.37,t*.13))).rgb;
   float seam=repeatStrip(t,fwidth(t),.042);
   float line=abs(elevation.x)/max(1.,elevation.z);
   float wear=smoothstep(.05,.38,abs(line-.61)+.12*grain);
   float rubber=abs(line-.683+.043*sin(w.z*.92));
   c*=1.-.369*(1.-smoothstep(.011,.066,rubber))*smoothstep(.32,.72,noise2(w.xz*1.2));
   c*=wood*(1.58+.34*grain)*mix(.81,1.,wear)*(1.-.72*seam);
   c*=1.-.22*damp;
   rough=.58-.28*damp; water=.37*damp;
 }else if(id==KPlank){
   c*=texture(boards,uv*.39).rgb*1.21;
   c*=.71+.29*smoothstep(.0,.056,fract(w.z*4.8));
   rough=.74-.37*damp;water=damp*.34;
 }else if(id==KGlow){emit=.58+rain*1.9;}
 else if(id==KBanner){
   c=mix(c,vec3(1.,.96,.84),step(.7,fract(uv0.y*4.+abs(uv0.x-.5))));
 }else if(id==KLinen){
   c*=.87+.13*grain;
   rough=.89;emit=.061;
 }else if(id==KLeaves){
   c*=.68+.52*uv0.y;
   emit=.15;
 }else if(id==KSpray){c=vec3(.64,.85,.92);emit=.24;}
 else c*=.9+.16*grain;
 vec3 sc=shadow(w+flatN*sign(dot(flatN,sun))*.024);
 sc.z-=.00032;
 float shadowing=1.;
 float bound=max(abs(sc.x-.5),abs(sc.y-.5));
 if(bound<.5 && abs(sc.z-.5)<.5){
   shadowing=lightAt(sc);
   if(filtering>.5){
     vec2 e=vec2(shadowStep*1.13,0.);
     shadowing=(shadowing*2.+lightAt(sc+e.xyy)+lightAt(sc-e.xyy)+lightAt(sc+e.yxy)+lightAt(sc-e.yxy))/6.;
   }
   shadowing=mix(shadowing,sky,smoothstep(.33,.49,bound));
 }else shadowing=sky;
 #ifdef REAL
 vec3 rider=movingUV(w+flatN*.012);
 if(max(abs(rider.x-.5),abs(rider.y-.5))<.49 && abs(rider.z-.5)<.49)
   shadowing*=.21+.79*step(rider.z-.00074,textureLod(dynamicMap,rider.xy,0.).r);
 #endif
 if(id!=KMountain){
   float directLight=districtLight(w,flatN);
   shadowing=min(shadowing,.055+.945*directLight);
   ao*=.83+.17*directLight;
 }
 // Project the moving trains onto the course under each running beam.
 if(horizontal && elevation.y<3. && abs(elevation.x)<6. && sun.y>.01){
   float station=w.z<300.?110.:615.;
   float rise=(station==110.?${(tt(110)+2.66).toFixed(3)}:${(tt(615)+2.66).toFixed(3)})-w.y;
   vec2 ray=w.xz+sun.xz*rise/sun.y;
   float lead=trainLead(station,clockTime);
   float car=(1.-smoothstep(34.,36.,abs(ray.x-lead-29.63)))*(1.-smoothstep(1.18,1.87,abs(ray.y-station+2.1)));
   shadowing*=1.-.82*car*step(.1,rise);
 }
 // A curtain wall has its own illumination. The dusk model also replaces
 // the entire daylight result, including the wet paving highlights.
 float nv=max(.025,dot(N,V));
 vec3 rgb;
 if(curtain){
   rgb=curtainWall(w,flatN,V,grid,footprint,colour,shadowing,id);
 }else{
 vec3 albedo=pow(max(vec3(0.),c),vec3(2.17));
 if(dusk<=.5){
 float nl=max(0.,dot(N,sun));
 vec3 H=normalize(V+sun);
 float nh=max(0.,dot(H,N)),vh=max(0.,dot(V,H));
 vec3 f0=mix(vec3(id==KCrown?.005:.035),albedo,metal);
 vec3 F=f0+(1.-f0)*pow(1.-vh,5.);
 float a2=pow(clamp(rough,.18,.99),4.);
 float denom=nh*nh*(a2-1.)+1.;
 float k=(rough+1.)*(rough+1.)*.125;
 vec3 spec=.25*F*a2/(denom*denom*mix(nv,1.,k)*mix(nl,1.,k));
 vec3 ambient=mix(vec3(.235,.193,.157),vec3(.394,.507,.62),N.y*.5+.5);
 ambient=mix(ambient,vec3(.44,.54,.64)*(.84+.29*N.y),rain);
 ambient*=.49+.51*sky;
 if(facade)ambient*=.84;
 if(w.z>599. && w.z<636. && elevation.y<6.){
   float lit=smoothstep(600.,606.,w.z)-smoothstep(627.,634.,w.z);
   float pools=.48+.52*cos((w.z-1.)*1.0472);
   ambient+=vec3(.21,.49,.62)*lit*(.2+pools*.44);
   float strip=exp(-abs(abs(elevation.x)-2.38)*1.62);
   ambient+=vec3(1.42,.58,.096)*lit*pools*strip;
 }
 if(id==KAsphalt)ambient+=vec3(.075,.094,.126);
 if(id==KTile||id==KAsphalt||id==KGranite){
   float store=smoothstep(386.,396.,w.z)-smoothstep(482.,498.,w.z);
   float pool=smoothstep(.18,1.,sin(w.z*1.047+.53)+.32*grain);
   float glow=max(smoothstep(214.,226.,w.z)-smoothstep(335.,350.,w.z),smoothstep(896.,910.,w.z)-smoothstep(1070.,1080.,w.z));
   ambient+=vec3(.9,.362,.064)*glow*pool*smoothstep(-1.86,.38,edge)*(.18+.96*rain);
   ambient+=vec3(.82,.33,.09)*store*pool*smoothstep(-2.2,.4,edge)*(.34+.66*rain);
 }
 ambient+=vec3(.072,.039,.018)*(1.-sky);
 rgb=ao*albedo*ambient*(1.-.44*metal)+albedo*emit;
 rgb+=((1.-metal)*(1.-F)*albedo+min(spec,vec3(2.6)))*nl*shadowing*vec3(2.25,1.92,1.47)*mix(1.,.076,rain);
 rgb+=vec3(.48,.61,.72)*(.014+pow(1.-nv,4.)*.21)*(water+.44*metal)*sky;
 if(rain>.0 && (id==KGranite || id==KTile || id==KAsphalt || id==KConcrete)){
   // Wet paving picks up alternating pools of warm light from hanging lamps.
   float cliff=smoothstep(666.,675.,w.z)-smoothstep(841.,849.,w.z);
   float street=max(smoothstep(214.,226.,w.z)-smoothstep(335.,350.,w.z),smoothstep(896.,910.,w.z)-smoothstep(1070.,1080.,w.z));
   float side=cliff>0.?elevation.x-elevation.z:edge;
   float streak=noise2(w.xz*vec2(6.7,1.44)+N.xz*.81);
   float spread=exp(-abs(side+.63+N.x*.81)*(1.44+.71*streak));
   float period=cliff>0.?3.:6.;
   float pool=.5+.5*cos(6.283*(w.z+N.z*.41)/period);
   float glow=spread*mix(.15,1.42,pool)*(.26+water*streak*2.4);
   rgb+=vec3(.15,.045,.009)*glow*rain*max(street,cliff)*max(N.y,0.);
 }
 }else{
${Ko}
 }
 }
 rgb+=interior;
 ${T2}
 #ifdef RIVER_PASS
   float haze=1.-exp(-dist*mix(.00046,.00141,rain));
   rgb=dusk>.5?eveningAir(rgb,dist,-V):mix(rgb,vec3(.262,.342,.417),haze);
   gl_FragColor=vec4(sqrt(max(rgb,vec3(0.))*.67),1.);
   return;
 #else
 if(id==KWater){
   vec3 view=basis*(w-eye);
   vec2 proj=view.xy/view.z/lens*.5+.5;
   float fine=noise2(w.xz*vec2(1.27,3.87)+clockTime*vec2(.21,.38))-.5;
   vec2 fineWave=vec2(N.x*.023+fine*.004,N.z*.053+fine*.014);
   vec2 ripple=fineWave*(.42+.81*rain)*(1.-.71*smoothstep(50.,180.,dist));
   vec3 mirrored=texture(riverImage,proj+ripple).rgb;
   mirrored*=mirrored/.67;
   float clarity=.33+.46*pow(1.-nv,2.);
   float silt=noise2(w.xz*vec2(.071,.21)+vec2(.04,.16)*clockTime);
   vec3 body=mix(vec3(.056,.062,.045),vec3(.118,.116,.077),silt);
   if(dusk>.5){
      body=vec3(.012,.049,.082);
      clarity=.51+.4*pow(1.-nv,2.);
   }
   rgb=mix(body+rgb*.22,mirrored,clarity)*(.87+.18*silt+.081*fine);
 }
 #endif
 #ifdef REAL
 gl_FragColor=vec4(rgb,1.-water);
 #else
 gl_FragColor=vec4(sqrt(rgb*.48),1.-water);
 #endif
}
`,o0=3432290,c0=4543321,L0=12293994,u0=8605746,t1=11875874,oo=16763009,f0=10721667,m1=(e,u,t=0)=>B.xAt(e)+u*(I0(e)+t);function ae(e,u,t){let c=-1/0;for(let r=-t;r<=t;r+=.25)c=Math.max(c,m1(e+r,u)*u);return c*u}function R0(e,u,t,c,r,a=0,s=!1,i=n.Enamel){const o=l=>{const f=l*Math.PI/16,d=t*Math.sin(f),b=t*Math.cos(f);return u.clone().add(a===1?p(0,b,d):a===2?p(d,0,b):p(d,b,0))};for(let l=0;l<32;l++)e.tube(o(l),o(l+1),c,s&&l%8<2?Z:r,i,9)}function no(e,u,t){const c=r=>u.clone().add(p(0,r));e.tube(u,c(.126),.162,c0,n.Foundry,12,.154,!0),e.tube(c(.105),c(t),.096,o0,n.Enamel,12,.045);for(const r of[.26,.91,t-.15])e.tube(c(r),c(r+.068),r>1?.071:.104,c0,n.Foundry,12);e.tube(c(t),c(t+.356),.143,16765850,n.Bulb,8,.215,!0);for(let r=0;r<4;r++){const a=p(Math.sin(r*1.571),0,Math.cos(r*1.571));e.tube(c(t).addScaledVector(a,.154),c(t+.369).addScaledVector(a,.229),.016,o0)}e.tube(c(t+.354),c(t+.539),.333,o0,n.Enamel,8,.079,!0),e.light(c(t+.074),oo,2.4,5.5)}function A0(e,u,t,c,r,a,s,i,o=!1){const l=u.p,f=o?-a*.5:a*.5;u.box(t,c+s/2,r,a+.046,s+.052,.049,c0,n.Enamel),e.sheet(l(t-f,c,r+.028),l(t+f,c,r+.028),l(t-f,c+s,r+.028),l(t+f,c+s,r+.028),16777215,n.Handbill,i)}function y1(e,u,t,c,r,a){for(const s of[-1,1]){const i=t+s*a*.38;u.box(i,c+.219,r,.081,.438,.521,c0,n.Foundry),e.tube(u.p(i,c+.185,r-.209),u.p(i,c+.942,r-.301),.031,o0),e.tube(u.p(i,c+.283,r+.188),u.p(i,c+.611,r+.188),.024,o0),u.box(i,c+.621,r,.065,.05,.456,o0,n.Enamel)}for(let s=0;s<4;s++)u.box(t,c+.446,r-.194+s*.13,a,.055,.119,L0,n.Oak);for(let s=0;s<3;s++)u.box(t,c+.595+.127*s,r-.189-s*.018,a,.11,.072,L0,n.Oak)}function pt(e,u,t,c=o0){const r=a=>u.clone().add(p(0,-t-a));e.tube(u,r(.025),.016,A),e.tube(r(0),r(.136),.074,c,n.Enamel,18,.246),e.tube(r(.124),r(.147),.248,Z,n.Enamel,18),e.tube(r(.134),r(.213),.057,oo,n.Bulb,9,.068,!0),e.light(r(.33),16759666,1.91,4.26)}function ao(e,u,t,c,r,a){const{p:s}=u;e.tube(s(t-a/2,c,r),s(t+a/2,c,r),.049,j,n.Foundry,10);for(let i=0;i<a*7;i++){const o=t-a*.496+i*.619%1*a*.992;e.tube(s(o,c-.072,r),s(o,c-.136-.033*(i%4),r),.005,11253688,n.Spray,3)}}const k1=14391661,n3=10111800,W1=3156774,a3=3223084,T1=15459022;function at(e,u,t,c=n.Resident,r=12){const a=(i,o)=>{const l=o*2*Math.PI/r;return p((i[3]??0)+i[1]*Math.cos(l),i[0],(i[4]??0)+i[2]*Math.sin(l))},s=u.map((i,o)=>Array.from({length:r},(l,f)=>a(u[Math.min(u.length-1,o+1)],f).sub(a(u[Math.max(0,o-1)],f)).cross(a(u[o],f+1).sub(a(u[o],f-1))).normalize()));for(let i=1;i<u.length;i++){const o=u[i-1],l=u[i];for(let f=0;f<r;f++){const d=(f+1)%r;e.patch([a(o,f),a(o,d),a(l,f),a(l,d)],[s[i-1][f],s[i-1][d],s[i][f],s[i][d]],t,c)}}}function h0(e,u,t,c,r,a,s=n.Paint,i=10){const o=[],l=i<10?5:8;for(let f=0;f<=l;f++){const d=Math.PI*(f/l-.5),b=Math.max(.005,Math.cos(d));o.push([u.y+c*Math.sin(d),b*t,b*r,u.x,u.z])}at(e,o,a,s,i)}function se(e,u,t,c,r=1){const a=new O1,s=c==="reader",i=c==="cook"||c==="aunt",o=s?-.423:0,l=c==="fan"||c==="mechanic",f={cook:15257499,fan:13322546,mechanic:4350576,reader:13028282,aunt:4621954,press:4999483,walker:8010030}[c],d=s?6703161:3489866,b=(y=0,S=0,w=0)=>p(y,S+o,w),h=(y,S,w,M,T,G=n.Resident,L=10)=>h0(a,y,S,w,M,T,G,L),m=(y,S,w,M,T=w,G=n.Resident)=>a.tube(y,S,w,M,G,10,T,!0);for(const y of[-1,1]){const S=p(y*.142,.112,s?.368:y*.073),w=p(.137*y,.482,s?.414:.059+y*.06),M=b(y*.091,.938);h(S.clone().add(p(0,-.052,.05)),.066,.056,.143,a3),m(S,w,.069,d,.089,n.Cotton),m(w,M,.089,d,.107,n.Cotton),h(w,.09,.087,.096,d,n.Cotton)}const v=[[.827,.108,.108],[.866,.204,.131],[.955,.197,.149],[1.02,.19,.135,.008,.012],[1.06,.198,.145,0,.017],[1.12,.174,.128,-.006,.022],[1.263,.201,.148,-.01,.052],[1.362,.228,.124,0,.063],[1.405,.19,.109,0,.061],[1.456,.073,.074,0,.064]];for(const y of v)y[0]+=o;at(a,v,f,n.Cotton,18),m(b(0,1.384,.058),b(0,1.546,.078),.062,k1,.057);for(const y of[-1,1])m(b(y*.098,1.442,.103),b(y*.047,1.366,.189),.026,f,.017,n.Cotton);if(c==="cook"||c==="mechanic"){for(const y of[-1,1])m(b(y*.078,1.43,.14),b(y*.121,1.28,.191),.019,2310737,.023,n.Cotton);a.quad(b(-.185,.736,.151),b(.185,.736,.151),b(-.139,1.316,.206),b(.139,1.316,.206),2374471,n.Cotton),a.quad(b(-.096,.913,.174),b(.096,.913,.174),b(-.084,1.024,.185),b(.084,1.024,.185),4285044,n.Cotton)}const x=[[1.465,.021,.027,0,.159],[1.484,.061,.073,0,.132],[1.537,.086,.096,0,.106],[1.581,.091,.101,0,.1],[1.622,.092,.103,0,.095],[1.67,.086,.088,0,.082],[1.702,.031,.046,0,.081]];for(const y of x)y[0]+=o;at(a,x,k1,n.Resident,20);const k=s?8946552:c==="aunt"?5518889:W1;if(h(b(0,1.643,.064),.103,.093,.112,k,n.Resident,14),h(b(0,1.576,.012),.091,.084,.067,k),i){h(b(0,1.637,-.048),.073,.075,.071,k);for(const y of[-1,1])h(b(y*.081,1.628,.104),.03,.056,.065,k),m(b(y*.085,1.627,.132),b(y*.088,1.555,.124),.014,k,.005),h(b(y*.092,1.527,.092),.008,.009,.009,14267753)}if(c==="fan"){for(const y of[-1,1]){m(b(.088*y,1.444,.124),b(0,1.341,.198),.013,15913356,.012,n.Cotton);for(const S of[0,.028])m(b(y*.116,1.433,.087+S),b(y*.222,1.395,.086+S),.009,T1,.009,n.Cotton)}h(b(-.108,1.304,.181),.032,.038,.012,16636314,n.Cotton),m(b(-.122,1.312,.195),b(-.097,1.3,.195),.006,11152154),m(b(-.027,1.257,.204),b(.034,1.257,.204),.012,T1),m(b(.034,1.254,.205),b(-.012,1.132,.165),.013,T1)}if(c==="aunt"){for(let y=0;y<5;y++)h(b(0,1.289-y*.067,[.202,.195,.171,.159,.159][y]),.01,.01,.01,T1);for(const y of[-1,1])m(b(y*.084,1.425,.145),b(y*.073,1.327,.188),.029,14208664,.008,n.Cotton),h(b(.037*y,1.568,.207),.034,.027,.006,4663067),h(b(.037*y,1.568,.212),.029,.022,.004,12092769),m(b(.015*y,1.572,.214),b(0,1.572,.213),.004,4663067)}if(l){const y=c==="fan"?15381830:2569270;h(b(0,1.668,.086),.112,.091,.129,y,n.Cotton,16),h(b(.008,1.649,.191),.107,.012,.096,y,n.Cotton,18),h(b(0,1.76,.083),.014,.009,.014,y)}for(const y of[-1,1]){h(b(y*.092,1.556,.078),.014,.032,.018,k1);const S=c==="aunt"?.217:.196;h(b(.037*y,1.567,S),.016,.006,.006,15850182,n.Resident,8),h(b(.036*y,1.567,S+.004),.007,.006,.005,W1,n.Resident,8),h(b(.049*y,1.545,.186),.028,.013,.008,14191461,n.Resident,9),m(b(.019*y,1.571,S+.003),b(.052*y,1.571,S-.002),.0029,W1,.002),m(b(.014*y,1.587,.198),b(.063*y,1.591,.174),.005,W1,.003),m(b(0,1.514,.204),b(.024*y,1.519,.195),.0038,n3,.0026),(s||c==="mechanic")&&(h(b(.04*y,1.57,.203),.031,.018,.008,2696482,n.Resident,8),m(b(.088*y,1.578,.094),b(.067*y,1.571,.201),.003,W1))}m(b(0,1.576,.194),b(0,1.542,.212),.008,k1,.013);for(const y of[-1,1]){const S=c==="fan"&&y===1,w=b(y*.193,1.344,.062),M=c==="walker"?b(.243*y,1.052,.033):c==="press"?b(.292*y,1.26,.207):S?b(.442,1.23,.093):b(y*.265,1.097,.171),T=c==="walker"?b(.244*y,.813,.086):c==="press"?b(.109*y,1.539,.27):S?b(.481,1.509,.218):s?b(y*.186,1.063,.417):c==="cook"?b(y*.131,y<0?1.21:1.051,.381):b(y*.17,1.001,.396),G=M.clone().lerp(T,.28);h(w,.085,.063,.09,f,n.Cotton),m(w,M,.087,f,.057,n.Cotton),h(M,.062,.067,.062,f,n.Cotton),m(M,G,.068,f,.064,n.Cotton);const L=c==="fan"?16176021:c==="mechanic"?2307647:14799286;m(M.clone().lerp(G,.644),G,.069,L,.066,n.Cotton),m(G,T,.047,k1,.032),(S||y<0&&c==="mechanic")&&m(G.clone().lerp(T,.816),G.clone().lerp(T,.91),.038,2502709);const U=T.clone().add(S?p(.008,.053,.01):p(0,-.011,.047));if(h(U,.041,S?.063:.031,S?.02:.068,k1),S)for(let z=-2;z<3;z++)m(U.clone().add(p(.015*z,.025,0)),U.clone().add(p(z*.023,.111-.009*z*z,.014)),.009,k1,.0077)}if(c==="cook"&&m(b(-.147,1.32,.336),b(-.08,1.031,.491),.011,7881252),s){for(const y of[-1,1])a.quad(b(0,.978,.411),b(y*.253,.967,.402),b(0,1.28,.54),b(.267*y,1.265,.49),T1,n.Cotton);for(let y=0;y<11;y++){const S=1.031+y*.018;m(b(.019,S,.437+y*.007),b(.214,S,.395+y*.007),.0037,5328709)}}e.resident(a,u,t,r,c==="fan"?1:c==="cook"?-1:0)}function s3(e,u){const t=(r,a,s)=>u.clone().add(p(r,a,s));h0(e,t(0,.128,.071),.113,.142,.21,13731386,n.Paint,16),h0(e,t(.013,.221,-.098),.095,.116,.081,14983248),h0(e,t(.064,.32,-.153),.103,.091,.101,13731386,n.Paint,16);for(const r of[-1,1])h0(e,t(.03+.045*r,.052,-.128),.031,.06,.067,T1),h0(e,t(.096+r*.04,.325,-.233+r*.017),.013,.013,.009,3617574),h0(e,t(.09+r*.027,.298,-.234),.033,.029,.025,T1),e.tube(t(.041+r*.056,.367,-.15),t(.031+.086*r,.463,-.138),.052,13139006,n.Paint,8,.001);for(let r=0;r<5;r++){const a=-.032+r*.045;e.tube(t(.089,.158,a+.036),t(.043,.252,a),.011,8667682,n.Paint,6,.017)}for(let r=0;r<15;r++){const a=(s,i)=>{const o=s/15;return t(.056+.117*Math.sin(o*2.3)+.024*Math.cos(i),.115-o*o*.359+.024*Math.sin(i),.2+.193*o)};for(let s=0;s<8;s++){const i=s*.7854,o=i+.7854;e.sheet(a(r,i),a(r,o),a(r+1,i),a(r+1,o),r%4<2?13731386:10049068,n.Tail,0,0,r/15,1,(r+1)/15)}}}const M0=2513239,pe=9910556,_0=12620637,E0=7684646,st=12368037;function p0(e,u,t,c,r,a,s,i,o=n.Print,l=!1,f=16777215){const d=l?-a/2:a/2;e.sheet(u.p(t-d,c,r),u.p(t+d,c,r),u.p(t-d,c+s,r),u.p(t+d,c+s,r),f,o,i)}function ke(e,u,t,c){const r=a=>u.clone().add(p(0,a*t));e.tube(u,r(.09),t*.53,c,n.Porcelain,14,t*.53,!0),e.tube(r(.09),r(.51),t*.51,c,n.Porcelain,16,t*.98),e.tube(r(.51),r(.56),t,2708857,n.Paint,16),e.tube(r(.56),r(.2),t*.94,14539193,n.Paint,16,t*.46,!0)}function vt(e,u,t,c){const r=s=>u.clone().add(p(0,s*t)),a=t*.146;e.tube(u,r(.66),a,c,n.Enamel,12,a,!0),e.tube(r(.66),r(.795),a,c,n.Enamel,12,a*.43),e.tube(r(.795),r(.96),a*.43,c,n.Enamel,10),e.tube(r(.94),r(1),a*.54,12028476,n.Steel,10,a*.54,!0),e.tube(r(.19),r(.49),a*1.013,c===M0?15911814:11878689,n.Paint,12)}function Re(e,u,t){e.box(u.clone().add(p(0,.434)),.425,.055,.41,t,n.Timber);for(const c of[-1,1]){for(const r of[-1,1])e.tube(u.clone().add(p(c*.191,0,r*.187)),u.clone().add(p(c*.151,.425,r*.145)),.026,t,n.Timber,8);e.box(u.clone().add(p(0,.167,c*.172)),.349,.039,.027,t,n.Timber),e.box(u.clone().add(p(c*.17,.233)),.029,.037,.331,t,n.Timber)}}function so(e,u,t,c,r){e.sag(u,t,c,.011,4537652);for(let a=1;a<=r;a++){const s=a/(r+1),i=u.clone().lerp(t,s);i.y-=4*c*s*(1-s);const o=i.clone().add(p(0,-.087-a%2*.073));e.tube(i,o,.012,A),e.tube(o,o.clone().add(p(0,-.06)),.027,4865585,n.Rubber,8,.039,!0),h0(e,o.clone().add(p(0,-.1)),.048,.063,.048,16766344,n.Bulb,8),a%2===1&&e.light(o.clone().add(p(0,-.14)),16758640,.69,2.93)}}function io(e,u,t,c,r,a,s,i){const{p:o}=u,l=r+s,f=(d,b)=>{const h=d/84;return o(t+(h-.5)*a,c-s*.27*b-.055*Math.sin(b*Math.PI)+.013*Math.cos(h*132),r+b*s)};for(let d=0;d<84;d++){for(let h=0;h<4;h++){const m=h/4;e.sheet(f(d,m+.25),f(d+1,m+.25),f(d,m),f(d+1,m),i,n.Canvas,0,d/84,.845-.21*h,(d+1)/84,1-.21*h)}const b=h=>f(h,1).add(p(0,-.127-.065*Math.sin(Math.PI*(h%6)/6)));e.sheet(b(d),b(d+1),f(d,1),f(d+1,1),i,n.Canvas,0,d/84,.845,(d+1)/84,1),e.tube(b(d),b(d+1),.007,Z,n.Fabric,4)}e.tube(o(t-a/2,c-s*.27-.04,l),o(t+a/2,c-s*.27-.04,l),.027,j);for(const d of[-1,1]){const b=t+d*(a*.5-.06);for(const h of[-.036,-1.03])e.tube(o(b,c+h,r),o(b,c-s*.27-.056,l),.021,j)}}function it(e,u,t,c=!1){const r=s0(912+Math.round(u.z*115)),a=u.clone().add(p(0,-.28-t*.018));e.tube(u,a,.009,_0,n.Timber,5);for(let s=0;s<t;s++){const i=s*2.4,o=Math.sin(i),l=Math.cos(i),f=u.clone().add(p(.027*l,-.211-s*.018,.027*o)),d=f.clone().add(p(.048*l,-.05,.048*o)),b=d.clone().add(p(.028*l,-.068-r()*.06,.015*o));if(e.tube(f,d,.007,7958585,n.Stem,5,.017),c)h0(e,d,.031,.038,.029,15194812,n.Paint,7);else{const h=[11871252,15813401,9904408,13836299][s%4];e.tube(d,b,.024,h,n.Fruit,7,.007,!0),e.tube(b,b.clone().add(p(-.01*l,-.028,.014*o)),.008,h,n.Fruit,6,.001)}}}function te(e,u,t,c,r,a,s,i){const{p:o}=u,l=(f,d)=>{const b=f/32;return o(t+a*(b-.5)+.047*d,c-s*d-.027*Math.sin(b*3.14159)+.019*d*Math.sin(b*18),r+.04*Math.cos(25*b)+.05*Math.sin(b*14+d)*d)};for(let f=0;f<32;f++)for(let d=0;d<7;d++){const b=d/7,h=(d+1)/7;e.sheet(l(f,h),l(f+1,h),l(f,b),l(f+1,b),16777215,n.Quilt,i,f/32,1-h,(f+1)/32,1-b)}for(const f of[-.42,.34])e.box(o(t+a*f,c,r+.045),.046,.12,.064,_0,n.Timber)}function ro(e,u,t){const c=r=>u.clone().add(p(0,r*t));e.tube(u,c(.65),t*.65,10183731,n.Timber,22,t,!0);for(let r=0;r<12;r++){const a=t*(.65+.35*r/12),s=r*.053;e.tube(c(s),c(s+.032),a+.01,_0,n.Timber,18,a+.015)}for(let r=0;r<19;r++){const a=r*6.283/19,s=p(Math.sin(a),0,Math.cos(a));e.tube(u.clone().addScaledVector(s,t*.65),c(.7).addScaledVector(s,t),.008,9656361,n.Timber,4)}e.tube(c(.63),c(.709),t*1.052,_0,n.Timber,24)}function C0(e,u,t,c,r=!1){const a=s0(c*9681),s=(o,l,f)=>u.clone().add(p(o*t,l*t,f*t)),i=[9914409,10968890,10525047,3692899][c%4];e.tube(u,s(0,.43,0),.142*t,i,n.Limewash,16,.225*t,!0),e.tube(s(0,.36,0),s(0,.449,0),.239*t,i,n.Limewash,16),e.tube(s(0,.424,0),s(0,.43,0),.211*t,3746080,n.Stem,16,.211*t,!0);for(let o=0;o<(r?11:28);o++){const l=o*2.4+.38*a(),f=p(Math.sin(l),0,Math.cos(l)),d=p(f.z,0,-f.x),b=.62+a()*.54,h=m=>s(0,.419,0).addScaledVector(f,t*b*(r?.412:.51)*m).add(p(0,t*(r?.56*m-(.46+.146*(o%5))*m*m:b*(1.2*m-.781*m*m)),0));if(r)for(let m=0;m<7;m++){const v=h((m+1)/7);e.tube(h(m/7),v,.006,4349475,n.Stem,4);for(const x of[-1,1]){const k=v.clone().addScaledVector(d,x*.146*t).add(p(0,-.073*t)),y=f.clone().multiplyScalar(.084*t);e.quad(v.clone().sub(y),v.clone().add(y),k.clone().sub(y),k.clone().add(y),m%3?5732403:8230463,n.LeafTip)}}else{const m=d.clone().multiplyScalar(.034*t),v=[3428646,6590519,9349963,5532967][o%4];for(let x=0;x<4;x++){const k=h(x/4),y=h((x+1)/4);e.sheet(k.clone().sub(m),k.clone().add(m),y.clone().sub(m),y.clone().add(m),v,n.LeafTip,0,0,x/4,1,(x+1)/4)}}}}function Ae(e,u,t,c,r,a,s,i,o,l,f=!1){const{p:d,box:b}=u,h=a-r,m=(r+a)*.5,v=o===2?1.86:1.26;b(0,c/2,-(v+1.72),t*2,c,3.44,12035214,n.Limewash),b(0,c+.075,-2.08,t*2+.56,.19,5.44,9865334,n.Concrete),b(0,c+.201,-2.08,t*2+.61,.078,5.49,6379340,n.Enamel);const x=(k,y,S,w)=>{S>=w||(b((k+y)/2,(S+w)/2,-v/2,y-k,w-S,v,13089186,n.Limewash),e.sheet(d(k,S,.007),d(y,S,.007),d(k,w,.007),d(y,w,.007),16777215,n.Patina,l,.5+k/(2*t),S/c,.5+y/(2*t),w/c))};x(-t,r,0,c),x(a,t,0,c),x(r,a,0,s),x(r,a,i,c),p0(e,u,m,s,-v+.012,h,i-s,o,n.Room,f);for(const k of[r,a])b(k,(s+i)/2,.021,.097,i-s+.12,.169,E0,n.Timber);for(const k of[s,i])b(m,k,.047,h+.19,.094,.17,E0,n.Timber);for(const k of[-t+.14,t-.13])u.pipe(k,0,.125,c+.06)}function D1(e,u,t){const c=r=>u.clone().add(p(0,-t-r));e.tube(u,c(0),.012,A),e.tube(c(0),c(.124),.054,M0,n.Enamel,16,.23),e.tube(c(.118),c(.134),.231,Z,n.Enamel,16),h0(e,c(.142),.061,.076,.061,16767886,n.Bulb),e.light(c(.258),16758633,1.495,3.25)}function i3(e,u,t){const c=n0(e,t,1),{p:r,box:a}=c;Ae(e,c,4.47,3.57,.914,4.04,.944,2.81,0,0);const s=n0(e,r(-4.47,0,-2.28));p0(e,s,0,0,.016,4.55,3.54,1,n.Patina),s.reveal(0,1,.026,2.23,1.92,18,.151,Z),s.canopy(0,3.2,.11,2.83,.931,M0),s.pipe(1.84,0,.137,3.65),c.reveal(-2.62,1.14,.022,2.15,1.65,93,.169,Z),c.bars(-2.62,1.16,.33,2.34,1.66,5329224),c.canopy(-2.62,3.07,.097,2.77,.86,M0),c.ac(-3.12,.753,.137),a(-.159,1.24,.057,1.41,2.48,.143,4733229,n.Timber),p0(e,c,-.159,.077,.143,1.246,2.335,2,n.Patina),c.glass(-.16,1.48,.166,1.017,.785,94);for(const i of[-2,-1,0,1,2])a(-.16+i*.225,1.87,.198,.027,.847,.042,M0,n.Enamel);for(const i of[-1,1])a(-.16+i*.645,1.25,.155,.082,2.41,.093,M0,n.Enamel),p0(e,c,-.16+i*.79,.291,.041,.191,2.09,i===1?0:1);p0(e,c,-.165,2.545,.061,1.36,.32,2),p0(e,c,-.158,.776,.151,.435,.435,3),a(.337,1.09,.21,.166,.039,.107,13477464,n.Steel),a(-.159,.089,.368,1.49,.18,.481,9537403,n.Concrete),p0(e,c,-1.208,1.841,.049,.419,.301,4),p0(e,c,-1.279,.749,.021,.297,.429,9),c.canopy(-.165,3.15,.082,1.994,1.18,6903373),e.sag(r(-4.37,3.34,.27),r(4.38,3.44,.32),.163,.023,A),D1(e,r(-.2,3.04,.67),.15),h3(u,t),a(2.478,.974,.041,3.32,.138,1.322,14208943,n.Porcelain),a(2.478,.898,.649,3.354,.078,.065,M0,n.Enamel);for(let i=0;i<4;i++){const o=1.045+i*.097;u.tube(r(1.91,o,.39),r(1.91,o+.092,.39),.228,i===0?5393207:_0,i===0?n.Steel:n.Timber,24,.229,!0);for(const l of[.006,.076])u.tube(r(1.91,o+l,.39),r(1.91,o+l+.01,.39),.232,E0,n.Timber,24)}for(let i=0;i<7;i++)h0(u,r(1.91+.142*Math.sin(i*1.05),1.442,.39+(i===6?0:.14*Math.cos(i*1.05))),.067,.047,.063,16642518);a(2.654,1.07,.124,.694,.051,.424,_0,n.Timber);for(let i=0;i<5;i++)u.tube(r(2.639,1.106,.161+i*.029),r(2.937,1.118,.123+i*.034),.012,7574321,n.Stem,6);ke(u,r(2.464,1.098,.051),.174,9547684),h0(u,r(2.464,1.17,.051),.153,.016,.154,11102257,n.Fruit,16);for(let i=0;i<4;i++)ke(u,r(3.21,1.046+i*.039,.37),.133,Z),vt(u,r(3.5+i*.12,1.046,.203+.092*(i%2)),.233+.037*i,[M0,E0,pe,M0][i]);C0(u,r(1.296,1.044,.307),.69,53),se(e,r(2.765,.079,-.422),1.15,"cook",1.064),a(2.468,2.487,.055,3.145,.062,.086,E0,n.Timber);for(let i=0;i<5;i++)c.glass(1.224+i*.624,2.523,.041,.59,.263,122+i),a(1.538+i*.624,2.66,.07,.039,.329,.061,E0,n.Timber);D1(e,r(1.594,2.78,-.385),.382),io(e,c,2.51,3.085,.081,3.652,1.522,11290670);for(let i=0;i<3;i++)it(u,r(3.87-i*.206,2.492,.096),17-i*3,i===1);it(u,r(1.149,2.49,.114),12),so(e,r(-4.36,3.48,.46),r(4.356,3.12,1.474),.589,10),e.tube(r(4.326,.518,.82),r(4.356,3.13,1.474),.031,M0,n.Enamel),a(4.168,.764,.82,.86,.521,.393,11311232,n.Masonry),a(4.168,1.056,.82,.948,.085,.454,8746594,n.Concrete),s3(e,r(4.017,1.106,.844)),C0(u,r(-1.51,.52,.818),.86,65,!0),C0(u,r(4.92,.52,.804),1.05,72,!0)}function co(e,u,t,c,r){const{p:a}=u,s=(i,o,l)=>a(t+i,c+o,r+l);e.tube(s(0,.664,0),s(0,.726,0),.481,9524786,n.Timber,20,.486,!0);for(const i of[-1,1])for(const o of[-1,1])e.tube(s(.31*i,0,.31*o),s(.214*i,.665,.214*o),.028,7622964,n.Timber);for(const i of[-1,1])ke(e,s(i*.274,.735,.128),.087,Z);h0(e,s(.033,.831,.016),.14,.107,.14,8733476,n.Enamel,14),e.tube(s(.029,.918,.01),s(.029,.94,.01),.092,11560246,n.Enamel,14,.054,!0),e.tube(s(.118,.808,.019),s(.241,.949,.007),.054,9193e3,n.Enamel,12,.022);for(let i=0;i<10;i++){const o=l=>s(.158*Math.cos(l*.314),.85+.201*Math.sin(l*.314),0);e.tube(o(i),o(i+1),.012,_0,n.Timber,5)}}function r3(e,u,t){const c=u.clone().add(p(0,2.69));e.tube(u,c,.039,E0,n.Timber,9,.034,!0);const r=(a,s)=>{const i=a*Math.PI/8;return c.clone().add(p(t*s*Math.sin(i),-.084-.431*s*s-.079*s*Math.sin(a%1*Math.PI),t*s*Math.cos(i)))};h0(e,c.clone().add(p(0,-.061)),.086,.124,.086,10306345,n.Enamel);for(let a=0;a<16;a++){const s=a%2?13867087:16180409;for(let i=0;i<4;i++){e.tube(r(a,i/4),r(a,(i+1)/4),.012,7754034,n.Timber,5);for(let o=0;o<4;o++){const l=a+o/4,f=i/4;e.sheet(r(l,f+.25),r(l+.25,f+.25),r(l,f),r(l+.25,f),s,n.Canvas,1,l/16,.75-f,(l+.25)/16,1-f),i===3&&e.sheet(r(l,1).add(p(0,-.149)),r(l+.25,1).add(p(0,-.149)),r(l,1),r(l+.25,1),s,n.Canvas,1,l/16,0,(l+.25)/16,.011)}}e.tube(u.clone().add(p(0,1.83)),r(a,.71),.013,_0,n.Timber,5)}}function c3(e,u){const t=n0(e,p(4.436,-.993,11.546),-1),{p:c,box:r}=t;r(0,-.172,-2.605,5.984,.347,5.61,12235172,n.Concrete);for(const a of[-2.857,0,2.857])r(a,-.411,-2.63,.182,.168,5.552,M0,n.Enamel),e.tube(c(a,-.44,.021),c(a,-2.69,-2.382),.099,M0,n.Enamel),r(a,-3.578,-2.377,.283,6.387,.283,9799547,n.Concrete);for(const a of[-2.88,2.88])r(a,.333,-2.36,.218,.687,4.793,12360563,n.Brick),r(a,.717,-2.36,.263,.115,4.845,Z,n.Concrete),C0(u,c(a,.778,-.274),.91,23,!0);for(let a=-4;a<=4;a++)r(a*.705,.485,.06,a%4?.037:.105,.987,.083,M0,n.Enamel);for(const a of[.17,.48,.947])r(0,a,.062,5.75,.071,.079,M0,n.Enamel);se(e,c(-.935,0,-.35),-.69,"fan",1.044),p0(e,t,-.877,.201,.141,1.543,.647,15,n.Print,!0),te(u,t,1.205,.969,.156,1.569,.83,11),co(u,t,1.016,0,-1.16);for(const a of[-1,1])Re(u,c(1.016+a*.783,0,-1.108),E0);r3(e,c(1.13,0,-1.664),1.42),C0(u,c(-2.23,0,-.584),1.25,6),C0(u,c(.372,0,-.241),.76,75)}function l3(e,u,t){const c=n0(e,t,1),{box:r,p:a}=c;Ae(e,c,4.129,3.446,-2.691,1.428,.813,2.709,1,1);const s=n0(e,a(-4.129,0,-2.34));p0(e,s,0,.015,.027,4.63,3.38,0,n.Patina),s.reveal(.407,1.091,.029,1.95,1.33,74,.18),s.bars(.407,1.091,.283,2.08,1.41),s.ac(-1.3,1.85,.057),s.pipe(1.801,.03,.147,3.41),r(0,-.103,.515,8.62,.286,1.618,10655612,n.Concrete),r(-.618,.855,.284,4.262,.146,1.162,14403223,n.Porcelain),r(-.618,.434,.439,4.219,.813,.746,M0,n.Enamel),p0(e,c,-.618,.114,.823,4.116,.654,2,n.Patina),se(e,a(-.183,0,-.422),1.221,"aunt",.986);for(let o=0;o<2;o++){const l=a(-2.168+o*.698,.937,.414);ro(u,l,.294);for(let f=0;f<15;f++){const d=.229*Math.sqrt(f/15);h0(u,l.clone().add(p(d*Math.sin(f*2.4),.318-.012*f,d*Math.cos(f*2.4))),.074,.071,.074,[16163618,14907153,16038721,13518361][(o*2+f)%4],n.Fruit,8)}}for(let o=0;o<3;o++)for(let l=0;l<5;l++)vt(u,a(.388+l*.174,.941,.107+.176*o),.358-.045*o,[M0,6701605,12999203][o]);for(const o of[-1,1])r(.74+o*.486,1.032,.281,.044,.194,.735,_0,n.Timber);r(.74,1.021,.603,1.002,.171,.034,9712933,n.Enamel);for(let o=0;o<5;o++)ke(u,a(-.837,.927+.041*o,.47),.148,Z);r(-.627,3.205,.145,4.977,.84,.252,M0,n.Enamel),p0(e,c,-.627,2.842,.281,4.949,.761,7),io(e,c,-.562,2.79,.141,4.772,1.825,2710615),so(e,a(-2.85,2.252,1.962),a(1.715,2.252,1.962),.129,7),D1(e,a(.741,2.691,-.292),.324),it(u,a(-2.463,2.652,.152),23),r(2.978,1.26,.093,1.51,2.519,.166,5259829,n.Timber),p0(e,c,2.978,.136,.204,1.326,2.296,2,n.Patina),c.glass(2.98,1.389,.222,.993,.875,281),r(3.392,1.112,.251,.103,.173,.073,st,n.Steel),p0(e,c,1.853,1.313,.048,.504,.723,8);const i=n0(e,a(-3.348,1.092,.795));for(const o of[.145,1.186])r(-3.348,1.092+o,.791,.088,.061,1.614,5719861,n.Enamel);i.box(0,.651,0,1.306,1.286,.125,Z,n.Enamel),p0(e,i,0,.046,.076,1.25,1.201,5),e.light(i.p(.02,.81,.673),16758104,2.036,3.226),r(1.861,.873,.797,.842,1.38,.136,E0,n.Timber),p0(e,c,1.861,.23,.876,.789,1.267,6);for(const o of[-1,1])for(const l of[0,.47])u.tube(a(1.861+o*.359,.071,.804-l),a(1.861+o*.359,1.389,.787),.025,E0,n.Timber);Re(u,a(3.413,.047,.675),10173474),C0(u,a(2.584,.044,.713),.913,4),C0(u,a(-3.739,.045,.776),1.07,2);for(const o of[-1,1])e.tube(a(o*3.56,3.64,-1.493),a(o*3.56,5.627,-1.493),.034,j);e.tube(a(-3.56,5.57,-1.493),a(3.56,5.57,-1.493),.029,j),te(u,c,-2.093,5.58,-1.469,1.966,1.689,11),te(u,c,-.199,5.588,-1.469,1.37,1.288,10)}function Ft(e,u,t,c,r,a){const{p:s}=u,i=(o,l,f=0)=>s(t+l*Math.cos(o*.19635),c+l*Math.sin(o*.19635),r+f);for(let o=0;o<32;o++)e.tube(i(o,a),i(o+1,a),.035,A,n.Rubber,9),e.tube(i(o,a-.036),i(o+1,a-.036),.0123,st,n.Steel,6),e.tube(i(o,a-.047),i(o+4,.041,o%2?.052:-.052),.0038,st,n.Steel,4);e.tube(s(t,c,r-.084),s(t,c,r+.084),.039,j,n.Enamel,10,.039,!0)}function f3(e,u,t){const c=n0(e,t,-1),{p:r,box:a}=c;Ae(e,c,4.394,3.339,-2.993,2.384,.063,2.571,3,3,!0),a(0,-.04,.494,8.97,.227,1.396,9275776,n.Concrete),a(-.303,2.962,.12,5.562,.746,.224,3555380,n.Enamel),p0(e,c,-.303,2.634,.245,5.339,.671,12,n.Print,!0);for(let b=0;b<9;b++)a(-.311,2.511-b*.062,.018,5.306,.059,.148,b%2?7830388:6843497,n.Enamel);a(-.311,1.96,.044,5.328,.078,.206,j,n.Steel),c.canopy(-.243,2.649,.015,6.431,1.095,6054237),p0(e,c,3.362,.263,.034,1.481,2.321,2,n.Patina,!0),c.ac(3.317,2.799,.028);for(const b of[-1,1])Ft(u,c,3.342,.774,.235+.177*b,.381+b*.018);const s=n0(e,r(-4.394,0,-2.278));p0(e,s,0,.01,.018,4.52,3.296,1,n.Patina),s.reveal(.421,.948,.036,2.611,1.622,89,.187),s.bars(.421,.955,.322,2.633,1.649),s.pipe(-1.48,0,.144,3.267),a(.941,.88,-.013,2.368,.146,1.11,E0,n.Timber),a(.941,.492,-.122,2.221,.816,.708,5587509,n.Timber);for(let b=0;b<4;b++)a(.941,.232+b*.175,.266,2.144,.143,.069,5073002,n.Enamel);se(e,r(1.313,.071,-.51),-1.072,"mechanic"),D1(e,r(-1.84,2.51,-.517),.494),D1(e,r(.652,2.51,-.319),.448);for(let b=0;b<5;b++)vt(u,r(.105+b*.128,.956,.21),.319-b*.026,12859158);for(const b of[-2.29,-1.053])Ft(u,c,b,.462,.673,.351);const i=(b,h)=>r(b,h,.673),o=(b,h,m=11814427,v=.028)=>u.tube(b,h,v,m,n.Enamel),l=i(-1.502,1.194),f=i(-1.656,.466),d=i(-2.116,1.043);for(const b of[l,f])o(b,i(-1.053,.462),M0,.016);o(i(-2.29,.462),d,M0),o(f,d),o(f,l),o(i(-1.55,1.004),i(-2.121,.99)),o(i(-2.09,1.044),i(-2.117,1.312),j),o(r(-2.117,1.312,.372),r(-2.117,1.312,.971),j,.019),u.sag(i(-2.117,1.312),i(-2.236,.582),.082,.006,A),h0(u,l,.169,.038,.092,4731171,n.Rubber),u.tube(r(-1.656,.466,.706),r(-1.656,.466,.772),.116,j,n.Steel,18,.116,!0);for(const b of[.351,.577])o(r(-1.656,b,.761),r(-1.046,.452,.751),A,.007);o(f,r(-1.439,.081,.96),j,.017),Re(u,r(-.501,.075,.516),2519675),p0(e,c,-3.496,.624,.073,.478,.69,9,n.Print,!0),C0(u,r(-3.631,.076,.571),.973,41,!0)}function u3(e,u,t){const c=n0(e,t,1),{p:r,box:a}=c,s=s0(1784);a(-.494,.21,-1.495,6.631,.429,1.016,9786676,n.Brick),a(-.494,.435,-1.525,6.389,.044,.794,4468e3,n.Stem);for(const o of[-3.611,-2.042,-.435,1.161,2.532]){for(const l of[-1.833,-1.049])e.tube(r(o,.437,l),r(o+.071,2.827,-1.422),.034,_0,n.Timber,7,.021);u.tube(r(o+.065,2.529,-1.41),r(o+.07,2.657,-1.419),.061,A,n.Rubber,8)}for(const o of[0,1,2])e.tube(r(-3.9,1.02+.784*o,-1.33),r(2.996,1.02+.784*o,-1.33),.026,_0,n.Timber,7);for(let o=0;o<14;o++){const l=-3.469+.439*o,f=.93+s()*1.36,d=b=>r(l+.125*Math.sin(l+b*11),.452+f*b,-1.235-.136*Math.sin(b*9.42+l));for(let b=0;b<16;b++){const h=d((b+1)/16);u.tube(d(b/16),h,.011,5267763,n.Stem,5);const m=h.clone().add(p(.313*s(),.069*s(),b%2?.149:-.172));u.tube(h,m,.006,5465650,n.Stem,5);const v=p(.038,.099,.009),x=m.clone().add(p(.16,-.117,.044));if(u.quad(h.clone().sub(v),h.clone().add(v),x.clone().sub(v),x.clone().add(v),b%2?5864246:7836980,n.LeafTip),b>3&&s()<.32){const k=[12792348,11385410,15560214][Math.floor(s()*3)];for(const y of[-1,1])h0(u,m.clone().add(p(.024,-.061,.046*y)),.052,.059,.052,k,n.Fruit,8)}}}for(let o=0;o<7;o++)C0(u,r(o*.567-2.96,0,-.48),.876+.14*o,14+o);ro(u,r(3.17,0,-.661),.438);const i=r(4.547,0,-.893);e.tube(i,i.clone().add(p(0,3.021)),.029,j),e.sag(r(4.547,2.86,-.893),r(2.597,2.82,-1.4),.083,.011,A),te(u,c,3.57,2.79,-1.14,1.17,1.548,10)}function d3(e,u,t){const c=n0(e,t,1),{p:r,box:a}=c;Ae(e,c,3.893,3.336,-2.89,1.156,.718,2.782,2,0),c.reveal(2.45,1.275,.066,1.81,1.24,167,.174),c.bars(2.45,1.237,.431,1.935,1.36),a(-.85,.751,.157,4.195,.146,.787,12364940,n.Granite);for(let s=0;s<3;s++)C0(u,r(-2.52+.467*s,.822,.171),.695+s*.084,18+s,s===1);D1(e,r(-.769,2.743,-.494),.322),c.canopy(-.798,3.081,.046,4.686,1.518,3694939),e.tube(r(-3.261,2.597,1.34),r(3.401,2.597,1.34),.024,_0,n.Timber);for(const s of[-3.239,3.397])e.tube(r(s,2.953,0),r(s,2.57,1.34),.019,j);te(u,c,1.975,2.603,1.382,1.848,1.819,11),p0(e,c,-3.395,1.69,.035,.451,.451,3),c.ac(2.392,.81,.023)}function b3(e,u,t){const c=n0(e,t,1),{p:r,box:a}=c;se(e,r(.619,.364,.674),1.07,"reader",1.036),Re(u,r(.619,.344,.674),E0),co(u,c,2.022,.342,.71),a(-2.588,1.814,1.431,1.527,.696,.126,E0,n.Timber),p0(e,c,-2.588,1.502,1.502,1.432,.625,13);for(const s of[-1,1])u.tube(r(-2.588+s*.601,2.125,1.422),r(-2.588+s*.601,3.211,1.422),.014,j)}function h3(e,u){const{p:t,box:c}=n0(e,u,1),r=(s,i,o=.024,l=9013878)=>e.tube(s,i,o,l,n.Enamel,9),a=(s,i,o,l,f,d)=>{const b=h=>t(s+l*Math.cos(h*Math.PI/12),i+l*1.32*Math.sin(h*Math.PI/12),o+.011*Math.sin(h*.78));for(let h=0;h<24;h++)r(b(h),b(h+1),f,d)};c(-3.942,1.67,.126,.31,.593,.203,8885903,n.Enamel),c(-3.942,1.687,.239,.273,.533,.053,12631979,n.Enamel),c(-3.942,1.764,.269,.177,.162,.022,3684142,n.Enamel);for(let s=0;s<4;s++)c(-3.942,1.475+.031*s,.267,.156,.014,.017,5261113);r(t(-3.958,1.385,.139),t(-3.958,.072,.139)),r(t(-3.985,1.91,.139),t(-3.985,3.33,.139),.015,A),e.sag(t(-3.989,3.332,.139),t(-1.165,3.34,.19),.098,.013,A),r(t(-1.165,3.34,.19),t(-1.165,3.57,.128),.014,A),r(t(-3.791,.361,.149),t(-1.079,.361,.149)),r(t(-1.079,.361,.149),t(-1.079,.029,.149)),r(t(-1.678,.361,.149),t(-1.678,.697,.149)),r(t(-1.678,.697,.149),t(-1.678,.697,.289),.037),a(-1.678,.697,.306,.069,.009,pe);for(let s=0;s<3;s++)r(t(-1.678,.697,.306),t(-1.678+.066*Math.cos(s*2.094),.697+.087*Math.sin(s*2.094),.306),.008,pe);r(t(-1.398,.361,.152),t(-1.398,.361,.269),.103,M0),e.tube(t(-1.398,.361,.268),t(-1.398,.361,.276),.085,Z,n.Paint,14,.085,!0),r(t(-1.398,.361,.278),t(-1.364,.41,.278),.007,pe),r(t(-2.027,.986,.026),t(-2.027,.986,.326),.017);for(let s=0;s<4;s++)a(-2.027,.653,.151+.041*s,.251,.019,3500122);for(let s=0;s<3;s++){const i=-5.079+3.201*s,o=i+3.195,l=.159+s*.269;e.sheet(t(i,.003,.937),t(o,.003,.937),t(i,.452,.937),t(o,.452,.937),16777215,n.Patina,3,.04,l,.96,l+.174)}}function m3(e,u,t){const c=t===143?1:-1,r=ae(t,c,3.94)+c*(t<110?2.067:4.688),a=n0(e,p(r,B.elevation(t)+.236,t),-c),{p:s,box:i}=a;if(i(0,-1.417,-2.322,8.15,2.848,7.889,f0,n.Render),t<110){i(0,.326,1.511,8.15,.634,.164,f0,n.Render),i(0,.659,1.501,8.23,.087,.263,j,n.Foundry),i(.647,1.627,-2.696,5.127,3.254,3.14,11839899,n.Render),i(.647,3.254,-2.696,5.43,.164,3.51,j,n.Zinc);for(const o of[-1,1]){const l=o*1.25+.552;i(l,1.527,-1.038,1.757,1.892,.351,7963008,n.Enamel);for(let f=0;f<16;f++)i(l,.788+f*.094,-.836,1.636,.046,.103,j,n.Foundry);e.tube(s(l,2.239,-2.596),s(l,3.976,-2.596),.42,j,n.Foundry,20,.421,!0),e.tube(s(l,3.967,-2.596),s(l,4.182,-2.596),.611,j,n.Zinc,20,.126,!0)}a.pipe(-1.852,.214,.164,2.921);return}i(0,2.352,-4.403,8.119,4.704,2.974,f0,n.Render),i(0,4.294,-.949,8.258,.447,8.053,13023653,n.Granite);for(let o=-2;o<=2;o++){const l=o*1.532;if(a.reveal(l,.07,-2.905,1.362,3.577,t+o,.18),i(l+.736,2.127,.352,.116,4.166,.17,c0,n.Enamel),i(l,3.684,.352,1.481,.706,.128,4547697,n.Glass),o%2===0&&i(l,4.028,-1.039,1.193,.037,.133,Z,n.Glow),!(Math.abs(o)<2)){i(l,2.13,1.714,.536,4.311,.756,f0,n.Ashlar),i(l,.322,2.647,1.802,.714,1.16,f0,n.Ashlar);for(let f=-1;f<=1;f++)C0(u,s(l+f*.554,.677,2.663),.665+.083*f,t+f)}}for(let o=0;o<3;o++)i(0,-.116-o*.143,1.709+o*.399,4.549,.247,.411,f0,n.Granite);y1(e,a,1.291,0,-1.366,2.285),t>=500&&A0(e,a,-2.987,1.681,2.105,1.823,.656,15)}function p3(e,u,t){if([96,127,143,505,549].includes(t)&&m3(e,u,t),t===352||t===569||t===610){const c=t===610,r=c?16:t===352?17:12,a=(s,i,o)=>p(B.xAt(t)+s,B.elevation(t)+(c?7:4.9)+i,t+o);for(const s of[-1,1]){for(let o=0;o<3;o++){const l=s*(1.452+.236*o);e.tube(a(l,-.786,0),a(l,-.786,r),o?.067:.111,o?j:t1,n.Foundry,12);for(let f=1;f<r;f+=3)e.tube(a(l,-.786,f),a(l,-.786,f+.113),o?.092:.163,j,n.Steel,10)}for(let o=0;o<r;o+=3){e.box(a(s*1.721,-.923,o+.53),1.131,.086,.146,c0,n.Foundry),e.box(a(s*2.338,-.471,o+.53),.122,.921,.145,c0,n.Foundry),e.box(a(s*2.338,-.494,o+.282),.655,.666,.072,j,n.Foundry);for(const l of[-1,1])for(const f of[-1,1])u.tube(a(s*2.338+l*.231,-.494+f*.235,o+.24),a(s*2.338+l*.231,-.494+f*.235,o+.179),.051,j,n.Steel,6,.049,!0)}const i=s*(c?11:9);e.box(a(i,-.321,r*.5),3.211,.597,4.163,A,n.Rubber),e.box(a(i,-.699,r*.5),3.886,.236,4.55,f0,n.Render);for(let o=0;o<7;o++)e.box(a(i,-1.688-o*1.214,r*.5),2.644,.045,3.515,j,n.Foundry)}for(let s=4;s<r-2;s+=5){e.box(a(.035,-.28,s),1.218,.569,1.216,A,n.Foundry);for(let i=0;i<13;i++)e.box(a(.035,-.592,s-.56+i*.09),1.084,.062,.035,j,n.Steel)}}if([356,576,609,624].includes(t)){const c=t===356?1:-1,r=n0(e,p(ae(t,c,1)+c*.621,B.elevation(t)+.143,t),-c);r.box(0,.971,0,1.51,1.89,.491,o0,n.Enamel);for(const a of[-1,1]){r.box(a*.37,.971,.257,.709,1.825,.037,j,n.Foundry),r.box(a*.104,1.12,.319,.038,.269,.064,A);for(let s=0;s<8;s++)r.box(a*.37,.28+s*.052,.287,.561,.022,.031,A);e.tube(r.p(a*.53,1.729),r.p(a*.53,3.898),.061,c0)}}t>90&&v3(e,u,t)}function v3(e,u,t){const c=s0(t*394),r=ct(t);for(const a of[-1,1]){if(t>=962||r.kind==="asphalt"){const s=(i,o,l)=>K0(i,a*(I0(i)+o),l);if(e.quad(s(t,.025,.198),s(t,.286,.198),s(t+.985,.025,.198),s(t+.985,.286,.198),c()>.77?10065022:12958630,n.Ashlar),(t+5*a)%11===0){e.quad(s(t,-.267,.02),s(t,.033,.02),s(t+.723,-.267,.02),s(t+.723,.033,.02),A,n.Rubber);for(let i=0;i<13;i++)u.tube(s(t+i*.057,-.269,.035),s(t+i*.057,.029,.035),.013,j,n.Foundry,6)}}if(r.kind==="stairs"&&t>160&&t%5===1){const s=K0(t,a*(I0(t)-.043),.226);R0(u,s,.071,.017,j,1),e.tube(s.clone().add(p(-a*.026)),s.clone().add(p(a*.11)),.061,A,n.Rubber,12,.062,!0)}}if(t>=643&&t<852&&(t%29<5||t%47>43)){const a=p(m1(t,-1,.33),B.elevation(t)+.113,t);for(let s=0;s<6;s++)h0(u,a.clone().add(p(-c()*.29,c()*.28,c()-.5)),.177+c()*.144,.112+c()*.244,.19+c()*.243,f0,n.Rock,7);for(let s=0;s<3;s++)e.sag(a.clone().add(p(-.066,1.427,s*.214)),a.clone().add(p(.104,.233,s*.388)),.295,.021,5062441)}if(t>=831&&t<898&&t%13===0){const a=n0(e,p(m1(t,1,6.901),B.elevation(t)-6.262,t),-1);a.box(0,-6.174,-3.03,8.086,12.348,6.067,f0,n.Render),a.box(0,.013,-3.01,8.357,.259,6.818,j,n.Zinc);for(let s=-1;s<=1;s++)a.reveal(s*2.541,-2.43,.04,1.746,1.678,t+s,.211);a.box(.21,1.18,-3.191,2.731,2.27,3.113,11370595,n.Brick),a.pipe(-3.438,-6.131,.273,6.24)}}function x3(e){const u=new O1,t=(s,i,o,l,f,d=1)=>{Math.floor(l/18)===e&&u.fixture(s,p(i,o,l),f,d)};if(e<5)return u.fixtures;const c=(s,i,o,l,f,d=1)=>t(s,m1(i,o,f),B.elevation(i)+.144,i,l,d);c("freight",179,-1,1.31,.928,.881),c("passenger",378,-1,-1.12,1.216,.95),c("freight",406,1,-.138,1.116),c("porter",416,-1,-1.619,.829),c("freight",481,-1,1.145,.952),c("passenger",916,1,1.56,.957,.93);const r=s=>B.elevation(s)+.832,a=s=>ae(s,-1,6)-2.754;return t("freight",a(1041)+.766,r(1041),1044.892,-.173,.89),t("passenger",a(1053)+.512,r(1053),1054.53,1.78,.966),t("porter",a(1077)+.55,r(1077),1074.82,-1.14),c("camera",1084,-1,-.437,1.236),t("seated",14.39,-230.969,1083.846,-Math.PI/2,.99),t("walker",19.194,-231.796,1086,.02,.972),t("passenger",22.27,-231.796,1096.295,-1.14,.927),u.fixtures}function w3(e,u,t,c){const{box:r,p:a}=t;if(c===975||c===1011){for(let s=-10;s<=10;s++)r(s*.24,1.475,-2.202+Math.cos(s*2)*.086,.243,2.645,.14,s%2?8400416:9774878,n.Linen);r(0,.325,-1.721,5.452,.355,2.576,u0,n.Oak),y1(e,t,.24,.509,-1.124,1.747)}else for(const s of[-1.474,1.18]){const i=-.855+(c%4-2)*.316;e.tube(a(s,.874,i),a(s,.951,i),.608,L0,n.Oak,22,.608,!0),e.tube(a(s,.161,i),a(s,.886,i),.314,u0,n.Oak,12,.082);for(const o of[-1,1]){const l=s+o*.793;for(const f of[-1,1])for(const d of[-1,1])u.tube(a(l+f*.166,.152,i+d*.165),a(l+f*.13,.553,i+d*.121),.024,L0,n.Oak);r(l,.568,i,.366,.077,.357,u0,n.Oak);for(const f of[-1,1])e.tube(a(l+.145*o,.542,i+f*.144),a(l+.19*o,1.064,i+f*.144),.019,L0,n.Oak);r(l+.19*o,1.014,i,.056,.097,.357,L0,n.Oak),u.tube(a(s+o*.349,.952,i),a(s+o*.349,1.061,i),.039,Z,n.Porcelain,12,.068,!0)}h0(u,a(s,1.05,i),.146,.109,.135,8470311,n.Porcelain),R0(u,a(s,1.166,i),.107,.015,A,1)}}function y3(e,u,t,c,r){const{box:a,p:s}=t;a(0,-6.118,-3.467,6,2.258,10.875,f0,n.Ashlar),a(0,-2.437,-5.791,6,5.1,4.421,7824725,n.Ashlar),a(0,-.041,r?-2.532:-1.424,5.991,.324,r?2.118:6.273,u0,n.Oak);for(const i of[-2.69,0,2.69]){for(const o of[-2.317,1.177]){a(i,-4.797,o,.551,.64,.553,f0,n.Ashlar),e.tube(s(i,-4.67,o),s(i,-.159,o),.184,u0,n.Oak,12,.148);for(const l of[-1,1])Math.abs(i+l*1.232)<2.82&&e.tube(s(i,-1.642,o),s(i+l*1.232,-.273,o),.088,u0,n.Oak);e.tube(s(i,-2.54,o),s(i,-.341,o-1.282),.082,L0,n.Oak)}a(i,-.307,-1.012,.261,.295,6.001,u0,n.Oak)}if(r){for(let i=0;i<22;i++)a(-2.457+i*.23,-.085-i*.221,-.127,.243,.346,2.244,f0,n.Ashlar);for(let i=0;i<11;i++)e.tube(s(-2.444+i*.46,-.096-i*.442,1.009),s(-2.444+i*.46,.872-i*.442,1.009),.035,o0);e.tube(s(-2.444,.873,1.009),s(2.234,-3.621,1.009),.059,c0),A0(e,t,-1.836,1.113,-1.512,1.812,.658,14),a(-1.836,1.426,-1.613,1.903,.789,.153,u0,n.Oak),a(-1.836,.511,-1.613,.114,1.117,.089,u0,n.Oak),t.reveal(.527,-4.947,-3.535,2.211,2.88,c),pt(e,s(.935,.037,-2.635),.685)}else a(0,-.029,1.733,6,.267,.216,7949609,n.Oak),c%4===1&&C0(u,s(-2.061,.143,1.059),.922,c,!0)}function Ge(e,u,t,c,r,a,s,i,o){const l=n0(e,t,-r),{box:f,p:d}=l,b=c>=969,h=b&&!o&&c!==1005,m=s0(c*111+r),v=b||c>=224&&c<342,x=v?2.951:c>=897?3.194:3.088;if(b?y3(e,u,l,c,h):f(0,-1.417,-3.922,5.992,3.137,8.12,f0,n.Ashlar),h)return f(0,(a+x)*.5,-5.863,5.957,a-x,4.224,s,i),f(0,1.48,-5.867,5.969,3.188,4.211,f0,n.Ashlar),!1;f(0,(a+x)*.5,-4,5.99,a-x,8,s,i),f(0,x*.5,-5.646,5.982,x,4.695,s,i);for(const y of[-1,1])f(2.87*y,x*.5,-1.583,.249,x,3.524,s,i),f(2.706*y,1.437,-.031,.152,2.854,.308,v?u0:o0,v?n.Oak:n.Enamel),f(2.696*y,.276,-.023,.224,.543,.39,f0,n.Ashlar);if(f(0,.106,-1.433,5.61,.119,3.62,v?L0:f0,v?n.Oak:n.Tile),f(0,x-.071,-1.608,5.71,.142,3.71,9009506,v?n.Oak:n.Render),!b)for(let y=0;y<3;y++)f(.23,-.032-y*.178,.366+y*.215,3.981,.212,.248,f0,n.Granite);const k=m()*2.94-1.47;if(pt(e,d(k,x-.124,-1.587),.29+m()*.311,c%4===1?o0:u0),(v||o)&&e.light(d(k,2.04,-1.34),16760182,1.884,3.986),b)w3(e,u,l,c);else if(o)c>=897?S3(e,u,l,c,r):M3(e,u,l,c,r);else{for(let y=0;y<11;y++)f(-1.478,.224+.205*y,-.171-.27*y,1.579,.219,.298,f0,n.Ashlar);e.tube(d(-.641,.996,-.079),d(-.641,3.106,-2.811),.041,c0);for(let y=0;y<10;y+=2)e.tube(d(-.641,.218+.205*y,-.106-.27*y),d(-.641,1.021+.205*y,-.106-.27*y),.021,c0);l.reveal(1.205,.215,-1.229,1.983,2.426,c,.189,u0),f(1.219,1.471,-2.196,3.118,2.932,1.922,s,i),m()<.56?A0(e,l,1.245,.756,-.944,.882,1.133,12,r===1):y1(e,l,1.146,.17,-.607,1.838),C0(u,d(-.14,.165,.077),.846,c)}return v||ao(e,l,0,2.27,1.434,5.459),!0}function lo(e,u,t,c,r,a){const s=n0(e,t,-r),{p:i,box:o}=s,l=s0(192*c+Math.floor(a*335)+r),f=(l()-.5)*1.56,d=2.514+l()*1.456;if(o(f,a,.551,d+.238,.152,1.117,f0,n.Render),o(f,a+.166,1.028,d+.184,.201,.121,9798249,n.Render),l()<.39){for(let b=-2;b<=2;b++)s.reveal(f+b*d/5,a+.334,.906,d/5-.131,1.738,c+b,.124,j);o(f,a+2.209,.566,d+.127,.137,1.317,o0,n.Zinc),s.ac(-2.309,a+.505,.19)}else{s.bars(f,a+.221,1.102,d,.753,c0);for(const b of[-1,1])e.tube(i(f+b*d*.486,a+.965,1.125),i(f+b*d*.486,a+.965,.081),.035,j),e.tube(i(f+b*d*.486,a+.08,.98),i(f+b*d*.486,a+.986,.98),.026,j);for(let b=0;b<3;b++)C0(u,i(f-d*.364+.492*b,a+.084,.697),.51+l()*.574,c+5*b,b===2);e.sag(i(f-d*.49,a+2.475,.577),i(f+d*.49,a+2.475,.577),.108,.012,A);for(let b=0;b<3;b++)u.panel(i(f-.492+.583*b,a+2.396,.574),i(f-.103+.583*b,a+2.396,.574),-.541-l()*.477,[Z,5863815,8862513][(b+c)%3],n.Fabric)}s.pipe(2.534,a-2.946,.29,5.501)}function S3(e,u,t,c,r){const{p:a,box:s}=t,i=(o,l,f,d,b=1.05)=>{s(o,l+.66*b,f,b+.108,1.32*b+.12,.137,u0,n.Oak),A0(e,t,o,l,f+.071,b,b*1.32,d,r===1),s(o,l+1.34*b,f+.103,b*.92,.027,.04,16768148,n.Glow)};if(c===909||c===951||c===945){for(const o of[-1,1])s(2.102*o,1.53,-.22,1.336,2.772,.412,7809825,n.Enamel),i(2.102*o,.552,.016,9+r*o,1.137),s(2.102*o,.349,.056,1.434,.328,.284,f0,n.Ashlar);s(-.448,.632,-1.012,1.62,.983,1.521,o0,n.Oak),s(-.448,1.127,-.915,1.747,.089,1.961,u0,n.Oak);for(let o=-3;o<=3;o++){const l=o*.245-.448;o%3===0&&s(l,1.938,-.236,.049,1.612,.053,v0,n.Bronze),s(l,2.317,-.245,.243,.466,.059,4743259,n.Glass),Math.abs(o)>1&&s(l,1.646,-.245,.243,.877,.059,4545111,n.Glass)}s(-.45,2.09,-.245,1.622,.031,.068,v0),A0(e,t,-.451,2.165,-.2,1.362,.493,11,r===1);for(let o=-9;o<=9;o++)s(1.136+.053*o,1.447,-2.821+.066*Math.sin(o*1.714),.081,2.54,.123,o%2?8922655:6822680,n.Linen);if(c===909)for(let o=0;o<3;o++){const l=f=>a(2.59*Math.sin(f),2.88+.832*Math.cos(f)+o*.116,1.465);for(let f=-16;f<16;f++)e.tube(l(f*Math.PI/32),l((f+1)*Math.PI/32),.057,o===1?16760949:8991268,o===1?n.Glow:n.Enamel)}}else if(c===903){for(const o of[-1,1]){const l=o*2.127;s(l,1.026,-.589,.763,1.764,.584,u0,n.Oak);for(const[f,d]of[[.638,.293],[1.331,.167],[1.695,.082]])e.tube(a(l,f,-.306),a(l,f,-.218),d,A,n.Rubber,24,d*.78,!0),R0(u,a(l,f,-.272),d,.016,j,1),h0(u,a(l,f,-.215),.029,d*.316,d*.316,c0)}s(0,.544,-1.279,2.876,.813,.851,9004618,n.Oak);for(let o=-3;o<=3;o++){for(let f=0;f<8;f++)s(o*.387,.972+.026*Math.cos(f*2),-.996-f*.071,.357,.36,.025,[Z,o0,u0,t1,L0][(f+o+4)%5],n.Paint);const l=o*.63;e.tube(a(l,1.91,-3.082),a(l,1.91,-3.01),.287,A,n.Rubber,24,.287,!0),e.tube(a(l,1.91,-3.014),a(l,1.91,-2.998),.094,o%2?t1:Z,n.Paint,16,.094,!0)}}else if(c===915){s(0,1.487,-3.04,3.2,2.725,.06,7899527,n.Linen),e.tube(a(-1.712,2.755,-2.966),a(1.712,2.755,-2.966),.078,Z,n.Linen,16);for(const o of[-1,1]){const l=o*1.462;for(let f=-1;f<2;f++)u.tube(a(l+.393*f,.15,-1.35+(f?.21:-.41)),a(l,.795,-1.35),.022,j);e.tube(a(l,.597,-1.35),a(l,1.842,-1.35),.026,A),e.tube(a(l,1.787,-1.26),a(l-.267*o,1.713,-1.69),.126,A,n.Fabric,8,.462,!0),e.tube(a(l-.267*o,1.713,-1.69),a(l-.274*o,1.709,-1.711),.448,Z,n.Linen,8,.448,!0);for(let f=0;f<3;f++)i(o*2.319,.47+f*.683,-.085,8+(f+1)%3,.419)}y1(e,t,0,.151,-2.395,1.229)}else{if(c===921||c===927)for(let o=-18;o<=18;o++)s(o*.14,1.476,-2.247+.124*Math.cos(o),.154,2.619,.144,o%2?7876904:9583920,n.Linen);else fo(e,u,t,c);y1(e,t,-1,.153,-.98,2.36)}}function fo(e,u,t,c){const{p:r,box:a}=t,s=s0(c*372),i=[10177074,3572110,Z,14918208,6576457,o0,8151093];for(let o=-2;o<=2;o++)a(o*1.148,1.292,-2.876,.084,2.302,.462,u0,n.Oak);for(let o=0;o<4;o++){const l=o*.526+.286;a(0,l,-2.87,4.73,.064,.505,L0,n.Oak);for(let f=0;f<16;f++){const d=(f-7.5)*.287,b=.171+s()*.248,h=i[Math.floor(s()*i.length)];if([267,303,339,381,993,1029].includes(c)){const m=r(d,l+.036,-2.822);u.tube(m,m.clone().add(p(0,b*.57)),.069,h,n.Porcelain,10,.129),u.tube(m.clone().add(p(0,b*.57)),m.clone().add(p(0,b)),.129,h,n.Porcelain,10,.05),R0(u,m.clone().add(p(0,b)),.052,.008,h,2,!1,n.Porcelain)}else s()>.171&&(a(d,l+.034+b*.5,-2.783,.245,b,.292,h,n.Paint),s()<.63&&a(d,l+.027+b*.5,-2.634,.106,.087,.012,Z))}}}function M3(e,u,t,c,r){const{p:a,box:s}=t;if(c===165||c===195)for(const i of[-1,0,1]){const o=i*1.581;if(c===195)s(o,.819,-1.31,1.204,1.329,1.205,14015436,n.Enamel),R0(e,a(o,.833,-.675),.404,.072,j,1),e.tube(a(o,.833,-.71),a(o,.833,-.641),.335,A,n.Glass,24,.335,!0),s(o,1.33,-.699,.373,.107,.05,o0);else{s(o,1.815,-3.12,1.367,1.842,.112,u0,n.Oak),s(o,1.815,-3.038,1.213,1.662,.063,9612211,n.Glass),s(o,1.044,-2.841,1.595,.121,.71,Z),e.tube(a(o,.16,-1.58),a(o,.578,-1.58),.257,j,n.Steel,12,.062,!0),h0(e,a(o,.661,-1.58),.339,.122,.352,7418668,n.Rubber),s(o,.973,-1.257,.618,.633,.132,7418668,n.Rubber);for(const l of[-1,1])s(o+.333*l,.817,-1.536,.081,.09,.507,A,n.Rubber)}}else if(c===213){for(let i=-2;i<=2;i++)R0(e,a(i,1.826,-2.82),.384,.04,A,1),R0(e,a(i,1.826,-2.82),.346,.019,j,1);s(1.37,.64,-.996,1.978,.996,.726,t1,n.Enamel);for(let i=0;i<5;i++)s(1.37,.292+i*.178,-.627,1.833,.031,.042,j)}else if(c===375||c===177){for(let i=0;i<5;i++)for(let o=-5;o<=5;o++)s(o*.446,.59+.411*i,-2.977,.428,.391,.4,c===177?3959126:o0,n.Enamel),s(o*.446,.637+.411*i,-2.769,.172,.067,.024,Z);s(.56,.623,-1.031,3.393,.944,.814,u0,n.Oak),A0(e,t,-1.878,.783,-.236,1.217,1.562,12,r===1),s(-1.878,1.551,-.339,1.344,1.72,.153,o0)}else if(c>=441&&c<=489){for(const i of[-1,1]){const o=i*1.09;s(o,1.051,-1.461,.167,1.815,1.509,o0,n.Foundry),R0(e,a(o,1.48,-.647),.246,.037,t1,1);for(let l=-1;l<2;l++)e.tube(a(o+.245*l,1.48,-.647),a(o,1.48+l*.245,-.647),.017,t1);for(let l=0;l<5;l++)e.tube(a(l*.518-1.362,2.48,-1.631),a(l*.518-.846,2.918,-1.631),.042,j,n.Foundry)}for(let i=0;i<3;i++)e.tube(a(-1.11,.615+i*.538,-1.24),a(1.112,.615+i*.538,-1.24),.247,i===1?A:j,n.Steel,24,.247,!0);for(let i=-1;i<=1;i+=2){const o=i<0?1.651:1.288;e.tube(a(i*1.999,.146,-1.56),a(i*1.999,o,-1.56),.475,Z,n.Paint,24,.475,!0),e.tube(a(i*1.999,o,-1.56),a(i*1.999,o+.028,-1.56),.112,u0,n.Oak,12,.112,!0)}A0(e,t,0,1.846,-3.216,3.584,.696,13,r===1)}else if(fo(e,u,t,c),c>=393&&c<=435){const i=c%4===1?-1.68:1.68;s(i,.657,-.239,1.132,.994,.803,u0,n.Oak),s(i,1.233,-.243,.701,.153,.514,12567986,n.Enamel),s(i,1.346,-.243,.623,.061,.451,j,n.Steel),e.tube(a(i+.323,1.212,-.427),a(i+.323,1.884,-.427),.024,j),s(i+.319,1.856,-.412,.437,.211,.127,o0,n.Enamel),s(i+.319,1.856,-.343,.39,.137,.026,A);for(let o=0;o<6;o++)s(i+.181+.053*o,1.867,-.322,.019,.063,.011,9291362,n.Glow)}else if(c===351)for(let i=-4;i<=4;i++)h0(u,a(i*.323,.272,-.367),.198,.086,.104,i%2?u0:A,n.Rubber);else if(c===201||c===279||c===315||c===285)for(let i=-3;i<4;i++){const o=.334+Math.cos(i)*.193;e.tube(a(i*.474,o,-1.77),a(i*.474,2.501,-1.77),.227,[o0,Z,3620696,u0][Math.abs(i)],n.Linen,14,.227,!0)}}function Nt(e,u,t,c,r,a,s){const{box:i}=e;i(u,t+a*.5,c,r,a,.3,s,n.Oak);for(const o of[-1,1])i(u+o*r*.362,t+a*.5,c,.043,a+.018,.316,6832424,n.Enamel),i(u+o*.086,t+a+.04,c,.023,.076,.018,j),i(u+o*r*.285,t+a*.812,c+.157,.044,.068,.013,13211724,n.Steel);i(u,t+a+.071,c,.19,.032,.033,A)}function k3(e,u,t){const{p:c,box:r}=t;for(let a=0;a<4;a++)for(let s=0;s<12;s++){const i=-4.24+s*.716,o=.49+.682*a;r(i,o,-3.76,.699,.664,1,a%2?5468787:8884874,n.Enamel),r(i+.221,o,-3.24,.029,.108,.041,Z),r(i,o+.111,-3.235,.24,.091,.016,14731913);for(let l=0;l<4;l++)r(i,o-.224+l*.021,-3.248,.191,.009,.022,c0)}A0(e,t,-3.683,1.1,.11,.993,1.28,0),r(1.27,.527,-.371,4.97,1.054,.739,7636342,n.Foundry),r(1.27,1.092,-.37,5.039,.084,.823,u0,n.Oak);for(let a=0;a<3;a++)Nt(t,a*1.18,1.132,-.261,.818,.431+.072*a,[9987380,2643809,8467232][a]);r(-2,.259,.969,1.69,.086,.758,o0,n.Foundry);for(const a of[-1,1]){for(const s of[-1,1])R0(u,c(-2+s*.592,.129,.969+a*.266),.104,.033,A,1,!1,n.Rubber);e.tube(c(-2.771,.26,.969+a*.311),c(-2.891,1.096,.969+a*.311),.03,j)}r(-2.891,1.09,.969,.072,.064,.676,c0),Nt(t,-1.881,.307,.954,1.051,.63,11829586)}function xt(e,u,t,c,r,a){const{p:s}=u;e.tube(s(t,c,r-.068),s(t,c,r+.017),a,Z,n.Porcelain,44,a,!0),R0(e,s(t,c,r+.021),a,.034,c0,1);for(let i=0;i<12;i++){const o=(l,f)=>s(t+Math.sin(l*.523599)*f*a,c+Math.cos(l*.523599)*f*a,r+.042);e.tube(o(i,.76),o(i,.906),.014,c0),(i===0||i===10)&&e.tube(o(i,0),o(i,i?.515:.726),.024,A)}}function P3(e,u,t){const{p:c,box:r}=t;A0(e,t,0,1.33,-4.07,5.115,1.78,1),r(-.61,.472,-.238,8.14,.949,.667,6719620,n.Porcelain),r(-.61,.987,-.231,8.25,.087,.851,13021583,n.Granite);for(let a=-2;a<=1;a++){const s=a*1.976+.446;for(const i of[-1,1])r(s+.892*i,1.829,-.041,.066,1.615,.116,o0,n.Enamel);r(s,2.596,-.041,1.846,.18,.144,o0,n.Enamel),r(s,2.266,-.043,1.707,.451,.042,8692653,n.Glass),r(s,1.15,-.49,.665,.235,.392,3555912,n.Enamel),r(s,1.287,-.51,.491,.062,.094,Z),r(s+.57,1.051,.017,.33,.042,.307,Z);for(let i=0;i<3;i++)r(s+.57,1.075,.051+.032*i,.191,.008,.013,t1);for(let i=0;i<2;i++)e.tube(c(s+.808,0,.38+i*1.112),c(s+.808,.943,.38+i*1.112),.033,j);e.tube(c(s+.808,.943,.38),c(s+.808,.943,1.493),.041,o0)}xt(e,t,4.434,2.213,.22,.47),A0(e,t,4.44,.42,.142,1.016,1.092,3)}function q3(e,u,t){const{p:c,box:r}=t;for(let a=-1;a<=1;a++){for(const i of[-2.87,-1.256])y1(u,t,3*a,0,i,2.62);const s=a*3.084;t.reveal(s,1.182,-4.123,2.406,1.642,16+a,.14),e.tube(c(s,3.91,-1.61),c(s,2.823,-1.61),.021,j);for(let i=0;i<3;i++){const o=i*2.094,l=p(Math.sin(o),0,Math.cos(o)),f=p(l.z,0,-l.x),d=c(s,2.824,-1.61),b=(h,m)=>d.clone().addScaledVector(l,h).addScaledVector(f,m).add(p(0,m*.24));u.quad(b(.03,-.035),b(.03,.035),b(.722,-.072),b(.722,.072),9407090,n.Foundry)}u.tube(c(s,2.751,-1.61),c(s,2.926,-1.61),.128,c0,n.Enamel,12,.128,!0)}xt(e,t,4.624,2.283,.21,.421),A0(e,t,-4.667,.981,.164,.976,1.388,2),r(4.568,.548,.34,.642,1.096,.627,11713203,n.Enamel),r(4.568,.846,.662,.501,.344,.058,c0),e.tube(c(4.568,1.093,.34),c(4.568,1.627,.34),.198,4227224,n.Glass,20,.202,!0);for(let a=0;a<3;a++)r(a*2.336-2.289,3.282,-.11,1.694,.066,.096,16770995,n.Bulb)}function C3(e,u,t){const{p:c,box:r}=t;for(let a=-3;a<=2;a++){const s=a*1.165;r(s,.475,-.26,.388,.952,1.266,j,n.Foundry),r(s,.964,-.26,.406,.067,1.269,o0,n.Enamel),r(s,.993,.162,.183,.031,.298,3160636,n.Glass),r(s,.781,.38,.157,.062,.029,a===0?7328926:14571311,n.Glow),a<2&&e.tube(c(s,.684,.121),c(s+.864,.68,.121),.034,j)}A0(e,t,-.76,2.033,-1.34,4.278,.953,4);for(const a of[-1,1])e.tube(c(-.76+a*1.92,2.942,-1.34),c(-.76+a*1.92,4.02,-1.34),.018,A);r(3.743,1.278,-.332,1.586,2.557,1.508,3958629,n.Enamel),t.reveal(3.74,1.18,.428,1.265,1.064,417,.103),C0(u,c(-4.56,0,.585),1.372,31)}function j3(e,u,t,c){const r=(t-1041)/12,a=ae(t,-1,6)-2.754,s=B.elevation(t)+.832,i=n0(e,p(a,s,t),1),{p:o,box:l}=i,f=[4.02,6.43,5.49,4.227][r];c.push(t,a-4.61,s-4,s+f),l(0,-2.002,-3.58,12.018,4,11.027,f0,n.Ashlar),l(0,-.082,-2.81,12.041,.162,9.476,12038815,n.Granite),l(0,f*.5,-6.551,12.001,f,4.666,13419426,n.Render),l(0,.397,-4.156,11.998,.791,.157,o0,n.Porcelain);for(const h of[-1,1]){l(h*5.874,f*.5,-2.032,.237,f,4.404,11905681,n.Render),l(h*5.131,1.911,-.113,1.408,3.822,.368,13485745,n.Render),i.pipe(h*5.612,0,.171,f+.072);for(let m=0;m<4;m++)l(h*5.103,.102+.146*m,.112,1.408,.118,.096,o0,n.Porcelain);for(const m of[-2.351,.106])l(h*5.874,f+.252,m,.123,.328,4.6,o0,n.Foundry)}l(0,f-.056,-3.943,12.17,.212,9.808,9209200,n.Concrete),l(0,f+.141,-3.9,12.227,.211,9.901,o0,n.Zinc);const d=n0(e,o(-5.995,0,-4.324));for(const h of[-2.361,.36,2.599])d.reveal(h,1.211,.023,1.538,1.711,170+h,.163);d.pipe(1.534,0,.141,f);for(let h=-2;h<=2;h++){const m=h*2.187;f>4.3&&i.reveal(m,3.949,.046,1.909,f-4.139,85+h,.156),l(m,3.517,-1.862,2.152,.154,8.886,o0,n.Foundry),e.tube(o(m,2.517,.162),o(m,3.426,2.276),.049,c0),h%2===0&&(pt(e,o(m,3.467,1.147),.487),e.light(o(m,2.222,-2.222),16768159,2.914,4.756))}l(0,3.586,-1.346,12.026,.14,7.62,13879726,n.Render),l(0,3.411,2.413,12,.277,.165,o0,n.Enamel),ao(u,i,0,3.247,2.515,11.977);for(const h of[-1,1]){const m=h*5.331;l(m,1.716,2.216,.229,3.422,.241,o0,n.Foundry),l(m,.261,2.216,.347,.521,.369,9865072,n.Ashlar)}for(let h=0;h<4;h++)l(2.846+h*.376,-.111-h*.176,2.193,2.572,.206,.46,10722437,n.Granite);const b=p1(t,-1);if(l(0,3.317,2.603,5.636,1.155,.169,1650485,n.Enamel),e.sign(o(0,3.317,2.697),5.471,1.042,-1,b.sign),r===1){const h=n0(e,o(-6.19,0,-2.116));h.box(0,4.99,.181,5.31,1.425,.343,o0,n.Enamel),e.sign(h.p(0,4.99,.364),5.278,1.389,0,y0.quay),A0(e,i,0,4.533,.41,7.868,1.266,5),xt(e,i,-5.023,5.128,.373,.741)}l(-2.836,f+1.112,-5.471,5.066,1.934,2.925,9410957,n.Render),l(-2.836,f+2.126,-5.463,5.34,.164,3.232,o0,n.Zinc);for(let h=0;h<2;h++)e.tube(o(-5.112,f+1.562+h*.166,-3.916),o(-.272,f+1.562+h*.166,-3.916),.045,h?j:Z),e.tube(o(-.272+h*.18,f+.184,-3.916),o(-.272+h*.18,f+1.562+h*.166,-3.916),.046,h?j:Z);for(let h=0;h<3;h++)i.ac(-4.54+1.56*h,f+.855,-4);for(const h of[-1,1])e.tube(o(3.681+h*.384,0,-9),o(3.681+h*.384,f+.946,-9),.039,j);for(let h=0;h<f*3+3;h++)e.tube(o(3.297,h*.311,-9),o(4.065,h*.311,-9),.021,j);[k3,P3,q3,C3][r](e,u,i)}function T3(e,u,t){const c=ae(t,-1,5.95)-3.74,r=n0(e,p(c,B.elevation(t)+.28,t),1),{box:a,p:s}=r;if(a(0,-1.489,-3,12.075,3.015,11.96,f0,n.Ashlar),t===1089||t===1125){a(0,1.371,-7.752,12.211,4.883,.741,7829609,n.Ashlar),a(0,3.928,-7.751,12.277,.231,.932,9868674,n.Render);for(const i of[-3.687,1.781,4.741])e.fixture("tree"+Math.floor(Math.abs(i))%3,s(i,.012,-5.68),t+i,1.043);no(e,s(-3.515,0,1.786),3.56),y1(e,r,.398,0,.857,3.611),A0(e,r,4.461,1.436,.871,2.06,.7,7);for(const i of[3.624,5.292])a(i,1.04,.873,.064,2.091,.069,c0)}else{const i=t===1101?4.38:7.66;a(0,i*.5,-3.192,11.916,i,6.298,11377280,n.Render),a(0,i,-3.166,12.13,.233,7.381,5334375,n.Zinc);for(let o=0;o<i-1;o+=3.53)for(let l=-1;l<=1;l++)r.reveal(l*3.473,o+1.128,.04,2.512,1.939,284+o+l,.173);r.pipe(-5.718,0,.236,i),r.canopy(-.627,3.276,.17,7.825,1.489,o0)}for(let i=0;i<2;i++)C0(u,s(3.029+i*.851,0,1.986),1.261+i*.388,83+i,!0)}function K3(e){const u=B.length,t=3.391,c=(r,a,s=0)=>K0(u,r,a).add(p(0,0,s));for(const r of[-1,1]){const a=r*t;e.box(c(a,.074),.617,.148,.947,c0,n.Foundry);for(const s of[-1,1])for(const i of[-1,1]){e.tube(c(a+.19*i,0,.277*s),c(a+.19*i,4.595,.277*s),.052,j,n.Enamel),e.tube(c(a+.19*i,.134,.277*s),c(a+.19*i,.208,.277*s),.076,Z,n.Steel,6,.076,!0),e.tube(c(-t-.184,4.002+.468*i,.277*s),c(t+.184,4.002+.468*i,.277*s),.059,c0);for(let o=0;o<9;o++){const l=.502*o;e.tube(c(a+.19*i,l,.277*s),c(a+.19*i,l+.502,-.277*s),.023,j),s===1&&e.tube(c(a+.19*i,l,.277),c(a-.19*i,l+.502,.277),.024,j)}}e.box(c(a,.782),.471,1.237,.666,o0,n.Canvas);for(const s of[1.302,.251])e.box(c(a,s),.493,.057,.69,Z,n.Paint);e.box(c(a-.112*r,1.482,-.344),.205,.144,.213,A,n.Foundry),e.tube(c(a-.134*r,1.487,-.403),c(a-.134*r,1.487,-.51),.053,2372915,n.Glass,14,.053,!0),e.sag(c(a,1.438,-.341),c(a,.226,.458),.481,.014,A)}for(let r=0;r<14;r++)for(const a of[-1,1])e.tube(c(-3.5+.5*r,3.542,a*.26),c(-3+.5*r,4.473,a*.26),.033,j);e.box(c(0,4.003),5.964,1.103,.712,1584947,n.Enamel),e.sign(c(0,4.002,-.364),5.766,.996,0,y0.finish);for(const r of[-2.4,0,2.4])e.box(c(r,4.682,-.335),.732,.108,.367,c0,n.Steel),e.box(c(r,4.652,-.527),.662,.094,.041,16768921,n.Bulb),e.light(c(r,4.441,-.819),16767899,3.81,6.91)}const T0=2308928,Pe=10503723,J1=8596263,qe=1332072,Ce=2519658,Z0=15126428,oe=16491572;function wt(e,u,t,c,r,a){const s=s0(c*r*17),i=(o,l,f,d,b,h=n.Paint,m=.09)=>e.tube(t(o,l,f),t(o+m,l,f),d,b,h,20,d,!0);if(a==="laundry"||a==="music")for(const o of[-1.65,-.55,.55,1.65])a==="laundry"?(e.box(t(.51,.84,o),.69,1.39,1.04,15263962),i(.859,.78,o,.434,j,n.Steel),i(.958,.78,o,.34,A,n.Glass),e.box(t(.87,1.36,o+.19),.04,.109,.35,T0)):(e.box(t(.26,1.72,o),.12,1.12,1.08,[12543310,4620156,15249497,4609662][Math.floor(o+2)],n.Paint),i(.33,1.76,o,.456,A,n.Rubber),i(.44,1.76,o,.14,oe));else if(a==="piano"){e.box(t(.43,1.74),.42,1.9,4.31,3482401,n.Timber);for(let o=0;o<21;o++){const l=r*(o-10)*.195;e.box(t(.68,1.72,l),.102,1.28,.182,Z),o%7!==2&&o%7!==6&&e.box(t(.75,1.967,l+.099*r),.173,.74,.117,A)}}else if(a==="film"){e.box(t(.46,1.41),.47,1.956,4.24,J1);for(const o of[-1.028,1.028]){e.box(t(.75,1.39,o),.113,1.71,1.854,v0,n.Bronze),e.box(t(.823,1.41,o),.084,1.52,1.686,1515554),i(.9,1.49,o,.617,Z0),i(1.041,1.49,o,.102,v0);for(let l=0;l<6;l++)i(1.011,1.49+Math.sin(l*1.047)*.374,o+Math.cos(l*1.047)*.374,.147,J1);for(const l of[-1,1])for(let f=0;f<6;f++)u.box(t(.886,.758+.253*f,o+l*.777),.054,.144,.075,oe,n.Glow)}}else if(a==="barber"){const o=(l,f)=>t(1.13+.148*Math.cos(f),l,-2.12+.148*Math.sin(f));for(let l=0;l<40;l++)for(let f=0;f<12;f++){const d=(b,h)=>o(1.28+b*.0334,h*Math.PI/6+b*.32);u.quad(d(l,f),d(l,f+1),d(l+1,f),d(l+1,f+1),[J1,Z,qe,Z][Math.floor(f/3)],n.Paint)}for(const l of[1.26,2.62])e.tube(t(1.13,l-.05,-2.12),t(1.13,l+.05,-2.12),.18,v0,n.Steel,12,.18,!0)}else if(a==="bike")for(const o of[-1.68,-.55,.58,1.71]){for(let l=0;l<16;l++){const f=d=>t(.41,1.49+.411*Math.sin(d*Math.PI/8),o+.411*Math.cos(d*Math.PI/8));e.tube(f(l),f(l+1),.045,A,n.Rubber,5),u.tube(t(.41,1.49,o),f(l),.008,j,n.Steel,3)}i(.4,1.49,o,.07,v0)}else if(a==="post"){e.tube(t(.93,.14,-1.61),t(.93,1.66,-1.61),.352,1857087,n.Paint,14,.352,!0),e.tube(t(.93,1.66,-1.61),t(.93,1.89,-1.61),.417,1857087,n.Paint,14,.091,!0),e.box(t(1.28,1.28,-1.61),.048,.16,.43,A);for(let o=-2;o<=2;o++)for(let l=0;l<3;l++){const f=.97+l*.36,d=o*.48+.49;e.box(t(.34,f,d),.24,.346,.452,2384978),u.box(t(.47,f+.04,d),.04,.047,.29,A),u.box(t(.47,f-.04,d),.04,.081,.14,Z)}}else if(a==="book"||a==="pottery"||a==="grain"){const o=a==="grain"?1:3;for(let l=0;l<o;l++){const f=o===1?.86:.52+l*.58;e.box(t(.69,f-.13),.73,.23,4.09,10445114,n.Timber);for(const b of[-2,0,2])e.box(t(.69,f-.42,b),.63,.72,.067,6569258,n.Timber);const d=a==="book"?37:a==="pottery"?8:5;for(let b=0;b<d;b++){const h=(b+.5)*3.91/d-1.96;if(a==="book"){const m=.21+s()*.17;u.box(t(.82,f+m/2,h),.32,m,.092,[11355691,2117966,14993288,9585966,4149590][Math.floor(s()*5)]),u.box(t(.981,f+m-.066,h),.011,.031,.094,Z)}else if(a==="pottery"){const m=[1794673,7221797,10377008,8891549,14009241][Math.floor(s()*5)],v=x=>t(.75,f+x,h);e.tube(v(0),v(.17),.11,m,n.Paint,10,.182),e.tube(v(.17),v(.29),.182,m,n.Paint,10,.074),e.tube(v(.29),v(.33),.073,m,n.Paint,10,.092,!0)}else{const m=v=>t(.84,f+v,h);e.tube(m(0),m(.51),.298,13079900,n.Fabric,12,.328),e.tube(m(.49),m(.636),.323,[13063206,14464369,11828264,9578781,6902827][b],n.Fruit,12,.084,!0)}}}}else if(a==="flower")for(let o=-3;o<=3;o++){e.tube(t(.994,.07,o*.59),t(.994,.69,o*.59),.188,Ce,n.Paint,9,.248,!0);for(let l=0;l<12;l++){const f=1.02+s()*.59,d=t(.99+s()*.55-.25,f,o*.59+s()*.53-.28);u.tube(t(1,.58,o*.59),d,.014,3760424,n.Stem,4);const b=[16307812,14506357,16772041,14365748][(o+4)%4];e.tube(d,d.clone().add(p(0,.087)),.053,b,n.Fruit,7,.074,!0);for(let h=0;h<5;h++){const m=h*1.257,v=p(Math.cos(m),0,Math.sin(m)),x=p(v.z,0,-v.x),k=d.clone().addScaledVector(v,.113).add(p(0,.102+.069*s()));u.quad(d.clone().addScaledVector(x,-.016),d.clone().addScaledVector(x,.016),k.clone().addScaledVector(x,-.061),k.clone().addScaledVector(x,.061),b,n.Fruit)}}}else if(a==="fan")for(const o of[-1.32,0,1.32]){const l=d=>t(.52+.03*(d%2),1.79+.64*Math.sin(d*Math.PI/12),o+.64*Math.cos(d*Math.PI/12)),f=t(1.18,1.79,o);for(let d=0;d<24;d++)e.quad(f,l(d),l(d+1),l(d+1),d%4===0?Z0:o===0?Ce:12075558,n.Fabric),u.tube(l(d),f,.012,v0,n.Timber,4)}else if(a==="indigo")for(let o=0;o<5;o++){const l=(o-2)*.91;e.panel(t(.75,2.37,l-.43),t(.75,2.37,l+.43),-1.51-.31*s(),[2380404,6589852,1324625][o%3],n.Fabric);for(let f=0;f<4;f++)u.box(t(.82,1.117+f*.095,l),.022,.037,.826,Z0)}}function R3(e,u,t,c,r,a){const s=Math.floor((c-441)/6),i=[11361336,10046256,11364938,8930861][(s+(r+1))%4],o=p1(c,r),l=4546660;o?Ge(e,u,t(0,0),c,r,a,i,n.Brick,!0):e.box(t(-4,a/2-1.5),8,a+3,5.99,i,n.Brick),e.box(t(.09,-.53),.24,1.94,5.996,9603705,n.Concrete);for(const b of[-2.85,2.85])e.box(t(.17,a/2,b),.37,a+.25,.28,11176546,n.Brick),e.box(t(.31,.41,b),.42,1.61,.39,8945521,n.Concrete),e.box(t(.18,a-.03,b),.54,.41,.48,11836282,n.Concrete);const f=(b,h,m,v,x,k)=>{const y=(S,w,M,T,G,L,U)=>e.box(k?t(b+M,h+w,m-S):t(b+S,h+w,m+M),k?T:.08,G,k?.08:T,L,U);y(0,0,0,v,x,2967884,n.Glass);for(let S=-4;S<=4;S++)y(.079,0,v*S/8,S%2?.043:.083,x+.11,T0,n.Steel);for(let S=-2;S<=2;S++)y(.084,S*x/4,0,v+.09,.075,T0,n.Steel);y(.164,-x*.5-.07,0,v+.24,.14,12757379,n.Concrete)};if(c===441&&r===-1||c===477&&r===1)e.sign(t(.21,3.37),5.33,5.67,r,c===441?0:3,n.Mural);else if(f(.071,5.97,0,4.84,2.33,!1),o||e.box(t(.11,1.63),.18,3.47,4.56,5138536,n.Grid),!o)for(let b=-2;b<=2;b++)e.box(t(.24,2.46,b*.87),.096,.68,.74,2505532,n.Glass);if(o){e.box(t(.29,3.68),.177,.98,4.7,T0),e.sign(t(.39,3.68),4.64,.934,r,o.sign),e.box(t(.66,3.12),1.52,.118,5.3,l,n.Steel),e.box(t(1.39,3.02),.073,.057,4.71,Z0,n.Glow);for(const b of[-2.43,0,2.43])u.tube(t(.39,4.41,b),t(1.33,3.15,b),.042,T0)}a>10&&f(.07,9.48,0,4.85,2.09,!1),e.quad(t(-8,a+2.25,-3),t(-8,a+2.25,3),t(.43,a,-3),t(.43,a,3),l,n.Steel),e.box(t(-7.98,a+1.09),.12,2.22,5.98,8492692,n.Glass);for(const b of[-3,3])e.quad(t(-8,a,b),t(0,a,b),t(-8,a+2.25,b),t(0,a,b),i,n.Brick);if((c===465||c===471)&&r===-1){const b=c===465?4.07:4.74;e.box(t(-b/2,3.26,-3.009),b+.12,5.38,.091,T0),e.sign(t(-b/2,3.26,-3.07),b,5.24,0,c===465?1:2,n.Mural),f(-4,7.16,-3.069,6.33,1.67,!0)}else f(-3.98,4.53,-3.06,6.33,3.71,!0);for(let b=0;b<2;b++){const h=(v,x)=>t(.52,x,v),m=7.78+.39*b;e.tube(h(-3,m),h(3,m),.142,b?Pe:8817802,n.Steel,10),e.tube(h(-2.47+b*.33,-1.18),h(-2.47+b*.33,m),.118,b?Pe:j,n.Steel,9);for(const v of[-2.61,0,2.61])u.tube(h(v,m),h(v+.12,m),.19,v0,n.Steel,9)}}function A3(e,u,t,c,r,a){const s=(c-897)/6,i=[14664344,9152161,15258291,11893342][(s+1+r)%4],o=r===1?J1:Ce;Ge(e,u,t(0,0),c,r,a,i,n.Render,!!p1(c,r)),(s+r)%3!==0&&lo(e,u,t(0,0),c,r,p1(c,r)?7.115:3.558);for(const f of[a,a+.39,a+.72])e.box(t(-3.93,f),8.76-(f-a)*.47,.245,6,Z0);if(s%3===0){e.box(t(.127,a+.42),.36,2.31,2.78,i);for(let f=-2;f<=2;f++)e.box(t(.37,a+.57,f*.44),.103,1.54-.23*Math.abs(f),.125,v0,n.Bronze)}for(let f=1;f<a/3.56-.1;f++){const d=f*3.56;for(const b of[-2.78,2.78])e.box(t(.116,d+1.79,b),.351,3.56,.32,Z0);for(const b of[-1.75,0,1.75]){e.box(t(.107,d+1.66,b),.121,2.73,1.46,o),e.box(t(.18,d+1.66,b),.066,2.54,1.26,3625563,n.Glass);for(const h of[-1,1])u.box(t(.22,d+1.66,b+.23*h),.066,2.57,.048,v0,n.Bronze);e.box(t(.263,d+2.29,b),.093,.075,1.34,Z0)}for(const b of[-1.65,-4.1,-6.56])e.box(t(b,d+1.8,-3.04),1.8,2.39,.114,o),e.box(t(b,d+1.8,-3.12),1.6,2.19,.087,3556936,n.Glass),u.box(t(b,d+1.8,-3.17),.07,2.17,.06,v0,n.Bronze),e.box(t(b,d+2.38,-3.18),1.68,.067,.084,Z0),e.box(t(b,d+.64,-3.21),1.97,.14,.47,Z0);e.box(t(-3.88,d+3.42),8.68,.209,5.99,Z0),e.box(t(.48,d+3.3),.19,.117,6.01,o)}const l=p1(c,r);if(l){if(c===909||c===921||c===945){for(let f=0;f<3;f++)e.box(t(.68,2.88+f*.177),1.41+f*.092,.163,5.69+f*.084,f%2===0?o:Z0);for(let f=-9;f<=9;f++)u.box(t(1.46,2.798,f*.282),.093,.084,.086,16760154,n.Glow)}else e.box(t(.716,2.893),1.589,.134,5.967,o,n.Zinc);if(Qe(l.sign)){e.box(t(1.08,5.69,-2.11),1.406,4.63,.45,v0,n.Bronze),e.sign(t(1.08,5.69,-2.357),1.21,4.53,0,l.sign,n.Scroll);for(const f of[.34,1.82])e.box(t(f,5.69,-2.363),.046,4.64,.046,16757078,n.Glow)}else e.sign(t(.44,3.98),4.93,1.014,r,l.sign);l.display!=="film"&&wt(e,u,t,c,r,l.display)}}function G3(e,u,t,c,r,a){const s=t>=441&&t<=489,i=t>=897&&t<=957;if(t>=1035&&t<1150&&c===-1)return t<=1077&&t%12===9&&j3(e,u,t,a),t>=1089&&t<=1125&&t%12===9&&T3(e,u,t),!0;if(!s&&!i)return!1;const o=c*(r+(i?2.22:2.11)),l=B.elevation(t),f=(b,h,m=0)=>p(o-c*b,l+h,t+m),d=s?(t+3*c)%24?8.46:11.51:i?((t+3*c)%18?3:4)*3.56:7.92;return a.push(t,o+c*4,l-2.95,l+d),p1(t,c)&&e.light(f(1.69,2.54),s?c<0?5357055:16742181:i?c<0?16758618:16729630:16756312,3.5,7.7),s?R3(e,u,f,t,c,d):i&&A3(e,u,f,t,c,d),!0}function F3(e,u,t){const c=(a,s,i=0)=>p(B.xAt(t)+a,B.elevation(t)+s,t+i),r=I0(t)+.56;if(t>=600&&t<634&&N3(e,u,t),t===390||t===441||t===900||t===609){const a=t===900,s=t===441,i=t===390,o=a?y0.film:s?y0.factory:i?y0.market:y0.underpass,l=a?J1:s?Pe:i?Ce:qe,f=a?5.76:s?5.5:4.96;for(const d of[-1,1])e.tube(c(d*r,-.51),c(d*r,f+.86),.117,l,n.Steel,8),e.tube(c(d*r,f-1.39),c(d*(r-1.026),f-.58),.083,l,n.Steel,6);e.box(c(0,f),r*2+.38,1.29,.375,l,n.Paint),e.sign(c(0,f,-.2),r*2+.24,1.199,0,o);for(const d of[-.646,.646])e.box(c(0,f+d),r*2+.54,.102,.617,a?v0:T0,n.Steel);if(a){for(let d=-2;d<=2;d++)e.box(c(d*.46,f+1.009),.318,1.98-.53*Math.abs(d),.273,v0,n.Bronze);for(let d=-9;d<=9;d++)u.box(c(r*d/9,f-.66,-.342),.082,.082,.064,oe,n.Glow)}}if(t>=390&&t<423)for(const a of[-1,1]){const s=(l,f)=>p(B.xAt(l)+a*f*(I0(l)+1.54),B.elevation(l)+5.39-f*1.18,l),i=a===1?2586219:13860903,o=t%4===0?Z:i;e.quad(s(t,.29),s(t,1),s(t+1,.29),s(t+1,1),o,n.Fabric),e.tube(s(t,.305),s(t+1,.305),.076,T0,n.Steel,6),t%4===0&&(e.tube(s(t,0),s(t,1),.079,T0,n.Steel,5),e.tube(s(t,.55),s(t,.55).add(p(0,-.44)),.026,A),e.tube(s(t,.55).add(p(0,-.41)),s(t,.55).add(p(0,-.56)),.096,oe,n.Steel,8,.265),e.tube(s(t,.55).add(p(0,-.56)),s(t,.55).add(p(0,-.62)),.23,Z,n.Glow,9,.19,!0))}if(t===451||t===481){const a=r+2.83;for(const s of[-1,1]){for(const i of[5.76,6.83])e.box(c(0,i,s*.82),2*a,.177,.148,T0,n.Steel);for(let i=-6;i<6;i++)e.tube(c(i*a/6,5.76+(i%2?1.07:0),s*.82),c((i+1)*a/6,5.76+(i%2?0:1.07),s*.82),.068,T0,n.Steel,5);e.tube(c(-a,6.27,s*.36),c(a,6.27,s*.36),.317,s===1?Pe:14983479,n.Steel,12)}}if(t===1068||t===1076)for(const a of[-1,1]){const s=a*(r-.14);e.tube(c(s,.13),c(s,4.1),.037,j);for(let i=0;i<3;i++){const o=4.04-i*.48;e.quad(c(s,o),c(s,o-.424),c(s+a*.87,o-.29,.15),c(s+a*.87,o-.29,.15),[Z,qe,16732964][i],n.Fabric)}}}function N3(e,u,t){t>=601&&t<638&&t%6===0&&e.light(p(B.xAt(t),B.elevation(t)+3.93,t),t%12?7920895:16749104,4.3,7.4);const c=B.elevation(610)+7;if(t===607){e.box(p(B.xAt(t),c+.46,t+1.47),16,.961,3.66,11512481,n.Concrete);for(const r of[c+1.31,c+2.03])e.tube(p(B.xAt(t)-8,r,t-.35),p(B.xAt(t)+8,r,t-.35),.081,j,n.Steel,6);for(let r=-8;r<=8;r++)e.box(p(B.xAt(t)+r,c+1.49,t-.35),.092,1.26,.096,j,n.Steel)}for(const r of[-1,1]){const a=(i,o,l)=>p(B.xAt(i)+r*(I0(i)+o),B.elevation(i)+l,i),s=(i,o,l,f,d)=>e.quad(a(t,l,i),a(t+1,l,i),a(t,l,o),a(t+1,l,o),f,d);if(r<0){if(s(-1.6,8.7,2.49,11515061,n.Concrete),s(.44,2.53,2.462,2646903,n.Paint),e.box(a(t,2.44,1.43),.062,1.996,.067,A,n.Steel),t===615||t===621||t===628){const i=a(t,2.29,1.39);e.box(i,.23,2.77,1.83,T0,n.Steel),e.box(i.clone().add(p(.128,0)),.074,2.58,1.68,5468279,n.Steel);for(let o=0;o<7;o++)u.box(i.clone().add(p(.206,.36+o*.09)),.079,.046,1.39,A,n.Steel);e.box(i.clone().add(p(.193,-.19,.54)),.187,.083,.36,Z,n.Steel),e.box(i.clone().add(p(.24,1.468)),.347,.086,1.52,16764531,n.Glow)}s(2.38,2.535,2.451,Z,n.Paint);for(const i of[3.41,4.08,4.36])e.tube(a(t,1.84,i),a(t+1,1.84,i),i===3.41?.341:.122,i===3.41?11754022:6589083,n.Steel,10);if(t%2===0){e.box(a(t,2.08,3.89),.84,1.62,.103,T0,n.Steel);for(const i of[3.41,4.08,4.36])e.tube(a(t,1.84,i),a(t+.13,1.84,i),i===3.41?.376:.158,j,n.Steel,10)}}if(s(-.41,.49,.56,6977922,n.Concrete),s(.36,.424,.54,15052343,n.Paint),e.tube(a(t,.52,.71),a(t+1,.52,.71),.047,qe),t%3===1&&e.box(a(t,.55,.718),.141,.125,.49,16759362,n.Glow),t>=610&&t<626){e.quad(a(t,.5,4.99),a(t,2.96,4.99),a(t+1,.5,4.99),a(t+1,2.96,4.99),T0,n.Grid);for(const i of[5.17,5.9])e.tube(a(t,.54,i),a(t+1,.54,i),.054,13928734);if(e.tube(a(t,.54,4.93),a(t,.54,5.9),.042,15179824),e.tube(a(t,.62,4.78),a(t+1,.62,4.78),.068,12381939,n.Glow),t%3===1){const i=a(t,.69,4.93);e.tube(i,p(i.x,c,i.z),.063,j)}}if([607,612,618,624].includes(t)){const i=a(t,1.77,0),o=c-i.y,l=(f,d,b=0)=>i.clone().add(p(r*f,d,b));e.box(l(0,o/2-1.49),1.54,o+3,1.682,13156792,n.Concrete),e.box(l(.26,o-.56),2.81,1.29,2.65,10133145,n.Concrete),e.box(l(0,.55),1.91,1.3,2.01,6516337,n.Concrete);for(let f=0;f<6;f++)e.box(l(0,.11+.18*f),1.934,.178,2.04,f%2===0?oe:T0);e.box(l(0,2.4),1.58,1.07,1.704,2511719);for(const f of[-.68,.68])e.box(l(f,o*.5,-.827),.076,o,.119,7960696,n.Steel);for(const f of[1.52,3.63,5.74])e.box(l(0,f),1.576,.04,1.703,4936792,n.Steel);u.box(l(0,2.35,-.883),.82,.121,.098,10287871,n.Glow),e.box(l(-.81,2.35),.098,.121,1.43,10287871,n.Glow)}}}const N1={slab:[[-.84,-1],[.84,-1],[1,-.79],[1,.79],[.84,1],[-.84,1],[-1,.79],[-1,-.79]],wing:[[-1,-.96],[-.49,-.96],[-.41,-.61],[.36,-.61],[.36,-1],[.87,-1],[1,-.78],[1,.76],[.8,.96],[.29,.96],[.29,.62],[-.32,.62],[-.32,1],[-1,1]],court:[[-1,-.64],[-.74,-.64],[-.74,-1],[-.32,-1],[-.32,-.83],[.32,-.83],[.32,-1],[.77,-1],[.77,-.64],[1,-.64],[1,.61],[.69,.61],[.69,.95],[-.64,.95],[-.64,.61],[-1,.61]],shield:[[-.62,-1],[.68,-.8],[1,-.22],[.92,.53],[.36,1],[-.72,.94],[-1,.41],[-1,-.5]],lens:Array.from({length:18},(e,u)=>[Math.sin(u*Math.PI/9),Math.cos(u*Math.PI/9)]),curve:Array.from({length:20},(e,u)=>{const t=c=>Math.sign(c)*Math.abs(c)**.54;return[t(Math.sin(u*Math.PI/10)),t(Math.cos(u*Math.PI/10))]})},g3=[13746079,12884088,11574920,12760235,9934231,10322294,14274491,12822680],B3=[4483447,7376290,4810615,5207933,7506062,10070712,9212565,5793140],uo=["court","wing","apartment","barrel","blade","slope","steps","lantern","spire"];function X0(e,u,t,c,r,a,s,i,o){const l=s0(Math.round(23917+u*491+c*712.1)),f=s??uo[Math.floor(l()*(a<49?3:9))],d=f==="wing"||f==="court"||f==="apartment",b=d?n.Apartments:f==="barrel"||f==="lantern"?n.Bands:f==="slope"||f==="portal"?n.Fins:n.Office,h=(d?g3:B3)[Math.floor(l()*8)],m=d?13482404:l()<.5?11187643:10789533,v=i??(l()-.5)*(d?.33:1.21),x=Math.cos(v),k=Math.sin(v),y=r*.5,S=(o??r*(.56+.39*l()))*.5,w=d?2.94+l()*.28:3.54+l()*.66,M=(_,W,K)=>p(u+y*_*x-S*K*k,t+W,c+y*_*k+S*K*x),T=f==="wing"?N1.wing:f==="court"?N1.court:f==="barrel"?N1.lens:f==="blade"||f==="lantern"?N1.curve:f==="slope"?N1.shield:N1.slab,G=!!s||a>88,L=([_,W,K=0,N=0])=>T.map(([I,H])=>M(K+W*I,_+N*I,W*H)),U=T.map(([_,W],K)=>{const[N,I]=T[(K+1)%T.length];return Math.max(1,Math.round(Math.hypot((_-N)*y,(W-I)*S)/(d?2.74:1.59)))}),z=(_,W,K,N)=>{let I=Math.floor(C*200)*29;for(let H=0;H<_.length;H++){const J=(H+1)%_.length;e.facade(_[H],_[J],W[H],W[J],K,N,I,U[H],t,w),I+=U[H]}},C=l(),P=a,q=(_,W)=>{const K=L(_),N=M(_[2]??0,_[0],0);for(let I=0;I<K.length;I++)e.quad(K[I],K[(I+1)%K.length],N,N,W,n.Paint)};let g=[[-10,1],[P,1]];f==="slope"&&(g=[[-10,1],[P*.52,.97,.065],[P,.67,.22,P*.071]]),f==="blade"&&(g=[[-10,.96],[P*.36,1],[P*.69,.92,-.046],[P,.7,-.19,-P*.021]]),(f==="steps"||f==="spire")&&(g=[[-10,1],[P*.62,1],[P*.62,.86],[P*.82,.86],[P*.82,.72],[P*.94,.72],[P*.94,.55],[P,.55]]),f==="barrel"&&(g=[[-10,.91],[P*.82,1],[P,.98]]),f==="lantern"&&(g=[[-10,1],[P*.75,.83],[P*.91,.97],[P*.97,.92],[P,.66]]),f==="portal"&&(g=[[-10,1],[P*.77,.89],[P*.865,.84]]);const V=g[g.length-1];for(let _=1;_<g.length;_++){const W=g[_-1],K=g[_],N=K[0]===W[0],I=L(W),H=L(K);if(z(I,H,N?m:h,N?n.Paint:b),!N&&G){const J=r*(d?.012:.007);for(let D=0;D<I.length;D++){if(T.length>15&&D%3!==0)continue;const $=I[D].clone().sub(M(W[2]??0,W[0],0)).normalize().multiplyScalar(J*.39);e.tube(I[D].clone().add($),H[D].clone().add($),J,d?9865337:m,n.Paint,4)}for(let D=Math.ceil((W[0]+w)/(w*13))*13*w;D<K[0]-w;D+=w*13){if(D<5)continue;const $=W[1]+(K[1]-W[1])*(D-W[0])/(K[0]-W[0]),a0=(W[2]??0)+((K[2]??0)-(W[2]??0))*(D-W[0])/(K[0]-W[0]);z(L([D-.92,$+.009,a0]),L([D+.56,$+.009,a0]),3621964,n.Paint),z(L([D+.56,$+.025,a0]),L([D+1.19,$+.025,a0]),m,n.Paint)}}}q(V,7239546);const[F,R,O=0,Y=0]=V;if(z(L([F-.49,R*1.013,O,Y]),L([F+.46,R*1.013,O,Y]),!d&&G?C<.36?8309247:C<.69?16759922:16771787:m,!d&&G&&C>.21?n.Trim:n.Paint),f==="portal"){const _=(K,N,I,H)=>[M(K,I,-N),M(K,I,N),M(K,I+H,-N),M(K,I+H,N)];for(const K of[-1,1]){const N=P*.865,I=P+K*4,H=_(K*.83,.67,N,I-N),J=_(K*.53,.67,N,I-N);for(const D of[0,1])e.quad(H[D],J[D],H[D+2],J[D+2],h,n.Curtain);for(const D of[H,J])e.quad(D[0],D[1],D[2],D[3],h,n.Curtain);e.tube(J[2],J[0].clone().lerp(J[2],.66).add(p(-K*r*.14,0,0)),.78,m,n.Steel,5)}const W=L([P-3.5,.83,0,4.8]);z(W,L([P+1.8,.83,0,4.8]),m,n.Paint),q([P+1.8,.83,0,4.8],m),q([P-3.5,.83,0,4.8],A)}else if(f==="spire")e.tube(M(0,P,0),M(0,P+r*.54,0),y*.52,6651526,n.Curtain,8,y*.075,!0),e.tube(M(0,P+r*.48,0),M(0,P+r*.87,0),.35,j,n.Steel,6,.11);else if(!Y){const _=1.8+l()*a*.036;if(z(L([F,R*.68,O]),L([F+_,R*.68,O]),d?10524809:5727339,n.Paint),q([F+_,R*.68,O],8947848),l()>.41&&e.tube(M(O,F+_,0),M(O,F+_+2.6+9*l(),0),.119,j,n.Steel,5),d&&G)for(const W of[-1,1])e.tube(M(W*.39,P+_,.18),M(W*.39,P+_+2.65,.18),1.18,10855840,n.Steel,10,1.18,!0)}if(d&&G)for(const _ of[-1,1]){const W=_*.56;for(let K=2;K<P-1;K+=w)for(const[N,I,H]of[[-.24,.23,6643029],[0,.57,12103329]]){const J=(D,$,a0)=>M(W+D*.201,K+N+$*I,a0);e.quad(J(-1,0,-1.09),J(1,0,-1.09),J(-1,1,-1.09),J(1,1,-1.09),H,n.Paint);for(const D of[-1,1])e.quad(J(D,0,-1.09),J(D,0,-.93),J(D,1,-1.09),J(D,1,-.93),H,n.Paint)}}}function L3(e){const u=[[-109,1300,35,104,"lantern",.38],[-58,1282,41,145,"steps",-.23],[-11,1347,41,207,"spire",.31],[32,1280,32,95,"wing",-.22],[86,1356,48,253,"blade",-.22],[158,1390,53,277,"portal",.1],[228,1320,38,161,"barrel",-.35],[301,1390,46,228,"slope",.48],[344,1268,29,117,"court",.18],[315,1170,51,168,"steps",.42],[414,1139,49,267,"slope",.53],[347,1050,41,138,"blade",.09],[310,943,35,91,"wing",.24],[430,920,51,226,"spire",-.26],[480,768,55,258,"portal",.3],[371,703,51,184,"barrel",.58],[407,525,37,156,"lantern",.24],[465,387,52,261,"slope",.15],[446,269,46,204,"barrel",.47],[362,217,33,139,"steps",.3]],t=s0(1288),c=[[279,369,152],[389,110,27],[389,615,27]],r=(s,i,o)=>{const l=.7*o+12;return s<420&&(Math.abs(i-110)<l||Math.abs(i-615)<l)||s<655&&Math.abs(i-633-.22*s)<l||s<499&&Math.abs(i-1154-.22*s)<l};for(const[s,i]of H2.entries())c.push([i[0],i[1],Math.max(i[2],i[3])*.68]),ot(e,i,s);const a=(s,i,o,l,f,d)=>{c.push([s,i,o*.64]),X0(e,s,-224,i,o,l,f,d)};for(const[s,i,o,l,f,d]of u)!r(s,i,o)&&c.every(([b,h,m])=>Math.hypot(s-b,i-h)>m+o*.58)&&a(s,i,o,l,f,d);for(let s=0;s<2800;s++){const i=s%2===0,o=i?278+t()*513:t()*1193-732,l=i?t()*1610-298:1233+t()*453,f=Math.min(o>258?o-258:999,l>1212?l-1212:999),d=17+t()*21+Math.min(9,f*.054);if(c.some(([S,w,M])=>Math.hypot(S-o,w-l)<M+d*.57+3.4)||r(o,l,d))continue;const b=.53+.47*Math.cos((i?l:o)*.021),h=17+(21+Math.min(1,f/173)*(99+86*b))*(.28+.72*t()**1.6),m=Math.min(1,f/311),v=.57+.29*Math.cos(.018*l+.011*o)+.14*Math.sin(.031*o-.008*l),x=o>324&&l<923&&l>0&&o<740?1:0,k=m*(38+89*v)*(.76+.24*t())+x*(44+28*v),y=uo[Math.floor(t()*(h+k<109?3:8))];a(o,l,d,h+k,y)}}const V1=e=>e>=106&&e<=165||e>=493&&e<=567,E3=13943210,x1=3424324;function bo(e,u,t,c){for(let r=u;r<t;r++){const a=(s,i)=>p(Math.min(i,B.xAt(s)-B.half(s)-.4),B.elevation(s)+.104,s);e.quad(a(r,-57),a(r,-10),a(r+1,-57),a(r+1,-10),12433325,n.Tile),r%4===0&&e.quad(a(r,-57).add(p(0,.011,0)),a(r,-10).add(p(0,.011,0)),a(r+.27,-57).add(p(0,.011,0)),a(r+.27,-10).add(p(0,.011,0)),7239544,n.Paint)}for(let r=0;r<4;r++)e.box(p(-32,c-4+r*.174,(u+t)*.5),39-r*.36,7,t-u-r*.46,11380895,n.Concrete);for(let r=0;r<10;r++){const a=p(-15.4,c+.18,t-4-r*1.46);e.tube(a,a.clone().add(p(0,.85,0)),.137,6186084,n.Steel,10,.107,!0),e.tube(a.clone().add(p(0,.61,0)),a.clone().add(p(0,.68,0)),.147,v0,n.Paint,10)}}function rt(e,u,t,c){for(let r=-3;r<3;r++){const a=i=>i*Math.PI/6,s=i=>u.clone().add(p(0,Math.sin(a(i))*t,0));e.tube(s(r),s(r+1),Math.cos(a(r))*t,c,n.Glow,12,Math.cos(a(r+1))*t)}}function ho(e,u){const t=c=>u.clone().add(p(0,c,0));for(const[c,r,a,s]of[[0,.35,.36,.3],[.35,1.22,.26,.2],[1.22,4.3,.13,.089],[4.3,4.51,.23,.18],[4.5,5.31,.078,.065]])e.tube(t(c),t(r),a,7361860,n.Steel,10,s,!0);for(let c=0;c<5;c++){const r=c*Math.PI*.4,a=p(Math.sin(r)*.61,0,Math.cos(r)*.61);e.tube(t(4.12),t(4.49).add(a),.057,v0,n.Steel,6),e.tube(t(4.44).add(a),t(4.68).add(a),.103,v0,n.Steel,8,.125,!0),rt(e,t(4.84).add(a),.222,Z)}rt(e,t(5.38),.285,Z)}function z1(e,u,t){const c=s0(Math.round(u.x*493+u.z*831+125913)),r=u.clone().add(p(.12,t*.34,-.05));e.tube(u,r,t*.029,5654074,n.Stem,7,t*.02);const a=[5665598,6849860,4286019,5992757,3561538],s=6.28*c();for(let i=0;i<7;i++){const o=s+i*2.4,l=r.clone().add(p(Math.cos(o)*.232,.28+c()*.156,Math.sin(o)*.232).multiplyScalar(t));i||l.copy(u).add(p(.01,t*.831,.06)),e.tube(r,l,.016*t,5456952,n.Stem,5,.005*t);const f=t*(.186+c()*.115),d=a[Math.floor(a.length*c())];for(const b of[o,o+1.57]){const h=(m,v)=>l.clone().add(p(Math.cos(b)*m,v*.91,Math.sin(b)*m).multiplyScalar(f));e.quad(h(-1,-1),h(1,-1),h(-1,1),h(1,1),d,n.Crown)}}}function ve(e,u,t,c){const r=(a,s,i)=>p(u+a,B.elevation(t)+s,t+i);e.box(r(0,.23,0),2.43,.75,3.56,11707796,n.Stone),e.box(r(0,.598,0),2.54,.114,3.64,13089442),e.box(r(0,.655,0),2.22,.056,3.24,6509885,n.Timber);for(let a=0;a<4;a++)e.box(r(1.1+a*.133,.68,0),.119,.092,3.72,12157525,n.Timber);for(let a=0;a<8;a++){const s=2.4*a;e.tube(r(.79*Math.sin(s),.64,1.194*Math.cos(s)),r(.79*Math.sin(s),.96+.08*Math.sin(a),1.194*Math.cos(s)),.43,5334334,n.Vine,8,.32,!0)}z1(e,r(0,.67,0),c)}function I3(e,u,t,c){const r=(a,s,i)=>p(u+i,B.elevation(t)+s,t+a);e.box(r(0,1.91,-2.57),4.94,7.1,9.22,x1,n.Steel),e.box(r(0,1.21,-.08),.19,5.1,9.18,3952730,n.Glass);for(let a=-3;a<=3;a++){const s=a*1.51;e.box(r(s,1.43,.1),.25,5.57,.097,11836532,n.Bronze),a%2===1&&e.box(r(s,1.18,.31),.16,1.02,.067,j,n.Steel)}e.box(r(0,3.05,.12),.37,.17,9.16,j,n.Steel),e.box(r(0,5.42,.73),1.89,.27,9.36,11835496,n.Bronze),e.box(r(0,5.25,1.47),.07,.08,9.1,16761969,n.Glow),e.sign(r(0,4.46,.29),6.87,1.22,-1,c)}function V3(e){bo(e,493,568,-106.87);const r=o=>p(-18.6,-106.87+o,557),a=(o,l,f,d)=>{const b=o*Math.PI/4+.164;return p(-18.6+l*Math.cos(b)+d*Math.sin(b),-106.87+f,557+l*Math.sin(b)-d*Math.cos(b))},s=(o,l,f,d,b,h=n.Paint)=>{const m=Math.tan(Math.PI/8);for(let v=0;v<8;v++){const x=(k,y,S)=>a(v,k*m*S,y,S);e.quad(x(-1,o,f),x(1,o,f),x(-1,l,d),x(1,l,d),b,h),(f!==d||l<4)&&e.quad(x(-1,l,d),x(1,l,d),r(l),r(l),b,h)}};for(let o=0;o<7;o++)s(-1.51+o*.16,.27+o*.16,6.6-o*.37,6.6-o*.37,9734014,n.Stone);const i=16049877;s(1.1,4.24,3.39,3.14,9339510,n.Stone),s(4.21,4.53,3.22,3.21,10785155),s(4.49,17.87,2.74,2.51,i),s(17.85,21.69,2.51,2.92,i),s(21.67,21.95,3.08,3.1,9469296),s(21.95,22.28,3.11,2.66,12692889),s(22.14,24.56,2.42,2.42,4537912),s(24.51,24.91,2.76,2.54,14076344);for(let o=0;o<8;o++){const l=(d,b,h)=>a(o,d,b,h),f=(d,b,h,m,v,x=n.Paint)=>e.quad(l(-h,d,m),l(h,d,m),l(-h,b,m),l(h,b,m),v,x);e.tube(l(1.36,1.21,3.21),l(1.33,4.64,3.06),.49,10653314,n.Stone,8,.44,!0),e.tube(l(1.13,4.4,2.73),l(1.034,17.5,2.49),.264,9332306,n.Paint,7,.208,!0),e.tube(l(1.034,17.5,2.49),l(1.023,18.19,2.52),.202,8806477,n.Paint,7,.139,!0);for(let d=0;d<26;d++){const b=d/25;e.tube(l(1.13-.096*b,4.5+12.9*b,2.73-.24*b),l(1.13-.096*b,4.536+12.9*b,2.73-.24*b),.268-.055*b,6835780,n.Paint,7)}if(o%2===0){const d=(h,m)=>l(h*.77,m,2.764-(m-4.5)*.017);e.quad(d(1,17.16),d(1,6.08),d(-1,17.16),d(-1,6.08),i,n.Inscription,void 0,y0.monument),f(18.26,20.72,1.061,2.853,6510153),f(18.35,20.64,1.013,2.871,14131547,n.Bronze),f(18.45,20.54,.928,2.89,15001055);const b=(h,m)=>l(Math.sin(h)*m,19.48+Math.cos(h)*m,2.927);for(let h=0;h<12;h++){const m=h*Math.PI/6;e.tube(b(m,.64),b(m,.839),h%3?.043:.06,A,n.Paint,5)}for(const[h,m]of[[-.961,.77],[1.11,.54]])e.tube(b(0,0),b(h,m),.071,A,n.Paint,6,.042);e.tube(l(0,19.48,2.92),l(0,19.48,3.03),.112,6113586,n.Bronze,10,.099,!0)}else{for(let d=0;d<5;d++){const b=5.07+d*2.74,h=2.78-d*.046;f(b-.085,b+1.23,.416,h,10324855),f(b,b+1.16,.336,h+.027,x1);for(const m of[-.19,0,.19])e.tube(l(m,b,h+.065),l(m,b+1.16,h+.065),.026,j,n.Steel,5);e.tube(l(-.46,b,h+.04),l(.46,b,h+.04),.069,i,n.Paint,5)}f(18.29,20.66,.97,2.856,12298645,n.Stone)}e.tube(l(1.02,22.05,2.43),l(1.02,24.88,2.43),.235,12823701,n.Paint,8,.203,!0);for(const d of[-.69,.69])e.tube(l(d,22.27,2.47),l(d,24.4,2.47),.126,E3,n.Paint,7);for(let d=0;d<4;d++)e.tube(l(-1,22.36+d*.119,2.51),l(1,22.36+d*.119,2.51),.042,j)}for(let o=0;o<7;o++){const l=Math.PI*o/14,f=l+Math.PI/14;e.tube(r(24.8+1.93*Math.sin(l)),r(24.8+1.93*Math.sin(f)),2.61*Math.cos(l),13021334,n.Paint,24,2.61*Math.cos(f))}e.tube(r(26.27),r(27.06),.46,x1,n.Steel,12,.39,!0),e.tube(r(26.91),r(29.45),.061,j);for(let o=0;o<6;o++){const l=o*Math.PI/3,f=r(28.64).add(p(Math.sin(l)*1.35,0,Math.cos(l)*1.35));e.tube(r(28.64),f,.047,j),rt(e,f,.103,13920055)}for(const[o,l]of[[-28,543],[-12,551],[-32,559]])ho(e,p(o,B.elevation(l)+.19,l));for(const[o,l,f]of[[-16,514,7.2],[-20,524,6.5],[-23,534,6.7],[-30,549,5.1],[-31,560,7.3]])ve(e,o,l,f);for(const[o,l,f]of[[-26,512,0],[-26,521.4,1],[-31,536,2],[-31,545.4,3],[-31,554.8,4]])I3(e,o,l,Je.stores[f]);X0(e,-45,-107,542,23,71,"court",.04,23),X0(e,-61,-104,516,24,75,"steps",.14,22),X0(e,-37,-104,514,20,54,"wing",.14,20),X0(e,-60,-107,570,23,54,"apartment",.16,26),X0(e,-34,-107,571,24,76,"slope",.11,16),X0(e,-15.8,-109,586,18,84,"steps",.04,22)}function O3(e){const r=(i,o,l)=>p(-36+i,-24.58+o,155+l),a=s0(615);bo(e,106,166,-24.58),ve(e,-21,116,6.5),ve(e,-28,125,5.1),ve(e,-47,128,6.9),X0(e,-62,-24.58,158,22,72,"blade",.33),X0(e,-45,-24.58,184,29,56,"steps",-.32);const s=2700089;e.box(r(0,9.3,0),26,21.2,22,1718599,n.Curtain);for(const i of[-1,1]){for(let o=-4;o<=4;o++)e.box(r(i*13.4,9.1,o*2.5),.58,20,.24,x1,n.Steel),e.box(r(o*2.9,9.1,i*11.26),.27,20,.51,x1,n.Steel);for(let o=-2;o<=2;o++)e.box(r(14*i,8.73,4.93*o),1.06,19.5,.97,s),e.box(r(o*5.83,9.13,i*12.61),.93,20.3,1.24,s)}for(let i=0;i<3;i++)e.box(r(0,2.63+i*3.61,0),26.9,.16,22.61,6517113,n.Steel);for(let i=0;i<12;i++){const o=7.34+i*1.467,l=.8*i;for(let f=-7;f<=7;f++){const d=13.55+l*.62+3.24*a(),b=f*(1.87+.042*i),h=[14231574,12919827,16397337,11867406][Math.floor(4*a())];e.box(r(0,o,b),2*d,.778,.824,f%4===1&&i%3===1?s:h),e.box(r(b,o+.779,0),.793,.721,2*d,f%3===0&&i%2===0?h:s);for(const m of[-1,1])e.box(r(m*(d+.025),o,b),.064,.66,.68,8200214),e.box(r(m*(d+.067),o,b),.06,.52,.56,11810853),e.box(r(b,o+.779,m*(d+.01)),.62,.59,.069,1581606),e.box(r(m*(d-.14),o,b),.072,.827,.834,16214595)}}for(let i=0;i<6;i++)e.box(r(0,1+i*.139,0),32.5-i*.47,.29,29.3-i*.57,11774364,n.Granite);e.box(r(1.8,5.14,-13.42),16.8,2.65,.38,x1,n.Steel),e.sign(r(1.8,5.14,-13.631),16.57,2.62,0,y0.guotai);for(let i=0;i<4;i++)ho(e,p(-14.7,B.elevation(135+i*6)+.12,135+i*6))}function D3(e){const u=p(199,-224.4,1091),t=(a,s,i)=>u.clone().add(p(.882*a+.471*i,s,-.471*a+.882*i));for(let a=0;a<8;a++)e.box(p(213,-232.4+.98*a,1094),137-a*2.12,2.87,157-a*1.68,11314582,n.Concrete),e.box(p(213,-231.03+.98*a,1094),137.42-a*2.12,.15,157.4-a*1.68,12104100,n.Paint);for(let a=0;a<14;a++){const s=159+7.4*a;z1(e,p(s,-224.1,1033+2*Math.sin(a)),4.2+1.6*Math.sin(a*.8)),z1(e,p(s,-224.1,1155-3*Math.cos(a)),6.9+2*Math.sin(a*2))}for(const a of[1041,1048,1056,1064,1116,1123,1128,1136,1144])z1(e,p(157,-224.1,a),4.6+1.2*Math.sin(a));const c=[6069909,7121317,7906714,5542798];function r(a,s,i,o,l,f,d,b,h){const m=(x,k,y)=>t(a+x*i/2-.166*k,k,s+y*o*.5+.117*k),v=[[-1,f],[b,l],[1,d]];for(let x=1;x<3;x++){const[k,y]=v[x-1],[S,w]=v[x];e.quad(m(-1,y,k),m(1,y,k),m(-1,w,S),m(1,w,S),12245713,n.Theatre);for(const M of[-1,1])e.quad(m(M,-.3,k),m(M,-.3,S),m(M,y,k),m(M,w,S),h,n.Theatre),e.tube(m(M,y,k),m(M,w,S),.125,13361368,n.Paint,5);for(const M of[-.84,.84])e.tube(m(M,y+.051,k),m(M,w+.051,S),.087,x1,n.Steel,5)}for(const x of[-1,1]){const k=x<0?f:d;e.quad(m(-1,-.3,x),m(1,-.3,x),m(-1,k,x),m(1,k,x),h,n.Theatre);for(const y of[-1,1])e.tube(m(y,-.1,x),m(y,k,x),.154,4351590,n.Steel,5);for(let y=-1;y<=1;y++){const S=y*.407;for(let w=0;w<2;w++){const M=S+w*.11;e.quad(m(M,1,x*1.004),m(M+.049,1,x*1.004),m(M,5.1,x*1.004),m(M+.049,5.1,x*1.004),2374462,n.Paint)}}}}for(const[a,s,i,o,l,f,d,b,h]of[[0,-39,1,11,65,17,9,12,.04],[1,-27,4,13,79,24,11,13,-.38],[2,-15,2,12,88,22,9,19,.37],[3,-3,0,12,83,21,9,18,.4],[0,9,-2,12,81,23,12,20,.43],[1,21,3,12,78,26,14,21,-.14],[2,33,5,12,69,22,13,14,.11],[3,44,6,10,53,17,8,15,.39]])r(s,i,o,l,f,d,b,h,c[a]);r(-2,11,33,28,45,42,39,-.72,5475721),r(28,14,19,21,34,32,27,-.63,6790552);for(let a=0;a<9;a++){const s=-16+a*3.56;e.tube(t(s-1,19,-.19),t(s-4.61,42,1.92),.23,2052948,n.Steel,5)}e.box(p(158.8,-222.58,1091),.84,3.43,18.6,3290677,n.Stone),e.sign(p(158.36,-222.55,1091),18.1,3.31,1,y0.theatre);for(let a=0;a<11;a++)e.box(p(151+.45*a,-224.11+.18*a,1090),.53,.27,46,11841959,n.Paint);for(let a=0;a<12;a++){const s=p(156,-224,1043+a*9.37);e.tube(s,s.clone().add(p(0,6.5,0)),.112,A,n.Steel,5),e.box(s.add(p(0,6.5,0)),.61,.46,.59,Z,n.Glow)}}function gt(e,u,t,c,r){const s=(o,l,f)=>p(u+o,t+l,c+f),i=[];for(let o=0;o<=9;o++)i.push(s(20-o*1.6,0,0));for(let o=1;o<=8;o++){const l=o*Math.PI/16;i.push(s(5.6-5.6*Math.sin(l),0,5.6-5.6*Math.cos(l)))}for(let o=1;o<=9;o++)i.push(s(0,0,5.6+o*1.52));for(let o=1;o<i.length;o++){const l=i[o-1],f=i[o],d=p(l.z-f.z,0,f.x-l.x).normalize(),b=(m,v,x)=>l.clone().lerp(f,m).add(p(0,v,0)).addScaledVector(d,x),h=(m,v,x,k,y)=>e.quad(b(0,m,x),b(1,m,x),b(0,v,x),b(1,v,x),k,y);for(let m=0;m<4;m++){const v=m*4.21;h(m===0?-3:v,v+4.21,0,2507343,n.Glass),h(v+3.31,v+4.15,.092,2766139,n.Steel),h(v+3.87,v+4.13,.205,11701345,n.Bronze),e.tube(b(0,v-.12,.061),b(0,v+4.21,.061),.062,6911096,n.Steel,5),e.tube(b(0,v+2.63,.074),b(1,v+2.63,.074),.048,7238508,n.Steel,5),o%3===0&&e.tube(b(0,v,.132),b(0,v+4.21,.132),.146,11701345,n.Bronze,6),(m===0||m===3)&&(e.quad(b(0,v+3.79,0),b(1,v+3.79,0),b(0,v+3.79,1.43),b(1,v+3.79,1.43),8615017,n.Steel),h(v+3.72,v+3.87,1.43,x1,n.Paint),e.tube(b(0,v+3.705,1.36),b(1,v+3.705,1.36),.033,16763521,n.Glow,4),e.tube(b(.5,v+3.09,.029),b(.5,v+3.73,1.18),.043,j,n.Steel,5))}e.quad(l.clone().add(p(0,16.8,0)),f.clone().add(p(0,16.8,0)),s(18,16.8,18),s(18,16.8,18),7565162,n.Paint)}e.box(s(11.2,1.8,11),17,26,17,4275512,n.Paint),e.sign(s(12.6,4.96,-.38),7.62,1.49,0,r[0]),e.sign(s(-.47,4.96,12),7.62,1.49,1,r[1]),X0(e,u+11.8,t+15.21,c+11.7,18,47,c<200?"blade":"barrel",.28,17)}function H3(e){D3(e),O3(e),gt(e,4,-23,132,Je.arts),gt(e,3,-106,536,Je.central),V3(e)}const D0=7569020,_3=14075820,$3=9586484,E1=3233618;function Q0(e,u,t,c,r=!0){const a=s0(39871*c),s=(i,o,l)=>u.clone().add(p(i,o,l).multiplyScalar(t));e.tube(s(0,0,0),s(0,.46,0),.174*t,$3,n.Limewash,14,.266*t,!0),e.tube(s(0,.396,0),s(0,.482,0),.284*t,8603185,n.Limewash,14),e.tube(s(0,.477,0),s(0,.483,0),.232*t,3483936,n.Stem,14,.237*t,!0);for(let i=0;i<12;i++){const o=i*2.3999,l=.42+a()*.42,f=.72+a()*.98,d=b=>s(Math.sin(o)*l*b,.47+f*b-.67*b*b,Math.cos(o)*l*1.31*b);for(let b=0;b<5;b++){const h=d((b+1)/5);e.tube(d(b/5),h,(.026-b*.004)*t,5391405,n.Stem,4,(.021-b*.003)*t);for(let m=0;m<7;m++){const v=r&&b>=3&&a()>.43,x=p(a()-.5,a()-.34,a()-.5).normalize().multiplyScalar(t*(.09+.13*a())),k=p(x.z,.037*a(),-x.x).normalize().multiplyScalar(.058*t),y=h.clone().addScaledVector(x,a()*.53),S=y.clone().sub(k),w=y.clone().add(k),M=v?[15417969,11802183,15298955][m%3]:[4351279,3691316,7307589,2706731][m%4];e.quad(S,w,S.clone().add(x),w.clone().add(x),M,n.Ivy)}}}}function W3(e,u,t,c){const{p:r}=n0(e,u,t),a=s0(c+77);for(const s of[-2.91,2.91])e.tube(r(s,0),r(s,2.81),.036,E1),e.tube(r(s,1.64),r(s,.16,-.57),.023,D0);e.sag(r(-2.91,2.73),r(2.91,2.73),.326,.012,A);for(let s=0;s<6;s++){const i=s*.91-2.275,o=2.404+.326*(i/2.91)**2,l=.661+a()*.54,f=[9192507,13815232,6193553,Z,6704707,12170401][(s+c)%6],d=(b,h)=>{const m=b/10-.5,x=s%3!==0&&h===1?.843:h===0?.5:.626;return r(i+m*x+.075*h/3,o-l*[.063,.227,.439,1][h]+(h===3?.039*Math.sin(b*1.81+s):0),.045*Math.sin(b*1.57+s)+.027*h)};for(const b of[1,9])e.tube(r(d(b,0).z-u.z,o+.036),d(b,0),.015,12423253);for(let b=0;b<3;b++)for(let h=0;h<10;h++)e.quad(d(h,b),d(h+1,b),d(h,b+1),d(h+1,b+1),f,n.Linen)}}function ee(e,u,t){const c=r=>u.clone().add(p(0,r));for(const r of[-1,1])e.box(c(.186).add(p(t*.67*r)),.19,.36,2.18*t,9735554,n.Concrete);e.tube(c(.35),c(2.12),t,9410964,n.Steel,28,t,!0);for(let r=0;r<10;r++)e.tube(c(.38+.19*r),c(.423+.19*r),t+.018,D0,n.Steel,28);e.tube(c(2.11),c(2.39),t+.021,8094334,n.Steel,28,.31,!0),e.tube(c(2.35),c(2.48),.327,D0,n.Steel,18,.327,!0);for(const r of[-1,1]){const a=p(.37,0,r*(t+.18));e.tube(c(0).add(a),c(2.21).add(a),.046,j),e.tube(c(2.21).add(a),c(2.21),.048,j)}}function xe(e,u,t){const{p:c}=n0(e,u,t);e.tube(c(-1.24,1.67),c(1.24,1.67),.298,12566709,n.Steel,28,.298,!0);for(const r of[-1.161,1.161])e.tube(c(r-.062,1.67),c(r+.062,1.67),.312,2704212,n.Steel,24),e.tube(c(r,1.57),c(r,0),.043,D0),e.tube(c(r,1.57),c(r,.16,1.49),.04,D0),e.tube(c(r,.12),c(r,.14,1.53),.04,D0);e.tube(c(-1.19,.14,1.46),c(1.19,.14,1.46),.084,D0);for(let r=-9;r<=9;r++)e.tube(c(r*.116,1.55),c(r*.116,.14,1.46),.05,2111818,n.Steel,7)}function U3(e,u,t){const{p:c}=n0(e,t,1);i3(e,u,t),Q0(u,c(-2.215,.012,.449),.823,18),e.tube(c(-1.17,3.81,-1),c(-1.17,7.91,-1),.041,D0),u.tube(c(-2.41,7.65,-1),c(.07,7.65,-1),.034,j);for(let r=-4;r<=4;r++)u.tube(c(r*.276-1.17,7.65,-1.73-.04*r),c(r*.276-1.17,7.65,-.27+.04*r),.017,D0);for(const r of[-1,1])e.tube(c(-1.17,6.71,-1),c(-1.17+r*2,3.88,-2.1),.012,A);e.tube(c(1.7,3.85,-1.77),c(1.7,4.63,-1.77),.066,j),e.tube(c(1.7,4.54,-1.77),c(1.44,4.7,-1.6),.165,12500145,n.Steel,24,.62,!0)}const Z3=8879730;function Bt(e,u,t,c,r,a){const i=B.xAt(t)+c*a,o=B.elevation(t)+r,l=p(i,o,t),f=n0(e,l,-c),{p:d,box:b}=f;b(0,-18.07,-4.93,11.94,36,9.86,t%24===6?13152144:11314324,n.Limewash),b(0,-.135,-4.89,11.99,.27,10.29,10788496,n.Concrete);for(const h of[-5.935+.08,5.935-.08])b(h,.267,-4.9,.165,.542,9.95,_3,n.Limewash),b(h,.542,-4.9,.213,.059,9.997,Z3,n.Concrete);b(0,.24,0,11.9,.49,.221,11770754,n.Limewash),b(0,.488,0,11.97,.067,.271,9341827,n.Concrete),(t===6||t===54||t===90)&&f.bars(0,.52,0,11.78,.461,E1);for(const h of[-5.5,5.47])f.pipe(h,-15,.21,15.38);for(let h=0;h<3;h++)for(const m of[-1,0,1]){const v=m*3.67,x=-2.74-h*3.38;c<0&&h>1||(f.reveal(v,x,.013,2.52,1.96,77+t+h*3+m,.24),(h+m+t)%3===0&&f.bars(v,x+.05,.47,2.62,1.05))}if(c===-1&&t===6)U3(e,u,d(0,0,-.82)),c3(e,u);else if(c===-1&&t===18)l3(e,u,d(0,0,-.49)),Q0(u,d(4.43,.526,.024),.95,728);else if(c===1&&t===30)f3(e,u,d(0,0,-.489));else if(c===-1&&t===30)C0(u,d(-4.33,.52,.056),.813,219,!0),Q3(e,u,d(0,0,-1.44));else if(c===-1&&t===42)u3(e,u,l),ee(e,d(3.605,0,-4.87),1.05);else if(c===-1&&t===78)d3(e,u,d(.64,0,-1.552));else if(c===-1&&t===66)z3(e,u,d(0,0,-2.24));else if(c===-1&&t===90)en(e,u,d(0,0,-1.6));else if(t===18||t===78)W3(u,d(1,.05,-1),-c,t),xe(e,d(-3.61,.015,-2.31),-c),ee(e,d(-2.52,0,-5.36),.921);else if(t===42||t===54||t===6)ee(e,d(-2.37,0,-3.14),.893),xe(e,d(1.077,0,-2.58),-c),t===54&&xe(e,d(3.78,0,-2.58),-c);else{b(1.37,1.39,-6.32,6.27,2.78,5.1,11115143,n.Limewash),b(1.37,2.79,-6.32,6.71,.23,5.57,8617849,n.Concrete);for(let m=0;m<3;m++)f.ac(m*1.19,.723,-3.77);const h=n0(e,d(-1.78,0,-6.36));h.reveal(0,1.04,.032,3.09,1.146,7*t,.19),h.bars(0,1.07,.304,3.21,1.08)}if(t===6&&c<0)for(let h=0;h<3;h++)Q0(u,d(-4.82+h*.647,.513,.018),.62+.18*h,t*11+h,h!==1);else if(t===30||t===66||t===90){const h=c===1?2.7:-1.91;Q0(u,d(h,.513,.003),.74,t*20+c,t===30),Q0(u,d(h+.625,.513,.003),.53,t*19+c,!1)}c<0&&[6,30,66,90].includes(t)&&e.light(d(-2.33,1.69,.75),16758642,1.63,5.21)}function Y3(e,u,t,c){const r=(s,i)=>p(B.xAt(s)+c*(I0(s)+1.076)+i*.439,B.elevation(s)+5.42,s),a=r(u,0);e.tube(a.clone().add(p(0,-9)),a.clone().add(p(0,.33)),.154,11578008,n.Concrete,12,.09),e.box(a.clone().add(p(0,-.29)),1.75,.089,.105,j,n.Steel);for(const s of[-1,0,1]){const i=r(u,s).add(p(0,0,.128));for(let o=0;o<3;o++)e.tube(i.clone().add(p(0,o*.08-.27)),i.clone().add(p(0,o*.08-.208)),.078,8083010,n.Porcelain,9,.043);t&&e.sag(i,r(t,s).add(p(0,0,.128)),.971+s*.121,.013,A)}t&&e.sag(a.clone().add(p(0,-.56)),r(t,0).add(p(0,-.56)),1.42,.026,A),e.box(a.clone().add(p(.09,-2.41)),.29,.55,.449,D0,n.Steel);for(const s of[-2.13,-2.53,-.53,-.61])e.tube(a.clone().add(p(0,s)),a.clone().add(p(0,s+.05)),.14,A);if(u===11||u===71)for(let s=0;s<3;s++){const i=a.clone().add(p(s*.031,-.56+s*.119)),o=a.clone().add(p(-c*12.2,.37-s*.13,-4.11));s||e.tube(o.clone().add(p(0,-13)),o.clone().add(p(0,.26)),.103,j,n.Steel,9,.061),e.sag(i,o,.98+s*.168,.013,A)}}function X3(e,u,t){if(t%12===6){const c=(t-6)/12;Bt(e,u,t,-1,[.28,-.32,.04,-.41,-1.07,.04,-1.28,-1.22][c],[4.55,5.23,4.79,6,5.18,5.11,4.47,5.34][c]),Bt(e,u,t,1,[-3.18,-5.69,-.532,-4.36,-6.11,-3.43,-.622,-4.6][c],[5.6,8.42,5.071,5.174,6.07,6.69,5.31,8.8][c]),[6,42,66].includes(t)&&e.fixture("tree"+c%3,p(B.xAt(t)+(t===6?10.21:7.32),B.elevation(t)-(c===3?4.36:c===0?3.18:3.43),t+3.39),t*.48,c===0?.721:.831)}(t===11||t===31||t===71||t===88)&&Y3(e,t,t===11?31:t===71?88:0,t<40?-1:1)}function Q3(e,u,t){const c=n0(e,t,1),{box:r,p:a}=c;r(.68,.46,-2.51,7.18,.92,5.16,10318164,n.Brick),r(.68,.96,-2.47,7.38,.13,5.41,13679253,n.Concrete),r(.68,1.76,-2.82,6.8,2.22,4.63,3356209,n.Plaster);for(let o=0;o<5;o++){const l=-2.17+o*1.417;c.glass(l,1.06,-.117,1.408,1.89,58+o),r(l-.716,2.036,-.044,.085,2.11,.14,E1,n.Steel),r(l,2.41,-.072,1.41,.057,.085,10460293,n.Steel),r(l,2.914,-.062,1.42,.079,.131,D0,n.Steel),(o===1||o===3)&&(e.quad(a(l-.67,2.47,.26),a(l+.67,2.47,.26),a(l-.67,2.92),a(l+.67,2.92),3756627,n.Glass),r(l,2.461,.26,1.363,.063,.076,j,n.Steel))}n0(e,a(-2.94,0,-2.44)).reveal(0,1.07,.02,3.86,1.78,805,.109,E1),c.bars(.68,1.11,.314,7.21,.84,E1);for(const o of[-2.91,4.24])r(o,2.01,.11,.17,2.16,.25,E1,n.Steel),c.pipe(o,0,.287,3.11);const i=(o,l)=>a(o*.205-3.39,3.072+.86*(1-Math.abs(l-1)),.51-l*3.12);for(let o=0;o<40;o++)for(const l of[0,1])e.quad(i(o,l),i(o+1,l),i(o,l+1),i(o+1,l+1),6449253,n.Slate),e.tube(i(o,l),i(o,l+1),.036,7829618,n.Slate,6);for(const o of[0,40])for(const l of[0,1]){const f=i(o,l),d=i(o,l+1);e.quad(p(f.x,t.y+2.93,f.z),p(d.x,t.y+2.93,d.z),f,d,7562324,n.Timber)}r(.71,3.017,.5,8.27,.174,.2,J3,n.Timber),r(.71,3.94,-2.63,8.39,.154,.2,D0,n.Steel),c.ac(2.67,.54,.07);for(const o of[-2.39,.5,3.17]){const l=a(o,2.95,.347);e.tube(l,l.clone().add(p(0,-.144)),.018,A),e.tube(l.clone().add(p(0,-.139)),l.clone().add(p(0,-.248)),.084,16765313,n.Bulb,9,.115,!0),e.light(l.clone().add(p(.15,-.38)),16750666,1.84,3.72)}ee(e,a(-4.24,0,-3.44),.764),Q0(u,a(-3.44,0,.12),1.17,344,!1)}const J3=7882806;function z3(e,u,t){const c=n0(e,t,1),{p:r,box:a}=c;a(0,1.65,-3.19,8.07,3.3,5.32,13088152,n.Limewash),a(0,.17,-2.19,8.09,.34,7.84,10062972,n.Masonry);for(const i of[-2.82,0,2.82]){c.reveal(i,.57,-.53,2.15,2.43,70+Math.round(i*2),.149,7948081);for(let o=-3;o<=3;o++)a(i+o*.267,1.78,-.34,.051,2.52,.082,5453345,n.Timber);for(const o of[.62,1.13,2.34])a(i,o,-.337,2.27,.058,.071,6571828,n.Timber)}for(const i of[-3.97,-1.37,1.37,3.97])e.tube(r(i,.346,1.29),r(i,3.27,1.29),.112,7094054,n.Timber,11),e.tube(r(i,.34,1.29),r(i,.61,1.29),.17,11905681,n.Concrete,9,.14,!0),e.tube(r(i,2.36,1.29),r(i,3.26,.57),.086,8474675,n.Timber,6),a(i,3.273,.596,.138,.163,2.56,7487527,n.Timber);a(0,3.243,1.32,8.72,.254,.178,6764316,n.Timber);const s=(i,o)=>r(i,3.33+1.58*(1-Math.abs(o-1))+.194*Math.max(0,Math.abs(i)-3.3)**2,1.94-o*4.18);for(let i=-20;i<20;i++)for(const o of[0,1]){const l=s(i*.227,o),f=s((i+1)*.227,o),d=s(i*.227,o+1);e.quad(l,f,d,s((i+1)*.227,o+1),4606536,n.Slate),e.tube(l,d,.065,6644571,n.Slate,7),o||e.tube(l,f,.079,4474434,n.Slate,7)}e.tube(s(-4.52,1),s(4.52,1),.113,7433056,n.Slate);for(const i of[-2.63,2.63]){const o=r(i,2.66,1.27);e.fixture("lantern",o,0,.81),e.tube(r(i,2.82,1.27),r(i,3.2,1.27),.021,A),e.light(o,16738087,3.18,5.31)}b3(e,u,t),c.bars(0,.387,1.39,7.99,.708,7620404),Q0(u,r(-1.06,.33,1.01),1.14,129,!1)}function en(e,u,t){const c=n0(e,t,1),{p:r,box:a}=c;a(1.66,2.1,-2.56,5.93,4.2,5.2,10332842,n.Porcelain),a(1.66,4.25,-2.6,6.42,.27,5.91,9604480,n.Concrete),c.reveal(2.44,1.58,.061,2.93,1.98,124,.189),c.bars(2.44,1.61,.378,3.03,1.85),c.canopy(2.44,3.81,.187,3.46,.92,6637367),c.pipe(4.44,0,.173,4.25),c.ac(-.28,1.92,.12);const s=n0(e,r(-1.31,0,-2.67));s.reveal(.78,1.77,.04,1.79,1.76,309,.173),s.pipe(-.64,0,.17,4.36),ee(e,r(-3.66,0,-3.49),1.04),xe(e,r(-3.46,0,-1.12),1);for(let i=0;i<9;i++)u.tube(r(-1.19,.4+i*.43,.33),r(-.72,.4+i*.43,.33),.022,j);for(const i of[-1.19,-.72])e.tube(r(i,.12,.33),r(i,4.92,.33),.038,j)}function tn(e,u,t,c){const a=(c>0?[[0,7],[18,24],[39,55]]:[[11,15],[23,29],[44,52]]).find(([f,d])=>t>=f&&t<d);if(!a&&t>31)return!1;const s=(f,d,b=.103)=>K0(t+f,c*(I0(t+f)+b),d),i=t>=24&&c>0?8733988:3498330,o=s0(912+t*223+c);if(a){const[f,d]=a,b=f>=23?1:f===0?0:3,h=.186,m=b===1?.702:.597,v=(w,M,T,G,L,U)=>e.quad(s(0,M,w),s(0,G,T),s(1,M,w),s(1,G,T),L,U),x=d-f,k=f+Math.floor((t-f)/4)*4,y=w=>c>0?1-(t+w-k)/4:(t+w-k)/4,S=.065+.579*(k-f)/x;e.sheet(s(0,h,.017),s(1,h,.017),s(0,m,.017),s(1,m,.017),16777215,n.Patina,b,y(0),S,y(1),S+.167),v(.286,h,.286,m,10917244,n.Concrete),v(.006,m,.298,m,12235938,n.Granite),v(.006,m,.006,m-.044,7958881,n.Granite);for(const w of[0,1])(w===0&&t===f||w===1&&t+1===d)&&(e.box(s(w,.478,.149),.302,.583,.181,10786947,n.Masonry),e.box(s(w,.786,.149),.326,.073,.237,15194814,n.Concrete));for(const w of[0,.25,.5,.75])e.tube(s(w,m),s(w,.996),.012,i,n.Enamel);if([2,3,6,13,23,26,40,42,47,52].includes(t)){const w=s(.418,m+.035,.249),M=.538+o()*.326;u.box(w.clone().add(p(0,-.027)),.47,.079,.467,8943458,n.Concrete),[2,13,26,42].includes(t)?Q0(u,w,M,317*t):C0(u,w,M,t+4,t%2!==0)}if(t===1||t===12||t===39){const w=s(c>0?.822:.233,.262,.008),M=s(c>0?.233:.822,.227,.008);e.sheet(w,M,w.clone().add(p(0,.298)),M.clone().add(p(0,.298)),16777215,n.Print,t===1?8:9)}}else{for(const f of[.284,.797])e.tube(s(0,f),s(1,f),.018,i,n.Enamel);for(let f=0;f<5;f++)e.tube(s(f/5,.273),s(f/5,.799),.012,i,n.Enamel,5);if(t%3===1)for(const f of[.12,.18,.24])e.tube(s(f,.812),s(f+.036,.964),.01,j)}e.tube(s(0,.191),s(0,.986),.032,i,n.Enamel,8),e.tube(s(0,.916),s(0,.971),.047,j,n.Enamel,8,.043,!0),e.tube(s(0,1),s(1,1),.041,i,n.Enamel,9),u.box(s(0,.221),.17,.048,.135,A,n.Steel);for(const f of[-1,1])u.tube(s(0,.241,.102+f*.057),s(0,.265,.102+f*.057),.016,j,n.Steel,6,.016,!0);t%8===2&&u.box(s(0,.831,.064),.026,.068,.053,Z,n.Paint);const l=t===2||t===13||t===26?29:o()*3;for(let f=0;f<l;f++){const d=o(),b=-.052-o()**3*.324,h=.027+o()*.041,m=o()*6.283,v=(k,y,S=0)=>s(d+h*(k*Math.cos(m)+y*Math.sin(m)),.023+S,b+h*(y*Math.cos(m)-k*Math.sin(m))),x=f%5===2?12141124:f%2?11501883:7694385;for(const k of[-1,1])u.quad(v(-1,0),v(.04,k*.457),v(0,0,.011),v(1,0),x,n.Fabric)}return!0}const A1=12297862,mo=7881264,G1=6316379,d1=6173987,H0=e=>B.xAt(e)-I0(e),w1=(e,u,t)=>p(H0(e)-t,B.elevation(e)+u,e),po=e=>e>=677&&e<697||e>=715&&e<738||e>=759&&e<782||e>=813,Z1=e=>(e=Math.min(1,Math.max(0,e)),e*e*(3-2*e)),on=[[668,4.2,1.9,2.8],[676,6.8,4.5,4.5],[688,5.3,2.7,3.7],[698,6.5,4.7,4.9],[713,5.9,2.6,3.6],[728,7.1,5.1,5.6],[740,4.6,2.8,2.1],[756,6.6,3.8,5.3],[768,4.1,2.4,2.7],[782,7.9,5.9,6.9],[811,5.1,1.9,3.2],[826,6.3,5.1,4.9],[844,4.7,3.5,3.2]],je=e=>1.66*Z1(Math.min((e-676)/4,(697-e)/3))+1.78*Z1(Math.min((e-715)/3,(738-e)/3))+1.67*Z1(Math.min((e-757)/3,(782-e)/3))+1.61*Z1((e-811)/4);function nn(e,u){const t=je(e),c=u+B.elevation(e)+e*.062,r=Math.sin(c*4.41+Math.sin(e*1.08))*.127+Math.sin(e*1.57+c*.82)*.34+.26*Math.cos(e*.82+c*2.27)+.35*Math.sin(e*.33);return .992+.047*Math.max(0,u)+t*(1+r*.41)}const Y0=(e,u,t=0)=>w1(e,u,nn(e,u)-t),an=[[682,3.71,3.7,1.88,-.91],[690,3.73,4.82,2.41,-1.33],[694,2.31,2.62,1.37,2.68],[719,3.18,4.63,2.54,-.74],[725,3.41,3.3,2.13,-1.4],[733,4.31,4.74,1.83,-.54],[762,2.97,4.71,2.19,.22],[770,4.27,5.57,2.37,-1.26],[778,3.13,3.85,1.68,.15],[817,3.72,4.5,2.19,-.37],[823,2.72,3.13,1.87,.5],[830,4.09,4.37,2.28,-1.37],[837,3.46,5.74,2.61,-.43],[846,3.51,3.31,1.95,-.59]];function sn(e,u,t,c,r,a){const s=(H0(u+3)-H0(u-3))/6;let i=.81;for(let o=-6;o<=6;o+=.25)i=Math.max(i,.62+H0(u)+s*o-H0(u+o));e.fixture("outcrop",w1(u,a,i),Math.PI*.5+Math.atan(s),p(t,c,r))}function we(e,u,t,c,r,a){const s=p(1,a*.56,a),i=t.clone().cross(s).normalize().multiplyScalar(c),o=u.clone().sub(i),l=u.clone().add(i);e.quad(o,l,o.clone().add(t),l.clone().add(t),r,n.Ivy)}const Te=[3560233,6649396,2706222,5006133,6583619,3692604,7963204];function rn(e,u,t,c,r,a){const s=s0(t*719),i=()=>Te[Math.floor(s()*Te.length)],o=Math.ceil(r*3.6);for(let l=0;l<o;l++){const f=s()-.5,d=t+f*r,b=c+s()*.69-.33,h=a*(.36+.76*s())*(1-.77*f*f),m=.08+.099*s(),v=.7+s(),x=s()*6.28,k=je(d)>.48?.75:.16;let y=Y0(d,b,.012);const S=Math.ceil(h/(m*.694));for(let w=1;w<=S;w++){const M=w/S,T=b-h*M,G=d+.257*Math.sin(M*v*6+x)+.08*Math.sin(21*M+x),L=Y0(G,T,.138+k*(.9+.13*Math.cos(M*7)));if(L.x=Math.min(L.x,H0(G)-.34),je(G)>.4&&(L.x=Math.min(H0(G)-.45,Math.max(L.x,H0(G)-1.071))),u.tube(y,L,.013*(1-.71*M),5589041,n.Stem,4,.009*(1-.72*M)),w%4!==0||s()>.42){const U=w%2?1:-1,z=m*(.91+.54*s())*(1-.35*M);we(u,L,p(.24+s()*.41,-.31-.84*s(),U*(.4+.76*s())).multiplyScalar(z),z*.56,i(),s()*1.3-.65),s()>.55&&we(u,L,p(.31,-.83,-U*.51).multiplyScalar(z),z*.481,i(),s()-.57)}y=L}if(l%2===0){const w=Y0(d,b,.19);e.tube(Y0(d-.41,b+.5),w,.061,6182211,n.Stem,6,.018);for(let M=0;M<9;M++){const T=w.clone().add(p(.063+s()*.168,s()*.33-.16,s()*.43-.22));we(e,T,p(.16,.29*s()-.17,s()*.61-.31),.128,i(),s()-.5)}}}}function cn(e,u,t){const c=s0(t*77),r=w1(t,5.27,1.19);e.fixture("tree"+t%3,r,t*.87,1.29);for(let a=0;a<11;a++){const s=(c()-.5)*6.7,i=1.64+c()*3.76,o=.054+c()*.17;let l=r;for(let f=1;f<=14;f++){const d=f/14,b=t+s*d+.27*Math.sin(d*8.18+a)*Math.sin(Math.PI*d),h=w1(b,5.27-d*i,.646+.153*Math.sin(d*8.63+a)+.39*(1-d)**7+3.3*d**8);e.tube(l,h,o*(1.13-d),a%2?6049079:4998714,n.Stem,7,o*(1.07-d)),f>4&&c()>.69&&u.tube(h,h.clone().add(p(-.67,-.56,-.37+c())),.027,5324846,n.Stem,4,.008),l=h}}}function ln(e,u,t,c){for(let r=0;r<10;r++){const a=(t()-.5)*3.14,s=(.54+t()*.53)*c,i=p(Math.cos(a),.81+t()*.53,Math.sin(a)).multiplyScalar(s),o=p(-i.z,.08,i.x),l=d=>u.clone().addScaledVector(i,d).add(p(0,-s*d*d*1.13,0)),f=Te[Math.floor(t()*Te.length)];for(let d=0;d<10;d++){const b=(d+1)*.1,h=l(b);e.tube(l(b-.1),h,.011,5661750,n.Stem,4,.007);for(const m of[-1,1]){const v=o.clone().multiplyScalar(m*.184*(1.37-b)).addScaledVector(i,.114);v.y-=s*.15*b,we(e,h,v,s*.052*(1.24-b*.6),f,a)}}}}function Fe(e,u,t){const c=(r,a=0)=>u.clone().add(p(a,r));e.tube(c(0,-.25),c(.05,.45),.043,A),e.tube(c(.05,.45),c(-.19,.45),.031,A),e.tube(c(-.16,.45),c(-.29,.45),.073,3952717,n.Steel,16,.297,!0),e.tube(c(-.29,.45),c(-.49,.45),.104,t?16762497:13691883,n.Bulb,13,.082,!0);for(let r=0;r<5;r++){const a=p(.139*Math.cos(r*1.257),0,.139*Math.sin(r*1.257));e.tube(c(-.29,.45).add(a),c(-.531,.45).add(a.multiplyScalar(.61)),.009,A,n.Steel,4)}e.light(c(-.55,.59),t?16753744:10213375,t?5.39:3.92,6.36)}function fn(e,u){const c=B.elevation(706),r=(l,f,d=0)=>p(H0(706)-1.14-.227*l+d,c+f,706+l),a=2.33,s=2.36,i=6.4,o=(l,f,d=0)=>r(f*Math.cos(l),s+f*Math.sin(l),d);for(const l of[-1,1]){e.panel(r(l*a,-2),r(l*9,-2),i+2,A1,n.Masonry),e.panel(r(l*a,-2),r(l*a,-2,-3.23),s+2,9273457,n.Masonry);for(let d=0;d<7;d++){const b=d*.467-.91,h=l*(a+.48+(d%2?.19:0));e.panel(r(l*a,b,.171),r(h,b,.171),.452,d%2?12891036:12167053,n.Limewash),e.panel(r(h,b,.171),r(h,b),.451,G1,n.Concrete),e.panel(r(l*a,b,.171),r(l*a,b),.452,A1,n.Concrete)}const f=l*3.14;Fe(e,r(f,3.64,.062),!0);for(const d of[l*5.33,l*7.46]){e.tube(r(d,-1,.13),r(d,6.48,.138),.088,5851197,n.Steel,11);for(let b=0;b<5;b++)e.tube(r(d,b*1.52,.13),r(d,b*1.52+.112,.13),.112,j,n.Steel,9)}}for(let l=0;l<29;l++){const f=l*Math.PI/29,d=(l+1)*Math.PI/29;e.quad(o(f,a),o(d,a),r(a*Math.cos(f),i),r(a*Math.cos(d),i),A1,n.Masonry),e.quad(o(f,a),o(d,a),o(f,a,-3.23),o(d,a,-3.23),8026222,n.Masonry);const b=l===14?.323:.184+.037*Math.sin(l*7),h=a+(l===14?.773:.511+.043*Math.cos(l*3)),m=f+.002,v=d-.002;e.quad(o(m,a,b),o(v,a,b),o(m,h,b),o(v,h,b),l%3===1?13417121:11839638,n.Limewash);for(const x of[m,v])e.quad(o(x,a),o(x,h),o(x,a,b),o(x,h,b),6904132,n.Concrete);for(const x of[a,h])e.quad(o(m,x),o(v,x),o(m,x,b),o(v,x,b),9009767,n.Concrete)}for(const l of[0,1,2]){const f=-l*.314;e.quad(r(-a,.49+.134*l,f),r(a,.49+.134*l,f),r(-a,.49+.134*l,f-.32),r(a,.49+.134*l,f-.32),9670018,n.Concrete),e.panel(r(-a,-1,f),r(a,-1,f),1.49+.134*l,8746852,n.Masonry)}e.panel(r(-a,-.4,-3.18),r(a,-.4,-3.18),5.44,3689541,n.Timber),e.quad(r(-a,.76,-.93),r(a,.76,-.93),r(-a,.76,-3.23),r(a,.76,-3.23),9208952,n.Concrete);for(let l=-15;l<=15;l++){const f=l*.151,d=s+Math.sqrt(a*a-f*f);e.tube(r(f,.741,-.98),r(f,d,-.98),l%5?.023:.054,3423543,n.Steel,6),l%3===0&&u.tube(r(f,s,-.99),r(0,s+1,-.99),.021,j,n.Steel,5)}for(const l of[.845,1.71,2.74,3.16])e.tube(r(-a,l,-.98),r(a,l,-.98),.053,A);for(const l of[-1.52,1.52])e.tube(r(l,.82,-2.86),r(l,3.62,-2.86),.058,16235120,n.Glow,6),e.light(r(l,2.14,-2.17),16746548,6.16,4.71);e.tube(r(0,3.792,-1.55),r(0,4.72,-1.55),.026,j),e.tube(r(0,3.55,-1.55),r(0,3.86,-1.55),.21,16762234,n.Bulb,15,.15,!0),e.light(r(0,3.41,-1.43),16761976,6.25,4.33),e.tube(r(-9,6.19,.13),r(9,6.19,.13),.122,8549736,n.Concrete,5),e.sag(r(-5.41,5.97,.36),r(5.41,5.86,.36),.31,.028,A),e.tube(r(-4.3,4.22),r(-4.3,4.22,1.17),.048,A),e.box(r(-4.3,3.75,.622),1.16,.66,.113,3224100,n.Steel),e.sign(r(-4.361,3.75,.622),1.09,.583,0,y0.tunnel);for(const l of[-3.67,2.89]){const f=r(l,.14+B.elevation(706+l)-c,.59);e.tube(f.clone().add(p(0,-.19)),f.clone().add(p(0,.112)),.32,G1,n.Masonry,10,.28,!0),Q0(u,f.clone().add(p(0,.111)),l<0?1.02:.71,l<0?302:375,l<0)}}function un(e,u,t,c,r){const a=(H0(t+4)-H0(t-4))*.125,s=w1(t,c,1.68+Math.abs(a)*4.4),i=n0(e,s,1),{p:o,box:l}=i,f=r*3.16,d=t<760;l(0,f*.5,-3.06,8.98,f,6.12,d?13351325:11182989,n.Limewash),l(0,-8.05,-3.44,8.84,16.1,6.23,11046259,n.Masonry);for(let h=0;h<r;h++){const m=h*3.16;l(0,m+.04,.26,9.43,.196,1.7,d?d1:G1,d?n.Timber:n.Concrete);for(const v of[-2.9,0,2.9])if(i.reveal(v,m+.63,.018,2.18,1.98,t*3+h*11+v*10,.145,d?d1:11971224),d)for(let x=-2;x<=2;x++)u.tube(o(v+x*.37,m+.62,.17),o(v+x*.37,m+2.6,.17),.029,d1,n.Timber,5);else h===0&&i.canopy(v,m+2.97,.16,2.62,.91,v>0?mo:3629148);for(const v of[-4.35,-1.45,1.45,4.35])l(v,m+1.58,.81,.144,3.16,.154,d1,n.Timber);i.bars(0,m+.18,1.03,8.89,.994,d?d1:A),d?(Q0(u,o(-2.08,.14+m,.58),.91,t+h),Q0(u,o(3.29,.14+m,.54),1.17,t+h+41,!1)):i.ac(2.96,m+.438,.251)}for(const h of[-4.31,4.31])e.tube(o(h,-6.1,.73),o(h,0,.73),.162,d1,n.Timber,9),e.tube(o(h,-1.71,-.48),o(h,0,.73),.131,d1,n.Timber,6);const b=(h,m)=>o(h,f+.218+.046*Math.max(0,Math.abs(h)-3.1)**3+Math.abs(1-m)*1.66,1.45-m*4.5);for(let h=-20;h<20;h++){for(const m of[0,1]){const v=h*.255;e.quad(b(v,m),b(v+.255,m),b(v,m+1),b(v+.255,m+1),5527126,n.Slate),u.tube(b(v,m),b(v,m+1),.057,7499107,n.Slate,6)}e.tube(b(h*.255,0),b(h*.255+.255,0),.081,d1,n.Timber,6)}e.tube(b(-5.11,1),b(5.11,1),.136,G1,n.Slate),d&&Fe(e,o(-1.39,3.05,.827),!0)}function dn(e,u,t){if(t===697&&fn(e,u),t>=697&&t<715){const l=(f,d=0)=>p(H0(706)-1.14-.227*(f-706)+d,B.elevation(706)+6.4,f);if(e.panel(l(t,-.27),l(t+1,-.27),5.7,12235685,n.Limewash),e.quad(l(t,.19),l(t+1,.19),l(t,-.3),l(t+1,-.3),G1,n.Concrete),t===697||t===714){const f=t===697?697:715;e.panel(l(f,.01).add(p(0,-8.4)),Y0(f,-2.4),15,A1,n.Masonry)}return}const c=po(t),r=l=>6.53-1.21*Z1(Math.min(l-781,814-l))+je(l)*(3.14+.92*Math.cos(l*.49)),a=(l,f)=>Y0(l,-2+(r(l)+2)*f/48),s=l=>{const f=[],d=[];for(let b=0;b<=48;b++){const h=a(l,b),m=a(l+.031,b).sub(a(l-.031,b)),v=a(l,b+.11).sub(a(l,b-.11));f.push(h),d.push(v.cross(m).normalize())}return{points:f,normals:d}},i=c?6:1;let o=s(t);for(let l=1;l<=i;l++){const f=s(t+l/i);for(let d=0;d<48;d++){const b=c?n.Rock:t>=782&&t<813?n.Limewash:n.Masonry,h=(m,v)=>[m[d],v[d],m[d+1],v[d+1]];e.patch(h(o.points,f.points),h(o.normals,f.normals),c?11644323:t>=782&&t<813?11578016:A1,b)}o=f}if(!c){const l=a(t,48),f=a(t+1,48);if(e.tube(l,f,.179,9735809,n.Concrete,5),e.quad(l,f,l.clone().add(p(-11)),f.clone().add(p(-11)),G1,n.Concrete),t%5===1&&t<813){const d=r(t),b=Y0(t,-.25,.08),h=Y0(t,d-.13,.061);e.tube(b,h,.299,9471093,n.Concrete,5,.216),e.box(h,.66,.23,.83,A1,n.Masonry),t>781&&(e.tube(h.clone().add(p(0,-1.77)),h.clone().add(p(.79,.27)),.128,G1,n.Steel,6),Fe(e,Y0(t,3.11,.39),t%3!==0))}if(t>781&&t<813)for(const d of[.86,1.13,3.97]){const b=Y0(t,d,.311),h=Y0(t+1,d,.311);e.tube(b,h,d===3.97?.11:.071,d===3.97?6772807:mo,n.Steel,9),t%2===0&&e.tube(b,b.clone().lerp(h,.129),d===3.97?.143:.101,j,n.Steel,9)}}if(t===665||t===848){const l=t===665?665:849;e.panel(a(l,0),a(l,0).add(p(-12)),16,A1,n.Masonry)}}function bn(e,u,t){dn(e,u,t);for(const[c,r,a,s,i]of an)c===t&&sn(e,c,r,a,s,i);for(const[c,r,a,s]of on)c===t&&rn(e,u,c,r,a,s);if([687,731,767,842].includes(t)&&cn(e,u,t),[672,694,725,740,755,778,817,834].includes(t)){const c=w1(t,3.59,.857);po(t)&&e.tube(c.clone().add(p(-3.41)),c,.093,j),Fe(e,c,[672,740,755,817].includes(t))}if([670,678,685,696,715,721,726,729,738,752,758,763,774,780,808,814,825,840,846].includes(t)){const c=s0(t*871);for(let r=0;r<5;r++){const a=t+c()*1.94-.97;ln(u,w1(a,.175,.59+c()*.29),c,.54+c()*.46)}}[670,702,711,743,752,789,798,807].includes(t)&&un(e,u,t,t===743||t===752?3.77:t>780?4.68:6.24,t===752||t===789?2:1),[669,675,699,762,779,807,824,848].includes(t)&&e.fixture("tree"+t%3,w1(t,5.69,3.39),t*.91,1.16)}const f1=6567198,ie=4203032,ye=5593179,Ne=e=>e>=218&&e<342||e>=898&&e<957,H1=e=>e>=665&&e<849,Se=(e,u,t,c=0)=>p(B.xAt(e)+u*(I0(e)+t),B.elevation(e)+c,e);function ne(e,u,t,c=!1){const r=i=>u.clone().add(p(0,i*t)),a=c?16757559:13903118;if(!c){e.fixture("lantern",r(-.505),0,t*1.28),e.tube(r(.08),r(-.31),.013*t,A,n.Rubber,5);return}e.tube(r(.08),r(-.18),.013*t,A,n.Rubber,5);const s=[.155,.259,.296,.302,.295,.251,.142];for(let i=0;i<6;i++)e.tube(r(-.17-i*.112),r(-.17-(i+1)*.112),t*s[i],a,n.Lantern,14,t*s[i+1]);for(const i of[-.17,-.846])e.tube(r(i-.033),r(i+.032),t*.166,v0,n.Steel,12,t*.166,!0);e.tube(r(-.872),r(-1.107),t*.025,15108639,n.Lantern,8,.049*t)}function hn(e,u,t,c,r,a,s=.68){const i=u(t,c,r),o=s*3.5;e.box(i,s+.083,o+.1,.103,ie,n.Timber);const l=(f,d)=>i.clone().add(p(s*f,o*d,-.056));e.quad(l(.5,.5),l(.5,-.5),l(-.5,.5),l(-.5,-.5),16777215,n.Scroll,p(0,0,-1),a);for(const f of[-.5,.5])e.box(l(0,f),s+.12,.039,.044,v0,n.Steel)}function Lt(e,u,t,c,r,a,s){const i=(o,l)=>t(a+s*o,c+.46*(1-o)**2+.22*(Math.abs(l)/r)**5*o,l);for(let o=-5;o<5;o++){const l=o*r/5,f=l+r/5;for(let d=0;d<3;d++){const b=d/3,h=(d+1)/3;e.quad(i(b,l),i(b,f),i(h,l),i(h,f),ye,n.Slate)}e.panel(i(1,l),i(1,f),-.155,ie,n.Timber),e.tube(i(1,l),i(1,f),.064,9341046,n.Slate,6)}for(let o=-18;o<=18;o++){const l=r*o/18;for(let f=0;f<3;f++)u.tube(i(f/3,l),i((f+1)/3,l),.049,7433829,n.Slate,6,.049,f===2);o%3===0&&u.tube(t(a,c-.29,l),i(.94,l).add(p(0,-.143)),.064,f1,n.Timber,5)}}function Et(e,u,t,c,r,a,s,i){const o=t(.078,c+1.51,r);e.box(o,.103,1.81,a,i?16757585:4148041,i?n.Glow:n.Glass);for(const l of[.58,1.1,2.11,2.43])e.box(t(.15,l+c,r),.102,.071,a+.12,s,n.Timber);for(let l=-5;l<=5;l++){const f=r+a*l/10;u.box(t(.165,c+1.52,f),.069,1.84,l%5?.032:.077,s,n.Timber),l%2===0&&u.box(t(.16,c+.83,f),.085,.26,.13,s,n.Timber)}e.box(t(.09,c+.285,r),.11,.54,a,f1,n.Timber);for(const l of[-1,1])e.box(t(.184,c+1.48,r+l*(a*.5)),.132,2.93,.12,s,n.Timber),u.box(t(.169,c+.3,r+l*a*.243),.068,.33,a*.398,ie,n.Timber)}function mn(e,u,t,c,r,a){e.box(t(.47,c-.084),1.23,.21,2*r+.18,a,n.Timber);for(const s of[.12,.81,.936])e.box(t(1.03,c+s),.105,.073,r*2+.06,a,n.Timber);for(const s of[-1,1])e.box(t(.55,c+.93,s*r),1.04,.086,.084,a,n.Timber),e.tube(t(.15,c-.88,s*r),t(.98,c-.07,s*r),.085,f1,n.Timber,6);for(let s=-12;s<=12;s++){const i=s*r/12;if(u.box(t(1.03,c+.46,i),.055,.8,.061,a,n.Timber),s%2===0&&(e.box(t(1.03,c+.5,i),.094,1.01,.085,a,n.Timber),u.box(t(1.03,c+1.03,i),.115,.055,.111,v0,n.Steel)),s%4===0&&s!==12)for(const o of[-1,1])u.tube(t(1.04,c+.46+o*.32,i+r/12),t(1.04,c+.46,i+r/12+o*.24),.031,f1,n.Timber,4)}}function pn(e,u,t,c,r,a){const s=t>=969&&t<1035;if(!Ne(t)&&!s||t<250&&c===1)return!1;const i=s0(t*891+c*13),o=s?4+Math.floor(i()*4):2+Math.floor(i()*2),l=3.18,f=l*o,d=c*(r+(s?1.941+1.767*i():1.46+.58*i())),b=B.elevation(t),h=(S,w,M=0)=>p(d-c*S,b+w,t+M),m=[6897193,5516058,7750184,5911074][Math.floor(i()*4)],v=[12163446,14866883,11896161,9468778][Math.floor(i()*4)],x=p1(t,c),k=t===255&&c===-1?y0.steps:t===1005?y0.hongya:x&&Qe(x.sign)?x.sign:void 0;if(a.push(t,d+4*c,b-2.95,b+f),!Ge(e,u,h(0,0),t,c,f,v,i()>.5?n.Brick:n.Render,!!x)){for(const S of[-1,1])e.box(h(-3.713,f/2,S*1.517),.124,f,1.91,5326647,n.Oak);return!0}for(let S=0;S<o;S++){const w=S*l;e.box(h(.11,w+2.92),.19,.22,6,m,n.Timber);for(const M of[-2.85,-.98,.98,2.85])e.box(h(.24,w+1.5,M),.21,3.2,.18,m,n.Timber);if(S>0)for(const M of[-1.88,0,1.88])Et(e,u,h,w,M,1.75,m,i()<(s?.38:.17));if(S===0){x&&!Qe(x.sign)&&(e.box(h(.77,2.49),.14,.72,3.72,m,n.Timber),e.sign(h(.846,2.49),3.55,.607,c,x.sign)),(x||s)&&e.light(h(1.32,2.06),t%4===1?16745007:16730642,2.71,6.2),x&&wt(e,u,h,t,c,x.display);for(const M of[-2.62,2.62])e.tube(h(1.05,-.8,M),h(1.05,2.99,M),.096,m,n.Timber,8),e.box(h(1.05,.21,M),.32,.53,.32,7564641,n.Stone),(s?t%18===3:x&&t%4===1)&&M<0&&ne(e,h(1.13,2.69,M*.77),.82,i()<.31);k!==void 0&&(e.box(h(.91,4.81,-2.56),1.91,.106,.11,ie,n.Timber),hn(e,h,1.43,3.57,-2.56,k,.645))}else(S===1||(S*6+t)%18===3)&&(mn(e,u,h,w,2.82,m),s&&S===1&&t%24===3&&ne(e,h(.85,w+2.71,.526),.55,!0));(S===0||S===o-1||S%2===0)&&Lt(e,u,h,w+2.89,3.06,.084,1.37);for(const M of[-1,-3,-5,-7]){e.box(h(M,w+1.45,-2.997),1.72,1.92,.04,5067081,n.Glass);for(const T of[-.77,0,.77])e.box(h(M+T,w+1.45,-3.035),.087,2.06,.08,m,n.Timber);for(const T of[.46,2.4])e.box(h(M,w+T,-3.044),1.81,.1,.12,m,n.Timber)}}for(const S of[-1,1]){const w=(M,T)=>h(-3+M*S*4.91,f+(1.12+t%5*.264)*(1-M),T);e.quad(w(0,-3.15),w(0,3.15),w(1,-3.15),w(1,3.15),ye,n.Slate);for(const M of[-3.14,3.14])e.quad(w(0,M),w(1,M),h(-3,f-.03,M),h(-3+4.91*S,f-.03,M),m,n.Timber),e.tube(w(0,M),w(1,M),.126,ye,n.Slate)}if(e.tube(h(-3,f+1.19+t%5*.264,-3.37),h(-3,f+1.19+t%5*.264,3.37),.147,ye,n.Slate),s){const S=(w,M,T)=>h(w-7.9,M+f,T);e.box(S(-2.8,3.85),5.6,8.17,5.94,10978921,n.Brick);for(const w of[0,1]){for(const M of[-1.88,0,1.88])Et(e,u,S,w*3.7,M,1.72,f1,i()<.34);Lt(e,u,S,3.64+w*3.7,3.11,.07,1.38)}}return!0}function vn(e,u,t,c){const r=(a,s)=>Se(t+a,c,.085,s+B.bankHeight(t+a,c*B.half(t+a)));if(Ne(t)){const a=.41+.11*Math.sin(t*.73);return e.panel(r(0,-.27),r(1,-.27),a+.27,11050631,n.Stone),e.tube(r(0,a),r(1,a),.111,11380113,n.Stone,5),t%2===0&&(e.box(r(0,.57),.225,.91,.23,11576201,n.Stone),e.box(r(0,1.035),.282,.093,.265,10787461,n.Stone)),e.tube(r(0,.908),r(1,.908),.078,10063737,n.Stone,5),!0}if(!H1(t))return!1;if(c===-1&&t<828){if(t>=697&&t<715)e.panel(r(0,.071),r(1,.071),.295,9337189,n.Masonry),e.tube(r(0,.38),r(1,.38),.071,12233614,n.Concrete,6);else{const a=t>=738&&t<813?.938:.796;e.tube(r(0,a),r(1,a),.042,t<738?4215632:f1,n.Steel,8),t%2===0&&(e.tube(r(0,.148),r(0,a),.04,A,n.Steel,6),u.box(r(0,.225),.123,.127,.142,j,n.Steel)),t>=738&&t<813&&e.tube(r(0,.449),r(1,.449),.023,j,n.Steel,6)}return!0}for(const a of[.24,.86,1.04])e.tube(r(0,a),r(1,a),a===1.04?.069:.048,f1,n.Timber,6);e.box(r(0,.55),.123,1.09,.128,ie,n.Timber),e.box(r(0,1.111),.153,.063,.153,v0,n.Steel);for(let a=1;a<6;a++)u.tube(r(a/6,.24),r(a/6,.86),.028,f1,n.Timber,5);if(c===1&&t%3===0){const a=s=>s<696||s>=711&&s<753||s>=774&&s<795||s>=810;if(a(t)){const s=r(0,2.64);e.tube(r(0,1),s,.029,A,n.Steel),t+3<849&&a(t+3)&&(e.sag(s,r(3,2.64),.177,.016,A),(t%9===0||t<690)&&ne(e,r(1.5,2.464),.402,!0)),ne(e,s,t%6?.688:.586),t%6===0&&e.light(s,16737560,2.41,6.3)}else if(t%9===0){const s=r(0,1.43);e.tube(r(0,1),s,.058,A),e.box(s,.182,.227,.182,16761724,n.Bulb),e.box(r(0,1.57),.257,.077,.257,A,n.Steel),e.light(s,16756323,1.48,4.43)}}return!0}function xn(e,u,t,c){bn(e,u,t);const r=(a,s)=>Se(a,1,s,-.44);if(e.quad(r(t,-.35),r(t,.49),r(t+1,-.35),r(t+1,.49),f1,n.Timber),e.panel(r(t,.43),r(t+1,.43),-.47,4404520,n.Timber),t%3===0&&e.tube(Se(t,-1,0,-4.1),r(t,.46),.22,j,n.Steel,6),t%6===3){const a=Se(t,1,6.12,-7.85-3*c()),s=(i,o,l=0)=>a.clone().add(p(-i,o,l));e.box(s(-2.48,-4.01),6.22,7.9,5.95,10451805,n.Brick),e.box(s(-2.45,-64),6,113,5.94,9008478,n.Tower);for(const i of[-1,1]){e.quad(s(-2.4,1.48,-3.12),s(-2.4,1.48,3.12),s(-2.4+i*3.67,0,-3.12),s(-2.4+i*3.67,0,3.12),7369070,n.Slate);for(let o=-12;o<=12;o++)u.tube(s(-2.4,1.48,o*.255),s(-2.4+i*3.67,0,o*.255),.061,6645347,n.Slate,5)}e.tube(s(-2.4,1.52,-3.22),s(-2.4,1.52,3.22),.116,10392704,n.Slate)}}function wn(e,u,t){const c=s0(t*931+52);if(H1(t)&&xn(e,u,t,c),[178,202,228,248,279,316,335,975].includes(t)){const r=B.elevation(t)+5.14,a=s=>p(B.xAt(t)+(B.half(t)+1.54)*(2*s-1),r-3.27*s*(1-s),t);e.sag(a(0),a(1),.8175,.021,A),e.light(a(.5),16726038,3.55,7.4);for(let s=1;s<8;s++)ne(e,a(s/8),s%2===0?.44:.653,s%2===0)}}const It=[14726548,9615805,16772549,13289151,11188121,15646352,12292218,10005417],Vt=[11615267,2651255,14917942,4418705,10037554,6521174],yn=(e,u,t)=>p(B.xAt(e)+u,t,e),k0=(e,u,t=0,c=0)=>K0(e,u*(I0(e)+t),c);function Sn(e,u,t,c){const r=(s,i,o=0)=>K0(s,c.side*B.half(s)*i,o);for(let s=0;s<1/g1;s++){const i=t+s*g1,o=i+g1,l=[13736549,15255709,14727047,16243124,15317641,15320989,14593911][Math.round(i/g1)*3%7];for(let b=0;b<10;b++){const h=e1+(1-e1)*b/10,m=h+(1-e1)/10;e.quad(r(i,h),r(i,m),r(o,h),r(o,m),l,n.Bank)}const f=(b,h,m)=>e.quad(r(i,b,.013),r(i,h,.013),r(o,b,.013),r(o,h,.013),m,n.Paint);if(e.quad(r(i,1,-.117),r(o,1,-.117),r(i,1),r(o,1),7422764,n.Oak),!s){const b=r(i,1,-.097);for(let m=0;m<10;m++){const v=e1+(1-e1)*m/10;e.tube(r(i,v,-.105),r(i,v+(1-e1)/10,-.105),.068,6309422,n.Oak,8)}const h=r(i,1,-.125);h.y=B.elevation(i)-.49,e.tube(b,h,.078,j,n.Foundry),e.tube(h,r(i,.67,-.102),.055,j,n.Foundry)}f(e1,e1+.023,Z),f(.951,.995,t%3===1?Z:v1);const d=b=>k0(b,c.side,.11,.008);if(e.quad(r(i,1),d(i),r(o,1),d(o),6374451,n.Timber),s%2===0)for(const b of[.32,.911]){const h=i+g1*.5;u.tube(r(h,b,.001),r(h,b,.018),.024,A,n.Steel,6,.019,!0)}}if((t-c.start)%5===2&&t+1<c.end)for(const s of[0,.43])for(const i of[-1,1])for(let o=0;o<4;o++){const l=(f,d)=>r(t+s+.39-f*.082+d,.64+i*f*.048,.024);e.quad(l(o,0),l(o+1,0),l(o,.145),l(o+1,.145),Z,n.Paint)}}function Mn(e,u,t){const c=ct(t),r=c.kind==="asphalt"?n.Asphalt:c.kind==="market"||c.kind==="alley"?n.Tile:c.kind==="race"?n.Plank:n.Concrete,a=(i,o,l,f,d,b,h=0)=>{const m=(v,x)=>K0(v,B.half(v)*x,h);e.quad(m(l,i),m(l,o),m(f,i),m(f,o),d,b)},s=(i,o,l,f,d,b=n.RoadPaint)=>{const h=(m,v)=>K0(m,l+v,.008);u.quad(h(i,-f/2),h(i,f/2),h(o,-f/2),h(o,f/2),d,b)};if(c.kind==="stairs"){const i=Math.ceil((t-c.start)/$1);for(let o=i;o<Math.ceil((t+1-c.start)/$1);o++){const l=c.start+$1*o,f=l+$1,d=B.elevation(l+$1*.5),b=(m,v,x=0)=>yn(m,v*(B.half(m)+.2)-(v>0&&qt(l)?.99:0),d+x),h=(m,v,x,k,y,S)=>{e.quad(b(m,-1,x),b(m,1,x),b(v,-1,k),b(v,1,k),y,S)};if(h(l,f-.022,0,0,[13552581,14869215,14342610,13815753,14802907,13882576,14013389][o%7],n.Granite),t>90){const m=b(f,-1),v=b(f,1),x=s0(11181+o*983+t),k=(S,w,M)=>m.clone().lerp(v,S).add(p(0,M,w));let y=0;for(let S=1;S<=9;S++){const w=S===9?0:x()<.156?.013:.002*x(),M=(S-1)/9,T=S/9;e.quad(k(M,-.022,0),k(T,-.022,0),k(M,-.006-y,-.006-y),k(T,-.006-w,-.006-w),13550769,n.Ashlar),e.quad(k(M,-.006-y,-.006-y),k(T,-.006-w,-.006-w),k(M,0,-.018),k(T,0,-.018),(S+o)%6?12233101:9537141,n.Ashlar),y=w}}else h(f-.022,f,0,-.018,16776433,n.Granite);if(h(f,f,-.018,f>=c.end-.001?-_e/2:-_e,11905947,n.Granite),h(f-.076,f-.039,.004,.004,o%5===0?15646839:4342593,n.Rubber),l===c.start&&h(l,l,_e*.5,0,13814717,n.Granite),qt(l)){const m=(v,x)=>K0(v,B.half(v)+x);e.quad(m(l,-.85),m(l,.23),m(f,-.85),m(f,.23),14343642,n.Concrete),e.panel(b(l,1),b(f,1),-.18,j,n.Concrete),u.tube(m(l,-.81),m(f,-.81),.022,v1,n.Paint,4)}}}else{const i=I1(t);i&&Sn(e,u,t,i);const o=i||c.kind==="race"||t>=514&&t<563?10:3,l=i?.side===-1?-e1:-1.16,f=i?.side===1?e1:1.16;for(let d=0;d<4;d++)for(let b=0;b<o;b++)a(l+(f-l)*b/o,l+(f-l)*(b+1)/o,t+d/4,t+(d+1)/4,15460062,r);if(c.kind==="asphalt"){t%5<3&&!Ct.some(d=>t>=d&&t<d+3)&&s(t,t+(t%5===2?.6:1),0,.108,15117113);for(const d of[-1,1])s(t,t+1,d*2.39,.085,Z);if(Ct.some(d=>t>=d&&t<d+3))for(const d of[-1,1])for(let b=0;b<=3;b++)for(let h=0;h<4;h++)s(t+h*.25,t+(h+1)*.25,d*(.68*b+.18),.36,16315103);if(Ao.includes(t)){const d=K0(t,.85,.013),b=B.slope(t),h=(m,v)=>d.clone().add(p(Math.cos(m)*v,Math.sin(m)*v*b,Math.sin(m)*v));for(let m=0;m<20;m++){const v=m*Math.PI/10,x=v+Math.PI/10;u.quad(h(v,.33),h(x,.33),d,d,3883328,n.Grid),u.tube(h(v,.33),h(x,.33),.012,j)}}}}for(const i of[-1,1]){const o=(b,h,m)=>k0(b,i,h,m),l=(b,h,m,v,x,k)=>e.quad(o(t,b,h),o(t,m,v),o(t+1,b,h),o(t+1,m,v),x,k),f=lt(t,i),d=Go(t,i);if(l(-.12,.015,.13,.015,5590600,n.Drain),l(.02,-.14,.02,.19,11908013,n.Concrete),l(.02,.19,.3,.19,15658211,n.Granite),l(.3,.19,.3,-1.1,9735299,n.Concrete),!f){const b=m=>p(B.xAt(m)+i*(I0(m)+(i<0&&t>=966&&t<1032?.91:13)),B.elevation(m)+.14,m),h=m=>p(B.xAt(m)+i*(I0(m)+.24),B.elevation(m)+.14,m);if(e.quad(h(t),b(t),h(t+1),b(t+1),12235428,n.Tile),I1(t)?.side===i&&e.quad(h(t),o(t,.24,.16),h(t+1),o(t+1,.24,.16),5784630,n.Timber),d&&!Ne(t))if(t>=160&&t<224){l(.045,.15,.045,.38,11380894,n.Stone);for(const m of[.55,.81])e.tube(o(t,.05,m),o(t+1,.05,m),.019,j)}else l(.045,.15,.045,1.09,14209209,n.Plaster)}if(!(t>=0&&t<90&&tn(e,u,t,i))&&!vn(e,u,t,i))if(f||c.kind==="stairs"||d||c.kind==="race"||I1(t)?.side===i){const b=d?1.14:1,h=t>625&&t<900?10764839:4347224;for(const m of d?[b]:[.45,.69,b])e.tube(o(t,.05,m),o(t+1,.05,m),m===b?.042:.021,m===b?h:j,n.Steel,7);e.tube(o(t,.05,.16),o(t,.05,b),.037,h),u.box(o(t,.05,.215),.15,.052,.14,A,n.Steel),t%4===0&&u.box(o(t,-.006,.83),.06,.16,.11,v1)}else e.tube(o(t,.05,.76),o(t+1,.05,.76),.032,t%2?Z:v1,n.Paint,5),t%2===0&&(e.tube(o(t,.05,.16),o(t,.05,.88),.043,4474433),u.box(o(t,.05,.25),.24,.16,.3,A))}}function kn(e,u,t){const c=k0(u,t,.18),r=(s,i)=>c.clone().add(p(s*t,i));if(e.fixture("lamp",c,t===1?Math.PI:0),e.light(r(-1.76,5.53),16756050,9.65,12.5),u===979||u>123&&u<212)for(const s of[-1,1]){const i=r(0,3.31).add(p(0,0,s*.34));e.tube(r(0,3.86),i.clone().add(p(0,.55)),.026,A),e.tube(i,i.clone().add(p(0,.55)),.012,A),e.fixture("lantern",i,0,1.16)}if(u<91){if(u===19){const s=r(.786,3.18);e.box(s,1.621,.614,.119,3227969,n.Enamel),e.tube(r(0,3.638),r(1.51,3.638),.036,j);for(const o of[.23,1.38])e.tube(r(o,3.367),r(o,3.649),.012,j);const i=(o,l)=>s.clone().add(p(o,l,-.067));e.sheet(i(-.778,-.282),i(.778,-.282),i(-.778,.282),i(.778,.282),16777215,n.Print,14)}return}if(u>958)return;const a=r(.05,2.1);e.panel(a,r(.58,2.1),1.63,v1,n.Banner)}function vo(e,u,t,c=1){e.tube(u,u.clone().add(p(0,c*.33)),c*.15,9917494,n.Concrete,10,c*.208,!0);for(let r=0;r<22;r++){const a=t()*6.28,s=u.clone().add(p(0,.28*c)),i=p(Math.sin(a),0,Math.cos(a)),o=p(i.z,0,-i.x).multiplyScalar(c*(.034+t()*.066)),l=s.clone().addScaledVector(i,c*.21).add(p(0,c*t()*.56)),f=l.clone().addScaledVector(i,c*(.15+t()*.2)).add(p(0,-.19*c));e.quad(s,l.clone().sub(o),l.clone().add(o),f,[5993278,9675587,2184245,4485430][r%4],n.Leaves)}}function Pn(e,u,t,c,r,a,s,i){const o=(h,m,v=0)=>p(t-a*h,c+m,r+v),{sign:l,display:f}=s,d=r===165?7:r===177?9:r===201?6:void 0;if(d!==void 0){const v=d===7?3.81:3.49,x=o(1.89,3.5+v*.5,-1.88);for(const k of[.14,.86])e.box(o(.97,3.5+v*k,-1.88),1.96,.094,.097,A,n.Steel);e.box(x,.92,v+.09,.17,3553602,n.Steel),e.sign(x.clone().add(p(0,0,-.091)),.86,v,0,d,n.FilmSign),e.light(o(1.97,4.13,-1.88-.13),d===7?16726039:2215423,4.5,7.34)}const b=parseInt(ze[l].background.slice(1),16);if(e.light(o(1.16,1.81),l%5===1?16761714:16741164,2.46,5.9),e.box(o(.15,3.09),.28,.96,5.72,b),e.sign(o(.3,3.09),5.67,.91,a,l),r<381&&l%7===1)for(const h of[-1,1]){const m=o(1.19,1.935,h*2.08);e.fixture("lantern",m,0,.739),e.tube(m,o(1.19,2.32,h*2.08),.009,A)}for(const h of[-2,2])u.box(o(.2,1.44,h),.06,2.72,.044,j,n.Steel);for(let h=0;h<16;h++){const m=h*.345-2.77,v=m+.346,x=h%4===0?Z:b;e.quad(o(.3,2.66,m),o(.3,2.66,v),o(1.44,2.28,m),o(1.44,2.28,v),x,n.Fabric),e.panel(o(1.44,2.28,m),o(1.44,2.28,v),-.21,x,n.Fabric)}for(const h of[-2.54,2.54])u.tube(o(.16,1.72,h),o(1.4,2.27,h),.026,j),u.tube(o(.3,2.64,h),o(1.4,2.27,h),.032,j);if(u.box(o(.67,2.38),.045,.056,2.14,16771507,n.Glow),wt(e,u,o,r,a,f),f==="produce")for(let h=-2;h<=2;h++){e.box(o(.98,.53,h),.93,.94,.91,11696198,n.Plank),u.box(o(.98,1.04,h),.95,.18,.93,7554597,n.Plank);for(const v of[.78,.857,.947,1.038,1.117])u.box(o(1.468,v,h),.043,.028,.945,l%2?2186069:8796458,n.Enamel);for(let v=-5;v<=5;v++)u.box(o(1.462,.959,h+v*.088),.042,.357,.026,l%2?2186069:8796458,n.Enamel);const m=Math.floor(i()*5);for(let v=0;v<22;v++){const x=o(.65+v%5*.16,1.14+i()*.098,h-.33+Math.floor(v/5)*.16),k=[13382178,15964182,9611072,4354099,16106537][m],y=x.clone().add(p(0,.061));h0(u,y,.081,m===3?.116:.072,.073,k,n.Fruit,8);const S=y.clone().add(p(0,.067));if(u.tube(S,S.clone().add(p(.028,.042)),.006,5455387,n.Stem,4),m===3||v%5===1)for(let w=-1;w<=1;w+=2)u.quad(S,S,y.clone().add(p(.032,.144,.096*w)),y.clone().add(p(-.076,.111,.078*w)),4944950,n.Leaves)}}l%3===1&&vo(u,o(.65,.17,-2.41),i)}function qn(e,u,t,c,r,a,s){if(r>=603&&r<=633||lt(r,a)||r<135&&a>0||r>=102&&r<=114||a<0&&V1(r)||a>0&&(r>=495&&r<=558||r>=128&&r<=153))return;let i=-1/0;for(let x=-3;x<=3;x++)i=Math.max(i,k0(r+x,a).x*a);if(H1(r)||G3(e,u,r,a,i,c)||pn(e,u,r,a,i,c))return;const o=p1(r,a);i=(i+(o?1.77:.82)+s()*.6)*a;const f=B.elevation(r),d=r>625&&r<902?2+Math.floor(s()*3):3+Math.floor(s()*5),b=It[Math.floor(s()*It.length)],h=o&&r<390?(Math.floor(r/6)+(a>0?1:0))%3:-1,m=h>=0?[22.5,13.5,16.5][h]:d*3.16;c.push(r,i+4*a,f-2.95,f+m);const v=(x,k,y=0)=>p(i-x*a,f+k,r+y);o?Ge(e,u,v(0,0),r,a,m,b,n.Render,!0):e.box(v(-4,m*.5-1.48),8,m+3,5.995,b,n.Plaster),r>=159&&r<390&&(r*a+3)%4===0&&lo(e,u,v(0,0),r,a,o?6.35:3.19),e.box(v(-4,m),8.49,.23,6.04,13157557,n.Concrete);for(let x=0;x<d;x++){const k=1.6+x*3.16;for(const y of[-2.2,-5.61]){const S=(w,M,T)=>v(y+w,k+M,-3-T);e.box(S(0,0,.06),1.91,1.65,.163,11378311,n.Concrete),e.box(S(0,0,.157),1.74,1.51,.038,3492691,n.Glass),e.box(S(0,-.81,.19),2.034,.145,.44,12235430,n.Concrete),e.box(S(0,.86,.225),2.132,.112,.64,8878951,n.Concrete);for(const w of[-.81,-.27,.27,.81])u.box(S(w,0,.192),.048,1.57,.052,10791336,n.Steel);if(u.box(S(0,.33,.192),1.73,.05,.045,j,n.Steel),(r+a*3+x+(y===-2.2?1:0))%3===0){u.box(S(.47,-1.19,.207),.96,.569,.426,12105906,n.Paint),u.tube(S(.4,-1.19,.413),S(.4,-1.19,.436),.235,A,n.Rubber,14,.235,!0);for(let w=-3;w<=3;w++)u.box(S(.4,-1.19+.057*w,.444),.54,.014,.027,j,n.Steel)}}e.box(v(-4,k-1.62,-3.046),7.95,.127,.154,8748404,n.Concrete)}e.tube(v(-.59,-2.6,-3.1),v(-.59,m+.04,-3.1),.072,j,n.Steel),e.box(v(-3.47,m+1.26,.39),3.39,2.49,2.72,b,n.Plaster),e.box(v(-3.47,m+2.54,.39),3.67,.18,3.04,10062718,n.Concrete),o&&Pn(e,u,i,f,r,a,o,s),h>=0&&e.fixture("wall"+h,v(.146,3.16),-a*Math.PI/2);for(let x=o?1:0;x<d;x++){const k=x*3.16;h<0&&e.box(v(.053,k+.03),.185,.127,6,12763052,n.Concrete);for(const y of[-1.48,1.48]){const S=x>3?0:Math.floor(s()*(o&&x===1?2:3));h<0&&Fo(t[S],v(.06,k+1.68,y),a)}}e.tube(v(.152,-.46,2.88),v(.152,m,2.88),.074,9996661);for(let x=0;x<d;x++)u.tube(v(.152,x*3.16,2.88),v(.152,x*3.16+.13,2.88),.102,6905423);if(!o&&s()<.66&&vo(u,v(.45,.16),s,1.4),r<388&&r>155&&a===-1&&s()<.56){const x=v(.27,6.23),k=k0(r+2,1,.87,6.22);e.sag(x,k,.58,.019,A);for(let y=0;y<4;y++){const S=.14+.17*y,w=x.clone().lerp(k,S);w.y-=.58*4*S*(1-S),e.panel(w,w.clone().add(p(.49)),s()*.4-1.13,Vt[Math.floor(s()*Vt.length)],n.Fabric)}}if(o)for(let x=0;x<36;x++){const k=s()*2.03-1.02;u.tube(v(1.47,2.1,k*2.63),v(1.47,2.16+s()*.14,k*2.63),.005,12636367,n.Spray,3)}}function Cn(e,u){const t=u===B.length,c=u===0;if(t)K3(e);else for(const r of[-1,1]){const a=k0(u,r,.14),s=c||t?4:2.06;e.box(a.clone().add(p(0,s/2)),.21,s,.26,A,n.Steel),e.box(a.clone().add(p(0,.71)),.46,1.38,.58,v1);for(let i=0;i<3;i++)e.box(a.clone().add(p(0,.44+i*.25)),.47,.101,.59,Z);!t&&!c&&e.panel(a.clone().add(p(0,1.8)),a.clone().add(p(r*.6,1.8)),1.08,v1,n.Banner)}if(c||t){const r=2*B.half(u)+1;c&&e.box(K0(u,0,3.89),r,.99,.48,A,n.Steel),c&&e.sign(K0(u,0,3.89).add(p(0,0,-.246)),5.7,.98,0,t?y0.finish:y0.start);for(let a=0;a<22;a++)for(let s=0;s<2;s++){const i=(a-10.5)*(r-.5)/22;e.box(K0(u,i,.015).add(p(0,0,s*.21)),(r-.5)/22,.026,.211,(a+s)%2?A:Z)}}}function jn(e,u,t){if(t===610||t===352||t===569){const i=t===610?16:t===352?17:12,o=B.elevation(t)+(t===610?7:4.9),l=(d,b,h)=>p(d+B.xAt(t),o+b,t+h),f=t===610?115:24;e.box(l(0,.6,i/2),f,1.2,i,12235940,n.Concrete);for(let d=0;d<i;d+=3)e.box(l(0,-.24,d+.6),f,.55,.42,4612968,n.Steel);for(let d=0;d<3;d++)e.tube(l(-f/2,-.68,2+d*.5),l(f/2,-.68,2+d*.5),.179,d?j:10440239);for(const d of[-1,1])e.box(l(d*(t===610?11:9),-7,i/2),2.6,14,3.49,13026490,n.Concrete);if(t!==610){e.box(l(0,4.9,i/2),18,7.4,i-.2,14139032,n.Plaster),e.sign(l(0,.53,-.015),5,1.01,0,t===352?y0.works:y0.tunnel);for(const d of[3.12,6.47])for(let b=-7.5;b<8;b+=3){e.box(l(b,d,.02),2.16,1.93,.26,5460298,n.Steel),e.box(l(b,d,-.126),1.96,1.71,.067,3494756,n.Glass),e.box(l(b,d-.98,-.19),2.29,.14,.59,10262409,n.Concrete);for(const h of[-.98,-.33,.33,.98])u.box(l(b+h,d,-.19),.061,1.74,.084,11841961,n.Steel);if(u.box(l(b,d+.36,-.19),2.01,.063,.07,11249053,n.Steel),b<0==d<5){e.box(l(b,d-1.18,-.41),2.93,.18,1.07,10394256,n.Concrete);for(let h=0;h<10;h++)u.box(l(b-1.36+.3*h,d-.63,-.86),.043,1.06,.041,j,n.Steel);e.box(l(b,d-.11,-.86),2.86,.083,.069,7623490,n.Steel)}}e.box(l(0,8.61,.1),18.4,.21,1.48,8550508,n.Concrete)}}if(t===546){const i=k0(t,1,1.65);e.box(i.clone().add(p(0,2.61)),2.22,.22,5.2,2515799),e.box(i.clone().add(p(-.83,1.43)),.12,2.4,5,4556176,n.Glass),e.box(i.clone().add(p(-.34,.63)),.66,.12,3.66,v0,n.Plank),e.sign(i.clone().add(p(.26,2.58,-2.62)),1.63,.45,0,y0.bus)}const c=[171,204,277,322,375,454,907,948,1059].indexOf(t);if(c>=0){const i=k0(t,-1,.71);i.y=B.elevation(t)+.145;const o=Math.atan(B.xAt(t+.5)-B.xAt(t-.5))+(c%2?Math.PI:0);e.fixture("scooter"+c%4,i,o)}const r=t===121?20:t===539?22:t===862?27:t===991?26:t===1029?25:void 0;if(r!==void 0){const i=t===121||t===539?1:-1,o=k0(t,i,.19);e.tube(o,o.clone().add(p(0,4.81)),.075,j);const l=o.clone().add(p(-i*1.07,4.17));e.box(l,2.857,1.16,.139,2174004,n.Steel),e.sign(l.clone().add(p(0,0,-.077)),2.81,1.091,0,r,n.FilmSign),e.light(l,5881599,1.56,6.6)}if((B.gates.includes(t)||t===B.length)&&Cn(e,t),B.ramps.some(i=>i-t===4||i-t===2)||t===729||t===970)for(const i of[-1,1]){const o=(l,f)=>K0(t+l,i*f,.027);for(let l=0;l<4;l++){const f=l*.17,d=f+.17;e.quad(o(1-f,f),o(1-d,d),o(1.32-f,f),o(1.32-d,d),16744482,n.Paint)}}const a=I1(t),s=a&&(t===a.start||t===a.apex-2||t===a.apex+2);if(a?s:t===15||t>15&&Math.abs(B.curve(t+5))>.021&&t%9===0){const i=a?.side??-Math.sign(B.curve(t+5)),o=k0(t,i,.04,1.29);e.box(o,.65,.65,.069,A);for(const l of[-1,1])e.tube(o.clone().add(p(i*.16,l*.21,-.038)),o.clone().add(p(-i*.13,0,-.038)),.06,v1,n.Glow,5)}}function Tn(e){const u=new O1,t=new O1,c=[[],[],[]],r=s0(1742+e*842),a=[],s=[];for(let o=e*18;o<e*18+18;o++){if(Mn(u,t,o),wn(u,t,o),F3(u,t,o),o===530&&g2(u,o),o>0&&o<=90&&X3(u,t,o),jn(u,t,o),o>=90&&p3(u,t,o),Rn(u,t,o,s0(o*733+843)),o%6===3)for(const l of[-1,1])qn(u,t,c,a,o,l,r);if(o%15===4&&o>8&&o<1080&&(o<390||o>490)&&(o<600||o>635)&&!Ne(o)&&!H1(o)&&kn(u,o,o%2&&o!==79?1:-1),(o<380||o>=493)&&!V1(o+9)&&o%18===8&&o>=120&&o<600){const l=k0(o,-1,.32,5.45),f=k0(o+18,-1,.32,5.45);u.tube(k0(o,-1,.32),l,.082,j,n.Concrete);for(let d=0;d<3;d++)u.sag(l.clone().add(p(d*.19)),f.clone().add(p(d*.19)),.94+d*.14,.016,A);u.sag(l,k0(o+5,1,.55,5.95),.76,.016,A)}if(o%2===0)for(const l of[-1,1]){const f=k0(o,l,.32);s.push(f.x,f.y,o,.61,f.x,f.y+(lt(o,l)?1:7),o)}}const i=[u.packed(),t.packed()];return{fixtures:u.fixtures,cast:x3(e),lights:u.lights,meshes:i,bounds:i.map(Q2),blockers:[u.blockers,t.blockers],local:i.map(Ro),depth:i.map(o=>Qt(o)),windows:c.map(o=>new Float32Array(o)),sight:new Float32Array(s),walls:a}}function xo(e,u,t,c,r){const a=u.clone().add(t);e.tube(u,a,c*.21,5653809,n.Stem,6,c*.07);const s=[2050352,3170613,6912044,5401384,6588230,9677138];for(let i=0;i<16;i++){const o=p(r()-.5,r()*.65-.23,r()-.5).normalize(),l=a.clone().addScaledVector(o,c*(r()+.49));e.tube(a,l,.013,5458734,n.Stem,4,.006);for(let f=0;f<13;f++){const d=l.clone().add(p(r()-.5,r()-.5,r()-.5).multiplyScalar(c*.83)),b=p(r()-.5,r()-.39,r()-.5).normalize().multiplyScalar(c*(.26+r()*.29)),h=d.clone().addScaledVector(b,.45),m=p(b.z,0,-b.x).multiplyScalar(.29);e.quad(d,h.clone().sub(m),h.clone().add(m),d.clone().add(b),s[Math.floor(r()*6)],n.Leaves)}}}function Kn(e,u,t){const c=u.z===229||u.z===858?1.35:.54,r=u.clone().add(p(.11,2.1+c,-.17));e.tube(u,r,.178,6050116,n.Stem,9,.13);for(let a=0;a<11;a++){const s=a*2.4;xo(e,r,p(Math.cos(s)*1.28,.88+t()*2.07,Math.sin(s)*1.29),.59+t()*.32,t)}}function Rn(e,u,t,c){const r=t%2?1:-1;if([24,54,101,117,139,172,211,229,248,259,271,292,305,322,339,378,416,466,484,517,537,555,654,858,888,911,941,968,985,1015,1026,1057,1071].includes(t)){const a=t<110||t>=966||t>640&&t<900?-1:r;if(I1(t)?.side!==a){const s=k0(t,a,H1(t)?1.22:.7);u.tube(s,s.clone().add(p(0,.57)),.424,9535861,n.Concrete,11,.51,!0),t%5===1||t===229||t===858?Kn(e,s,c):e.fixture("tree"+t%3,s,t*1.37,t>960?.91:.77)}}if(!I1(t)&&!H1(t)&&(t%4===0&&(t<600||t>632)&&t>=110&&t<972||[16,27,44,68,81].includes(t))){const a=c()<.5?1:-1,s=k0(t,a,.27,.16),i=t%3===0?1.3:.55;u.box(s.clone().add(p(0,.19)),.58,.38,1.04,7495757,n.Plank);for(let o=0;o<3;o++)xo(u,s.clone().add(p(0,.24)),p(-a*c()*.21,i*c()+.24,c()-.5),.31,c)}if(t%13===2&&t>152&&t<600){const a=k0(t,r,.21,.24);u.box(a.clone().add(p(0,.5)),.33,1,.51,8884104,n.Steel);for(let s=0;s<6;s++)u.box(a.clone().add(p(-r*.17,.75+s*.03)),.02,.018,.35,A);u.tube(a.clone().add(p(0,.85)),a.clone().add(p(.02,3.42,.22)),.026,A)}if((t<380||t>=493)&&!V1(t+9)&&t%18===9&&t>=120&&t<585)for(let a=0;a<5;a++){const s=k0(t,-1,.03,5.23),i=k0(t+18,-1,.03,5.16);s.x-=a*.127,i.x-=a*.127,u.sag(s,i,.69+c()*.51,.012,A)}if(ct(t).kind!=="stairs")for(let a=0;a<10;a++){const s=t+c(),i=(B.half(s)-.09-c()**3*.51)*(c()<.5?1:-1),o=K0(s,i,.014),l=.01+c()*.023;u.quad(o,o.clone().add(p(l,.005,l)),o.clone().add(p(-l,0,l)),o.clone().add(p(l*.2,.009,l*2.3)),[5326388,10253615,9464647,5262141][a%4],n.Paint)}}const An=["mashanzheng","zhimangxing","zcoolqingkehuangyou","zcoolkuaile","zcoolxiaowei"];async function Gn(){await Promise.all(An.map(async e=>{if(![...document.fonts].some(u=>u.family===e))try{const u=await new FontFace(e,"url(./"+e+".woff2)").load();document.fonts.add(u)}catch{console.warn("Using local lettering for",e)}}))}const s1="mashanzheng, KaiTi, serif",z0="zhimangxing, KaiTi, serif",W0="zcoolqingkehuangyou, SimHei, sans-serif",ue='zcoolkuaile, "Microsoft YaHei", sans-serif',P1="zcoolxiaowei, SimSun, serif",Ye='"Microsoft YaHei", sans-serif',x0="#f4e7c6",U0="#f4be63",de="#b02316",Ot="#16507b",Fn=new Set(Object.values(y0));function Nn(e,u,t){const{name:c,background:r,lettering:a,subtitle:s}=u;if(a==="station"||Fn.has(t))return!1;const i=s0(8027+t*8191),o=a==="vertical",l=(S,w,M,T,G)=>{e.fillStyle=G,e.fillRect(S,w,M,T)};function f(S,w,M,T,G,L){e.lineWidth=L,e.strokeStyle=G,e.strokeRect(S,w,M,T)}function d(S,w,M,T){e.beginPath(),e.arc(S,w,M,0,2*Math.PI),e.fillStyle=T,e.fill()}function b(S,w,M,T,G,L,U,z=0,C=U){e.font=G+"px "+L,e.fillStyle=U,e.textAlign="center",e.textBaseline="alphabetic";const P=e.measureText(S),q=M+(P.actualBoundingBoxAscent-P.actualBoundingBoxDescent)*.5;z&&(e.strokeStyle=C,e.lineWidth=z,e.strokeText(S,w,q,T)),e.fillText(S,w,q,T)}function h(S,w,M,T,G,L,U,z=1,C=0){const P=T/S.length;for(let q=0;q<S.length;q++){if(e.save(),e.translate(w+P*(.5+q),M+C*(i()-.5)*16),C){e.rotate((i()-.5)*.11*C);const V=1+(i()-.5)*.11*C;e.scale(V,V)}const g=P*(C?1.15:.96);b(S[q],2,5,g,G,L,"#180e0b91",z+3),b(S[q],0,0,g,G,L,U,z),e.restore()}}function m(S,w,M,T,G=de){e.save(),e.translate(S,w),e.rotate(-.06),l(-M/2,-M/2,M,M,G),f(-M*.425,-M*.425,M*.85,M*.85,x0,2),b(T,0,0,M*.74,M*.78,s1,x0),e.restore()}function v(S,w,M,T,G,L,U){d(S,w,M,T),d(S,w,M-5,U),d(S,w,M-8,T),b(G,S,w,M*1.49,M*1.49,L,U,3)}const x=(S,w,M)=>{const T=Math.min(68,178/S.length);for(let G=0;G<S.length;G++)b(S[G],w,128+(G-(S.length-1)*.5)*T,70,T,W0,M,1)},k=(S,w=4)=>{f(18,19,988,218,S,w)};if(e.save(),e.beginPath(),e.rect(0,0,1024,256),e.clip(),e.lineJoin="round",l(0,0,1024,256,r),o){const S=["电影院","舞厅","放映室"].includes(c),w=S?c==="舞厅"?"#f3a2ab":"#ffe38b":t%3===0?U0:x0;if(S){l(0,0,1024,256,"#281526");for(const G of[24,232]){l(0,G-4,1024,8,r);for(let L=0;L<30;L++)d(19+L*34,G,5,w)}}else{k("#dfae6d",5),f(32,31,960,194,w,1.7);for(const G of[47,977])l(G-4,99,8,58,U0)}e.translate(0,256),e.rotate(-Math.PI/2);const M=S?c==="舞厅"?z0:W0:[P1,s1,W0,z0][t%4],T=S?842:798;for(let G=0;G<c.length;G++){const L=486-T/2+(G+.5)*T/c.length,U=Math.min(202,T/c.length);S&&b(c[G],128,L,172,U,M,"#48142b",13,"#ef682c"),b(c[G],128,L,174,U,M,w,S?3.6:2.1)}S||m(130,919,62,c[0])}else if(a==="wood"){const S=c==="山城小面",w=c==="老灶火锅";l(0,0,1024,256,w?"#63170d":S?"#e5af46":r);for(let G=0;G<340;G++){const L=i()*1024,U=i()*256;l(L,U,i()*263,i()*3,G%3?"#2f0b0419":"#ffc98021")}const T=S?"#7b170f":w?"#ffe7a4":t%4===1?U0:x0;k(S?"#931814":"#d8974d",7);for(const G of[30,957])for(const L of[32,193])f(G,L,37,30,T,4);if(S||w)x(S?"豌杂":"牛油",87,T),x(S?"抄手":"九宫格",937,T),l(137,45,3,166,T),l(884,45,3,166,T),h(c,174,127,678,210,S?s1:z0,T,w?6:3,1);else{const G=/书|纸|客栈|刻印|布庄/.test(c),L=G?P1:/木作|茶馆|蒲扇|戏台/.test(c)?z0:s1,U=Math.min(744,195*c.length);h(c,493-U/2,130,U,186,L,T,G?3.5:2.7,G?0:.87),m(900,151,68,c[0],r==="#912519"?"#54271a":"#b52418")}}else if(a==="theatre"){l(0,0,1024,256,"#171e2a");for(const T of[24,231]){l(0,T-8,1024,16,r);for(let G=0;G<35;G++)d(G*29+17,T,4.4,U0)}const S=c.includes("唱片"),w=c.includes("琴行");if(S){d(110,128,84,"#d1b065");for(let T=0;T<9;T++)d(110,128,78-T*6,T%2?"#293441":"#161a27");d(110,128,26,de),d(110,128,5,x0)}else if(w){for(let T=0;T<7;T++)l(49+T*19,71,16,113,x0);for(const T of[1,2,4,5,6])l(41+T*19,71,13,71,"#181420")}else for(let T=0;T<3;T++)l(20,106+T*23,103-T*21,7,U0);const M=w||/书|相馆/.test(c)?P1:S?z0:W0;h(c,S||w?224:128,116,S||w?690:765,154,M,t%2?U0:"#fcdac1",3.1,S?.65:0),b(s,554,202,612,27,"Arial",t%2?"#98cbcb":"#edbc81",1)}else if(a==="factory"){const S=c==="厂房咖啡";if(S)l(0,0,1024,256,"#542c22");else for(let w=0;w<5;w++)l(31+w*22,49,11,158,x0);h(c,S?80:167,123,S?688:610,170,S?z0:/版画|工作室/.test(c)?s1:W0,x0,3,S?.8:0),l(811,37,4,182,S?U0:x0),b(s.split("/")[1].trim(),911,118,137,138,"Impact, sans-serif",U0),b(s.split("/")[0].trim(),911,196,146,27,"Arial",x0)}else if(a==="brass"){const S=/花房|影像|书店/.test(c);h(c,159,103,706,144,S?z0:/钟表|酒店|珠宝/.test(c)?P1:Ye,"#f6ca88",2,S?.47:0),b(s,512,207,577,32,"Georgia",x0);for(const w of[51,836])l(w,206,137,2,U0)}else if(s.startsWith("NANMEN")){const S=s.slice(-2),w=Number(S),M=[1,5,8,11,12,14].includes(w),T=M?w===8||w===14?"#791936":w===1||w===12?"#922015":"#0c493a":x0;l(0,0,1024,256,M?w===1||w===12?"#edbe5c":"#d9cda9":r);const L=[W0,s1,ue,P1,z0,W0,s1,ue,P1][w%9],U=w%3===0,z=U?900:116;if(w%2===0)l(z-69,0,138,256,M?r:"#f1d796"),b("南门",z,65,115,50,W0,M?x0:r),b(S,z,159,116,105,"Impact, Arial",M?x0:r,2);else{v(z,128,80,M?r:"#f2d189",S,"Impact, Arial",M?x0:r);for(const P of[23,228])l(24,P,976,5,T)}const C=w%4===1?704:637;h(c,(U?421:600)-C/2,127,C,180,L,T,3.1,L===z0?.7:0),w%4!==1&&x(/花/.test(c)?"鲜切":/粮|干货|香料/.test(c)?"散称":"时鲜",U?87:941,T)}else if(c==="街坊理发"){l(0,0,1024,256,"#112f42");for(const S of[17,228])l(0,S,1024,10,"#d3422b");for(const S of[57,914]){l(S-3,40,57,176,x0);for(let w=0;w<4;w++)e.save(),e.translate(S,68+w*39),e.transform(1,-.43,0,1,0,0),l(0,0,52,21,w%2?Ot:de),e.restore()}h(c,170,129,676,188,W0,x0,5)}else if(c==="梯坎邮局"){for(let S=0;S<4;S++)l(44,82+22*S,175-27*S,12,"#efcc46");h(c,247,112,652,156,Ye,x0,7),b("POST   OFFICE",573,209,414,33,"Arial",U0,1)}else if(c==="半坡小卖部"||c==="小周车行"||c==="北巷配钥匙"||c==="坡下修鞋"){l(0,0,1024,256,c.includes("车行")?"#edc04b":"#dfca9d");const S=c.slice(0,2),w=c.slice(2),M=c.includes("钥匙")?Ot:de;k(M,6),l(33,36,267,184,M),h(S,48,128,238,139,s1,x0,1.5,.47),h(w,338,126,616,191,c.includes("修鞋")?s1:c.includes("小卖部")?ue:W0,M,5)}else if(c==="春风裁缝铺"||c==="清晨花店"||c==="青竹洗衣"){const S=c.includes("花店"),w=S?"#ffdb9f":x0;for(const M of[24,225])l(0,M,1024,4,w);for(const M of[84,940]){for(let T=0;T<6;T++)d(M+32*Math.cos(T*Math.PI/3),128+32*Math.sin(T*Math.PI/3),15,w);d(M,128,17,U0)}h(c,148,127,730,187,S?ue:c.includes("洗衣")?P1:z0,w,3,.6)}else k("#dfd6aa",3),f(28,32,968,192,"#d4cda4",1.8),h(c,89,128,846,175,c.includes("五金")?W0:Ye,x0,6);const y=e.createLinearGradient(0,0,0,256);if(y.addColorStop(0,"#0508175c"),y.addColorStop(.2,"#ffdfbb0b"),y.addColorStop(.85,"#150a000a"),y.addColorStop(1,"#1a0d0056"),e.fillStyle=y,e.fillRect(0,0,1024,256),a==="shop"||a==="factory")for(const S of[31,993])for(const w of[34,222])d(S,w,5,"#26160f99"),d(S-1,w-1,3,"#d5c9a8");return e.restore(),!0}function gn(e,u){const t=s0(7451+u),c=["#11364a","#174442","#172c46","#102f49"][u],r="#f0d6a2",a="#eb522b",s="#29aea6",i="#196a91",o=(d,b,h,m)=>{e.fillStyle=m,e.beginPath(),e.arc(d,b,h,0,Math.PI*2),e.fill()},l=(d,...b)=>{e.beginPath();for(let h=0;h<b.length;h+=2)e.lineTo(b[h],b[h+1]);e.closePath(),e.fillStyle=d,e.fill()},f=(d,b,h,m,v)=>{e.fillStyle=v,e.font="900 "+b+'px "Microsoft YaHei",Arial,sans-serif',e.fillText(d,h,m)};if(e.fillStyle=[r,c,"#e6b845","#235367"][u],e.fillRect(0,0,1024,1024),u===0){o(678,373,292,a);for(let d=0;d<6;d++)l([s,i,c][d%3],-100,500+d*110,170,204+d*146,420,470+d*110,574,373+d*129,709,588+d*81,1040,366+d*70,1040,1100,-100,1100);for(let d=0;d<2;d++)l(c,0,71+d*39,1024,330+d*39,1024,344+d*39,0,82+d*39);l(c,632,232,665,239,647,333,787,508,437,508,616,322),e.fillStyle=a,e.fillRect(402,437,391,227);for(let d=0;d<5;d++)e.fillStyle=c,e.fillRect(415+d*76,458,61,100);e.fillStyle=r,e.fillRect(402,567,391,11),f("过江",127,53,854,r),f("OVER THE RIVER   /   1987",33,60,916,r)}else if(u===1){for(let d=0;d<15;d++)e.beginPath(),e.moveTo(-110,950-d*43),e.bezierCurveTo(471,1048-d*39,372,360-d*13,1080,476-d*32),e.lineWidth=d%3?33:16,e.strokeStyle=[s,"#f1a73e",a,r,i][d%5],e.stroke();for(const[d,b,h]of[[154,224,.79],[588,381,1.38],[789,192,.62],[313,587,.44],[685,698,.74]])e.save(),e.translate(d,b),e.scale(h,h),e.rotate(-.28),l(r,-194,-62,-36,-42,0,0,68,-88,172,-114,57,-28,9,49,7,110,-18,53,-80,-9),l(a,9,3,62,-63,166,-111,76,-38,7,39),e.restore();f("飞  鸟",122,595,926,r)}else if(u===2){for(let d=0;d<6;d++)o(767,682,586-d*78,[a,r,c,i,s,c][d]);for(let d=0;d<15;d++)l(c,0,360+36*d,538,1204+13*d,447,1164+20*d,0,390+36*d);f("02",425,57,411,c),f("PRINT",114,561,298,r),f("WORKS",101,561,395,r),f("重 庆 制 造",70,586,907,r)}else{o(387,402,309,"#ec9c43"),o(387,402,256,r);for(let d=0;d<29;d++){const b=55+t()*409;e.fillStyle=c,e.fillRect(d*37,728-b,32,b+6);for(let h=1;h<Math.floor(b/36);h++)e.fillStyle=t()>.66?"#f1bc53":"#2c767b",e.fillRect(d*37+4,728-b+36*h,20,16)}e.lineWidth=31,e.strokeStyle=a,e.beginPath(),e.moveTo(-15,740),e.quadraticCurveTo(483,-177,1050,751),e.stroke();for(let d=0;d<23;d++){const b=295+(d-11)**2*3.36;e.fillStyle=a,e.fillRect(d*46,b,7,588-b)}e.fillStyle=a,e.fillRect(0,585,1024,46);for(let d=0;d<5;d++)e.strokeStyle=[s,i,c,r,a][d],e.beginPath(),e.moveTo(0,700+d*76),e.bezierCurveTo(323,531+d*71,541,860+d*47,1024,682+d*72),e.stroke();f("两江",144,673,183,r),f("TWO RIVERS",36,704,234,r)}for(let d=0;d<9800;d++)e.fillStyle=d%4?"#ebd3a544":"#1b262969",e.fillRect(t()*1024,t()*1024,t()*7+.36,t()*3+.51)}function Bn(){if(ze.length>No)throw Error("City sign atlas full");const e=document.createElement("canvas"),u=1024,t=128;e.width=u*go,e.height=t*$e;const c=e.getContext("2d");ze.forEach((a,s)=>{const{name:i,subtitle:o,lettering:l,background:f,ink:d}=a;if(c.save(),c.translate(Math.floor(s/$e)*u,s%$e*t),c.scale(1,.5),Nn(c,a,s)){c.restore();return}c.fillStyle=f,c.fillRect(0,0,1024,256),c.fillStyle=c.strokeStyle=d,c.textAlign="center",c.textBaseline="middle";const b=l==="vertical",h=l==="wood",m=l==="theatre";if((b||h)&&(c.lineWidth=5,c.strokeRect(16,14,992,228),c.lineWidth=2,c.strokeRect(26,25,972,206),c.font="bold 177px KaiTi, STKaiti, Microsoft YaHei, serif",h&&c.fillText([...i].join(" "),512,132,919)),b||l==="monument"){c.translate(0,256),c.rotate(-Math.PI/2),b||(c.font="bold 131px KaiTi, STKaiti, Microsoft YaHei, serif");for(let v=0;v<i.length;v++)c.fillText(i[v],128,(v+.5)*(b?880:1024)/i.length+(b?72:0),194)}else if(!h){if(m){for(const v of[21,235])for(let x=21;x<1024;x+=30)c.beginPath(),c.arc(x,v,6,0,6.29),c.fill();for(let v=0;v<3;v++)for(const x of[15,901])c.fillRect(x,86+v*23,108,7)}else if(l==="factory")for(const v of[18,918])for(let x=0;x<4;x++)c.fillRect(v+x*24,35,12,185);else l!=="brass"&&(c.lineWidth=4,c.strokeRect(15,15,994,226));c.font=(l==="brass"?"500 ":m?"900 ":"bold ")+"138px Microsoft YaHei, sans-serif",c.fillText([...i].join(" "),512,107,m||l==="factory"?715:920),c.font="bold 35px Arial",c.fillText(o,512,201,900)}c.restore()});for(let a=0;a<4;a++)c.save(),c.translate(3072,a===3?256:(a+1)*1024),a===3&&c.scale(1,.75),c.beginPath(),c.rect(0,0,1024,1024),c.clip(),gn(c,a),c.restore();const r=new ft(e);return r.flipY=!1,r.anisotropy=8,r}function be(e){const u=s0(e),t=Array.from({length:2048},()=>u()*2-1);return(c,r)=>{const a=(c-Math.floor(c))*r,s=Math.floor(a),i=a-s,o=t[s],l=t[(s+1)%r];return o+(l-o)*i*i*(3-2*i)}}function Ln(e){[[893,-56,52,188,1664,2574400],[1070,20,75,249,1536,4085598],[1267,115,68,302,1280,5464954],[1480,204,65,361,1024,9535366]].forEach(([t,c,r,a,s,i],o)=>{const l=be(8915+o*41),f=be(1922+o*521),d=be(3373+o),b=be(1377+13*o),h=Array.from({length:s},(m,v)=>{const x=v/s,k=x*2*Math.PI,y=Math.cos(k),S=Math.sin(k),w=y>0?Math.min(848/y,861/Math.max(.001,Math.abs(S))):0,M=S>0?Math.min(1218/S,(y>0?514:802)/Math.max(.001,Math.abs(y))):0,G=(Math.min(1410,Math.max(636,w,M))-636)/896,L=x+.008*l(x,12),U=.72*l(L,17+o)+.32*f(L,40)+.14*d(L,91),z=c+r*U+8*f(L,188)+4.3*d(L,391)+2.4*f(x,953),C=t+30*b(x,13)+14*f(L,34)+6*d(L,89),P=z+.157*(1532-C)*G;return[0,.075,.224,.422,.656,.855,1].map((q,g)=>{const V=L+.021*q*b(x,17)+q*.008,F=.68*f(V,46)+.32*d(V,121),R=Math.sin(q*Math.PI),O=C-a*q+R*(.105*a*F+8*d(x+q*.021,155)),Y=O+G*(1532-O),_=P-(P+249)*q*q*(2-q)+R*(28*F+13*b(V+q*.042,26)+6*d(x+.01*g,181));return p(y*Y,_,S*Y+522)})});e.ridge(h,o,i)})}const En={left:18,right:24.8,mid:1087,length:37,deck:-231.86},In={x:27.64,z:1090,length:13.4,beam:4.25},C1=-233;function wo(e,u){const t=c=>u.clone().add(p(0,c));e.box(t(.032),.492,.065,.532,c0,n.Foundry),e.tube(u,t(.361),.124,A,n.Foundry,12,.146),e.tube(t(.341),t(.411),.193,15245623,n.Enamel,16,.187,!0);for(let c=0;c<3;c++)R0(e,t(.132+c*.051),.169,.028,L0,2,!1,n.Timber)}function Vn(e){const{x:u,z:t,length:c,beam:r}=In,a=(i,o,l)=>p(u+i,C1+o,t+l),s=(i,o)=>{const l=Math.abs(i)/24,f=(.928+.104*Math.sin(l*Math.PI)-.924*l**5)*(.67+.33*o);return a(Math.sign(i)*r*.5*f,-.46+1.62*o+.56*l**5,(l-.5)*c-.66*l**3*(1-o))};for(const i of[-1,1])for(let o=0;o<24;o++){const l=b=>s((o||1e-4)*i,b),f=b=>s((o+1)*i,b);for(let b=0;b<7;b++){const h=b/7,m=(b+1)/7;e.quad(l(h),f(h),l(m),f(m),b<3?8468776:b===6?Z:2380634,n.Foundry)}e.tube(l(.982),f(.982),.098,A,n.Rubber,8);const d=b=>p(u,b.y-.02,b.z);e.quad(l(1),f(1),d(l(1)),d(f(1)),9003077,n.Oak),o%3===0&&e.tube(l(1),l(1).add(p(0,.571)),.023,j),e.tube(l(1).add(p(0,.57)),f(1).add(p(0,.57)),.021,j)}e.quad(s(-1e-4,0),s(1e-4,0),s(-1e-4,1),s(1e-4,1),o0,n.Foundry),e.box(a(0,1.936,-1.58),2.94,1.56,3.674,12764846,n.Foundry),e.box(a(0,2.734,-1.58),3.323,.164,3.99,2248785,n.Enamel);for(const i of[-1,1]){for(let o=0;o<4;o++){const l=-2.924+o*.89;e.box(a(i*1.49,2.149,l),.089,.853,.806,c0,n.Enamel),e.box(a(i*1.539,2.149,l),.025,.755,.712,3293511,n.Glass)}for(const o of[-1,0,1])e.box(a(o*.932,2.132,-1.58+i*1.855),.811,.742,.076,2373953,n.Glass);for(const o of[-5.4,-2.97,-.62,1.6,3.4]){const l=a(i*(Math.abs(o)>3?1.865:2.138),.715,o);R0(e,l,.314,.102,A,1,!1,n.Rubber),e.tube(l,a(i*1.858,1.33,o-.127),.022,L0)}wo(e,a(1.39*i,1.17,-5.26));for(let o=0;o<3;o++)e.box(a(i*.68,1.532,1.092+o*.946),1.14,.693,.833,o%2?4418430:9919016,n.Oak)}e.tube(a(.73,2.79,-1.24),a(.73,5.147,-1.24),.055,c0,n.Foundry,9,.033),e.tube(a(-.24,4.43,-1.24),a(1.7,4.43,-1.24),.041,Z),e.tube(a(.73,5.11,-1.24),a(.73,5.33,-1.24),.074,t1,n.Bulb,12),e.tube(a(-.96,1.21,-4.31),a(-.96,3.132,-4.31),.151,4470062,n.Foundry,12),R0(e,a(-1.514,1.552,-1.594),.339,.075,t1,1,!0)}function On(e){const u=n.Ashlar;for(let o=966;o<1136;o++){const l=(b,h,m)=>p(m1(b,1,m),B.elevation(b)+h,b),f=l(o,-.062,.29),d=l(o+1,-.062,.29);for(let b=0;b<2;b++){const h=(x,k)=>p(x.x+(b?.36:0),k,x.z),m=b?C1-.74:C1+1.83,v=x=>b?h(x,C1+1.83):x;e.quad(h(f,m),h(d,m),v(f),v(d),b?8420200:11642776,u)}if(e.quad(l(o,-.499,.27),l(o+1,-.499,.27),l(o,-.499,.879),l(o+1,-.499,.879),f0,n.Granite),o>=1032&&o<1064)for(let h=0;h<32;h++){const m=(v,x,k)=>p(m1(v,1,.29+x*.266+Math.floor(x/8)*.432),(B.elevation(v)-.34)*(1-k/32)+(C1+1.842)*k/32,v);e.quad(m(o,h,h),m(o+1,h,h),m(o,h+1,h),m(o+1,h+1,h),10787204,u),e.quad(m(o,h+1,h),m(o+1,h+1,h),m(o,h+1,h+1),m(o+1,h+1,h+1),f0,u)}if(o<1064){const b=o<1024?4.87:2.73;for(let h=0;h<4;h++){const m=C1+1.839-h*.302,v=(x,k,y)=>p(m1(x,1,y),k,x);e.quad(v(o,m,.26+h*b),v(o+1,m,.26+h*b),v(o,m,b*(h+1)+.26),v(o+1,m,b*(h+1)+.26),10196875,u),e.panel(v(o,m,b*(h+1)+.26),v(o+1,m,b*(h+1)+.26),h===3?-1.411:-.305,7959386,u)}}}for(let o=1064;o<=1124;o++){const b=(v,x,k=x)=>{const y=B.elevation(v)-.188;return p(m1(v,1,.263)+x*5.55/20,y+(-230.97-y)*k/20,v)};for(let v=0;v<20;v++)e.quad(b(o,v),b(o+1,v),b(o,v+1,v),b(o+1,v+1,v),v%6?12038558:10064510,u),e.quad(b(o,v+1,v),b(o+1,v+1,v),b(o,v+1),b(o+1,v+1),9671559,u);const h=p(15.7,-230.97,o),m=p(15.7,-230.97,o+1);if(e.quad(b(o,20),b(o+1,20),h,m,f0,u),e.panel(h,m,-2.866,7829874,u),o===1064||o===1124){const v=o===1064?o:o+1;for(let x=0;x<20;x++)e.quad(b(v,x),b(v,x+1,x),b(v,x,20),b(v,x+1,20),f0,u);e.quad(b(v,0,20),p(15.7,-230.97,v),b(v,0,20).add(p(0,-2.97)),p(15.7,-230.97-2.97,v),f0,u)}if([1068,1077,1088,1096,1106,1119].includes(o)&&no(e,p(14.92,-230.97,o),3.441),[1069,1082,1103,1114].includes(o)&&y1(e,n0(e,p(14.33,-230.97,o+1.846),1),0,0,0,o===1082?2.439:1.991),[1067,1079,1091,1105,1119].includes(o)){for(let v=2;v<=18;v+=4)e.tube(b(o,v),b(o,v).add(p(0,.934)),.034,j);for(const v of[.499,.934])e.tube(b(o,1).add(p(0,v)),b(o,19).add(p(0,v)),.039,o0,n.Enamel)}if(Math.abs(o+.5-1074)>1.5&&Math.abs(o+.5-1099)>1.5){const v=(x,k)=>p(15.614999999999998,-230.97+k,x);e.tube(v(o,0),v(o,1.03),.039,c0),e.tube(v(o+1,0),v(o+1,1.03),.039,c0);for(const x of[.31,.59,1.04])e.tube(v(o,x),v(o+1,x),x>1?.039:.016,x>1?o0:j)}}const{left:t,right:c,mid:r,length:a,deck:s}=En,i=(c+t)*.5;e.box(p(i,s-.819,r),c-t,1.611,a,3165257,n.Foundry),e.box(p(i,s,r),c-t+.093,.123,a+.048,10260083,n.Oak);for(const o of[t,c]){for(const l of[-.11,-.74])e.box(p(o,s+l,r),.131,.106,a,12025917,n.Foundry);for(let l=0;l<=8;l++){const f=r-17+l*4.22,d=p(o,s-.527,f);R0(e,d,.379,.11,2500133,1,!1,n.Rubber),e.tube(d,p(o,s+.157,f+.265),.036,j),wo(e,p(o===t?o+.344:o-.315,s+.057,f))}}for(const o of[1074,1099]){const l=(f,d,b)=>p(f,-230.945-.223*(f-15.7)+d,o+b);for(let f=0;f<10;f++){const d=15.7+f*.426;e.quad(l(d,0,-1.372),l(d,0,1.372),l(d+.427,0,-1.372),l(d+.427,0,1.372),8819083,n.Foundry);for(const b of[-1,1]){const h=b*1.358;for(const m of[.013,.496,1.021])e.tube(l(d,m,h),l(d+.429,m,h),m===.013?.107:.045,o0);e.tube(l(d,f%2+.018,h),l(d+.426,(f+1)%2+.018,h),.031,Z)}}}for(let o=0;o<5;o++){if(o===2||o===3)continue;const l=1072+o*7.394,f=n0(e,p(i,s+.056,l),-1);for(const d of[-1,1])e.tube(f.p(0,0,d*1.471),f.p(0,2.97,d*1.471),.075,o0);for(const d of[-1,1])f.box(0,2.877,d*1.47,7.392,.137,.163,Z,n.Foundry),e.quad(f.p(-3.697,2.971,d*2.074),f.p(3.697,2.971,d*2.074),f.p(-3.697,3.596),f.p(3.697,3.596),4220516,n.Zinc),e.tube(f.p(0,2.175,d*1.471),f.p(0,3.39),.038,Z);o%2===0?R0(e,f.p(0,1.77,1.58),.39,.084,t1,1,!0):A0(e,f,0,2.078,1.591,3.766,.731,6,!0)}Vn(e);for(const o of[1084.74,1094.171])e.sag(p(24.51,s+.382,o-1.376),p(26.186,C1+1.492,o),.472,.031,L0)}const Dn=[["commuter",98,213,61,28.5,7.3,1.42],["lighter",96,407,-82,54,9.6,1.36],["launch",135,558,24,23,5.3,1.12],["container",169,768,-109,66,12.4,2.09],["catamaran",114,783,79,31,8.4,1.46],["tug",74,807,-90,18.7,6.74,1.62],["sundeck",194,938,44,38,9.9,1.68],["heritage",65,964,62,25.2,6.87,1.36],["pavilion",82,1083,-60,46,11.3,2.01],["panorama",124,1046,66,51.6,11.75,1.97],["ferry",44,1094,49,32.4,8.54,1.49]],w0=14803156,q1=15518100,i1=13421496,r1=1206165,he=1132881,q0=1844785,Dt=1653064,Ht=10699556,F0=11808544,N0=16752706,l0=[-1,1];function Hn([e,u,t,c,r,a,s]){const i=new O1,o=s0(t*153+u),l=r/2,f=a/2,d=e==="container"||e==="lighter",b=e==="pavilion",h=e==="catamaran"||e==="launch",m=(C,P,q,g,V,F,R=0,O=n.Paint)=>i.box(p(R,C,P),q,g,V,F,O),v=(C,P,q,g,V=n.Steel)=>i.tube(C,P,q,g,V,4);function x(C,P,q,g,V){const F=[[-1,.71],[-.949,.91],[-.8,.995],[-.46,1],[.48,1],[.69,d?.98:.926],[.835,d?.86:.729],[.94,d?.62:.385],[1,d?.24:.041]],R=(_,W,K)=>{const[N,I]=F[_],H=P*I*(.77+.23*Math.min(1,K+.18)),J=(h?.65:d?.24:.51)*Math.max(0,N-.47)**2*3.56;return p(C+W*H,s*K+J*Math.max(0,K),l*N-(1-K)*Math.max(0,N-.52)*1.67)},O=[-.46,.13,.53,.68,.81,.91,1],Y=[7350818,q,g,V,q0,V];for(const _ of l0)for(let W=1;W<F.length;W++){for(let K=0;K<Y.length;K++){const N=O[K],I=O[K+1];i.quad(R(W-1,_,N),R(W,_,N),R(W-1,_,I),R(W,_,I),Y[K],n.Paint)}i.quad(R(W-1,_,1),R(W,_,1),R(W-1,0,1),R(W,0,1),d?6253666:11970953,n.Paint)}for(const _ of[0,F.length-1])for(let W=0;W<Y.length;W++){const K=O[W],N=O[W+1];i.quad(R(_,-1,K),R(_,1,K),R(_,-1,N),R(_,1,N),Y[W],n.Paint)}}function k(C,P,q,g,V,F,R,O,Y=0){const _=Math.min(g*.22,q*.25),W=q/2,K=g/2,N=[[-W,-K+_],[-W,K-_],[-W+_,K],[W-_,K],[W,K-_],[W,-K+_],[W-_,-K],[-W+_,-K]],I=(H,J)=>{const[D,$]=N[H%8];return p(D*(1-.082*J),C+J*V,P+$*(1-.033*J)-Y*J*($>0?1:.26))};for(let H=0;H<8;H++){let J=function(a0,d0,S0,P0){const o1=(_1,n1)=>I(H,n1).lerp(I(H+1,n1),_1);i.quad(o1(a0,.34),o1(d0,.34),o1(a0,.86),o1(d0,.86),S0,P0)};const D=(a0,d0,S0,P0=n.Paint)=>i.quad(I(H,a0),I(H+1,a0),I(H,d0),I(H+1,d0),S0,P0);D(0,.18,F),D(.18,.27,R),D(.27,.34,F),D(.86,1,F);const $=Math.max(1,Math.round(I(H,0).distanceTo(I(H+1,0))/(h?2.47:b?1.56:1.87)));for(let a0=0;a0<$;a0++){const d0=a0/$,S0=Math.min(.17/$,.146/($*1.8));J(d0,d0+S0,b?F0:F,n.Paint);const P0=o()<O;J(d0+S0,(a0+1)/$,P0?o()<.71?16166494:16768152:Dt,P0?n.HomeGlass:n.Glass)}}m(C+V+.058,P-Y*.61,q+.36,.174,g+.16-Y*.6,F);for(const H of l0)m(C+V+.052,P-Y*.61,.117,.118,g+.21-Y*.6,R,H*(q*.5+.18),O>.65?n.Glow:n.Paint)}function y(C,P,q,g,V,F=2.23){const R=Math.ceil((g-q)/F);for(const O of l0){const Y=O*P*.5;v(p(Y,C+.9,q),p(Y,C+.9,g),.053,V),v(p(Y,C+.42,q),p(Y,C+.42,g),.029,i1);for(let _=0;_<=R;_++){const W=q+(g-q)*_/R;v(p(Y,C,W),p(Y,C+.91,W),.037,i1)}}}function S(C,P,q=2.8){i.tube(p(0,C,P),p(0,C+q,P),.096,i1,n.Steel,5,.046),m(C+q*.61,P,1.95,.12,.137,i1),m(C+q+.057,P,.174,.158,.157,16666917,0,n.Glow),m(C+q*.44,P,1.27,.18,.23,w0),v(p(-.72,C+q*.61,P),p(-.72,C+q*.98,P),.029,i1),i.quad(p(0,C+q-.07,P),p(.17,C+q-.24,P-1.52),p(0,C+q-.91,P),p(.23,C+q-1.16,P-1.55),14821652,n.Banner)}function w(C,P,q,g){for(const V of l0){const F=g*.117;m(C,P,.1,F*2+.063,g+.055,q0,V*q*.5),i.sign(p(V*(q*.5+.056),C,P),g,F*2,-V,0,n.Print)}}function M(C,P){for(const q of l0){const g=V=>p(V,C+.34,P);i.tube(g(q*.42),g(q*.49),.401,q0,n.Steel,7,.401,!0)}i.tube(p(-.42,C+.34,P),p(.42,C+.34,P),.269,9727040,n.Steel,8),m(C+.066,P,1.33,.14,.92,q0)}function T(C,P,q,g,V=!1){const F=(R,O)=>p(C,P+Math.cos(R*Math.PI/6)*g*O,q+Math.sin(R*Math.PI/6)*g*O);for(let R=0;R<12;R++)i.quad(F(R,1),F(R+1,1),F(R,.61),F(R+1,.61),V?1580834:R%3?16208409:w0,n.Paint)}function G(C,P,q,g,V=!0){k(C,P,q,Math.min(4.9,q*1.21),2.45,w0,g,.05,-.33),V&&(m(C+2.8,P-.4,1.36,.44,1.15,g),S(C+2.97,P-.48));for(const F of l0)m(C+2.72,P+.78,.25,.264,.25,F===1?2685095:16724759,F*q*.45,n.Glow);m(C+2.67,P+1.25,q*.74,.11,.19,q0),m(C+2.79,P+1.25,1.1,.16,.27,w0)}function L(C,P,q,g,V){for(const F of l0){const R=F*q,O=Y=>p(R,C+Y*V,P-Y*.28);i.tube(O(0),O(.72),.44,g,n.Paint,7,.38),i.tube(O(.72),O(.83),.38,q1,n.Paint,7,.38),i.tube(O(.83),O(1),.38,q0,n.Steel,7,.36,!0)}}function U(C,P,q,g,V){for(const F of l0)for(let R=-2;R<=2;R++){const O=F*(q*.5-.17),Y=P+g*R*.24;v(p(O,C,Y),p(O,C+2.22,Y),.068,i1)}for(let F=-4;F<4;F++){const R=(O,Y)=>p(O*q/8,C+2.14+.53*(1-(O/4)**2),P+Y*g/2);i.quad(R(F,-1),R(F+1,-1),R(F,1),R(F+1,1),Math.abs(F)%3===1?w0:V,n.Fabric)}}function z(C,P,q,g,V){for(const F of l0){const R=(O,Y)=>p(F*O*q*.5,C+V*(1-O)**2+.69*Y**4*O*O,P+Y*g/2);for(let O=-4;O<4;O++){const Y=O/4,_=(O+1)/4;for(let K=0;K<4;K++)i.quad(R(K/4,Y),R(K/4,_),R((K+1)/4,Y),R((K+1)/4,_),K%2?3029309:3289915,n.Paint);v(R(1,Y),R(1,_),.087,N0,n.Glow);const W=R(.97,_);i.tube(W.clone().add(p(0,-.56,0)),W.clone().add(p(0,-.13,0)),.176,15808530,n.Glow,6,.19,!0)}for(const O of l0)for(let Y=0;Y<4;Y++)v(R(Y/4,O),R((Y+1)/4,O),.084,N0,n.Glow)}v(p(0,C+V,P-g*.54),p(0,C+V,P+g*.54),.13,16098363,n.Glow)}if(e==="catamaran"){for(const C of l0)x(C*2.87,1.29,r1,3784889,w0);m(s-.093,-1.98,a,.36,24.15,w0),k(s,-.87,7.83,23.13,2.54,w0,303534,.13,3.29),k(s+2.7,3.6,4.92,5.83,1.91,w0,r1,0,1.25);for(const C of l0){const P=C*3.33;i.quad(p(P,s,-9),p(P,s,-3),p(P,s+4,-11.9),p(P,s+3,-7.9),r1,n.Paint),m(s+2.96,-7,1.21,.42,3.6,i1,C*1.66)}S(s+4.7,3.38,1.82),w(s+.56,-3.9,7.8,3.41)}else if(d){x(0,f,e==="container"?he:q0,Ht,3494745);const C=-l*.716;m(s+1.46,C,a-1.25,2.92,7.61,w0),k(s+2.92,C,a-2.06,6.93,2.56,w0,r1,.16),G(s+5.64,C+.61,a-1.56,r1),L(s,-l*.886,f*.59,q0,5.67),w(s+1.46,C,a-1.17,5.48),y(s+2.92,a-1.19,C-3.54,C+3.54,q0,1.7);for(const P of l0)for(let q=0;q<9;q++)m(s+.82+q*.3,C-2.92,.27,.052,.55,i1,P*(f-.51));if(m(s+.61,l*.806,a*.7,1.23,5.54,4481373),S(s+1.23,l*.81,3.31),e==="container"){const P=[12075304,2387316,1985395,12149805,3428674,10367522,10658970];for(let q=0;q<7;q++){const g=-15.78+q*6.16;for(let V=0;V<4;V++){const F=q===0?1:o()<.35?3:2;for(let R=0;R<F;R++){const O=s+1.28+R*2.59,Y=(V-1.5)*2.535,_=P[Math.floor(o()*P.length)];m(O,g,2.45,2.51,6.03,_,Y,n.Grid),(V===0||V===3)&&m(O+1.182,g,.095,.122,6.03,7364694,Y+(V===0?-1.22:1.22),n.Steel)}}}}else for(let P=0;P<3;P++){const q=P*9.94-7.24;m(s+.64,q,a-1.2,1.28,9.68,Ht),m(s+1.35,q,a-.87,.198,9.82,q0);for(const g of l0){const V=(F,R)=>p(g*F*(f-.46),s+2.3-F*.89,q+R*4.88);i.quad(V(0,-1),V(0,1),V(1,-1),V(1,1),P===1?4744796:3826283,n.Fabric);for(let F=-2;F<=2;F++)v(V(0,F*.44),V(1,F*.44),.062,q0)}}}else if(e==="tug"){x(0,f,q0,15833632,q0),m(s+1.26,.11,5.17,2.52,7.54,12601118),G(s+2.52,1.6,4.95,16223782),L(s,-3.83,1.82,N0,4.67),w(s+1.05,.62,5.23,3.02),M(s,-5.83);for(const C of l0){for(let P=-2;P<=2;P++)T(C*(f+.1),s-.23,P*2.21,.726,!0);m(s+.82,l*.85,.53,2.32,.55,q0,C*.827),m(s+.18,-l*.74,.42,.68,.42,q0,C*.92);for(let P=0;P<3;P++){const q=P*1.52-.47;m(s+1.92,q,.104,.62,1.1,q0,C*2.61),m(s+1.92,q,.114,.47,.96,Dt,C*2.62,n.Glass)}m(s+1.21,-2.72,.16,2.22,1.01,q1,C*2.64),T(C*2.743,s+1.49,-2.72,.39)}y(s,5.21,-8,-4.5,N0)}else if(b){x(0,f,3939099,N0,F0);for(let P=0;P<2;P++){const q=s+P*3.29,g=34.8-P*3.28,V=9.56-P*.97;k(q,-1.43,V,g,3.11,7677211,N0,.74);for(const F of l0)for(let R=-5;R<=5;R++){const O=F*V*.507;m(q+1.57,-1.43+R*g*.082,.195,3.13,.21,F0,O)}m(q+3.18,-1.43,V+.81,.154,g+.47,5843233);for(const F of l0)m(q+3.18,-1.43,.093,.125,g+.47,N0,F*(V*.5+.42),n.Glow);y(q,V+.55,-1.33-g*.39,-1.33+g*.39,q1,2.85)}const C=s+6.58;m(C+.24,-1.51,9.87,.43,32.8,6824215),k(C+.45,-6.73,7.55,15.69,2.55,F0,N0,.96),z(C+3.09,-6.73,10.11,17.25,2.52),k(C+.45,7.93,6.51,8.22,2.36,F0,N0,.68),z(C+2.84,7.93,9.09,10.07,1.84);for(const P of l0){for(const q of[-13.25,-6.48,.53,4.89,10.8])m(C+1.76,q,.224,2.74,.224,F0,P*(q<4?4.39:4.03));for(const q of l0){const g=F=>p(P*(4.79-F*2.06),s+1.02+2.1*F*F,q*(14.66+F*6.94)),V=F=>p(P*(4.73-F*2.25),s-.09+.22*F,q*(14.66+F*6.16));for(let F=0;F<6;F++){const R=F/6,O=(F+1)/6;i.quad(V(R),V(O),g(R),g(O),F%2?6760472:8598300,n.Paint),v(g(R),g(O),.101,N0,n.Glow),v(V(O),g(O),.057,q1)}}}y(C+.44,9.58,-16.02,13.4,F0,2.86),S(s+1,17.9,3.07),w(C+.16,-1.5,9.97,5.47);for(const P of l0)for(const q of l0)v(p(P*2.73,s+3.12,q*21.6),p(0,s+2.37,q*22.27),.106,N0,n.Glow)}else if(e==="panorama"){x(0,f,1256772,14388529,w0);for(let P=0;P<3;P++){const q=s+2.93*P,g=10.71-P*.82,V=41.33-P*5.11;k(q,-.47-P*1.62,g,V,2.77,w0,P===1?5092037:N0,.64-P*.07,1.69);for(const F of l0){const R=F*(g*.5+.24);v(p(R,q+.67,14-P*3),p(R,q+2.72,9.72-P*3),.19,w0),v(p(R,q+.67,-12),p(R,q+2.72,-16),.184,w0),m(q+.388,-.69-P*1.48,.082,.14,V-1.65,P===0?N0:7325672,R,n.Glow)}}const C=s+8.79;G(C,6.51,7.65,r1,!1),U(C,-8.23,8.13,14.2,3761017),S(C+2.72,5.82,3.38),y(C,9.14,-17.92,10.46,w0,2.61),w(s+3.12,3.44,11.49,6.21);for(const P of l0)for(const q of[-12.6,-3.92,9.56])T(P*5.65,s+1.01,q,.52)}else if(e==="sundeck"){x(0,f,F0,q1,F0),k(s,-.88,8.94,29.1,2.98,q1,F0,.86,1.04);const C=s+3.15;k(C,-1.55,7.42,19.37,2.49,F0,N0,.7,1.87),y(C,8.91,-14.6,12.5,F0),U(C+2.64,-4,6.82,12.22,11345953),G(C,10.82,5.82,F0),w(C+.17,-1,9.46,5.03);for(let P=0;P<6;P++)m(C+2.87,-8.75+P*1.8,4.88,.46,.55,11029032)}else if(e==="launch")x(0,f,1456726,15823154,w0),k(s,-.44,4.89,16.52,2.22,w0,F0,.1,2.83),S(s+2.43,1.71,1.85),m(s+2.5,-2.32,1.85,.32,1.89,15365662),y(s,5.05,-8.25,6.6,w0),w(s+.41,-2.41,4.96,2.98);else{const C=e==="heritage",P=e==="ferry",q=C?1529671:P?r1:10364955;x(0,f,C?1524537:P?1259623:he,C?11756840:w0,q);const g=C?14337690:w0,V=r*.747;k(s,-.63,a-1.18,V,2.47,g,q,C?.52:.32,P?1.15:.24);const F=s+2.64;if(P){G(F,7.74,5.24,q),U(F,-4.16,7.67,14.85,r1);for(let R=0;R<7;R++)for(const O of l0)m(F+.36,-9.79+R*1.79,2.5,.67,.55,r1,O*1.93)}else if(C){G(F,4.54,4.12,he),L(F,-2.8,1.36,q0,3.33),m(F+.48,-6.41,3.52,.93,4.14,9987133);for(const R of l0)for(let O=-2;O<=2;O++)T(R*(f+.07),s-.12,O*2.76,.428,!0)}else k(F,-.31,a-1.67,V*.64,2.39,he,15762725,.28),m(F+2.89,-3.22,3.16,.61,2.23,q1),S(F+2.6,3.3);y(F,a-.89,-V*.5,V*.43,q,1.87),w(s+.46,-1,a-1.14,4.07);for(const R of l0){for(const Y of[-V*.32,0,V*.32])T(R*(f-.46),F+.49,Y,.438);m(s+2.21,-.41,.122,.136,V-.55,q,R*(f-.56));const O=Y=>p(R*f*(.92-Y*.076),s+1.04+Y*.06,l*(.52+Y*.117));for(let Y=0;Y<3;Y++)v(O(Y),O(Y+1),.058,i1)}}if(e!=="tug"&&!h){M(s+.09,l*.808);for(const C of l0){m(s+.17,-l*.868,.186,.49,.56,q0,C*f*.62);for(const P of[-.42,-.21,.29,.43]){const q=C*(f*.943+.06);m(s*.451,P*l,.141,.173,.44,q0,q)}}}for(const C of l0)for(let P=0;P<(h?4:2);P++){const q=(g,V)=>{const F=(P===0?-.13:.04*P)+g*(h?.91:.62),R=l*(P===0?.8:-.72)-g*(P===0?r*.52:h?26:14),O=f*(P===0?.88:.61)+F*(P===0?1.68:8.3);return p(C*(O+V*(.05+.53*Math.sin(g*Math.PI))+.13*Math.sin(g*9)),.079+.009*P,R)};for(let g=0;g<7;g++)i.quad(q(g/7,0),q(g/7,1),q((g+1)/7,0),q((g+1)/7,1),9942704,n.Water)}return i}function _n(e){for(const u of Dn)e.vessel(Hn(u),u[1],u[2],u[3],Object.keys(Bo).indexOf(u[0]))}function $n(e,u,t){const r=(s,i,o=0)=>p(s,i+t,u+s*.22+o);for(let s=-8;s<29;s++){const i=s*22;for(const o of[-1,1])e.quad(r(i-11,o*1.5,-9),r(i+11,o*1.5,-9),r(i-11,o*1.5,9),r(i+11,o*1.5,9),10260608,n.Concrete),e.tube(r(i-11,.2,o*10.61),r(i+11,.2,o*10.61),.22,16744503,n.Trim,5),e.panel(r(i-11,-1.5,o*9),r(i+11,-1.5,o*9),3,12796713,n.Steel);for(const o of[-1,1])e.tube(r(i-11,.9,o*9),r(i+11,.9,o*9),1.59,12796713,n.Steel,6),e.tube(r(i,1),r(i,7),.16,A),e.tube(r(i,7),r(i+o*3,8),.17,A);s!==0&&s%4===0&&(i<60||i>400)&&e.box(r(i,-130),6,260,9,9670015,n.Concrete)}e.box(r(-24,-130),6,260,9,9670015,n.Concrete);for(const s of[68,370])e.box(r(s,-132),9,245,24,10852742,n.Concrete);const a=(s,i,o=0)=>{const l=s/42;return r(68+302*l,304*l*(1-l)-12+o*7,i*(11-10*l*(1-l)))};for(let s=0;s<42;s++)for(const i of[-1,1]){const o=a(s,i),l=a(s+1,i);e.tube(o,l,1.09,12796713,n.Paint,6),e.tube(o.clone().add(p(0,0,i*1.13)),l.clone().add(p(0,0,i*1.13)),.179,16737062,n.Trim,5),e.tube(a(s,i,1),a(s+1,i,1),1.53,12796713,n.Paint,6),e.tube(a(s,i,s%2),a(s+1,i,1-s%2),.65,12796713,n.Paint,5),s%2||e.tube(o,r(o.x,.98,i*9.2),.168,11249817,n.Steel,4),s%3===0&&e.tube(a(s,i,1),a(s+1,-i,1),.49,12796713,n.Steel,5)}}function Wn(e){const u=s0(831);for(const t of[0,1]){const c=(i,o,l)=>t?p(i,-233+o,1211-l):p(257-l,-233+o,i),r=(i,o,l,f,d,b,h,m=n.Concrete)=>e.box(c(i,o,l),t?f:b,d,t?b:f,h,m),a=t?-150:580,s=t?250:1211;for(let i=a;i<s;i+=16){r(i,1.8,12,16.03,6.3,24,9864563),r(i,5.01,13,16.03,.34,23.6,13748647),r(i,7,5,16.03,4.06,10,7959654),r(i,9.1,5,16.03,.36,10.7,13154714),r(i,11.5,2,16.03,4.8,4,6780240,n.Mountain);for(const l of[-7,0,7])r(i+l,1.62,24,.87,5.41,.76,5328455);const o=c(i,5.2,21);e.tube(o,c(i,11,21),.14,A,n.Steel,5),r(i,11,21,1.4,.4,.7,16761455,n.Glow);for(let l=0;l<3;l++){const f=i+l*5-5,d=10+u()*4;z1(e,c(f,5,16),d-3.4)}}}}function Un(e){const u=new O1,t=s0(27457);u.quad(p(-2e3,-233,-1200),p(2e3,-233,-1200),p(-2e3,-233,3e3),p(2e3,-233,3e3),4818576,n.Water);const c=(r,a,s,i,o)=>X0(u,r,a,s,i,o);for(let r=-3;r<93;r++){const a=r*12,s=B.elevation(a),i=B.xAt(a),o=a>=645&&a<=888?4:a>966?3.12:a>946?12:24;if(u.box(p(i,s-132,a),o*2,251,13,9012342,n.Concrete),a<1080){u.box(p(i-96,s-(V1(a)?125:a<110?115:109),a),170,220,14,7565924,n.Mountain);for(let l=0;l<4;l++)(r+l*3)%2||l<2&&V1(a)||c(i-(a<110?35:23)-l*28,s+l*4-4,a+t()*3,15+t()*8,12+t()*(36+l*9));!V1(a)&&a>=136&&a<935&&(a<665||a>882)&&r%2===0&&c(i+16,s-19,a,10+t()*4,a<606||a>900?29+t()*11:11+t()*6)}if(a>130&&a<934&&(a<665||a>900))for(let l=0;l<3;l++){const f=36+l*16,d=s-f*.74;if(u.box(p(f,d-129,a),17,255,13,9275512,n.Mountain),d>-236&&(l+r)%2===0){const b=10+t()*6,h=6+t()*22;if(l>0&&(Math.abs(a-164)<21||Math.abs(a-219)<20))continue;c(f,d,a,b,h)}}}u.box(p(653,-247,690),792,49,2240,8488057,n.Concrete),u.box(p(0,-245,1513),1200,45,604,9605761,n.Concrete),ot(u,[60,164,23,21,120,.25,"terrace"],101,-83),ot(u,[58,219,22,23,142,-.29,"twist"],102,-103),L3(u),H3(u),Zn(u),Ln(u),$n(u,633,-106),Y2(u),D2(u),X2(u),Wn(u),B2(u);for(const r of[110,615])N2(u,r);_n(u),On(u);for(const r of[32,134,451,733,981,1040])for(let a=0;a<8;a++){const s=p(B.xAt(r)+t()*3-1.5,B.elevation(r)+.21,r+3*t()),i=4671280+a;u.tube(s.clone().add(p(0,0,-.09)),s.clone().add(p(0,0,.15)),.067,i,n.Bird,6,.039,!0);for(const o of[-1,1]){const l=s.clone().add(p(o*.16,.087,.042)),f=s.clone().add(p(o*.376,.04,-.078));u.quad(s,s.clone().add(p(0,0,.124)),l,l.clone().add(p(0,.005,.117)),i,n.Bird),u.quad(l,l.clone().add(p(0,.005,.117)),f,f.clone().add(p(.014*o,.005,.028)),i,n.Bird)}}if(e)for(const r of u.blockers)e.push(r);return u.packed()}function Zn(e){const u=s0(8123);for(let t=0;t<3;t++)for(let c=0;c<7;c++){const r=c*15.2+2.1*t,a=10+u()*5,s=11+u()*3.34,i=25+t*19+u()*3.1,o=-5.8-.126*r-t*7.6-11*u(),l=[11705217,10261380,10913142,11774092][Math.floor(4*u())];e.box(p(i,o-74,r),a,148,s,l,n.Tower),e.box(p(i,o,r),a+.57,.48,s+.53,10065033,n.Concrete),e.box(p(i+1.38,o+1.59,r-1.6),a*.58,3.21,s*.62,10919557,n.Limewash),e.box(p(i+1.38,o+3.28,r-1.6),a*.635,.24,s*.676,6710103,n.Concrete),c%3===1&&e.tube(p(i,o,r+4),p(i,o+4.67,r+4),.057,j);for(let f=0;f<4;f++){const d=o-f*3.19-2.6,b=p(i-a/2-.59,d,r+.69);e.box(b,1.84,.27,s-.92,11969416,n.Limewash),e.box(b.clone().add(p(-.81,.56)),.175,1.06,s-.98,7432544,n.Concrete),f%2===0&&e.box(b.clone().add(p(-.47,1.73,1.54)),.7,.78,1.14,10721927,n.Steel)}}}const Yn=new Set([n.Train,n.Bird,n.Cabin,n.CabinSign,n.Cable,n.Leaves,n.Vine,n.Fabric,n.Banner,n.Ivy,n.Spray,n.Linen,n.Resident,n.Cotton,n.Tail,n.Quilt,n.Canvas,n.LeafTip]);function Xn({data:e,idx:u}){const t=[],c=new j1;for(let a=0;a<u.length;){const s=Math.min(a+1536,u.length),i=new Y1;let o=!0;for(let f=a;f<s;f++){const d=u[f]*12;if(i.expandByPoint(c.fromArray(e,d)),e[d+11]===n.Boat){const b=Math.abs(e[d+9]);i.min.z=Math.min(i.min.z,c.z-b),i.max.z=Math.max(i.max.z,c.z+b)}Yn.has(e[d+11])&&(o=!1)}i.expandByScalar(.25);const l=i.clone();l.min.y=-466-i.max.y,l.max.y=-466-i.min.y,t.push({start:a,end:s,fixed:o,box:i,mirror:l}),a=s}const r=[];return(a,s,i)=>{const o=a.groups;o.length=0;let l=-1,f=0;function d(){const b=o.length,h=r[b]??={start:0,count:0,materialIndex:0};h.start=l,h.count=f-l,o.push(h)}for(const b of t)b.fixed&&!s.intersectsBox(i?b.mirror:b.box)||((l<0||b.start-f>3*1024)&&(l>=0&&d(),l=b.start),f=b.end);l>=0&&d()}}const B0=32,Xe=-233;class Qn{columns=new Uint32Array(B0);bounds=new Float64Array(6);edges=new Float64Array(18);rays=new Float64Array(9);eye;forward=new Float64Array(3);valid=!1;start(u,t,c,r){if(this.eye=u,this.columns.fill(4294967295),this.valid=u.y>Xe+2&&c.x>0&&c.y>0&&c.x<5&&c.y<5,!this.valid)return;const a=this.rays,s=t.elements;for(let o=0;o<9;o+=3)this.forward[o/3]=s[o+2],a[o]=s[o]*c.x/16,a[o+1]=s[o+1]*c.y/16,a[o+2]=s[o+2]-16*(a[o]+a[o+1]);const i=(Xe-u.y)/(r*1.05)+.001;for(let o=0;o<B0;o++){const l=a[5]+a[3]*o+Math.min(0,a[3])-i;if(a[4]>0){const f=Math.ceil(-l/a[4]);f<B0&&(this.columns[o]=f<=0?0:(1<<f)-1)}else if(a[4]<0){const f=Math.floor(-l/a[4]);f>0&&(this.columns[o]=f>=B0?0:-1<<f)}else l>0&&(this.columns[o]=0)}}cover(u){if(!this.valid)return;const t=this.eye,c=this.bounds,r=this.forward;for(let a=0;a<u.length;a+=6)u[a+2]>t.z+125||u[a+5]<t.z-125||u[a]>t.x+125||u[a+3]<t.x-125||(c[0]=Math.max(-125,u[a]-t.x+.05),c[1]=Math.max(-125,Xe+2-t.y,u[a+1]-t.y+.05),c[2]=Math.max(-125,u[a+2]-t.z+.05),c[3]=Math.min(125,u[a+3]-t.x-.05),c[4]=Math.min(125,u[a+4]-t.y-.05),c[5]=Math.min(125,u[a+5]-t.z-.05),!(c[0]>=c[3]||c[1]>=c[4]||c[2]>=c[5])&&(Math.max(c[0],c[1],c[2],-c[3],-c[4],-c[5])<1||r[0]*(r[0]>0?c[3]:c[0])+r[1]*(r[1]>0?c[4]:c[1])+r[2]*(r[2]>0?c[5]:c[2])<=0||this.project()))}project(){const u=this.bounds,t=this.rays,c=this.edges;let r=0;for(let a=0;a<3;a++){const s=(a+1)%3,i=3*a,o=3*s;for(let l=0;l<2;l++)for(let f=0;f<2;f++){const d=u[a+3*l],b=u[s+3*f];if((l?d<0:d>0)==(f?b<0:b>0))continue;if(d===0||b===0)return;const h=(l?-1:1)*Math.abs(b),m=(f?-1:1)*Math.abs(d),v=h*t[i]+m*t[o],x=h*t[i+1]+m*t[o+1];c[r++]=v,c[r++]=x,c[r++]=h*t[i+2]+m*t[o+2]+Math.min(0,v)-5e-4*(Math.abs(h)+Math.abs(m))}}if(!(r!==12&&r!==18))for(let a=0;a<B0;a++){if(!this.columns[a])continue;let s=0,i=B0;for(let f=0;f<r;f+=3){const d=c[f]*a+c[f+2],b=c[f+1];if(b>0)s=Math.max(s,-d/b);else if(b<0)i=Math.min(i,-d/b);else if(d<0){i=0;break}if(i-s<1)break}const o=Math.ceil(s),l=Math.floor(i);o<l&&(this.columns[a]&=~(-1<<o&4294967295>>>B0-l))}}scissor(u,t,c){let r=B0,a=0,s=0;for(let h=0;h<B0;h++)this.columns[h]&&(r=Math.min(r,h),a=h+1,s|=this.columns[h]);if(!s)return!1;const i=31-Math.clz32(s&-s),o=32-Math.clz32(s),l=Math.ceil(.034*t)+2,f=Math.ceil(.077*c)+2,d=Math.max(0,Math.floor(r*t/B0)-l),b=Math.max(0,Math.floor(i*c/B0)-f);return u.set(d,b,Math.min(t,Math.ceil(a*t/B0)+l)-d,Math.min(c,Math.ceil(o*c/B0)+f)-b),!0}}const Jn={granite:"granite_tile_04",asphalt:"worn_asphalt",cement:"brushed_concrete_04",paint:"blue_plaster_weathered"};async function o4(e,u,t,c,r){const a=Math.min(12,r.capabilities.getMaxAnisotropy()),s=Object.entries(Jn).flatMap(([E,X])=>["diff","nor_gl","arm"].map((r0,i0)=>[E+["","N","R"][i0],X+"_"+r0])),[i,o,l,f,d,b,h,m,v,x,k,y]=await Promise.all([fetch("./jiang-street.bin").then(E=>{if(!E.ok)throw Error("无法读取山城街景模型");return E.arrayBuffer()}),c.loadAsync("./jiang-leaf.png"),c.loadAsync("./jiang-noise.png"),c.loadAsync("./jiang-atlas.png"),fetch("./rock_face_02.bin").then(E=>E.arrayBuffer()),Promise.all(Lo.map(E=>c.loadAsync("./"+E))),c.loadAsync("./terrace-wear.png"),c.loadAsync("./terrace-rooms.png"),Promise.all(b2.map(E=>c.loadAsync("./"+E))),fetch("./port-life.bin").then(E=>E.arrayBuffer()),fetch("./port-life.json").then(E=>E.json()),fetch("./port-light.bin").then(E=>E.arrayBuffer()).then(E=>new Uint8Array(E)),Gn()]),S=p2(),w=h2(),M=Eo(i,d);if(y.length!==f2)throw Error("山城环境光数据不完整");const T=Io(x);for(const{name:E,range:X,bounds:r0,castShadow:i0,materials:Q,skin:e0}of k){const t0=T.get(E);if(!t0)throw Error("缺少街景模型 "+E);t0.boundingBox=new Y1(new j1().fromArray(r0),new j1().fromArray(r0,3)).expandByVector(new j1(.185,.096,X+.35)),t0.boundingSphere=t0.boundingBox.getBoundingSphere(new Tt),t0.userData={castShadow:i0,materials:Q,skin:e0},M.set(E,t0)}l.wrapS=l.wrapT=et,l.flipY=!1,t.filmNoise.value=l;let G=0;const L={value:new Float32Array(Ho*8)},U={value:new Int32Array(2*Do)},z={};let C=0;async function P(E){const X=++C,i0=(await Promise.allSettled(s.map(async([e0,t0])=>{const m0=await c.loadAsync("./"+t0+"_"+E+".jpg");return m0.wrapS=m0.wrapT=et,m0.anisotropy=a,{t:m0,key:e0}}))).flatMap(e0=>e0.status==="fulfilled"?[e0.value]:[]);if(X!==C||i0.length!==s.length){if(i0.forEach(e0=>e0.t.dispose()),X===C&&E==="1k"&&!z.granite)throw Error("城市材质加载失败");return}const Q=x2(["cementR","graniteR","asphaltR","paintR"].map(e0=>i0.find(t0=>t0.key===e0).t).concat(o,f,b,["paint","paintN"].map(e0=>i0.find(t0=>t0.key===e0).t),h,m,S,...v,w));Q.anisotropy=a,z.surfaces?.value.dispose(),(z.surfaces??={value:Q}).value=Q;for(const{key:e0,t:t0}of i0)if(!e0.endsWith("R")){if(e0==="paint"||e0==="paintN"){t0.dispose();continue}z[e0]?.value.dispose(),(z[e0]??={value:t0}).value=t0}}await P("1k");const q=Bn(),g={value:0},V=new Float32Array(1280*4);for(let E=0;E<1280;E++){const X=E-60;V.set([B.xAt(X),B.elevation(X),B.half(X),Vo(X)],E*4)}const F=new Float32Array(800),R=new b1({uniforms:{...t,...z,lamps:L,lampRanges:U,signs:{value:q},rideZ:g,streetField:{value:F}},...Gt(Xo),side:h1}),O=E=>_o(E.data,E.idx),Y=[],_=new Qn,W=new o2,K=new n2,N=Un(Y),I=Xn(N);function H(E){const X=new Set;for(const r0 of E){const i0=r0.getAttribute("kind");for(let Q=0;Q<i0.count;Q++)X.add(i0.getX(Q))}return(X.has(n.Passenger)||X.has(n.Stroller))&&X.add(n.Resident),new b1({uniforms:R.uniforms,side:h1,...Gt(X)})}const J=O(N),D=H([J]),$=new c1(J,[D]);$.frustumCulled=!1,$.renderOrder=5e3,e.add($);const a0=Math.min(r.capabilities.maxTextureSize,4096),d0=new ut(a0,a0,{format:s2,depthTexture:new a2(a0,a0,i2)}),S0=new b1({vertexShader:k2,fragmentShader:"void main(){gl_FragColor=vec4(1.);}",side:h1,colorWrite:!1}),P0=new c1($.geometry,S0);P0.frustumCulled=!1;const o1=new Ke;o1.add(P0);const _1=r.getRenderTarget();r.setRenderTarget(d0),r.clear(),r.render(o1,new dt),r.setRenderTarget(_1),S0.dispose(),R.uniforms.districtDepth={value:d0.depthTexture};const n1=S2(r,$.geometry,D),ge=[0,1,2].map(E=>O(Oo(E))),re=H([...ge,...M.values()]),Be=new b1({uniforms:R.uniforms,side:h1,vertexShader:eo,fragmentShader:to}),Le=[R,D,re,Be],yo=E=>E.id,yt=E=>yo(E===re||E===D||E===Be?R:E);r.setOpaqueSort((E,X)=>E.groupOrder-X.groupOrder||E.renderOrder-X.renderOrder||yt(E.material)-yt(X.material)||E.z-X.z||E.id-X.id);function St(E){for(const X of[...Le,n1.reflected])X.defines.CITY_DUSK=E?"1.0":"0.0",X.needsUpdate=!0}St(!!t.dusk.value);const Ee=new Worker(new URL(""+new URL("city.worker-DH-P8F4d.js",import.meta.url).href,import.meta.url),{type:"module"}),Ie=new Set;let ce=jt(0,0,110);const S1=new Kt;S1.renderOrder=-1,e.add(S1);const Ve=new b1({uniforms:t,vertexShader:_t+Jt+"void main(){gl_Position=cityClip(position);}",fragmentShader:"void main(){gl_FragColor=vec4(0.);}",side:h1,colorWrite:!1}),Oe=new Rt;Oe.setAttribute("position",new At(Qt(N,24),3));const De=new c1(Oe,Ve);De.frustumCulled=!1,De.renderOrder=$.renderOrder-1,$.add(De);function Mt(E,X){const r0=new Kt;r0.userData.sight=X.sight,r0.userData.walls=X.walls,X.meshes.forEach((Q,e0)=>{d2(E,Q,y);const t0=new c1(O(Q),X.local[e0]?R:Be);t0.userData.blockers=X.blockers[e0];const[m0,a1]=X.bounds[e0],$0=new Y1(new j1().fromArray(m0),new j1().fromArray(a1));if(t0.geometry.boundingBox=$0,t0.geometry.boundingSphere=$0.getBoundingSphere(new Tt),r0.add(t0),!X.depth[e0].length)return;const G0=new Rt;G0.setAttribute("position",new At(X.depth[e0],3)),G0.boundingSphere=t0.geometry.boundingSphere;const g0=new c1(G0,Ve);g0.frustumCulled=!1,g0.visible=!1,S1.add(g0),t0.userData.occluder=g0,t0.geometry.addEventListener("dispose",()=>{g0.removeFromParent(),G0.dispose()})}),X.windows.forEach((Q,e0)=>{if(!Q.length)return;const t0=new fe(ge[e0],re,Q.length/16);t0.userData.pool=Q,t0.instanceMatrix.setUsage(r2),t0.instanceMatrix.array.set(Q),r0.add(t0)}),r0.userData.lights=X.lights;const i0=new Map;for(const{model:Q,matrix:e0}of[...X.fixtures,...X.cast])i0.has(Q)||i0.set(Q,[]),i0.get(Q).push(...e0);for(const[Q,e0]of i0){const t0=new fe(M.get(Q),re,e0.length/16);t0.instanceMatrix.array.set(e0),t0.userData.fixture=!0,t0.castShadow=t0.geometry.userData.castShadow??!0,r0.add(t0)}r0.children.forEach(Q=>Q.frustumCulled=!1),u.set(E,r0),r0.visible=!1,e.add(r0)}Ee.onmessage=({data:{index:E,data:X}})=>{Ie.delete(E),ce.keeps(E)&&!u.has(E)&&Mt(E,X)};function So(E,X,r0,i0,Q){S1.visible=!1,$.visible=!1,F.set(V.subarray(Math.floor(E)*4,(Math.floor(E)+200)*4)),g.value=E;const e0=[74,98,118,132][i0];ce=jt(E,r0,e0);const{low:t0,high:m0,rear:a1,front:$0}=ce,G0=[];let g0=!1;for(const[b0,J0]of u)ce.keeps(b0)?J0.visible=!1:(Q.active&&Q.uses(J0)&&(Q.cancel(),g0=!0),Uo(J0),u.delete(b0));for(let b0=t0;b0<=m0;b0++){const J0=b0*Yo-E;if(J0>e0||J0<(X?-54:-30))continue;u.has(b0)||Mt(b0,Tn(b0));const le=u.get(b0);le.visible=!0,J0>=-38&&J0<=65&&G0.push(...le.userData.lights),le.renderOrder=1+Math.abs(J0),le.children.forEach((u1,Pt)=>{u1.visible=Pt===0||J0<(Pt===1?[22,38,56,76][i0]:e0-15),u1 instanceof fe&&u1.visible&&!u1.userData.fixture&&(u1.count=u1.userData.pool.length/16,u1.instanceMatrix.array.set(u1.userData.pool))})}G=Zo(L.value,G0,E);const kt=b0=>{!Ie.has(b0)&&!u.has(b0)&&(Ie.add(b0),Ee.postMessage(b0))};for(let b0=t0;b0<=m0;b0++)kt(b0);for(let b0=a1;b0<=$0;b0++)kt(b0);return g0}const He=new Y1,M1=[];function Mo(E,X,r0,i0){const Q=i0-E.z;if(Math.abs(Q)<4)return!1;for(let e0=0;e0<M1.length;e0+=4){const t0=M1[e0]-E.z;if(t0*Q<=0||Math.abs(t0)>=Math.abs(Q)-1.45)continue;const m0=t0/Q,a1=m0*(1.36+1.45*Math.abs((X-E.x)/Q))/(1-1.45/Math.abs(Q));if(Math.abs(E.x+(X-E.x)*m0-M1[e0+1])+a1>=3.96)continue;const $0=m0*(1.8+1.45*Math.abs((r0-E.y)/Q))/(1-1.45/Math.abs(Q)),G0=E.y+(r0-E.y)*m0;if(G0-$0>M1[e0+2]&&G0+$0<M1[e0+3])return!0}return!1}function ko(E){M1.length=0;for(const i0 of u.values())i0.visible&&M1.push(...i0.userData.walls);const X=t.eye.value;_.start(X,t.basis.value,t.lens.value,t.farZ.value),Wo(U.value,L.value,G,Math.fround(X.z)),$.visible=!0,S1.visible=!0;for(const i0 of S1.children)i0.visible=!1;let r0=0;for(const i0 of u.values())if(i0.visible){for(const Q of i0.children)if(Q instanceof c1&&Q.visible)if(Q instanceof fe){if(Q.boundingBox||Q.computeBoundingBox(),Q.visible=E.intersectsBox(Q.boundingBox),!Q.visible)continue;if(Q.userData.fixture){r0+=Q.count;continue}const e0=Q.userData.pool;let t0=0;for(let m0=0;m0<e0.length;m0+=16){const a1=e0[m0+12],$0=e0[m0+13],G0=e0[m0+14];if(He.min.set(a1-1.36,$0-1.8,G0-1.45),He.max.set(a1+1.36,$0+1.8,G0+1.45),!(!E.intersectsBox(He)||Mo(X,a1,$0,G0))){if(t0*16!==m0)for(let g0=0;g0<16;g0++)Q.instanceMatrix.array[t0*16+g0]=e0[m0+g0];t0++}}Q.count=t0,Q.visible=t0>0,Q.instanceMatrix.needsUpdate=!0,r0+=t0}else{Q.geometry.boundingBox||Q.geometry.computeBoundingBox(),Q.visible=E.intersectsBox(Q.geometry.boundingBox),Q.visible&&_.cover(Q.userData.blockers);const e0=Q.userData.occluder;Q.visible&&e0&&(e0.visible=!0,e0.renderOrder=i0.renderOrder)}}return r0}function Po(E){for(const X of Le)E?X.defines.REAL=1:delete X.defines.REAL,X.needsUpdate=!0;return P(E?"2k":"1k")}function qo(){r.setOpaqueSort(null),C++,Ee.terminate(),n1.dispose(),S1.removeFromParent(),Oe.dispose(),Ve.dispose(),d0.dispose(),$.geometry.dispose(),$.removeFromParent(),ge.forEach(E=>E.dispose()),M.forEach(E=>E.dispose()),o.dispose(),f.dispose(),l.dispose(),q.dispose(),h.dispose(),m.dispose(),S.dispose(),w.dispose(),v.forEach(E=>E.dispose()),Object.values(z).forEach(E=>E.value.dispose()),Le.forEach(E=>E.dispose())}function Co(E){_.cover(Y);const{water:X}=n1,r0=_.scissor(X.scissor,X.width,X.height);if(r0){const{x:i0,y:Q,z:e0,w:t0}=X.scissor;K.set(1-2*(i0-1)/X.width,2*(i0+e0+1)/X.width-1,1-2*(Q-1)/X.height,2*(Q+t0+1)/X.height-1),$o(W,t.eye.value,t.basis.value,t.lens.value,t.farZ.value,K),I($.geometry,W,!0),n1.draw()}return I($.geometry,E,!1),r0?X.scissor.z*X.scissor.w:0}return{populate:So,select:ko,detail:Po,dispose:qo,reflect:Co,lighting:St}}export{o4 as makeCityScene};
