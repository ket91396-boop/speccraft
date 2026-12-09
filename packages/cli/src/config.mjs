import fs from 'node:fs/promises';
import path from 'node:path';

export const CONFIG_FILE_NAME = 'speccraft.config.json';
export const TEAM_RULES_REL_PATH = '.speccraft/team-rules.md';
export const TOKEN_KEY_RE = /^--[a-z0-9-]+$/;

export class CliUsageError extends Error {
  constructor(message) {
    super(message);
    this.name = 'CliUsageError';
    this.exitCode = 2;
  }
}

export async function fileExists(targetPath) {
  try {
    await fs.access(targetPath);
    return true;
  } catch {
    return false;
  }
}

export async function readJsonFile(targetPath) {
  const raw = await fs.readFile(targetPath, 'utf8');
  return JSON.parse(raw);
}

export async function writeTextFile(targetPath, content) {
  await fs.mkdir(path.dirname(targetPath), { recursive: true });
  await fs.writeFile(targetPath, content, 'utf8');
}

export async function findConfigPath(startDir = process.cwd()) {
  let current = path.resolve(startDir);
  while (true) {
    const candidate = path.join(current, CONFIG_FILE_NAME);
    if (await fileExists(candidate)) {
      return candidate;
    }
    const parent = path.dirname(current);
    if (parent === current) {
      return null;
    }
    current = parent;
  }
}

export async function loadProjectConfig(cwd = process.cwd()) {
  const configPath = await findConfigPath(cwd);
  if (!configPath) {
    throw new CliUsageError(
      `Could not find ${CONFIG_FILE_NAME} in ${path.resolve(cwd)} or parent directories. Run "speccraft init" first.`
    );
  }
  const config = await readJsonFile(configPath);
  return {
    configPath,
    projectDir: path.dirname(configPath),
    config
  };
}

export async function saveProjectConfig(configPath, config) {
  await writeTextFile(configPath, `${JSON.stringify(config, null, 2)}\n`);
}

export function resolveConfiguredPath(projectDir, relOrAbsPath) {
  return path.isAbsolute(relOrAbsPath)
    ? relOrAbsPath
    : path.resolve(projectDir, relOrAbsPath);
}

export async function resolveProjectStyle(registry, styleInput, accentInput) {
  let resolved = null;
  try {
    resolved = await registry.resolveStyleId(styleInput);
  } catch {
    resolved = null;
  }
  const meta = resolved ? await registry.getStyle(resolved.styleId) : null;
  if (!meta) {
    const allStyles = await registry.listStyles();
    const validIds = allStyles.map((item) => item.id).join(', ');
    throw new CliUsageError(`Unknown style "${styleInput}". Valid styles: ${validIds}`);
  }
  const effectiveAccent = accentInput ?? resolved.accentId ?? meta?.defaultAccentId;
  if (effectiveAccent && meta?.accents?.length) {
    const validAccents = new Set(meta.accents.map((item) => item.id));
    if (!validAccents.has(effectiveAccent)) {
      throw new CliUsageError(
        `Unknown accent "${effectiveAccent}" for style "${meta.id}". Valid accents: ${[...validAccents].join(', ')}`
      );
    }
  }
  return {
    styleId: resolved.styleId,
    accentId: effectiveAccent || undefined,
    meta,
    aliasMatched: resolved.styleId !== styleInput ? styleInput : null
  };
}

export function buildTokensOverrideCss(tokensOverride) {
  if (!tokensOverride || typeof tokensOverride !== 'object') {
    return '';
  }
  const entries = Object.entries(tokensOverride).filter(
    ([key, value]) => TOKEN_KEY_RE.test(key) && typeof value === 'string' && value.trim().length > 0
  );
  if (entries.length === 0) {
    return '';
  }
  const lines = entries.map(([key, value]) => `  ${key}: ${value};`);
  return [
    '/* speccraft:tokensOverride:start */',
    ':root {',
    ...lines,
    '}',
    '/* speccraft:tokensOverride:end */'
  ].join('\n');
}

