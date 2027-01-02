'use strict';
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s));
const scene=$('#scene'), canvas=$('#passage'), coast=$('#coast'), desk=$('#desk'), card=$('#detail'), dialog=$('#panel'), home=$('#landing'), paper=$('#stationery'), peek=$('#mobilePeek'), letter=$('#letter');
// Text and paths stay usable if a picture fails. Avoid a broken-image icon.
scene.addEventListener('error',event=>{
 const img=event.target;
 if(img instanceof HTMLImageElement)img.dataset.failed='';
},true);
scene.addEventListener('load',event=>{
 const img=event.target;
 if(img instanceof HTMLImageElement)delete img.dataset.failed;
 if(img===desk&&desk.naturalWidth)paper.classList.remove('unbacked');
},true);
const artPath=n=>mediaFiles[n];
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x)), soft=(a,b,p)=>{const t=clamp((p-a)/(b-a),0,1);return t*t*t*(10+t*(-15+t*6))};
const ico=(id,cls='')=>'<svg aria-hidden="true" class="'+cls+'"><use href="#'+id+'"/></svg>';
const place=id=>places.find(i=>i.id===id);
const activeHash=()=>projectHash()>=0?'projects':place(routeHere())?.id||'home';
const read=k=>{try{return localStorage.getItem('apex-5c-'+k)}catch{return null}};
const write=(k,v)=>{try{localStorage.setItem('apex-5c-'+k,v)}catch{}};
if('scrollRestoration' in history)history.scrollRestoration='manual';
const media=matchMedia('(prefers-reduced-motion: reduce)');
let ar=isArabicPath(location.pathname),moving=!media.matches&&read('motion')!=='off',sound=false, current='home',target='home',route=null,t=0;
// Remember the selected balance only. A fresh page always starts silent.
const savedCoast=read('coastLevel');
if(savedCoast!==null&&/^([0-9]{1,2}|100)$/.test(savedCoast))coastalAudio.setAmount(+savedCoast);
let layout, images, camera, dead=false, timer=0, newPage=0, notice=0, activeSound,raf=0, last=0, start=0, samples=[],scale=1, turning=false, serial=0;
const T=(en,arabic)=>ar?arabic:en, text=a=>a[+ar], direction=()=>ar?'rtl':'ltr';
function speak(v){$('#feedback').textContent=v;clearTimeout(notice);notice=setTimeout(()=>$('#feedback').textContent='',2000)}
function external(label,url){return '<a href="'+url+'" target="_blank" rel="noopener noreferrer">'+label+' '+ico('diag','hot')+'</a>'}
function mail(){return '<a class="primary" href="mailto:'+contactMail+'">'+ico('mail')+T('Email me','راسلني')+'</a>'}
const socialLinks=()=>'<div class="links">'+Object.entries(social).map(([k,v])=>external(k,v)).join('')+'</div>';
function entryBtn(id,label){return '<button class="primary" data-go="'+id+'">'+(label||text(place(id).name))+'</button>'}
function soundStop(){if(activeSound){activeSound.pause();activeSound=null}}
function play(name){
 soundStop();if(!sound||!moving||document.hidden)return;
 activeSound=new Audio(artPath(name+'.m4a'));activeSound.volume=name==='glow'?.21:.48;activeSound.play().catch(()=>{});
}
// Map animation is independent of room timings. Hold the clock while the
// world is out of sight, and never run two animation loops during travel.
let seaMode=read('ocean')==='A'?'A':'B';
let tideFrame=0,waterReady=null,seaUnavailable=false,waterTime=0,tickAt=0,nextWater=0;

