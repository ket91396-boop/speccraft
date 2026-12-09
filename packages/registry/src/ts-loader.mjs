import fs from 'node:fs';
import path from 'node:path';
import { registerHooks } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';

let hooksInstalled = false;

/**
 * Installs Node.js module hooks so pure-data TypeScript modules in web/src/data/
 * (including Vite `?raw` CSS imports and extensionless `./foo` TS imports)
 * can be imported directly by Node.js v22+ without external bundlers.
 */
export function ensureTsLoaderHooks() {
  if (hooksInstalled) return;
  registerHooks({
    resolve(specifier, context, nextResolve) {
      if (specifier.endsWith('.css?raw')) {
        const clean = specifier.slice(0, -4);
        const url = new URL(clean, context.parentURL);
        return { url: `${url.href}?raw`, shortCircuit: true };
      }
      if (
        specifier.startsWith('.') &&
        !/\.[a-z0-9]+$/i.test(specifier) &&
        context.parentURL?.endsWith('.ts')
      ) {
        const tsCandidate = new URL(`${specifier}.ts`, context.parentURL);
        if (fs.existsSync(fileURLToPath(tsCandidate))) {
          return { url: tsCandidate.href, shortCircuit: true };
        }
      }
      return nextResolve(specifier, context);
    },
    load(url, context, nextLoad) {
      if (url.endsWith('.css?raw')) {
        const cssPath = fileURLToPath(url.slice(0, -4));
        const cssContent = fs.readFileSync(cssPath, 'utf8');
        return {
          format: 'module',
          source: `export default ${JSON.stringify(cssContent)};`,
          shortCircuit: true
        };
      }
      return nextLoad(url, context);
    }
  });
  hooksInstalled = true;
}

/**
 * Parses GROUP_EXPORT_MAP from web/src/components/unified/index.tsx
 * so component shards can link to their React unified reference component.
 */
function parseUnifiedDemoMap(tsxPath) {
  if (!fs.existsSync(tsxPath)) return {};
  const src = fs.readFileSync(tsxPath, 'utf8');
  const groupFileMap = {
    general: 'web/src/components/unified/GeneralDemos.tsx',
    navLayout: 'web/src/components/unified/NavLayoutDemos.tsx',
    formEntry: 'web/src/components/unified/FormEntryDemos.tsx',
    dataDisplay: 'web/src/components/unified/DataDisplayDemos.tsx',
    feedbackViz: 'web/src/components/unified/FeedbackVizDemos.tsx',
    aiNative: 'web/src/components/unified/AiNativeDemos.tsx'
  };
  const blockStart = src.indexOf('const GROUP_EXPORT_MAP');
  const blockEnd = src.indexOf('const GROUP_LOADERS');
  if (blockStart === -1 || blockEnd === -1) return {};
  const block = src.slice(blockStart, blockEnd);
  const map = {};
  const entryRe = /(?:'([a-z0-9-]+)'|([a-z][a-z0-9]*))\s*:\s*\{\s*group:\s*'([a-zA-Z]+)'\s*,\s*exportName:\s*'([^']+)'\s*\}/g;
  for (const m of block.matchAll(entryRe)) {
    const id = m[1] || m[2];
    const group = m[3];
    const exportName = m[4];
    map[id] = {
      sourceFile: groupFileMap[group] || 'web/src/components/unified/index.tsx',
      exportName
    };
  }
  return map;
}

/**
 * Parses `LEGACY_STYLE_MAP` from web/src/data/styles.ts source text.
 */
function parseLegacyStyleMap(stylesTsPath) {
  const src = fs.readFileSync(stylesTsPath, 'utf8');
  const start = src.indexOf('const LEGACY_STYLE_MAP');
  const end = src.indexOf('export function resolveLegacyStyle');
  if (start === -1 || end === -1) return {};
  const slice = src.slice(start, end);
  const aliases = {};
  const re = /'([a-z0-9-]+)'\s*:\s*\{\s*styleId:\s*'([^']+)'(?:\s*,\s*accentId:\s*'([^']+)')?\s*\}/g;
  for (const m of slice.matchAll(re)) {
    aliases[m[1]] = m[3] ? { styleId: m[2], accentId: m[3] } : { styleId: m[2] };
  }
  return aliases;
}

/**
 * Parses `UI设计规范/00-全局规则.md` rule rows for cross-verification.
 */
function parseMarkdownGlobalRules(mdText) {
  const map = new Map();
  let currentSection = '';
  for (const line of mdText.split('\n')) {
    const hm = line.match(/^## \d+\.\s*([^（]+)/);
    if (hm) {
      currentSection = hm[1].trim();
      continue;
    }
    const rm = line.match(/^\|\s*`(R\d{3})`\s*\|\s*(必须|推荐)\s*\|\s*\*\*(.+?)\*\*\s*\|\s*(.+?)\s*\|\s*(.+?)\s*\|/);
    if (rm) {
      map.set(rm[1], {
        id: rm[1],
        section: currentSection,
        severity: rm[2] === '必须' ? 'must' : 'recommended',
        title: rm[3].trim(),
        standard: rm[4].trim(),
        antiExample: rm[5].trim()
      });
    }
  }
  return map;
}

export async function loadUpstreamData(repoRoot) {
  ensureTsLoaderHooks();
  const dataUrl = (rel) => pathToFileURL(path.join(repoRoot, rel)).href;

  const [stylesMod, globalRulesMod, rulesMod, componentsMod, templatesMod] = await Promise.all([
    import(dataUrl('web/src/data/styles.ts')),
    import(dataUrl('web/src/data/globalRules.ts')),
    import(dataUrl('web/src/data/rules.ts')),
    import(dataUrl('web/src/data/componentsCatalog.ts')),
    import(dataUrl('web/src/data/templates.ts'))
  ]);

  const mdPath = path.join(repoRoot, 'UI设计规范/00-全局规则.md');
  const markdownRulesText = fs.readFileSync(mdPath, 'utf8');

  return {
    styles: stylesMod.STYLE_THEMES,
    legacyStyleAliases: parseLegacyStyleMap(path.join(repoRoot, 'web/src/data/styles.ts')),
    globalRules: globalRulesMod.BUILTIN_GLOBAL_RULES,
    ruleModules: rulesMod.RULE_MODULES,
    componentsCatalog: componentsMod.COMPONENTS_CATALOG,
    templates: templatesMod.PAGE_TEMPLATES,
    markdownRulesText,
    markdownRulesMap: parseMarkdownGlobalRules(markdownRulesText),
    unifiedDemoMap: parseUnifiedDemoMap(path.join(repoRoot, 'web/src/components/unified/index.tsx'))
  };
}
