'use strict';
const $ = id => document.getElementById(id);
const icons = {
 sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2"/>',
 layers:'<path d="m12 3 9 5-9 5-9-5zM3 12l9 5 9-5M3 16l9 5 9-5"/>',
 timer:'<circle cx="12" cy="14" r="8"/><path d="M12 10v4l3 1M9 2h6m-3 0v4m6 1 2-2"/>',
 sliders:'<path d="M3 8h8m4 0h6M3 16h3m4 0h11"/><circle cx="13" cy="8" r="2"/><circle cx="8" cy="16" r="2"/>',
 play:'<path fill="currentColor" stroke="none" d="M6 3v18l15-9z"/>',pause:'<path stroke-width="4" d="M8 4v16M16 4v16"/>',
 bell:'<path d="M5 16c2-2 2-4 2-7a5 5 0 0 1 10 0c0 3 0 5 2 7l1 2H4zM10 21h4"/>',
 lock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>', check:'<path d="m4 12 5 5L20 6"/>',
 calendar:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v5m10-5v5M3 11h18"/>',x:'<path d="m6 6 12 12M6 18 18 6"/>',
 share:'<path d="M12 15V2m-4 4 4-4 4 4M6 10H4v11h16V10h-2"/>',download:'<path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/>'
};
const icon = name => '<i data-icon="'+name+'" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">'+icons[name]+'</svg></i>';
document.querySelectorAll('i[data-icon]').forEach(el=>el.outerHTML=icon(el.dataset.icon));
const prefix='stillwater.v1.';
const memory=new Map();
let durable=true;
try{localStorage.setItem(prefix+'test','1');localStorage.removeItem(prefix+'test')}catch{durable=false}
function read(key, fallback=null){try{return JSON.parse(durable?localStorage.getItem(prefix+key):memory.get(key))??fallback}catch{return fallback}}
function write(key,value){memory.set(key,JSON.stringify(value));if(durable){try{localStorage.setItem(prefix+key,JSON.stringify(value))}catch{durable=false;$('announce').textContent=t('Browser storage is unavailable. This visit will stay in memory.')}}}
function dateKey(d=new Date()){return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')}
function dateFrom(key){return new Date(key+'T12:00:00')}
function dateLabel(key,options){return dateFrom(key).toLocaleDateString(locale === 'en' ? 'en-US' : locale,options)}
function records(){const keys=durable?Object.keys(localStorage).filter(k=>k.startsWith(prefix+'day.')).map(k=>k.slice(prefix.length)):[...memory.keys()].filter(k=>k.startsWith('day.'));return keys.sort().reverse().map(k=>read(k)).filter(Boolean).sort((a,b)=>b.date.localeCompare(a.date)||(b.finished||0)-(a.finished||0))}
const artwork=[
 ['river','A winding river below green mountains and a red sun','#f4efdd','#244534','#a95537'],
 ['moon','Moonlight on a lake framed by willows','#eeedec','#283b52','#605f84'],
 ['garden','Autumn trees and raked gravel in a rock garden','#f5eadc','#503c31','#a05237'],
 ['lotus','Lotus flowers rising from a green pond','#f4ede4','#36483a','#945c5e']
];
const artPath=n=>(n<4?'archive/':'')+artwork[n][0]+'.jpg';
const tidalNames=['Low tide','Harbour at dusk','After the squall'];
for(const name of tidalNames) artwork.push([name,name+' on the coast','#f6efdb','#24274a','#76561c']);
// Keep the original IDs, including the two archived coastal studies, readable.
const animatedTide=4, archivedZachry=7, aggiePark=8, firstStudio=9, stillTide=14;
artwork.push(
 ['zachry','After the Last Class · A student crossing the snow outside Zachry','#eeebf0','#313146','#795348'],
 ['aggie-park','Across the Water · Moonlit ripples, reeds and a limestone cascade at Aggie Park','#f4eadd','#33364a','#885f39']
);
for(const name of ['Rain pond','Bamboo path','Raked sand','Tidal lines','Mountain lake','Low tide']){
 artwork.push([name,name+' · woodblock-style card','#f4efdd','#314238','#855735']);
}
const drawTiers=[
 {weight:95,arts:[9,10,11,12,13]},
 {weight:5,arts:[animatedTide]}
];
function drawArt(previous,random=Math.random){
 let roll=random()*100;
 for(const tier of drawTiers){
  if(roll<tier.weight){
   const options=tier===drawTiers[0]?tier.arts.filter(id=>id!==previous):tier.arts;
   return options[Math.floor(random()*options.length)];
  }
  roll-=tier.weight;
 }
}
// Earlier releases also awarded this same Low Tide composition under ID 14.
function isMovingTide(art){return art===animatedTide||art===stillTide}
function edition(art,palette='Indigo Saffron'){
 if(isMovingTide(art))return t('Hidden · Moving card · {palette}',{palette:t(palette)});
 if(art===archivedZachry||art===aggiePark)return t('Rare campus card');
 return '';
}
const wallpaperWidth=1440;
function picture(card,width,height=width*2){
 if(card.art<4||card.art===archivedZachry)return artPath(card.art);
 const studio=card.art>=firstStudio&&card.art<stillTide;
 const print=card.art===aggiePark?window.makeParkPrint(width):studio?window.makeStudioPrint(card.art-firstStudio,card.seed,width,height)
   :window.makeCoastPrint(card.art===stillTide?0:card.art-4,card.seed,width,height,card.coastPalette);
 const src=width===wallpaperWidth&&height===width*2?print.toDataURL('image/png'):print.toDataURL('image/jpeg',.96);
 return src;
}
const artbox=$('heroArt').parentElement;
let heroCard=null;
function renderCardImage(img,card,box=img){
 const w=box.clientWidth,h=box.clientHeight;
 if(!card||!w||!h)return;
 const density=Math.min(window.devicePixelRatio||1,2048/Math.max(w,h));
 const width=Math.round(w*density),height=Math.round(h*density);
 const key=[card.art,card.seed,card.coastPalette,width,height].join('/');
 if(img.dataset.print===key)return;
 img.src=picture(card,width,height);
 img.dataset.print=key;
}
function renderHero(){
 if(!heroCard)return;
 const img=$('heroArt');
 img.alt=printDescription(heroCard.art);
 renderCardImage(img,heroCard,artbox);
}
new ResizeObserver(renderHero).observe(artbox);
let duration=savedDuration(),active=read('timer'),interval=null,audioCtx=null,displayedDay='';
function savedDuration(){
 const minutes=read('duration');
 return Number.isInteger(minutes)?Math.min(60,Math.max(0,minutes)):5;
}
const journalDay=()=>dateKey();
function remaining(){return active?Math.max(0,active.deadline?active.deadline-Date.now():active.left):duration*60000}
const settlingMs=10000;
const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)');
const moonTimer=createMoonTimer({session:()=>active,getMinutes:()=>duration,setMinutes:setDuration});
let displayedPhase='';
const practice=$('practice');
const sittingBackground=document.querySelectorAll('body > .skip, body > header, main > footer');
let sittingInView=false;
function updateSittingFocus(){
 const sitting=!!active&&!practice.hidden;
 if(sitting===sittingInView)return;
 sittingInView=sitting;
 for(const element of sittingBackground)element.inert=sitting;
 if(!practice.hidden){
  const target=sitting&&!$('settlingGuide').hidden?$('settlingGuide'):$('begin');
  (target.disabled?$('water'):target).focus({preventScroll:true});
 }
}
document.addEventListener('keydown',event=>{
 if(event.key!=='Tab'||event.ctrlKey||event.altKey||event.metaKey||!sittingInView||document.querySelector('dialog[open]'))return;
 const start=$('begin').hidden?$('skipGuide'):$('begin');
 const end=$('end'),focused=document.activeElement;
 if(focused===start&&!event.shiftKey||focused===end&&event.shiftKey)return;
 event.preventDefault();
 (event.shiftKey?end:start).focus();
});
function timerDisplay(){
 const guideMs=Math.max(0,(active?.startsAt||0)-Date.now());
 const phase=guideMs?'Settling in':active?(active.deadline?'Sitting':'Paused'):'min';
 const ms=guideMs||remaining(),sec=Math.ceil(ms/1000);
 $('digits').textContent=guideMs?sec:active?Math.floor(sec/60)+':'+String(sec%60).padStart(2,'0'):duration;
 moonTimer.refreshIfReduced();
 if(phase===displayedPhase)return;
 const moveFocus=document.activeElement===$('skipGuide')||document.activeElement===$('settlingGuide');
 displayedPhase=phase;
 $('phase').textContent=t(phase);
 $('settlingGuide').hidden=!guideMs;
 $('skipGuide').hidden=!guideMs;
 $('begin').hidden=!!guideMs;
 if(active)$('begin').innerHTML=active.deadline?icon('pause')+t('Pause'):icon('play')+t('Resume');
 if(!guideMs&&moveFocus)$('begin').focus({preventScroll:true});
}
function renderTimer(){
 document.body.classList.toggle('sitting',!!active);
 moonTimer.sync();
 $('digits').parentElement.hidden=!active;
 $('begin').disabled=!active && duration===0;
 timerDisplay();$('choices').hidden=!!active;$('end').hidden=!active;
 const choices=document.querySelectorAll('[data-min]');
 for(const button of choices)button.setAttribute('aria-pressed',Number(button.dataset.min)===duration);
 if(!active)$('begin').innerHTML=icon('play')+t('Begin sitting · {n} min',{n:duration});
 updateSittingFocus();
}
function setDuration(n){
 const minutes=Math.min(60,Math.max(0,Math.round(n)));
 if(active||!Number.isFinite(minutes)||minutes===duration)return;
 duration=minutes;write('duration',duration);renderTimer();
}
document.querySelectorAll('[data-min]').forEach(b=>b.onclick=()=>setDuration(Number(b.dataset.min)));
function primeAudio(){try{const Audio=window.AudioContext||window.webkitAudioContext;audioCtx??=new Audio();audioCtx.resume().catch(()=>{})}catch{}}
function strikeBowl(context){
 const start=context.currentTime;
 // Each resonance fades at its own rate after one soft mallet strike.
 const modes=[
  {hz:164.81,level:.19,attack:.052,tail:5},
  {hz:165.16,level:.028,attack:.064,tail:4.6},
  {hz:412.3,level:.060,attack:.031,tail:3.8},
  {hz:661.2,level:.026,attack:.023,tail:2.6},
  {hz:987.8,level:.010,attack:.018,tail:1.3}
 ];
 for(const {hz,level,attack,tail} of modes){
  const tone=context.createOscillator(),envelope=context.createGain();
  tone.frequency.value=hz;
  envelope.gain.setValueAtTime(0,start);
  envelope.gain.linearRampToValueAtTime(level,start+attack);
  envelope.gain.exponentialRampToValueAtTime(level*.006,start+tail-.12);
  envelope.gain.linearRampToValueAtTime(0,start+tail);
  tone.connect(envelope);envelope.connect(context.destination);
  tone.onended=()=>{tone.disconnect();envelope.disconnect()};
  tone.start(start);tone.stop(start+tail);
 }
}
function chime(){
 if(audioCtx?.state==='running')strikeBowl(audioCtx);
}
// Measure both compositions around the same live canvas. Its backing store resizes once.
function enterSitting(render) {
 const stage = document.querySelector('.water-scene');
 const canvas = document.getElementById('lake');
 if (document.body.classList.contains('sitting') || matchMedia('(prefers-reduced-motion: reduce)').matches || !stage.animate) {
  render();
  return;
 }
 const start = stage.getBoundingClientRect();
 const art = canvas.getBoundingClientRect();
 render();
 const end = stage.getBoundingClientRect();
 const fullArt = canvas.getBoundingClientRect();
 if (!art.width || !fullArt.width) return;
 const options = { duration: 1050, easing: 'cubic-bezier(.35,0,.16,1)' };
 const inset = [start.top-end.top, end.right-start.right, end.bottom-start.bottom, start.left-end.left];
 const mask = stage.animate([
  {clipPath: 'inset('+inset.map(value => value+'px').join(' ')+')'},
  {clipPath: 'inset(0px 0px 0px 0px)'}
 ], options);
 const drift = canvas.animate([
  {transform:'translate('+(art.left-fullArt.left)+'px,'+(art.top-fullArt.top)+'px) scale('+art.width/fullArt.width+')'},
  {transform:'none'}
 ], options);
 const observer = new MutationObserver(() => {
  if (!document.body.classList.contains('sitting')) {mask.cancel();drift.cancel();}
 });
 observer.observe(document.body,{attributes:true,attributeFilter:['class']});
 mask.finished.then(() => observer.disconnect(), () => observer.disconnect());
}

