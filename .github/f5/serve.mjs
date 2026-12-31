// Local-only development fixture. Serve exact pinned files, never the checkout.
import {createServer} from 'node:http';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {extname} from 'node:path';
const types={'.mjs':'text/javascript','.js':'text/javascript','.css':'text/css','.html':'text/html','.json':'application/json'};
const entries=new Map();
for(const line of readFileSync(new URL('F5-SHA256SUMS.txt',import.meta.url),'utf8').trim().split(/\r?\n/)){
 const [digest,file]=line.split('  ');
 if(!/^[\w.-]+(?:\/[\w.-]+)*$/.test(file)||file.includes('..')||!types[extname(file)])throw Error(file);
 const data=readFileSync('docs/'+file);
 if(createHash('sha256').update(data).digest('hex')!==digest)throw Error('Drift '+file);
 entries.set('/'+file,data);
}
if(entries.size!==91)throw Error('Wrong inventory');
const port=Number(process.env.CNC_TEST_PORT||8766);
createServer((req,res)=>{
 const key=req.url.split('?')[0];
 if(!entries.has(key)||!['GET','HEAD'].includes(req.method)){res.writeHead(404);res.end();return;}
 const data=entries.get(key);
 res.writeHead(200,{'Content-Type':types[extname(key)]+'; charset=utf-8','Content-Length':data.length,'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});
 res.end(data);
}).listen(port,'127.0.0.1');
