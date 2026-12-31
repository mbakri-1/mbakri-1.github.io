// GitHub Pages can serve each of these paths directly, without a rewrite rule.
// This module also runs inside the static page generator.
const routeKey=(path,hash='')=>{
 const pathKey=path.replace(/^\/(ar\/)?/,'').replace(/index\.html$/,'').replace(/\/$/,'');
 const key=hash.startsWith('#')?hash.slice(1):pathKey;
 return key||'home';
};
const pageURL=(key,arabic)=> (arabic?'/ar/':'/')+(key==='home'?'':key+'/');
const isArabicPath=path=>path==='/ar'||path.startsWith('/ar/');
const routeHere=()=>routeKey(location.pathname,location.hash);
const sectionKeys=()=>['home',...places.map(p=>p.id),...places.find(p=>p.id==='projects').items.map(p=>'projects/'+p.slug)];
function metadata(key,arabic){
 const locale=Number(arabic),item=places.find(p=>p.id===key);
 const project=places.find(p=>p.id==='projects').items.find(p=>'projects/'+p.slug===key);
 const subject=project||item;
 return {
   title:subject?subject.name[locale]+' · '+person[locale]:person[locale]+' · '+(arabic?'علوم الحاسب والذكاء الاصطناعي':'Computer Science & AI'),
   description:(project?.desc||item?.short||places.find(p=>p.id==='about').short)[locale],
   image:project?(project.hero||project.image)+'.webp':'World.webp'
 };
}
