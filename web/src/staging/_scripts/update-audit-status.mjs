import fs from 'node:fs/promises';
import path from 'node:path';
import {createRequire}from'node:module';
const require=createRequire('/Users/kt/Desktop/UIWEB/web/package.json');const ts=require('typescript');
const base='/Users/kt/Desktop/UIWEB/web/src/staging/systems';
for(const id of await fs.readdir(base)){let stat;try{stat=await fs.stat(path.join(base,id));}catch{continue;}if(!stat.isDirectory())continue;
 const registry=await fs.readFile(path.join(base,id,'registry.ts'),'utf8');const keys=[...registry.matchAll(/componentKey\s*:\s*['"]([^'"]+)/g)].map(m=>m[1]);
 let catalog;try{catalog=JSON.parse(await fs.readFile(path.join(base,id,'catalog.json'),'utf8'));}catch{if(id!=='beautifului')continue;catalog={systemId:id,auditComplete:true,entries:[]};}
 if(id==='beautifului'){const evidence=JSON.parse(await fs.readFile(path.join(base,id,'components/official-source.json'),'utf8'));catalog.entries=evidence.files.map((f,i)=>({title:f.name,componentKey:keys[i],exclusive:[4,18,19].includes(i),officialUrl:f.url,status:'公开源码移植已落盘；完整增强与 1:1 验收未完成'}));}
 else catalog.entries=catalog.entries.map(entry=>({...entry,status:keys.includes(entry.componentKey)?'有可交互关联演示；不代表官网全部变体已复刻':'待实现 / 待 1:1 核验'}));
 catalog.implementedRegistryKeys=keys;catalog.complete=false;
 await fs.writeFile(path.join(base,id,'catalog.json'),JSON.stringify(catalog,null,2));
 if(id==='beautifului')await fs.writeFile(path.join(base,id,'CATALOG_AUDIT.md'),`# Beautiful UI · 全部 21 项目录审计\n\n## 来源与移植边界\n- 官网 https://www.beautifului.dev/ 的 View code 和公开 registry。\n- official-source.json 保留原始证据，AgentScreen 注册表 404，因此使用官网 View code 内容。\n- 原本 Tailwind 样式已采集为静态 scoped CSS，不新增依赖。\n- 图标用现有 lucide-react，glimm/liveline 用原生 Canvas/SVG 替代；因此这些部分不能称像素级相同。\n- 目前部分官网演示缺少用户额外要求的状态机，仍需逐项增强和验收。\n\n| 组件 | componentKey | 官网公开源码 | 状态 |\n|---|---|---|---|\n${catalog.entries.map(e=>`| ${e.title} | ${e.componentKey} | ${e.officialUrl} | ${e.status} |`).join('\n')}\n\n## 主要未结项\n- 所有 21 项逐状态截图对照与像素差分尚未完成。\n- 部分原始英文数据尚未全部改为中文；部分静态演示按钮需接入明确业务状态。\n- Portal 样式隔离、Flowchart 动态分支、FineTune 预览联动、TaskRows 重试、DiffTable 撤销等需要进一步核验和补齐。\n`);
 else {let md=await fs.readFile(path.join(base,id,'CATALOG_AUDIT.md'),'utf8');md+='\n## 已注册实现（非全量完成声明）\n'+keys.map(k=>`- ${k}`).join('\n')+'\n\n目录审计条目与注册槽位不可直接按数量互相抵扣：同一标准槽位可对应多个官方基础组件；组合演示也不能冒充全部官方组件。\n';await fs.writeFile(path.join(base,id,'CATALOG_AUDIT.md'),md);}
 const ast=ts.createSourceFile('registry.ts',registry,ts.ScriptTarget.Latest,true);if(ast.parseDiagnostics.length)throw new Error('Invalid registry '+id);
}
