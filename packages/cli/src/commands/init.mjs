import { parseArgs } from 'node:util';
import path from 'node:path';
import { loadRegistry, loadRuntime } from '../adapters.mjs';
import {
  CliUsageError,
  CONFIG_FILE_NAME,
  TEAM_RULES_REL_PATH,
  localizeTemplateHtml,
  resolveProjectStyle,
  saveProjectConfig,
  syncManagedStyleAssets,
  writeTextFile
} from '../config.mjs';
import { AI_RULES_FILE_NAME, buildAiRulesMarkdown } from '../core-rules.mjs';

export const INIT_HELP = `Usage: speccraft init [dir] [options]

Initialize a SpecCraft prototype or engineering workspace.
Creates AI_RULES.md (at most 80 lines) with 15 core rules and the audit workflow.

Options:
  --name <name>               Project name (defaults to directory name)
  --style <styleId>           Style ID or legacy alias (default: crafted-studio-blue)
  --accent <accentId>         Accent preset ID
  --template <templateId>     HTML template ID (default: list-detail-workbench)
  --target <html|react-tailwind>
                              Output track (default: html)
  --json                      Print JSON summary
  -h, --help                  Show this help message
`;

function toPascalCase(id) {
  return String(id)
    .replace(/^sc-/, '')
    .split(/[^a-zA-Z0-9]+/)
    .filter(Boolean)
    .map((part) => part[0].toUpperCase() + part.slice(1))
    .join('');
}

function buildStarterTeamRules(projectName, styleId, target) {
  return `# ${projectName} Team UI Rules

- Primary SpecCraft Style: \`${styleId}\`
- Target Track: \`${target}\`
- Always use CSS design tokens (\`var(--sc-*)\`) instead of hardcoded hex or rgb colors.
- Ensure interactive overlays register with \`EscStack\` and close cleanly on \`Escape\`.
- Keep \`speccraft build --clean\` free of DevBar injection before external handoff.
`;
}

function buildReactStarterApp(projectName, styleId, accentId) {
  return `import React, { useState } from 'react';
import { CustomSelect } from './contracts/CustomSelect';
import { useEscStack } from './contracts/useEscStack';
import './styles/tokens.css';

export function App() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedStyle, setSelectedStyle] = useState('${styleId}');

  useEscStack(drawerOpen, () => setDrawerOpen(false));

  return (
    <main data-sc-app data-sc-style={selectedStyle} data-sc-accent="${accentId || 'default'}">
      <header>
        <h1>${projectName}</h1>
        <CustomSelect
          label="Active Style"
          value={selectedStyle}
          options={[{ value: '${styleId}', label: '${styleId}' }]}
          onChange={setSelectedStyle}
        />
        <button type="button" onClick={() => setDrawerOpen(true)}>
          Open Details
        </button>
      </header>
      {drawerOpen && (
        <aside role="dialog" aria-modal="true" aria-label="Details">
          <p>SpecCraft Track B starter shell.</p>
          <button type="button" onClick={() => setDrawerOpen(false)}>Close</button>
        </aside>
      )}
    </main>
  );
}

export default App;
`;
}

