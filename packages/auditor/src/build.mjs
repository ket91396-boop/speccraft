import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as auditor from './index.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PACKAGE_ROOT = path.resolve(__dirname, '..');

const requiredExports = [
  'auditStatic',
  'auditRuntime',
  'auditFull',
  'formatAuditReport',
  'buildFixPrompt',
  'buildAuditReport'
];

for (const name of requiredExports) {
  if (typeof auditor[name] !== 'function') {
    throw new Error(`Missing export "${name}" in @speccraft/auditor`);
  }
}

const binPath = path.join(PACKAGE_ROOT, 'bin', 'audit.js');
if (!fs.existsSync(binPath)) {
  throw new Error('Missing packages/auditor/bin/audit.js');
}

console.log(`[OK] @speccraft/auditor verified (${requiredExports.length} API exports + bin/audit.js)`);
