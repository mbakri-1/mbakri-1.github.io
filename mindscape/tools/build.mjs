// Node only. Prepare the static files for the existing user-site root.
import {readFileSync,writeFileSync,readdirSync,mkdirSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {runInNewContext,Script} from 'node:vm';
import {fileURLToPath} from 'node:url';
import {resolve,dirname,join} from 'node:path';
import {reader,esc} from './reader.mjs';
const here=fileURLToPath(new URL('../',import.meta.url));
const root=resolve(here,'..');
const source=file=>readFileSync(join(here,'src',file),'utf8');
const site='https://mbakri-1.github.io';
const signature=buffer=>createHash('sha256').update(buffer).digest('hex').slice(0,12);
const write=(file,body)=>{
 const dest=resolve(root,file);
 if(!dest.startsWith(root+'/'))throw Error('Unexpected output path');
 mkdirSync(dirname(dest),{recursive:true});writeFileSync(dest,body);
};
const model=runInNewContext(source('text.js')+'\n'+source('routes.js')+'\n({person,places,skillSet,social,contactMail,metadata,sectionKeys,pageURL})');
const {pageURL,sectionKeys,metadata}=model;
const sections=sectionKeys();
if(new Set(sections).size!==sections.length||sections.some(k=>!/^([a-z0-9-]+)(\/[a-z0-9-]+)?$/.test(k)))throw Error('Invalid or duplicate public page');
const media={};
for(const name of readdirSync(join(here,'assets')).sort()){
 if(!/^[\w-]+\.(woff|webp|jpg|m4a)$/.test(name))throw Error('Unrecognized media '+name);
 media[name]='/mindscape/assets/'+name+'?v='+signature(readFileSync(join(here,'assets',name)));
}
const modules=['text','routes','navigation','landmarks','catalog','office','skills','atmosphere','ocean','rotunda','study','camera','acoustics','world'];
// Isolate the scripts from browser named elements. Keep a complete static
// document if JavaScript cannot run or the user asks for the text view.
const js="(function(){'use strict';\nif(new URLSearchParams(location.search).has('read')){for(const a of document.querySelectorAll('#reader a[href^=\"/\"]'))a.search='?read';return;}\nconst mediaFiles="+JSON.stringify(media)+";\n"+
  modules.map(name=>source(name+'.js')).join('\n;\n')+'\n})();\n';
new Script(js);
const css=['style','projects','office','skills','reader'].map(name=>source(name+'.css')).join('\n').replace(/url\(assets\/([\w-]+\.woff)\)/g,(_,name)=>'url('+media[name]+')');
write('mindscape/site.js',js);write('mindscape/site.css',css);
const shell=source('index.html').replace(/<!--(office|skills|projects)-->/g,(_,name)=>source(name+'.html'));
const links=[];
for(const ar of [false,true]){
 for(const key of sections){
  const path=pageURL(key,ar),lang=ar?'ar':'en',meta=metadata(key,ar);
  const title=esc(meta.title),desc=esc(meta.description);
  const alternates=['en','ar','x-default'].map(code=>'<link rel="alternate" hreflang="'+code+'" href="'+site+pageURL(key,code==='ar')+'">').join('\n ');
  const preload=key==='home'?
    ['(aspect-ratio < 91/100)','(aspect-ratio >= 91/100)'].map((q,i)=>'<link rel="preload" as="image" fetchpriority="high" media="'+q+'" href="'+media[i?'World.webp':'WorldP.webp']+'">').join('\n '):'';
  const head=[
   '<title>'+title+'</title>',
   '<meta name="description" content="'+desc+'">',
   '<link rel="canonical" href="'+site+path+'">',alternates,
   '<meta property="og:type" content="website">',
   '<meta property="og:title" content="'+title+'">',
   '<meta property="og:description" content="'+desc+'">',
   '<meta property="og:url" content="'+site+path+'">',
   '<meta property="og:image" content="'+site+media[meta.image]+'">',
   '<meta name="twitter:card" content="summary_large_image">',
   '<link rel="icon" href="/mindscape/monogram.svg" type="image/svg+xml">',
   '<link rel="stylesheet" href="/mindscape/site.css?v='+signature(css)+'">',preload
  ].filter(Boolean).join('\n ');
  const html=shell.replace('{{LANG}}',lang).replace('{{DIR}}',ar?'rtl':'ltr').replace('{{HEAD}}',()=>head)
   .replace('{{READER}}',()=>reader(model,key,ar,media))
   .replace('{{SCRIPT}}','<script defer src="/mindscape/site.js?v='+signature(js)+'"></script>');
  write(path.slice(1)+'index.html',html);
  links.push('  <url><loc>'+site+path+'</loc></url>');
 }
}
write('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+links.join('\n')+'\n</urlset>\n');
write('.nojekyll','');
write('404.html','<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Page not found · Mohammed Fouad Albakri</title><link rel="stylesheet" href="/mindscape/site.css"><main id="reader"><h1>Page not found</h1><nav><a href="/">World</a><a href="/projects/">Projects</a><a href="/contact/">Contact</a></nav><section lang="ar" dir="rtl"><h2>الصفحة غير موجودة</h2><nav><a href="/ar/">العالم</a><a href="/ar/projects/">المشاريع</a><a href="/ar/contact/">تواصل معي</a></nav></section></main></html>\n');
console.log('Prepared '+links.length+' English and Arabic paths for '+site+' and a bilingual 404 page.');
