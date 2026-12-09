import fs from 'node:fs/promises';
import { parseArgs } from 'node:util';
import path from 'node:path';
import { loadDevBar } from '../adapters.mjs';
import {
  CliUsageError,
  fileExists,
  loadProjectConfig,
  resolveConfiguredPath,
  updateHtmlThemeAttributes,
  writeTextFile
} from '../config.mjs';

export const BUILD_HELP = `Usage: speccraft build [options]

Compile modular src/ HTML, CSS tokens, and sc-runtime.js into a standalone single-file HTML.

Options:
  --clean          Strip DevBar and emit clean handoff HTML
  --out <file>     Output HTML file path (defaults to speccraft.config.json build.outFile)
  --entry <file>   Entry HTML file path (defaults to <entryDir>/index.html)
  --json           Output JSON summary
  -h, --help       Show this help message
`;

function escapeInlineScript(source) {
  return String(source).replace(/<\/script>/gi, '<\\/script>');
}

function escapeInlineStyle(source) {
  return String(source).replace(/<\/style>/gi, '<\\/style>');
}

const MANAGED_VENDOR_FILES = new Set(['tokens.css', 'components.css', 'sc-runtime.js']);

function isManagedVendorAsset(assetPath, entryDir) {
  const rel = path.relative(entryDir, assetPath).replace(/\\/g, '/');
  return (
    rel === 'styles/tokens.css' ||
    rel === 'styles/components.css' ||
    rel === 'runtime/sc-runtime.js' ||
    MANAGED_VENDOR_FILES.has(path.basename(assetPath))
  );
}

function injectDevBarSafely(html, injectionBlock) {
  const withoutExistingBlock = String(html).replace(
    /<!--\s*SPECCRAFT:DEVBAR:START\s*-->[\s\S]*?<!--\s*SPECCRAFT:DEVBAR:END\s*-->/gi,
    ''
  );
  if (/<!--\s*SPECCRAFT:DEVBAR\s*-->/i.test(withoutExistingBlock)) {
    return withoutExistingBlock.replace(/<!--\s*SPECCRAFT:DEVBAR\s*-->/i, () => injectionBlock);
  }
  if (/<\/body>/i.test(withoutExistingBlock)) {
    return withoutExistingBlock.replace(/<\/body>/i, () => `  ${injectionBlock}\n</body>`);
  }
  return `${withoutExistingBlock}\n${injectionBlock}\n`;
}

