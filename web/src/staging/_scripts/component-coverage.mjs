import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const archive=path.dirname(fileURLToPath(import.meta.url)),base=path.dirname(archive);
const registry=JSON.parse(await fs.readFile(path.join(archive,'registry-audit-results.json'),'utf8'));
const aliases=JSON.parse(await fs.readFile(path.join(archive,'component-key-aliases.json'),'utf8'));
const ids=['antd','tdesign','material3','beautifului','carbon','polaris','apple-hig','vercel-geist','linear','notion','stripe','neo-brutalism'];
const common=['button','form','input-number','select','date-picker','time-picker','table','filter','tabs-segmented','modal','drawer','pagination','steps','tree','accordion','upload','choice-controls','slider-rate','tooltip-popover','toast-message','alert','sidebar-nav','ai-chat','ai-thought','ai-prompt-bar','ai-approval','ai-command-search'];
const canonical=url=>url.replace(/\/$/,'').replace(/-cn$/,'');
const appleMap={'segmented-controls':'tabs-segmented','token-fields':'mention-tags','path-controls':'breadcrumb','notifications':'notification','pop-up-buttons':'select','pull-down-buttons':'select','toolbars':'toolbar','rating-indicators':'slider-rate','sliders':'slider-rate','gauges':'progress'};
const polarisMap={'tooltip':'tooltip-popover','popover':'popover','progress':'progress','spinner':'spinner','badge':'tag-chip'};
const systems=[];
for(const id of ids){
 const system=registry.find(item=>item.systemId===id);if(!system)throw Error('Missing system '+id);
 const dir=path.join(base,'systems',id),catalog=JSON.parse(await fs.readFile(path.join(dir,'catalog.json'),'utf8'));
 const keys=system.entries.map(entry=>entry.componentKey),keySet=new Set(keys),rename=aliases[id]??{};
 catalog.registryCount=keys.length;catalog.implementedRegistryKeys=keys;catalog.complete=false;
 for(const item of catalog.entries){
  if(rename[item.componentKey])item.componentKey=rename[item.componentKey];
  if(rename[item.implementedEntry])item.implementedEntry=rename[item.implementedEntry];
  const slug=new URL(item.officialUrl).pathname.split('/').filter(Boolean).at(-1)?.replace(/-cn$/,'');
  const mapped=id==='apple-hig'?appleMap[slug]:id==='polaris'?polarisMap[slug]:null;
  const exact=system.entries.find(entry=>canonical(entry.officialUrl)===canonical(item.officialUrl));
  if(mapped&&keySet.has(mapped))item.implementedEntry=mapped;
  else if(exact)item.implementedEntry=exact.componentKey;
  if(item.implementedEntry&&!keySet.has(item.implementedEntry))item.implementedEntry=null;
  item.verifiedOneToOne=false;
  item.status=item.implementedEntry?'相关交互演示已实现；官网完整变体与 1:1 未验收':'尚无独立注册映射；未验收';
  item.implementationStatus=item.implementedEntry?'本地交互演示，非全 API/像素级验收':'无独立注册映射';
 }
 await fs.writeFile(path.join(dir,'catalog.json'),JSON.stringify(catalog,null,2));
 let md=await fs.readFile(path.join(dir,'CATALOG_AUDIT.md'),'utf8');
 for(const[oldKey,newKey]of Object.entries(rename))md=md.replaceAll('`'+oldKey+'`','`'+newKey+'`').replaceAll('| '+oldKey+' |','| '+newKey+' |');
 const heading='\n## 最终注册快照（2026-12-04）';const cut=md.indexOf(heading);if(cut>=0)md=md.slice(0,cut);
 md+=heading+'\n注册数：'+keys.length+'。本表优先于上方历史阶段映射；不代表官网逐像素验收。\n\n| componentKey | 本地入口 | 标题 |\n|---|---|---|\n'+system.entries.map(entry=>'| `'+entry.componentKey+'` | `registry.ts#'+entry.Component+'` | '+entry.title.replaceAll('|','/')+' |').join('\n')+'\n';
 await fs.writeFile(path.join(dir,'CATALOG_AUDIT.md'),md);
 const byKey=Object.fromEntries(common.map(key=>[key,keySet.has(key)]));
 const publicEntries=catalog.entries.length;
 systems.push({systemId:id,registryCount:keys.length,registryPath:`systems/${id}/registry.ts`,tokenPath:`systems/${id}/tokens.css`,keys,commonCoverage:byKey,commonCovered:common.filter(key=>keySet.has(key)).length,missingCommon:common.filter(key=>!keySet.has(key)),officialAuditedCount:publicEntries,relatedDemos:catalog.entries.filter(item=>item.implementedEntry).length,unimplemented:catalog.entries.filter(item=>!item.implementedEntry).map(item=>({title:item.title,url:item.officialUrl,key:item.componentKey})),catalogAuditComplete:catalog.auditComplete,oneToOneVerified:0,complete:false,entries:system.entries.map(entry=>({componentKey:entry.componentKey,title:entry.title,category:entry.category,officialUrl:entry.officialUrl,anatomyDiff:entry.anatomyDiff,exportName:entry.Component,exclusive:entry.exclusive==='true'}))});
}
const summary={schemaVersion:2,generatedAt:'2026-12-04',scope:'Local staging integration handoff; registry presence is not official full coverage or 1:1 approval.',systemOrder:ids,systemCount:systems.length,totalRegistryEntries:systems.reduce((sum,item)=>sum+item.registryCount,0),commonKeys:common,matrix:Object.fromEntries(common.map(key=>[key,Object.fromEntries(systems.map(system=>[system.systemId,system.commonCoverage[key]]))])),keyAliases:aliases,systems,checks:{staticAudit:'_scripts/static-audit-results.json',mountAndStateTests:'_scripts/final-validation-results.json',build:'_scripts/build-verification-results.json'},limitations:['No system has complete official screenshot/pixel-state verification.','Missing slots are false, not substituted by a generic recolored component.','Combined demos count as one registry entry; related official catalog links are not separate implemented components.','Apple HIG is macOS Web emulation, not native AppKit/SwiftUI.','Polaris legacy React structure and current Web Components differ.','Linear/Notion/Stripe/Neo-Brutalism have no audited complete general component catalog here.']};
await fs.writeFile(path.join(base,'coverage-summary.json'),JSON.stringify(summary,null,2));
const inventory=[];async function walk(dir){for(const e of await fs.readdir(dir,{withFileTypes:true})){const f=path.join(dir,e.name);if(e.isDirectory())await walk(f);else inventory.push({path:path.relative(base,f),bytes:(await fs.stat(f)).size});}}
await walk(path.join(base,'systems'));await fs.writeFile(path.join(base,'DELIVERY_FILES.json'),JSON.stringify(inventory,null,2));
console.log(JSON.stringify({systems:systems.map(({systemId,registryCount,commonCovered,officialAuditedCount,relatedDemos,unimplemented})=>({systemId,registryCount,commonCovered,officialAuditedCount,relatedDemos,unmapped:unimplemented.length})),total:summary.totalRegistryEntries,deliveryFiles:inventory.length},null,2));
