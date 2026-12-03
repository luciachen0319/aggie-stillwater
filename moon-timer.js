'use strict';
function createMoonTimer({session,getMinutes,setMinutes}) {
const screenVertex = `
precision highp float;
attribute vec2 position;
attribute vec2 uv;
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position, 0.0, 1.0);
}
`;

const compositeFragment = `
precision highp float;

varying vec2 vUv;

uniform sampler2D uTexture;
uniform sampler2D uDisplacement;
uniform vec2 uResolution;
uniform vec2 uTextureSize;
uniform vec2 uTexel;
uniform vec3 uTint;
uniform vec3 uHighlight;
uniform float uStrength;
uniform float uSwirl;
uniform float uDispersion;
uniform float uGlint;
uniform float uTintAmount;
uniform float uGrayscale;

const float TAU = 6.283185307179586;

vec2 coverUV(vec2 uv) {
  vec2 safe = max(uTextureSize, vec2(1.0));
  vec2 s = uResolution / safe;
  vec2 scaledSize = safe * max(s.x, s.y);
  vec2 offset = (uResolution - scaledSize) * 0.5;
  return (uv * uResolution - offset) / scaledSize;
}

void main() {
  float amount = texture2D(uDisplacement, vUv).r;
  vec2 base = coverUV(vUv);

  float theta = amount * uSwirl * TAU;
  vec2 dir = vec2(sin(theta), cos(theta));
  vec2 push = dir * amount * uStrength;

  vec3 color;
  if (uDispersion > 0.001) {
    float split = uDispersion * 0.25;
    color.r = texture2D(uTexture, base + push * (1.0 + split)).r;
    color.g = texture2D(uTexture, base + push).g;
    color.b = texture2D(uTexture, base + push * (1.0 - split)).b;
  } else {
    color = texture2D(uTexture, base + push).rgb;
  }

  if (uGrayscale > 0.001) {
    color = mix(color, vec3(dot(color, vec3(0.2126, 0.7152, 0.0722))), uGrayscale);
  }

  if (uTintAmount > 0.001) {
    color = mix(color, color * uTint * 1.9, clamp(amount * 1.6, 0.0, 1.0) * uTintAmount);
  }

  if (uGlint > 0.001) {
    float ex = texture2D(uDisplacement, vUv + vec2(uTexel.x, 0.0)).r - texture2D(uDisplacement, vUv - vec2(uTexel.x, 0.0)).r;
    float ey = texture2D(uDisplacement, vUv + vec2(0.0, uTexel.y)).r - texture2D(uDisplacement, vUv - vec2(0.0, uTexel.y)).r;
    vec3 normal = normalize(vec3(-ex * 26.0, -ey * 26.0, 1.0));
    vec3 light = normalize(vec3(-0.35, 0.55, 1.0));
    float raw = pow(max(dot(normal, light), 0.0), 22.0);
    float flatSpec = pow(max(light.z, 0.0), 22.0);
    color += uHighlight * clamp((raw - flatSpec) / max(1.0 - flatSpec, 0.0001), 0.0, 1.0) * uGlint;
  }

  gl_FragColor = vec4(color, 1.0);
}
`;


const W=800,H=660,mx=445,my=279,radius=136;
const $=id=>document.getElementById(id);
const surface=$('water'),canvas=$('lake');
function layer(w=W,h=H){const c=document.createElement('canvas');c.width=w;c.height=h;return c}
// Keep the print coordinates fixed while rasterising ink and fine outlines at higher density.
const paperScale=2,outlineScale=3,maxRasterWidth=2560;
function printLayer(w,h,density){
 const plate=layer(w*density,h*density);
 plate.getContext('2d').scale(density,density);
 return plate;
}
let seed=8701;
function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
function curve(g,x,y,span,bend,weight,color){
  g.fillStyle=color;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+span*.47,y+bend,x+span,y-.4*bend);
  g.quadraticCurveTo(x+span*.52,y+bend+weight,x,y);g.fill();
}
const pond=printLayer(W,H,paperScale),reeds=printLayer(W,H,outlineScale);
const grain=printLayer(W,H,paperScale),moon=printLayer(320,320,outlineScale),aura=layer(178,178);
const g=pond.getContext('2d'),rg=reeds.getContext('2d');
const wash=g.createLinearGradient(0,0,135,H);
for(const [pos,c] of [[0,'#172b45'],[.24,'#274858'],[.52,'#3e6264'],[.78,'#31585c'],[1,'#193947']])wash.addColorStop(pos,c);
g.fillStyle=wash;g.fillRect(0,0,W,H);
// Long ridges across the upper edge are reflections of the far bank.
function reflectedBank(y,swell,ink){
 g.beginPath();g.moveTo(-30,-5);g.lineTo(W+30,-5);
 for(let x=W+30;x>=-30;x-=3){const k=x/W;const edge=y+Math.cos(k*4.2)*swell+Math.sin(k*24)*4+Math.sin(k*57)*2;g.lineTo(x,edge+rand()*2)}
 g.closePath();g.fillStyle=ink;g.fill();
}
reflectedBank(37,30,'#274457');reflectedBank(24,29,'#1e354b');reflectedBank(9,23,'#172e44');
for(let n=0;n<780;n++){
 const x=rand()*W-20,y=rand()*H,b=rand(),wide=(rand()**2*104+5)*(.55+y/H*.8);
 const light=b>.57;
 curve(g,x,y,wide,(rand()-.42)*3,rand()*1.7+.45,light?'rgba(170,203,182,'+(.05+.19*rand())+')':'rgba(12,31,48,'+(.08+.22*rand())+')');
}
// Two loose banks of reeds, cut as tapered ink silhouettes with open water between.
function reed(x,y,h,lean,ink,width,heads){
 const tx=x+lean,ty=y-h;
 rg.beginPath();rg.moveTo(x-width*.6,y);rg.quadraticCurveTo(x+lean*.2,y-h*.58,tx,ty);rg.quadraticCurveTo(x+lean*.25+1,y-h*.56,x+width*.6,y);rg.fillStyle=ink;rg.fill();
 for(let i=0;i<3;i++){
  const u=.22+.52*rand(), bx=x+lean*u*u,by=y-h*u,sign=rand()>.5?1:-1;
  const dx=sign*(22+rand()*52),dy=-(22+rand()*82),fat=1.4+rand()*3;
  rg.beginPath();rg.moveTo(bx,by);rg.quadraticCurveTo(bx+dx*.28+fat,by+dy*.72,bx+dx,by+dy);rg.quadraticCurveTo(bx+dx*.43,by+dy*.65,bx,by);rg.fill();
 }
 if(heads){
  for(let j=0;j<16;j++){const q=j/15,l=(1-q)*11+2,xx=tx+lean*.095*q,yy=ty-q*28;
   curve(rg,xx,yy,(j%2?1:-1)*l,-2.5,2.8,ink);}
 }
}
for(const [count,far] of [[13,true],[19,false]])for(let i=0;i<count;i++){
 const x=-38+rand()**1.4*260,h=(far?66:82)+rand()*(far?155:207);
 reed(x,H+8+rand()*38,h,(x-110)*.6-12+rand()*68,far?'#285057':(rand()>.58?'#1b3740':'#172e38'),2.4+rand()*3,rand()>.62 && (far || (i!==2 && i!==15)));
}
for(let i=0;i<8;i++)reed(736+rand()*108,H+30,85+rand()*150,-15-rand()*86,'#203f48',2+2*rand(),rand()>.7);
// A narrow blue-grey edge separates the foreground ink from the dark sitting view.
const sittingReeds=printLayer(W,H,outlineScale),edgeInk=sittingReeds.getContext('2d');
edgeInk.drawImage(reeds,1.25,-.65,W,H);
edgeInk.globalCompositeOperation='source-in';
edgeInk.fillStyle='#507478';edgeInk.fillRect(0,0,W,H);
edgeInk.globalCompositeOperation='source-over';edgeInk.drawImage(reeds,0,0,W,H);
// A fixed print impression sits above the water, so its fibres never swim with the waves.
const gg=grain.getContext('2d'),noise=gg.createImageData(W,H);
for(let i=0;i<noise.data.length;i+=4){const v=rand(),c=v>.49?235:22;noise.data[i]=c;noise.data[i+1]=c;noise.data[i+2]=c-5;noise.data[i+3]=Math.floor(3+rand()*16)}
const baseGrain=layer();
baseGrain.getContext('2d').putImageData(noise,0,0);
gg.drawImage(baseGrain,0,0,W,H);
for(let i=0;i<1450;i++)curve(gg,rand()*W,rand()*H,rand()*2.6+.6,rand()-.5,.5+rand(), 'rgba(219,209,166,.19)');
const moonInk=printLayer(320,320,outlineScale),mg=moonInk.getContext('2d');
mg.fillStyle='#f4dc9a';mg.fillRect(0,0,320,320);
for(let i=0;i<5600;i++){mg.fillStyle=rand()>.53?'rgba(255,240,180,.32)':'rgba(172,133,78,.19)';mg.fillRect(rand()*320,rand()*320,rand()*1.8+.6,1)}
for(let i=0;i<95;i++)curve(mg,rand()*310,rand()*320,4+rand()*29,rand()*1.5,1.2,'rgba(182,151,91,.22)');
const mg2=moon.getContext('2d'),ag=aura.getContext('2d');
const starCuts=Array.from({length:67},()=>({x:31+rand()*220,y:33+rand()*251,w:7+rand()**2*55}));
const phaseLight=layer(moon.width,moon.height), phaseCtx=phaseLight.getContext('2d');
const inkPixels=mg.getImageData(0,0,moon.width,moon.height);
// Print the pigment into the moving water and moon, and the fibres into the fixed paper.
function inkWoodblock() {
 let state=21763;
 const random=()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296);
 const lattice=Float32Array.from({length:128*128},random);
 function field(x,y) {
  let ix=Math.floor(x),iy=Math.floor(y),u=x-ix,v=y-iy;
  u=u*u*(3-2*u);v=v*v*(3-2*v);
  const at=(a,b)=>lattice[((b&127)<<7)+(a&127)];
  const top=at(ix,iy)*(1-u)+at(ix+1,iy)*u,lower=at(ix,iy+1)*(1-u)+at(ix+1,iy+1)*u;
  return top+(lower-top)*v;
 }
 const waterInk=g.getImageData(0,0,pond.width,pond.height);
 for(let row=0;row<pond.height;row++)for(let col=0;col<pond.width;col++){
  const x=col/paperScale,y=row/paperScale,i=(row*pond.width+col)*4;
  const wash=field(x/170,y/85);
  const tide=y*.15+5*field(x/142,y/97)+2*field(x/59,y/47);
  const bands=Math.sin(tide);
  const slip=Math.max(0,1-Math.abs(bands)*3.4)*Math.max(0,field(x/88+24,y/25)-.29);
  const pool=field(x/91+15,y/36);
  const pressure=(wash-.5)*28+(pool-.5)*15+(field(x/19,y/4)-.5)*8;
  const blue=.50*(1-wash);
  waterInk.data[i]+=pressure-9+slip*38-blue*24;
  waterInk.data[i+1]+=pressure-3+slip*43;
  waterInk.data[i+2]+=pressure+5+slip*40+blue*32;
 }
 g.putImageData(waterInk,0,0);
 // A group of short brush ends follows a single crest, with gaps of bare water.
 for(let n=0;n<135;n++){
  const x=random()*(W+70)-55,y=44+random()*(H-42),length=14+random()**2*102,bend=(random()-.4)*5;
  const alpha=.1+.16*random(),ink=random()<.64?'171,202,181':'15,37,63';
  for(let j=0,count=2+Math.floor(random()*4);j<count;j++){
   const offset=random()*.6;
   curve(g,x+offset*length,y+j*1.55,length*(1-offset)*(.4+random()*.6),bend,.55+random(), 'rgba('+ink+','+alpha+')');
  }
 }
 const paper=printLayer(W,H,paperScale),pc=paper.getContext('2d'),p=pc.createImageData(paper.width,paper.height);
 for(let row=0;row<paper.height;row++)for(let col=0;col<paper.width;col++){
  const x=col/paperScale,y=row/paperScale,i=(row*paper.width+col)*4;
  const tooth=(field(x/2.4,y/2.1)-.5)*.64+(field(x/5,y/2)-.5)*.26+(random()-.5)*.5;
  const light=tooth>0;
  p.data[i]=light?223:34;p.data[i+1]=light?210:44;p.data[i+2]=light?173:64;
  p.data[i+3]=Math.min(80,Math.abs(tooth)*111);
 }
 pc.putImageData(p,0,0);
 for(let j=0;j<2350;j++){
  const x=random()*W,y=random()*H,l=1.4+random()**2*6,angle=random()*Math.PI;
  pc.save();pc.translate(x,y);pc.rotate(angle);curve(pc,0,0,l,.45,.5+random()*.5,'rgba(221,208,175,.21)');pc.restore();
 }
 gg.drawImage(paper,0,0,W,H);
 for(let row=0;row<moon.height;row++)for(let col=0;col<moon.width;col++){
  const x=col/outlineScale,y=row/outlineScale,i=(row*moon.width+col)*4;
  const density=(field(x/19,y/12)-.5)*11+(field(x/3,y/1.8)-.5)*17;
  inkPixels.data[i]+=density;inkPixels.data[i+1]+=density;inkPixels.data[i+2]+=density*.6;
 }
}
inkWoodblock();
function easeEdge(distance,width){
 const u=Math.min(1,Math.max(0,.5+distance/width));
 return u*u*(3-2*u);
}
// Feather the light's coverage along the phase outline, keeping every printed ink sample intact.
function paintPhase(f){
 const out=phaseCtx.createImageData(moon.width,moon.height), tint=2*f-1;
 for(let row=17*outlineScale;row<303*outlineScale;row++){
  const y=(row+.5)/outlineScale-160, chord=Math.sqrt(Math.max(1,radius*radius-y*y));
  const normal=chord/Math.hypot(chord,tint*y);
  for(let col=17*outlineScale;col<303*outlineScale;col++){
   const x=(col+.5)/outlineScale-160,i=(row*moon.width+col)*4;
   const rim=radius-Math.hypot(x,y);
   const edge=(tint*chord-x)*normal;
   const light=easeEdge(rim,9)*easeEdge(edge,11)*Math.min(1,f*60);
   if(!light)continue;
   out.data[i]=inkPixels.data[i];out.data[i+1]=inkPixels.data[i+1];
   out.data[i+2]=inkPixels.data[i+2];out.data[i+3]=255*light;
  }
 }
 phaseCtx.putImageData(out,0,0);
}
let lastPhase=-1;
function makeMoon(f){
 // For any horizontal chord the illuminated fraction is f, so area is linear in minutes.
 const k=Math.round(f*480);
 if(k===lastPhase)return;lastPhase=k;f=k/480;
 mg2.clearRect(0,0,320,320);mg2.save();mg2.beginPath();mg2.arc(160,160,radius,0,Math.PI*2);mg2.clip();
 const shadow=mg2.createLinearGradient(0,24,42,304);
 shadow.addColorStop(0,'#233e4d');shadow.addColorStop(.58,'#2e5058');shadow.addColorStop(1,'#385a5e');
 mg2.fillStyle=shadow;mg2.fillRect(0,0,320,320);
 // Let pond ink show through the outer edge of the disc.
 const rim=mg2.createRadialGradient(160,160,radius-8,160,160,radius);
 rim.addColorStop(0,'rgba(0,0,0,1)');rim.addColorStop(1,'rgba(0,0,0,0)');
 mg2.globalCompositeOperation='destination-in';mg2.fillStyle=rim;mg2.fillRect(0,0,320,320);
 mg2.restore();mg2.save();
 if(f>0){paintPhase(f);mg2.drawImage(phaseLight,0,0,320,320)}
 // Thin breaks of open water interrupt the reflection like unprinted paper.
 mg2.globalCompositeOperation='destination-out';
 for(const c of starCuts)curve(mg2,c.x,c.y,c.w,1.3,2.5,'rgba(0,0,0,.55)');
 mg2.restore();
 // Spread light from the lit mask. This separable blur also works without Canvas filter support.
 const side=aura.width,center=side/2,rad=radius/3.5;
 let v=new Float32Array(side*side),tmp=new Float32Array(v.length);
 if(f>0)for(let y=0;y<side;y++){const dy=y-center,l=Math.sqrt(Math.max(0,rad*rad-dy*dy));if(Math.abs(dy)>=rad)continue;
  for(let x=Math.ceil(center-l);x<center+(2*f-1)*l;x++)v[y*side+x]=1}
 function blur(horizontal,reach){
  const step=horizontal?1:side, advance=horizontal?side:1;
  for(let i=0;i<side;i++){const base=i*advance;let sum=0;for(let j=0;j<=reach;j++)sum+=v[base+j*step];
   for(let j=0;j<side;j++){tmp[base+j*step]=sum/(2*reach+1);
    if(j+reach+1<side)sum+=v[base+(j+reach+1)*step];if(j>=reach)sum-=v[base+(j-reach)*step];}}
  [v,tmp]=[tmp,v];
 }
 if(f>0){for(const spread of [7,10,12]){blur(true,spread);blur(false,spread)}}
 const data=ag.createImageData(side,side);for(let i=0;i<v.length;i++){data.data[4*i]=252;data.data[4*i+1]=211;data.data[4*i+2]=131;data.data[4*i+3]=Math.round(225*v[i]*(.48+.52*f))}
 ag.putImageData(data,0,0);
}
// Broken horizontal reflections repeat the moon ink along wave crests below it.
const glints=Array.from({length:41},(_,i)=>{
 const depth=(i+rand())/41;
 return {depth,x:(rand()-.5)*(58+116*depth),len:6+(1-depth)*36*rand()+9*rand(),phase:rand()*6};
});
const calmLines=Array.from({length:54},()=>({x:rand()*W,y:45+rand()*(H-70),w:15+rand()*87,phase:rand()*6}));
let ripples=[],lastWake=null;
function point(e){const b=surface.getBoundingClientRect();return {x:(e.clientX-b.left)*W/b.width,y:(e.clientY-b.top)*H/b.height}}
function addRipple(pos,force=1){ripples.push({...pos,t:performance.now(),force});if(ripples.length>20)ripples.shift();lastWake={...pos,t:performance.now()}}
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
// Loose leaves cross the near shore in one gust, each turning at its own pace.
const looseLeaves=[
 {x:92,y:408,speed:237,size:22,phase:.5,ink:'#969558'},
 {x:-17,y:350,speed:269,size:16,phase:2.3,ink:'#c1a768'},
 {x:-152,y:433,speed:221,size:25,phase:3.2,ink:'#89865a'},
 {x:-295,y:250,speed:252,size:14,phase:4.7,ink:'#b9a574'},
 {x:-422,y:405,speed:228,size:20,phase:5.5,ink:'#869165'}
];
function drawWindLeaves(ctx,age){
 for(const leaf of looseLeaves){
  const t=age,turn=t*4.4+leaf.phase;
  const x=leaf.x-140+leaf.speed*t+12*Math.sin(turn),y=leaf.y-31*t+18*Math.sin(t*2.7+leaf.phase)+2.6*t*t;
  if(x < -35 || x > W+35)continue;
  ctx.save();ctx.translate(x,y);ctx.rotate(-.38+.65*Math.sin(turn));
  ctx.scale(leaf.size,leaf.size*(.18+.82*Math.abs(Math.cos(turn*.76))));
  ctx.fillStyle=leaf.ink;ctx.beginPath();ctx.moveTo(-.62,.11);
  ctx.quadraticCurveTo(-.13,-.43,.67,-.09);ctx.quadraticCurveTo(.16,.31,-.62,.11);ctx.fill();
  ctx.fillStyle='#46594d';ctx.beginPath();ctx.moveTo(-.62,.11);ctx.quadraticCurveTo(-.08,.02,.55,-.08);
  ctx.quadraticCurveTo(.04,.19,-.62,.11);ctx.fill();ctx.restore();
 }
}
// Each crest catches a different part of the moon. Its ends taper where crossing waves cancel.
const moonCrests=[];
for(let y=-176;y<185;){
 const spacing=6+rand()*8;
 moonCrests.push({y,spacing,seed:rand()*6.28,reach:.72+.55*rand()});
 y+=spacing;
}
const crestUnderside=new Float32Array(79);
function drawCrestReflections(ctx,age,strength){
 for(const ridge of moonCrests){
  const p=ridge.seed,t=age*1.8;
  const y=ridge.y+4*Math.sin(p+t*.8);
  const dx=strength*(28*Math.sin(p+t)+16*Math.sin(y*.085-t));
  const dy=strength*(15*Math.cos(p+t*.85)+8*Math.sin(y*.051+t));
  ctx.save();ctx.beginPath();
  for(let j=0;j<crestUnderside.length;j++){
   const x=-195+5*j;
   const cross=Math.sin(x*.039+y*.056-t)+.65*Math.sin(x*.071-y*.027+t*.8+p);
   const spine=y+3.6*Math.sin(x*.022+y*.045-t)+1.8*Math.sin(x*.042+t*.9+p);
   const w=ridge.spacing*ridge.reach*Math.max(0,.28+.33*cross);
   if(j===0)ctx.moveTo(mx+x,my+spine-w*.52);else ctx.lineTo(mx+x,my+spine-w*.52);
   crestUnderside[j]=my+spine+w*.52;
  }
  for(let j=crestUnderside.length-1;j>=0;j--)ctx.lineTo(mx-195+5*j,crestUnderside[j]);
  ctx.closePath();ctx.clip();ctx.drawImage(moon,mx-160+dx,my-160+dy,320,320);ctx.restore();
 }
}
// Place the foreground against the visible shore when the full artwork is cropped.
const stage=surface.parentElement;
let shore=null;
function frameShore(){
 shore=null;
 if(!session())return;
 const view=stage.getBoundingClientRect(),art=surface.getBoundingClientRect();
 if(!art.width || !view.width)return;
 const unit=W/art.width,visibleW=view.width*unit,visibleH=view.height*unit;
 const scale=Math.min(1.12,visibleH/H*1.16,visibleW/345);
 shore={scale,bottom:(view.bottom-art.top)*unit,
  left:(view.left-art.left)*unit-Math.max(0,170*scale-visibleW*.36),
  right:(view.right-art.left)*unit+Math.max(0,115*scale-visibleW*.22)};
}
function draw(f,energy,now,prepAge=0,hint=null){
 const ctx=canvas.getContext('2d');ctx.setTransform(canvas.width/W,0,0,canvas.height/H,0,0);
 const sec=reduced.matches?0:now*.001;
 const gust=energy*(.86+.21*Math.cos(prepAge*4.6)+.09*Math.sin(prepAge*8.1));
 const swell=(y)=>Math.sin(y*.057-sec*3.9)+.47*Math.sin(y*.101+sec*5.2);
 ctx.drawImage(pond,0,0,W,H);
 // Move the printed water bands together; the far bank and paper stay anchored.
 if(!reduced.matches){
  const strip=8;
  const rise=y=>Math.min(1,Math.max(0,(y-64)/125))*(1.9*Math.sin(y*.031-sec*1.25)+.8*Math.sin(y*.057+sec*.8));
  for(let y=64;y<H;y+=strip){
   const h=Math.min(strip,H-y), depth=Math.min(1,(y-64)/125);
   const drift=depth*(5.3*Math.sin(y*.031-sec*1.1)+1.8*Math.sin(y*.049+sec*.77));
   const shift=drift+gust*(5+16*y/H)*swell(y);
   const top=y+rise(y),bottom=y+h+rise(y+h);
   ctx.drawImage(pond,0,y*paperScale,pond.width,h*paperScale,shift,top,W,bottom-top+.45);
  }
 }
 makeMoon(f);const glowSize=aura.width*3.5;
 const breakup=prepAge<1?energy:Math.min(1,energy*1.8);
 ctx.globalAlpha=1-.76*breakup;
 if(f>0)ctx.drawImage(aura,mx-glowSize/2,my-glowSize/2,glowSize,glowSize);
 ripples=ripples.filter(v=>now-v.t<1900);
 const cycles=sec*.65;
 ctx.globalAlpha=1-breakup;
 for(let sy=0;sy<320 && breakup<1;sy+=2){
  const y=my-160+sy;
  const dx=reduced.matches?0:3.45*(Math.sin(y*.067+sec*1.16)+.43*Math.sin(y*.135-sec*.9)) + gust*4*swell(y);
  // Narrow crests push a few bands beyond the disc, especially on its lower rim.
  const fringe=Math.max(0,(sy-96)/175);
  const crest=Math.max(0,Math.sin(sy*.29+.7*Math.sin(sy*.072)+cycles*.24)-.79)*4.76;
  const stretch=1+fringe*crest*(.12+.15*energy);
  const left=mx-160*stretch+dx+fringe*crest*9;
  ctx.drawImage(moon,0,sy*outlineScale,moon.width,2*outlineScale,left,y,320*stretch,2);
 }
 if(breakup>0){ctx.globalAlpha=breakup;drawCrestReflections(ctx,prepAge,breakup)}
 ctx.globalAlpha=1;
 for(const trace of glints){
  const {depth,x,len,phase}=trace;
  const y=my+radius+2+depth*88,off=reduced.matches?0:Math.sin(sec*.9+phase)*5;
  if(f>0)curve(ctx,mx+x+off-(1-f)*45,y+(reduced.matches?0:1.7*Math.sin(sec*1.2+depth*6)),len*(.55+.45*f),.6+Math.sin(phase),1.8+2.6*(1-depth),'rgba(241,209,143,'+(f**1.4*(1-depth)**1.15*.48)+')');
 }
 for(const l of calmLines){
  const wave=reduced.matches?0:Math.sin(sec*.97+l.phase);
  curve(ctx,l.x+wave*5+energy*9*swell(l.y),l.y+wave*1.6+energy*2.5*Math.sin(l.phase+sec*3),l.w,1.1+wave*.8+energy*2,1.1+energy, 'rgba(174,205,188,.23)');
 }
 if(!reduced.matches && (ripples.length || energy>.018)){
  const wakes=ripples.slice();
  if(energy>.018){
   ensureRefraction();
   // Gusts use the same local refraction as a fingertip, travelling through the reflected light.
   for(let i=0;i<3;i++){
    const beat=prepAge*1.7+i*2.1;
    wakes.push({x:mx+94*Math.sin(beat*.8),y:my+82*Math.cos(beat+i*.6),
     force:.78+.14*Math.sin(beat),t:now-160,amplitude:energy});
   }
  }
  (optics || refractCanvas)(ctx,now,wakes.slice(-20));
 }
 if(hint){
  refractCanvas(ctx,now,[{x:hint.x,y:hint.y,force:.8,amplitude:.58*hint.opacity,t:now-80}]);
  drawHintCrest(ctx,hint);
 }
 // Wind combs the open water in broken travelling bands.
 if(gust>.015){
  for(const line of calmLines){
   const pass=prepAge*(52+line.w*.32)+line.x;
   const x=(pass%(W+210))-105,y=line.y-8*Math.sin(pass*.012+line.phase);
   curve(ctx,x,y,line.w*(.7+gust),-3.5-gust*4,1.3+gust*1.9,'rgba(210,216,185,'+gust*.48+')');
  }
 }
 const t=reduced.matches?1:Math.min(1,prepAge/1.05);
 const blend=t*t*(3-2*t);
 for(const [x,lag] of [[0,0],[W/2,.83]]){
  const breeze=reduced.matches?0:(.020*Math.sin(sec*.87-lag)+.008*Math.sin(sec*1.38-2.1*lag))+gust*(-.13+.047*Math.sin(prepAge*4.1-lag)+.020*Math.sin(prepAge*7.2-lag));
  ctx.save();
  if(shore){
   const edge=x===0?0:W,target=x===0?shore.left:shore.right;
   const scale=1+(shore.scale-1)*blend;
   ctx.translate(edge+(target-edge)*blend,H+(shore.bottom-H)*blend);
   ctx.scale(scale,scale);ctx.translate(-edge,-H);
  }
  ctx.transform(1,0,breeze,1,-breeze*H,0);
  ctx.drawImage(shore?sittingReeds:reeds,x*outlineScale,0,reeds.width/2,reeds.height,x,0,W/2,H);ctx.restore();
 }
 if(energy>0 && prepAge<7.5){
  // Integrating the one-second wind rise lets the leaves accelerate in from the bank.
  const travel=prepAge<1?prepAge**3*(1-prepAge/2):prepAge-.5;
  drawWindLeaves(ctx,travel);
 }
 ctx.drawImage(grain,0,0,W,H);
}

