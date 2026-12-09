import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { loadUpstreamData } from './ts-loader.mjs';
import {
  buildCssVarsExport,
  buildTailwindV4Export,
  buildW3cTokensJson,
  compileStyleCss,
  validateStyleCss
} from './css-compiler.mjs';
import { REACT_COMPONENT_SNIPPETS } from './snippets.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
export const PACKAGE_ROOT = path.resolve(__dirname, '..');
export const REPO_ROOT = path.resolve(PACKAGE_ROOT, '../..');
export const DEFAULT_DIST_DIR = path.join(PACKAGE_ROOT, 'dist');

function sha256File(filePath) {
  const hash = crypto.createHash('sha256');
  hash.update(fs.readFileSync(filePath));
  return hash.digest('hex');
}

function sha256Dir(dirPath) {
  const hash = crypto.createHash('sha256');
  const walk = (cur) => {
    for (const entry of fs.readdirSync(cur, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
      if (entry.name.startsWith('.')) continue;
      const full = path.join(cur, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (entry.isFile()) {
        hash.update(path.relative(dirPath, full));
        hash.update(fs.readFileSync(full));
      }
    }
  };
  walk(dirPath);
  return hash.digest('hex');
}

function writeOut(distDir, relPath, content) {
  const abs = path.join(distDir, relPath);
  fs.mkdirSync(path.dirname(abs), { recursive: true });
  fs.writeFileSync(abs, content, 'utf8');
}

function writeJsonOut(distDir, relPath, data) {
  writeOut(distDir, relPath, `${JSON.stringify(data, null, 2)}\n`);
}

function toAccentPresetRecord(accent, isDefault) {
  const rec = {
    id: accent.id,
    name: accent.name,
    isDefault,
    brand: accent.brand,
    brandD: accent.brandD,
    brand2: accent.brand2,
    brandBg: accent.brandBg,
    brandLine: accent.brandLine,
    brandRing: accent.brandRing
  };
  if (accent.btnBg) rec.btnBg = accent.btnBg;
  if (accent.btnBgH) rec.btnBgH = accent.btnBgH;
  if (accent.btnLine) rec.btnLine = accent.btnLine;
  if (accent.btnSh) rec.btnSh = accent.btnSh;
  return rec;
}

function buildLlmsTxt({ manifest, stylesMeta, templatesList }) {
  const lines = [
    '# SpecCraft Registry Index (`llms.txt`)',
    '',
    `> SSOT Registry v${manifest.registryVersion} (Schema ${manifest.schemaVersion}) · Generated ${manifest.generatedAt}`,
    `> Counts: ${manifest.counts.styles} styles, ${manifest.counts.rules} global rules, ${manifest.counts.components} components, ${manifest.counts.templates} page templates.`,
    '',
    '## Core Entry Paths (relative to `packages/registry/dist/`)',
    '- Manifest: `manifest.json`',
    '- Styles: `styles/<styleId>/meta.json`, `styles/<styleId>/tokens.css`, `styles/<styleId>/components.css`',
    '- Token Exports: `exports/<styleId>/css-vars.css`, `exports/<styleId>/tailwind-v4.css`, `exports/<styleId>/tokens.json`',
    '- Global Rules: `rules/<R001-R106>.json`',
    '- Components: `components/<componentId>.json` (core React/Tailwind snippets under `components/snippets/<componentId>.react.tsx`)',
    '- Page Templates: `templates/<templateId>.json`',
    '',
    '## CLI Commands (`@speccraft/cli` / `speccraft`)',
    '- `speccraft init` — Scaffold a Track A (HTML) or Track B (React/Tailwind) project',
    '- `speccraft build` / `speccraft build --clean` — Bundle single-file HTML (with or without DevBar)',
    '- `speccraft audit` — Run static + headless browser verification',
    '- `speccraft export` — Export Tailwind v4 / CSS Variables / W3C Design Tokens',
    '- `speccraft theme` — Switch style or accent preset',
    '',
    `## ${manifest.counts.styles} Style Themes`,
    ...stylesMeta.map(
      (s) =>
        `- \`${s.id}\` (${s.name}) [${s.sourceType}, ${s.isDark ? 'dark' : 'light'}] — accents: ${s.accents.map((a) => a.id).join(', ')} — \`styles/${s.id}/tokens.css\``
    ),
    '',
    '## 6 Page Templates',
    ...templatesList.map(
      (t) => `- \`${t.code} ${t.id}\` (${t.title}) — \`templates/${t.id}.json\``
    ),
    ''
  ];
  return lines.join('\n');
}

export async function buildRegistry({
  repoRoot = REPO_ROOT,
  distDir = DEFAULT_DIST_DIR,
  quiet = false
} = {}) {
  const pkgJson = JSON.parse(fs.readFileSync(path.join(PACKAGE_ROOT, 'package.json'), 'utf8'));
  const catalog = JSON.parse(
    fs.readFileSync(path.join(repoRoot, 'contracts/catalog-alignment.json'), 'utf8')
  );
  const upstream = await loadUpstreamData(repoRoot);

  // Clean dist/ so builds are deterministic and leave no stale shards
  fs.rmSync(distDir, { recursive: true, force: true });
  fs.mkdirSync(distDir, { recursive: true });

  const upstreamStylesDir = path.join(repoRoot, 'UI设计规范/styles');
  const generatedAt = new Date().toISOString();

  const sourceHashes = {
    catalogAlignment: sha256File(path.join(repoRoot, 'contracts/catalog-alignment.json')),
    globalRulesMd: sha256File(path.join(repoRoot, 'UI设计规范/00-全局规则.md')),
    stylesTs: sha256File(path.join(repoRoot, 'web/src/data/styles.ts')),
    globalRulesTs: sha256File(path.join(repoRoot, 'web/src/data/globalRules.ts')),
    rulesTs: sha256File(path.join(repoRoot, 'web/src/data/rules.ts')),
    componentsCatalogTs: sha256File(path.join(repoRoot, 'web/src/data/componentsCatalog.ts')),
    templatesTs: sha256File(path.join(repoRoot, 'web/src/data/templates.ts')),
    upstreamStylesDir: sha256Dir(upstreamStylesDir)
  };

  // Validate upstream parity with catalog-alignment.json
  if (upstream.styles.length !== catalog.styles.length) {
    throw new Error(`Expected ${catalog.styles.length} styles, found ${upstream.styles.length}`);
  }
  if (upstream.globalRules.length !== catalog.rules.length) {
    throw new Error(`Expected ${catalog.rules.length} global rules, found ${upstream.globalRules.length}`);
  }
  if (upstream.componentsCatalog.length !== catalog.components.length) {
    throw new Error(`Expected ${catalog.components.length} components, found ${upstream.componentsCatalog.length}`);
  }
  if (upstream.templates.length !== catalog.templates.length) {
    throw new Error(`Expected ${catalog.templates.length} templates, found ${upstream.templates.length}`);
  }

  // 1. Compile 15 styles (Track A CSS + meta.json + accents + Track B exports)
  const styleById = new Map(upstream.styles.map((s) => [s.id, s]));
  const manifestStyles = [];
  const stylesMeta = [];
  const tokenExportsByStyle = {};

  for (const catStyle of catalog.styles) {
    const style = styleById.get(catStyle.id);
    if (!style) throw new Error(`Style "${catStyle.id}" missing in web/src/data/styles.ts`);

    const { tokensCss, componentsCss, varsMap, accentsCssMap } = compileStyleCss(
      style,
      catStyle,
      upstreamStylesDir
    );
    const cssCheck = validateStyleCss(style.id, tokensCss, componentsCss);
    if (!quiet) {
      console.log(
        `[OK] ${style.id} (${catStyle.sourceType}): ${cssCheck.usedCount} vars used, ${cssCheck.definedCount} defined`
      );
    }

    const paths = {
      metaJson: `styles/${style.id}/meta.json`,
      tokensCss: `styles/${style.id}/tokens.css`,
      componentsCss: `styles/${style.id}/components.css`,
      tailwindV4Css: `exports/${style.id}/tailwind-v4.css`,
      tokensJson: `exports/${style.id}/tokens.json`,
      cssVarsCss: `exports/${style.id}/css-vars.css`
    };

    const accents = style.accentPresets.map((a, idx) => toAccentPresetRecord(a, idx === 0));
    const accentOverrideFiles = {};
    for (const [accentId, overrideCss] of accentsCssMap.entries()) {
      const accentRel = `styles/${style.id}/accents/${accentId}.css`;
      writeOut(distDir, accentRel, overrideCss);
      accentOverrideFiles[accentId] = accentRel;
    }

    const metaShard = {
      schemaVersion: '1.0.0',
      id: style.id,
      name: style.name,
      badge: style.badge,
      sourceType: catStyle.sourceType,
      baseFolder: catStyle.baseFolder,
      componentsCssKey: style.componentsCssKey,
      ...(style.stagingSystemId ? { stagingSystemId: style.stagingSystemId } : {}),
      isDark: Boolean(style.isDark),
      hasWireframeExtras: Boolean(style.hasWireframeExtras),
      tagline: style.tagline,
      defaultAccentId: accents[0].id,
      accents,
      accentOverrideFiles,
      previewPalette: style.previewPalette,
      nativeSignature: style.nativeSignature,
      fonts: style.fonts,
      spacingSpec: style.spacingSpec,
      personality: style.personality,
      suitableFor: style.suitableFor,
      notSuitableFor: style.notSuitableFor,
      forbidden: style.forbidden,
      coreTokens: style.coreTokens,
      swatches: style.swatches,
      initPrompt: style.initPrompt,
      paths
    };

    writeJsonOut(distDir, paths.metaJson, metaShard);
    writeOut(distDir, paths.tokensCss, tokensCss);
    writeOut(distDir, paths.componentsCss, componentsCss);
    writeOut(distDir, paths.cssVarsCss, buildCssVarsExport(style, varsMap, accentsCssMap));
    writeOut(distDir, paths.tailwindV4Css, buildTailwindV4Export(style, varsMap));
    writeOut(distDir, paths.tokensJson, buildW3cTokensJson(style, varsMap));

    const manifestStyleEntry = {
      id: style.id,
      name: style.name,
      sourceType: catStyle.sourceType,
      baseFolder: catStyle.baseFolder,
      componentsCssKey: style.componentsCssKey,
      ...(style.stagingSystemId ? { stagingSystemId: style.stagingSystemId } : {}),
      isDark: Boolean(style.isDark),
      tagline: style.tagline,
      defaultAccentId: accents[0].id,
      accents,
      paths
    };
    manifestStyles.push(manifestStyleEntry);
    stylesMeta.push(metaShard);

    tokenExportsByStyle[style.id] = {
      tokensCss: paths.tokensCss,
      componentsCss: paths.componentsCss,
      tailwindV4Css: paths.tailwindV4Css,
      tokensJson: paths.tokensJson,
      cssVarsCss: paths.cssVarsCss
    };
  }

  // 2. Compile 106 global rule shards
  const globalRuleBySlug = new Map(upstream.globalRules.map((r) => [r.id, r]));
  const manifestRules = [];

  for (const catRule of catalog.rules) {
    const gr = globalRuleBySlug.get(catRule.slugId);
    if (!gr) throw new Error(`Global rule slug "${catRule.slugId}" missing in globalRules.ts`);
    const mdRule = upstream.markdownRulesMap.get(catRule.id);
    if (!mdRule) throw new Error(`Rule "${catRule.id}" missing in UI设计规范/00-全局规则.md`);
    if (mdRule.title !== catRule.title || mdRule.severity !== catRule.severity) {
      throw new Error(`Rule "${catRule.id}" parity mismatch between markdown and catalog`);
    }

    const shardPath = `rules/${catRule.id}.json`;
    const ruleDoc = {
      schemaVersion: '1.0.0',
      id: catRule.id,
      slugId: catRule.slugId,
      severity: catRule.severity,
      category: catRule.category,
      markdownSection: mdRule.section,
      title: catRule.title,
      automation: catRule.automation,
      defaultEnabled: Boolean(gr.defaultEnabled),
      rule: gr.rule,
      dontSummary: gr.dontSummary,
      doSummary: gr.doSummary,
      fixPrompt: gr.fixPrompt,
      antiExample: mdRule.antiExample,
      ...(gr.visualId ? { visualId: gr.visualId } : {})
    };
    writeJsonOut(distDir, shardPath, ruleDoc);

    manifestRules.push({
      id: catRule.id,
      slugId: catRule.slugId,
      severity: catRule.severity,
      category: catRule.category,
      title: catRule.title,
      automation: catRule.automation,
      defaultEnabled: Boolean(gr.defaultEnabled),
      shardPath
    });
  }

  // 3. Compile 95 component shards + core React/Tailwind snippets
  const ruleModuleById = new Map(upstream.ruleModules.map((m) => [m.id, m]));
  const compById = new Map(upstream.componentsCatalog.map((c) => [c.id, c]));
  const manifestComponents = [];

  for (const catComp of catalog.components) {
    const comp = compById.get(catComp.id);
    if (!comp) throw new Error(`Component "${catComp.id}" missing in componentsCatalog.ts`);

    const linkedModule =
      ruleModuleById.get(comp.ruleId) ||
      (comp.legacySpecId ? ruleModuleById.get(comp.legacySpecId) : undefined);

    const rulesList = linkedModule?.rules?.length
      ? linkedModule.rules
      : comp.specRules?.length
        ? comp.specRules
        : [comp.subtitle];

    const verifyChecks = linkedModule?.verifyChecks?.length
      ? linkedModule.verifyChecks
      : comp.verifyChecks?.length
        ? comp.verifyChecks
        : [];

    const createPrompt =
      linkedModule?.createPrompt ||
      `构建「${comp.title}」组件时请严格遵守：\n${rulesList.map((r, i) => `${i + 1}. ${r}`).join('\n')}`;

    const refactorPrompt =
      linkedModule?.refactorPrompt ||
      `请按「${comp.title}」规范重构现有实现：\n${rulesList.map((r, i) => `${i + 1}. ${r}`).join('\n')}${
        comp.dontText ? `\n禁止出现：${comp.dontText}` : ''
      }`;

    const shardPath = `components/${comp.id}.json`;
    let reactSnippetPath;
    if (Object.prototype.hasOwnProperty.call(REACT_COMPONENT_SNIPPETS, comp.id)) {
      reactSnippetPath = `components/snippets/${comp.id}.react.tsx`;
      writeOut(distDir, reactSnippetPath, REACT_COMPONENT_SNIPPETS[comp.id]);
    }

    const componentDoc = {
      schemaVersion: '1.0.0',
      id: comp.id,
      code: comp.code,
      title: comp.title,
      subtitle: comp.subtitle,
      category: comp.category,
      ruleId: comp.ruleId,
      ...(comp.legacySpecId ? { legacySpecId: comp.legacySpecId } : {}),
      highlights: comp.highlights,
      rules: rulesList,
      ...(comp.dontText ? { dontText: comp.dontText } : {}),
      createPrompt,
      refactorPrompt,
      verifyChecks,
      ...(upstream.unifiedDemoMap[comp.id] ? { reactReference: upstream.unifiedDemoMap[comp.id] } : {}),
      ...(reactSnippetPath ? { reactSnippetPath } : {})
    };
    writeJsonOut(distDir, shardPath, componentDoc);

    const manifestComp = {
      id: comp.id,
      code: comp.code,
      title: comp.title,
      ruleId: comp.ruleId,
      category: comp.category,
      shardPath
    };
    if (reactSnippetPath) manifestComp.reactSnippetPath = reactSnippetPath;
    manifestComponents.push(manifestComp);
  }

  // 4. Compile 6 page template shards
  const tplById = new Map(upstream.templates.map((t) => [t.id, t]));
  const manifestTemplates = [];
  const templatesMetaList = [];

  for (const catTpl of catalog.templates) {
    const tpl = tplById.get(catTpl.id);
    if (!tpl) throw new Error(`Template "${catTpl.id}" missing in templates.ts`);

    const shardPath = `templates/${tpl.id}.json`;
    const tplDoc = {
      schemaVersion: '1.0.0',
      id: tpl.id,
      code: tpl.code,
      title: tpl.title,
      englishTitle: tpl.englishTitle,
      category: tpl.category,
      summary: tpl.summary,
      scenario: tpl.scenario,
      highlights: tpl.highlights,
      modules: tpl.modules,
      layoutSpec: tpl.layoutSpec,
      interactionSpec: tpl.interactionSpec,
      guardrails: tpl.guardrails,
      verifyChecks: tpl.verifyChecks
    };
    writeJsonOut(distDir, shardPath, tplDoc);
    templatesMetaList.push(tplDoc);

    manifestTemplates.push({
      id: tpl.id,
      code: tpl.code,
      title: tpl.title,
      englishTitle: tpl.englishTitle,
      category: tpl.category,
      shardPath
    });
  }

  // 5. Write dist/manifest.json (strictly aligned with contracts/registry.schema.json)
  const manifest = {
    schemaVersion: '1.0.0',
    registryVersion: pkgJson.version,
    generatedAt,
    sourceHashes,
    counts: {
      styles: manifestStyles.length,
      rules: manifestRules.length,
      components: manifestComponents.length,
      templates: manifestTemplates.length
    },
    legacyStyleAliases: upstream.legacyStyleAliases,
    styles: manifestStyles,
    rules: manifestRules,
    components: manifestComponents,
    templates: manifestTemplates,
    tokenExports: {
      formats: [
        'html-tokens-css',
        'html-components-css',
        'tailwind-v4-css',
        'w3c-tokens-json',
        'css-vars-css'
      ],
      byStyle: tokenExportsByStyle
    }
  };
  writeJsonOut(distDir, 'manifest.json', manifest);

  // 6. Write dist/llms.txt
  writeOut(
    distDir,
    'llms.txt',
    buildLlmsTxt({ manifest, stylesMeta, templatesList: templatesMetaList })
  );

  if (!quiet) {
    console.log(
      `\nBuilt @speccraft/registry v${manifest.registryVersion} -> ${path.relative(repoRoot, distDir)}/ (${manifest.counts.styles} styles, ${manifest.counts.rules} rules, ${manifest.counts.components} components, ${manifest.counts.templates} templates)`
    );
  }

  return manifest;
}

const isDirectRun =
  process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (isDirectRun) {
  buildRegistry().catch((err) => {
    console.error('[speccraft/registry build failed]', err);
    process.exit(1);
  });
}
