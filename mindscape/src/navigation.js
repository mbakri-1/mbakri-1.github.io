// Preserve an entry's origin and scroll state when only its URL changes.
function navigateTo(key, state, replace=false) {
 const path=pageURL(key,ar);
 try{
   if(replace)history.replaceState(state,'',path);
   else history.pushState(state,'',path);
 }catch{
   if(replace)location.replace(path);else location.assign(path);
   return false;
 }
 updateMetadata();
 return true;
}
function updateMetadata(){
 const key=routeHere(),meta=metadata(key,ar);
 const canonical=new URL(pageURL(key,ar),location.origin).href;
 document.title=meta.title;
 const set=(selector,name,value)=>document.querySelector(selector)?.setAttribute(name,value);
 set('meta[name="description"]','content',meta.description);
 set('meta[property="og:title"]','content',meta.title);
 set('meta[property="og:description"]','content',meta.description);
 set('meta[property="og:image"]','content',new URL(artPath(meta.image),location.origin).href);
 set('meta[property="og:url"]','content',canonical);
 set('link[rel="canonical"]','href',canonical);
 for(const code of ['en','ar','x-default']){
   set('link[hreflang="'+code+'"]','href',pageURL(key,code==='ar'));
 }
}
// Keep old bookmarks such as /#projects, /#skills and /#projects/masar.
// Unknown fragments should never become arbitrary navigation targets.
function normalizeRoute(){
 const key=sectionKeys().includes(routeHere())?routeHere():routeKey(location.pathname);
 const target=pageURL(key,ar);
 if(location.pathname!==target||location.hash){
   history.replaceState(history.state,'',target+location.search);
 }
 updateMetadata();
}
