import {readFile, readdir, mkdir, rm, writeFile} from 'node:fs/promises';
import path from 'node:path';
const root='public', assets={};
const mime={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.webp':'image/webp','.ico':'image/x-icon','.xml':'application/xml','.txt':'text/plain; charset=utf-8','.woff2':'font/woff2','.ttf':'font/ttf'};
async function walk(dir){for(const ent of await readdir(dir,{withFileTypes:true})){const f=path.join(dir,ent.name);if(ent.isDirectory())await walk(f);else{const ext=path.extname(f);assets['/'+path.relative(root,f).split(path.sep).join('/')]=[mime[ext]||'application/octet-stream',(await readFile(f)).toString('base64')];}}}
await walk(root);
await rm('dist',{recursive:true,force:true});await mkdir('dist/server',{recursive:true});
const app=await readFile('worker/app.js','utf8');
await writeFile('dist/server/index.js',app+'\nconst ASSETS='+JSON.stringify(assets)+';\n');
