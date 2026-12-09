import fs from 'node:fs';
import path from 'node:path';

/**
 * Maps `componentsCssKey` (from web/src/utils/styleCssLoader.ts)
 * to its canonical upstream folder under `UI设计规范/styles/`.
 */
export const COMPONENTS_CSS_KEY_TO_FOLDER = {
  'crafted-studio': '精雕素白-晴蓝',
  'minimal-bw': '极简黑白',
  'wireframe-gray': '低保真线框-灰阶'
};

/**
 * Inherited from `UI设计规范/styles/_工具/sync_components.py`:
 * runtime/inline local custom properties passed directly by templates/components.
 */
export const LOCAL_CSS_VARS = new Set(['--c', '--p', '--tb', '--tc', '--cols']);

/**
 * Inherited from `sync_components.py`:
 * hardcoded teal master values forbidden in non-teal styles.
 */
export const FORBIDDEN_TEAL_VALUES = [
  '#0E9F8E',
  '#17AE9C',
  '#14A594',
  '#0C8E7F',
  '#BFE8E1',
  '#D6F0EC',
  '#22D3B6',
  '14,159,142',
  '#0A7A6D'
];

export const OVERRIDE_MARK =
  '/* ================= 风格专属覆盖（本标记以下由各风格自行维护，sync_components.py 会原样保留） ================= */';

const DERIVED_STYLE_OVERRIDES = {};

/**
 * Parses `:root { ... }` custom properties from a CSS string, stripping comments.
 */