// Dynamic water is the source image for the RippleDistortion composite pass.
function createRefraction(){
 const c=document.createElement('canvas');
 if(!c.getContext('webgl2',{alpha:false,antialias:false,depth:false}))return null;
 const {Renderer,Program,Mesh,Triangle,Texture,RenderTarget}=StillwaterOGL;
 const renderer=new Renderer({canvas:c,alpha:false,antialias:false,depth:false,dpr:1});
 const gl=renderer.gl,geom=new Triangle(gl), waves=new Array(20*4).fill(0);
 const target=new RenderTarget(gl,{width:280,height:231,depth:false,minFilter:gl.LINEAR,magFilter:gl.LINEAR});
 const field=new Mesh(gl,{geometry:geom,program:new Program(gl,{vertex:screenVertex,fragment:`
 precision highp float; varying vec2 vUv; uniform vec4 points[20]; uniform int count;
 void main(){
  float amount=0.;
  for(int i=0;i<20;i++){if(i>=count)break;vec4 w=points[i];
   vec2 p=(vUv-w.xy)*vec2(800.,660./.56)/w.z;float r=dot(p,p);
   if(r<1.){float brush=(exp(-r*5.)-.006737947)/.993262053;
    amount+=brush*(.55+.45*cos(sqrt(r)*25.13274))*w.w*w.w;}
  }
  gl_FragColor=vec4(vec3(min(1.,amount)),1.);
 }`, uniforms:{points:{value:waves},count:{value:0}},depthTest:false,depthWrite:false})});
 const tex=new Texture(gl,{image:canvas,generateMipmaps:false,minFilter:gl.LINEAR,magFilter:gl.LINEAR});
 const uniforms={uTexture:{value:tex},uDisplacement:{value:target.texture},uResolution:{value:[W,H]},uTextureSize:{value:[W,H]},
  uTexel:{value:[1/280,1/231]},uTint:{value:[1,1,1]},uHighlight:{value:[.95,.84,.59]},
  uStrength:{value:.14},uSwirl:{value:.8},uDispersion:{value:0},uGlint:{value:.045},uTintAmount:{value:0},uGrayscale:{value:0}};
 const composite=new Mesh(gl,{geometry:geom,program:new Program(gl,{vertex:screenVertex,fragment:compositeFragment,uniforms,depthTest:false,depthWrite:false})});
 c.addEventListener('webglcontextlost',()=>{optics=null});
 return function refract(ctx,now,wakes){
  if(c.width!==canvas.width||c.height!==canvas.height)renderer.setSize(canvas.width,canvas.height);
  wakes.forEach((p,i)=>{const age=Math.max(0,(now-p.t)/1000),o=4*i;
   waves[o]=p.x/W;waves[o+1]=1-p.y/H;waves[o+2]=p.force*(138+220*(1-Math.exp(-age*1.09)));waves[o+3]=Math.exp(-age*1.5)*p.force*(p.amplitude??1);});
  field.program.uniforms.count.value=wakes.length;tex.needsUpdate=true;
  renderer.render({scene:field,target});renderer.render({scene:composite});
  ctx.drawImage(c,0,0,W,H);
 };
}
let optics=null,opticsTried=false;

