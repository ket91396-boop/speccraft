import fs from 'node:fs/promises';
import path from 'node:path';
import {createRequire}from'node:module';
const require=createRequire('/Users/kt/Desktop/UIWEB/web/package.json');const postcss=require('postcss');
const base='/Users/kt/Desktop/UIWEB/web/src/staging/systems';
const buFile=path.join(base,'beautifului/components/foundation.css');let css=await fs.readFile(buFile,'utf8');
// The original selector scoper incorrectly split escaped commas inside arbitrary shadow utilities.
// Rejoin only fragments that start with a shadow dimension, preserving real selector commas.
css=css.replace(/,\.stg-bu (?=[0-9]+_)/g,',');
await fs.writeFile(buFile,css);
for(const id of await fs.readdir(base)){
 const dir=path.join(base,id,'components');let names;try{names=await fs.readdir(dir);}catch{continue;}
 const imported=new Set();
 for(const name of names.filter(n=>n.endsWith('.css')&&n!=='foundation.css')){
  const file=path.join(dir,name);let text=await fs.readFile(file,'utf8');
  const localImports=[];
  const ast=postcss.parse(text);ast.walkAtRules('import',rule=>{const match=rule.params.match(/^['"](.+)['"]$/);if(match){imported.add(match[1]);localImports.push(match[1]);rule.remove();}});
  await fs.writeFile(file,ast.toString());
  const tsx=path.join(dir,name.replace(/\.css$/,'.tsx'));
  try{let code=await fs.readFile(tsx,'utf8');code=localImports.map(p=>`import '${p}';`).join('\n')+'\n'+code;await fs.writeFile(tsx,code);}catch(error){if(error.code!=='ENOENT')throw error;}
 }
 let registry=await fs.readFile(path.join(base,id,'registry.ts'),'utf8');
 if(names.includes('foundation.css'))imported.add('./foundation.css');
 // Shared CSS is imported once at the system entry rather than recursively from every component.
 const lines=[...imported].filter(v=>names.includes(v.replace('./',''))).map(v=>`import './components/${v.replace('./','')}';`);
 registry=lines.join('\n')+'\n'+registry;
 await fs.writeFile(path.join(base,id,'registry.ts'),registry);
}
console.log('Fixed escaped comma selectors and removed repeated CSS imports from system modules.');