export async function runInit(args) {
  let parsed;
  try {
    parsed = parseArgs({
      args,
      allowPositionals: true,
      options: {
        name: { type: 'string' },
        style: { type: 'string', default: 'crafted-studio-blue' },
        accent: { type: 'string' },
        template: { type: 'string', default: 'list-detail-workbench' },
        target: { type: 'string', default: 'html' },
        json: { type: 'boolean', default: false },
        help: { type: 'boolean', short: 'h', default: false }
      }
    });
  } catch (err) {
    throw new CliUsageError(err.message);
  }

  if (parsed.values.help) {
    console.log(INIT_HELP);
    return { exitCode: 0 };
  }

  const target = parsed.values.target;
  if (target !== 'html' && target !== 'react-tailwind') {
    throw new CliUsageError(`Invalid --target "${target}". Must be "html" or "react-tailwind".`);
  }

  const targetDir = path.resolve(parsed.positionals[0] || '.');
  const projectName = parsed.values.name || path.basename(targetDir) || 'speccraft-project';

  const [registry, runtime] = await Promise.all([loadRegistry(), loadRuntime()]);
  const { styleId, accentId, aliasMatched } = await resolveProjectStyle(
    registry,
    parsed.values.style,
    parsed.values.accent
  );

  const templateId = parsed.values.template;
  if (target === 'html' && !runtime.TEMPLATE_IDS.includes(templateId)) {
    throw new CliUsageError(
      `Unknown template "${templateId}". Valid templates: ${runtime.TEMPLATE_IDS.join(', ')}`
    );
  }

  const config = {
    schemaVersion: '1.0.0',
    projectName,
    style: styleId,
    ...(accentId ? { accent: accentId } : {}),
    target,
    ...(target === 'html' ? { template: templateId } : {}),
    tokensOverride: {},
    rules: {
      disabled: [],
      severityOverrides: {},
      customDisallowedTerms: [],
      teamRulesFile: TEAM_RULES_REL_PATH
    },
    build: {
      entryDir: 'src',
      outFile: 'dist/index.html',
      injectDevBar: target === 'html'
    },
    audit: {
      enableStatic: true,
      enableRuntime: false,
      viewport: {
        width: 1440,
        height: 900
      },
      ignorePaths: ['dist/**', 'node_modules/**'],
      failOn: 'error'
    }
  };

  const configPath = path.join(targetDir, CONFIG_FILE_NAME);
  await saveProjectConfig(configPath, config);

  const teamRulesPath = path.join(targetDir, TEAM_RULES_REL_PATH);
  await writeTextFile(teamRulesPath, buildStarterTeamRules(projectName, styleId, target));

  const aiRulesPath = path.join(targetDir, AI_RULES_FILE_NAME);
  await writeTextFile(
    aiRulesPath,
    buildAiRulesMarkdown({
      projectName,
      styleId,
      accentId,
      templateId: target === 'html' ? templateId : null,
      target,
      entryDir: config.build.entryDir
    })
  );

  const { entryDir } = await syncManagedStyleAssets(targetDir, registry, config);
  const createdFiles = [
    CONFIG_FILE_NAME,
    AI_RULES_FILE_NAME,
    TEAM_RULES_REL_PATH,
    'src/styles/tokens.css'
  ];

  if (target === 'html') {
    const runtimeSrc = await runtime.getRuntimeScript();
    const rawTemplate = await runtime.getTemplateHtml(templateId);
    const localizedHtml = localizeTemplateHtml(rawTemplate, styleId, accentId);
    await writeTextFile(path.join(entryDir, 'runtime/sc-runtime.js'), runtimeSrc);
    await writeTextFile(path.join(entryDir, 'index.html'), localizedHtml);
    createdFiles.push('src/styles/components.css', 'src/runtime/sc-runtime.js', 'src/index.html');
  } else {
    createdFiles.push('src/styles/tailwind.theme.css', 'src/styles/tokens.json');
    for (const contractFile of runtime.REACT_CONTRACT_FILES) {
      const code = await runtime.getReactContract(contractFile);
      await writeTextFile(path.join(entryDir, 'contracts', contractFile), code);
      createdFiles.push(`src/contracts/${contractFile}`);
    }
    await writeTextFile(path.join(entryDir, 'App.tsx'), buildReactStarterApp(projectName, styleId, accentId));
    createdFiles.push('src/App.tsx');
  }

  const summary = {
    projectDir: targetDir,
    projectName,
    style: styleId,
    accent: accentId || null,
    aliasMatched,
    template: target === 'html' ? templateId : null,
    target,
    configPath,
    aiRulesPath,
    files: createdFiles
  };

  if (parsed.values.json) {
    console.log(JSON.stringify(summary, null, 2));
  } else {
    console.log(`Initialized SpecCraft project "${projectName}" in ${targetDir}`);
    if (aliasMatched) {
      console.log(`  Resolved legacy style "${aliasMatched}" -> "${styleId}"${accentId ? ` (accent: ${accentId})` : ''}`);
    } else {
      console.log(`  Style: ${styleId}${accentId ? ` (accent: ${accentId})` : ''}`);
    }
    console.log(`  Target: ${target}${target === 'html' ? ` (template: ${templateId})` : ''}`);
    console.log(`  Created ${createdFiles.length} files (including ${AI_RULES_FILE_NAME}).`);
    console.log('  Next: run "speccraft prompt" to copy the AI kickoff prompt.');
  }

  return { exitCode: 0, summary, toPascalCase };
}
