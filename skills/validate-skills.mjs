#!/usr/bin/env node
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import { CANONICAL_STYLES, CORE_FIRST_PASS_RULES, buildAiRulesMarkdown,
  buildStarterPrompt, getAuditCommand, getLockedBaseFiles } from '../packages/cli/src/core-rules.mjs';

const SKILLS_DIR = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(SKILLS_DIR, '..');
const CONTRACTS_DIR = path.join(REPO_ROOT, 'contracts');

const REQUIRED_SKILLS = [
  'speccraft-prototype',
  'speccraft-engineering',
  'speccraft-audit-gate'
];

const REQUIRED_FILES = [
  'README.md',
  'INSTALL.md',
  'validate-skills.mjs',
  'speccraft-prototype/SKILL.md',
  'speccraft-prototype/references/dom-checklist.md',
  'speccraft-engineering/SKILL.md',
  'speccraft-engineering/references/token-formats.md',
  'speccraft-audit-gate/SKILL.md',
  'speccraft-audit-gate/references/exit-codes-and-rules.md',
  'integrations/claude-code/CLAUDE.md.template',
  'integrations/claude-code/settings.hooks.sample.json',
  'integrations/codex-cursor/AGENTS.md.template',
  'integrations/codex-cursor/speccraft.mdc.template',
  'integrations/workbuddy/README.md'
];

const VALID_CLI_COMMANDS = new Set([
  'init',
  'list',
  'add',
  'theme',
  'export',
  'build',
  'audit',
  'upgrade',
  'prompt',
  'help'
]);

const VALID_EXPORT_FORMATS = new Set(['css-vars', 'tailwind-v4', 'w3c-json', 'all']);

let passCount = 0;
let failCount = 0;

function pass(message) {
  passCount += 1;
  console.log(`  [PASS] ${message}`);
}

function fail(message) {
  failCount += 1;
  console.error(`  [FAIL] ${message}`);
}

function check(message, verify) {
  try {
    verify();
    pass(message);
  } catch (err) {
    fail(`${message}: ${err.message}`);
  }
}

function parseYamlFrontmatter(content) {
  const match = content.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
  if (!match) {
    return null;
  }
  const fields = {};
  for (const line of match[1].split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#') || trimmed.startsWith('-')) {
      continue;
    }
    const idx = line.indexOf(':');
    if (idx === -1) {
      continue;
    }
    const key = line.slice(0, idx).trim();
    const val = line.slice(idx + 1).trim();
    fields[key] = val;
  }
  return fields;
}

function collectMarkdownFiles(dir) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...collectMarkdownFiles(full));
    } else if (/\.(md|mdc|template)$/i.test(entry.name)) {
      results.push(full);
    }
  }
  return results.sort();
}

