// Offline regression suite. Use production routing, selection and story copy
// with a small in-memory History and element doubles. No browser required.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const read=f=>fs.readFileSync('src/'+f+'.js','utf8');
const catalog=read('catalog'),world=read('world');
const section=(file,from,to)=>file.slice(file.indexOf(from),file.indexOf(to,file.indexOf(from)));
const byId=new Map();
function $(id){
 if(!byId.has(id))byId.set(id,{
  style:{setProperty(){}},dataset:{},attrs:{},setAttribute(k,v){this.attrs[k]=v},
  replaceChildren(){this.innerHTML=''},querySelector(sel){return $(id+' '+sel)},
  focus(){this.focused=true}
 });
 return byId.get(id);
}
const location={pathname:'/projects/',hash:''},entries=[{hash:'/projects/',state:{viaMap:true,depth:1}}];
const history={
 get state(){return entries.at(-1).state},
 pushState(state,title,hash){entries.push({hash,state});location.pathname=hash},
 replaceState(state,title,hash=location.pathname){entries[entries.length-1]={state,hash};location.pathname=hash},
 back(){entries.pop();location.pathname=entries.at(-1).hash}
};
const logic=read('text')+'\n'+read('routes')+'\n'+section(read('navigation'),'function navigateTo','function updateMetadata')+'\nfunction updateMetadata(){}\n'+'\n'+[
 catalog.match(/const exhibits=.*;/)[0],catalog.match(/const indexOfSlide=.*;/)[0],
 section(catalog,'function projectHash','function measureStudio'),
 section(catalog,'function paintStory','// The catalog stays'),
 catalog.slice(catalog.indexOf('function openProject(')),
 section(world,'function previewInput','function popup('),
 section(world,'function visitState','function go('),
 section(world,'function itemList','function detailsFor'),
 section(world,'function quickProject','function restoreRoute'),
 `
 const T=(en,arabic)=>ar?arabic:en,text=pair=>pair[+ar],ico=()=>'',external=(name,url)=>name+url;
 const story=$('#story'),cards=exhibits.map(()=>({querySelector:()=>({complete:false})}));
 const setArt=(el,name)=>el.dataset.art=name;
 function showProjects(){slide=projectHash();reading=slide>=0;if(reading){paintStory(true);setBackLabel()}}
 ({exhibits,projectHash,indexOfSlide,openProject,returnCatalog,previewInput,itemList,places,quickProject})
 `
].join('\n');
const dialog={open:true,scrollTop:276,close(){this.open=false}};
const ctx={$,history,location,document:{},ar:false,reading:false,slide:0,layout:{phone:false},touchFirst:{matches:false},
 dialog,choice:-1,personal:false,$$:()=>[{open:true},{open:false},{open:true}],activeHash:()=>'home',
 clearPeek(){},soundStop(){},finish(id){assert.equal(id,'projects')}};
