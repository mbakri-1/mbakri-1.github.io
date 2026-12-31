// Plain HTML uses the exact same records and URLs as the interactive experience.
export const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
export function reader({person,contactMail,social,places,skillSet,pageURL},key,ar,media){
 const t=v=>esc(v[Number(ar)]),word=(en,arabic)=>t([en,arabic]);
 const place=id=>places.find(p=>p.id===id);
 const list=place('projects').items, project=list.find(p=>key==='projects/'+p.slug);
 const href=(id,label)=>'<a href="'+pageURL(id,ar)+'"'+(id===key?' aria-current="page"':'')+'>'+label+'</a>';
 const other='<a class="other-language" lang="'+(ar?'en':'ar')+'" href="'+pageURL(key,!ar)+'">'+word('العربية','English')+'</a>';
 const top='<nav aria-label="'+word('Navigation','التنقل')+'">'+href('home',word('World','العالم'))+places.map(p=>href(p.id,t(p.name))).join('')+other+'</nav>';
 const contacts='<nav class="reading-links" aria-label="'+t(place('contact').name)+'"><a dir="ltr" href="mailto:'+esc(contactMail)+'">'+esc(contactMail)+'</a>'+
   Object.entries(social).map(([k,url])=>'<a href="'+esc(url)+'">'+esc(k)+'</a>').join('')+'</nav>';
 const projects=list.map(p=>'<article><h3>'+href('projects/'+p.slug,t(p.name))+'</h3><p>'+t(p.desc)+'</p></article>').join('');
 const skills=skillSet.map(s=>'<article><h3>'+t(s.title)+'</h3><p>'+t(s.description)+'</p>'+href('projects/'+s.key,t(list.find(p=>p.slug===s.key).name))+'</article>').join('');
 let content='';
 if(project){
   const at=list.indexOf(project);
   const adjacent=(step,label)=>{
      const p=list[(at+step+list.length)%list.length];
      return href('projects/'+p.slug,label+' · '+t(p.name));
   };
   content='<article><h1>'+t(project.name)+'</h1><p class="status">'+t(project.status)+'</p><img class="project-hero" src="'+media[(project.hero||project.image)+'.webp']+'" alt="'+t(project.alt)+'"><p>'+t(project.copy)+'</p>'+
      (project.link?'<a href="'+esc(project.link)+'">'+t(project.cta)+'</a>':'')+'</article>'+
      '<nav aria-label="'+word('Browse projects','تصفح المشاريع')+'">'+adjacent(-1,word('Previous project','المشروع السابق'))+adjacent(1,word('Next project','المشروع التالي'))+'</nav>';
 }else if(key==='home'){
   content='<h1>'+t(person)+'</h1><p>'+t(place('about').short)+'</p><p>'+t(place('about').end)+'</p>'+
      '<h2>'+t(place('projects').name)+'</h2>'+projects+'<h2>'+t(place('skills').name)+'</h2>'+skills;
 }else{
   const p=place(key);
   content='<h1>'+t(p.name)+'</h1>';
   if(key==='about')content+='<h2>'+t(person)+'</h2>'+[...p.bio.work,...p.bio.life,p.end].map(v=>'<p>'+t(v)+'</p>').join('');
   else if(key==='projects')content+=projects;
   else if(key==='skills')content+=skills;
   else content+='<p>'+t(p.short)+'</p>';
 }
 return '<main id="reader">'+top+content+contacts+'</main>';
}
