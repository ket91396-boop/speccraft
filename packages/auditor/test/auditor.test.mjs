import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

import {
  auditFull,
  auditRuntime,
  auditStatic,
  buildFixPrompt,
  formatAuditReport
} from '../src/index.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PACKAGE_ROOT = path.resolve(__dirname, '..');
const REPO_ROOT = path.resolve(PACKAGE_ROOT, '../..');
const VIOLATION_HTML = path.join(__dirname, 'fixtures/violation.html');
const COMPLIANT_HTML = path.join(__dirname, 'fixtures/compliant.html');
const BIN_PATH = path.join(PACKAGE_ROOT, 'bin/audit.js');

function resolveRef(rootSchema, ref) {
  const key = ref.slice('#/$defs/'.length);
  return rootSchema.$defs[key];
}

function validateAgainstSchema(value, rawSchema, rootSchema, ptr) {
  const schema = rawSchema.$ref ? resolveRef(rootSchema, rawSchema.$ref) : rawSchema;
  if (schema.const !== undefined) assert.equal(value, schema.const, `${ptr} const mismatch`);
  if (schema.enum) assert.ok(schema.enum.includes(value), `${ptr}=${value} not in enum`);
  if (schema.type === 'string') {
    assert.equal(typeof value, 'string', `${ptr} must be string`);
    if (schema.minLength !== undefined) assert.ok(value.length >= schema.minLength);
    if (schema.pattern) assert.ok(new RegExp(schema.pattern).test(value), `${ptr}=${value} failed pattern`);
    if (schema.format === 'date-time') assert.ok(!Number.isNaN(Date.parse(value)));
  } else if (schema.type === 'integer') {
    assert.ok(Number.isInteger(value), `${ptr} must be integer`);
    if (schema.minimum !== undefined) assert.ok(value >= schema.minimum);
  } else if (schema.type === 'boolean') {
    assert.equal(typeof value, 'boolean', `${ptr} must be boolean`);
  } else if (schema.type === 'array') {
    assert.ok(Array.isArray(value), `${ptr} must be array`);
    if (schema.items) value.forEach((v, i) => validateAgainstSchema(v, schema.items, rootSchema, `${ptr}[${i}]`));
  } else if (schema.type === 'object') {
    assert.ok(value && typeof value === 'object' && !Array.isArray(value), `${ptr} must be object`);
    const props = schema.properties || {};
    for (const k of schema.required || []) {
      assert.ok(Object.prototype.hasOwnProperty.call(value, k), `${ptr} missing required ${k}`);
    }
    for (const [k, v] of Object.entries(value)) {
      if (Object.prototype.hasOwnProperty.call(props, k)) {
        validateAgainstSchema(v, props[k], rootSchema, `${ptr}.${k}`);
      } else if (schema.additionalProperties === false) {
        assert.fail(`${ptr} contains disallowed key ${k}`);
      }
    }
  }
}

const AUDIT_SCHEMA = JSON.parse(
  fs.readFileSync(path.join(REPO_ROOT, 'contracts/audit-report.schema.json'), 'utf8')
);

test('auditStatic detects all seeded violations in violation.html while ignoring data-sc-ignore-audit regions', async () => {
  const report = await auditStatic(VIOLATION_HTML);
  validateAgainstSchema(report, AUDIT_SCHEMA, AUDIT_SCHEMA, 'static-violation');

  assert.equal(report.passed, false);
  assert.equal(report.exitCode, 1);

  const detectedRules = new Set(report.issues.map((i) => i.ruleId));
  for (const expectedRule of [
    'sc-app-contract',
    'sc-runtime-loaded',
    'R001',
    'R003',
    'R004',
    'R005',
    'R006',
    'R007',
    'R011',
    'R015',
    'R017',
    'R018',
    'R019',
    'R022',
    'R040',
    'R041',
    'R046',
    'R073',
    'R078',
    'R084',
    'R087'
  ]) {
    assert.ok(detectedRules.has(expectedRule), `Missing expected static rule detection: ${expectedRule}`);
  }

  // Ensure the ignored region inside violation.html did NOT generate duplicate R001 / R073
  const r001Issues = report.issues.filter((i) => i.ruleId === 'R001');
  assert.equal(r001Issues.length, 1, 'data-sc-ignore-audit region must be skipped by static scanner');
});