// Canvas fallback for devices without WebGL. Warp only the water inside each crest.
let waterSnapshot;
function refractCanvas(ctx,now,wakes){
 if(!waterSnapshot)waterSnapshot=layer(canvas.width,canvas.height);
 if(waterSnapshot.width!==canvas.width||waterSnapshot.height!==canvas.height){
  waterSnapshot.width=canvas.width;waterSnapshot.height=canvas.height;
 }
 waterSnapshot.getContext('2d').drawImage(canvas,0,0);
 for(const wave of wakes.slice(-5)){
  const age=Math.max(0,(now-wave.t)/1000);
  const reach=wave.force*(138+220*(1-Math.exp(-age*1.09)));
  const decay=wave.force**2*Math.exp(-age*3)*(wave.amplitude??1)**2;
  for(let band=35;band>=0;band--){
   const r=(band+.5)/36;
   const brush=(Math.exp(-5*r*r)-Math.exp(-5))/(1-Math.exp(-5));
   const amount=Math.min(1,brush*(.55+.45*Math.cos(r*8*Math.PI))*decay);
   if(amount<.007 && band>25)continue;
   const angle=amount*.8*2*Math.PI,dx=-Math.sin(angle)*amount*.14*W,dy=Math.cos(angle)*amount*.14*H;
   ctx.save();ctx.beginPath();ctx.ellipse(wave.x,wave.y,reach*(band+1)/36,reach*.56*(band+1)/36,0,0,Math.PI*2);
   ctx.clip();ctx.drawImage(waterSnapshot,dx,dy,W,H);ctx.restore();
  }
 }
}

