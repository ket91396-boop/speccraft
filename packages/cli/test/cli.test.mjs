import assert from 'node:assert/strict';
import { execFileSync, spawn } from 'node:child_process';
import fs from 'node:fs/promises';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { loadAuditor } from '../src/adapters.mjs';
import { CANONICAL_STYLES, CORE_FIRST_PASS_RULES, buildAiRulesMarkdown, buildStarterPrompt,
  getAuditCommand } from '../src/core-rules.mjs';

const CLI_PKG_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const MONOREPO_ROOT = path.resolve(CLI_PKG_DIR, '../..');
const BIN_PATH = path.join(CLI_PKG_DIR, 'bin/speccraft.js');
const CONFIG_SCHEMA_PATH = path.join(MONOREPO_ROOT, 'contracts/speccraft.config.schema.json');

function runBin(args, cwd = CLI_PKG_DIR) {
  try {
    const stdout = execFileSync(process.execPath, [BIN_PATH, ...args], {
      cwd,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'pipe']
    });
    return { exitCode: 0, stdout, stderr: '' };
  } catch (err) {
    return {
      exitCode: typeof err.status === 'number' ? err.status : 1,
      stdout: err.stdout ? String(err.stdout) : '',
      stderr: err.stderr ? String(err.stderr) : ''
    };
  }
}

function runBinAsync(args, cwd = CLI_PKG_DIR) {
  return new Promise((resolve) => {
    const child = spawn(process.execPath, [BIN_PATH, ...args], {
      cwd,
      stdio: ['ignore', 'pipe', 'pipe']
    });
    let stdout = '';
    let stderr = '';
    child.stdout.on('data', (c) => { stdout += String(c); });
    child.stderr.on('data', (c) => { stderr += String(c); });
    child.on('close', (code) => {
      resolve({ exitCode: code ?? 1, stdout, stderr });
    });
  });
}

function assertObjectMatchesSchema(value, schema, label = 'config') {
  assert.equal(typeof value, 'object', `${label} must be object`);
  assert.ok(value !== null && !Array.isArray(value), `${label} must be plain object`);

  for (const reqKey of schema.required || []) {
    assert.ok(Object.hasOwn(value, reqKey), `${label} missing required property "${reqKey}"`);
  }

  const props = schema.properties || {};
  if (schema.additionalProperties === false) {
    for (const key of Object.keys(value)) {
      assert.ok(Object.hasOwn(props, key), `${label} has disallowed property "${key}"`);
    }
  }

  for (const [key, propSchema] of Object.entries(props)) {
    if (!Object.hasOwn(value, key)) continue;
    const propVal = value[key];

    if (propSchema.const !== undefined) {
      assert.equal(propVal, propSchema.const, `${label}.${key} mismatch`);
    }
    if (propSchema.enum) {
      assert.ok(propSchema.enum.includes(propVal), `${label}.${key} "${propVal}" not in enum`);
    }
    if (propSchema.type === 'string') {
      assert.equal(typeof propVal, 'string', `${label}.${key} must be string`);
    } else if (propSchema.type === 'boolean') {
      assert.equal(typeof propVal, 'boolean', `${label}.${key} must be boolean`);
    } else if (propSchema.type === 'integer') {
      assert.ok(Number.isInteger(propVal), `${label}.${key} must be integer`);
      if (propSchema.minimum !== undefined) assert.ok(propVal >= propSchema.minimum);
      if (propSchema.maximum !== undefined) assert.ok(propVal <= propSchema.maximum);
    } else if (propSchema.type === 'array') {
      assert.ok(Array.isArray(propVal), `${label}.${key} must be array`);
    } else if (propSchema.type === 'object') {
      if (propSchema.patternProperties) {
        const patterns = Object.keys(propSchema.patternProperties).map((p) => new RegExp(p));
        for (const k of Object.keys(propVal)) {
          assert.ok(patterns.some((re) => re.test(k)), `${label}.${key}.${k} does not match pattern`);
        }
      } else {
        assertObjectMatchesSchema(propVal, propSchema, `${label}.${key}`);
      }
    }
  }
}