$('begin').onclick=()=>{
 primeAudio();active=read('timer');
 if(active?.deadline&&remaining()<=0){tick();return}
 if(!active){
  if(!duration)return;
  const startsAt=Date.now()+settlingMs;
  active={minutes:duration,startsAt,deadline:startsAt+duration*60000};
 }else if(active.startsAt>Date.now()){
  renderTimer();return;
 }else if(active.deadline){
  active={minutes:active.minutes,left:remaining()};
 }else{
  active={minutes:active.minutes,deadline:Date.now()+active.left};
 }
 write('timer',active);enterSitting(renderTimer);
};
$('skipGuide').onclick=()=>{
 active=read('timer');
 if(active?.startsAt>Date.now()){
  active={minutes:active.minutes,deadline:Date.now()+active.minutes*60000};
  write('timer',active);
 }
 renderTimer();
};
$('end').onclick=()=>$('endDialog').showModal();$('confirmEnd').onclick=()=>{active=null;write('timer',null);$('endDialog').close();renderTimer()};
document.querySelectorAll('.close').forEach(b=>b.onclick=()=>b.closest('dialog').close());
function newVerse(){const last=records();let candidates=VERSES.filter(v=>!last.slice(0,VERSES.length-1).some(r=>r.verse===v.verse));return candidates[Math.floor(Math.random()*candidates.length)].verse}
function complete(sit){const key=dateKey(new Date(sit.deadline));let card=read('day.'+key);
 if(!card||card.finished!==sit.deadline){
  const prior=records()[0];
  const art=drawArt(prior?.art);
  const next={date:key,verse:newVerse(),art,seed:crypto.getRandomValues(new Uint32Array(1))[0],minutes:sit.minutes,finished:sit.deadline};
  if(art===animatedTide)next.coastPalette=window.drawCoastPalette(next.seed);
  if(card)write('day.'+key+'.'+(card.finished||'first'),card);
  card=next;write('day.'+key,card)
 }
 active=null;write('timer',null);if($('endDialog').open)$('endDialog').close();chime();renderTimer();renderJournal();$('announce').textContent=t('Session complete. Your daily card is ready.');showCard(card)}
