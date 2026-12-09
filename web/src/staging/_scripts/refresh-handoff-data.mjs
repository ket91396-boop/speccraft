import fs from 'node:fs/promises';
import path from 'node:path';
const base='/Users/kt/Desktop/UIWEB/web/src/staging';
const systems=path.join(base,'systems');
const registry=JSON.parse(await fs.readFile(path.join(base,'_scripts','registry-audit-results.json'),'utf8'));
const platform=JSON.parse(await fs.readFile(path.join(systems,'apple-hig/platform-audit.json'),'utf8'));
for(const system of registry){
 const dir=path.join(systems,system.systemId);const catalog=JSON.parse(await fs.readFile(path.join(dir,'catalog.json'),'utf8'));
 for(const entry of catalog.entries){
  entry.status=entry.implementedEntry?'相关交互演示已实现；官网完整变体与 1:1 未验收':'尚无相应实现；未验收';
  if(system.systemId==='apple-hig'){const topic=platform.find(v=>v.source===entry.officialUrl);entry.platformEvidence=topic?.macOS??'unknown';entry.platformNote='文档提及 macOS 不等于所有变体均支持 macOS；需人工读取平台条款。';}
 }
 catalog.auditComplete=system.systemId==='apple-hig'?false:catalog.auditComplete;
 await fs.writeFile(path.join(dir,'catalog.json'),JSON.stringify(catalog,null,2));
 const old=await fs.readFile(path.join(dir,'CATALOG_AUDIT.md'),'utf8');
 const firstTable=old.indexOf('| 官网组件');const fallback=old.indexOf('| 组件 |');const cut=firstTable>=0?firstTable:fallback;
 let head=cut>=0?old.slice(0,cut):old.split('## 已注册实现')[0];
 head=head.replace(/已观测条目：\d+。/g,`已观测条目：${catalog.entries.length}。`);
 const table=['| 官网组件 | componentKey | exclusive | 官网文档 | 相关实现入口 | 验收状态 |','|---|---|---|---|---|---|',...catalog.entries.map(e=>`| ${e.title.replaceAll('|','/')} | ${e.componentKey} | ${e.exclusive?'true':'false'} | ${e.officialUrl} | ${e.implementedEntry??'未实现'} | ${e.status} |`)];
 let text=head+'\n'+table.join('\n')+'\n\n## 实际注册入口\n'+system.entries.map(e=>`- \`${e.componentKey}\` — ${e.title}`).join('\n')+'\n\n## 状态解释与剩余差距\n- “相关实现”只表示有对应交互演示，不能等同官网核心组件、全部 API、DOM 或所有变体已复刻。\n- 当前没有任何系统完成所有状态的官网截图差分与逐像素验收，\`complete\` 始终为 false。\n- 合并前按 catalog.json 的 verifiedOneToOne 与 implementationStatus 继续逐条核验。\n';
 if(system.systemId==='apple-hig')text+='- 64 个官方主题已取 DocC JSON，56 个内容中提及 macOS、8 个无法据此判断；这不是严格的平台适用性结论。\n- Widgets / Live Activities / Complications / Top Shelf / Watch faces / 系统键盘等仅为网页结构研究，不能冒充原生系统能力。\n';
 if(system.systemId==='beautifului')text+='- 官方 Inter/JetBrains Mono 与 Surfer 视频已本地化至 components/assets，来源见 asset-sources.json。\n- 已补齐部分原站演示的操作接线、重试、统计、Canvas 波形和实时预览。图标与图表依赖替代仍须视觉核验。\n- 中文业务数据和中国涨红跌绿、人民币读数属于本地演示适配，不是官网逐字拷贝。\n';
 await fs.writeFile(path.join(dir,'CATALOG_AUDIT.md'),text);
}
const files=[];
async function walk(dir){for(const e of await fs.readdir(dir,{withFileTypes:true})){const p=path.join(dir,e.name);if(e.isDirectory())await walk(p);else files.push({path:p,bytes:(await fs.stat(p)).size});}}
await walk(systems);await fs.writeFile(path.join(base,'DELIVERY_FILES.json'),JSON.stringify(files,null,2));
console.log('Consolidated catalogs and generated exact delivery inventory for '+files.length+' system files.');
