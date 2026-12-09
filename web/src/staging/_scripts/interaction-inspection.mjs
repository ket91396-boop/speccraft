import fs from 'node:fs/promises';
import {execFileSync}from'node:child_process';
const base='/Users/kt/Desktop/UIWEB/web/src/staging';
const run=(args)=>execFileSync('agent-browser',args,{encoding:'utf8',maxBuffer:4*1024*1024});
const evalJson=code=>JSON.parse(JSON.parse(run(['eval',`JSON.stringify(${code})`]).trim()));
const audit=JSON.parse(await fs.readFile(base+'/_scripts/registry-audit-results.json','utf8'));
const report=[];
run(['open','http://127.0.0.1:5178/src/staging/preview.html']);run(['snapshot','-i']);
for(const system of audit){
 const id=system.systemId;
 run(['eval',`(()=>{const s=document.querySelector('select[aria-label="选择设计系统"]');Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype,'value').set.call(s,${JSON.stringify(id)});s.dispatchEvent(new Event('change',{bubbles:true}));})()`]);
 run(['snapshot','-i']);
 for(const entry of system.entries){
  run(['eval',`(()=>{const s=document.querySelector('select[aria-label="选择标准组件"]');Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype,'value').set.call(s,${JSON.stringify(entry.componentKey)});s.dispatchEvent(new Event('change',{bubbles:true}));})()`]);
  const details=evalJson(`(()=>{const root=document.querySelector('[data-stg-system="${id}"]');if(!root)return {root:false};const props=el=>el[Object.keys(el).find(k=>k.startsWith('__reactProps'))];return {root:true,nestedButtons:Array.from(root.querySelectorAll('button button')).map(b=>b.textContent||b.getAttribute('aria-label')),unwiredButtons:Array.from(root.querySelectorAll('button')).filter(b=>!b.disabled&&!props(b)?.onClick&&!props(b)?.onPointerDown&&!props(b)?.onMouseEnter&&!props(b)?.onFocus&&!(b.type==='submit'&&b.closest('form'))).map(b=>({label:b.textContent.trim()||b.getAttribute('aria-label'),cls:b.className})),invalidLabels:Array.from(root.querySelectorAll('input,textarea,select')).filter(e=>!e.getAttribute('aria-label')&&!e.labels?.length&&!e.getAttribute('aria-labelledby')&&!['hidden','file'].includes(e.type)).map(e=>({tag:e.tagName,type:e.type,placeholder:e.getAttribute('placeholder')}))}})()`);
  report.push({system:id,key:entry.componentKey,...details});
 }
 console.log(id+': inspected');
}
await fs.writeFile(base+'/_scripts/interaction-inspection-results.json',JSON.stringify(report,null,2));
console.log('Nested button issues '+report.filter(r=>r.nestedButtons?.length).length+'; unwired button groups '+report.filter(r=>r.unwiredButtons?.length).length);
