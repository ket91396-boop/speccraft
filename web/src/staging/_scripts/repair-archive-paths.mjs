import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const dir = path.dirname(fileURLToPath(import.meta.url));
const names = (await fs.readdir(dir)).filter(name => /(?:-results|key-normalization)\.json$/.test(name) || /\.(pgm|png)$/.test(name));
let updated = 0;
for (const name of await fs.readdir(dir)) {
  if (!/\.(mjs|swift)$/.test(name) || name === 'repair-archive-paths.mjs') continue;
  const filename = path.join(dir, name);
  let source = await fs.readFile(filename, 'utf8');
  const before = source;
  for (const result of names) {
    const escaped = result.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    source = source.replaceAll(`/src/staging/${result}`, `/src/staging/_scripts/${result}`);
    source = source.replace(new RegExp(`(base\\s*\\+\\s*['"])\\/${escaped}(['"])`, 'g'), `$1/_scripts/${result}$2`);
    source = source.replace(new RegExp(`path\\.join\\(base,\\s*(['"])${escaped}\\1\\)`, 'g'), `path.join(base,'_scripts','${result}')`);
  }
  if (before !== source) { await fs.writeFile(filename, source); updated++; }
}
console.log(JSON.stringify({ updatedScripts: updated, resultNames: names.length }));
