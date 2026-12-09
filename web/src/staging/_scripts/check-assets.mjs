import fs from 'node:fs/promises';
import path from 'node:path';
import {createRequire}from'node:module';
const require=createRequire('/Users/kt/Desktop/UIWEB/web/package.json');const postcss=require('postcss');
const base='/Users/kt/Desktop/UIWEB/web/src/staging/systems';const urls=new Set();
async function walk(dir){const out=[];for(const e of await fs.readdir(dir,{withFileTypes:true})){const p=path.join(dir,e.name);if(e.isDirectory())out.push(...await walk(p));else out.push(p);}return out;}
for(const file of await walk(base)){if(!/\.(css|tsx)$/.test(file))continue;const text=await fs.readFile(file,'utf8');for(const m of text.matchAll(/https:\/\/[^\s"'`<>),]+\.(?:woff2|mp4|webm|png|jpg|webp)/g))urls.add(m[0]);}
const results=[];await Promise.all([...urls].map(async url=>{try{const response=await fetch(url,{method:'HEAD'});results.push({url,status:response.status,type:response.headers.get('content-type')});}catch(error){results.push({url,error:error.message});}}));
await fs.writeFile('/Users/kt/Desktop/UIWEB/web/src/staging/_scripts/asset-audit-results.json',JSON.stringify(results,null,2));console.log(JSON.stringify(results,null,2));
for(const file of (await walk(base)).filter(f=>f.endsWith('.css'))){const ast=postcss.parse(await fs.readFile(file,'utf8'));ast.walkAtRules('import',rule=>{if(/https?:/.test(rule.params))console.log('External CSS import',file,rule.params);});}
