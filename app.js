'use strict';
const $ = id => document.getElementById(id);
const icon = id => '<svg aria-hidden="true" class="icon"><use href="#'+id+'"/></svg>';
const badge = '<span class="badge">'+icon('check')+'</span>';
const money = n => '$'+Math.round(n).toLocaleString('en-AU');
const clamp=(n,a,b)=>Math.max(a,Math.min(n,b));
const gardenAreas = [
  {key:'patio',name:'Patio',point:[.259,.394],crop:[437,465,310],
   options:[['Lounge chairs',1680],['Dining set',2890],['Fire pit lounge',5370],['Open patio',0],['Teak bench',1190]]},
  {key:'feature',name:'Garden feature',point:[.562,.312],crop:[939,420,226],
   options:[['Agave pot',640],['Fountain',3480],['Bird bath',810],['No feature',0],['Lemon tree',970]]},
  {key:'border',name:'Border',point:[.853,.494],crop:[1333,500,202],
   options:[['Mixed greenery',1890],['Native grasses',1560],['Clipped boxwood',2260],['Hydrangeas',2320],['Pink azaleas',2180]]},
  {key:'ground',name:'Ground cover',point:[.692,.69],crop:[1150,740,216],
   options:[['Natural lawn',2680],['Limestone gravel',1840],['Travertine',7940],['Timber decking',9820]]},
  {key:'path',name:'Pathway',point:[.379,.758],crop:[666,777,215],
   options:[['Stepping stones',2170],['Brick paving',3210],['Golden gravel',1380],['Cobblestones',3950]]},
  {key:'planting',name:'Planting',point:[.139,.68],crop:[202,725,270],
   options:[['Daisies & salvia',1450],['Feather grasses',1120],['Agave garden',1590],['Cottage flowers',1780],['Lush ferns',1360]]},
  {key:'hanging',name:'Tree decor',point:[.135,.243],crop:[300,278,245],
   options:[['Bare branches',0],['Woven lantern',310],['Birdhouse',160],['Glass terrariums',270]]},
  {key:'canopy',name:'Feature tree',point:[.83,.235],crop:[1425,210,372],
   options:[['Green maple',0],['Japanese maple',1240],['Cherry blossom',1070],['Olive tree',1480]]}
];
const gardenStyles=[
  ['Coastal',[0,0,0,0,0,0,0,0]],
  ['Native',[1,1,1,1,1,1,0,0]],
  ['Cottage',[4,4,3,0,1,3,0,0]],
  ['Modern',[2,2,2,2,3,2,0,0]]
];
const yards=[
  {key:'grove',name:'Backyard',title:'Garden styles',foundation:3850,prep:'Site preparation & patio base',areas:gardenAreas,styles:gardenStyles,pan:.49},
  {key:'driveway',name:'Front driveway',title:'Driveway styles',foundation:4650,prep:'Excavation & sub-base',pan:.61,
    areas:[
      {key:'paving',name:'Paving',point:[.51,.81],crop:[871,813,224],
       options:[['Block paving',7950],['Herringbone brick',9270],['Limestone slabs',11600],['Granite setts',12800]]},
      {key:'vehicle',name:'Car',point:[.74,.48],crop:[1237,565,332],
       options:[['Charcoal SUV',0],['No car',0],['White sedan',0],['Vintage roadster',0]]},
      {key:'edge',name:'Edge lights',point:[.9,.69],crop:[1550,716,239],
       options:[['Recessed lights',890],['Bollard lights',1380],['LED strip',1790],['No lights',0]]},
      {key:'frontlawn',name:'Front lawn',point:[.249,.749],crop:[435,727,165],
       options:[['Existing lawn',0],['Pea gravel',1190],['Lavender bed',1720],['Slate chips',1380]]},
      {key:'door',name:'Front door',point:[.506,.39],crop:[846,512,214],
       options:[['Forest green',0],['Natural oak',2850],['Classic red',1350],['Navy porthole',2240]]}
    ],styles:[['Classic',[0,0,0,0,0]],['Heritage',[1,1,1,0,0]],['Bright',[2,2,2,0,0]],['Granite',[3,3,3,0,0]]]},
  {key:'firepit',name:'Woodland lounge',title:'Lounge styles',foundation:5780,prep:'Earthworks & terrace',pan:.46,
    areas:[
      {key:'lighting',name:'Lighting',point:[.57,.22],crop:[864,208,240],
       options:[['Festoon lights',490],['Paper lanterns',640],['No overhead lights',0],['Brass lanterns',1190]]},
      {key:'seating',name:'Seating',point:[.29,.415],crop:[485,446,202],
       options:[['Warm linen',3640],['Forest green',3890],['Terracotta',3750],['Midnight blue',4190]]},
      {key:'bowl',name:'Fire pit',point:[.455,.645],crop:[756,520,275],
       options:[['Steel fire bowl',1780],['Stone fire pit',2950],['Linear fire pit',3840],['Coffee table',890]]},
      {key:'clearing',name:'Ground cover',point:[.478,.852],crop:[818,828,205],
       options:[['Existing lawn',0],['Golden gravel',1350],['Creeping thyme',1940],['Bark mulch',780]]},
      {key:'walk',name:'Pathway',point:[.81,.666],crop:[1290,758,208],
       options:[['Stepping stones',0],['Herringbone brick',2650],['Sandstone',3180],['Timber sleepers',1790]]}
    ],styles:[['Ember',[0,0,0,0,0]],['Forest',[1,1,1,0,0]],['Clay',[2,2,2,0,0]],['Twilight',[3,3,3,0,0]]]},
  {key:'kitchen',name:'Outdoor kitchen',title:'Kitchen styles',foundation:7200,prep:'Decking & cabinetry',pan:.55,
    areas:[
      {key:'roof',name:'Pergola',point:[.48,.237],crop:[811,185,252],
       options:[['Natural timber',4680],['White slats',4950],['Charcoal slats',5250],['Canvas shade',3790]]},
      {key:'dining',name:'Furniture',point:[.36,.46],crop:[649,622,505],
       options:[['Teak dining set',2890],['Bistro set',1790],['Sofa lounge',3690],['Lounge chairs',1890]]},
      {key:'grill',name:'Cooking',point:[.79,.392],crop:[1320,470,324],
       options:[['Gas barbecue',2490],['Pizza oven',3370],['Ceramic grill',1980],['Clear worktop',0]]},
      {key:'terrace',name:'Ground cover',point:[.65,.90],crop:[1236,847,153],
       options:[['Existing lawn',0],['Limestone gravel',1180],['Slate chips',1350],['Creeping thyme',1690]]},
      {key:'sidebed',name:'Planting',point:[.08,.591],crop:[107,521,202],
       options:[['Bird of paradise',0],['Hydrangeas',720],['Hibiscus',610],['Blue agave',840]]}
    ],styles:[['Tropical',[0,0,0,0,0]],['Riviera',[1,1,1,0,0]],['Urban',[2,2,2,0,0]],['Breeze',[3,3,3,0,0]]]}
];
yards.push(...newSpaces);
const same = (a,b) => a.length===b.length&&a.every((n,i)=>n===b[i]);
function valid(data,list=areas) {
  return Array.isArray(data)&&data.length===list.length&&data.every((n,i)=>Number.isInteger(n)&&list[i].options[n]);
}
const storageKey = y => y.key==='grove'?'grove-design':'grove-design-'+y.key;
let lastYard;
try{lastYard=localStorage.getItem('grove-yard');}catch{}
for(const y of yards){
  y.selection=y.styles[0][1];
  y.undo=[];y.redo=[];
  try{
    const saved=JSON.parse(localStorage.getItem(storageKey(y)));
    // Original saves predate the last two controls on each yard.
    if(Array.isArray(saved) && saved.length===y.areas.length-2)saved.push(0,0);
    if(valid(saved,y.areas))y.selection=saved;
  }catch{}
}
let yard, areas, styles, foundation, chosen, historyStack, future, active=-1,preview=false;
let markers=[],styleButtons=[],pan,drag=null;
const total = choices => choices.reduce((sum,id,i)=>sum+areas[i].options[id][1],foundation);
const cover=y=>y.key==='grove'?url('backyard-cover.webp'):thumbnail(y,0);
const thumbnail=(y,i)=>url((y.key==='grove'?'':y.key+'-')+'style-'+i+'.webp');
const reduced=matchMedia('(prefers-reduced-motion:reduce)');
const bottomSheet={get matches(){return matchMedia('(max-width:700px),(max-aspect-ratio:4/5)').matches&&!matchMedia('(max-height:600px) and (orientation:landscape)').matches;}};
const W=1672,H=941;
const makeCanvas=(w=W,h=H)=>Object.assign(document.createElement('canvas'),{width:w,height:h});
const scene=$('scene'),ctx=scene.getContext('2d');
const images=new Map();
function url(name){return 'images/'+name;}
function photo(name){
  if(!images.has(name)){
    const image=new Image();
    image.src=url(name);
    images.set(name,image.decode().then(()=>image,error=>{images.delete(name);throw error;}));
  }
  return images.get(name);
}
function loadScene(state,y=yard) {
  return Promise.all([photo(y.key+'.webp'), ...state.map((id,i)=>{
    const file=parts[y.areas[i].key].files[id];
    return file?photo(file):null;
  })]);
}
function compose(canvas,[garden,...tiles],y=yard) {
  const context=canvas.getContext('2d');
  context.drawImage(garden,0,0);
  tiles.forEach((tile,i)=>{
    if(tile){
      const rect=parts[y.areas[i].key];
      context.drawImage(tile,rect.left,rect.top);
    }
  });
  return canvas;
}
async function paint(canvas,state,y=yard) {
  return compose(canvas,await loadScene(state,y),y);
}

