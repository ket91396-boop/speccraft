#!/usr/bin/env node
/**
 * SpecCraft W0 Contract Validator (zero external dependencies).
 * Executed via: npm run verify:contracts
 */
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const CONTRACTS_DIR = path.join(ROOT, 'contracts');

let passedCount = 0;
let failedCount = 0;

function check(label, fn) {
  try {
    fn();
    passedCount++;
    console.log(`  [PASS] ${label}`);
  } catch (err) {
    failedCount++;
    console.error(`  [FAIL] ${label}\n         ${err.message}`);
  }
}

function readJson(relPath) {
  const abs = path.join(ROOT, relPath);
  const raw = fs.readFileSync(abs, 'utf8');
  return JSON.parse(raw);
}

function listJsonFiles(dirAbs, baseRel) {
  const results = [];
  for (const entry of fs.readdirSync(dirAbs, { withFileTypes: true })) {
    if (entry.name.startsWith('.')) continue;
    const childAbs = path.join(dirAbs, entry.name);
    const childRel = path.posix.join(baseRel, entry.name);
    if (entry.isDirectory()) {
      results.push(...listJsonFiles(childAbs, childRel));
    } else if (entry.isFile() && entry.name.endsWith('.json')) {
      results.push(childRel);
    }
  }
  return results.sort();
}

function resolveRef(rootSchema, ref) {
  assert.ok(ref.startsWith('#/$defs/'), `Unsupported $ref format: ${ref}`);
  const defKey = ref.slice('#/$defs/'.length);
  const target = rootSchema.$defs?.[defKey];
  assert.ok(target, `Unresolved $ref: ${ref}`);
  return target;
}

function validateValueAgainstSchema(value, rawSchema, rootSchema, ptr) {
  const schema = rawSchema.$ref ? resolveRef(rootSchema, rawSchema.$ref) : rawSchema;

  if (schema.const !== undefined) {
    assert.equal(value, schema.const, `${ptr} must equal ${JSON.stringify(schema.const)}`);
  }
  if (schema.enum) {
    assert.ok(schema.enum.includes(value), `${ptr}=${JSON.stringify(value)} not in enum [${schema.enum.join(', ')}]`);
  }

  if (schema.type === 'string') {
    assert.equal(typeof value, 'string', `${ptr} must be a string`);
    if (schema.minLength !== undefined) {
      assert.ok(value.length >= schema.minLength, `${ptr} length must be >= ${schema.minLength}`);
    }
    if (schema.pattern) {
      assert.ok(new RegExp(schema.pattern).test(value), `${ptr}="${value}" does not match /${schema.pattern}/`);
    }
    if (schema.format === 'date-time') {
      assert.ok(!Number.isNaN(Date.parse(value)), `${ptr}="${value}" is not a valid date-time`);
    }
  } else if (schema.type === 'integer') {
    assert.ok(Number.isInteger(value), `${ptr} must be an integer`);
    if (schema.minimum !== undefined) {
      assert.ok(value >= schema.minimum, `${ptr} must be >= ${schema.minimum}`);
    }
  } else if (schema.type === 'boolean') {
    assert.equal(typeof value, 'boolean', `${ptr} must be a boolean`);
  } else if (schema.type === 'array') {
    assert.ok(Array.isArray(value), `${ptr} must be an array`);
    if (schema.minItems !== undefined) {
      assert.ok(value.length >= schema.minItems, `${ptr} must have >= ${schema.minItems} items`);
    }
    if (schema.uniqueItems) {
      const seen = new Set(value.map((v) => JSON.stringify(v)));
      assert.equal(seen.size, value.length, `${ptr} must contain unique items`);
    }
    if (schema.items) {
      value.forEach((item, idx) => validateValueAgainstSchema(item, schema.items, rootSchema, `${ptr}[${idx}]`));
    }
  } else if (schema.type === 'object') {
    assert.ok(value !== null && typeof value === 'object' && !Array.isArray(value), `${ptr} must be an object`);
    const props = schema.properties || {};
    for (const reqKey of schema.required || []) {
      assert.ok(Object.prototype.hasOwnProperty.call(value, reqKey), `${ptr} missing required key: ${reqKey}`);
    }
    for (const [k, v] of Object.entries(value)) {
      if (schema.propertyNames?.pattern) {
        assert.ok(
          new RegExp(schema.propertyNames.pattern).test(k),
          `${ptr} property name "${k}" does not match /${schema.propertyNames.pattern}/`
        );
      }
      if (Object.prototype.hasOwnProperty.call(props, k)) {
        validateValueAgainstSchema(v, props[k], rootSchema, `${ptr}.${k}`);
      } else if (schema.additionalProperties === false) {
        assert.fail(`${ptr} contains disallowed property: ${k}`);
      } else if (schema.additionalProperties && typeof schema.additionalProperties === 'object') {
        validateValueAgainstSchema(v, schema.additionalProperties, rootSchema, `${ptr}.${k}`);
      }
    }
  }
}

