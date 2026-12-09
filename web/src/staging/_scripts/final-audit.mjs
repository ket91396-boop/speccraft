import fs from 'node:fs/promises';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
const archive = path.dirname(fileURLToPath(import.meta.url));
const staging = path.dirname(archive), base = path.join(staging, 'systems');
const require = createRequire(path.join(staging, '../../package.json'));
const postcss = require('postcss');
const prefixes = { antd:['stg-antd'],tdesign:['stg-td'],material3:['stg-m3'],beautifului:['stg-bu'],carbon:['stg-carbon'],polaris:['stg-polaris'],'apple-hig':['stg-apple'],'vercel-geist':['stg-geist'],linear:['stg-linear'],notion:['stg-notion'],stripe:['stg-stripe'],'neo-brutalism':['stg-brutal','stg-neo'] };
const report = { css:0,tsx:0,tokenFiles:0,keyframes:0,selectors:0,parseErrors:[],unscopedSelectors:[],tokenScopeErrors:[],keyframeErrors:[],fontFaceErrors:[],externalDependencies:[],forbiddenMarkers:[],legacyPrefixes:{'neo-brutalism':['stg-neo']} };
for (const [id, allowed] of Object.entries(prefixes)) {
  const scope = `[data-stg-system="${id}"]`;
  async function walk(dir) {
    for (const entry of await fs.readdir(dir, { withFileTypes:true })) {
      const file = path.join(dir, entry.name);
      if (entry.isDirectory()) { await walk(file); continue; }
      if (!/\.(tsx|css)$/.test(file)) continue;
      const text = await fs.readFile(file, 'utf8');
      if (file.endsWith('.tsx')) {
        report.tsx++;
        if (/\bTODO\b|暂略|\/\/\s*省略/.test(text)) report.forbiddenMarkers.push(path.relative(base,file));
        for (const match of text.matchAll(/^import[^;]+?from\s+['"]([^.'"/][^'"]*)['"]/gm)) if (!['react','react-dom','react-dom/client','lucide-react'].includes(match[1])) report.externalDependencies.push({file:path.relative(base,file),module:match[1]});
        continue;
      }
      report.css++;
      let ast;
      try { ast = postcss.parse(text); } catch (error) { report.parseErrors.push({file:path.relative(base,file),error:error.reason}); continue; }
      const token = entry.name === 'tokens.css';
      if (token) report.tokenFiles++;
      ast.walkRules(rule => {
        if (rule.parent.type==='atrule' && /keyframes$/.test(rule.parent.name)) return;
        for (const selector of postcss.list.comma(rule.selector)) {
          report.selectors++;
          if (token) {
            if (!selector.startsWith(scope) || /:root\b/.test(selector)) report.tokenScopeErrors.push({file:path.relative(base,file),selector});
          } else if (!selector.includes(scope) || !allowed.some(prefix=>selector.includes('.'+prefix))) report.unscopedSelectors.push({file:path.relative(base,file),selector});
        }
      });
      ast.walkAtRules(rule => {
        if (/keyframes$/.test(rule.name)) {
          report.keyframes++;
          const steps=rule.nodes.filter(node=>node.type==='rule').flatMap(node=>postcss.list.comma(node.selector));
          if (!steps.includes('from') || !steps.includes('to') || !allowed.some(prefix=>rule.params.startsWith(prefix+'-'))) report.keyframeErrors.push({file:path.relative(base,file),name:rule.params,steps});
        }
        if (rule.name==='font-face') for (const decl of rule.nodes.filter(node=>node.prop==='font-family')) if (!decl.value.includes('stg-bu-')) report.fontFaceErrors.push({file:path.relative(base,file),family:decl.value});
      });
    }
  }
  await walk(path.join(base,id));
}
report.passed = ['parseErrors','unscopedSelectors','tokenScopeErrors','keyframeErrors','fontFaceErrors','externalDependencies','forbiddenMarkers'].every(key=>report[key].length===0) && report.tokenFiles===12;
await fs.writeFile(path.join(archive,'static-audit-results.json'),JSON.stringify(report,null,2));
console.log(JSON.stringify(report,null,2));
if (!report.passed) process.exitCode=1;
