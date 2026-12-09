import fs from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
const base='/Users/kt/Desktop/UIWEB/web/src/staging';
const out=[];
const evalBrowser=code=>JSON.parse(execFileSync('agent-browser',['eval',`JSON.stringify(${code})`],{encoding:'utf8',maxBuffer:1024*1024}).trim());
for(const id of ['beautifului','antd','tdesign','carbon','polaris','material3','apple-hig','vercel-geist','linear','stripe','notion','neo-brutalism']){
 execFileSync('agent-browser',['open',`http://127.0.0.1:5178/src/staging/preview.html?system=${id}`],{encoding:'utf8'});
 const result=evalBrowser(`({system:${JSON.stringify(id)},title:document.title,body:document.body.innerText.slice(-600),errors:!!document.querySelector('vite-error-overlay'),buttons:document.querySelectorAll('button').length,content:!!document.querySelector('[data-stg-system="${id}"]')})`);
 out.push(typeof result==='string'?JSON.parse(result):result);
 console.log(id+': '+JSON.stringify(out.at(-1)));
}
await fs.writeFile(base+'/_scripts/smoke-results.json',JSON.stringify(out,null,2));
