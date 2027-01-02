// The portrait is a separate, replaceable photo. Only the room mirrors in RTL.
const office=document.getElementById('office');
const bioPanel=document.getElementById('biography');
let personal=false;
function prepareOffice(){
 setArt($('#officeBack'),'Office');setArt($('#portrait'),'portrait');
 prepareBay();
}
function layoutOffice(){
 const {w,h}=layout,stacked=w<810||w/h<1.14;
 office.classList.toggle('stacked',stacked);
 // Keep the portrait at the exact aperture in the original 1585 x 992 plate.
 const roomW=stacked?Math.min(w*1.95,Math.max(514,h*1.05)):Math.max(w,h*1.365);
 const roomH=stacked?roomW*992/1585:Math.max(h,roomW*.49);
 const imageHeight=stacked?Math.min(roomH*.89,Math.max(h*.495,247)):h;
 const top=stacked?imageHeight*.516-roomH*.57:(h-roomH)/2;
 const left=stacked?w*.584-roomW*.724:(w-roomW)/2;
 layout.deskArt={left,top,width:roomW,height:roomH,bottom:(imageHeight-top)/roomH,mirror:ar&&!stacked};
 const art=$('#officeArt');
 art.style.width=roomW+'px';art.style.height=roomH+'px';
 art.style.top=top+'px';art.style.left=left+'px';
 office.style.setProperty('--sceneH',imageHeight+'px');
}
function paintBio(focus=false,swap=false){
 prepareOffice();layoutOffice();
 const copy=place('about').bio;
 $('#portrait').alt=text(person);$('#officeStill').setAttribute('aria-label',text(person));
 $('#bioLabel').textContent=text(personal?place('about').name:copy.place);
 $('#bioTitle').textContent=text(personal?copy.more:person);
 $('#bioBody').replaceChildren(...(personal?copy.life:copy.work).map(pair=>{
   const p=document.createElement('p');p.textContent=text(pair);return p
 }));
 $('#availability').hidden=personal;
 $('#availability').textContent=text(copy.available);
 $('#moreBio').textContent=text(personal?copy.back:copy.more);
 $('#moreBio').setAttribute('aria-pressed',String(personal));
 if(focus){office.scrollTop=0;$('#bioTitle').focus({preventScroll:true})}
 if(swap&&moving){
   for(const n of [$('#bioLabel'),$('#bioTitle'),$('#bioBody'),$('#availability')]){
     n.getAnimations().forEach(a=>a.cancel());
     n.animate([{opacity:0,transform:'translateY(9px)'},{opacity:1,transform:'none'}],{duration:385,easing:'cubic-bezier(.2,.72,.22,1)'});
   }
 }
}
function bioToggle(){
 personal=!personal;paintBio(false,true);
 if(office.scrollTop>0){
   const ceiling=$('#inside').getBoundingClientRect().bottom+16;
   const dy=$('#bioLabel').getBoundingClientRect().top-ceiling;
   if(dy<0)office.scrollBy({top:dy,behavior:moving?'smooth':'instant'});
 }
 $('#announce').textContent=$('#bioTitle').textContent;
}
