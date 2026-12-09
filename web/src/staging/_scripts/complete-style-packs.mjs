import fs from 'node:fs/promises';
import path from 'node:path';
const systems='/Users/kt/Desktop/UIWEB/web/src/staging/systems';
const packs='/Users/kt/Desktop/UIWEB/UI设计规范/styles/_staging';
const configs=[
 ['vercel-geist','vercel-geist',{brand:'#000000',background:'#ffffff',foreground:'#171717',muted:'#666666',border:'#eaeaea'},'Geist Sans, -apple-system, sans-serif','Geist Mono, SFMono-Regular, monospace','6px','0 1px 2px rgba(0,0,0,.04)',['纯黑白高对比与 Mono 部署信息，1px 边框只绘制一次。','CLI 命令条支持复制；表格、项目设置和阶段式日志为不同原生布局。'],'https://vercel.com/geist/colors'],
 ['linear-dark','linear',{brand:'#6b65d8',background:'#101012',surface:'#17171a',raised:'#202024',foreground:'#eeedf1',muted:'#8a8994',border:'#ffffff0f'},'Inter, -apple-system, sans-serif','SFMono-Regular, monospace','6px','inset 0 1px rgba(255,255,255,.04), 0 24px 80px rgba(0,0,0,.5)',['低饱和深色多阶表面不是黑底大卡片；单行 Issue 高度 42px。','状态环、优先级图形和 C/L/S 键盘弹层属于操作结构。'],'https://linear.app/docs/issues'],
 ['stripe-fintech','stripe',{brand:'#635bff',background:'#f6f9fc',surface:'#ffffff',foreground:'#0a2540',muted:'#6b7c93',border:'#e6ebf1'},'-apple-system, BlinkMacSystemFont, sans-serif','SFMono-Regular, monospace','8px','0 15px 35px rgba(50,50,93,.1),0 5px 15px rgba(0,0,0,.07)',['收入面板与 Checkout 分组字段分栏；细腻多层阴影建立信任层级。','condensed 卡号组、失焦/提交校验与卡片联动预览；只允许测试数据演示。'],'https://docs.stripe.com/elements/appearance-api'],
 ['notion-blocks','notion',{brand:'#2383e2',background:'#ffffff',foreground:'#37352f',muted:'#9b9a97',border:'#e9e9e7',hover:'#f1f1ef'},'-apple-system, BlinkMacSystemFont, Segoe UI, sans-serif','SFMono-Regular, monospace','3px','0 4px 18px rgba(0,0,0,.12)',['正文不套卡片；悬停句柄、插入钮和内容块构成文档流。','块类型切换、拖拽排序与 Table/Board/List 真实结构切换，不是通用表格替色。'],'https://www.notion.com/help/writing-and-editing-basics'],
 ['neo-brutalism','neo-brutalism',{brand:'#ffdc58',background:'#fffdf5',foreground:'#000000',pink:'#ff90e8',blue:'#a6d8ff',border:'#000000'},'Space Grotesk, Arial Black, sans-serif','monospace','0px','4px 4px 0 #000',['2px 纯黑边、硬偏移实心投影、明快撞色区域组成强层级。','按压位移抵消阴影；任务表和行动表单使用不同块材质。'],'https://www.neobrutalism.dev/'],
];
for(const [pack,id,colors,font,mono,radius,shadow,diffs,url] of configs){
 const dir=path.join(packs,pack);const prefix=({ 'vercel-geist':'geist',linear:'linear',stripe:'stripe',notion:'notion','neo-brutalism':'neo'})[id];
 const raw={systemId:id,sourceUrl:url,collectedAt:'2026-12-03',verification:{status:'reference-derived; not pixel-measured',note:'这些值为本地风格实现默认值。未逐项通过官网计算样式/截图差分核验，不应作为官网全量精确 token。',officialEvidenceFile:`web/src/staging/systems/${id}/catalog-evidence.json`},colors,typography:{fontFamily:font,monoFamily:mono,body:'13px',label:'12px',heading:'24px'},radius,shadow,spacing:['4px','8px','12px','16px','24px','32px'],borderStrategy:id==='neo-brutalism'?'2px solid #000':'1px solid semantic border'};
 if(id==='stripe')raw.officialDocumentedExample={source:'https://docs.stripe.com/elements/appearance-api',colorPrimary:'#0570de',colorBackground:'#ffffff',colorText:'#30313d',colorDanger:'#df1b41',spacingUnit:'2px',borderRadius:'4px',note:'官方文档示例，不等于 Stripe Dashboard 默认 token'};
 await fs.writeFile(path.join(dir,'tokens-raw.json'),JSON.stringify(raw,null,2));
 await fs.writeFile(path.join(dir,'anatomy-spec.md'),`# ${pack} · 原生结构采集\n\n## 来源和精度\n- ${url}\n- 本包为可交互结构研究；不是官方 React 组件库导出，也未声称像素级全量完成。\n\n## 与通用后台的结构差异\n${diffs.map(d=>'- '+d).join('\n')}\n\n## 演示与整合\n- 主实现：web/src/staging/systems/${id}/components/NativeShowcase.tsx。\n- 四件套目录保留转导出，避免同一实现出现两份版本。\n- CSS 前缀 stg-${prefix}-；主题变量 --stg-${prefix}-*。\n- 所有状态在会话内，不连接真实上传、部署、AI 或支付服务。\n`);
 await fs.writeFile(path.join(dir,'NativeShowcase.tsx'),`export { default } from '../../../../../web/src/staging/systems/${id}/components/NativeShowcase';\n`);
 await fs.writeFile(path.join(dir,'NativeShowcase.css'),`@import '../../../../../web/src/staging/systems/${id}/components/NativeShowcase.css';\n`);
 let css=`/* Local showcase defaults; see tokens-raw.json verification boundary. */\n[data-stg-system="${id}"] {\n`;
 for(const [key,value] of Object.entries(colors))css+=`  --stg-${prefix}-${key}: ${value};\n`;
 css+=`  --stg-${prefix}-font: ${font};\n  --stg-${prefix}-mono: ${mono};\n  --stg-${prefix}-radius: ${radius};\n  --stg-${prefix}-shadow: ${shadow};\n}\n`;
 await fs.appendFile(path.join(systems,id,'tokens.css'),css);
}
console.log('Five complete style packages point to single canonical implementations.');
