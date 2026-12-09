#!/usr/bin/env node
import { spawnSync } from 'node:child_process';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PUBLISH_ORDER = ['registry', 'runtime', 'devbar', 'auditor', 'cli'];

function runStep(title, cmd, args, cwd = ROOT) {
  console.log(`\n==> ${title}`);
  const res = spawnSync(cmd, args, { cwd, stdio: 'inherit' });
  if (res.status !== 0) {
    throw new Error(`Step failed (${res.status}): ${cmd} ${args.join(' ')}`);
  }
}

function normalizeScope(rawScope) {
  if (!rawScope) return null;
  const trimmed = String(rawScope).trim();
  if (!trimmed || trimmed === '@speccraft') return null;
  return trimmed.startsWith('@') ? trimmed : `@${trimmed}`;
}

async function bumpVersion(newVersion) {
  if (!/^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?$/.test(newVersion)) {
    throw new Error(`Invalid semver version "${newVersion}"`);
  }
  const pkgPaths = PUBLISH_ORDER.map((dir) => path.join(ROOT, 'packages', dir, 'package.json'));
  const pkgNames = new Set(PUBLISH_ORDER.map((dir) => `@speccraft/${dir}`));

  for (const pkgPath of pkgPaths) {
    const pkg = JSON.parse(await fs.readFile(pkgPath, 'utf8'));
    pkg.version = newVersion;
    if (pkg.dependencies) {
      for (const dep of Object.keys(pkg.dependencies)) {
        if (pkgNames.has(dep)) {
          pkg.dependencies[dep] = `^${newVersion}`;
        }
      }
    }
    await fs.writeFile(pkgPath, `${JSON.stringify(pkg, null, 2)}\n`, 'utf8');
  }
  console.log(`[release] Updated all 5 @speccraft/* packages to version ${newVersion}`);
}

async function prepareStagedPackages(scope, registryUrl) {
  if (!scope && !registryUrl) {
    return {
      dirs: Object.fromEntries(PUBLISH_ORDER.map((d) => [d, path.join(ROOT, 'packages', d)])),
      cleanup: async () => {}
    };
  }

  const stageRoot = await fs.mkdtemp(path.join(os.tmpdir(), 'speccraft-release-stage-'));
  const dirs = {};

  for (const dir of PUBLISH_ORDER) {
    const srcPkgDir = path.join(ROOT, 'packages', dir);
    const dstPkgDir = path.join(stageRoot, dir);
    await fs.cp(srcPkgDir, dstPkgDir, { recursive: true });

    const pkgJsonPath = path.join(dstPkgDir, 'package.json');
    const pkg = JSON.parse(await fs.readFile(pkgJsonPath, 'utf8'));

    if (scope) {
      if (pkg.name?.startsWith('@speccraft/')) {
        pkg.name = `${scope}/${pkg.name.slice('@speccraft/'.length)}`;
      }
      if (pkg.dependencies) {
        const nextDeps = {};
        for (const [depName, depVer] of Object.entries(pkg.dependencies)) {
          const rewritten = depName.startsWith('@speccraft/')
            ? `${scope}/${depName.slice('@speccraft/'.length)}`
            : depName;
          nextDeps[rewritten] = depVer;
        }
        pkg.dependencies = nextDeps;
      }
    }

    if (registryUrl) {
      pkg.publishConfig = {
        ...(pkg.publishConfig || {}),
        registry: registryUrl
      };
    }

    await fs.writeFile(pkgJsonPath, `${JSON.stringify(pkg, null, 2)}\n`, 'utf8');
    dirs[dir] = dstPkgDir;
  }

  return {
    dirs,
    cleanup: async () => {
      await fs.rm(stageRoot, { recursive: true, force: true });
    }
  };
}

async function main() {
  const parsed = parseArgs({
    args: process.argv.slice(2),
    options: {
      'dry-run': { type: 'boolean', default: false },
      publish: { type: 'boolean', default: false },
      'github-release': { type: 'boolean', default: false },
      'skip-tests': { type: 'boolean', default: false },
      scope: { type: 'string' },
      registry: { type: 'string' },
      version: { type: 'string' },
      help: { type: 'boolean', short: 'h', default: false }
    }
  });

  if (parsed.values.help) {
    console.log(`Usage: node scripts/release.mjs [options]

Options:
  --dry-run             Run all gates and npm pack --dry-run (default if --publish is omitted)
  --scope <@scope>      Stage packages under an alternate npm scope (e.g. @ket91396-boop)
  --registry <url>      Override publish registry (e.g. https://npm.pkg.github.com)
  --version <semver>    Bump all 5 @speccraft/* package versions before checks
  --publish             Publish packages in topological order (requires npm auth)
  --github-release      Create GitHub release tag via gh CLI after checks
  --skip-tests          Skip npm test / web build when only verifying packaging
  -h, --help            Show help
`);
    return;
  }

  const scope = normalizeScope(parsed.values.scope);
  const registryUrl = parsed.values.registry || null;

  if (parsed.values.version) {
    await bumpVersion(parsed.values.version);
  }

  runStep('1. Verify Contracts (W0)', 'npm', ['run', 'verify:contracts']);
  runStep('2. Validate Agent Skills (W6)', 'node', ['skills/validate-skills.mjs']);
  runStep('3. Build All Workspace Packages (W1-W5)', 'npm', ['run', 'build']);

  if (!parsed.values['skip-tests']) {
    runStep('4. Run All Workspace Tests', 'npm', ['test']);
    runStep('5. Build Standalone Website & Sync Online Registry (web/)', 'npm', ['run', 'build'], path.join(ROOT, 'web'));
  }

  const cliPkg = JSON.parse(
    await fs.readFile(path.join(ROOT, 'packages/cli/package.json'), 'utf8')
  );
  const tag = `v${cliPkg.version}`;
  const effectiveScope = scope || '@speccraft';

  const staged = await prepareStagedPackages(scope, registryUrl);
  try {
    if (parsed.values.publish) {
      for (const dir of PUBLISH_ORDER) {
        const pubArgs = ['publish', '--access', 'public'];
        if (registryUrl) pubArgs.push('--registry', registryUrl);
        runStep(`Publish ${effectiveScope}/${dir}`, 'npm', pubArgs, staged.dirs[dir]);
      }
    } else {
      for (const dir of PUBLISH_ORDER) {
        runStep(`Pack dry-run ${effectiveScope}/${dir}`, 'npm', ['pack', '--dry-run'], staged.dirs[dir]);
      }
    }
  } finally {
    await staged.cleanup();
  }

  if (parsed.values['github-release']) {
    runStep('Create GitHub Release via gh CLI', 'gh', [
      'release',
      'create',
      tag,
      '--generate-notes',
      '--title',
      `SpecCraft ${tag}`
    ]);
  } else {
    console.log(`\n[release] Dry-run complete for ${tag} (scope: ${effectiveScope}).`);
    console.log(
      `  To publish to GitHub Packages: node scripts/release.mjs --publish --scope @ket91396-boop --registry https://npm.pkg.github.com`
    );
    console.log(
      `  To publish to npmjs.org:       node scripts/release.mjs --publish --scope @ket91396-boop`
    );
    console.log(
      `  To create GitHub release:      gh release create ${tag} --generate-notes --title "SpecCraft ${tag}"`
    );
  }
}

main().catch((err) => {
  console.error('\n[release] Failed:', err.message);
  process.exit(1);
});
