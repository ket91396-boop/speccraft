import fs from 'node:fs/promises';
import { createRequire } from 'node:module';
const require=createRequire('/Users/kt/Desktop/UIWEB/web/package.json');const postcss=require('postcss');
const file='/Users/kt/Desktop/UIWEB/web/src/staging/systems/beautifului/components/foundation.css';let css=await fs.readFile(file,'utf8');const root=postcss.parse(css);
root.walkAtRules('keyframes',rule=>{for(const n of [...rule.nodes]){if(n.type!=='rule')continue;const selectors=n.selector.split(',').map(s=>s.trim());if(selectors.includes('0%'))rule.prepend(n.clone({selector:'from'}));if(selectors.includes('100%'))rule.append(n.clone({selector:'to'}));}if(!rule.nodes.some(n=>n.selector==='from'))rule.prepend(rule.nodes.find(n=>n.type==='rule').clone({selector:'from'}));if(!rule.nodes.some(n=>n.selector==='to'))rule.append(rule.nodes.find(n=>n.type==='rule').clone({selector:'to'}));});
root.walkAtRules('font-face',rule=>{rule.walkDecls('font-family',d=>{d.value=d.value.includes('JetBrains')?'"stg-bu-JetBrains Mono"':'"stg-bu-Inter"';});});
root.walkDecls(d=>{if(d.prop==='font-family'||d.prop.includes('font-inter')||d.prop.includes('font-mono-face')||d.prop==='--stg-bu-font-mono'){d.value=d.value.replace(/(?<!stg-bu-)Inter/g,'stg-bu-Inter').replace(/(?<!stg-bu-)JetBrains Mono/g,'stg-bu-JetBrains Mono');}});
await fs.writeFile(file,root.toString());
console.log('All staged keyframes now explicitly define from/to; font family names are isolated.');