const waterPower=()=>seaMode==='A'?.46:1;
function waterTick(now){
 if(tickAt)waterTime+=clamp(now-tickAt,0,85)/1000;
 tickAt=now;
 return waterTime;
}
function seaAllowed(){
 return moving&&!dead&&!document.hidden&&!seaUnavailable&&waterReady===images&&camera;
}
function waitSea(){
 cancelAnimationFrame(tideFrame);
 tideFrame=0;nextWater=0;tickAt=0;
}
function showSea(){
 if(raf||route||current!=='home')return;
 waitSea();
 if(!seaAllowed()){canvas.hidden=true;return}
 const onWater=now=>{
   tideFrame=0;
   if(raf||route||current!=='home')return;
   if(!seaAllowed()){canvas.hidden=true;return}
   // The ambient pass is capped at 30 fps. Keep the room renderer free to
   // run at the full display rate as soon as a building is selected.
   const interval=1000/30;
   if(now>=nextWater-1){
     if(!camera.drawSea(layout,waterTick(now),waterPower())){
       canvas.hidden=true;seaUnavailable=true;return;
     }
     canvas.hidden=false;
     nextWater=!nextWater||now-nextWater>interval?now+interval:nextWater+interval;
   }
   tideFrame=requestAnimationFrame(onWater);
 };
 onWater(performance.now());
}
function seaControls(){
 return '<div class="seaChoice" role="group" aria-label="'+T('World motion','حركة العالم')+'"><span>'+T('World motion','حركة العالم')+'</span><div>'+
   ['A','B'].map((choice,i)=>'<button data-sea="'+choice+'">'+(i?T('Lively','حيوية'):T('Subtle','هادئة'))+'</button>').join('')+'</div></div>';
}
function volumeRow(){
 return '<label id="coastLevel"'+(sound?'':' hidden')+'><span>'+T('Coastal volume','مستوى صوت الساحل')+'</span>'+
   '<input type="range" min="0" max="100" value="'+coastalAudio.amount+'" dir="ltr">'+
   '<output dir="ltr">'+coastalAudio.amount+'%</output></label>';
}
function preferences(){
 const volume=$('#coastLevel');
 if(volume)volume.hidden=!sound;
 $$('[data-sea]').forEach(b=>{
   b.setAttribute('aria-pressed',String(b.dataset.sea===seaMode));
   b.disabled=!moving||dead||seaUnavailable;
 });
 document.documentElement.toggleAttribute('data-still',!moving);
 $$('[data-pref]').forEach(b=>{
   const audio=b.dataset.pref==='sound';
   b.setAttribute('aria-pressed',String(audio?sound:moving));
   if(audio)b.querySelector('span').textContent=sound?T('Sound on','الصوت مفعّل'):T('Sound off','الصوت مغلق');
 });
}
function stamp(){
 return '<span aria-hidden="true" class="stamp"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="47"/><circle cx="50" cy="50" r="43" stroke-dasharray="2 2"/><text x="50" y="27" text-anchor="middle" direction="ltr">JEDDAH</text><path stroke-width="1.75" stroke-linejoin="round" d="M21 45 77 36 48 67 44 53Z M44 53 77 36 M44 53l-6 11 8-3"/><text x="50" y="82" text-anchor="middle" direction="ltr">جدة</text></svg></span>';
}
function address(ink){
 letter.className='';
 letter.innerHTML=stamp()+'<div class="sign"><b class="sig" dir="ltr">MA<em>.</em></b>'+text(person)+'</div>'+
   '<h2 tabindex="-1">'+T('Get in touch','تواصل معي')+'<span class="dot">.</span></h2><p>'+T('I’m open to AI internships and project collaborations.','أرحّب بفرص التدريب في الذكاء الاصطناعي والتعاون في المشاريع.')+'</p>'+
   '<div class="mailrow"><a lang="en" dir="ltr" href="mailto:'+contactMail+'">'+contactMail+'</a><button aria-label="'+T('Copy email','نسخ البريد الإلكتروني')+'" data-copy>'+ico('copy')+'</button></div><div class="actions">'+mail()+'</div>'+socialLinks();
 if(ink&&moving){void letter.offsetWidth;letter.className='ink'}
}
function itemList(p){
 return p.items.map((i,k)=>{
   const view=i.slug?'<button data-project="'+i.slug+'" aria-label="'+T('View project','عرض المشروع')+' · '+text(i.name)+'">'+T('View project','عرض المشروع')+'</button>':'';
   const links=view+(i.link?external(text(i.cta),i.link):'');
   return '<details '+(k===0?'open':'')+'><summary>'+text(i.title)+'</summary><p>'+text(i.desc)+'</p>'+(links?'<div class="quickLinks">'+links+'</div>':'')+'</details>';
 }).join('');
}
function detailsFor(p){
 card.dataset.side=p.side;
 card.innerHTML='<h2 tabindex="-1">'+text(p.name)+'</h2><p>'+text(p.short)+'</p>'+
  (p.items?itemList(p):'<p>'+text(p.intro)+'</p><p>'+text(p.end)+'</p>')+'<div class="actions">'+entryBtn('contact',T('Get in touch','تواصل معي'))+'</div>';
 card.scrollTop=0;
}
// Touch and pen navigation are independent of the map artwork's aspect ratio.
const touchFirst=matchMedia('(hover: none), (pointer: coarse)');
function previewInput(e,pointer){
 const kind=e.pointerType||pointer;
 return e.detail!==0&&(layout.phone||kind==='touch'||kind==='pen'||(!kind&&touchFirst.matches));
}
function popup(p,explicit=layout.phone){
 if(p.id==='projects'&&moving&&!navigator.connection?.saveData)primeCatalog();
 if(p.id==='contact'&&!navigator.connection?.saveData)prepareContact();
 if(p.id==='about')prepareOffice();
 if(p.id==='skills')preparePavilion();
 if(p.id==='about'||p.id==='skills')setArt($('#farwall'),'Hall');
 if(moving&&!dead&&!navigator.connection?.saveData){
   for(const im of roomImages(p.id))if(im)stageArt(im).promise.catch(()=>{});
 }
 clearPeek();
 const b=$('#place-'+p.id);
 b.classList.add('active');
 if(explicit){
   peek.dataset.selected=p.id;
   scene.classList.add('previewing');
   peek.hidden=false;
   peek.setAttribute('aria-label',text(p.name));
   peek.innerHTML='<b>'+text(p.name)+'</b><button class="close" data-dismiss aria-label="'+T('Close','إغلاق')+'">'+ico('X')+'</button><p>'+text(p.short)+'</p>'+entryBtn(p.id,T('Enter','دخول'));
   peek.querySelector('[data-go]').setAttribute('aria-describedby','info-'+p.id);
   b.setAttribute('aria-expanded','true');
   b.setAttribute('aria-controls','mobilePeek');
   home.querySelector('footer').style.visibility='hidden';
   position();
 }
}
function clearPeek(restore=false){
 clearTimeout(timer);
 const origin=$('.where.active');
 if(restore&&origin&&peek.contains(document.activeElement))origin.focus({preventScroll:true});
 $$('.where.active').forEach(b=>{
   b.classList.remove('active');
   b.removeAttribute('aria-expanded');b.removeAttribute('aria-controls');
 });
 const docked=!peek.hidden&&!layout.phone;
 delete peek.dataset.selected;scene.classList.remove('previewing');
 peek.hidden=true;peek.replaceChildren();home.querySelector('footer').style.visibility='';
 if(docked)position();
}
function labels(){
 $('#places').innerHTML=places.map(p=>'<button id="place-'+p.id+'" class="where" data-place="'+p.id+'" aria-label="'+text(p.name)+'" aria-describedby="info-'+p.id+'"><svg aria-hidden="true" class="target" preserveAspectRatio="none"><path/></svg><svg class="leader" aria-hidden="true"><line/></svg><span class="anchor"></span><span class="pin" dir="'+direction()+'">'+text(p.name)+'</span><span class="bubble glass" dir="'+direction()+'"><small id="info-'+p.id+'">'+text(p.short)+'</small></span></button>').join('');
 $$('.where').forEach(b=>{
   const p=place(b.dataset.place);
   b.onpointerenter=e=>{if(!layout.phone&&e.pointerType==='mouse'&&!raf&&current==='home')popup(p)};
   b.onpointerleave=()=>{
     if(layout.phone||!peek.hidden||!b.classList.contains('active'))return;
     clearTimeout(timer);
     timer=setTimeout(()=>{if(!b.matches(':focus-visible,:hover'))b.classList.remove('active')},165);
   };
   b.onfocus=()=>{if(!layout.phone&&b.matches(':focus-visible')&&!raf)popup(p)};
   b.onblur=()=>{if(!layout.phone&&peek.hidden)b.classList.remove('active')};
   let pointer='';
   b.onpointerdown=e=>{pointer=e.pointerType};
   b.onclick=e=>{
     const preview=previewInput(e,pointer);pointer='';
     if(preview){popup(p,true);return}
     go(p.id);
   };
 });
}
function translate(){
 document.documentElement.lang=T('en','ar');document.documentElement.dir=direction();
 $$('[data-t]').forEach(b=>b.textContent=text(b.dataset.t.split('|')));
 $$('[data-lang]').forEach(b=>{b.textContent=T('العربية','English');b.lang=T('ar','en')});
 $$('[data-open]').forEach(b=>b.setAttribute('aria-label',b.dataset.open==='quick'?T('Quick View','عرض سريع'):T('Menu','القائمة')));
 $('[data-close]').setAttribute('aria-label',T('Close','إغلاق'));
 labels();title();preferences();position();
 updateMetadata();
 $('#announce').textContent='';
 if(current==='projects')showProjects();else if(current==='contact')address(turning);else if(current==='about'){paintBio();settleRoom('about')}else if(current==='skills')paintPavilion();
}
function title(){
 const narrow=layout.phone;
 $('#name').innerHTML=narrow&&!ar?'Mohammed<br>Fouad Albakri':text(person);
 const bio=place('about').bio;
 $('#tag').textContent=text(narrow?(layout.w<365?bio.available:bio.compact):bio.headline);
 $('#tip').textContent=narrow||touchFirst.matches?T('Tap a building to preview','اضغط على مبنى للمعاينة'):T('Hover to preview, click to enter','مرّر المؤشر للمعاينة، وانقر للدخول');
}
function language(){
 if(turning||raf)return;
 const selected=peek.dataset.selected;
 clearPeek();
 function apply(){
   ar=!ar;normalizeRoute();translate();
   if(selected&&current==='home')popup(place(selected),true);
 }
 if(current!=='contact'||!moving){apply();return}
 turning=true;play('turn');paper.classList.add('turn');
 newPage=setTimeout(()=>{apply();turning=false;newPage=setTimeout(()=>paper.classList.remove('turn'),310)},290);
}
// The pins stay fixed on the map. Fit a description beside its pin without
// covering another label or anchor, preferring clear sky or water.
function previewPosition(item,rows,w,head,bottom){
 const {tx,ty,pw,ph,bw,bh,above}=item;
 const gap=13,hw=bw/2,hh=bh/2,away=tx<w/2?-1:1;
 const prefer=above?away:-away;
 const horizontal=sign=>{
    const clearance=Math.max(pw/2+gap,(item.x-tx)*sign+19);
    return [sign<0?'left':'right',tx+sign*(clearance+hw),clamp(ty,head+hh+8,bottom-hh-8)];
 };
 const vertical=(sign,offset=0)=>[sign<0?'top':'bottom',clamp(tx+offset,hw+10,w-hw-10),ty+sign*(ph/2+hh+gap)];
 const space=above?-1:1;
 let best=null,score=Infinity;
 // On a tablet the tower can be too close to the left edge for a
 // centered preview. Keep one end beside the pin and use the free side.
 const offset=away*(hw-20);
 const candidates=[horizontal(prefer),horizontal(-prefer)];
 for(const sign of [space,-space]){
   candidates.push(vertical(sign),vertical(sign,offset),vertical(sign,-offset));
 }
 for(const [edge,x,y] of candidates){
   if(x-hw<9||x+hw>w-9||y-hh<head+7||y+hh>bottom-7)continue;
   const hits=(cx,cy,rx,ry)=>Math.abs(cx-x)<rx+hw&&Math.abs(cy-y)<ry+hh;
   if(rows.some(r=>hits(r.tx,r.ty,r.pw/2+8,r.ph/2+8)))continue;
   if(rows.some(r=>hits(r.x,r.y,16,16)))continue;
   const cost=rows.filter(r=>hits(r.X+r.width/2,r.Y+r.height/2,r.width/2,r.height/2)).length;
   if(cost<score){best={edge,x,y};score=cost}
   if(!cost)break;
 }
 return best;
}
function position(){
 let {w,h,phone,mapW,mapH,tableW,tableH}=layout;
 [coast,desk,paper].forEach((n,i)=>{
   n.style.width=(i===0?mapW:i===1?tableW:Math.min(w*.87,tableW*(phone?.78:.485)))+'px';
   n.style.height=(i===0?mapH:i===1?tableH:tableH*(phone?.483:.534))+'px';
 });
 const group=$('#places');
 group.removeAttribute('data-fitted');
 // Hidden rooms have no rendered header/footer bounds. Defer measuring
 // until the landing layer participates in layout, even on a history return.
 if(home.hidden||!home.clientWidth||!home.clientHeight)return;
 const sx=mapW/(phone?414:1586),sy=mapH/(phone?808:992);
 const cx=(w-mapW)*.5,cy=(h-mapH)*.5;
 const bottom=(!phone&&!peek.hidden?peek:$('footer')).getBoundingClientRect().top;
 const head=$('.identity').getBoundingClientRect().bottom;
 const rows=[];
 // Read the label sizes together before writing the geometry.
 for(const p of places){
   const el=$('#place-'+p.id);if(!el)return;
   const [px,py,lx,ly,bx,by,bw,bh]=phone?p.narrow:p.wide;
   const x=cx+px*sx,y=cy+py*sy,X=cx+bx*sx,Y=cy+by*sy;
   const label=el.querySelector('.pin'),bubble=el.querySelector('.bubble');
   const pw=label.offsetWidth,ph=label.offsetHeight,above=ly<py;
   const tx=clamp(cx+lx*sx,pw/2+9,w-pw/2-9);
   let ty=clamp(cy+ly*sy,head+ph/2+7,bottom-ph/2-5);
   if(above&&ty>y-18)ty=y-21;
   if(!phone&&w<850&&above&&p.id==='about')ty=Math.max(head+27,ty);
   rows.push({p,el,x,y,X,Y,tx,ty,above,pw,ph,width:bw*sx,height:bh*sy,bw:bubble.offsetWidth,bh:bubble.offsetHeight});
 }
 if(phone){
   const occupied=Math.max(...rows.map(r=>r.ty+r.ph/2))+11;
   peek.style.setProperty('--peek-space',Math.floor(h-occupied)+'px');
 }
 for(const row of rows){
   const {p,el,x,y,X,Y,tx,ty,width,height}=row;
   const box=!phone&&row.bw?previewPosition(row,rows,w,head,bottom):null;
   outline(el,p,phone);
   el.style.left=X+'px';el.style.top=Y+'px';el.style.width=width+'px';el.style.height=height+'px';
   el.dataset.edge=box?.edge||'none';
   // Extend the active hit area only across the space between the pin and
   // the preview. A displaced preview should never blanket the tower.
   const bridge=box?Math.abs(box.x-tx)-(row.pw+row.bw)/2:0;
   el.style.setProperty('--bridge',Math.max(16,bridge+3)+'px');
   const vals={x:x-X,y:y-Y,lx:tx-X,ly:ty-Y,bx:(box?.x??tx)-X,by:(box?.y??ty)-Y};
   for(const [k,v] of Object.entries(vals))el.style.setProperty('--'+k,v+'px');
   const line=el.querySelector('.leader line');
   for(const [key,value] of Object.entries({x1:x-X,y1:y-Y,x2:tx-X,y2:ty-Y}))line.setAttribute(key,value);
 }
 group.setAttribute('data-fitted','');
}
// Sample the idle browser once, without drawing anything. A stable 30 Hz
// browser clock is not a reason to soften the art on an otherwise idle GPU.
// Stop immediately if a flight starts. No idle animation loop remains.
let warmup,baseline=1000/60,probe=0;
function measurePacing(){
 cancelAnimationFrame(probe);
 if(document.hidden||!moving||raf)return;
 let prior=0;
 const gaps=[];
 function sample(now){
   if(document.hidden||!moving||raf)return;
   if(prior&&now>prior)gaps.push(now-prior);
   prior=now;
   if(gaps.length<10){probe=requestAnimationFrame(sample);return}
   gaps.sort((x,y)=>x-y);
   baseline=clamp(gaps[2],1000/60,1000/30);
 }
 probe=requestAnimationFrame(sample);
}
function shouldDownscale(windowMs,period){
 const late=Math.max(23,1.36*period);
 return windowMs.filter(x=>x>late).length>=5;
}
// Display the coast as soon as its textures are ready. Bring in one
// background at a time, without drawing a hidden full-size tour.
let warming=0;
function waitForCamera(){
 const deadline=performance.now()+1800;
 // One short-lived poll per pending request, cancelled by the caller's
 // generation check. No blocking compile-status queries while loading.
 return new Promise((resolve,reject)=>{
   const check=()=>{
     if(!pendingCamera||!moving||dead||pendingCamera.ready())resolve();
     else if(performance.now()>deadline)reject(new Error('Graphics warm-up timed out'));
     else requestAnimationFrame(check);
   };
   check();
 });
}
function scheduleCamera(){
 clearTimeout(warmup);
 const pair=images,generation=++warming;
 const available=()=>generation===warming&&pair===images&&current==='home'&&
   moving&&!dead&&!document.hidden&&!raf&&!route;

 warmup=setTimeout(async()=>{
   if(!available())return;
   try{
     await Promise.all([...pair.map(i=>stageArt(i).promise),waitForCamera()]);
     // Give the map and controls their first visible paint before texture
     // upload. A visitor who clicks immediately takes priority.
     if(!available())return;
     if(!camera)await new Promise(resolve=>requestAnimationFrame(()=>setTimeout(resolve,0)));
     if(!available()||!setupGL())return;
     camera.draw(0,layout,.12);camera.flush();
     waterReady=pair;showSea();
   }catch{return}
 },camera?160:0);
}
const trim=$('#trim');
function prepareMap(){
 const url=artPath(layout.phone?'WorldP.webp':'World.webp');
 if(coast.getAttribute('src')!==url)coast.src=url;
}
function fit(){
 let w=scene.clientWidth,h=scene.clientHeight;
 const oldWidth=layout?.w,wasCompact=layout?.monitor?.compact;
 // A photograph morph uses screen-space rectangles. Stop it on rotation.
 if(oldWidth!==w&&reveal.length)clearReveal();
 const phone=w/h<.91,change=layout?.phone!==phone;
 const mapW=phone?w:Math.max(w,1.31*h),mapH=phone?Math.max(h,w*1.31):Math.max(h,w/2.05);
 const tableW=phone?w:Math.max(w,Math.min(1.85*w,1.26*h)),tableH=phone?Math.max(h,Math.min(w*1.66,h*1.5)):Math.max(h,w/2.25);
 layout={w,h,phone,mapW,mapH,tableW,tableH};
 scene.classList.toggle('portrait',phone);scene.classList.toggle('wide',!phone);
 if(change){
   waitSea();waterReady=null;
   if(!raf)canvas.hidden=true;
   if(activeHash()==='home'||raf)prepareMap();
   if(current==='contact'||route==='contact')prepareContact();
   if(activeHash()==='home'&&!camera&&moving&&!dead&&!document.hidden&&!pendingCamera){
     try{queueCamera(canvas)}catch{pendingCamera=null}
   }
   images=[coast];
 }
 title();measureStudio();layoutOffice();layoutPavilion();
 if(current==="projects"&&!reading&&!raf){
   // A mobile address bar can change the height during a gesture.
   if(w!==oldWidth||wasCompact!==layout.monitor.compact)resetStrip();
   renderDeck();
 }
 trim.style.width=mapW+'px';trim.style.height=mapH+'px';

 position();
 if(current==='home'&&route===null)coast.style.transform='';

 if(change&&raf)finish(target);
 if(!raf&&(current==='skills'||current==='about')){settleRoom(current);return}
 if(!change&&waterReady===images&&camera){showSea()}else scheduleCamera();
}
// Only the Contact room needs the desk. Keep the letter readable on its
// own paper until that orientation's texture has actually decoded.
function prepareContact(){
 const name=layout.phone?'DeskP':'Desk';
 if(desk.dataset.art===name&&(!desk.complete||desk.naturalWidth))return;
 paper.classList.add('unbacked');
 setArt(desk,name);
 const source=desk.src;
 const reveal=()=>{if(desk.src===source&&desk.naturalWidth)paper.classList.remove('unbacked')};
 desk.decode().then(reveal).catch(()=>{if(desk.src===source)reveal()});
}
function roomImages(id){
 if(id==='contact'){prepareContact();return [coast,desk]}
 if(id==='projects')return [coast,null,$('#farwall'),$('#workroom')];
 if(id==='about')return [coast,null,$('#farwall'),null,$('#officeBack'),$('#portrait'),null,$('#vista')];
 if(id==='skills')return [coast,null,$('#farwall'),null,null,null,$('#skillWall'),$('#vista')];
 return images;
}
function prepare(){
 if(dead||!moving||pendingCamera&&!pendingCamera.ready())return false;
 if(!camera)camera=makeCamera(canvas);
 if(!camera)throw Error('WebGL unavailable');
 const ready=roomImages(route);
 if(!ready.every(i=>!i||stagedArt.get(i)?.bitmap||(i.complete&&i.naturalWidth)))return false;
 camera.prepare(ready);return true;
}
function setupGL(){
 try{return prepare()}catch(e){dead=true;console.warn(e.message);return false}
}
function exterior(p,x){
 const {w,h,mapW,mapH,phone}=layout;
 const [, , , ,bx,by,bw,bh]=phone?p.narrow:p.wide;
 const ax=((bx+bw*.5)/(phone?414:1586)-.5)*mapW,ay=((by+bh*.5)/(phone?808:992)-.5)*mapH;
 const z=phone?1.78:2.12;
 const compact=phone||w<=760;const tx=compact?0:(p.side==='left'?-.195:.195)*w,ty=compact?-.255*h:0;
 const dx=clamp(tx-ax*z,(w-mapW*z)*.5,(mapW*z-w)*.5),dy=clamp(ty-ay*z,(h-mapH*z)*.5,(mapH*z-h)*.5);
 const eased=soft(0,1,x);
 trim.style.opacity=String(soft(.14,.96,x));
 trim.style.transform=coast.style.transform='translate3d('+dx*eased+'px,'+dy*eased+'px,0) scale('+(1+(z-1)*eased)+')';
}
// Hold the office and pavilion still when at rest. Copy the final
// draw in the same frame before WebGL releases the back buffer.
let stillTicket=0;
function settleRoom(id,reuse=false){
 const gallery=id==='skills',el=gallery?pavilion:office;
 if(el.hidden||current!==id||raf)return;
 const stamp=++stillTicket;
 if(gallery)preparePavilion();else prepareOffice();
 setArt($('#farwall'),'Hall');
 const pane=$(gallery?'#still':'#officeStill');
 // A stationary room needs neither map variant nor the contact desk.
 // This lets orientation changes redraw immediately while the map decodes.
 const frames=roomImages(id);frames[0]=frames[1]=null;
 const required=frames.filter(Boolean);
 const valid=()=>stamp===stillTicket&&current===id&&!raf&&!el.hidden;
 function fallback(){
   if(valid())el.classList.remove('rendered');
 }
 function capture(useFrame){
   if(!valid())return;
   if(dead)return fallback();
   try{
     if(!useFrame){
       if(!camera)camera=makeCamera(canvas);
       if(!camera)return fallback();
       camera.prepare(frames);camera.draw(1,layout,1,el);
     }
     if(pane.width!==canvas.width||pane.height!==canvas.height){
       pane.width=canvas.width;pane.height=canvas.height;
     }
     pane.getContext('2d',{alpha:false}).drawImage(canvas,0,0);
     el.classList.add('rendered');
     if(gallery)$('#subjects').style.transform='';
   }catch(error){fallback();console.warn(error.message)}
 }
 if(required.every(im=>im.complete&&im.naturalWidth))capture(reuse);
 else Promise.all(required.map(i=>i.decode())).then(()=>capture(false)).catch(fallback);
}
function releaseStill(el,pane){
 if(!el.classList.contains('rendered'))return;
 el.classList.remove('rendered');
 pane.width=pane.height=1;
}
function finish(id,focus=true,fullFrame=false){
 cancelAnimationFrame(raf);raf=0;serial++;waitSea();
 const back=route;
 pavilion.hidden=pavilion.inert=id!=='skills';skillPanel.style.opacity='';
 if(id==='home'){skillReturn=null;choice=-1}
 if(id!=='skills')resetPavilion();
 resetStrip();clearReveal();
 office.hidden=office.inert=id!=='about';office.style.transform='';bioPanel.style.opacity='';
 if(id!=='about')personal=false;
 canvas.style.opacity='';
 for(const n of [$('#sculpture'),$('#officeScene'),$('#subjects')])n.style.transform=n.style.transformOrigin='';
 if(id!=='projects'){$('#announce').textContent='';studio.hidden=story.hidden=true;studio.style.transform='';reading=false;setBackLabel()}
 drawTrim(null,layout.phone);
 current=target=id;route=id==='home'?null:id;t=route?1:0;
 coastalAudio.follow(id,t);
 scene.classList.remove('travel');
 canvas.hidden=true;home.hidden=id!=='home';home.style.opacity='';home.inert=false;coast.style.willChange='';
 $('#inside').hidden=id==='home';card.hidden=true;paper.hidden=desk.hidden=id!=='contact';coast.hidden=id!=='home';
 if(id!=='about'&&!(back==='about'&&id==='projects'))releaseStill(office,$('#officeStill'));
 if(id!=='skills')releaseStill(pavilion,$('#still'));
 if(id==='home'){
   prepareMap();coast.style.transform='';position();
   if(moving&&!dead&&waterReady!==images)scheduleCamera();
   showSea();
   if(back&&focus){const old=$('#place-'+back);old?.focus({preventScroll:true});clearPeek()}
 }else{
   if(id==='projects'){showProjects(focus);return}
   if(id==='skills'){
      const prior=skillReturn;skillReturn=null;
      if(prior)choice=prior.selected;
      if(fullFrame&&!prior){
        // The labels are already laid out and bound for this arrival.
        if(focus)$('#skillTitle').focus({preventScroll:true});
      }else paintPavilion(focus&&!prior);
      settleRoom('skills',fullFrame);
      if(prior){
        const link=$('#subject'+choice+' .skillLink');
        pavilion.scrollTop=prior.top;
        link?.focus({preventScroll:true});
      }
      return;
   }
   if(id==='about'){paintBio(focus);settleRoom('about',fullFrame);document.title=text(place(id).name)+' · '+text(person);return}
   if(id==='contact'){prepareContact();address(focus&&moving);if(focus)play('ink')}
   else {exterior(place(id),1);detailsFor(place(id))}
   if(focus)(id==='contact'?letter:card).querySelector('h2').focus({preventScroll:true});
 }
 updateMetadata();
}
let roomChange;
function journey(id){
 if(roomChange){roomChange.finish();roomChange=null}
 if(id===target&&!raf&&current===id){if(id==='projects')showProjects(true);return}
 if(!moving){finish(id);return}
 const dest=id!=='home';
 if(!dest)prepareMap();
 if(route&&dest&&route!==id){
   const fromOffice=current==='about'&&id==='projects'&&studio.animate;
   const fromSkills=current==='skills'&&id==='projects';
   const toSkills=current==='projects'&&id==='skills'&&skillReturn;
   finish(id);
   if((fromSkills||toSkills)&&studio.animate){
     const layer=fromSkills?(reading?story:studio):pavilion;
     const fade=layer.animate([{opacity:.06},{opacity:1}],{duration:395,easing:'ease-in-out'});
     roomChange=fade;fade.onfinish=()=>{if(roomChange===fade)roomChange=null};
   }
   if(fromOffice){
     office.hidden=false;office.inert=true;
     const fade=studio.animate([{opacity:0},{opacity:1}],{duration:420,easing:'ease-in-out'});
     roomChange=fade;
     fade.onfinish=()=>{if(current!=='about'&&route!=='about'){office.hidden=true;releaseStill(office,$('#officeStill'))}if(fade===roomChange)roomChange=null};
   }
   return;
 }
 const via=dest?id:route;
 if(!via){finish('home');return}
 const seq=++serial;
 target=id;route=via;waitSea();
 const project=route==='projects';
 const about=route==='about';
 const skills=route==='skills';
 const throughGlass=route==='contact'||project||about||skills;
 if(skills||about)setArt($('#farwall'),'Hall');
 if(skills){
   choice=-1;
   paintPavilion();pavilion.inert=true;pavilion.hidden=dest&&t===0;pavilion.scrollTop=0;
 }
 drawTrim(throughGlass?null:place(route),layout.phone);
 if(about){
   paintBio();office.inert=true;office.hidden=dest&&t===0;office.scrollTop=0;
 }
 if(project){
   resetStrip();clearReveal();reading=false;story.hidden=true;studio.hidden=dest&&t===0;studio.inert=true;studio.setAttribute('aria-hidden','true');setBackLabel();paintCatalog();
   measureStudio();screenUI.scrollTop=0;
 }
 cancelAnimationFrame(raf);raf=0;
 if(throughGlass&&!dead){
   const pending=roomImages(route).filter(Boolean).map(stageArt).filter(x=>!x.ready);
   if(pending.length||pendingCamera&&!pendingCamera.ready()){
     const pin=dest&&current==='home'?$('#place-'+id):null;
     pin?.classList.add('arriving');
     const giveUp=setTimeout(()=>{
       pin?.classList.remove('arriving');
       if(seq===serial)finish(id);
     },1100);
     Promise.all([waitForCamera(),...pending.map(x=>x.promise)]).finally(()=>clearTimeout(giveUp)).then(()=>{
       pin?.classList.remove('arriving');
       if(seq===serial)journey(id);
     }).catch(()=>{
       pin?.classList.remove('arriving');
       if(seq===serial)finish(id);
     });
     return;
   }
 }
 if(throughGlass&&!setupGL()){finish(id);return}
 let from=t;
 const duration=(project?2650:about?2700:skills?2550:2100)*Math.abs(+dest-from);
 if(duration<25){finish(id);return}
 scene.classList.add('travel');home.inert=true;home.hidden=false;position();home.style.opacity=String(1-soft(0,.095,t));$('#inside').hidden=false;
 paper.hidden=card.hidden=true;
 if(!throughGlass){coast.hidden=false;coast.style.willChange='transform'}
 start=last=0;samples=[];scale=1;
 function frame(now){
   if(serial!==seq)return;
   // A queued frame can carry a timestamp from before GPU setup. Start
   // movement at the first actual draw, keeping raw frame intervals for QA.
   if(!start)start=Math.max(now,performance.now());
   if(last){
     samples.push(now-last);
     // A single delayed callback should never soften an entire flight.
     // Reduce fill only if several successive frames are late.
     if(throughGlass&&samples.length%16===0&&scale>.77&&now-start<duration*.76){
       const recent=samples.slice(-16);
       // If a power-saving cap lifts, respond at the faster cadence.
       if(recent.filter(x=>x<21).length>=6)baseline=1000/60;
       if(shouldDownscale(recent,baseline))scale*=.87;
     }
   }
   last=now;
   const q=clamp((now-start)/duration,0,1);
   t=from+(+dest-from)*q;
   coastalAudio.follow(via,t);
   if(throughGlass){
     if(project&&studio.hidden)studio.hidden=false;
     if(about&&office.hidden)office.hidden=false;
     if(skills&&pavilion.hidden){pavilion.hidden=false;placeSkills()}
     const water=t<.175&&seaAllowed()?{time:waterTick(now),energy:waterPower()}:null;
     camera.draw(t,layout,scale,project?studio:about?office:skills?pavilion:null,water);
     if(about)canvas.style.opacity='1';
     if(skills){canvas.style.opacity='1';scene.style.setProperty('--skills-shade',soft(.715,.979,t))}
     if(project)canvas.style.opacity=String(1-soft(.895,.998,t));
     canvas.hidden=false;desk.hidden=coast.hidden=true;
   }
   else exterior(place(via),t);
   home.style.opacity=String(1-soft(0,.095,t));
   if(q<1)raf=requestAnimationFrame(frame);
   else finish(id,true,(skills||about)&&dest&&scale===1);
 }
 raf=requestAnimationFrame(frame);
}
// Keep the number of entries to the map when a menu shortcut replaces an overview.
// Browser Back still returns one step, while World always exits the whole visit.
function visitState(extra=0){
 const prev=history.state;
 return prev?.viaMap?{viaMap:true,depth:(prev.depth||1)+extra}:{viaMap:false};
}
function go(id,push=true){
 if(dialog.open)dialog.close();clearPeek();soundStop();
 if(turning){clearTimeout(newPage);turning=false}
 paper.classList.remove('turn');
 if(!place(id))id='home';
 if(push&&reading&&id!=='projects'){
   if(history.state?.fromSkill&&id==='skills'){history.back();return}
   if(history.state?.fromSkill)skillReturn=null;
 }
 if(push&&activeHash()!==id){
   if(history.state?.quickReturn){
     const {quickReturn,...rest}=history.state;history.replaceState(rest,'');
   }
   const visit=visitState();
   if(id==='home'&&visit.viaMap&&history.length>visit.depth){history.go(-visit.depth);return}
   const pushRoom=id!=='home'&&activeHash()==='home';
   const next=id==='home'?null:pushRoom?{viaMap:true,depth:1}:visit;
   if(!navigateTo(id,next,!pushRoom))return;
 }
 journey(id);
}
function openPanel(which){
 const menu=which==='menu';
 $('#panelTitle').textContent=menu?T('Menu','القائمة'):T('Quick View','عرض سريع');
 let html;
 if(menu){
   html='<div class="choices">'+(target!=='home'?'<button data-go="home">'+T('World','العالم')+'</button>':'')+places.map(p=>'<button data-go="'+p.id+'">'+text(p.name)+'</button>').join('')+
   '<button data-open="quick">'+T('Quick View','عرض سريع')+ico('grid')+'</button></div>'+$('footer .prefs').outerHTML+volumeRow()+seaControls();
 }else {
   html='<div class="bio"><img alt="'+text(person)+'" src="'+artPath('portrait.webp')+'"><div><h3>'+text(person)+'</h3><p>'+text(places[0].short)+'</p></div></div><p>'+text(places[0].end)+'</p><div class="actions">'+mail()+external('GitHub',social.GitHub)+external('LinkedIn',social.LinkedIn)+'</div>'+
    [places[1],places[2]].map(p=>'<h3>'+text(p.name)+'</h3>'+itemList(p)).join('')+'<h3>'+text(places[3].name)+'</h3><a dir="ltr" href="mailto:'+contactMail+'">'+contactMail+'</a>';
 }
 $('#panelBody').innerHTML=html;preferences();
 if(!dialog.open)dialog.showModal();
 dialog.scrollTop=0;$('[data-close]').focus({preventScroll:true});
}
dialog.addEventListener('input',e=>{
 if(e.target.matches('#coastLevel input')){
    coastalAudio.setAmount(+e.target.value);
    write('coastLevel',String(coastalAudio.amount));
    $('#coastLevel output').textContent=coastalAudio.amount+'%';
 }
});
scene.addEventListener('click',async e=>{
 const b=e.target.closest('button');
 if(!b){if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}else if(!e.target.closest('#mobilePeek'))clearPeek();return}
 const d=b.dataset;
 if(d.go==='home'&&reading&&b.closest('#inside'))returnCatalog();
 else if(d.go==='projects'&&reading){
   if(dialog.open)dialog.close();
   if(history.state?.fromSkill||history.state?.fromQuick){skillReturn=null;if(navigateTo('projects',visitState(),true))showProjects(true)}
   else returnCatalog();
 }
 else if(d.go)go(d.go);
 if(d.project)quickProject(d.project);
 if('lang' in d)language();
 if(d.open){if(raf||target!==current)finish(target,false);openPanel(d.open)}
 if('close' in d)dialog.close();
 if('dismiss' in d)clearPeek(true);
 if('copy' in d){
   try{await navigator.clipboard.writeText(contactMail);speak(T('Email copied','نُسخ البريد الإلكتروني'))}
   catch{const range=document.createRange();range.selectNodeContents($('.mailrow a'));getSelection().removeAllRanges();getSelection().addRange(range);speak(T('Email selected. Use Copy.','تم تحديد البريد. اختر نسخ.'))}
 }
 if(d.sea==='A'||d.sea==='B'){
    seaMode=d.sea;write('ocean',seaMode);preferences();
    showSea();
 }
 if(d.pref==='motion'){
   moving=!moving;write('motion',moving?'on':'off');preferences();
   if(!moving){soundStop();resetStrip();clearReveal();if(raf)finish(target,false);showSea()}else {measurePacing();scheduleCamera()}
 }
 if(d.pref==='sound'){sound=!sound;soundStop();preferences();coastalAudio.listen()}
});
dialog.addEventListener('toggle',()=>{
 if(dialog.open)clearPeek();
 else if(history.state?.quickReturn){
   const {quickReturn,...state}=history.state;
   history.replaceState(state,'');
 }
});
addEventListener('keydown',e=>{
 if(dialog.open||e.altKey||e.ctrlKey||e.metaKey)return;
 if(!raf&&current==='skills'&&e.key==='Escape'&&(choice>=0||hovered>=0)){
   e.preventDefault();closeSkill(!!e.target.closest('.useCase'));return;
 }
 if(!raf&&current==='projects'){
   if(reading&&e.key==='Escape'){e.preventDefault();returnCatalog();return}
   if(reading&&!e.shiftKey&&!e.repeat&&['ArrowLeft','ArrowRight'].includes(e.key)){
     e.preventDefault();openProject(e.key===T('ArrowRight','ArrowLeft')?1:-1);return;
   }
   if(!reading&&['ArrowLeft','ArrowRight','Home','End'].includes(e.key)){
     e.preventDefault();
     if(e.key==='Home'||e.key==='End')jumpTo(e.key==='Home'?0:exhibits.length-1);
     else changeSlide(e.key===T('ArrowRight','ArrowLeft')?1:-1);
     return;
   }
 }
 if(e.key==='Escape'){
   if(!peek.hidden){clearPeek(true);return}
   if(target!=='home'||raf){if(target==='home')finish('home');else go('home')}
   else clearPeek();
 }else if(e.key.startsWith('Arrow')&&current==='home'&&!raf){
   const index=places.findIndex(p=>p.id===document.activeElement?.dataset?.place);
   if(index<0&&document.activeElement!==document.body)return;
   e.preventDefault();
   const prev=e.key==='ArrowUp'||e.key===T('ArrowLeft','ArrowRight');
   const next=index<0?0:(index+places.length+(prev?-1:1))%places.length;
   if(!peek.hidden)clearPeek();
   $('#place-'+places[next].id).focus({preventScroll:true});
 }
});
// Persist an expanded Quick View only on its source entry. Neighbors
// share one history entry and never force a trip through the map.
function quickProject(slug){
 if(!dialog.open||!exhibits.some(p=>p.slug===slug))return;
 const quick={slug,top:dialog.scrollTop,open:$$('#panelBody details').map(d=>d.open),choice,personal};
 const state=activeHash()==='home'?{viaMap:true,depth:1}:visitState(1);
 history.replaceState({...history.state,quickReturn:quick},'');
 if(!navigateTo('projects/'+slug,{...state,fromQuick:true}))return;
 dialog.close();clearPeek();soundStop();
 finish('projects',true);
}
function restoreRoute(){
 normalizeRoute();
 const id=activeHash(),idx=projectHash(),saved=history.state?.quickReturn;
 if(saved){
   if(dialog.open&&dialog.querySelector('[data-project]'))return;
   if(id==='skills')choice=saved.choice;
   if(id==='about')personal=saved.personal;
   finish(id,false);
   const trigger=id==='home'?$('.quick'):$('#inside [data-open=menu]');
   trigger?.focus({preventScroll:true});
   openPanel('quick');
   $$('#panelBody details').forEach((d,i)=>d.open=!!saved.open[i]);
   const origin=$$('#panelBody [data-project]').find(b=>b.dataset.project===saved.slug);
   origin?.focus({preventScroll:true});dialog.scrollTop=saved.top;
   return;
 }
 if(history.state?.fromQuick&&id==='projects'){
   if(dialog.open)dialog.close();
   if(!reading||idx!==slide)finish(id,true);
   return;
 }
 if(id===target&&id===current){
   if(id!=='projects'||(idx===-1&&!reading)||(reading&&idx===slide))return;
 }
 if(raf&&id===target)return;
 go(id,false);
}
addEventListener('popstate',restoreRoute);
addEventListener('hashchange',restoreRoute);
addEventListener('resize',fit);
touchFirst.addEventListener?.('change',title);
document.addEventListener('visibilitychange',()=>{coastalAudio.listen();if(document.hidden){soundStop();waitSea();if(raf)finish(target,false)}else {
  measurePacing();
  if(!route&&moving){if(waterReady===images)showSea();else scheduleCamera()}
 }});
media.addEventListener('change',e=>{if(e.matches){moving=false;preferences();soundStop();resetStrip();clearReveal();if(raf)finish(target,false);showSea()}});
canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();dead=true;pendingCamera=null;waitSea();waterReady=null;if(raf)finish(target,false);canvas.hidden=true});
canvas.addEventListener('webglcontextrestored',()=>{camera=null;dead=false;seaUnavailable=false;if(current==='skills'||current==='about')settleRoom(current);else scheduleCamera()});
$('#moreBio').onclick=bioToggle;
normalizeRoute();
scene.hidden=false;
bindCatalog();fit();translate();finish(activeHash(),false);measurePacing();
document.getElementById('reader').hidden=true;
scene.inert=false;
document.documentElement.classList.add('interactive');
document.fonts.ready.then(position);
document.fonts.addEventListener?.('loadingdone',position);