console.log('=== SpecCraft Contracts Verification ===\n');

// 1. Validate all JSON & Schema files in contracts/
console.log('1. Validating JSON syntax & JSON Schema Draft 2020-12 metadata:');
const allContractJson = listJsonFiles(CONTRACTS_DIR, 'contracts');
const schemaFiles = allContractJson.filter((rel) => rel.endsWith('.schema.json'));
const parsed = {};

check('Expected schema and example files discovered in contracts/', () => {
  for (const expected of [
    'contracts/catalog-alignment.json',
    'contracts/registry.schema.json',
    'contracts/audit-report.schema.json',
    'contracts/speccraft.config.schema.json',
    'contracts/examples/registry.sample.json',
    'contracts/examples/audit-report.sample.json',
    'contracts/examples/speccraft.config.sample.json'
  ]) {
    assert.ok(allContractJson.includes(expected), `Missing contract JSON file: ${expected}`);
  }
});

for (const rel of allContractJson) {
  check(`Valid JSON: ${rel}`, () => {
    parsed[rel] = readJson(rel);
    if (!rel.endsWith('.schema.json')) {
      assert.equal(parsed[rel].schemaVersion, '1.0.0', `${rel} must declare schemaVersion: "1.0.0"`);
    }
  });
}

for (const rel of schemaFiles) {
  check(`JSON Schema structure: ${rel}`, () => {
    const s = parsed[rel];
    assert.equal(s.$schema, 'https://json-schema.org/draft/2020-12/schema');
    assert.ok(typeof s.$id === 'string' && s.$id.startsWith('https://'), 'Missing valid $id');
    assert.ok(typeof s.title === 'string' && s.title.length > 0, 'Missing title');
    assert.ok(s.properties && typeof s.properties === 'object', 'Missing top-level properties');
    assert.ok(s.properties.schemaVersion, 'Schema must define properties.schemaVersion');
    assert.equal(s.properties.schemaVersion.const, '1.0.0');
  });
}

// 2. Validate catalog-alignment.json against real upstream sources (web/src/data/* & UI设计规范/)
console.log('\n2. Cross-checking contracts/catalog-alignment.json against upstream sources:');
const catalog = parsed['contracts/catalog-alignment.json'];

check('Catalog counts: 15 styles, 106 rules, 95 components, 6 templates', () => {
  assert.equal(catalog.styles.length, 15);
  assert.equal(catalog.rules.length, 106);
  assert.equal(catalog.components.length, 95);
  assert.equal(catalog.templates.length, 6);
});

check('No duplicate IDs across styles, rules, components, and templates', () => {
  const uniq = (arr, label) => {
    const set = new Set(arr);
    assert.equal(set.size, arr.length, `Duplicate IDs found in ${label}`);
  };
  uniq(catalog.styles.map((s) => s.id), 'styles.id');
  uniq(catalog.rules.map((r) => r.id), 'rules.id');
  uniq(catalog.rules.map((r) => r.slugId), 'rules.slugId');
  uniq(catalog.components.map((c) => c.id), 'components.id');
  uniq(catalog.templates.map((t) => t.id), 'templates.id');
});