function tick(){if(displayedDay!==journalDay())renderJournal();if(active?.deadline&&remaining()<=0){const saved=read('timer');if(saved?.deadline===active.deadline)complete(saved);else{active=saved;renderTimer()}}else timerDisplay()}
function renderJournal(){
 const key=journalDay(),cards=records();
 displayedDay=key;
 heroCard=cards[0]||null;
 $('latestCard').hidden=!heroCard;
 $('firstSitNote').hidden=!!heroCard;
 if(heroCard){
  $('cardDate').dateTime=heroCard.date;
  $('cardDate').textContent=dateLabel(heroCard.date,heroCard.date.slice(0,4)===key.slice(0,4)?{month:'short',day:'numeric'}:{month:'short',day:'numeric',year:'numeric'});
  $('latestTitle').textContent=printName(heroCard.art);
  renderHero();
 }
 const monday=dateFrom(key);monday.setDate(monday.getDate()-(monday.getDay()+6)%7);let doneCount=0;$('week').replaceChildren();
 for(let i=0;i<7;i++){const day=new Date(monday);day.setDate(day.getDate()+i);const k=dateKey(day),done=!!read('day.'+k);if(done)doneCount++;const node=document.createElement('div');node.className='day'+(k===key?' today':'')+(done?' done':'');node.setAttribute('aria-label',dateLabel(k,{weekday:'long',month:'long',day:'numeric'})+(done?t(', completed'):k===key?t(', today'):''));node.innerHTML='<span>'+dateLabel(k,{weekday:'short'})+'</span><b>'+(done?icon('check'):day.getDate())+'</b>';$('week').append(node)}
 $('weekcount').textContent=t('{n} of 7 days practiced',{n:doneCount});renderGallery(cards)}
