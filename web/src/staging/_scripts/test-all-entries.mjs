import fs from 'node:fs/promises';
import {execFileSync}from'node:child_process';
const base='/Users/kt/Desktop/UIWEB/web/src/staging';const results=[];
const run=(args)=>execFileSync('agent-browser',args,{encoding:'utf8',maxBuffer:2*1024*1024});
run(['open','http://127.0.0.1:5178/src/staging/preview.html']);run(['snapshot','-i']);
const registryData=JSON.parse(JSON.parse(run(['eval',"JSON.stringify(Array.from(document.querySelectorAll('select[aria-label=\"选择设计系统\"] option')).map(o=>o.value))"]).trim()));
for(const id of registryData){
 run(['eval',`(()=>{const s=document.querySelector('select[aria-label="选择设计系统"]');const set=Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype,'value').set;set.call(s,${JSON.stringify(id)});s.dispatchEvent(new Event('change',{bubbles:true}));})()`]);
 run(['snapshot','-i']);
 const keys=JSON.parse(JSON.parse(run(['eval',"JSON.stringify(Array.from(document.querySelectorAll('select[aria-label=\"选择标准组件\"] option')).map(o=>o.value))"]).trim()));
 for(const key of keys){
  run(['eval',`(()=>{const s=document.querySelector('select[aria-label="选择标准组件"]');const set=Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype,'value').set;set.call(s,${JSON.stringify(key)});s.dispatchEvent(new Event('change',{bubbles:true}));})()`]);
  const output=run(['eval',`JSON.stringify({system:${JSON.stringify(id)},key:${JSON.stringify(key)},root:!!document.querySelector('[data-stg-system="${id}"]'),error:!!document.querySelector('vite-error-overlay'),body:document.body.innerText.length,buttons:document.querySelectorAll('button').length})`]);
  results.push(JSON.parse(JSON.parse(output.trim())));
 }
 console.log(id+': '+keys.length+' entries checked');
}
await fs.writeFile(base+'/_scripts/all-entry-smoke-results.json',JSON.stringify(results,null,2));console.log('Total '+results.length+'; failed '+results.filter(v=>!v.root||v.error||!v.body).length);