function main() {
  console.log('=== SpecCraft Skills & Integrations Validation ===\n');

  const catalog = JSON.parse(
    fs.readFileSync(path.join(CONTRACTS_DIR, 'catalog-alignment.json'), 'utf8')
  );
  const auditSchema = JSON.parse(
    fs.readFileSync(path.join(CONTRACTS_DIR, 'audit-report.schema.json'), 'utf8')
  );

  const validStyleIds = new Set([
    ...catalog.styles.map((s) => s.id),
    ...Object.keys(catalog.legacyStyleAliases || {})
  ]);
  const validTemplateIds = new Set(catalog.templates.map((t) => t.id));
  const validRuleIds = new Set(catalog.rules.map((r) => r.id));
  const validComponentIds = new Set(catalog.components.map((c) => c.id));
  const expectedExitCodes = auditSchema.properties?.exitCode?.enum || [0, 1, 2];

  // 1. Required files check
  console.log('1. Checking required files in skills/:');
  for (const rel of REQUIRED_FILES) {
    const full = path.join(SKILLS_DIR, rel);
    if (fs.existsSync(full) && fs.readFileSync(full, 'utf8').trim().length > 0) {
      pass(`Exists & non-empty: skills/${rel}`);
    } else {
      fail(`Missing or empty file: skills/${rel}`);
    }
  }

  // 2. Frontmatter & progressive disclosure size check for the 3 Skills
  console.log('\n2. Validating SKILL.md YAML frontmatter & progressive disclosure:');
  for (const skillName of REQUIRED_SKILLS) {
    const skillPath = path.join(SKILLS_DIR, skillName, 'SKILL.md');
    const content = fs.readFileSync(skillPath, 'utf8');
    const lineCount = content.split(/\r?\n/).length;
    const fm = parseYamlFrontmatter(content);

    if (!fm) {
      fail(`Missing YAML frontmatter in skills/${skillName}/SKILL.md`);
      continue;
    }
    if (fm.name !== skillName) {
      fail(`Frontmatter name "${fm.name}" !== directory name "${skillName}"`);
    } else {
      pass(`Frontmatter name matches directory: ${skillName}`);
    }

    if (!fm.description || fm.description.length < 15) {
      fail(`Frontmatter description missing or too short in ${skillName}/SKILL.md`);
    } else {
      pass(`Frontmatter description valid (${fm.description.length} chars): ${skillName}`);
    }

    const lineLimit = skillName === 'speccraft-prototype' ? 80 : 180;
    if (lineCount > lineLimit) {
      fail(`${skillName}/SKILL.md exceeds progressive disclosure cap (${lineCount} lines > ${lineLimit})`);
    } else {
      pass(`Progressive disclosure line budget OK (${lineCount} lines): ${skillName}`);
    }
  }

  // 3. Cross-check referenced IDs, CLI commands, flags, and exit codes across all markdown/templates
  console.log('\n3. Cross-checking style/template/component/rule IDs & CLI commands against contracts/:');
  const docFiles = collectMarkdownFiles(SKILLS_DIR);
  const badRefs = [];

  for (const file of docFiles) {
    const rel = path.relative(REPO_ROOT, file);
    const content = fs.readFileSync(file, 'utf8');

    // Check explicit --style <id> (ignoring placeholders like <id>, <styleId>)
    for (const m of content.matchAll(/--style\s+([a-z0-9-]+)/g)) {
      if (!validStyleIds.has(m[1])) {
        badRefs.push(`${rel}: unknown style ID "${m[1]}"`);
      }
    }

    // Check explicit --template <id> (ignoring placeholders)
    for (const m of content.matchAll(/--template\s+([a-z0-9-]+)/g)) {
      if (!validTemplateIds.has(m[1])) {
        badRefs.push(`${rel}: unknown template ID "${m[1]}"`);
      }
    }

    // Check explicit --format <fmt>
    for (const m of content.matchAll(/--format\s+([a-z0-9-]+)/g)) {
      if (!VALID_EXPORT_FORMATS.has(m[1])) {
        badRefs.push(`${rel}: unknown export format "${m[1]}"`);
      }
    }

    // Check `speccraft <subcommand>` invocations
    for (const m of content.matchAll(/\bspeccraft\s+([a-z][a-z0-9-]*)/g)) {
      const cmd = m[1];
      if (!VALID_CLI_COMMANDS.has(cmd)) {
        badRefs.push(`${rel}: unknown CLI subcommand "speccraft ${cmd}"`);
      }
    }

    // Check `speccraft add <ids...> --target` invocations
    for (const m of content.matchAll(/\bspeccraft\s+add\s+([a-z0-9-\s]+?)(?:\s+--|$)/gm)) {
      for (const compId of m[1].trim().split(/\s+/)) {
        if (!compId || compId.startsWith('<') || compId.startsWith('-')) {
          continue;
        }
        if (!validComponentIds.has(compId)) {
          badRefs.push(`${rel}: unknown component ID "${compId}" in speccraft add`);
        }
      }
    }

    // Check rule IDs R001..R106
    for (const m of content.matchAll(/\b(R\d{3})\b/g)) {
      if (!validRuleIds.has(m[1])) {
        badRefs.push(`${rel}: unknown rule ID "${m[1]}"`);
      }
    }

    // Reject stale naming leftovers
    if (content.includes('customForbiddenTerms') || content.includes('saas-workbench') || content.includes('swiss-precision')
      || /15 isomorphic CSS skins|其余\s*91\s*条/.test(content)) {
      badRefs.push(`${rel}: contains deprecated/invalid contract identifier`);
    }
  }

  if (badRefs.length === 0) {
    pass(`All style, template, component, rule IDs & CLI subcommands in ${docFiles.length} doc/template files align with contracts/`);
  } else {
    for (const err of badRefs) {
      fail(err);
    }
  }

  // Verify audit-gate references exact exit codes 0 / 1 / 2
  const auditGateText = fs.readFileSync(
    path.join(SKILLS_DIR, 'speccraft-audit-gate/SKILL.md'),
    'utf8'
  );
  const missingCodes = expectedExitCodes.filter((code) => !new RegExp(`\`${code}\``).test(auditGateText));
  if (missingCodes.length === 0) {
    pass(`speccraft-audit-gate documents all audit-report exit codes (${expectedExitCodes.join('/')})`);
  } else {
    fail(`speccraft-audit-gate missing exit code documentation for: ${missingCodes.join(', ')}`);
  }

  // 4. Integration templates & INSTALL.md checks
  console.log('\n4. Validating Agent integration templates & INSTALL.md:');
  const hooksPath = path.join(SKILLS_DIR, 'integrations/claude-code/settings.hooks.sample.json');
  try {
    const hooksJson = JSON.parse(fs.readFileSync(hooksPath, 'utf8'));
    if (Array.isArray(hooksJson?.hooks?.PostToolUse) && Array.isArray(hooksJson?.hooks?.Stop)) {
      pass('settings.hooks.sample.json parses cleanly with PostToolUse and Stop audit hooks');
      for (const event of ['PostToolUse', 'Stop']) {
        check(`${event} hook blocks audit exits 1/2 and spawn failures, allowing only 0`, () => {
          const command = hooksJson.hooks[event][0].hooks[0].command;
          assert.ok(command.startsWith('node -e "') && command.endsWith('"'));
          // Decode the shell's outer double-quoted JavaScript without running a shell.
          const script = command.slice(9, -1).replace(/\\([\\"$`])/g, '$1');
          for (const status of [0, 1, 2, null]) {
            let exitCode = 0;
            let call;
            const stdout = [];
            const input = JSON.stringify({ tool_input: { file_path: 'src/order details.html' } });
            const fakeFs = {
              existsSync: () => true,
              readFileSync: (file) => file === 0 ? input : JSON.stringify({ target: 'html', build: { entryDir: 'src' } })
            };
            const fakeCp = { spawnSync: (bin, args, options) => {
              call = { bin, args, options };
              return { status, stdout: 'audit result', stderr: '' };
            } };
            const stop = {};
            try {
              vm.runInNewContext(script, {
                require: (id) => id === 'fs' ? fakeFs : fakeCp,
                process: { execPath: process.execPath, stderr: { write: (text) => stdout.push(text) },
                  exit: (code) => { exitCode = code; throw stop; } }
              });
            } catch (err) {
              if (err !== stop) throw err;
            }
            assert.ok(call, 'hook must invoke the auditor');
            assert.notEqual(call.options?.shell, true, 'audit arguments must not be shell-interpolated');
            assert.ok(call.args.includes('--fix-prompt'));
            assert.ok(call.args.includes(event === 'Stop' ? '--runtime' : '--static-only'));
            if (event === 'PostToolUse') assert.ok(call.args.includes('src/order details.html'));
            assert.equal(exitCode, status === 0 ? 0 : 2);
            if (status !== 0) assert.ok(stdout.length > 0, 'blocked audit must surface repair output');
          }
        });
      }
    } else {
      fail('settings.hooks.sample.json missing hooks.PostToolUse or hooks.Stop');
    }
  } catch (err) {
    fail(`Invalid JSON in settings.hooks.sample.json: ${err.message}`);
  }

  const mdcPath = path.join(SKILLS_DIR, 'integrations/codex-cursor/speccraft.mdc.template');
  const mdcFm = parseYamlFrontmatter(fs.readFileSync(mdcPath, 'utf8'));
  if (mdcFm && mdcFm.description && fs.readFileSync(mdcPath, 'utf8').includes('globs:')) {
    pass('speccraft.mdc.template has valid Cursor MDC frontmatter');
  } else {
    fail('speccraft.mdc.template missing description or globs frontmatter');
  }

  const installText = fs.readFileSync(path.join(SKILLS_DIR, 'INSTALL.md'), 'utf8');
  if (installText.includes('一句') && installText.includes('speccraft init') && installText.includes('speccraft audit')) {
    pass('INSTALL.md contains end-user cold-start prompt and CLI bootstrap flow');
  } else {
    fail('INSTALL.md missing required cold-start prompt content');
  }

  // 5. Hot/cold entry points and shared generation contracts
  console.log('\n5. Validating hot/cold rule entries and generated output budgets:');
  const entryFiles = [
    ...REQUIRED_SKILLS.map((name) => `${name}/SKILL.md`),
    'integrations/claude-code/CLAUDE.md.template',
    'integrations/codex-cursor/AGENTS.md.template',
    'integrations/codex-cursor/speccraft.mdc.template',
    'integrations/workbuddy/README.md', 'README.md', 'INSTALL.md'
  ];
  for (const rel of entryFiles) {
    check(`Cold-start entry and second-line lookup: skills/${rel}`, () => {
      const content = fs.readFileSync(path.join(SKILLS_DIR, rel), 'utf8');
      for (const marker of ['AI_RULES.md', 'speccraft prompt', '15', '二线自动兜底库', 'speccraft list rules --query']) {
        assert.ok(content.includes(marker), `missing ${marker}`);
      }
      if (rel.startsWith('integrations/')) {
        assert.ok(content.trimEnd().split(/\r?\n/).length <= 50, 'integration entry exceeds 50 lines');
        assert.ok(content.includes('speccraft init'));
        assert.ok(content.includes('speccraft audit src/index.html --runtime --fix-prompt'));
      }
    });
  }
  check('Cursor rule is active at cold start, including AI_RULES.md', () => {
    const content = fs.readFileSync(mdcPath, 'utf8');
    assert.equal(mdcFm.alwaysApply, 'true');
    assert.ok(content.includes('"AI_RULES.md"'));
  });
  check('15 shared core rules align with canonical styles and rule IDs', () => {
    assert.deepEqual(CANONICAL_STYLES, catalog.styles.map((style) => style.id));
    assert.equal(CORE_FIRST_PASS_RULES.length, 15);
    assert.deepEqual(CORE_FIRST_PASS_RULES.map((rule) => rule.index), Array.from({ length: 15 }, (_, i) => i + 1));
    for (const rule of CORE_FIRST_PASS_RULES) {
      assert.ok(rule.text.trim());
      for (const id of rule.ruleIds) assert.ok(validRuleIds.has(id), `unknown core rule ${id}`);
    }
  });
  for (const styleId of CANONICAL_STYLES) {
    for (const target of ['html', 'react-tailwind']) {
      check(`Shared text, audit commands and budgets (80/40 lines): ${styleId}/${target}`, () => {
        const options = { projectName: 'ops-console', styleId, target,
          templateId: target === 'html' ? catalog.templates[0].id : null };
        const markdown = buildAiRulesMarkdown(options);
        assert.ok(markdown.trimEnd().split(/\r?\n/).length <= 80);
        assert.equal((markdown.match(/^\d+\. \*\*\[/gm) || []).length, 15);
        assert.ok(markdown.includes('二线自动兜底库'));
        assert.ok(markdown.includes('speccraft list rules --query'));
        assert.ok(markdown.includes(getAuditCommand(target)));
        for (const file of getLockedBaseFiles(target)) assert.ok(markdown.includes(file));
        for (const hasConfig of [true, false]) {
          const prompt = buildStarterPrompt({ ...options, hasConfig });
          assert.ok(prompt.trimEnd().split(/\r?\n/).length <= 40);
          assert.ok(prompt.includes(getAuditCommand(target)));
          assert.equal(prompt.includes('先执行 `speccraft init .'), !hasConfig);
          for (const rule of CORE_FIRST_PASS_RULES) {
            assert.ok(markdown.includes(`${rule.index}. **[${rule.tag}]** ${rule.text}`));
            assert.ok(prompt.includes(`${rule.index}. [${rule.tag}] ${rule.text}`));
          }
        }
      });
    }
  }

  console.log(`\nSummary: ${passCount} passed, ${failCount} failed.`);
  if (failCount > 0) {
    process.exit(1);
  }
}

main();
