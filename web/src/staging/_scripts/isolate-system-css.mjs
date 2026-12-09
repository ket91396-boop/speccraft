import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
const staging = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const require = createRequire(path.join(staging, '../../package.json'));
const postcss = require('postcss');
let filesChanged = 0, rulesChanged = 0;
for (const entry of await fs.readdir(path.join(staging, 'systems'), { withFileTypes: true })) {
  if (!entry.isDirectory()) continue;
  const id = entry.name;
  const scope = `[data-stg-system="${id}"]`;
  async function walk(dir) {
    for (const file of await fs.readdir(dir, { withFileTypes: true })) {
      const filename = path.join(dir, file.name);
      if (file.isDirectory()) { await walk(filename); continue; }
      if (!filename.endsWith('.css') || file.name === 'tokens.css') continue;
      const source = await fs.readFile(filename, 'utf8');
      const ast = postcss.parse(source);
      let changed = false;
      ast.walkRules(rule => {
        if (rule.parent.type === 'atrule' && /keyframes$/.test(rule.parent.name)) return;
        const selectors = postcss.list.comma(rule.selector).map(selector => {
          if (selector.includes(scope)) return selector;
          if (!selector.startsWith('.stg-')) throw new Error(`Review selector before scoping: ${filename}: ${selector}`);
          const first = selector.match(/^\.(?:\\.|[\w-])+/)?.[0];
          if (!first) throw new Error(`Cannot scope ${selector}`);
          rulesChanged++;
          changed = true;
          return `:is(${first}:where(${scope}),:where(${scope}) ${first})${selector.slice(first.length)}`;
        });
        rule.selector = selectors.join(',');
      });
      if (changed) { await fs.writeFile(filename, ast.toString()); filesChanged++; }
    }
  }
  await walk(path.join(staging, 'systems', id));
}
console.log(JSON.stringify({ filesChanged, rulesChanged, note: 'Zero-specificity container guard; original class specificity preserved. Supports a scoped root and descendant components.' }));