check('15 styles match web/src/data/styles.ts (id, name, sourceType, baseFolder, componentsCssKey, accentIds) & UI设计规范/styles/', () => {
  const stylesTs = fs.readFileSync(path.join(ROOT, 'web/src/data/styles.ts'), 'utf8');
  const styleBlockStart = stylesTs.indexOf('export const STYLE_THEMES');
  const styleBlockEnd = stylesTs.indexOf('const LEGACY_STYLE_MAP');
  const styleBlock = stylesTs.slice(styleBlockStart, styleBlockEnd);
  const styleEntries = styleBlock.split(/\n  \{\n    id: /).slice(1);
  assert.equal(styleEntries.length, 15, 'Expected 15 entries in STYLE_THEMES');

  const diskFolders = fs
    .readdirSync(path.join(ROOT, 'UI设计规范/styles'))
    .filter((f) => fs.statSync(path.join(ROOT, 'UI设计规范/styles', f)).isDirectory() && !f.startsWith('_'));
  assert.equal(diskFolders.length, 12, 'Expected 12 style folders in UI设计规范/styles/');

  styleEntries.forEach((block, idx) => {
    const id = block.match(/^'([^']+)'/)?.[1];
    const name = block.match(/\n\s+name:\s*'([^']+)'/)?.[1];
    const folderName = block.match(/\n\s+folderName:\s*'([^']+)'/)?.[1];
    const sourceType = /hasDedicatedFolder:\s*false/.test(block) ? 'derived-preset' : 'dedicated-folder';
    const componentsCssKey = block.match(/\n\s+componentsCssKey:\s*'([^']+)'/)?.[1];
    const accentBlock = block.match(/accentPresets:\s*\[([\s\S]*?)\],\s*\n\s*suitableFor/)?.[1] ?? '';
    const accentIds = [...accentBlock.matchAll(/\bid:\s*'([^']+)'/g)].map((m) => m[1]);

    const c = catalog.styles[idx];
    assert.ok(c, `Missing style at index ${idx} in catalog-alignment.json`);
    assert.equal(c.id, id, `Style id mismatch at index ${idx}`);
    assert.equal(c.name, name, `Style name mismatch for ${id}`);
    assert.equal(c.sourceType, sourceType, `Style sourceType mismatch for ${id}`);
    assert.equal(c.baseFolder, folderName, `Style baseFolder mismatch for ${id}`);
    assert.equal(c.componentsCssKey, componentsCssKey, `Style componentsCssKey mismatch for ${id}`);
    assert.deepEqual(c.accentIds, accentIds, `Style accentIds mismatch for ${id}`);
    assert.ok(diskFolders.includes(c.baseFolder), `Missing baseFolder "${c.baseFolder}" on disk for ${c.id}`);
    assert.ok(c.accentIds.length >= 1, `Style ${c.id} must have >=1 accentIds`);
  });
});

check('106 rules match UI设计规范/00-全局规则.md & web/src/data/globalRules.ts', () => {
  const md = fs.readFileSync(path.join(ROOT, 'UI设计规范/00-全局规则.md'), 'utf8');
  const mdRules = [...md.matchAll(/^\|\s*`(R\d{3})`\s*\|\s*(必须|推荐)\s*\|\s*\*\*(.+?)\*\*\s*\|/gm)].map((m) => ({
    id: m[1],
    severity: m[2] === '必须' ? 'must' : 'recommended',
    title: m[3].trim()
  }));
  assert.equal(mdRules.length, 106, 'Expected 106 rules in 00-全局规则.md');

  const grTs = fs.readFileSync(path.join(ROOT, 'web/src/data/globalRules.ts'), 'utf8');
  const rawStart = grTs.indexOf('const RAW_BUILTIN_RULES');
  const rawEnd = grTs.indexOf('export const BUILTIN_GLOBAL_RULES');
  const rawSection = grTs.slice(rawStart, rawEnd);
  const tsRules = [
    ...rawSection.matchAll(/\[\s*\n\s*'([^']+)',\s*\n\s*'([^']+)',\s*\n\s*'([^']+)',\s*\n\s*'([^']+)'/g)
  ].map((m) => ({
    slugId: m[1],
    category: m[2],
    severity: m[3],
    title: m[4]
  }));
  assert.equal(tsRules.length, 106, 'Expected 106 entries in RAW_BUILTIN_RULES');

  catalog.rules.forEach((rule, idx) => {
    const mdRule = mdRules[idx];
    const tsRule = tsRules[idx];
    assert.equal(rule.id, mdRule.id, `Rule ID mismatch at index ${idx}`);
    assert.equal(rule.severity, mdRule.severity, `Rule severity mismatch with markdown at ${rule.id}`);
    assert.equal(rule.severity, tsRule.severity, `Rule severity mismatch with globalRules.ts at ${rule.id}`);
    assert.equal(rule.title, mdRule.title, `Rule title mismatch with markdown at ${rule.id}`);
    assert.equal(rule.title, tsRule.title, `Rule title mismatch with globalRules.ts at ${rule.id}`);
    assert.equal(rule.slugId, tsRule.slugId, `Rule slugId mismatch at ${rule.id}`);
    assert.equal(rule.category, tsRule.category, `Rule category mismatch at ${rule.id}`);
    assert.ok(['static', 'runtime', 'manual'].includes(rule.automation), `Invalid automation value at ${rule.id}`);
  });
});

check('95 components match web/src/data/componentsCatalog.ts (id, ruleId, category)', () => {
  const ccTs = fs.readFileSync(path.join(ROOT, 'web/src/data/componentsCatalog.ts'), 'utf8');
  const unionStart = ccTs.indexOf('export type ComponentId =');
  const unionEnd = ccTs.indexOf('export type ComponentCategory');
  const unionSlice = ccTs.slice(unionStart, unionEnd);
  const unionIds = [...unionSlice.matchAll(/\|\s*'([a-z0-9-]+)'/g)].map((m) => m[1]);
  assert.equal(unionIds.length, 95, 'Expected 95 ComponentId union members');

  const catalogStart = ccTs.indexOf('export const COMPONENTS_CATALOG');
  const catalogSlice = ccTs.slice(catalogStart);
  const tsComponents = [
    ...catalogSlice.matchAll(
      /\{\s*\n\s*id:\s*'([^']+)',\s*\n\s*code:\s*'([^']+)',\s*\n\s*title:\s*'([^']+)',[\s\S]*?\n\s*category:\s*'([^']+)',\s*\n\s*ruleId:\s*'([^']+)'/g
    )
  ].map((m) => ({
    id: m[1],
    code: m[2],
    title: m[3],
    category: m[4],
    ruleId: m[5]
  }));
  assert.equal(tsComponents.length, 95, 'Expected 95 entries in COMPONENTS_CATALOG');

  catalog.components.forEach((comp, idx) => {
    assert.equal(comp.id, unionIds[idx], `Component ID order mismatch at index ${idx}`);
    assert.equal(comp.id, tsComponents[idx].id, `Component ID mismatch at index ${idx}`);
    assert.equal(comp.ruleId, tsComponents[idx].ruleId, `Component ruleId mismatch for ${comp.id}`);
    assert.equal(comp.category, tsComponents[idx].category, `Component category mismatch for ${comp.id}`);
  });
});

