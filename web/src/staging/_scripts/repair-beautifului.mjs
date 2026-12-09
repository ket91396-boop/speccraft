import fs from 'node:fs/promises';
import path from 'node:path';
const base='/Users/kt/Desktop/UIWEB/web/src/staging/systems/beautifului/components';
const evidence=JSON.parse(await fs.readFile(path.join(base,'official-source.json'),'utf8'));
for(const entry of evidence.files){
 const name=`${entry.number}_${entry.name}`;const file=path.join(base,name+'.tsx');let code=await fs.readFile(file,'utf8');
 const start=code.indexOf(`export default function ${entry.name}Demo()`);const primitive=code.match(/export \{ (\w+) as \w+Primitive \}/)?.[1];
 if(primitive){code=code.slice(0,start)+`import source from './${name}.tsx?raw';\nexport default function ${entry.name}Demo() { return <BeautifulDemo name="${entry.name}" source={source}><${primitive} /></BeautifulDemo>; }\n`;}
 await fs.writeFile(file,code);
}
const foundation=evidence.dependencies.find(([url])=>url.includes('foundation'))[1].files.find(f=>f.path.endsWith('.css')).content;
const prefix=s=>s.replace(/--(?!stg-bu-)([a-zA-Z][\w-]*)/g,'--stg-bu-$1');
const blocks=[...foundation.slice(0,foundation.indexOf('/* ── base')).matchAll(/(:root|\.dark)\s*\{([\s\S]*?)\}/g)];
await fs.writeFile(path.join(base,'../tokens.css'),blocks.map(m=>`[data-stg-system="beautifului"]${m[1]==='.dark'?'[data-theme="dark"]':''} {${prefix(m[2])}}`).join('\n'));
const cssFile=path.join(base,'foundation.css');let css=await fs.readFile(cssFile,'utf8');
css=css.replace(/(--stg-bu-tw-[\w-]+)/g,'$1');
await fs.writeFile(cssFile,css);
console.log('Removed duplicate embedded upstream source; Copy/View now expose the delivered local implementation.');
