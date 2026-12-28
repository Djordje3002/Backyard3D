// No browser needed. Exercise the offline scripts with lightweight DOM and canvas stand-ins.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const html=fs.readFileSync(__dirname+'/Backyard3D.html','utf8');
const script=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]).join('\n');
const store=new Map();
function run(width,height,motion=false,hash=''){
  const transitions=[], timers=new Map(), blends=[];
  let timerId=0;
  function flush(){for(const [id,cb] of timers){timers.delete(id);cb();}}
  const elements=new Map();
  const rect={top:height-172,bottom:94,right:434,left:width-230,width:40,height:40};
  class El{
    constructor(){this.children=[];this.style={};this.classList={add(){},remove(){},toggle(){}};this.offsetWidth=42;this.offsetHeight=42}
    setAttribute(k,v){this[k]=v}
    getBoundingClientRect(){return rect}
    showModal(){this.open=true}
    close(){this.open=false}
    append(el){this.children.push(el)}
    get firstChild(){return this.children[0]||new El()}
    set innerHTML(str){for(const m of str.matchAll(/id="([\w-]+)"/g))elements.set(m[1],new El())}
    replaceChildren(){this.children=[]}
    click(){if(!this.disabled)this.onclick({detail:1})}
    animate(frames,timing){
      const animation={frames,timing,cancelled:false,cancel(){this.cancelled=true;},
        effect:{getComputedTiming:()=>({progress:.35})}};
      transitions.push(animation);
      return animation;
    }
    getContext(){return {globalAlpha:1,save(){},restore(){},fillRect(){},clearRect(){},createRadialGradient(){return {addColorStop(){}}},createLinearGradient(){return {addColorStop(){}}},drawImage(img){assert(img);if(this.globalAlpha<1)blends.push(this.globalAlpha)},scale(){},translate(){}}}
    focus(){}
    addEventListener(){}
  }
  for(const m of html.matchAll(/id="([\w-]+)"/g))elements.set(m[1],new El());
  const scope={console,performance,location:{hash,href:'https://djordje3002.github.io/Backyard3D/'+hash},innerWidth:width,innerHeight:height,
    clearTimeout:id=>timers.delete(id),setTimeout:cb=>{timers.set(++timerId,cb);return timerId;},
    requestAnimationFrame:fn=>{fn(performance.now()+1000);return 1;},
    document:{getElementById:id=>elements.get(id),createElement:()=>new El(),addEventListener(){},querySelector:()=>new El()},
    matchMedia:q=>({matches:(!motion&&q.includes('reduced-motion'))||q.includes('max-width:700')&&width<=700}),
    localStorage:{getItem:k=>store.get(k),setItem:(k,v)=>store.set(k,v)},
    cancelAnimationFrame(){},addEventListener(){},
    Image:class{async decode(){assert(this.src.startsWith('data:image/webp;base64,'))}}
  };
  vm.createContext(scope);
  vm.runInContext(script+'\n globalThis.test={yards,designLink,compare:()=>comparison,night:()=>night,current:()=>({yard,markers,styleButtons,renderedYard,rendered}),areas,styles,total,parts,imagesInline,markers,styleButtons,valid,chosen:()=>chosen,preview:()=>preview,$}',scope);
  return {...scope.test,transitions,flush,blends};
}
(async()=>{
 const t=run(1440,900),{$,areas,parts,styles,imagesInline}=t;
 let count=0,low=Infinity,high=0;
 function test(state=[]){
   const index=state.length;
   if(index<areas.length){areas[index].options.forEach((_,j)=>test([...state,j]));return}
   const value=t.total(state);
   assert(t.valid(state));assert(Number.isFinite(value));low=Math.min(low,value);high=Math.max(high,value);count++;
 }
 test();assert.equal(count,160000);
 // Ensure every asset in the portable version can also be served locally.
 const serve=require('./serve.cjs');
 for(const [name,url] of Object.entries(imagesInline)){
   let code,sent;
   const response={writeHead(status){code=status;return this;},end(bytes){sent=bytes;}};
   await serve({url:'/images/'+name,method:'GET'},response);
   assert.equal(code,200,name);
   assert.equal(sent.toString('base64'),url.split(',')[1],name);
 }
 const names=new Set();
 for(const a of areas){
   const tile=parts[a.key];
   assert.equal(tile.files.length,a.options.length);
   assert(tile.left>=0&&tile.left+tile.width<=1672&&tile.top>=0&&tile.top+tile.height<=941);
   for(const f of tile.files.filter(Boolean)){
     const bytes=Buffer.from(imagesInline[f].split(',')[1],'base64');
     assert(bytes.equals(fs.readFileSync(__dirname+'/images/'+f)));
     assert.equal(bytes.toString('ascii',12,16),'VP8X');
     assert.equal(bytes.readUIntLE(24,3)+1,tile.width);
     assert.equal(bytes.readUIntLE(27,3)+1,tile.height);
     names.add(f);
   }
 }
 assert.equal(names.size,28);
 for(const [i,el] of t.markers.entries()){
   el.click();
   assert.equal($('options').children.length,areas[i].options.length);
   for(const [j,b] of $('options').children.entries()){
     const expected=Array.from(t.chosen());expected[i]=j;
     b.onpointerenter({pointerType:'mouse'});b.click();b.onpointerleave({pointerType:'mouse'});
     assert.deepEqual(Array.from(t.chosen()),expected);assert.equal(t.total(expected),Number($('price').textContent.replace(/\D/g,'')));
   }
   $('close-picker').click();
 }
 const prev=t.chosen();$('back').click();assert.notEqual(prev,t.chosen());$('forward').click();assert.equal(prev,t.chosen());
 for(const [i,btn] of t.styleButtons.entries()){btn.click();assert.equal(t.chosen(),styles[i][1])}
 $('preview').click();assert(t.preview());$('exit').click();assert(!t.preview());
 $('details').click();assert($('dialog').open);$('request').click();assert($('draft').href.startsWith('mailto:'));$('dismiss').click();
 await $('save').onclick();assert(!$('picture').disabled);
 const mobile=run(390,844);
 assert.deepEqual(Array.from(mobile.chosen()),Array.from(t.chosen()));
 mobile.$('revert').click();assert.equal(mobile.chosen(),mobile.styles[0][1]);
 mobile.markers.forEach((b,i)=>{b.click();mobile.$('options').children[1].click();assert.equal(mobile.chosen()[i],1);mobile.$('close-picker').click()});
 // Test fast mouse travel, interruptions and settling without a real-time clock.
 assert.equal(t.transitions.length,0,'Reduced motion must skip animation');
 store.clear();
 const live=run(1440,900,true);
 const tick=()=>new Promise(resolve=>setImmediate(resolve));
 const mouse={pointerType:'mouse'};
 await tick();
 live.markers[0].click();
 const [,dining,fire]=live.$('options').children;
 dining.onpointerenter(mouse);
 dining.onpointerleave(mouse);
 fire.onpointerenter(mouse);
 live.flush();await tick();
 assert.equal(live.transitions.length,1,'Skip options crossed in passing');
 assert.equal(live.$('price').textContent,'$18,050');
 fire.onpointerleave(mouse);
 dining.onpointerenter(mouse);
 live.flush();await tick();
 assert(live.transitions[0].cancelled);
 assert.deepEqual(live.blends,[.65],'Carry the visible blend into the next preview');
 assert.equal(live.$('price').textContent,'$15,570');
 dining.click();dining.onpointerleave(mouse);live.flush();await tick();
 assert.equal(live.transitions.length,2,'Clicking the preview should not restart it');
 live.$('close-picker').click();
 live.styleButtons[3].click();await tick();
 assert(live.transitions[2].timing.duration>live.transitions[1].timing.duration);
 live.$('back').click();await tick();
 assert.equal(live.$('price').textContent,'$15,570');
 // Identical option indexes in different yards must still repaint.
 store.clear();
 const multi=run(390,844);
 function switchTo(t,index){
   t.$('yard-switch').click();
   const buttons=t.$('yards').children;
   assert.equal(buttons.length,t.yards.length);
   buttons[index].click();
   assert.equal(t.current().yard,t.yards[index]);
 }
 const gallery=multi.yards;
 for(let n=1;n<gallery.length;n++){
   const y=gallery[n];
   switchTo(multi,n);
   await tick();
   const state=multi.current();
   assert.equal(state.renderedYard,y);
   assert.equal(state.markers.length,y.areas.length);
   assert.equal(state.styleButtons.length,4);
   for(const [i,a] of y.areas.entries()){
     const tile=parts[a.key];
     assert.equal(tile.files.length,4);
     assert.equal(a.options.length,4);
     assert(tile.left>=0&&tile.left+tile.width<=1672&&tile.top>=0&&tile.top+tile.height<=941);
     for(const f of tile.files.filter(Boolean)){
       const bytes=Buffer.from(imagesInline[f].split(',')[1],'base64');
       assert(bytes.equals(fs.readFileSync(__dirname+'/images/'+f)));
       assert.equal(bytes.readUIntLE(24,3)+1,tile.width);
       assert.equal(bytes.readUIntLE(27,3)+1,tile.height);
     }
     state.markers[i].click();
     for(const [j,b] of multi.$('options').children.entries()){
       b.click();await tick();
       assert.equal(multi.current().rendered[i],j);
     }
     multi.$('close-picker').click();
   }
   for(let code=0;code<4**y.areas.length;code++){
     const selection=y.areas.map((_,i)=>Math.floor(code/4**i)%4);
     assert(multi.valid(selection));
     assert.equal(multi.total(selection),selection.reduce((v,x,i)=>v+y.areas[i].options[x][1],y.foundation));
     count++;
   }
   for(const [i,btn] of state.styleButtons.entries()){
     btn.click();await tick();
     assert.deepEqual(Array.from(multi.current().rendered),Array.from(y.styles[i][1]));
   }
   multi.$('revert').click();
   state.styleButtons[1+(n-1)%3].click();
   await multi.$('save').onclick();
   multi.$('dismiss').click();
   multi.$('quote').click();
   assert(decodeURIComponent(multi.$('draft').href).includes(y.name));
   multi.$('dismiss').click();
 }
 assert.equal(gallery.length,7);
 assert.equal(count,1539328);
 for(const y of gallery){
   for(let i=0;i<4;i++)assert(imagesInline[(y.key==='grove'?'':y.key+'-')+'style-'+i+'.webp']);
   assert(imagesInline[y.key+'.webp']);
   assert.equal(run(390,844,false,'#'+y.key).current().yard.key,y.key);
 }
 const restored=run(1440,900);
 assert.equal(restored.current().yard.key,gallery.at(-1).key);
 for(let n=1;n<gallery.length;n++){
   const expected=Array.from(gallery[n].styles[1+(n-1)%3][1]);
   switchTo(restored,n);
   assert.deepEqual(Array.from(restored.chosen()),expected);
   switchTo(multi,n);
   assert.deepEqual(Array.from(multi.chosen()),expected);
   multi.$('back').click();
   assert.deepEqual(Array.from(multi.chosen()),Array.from(gallery[n].styles[0][1]));
   multi.$('forward').click();
   assert.deepEqual(Array.from(multi.chosen()),expected);
 }
 switchTo(live,2);switchTo(live,1);switchTo(live,3);await tick();
 assert.equal(live.current().renderedYard.key,'kitchen');
 assert.equal(live.transitions.at(-1).timing.duration,800);
 assert.equal(multi.transitions.length,0);
 // Older saves must retain their choices, including unmodified styles.
 store.clear();
 store.set('grove-design',JSON.stringify([4,3,2,1,0,2]));
 store.set('grove-design-kitchen',JSON.stringify([3,2,1]));
 const old=run(390,844);
 assert.deepEqual(Array.from(old.chosen()),[4,3,2,1,0,2,0,0]);
 switchTo(old,3);
 assert.deepEqual(Array.from(old.chosen()),[3,2,1,0,0]);
 old.current().markers[3].click();
 old.$('options').children[2].click();
 old.$('close-picker').click();
 await old.$('save').onclick();
 assert.deepEqual(Array.from(run(390,844).chosen()),[3,2,1,2,0]);
 // Migrate v1.1 saves without shifting any material or changing the estimate.
 for(const y of gallery.slice(-3)){
   store.clear();
   const state=Array.from(y.styles[2][1]).slice(0,-3);
   store.set('grove-design-'+y.key,JSON.stringify(state));
   const previous=run(390,844,false,'#'+y.key);
   assert.deepEqual(Array.from(previous.chosen()),[...state,0,0,0]);
   assert.equal(previous.total(previous.chosen()),state.reduce((cost,x,i)=>cost+y.areas[i].options[x][1],y.foundation));
   const button=previous.current().styleButtons[3];
   button.click();
   previous.$('night').click();await tick();
   assert(previous.night());
   const url=previous.designLink();
   const linked=run(1440,900,false,url.slice(url.indexOf('#')));await tick();
   assert.equal(linked.current().yard.key,y.key);
   assert.deepEqual(Array.from(linked.chosen()),Array.from(y.styles[3][1]));
   assert(linked.night());
   linked.$('compare').click();await tick();
   assert(linked.compare()&&linked.preview()&&!linked.$('comparison').hidden);
   linked.$('wipe').value='77';linked.$('wipe').oninput();
   assert.equal(linked.$('original-frame').style.clipPath,'inset(0 23% 0 0)');
   linked.$('exit').click();
   assert(!linked.compare()&&!linked.preview());
   linked.$('elements').click();
   assert.equal(linked.$('catalog').children.length,y.areas.length);
   linked.$('catalog').children.at(-1).click();
   assert.equal(linked.$('picker-title').textContent,y.areas.at(-1).name);
   linked.$('close-picker').click();
   await linked.$('save').onclick();
   assert(run(390,844).night());
   assert.deepEqual(Array.from(run(390,844,false,'#'+y.key+'/999/night').chosen()),Array.from(y.styles[3][1]));
   linked.$('day').click();assert(!linked.night());
 }
 assert(!html.includes('id="yard-thumb"'));
 assert(!html.includes('id="yard-name"'));
 console.log({count,low,high,motion:'passed',totalPhotos:Object.keys(imagesInline).length,options:areas.map(a=>a.options.length),controls:'passed'});
})();