// The canvas underneath is always the new design. Only the opacity of the
// previous frame animates, so the browser can blend the two without repainting.
// A narrow strip above the static pool lets highlights drift without repainting
// the entire garden. Keep the original canvas still for exports and crossfades.
const ripples=makeCanvas(W,288);
ripples.setAttribute('aria-hidden','true');
Object.assign(ripples.style,{position:'absolute',left:'0',top:550/H*100+'%',width:'100%',height:288/H*100+'%'});
$('photo').append(ripples);
ripples.className='ripples';
const surface=ripples.getContext('2d');
let waterFrame;
function animateWater(){
  cancelAnimationFrame(waterFrame);
  ripples.hidden=renderedYard?.key!=='pool'||reduced.matches||document.hidden;
  if(ripples.hidden)return;
  let last=-100;
  function wave(now){
    waterFrame=requestAnimationFrame(wave);
    if(now-last<40)return;
    last=now;
    const t=now/1000;
    // Sample the original caustics on each frame. Ease the displacement down
    // at the pool edge and leave the entry steps and spillways stationary.
    for(let row=0;row<288;row+=4){
      const strength=Math.sin(Math.PI*row/288);
      const offset=strength*(1.75*Math.sin(t*1.84+row*.045)+.94*Math.sin(row*.092-t*1.49));
      surface.drawImage(scene,offset+4,550+row,W-8,4,4,row,W-8,4);
    }
  }
  waterFrame=requestAnimationFrame(wave);
}
document.addEventListener('visibilitychange',animateWater);
reduced.addEventListener?.('change',animateWater);

