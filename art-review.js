(()=>{
 'use strict';
 const $=id=>document.getElementById(id),lib=window.printCatalogue;
 const records=[],ids=['P','B','S','T','L'],sceneNames=['雨中荷塘','竹徑','枯山水','潮線','山湖'];
 const store='stillwater.art-review.notes.v1';
 let notes={};try{notes=JSON.parse(localStorage.getItem(store)||'{}')}catch{}
 let item,seed,settings,animation;
 const names=['river','moon','garden','lotus'];
 const archiveURL=name=>window.reviewArchive?.[name]||'archive/'+name+'.jpg';
 const observer=new IntersectionObserver(entries=>{
  for(const {target,isIntersecting} of entries)if(isIntersecting){
   observer.unobserve(target);
   const rec=records[Number(target.dataset.index)];
   requestAnimationFrame(()=>{target.src=preview(rec)});
  }
 },{rootMargin:'260px'});
 function preview(rec){
  if(rec.kind==='archive')return archiveURL(rec.name);
  const canvas=rec.kind==='coast'?makeCoastPrint(0,rec.seed,380,276,'Indigo Saffron'):makeStudioPrint(rec.scene,rec.seed,380,276);
  return canvas.toDataURL('image/jpeg',.90);
 }
 function addTile(grid,rec){
  const index=records.push(rec)-1,btn=document.createElement('button'),img=document.createElement('img'),text=document.createElement('span');
  btn.className='tile';img.dataset.index=index;img.alt='';text.textContent=rec.id+' · '+rec.title;
  btn.append(img,text);btn.onclick=()=>open(rec);grid.append(btn);observer.observe(img);
 }
 function group(title){
  const head=document.createElement('h2'),grid=document.createElement('div');head.textContent=title;grid.className='grid';$('catalog').append(head,grid);return grid;
 }
 lib.scenes.forEach((scene,i)=>{
  const grid=group(sceneNames[i]+' · '+scene.name);
  scene.variants.forEach((title,v)=>{
   let initial=1+i*211+v*41,recipe;
   do{recipe=lib.studioRecipe(i,initial++);}while(recipe.type!==v||(i===4&&v===2&&recipe.mode!==1));
   addTile(grid,{id:ids[i]+(v+1),kind:'studio',title,scene:i,variant:v,seed:initial-1});
  });
 });
 addTile(group('動態隱藏款 · Low Tide'),{id:'H1',kind:'coast',title:'Low Tide · 俯視海灘',seed:3809});
 names.forEach(name=>addTile($('archiveGrid'),{id:'A-'+name,title:name+'.jpg',name,kind:'archive'}));
 function options(id,labels,current){
  const el=$(id);el.replaceChildren(...labels.map((s,i)=>new Option(s,String(i))));el.value=String(current);
 }
 function stop(){animation?.destroy();animation=null;$('waves').hidden=true;$('motion').textContent='播放海浪'}
 function refresh(){
  stop();
  const studio=item.kind==='studio',archive=item.kind==='archive';
  const fmt=$('format').value,tall=fmt==='portrait';
  $('frame').classList.toggle('tall',tall);
  const w=tall?1080:1320,h=tall?2160:fmt==='banner'?620:960;
  if(archive)$('art').src=archiveURL(item.name);
  else{
   const canvas=studio?makeStudioPrint(item.scene,seed,w,h,settings):makeCoastPrint(0,seed,w,h,lib.palettes[settings.palette]);
   $('art').src=canvas.toDataURL('image/jpeg',.96);
  }
  $('paper').textContent=studio?'紙紋 · '+lib.stocks[lib.treatments[item.scene][settings.texture][2]]:'';
  const parts=archive?[item.id]:[item.id,'seed '+seed,lib.palettes[settings.palette]];
  if(studio)parts.push(lib.lights[settings.mode],lib.treatments[item.scene][settings.texture][1]);
  if(!archive)parts.push(fmt);
  $('ref').textContent=parts.join(' / ');$('saved').textContent='';$('note').value=notes[$('ref').textContent]||'';
 }
 function open(rec,preset){
  item=rec;seed=preset?.seed??rec.seed;const studio=rec.kind==='studio',archive=rec.kind==='archive';
  settings=studio?lib.studioRecipe(rec.scene,seed):{palette:lib.palettes.indexOf('Indigo Saffron')};
  if(preset)Object.assign(settings,{type:rec.variant,palette:preset.palette,mode:preset.mode,texture:preset.texture});
  $('title').textContent=rec.id+' · '+rec.title;$('art').alt=rec.title;
  $('format').value=rec.kind==='coast'?'portrait':'full';
  for(const id of ['format','palette'])$(id).parentElement.hidden=archive;
  for(const id of ['light','texture'])$(id).parentElement.hidden=!studio;
  $('vary').hidden=archive;$('motion').hidden=rec.kind!=='coast';
  if(!archive)options('palette',lib.palettes,settings.palette);
  if(studio){
   options('light',lib.lights.map((v,i)=>rec.scene===4&&i===1?v+' · 月夜':v),settings.mode);
   options('texture',lib.treatments[rec.scene].map(v=>v[1]),settings.texture);
  }
  $('viewer').showModal();refresh();
 }
 for(const [id,key] of [['palette','palette'],['texture','texture'],['light','mode']])$(id).onchange=()=>{settings[key]=Number($(id).value);refresh()};
 $('format').onchange=refresh;
 $('vary').onclick=()=>{
  seed=crypto.getRandomValues(new Uint32Array(1))[0];
  if(item.kind==='studio'){
   const layout=lib.studioRecipe(item.scene,seed);settings={...layout,type:item.variant,palette:settings.palette,texture:settings.texture,mode:settings.mode};
  }
  refresh();
 };
 $('motion').onclick=()=>{
  if(animation){animation.toggle();return}
  if($('format').value!=='portrait'){$('format').value='portrait';refresh()}
  $('waves').hidden=false;
  animation=shoreMotion($('waves'),seed,paused=>{$('motion').textContent=paused?'播放海浪':'暫停海浪'},lib.palettes[settings.palette]);
  animation.setSpeed(.5+(seed%14)/10);
  if($('motion').textContent==='播放海浪')animation.toggle();
 };
 $('larger').onclick=()=>{
  $('big').src=$('art').src;$('zoom').showModal();$('zoom').scrollTo(0,0);
 };
 $('unzoom').onclick=()=>$('zoom').close();$('close').onclick=()=>$('viewer').close();$('viewer').onclose=stop;
 function list(){
  $('notes').textContent=Object.entries(notes).map(([ref,text])=>ref+'\n'+text).join('\n\n')||'目前沒有回饋。';
  $('copy').disabled=!Object.keys(notes).length;
 }
 $('save').onclick=()=>{
  const ref=$('ref').textContent,value=$('note').value.trim();
  if(value)notes[ref]=value;else delete notes[ref];
  list();try{localStorage.setItem(store,JSON.stringify(notes));$('saved').textContent='已儲存'}catch{$('saved').textContent='本次已記下，請在關閉前複製'}
 };
 $('copy').onclick=async()=>{
  try{await navigator.clipboard.writeText($('notes').textContent);$('msg').textContent='已複製'}catch{
   const range=document.createRange();range.selectNodeContents($('notes'));const sel=window.getSelection();sel.removeAllRanges();sel.addRange(range);$('msg').textContent='已選取清單，可手動複製';
  }
 };
 list();
 // A review link recreates the layout seed and the selected ink, light and texture.
 const params=new URLSearchParams(location.search);
 const requested=records.find(rec=>rec.kind==='studio'&&rec.id===params.get('print'));
 if(requested){
  const seedText=params.get('seed')||'';
  const preset={seed:Number(seedText),palette:lib.palettes.indexOf(params.get('ink')),mode:lib.lights.indexOf(params.get('light')),
   texture:lib.treatments[requested.scene].findIndex(t=>t[0]===params.get('texture'))};
  if(/^\d{1,10}$/.test(seedText)&&preset.seed<=0xffffffff&&Math.min(preset.palette,preset.mode,preset.texture)>=0)open(requested,preset);
 }
})();
