import fs from 'node:fs/promises';
import path from 'node:path';
import { createRequire } from 'node:module';
const require = createRequire('/Users/kt/Desktop/UIWEB/web/package.json');
const ts = require('typescript');
const base = '/Users/kt/Desktop/UIWEB/web/src/staging/systems';
const printer = ts.createPrinter({ newLine: ts.NewLineKind.LineFeed });
async function walk(dir) { const list = []; for (const entry of await fs.readdir(dir, { withFileTypes: true })) { const file = path.join(dir, entry.name); if (entry.isDirectory()) list.push(...await walk(file)); else list.push(file); } return list; }
let count = 0;
for (const file of await walk(base)) {
  if (!file.endsWith('.tsx') || file.includes('/beautifului/')) continue;
  const source = await fs.readFile(file, 'utf8');
  const ast = ts.createSourceFile(file, source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  if (ast.parseDiagnostics.length) throw new Error(`Cannot format invalid file: ${file}`);
  const output = printer.printFile(ast);
  if (output !== source) { await fs.writeFile(file, output); count++; }
}
console.log(`Expanded ${count} authored TSX modules into readable statements and JSX.`);