check('6 templates match web/src/data/templates.ts (id, code, title)', () => {
  const tplTs = fs.readFileSync(path.join(ROOT, 'web/src/data/templates.ts'), 'utf8');
  const unionStart = tplTs.indexOf('export type TemplateId =');
  const unionEnd = tplTs.indexOf('export interface TemplateSpecItem');
  const unionIds = [...tplTs.slice(unionStart, unionEnd).matchAll(/\|\s*'([a-z0-9-]+)'/g)].map((m) => m[1]);
  assert.equal(unionIds.length, 6, 'Expected 6 TemplateId union members');

  const listStart = tplTs.indexOf('export const PAGE_TEMPLATES');
  const listSlice = tplTs.slice(listStart);
  const tsTemplates = [
    ...listSlice.matchAll(/\{\s*\n\s*id:\s*'([^']+)',\s*\n\s*code:\s*'([^']+)',\s*\n\s*title:\s*'([^']+)'/g)
  ].map((m) => ({
    id: m[1],
    code: m[2],
    title: m[3]
  }));
  assert.equal(tsTemplates.length, 6, 'Expected 6 entries in PAGE_TEMPLATES');

  catalog.templates.forEach((tpl, idx) => {
    assert.equal(tpl.id, unionIds[idx], `Template ID mismatch at index ${idx}`);
    assert.equal(tpl.id, tsTemplates[idx].id, `Template ID mismatch in PAGE_TEMPLATES at index ${idx}`);
    assert.equal(tpl.code, tsTemplates[idx].code, `Template code mismatch for ${tpl.id}`);
    assert.equal(tpl.title, tsTemplates[idx].title, `Template title mismatch for ${tpl.id}`);
  });
});

// 3. Validate workspace & packages scaffold
console.log('\n3. Validating root workspace & @speccraft/* package scaffolds:');
check('Root package.json isolates web/ and only includes packages/*', () => {
  const rootPkg = readJson('package.json');
  assert.equal(rootPkg.private, true);
  assert.equal(rootPkg.type, 'module');
  assert.deepEqual(rootPkg.workspaces, ['packages/*']);
  assert.ok(!rootPkg.workspaces.includes('web') && !rootPkg.workspaces.includes('web/*'));
  assert.equal(rootPkg.scripts['verify:contracts'], 'node contracts/validate-contracts.mjs');
});