const previous=makeCanvas();
previous.setAttribute('aria-hidden','true');
Object.assign(previous.style,{position:'absolute',inset:'0',width:'100%',height:'100%',opacity:'0'});
$('photo').append(previous);
const previousCtx=previous.getContext('2d');
let fade, requested, rendered, revision=0;
let priceFrame, priceTarget, shownPrice=0, renderedYard, requestedYard;
function price(state,duration) {
  const target=total(state);
  if(target===priceTarget)return;
  priceTarget=target;
  cancelAnimationFrame(priceFrame);
  const initial=shownPrice, start=performance.now();
  function update(now) {
    const t=duration&&!reduced.matches?clamp((now-start)/duration,0,1):1;
    shownPrice=target+(initial-target)*(1-t)**3;
    const value=money(shownPrice);
    if($('price').textContent!==value) {
      $('price').textContent=value;
      if($('picker-total'))$('picker-total').textContent=value+' AUD';
    }
    if(t<1)priceFrame=requestAnimationFrame(update);
  }
  update(start);
}
async function display(state) {
  if(requestedYard===yard && same(requested,state))return;
  requestedYard=yard;
  requested=state;
  const token=++revision;
  let images;
  try{images=await loadScene(state);}
  catch{
    if(token!==revision)return;
    requestedYard=null;
    popup('Image unavailable','<p>Check your connection and try loading the yard again.</p><button class="primary" id="retry">Retry</button>',false);
    $('retry').onclick=()=>{$('dialog').close();display(chosen);};
    return;
  }
  if(token!==revision || (renderedYard===yard && same(rendered,state)))return;
  const switching=rendered && renderedYard!==yard;
  const changed=switching?2:rendered?state.filter((id,i)=>id!==rendered[i]).length:0;
  const animate=changed && !reduced.matches && previous.animate;
  const duration=switching?800:changed>1?720:540;

  if(fade) {
    // Freeze an interrupted transition at its current eased opacity. Restarting
    // from the last selected option would flash when scrubbing through previews.
    const progress=fade.effect.getComputedTiming().progress ?? 1;
    if(animate && progress<1) {
      ctx.globalAlpha=1-progress;
      ctx.drawImage(previous,0,0);
      ctx.globalAlpha=1;
    }
    fade.cancel();
    fade=null;
  }
  if(animate)previousCtx.drawImage(scene,0,0);
  compose(scene,images);
  rendered=state;renderedYard=yard;
  animateWater();
  if(animate) {
    const transition=previous.animate([{opacity:1},{opacity:0}],{
      duration,easing:'cubic-bezier(.24,.08,.22,1)'
    });
    fade=transition;
    transition.onfinish=()=>{if(fade===transition)fade=null;};
  }
}
let hoverTimer;
function show(state) {
  clearTimeout(hoverTimer);
  const multiple=requestedYard!==yard || state.filter((id,i)=>id!==requested[i]).length>1;
  price(state,requested?(multiple?540:410):0);
  display(state);
}
function sync(){
  show(chosen);
  $('back').disabled=!historyStack.length;
  $('forward').disabled=!future.length;
  styleButtons.forEach((el,i)=>el.setAttribute('aria-pressed',same(styles[i][1],chosen)));
  markers.forEach((el,i)=>{
    const title=areas[i].name+' · '+areas[i].options[chosen[i]][0];
    el.setAttribute('aria-label',title);
    el.setAttribute('data-option',areas[i].options[chosen[i]][0]);
  });
  scene.setAttribute('aria-label',yard.name+' with '+chosen.map((n,i)=>areas[i].options[n][0].toLowerCase()).join(', '));
  if(active>=0)Array.from($('options').children).forEach((el,i)=>el.setAttribute('aria-pressed',chosen[active]===i));
}
function commit(state){
  if(!same(chosen,state)){
    historyStack.push(chosen);
    future.length=0;
    chosen=state;
  }
  sync();
}
function travel(source,destination){
  if(!source.length)return;
  closePicker();
  destination.push(chosen);chosen=source.pop();sync();
}
$('back').onclick=()=>travel(historyStack,future);
$('forward').onclick=()=>travel(future,historyStack);
$('revert').onclick=()=>{closePicker();commit(styles[0][1]);};
function addButton(target,cls,html){
  const button=document.createElement('button');
  button.className=cls;button.innerHTML=html;$(target).append(button);return button;
}
function withPreview(el,getState) {
  function queue(state,delay) {
    clearTimeout(hoverTimer);
    if(reduced.matches)show(state);
    else hoverTimer=setTimeout(()=>show(state),delay);
  }
  // Ignore incidental flyovers. A neighbouring row takes over the pending
  // preview without returning to the committed design in the gap between rows.
  el.onpointerenter=e=>{if(e.pointerType==='mouse')queue(getState(),65);};
  el.onpointerleave=e=>{
    if(e.pointerType==='mouse' && !el.closest?.('[hidden]'))queue(chosen,105);
  };
  let keyboardPreview=false;
  el.onfocus=()=>{
    keyboardPreview=el.matches(':focus-visible');
    if(keyboardPreview)show(getState());
  };
  el.onblur=()=>{if(keyboardPreview)queue(chosen,85);keyboardPreview=false;};
}
function switchYard(next){
  if(next===yard)return;
  if(yard){
    closePicker();
    yard.selection=chosen;
  }
  yard=next;
  document.title=yard.name+' · Grove Landscapes';
  ({areas,styles,foundation,selection:chosen,undo:historyStack,redo:future,pan}=yard);
  $('yard-switch').setAttribute('aria-label','Choose yard, current yard '+yard.name);
  $('style-title').innerHTML=icon('layers')+yard.title;
  $('styles').replaceChildren();
  $('markers').replaceChildren();
  buildControls();
  sync();layout();
  if(renderedYard && !reduced.matches && $('markers').animate){
    $('markers').animate([{opacity:0},{opacity:1}],{duration:440,easing:'ease-out'});
  }
}
function buildControls(){
  styleButtons=styles.map(([name,state],i)=>{
    const el=addButton('styles','style','<span class="thumb"><img alt="" src="'+thumbnail(yard,i)+'">'+badge+'</span>'+name);
    withPreview(el,()=>state);
    el.onclick=()=>{closePicker();commit(state);};
    return el;
  });
  markers=areas.map((area,i)=>{
    const el=addButton('markers','marker','<span class="circle">'+icon('plus')+'</span><span class="name">'+area.name+'</span>');
    el.setAttribute('aria-controls','picker');el.setAttribute('aria-expanded','false');
    el.onclick=e=>active===i?closePicker():openPicker(i,e.detail===0);
    return el;
  });
}