$('latestCard').onclick=()=>showCard(heroCard);
const galleryCards=new WeakMap();
const pendingPrints=new Set();
let galleryFrame=0;
function paintNextGalleryImage(){
 const img=pendingPrints.values().next().value;
 if(img){
  pendingPrints.delete(img);
  renderCardImage(img,galleryCards.get(img));
 }
 galleryFrame=pendingPrints.size?requestAnimationFrame(paintNextGalleryImage):0;
}
const gallerySizes=new ResizeObserver(entries=>{
 for(const {target} of entries){
  if(target.isConnected && target.clientWidth)pendingPrints.add(target);
 }
 if(!galleryFrame&&pendingPrints.size)galleryFrame=requestAnimationFrame(paintNextGalleryImage);
});
const galleryVisibility=new IntersectionObserver(entries=>{
 for(const {target,isIntersecting} of entries){
  if(isIntersecting)gallerySizes.observe(target);
  else {gallerySizes.unobserve(target);pendingPrints.delete(target)}
 }
},{rootMargin:'200px 0px'});
function printName(art){
 if(art<4)return t(['River','Moon','Garden','Lotus'][art]);
 if(art===archivedZachry)return t('After the last class');
 if(art===aggiePark)return t('Across the water');
 return t(artwork[art][0]);
}
function printDescription(art){
 if(art>=4&&art<=6)return t('{name} on the coast',{name:printName(art)});
 if(art>=firstStudio)return t('{name} · woodblock-style card',{name:printName(art)});
 return t(artwork[art][1]);
}
function cardDate(card) {
  return dateLabel(card.date, {month:'short', day:'numeric', year:'numeric'});
}

function sharePrint(card, src) {
  const verse = localizedVerse(card.verse);
  return window.prepareShareCard({
    quote:verse.quote, citation:verse.citation, dateLabel:cardDate(card),
    minutes:card.minutes, artUrl:src || picture(card, wallpaperWidth), url:hostedURL.href
  });
}

const galleryImageURLs = new Set();

function printMetadata(record) {
  const duration = record.minutes > 0 ? t('{n}-minute meditation',{n:record.minutes}) : t('Daily meditation');
  return [cardDate(record), duration, edition(record.art, record.coastPalette)].filter(Boolean).join(' · ');
}

function collectionPrint(record) {
  const article = document.createElement('article');
  article.className = 'collectionPrint';
  article.innerHTML = `
    <button type="button" class="flipCard" aria-pressed="false">
      <span class="rotor"><span class="face"><img alt="" draggable="false"></span>
      <span class="face reverse"><img alt="" draggable="false"><span class="backStatus" role="status"></span></span></span>
    </button>
    <div class="caption"><div><h3></h3><p class="duration"></p></div><button class="flip"></button></div>
    <div class="printLinks"><button class="viewPrint">View wallpaper</button><a class="savePrint" hidden>Save share image ↓</a></div>`;
  localizeLabels(article);
  const card = article.querySelector('.flipCard');
  const front = card.querySelector('img');
  const back = card.querySelector('.reverse img');
  const status = card.querySelector('.backStatus');
  const flip = article.querySelector('.flip');
  const save = article.querySelector('.savePrint');
  const name = printName(record.art);
  const verse = localizedVerse(record.verse);
  const meta = printMetadata(record);
  article.querySelector('h3').textContent = name;
  article.querySelector('.duration').textContent = meta;
  article.querySelector('.viewPrint').onclick = () => showCard(record);
  save.download = 'Stillwater-' + (record.finished || record.date) + '.png';
  galleryCards.set(front, record);
  galleryVisibility.observe(front);

  let rendering = false;
  async function loadBack() {
    if (rendering || save.hasAttribute('href')) return;
    rendering = true;
    status.textContent = t('Preparing card…');
    try {
      const png = await sharePrint(record);
      if (!article.isConnected) return;
      const url = URL.createObjectURL(png);
      galleryImageURLs.add(url);
      back.src = save.href = url;
      save.hidden = card.getAttribute('aria-pressed') !== 'true';
      status.textContent = '';
    } catch {
      status.textContent = t('Could not load this card. Flip again to retry.');
    } finally {
      rendering = false;
    }
  }

  wirePrintFlip(card, flip, shown => {
    card.setAttribute('aria-label', shown ? [name, verse?.quote, verse?.citation, t('Show wallpaper')].filter(Boolean).join(locale==='en'?'. ':' · ') : t('Show verse for {name}',{name}));
    save.hidden = !shown || !save.hasAttribute('href');
    if (shown) loadBack();
  });
  return article;
}

