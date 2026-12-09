import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

import {
  REACT_CONTRACTS_DIR,
  REACT_CONTRACT_FILES,
  RUNTIME_SCRIPT_PATH,
  TEMPLATE_IDS,
  TEMPLATES_DIR
} from './index.mjs';

export function buildAndVerifyRuntime({ quiet = false } = {}) {
  const runtimeSrc = fs.readFileSync(RUNTIME_SCRIPT_PATH, 'utf8');
  if (!runtimeSrc.trim()) throw new Error('sc-runtime.js is empty');
  // Parse syntax to ensure valid classic browser JS (no ESM syntax errors)
  new vm.Script(runtimeSrc, { filename: 'sc-runtime.js' });

  for (const id of TEMPLATE_IDS) {
    const htmlPath = path.join(TEMPLATES_DIR, id, 'index.html');
    if (!fs.existsSync(htmlPath)) throw new Error(`Missing template HTML: ${htmlPath}`);
    const html = fs.readFileSync(htmlPath, 'utf8');
    if (!html.includes('<!-- SPECCRAFT:DEVBAR -->')) {
      throw new Error(`Template ${id} missing <!-- SPECCRAFT:DEVBAR --> placeholder`);
    }
  }

  for (const file of REACT_CONTRACT_FILES) {
    const full = path.join(REACT_CONTRACTS_DIR, file);
    if (!fs.existsSync(full) || !fs.readFileSync(full, 'utf8').trim()) {
      throw new Error(`Missing or empty React contract: ${full}`);
    }
  }

  if (!quiet) {
    console.log(
      `[OK] @speccraft/runtime verified: sc-runtime.js (${runtimeSrc.length} bytes), ${TEMPLATE_IDS.length} HTML templates, ${REACT_CONTRACT_FILES.length} React contracts`
    );
  }
}

const isDirectRun =
  process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (isDirectRun) {
  buildAndVerifyRuntime();
}