$('yard-switch').onclick=()=>{
  popup('Choose a space','<div id="yards"></div>');
  for(const y of yards){
    const btn=addButton('yards','yard','<span><img alt="" src="'+cover(y)+'">'+badge+'</span>'+y.name);
    btn.setAttribute('aria-pressed',y===yard);
    btn.onpointerenter=btn.onfocus=()=>{loadScene(y.selection,y).catch(()=>{});};
    btn.onclick=()=>{
      $('dialog').close();
      switchYard(y);
      // A scene link is shareable. Saved choices remain private to this browser.
      try{history.replaceState(null,'','#'+y.key);}catch{}
    };
  }
};
function closePicker(restoreFocus=false){
  if(active<0)return;
  const button=markers[active];
  active=-1;
  button.setAttribute('aria-expanded','false');
  $('markers').classList.remove('open');
  $('designer').classList.remove('editing');
  $('picker').hidden=true;
  show(chosen);layout();
  if(restoreFocus)button.focus({preventScroll:true});
}
async function swatch(el,i,id){
  const file=parts[areas[i].key].files[id];
  const [cx,cy,size]=areas[i].crop,rect=parts[areas[i].key];
  let garden,tile;
  try{[garden,tile]=await Promise.all([photo(yard.key+'.webp'),file?photo(file):null]);}
  catch{return;}
  const g=el.getContext('2d');
  g.scale(112/size,112/size);
  g.translate(size/2-cx,size/2-cy);
  g.drawImage(garden,0,0);
  if(tile)g.drawImage(tile,rect.left,rect.top);
}
function selectOption(i,id){const copy=chosen.slice();copy[i]=id;return copy;}
function openPicker(i,keyboard){
  closePicker();active=i;
  const area=areas[i];
  $('picker-title').textContent=area.name;
  $('options').replaceChildren();
  area.options.forEach(([name,cost],id)=>{
    const el=addButton('options','option','<canvas width="112" height="112" aria-hidden="true"></canvas><span>'+name+'<small>'+(area.key==='vehicle'?'Preview only':money(cost))+'</small></span>'+badge);
    swatch(el.firstChild,i,id);
    el.setAttribute('aria-pressed',chosen[i]===id);
    withPreview(el,()=>selectOption(i,id));
    el.onclick=()=>commit(selectOption(i,id));
  });
  $('markers').classList.add('open');
  $('designer').classList.add('editing');
  markers[i].setAttribute('aria-expanded','true');
  $('picker').hidden=false;$('picker').scrollTop=0;
  if(bottomSheet.matches)pan=area.point[0];
  layout();
  if(keyboard)$('options').children[chosen[i]].focus({preventScroll:true});
}
$('close-picker').onclick=()=>closePicker(true);
document.addEventListener('pointerdown',e=>{
  if(!e.target.closest('#picker,.marker'))closePicker();
});

