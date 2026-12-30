import http from 'node:http';
import {Readable} from 'node:stream';
import {DatabaseSync} from 'node:sqlite';
import {readFile} from 'node:fs/promises';
import {execFileSync} from 'node:child_process';
execFileSync(process.execPath,['scripts/build-worker.mjs'],{stdio:'inherit'});
const {default:app}=await import('../dist/server/index.js');
const db=new DatabaseSync(':memory:');db.exec(await readFile('drizzle/0000_scholar_portal.sql','utf8'));
const DB={prepare(sql){let params=[];return {bind(...p){params=p;return this},async first(){return db.prepare(sql).get(...params)??null},async run(){const r=db.prepare(sql).run(...params);return {meta:{changes:Number(r.changes)}}},async all(){return {results:db.prepare(sql).all(...params)}}}}};
const objects=new Map(),BUCKET={async put(k,v){objects.set(k,v)},async delete(k){objects.delete(k)},async get(k){return objects.has(k)?{body:objects.get(k)}:null}};
http.createServer(async(req,res)=>{
 try{
  const url='http://'+req.headers.host+req.url;
  const request=new Request(url,{method:req.method,headers:req.headers,...(['GET','HEAD'].includes(req.method)?{}:{body:Readable.toWeb(req),duplex:'half'})});
  const response=await app.fetch(request,{DB,BUCKET});res.writeHead(response.status,Object.fromEntries(response.headers));
  if(response.body)Readable.fromWeb(response.body).pipe(res);else res.end();
 }catch{res.writeHead(500);res.end('Preview unavailable')}
}).listen(Number(process.env.PORT||3000),'0.0.0.0');