test('CLI help, version, and usage error exit codes', async () => {
  const stat = await fs.stat(BIN_PATH);
  assert.ok((stat.mode & 0o111) !== 0, 'bin/speccraft.js should have executable bit');

  const helpRes = runBin(['--help']);
  assert.equal(helpRes.exitCode, 0);
  assert.match(helpRes.stdout, /SpecCraft CLI/);
  assert.match(helpRes.stdout, /\binit\b/);
  assert.match(helpRes.stdout, /\baudit\b/);
  assert.match(helpRes.stdout, /\bprompt\b/);

  const promptHelp = runBin(['prompt', '--help']);
  assert.equal(promptHelp.exitCode, 0, promptHelp.stderr);
  assert.match(promptHelp.stdout, /--json/);
  assert.equal(runBin(['help', 'prompt']).stdout, promptHelp.stdout);

  const verRes = runBin(['--version']);
  assert.equal(verRes.exitCode, 0);
  assert.equal(verRes.stdout.trim(), '0.1.0');

  const unknownRes = runBin(['nonexistent-cmd']);
  assert.equal(unknownRes.exitCode, 2);
});

test('Track A full lifecycle: init -> list -> add -> theme -> export -> build -> clean -> audit -> upgrade', async () => {
  const tmpDir = await fs.mkdtemp(path.join(os.tmpdir(), 'speccraft-cli-e2e-'));
  const schema = JSON.parse(await fs.readFile(CONFIG_SCHEMA_PATH, 'utf8'));

  try {
    // 1. init with legacyStyleAliases resolution
    const initRes = runBin([
      'init',
      '.',
      '--name',
      'demo-workbench',
      '--style',
      'light-float-blue',
      '--template',
      'list-detail-workbench',
      '--json'
    ], tmpDir);
    assert.equal(initRes.exitCode, 0, initRes.stderr);
    const initData = JSON.parse(initRes.stdout);
    assert.equal(initData.style, 'crafted-studio-blue');
    assert.equal(initData.accent, 'sky');
    assert.equal(initData.aliasMatched, 'light-float-blue');

    const configPath = path.join(tmpDir, 'speccraft.config.json');
    const config = JSON.parse(await fs.readFile(configPath, 'utf8'));
    assertObjectMatchesSchema(config, schema);

    const indexHtml = await fs.readFile(path.join(tmpDir, 'src/index.html'), 'utf8');
    assert.match(indexHtml, /data-sc-style="crafted-studio-blue"/);
    assert.match(indexHtml, /href="\.\/styles\/tokens\.css"/);
    assert.match(indexHtml, /src="\.\/runtime\/sc-runtime\.js"/);

    const aiRulesPath = path.join(tmpDir, 'AI_RULES.md');
    assert.equal(await fs.realpath(initData.aiRulesPath), await fs.realpath(aiRulesPath));
    assert.ok(initData.files.includes('AI_RULES.md'));
    const aiRules = await fs.readFile(aiRulesPath, 'utf8');
    assert.ok(aiRules.trimEnd().split(/\r?\n/).length <= 80, 'AI_RULES.md must stay within 80 lines');
    assert.match(aiRules, /demo-workbench/);
    assert.match(aiRules, /当前风格.*crafted-studio-blue \(accent: sky\)/);
    assert.match(aiRules, /list-detail-workbench/);
    assert.match(aiRules, /src\/styles\/tokens\.css/);
    assert.match(aiRules, /src\/styles\/components\.css/);
    assert.match(aiRules, /src\/runtime\/sc-runtime\.js/);
    assert.match(aiRules, /首轮生成 15 条铁律/);
    assert.equal((aiRules.match(/^\d+\. \*\*\[/gm) || []).length, 15);
    for (const rule of CORE_FIRST_PASS_RULES) {
      assert.ok(aiRules.includes(`${rule.index}. **[${rule.tag}]** ${rule.text}`));
    }
    assert.match(aiRules, /二线自动兜底库/);
    assert.doesNotMatch(aiRules, /91 条/);
    assert.match(aiRules, /speccraft list rules --query/);
    assert.ok(aiRules.includes('speccraft audit src/index.html --runtime --fix-prompt'));

    const defaultAudit = runBin(['audit', '--static-only', '--json'], tmpDir);
    assert.equal(defaultAudit.exitCode, 0, defaultAudit.stdout || defaultAudit.stderr);
    assert.equal(JSON.parse(defaultAudit.stdout).target, await fs.realpath(path.join(tmpDir, 'src/index.html')));

    // 2. list queries
    const listStyles = JSON.parse(runBin(['list', 'styles', '--json'], tmpDir).stdout);
    assert.equal(listStyles.count, 3);
    const listComps = JSON.parse(runBin(['list', 'components', '--query', 'modal', '--json'], tmpDir).stdout);
    assert.ok(listComps.count >= 1);
    const listTemplates = JSON.parse(runBin(['list', 'templates', '--json'], tmpDir).stdout);
    assert.equal(listTemplates.count, 6);
    const listRules = JSON.parse(runBin(['list', 'rules', '--query', 'R001', '--json'], tmpDir).stdout);
    assert.ok(listRules.count >= 1);

    // 3. add HTML components
    const addRes = runBin(['add', 'button', 'modal', '--json'], tmpDir);
    assert.equal(addRes.exitCode, 0, addRes.stderr);
    const addedInfo = JSON.parse(addRes.stdout);
    assert.equal(addedInfo.added.length, 2);
    const modalSnippet = await fs.readFile(path.join(tmpDir, 'src/components/modal.html'), 'utf8');
    assert.match(modalSnippet, /SpecCraft Component: modal/);

    // 4. Customize tokensOverride, team-rules, and add custom page
    config.tokensOverride = { '--sc-custom-gap': '18px' };
    await fs.writeFile(configPath, `${JSON.stringify(config, null, 2)}\n`, 'utf8');
    const customTeamRules = '# Team Rules\n- Keep custom gap token\n';
    await fs.writeFile(path.join(tmpDir, '.speccraft/team-rules.md'), customTeamRules, 'utf8');
    const customPagePath = path.join(tmpDir, 'src/custom-page.html');
    await fs.writeFile(
      customPagePath,
      '<!doctype html><html lang="zh-CN" data-sc-style="crafted-studio-blue"><body><h1>Custom Page</h1></body></html>\n',
      'utf8'
    );

    // 5. theme switch (preserves tokensOverride & updates HTML attrs)
    const themeRes = runBin(['theme', 'minimal-bw', '--json'], tmpDir);
    assert.equal(themeRes.exitCode, 0, themeRes.stderr);
    const updatedConfig = JSON.parse(await fs.readFile(configPath, 'utf8'));
    assert.equal(updatedConfig.style, 'minimal-bw');
    assertObjectMatchesSchema(updatedConfig, schema);

    const updatedTokensCss = await fs.readFile(path.join(tmpDir, 'src/styles/tokens.css'), 'utf8');
    assert.match(updatedTokensCss, /--sc-custom-gap:\s*18px;/);
    const themedCustomHtml = await fs.readFile(customPagePath, 'utf8');
    assert.match(themedCustomHtml, /data-sc-style="minimal-bw"/);
    const themedAiRules = await fs.readFile(aiRulesPath, 'utf8');
    assert.match(themedAiRules, /当前风格.*minimal-bw/);
    assert.equal(themedAiRules, aiRules.replace('**当前风格**: `crafted-studio-blue (accent: sky)`',
      '**当前风格**: `minimal-bw (accent: ink)`'), 'theme must preserve every other AI rule');
    assert.ok(themedAiRules.trimEnd().split(/\r?\n/).length <= 80);

    // 6. export tokens --format all (and cross-style override test)
    const exportRes = runBin(['export', 'tokens', '--format', 'all', '--out', 'dist/tokens', '--json'], tmpDir);
    assert.equal(exportRes.exitCode, 0, exportRes.stderr);
    const crossExportRes = runBin(
      ['export', 'tokens', '--style', 'crafted-studio-blue', '--format', 'css-vars', '--out', 'dist/tokens/studio.css', '--json'],
      tmpDir
    );
    assert.equal(crossExportRes.exitCode, 0, crossExportRes.stderr);
    const exportedJson = JSON.parse(await fs.readFile(path.join(tmpDir, 'dist/tokens/tokens.json'), 'utf8'));
    assert.ok(exportedJson && typeof exportedJson === 'object');
    const exportedTw = await fs.readFile(path.join(tmpDir, 'dist/tokens/tailwind.theme.css'), 'utf8');
    assert.match(exportedTw, /@theme/);

    // 7. build with DevBar vs build --clean
    const buildDevRes = runBin(['build', '--json'], tmpDir);
    assert.equal(buildDevRes.exitCode, 0, buildDevRes.stderr);
    const builtDevHtml = await fs.readFile(path.join(tmpDir, 'dist/index.html'), 'utf8');
    assert.doesNotMatch(builtDevHtml, /<link\b[^>]*href="\.\/styles\//);
    assert.doesNotMatch(builtDevHtml, /<script\b[^>]*src="\.\/runtime\//);
    assert.match(builtDevHtml, /<style data-sc-inlined="tokens\.css"[^>]*>/);
    assert.match(builtDevHtml, /<!-- SPECCRAFT:DEVBAR:START -->/);
    assert.match(builtDevHtml, /--sc-custom-gap:\s*18px;/);

    const buildCleanRes = runBin(['build', '--clean', '--out', 'dist/clean.html', '--json'], tmpDir);
    assert.equal(buildCleanRes.exitCode, 0, buildCleanRes.stderr);
    const builtCleanHtml = await fs.readFile(path.join(tmpDir, 'dist/clean.html'), 'utf8');
    assert.doesNotMatch(builtCleanHtml, /SPECCRAFT:DEVBAR/);
    assert.doesNotMatch(builtCleanHtml, /speccraft-devbar/);
    assert.doesNotMatch(builtCleanHtml, /__SPECCRAFT_DEVBAR_CONFIG__/);
    assert.doesNotMatch(builtCleanHtml, /<[^>]+data-sc-devbar/i);

    // 8. audit clean build -> 0, bad HTML -> 1, missing target -> 2
    const auditor = await loadAuditor();
    const hasChrome = Boolean(auditor.findChromeBinary());
    const auditCleanArgs = ['audit', 'dist/clean.html', '--json', ...(hasChrome ? ['--runtime'] : ['--static-only'])];
    const auditCleanRes = runBin(auditCleanArgs, tmpDir);
    assert.equal(auditCleanRes.exitCode, 0, auditCleanRes.stdout || auditCleanRes.stderr);
    const cleanReport = JSON.parse(auditCleanRes.stdout);
    assert.equal(cleanReport.schemaVersion, '1.0.0');
    assert.equal(cleanReport.passed, true);

    const badHtmlPath = path.join(tmpDir, 'bad-audit.html');
    await fs.writeFile(
      badHtmlPath,
      '<!doctype html><html><body style="color: #123456; background: #abcdef;"><p>原型演示 Lorem ipsum</p></body></html>\n',
      'utf8'
    );
    const auditBadRes = runBin(['audit', badHtmlPath, '--static-only', '--json'], tmpDir);
    assert.equal(auditBadRes.exitCode, 1);
    const badReport = JSON.parse(auditBadRes.stdout);
    assert.equal(badReport.passed, false);
    assert.ok(badReport.issues.length >= 1);

    const auditFixPromptRes = runBin(['audit', badHtmlPath, '--static-only', '--fix-prompt'], tmpDir);
    assert.equal(auditFixPromptRes.exitCode, 1);
    assert.match(auditFixPromptRes.stdout, /R001|R046|R004/);

    const auditMissingRes = runBin(['audit', 'does-not-exist.html', '--static-only'], tmpDir);
    assert.equal(auditMissingRes.exitCode, 2);

    // 9. upgrade refreshes managed runtime & css while preserving config, team-rules, tokensOverride, custom HTML
    await fs.writeFile(path.join(tmpDir, 'src/runtime/sc-runtime.js'), '// stale runtime\n', 'utf8');
    const upgradeRes = runBin(['upgrade', '--json'], tmpDir);
    assert.equal(upgradeRes.exitCode, 0, upgradeRes.stderr);

    const upgradedRuntime = await fs.readFile(path.join(tmpDir, 'src/runtime/sc-runtime.js'), 'utf8');
    assert.notEqual(upgradedRuntime, '// stale runtime\n');
    assert.match(upgradedRuntime, /EscStack/);

    const postUpgradeTokens = await fs.readFile(path.join(tmpDir, 'src/styles/tokens.css'), 'utf8');
    assert.match(postUpgradeTokens, /--sc-custom-gap:\s*18px;/);
    assert.equal(await fs.readFile(path.join(tmpDir, '.speccraft/team-rules.md'), 'utf8'), customTeamRules);
    assert.equal(await fs.readFile(customPagePath, 'utf8'), themedCustomHtml);
    assert.equal(await fs.readFile(aiRulesPath, 'utf8'), themedAiRules);
  } finally {
    await fs.rm(tmpDir, { recursive: true, force: true });
  }
});

test('Track B react-tailwind init and component snippet export', async () => {
  const tmpDir = await fs.mkdtemp(path.join(os.tmpdir(), 'speccraft-cli-react-'));
  const schema = JSON.parse(await fs.readFile(CONFIG_SCHEMA_PATH, 'utf8'));

  try {
    const initRes = runBin([
      'init',
      '.',
      '--name',
      'react-admin',
      '--style',
      'minimal-bw',
      '--target',
      'react-tailwind',
      '--json'
    ], tmpDir);
    assert.equal(initRes.exitCode, 0, initRes.stderr);

    const config = JSON.parse(await fs.readFile(path.join(tmpDir, 'speccraft.config.json'), 'utf8'));
    assertObjectMatchesSchema(config, schema);
    assert.equal(config.target, 'react-tailwind');
    assert.equal(config.style, 'minimal-bw');

    await fs.access(path.join(tmpDir, 'src/styles/tailwind.theme.css'));
    await fs.access(path.join(tmpDir, 'src/styles/tokens.json'));
    await fs.access(path.join(tmpDir, 'src/contracts/useEscStack.ts'));
    await fs.access(path.join(tmpDir, 'src/contracts/CustomSelect.tsx'));
    await fs.access(path.join(tmpDir, 'src/contracts/RowActions.tsx'));
    await fs.access(path.join(tmpDir, 'src/App.tsx'));

    const initData = JSON.parse(initRes.stdout);
    assert.equal(await fs.realpath(initData.aiRulesPath), await fs.realpath(path.join(tmpDir, 'AI_RULES.md')));
    assert.ok(initData.files.includes('AI_RULES.md'));
    const aiRules = await fs.readFile(initData.aiRulesPath, 'utf8');
    assert.ok(aiRules.trimEnd().split(/\r?\n/).length <= 80);
    assert.match(aiRules, /当前风格.*minimal-bw/);
    assert.match(aiRules, /react-tailwind.*src\/App\.tsx/);
    for (const file of ['styles/tokens.css', 'styles/tailwind.theme.css', 'styles/tokens.json',
      'contracts/useEscStack.ts', 'contracts/CustomSelect.tsx', 'contracts/RowActions.tsx']) {
      assert.ok(aiRules.includes(`src/${file}`));
    }
    for (const rule of CORE_FIRST_PASS_RULES) {
      assert.ok(aiRules.includes(`${rule.index}. **[${rule.tag}]** ${rule.text}`));
    }
    assert.ok(aiRules.includes('speccraft audit src --static-only --fix-prompt'));
    assert.ok(aiRules.includes('speccraft audit http://localhost:5173 --runtime --fix-prompt'));

    const promptRes = runBin(['prompt', '--json'], tmpDir);
    assert.equal(promptRes.exitCode, 0, promptRes.stderr);
    const promptData = JSON.parse(promptRes.stdout);
    assert.equal(promptData.target, 'react-tailwind');
    assert.equal(promptData.template, null);
    assert.equal(promptData.auditCommand, 'speccraft audit src --static-only --fix-prompt');
    assert.ok(promptData.prompt.trimEnd().split(/\r?\n/).length <= 40);
    assert.deepEqual(promptData.coreRules, CORE_FIRST_PASS_RULES);

    const addReactRes = runBin(['add', 'modal', 'button', '--target', 'react-tailwind', '--json'], tmpDir);
    assert.equal(addReactRes.exitCode, 0, addReactRes.stderr);
    const added = JSON.parse(addReactRes.stdout);
    assert.equal(added.added.length, 2);
    await fs.access(path.join(tmpDir, 'src/components/Button.tsx'));
    await fs.access(path.join(tmpDir, 'src/components/Modal.tsx'));

    // Verify new expanded React snippets (e.g. ai-approval, search-bar)
    const addMoreReact = runBin(['add', 'ai-approval', 'search-bar', '--target', 'react-tailwind', '--json'], tmpDir);
    assert.equal(addMoreReact.exitCode, 0, addMoreReact.stderr);
    const approvalCode = await fs.readFile(path.join(tmpDir, 'src/components/AiApproval.tsx'), 'utf8');
    assert.match(approvalCode, /AiApprovalCard/);
  } finally {
    await fs.rm(tmpDir, { recursive: true, force: true });
  }
});

test('AI rules and kickoff prompts share 15 rules and respect line budgets across tracks and styles', () => {
  assert.equal(CORE_FIRST_PASS_RULES.length, 15);
  assert.deepEqual(CORE_FIRST_PASS_RULES.map((rule) => rule.index), Array.from({ length: 15 }, (_, i) => i + 1));
  for (const styleId of CANONICAL_STYLES) {
    for (const target of ['html', 'react-tailwind']) {
      const options = { projectName: 'ops-console', styleId, target,
        templateId: target === 'html' ? 'list-detail-workbench' : null };
      const markdown = buildAiRulesMarkdown(options);
      assert.ok(markdown.trimEnd().split(/\r?\n/).length <= 80);
      for (const hasConfig of [true, false]) {
        const prompt = buildStarterPrompt({ ...options, hasConfig });
        assert.ok(prompt.trimEnd().split(/\r?\n/).length <= 40);
        for (const rule of CORE_FIRST_PASS_RULES) {
          assert.ok(markdown.includes(`${rule.index}. **[${rule.tag}]** ${rule.text}`));
          assert.ok(prompt.includes(`${rule.index}. [${rule.tag}] ${rule.text}`));
        }
      }
    }
  }
  assert.equal(getAuditCommand('html', 'app views/'), "speccraft audit 'app views/index.html' --runtime --fix-prompt");
  assert.equal(getAuditCommand('react-tailwind', 'app views/'), "speccraft audit 'app views' --static-only --fix-prompt");
});

test('prompt without config uses defaults or flags and prints a copy-ready init command', async () => {
  const tmpDir = await fs.mkdtemp(path.join(os.tmpdir(), 'speccraft-cli-prompt '));
  try {
    const defaults = runBin(['prompt', '--json'], tmpDir);
    assert.equal(defaults.exitCode, 0, defaults.stderr);
    const data = JSON.parse(defaults.stdout);
    assert.equal(data.hasConfig, false);
    assert.equal(data.configPath, null);
    assert.equal(data.projectName, path.basename(tmpDir));
    assert.equal(data.style, 'crafted-studio-blue');
    assert.equal(data.template, 'list-detail-workbench');
    assert.equal(data.target, 'html');
    assert.equal(data.aiRulesFile, 'AI_RULES.md');
    assert.equal(data.coreRulesCount, 15);
    assert.deepEqual(data.coreRules, CORE_FIRST_PASS_RULES);
    assert.ok(data.prompt.includes('speccraft init .'));
    assert.ok(data.prompt.includes('speccraft audit src/index.html --runtime --fix-prompt'));
    const text = runBin(['prompt'], tmpDir);
    assert.equal(text.exitCode, 0, text.stderr);
    assert.equal(text.stdout.trimEnd(), data.prompt);
    assert.ok(text.stdout.trimEnd().split(/\r?\n/).length <= 40);
    for (const rule of CORE_FIRST_PASS_RULES) {
      assert.ok(text.stdout.includes(`${rule.index}. [${rule.tag}] ${rule.text}`));
    }
    assert.deepEqual(await fs.readdir(tmpDir), [], 'prompt must not write files');

    for (const args of [
      ['--style', 'not-a-style'], ['--template', 'not-a-template'],
      ['--target', 'vue'], ['--accent', 'not-an-accent'], ['--unknown'], ['--name'], ['extra']
    ]) {
      const invalid = runBin(['prompt', ...args], tmpDir);
      assert.equal(invalid.exitCode, 2, `${args.join(' ')}: ${invalid.stdout}`);
      assert.match(invalid.stderr, /Error:/);
    }

    const projectName = "Ops Team's $HOME";
    const flags = ['--name', projectName, '--style', 'light-float-blue', '--template', 'rule-config-form'];
    const explicit = runBin(['prompt', ...flags, '--json'], tmpDir);
    assert.equal(explicit.exitCode, 0, explicit.stderr);
    const selected = JSON.parse(explicit.stdout);
    assert.equal(selected.projectName, projectName);
    assert.equal(selected.style, 'crafted-studio-blue');
    assert.equal(selected.accent, 'sky');
    assert.equal(selected.aliasMatched, 'light-float-blue');
    assert.equal(selected.template, 'rule-config-form');
    assert.deepEqual(await fs.readdir(tmpDir), []);

    const initCommand = selected.prompt.match(/先执行 `([^`]+)`/);
    assert.ok(initCommand, 'cold-start prompt must contain an init command');
    const localInit = initCommand[1].replace(/^speccraft\b/, `"${process.execPath}" "${BIN_PATH}"`);
    execFileSync('/bin/sh', ['-c', localInit], { cwd: tmpDir, encoding: 'utf8', stdio: 'pipe' });
    const config = JSON.parse(await fs.readFile(path.join(tmpDir, 'speccraft.config.json'), 'utf8'));
    assert.equal(config.projectName, projectName, 'copying the command must preserve spaces, quotes and dollar signs');
    assert.equal(config.style, selected.style);
    assert.equal(config.accent, selected.accent);
    assert.equal(config.template, selected.template);
  } finally {
    await fs.rm(tmpDir, { recursive: true, force: true });
  }
});

test('prompt reads parent config, supports overrides, and never rewrites project files', async () => {
  const tmpDir = await fs.mkdtemp(path.join(os.tmpdir(), 'speccraft-cli-prompt-config-'));
  try {
    const init = runBin(['init', '.', '--name', 'ops-console', '--style', 'crafted-studio-blue',
      '--accent', 'emerald', '--template', 'ops-monitoring-dashboard'], tmpDir);
    assert.equal(init.exitCode, 0, init.stderr);
    assert.match(init.stdout, /AI_RULES\.md/);
    assert.match(init.stdout, /speccraft prompt/);
    const configPath = path.join(tmpDir, 'speccraft.config.json');
    const config = JSON.parse(await fs.readFile(configPath, 'utf8'));
    config.build.entryDir = 'app/views';
    const configText = `${JSON.stringify(config, null, 2)}\n`;
    await fs.writeFile(configPath, configText, 'utf8');
    const aiRules = await fs.readFile(path.join(tmpDir, 'AI_RULES.md'), 'utf8');
    const nestedDir = path.join(tmpDir, 'src/features');
    await fs.mkdir(nestedDir, { recursive: true });

    const detected = runBin(['prompt', '--json'], nestedDir);
    assert.equal(detected.exitCode, 0, detected.stderr);
    const data = JSON.parse(detected.stdout);
    assert.equal(data.hasConfig, true);
    assert.equal(await fs.realpath(data.configPath), await fs.realpath(configPath));
    assert.equal(data.projectName, 'ops-console');
    assert.equal(data.style, 'crafted-studio-blue');
    assert.equal(data.accent, 'emerald');
    assert.equal(data.template, 'ops-monitoring-dashboard');
    assert.equal(data.auditCommand, 'speccraft audit app/views/index.html --runtime --fix-prompt');
    assert.deepEqual(data.lockedFiles, ['app/views/styles/tokens.css', 'app/views/styles/components.css',
      'app/views/runtime/sc-runtime.js']);
    assert.doesNotMatch(data.prompt, /speccraft init \./);
    assert.deepEqual(data.coreRules, CORE_FIRST_PASS_RULES);
    assert.ok(data.prompt.trimEnd().split(/\r?\n/).length <= 40);

    const overridden = runBin(['prompt', '--name', 'overridden-console', '--style', 'minimal-bw',
      '--template', 'rule-config-form', '--json'], nestedDir);
    assert.equal(overridden.exitCode, 0, overridden.stderr);
    const overrideData = JSON.parse(overridden.stdout);
    assert.equal(overrideData.projectName, 'overridden-console');
    assert.equal(overrideData.style, 'minimal-bw');
    assert.equal(overrideData.accent, 'ink', 'overriding style must not inherit an incompatible config accent');
    assert.equal(overrideData.template, 'rule-config-form');

    const explicitAccent = runBin(['prompt', '--style', 'minimal-bw', '--accent', 'blue', '--json'], nestedDir);
    assert.equal(explicitAccent.exitCode, 0, explicitAccent.stderr);
    assert.equal(JSON.parse(explicitAccent.stdout).accent, 'blue');
    const react = runBin(['prompt', '--target', 'react-tailwind', '--json'], nestedDir);
    assert.equal(react.exitCode, 0, react.stderr);
    const reactData = JSON.parse(react.stdout);
    assert.equal(reactData.target, 'react-tailwind');
    assert.equal(reactData.template, null);
    assert.equal(reactData.auditCommand, 'speccraft audit app/views --static-only --fix-prompt');
    assert.ok(reactData.lockedFiles.includes('app/views/contracts/CustomSelect.tsx'));
    assert.equal(await fs.readFile(configPath, 'utf8'), configText);
    assert.equal(await fs.readFile(path.join(tmpDir, 'AI_RULES.md'), 'utf8'), aiRules);
    assert.deepEqual(await fs.readdir(nestedDir), []);
  } finally {
    await fs.rm(tmpDir, { recursive: true, force: true });
  }
});

test('Remote Registry hot-refresh via --registry-url', async () => {
  const registryDist = path.join(MONOREPO_ROOT, 'packages/registry/dist');
  const server = http.createServer(async (req, res) => {
    const urlPath = (req.url || '/').split('?')[0].replace(/^\/+/, '');
    const filePath = path.resolve(registryDist, urlPath);
    if (!filePath.startsWith(registryDist)) {
      res.writeHead(403).end();
      return;
    }
    try {
      const content = await fs.readFile(filePath);
      res.writeHead(200, { 'Content-Type': filePath.endsWith('.json') ? 'application/json' : 'text/css' });
      res.end(content);
    } catch {
      res.writeHead(404).end();
    }
  });

  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const { port } = server.address();
  const baseUrl = `http://127.0.0.1:${port}`;
  const tmpDir = await fs.mkdtemp(path.join(os.tmpdir(), 'speccraft-cli-remote-'));

  try {
    const remoteList = await runBinAsync(['list', 'styles', '--registry-url', baseUrl, '--json'], tmpDir);
    assert.equal(remoteList.exitCode, 0, remoteList.stderr);
    assert.equal(JSON.parse(remoteList.stdout).count, 3);

    const initRes = await runBinAsync(['init', '.', '--name', 'remote-upgrade-demo', '--style', 'crafted-studio-blue'], tmpDir);
    assert.equal(initRes.exitCode, 0, initRes.stderr);

    const configPath = path.join(tmpDir, 'speccraft.config.json');
    const cfg = JSON.parse(await fs.readFile(configPath, 'utf8'));
    cfg.tokensOverride = { '--sc-remote-keep': '24px' };
    await fs.writeFile(configPath, `${JSON.stringify(cfg, null, 2)}\n`, 'utf8');
    await fs.writeFile(path.join(tmpDir, 'src/styles/tokens.css'), '/* stale */\n', 'utf8');

    const upgRes = await runBinAsync(['upgrade', '--registry-url', baseUrl, '--json'], tmpDir);
    assert.equal(upgRes.exitCode, 0, upgRes.stderr);
    const upgData = JSON.parse(upgRes.stdout);
    assert.equal(upgData.registryUrl, baseUrl);

    const refreshedCss = await fs.readFile(path.join(tmpDir, 'src/styles/tokens.css'), 'utf8');
    assert.match(refreshedCss, /--brand:/);
    assert.match(refreshedCss, /--sc-remote-keep:\s*24px;/);
  } finally {
    await fs.rm(tmpDir, { recursive: true, force: true });
    server.closeAllConnections?.();
    await new Promise((resolve) => server.close(resolve));
  }
});

test('Zero-dependency MCP stdio server responds cleanly to initialize, tools/list, and tools/call', async () => {
  const mcpBin = path.join(CLI_PKG_DIR, 'bin/speccraft-mcp.js');
  const child = spawn(process.execPath, [mcpBin], { stdio: ['pipe', 'pipe', 'pipe'] });

  const lines = [];
  let buf = '';
  child.stdout.on('data', (chunk) => {
    buf += String(chunk);
    const parts = buf.split('\n');
    buf = parts.pop() || '';
    for (const p of parts) {
      if (p.trim()) lines.push(JSON.parse(p));
    }
  });

  const sendReq = (id, method, params) => {
    child.stdin.write(`${JSON.stringify({ jsonrpc: '2.0', id, method, params })}\n`);
  };

  sendReq(1, 'initialize', { protocolVersion: '2024-11-05', clientInfo: { name: 'test', version: '1.0' } });
  sendReq(2, 'tools/list', {});
  sendReq(3, 'tools/call', { name: 'speccraft_list', arguments: { topic: 'styles' } });
  sendReq(4, 'tools/call', { name: 'speccraft_get_component', arguments: { id: 'ai-approval' } });
  sendReq(5, 'tools/call', {
    name: 'speccraft_audit',
    arguments: { target: '<p>原型演示</p>', isRawSource: true, mode: 'static' }
  });

  await new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error('MCP server timeout')), 8000);
    const iv = setInterval(() => {
      if (lines.length >= 5) {
        clearTimeout(timer);
        clearInterval(iv);
        resolve();
      }
    }, 25);
  });

  child.stdin.end();
  child.kill('SIGTERM');

  const byId = new Map(lines.map((m) => [m.id, m]));
  assert.equal(byId.get(1).result.serverInfo.name, 'speccraft-mcp');
  assert.equal(byId.get(2).result.tools.length, 6);

  const listPayload = JSON.parse(byId.get(3).result.content[0].text);
  assert.equal(listPayload.count, 3);

  const compPayload = JSON.parse(byId.get(4).result.content[0].text);
  assert.match(compPayload.reactSnippetCode, /AiApprovalCard/);

  const auditPayload = JSON.parse(byId.get(5).result.content[0].text);
  assert.equal(auditPayload.exitCode, 1);
  assert.ok(auditPayload.issues.some((i) => i.ruleId === 'R001'));
});