function wirePrintFlip(card, flip, onChange) {
  let angle = 0, grip = null, suppressClick = false;
  const setAngle = value => card.style.setProperty('--turn', value + 'deg');
  function rest() {
    for (const key of ['--pitch','--tilt','--sheen']) card.style.removeProperty(key);
  }
  function settle(to) {
    angle = to;
    setAngle(angle);
    const shown = Math.abs(angle / 180) % 2 === 1;
    card.setAttribute('aria-pressed', shown);
    flip.textContent = t(shown ? 'Flip back ↻' : 'Flip ↻');
    onChange(shown);
  }
  settle(0);
  flip.onclick = () => settle(angle + (Math.abs(angle / 180) % 2 ? -180 : 180));
  card.onclick = event => {
    if (!suppressClick || event.detail === 0) flip.click();
    suppressClick = false;
  };
  card.onpointerdown = event => {
    if (event.button !== 0 || !event.isPrimary) return;
    suppressClick = false;
    grip = {id:event.pointerId, x:event.clientX, y:event.clientY, delta:0, drag:false};
    card.setPointerCapture(event.pointerId);
  };
  card.onpointermove = event => {
    if (grip && grip.id === event.pointerId) {
      const dx = event.clientX - grip.x, dy = event.clientY - grip.y;
      if (!grip.drag && (Math.abs(dx) < 8 || Math.abs(dx) < Math.abs(dy))) return;
      grip.drag = true;
      grip.delta = dx;
      card.classList.add('held');
      rest();
      if (!reducedMotion.matches) setAngle(angle + Math.max(-1, Math.min(1, dx/card.clientWidth)) * 180);
      return;
    }
    if (event.pointerType !== 'mouse' || reducedMotion.matches) return;
    const r = card.getBoundingClientRect();
    const x = (event.clientX-r.left)/r.width, y = (event.clientY-r.top)/r.height;
    card.style.setProperty('--tilt', (x-.5)*7+'deg');
    card.style.setProperty('--pitch', (.5-y)*6+'deg');
    card.style.setProperty('--gx', x*100+'%');
    card.style.setProperty('--gy', y*100+'%');
    card.style.setProperty('--sheen', 1);
  };
  function release(event, cancelled) {
    if (!grip || grip.id !== event.pointerId) return;
    const {drag, delta} = grip;
    grip = null;
    card.classList.remove('held');
    rest();
    suppressClick = cancelled || drag;
    if (drag || cancelled) settle(!cancelled && Math.abs(delta)>card.clientWidth*.23 ? angle+180*Math.sign(delta) : angle);
  }
  card.onpointerup = event => release(event, false);
  card.onpointercancel = card.onlostpointercapture = event => release(event, true);
  card.onpointerleave = () => { if (!grip) rest(); };
}

const printFocus = $('printFocus');
let returnTile = null;
let disposeCarousel = () => {};
let resumeLens = () => {};

function openCollectionPrint(record, tile, from = tile.getBoundingClientRect(), thumbnail = tile.querySelector('img')?.getAttribute('src')) {
  clearFocusedPrint();
  returnTile = tile;
  const article = collectionPrint(record);
  const card = article.querySelector('.flipCard');
  if (thumbnail) card.querySelector('img').src = thumbnail;
  $('focusContent').replaceChildren(article);
  printFocus.showModal();
  card.focus({preventScroll:true});
  if (!reducedMotion.matches) {
    const to = card.getBoundingClientRect();
    const dx = from.left + from.width / 2 - to.left - to.width / 2;
    const dy = from.top + from.height / 2 - to.top - to.height / 2;
    card.animate([{transform:`translate(${dx}px,${dy}px) scale(${from.width/to.width})`},
                  {transform:'none'}], {duration:420,easing:'cubic-bezier(.22,1,.36,1)'});
  }
}
function clearFocusedPrint() {
  const front = $('focusContent').querySelector('img');
  if (front) {
    galleryVisibility.unobserve(front);
    gallerySizes.unobserve(front);
    pendingPrints.delete(front);
  }
  $('focusContent').replaceChildren();
  for (const url of galleryImageURLs) URL.revokeObjectURL(url);
  galleryImageURLs.clear();
}
printFocus.addEventListener('close', () => {
  // A close event may arrive after the user has already opened another print.
  if (printFocus.open) return;
  clearFocusedPrint();
  resumeLens();
  returnTile?.focus({preventScroll:true});
  returnTile = null;
});