async function resolveAssetFromHtml(assetRef, htmlDir, entryDir) {
  if (!assetRef || /^(?:https?:)?\/\/|^data:|^blob:/i.test(assetRef)) {
    return null;
  }
  const cleanRef = assetRef.split(/[?#]/)[0];
  const candidates = [
    path.resolve(htmlDir, cleanRef),
    path.resolve(entryDir, cleanRef)
  ];
  if (cleanRef.endsWith('tokens.css')) {
    candidates.push(path.join(entryDir, 'styles/tokens.css'));
  }
  if (cleanRef.endsWith('components.css')) {
    candidates.push(path.join(entryDir, 'styles/components.css'));
  }
  if (cleanRef.endsWith('sc-runtime.js')) {
    candidates.push(path.join(entryDir, 'runtime/sc-runtime.js'));
  }
  for (const candidate of candidates) {
    if (await fileExists(candidate)) {
      return candidate;
    }
  }
  return null;
}

export async function runBuild(args) {
  let parsed;
  try {
    parsed = parseArgs({
      args,
      allowPositionals: false,
      options: {
        clean: { type: 'boolean', default: false },
        out: { type: 'string' },
        entry: { type: 'string' },
        json: { type: 'boolean', default: false },
        help: { type: 'boolean', short: 'h', default: false }
      }
    });
  } catch (err) {
    throw new CliUsageError(err.message);
  }

  if (parsed.values.help) {
    console.log(BUILD_HELP);
    return { exitCode: 0 };
  }

  const { projectDir, config } = await loadProjectConfig(process.cwd());
  if (config.target !== 'html') {
    throw new CliUsageError(
      `speccraft build compiles Track A (html) projects. Current target is "${config.target}"; use "speccraft export tokens" or your React/Vite bundler.`
    );
  }

  const entryDir = resolveConfiguredPath(projectDir, config.build?.entryDir || 'src');
  const entryHtmlPath = parsed.values.entry
    ? path.resolve(projectDir, parsed.values.entry)
    : path.join(entryDir, 'index.html');

  if (!(await fileExists(entryHtmlPath))) {
    throw new CliUsageError(`Entry HTML file not found: ${entryHtmlPath}`);
  }

  const outRelOrAbs = parsed.values.out || config.build?.outFile || 'dist/index.html';
  const outPath = resolveConfiguredPath(projectDir, outRelOrAbs);
  const htmlDir = path.dirname(entryHtmlPath);
  const devbar = await loadDevBar();

  let html = await fs.readFile(entryHtmlPath, 'utf8');
  html = updateHtmlThemeAttributes(html, config.style, config.accent);

  // Inline local <link rel="stylesheet" href="...">
  const linkMatches = [...html.matchAll(/<link\b[^>]*rel=["']stylesheet["'][^>]*>/gi)];
  let inlinedCssCount = 0;
  for (const match of linkMatches) {
    const tag = match[0];
    const hrefMatch = tag.match(/\bhref=["']([^"']+)["']/i);
    if (!hrefMatch) {
      continue;
    }
    const assetPath = await resolveAssetFromHtml(hrefMatch[1], htmlDir, entryDir);
    if (!assetPath) {
      continue;
    }
    const cssContent = await fs.readFile(assetPath, 'utf8');
    const ignoreAttr = isManagedVendorAsset(assetPath, entryDir) ? ' data-sc-ignore-audit="true"' : '';
    const styleBlock = `<style data-sc-inlined="${path.basename(assetPath)}"${ignoreAttr}>\n${escapeInlineStyle(cssContent.trimEnd())}\n</style>`;
    html = html.replace(tag, () => styleBlock);
    inlinedCssCount += 1;
  }

  // Inline local <script src="..."></script>
  const scriptMatches = [...html.matchAll(/<script\b[^>]*\bsrc=["']([^"']+)["'][^>]*>\s*<\/script>/gi)];
  let inlinedJsCount = 0;
  for (const match of scriptMatches) {
    const tag = match[0];
    const srcRef = match[1];
    const assetPath = await resolveAssetFromHtml(srcRef, htmlDir, entryDir);
    if (!assetPath) {
      continue;
    }
    const jsContent = await fs.readFile(assetPath, 'utf8');
    const ignoreAttr = isManagedVendorAsset(assetPath, entryDir) ? ' data-sc-ignore-audit="true"' : '';
    const scriptBlock = `<script data-sc-inlined="${path.basename(assetPath)}"${ignoreAttr}>\n${escapeInlineScript(jsContent.trimEnd())}\n</script>`;
    html = html.replace(tag, () => scriptBlock);
    inlinedJsCount += 1;
  }

  const shouldInjectDevBar = !parsed.values.clean && config.build?.injectDevBar !== false;
  if (shouldInjectDevBar) {
    const injectionBlock = devbar.buildDevBarInjectionBlock({
      style: config.style,
      accent: config.accent
    });
    html = injectDevBarSafely(html, injectionBlock);
  } else {
    html = devbar.stripDevBarBlock(html);
  }

  await writeTextFile(outPath, html);

  const summary = {
    entryHtmlPath,
    outPath,
    clean: parsed.values.clean,
    devBarInjected: shouldInjectDevBar,
    inlinedCssCount,
    inlinedJsCount,
    bytes: Buffer.byteLength(html, 'utf8')
  };

  if (parsed.values.json) {
    console.log(JSON.stringify(summary, null, 2));
  } else {
    console.log(`Built standalone HTML -> ${outPath}`);
    console.log(
      `  Style: ${config.style} | Inlined CSS: ${inlinedCssCount} | Inlined JS: ${inlinedJsCount} | DevBar: ${shouldInjectDevBar ? 'injected' : 'stripped'}`
    );
  }

  return { exitCode: 0 };
}