test('auditRuntime detects DOM & interaction violations in violation.html over real headless Chrome CDP and saves screenshot', async () => {
  const shotDir = fs.mkdtempSync(path.join(os.tmpdir(), 'sc-auditor-shot-'));
  try {
    const report = await auditRuntime(VIOLATION_HTML, { screenshotDir: shotDir });
    validateAgainstSchema(report, AUDIT_SCHEMA, AUDIT_SCHEMA, 'runtime-violation');

    assert.equal(report.passed, false);
    assert.equal(report.exitCode, 1);
    assert.ok(report.issues.length > 0);
    assert.ok(report.issues[0].screenshotPath && fs.existsSync(report.issues[0].screenshotPath), 'Screenshot must exist on disk');

    const detectedRules = new Set(report.issues.map((i) => i.ruleId));
    for (const expectedRule of [
      'sc-app-contract',
      'sc-style-tokens',
      'sc-runtime-loaded',
      'R023',
      'R024',
      'R028',
      'R029',
      'R036',
      'R037',
      'R039',
      'R042',
      'R043',
      'R078',
      'R082',
      'R084',
      'R089'
    ]) {
      assert.ok(detectedRules.has(expectedRule), `Missing expected runtime rule detection: ${expectedRule}`);
    }
  } finally {
    fs.rmSync(shotDir, { recursive: true, force: true });
  }
});

test('auditFull passes with exitCode 0 on compliant.html (both static and headless runtime)', async () => {
  const shotDir = fs.mkdtempSync(path.join(os.tmpdir(), 'sc-auditor-clean-'));
  try {
    const report = await auditFull(COMPLIANT_HTML, { screenshotDir: shotDir });
    validateAgainstSchema(report, AUDIT_SCHEMA, AUDIT_SCHEMA, 'full-compliant');

    assert.equal(report.passed, true, `Expected compliant.html to pass, got issues: ${JSON.stringify(report.issues)}`);
    assert.equal(report.exitCode, 0);
    assert.equal(report.summary.errorCount, 0);
    assert.ok(fs.readdirSync(shotDir).some((f) => f.endsWith('.png')), 'Screenshot should be captured');
  } finally {
    fs.rmSync(shotDir, { recursive: true, force: true });
  }
});

test('buildFixPrompt, formatAuditReport, and error exitCode 2 work per schema contract', async () => {
  const missingReport = await auditFull(path.join(__dirname, 'fixtures/does-not-exist.html'));
  validateAgainstSchema(missingReport, AUDIT_SCHEMA, AUDIT_SCHEMA, 'missing-target');
  assert.equal(missingReport.exitCode, 2);
  assert.equal(missingReport.passed, false);
  assert.ok(missingReport.toolError);

  const staticBad = await auditStatic(VIOLATION_HTML);
  const runtimeBad = await auditRuntime(VIOLATION_HTML);
  const prompt = buildFixPrompt({
    ...staticBad,
    issues: [...staticBad.issues, ...runtimeBad.issues]
  });
  assert.ok(prompt.includes('R001') && prompt.includes('R018') && prompt.includes('修复建议'));
  assert.ok(prompt.includes('### 样式保真错误（'));
  assert.ok(prompt.includes('### 交互红线错误（'));
  assert.ok(prompt.includes('### 布局/真实感错误（'));
  assert.ok(prompt.includes('选择器：') && prompt.includes('违规实测值：'));
  const md = formatAuditReport(staticBad, 'markdown');
  assert.ok(md.includes('# SpecCraft Audit Report') && md.includes('## FixPrompt'));

  const jsonParsed = JSON.parse(formatAuditReport(staticBad, 'json'));
  validateAgainstSchema(jsonParsed, AUDIT_SCHEMA, AUDIT_SCHEMA, 'formatted-json');
});

