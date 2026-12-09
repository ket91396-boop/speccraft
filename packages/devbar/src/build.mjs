import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
export const PACKAGE_ROOT = path.resolve(__dirname, '..');
export const REPO_ROOT = path.resolve(PACKAGE_ROOT, '../..');
export const DIST_FILE = path.join(PACKAGE_ROOT, 'dist', 'sc-devbar.js');

const OVERRIDE_MARK =
  '/* ================= 风格专属覆盖（本标记以下由各风格自行维护，sync_components.py 会原样保留） ================= */';

function extractComponentsOverride(componentsCss) {
  if (!componentsCss) return '';
  const idx = componentsCss.indexOf(OVERRIDE_MARK);
  if (idx === -1) return '';
  return componentsCss.slice(idx + OVERRIDE_MARK.length).trim();
}

function loadThemesForDevBar(repoRoot) {
  const registryManifestPath = path.join(repoRoot, 'packages/registry/dist/manifest.json');
  if (fs.existsSync(registryManifestPath)) {
    const manifest = JSON.parse(fs.readFileSync(registryManifestPath, 'utf8'));
    return manifest.styles.map((s) => {
      const tokensPath = path.join(repoRoot, 'packages/registry/dist', s.paths.tokensCss);
      const tokensCss = fs.existsSync(tokensPath) ? fs.readFileSync(tokensPath, 'utf8') : '';
      const componentsPath = s.paths?.componentsCss
        ? path.join(repoRoot, 'packages/registry/dist', s.paths.componentsCss)
        : '';
      const componentsCss =
        componentsPath && fs.existsSync(componentsPath)
          ? fs.readFileSync(componentsPath, 'utf8')
          : '';
      const componentsOverrideCss = extractComponentsOverride(componentsCss);
      return {
        id: s.id,
        name: s.name,
        isDark: s.isDark,
        defaultAccentId: s.defaultAccentId,
        accents: s.accents,
        tokensCss,
        componentsOverrideCss
      };
    });
  }

  // Fallback to contracts/catalog-alignment.json + UI设计规范/styles/
  const catalog = JSON.parse(
    fs.readFileSync(path.join(repoRoot, 'contracts/catalog-alignment.json'), 'utf8')
  );
  return catalog.styles.map((s) => {
    const tokensPath = path.join(repoRoot, 'UI设计规范/styles', s.baseFolder, 'tokens.css');
    const tokensCss = fs.existsSync(tokensPath) ? fs.readFileSync(tokensPath, 'utf8') : '';
    const componentsPath = path.join(repoRoot, 'UI设计规范/styles', s.baseFolder, 'components.css');
    const componentsCss = fs.existsSync(componentsPath)
      ? fs.readFileSync(componentsPath, 'utf8')
      : '';
    const componentsOverrideCss = extractComponentsOverride(componentsCss);
    return {
      id: s.id,
      name: s.name,
      isDark: Boolean(s.isDark),
      defaultAccentId: s.accentIds[0],
      accents: s.accentIds.map((aid, idx) => ({
        id: aid,
        name: aid,
        isDefault: idx === 0,
        brand: '#0285FF',
        brandD: '#0070DD',
        brand2: '#3BA0FF',
        brandBg: '#E9F3FF',
        brandLine: '#BBD9FF',
        brandRing: 'rgba(2,133,255,.16)'
      })),
      tokensCss,
      componentsOverrideCss
    };
  });
}

export function buildDevBar({ repoRoot = REPO_ROOT, distFile = DIST_FILE, quiet = false } = {}) {
  const themes = loadThemesForDevBar(repoRoot);
  const stateSrc = fs
    .readFileSync(path.join(PACKAGE_ROOT, 'src', 'state.mjs'), 'utf8')
    .replace(/^export\s+function\s+/m, 'function ');
  const clientSrc = fs.readFileSync(path.join(PACKAGE_ROOT, 'src', 'devbar-client.js'), 'utf8');

  const bundle = `/**
 * SpecCraft Embeddable Review DevBar (W5) — Zero external dependencies, Shadow DOM isolated.
 * Built at ${new Date().toISOString()}
 */
(function (root) {
  'use strict';
  var THEMES_CATALOG = ${JSON.stringify(themes)};
${stateSrc}
${clientSrc}
})(typeof globalThis !== 'undefined' ? globalThis : window);
`;

  // Verify classic browser JS syntax (no ESM keywords)
  new vm.Script(bundle, { filename: 'sc-devbar.js' });

  fs.mkdirSync(path.dirname(distFile), { recursive: true });
  fs.writeFileSync(distFile, bundle, 'utf8');

  if (!quiet) {
    console.log(
      `[OK] @speccraft/devbar built -> ${path.relative(repoRoot, distFile)} (${bundle.length} bytes, ${themes.length} styles)`
    );
  }
  return bundle;
}

const isDirectRun =
  process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (isDirectRun) {
  buildDevBar();
}
