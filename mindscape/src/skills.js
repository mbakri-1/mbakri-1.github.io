// Orb artwork, pointer area, stem and label all refer to the same art coordinates.
const pavilion=document.getElementById('pavilion'),skillPanel=document.getElementById('skillPanel');
let choice=-1,hovered=-1,skillTimer,skillReturn=null;
function preparePavilion(){
 setArt($('#skillWall'),'Pavilion');
 prepareBay();
}
function prepareBay(){
 const bay=$('#vista');
 if(!bay.getAttribute('src'))bay.src=artPath('Bay.jpg');
}
function layoutPavilion(){
 const {w,h}=layout;
 const scale=Math.min(h/1008,w/783);
 const width=1586*scale,height=992*scale;
 const left=w*.5-1105*scale,top=h*.5-477*scale;
 const tall=w/h<1.208||w<685;
 pavilion.classList.toggle('tall',tall);
 const dusk=Math.max(0,Math.min(1.55,(h/scale-1008)/700));
 layout.galleryArt={width,height,left,top,mirror:false,scale,tall,dusk};
 const art=$('#brass');
 Object.assign(art.style,{width:width+'px',height:height+'px',left:left+'px',top:top+'px'});

 placeSkills();
}
function placeSkills(){
 if(pavilion.hidden||!layout.galleryArt)return;
 const {w,h}=layout,{top,left,scale:s,tall}=layout.galleryArt;
 const inset=Math.max(10,Math.min(30,w*.025));
 const navEdge=Math.max(68,$('#inside').getBoundingClientRect().bottom+9);
 const items=$$('.skill');
 // Read dimensions together. On arrival the actual label width can change
 // when the language, viewport or local font changes.
 const sizes=items.map(el=>{
   const [pin,preview,card]=['.pin','.preview','.useCase'].map(k=>el.querySelector(k));
   return [pin.offsetWidth,pin.offsetHeight,preview.offsetWidth,preview.offsetHeight,card.offsetWidth,card.offsetHeight];
 });
 const limit=(n,size,beg,end)=>clamp(n,beg+size/2,Math.max(beg+size/2,end-size/2));
 items.forEach((el,i)=>{
   const [pw,ph,bw,bh,cw,ch]=sizes[i];
   const [u,v,r]=skillSet[i].center;
   const x=left+s*u,y=top+s*v,side=i===1?-1:1;
   let lx,ly;
   if(tall){
     const gap=Math.min(h*.352,Math.max(s*382,h*.245));
     lx=i?w*.5+side*Math.max(w*.239,(sizes[1][0]+sizes[2][0])*.25+5):w*.5;
     ly=i?h*.5+gap:Math.max(w<=415?(h<=620?130:153):95,h*.5-gap);
   }else{
     lx=w*.5+side*(i===0?(.298*s*992+w*.065):(.443*s*992+w*.047));
     ly=i===0?.237*h:i===1?.679*h:.711*h;
   }
   lx=limit(lx,pw,inset,w-inset);ly=limit(ly,ph,navEdge,h-inset);
   const a=Math.atan2(ly-y,lx-x),radius=r*s+Math.max(3.5,r*s*.077);
   const ax=x+Math.cos(a)*radius-lx,ay=y+Math.sin(a)*radius-ly;
   const bx=limit(lx,bw,inset,w-inset),by=limit(ly,bh,navEdge,h-inset);
   const vals={lx,ly,sx:x-lx,sy:y-ly,size:Math.max(44,r*2.08*s),px:bx-lx-bw/2,py:by-ly-bh/2};
   for(const [k,n] of Object.entries(vals))el.style.setProperty('--'+k,n+'px');
   for(const line of el.querySelectorAll('line')){
     line.setAttribute('x2',ax);line.setAttribute('y2',ay);
   }
   // Terminate on a fine crescent just beyond the glass. Leave the full
   // visible sphere free, including the highlight when it lights up.
   const arc=el.querySelector('.rimLight'),gradient=el.querySelector('linearGradient');
   const angle=clamp(17/radius,.225,.46);
   const x1=x-lx+Math.cos(a-angle)*radius,y1=y-ly+Math.sin(a-angle)*radius;
   const x2=x-lx+Math.cos(a+angle)*radius,y2=y-ly+Math.sin(a+angle)*radius;
   arc.setAttribute('d','M'+x1+' '+y1+' A'+radius+' '+radius+' 0 0 1 '+x2+' '+y2);
   for(const [k,n] of Object.entries({x1,y1,x2,y2}))gradient.setAttribute(k,n);
   const detail=el.querySelector('.useCase');
   const edge=side<0?w*.5-361*s-cw*.5:w*.5+361*s+cw*.5;
   const cardX=limit(side<0?Math.min(edge,lx):Math.max(edge,lx),cw,inset,w-inset);
   const cardY=limit(ly,ch,navEdge,h-inset);
   detail.style.left=tall?'':cardX-cw/2+'px';
   detail.style.top=tall?'':cardY-ch/2+'px';
 });
}
function markSkill(){
 const hot=hovered<0?choice:hovered;
 pavilion.classList.toggle('showing',choice>=0);
 const spill=$('#pool');
 if(hot>=0){
   const item=skillSet[hot];
   spill.style.setProperty('--light',item.glow);
   spill.style.left=item.center[0]/15.86+'%';
   spill.style.top=(477+64*(5.56+3.65*layout.galleryArt.dusk))/9.92+'%';
 }
 spill.classList.toggle('lit',hot>=0);
 $$('.halo').forEach((n,i)=>n.classList.toggle('lit',hot===i));
 $$('.skill').forEach((n,i)=>{
   const open=i===choice;
   n.classList.toggle('lit',hovered===i);
   n.classList.toggle('chosen',open);
   const b=n.querySelector('.topic'),detail=n.querySelector('.useCase');
   b.setAttribute('aria-expanded',String(open));
   detail.inert=!open;detail.setAttribute('aria-hidden',String(!open));
 });
}
function playSkillCue(){
 if(sound&&moving)play('glow');
}
function hoverSkill(i){
 clearTimeout(skillTimer);
 if(hovered===i||current!=='skills'||raf)return;
 if(choice>=0&&i>=0&&(choice===i||layout.galleryArt.tall))return;
 hovered=i;markSkill();
 if(i>=0&&choice!==i)playSkillCue();
}
function closeSkill(refocus=false){
 const old=choice;clearTimeout(skillTimer);
 choice=hovered=-1;markSkill();
 if(refocus&&old>=0){
    $('#topic'+old).focus({preventScroll:true});
    hoverSkill(-1);
 }
}
function selectSkill(i){
 if(raf||current!=='skills')return;
 if(choice===i){closeSkill();return}
 if(hovered!==i)playSkillCue();
 clearTimeout(skillTimer);hovered=-1;choice=i;markSkill();
 const detail=$('#use'+i);detail.scrollTop=0;
 detail.focus({preventScroll:true});
}
function paintPavilion(focus=false){
 preparePavilion();
 hovered=-1;clearTimeout(skillTimer);
 document.title=text(place('skills').name)+' · '+text(person);
 $('#spheres').replaceChildren();$('#subjects').replaceChildren();
 skillSet.forEach((skill,i)=>{
   const [x,y,r]=skill.center;
   const label=text(skill.title),idx=exhibits.findIndex(p=>p.slug===skill.key),project=exhibits[idx];
   const halo=document.createElement('span');
   halo.className='halo';halo.style.setProperty('--light',skill.glow);
   Object.assign(halo.style,{left:x/15.86+'%',top:y/9.92+'%',width:4.66*r/15.86+'%',height:4.66*r/9.92+'%'});
   $('#spheres').append(halo);
   const block=document.createElement('div');
   block.className='skill';block.id='subject'+i;block.style.setProperty('--ray',skill.color);
   const projectName=text(project.name),tools='<bdi>'+text(skill.tools)+'</bdi>';
   block.innerHTML='<button class="topic" id="topic'+i+'" aria-controls="use'+i+'" aria-labelledby="pin'+i+'" aria-describedby="preview'+i+'">'+
     '<svg class="filament" aria-hidden="true"><defs><linearGradient id="glint'+i+'" gradientUnits="userSpaceOnUse">'+
     '<stop stop-color="'+skill.color+'" stop-opacity="0"/><stop offset=".5" stop-color="'+skill.color+'"/><stop offset="1" stop-color="'+skill.color+'" stop-opacity="0"/></linearGradient></defs>'+
     '<line class="wire"/><line class="light"/><path class="rimLight" stroke="url(#glint'+i+')"/></svg>'+
     '<span class="sphere" aria-hidden="true"></span>'+
     '<span class="pin" id="pin'+i+'">'+label+ico('diag','hot')+'</span>'+
     '<span class="preview glass"><b aria-hidden="true">'+label+ico('diag','hot')+'</b><span id="preview'+i+'"><small>'+tools+'</small><span class="projectRef"><img alt=""><bdi>'+projectName+'</bdi></span></span></span></button>'+
     '<section class="useCase glass" id="use'+i+'" tabindex="-1" aria-labelledby="useTitle'+i+'">'+
     '<h3 id="useTitle'+i+'">'+label+'</h3><button class="close" aria-label="'+T('Close','إغلاق')+'">'+ico('X')+'</button><b>'+tools+'</b><p>'+text(skill.description)+'</p>'+
     '<button class="skillLink"><img alt=""><span>'+T('View ','عرض ')+'<bdi>'+projectName+'</bdi></span>'+ico('back','onward')+'</button></section>';
   $('#subjects').append(block);
   for(const img of block.querySelectorAll('img'))setArt(img,project.image);
   const topic=block.querySelector('.topic');
   topic.onpointerenter=e=>{if(e.pointerType!=='touch')hoverSkill(i)};
   topic.onpointerleave=()=>{clearTimeout(skillTimer);skillTimer=setTimeout(()=>{if(hovered===i&&!topic.matches(':focus-visible'))hoverSkill(-1)},145)};
   topic.onfocus=()=>{
     if(topic.matches(':focus-visible')){
       if(choice!==i&&choice>=0)closeSkill();
       hoverSkill(i);
     }
   };
   topic.onblur=()=>{if(hovered===i)hoverSkill(-1)};
   topic.onclick=()=>selectSkill(i);
   block.querySelector('.close').onclick=e=>closeSkill(e.detail===0);
   block.querySelector('.skillLink').onclick=()=>openExample(i,idx);
 });
 layoutPavilion();markSkill();
 if(focus){pavilion.scrollTop=0;$('#skillTitle').focus({preventScroll:true})}
}
pavilion.addEventListener('click',e=>{if(choice!==-1&&!e.target.closest('.skill'))closeSkill()});
document.fonts.ready.then(placeSkills);
function openExample(i,index){
 skillReturn={selected:i,top:pavilion.scrollTop};
 if(!navigateTo('projects/'+exhibits[index].slug,{...visitState(1),fromSkill:true,selected:i}))return;
 go('projects',false);
}
function resetPavilion(){
 clearTimeout(skillTimer);hovered=-1;
 if(!skillReturn)choice=-1;
}