test('CLI bin/audit.js exits 0 on compliant.html, 1 on violation.html, and 2 on invalid args', () => {
  const cleanOut = execFileSync('node', [BIN_PATH, COMPLIANT_HTML, '--mode', 'static', '--format', 'json'], {
    encoding: 'utf8'
  });
  const cleanJson = JSON.parse(cleanOut);
  assert.equal(cleanJson.exitCode, 0);

  let failStatus = 0;
  let failOut = '';
  try {
    execFileSync('node', [BIN_PATH, VIOLATION_HTML, '--mode', 'static', '--format', 'json'], {
      encoding: 'utf8'
    });
  } catch (err) {
    failStatus = err.status;
    failOut = err.stdout;
  }
  assert.equal(failStatus, 1);
  assert.equal(JSON.parse(failOut).exitCode, 1);

  let errStatus = 0;
  try {
    execFileSync('node', [BIN_PATH, '--mode', 'invalid-mode'], { stdio: 'pipe' });
  } catch (err) {
    errStatus = err.status;
  }
  assert.equal(errStatus, 2);
});

test('auditRuntime detects sc-style-fingerprint anti-patterns for crafted-studio-blue and minimal-bw', async () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'sc-auditor-fp-'));
  try {
    const blueBad = path.join(tmpDir, 'blue-bad.html');
    fs.writeFileSync(
      blueBad,
      `<!DOCTYPE html>
<html lang="zh-CN" data-sc-app data-sc-style="crafted-studio-blue">
<head><meta charset="UTF-8"><title>Blue Anti-pattern</title></head>
<body>
  <header data-sc-topbar><h1>风格测试</h1></header>
  <aside data-sc-sidebar><nav class="nav"><a href="#a" class="on" style="background: #0285FF; color: #fff;">概览</a></nav></aside>
  <main data-sc-main><button type="button" class="btn primary" style="height: 36px; border-radius: 4px;">主按钮</button></main>
</body>
</html>`,
      'utf8'
    );
    const blueReport = await auditRuntime(blueBad);
    const blueFp = blueReport.issues.filter((i) => i.ruleId === 'sc-style-fingerprint');
    assert.ok(blueFp.length >= 2, 'Expected both non-pill primary button and saturated blue nav-active fingerprint errors');

    const bwBad = path.join(tmpDir, 'bw-bad.html');
    fs.writeFileSync(
      bwBad,
      `<!DOCTYPE html>
<html lang="zh-CN" data-sc-app data-sc-style="minimal-bw">
<head><meta charset="UTF-8"><title>BW Anti-pattern</title></head>
<body style="background-image: repeating-linear-gradient(0deg, #eee, #eee 1px, transparent 1px, transparent 20px);">
  <header data-sc-topbar><h1>黑白测试</h1></header>
  <main data-sc-main><button type="button" class="btn primary" style="height: 36px; border-radius: 999px;">主按钮</button></main>
</body>
</html>`,
      'utf8'
    );
    const bwReport = await auditRuntime(bwBad);
    const bwFp = bwReport.issues.filter((i) => i.ruleId === 'sc-style-fingerprint');
    assert.ok(bwFp.length >= 2, 'Expected both pill primary button and repeating-linear-gradient fingerprint errors');
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});

test('all 6 runtime templates pass auditFull with exitCode 0', async () => {
  const templatesDir = path.join(REPO_ROOT, 'packages/runtime/templates');
  const templateDirs = fs
    .readdirSync(templatesDir, { withFileTypes: true })
    .filter((d) => d.isDirectory() && fs.existsSync(path.join(templatesDir, d.name, 'index.html')))
    .map((d) => d.name)
    .sort();
  assert.equal(templateDirs.length, 6, `Expected 6 runtime templates, found ${templateDirs.length}`);

  for (const dir of templateDirs) {
    const htmlPath = path.join(templatesDir, dir, 'index.html');
    const report = await auditFull(htmlPath);
    assert.equal(report.exitCode, 0, `${dir}/index.html failed auditFull: ${JSON.stringify(report.issues)}`);
    assert.equal(report.passed, true);
  }
});