const api=vm.runInNewContext(logic,ctx);
const all=api.exhibits,main=api.places.find(p=>p.id==='projects');
assert(all.length>1);
for(const ar of [false,true]){
 ctx.ar=ar;
 const list=api.itemList(main);
 for(const item of all){
   assert(list.includes('data-project="'+item.slug+'"'));
   assert(list.includes(item.name[+ar]));
 }
 for(const [i,item] of all.entries()){
   ctx.slide=i;ctx.reading=false;
   api.openProject();
   for(const step of [1,-1,-1,1]){
     const old=ctx.slide;
     api.openProject(step);
     assert.equal(ctx.slide,(old+step+all.length)%all.length);
     assert.equal(location.pathname,(ar?'/ar/':'/')+'projects/'+all[ctx.slide].slug+'/');
     assert.equal($('#storyTitle').textContent,all[ctx.slide].name[+ar]);
     assert.equal($('#storyImage').alt,all[ctx.slide].alt[+ar]);
     assert.equal(entries.length,2);
     for(const [dir,key] of [[-1,'Prev'],[1,'Next']]){
       const expected=all[api.indexOfSlide(ctx.slide+dir)].name[+ar];
       assert.equal($('#story'+key+' b').textContent,expected);
       assert($('#story'+key).attrs['aria-label'].endsWith(' · '+expected));
     }
   }
   api.returnCatalog();
   assert.equal(location.pathname,'/projects/');
   assert.equal(entries.length,1);
   for(const origin of ['fromSkill','fromQuick']){
     history.pushState({[origin]:true,selected:1},'','/projects/'+item.slug+'/');
     ctx.reading=true;ctx.slide=i;
     api.openProject(-1);api.openProject(1);
     assert.equal(history.state[origin],true);
     assert.equal(history.state.selected,1);
     api.returnCatalog();assert.equal(entries.length,1);
   }
 }
}
const input=(type,detail=1,fallback)=>api.previewInput({pointerType:type,detail},fallback);
for(const kind of ['pen','touch'])assert(input(kind)&&input('',1,kind));
assert(!input('mouse')&&!input('',0));
ctx.touchFirst.matches=true;assert(input('')&&!input('mouse'));
ctx.layout.phone=true;assert(input('mouse')&&!input('touch',0));
ctx.ar=false;ctx.reading=false;
history.replaceState(null,'','/');
api.quickProject('no-such-project');assert.equal(entries.length,1);
api.quickProject(all[1].slug);assert.equal(entries.length,2);
assert.equal(history.state.fromQuick,true);
assert.equal(location.pathname,'/projects/'+all[1].slug+'/');
api.returnCatalog();
assert.equal(location.pathname,'/');assert.equal(history.state.quickReturn.top,276);
assert.equal(history.state.quickReturn.slug,all[1].slug);
assert.deepEqual(Array.from(history.state.quickReturn.open),[true,false,true]);
console.log('Verified '+(8*all.length)+' bilingual overview moves, wrap, one-step return, Quick View state, touch, pen, mouse and keyboard selection.');
// A content-only addition must participate in every route without a new UI.
const ids=new Set();
for(const p of all){
 assert(!ids.has(p.slug),'Duplicate project URL');ids.add(p.slug);
 assert(/^([a-z0-9]+-)*[a-z0-9]+$/.test(p.slug),'Invalid project URL');
 assert.deepEqual(p.name,p.title,'Quick View and catalog names disagree');
 for(const v of [p.accent,p.paper])assert(/^#[0-9a-f]{6}$/i.test(v));
 for(const v of [p.image,p.hero].filter(Boolean))assert(/^[a-zA-Z0-9_-]+$/.test(v));
 for(const v of [...p.title,...p.desc,...(p.cta||[])])assert(!/[<>]/.test(v),'Enter plain text');
 if(p.link)assert(new URL(p.link).protocol==='https:'&&!/["<>\s]/.test(p.link));
}
for(const pair of ['compact','headline','available'])assert(api.places.find(p=>p.id==='about').bio[pair].every(x=>x.trim()));
const size=all.length;
const testItem={...all[0],slug:'sample-only',name:['Sample','مثال'],title:['Sample','مثال']};
// Simulate a new build with the record present *before* card creation.
const extended=logic.replace('const exhibits=', 'places.find(p=>p.id==="projects").items.push(testItem);const exhibits=');
const more=vm.runInNewContext(extended,{...ctx,testItem,slide:size-1,reading:false});
assert(more.itemList(more.places.find(p=>p.id==='projects')).includes('data-project="sample-only"'));
more.openProject();more.openProject(1);
assert.equal(location.pathname,'/projects/sample-only/');
more.openProject(1);assert.equal(more.projectHash(),0);
more.openProject(-1);assert.equal(more.projectHash(),size);
more.returnCatalog();
assert.equal(all.length,size);
console.log('Verified project fields and a temporary additional project in memory. No sample record ships in the site.');
