import fs from 'node:fs/promises';
import path from 'node:path';
const base = '/Users/kt/Desktop/UIWEB/web/src/staging/systems';
const keyMap = {
 'button':'button','buttons':'button','float-button':'float-button','typography':'typography','icon':'icon-badge','avatar':'icon-badge','badge':'icon-badge','badges':'icon-badge','tag':'tag-chip','chips':'tag-chip','chip':'tag-chip','divider':'divider-space','space':'divider-space','separator':'divider-space','keyboard-input':'kbd-action',
 'menu':'dropdown-menu','menus':'dropdown-menu','dropdown':'dropdown-menu','menu-buttons':'dropdown-menu','breadcrumb':'breadcrumb','breadcrumbs':'breadcrumb','tabs':'tabs-segmented','segmented':'tabs-segmented','segmented-buttons':'tabs-segmented','content-switcher':'tabs-segmented','pagination':'pagination','steps':'steps','progress-indicator':'steps','anchor':'anchor','layout':'layout-savebar','ui-shell-left-panel':'sidebar-nav','navigation-drawer':'sidebar-nav','navigation-bar':'bottom-bar',
 'form':'form','input':'form','text-fields':'form','text-input':'form','text-field':'form','text-area':'form','textarea':'form','fieldset':'form','number-input':'input-number','input-number':'input-number','number-field':'input-number','select':'select','multi-select':'select','combobox':'select','auto-complete':'select','cascader':'cascader','checkbox':'choice-controls','radio':'choice-controls','radio-button':'choice-controls','switch':'choice-controls','toggle':'choice-controls','slider':'slider-rate','sliders':'slider-rate','rate':'slider-rate','date-picker':'date-picker','date-pickers':'date-picker','date-field':'date-picker','time-picker':'time-picker','time-pickers':'time-picker','upload':'upload','file-uploader':'upload','drop-zone':'upload','transfer':'transfer','mentions':'mention-tags','tag-input':'mention-tags','color-picker':'color-picker','color-field':'color-picker','search':'search-bar','search-input':'search-bar','search-field':'search-bar',
 'table':'table','data-table':'table','filter-params':'filter','collapse':'accordion','accordion':'accordion','tree':'tree','tree-view':'tree','file-tree':'tree','descriptions':'descriptions','description':'descriptions','timeline':'timeline','calendar':'calendar','card':'card-list','cards':'card-list','list':'card-list','lists':'card-list','carousel':'carousel','swiper':'carousel','qr-code':'qrcode-statistic','qrcode':'qrcode-statistic','statistic':'qrcode-statistic','number':'qrcode-statistic',
 'modal':'modal','dialog':'modal','dialogs':'modal','drawer':'drawer','side-sheets':'drawer','alert':'alert','banner':'alert','note':'alert','message':'toast-message','toast':'toast-message','snackbar':'toast-message','notification':'notification','tooltip':'tooltip-popover','tooltips':'tooltip-popover','popover':'tooltip-popover','popconfirm':'popconfirm','progress':'progress','progress-bar':'progress','progress-indicators':'progress','skeleton':'skeleton-spin','spin':'skeleton-spin','spinner':'skeleton-spin','loading':'skeleton-spin','loading-indicator':'skeleton-spin','loading-dots':'skeleton-spin','inline-loading':'skeleton-spin','empty':'empty-result','empty-state':'empty-result','result':'empty-result','tour':'tour','guide':'tour','watermark':'watermark',
 'bubble':'ai-chat','conversations':'ai-conversations','think':'ai-thought','thought-chain':'ai-thought','prompts':'ai-prompts','sender':'ai-prompt-bar','attachments':'ai-attachments','suggestion':'ai-command-search','code-highlighter':'ai-code-block','sources':'ai-context-cards',
};
const names = { antd:'Ant Design + Ant Design X',material3:'Google Material 3',tdesign:'腾讯 TDesign React Web',carbon:'IBM Carbon Core',polaris:'Shopify Polaris App Home Web Components', 'apple-hig':'Apple HIG · macOS', 'vercel-geist':'Vercel Geist',linear:'Linear 产品界面',stripe:'Stripe Elements / Dashboard',notion:'Notion 产品块编辑器','neo-brutalism':'Neo-Brutalism 风格' };
const differences = {
 antd:['24 栅格与水平/垂直标签表单；红色必填星号和字段帮助文案属于表单结构。','RangePicker 为双面板联动与预设区域；高阶 ProTable 与基础 Table 不等同。','Ant Design X 依据会话输入、思考、产出和引用拆分组件。'],
 material3:['Tonal Surface 与形状层级不是通用后台卡片替色；Filled / Outlined 标签在输入状态中移动。','日期选择器含日历与键盘两种模式；导航 Rail、Bar、Drawer 依据屏幕与任务结构区分。','M3 是设计规范，不存在可直接从网页复制的统一 React DOM。Web 移植需要记录行为与平台差异。'],
 tdesign:['React Web 桌面端目录，不混入移动端、小程序或 AIGC 独立产品。','InputAdornment、RangeInput、SelectInput、TagInput 为明确独立组合输入。','DatePicker 的预设区、时间列和底部确认流程必须保留；弹出层 Popup 与 Dialog 分开。'],
 carbon:['零圆角、2x 网格和 24/32/40/48/64px 行高；本地已实现表格使用 48px。','选择批量项后工具栏被品牌蓝 Batch Action Bar 覆盖，展开图标位于选择框左侧。','Contained list、Structured list、Tile 和 UI shell 是独立结构，不以一张通用列表替代。'],
 polaris:['当前官网 App Home Web Components 与旧 React Polaris 的 IndexTable / Annotated Layout 并非同一代 API。','Money/Email/URL/Password 等语义字段需单独格式化与校验，不是简单换 input type。','现存 ResourceTable 仅是旧式交互移植，不能抵扣当前 web-component Table 的 1:1 验证。'],
 'vercel-geist':['高密度开发信息、Mono 数字与命令条；官网要求每条边框只绘制一次。','命令菜单、破坏性确认输入、过滤参数等在官方导航中独立列出。','浏览器导航可枚举；不采用搜索摘要中“没有目录”的不完整结论。'],
 'apple-hig':['范围为 macOS 网页仿真；系统原生 SwiftUI / AppKit 不可能拥有可复制的官方 React DOM。','Source List、Inspector、Inset Settings、Context Menu 分属不同职责，不能用统一侧栏表单代替。','已读取 8 个分组的官方 DocC JSON，记录 64 个主题；每个主题仍需筛选平台适用性与逐项实现。'],
 linear:['未取得公开通用设计系统组件目录，不编造“官方全量组件”数量。','产品 Issue 是单行密集结构；状态环、优先级图形和 C/L/S 快捷键共同构成交互。'],
 stripe:['未取得公开 Dashboard 通用组件目录；Elements 有公开可枚举的嵌入式表单产品。','condensed 与 spaced 输入结构不同；字段校验与分组边界需保持。'],
 notion:['未取得公开通用 UI 库目录；按产品帮助文档记录可观察的块编辑行为。','块级六点句柄、插入按钮、斜杠菜单与 Table/Board/List 是结构差异，不是主题色。'],
 'neo-brutalism':['设计风格而非单一官方组件标准，不能冒称全量官方组件库。','2px 黑边、4px 硬阴影与按压位移，行为和材质同时表达结构。'],
};
function slug(url) { const p = new URL(url).pathname.split('/').filter(Boolean); if (p.at(-1) === 'overview') p.pop(); return (p.at(-1) ?? '').replace(/-cn$/, ''); }
function normalize(id, links) {
 const out = new Map();
 for (const l of links) {
   let s = slug(l.url); let title = l.title.replace(/\s+/g,' ').trim();
   if (!title || ['overview','changelog','components','introduction','introduce','versioning','accessibility-status','feature-flags','brands'].includes(s)) continue;
   const u = new URL(l.url);
   if (id === 'material3' && !u.pathname.startsWith('/components/')) continue;
   if (id === 'carbon' && u.pathname.split('/').filter(Boolean).length !== 4) continue;
   if (id === 'vercel-geist' && ['colors','typography','materials','grid','icons'].includes(s)) continue;
   if (id === 'vercel-geist' && /^(Previous|Next)/.test(title)) continue;
   if (id === 'antd' && (!u.pathname.includes('/components/') || /overview|changelog/.test(u.pathname))) continue;
   if (id === 'polaris') { if (!u.pathname.includes('/web-components/')) continue; title = s.split('-').map(t=>t[0].toUpperCase()+t.slice(1)).join(' '); }
   if (id === 'material3') title = s.split('-').map(t=>t[0].toUpperCase()+t.slice(1)).join(' ');
   const key = keyMap[s] ?? s;
   out.set(l.url.split('#')[0], { title, officialUrl:l.url.split('#')[0], componentKey:key, exclusive: !keyMap[s], status:'待实现 / 待 1:1 核验' });
 }
 return [...out.values()];
}
for (const id of Object.keys(names)) {
 let data = { links:[], tokens:{} };
 try { data = JSON.parse(await fs.readFile(path.join(base,id,'catalog-evidence.json'),'utf8')); } catch {}
 let entries = normalize(id,data.links);
 if (id === 'antd') { const extra = JSON.parse(await fs.readFile(path.join(base,id,'x-catalog-evidence.json'),'utf8')); entries.push(...normalize(id,extra.links).map(v=>({...v,title:`Ant Design X · ${v.title}`}))); }
 if (id === 'apple-hig') entries = normalize(id,data.links);
 await fs.writeFile(path.join(base,id,'catalog.json'),JSON.stringify({systemId:id,scope:names[id],auditComplete:!['apple-hig','linear','stripe','notion','neo-brutalism'].includes(id),entries},null,2));
 const lines = [`# ${names[id]} · 官网目录审计`,``,`## 范围与证据`,`- 审计日：2026-12-03。`,`- 原始导航链接与计算样式：同目录 catalog-evidence.json（有公开目录时）。`,`- 目录已盘点不等于已复刻；只有实际实现且验证的组件进入 registry.ts。`,`- 不以搜索摘要的总数为准，按去重后的实际官网链接计数。`,``,`## 结构与交互差异`,...differences[id].map(t=>`- ${t}`),``,`## 完整目录 / 公开证据范围`,`已观测条目：${entries.length}。`,``,`| 官网组件 | componentKey | exclusive | 官网 URL | 实现状态 |`,`|---|---|---|---|---|`,...entries.map(e=>`| ${e.title.replaceAll('|','/')} | ${e.componentKey} | ${e.exclusive?'true':'false'} | ${e.officialUrl} | ${e.status} |`),``,`## 1:1 验收边界`,`尚未逐项完成截图差分、DOM 对照、所有状态与键盘行为验收；禁止将本目录标记为全量已完成。`];
 await fs.writeFile(path.join(base,id,'CATALOG_AUDIT.md'),lines.join('\n')+'\n');
 const ownPrefix = ({material3:'m3',tdesign:'td', 'apple-hig':'apple','vercel-geist':'geist','neo-brutalism':'neo'})[id] ?? id;
 const values = Object.entries(data.tokens ?? {}).filter(([k,v])=>v.trim() && !k.includes('font-') && !k.includes('animation') && (k.startsWith('--td-') || k.startsWith('--cds-') || k.startsWith('--ds-') || k.startsWith('--md-') || k.startsWith('--p-') || k.startsWith('--s-')));
 let css = `/* Values observed on the official documentation page; documentation shell values are not automatically component defaults. */\n[data-stg-system="${id}"] {\n`;
 for(const [key,value] of values) css += `  --stg-${ownPrefix}-official-${key.slice(2)}: ${value.trim().replace(/\n/g,' ')};\n`;
 css += '}\n';
 await fs.writeFile(path.join(base,id,'tokens.css'),css);
 console.log(`${id}: ${entries.length} audited entries, ${values.length} observed tokens`);
}
