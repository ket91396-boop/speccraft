import fs from 'node:fs/promises';
import path from 'node:path';
import { createRequire } from 'node:module';
const require = createRequire('/Users/kt/Desktop/UIWEB/web/package.json');
const postcss = require('postcss');
const base = '/Users/kt/Desktop/UIWEB/web/src/staging/beautifului';
for (const file of await fs.readdir(base)) if (file.endsWith('.tsx')) {
  const target = path.join(base, file);
  let content = await fs.readFile(target, 'utf8');
  content = content.replace(/from "\.\/Icon\w+"/g, 'from "./local-icons"').replace('from "./iconoir-react"', 'from "./local-icons"');
  await fs.writeFile(target, content);
}
const source = await fs.readFile(path.join(base, 'official-foundation.txt'), 'utf8');
const root = postcss.parse(source.slice(0, source.indexOf('/* ── base')));
const tokenCSS = [];
for (const node of root.nodes) {
  if (node.type === 'rule' && [':root', '.dark'].includes(node.selector)) tokenCSS.push(`${node.selector === ':root' ? '.stg-bu' : '.stg-bu[data-theme="dark"]'}{${node.nodes.filter(n => n.type === 'decl').map(n => n.toString()).join(';')}}`);
  if (node.type === 'atrule' && node.name === 'theme') tokenCSS.push(`.stg-bu{${node.nodes.filter(n => n.type === 'decl' && !n.prop.startsWith('--shadow')).map(n => n.toString()).join(';')}}`);
}
const file = path.join(base, 'foundation.css');
let css = await fs.readFile(file, 'utf8');
css += '\n' + tokenCSS.join('\n').replace(/--(?!stg-bu-)([a-zA-Z][\w-]*)/g, '--stg-bu-$1');
css += '\n.stg-bu{--stg-bu-font-inter:Inter;--stg-bu-font-mono-face:"JetBrains Mono";--stg-bu-font-mono:"JetBrains Mono",monospace;--stg-bu-spacing:.25rem;--stg-bu-tw-translate-x:0;--stg-bu-tw-translate-y:0;--stg-bu-tw-translate-z:0;--stg-bu-tw-ring-offset-width:0px;--stg-bu-tw-ring-offset-color:transparent;--stg-bu-tw-ring-shadow:0 0 #0000;--stg-bu-tw-ring-offset-shadow:0 0 #0000;--stg-bu-tw-inset-shadow:0 0 #0000;--stg-bu-tw-inset-ring-shadow:0 0 #0000;--stg-bu-tw-shadow:0 0 #0000}.stg-bu[data-theme="dark"]{color-scheme:dark}.stg-bu [aria-pressed="true"]{color:var(--stg-bu-accent-ink)}';
await fs.writeFile(file, css);