function ensureRefraction(){
 if(!opticsTried&&!reduced.matches){opticsTried=true;try{optics=createRefraction()}catch{optics=null}}
}
function preparationWind(age){
 if(age<1)return age*age*(3-2*age);
 return Math.max(0,(10-age)/9)**1.55;
}
// One quiet cue on the first visible practice screen.
let hintDone=read('rippleSeen',false), hintStart=null, hintMarked=false;
function rememberHint(){
 if(!hintMarked && !hintDone){write('rippleSeen',true);hintMarked=true}
}
function dismissHint(){rememberHint();hintDone=true}
function firstRipple(now){
 if(hintDone)return null;
 if(reduced.matches || session() || getMinutes()>0){dismissHint();return null}
 if(hintStart===null)hintStart=now+680;
 const u=(now-hintStart)/1650;
 if(u<0)return null;
 if(u>=1){dismissHint();return null}
 rememberHint();
 const travel=u*u*(3-2*u);
 return {x:mx+radius-22+132*travel,y:my+22+5*Math.sin(Math.PI*u),
  opacity:Math.sin(Math.PI*u)**.9,travel};
}
function drawHintCrest(ctx,hint){
 const {x,y,opacity,travel}=hint,halfHeight=12+8*travel,tail=27+25*travel;
 ctx.save();ctx.translate(x,y);ctx.globalAlpha=opacity*.57;
 const ink=ctx.createLinearGradient(-tail,0,4,0);
 ink.addColorStop(0,'rgba(194,219,209,0)');
 ink.addColorStop(.65,'rgba(194,219,209,.68)');
 ink.addColorStop(1,'#e9e3bd');
 ctx.fillStyle=ink;ctx.beginPath();ctx.moveTo(-tail,-halfHeight);
 ctx.bezierCurveTo(-.15*tail,-halfHeight*.84,9,-4,2,2);
 ctx.quadraticCurveTo(-4,halfHeight*.76,-tail*.82,halfHeight);
 ctx.quadraticCurveTo(-3,halfHeight*.42,0,0);
 ctx.quadraticCurveTo(0,-halfHeight*.59,-tail,-halfHeight);ctx.fill();ctx.restore();
}
$('practice').addEventListener('pointerdown',dismissHint,{capture:true});
$('practice').addEventListener('keydown',dismissHint,{capture:true});
let frame=0,lastPaint=-Infinity,inView=true,drag=null;
function paint(now,force=false){
 if(document.hidden || !inView || $('practice').hidden)return;
 const sit=session(),editable=!sit,wallTime=Date.now();
 const guide=!!sit && sit.startsAt>wallTime;
 const age=guide?Math.max(0,10-(sit.startsAt-wallTime)/1000):0;
 const energy=guide&&!reduced.matches?preparationWind(age):0;
 const left=sit?(sit.deadline?Math.max(0,sit.deadline-wallTime):sit.left):0;
 const minutes=sit?sit.minutes:getMinutes();
 const fraction=Math.min(1,minutes/60)*(editable||guide?1:Math.min(1,left/(sit.minutes*60000)));
 if(force || now-lastPaint>=(guide||ripples.length?32:sit?40:65)){
  draw(fraction,energy,now,guide?age:10,firstRipple(now));lastPaint=now;
 }
}
function animate(now){
 frame=0;paint(now);
 if(!document.hidden && inView && !$('practice').hidden && !reduced.matches)frame=requestAnimationFrame(animate);
}
function refresh(){
 cancelAnimationFrame(frame);frame=0;
 paint(performance.now(),true);
 if(!document.hidden && inView && !$('practice').hidden && !reduced.matches)frame=requestAnimationFrame(animate);
}
function sync(){
 frameShore();
 const editable=!session();
 surface.setAttribute('role',editable?'slider':'img');
 surface.tabIndex=editable?0:-1;
 surface.setAttribute('aria-label',t(editable?'Meditation duration':'Moon reflected on water'));
 for(const [attr,value] of Object.entries({'aria-valuemin':0,'aria-valuemax':60,'aria-valuenow':getMinutes(),'aria-valuetext':t('{n} minutes',{n:getMinutes()})})){
  if(editable)surface.setAttribute(attr,value);else surface.removeAttribute(attr);
 }
 if(!editable)drag=null;
 refresh();
}
surface.onkeydown=e=>{
 if(session())return;
 const m=getMinutes(),next={Home:0,End:60,ArrowRight:m+1,ArrowLeft:m-1,ArrowUp:m+1,ArrowDown:m-1,PageUp:m+5,PageDown:m-5};
 if(e.key in next){e.preventDefault();setMinutes(next[e.key])}
};
surface.onpointerdown=e=>{
 if(session()||!e.isPrimary||e.button!==0)return;
 const pos=point(e);drag={id:e.pointerId,x:pos.x,start:getMinutes()};surface.setPointerCapture(e.pointerId);
 if(!reduced.matches){ensureRefraction();addRipple(pos,1.15)}
 refresh();
};
surface.onpointermove=e=>{
 if(!drag||drag.id!==e.pointerId||session())return;
 const pos=point(e);
 if(!reduced.matches && lastWake){
  const previous=lastWake,dist=Math.hypot(pos.x-previous.x,pos.y-previous.y);
  const count=Math.min(5,Math.floor(dist/20));
  for(let i=1;i<=count;i++)addRipple({x:previous.x+(pos.x-previous.x)*i/count,y:previous.y+(pos.y-previous.y)*i/count},.85);
 }
 setMinutes(drag.start+(pos.x-drag.x)*60/(W*.4));
};
surface.onpointerup=surface.onpointercancel=surface.onlostpointercapture=e=>{if(drag?.id===e.pointerId)drag=null};
const sizeObserver=new ResizeObserver(()=>{
 frameShore();
 const b=surface.getBoundingClientRect();if(!b.width||!b.height)return;
 const d=Math.min(window.devicePixelRatio||1,maxRasterWidth/b.width);
 const width=Math.round(b.width*d),height=Math.round(b.height*d);
 if(canvas.width!==width || canvas.height!==height){canvas.width=width;canvas.height=height}
 refresh();
});
sizeObserver.observe(surface);sizeObserver.observe(stage);
new IntersectionObserver(([entry])=>{inView=entry.isIntersecting;refresh()}).observe(stage);
document.addEventListener('visibilitychange',refresh);
reduced.addEventListener('change',refresh);
return {sync,refreshIfReduced(){if(reduced.matches)paint(performance.now(),true)}};
}
