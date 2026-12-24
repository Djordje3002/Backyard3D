// No browser needed. Exercise the offline scripts with lightweight DOM and canvas stand-ins.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const html=fs.readFileSync(__dirname+'/Backyard3D.html','utf8');
const script=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]).join('\n');
const store=new Map();
function run(width,height){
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
    getContext(){return {drawImage(img){assert(img)},scale(){},translate(){}}}
    focus(){}
    addEventListener(){}
  }
  for(const m of html.matchAll(/id="([\w-]+)"/g))elements.set(m[1],new El());
  const scope={console,performance,innerWidth:width,innerHeight:height,
    document:{getElementById:id=>elements.get(id),createElement:()=>new El(),addEventListener(){},querySelector:()=>new El()},
    matchMedia:q=>({matches:q.includes('reduced-motion')||q.includes('max-width:700')&&width<=700}),
    localStorage:{getItem:k=>store.get(k),setItem:(k,v)=>store.set(k,v)},
    cancelAnimationFrame(){},addEventListener(){},
    Image:class{async decode(){assert(this.src.startsWith('data:image/webp;base64,'))}}
  };
  vm.createContext(scope);
  vm.runInContext(script+'\n globalThis.test={areas,styles,total,parts,imagesInline,markers,styleButtons,valid,chosen:()=>chosen,preview:()=>preview,$}',scope);
  return scope.test;
}
(async()=>{
 const t=run(1440,900),{$,areas,parts,styles,imagesInline}=t;
 let count=0,low=Infinity,high=0;
 function test(state=[]){
   const index=state.length;
   if(index<6){areas[index].options.forEach((_,j)=>test([...state,j]));return}
   const value=t.total(state);
   assert(t.valid(state));assert(Number.isFinite(value));low=Math.min(low,value);high=Math.max(high,value);count++;
 }
 test();assert.equal(count,10000);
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
 assert.equal(names.size,22);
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
 console.log({count,low,high,totalPhotos:Object.keys(imagesInline).length,options:areas.map(a=>a.options.length),controls:'passed'});
})();
