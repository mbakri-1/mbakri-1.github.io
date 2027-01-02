// Each catalog record extends its Quick View entry. All slides use one template.
const exhibits=places.find(p=>p.id==='projects').items;
const studio=document.getElementById('studio'),story=document.getElementById('story'),screenUI=document.getElementById('monitor');
const indexOfSlide=n=>((n%exhibits.length)+exhibits.length)%exhibits.length;
const projectArt=p=>artPath(p+'.webp');
let slide=0,reading=false;
let primed=false;
function primeCatalog(){
 if(primed||current!=='home'||raf)return;
 primed=true;
 paintCatalog();
 for(const img of studio.querySelectorAll('img'))img.decode().catch(()=>{});
}
function setArt(node,name){
 if(node.dataset.art===name&&(!node.complete||node.naturalWidth))return;
 node.dataset.art=name;node.src=projectArt(name);
}
function projectHash(){
 const index=exhibits.findIndex(p=>routeHere()==='projects/'+p.slug);
 return index;
}
function measureStudio(){
 const {w,h}=layout;
 const compact=w<920||h<545||w/h<1.19;
 studio.classList.toggle('compact',compact);
 // Close monitor view from the workstation mockup. Align the live screen to the bezel.
 const wide=Math.max(w*1.245,Math.min(h*1.94,w*1.334));
 const tall=Math.min(Math.max(h*1.245,w*.57),h*1.49);
 layout.monitor={compact,wide,tall};
 studio.style.setProperty('--sw',wide+'px');
 studio.style.setProperty('--sh',tall+'px');
}
const strip=document.getElementById('shelf'),track=document.getElementById('track');
let face=document.getElementById('projectFace');
// Each project keeps its own image and text throughout the drag. Adjacent
// cards wrap only while completely outside the monitor.
const cards=exhibits.map((item,i)=>{
 const button=i?face.cloneNode(true):face;
 if(i){button.removeAttribute('id');track.append(button)}
 return button;
});
function fillFace(card,p){
 card.dataset.slug=p.slug;
 card.style.setProperty('--base',p.paper);card.style.setProperty('--a',p.accent);
 setArt(card.querySelector('.artwork'),p.image);
 setArt(card.querySelector('.edgeArt img'),p.image);
 card.setAttribute('aria-label',T('View project','عرض المشروع')+' · '+text(p.name));
 for(const [key,value] of [['kind',text(p.tag)],['projectTitle',text(p.name)],['claim',text(p.caption)],['projectCTA',T('View project','عرض المشروع')]]){
    card.querySelector('.'+key).textContent=value;
 }
}
function paintCatalog(){
 setArt($('#workroom'),'Studio');setArt($('#farwall'),'Hall');
 $('#projectsName').textContent=T('Projects','المشاريع');
 cards.forEach((card,i)=>fillFace(card,exhibits[i]));
 if(!$('#pips').children.length)$('#pips').innerHTML=exhibits.map((v,i)=>'<button data-to="'+i+'"></button>').join('');
 $$('#pips button').forEach((b,i)=>b.setAttribute('aria-label',text(exhibits[i].name)));
 studio.setAttribute('aria-label',T('Projects','المشاريع'));
 studio.setAttribute('aria-roledescription',T('carousel','معرض'));
 positionInDeck=slide;
 renderDeck(true);
 setActiveCard();
}
let drag=null,positionInDeck=0,displayed=-1,glide=0,goal=null;
let wheelFlow=null,wheelStop=0,suppressClick=false;
function spacing(){return layout.monitor.compact?1+.0275/.81:1+.015/.8}
function stride(){return track.getBoundingClientRect().width*spacing()}
function wrappedGap(value,total){return value-total*Math.floor(value/total+.5)}
const projectNumbers=['en','ar-SA-u-nu-arab'].map(lang=>new Intl.NumberFormat(lang,{useGrouping:false}));
function projectCount(index){
 const fmt=projectNumbers[+ar];
 return fmt.format(index+1)+T(' of ',' من ')+fmt.format(exhibits.length);
}
function renderDeck(force=false){
 const nearest=indexOfSlide(Math.round(positionInDeck));
 if(force||displayed!==nearest){
   displayed=nearest;
   studio.style.setProperty('--a',exhibits[nearest].accent);
   $('#count').textContent=projectCount(nearest);
   $$('#pips button').forEach((b,i)=>b.setAttribute('aria-current',String(nearest===i)));
   for(const [step,name] of [[-1,'prev'],[1,'next']]){
     const adjacent=exhibits[indexOfSlide(nearest+step)];
     $('#'+name).setAttribute('aria-label',(step>0?T('Next project','المشروع التالي'):T('Previous project','المشروع السابق'))+' · '+text(adjacent.name));
   }
 }
 const direction=ar?-1:1;
 cards.forEach((card,i)=>{
   const d=wrappedGap(i-positionInDeck,cards.length);
   // Card spacing comes from the same grid used to measure the gesture.
   card.style.transform='translate3d('+(d*direction*spacing()*100)+'%,0,0)';
   card.querySelector('.edgeArt').style.opacity=String(soft(.66,.97,Math.abs(d)));
   card.style.visibility=Math.abs(d)>1.24?'hidden':'';
 });
}
function setActiveCard(){
 const transfer=document.activeElement===face;
 face.removeAttribute('id');face=cards[slide];face.id='projectFace';
 cards.forEach(card=>{
   card.inert=card!==face;
   if(card===face)card.removeAttribute('aria-hidden');else card.setAttribute('aria-hidden','true');
 });
 if(transfer&&document.activeElement!==face&&!reading)face.focus({preventScroll:true});
}
function stopGlide(){
 cancelAnimationFrame(glide);glide=0;goal=null;
 clearTimeout(wheelStop);wheelFlow=null;
}
function resetStrip(){
 stopGlide();
 const prev=drag;drag=null;if(prev?.held)suppressClick=true;
 if(prev&&strip.hasPointerCapture(prev.id))strip.releasePointerCapture(prev.id);
 strip.classList.remove('moving','dragging');
 positionInDeck=slide;
 if(displayed>=0&&current==='projects')renderDeck();
}
function land(target){
 const previous=slide;
 stopGlide();
 slide=indexOfSlide(target);positionInDeck=slide;
 strip.classList.remove('moving','dragging');
 renderDeck();setActiveCard();
 if(previous!==slide)$('#announce').textContent=text(exhibits[slide].name)+' · '+$('#count').textContent;
}
// Interpolate from the last drawn position, with matching initial speed.
// Every input can take control again without reading a stale CSS transform.
function coastTo(target,velocity=0,manual=false){
 stopGlide();
 const start=positionInDeck,travel=target-start,amount=Math.abs(travel);
 if(!moving||amount<.001){land(target);return}
 goal=target;strip.classList.add('moving');
 const ms=manual?clamp(145+318*Math.sqrt(amount)-Math.abs(velocity)*16500,130,490):clamp(315+150*amount,325,620);
 const slope=manual?clamp(velocity*ms/travel,0,2.68):.34;
 const begin=performance.now();
 function tick(now){
   const t=clamp((now-begin)/ms,0,1);
   if(t>=1){land(target);return}
   const ease=t*t*(3-2*t)+slope*t*(1-t)*(1-t);
   positionInDeck=start+travel*ease;renderDeck();
   glide=requestAnimationFrame(tick);
 }
 glide=requestAnimationFrame(tick);
}
function changeSlide(step){
 if(drag||reading||raf||current!=='projects')return;
 // Count each command, but skip redundant full laps on key repeat.
 let target=(goal??Math.round(positionInDeck))+step;
 if(Math.abs(target-positionInDeck)>cards.length)target-=Math.sign(target-positionInDeck)*cards.length;
 coastTo(Math.round(target));
}
function jumpTo(index){
 if(drag||reading||raf||current!=='projects')return;
 const step=wrappedGap(index-positionInDeck,cards.length);
 coastTo(Math.round(positionInDeck+step));
}
function releaseTarget(start,pos,velocity,width){

 const displacement=pos-start;
 const forward=Math.sign(displacement);
 const pixels=Math.abs(displacement)*width;
 const flick=pixels>=14&&forward*velocity*width>.32;
 if(pixels<Math.min(65,width*.112)&&!flick)return Math.round(pos);
 const projected=pos+clamp(velocity*105,-.28,.28);
 // A real reversal cancels a flick even when the original pull was long.
 if(forward*velocity*width<-.23)return Math.round(projected);
 // When catching a card in motion, the first stop is the card ahead
 // of the grab point. Pulling it back must never skip past that card.
 const aligned=Math.abs(start-Math.round(start))<.04?Math.round(start):start;
 const first=(forward>0?Math.floor(aligned):Math.ceil(aligned))+forward;
 // Carry a sustained flick into a second card only after the hand has
 // already moved beyond the first stop. Keep short swipes predictable.
 return (pos-first)*forward>.22?Math.round(projected):first;
}
function finishGesture(g,cancelled,now){
 const velocity=g.speed*clamp(1-(now-g.time)/95,0,1);
 const target=cancelled?Math.round(positionInDeck):releaseTarget(g.start,positionInDeck,velocity,g.width);
 coastTo(target,cancelled?0:velocity,true);
}
function bindCatalog(){
 $('#prev').onclick=()=>changeSlide(-1);
 $('#next').onclick=()=>changeSlide(1);
 $('#pips').onclick=e=>{const b=e.target.closest('[data-to]');if(b)jumpTo(Number(b.dataset.to))};
 $('#storyPrev').onclick=()=>openProject(-1);
 $('#storyNext').onclick=()=>openProject(1);
 strip.addEventListener('dragstart',e=>e.preventDefault());
 strip.addEventListener('pointerdown',e=>{
   if(!e.isPrimary||e.button!==0||reading||raf||drag||current!=='projects')return;
   suppressClick=false;
   const arrow=!!e.target.closest('#prev,#next');
   const interrupted=!arrow&&(goal!=null||!!wheelFlow);
   if(interrupted)stopGlide();
   drag={x:e.clientX,y:e.clientY,id:e.pointerId,time:e.timeStamp,last:e.clientX,speed:0,
     start:positionInDeck,width:stride(),held:false,arrow,interrupted};
 });
 function move(e){
   const g=drag;
   if(!g||g.id!==e.pointerId)return;
   const dx=e.clientX-g.x,dy=e.clientY-g.y;
   if(!g.held){
     if(Math.abs(dx)<5||Math.abs(dy)>Math.abs(dx)*1.22){
       if(Math.abs(dy)>10&&Math.abs(dy)>Math.abs(dx)*1.35){
         drag=null;suppressClick=true;
         if(g.interrupted)finishGesture(g,true,e.timeStamp);
       }
       return;
     }
     if(g.arrow){stopGlide();g.start=positionInDeck}
     g.held=true;
     strip.classList.add('moving','dragging');
     if(e.type==='pointermove')try{strip.setPointerCapture(e.pointerId)}catch{}
   }
   const sign=ar?1:-1;
   if(e.clientX!==g.last){
     const dt=Math.max(1,e.timeStamp-g.time);
     const speed=(e.clientX-g.last)*sign/dt;
     // Let go of old momentum as soon as the visitor pulls back.
     if(Math.abs(e.clientX-g.last)>=3&&g.speed*speed<0)g.speed=0;
     g.speed+=(clamp(speed,-3,3)/g.width-g.speed)*Math.min(1,dt/34);
     g.last=e.clientX;g.time=e.timeStamp;
   }
   positionInDeck=g.start+dx*sign/g.width;
   renderDeck();
 }
 function release(e){
   if(!drag||drag.id!==e.pointerId)return;
   if(e.type==='pointerup')move(e);
   const g=drag;drag=null;
   if(!g)return;
   strip.classList.remove('dragging');
   if(!g.held&&!g.interrupted)return;
   suppressClick=true;
   finishGesture(g,e.type!=='pointerup',e.timeStamp);
 }
 window.addEventListener('pointermove',move,{passive:true});
 window.addEventListener('pointerup',release);
 window.addEventListener('pointercancel',release);
 strip.addEventListener('lostpointercapture',e=>{if(e.target===strip)release(e)});
 window.addEventListener('blur',()=>{
   if(drag||wheelFlow){
     drag=null;suppressClick=true;strip.classList.remove('dragging');
     coastTo(Math.round(positionInDeck),0,true);
   }
 });
 strip.addEventListener('click',e=>{
   if(e.detail&&suppressClick){suppressClick=false;e.preventDefault();e.stopImmediatePropagation()}
 },true);
 track.onclick=e=>{if(!glide&&!drag&&!wheelFlow&&face.contains(e.target))openProject()};
 let lastWheel=-Infinity;
 studio.addEventListener('wheel',e=>{
   const x=e.deltaX||(e.shiftKey?e.deltaY:0);
   if(current!=='projects'||e.ctrlKey||!x||(!e.shiftKey&&Math.abs(x)<Math.abs(e.deltaY))||drag||reading||raf)return;
   if(e.cancelable)e.preventDefault();
   // Preserve trackpad direction and inertial tails. One burst has one release.
   const dt=e.timeStamp-lastWheel;lastWheel=e.timeStamp;
   if(!wheelFlow){
     if(dt<190&&Math.abs(x)<3)return;
     stopGlide();strip.classList.add('moving');
     wheelFlow={start:positionInDeck,width:stride(),time:e.timeStamp-16,speed:0};
   }
   const g=wheelFlow,dx=x*(ar?-1:1)*(e.deltaMode===1?18:e.deltaMode===2?g.width:1);
   const speed=dx/Math.max(5,e.timeStamp-g.time);
   g.speed=.58*g.speed+.42*clamp(speed,-2.5,2.5)/g.width;
   g.time=e.timeStamp;positionInDeck+=dx/g.width;
   renderDeck();clearTimeout(wheelStop);
   wheelStop=setTimeout(()=>{if(wheelFlow===g)finishGesture(g,false,g.time)},92);
 },{passive:false});
}
function paintStory(focus){
 $('#announce').textContent='';
 const p=exhibits[slide];
 story.style.setProperty('--a',p.accent);
 story.dataset.slug=p.slug;
 const hero=$('#storyImage');
 hero.alt=p.alt?text(p.alt):'';
 // Leave the card image visible until its full-size variant decodes.
 const name=p.hero||p.image;
 const candidate=cards[slide].querySelector('.artwork');
 if(p.hero&&hero.dataset.art!==name&&candidate.complete&&candidate.naturalWidth){
   setArt(hero,p.image);
   const full=new Image();
   setArt(full,name);
   full.decode().then(()=>{
     if(reading&&exhibits[slide]===p)setArt(hero,name);
   }).catch(()=>{}); // Keep the already decoded card if the large file fails.
 }else setArt(hero,name);
 $('#eyebrow').textContent=text(p.status);
 $('#storyTitle').textContent=text(p.name);
 $('#explain').textContent=text(p.copy);
 $('#website').replaceChildren();
 if(p.link)$('#website').innerHTML=external(text(p.cta),p.link);
 const nav=$('#storyNav');
 nav.hidden=exhibits.length<2;
 nav.setAttribute('aria-label',T('Browse projects','تصفّح المشاريع'));
 for(const step of [-1,1]){
   const prev=step<0;
   const neighbor=exhibits[indexOfSlide(slide+step)];
   const label=prev?T('Previous project','المشروع السابق'):T('Next project','المشروع التالي');
   const control=prev?$('#storyPrev'):$('#storyNext');
   control.innerHTML=ico('back')+'<span>'+label+'</span><b></b>';
   control.querySelector('b').textContent=text(neighbor.name);
   control.setAttribute('aria-label',label+' · '+text(neighbor.name));
 }
 document.title=text(p.name)+' · '+text(person);
 if(focus){story.scrollTop=0;$('#storyTitle').focus({preventScroll:true})}
}
function setBackLabel(){
 const b=$('#inside [data-go="home"] span');
 b.textContent=reading&&history.state?.fromQuick?T('Quick View','عرض سريع'):reading&&history.state?.fromSkill?T('Skills','المهارات'):reading?T('Catalog','المشاريع'):T('World','العالم');
}
// The catalog stays in place during the reveal. The selected photograph
// leaves the screen, occupies the hero, then dissolves into the full scene.
let reveal=[],ghost=null,visit=0;
function clearReveal(){
 visit++;
 for(const a of reveal){a.onfinish=null;a.cancel()}
 reveal=[];ghost?.remove();ghost=null;
 face.querySelector('.artwork').style.visibility='';
 story.style.pointerEvents='';
 story.hidden=!reading;story.inert=!reading;
}
function morph(opening){
 const ticket=visit;
 const cover=$('#storyImage'),tile=face.querySelector('.artwork');
 const a=tile.getBoundingClientRect(),b=cover.getBoundingClientRect();
 const h=scene.clientHeight;
 if(a.width<1||a.bottom<0||a.top>=h||b.bottom<60){
   const fade=story.animate([{opacity:0},{opacity:1}],{duration:350,direction:opening?'normal':'reverse',fill:'both'});
   reveal.push(fade);fade.onfinish=()=>{if(reveal.includes(fade))clearReveal()};
   return;
 }
 const ms=opening?685:535;
 const run=(n,k)=>{
   const anim=n.animate(k,{duration:ms,fill:'both',direction:opening?'normal':'reverse',easing:'cubic-bezier(.35,.04,.17,1)'});
   reveal.push(anim);return anim;
 };
 story.style.pointerEvents='none';
 // Dissolve the workstation around the moving photograph with no hard wipe.
 const main=run(story,[{backgroundColor:'rgba(7,18,31,0)'},{backgroundColor:'rgba(7,18,31,.92)',offset:.51},{backgroundColor:'#07121f'}]);
 run($('#shade'),[{opacity:0},{opacity:0,offset:.39},{opacity:1,offset:.91},{opacity:1}]);
 ghost=tile.cloneNode(false);ghost.className='journeyArt';
 $('#storyCover').append(ghost);
 tile.style.visibility='hidden';
 const origin=$('#storyCover').getBoundingClientRect();
 const box=r=>({top:(r.top-origin.top)+'px',left:(r.left-origin.left)+'px',width:r.width+'px',height:r.height+'px'});
 // Hold a single opaque image until it is aligned exactly with the hero.
 const full={...box(b),objectPosition:getComputedStyle(cover).objectPosition,borderRadius:'0px'};
 run(ghost,[{...box(a),objectPosition:'50% 50%',borderRadius:'14px',opacity:1},{...full,opacity:1,offset:.79},{...full,opacity:0}]);
 run(cover,[{opacity:0},{opacity:0,offset:.69},{opacity:1,offset:.81},{opacity:1}]);
 for(const x of [$('#headline'),$('#storyCopy')]){
   run(x,[{opacity:0,transform:'translateY(19px)'},{opacity:0,offset:x.id==='headline'?.70:.65},{opacity:1,transform:'none'}]);
 }
 main.onfinish=()=>{if(ticket===visit)clearReveal()};
}
function showProjects(focus=false){
 const idx=projectHash(),old=slide;
 // A duplicate history notification must never cancel an active reveal.
 if(focus&&reveal.length&&((reading&&idx===slide)||(!reading&&idx===-1)))return;
 const wasReading=reading&&!story.hidden;
 resetStrip();clearReveal();
 $('#announce').textContent='';
 reading=idx!==-1;
 if(reading)slide=idx;
 if(reading&&history.state?.fromSkill&&!skillReturn&&skillSet[history.state.selected]){
   skillReturn={selected:history.state.selected,top:0};
 }
 // A direct overview (including Quick View) needs no hidden workstation
 // download. The ordinary carousel stays mounted for the image morph.
 const direct=reading&&(history.state?.fromQuick||history.state?.fromSkill||studio.hidden);
 studio.hidden=!!direct;studio.inert=reading;studio.style.transform='';
 studio.setAttribute('aria-hidden',String(reading));
 setBackLabel();measureStudio();
 if(!direct)paintCatalog();
 const blend=focus&&moving&&!!story.animate;
 story.hidden=false;story.inert=!reading;
 if(reading){
   if(wasReading&&old!==idx&&blend&&$('#storyImage').naturalWidth){
     const prevImage=$('#storyImage'),css=getComputedStyle(prevImage);
     const priorGeometry={inset:'auto',top:'0',left:prevImage.offsetLeft+'px',width:prevImage.offsetWidth+'px',height:prevImage.offsetHeight+'px',maskImage:css.maskImage,objectPosition:css.objectPosition};
     ghost=prevImage.cloneNode(false);ghost.alt='';ghost.removeAttribute('id');ghost.className='journeyArt';
     ghost.style.zIndex='0';
     const cover=$('#storyCover');Object.assign(ghost.style,priorGeometry);cover.append(ghost);
     const a=ghost.animate([{opacity:1},{opacity:0}],{duration:460,fill:'both'});
     reveal.push(a);
     for(const n of [$('#headline'),$('#storyCopy')])reveal.push(n.animate([{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'none'}],{duration:405}));
     a.onfinish=()=>{if(reveal.includes(a))clearReveal()};
   }
   paintStory(focus);
   if(!wasReading&&blend&&!direct)morph(true);
   return;
 }
 document.title=T('Projects','المشاريع')+' · '+text(person);
 if(wasReading&&blend)morph(false);else story.hidden=true;
 if(focus){
  if(!wasReading)screenUI.scrollTop=0;
  $(wasReading?'#projectFace':'#projectsName').focus({preventScroll:true});
 }
}
function openProject(step=0){
 // Neighbors replace only the detail. A single Back still returns to
 // the originating catalog, skill or Quick View, even after a full lap.
 const key='projects/'+exhibits[indexOfSlide(slide+step)].slug;
 const state=reading?history.state:{...visitState(1),fromScreen:true};
 if(!navigateTo(key,state,reading))return;
 showProjects(true);
}
function returnCatalog(){
 if(history.state?.fromScreen||history.state?.fromSkill||history.state?.fromQuick){history.back();return}
 if(!navigateTo('projects',visitState(),true))return;
 showProjects(true);
}