export function applyTokensOverrideToCss(tokensCss, tokensOverride) {
  const base = String(tokensCss || '')
    .replace(/\/\*\s*speccraft:tokensOverride:start\s*\*\/[\s\S]*?\/\*\s*speccraft:tokensOverride:end\s*\*\/\s*/g, '')
    .trimEnd();
  const block = buildTokensOverrideCss(tokensOverride);
  if (!block) {
    return `${base}\n`;
  }
  return `${base}\n\n${block}\n`;
}

export function updateHtmlThemeAttributes(html, styleId, accentId) {
  let updated = String(html);
  if (/data-sc-style\s*=\s*"[^"]*"/i.test(updated)) {
    updated = updated.replace(/data-sc-style\s*=\s*"[^"]*"/i, `data-sc-style="${styleId}"`);
  } else {
    updated = updated.replace(/<html\b/i, `<html data-sc-style="${styleId}"`);
  }

  if (accentId) {
    if (/data-sc-accent\s*=\s*"[^"]*"/i.test(updated)) {
      updated = updated.replace(/data-sc-accent\s*=\s*"[^"]*"/i, `data-sc-accent="${accentId}"`);
    } else {
      updated = updated.replace(/data-sc-style="[^"]*"/i, (match) => `${match} data-sc-accent="${accentId}"`);
    }
  } else {
    updated = updated.replace(/\sdata-sc-accent\s*=\s*"[^"]*"/i, '');
  }

  return updated;
}

export function localizeTemplateHtml(html, styleId, accentId) {
  let localized = String(html)
    .replace(/(href=["'])[^"']*tokens\.css(["'])/gi, '$1./styles/tokens.css$2')
    .replace(/(href=["'])[^"']*components\.css(["'])/gi, '$1./styles/components.css$2')
    .replace(/(src=["'])[^"']*sc-runtime\.js(["'])/gi, '$1./runtime/sc-runtime.js$2');
  localized = updateHtmlThemeAttributes(localized, styleId, accentId);
  if (!/<!--\s*SPECCRAFT:DEVBAR(?::START)?\s*-->/.test(localized) && /<\/body>/i.test(localized)) {
    localized = localized.replace(/<\/body>/i, '  <!-- SPECCRAFT:DEVBAR -->\n</body>');
  }
  return localized;
}

export async function collectFilesByExt(rootDir, extensions) {
  const results = [];
  if (!(await fileExists(rootDir))) {
    return results;
  }
  async function walk(dir) {
    const entries = await fs.readdir(dir, { withFileTypes: true });
    for (const entry of entries) {
      const fullPath = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        if (entry.name === 'node_modules' || entry.name === '.git') {
          continue;
        }
        await walk(fullPath);
      } else if (extensions.includes(path.extname(entry.name).toLowerCase())) {
        results.push(fullPath);
      }
    }
  }
  await walk(rootDir);
  return results.sort();
}

export async function syncManagedStyleAssets(projectDir, registry, config) {
  const { styleId, accentId, meta } = await resolveProjectStyle(
    registry,
    config.style,
    config.accent
  );
  const cssBundle = await registry.getStyleCss(styleId, { accentId });
  const tokensWithOverride = applyTokensOverrideToCss(
    cssBundle.combinedTokensCss,
    config.tokensOverride
  );
  const entryDir = resolveConfiguredPath(projectDir, config.build?.entryDir || 'src');

  if (config.target === 'html') {
    await writeTextFile(path.join(entryDir, 'styles/tokens.css'), tokensWithOverride);
    await writeTextFile(path.join(entryDir, 'styles/components.css'), cssBundle.componentsCss);
  } else {
    const tailwindCss = await registry.getTokenExport(styleId, 'tailwind-v4');
    const cssVars = await registry.getTokenExport(styleId, 'css-vars');
    const w3cJson = await registry.getTokenExport(styleId, 'tokens-json');
    await writeTextFile(path.join(entryDir, 'styles/tokens.css'), applyTokensOverrideToCss(cssVars, config.tokensOverride));
    await writeTextFile(path.join(entryDir, 'styles/tailwind.theme.css'), tailwindCss);
    await writeTextFile(path.join(entryDir, 'styles/tokens.json'), `${JSON.stringify(w3cJson, null, 2)}\n`);
  }

  return { styleId, accentId, meta, entryDir };
}
