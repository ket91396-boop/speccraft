import { parseArgs } from 'node:util';
import path from 'node:path';
import { loadRegistry, loadRuntime } from '../adapters.mjs';
import {
  CliUsageError,
  applyTokensOverrideToCss,
  loadProjectConfig,
  resolveConfiguredPath,
  syncManagedStyleAssets,
  writeTextFile
} from '../config.mjs';
import { fetchRemoteStyleCss, fetchRemoteTokenExports } from '../remote-registry.mjs';

export const UPGRADE_HELP = `Usage: speccraft upgrade [options]

Refresh managed runtime, component CSS, and base tokens while preserving user pages,
speccraft.config.json, tokensOverride, and .speccraft/team-rules.md.

Options:
  --registry-url <url>  Hot-refresh CSS & token exports from a published static Registry URL
  --json                Output JSON summary
  -h, --help            Show this help message
`;

export async function runUpgrade(args) {
  let parsed;
  try {
    parsed = parseArgs({
      args,
      allowPositionals: false,
      options: {
        'registry-url': { type: 'string' },
        json: { type: 'boolean', default: false },
        help: { type: 'boolean', short: 'h', default: false }
      }
    });
  } catch (err) {
    throw new CliUsageError(err.message);
  }

  if (parsed.values.help) {
    console.log(UPGRADE_HELP);
    return { exitCode: 0 };
  }

  const { configPath, projectDir, config } = await loadProjectConfig(process.cwd());
  const registryUrl = parsed.values['registry-url'] || process.env.SPECCRAFT_REGISTRY_URL || null;
  const runtime = await loadRuntime();

  let styleId = config.style;
  let accentId = config.accent;
  const entryDir = resolveConfiguredPath(projectDir, config.build?.entryDir || 'src');
  const updatedFiles = [];

  if (registryUrl) {
    if (config.target === 'html') {
      const remoteCss = await fetchRemoteStyleCss(registryUrl, config.style, config.accent);
      styleId = remoteCss.styleId;
      accentId = remoteCss.accentId;
      await writeTextFile(
        path.join(entryDir, 'styles/tokens.css'),
        applyTokensOverrideToCss(remoteCss.combinedTokensCss, config.tokensOverride)
      );
      await writeTextFile(path.join(entryDir, 'styles/components.css'), remoteCss.componentsCss);
    } else {
      const remoteExp = await fetchRemoteTokenExports(registryUrl, config.style);
      styleId = remoteExp.styleId;
      await writeTextFile(
        path.join(entryDir, 'styles/tokens.css'),
        applyTokensOverrideToCss(remoteExp.cssVars, config.tokensOverride)
      );
      await writeTextFile(path.join(entryDir, 'styles/tailwind.theme.css'), remoteExp.tailwindCss);
      await writeTextFile(
        path.join(entryDir, 'styles/tokens.json'),
        `${JSON.stringify(remoteExp.tokensJson, null, 2)}\n`
      );
    }
  } else {
    const registry = await loadRegistry();
    const synced = await syncManagedStyleAssets(projectDir, registry, config);
    styleId = synced.styleId;
    accentId = synced.accentId;
  }

  if (config.target === 'html') {
    const runtimeSrc = await runtime.getRuntimeScript();
    const runtimePath = path.join(entryDir, 'runtime/sc-runtime.js');
    await writeTextFile(runtimePath, runtimeSrc);
    updatedFiles.push(
      path.join(entryDir, 'styles/tokens.css'),
      path.join(entryDir, 'styles/components.css'),
      runtimePath
    );
  } else {
    updatedFiles.push(
      path.join(entryDir, 'styles/tokens.css'),
      path.join(entryDir, 'styles/tailwind.theme.css'),
      path.join(entryDir, 'styles/tokens.json')
    );
    for (const contractFile of runtime.REACT_CONTRACT_FILES) {
      const contractSrc = await runtime.getReactContract(contractFile);
      const contractPath = path.join(entryDir, 'contracts', contractFile);
      await writeTextFile(contractPath, contractSrc);
      updatedFiles.push(contractPath);
    }
  }

  const summary = {
    style: styleId,
    accent: accentId || null,
    target: config.target,
    registryUrl,
    configPreserved: configPath,
    preservedTokensOverride: Boolean(config.tokensOverride && Object.keys(config.tokensOverride).length),
    preservedTeamRules: config.rules?.teamRulesFile || null,
    updatedFiles
  };

  if (parsed.values.json) {
    console.log(JSON.stringify(summary, null, 2));
  } else {
    console.log(
      `Upgraded managed SpecCraft assets for style "${styleId}"${registryUrl ? ` from ${registryUrl}` : ''}:`
    );
    for (const file of updatedFiles) {
      console.log(`  updated ${path.relative(projectDir, file)}`);
    }
    console.log('Preserved speccraft.config.json, tokensOverride, team-rules.md, and user pages.');
  }

  return { exitCode: 0 };
}
