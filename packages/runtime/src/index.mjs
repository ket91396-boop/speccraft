import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
export const PACKAGE_ROOT = path.resolve(__dirname, '..');
export const RUNTIME_SCRIPT_PATH = path.join(PACKAGE_ROOT, 'src', 'sc-runtime.js');
export const TEMPLATES_DIR = path.join(PACKAGE_ROOT, 'templates');
export const REACT_CONTRACTS_DIR = path.join(PACKAGE_ROOT, 'src', 'react-contracts');

export const TEMPLATE_IDS = [
  'list-detail-workbench',
  'ops-monitoring-dashboard',
  'ai-copilot-workspace',
  'rule-config-form',
  'settings-rbac-center',
  'workflow-approval-kanban'
];

export const REACT_CONTRACT_FILES = ['useEscStack.ts', 'CustomSelect.tsx', 'RowActions.tsx'];

/**
 * Returns the zero-dependency browser runtime script (`sc-runtime.js`) source string.
 */
export function getRuntimeScript() {
  return fs.readFileSync(RUNTIME_SCRIPT_PATH, 'utf8');
}

/**
 * Lists the 6 starter template IDs and their `index.html` file paths.
 */
export function listTemplates() {
  return TEMPLATE_IDS.map((id) => ({
    id,
    htmlPath: path.join(TEMPLATES_DIR, id, 'index.html')
  }));
}

/**
 * Reads the HTML source for one of the 6 starter templates.
 */
export function getTemplateHtml(id) {
  if (!TEMPLATE_IDS.includes(id)) {
    throw new Error(`Unknown SpecCraft template ID: "${id}"`);
  }
  return fs.readFileSync(path.join(TEMPLATES_DIR, id, 'index.html'), 'utf8');
}

/**
 * Reads one of the 3 React + Tailwind v4 reference contract files (`useEscStack.ts`, `CustomSelect.tsx`, `RowActions.tsx`).
 */
export function getReactContract(name) {
  if (!REACT_CONTRACT_FILES.includes(name)) {
    throw new Error(`Unknown React contract file: "${name}"`);
  }
  return fs.readFileSync(path.join(REACT_CONTRACTS_DIR, name), 'utf8');
}