function layout(){
  const w=innerWidth,h=innerHeight,small=bottomSheet.matches;
  const dock=$('dock').getBoundingClientRect();
  const usable=small&&!preview?($('dock').offsetTop ?? dock.top)+24:h;
  const ph=Math.max(usable,w/2.12);
  const pw=Math.max(w,ph*(small?1.49:1.55));
  const x=clamp(w/2-pan*pw,w-pw,0),y=(usable-ph)*(yard.key==='pool' ? .85 : .47);
  Object.assign($('photo').style,{width:pw+'px',height:ph+'px',transform:'translate3d('+x+'px,'+y+'px,0)'});
  $('stage').style.cursor=pw>w+2?'grab':'default';
  const headerBottom=document.querySelector('header').getBoundingClientRect().bottom;
  const stylesRight=document.querySelector('.styles').getBoundingClientRect().right;
  const estimateLeft=document.querySelector('.estimate').getBoundingClientRect().left;
  const placed=[];
  markers.forEach((el,i)=>{
    const [u,v]=areas[i].point;
    const half=el.offsetWidth/2;
    const left=clamp(x+u*pw,half+14,w-half-14);
    const overDock=small||left<stylesRight+half+8||left>estimateLeft-half-8;
    const minY=headerBottom+30, maxY=overDock&&!preview?dock.top-31:usable-30;
    const target=clamp(y+v*ph,minY,maxY);
    // Panning can pin multiple offscreen markers to the same edge. Keep
    // each tap target reachable, moving it only as far as necessary.
    const gap=h<500?40:49;
    const nearby=placed.filter(p=>Math.abs(p.left-left)<p.half+half+12);
    const slots=[target,...nearby.flatMap(p=>[p.top-gap,p.top+gap])];
    const top=slots.filter(t=>t>=minY && t<=maxY && nearby.every(p=>Math.abs(t-p.top)>=gap-.1))
      .sort((a,b)=>Math.abs(a-target)-Math.abs(b-target))[0]??target;
    placed.push({left,half,top});
    el.style.left=left+'px';el.style.top=top+'px';
  });
  const menu=$('picker');
  if(active<0)return;
  menu.style.minHeight=small?Math.min($('dock').offsetHeight,h*.45)+'px':'';
  if(small){menu.style.left='';menu.style.top='';menu.style.transformOrigin='bottom center';return;}
  const anchor=markers[active];
  const left=parseFloat(anchor.style.left),top=parseFloat(anchor.style.top);
  const width=menu.offsetWidth,height=menu.offsetHeight;
  const placeRight=left+width+48<w && (left<w*.5 || left-width<48);
  // Give the selected feature room beside its menu, including wide patio sets.
  const rect=parts[areas[active].key];
  const near=areas[active].key==='ground'?x+pw*.56:x+rect.left*pw/W;
  const far=areas[active].key==='path'?x+pw*.50:x+(rect.left+rect.width)*pw/W;
  let posX=placeRight?left+40:left-width-40;
  if(placeRight && far+width+24<w)posX=Math.max(posX,far+10);
  if(!placeRight && near>width+24)posX=Math.min(posX,near-width-10);
  posX=clamp(posX,12,w-width-12);
  const minY=document.querySelector('header').getBoundingClientRect().bottom+8;
  const overDock=posX<document.querySelector('.styles').getBoundingClientRect().right+8 ||
      posX+width>document.querySelector('.estimate').getBoundingClientRect().left-8;
  const limit=overDock && dock.top-height-10>=minY?dock.top-10:h-12;
  const posY=clamp(top-height/2,minY,limit-height);
  menu.style.left=posX+'px';menu.style.top=posY+'px';
  menu.style.transformOrigin=(placeRight?'left ':'right ')+clamp(top-posY,0,height)+'px';
}
addEventListener('resize',layout);
$('stage').addEventListener('pointerdown',e=>{
  if(e.target.closest('button') || $('photo').offsetWidth<=innerWidth)return;
  const width=$('photo').offsetWidth;
  drag={x:e.clientX,pan:(innerWidth/2-$('photo').getBoundingClientRect().left)/width};
  $('stage').classList.add('dragging');
  $('stage').setPointerCapture(e.pointerId);
});
$('stage').onpointermove=e=>{
  if(!drag)return;
  const width=$('photo').offsetWidth;
  pan=clamp(drag.pan+(drag.x-e.clientX)/width,innerWidth/(2*width),1-innerWidth/(2*width));layout();
};
$('stage').onlostpointercapture=()=>{drag=null;$('stage').classList.remove('dragging');};
function togglePreview(){
  closePicker();show(chosen);preview=!preview;
  $('designer').classList.toggle('preview',preview);
  $('exit').hidden=!preview;
  layout();
  (preview?$('exit'):$('preview')).focus({preventScroll:true});
}
$('preview').onclick=$('exit').onclick=togglePreview;
document.addEventListener('keydown',e=>{
  if($('dialog').open)return;
  if(e.key==='Escape'){if(preview)togglePreview();else closePicker(true);}
  if(preview)return;
  if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='z'){
    e.preventDefault();(e.shiftKey?$('forward'):$('back')).click();
  }
});
function popup(title,body,restore=true){
  if(restore){closePicker();show(chosen);}
  $('dialog-title').textContent=title;
  $('content').innerHTML=body;
  $('dialog').showModal();
}
$('dismiss').onclick=()=>$('dialog').close();
$('dialog').onclick=e=>{
  const r=$('dialog').getBoundingClientRect();
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)$('dialog').close();
};
function brief(){
  return ['Hello,','Could you please quote for this design?','Project: '+yard.name,'',...chosen.map((n,i)=>areas[i].name+' — '+areas[i].options[n][0]),'','Indicative budget: '+money(total(chosen))+' AUD','','Site address: ','Preferred start date: ','Contact details: '].join('\n');
}
function download(href,name){
  const link=document.createElement('a');link.href=href;link.download=name;
  document.body.append(link);link.click();link.remove();
}
$('save').onclick=async()=>{
  const selection=chosen.slice();
  let message='Download your design image and selections.';
  try{localStorage.setItem(storageKey(yard),JSON.stringify(selection));localStorage.setItem('grove-yard',yard.key);message='Saved in this browser. Your design will reopen the next time you visit.';}catch{}
  popup('Save design','<div id="snapshot"></div><p>'+message+'</p><button class="primary" id="picture" disabled>'+icon('download')+'Download image</button><button class="secondary" id="list">Download selections</button>');
  const snapshot=$('snapshot');
  const canvas=await paint(makeCanvas(),selection);
  if(snapshot!==$('snapshot'))return;
  snapshot.append(canvas);
  if(!$('picture'))return;
  $('picture').disabled=false;
  $('picture').onclick=()=>download(canvas.toDataURL('image/jpeg',.97),'Grove-'+yard.key+'.jpg');
  $('list').onclick=()=>download('data:text/plain;charset=utf-8,'+encodeURIComponent('Grove Landscapes — '+yard.name+'\n\n'+costs().map(([name,value,detail])=>name+(detail?' — '+detail:'')+'   '+money(value)+' AUD').join('\n')),'Grove-selections.txt');
};
function costs(){
  return [[yard.prep,foundation],...chosen.map((id,i)=>[areas[i].name,areas[i].options[id][1],areas[i].options[id][0]]),['Indicative total (AUD)',total(chosen)]];
}
$('details').onclick=()=>{
  popup('Estimate breakdown',costs().map(([label,cost,detail])=>'<div class="cost"><span>'+label+(detail?'<small>'+detail+'</small>':'')+'</span><span>'+money(cost)+'</span></div>').join('')+'<p>Sample prices in Australian dollars. Final costs depend on site measurements, materials and labour.</p><button id="request" class="primary">Request a quote</button>');
  $('request').onclick=()=>{$('dialog').close();$('quote').click();};
};
$('quote').onclick=async()=>{
  popup('Request a quote','<div id="summary"></div><p>Share your '+yard.name.toLowerCase()+' choices and '+money(total(chosen))+' AUD estimate with a landscaper. Add their email address and your site details to the draft before sending.</p><a id="draft" class="primary">'+icon('mail')+'Open email draft</a><button id="copy" class="secondary">Copy request</button>');
  const text=brief();
  $('draft').href='mailto:?subject='+encodeURIComponent(yard.name+' quote request')+'&body='+encodeURIComponent(text);
  $('copy').onclick=async()=>{
    try{await navigator.clipboard.writeText(text);$('copy').textContent='Request copied';}
    catch{const input=document.createElement('textarea');input.value=text;input.rows=8;input.style.width='100%';$('copy').replaceWith(input);input.select();}
  };
  const summary=$('summary');
  const thumb=await paint(makeCanvas(),chosen);
  summary.append(thumb);
};
function openAddress(){
  const key=location.hash.slice(1);
  const selected=yards.find(y=>y.key===key)||yards.find(y=>y.key===lastYard)||yards[0];
  if($('dialog').open)$('dialog').close();
  switchYard(selected);
}
addEventListener('hashchange',openAddress);
openAddress();