const expectedPackages = [
  { dir: 'registry', name: '@speccraft/registry' },
  { dir: 'runtime', name: '@speccraft/runtime' },
  { dir: 'auditor', name: '@speccraft/auditor' },
  { dir: 'cli', name: '@speccraft/cli', bin: 'speccraft' },
  { dir: 'devbar', name: '@speccraft/devbar' }
];

for (const pkgSpec of expectedPackages) {
  check(`Package scaffold packages/${pkgSpec.dir} (${pkgSpec.name})`, () => {
    const pkgJson = readJson(`packages/${pkgSpec.dir}/package.json`);
    assert.equal(pkgJson.name, pkgSpec.name);
    assert.equal(pkgJson.version, '0.1.0');
    assert.equal(pkgJson.type, 'module');
    assert.ok(pkgJson.scripts?.build && pkgJson.scripts?.test, 'Missing build/test stub scripts');
    if (pkgSpec.bin) {
      assert.equal(pkgJson.bin?.[pkgSpec.bin], './bin/speccraft.js');
    }
    assert.ok(
      fs.existsSync(path.join(ROOT, `packages/${pkgSpec.dir}/README.md`)),
      `Missing packages/${pkgSpec.dir}/README.md`
    );
  });
}

check('Required docs exist: contracts/dom-contract.md, contracts/README.md, skills/README.md', () => {
  assert.ok(fs.existsSync(path.join(CONTRACTS_DIR, 'dom-contract.md')));
  assert.ok(fs.existsSync(path.join(CONTRACTS_DIR, 'README.md')));
  assert.ok(fs.existsSync(path.join(ROOT, 'skills/README.md')));
});

// 4. Validate sample JSON payloads recursively against JSON Schema contracts
console.log('\n4. Validating sample payloads against schema contracts:');

check('Sample contracts/examples/registry.sample.json conforms to registry.schema.json', () => {
  const sample = parsed['contracts/examples/registry.sample.json'];
  const schema = parsed['contracts/registry.schema.json'];
  validateValueAgainstSchema(sample, schema, schema, 'registry.sample');
  for (const st of sample.styles) {
    assert.ok(catalog.styles.some((c) => c.id === st.id), `Sample style ${st.id} not in catalog`);
  }
  for (const r of sample.rules) {
    assert.ok(catalog.rules.some((c) => c.id === r.id && c.slugId === r.slugId), `Sample rule ${r.id} mismatch`);
  }
  for (const comp of sample.components) {
    assert.ok(catalog.components.some((c) => c.id === comp.id && c.ruleId === comp.ruleId), `Sample component ${comp.id} mismatch`);
  }
  for (const tpl of sample.templates) {
    assert.ok(catalog.templates.some((t) => t.id === tpl.id && t.code === tpl.code), `Sample template ${tpl.id} mismatch`);
  }
});

check('Sample contracts/examples/audit-report.sample.json conforms to audit-report.schema.json', () => {
  const sample = parsed['contracts/examples/audit-report.sample.json'];
  const schema = parsed['contracts/audit-report.schema.json'];
  validateValueAgainstSchema(sample, schema, schema, 'audit-report.sample');
  assert.equal(sample.passed, sample.summary.errorCount === 0);
  assert.equal(sample.exitCode, sample.passed ? 0 : 1);
  assert.equal(sample.summary.totalIssues, sample.issues.length);
});

check('Sample contracts/examples/speccraft.config.sample.json conforms to speccraft.config.schema.json', () => {
  const sample = parsed['contracts/examples/speccraft.config.sample.json'];
  const schema = parsed['contracts/speccraft.config.schema.json'];
  validateValueAgainstSchema(sample, schema, schema, 'speccraft.config.sample');
  const styleEntry = catalog.styles.find((s) => s.id === sample.style);
  assert.ok(styleEntry, `Sample style ${sample.style} not found in catalog`);
  assert.ok(styleEntry.accentIds.includes(sample.accent), `Sample accent ${sample.accent} invalid for ${sample.style}`);
  assert.ok(catalog.templates.some((t) => t.id === sample.template), `Sample template ${sample.template} not in catalog`);
});

console.log(`\nSummary: ${passedCount} passed, ${failedCount} failed.`);
if (failedCount > 0) {
  process.exit(1);
}