export function parseRootVars(cssText) {
  const withoutComments = cssText.replace(/\/\*[\s\S]*?\*\//g, '');
  const rootMatch = withoutComments.match(/:root[^{]*\{([\s\S]*?)\}/);
  const vars = new Map();
  let colorScheme = null;
  if (!rootMatch) return { vars, colorScheme };

  const body = rootMatch[1];
  const schemeMatch = body.match(/color-scheme\s*:\s*([^;}\n]+)/i);
  if (schemeMatch) colorScheme = schemeMatch[1].trim();

  for (const part of body.split(';')) {
    const trimmed = part.trim();
    if (!trimmed) continue;
    const match = trimmed.match(/^(--[\w-]+)\s*:\s*([\s\S]+)$/);
    if (match) {
      vars.set(match[1], match[2].trim().replace(/\s+/g, ' '));
    }
  }
  return { vars, colorScheme };
}

function serializeRootVars(varsMap, colorScheme, headerComment) {
  const lines = [];
  if (headerComment) lines.push(headerComment.trimEnd());
  lines.push(':root {');
  if (colorScheme) {
    lines.push(`  color-scheme: ${colorScheme};`);
  }
  for (const [k, v] of varsMap.entries()) {
    lines.push(`  ${k}: ${v};`);
  }
  lines.push('}');
  return `${lines.join('\n')}\n`;
}

/**
 * Generates CSS override block for a non-default accent preset.
 */
export function buildAccentOverrideCss(styleId, accent) {
  const declarations = [
    ['--brand', accent.brand],
    ['--brand-d', accent.brandD],
    ['--brand-2', accent.brand2],
    ['--brand-bg', accent.brandBg],
    ['--brand-line', accent.brandLine],
    ['--brand-ring', accent.brandRing],
    ['--brand-sel', accent.brandBg],
    ['--brand-on-dark', accent.brand2],
    ['--btn-primary-bg', accent.btnBg ?? accent.brand],
    ['--btn-primary-bg-h', accent.btnBgH ?? accent.brandD],
    ['--btn-primary-line', accent.btnLine ?? accent.brand],
    ['--btn-primary-sh', accent.btnSh ?? accent.brandRing]
  ];
  const body = declarations.map(([k, v]) => `  ${k}: ${v};`).join('\n');
  return `/* SpecCraft Accent Override: ${styleId} / ${accent.id} (${accent.name}) */\n:root,\n[data-sc-style="${styleId}"][data-sc-accent="${accent.id}"] {\n${body}\n}\n`;
}

/**
 * Compiles `tokens.css`, `components.css`, and per-accent override CSS for one style.
 */
export function compileStyleCss(style, catalogEntry, upstreamStylesDir) {
  const cssSourceFolder = COMPONENTS_CSS_KEY_TO_FOLDER[style.componentsCssKey];
  if (!cssSourceFolder) {
    throw new Error(`Unknown componentsCssKey "${style.componentsCssKey}" for style "${style.id}"`);
  }

  let tokensCss = '';
  let componentsCss = '';

  if (catalogEntry.sourceType === 'dedicated-folder') {
    const folderPath = path.join(upstreamStylesDir, catalogEntry.baseFolder);
    tokensCss = fs.readFileSync(path.join(folderPath, 'tokens.css'), 'utf8');
    componentsCss = fs.readFileSync(path.join(folderPath, 'components.css'), 'utf8');
  } else {
    // Derived preset: merge CSS source folder's base tokens + baseFolder's tokens + style.tokensCss overrides
    const cssFolderTokens = fs.readFileSync(
      path.join(upstreamStylesDir, cssSourceFolder, 'tokens.css'),
      'utf8'
    );
    const baseFolderTokens = fs.readFileSync(
      path.join(upstreamStylesDir, catalogEntry.baseFolder, 'tokens.css'),
      'utf8'
    );

    const parsedCssFolder = parseRootVars(cssFolderTokens);
    const parsedBaseFolder = parseRootVars(baseFolderTokens);
    const parsedCustom = parseRootVars(style.tokensCss);

    const mergedVars = new Map();
    for (const [k, v] of parsedCssFolder.vars) mergedVars.set(k, v);
    for (const [k, v] of parsedBaseFolder.vars) {
      if (!mergedVars.has(k)) mergedVars.set(k, v);
    }
    for (const [k, v] of parsedCustom.vars) mergedVars.set(k, v);

    // Non-Beautiful-UI derived presets should not inherit diagonal background stripes
    if (style.componentsCssKey === 'crafted-studio') {
      mergedVars.set('--stripe', 'transparent');
    }

    const colorScheme = parsedCustom.colorScheme || (style.isDark ? 'dark' : null);
    tokensCss = serializeRootVars(
      mergedVars,
      colorScheme,
      `/* ============================================================\n   风格：${style.name} (${style.id}) · 设计变量 tokens.css\n   类型：derived-preset（基于 ${cssSourceFolder} 组件基座 + ${style.badge} 定制 Token）\n   ============================================================ */`
    );

    const rawBaseComponents = fs.readFileSync(
      path.join(upstreamStylesDir, cssSourceFolder, 'components.css'),
      'utf8'
    );
    // Tokenize residual hardcoded avatar gradient in crafted-studio base
    let compiledComponents = rawBaseComponents.replace(
      /\.avatar\{background:linear-gradient\(135deg,#3BA0FF,#0285FF\)\}/g,
      '.avatar{background:linear-gradient(135deg,var(--brand-2),var(--brand))}'
    );

    const overrideBlock = DERIVED_STYLE_OVERRIDES[style.id];
    if (overrideBlock) {
      if (compiledComponents.includes(OVERRIDE_MARK)) {
        const [sharedPart, tailPart] = compiledComponents.split(OVERRIDE_MARK);
        const strippedTail = tailPart
          .replace(/body\{background:repeating-linear-gradient\([^;]+?\);/g, 'body{background:var(--bg);')
          .trim();
        compiledComponents = `${sharedPart.trimEnd()}\n\n${OVERRIDE_MARK}\n${strippedTail}\n\n${overrideBlock}\n`;
      } else {
        compiledComponents = `${compiledComponents.trimEnd()}\n\n${overrideBlock}\n`;
      }
    }
    componentsCss = compiledComponents;
  }

  const { vars: varsMap } = parseRootVars(tokensCss);
  const accentsCssMap = new Map();
  for (let i = 1; i < style.accentPresets.length; i++) {
    const accent = style.accentPresets[i];
    accentsCssMap.set(accent.id, buildAccentOverrideCss(style.id, accent));
  }

  return { tokensCss, componentsCss, varsMap, accentsCssMap };
}

/**
 * Validates that every `var(--x)` referenced in `componentsCss` is defined in `tokensCss`
 * (or locally in `componentsCss` / `LOCAL_CSS_VARS`), and checks non-teal styles for
 * residual hardcoded teal master values (following `sync_components.py`).
 */
export function validateStyleCss(styleId, tokensCss, componentsCss) {
  const { vars: tokenVars } = parseRootVars(tokensCss);
  const compDefined = new Set(
    [...componentsCss.matchAll(/(--[\w-]+)\s*:/g)].map((m) => m[1])
  );
  const defined = new Set([...tokenVars.keys(), ...compDefined]);
  const used = [...new Set([...componentsCss.matchAll(/var\((--[\w-]+)/g)].map((m) => m[1]))];
  const missing = used.filter((v) => !defined.has(v) && !LOCAL_CSS_VARS.has(v)).sort();

  if (missing.length > 0) {
    throw new Error(`Style "${styleId}" has undefined CSS variables in components.css: ${missing.join(', ')}`);
  }

  const sharedPart = (componentsCss.includes(OVERRIDE_MARK)
    ? componentsCss.split(OVERRIDE_MARK)[0]
    : componentsCss
  ).toLowerCase();
  const tokensLower = tokensCss.toLowerCase();
  const residualTeal = FORBIDDEN_TEAL_VALUES.filter(
    (val) => sharedPart.includes(val.toLowerCase()) || tokensLower.includes(val.toLowerCase())
  );
  if (residualTeal.length > 0) {
    throw new Error(
      `Style "${styleId}" contains residual teal master values: ${residualTeal.join(', ')}`
    );
  }

  return { usedCount: used.length, definedCount: defined.size, missing, residualTeal };
}

function inferRadii(style) {
  const raw = style.previewPalette?.radius || '8px';
  const px = Number.parseInt(raw, 10);
  if (Number.isNaN(px) || px === 0) {
    return { sm: '0px', md: '0px', lg: '0px', pill: '9999px' };
  }
  return {
    sm: `${Math.max(2, Math.round(px * 0.6))}px`,
    md: `${px}px`,
    lg: `${Math.round(px * 1.4)}px`,
    pill: '9999px'
  };
}

/**
 * Generates Track B `exports/<styleId>/css-vars.css`.
 */
export function buildCssVarsExport(style, varsMap, accentsCssMap) {
  const radii = inferRadii(style);
  const lines = [
    `/* SpecCraft Framework-Agnostic CSS Custom Properties: ${style.name} (${style.id}) */`,
    `:root, [data-sc-style="${style.id}"] {`
  ];
  if (style.isDark) lines.push('  color-scheme: dark;');
  for (const [k, v] of varsMap.entries()) {
    lines.push(`  ${k}: ${v};`);
  }
  lines.push(`  --radius-sm: ${radii.sm};`);
  lines.push(`  --radius-md: ${radii.md};`);
  lines.push(`  --radius-lg: ${radii.lg};`);
  lines.push(`  --radius-pill: ${radii.pill};`);
  lines.push('}');

  for (const [, css] of accentsCssMap.entries()) {
    lines.push('');
    lines.push(css.trimEnd());
  }
  return `${lines.join('\n')}\n`;
}

/**
 * Generates Track B `exports/<styleId>/tailwind-v4.css` (`@theme` + `:root` semantic variables).
 */
export function buildTailwindV4Export(style, varsMap) {
  const get = (key, fallback) => varsMap.get(key) ?? fallback;
  const radii = inferRadii(style);

  const lines = [
    `/* SpecCraft Tailwind CSS v4 Theme Export: ${style.name} (${style.id}) */`,
    `@theme {`,
    `  --color-bg: ${get('--bg', style.previewPalette.bg)};`,
    `  --color-panel: ${get('--panel', style.previewPalette.panelBg)};`,
    `  --color-surface: ${get('--surface', style.previewPalette.surface)};`,
    `  --color-surface-2: ${get('--surface-2', get('--fill', style.previewPalette.surface))};`,
    `  --color-line: ${get('--line', style.previewPalette.line)};`,
    `  --color-line-2: ${get('--line-2', get('--line', style.previewPalette.line))};`,
    `  --color-line-h: ${get('--line-h', get('--line', style.previewPalette.line))};`,
    `  --color-fill: ${get('--fill', style.previewPalette.bg)};`,
    `  --color-hover: ${get('--hover', get('--fill', style.previewPalette.bg))};`,
    `  --color-ink: ${get('--ink', style.previewPalette.ink)};`,
    `  --color-ink-2: ${get('--ink-2', style.previewPalette.ink)};`,
    `  --color-ink-3: ${get('--ink-3', style.previewPalette.ink)};`,
    `  --color-brand: ${get('--brand', style.previewPalette.brand)};`,
    `  --color-brand-d: ${get('--brand-d', style.previewPalette.brand)};`,
    `  --color-brand-2: ${get('--brand-2', style.previewPalette.brand)};`,
    `  --color-brand-bg: ${get('--brand-bg', style.previewPalette.bg)};`,
    `  --color-brand-line: ${get('--brand-line', style.previewPalette.line)};`,
    `  --color-fatal: ${get('--fatal', '#7C3AED')};`,
    `  --color-error: ${get('--error', '#DC2626')};`,
    `  --color-error-bg: ${get('--error-bg', '#FEE2E2')};`,
    `  --color-warn: ${get('--warn', '#D97706')};`,
    `  --color-warn-bg: ${get('--warn-bg', '#FEF3C7')};`,
    `  --color-info: ${get('--info', '#0284C7')};`,
    `  --color-info-bg: ${get('--info-bg', '#E0F2FE')};`,
    `  --color-ok: ${get('--ok', '#16A34A')};`,
    `  --color-ok-bg: ${get('--ok-bg', '#DCFCE7')};`,
    `  --font-sans: ${get('--sans', '"Inter","PingFang SC",sans-serif')};`,
    `  --font-mono: ${get('--mono', '"JetBrains Mono",ui-monospace,monospace')};`,
    `  --radius-sm: ${radii.sm};`,
    `  --radius-md: ${radii.md};`,
    `  --radius-lg: ${radii.lg};`,
    `  --radius-pill: ${radii.pill};`,
    `  --shadow-sm: ${get('--sh-sm', '0 1px 2px rgba(0,0,0,.05)')};`,
    `  --shadow-card: ${get('--sh-card', '0 1px 3px rgba(0,0,0,.06)')};`,
    `  --shadow-lg: ${get('--shadow-lg', '0 12px 32px rgba(0,0,0,.14)')};`,
    `}`,
    '',
    `:root {`
  ];
  if (style.isDark) lines.push('  color-scheme: dark;');
  for (const [k, v] of varsMap.entries()) {
    lines.push(`  ${k}: ${v};`);
  }
  lines.push('}');
  return `${lines.join('\n')}\n`;
}

/**
 * Generates Track B `exports/<styleId>/tokens.json` in W3C Design Tokens format (`$value`, `$type`, `$description`).
 */
export function buildW3cTokensJson(style, varsMap) {
  const get = (key, fallback) => varsMap.get(key) ?? fallback;
  const radii = inferRadii(style);

  const colorToken = (key, fallback, desc) => ({
    $type: 'color',
    $value: get(key, fallback),
    $description: desc
  });

  const payload = {
    $schema: 'https://tr.designtokens.org/format/',
    $description: `SpecCraft W3C Design Tokens for ${style.name} (${style.id})`,
    color: {
      brand: {
        primary: colorToken('--brand', style.previewPalette.brand, 'Primary brand accent'),
        deep: colorToken('--brand-d', style.previewPalette.brand, 'Hover / active emphasis text'),
        secondary: colorToken('--brand-2', style.previewPalette.brand, 'Secondary brand highlight'),
        surface: colorToken('--brand-bg', style.previewPalette.bg, 'Brand subtle tinted background'),
        border: colorToken('--brand-line', style.previewPalette.line, 'Brand subtle border'),
        ring: colorToken('--brand-ring', style.previewPalette.brand, 'Focus ring color')
      },
      surface: {
        canvas: colorToken('--bg', style.previewPalette.bg, 'Outer page background'),
        panel: colorToken('--panel', style.previewPalette.panelBg, 'Primary workspace panel'),
        card: colorToken('--surface', style.previewPalette.surface, 'Card / popover / modal surface'),
        inset: colorToken('--surface-2', get('--fill', style.previewPalette.surface), 'Inset input / secondary surface'),
        fill: colorToken('--fill', style.previewPalette.bg, 'Neutral control fill'),
        hover: colorToken('--hover', style.previewPalette.bg, 'Interactive row / item hover')
      },
      border: {
        default: colorToken('--line', style.previewPalette.line, 'Primary divider and card border'),
        subtle: colorToken('--line-2', style.previewPalette.line, 'Subtle inner table / list divider'),
        strong: colorToken('--line-h', style.previewPalette.line, 'Hover / strong control border')
      },
      text: {
        primary: colorToken('--ink', style.previewPalette.ink, 'Primary headings and body text'),
        secondary: colorToken('--ink-2', style.previewPalette.ink, 'Secondary labels and descriptions'),
        muted: colorToken('--ink-3', style.previewPalette.ink, 'Placeholders, headers, and timestamps')
      },
      status: {
        fatal: colorToken('--fatal', '#7C3AED', 'Fatal severity color'),
        error: colorToken('--error', '#DC2626', 'Error / destructive color'),
        errorBg: colorToken('--error-bg', '#FEE2E2', 'Error subtle background'),
        warn: colorToken('--warn', '#D97706', 'Warning color'),
        warnBg: colorToken('--warn-bg', '#FEF3C7', 'Warning subtle background'),
        info: colorToken('--info', '#0284C7', 'Informational status color'),
        infoBg: colorToken('--info-bg', '#E0F2FE', 'Info subtle background'),
        ok: colorToken('--ok', '#16A34A', 'Success / healthy color'),
        okBg: colorToken('--ok-bg', '#DCFCE7', 'Success subtle background')
      }
    },
    fontFamily: {
      sans: {
        $type: 'fontFamily',
        $value: get('--sans', '"Inter","PingFang SC",sans-serif'),
        $description: 'UI sans-serif font stack'
      },
      mono: {
        $type: 'fontFamily',
        $value: get('--mono', '"JetBrains Mono",ui-monospace,monospace'),
        $description: 'Monospace / tabular-nums font stack'
      }
    },
    borderRadius: {
      sm: { $type: 'dimension', $value: radii.sm, $description: 'Small control radius' },
      md: { $type: 'dimension', $value: radii.md, $description: 'Default card/button radius' },
      lg: { $type: 'dimension', $value: radii.lg, $description: 'Container/modal radius' },
      pill: { $type: 'dimension', $value: radii.pill, $description: 'Full pill radius' }
    },
    shadow: {
      sm: { $type: 'shadow', $value: get('--sh-sm', '0 1px 2px rgba(0,0,0,.05)'), $description: 'Subtle control elevation' },
      card: { $type: 'shadow', $value: get('--sh-card', '0 1px 3px rgba(0,0,0,.06)'), $description: 'Default card elevation' },
      lg: { $type: 'shadow', $value: get('--shadow-lg', '0 12px 32px rgba(0,0,0,.14)'), $description: 'Overlay / drawer elevation' }
    },
    $extensions: {
      speccraft: {
        styleId: style.id,
        name: style.name,
        isDark: Boolean(style.isDark),
        defaultAccentId: style.accentPresets[0]?.id,
        accentIds: style.accentPresets.map((a) => a.id)
      }
    }
  };

  return `${JSON.stringify(payload, null, 2)}\n`;
}
