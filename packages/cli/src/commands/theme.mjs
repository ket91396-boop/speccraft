import fs from 'node:fs/promises';
import path from 'node:path';
import { parseArgs } from 'node:util';
import { loadRegistry } from '../adapters.mjs';
import { AI_RULES_FILE_NAME } from '../core-rules.mjs';
import {
  CliUsageError,
  collectFilesByExt,
  loadProjectConfig,
  resolveProjectStyle,
  saveProjectConfig,
  syncManagedStyleAssets,
  updateHtmlThemeAttributes,
  writeTextFile
} from '../config.mjs';

export const THEME_HELP = `Usage: speccraft theme <styleId> [options]

Switch the active SpecCraft style and accent, updating config, CSS tokens, and HTML attributes.

Options:
  --accent <accentId>   Accent preset ID (defaults to style default accent)
  --json                Output JSON summary
  -h, --help            Show this help message
`;

export async function runTheme(args) {
  let parsed;
  try {
    parsed = parseArgs({
      args,
      allowPositionals: true,
      options: {
        accent: { type: 'string' },
        json: { type: 'boolean', default: false },
        help: { type: 'boolean', short: 'h', default: false }
      }
    });
  } catch (err) {
    throw new CliUsageError(err.message);
  }

  if (parsed.values.help) {
    console.log(THEME_HELP);
    return { exitCode: 0 };
  }

  const styleInput = parsed.positionals[0];
  if (!styleInput) {
    throw new CliUsageError('A styleId argument is required. Try: speccraft theme minimal-bw');
  }

  const { configPath, projectDir, config } = await loadProjectConfig(process.cwd());
  const registry = await loadRegistry();

  const { styleId, accentId, aliasMatched } = await resolveProjectStyle(
    registry,
    styleInput,
    parsed.values.accent
  );

  config.style = styleId;
  if (accentId) {
    config.accent = accentId;
  } else {
    delete config.accent;
  }

  await saveProjectConfig(configPath, config);
  const { entryDir } = await syncManagedStyleAssets(projectDir, registry, config);

  const updatedHtmlFiles = [];
  if (config.target === 'html') {
    const htmlFiles = await collectFilesByExt(entryDir, ['.html', '.htm']);
    for (const htmlFile of htmlFiles) {
      const original = await fs.readFile(htmlFile, 'utf8');
      const updated = updateHtmlThemeAttributes(original, styleId, accentId);
      if (updated !== original) {
        await writeTextFile(htmlFile, updated);
        updatedHtmlFiles.push(htmlFile);
      }
    }
  }

  const aiRulesPath = path.join(projectDir, AI_RULES_FILE_NAME);
  try {
    const original = await fs.readFile(aiRulesPath, 'utf8');
    const styleLabel = accentId ? `${styleId} (accent: ${accentId})` : styleId;
    const updated = original.replace(/^(- \*\*当前风格\*\*: )`[^`]*`/m, `$1\`${styleLabel}\``);
    if (updated !== original) {
      await writeTextFile(aiRulesPath, updated);
    }
  } catch (err) {
    if (err.code !== 'ENOENT') throw err;
  }

  const summary = {
    style: styleId,
    accent: accentId || null,
    aliasMatched,
    configPath,
    updatedHtmlFiles
  };

  if (parsed.values.json) {
    console.log(JSON.stringify(summary, null, 2));
  } else {
    console.log(`Switched SpecCraft style to "${styleId}"${accentId ? ` (accent: ${accentId})` : ''}`);
    if (aliasMatched) {
      console.log(`  Resolved alias "${aliasMatched}" -> "${styleId}"`);
    }
    console.log(`  Updated ${updatedHtmlFiles.length} HTML file(s) and refreshed managed CSS tokens.`);
  }

  return { exitCode: 0 };
}
