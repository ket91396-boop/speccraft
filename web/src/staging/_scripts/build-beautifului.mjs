import fs from 'node:fs/promises';
import path from 'node:path';
import { createRequire } from 'node:module';
const require = createRequire('/Users/kt/Desktop/UIWEB/web/package.json');
const ts = require('typescript');
const postcss = require('postcss');
const base = '/Users/kt/Desktop/UIWEB/web/src/staging/beautifului';
const evidence = JSON.parse(await fs.readFile(path.join(base, 'official-source.json'), 'utf8'));
const registries = new Map(evidence.files.map(f => [f.url, f.registry]));
for (const item of evidence.files) for (const url of item.registry.registryDependencies ?? []) {
  if (!registries.has(url)) {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`${response.status}: ${url}`);
    registries.set(url, await response.json());
  }
}
const modules = [];
for (const data of registries.values()) for (const file of data.files ?? []) {
  if (file.path.endsWith('.tsx') && !modules.some(m => m.path === file.path)) modules.push(file);
}
console.log(modules.map(f => `${f.path}: ${f.content.split('\n').filter(l => l.startsWith('import')).join(' | ')}`).join('\n'));
await fs.writeFile(path.join(base, 'official-source.json'), JSON.stringify({ ...evidence, dependencies: [...registries.entries()].filter(([url]) => !evidence.files.some(f => f.url === url)) }, null, 2));
const prefixVars = s => s.replace(/--(?!stg-bu-)([a-zA-Z][\w-]*)/g, '--stg-bu-$1');
function selectorClassPrefix(selector) {
  return selector.replace(/\.((?:\\[0-9a-fA-F]{1,6}\s?|\\.|[\w-])+)/g, '.stg-bu-$1');
}
function cssScope(source) {
  const root = postcss.parse(source);
  const output = [];
  function visit(node, parents = []) {
    if (node.type === 'rule') {
      const selector = selectorClassPrefix(node.selector);
      if (selector.includes(':root') || selector.includes('html') || selector === 'body' || selector.includes('data-theme')) return;
      const scoped = selector.split(/,(?![^()]*\))/).map(s => `.stg-bu ${s.trim()}`).join(',');
      let rule = `${scoped}{${node.nodes.map(n => n.toString()).join(';')}}`;
      for (const parent of [...parents].reverse()) rule = `${parent}{${rule}}`;
      output.push(rule);
    } else if (node.type === 'atrule') {
      if (node.name === 'keyframes') {
        const copy = node.clone();
        copy.params = `stg-bu-${node.params}`;
        const steps = copy.nodes ?? [];
        const from = steps.find(n => /(^|,)\s*(from|0%)\s*(,|$)/.test(n.selector ?? ''));
        const to = steps.find(n => /(^|,)\s*(to|100%)\s*(,|$)/.test(n.selector ?? ''));
        if (!from && steps[0]) copy.prepend(steps[0].clone({ selector: 'from' }));
        if (!to && steps[0]) copy.append(steps[0].clone({ selector: 'to' }));
        output.push(copy.toString());
      } else if (node.name === 'font-face') {
        output.push(node.toString().replace(/url\(["']?\//g, 'url("https://www.beautifului.dev/').replace(/\.woff2["']?\)/g, '.woff2")'));
      } else if (node.name !== 'property' && node.name !== 'layer') {
        for (const child of node.nodes ?? []) visit(child, [...parents, `@${node.name} ${node.params}`]);
      } else if (node.name === 'layer') for (const child of node.nodes ?? []) visit(child, parents);
    }
  }
  for (const node of root.nodes) visit(node);
  return prefixVars(output.join('\n'));
}
const animationNames = [...new Set(evidence.styles.flatMap(s => [...s.matchAll(/@keyframes ([\w-]+)/g)].map(m => m[1])))];
function animationPrefix(s) {
  for (const name of animationNames) s = s.replace(new RegExp(`(?<![\\w-])${name}(?![\\w-])`, 'g'), `stg-bu-${name}`);
  return s;
}
function transformSource(source, fileName) {
  source = prefixVars(animationPrefix(source));
  const file = ts.createSourceFile(fileName, source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const printer = ts.createPrinter({ newLine: ts.NewLineKind.LineFeed, removeComments: false });
  const result = ts.transform(file, [context => {
    const visit = node => {
      if (ts.isImportDeclaration(node) && ts.isStringLiteral(node.moduleSpecifier) && !['react', 'lucide-react', 'react-dom'].includes(node.moduleSpecifier.text)) {
        const imported = node.moduleSpecifier.text.split('/').at(-1).replace(/\.(tsx|css)$/, '');
        if (node.importClause) return ts.factory.updateImportDeclaration(node, node.modifiers, node.importClause, ts.factory.createStringLiteral(`./${imported}`), node.attributes);
        return undefined;
      }
      if (ts.isJsxAttribute(node) && node.name.getText(file) === 'className' && node.initializer) {
        const expression = ts.isStringLiteral(node.initializer) ? ts.factory.createStringLiteral(node.initializer.text) : node.initializer.expression;
        if (expression) return ts.factory.updateJsxAttribute(node, node.name, ts.factory.createJsxExpression(undefined, ts.factory.createCallExpression(ts.factory.createIdentifier('buClass'), undefined, [expression])));
      }
      return ts.visitEachChild(node, visit, context);
    };
    return root => ts.visitNode(root, visit);
  }]);
  return `// Adapted from publicly distributed Beautiful UI registry: https://www.beautifului.dev/\nimport { buClass } from './runtime';\n${printer.printFile(result.transformed[0])}`;
}
const mainPaths = new Set(evidence.files.map(f => f.registry.files.find(v => v.path.endsWith('.tsx')).path));
const renames = new Map(evidence.files.map(f => [path.basename(f.registry.files.find(v => v.path.endsWith('.tsx')).path, '.tsx'), `${f.number}_${f.name}`]));
for (const file of modules) {
  const name = path.basename(file.path, '.tsx');
  let output = transformSource(file.content, name + '.tsx');
  for (const [old, next] of renames) output = output.replaceAll(`"./${old}"`, `"./${next}"`);
  if (mainPaths.has(file.path)) {
    const entry = evidence.files.find(f => f.registry.files.some(v => v.path === file.path));
    const match = output.match(/export default function (\w+)/);
    if (!match) throw new Error(`No default function: ${file.path}`);
    output = output.replace('export default function ', 'function ');
    output += `\nimport { BeautifulDemo } from './runtime';\nimport './${entry.number}_${entry.name}.css';\nexport { ${match[1]} as ${entry.name}Primitive };\nexport default function ${entry.name}Demo() { return <BeautifulDemo name="${entry.name}" source={${JSON.stringify(file.content)}}><${match[1]} /></BeautifulDemo>; }\n`;
    await fs.writeFile(path.join(base, `${entry.number}_${entry.name}.tsx`), output);
    const extraCSS = '';
    await fs.writeFile(path.join(base, `${entry.number}_${entry.name}.css`), `@import './foundation.css';\n${extraCSS}\n.stg-bu[data-component="${entry.name}"] { --stg-bu-component-radius: var(--stg-bu-radius-card, 10px); }\n`);
  } else await fs.writeFile(path.join(base, `${name}.tsx`), output);
}
const foundations = [...registries.values()].flatMap(d => d.files ?? []).filter(f => f.path.endsWith('.css') && !evidence.files.some(e => e.registry.files.some(v => v.path === f.path)));
const officialCSS = cssScope(evidence.styles.join('\n'));
const resets = `.stg-bu,.stg-bu *,.stg-bu *::before,.stg-bu *::after{box-sizing:border-box;border-width:0;border-style:solid;border-color:var(--stg-bu-line);margin:0;padding:0}.stg-bu{position:relative;font-family:Inter,system-ui,sans-serif;font-size:13px;line-height:1.5;color:var(--stg-bu-ink);background:var(--stg-bu-canvas);color-scheme:light}.stg-bu button,.stg-bu input,.stg-bu select,.stg-bu textarea{font:inherit;color:inherit;background:transparent}.stg-bu button{cursor:pointer}.stg-bu button:disabled{cursor:not-allowed;opacity:.45}.stg-bu a{color:inherit;text-decoration:none}.stg-bu svg{display:block;vertical-align:middle}.stg-bu input,.stg-bu textarea{outline:none}.stg-bu button:focus-visible,.stg-bu input:focus-visible,.stg-bu textarea:focus-visible{outline:2px solid var(--stg-bu-accent);outline-offset:2px}.stg-bu pre,.stg-bu code{font-family:'JetBrains Mono',monospace}.stg-bu [hidden]{display:none!important}\n`;
let foundationCSS = foundations.map(f => f.content).join('\n');
await fs.writeFile(path.join(base, 'official-foundation.txt'), foundationCSS);
await fs.writeFile(path.join(base, 'foundation.css'), resets + officialCSS + '\n.stg-bu .stg-bu-demo-bar{display:flex;align-items:center;gap:8px;padding:10px 14px;border-bottom:1px solid var(--stg-bu-line);color:var(--stg-bu-ink-3)}.stg-bu .stg-bu-demo-bar strong{margin-right:auto;color:var(--stg-bu-ink)}.stg-bu .stg-bu-demo-bar button{padding:4px 8px;border:1px solid var(--stg-bu-line);border-radius:var(--stg-bu-radius-control,8px)}.stg-bu .stg-bu-demo-body{padding:28px;min-height:150px;overflow:auto}.stg-bu .stg-bu-demo-source{padding:16px;max-height:500px;overflow:auto;white-space:pre;font-size:11px}.stg-bu .stg-bu-demo-feedback{font-size:11px}\n');
await fs.writeFile(path.join(base, 'index.ts'), evidence.files.map(f => `export { default as ${f.name}, ${f.name}Primitive } from './${f.number}_${f.name}';`).join('\n') + '\n');
console.log('Created 21 official-source adaptations and local dependencies.');
