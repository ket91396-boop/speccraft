import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createDevBarState } from './state.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
export const PACKAGE_ROOT = path.resolve(__dirname, '..');
export const DEVBAR_SCRIPT_PATH = path.join(PACKAGE_ROOT, 'dist', 'sc-devbar.js');

export { createDevBarState };

/**
 * Returns the compiled standalone browser script (`dist/sc-devbar.js`).
 */
export function getDevBarScript() {
  if (!fs.existsSync(DEVBAR_SCRIPT_PATH)) {
    throw new Error('DevBar bundle not found. Run `npm run build --workspace=@speccraft/devbar` first.');
  }
  return fs.readFileSync(DEVBAR_SCRIPT_PATH, 'utf8');
}

/**
 * Builds the HTML injection block wrapped with `<!-- SPECCRAFT:DEVBAR:START --> ... <!-- SPECCRAFT:DEVBAR:END -->`
 * so `speccraft build --clean` can strip it cleanly for production prototype delivery.
 */
export function buildDevBarInjectionBlock(config = {}) {
  const inlineConfig = Object.keys(config).length
    ? `<script data-sc-ignore-audit="true">window.__SPECCRAFT_DEVBAR_CONFIG__ = ${JSON.stringify(config)};</script>\n`
    : '';
  const scriptSrc = getDevBarScript();
  return [
    '<!-- SPECCRAFT:DEVBAR:START -->',
    '<div id="speccraft-devbar" data-sc-devbar data-sc-ignore-audit="true"></div>',
    inlineConfig + `<script data-sc-ignore-audit="true">\n${scriptSrc}\n</script>`,
    '<!-- SPECCRAFT:DEVBAR:END -->'
  ].join('\n');
}

/**
 * Strips DevBar paired marker blocks and any residual `[data-sc-devbar]` elements from HTML output.
 */
export function stripDevBarBlock(html) {
  let out = String(html || '');
  out = out.replace(/<!--\s*SPECCRAFT:DEVBAR:START\s*-->[\s\S]*?<!--\s*SPECCRAFT:DEVBAR:END\s*-->/gi, '');
  out = out.replace(/<!--\s*SPECCRAFT:DEVBAR\s*-->/gi, '');
  out = out.replace(/<div\b[^>]*data-sc-devbar\b[^>]*>[\s\S]*?<\/div>/gi, '');
  return out;
}
