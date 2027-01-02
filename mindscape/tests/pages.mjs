import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {runInNewContext,Script} from 'node:vm';
import {join} from 'node:path';
import {createHash} from 'node:crypto';
import {gzipSync} from 'node:zlib';
const source=file=>readFileSync('src/'+file+'.js','utf8');
const {sectionKeys,metadata,pageURL,routeKey,isArabicPath,places}=runInNewContext(source('text')+'\n'+source('routes')+'\n({sectionKeys,metadata,pageURL,routeKey,isArabicPath,places})');
const base='https://mbakri-1.github.io';
const sitemap=readFileSync('../sitemap.xml','utf8');
const all=new Set();
function checkPath(uri){
 const parsed=new URL(uri,base);
 if(parsed.origin!==base)return;
 const path=join('..',parsed.pathname,parsed.pathname.endsWith('/')?'index.html':'');
 assert(existsSync(path),path);
 const id=parsed.searchParams.get('v');
 if(id)assert.equal(createHash('sha256').update(readFileSync(path)).digest('hex').slice(0,12),id,'Rebuild '+path);
}
for(const ar of [false,true])for(const key of sectionKeys()){
 const path=pageURL(key,ar),meta=metadata(key,ar);
 assert(!all.has(path));all.add(path);
 assert.equal(routeKey(path),key);
 assert.equal(routeKey(path+'index.html'),key);
 assert.equal(routeKey('/','#'+key),key);
 assert.equal(isArabicPath(path),ar);
 const html=readFileSync(join('..',path,'index.html'),'utf8');
 assert(html.includes('lang="'+(ar?'ar':'en')+'" dir="'+(ar?'rtl':'ltr')+'"'));
 assert(html.includes('<title>'+meta.title.replaceAll('&','&amp;')+'</title>'));
 assert(html.includes('rel="canonical" href="'+base+path+'"'));
 assert(sitemap.includes('<loc>'+base+path+'</loc>'));
 assert(!/\{\{|reviewWalk|inspectButton|noindex|undefined|localhost|127\.0\.0\.1|\/Users\//.test(html));
 const staticHtml=html.split('<main id="reader">')[1].split('</main>')[0];
 assert(staticHtml.includes('<h1>')&&staticHtml.includes('mailto:'));
 if(key.startsWith('projects/')){
   assert(staticHtml.includes('alt="'+places.find(x=>x.id==='projects').items.find(v=>'projects/'+v.slug===key).alt[+ar]+'"'));
   assert(staticHtml.includes(ar?'المشروع السابق':'Previous project'));
   assert(staticHtml.includes(ar?'المشروع التالي':'Next project'));
 }
 for(const match of html.matchAll(/(?:href|src)="([^"]+)"/g))checkPath(match[1]);
}
const js=readFileSync('site.js','utf8');
new Script(js);
assert(!/reviewWalk|inspectButton|Motion test|data:image\/\w+;base64,|\/Users\//.test(js));
assert.equal(all.size,[...sitemap.matchAll(/<loc>/g)].length);
for(const m of js.matchAll(/"(\/mindscape\/assets\/[^"]+)"/g))checkPath(m[1]);
assert(existsSync('../.nojekyll'));
assert(!existsSync('../CNAME'));
assert(readFileSync('../404.html','utf8').includes('/ar/projects/'));
console.log('Verified '+all.size+' real pages, bilingual routing, original bookmarks, fallback text, metadata, aliases, internal links, versioned media and sitemap.');
console.log('App code size with gzip:',gzipSync(js).byteLength,'bytes. CSS:',gzipSync(readFileSync('site.css')).byteLength,'bytes.');
