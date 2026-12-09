import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
export const PACKAGE_ROOT = path.resolve(__dirname, '..');
export const DIST_DIR = path.join(PACKAGE_ROOT, 'dist');

function assertSafeDistPath(distDir, relPath) {
  const resolved = path.resolve(distDir, relPath);
  const root = path.resolve(distDir);
  if (resolved !== root && !resolved.startsWith(root + path.sep)) {
    throw new Error(`Invalid registry path outside dist: ${relPath}`);
  }
  return resolved;
}

function readDistJson(relPath, distDir = DIST_DIR) {
  const abs = assertSafeDistPath(distDir, relPath);
  if (!fs.existsSync(abs)) {
    throw new Error(`Registry asset not found (${relPath}). Run \`npm run build --workspace=@speccraft/registry\` first.`);
  }
  return JSON.parse(fs.readFileSync(abs, 'utf8'));
}

function readDistText(relPath, distDir = DIST_DIR) {
  const abs = assertSafeDistPath(distDir, relPath);
  if (!fs.existsSync(abs)) {
    throw new Error(`Registry asset not found (${relPath}). Run \`npm run build --workspace=@speccraft/registry\` first.`);
  }
  return fs.readFileSync(abs, 'utf8');
}

/**
 * Loads the compiled `dist/manifest.json`.
 */
export function loadManifest(distDir = DIST_DIR) {
  return readDistJson('manifest.json', distDir);
}

/**
 * Resolves a style ID or legacy alias (e.g. `light-float-blue` -> `{ styleId: 'crafted-studio-blue', accentId: 'sky' }`).
 */
export function resolveStyleId(id, distDir = DIST_DIR) {
  const manifest = loadManifest(distDir);
  const alias = manifest.legacyStyleAliases?.[id];
  if (alias) return { styleId: alias.styleId, accentId: alias.accentId };
  return { styleId: id };
}

/**
 * Lists all canonical style entries from `manifest.json`.
 */
export function listStyles(distDir = DIST_DIR) {
  return loadManifest(distDir).styles;
}

/**
 * Returns full style metadata shard (`dist/styles/<styleId>/meta.json`), resolving legacy aliases if provided.
 */
export function getStyle(id, distDir = DIST_DIR) {
  const manifest = loadManifest(distDir);
  const resolved = resolveStyleId(id, distDir);
  const entry = manifest.styles.find((s) => s.id === resolved.styleId);
  if (!entry) return null;
  const meta = readDistJson(entry.paths.metaJson, distDir);
  return {
    ...meta,
    resolvedAccentId: resolved.accentId ?? meta.defaultAccentId
  };
}

/**
 * Reads Track A isomorphic CSS (`tokensCss`, `componentsCss`, and optional non-default `accentOverrideCss`).
 */
export function getStyleCss(id, { accentId, distDir = DIST_DIR } = {}) {
  const meta = getStyle(id, distDir);
  if (!meta) {
    throw new Error(`Unknown SpecCraft style: "${id}"`);
  }
  const activeAccentId = accentId || meta.resolvedAccentId || meta.defaultAccentId;
  const tokensCss = readDistText(meta.paths.tokensCss, distDir);
  const componentsCss = readDistText(meta.paths.componentsCss, distDir);
  const overrideRel = meta.accentOverrideFiles?.[activeAccentId];
  const accentOverrideCss = overrideRel ? readDistText(overrideRel, distDir) : '';

  return {
    styleId: meta.id,
    accentId: activeAccentId,
    tokensCss,
    componentsCss,
    accentOverrideCss,
    combinedTokensCss: accentOverrideCss ? `${tokensCss.trimEnd()}\n\n${accentOverrideCss}` : tokensCss
  };
}

/**
 * Reads Track B engineering export (`'css-vars' | 'tailwind-v4' | 'tokens-json'`).
 */
export function getTokenExport(id, format, distDir = DIST_DIR) {
  const meta = getStyle(id, distDir);
  if (!meta) {
    throw new Error(`Unknown SpecCraft style: "${id}"`);
  }
  switch (format) {
    case 'css-vars':
    case 'css-vars-css':
      return readDistText(meta.paths.cssVarsCss, distDir);
    case 'tailwind-v4':
    case 'tailwind-v4-css':
      return readDistText(meta.paths.tailwindV4Css, distDir);
    case 'tokens-json':
    case 'w3c-tokens-json':
      return readDistJson(meta.paths.tokensJson, distDir);
    default:
      throw new Error(`Unsupported token export format: "${format}"`);
  }
}

/**
 * Lists global rule manifest entries with optional filtering by `category`, `severity`, or `automation`.
 */
export function listRules(filter = {}, distDir = DIST_DIR) {
  const manifest = loadManifest(distDir);
  return manifest.rules.filter((r) => {
    if (filter.category && r.category !== filter.category) return false;
    if (filter.severity && r.severity !== filter.severity) return false;
    if (filter.automation && r.automation !== filter.automation) return false;
    return true;
  });
}

/**
 * Reads a rule shard by canonical ID (`R001`) or slug (`gr-no-demo-copy`).
 */
export function getRule(idOrSlug, distDir = DIST_DIR) {
  const manifest = loadManifest(distDir);
  const entry = manifest.rules.find((r) => r.id === idOrSlug || r.slugId === idOrSlug);
  if (!entry) return null;
  return readDistJson(entry.shardPath, distDir);
}

/**
 * Lists component manifest entries with optional `category` filter.
 */
export function listComponents(filter = {}, distDir = DIST_DIR) {
  const manifest = loadManifest(distDir);
  return manifest.components.filter((c) => {
    if (filter.category && c.category !== filter.category) return false;
    return true;
  });
}

/**
 * Reads a component shard (`dist/components/<componentId>.json`) and optional React snippet source.
 */
export function getComponent(id, distDir = DIST_DIR) {
  const manifest = loadManifest(distDir);
  const entry = manifest.components.find((c) => c.id === id);
  if (!entry) return null;
  const doc = readDistJson(entry.shardPath, distDir);
  if (entry.reactSnippetPath) {
    doc.reactSnippetCode = readDistText(entry.reactSnippetPath, distDir);
  }
  return doc;
}

/**
 * Lists all 6 page template entries from `manifest.json`.
 */
export function listTemplates(distDir = DIST_DIR) {
  return loadManifest(distDir).templates;
}

/**
 * Reads a page template shard (`dist/templates/<templateId>.json`).
 */
export function getTemplate(id, distDir = DIST_DIR) {
  const manifest = loadManifest(distDir);
  const entry = manifest.templates.find((t) => t.id === id);
  if (!entry) return null;
  return readDistJson(entry.shardPath, distDir);
}

/**
 * Reads `dist/llms.txt`.
 */
export function loadLlmsIndex(distDir = DIST_DIR) {
  return readDistText('llms.txt', distDir);
}
