import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const PACKAGE_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const BINS = [
  path.join(PACKAGE_ROOT, 'bin/speccraft.js'),
  path.join(PACKAGE_ROOT, 'bin/speccraft-mcp.js')
];

async function build() {
  for (const binPath of BINS) {
    await fs.chmod(binPath, 0o755);
    const binHead = await fs.readFile(binPath, 'utf8');
    if (!binHead.startsWith('#!/usr/bin/env node')) {
      throw new Error(`${path.basename(binPath)} must start with #!/usr/bin/env node`);
    }
  }
  console.log(`@speccraft/cli ready (bins: ${BINS.join(', ')})`);
}

build().catch((err) => {
  console.error(err);
  process.exit(1);
});
