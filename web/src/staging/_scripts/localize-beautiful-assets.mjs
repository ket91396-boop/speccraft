import fs from 'node:fs/promises';
import path from 'node:path';
const base='/Users/kt/Desktop/UIWEB/web/src/staging/systems/beautifului/components';
const audit=JSON.parse(await fs.readFile('/Users/kt/Desktop/UIWEB/web/src/staging/_scripts/asset-audit-results.json','utf8'));
let css=await fs.readFile(path.join(base,'foundation.css'),'utf8');
const records=[];
for(const item of audit){
 if(item.status!==200)continue;
 const name=new URL(item.url).pathname.split('/').at(-1);
 const response=await fetch(item.url);if(!response.ok)throw new Error(`${response.status}: ${item.url}`);
 const content=Buffer.from(await response.arrayBuffer());await fs.writeFile(path.join(base,'assets',name),content);
 if(name.endsWith('.woff2'))css=css.replaceAll(item.url,`./assets/${name}`);
 records.push({url:item.url,path:`assets/${name}`,bytes:content.length});
}
await fs.writeFile(path.join(base,'foundation.css'),css);
const file=path.join(base,'01_LoadingState.tsx');let source=await fs.readFile(file,'utf8');
const video=audit.find(item=>item.url.endsWith('.mp4'));
if(video){const name=new URL(video.url).pathname.split('/').at(-1);source=`import surferVideo from './assets/${name}';\n`+source.replaceAll(`"${video.url}"`,'surferVideo');await fs.writeFile(file,source);}
await fs.writeFile(path.join(base,'asset-sources.json'),JSON.stringify(records,null,2));console.log('Localized '+records.length+' official font/video assets.');