// A stationary elliptical displacement field bends the passing strip. The native
// scroll container underneath keeps touch momentum, hit targets and tab order.
function setRibbonLens(stage, image, filter) {
  const w = stage.clientWidth, h = stage.clientHeight;
  if (!w || !h || reducedMotion.matches) return;
  const map = document.createElement('canvas');
  map.width = 160;
  map.height = Math.max(32, Math.round(160*h/w));
  const ctx = map.getContext('2d');
  const field = ctx.createImageData(map.width,map.height);
  for (let y=0; y<map.height; y++) {
    for (let x=0; x<map.width; x++) {
      const u = (x+.5)/map.width*2-1, v = (y+.5)/map.height*2-1;
      const edge = Math.hypot((u+.16*v)/.78,v*.68);
      const t = Math.min(1,Math.max(0,(edge-.48)/.8));
      const bend = t*t*(3-2*t)*Math.tanh(u*4);
      const i = (y*map.width+x)*4;
      field.data[i] = 128;
      field.data[i+1] = Math.round(128+116*bend);
      field.data[i+2] = 128;
      field.data[i+3] = 255;
    }
  }
  ctx.putImageData(field,0,0);
  image.setAttribute('href',map.toDataURL());
  filter.setAttribute('scale',String(Math.min(96,h*.18)));
}
let lastCollection;
function renderGallery(cards) {
  const signature = JSON.stringify(cards);
  if (signature === lastCollection) return;
  lastCollection = signature;
  disposeCarousel();
  const gallery = $('gallery');
  galleryVisibility.disconnect();
  gallerySizes.disconnect();
  pendingPrints.clear();
  gallery.replaceChildren();
  if (printFocus.open) printFocus.close();
  $('galleryHint').hidden = !cards.length;
  if (!cards.length) {
    gallery.innerHTML='<div class="empty"><h2>Your collection begins with a sit.</h2><a href="#practice" class="primary">Go to practice →</a></div>';
    localizeLabels(gallery);
    return;
  }
  gallery.innerHTML = `
    <section class="printCarousel" aria-label="${t('Collected cards')}" aria-roledescription="${t('carousel')}">
      <div class="ribbonCaption" aria-live="polite"><h2></h2><p></p></div>
      <svg width="0" height="0" aria-hidden="true" class="lensDefs">
        <defs><filter id="ribbonBend" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">
          <feImage preserveAspectRatio="none" result="field"/><feDisplacementMap in="SourceGraphic" in2="field" xChannelSelector="R" yChannelSelector="G" scale="0"/>
        </filter></defs>
      </svg>
      <div class="liquidStage" tabindex="0" role="group" aria-label="${t('Browse cards with the arrow keys. Press Enter to open.')}" hidden></div>
      <div class="ribbonLens"><div class="ribbonTrack"></div></div>
      <div class="ribbonControls"><button type="button" aria-label="${t('Previous card')}">←</button>
        <span class="ribbonCount"></span><button type="button" aria-label="${t('Next card')}">→</button></div>
    </section>`;
  const track = gallery.querySelector('.ribbonTrack');
  const caption = gallery.querySelector('.ribbonCaption');
  const count = gallery.querySelector('.ribbonCount');
  const [previous,next] = gallery.querySelectorAll('.ribbonControls button');
  // A few bookend tiles keep the row continuous across its first and last print.
  const countCards = cards.length;
  const padding = countCards >= 3 ? Math.min(6,countCards) : 0;
  const wrap = i => (i % countCards + countCards) % countCards;
  const tiles = Array.from({length:countCards + 2*padding}, (_, slot) => {
    const i = wrap(slot-padding), record = cards[i];
    const tile = document.createElement('button');
    tile.className = 'ribbonTile';
    tile.type = 'button';
    tile.tabIndex = -1;
    if (slot < padding || slot >= padding+countCards) tile.setAttribute('aria-hidden','true');
    tile.setAttribute('aria-label', t('Open {name}, {date}, card {index} of {total}',{name:printName(record.art),date:cardDate(record),index:i+1,total:cards.length}));
    const img = document.createElement('img');
    img.alt = '';
    img.draggable = false;
    tile.append(img);
    track.append(tile);
    galleryCards.set(img,record);
    galleryVisibility.observe(img);
    return tile;
  });
  let current = -1, step = 0, frame = 0, snapTimer = 0;
  const tileFor = i => tiles[padding+i];
  function select(i) {
    if (i===current) return;
    if (current>=0) tileFor(current).tabIndex = -1;
    current=i;
    tileFor(i).tabIndex=0;
    const record=cards[i];
    caption.querySelector('h2').textContent = printName(record.art);
    caption.querySelector('p').textContent = printMetadata(record);
    count.textContent = (i+1)+' / '+cards.length;
    previous.disabled=countCards===1 || (!lens && !padding && i===0);
    next.disabled=countCards===1 || (!lens && !padding && i===cards.length-1);
  }
  function move(i, smooth=false) {
    clearTimeout(snapTimer);
    if (padding && !smooth) i=wrap(i);
    if (!padding) i=Math.max(0,Math.min(cards.length-1,i));
    track.scrollTo({left:(padding+i)*step,behavior:smooth&&!reducedMotion.matches?'smooth':'instant'});
    if (!smooth || reducedMotion.matches) select(wrap(i));
  }
  function resize() {
    if (!track.clientWidth) return;
    step = tiles[0].getBoundingClientRect().width + parseFloat(getComputedStyle(track).columnGap);
    move(Math.max(current,0));
    setRibbonLens(track,gallery.querySelector('feImage'),gallery.querySelector('feDisplacementMap'));
  }
  const stage=gallery.querySelector('.liquidStage');
  const native=gallery.querySelector('.ribbonLens');
  let lens=null, failed=false;
  function useNative() {
    lens?.destroy();
    lens=null;
    stage.hidden=true;
    native.hidden=false;
    if (printFocus.open && returnTile===stage) returnTile=tileFor(current);
    previous.disabled=!padding && current===0;
    next.disabled=!padding && current===cards.length-1;
    resize();
  }
  function chooseRenderer() {
    if (!gallery.clientWidth || reducedMotion.matches || failed || !window.mountPrintLens) {
      if (lens) useNative();
      return;
    }
    if (lens) return;
    stage.hidden=false;
    try {
      lens=window.mountPrintLens(stage,cards,picture,select,(index,from,src,flip)=>{
        openCollectionPrint(cards[index],stage,from,src);
        if (flip) $('focusContent').querySelector('.flip').click();
      },()=>{
        failed=true;
        useNative();
      },current);
    } catch { failed=true; }
    if (lens) { native.hidden=true; previous.disabled=next.disabled=countCards===1; }
    else { failed=true; stage.replaceChildren(); useNative(); }
  }
  resumeLens=()=>lens?.resume();
  const size = new ResizeObserver(()=>{ chooseRenderer(); if(!lens) resize(); });
  size.observe(gallery);
  reducedMotion.addEventListener('change',chooseRenderer);
  disposeCarousel = () => {
    size.disconnect();
    lens?.destroy();
    resumeLens=()=>{};
    reducedMotion.removeEventListener('change',chooseRenderer);
    cancelAnimationFrame(frame);
    clearTimeout(snapTimer);
  };
  select(0);
  resize();
  track.onscroll = () => {
    if (!step || frame) return;
    frame=requestAnimationFrame(()=>{
      frame=0;
      const slot=Math.max(0,Math.min(tiles.length-1,Math.round(track.scrollLeft/step)));
      select(wrap(slot-padding));
      clearTimeout(snapTimer);
      if (padding && (slot<padding || slot>=padding+countCards)) {
        snapTimer=setTimeout(()=>{if(!drag) move(current);},160);
      }
    });
  };
  previous.onclick=()=>lens ? lens.step(-1) : move(current-1,true);
  next.onclick=()=>lens ? lens.step(1) : move(current+1,true);
  track.onkeydown=e=>{
    if (!['ArrowLeft','ArrowRight','Home','End'].includes(e.key)) return;
    e.preventDefault();
    const index = {ArrowLeft:current-1,ArrowRight:current+1,Home:0,End:countCards-1}[e.key];
    move(index);
    tileFor(current).focus({preventScroll:true});
  };
  let drag=null, swallowClick=false;
  track.onpointerdown=e=>{
    swallowClick=false;
    if (e.pointerType==='mouse' && e.button===0) drag={x:e.clientX,left:track.scrollLeft,id:e.pointerId};
  };
  track.onpointermove=e=>{
    if (!drag || e.pointerId!==drag.id || !e.buttons) return;
    const dx=e.clientX-drag.x;
    if (!swallowClick && Math.abs(dx)<6) return;
    if (!swallowClick) track.setPointerCapture(e.pointerId);
    swallowClick=true;
    track.classList.add('dragging');
    track.scrollLeft=drag.left-dx;
  };
  track.onpointerup=track.onpointercancel=track.onlostpointercapture=()=>{
    if (!drag) return;
    drag=null;
    track.classList.remove('dragging');
    if (swallowClick && step) move(Math.round(track.scrollLeft/step)-padding,true);
  };
  track.onclick=e=>{
    const tile=e.target.closest('.ribbonTile');
    if (!tile || (swallowClick && e.detail)) return;
    const i=wrap(tiles.indexOf(tile)-padding);
    openCollectionPrint(cards[i],tile);
    returnTile=tileFor(i);
    move(i);
  };
  track.addEventListener('wheel',e=>{
    if(e.ctrlKey || Math.abs(e.deltaX)>=Math.abs(e.deltaY)) return;
    const delta=e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?track.clientWidth:1);
    if ((delta<0 && track.scrollLeft<=0) || (delta>0 && track.scrollLeft>=track.scrollWidth-track.clientWidth-1)) return;
    e.preventDefault();
    track.scrollBy({left:delta,behavior:'instant'});
  },{passive:false});
}
const pages=['practice','collection','about'];
function route(){
 const hash=location.hash.slice(1);
 const current=pages.includes(hash)?hash:'practice';
 if(current!=='collection' && printFocus.open) printFocus.close();
 for(const page of pages){
  $(page).hidden=page!==current;
  $(page+'Link').setAttribute('aria-current',page===current?'page':'false');
 }
 if(document.body.classList.contains('sitting'))updateSittingFocus();
}
const aboutImage=$('aboutPrint');
new ResizeObserver(()=>renderCardImage(aboutImage,{art:13,seed:887},aboutImage.parentElement)).observe(aboutImage.parentElement);
document.querySelector('.skip').onclick=event=>{
 event.preventDefault();$('main').focus();
};
window.addEventListener('hashchange',route);
window.addEventListener('storage',e=>{if(!e.key||e.key.startsWith(prefix)){active=read('timer');duration=savedDuration();renderTimer();renderJournal();tick()}});
let view=null,blob=null;
const hostedURL=new URL('https://luciachen0319.github.io/aggie-stillwater/');
if(locale!=='en')hostedURL.searchParams.set('lang',locale);
let revealCard=null, revealImage='', surf=null;
$('reveal').addEventListener('close',()=>{surf?.destroy();surf=null});
$('wallPause').onclick=()=>surf?.toggle();
function showCard(card){
 if(!card)return;
 revealCard=card;revealImage=picture(card,wallpaperWidth);
 const verse=localizedVerse(card.verse);
 $('wallQuote').textContent=quoteMarks(verse.quote);
 $('wallCite').textContent=verse.citation;
 $('edition').textContent=edition(card.art,card.coastPalette);
 $('wallArt').alt=printDescription(card.art);$('wallArt').src=revealImage;
 $('wallSave').disabled=false;$('wallStatus').textContent='';
 if(!$('reveal').open)$('reveal').showModal();
 surf?.destroy();surf=null;
 $('wallSurf').hidden=$('wallPause').hidden=!isMovingTide(card.art);
 if(isMovingTide(card.art)){
  surf=window.shoreMotion($('wallSurf'),card.seed,paused=>{$('wallPause').textContent=t(paused?'Play waves':'Pause waves')},card.coastPalette);
  surf.setSpeed(.5+(card.seed%14)/10);
 }
}
$('readVerse').onclick=()=>openVerse(revealCard,revealImage);
let touchOrigin=null;
$('reveal').addEventListener('touchstart',event=>{
 if(event.target.closest('button')||event.touches.length!==1){touchOrigin=null;return}
 const {clientX,clientY}=event.touches[0];touchOrigin={clientX,clientY};
},{passive:true});
$('reveal').addEventListener('touchend',event=>{
 if(!touchOrigin)return;
 const touch=event.changedTouches[0],dx=touch.clientX-touchOrigin.clientX,dy=touch.clientY-touchOrigin.clientY;
 touchOrigin=null;
 if(Math.abs(dy)>48||dx>48)$('readVerse').click();
},{passive:true});
$('reveal').addEventListener('touchcancel',()=>{touchOrigin=null});
$('wallSave').onclick=async()=>{
 const card=revealCard; $('wallSave').disabled=true;
 try{
  const blob=await window.prepareWallpaper(revealImage,wallpaperWidth);
  if(card===revealCard){window.downloadShareCard(blob,'Stillwater-wallpaper-'+(card.finished||card.date)+'.png');$('wallStatus').textContent=t('Wallpaper ready to save.')}
 }catch{if(card===revealCard)$('wallStatus').textContent=t('Could not save. Try again.')}
 finally{if(card===revealCard)$('wallSave').disabled=false}
};
async function openVerse(card,src){view=card;const v=localizedVerse(card.verse),key=card.date;
 $('resultDate').textContent=dateLabel(key,{month:'long',day:'numeric',year:'numeric'});$('resultDate').dateTime=key;
 $('quote').textContent=quoteMarks(v.quote);$('cite').textContent=v.citation;
 $('reflection').textContent=v.reflection;$('source').href=v.source;
 $('source').textContent=v.credit+' · '+t('Read source ↗');
 $('shareStatus').textContent='';blob=null;$('save').disabled=true;$('share').disabled=true;
 if(!$('result').open)$('result').showModal();$('result').scrollTop=0;
 try{const png=await sharePrint(card,src);if(view===card){blob=png;$('save').disabled=false;$('share').disabled=false}}catch{$('shareStatus').textContent=t('The share image could not be prepared. Close and reopen the card to retry.')}}
function filename(){return 'Stillwater-'+(view.finished||view.date)+'.png'}
$('save').onclick=()=>{if(blob){window.downloadShareCard(blob,filename());$('shareStatus').textContent=t('Your card is ready to save.')}};
$('share').onclick=async()=>{if(!blob)return;try{const file=new File([blob],filename(),{type:'image/png'});if(navigator.canShare?.({files:[file]})){await navigator.share({files:[file],title:t('Stillwater · Daily reflection')});$('shareStatus').textContent=t('Card shared.')}else{window.downloadShareCard(blob,filename());$('shareStatus').textContent=t('Your PNG is ready to post on your favorite platform.')}}catch(e){if(e.name!=='AbortError')$('shareStatus').textContent=t('Use Save PNG to share the image.')}};
route();renderTimer();renderJournal();tick();interval=setInterval(tick,350);document.addEventListener('visibilitychange',()=>{if(!document.hidden)tick()});
