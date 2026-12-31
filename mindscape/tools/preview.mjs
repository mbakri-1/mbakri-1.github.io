// Serve only the same-origin files needed to exercise the Pages build.
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {extname} from 'node:path';
const base=new URL('../../',import.meta.url);
const types={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.webp':'image/webp','.jpg':'image/jpeg','.woff':'font/woff','.m4a':'audio/mp4','.svg':'image/svg+xml','.xml':'application/xml','.txt':'text/plain; charset=utf-8'};
const port=Number(process.env.PORT||4076);
const server=createServer(async(req,res)=>{
 try{
  const path=new URL(req.url,'http://localhost').pathname;
  const file=path.endsWith('/')?path+'index.html':path;
  const ok=/^\/(?:[a-z0-9-]+\/)*index\.html$|^\/(?:sitemap\.xml|robots\.txt|404\.html|mindscape\/(?:site\.(?:css|js)|monogram\.svg|assets\/[a-zA-Z0-9_-]+\.(?:woff|webp|m4a|jpg)))$/.test(file);
  if(!ok)throw Error();
  const bytes=await readFile(new URL(file.slice(1),base));
  res.writeHead(200,{'Content-Type':types[extname(file)],'Cache-Control':'no-cache','Content-Length':bytes.length,'X-Robots-Tag':'noindex, nofollow'});
  console.log(200,path);
  res.end(bytes);
 }catch{
  res.writeHead(404,{'Content-Type':types['.html']});
  res.end(await readFile(new URL('404.html',base)));
 }
});
server.listen(port,'127.0.0.1',()=>console.log('Private preview http://127.0.0.1:'+port+'/'));
