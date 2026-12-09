import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const webRoot = path.resolve(__dirname, '..');
const repoRoot = path.resolve(webRoot, '..');
const sourceDist = path.join(repoRoot, 'packages/registry/dist');
const sourceManifest = path.join(sourceDist, 'manifest.json');
const sourceLlms = path.join(sourceDist, 'llms.txt');
const publicDir = path.join(webRoot, 'public');
const targetRegistryDir = path.join(publicDir, 'registry');
const targetLlms = path.join(publicDir, 'llms.txt');

async function exists(targetPath) {
  try {
    await fs.access(targetPath);
    return true;
  } catch {
    return false;
  }
}

async function syncRegistry() {
  if (!(await exists(sourceManifest))) {
    console.log('[sync-registry] packages/registry/dist/manifest.json not found; keeping existing web/public assets.');
    return;
  }

  await fs.mkdir(publicDir, { recursive: true });
  await fs.rm(targetRegistryDir, { recursive: true, force: true });
  await fs.cp(sourceDist, targetRegistryDir, { recursive: true });

  if (await exists(sourceLlms)) {
    await fs.copyFile(sourceLlms, targetLlms);
  }

  console.log(`[sync-registry] Copied packages/registry/dist -> web/public/registry/ and web/public/llms.txt`);
}

syncRegistry().catch((err) => {
  console.error('[sync-registry] Failed:', err);
  process.exit(1);
});
