import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

import {
  DIST_DIR,
  getComponent,
  getRule,
  getStyle,
  getStyleCss,
  getTemplate,
  getTokenExport,
  listComponents,
  listRules,
  listStyles,
  listTemplates,
  loadLlmsIndex,
  loadManifest,
  resolveStyleId
} from '../src/index.mjs';
import { buildRegistry } from '../src/build.mjs';
import { parseRootVars, validateStyleCss } from '../src/css-compiler.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PACKAGE_ROOT = path.resolve(__dirname, '..');
const REPO_ROOT = path.resolve(PACKAGE_ROOT, '../..');

function resolveRef(rootSchema, ref) {
  assert.ok(ref.startsWith('#/$defs/'), `Unsupported $ref: ${ref}`);
  const defKey = ref.slice('#/$defs/'.length);
  const target = rootSchema.$defs?.[defKey];
  assert.ok(target, `Unresolved $ref: ${ref}`);
  return target;
}

function validateAgainstSchema(value, rawSchema, rootSchema, ptr) {
  const schema = rawSchema.$ref ? resolveRef(rootSchema, rawSchema.$ref) : rawSchema;

  if (schema.const !== undefined) {
    assert.equal(value, schema.const, `${ptr} must equal ${JSON.stringify(schema.const)}`);
  }
  if (schema.enum) {
    assert.ok(schema.enum.includes(value), `${ptr}=${JSON.stringify(value)} not in enum`);
  }

  if (schema.type === 'string') {
    assert.equal(typeof value, 'string', `${ptr} must be string`);
    if (schema.minLength !== undefined) {
      assert.ok(value.length >= schema.minLength, `${ptr} minLength >= ${schema.minLength}`);
    }
    if (schema.pattern) {
      assert.ok(new RegExp(schema.pattern).test(value), `${ptr}="${value}" failed /${schema.pattern}/`);
    }
    if (schema.format === 'date-time') {
      assert.ok(!Number.isNaN(Date.parse(value)), `${ptr}="${value}" invalid ISO date-time`);
    }
  } else if (schema.type === 'integer') {
    assert.ok(Number.isInteger(value), `${ptr} must be integer`);
    if (schema.minimum !== undefined) {
      assert.ok(value >= schema.minimum, `${ptr} must be >= ${schema.minimum}`);
    }
  } else if (schema.type === 'boolean') {
    assert.equal(typeof value, 'boolean', `${ptr} must be boolean`);
  } else if (schema.type === 'array') {
    assert.ok(Array.isArray(value), `${ptr} must be array`);
    if (schema.minItems !== undefined) {
      assert.ok(value.length >= schema.minItems, `${ptr} minItems >= ${schema.minItems}`);
    }
    if (schema.items) {
      value.forEach((item, idx) => validateAgainstSchema(item, schema.items, rootSchema, `${ptr}[${idx}]`));
    }
  } else if (schema.type === 'object') {
    assert.ok(value && typeof value === 'object' && !Array.isArray(value), `${ptr} must be object`);
    const props = schema.properties || {};
    for (const reqKey of schema.required || []) {
      assert.ok(Object.prototype.hasOwnProperty.call(value, reqKey), `${ptr} missing required "${reqKey}"`);
    }
    for (const [k, v] of Object.entries(value)) {
      if (Object.prototype.hasOwnProperty.call(props, k)) {
        validateAgainstSchema(v, props[k], rootSchema, `${ptr}.${k}`);
      } else if (schema.additionalProperties === false) {
        assert.fail(`${ptr} contains disallowed property "${k}"`);
      } else if (schema.additionalProperties && typeof schema.additionalProperties === 'object') {
        validateAgainstSchema(v, schema.additionalProperties, rootSchema, `${ptr}.${k}`);
      }
    }
  }
}

function assertBalancedBraces(cssText, label) {
  let depth = 0;
  for (const ch of cssText) {
    if (ch === '{') depth++;
    else if (ch === '}') depth--;
    assert.ok(depth >= 0, `${label}: unexpected closing brace`);
  }
  assert.equal(depth, 0, `${label}: unbalanced CSS braces (depth=${depth})`);
}

function assertNonEmptyFile(relPath) {
  const abs = path.join(DIST_DIR, relPath);
  assert.ok(fs.existsSync(abs), `Missing compiled file: dist/${relPath}`);
  const stat = fs.statSync(abs);
  assert.ok(stat.isFile() && stat.size > 0, `Compiled file is empty: dist/${relPath}`);
  return abs;
}

test('buildRegistry() compiles fresh artifacts if dist/ is missing and matches schema', async () => {
  if (!fs.existsSync(path.join(DIST_DIR, 'manifest.json'))) {
    await buildRegistry({ quiet: true });
  }
  const manifest = loadManifest();
  const schema = JSON.parse(
    fs.readFileSync(path.join(REPO_ROOT, 'contracts/registry.schema.json'), 'utf8')
  );
  validateAgainstSchema(manifest, schema, schema, 'manifest');
});

test('manifest.json aligns 100% with contracts/catalog-alignment.json counts, IDs, and aliases', () => {
  const manifest = loadManifest();
  const catalog = JSON.parse(
    fs.readFileSync(path.join(REPO_ROOT, 'contracts/catalog-alignment.json'), 'utf8')
  );

  assert.deepEqual(manifest.counts, { styles: 15, rules: 106, components: 95, templates: 6 });
  assert.deepEqual(manifest.legacyStyleAliases, catalog.legacyStyleAliases);

  assert.deepEqual(
    manifest.styles.map((s) => s.id),
    catalog.styles.map((s) => s.id)
  );
  assert.deepEqual(
    manifest.rules.map((r) => r.id),
    catalog.rules.map((r) => r.id)
  );
  assert.deepEqual(
    manifest.components.map((c) => c.id),
    catalog.components.map((c) => c.id)
  );
  assert.deepEqual(
    manifest.templates.map((t) => t.id),
    catalog.templates.map((t) => t.id)
  );
});

test('all files declared in manifest.json, tokenExports, and llms.txt exist and are non-empty', () => {
  const manifest = loadManifest();
  assertNonEmptyFile('llms.txt');
  const llms = loadLlmsIndex();
  assert.ok(llms.includes('15 styles') && llms.includes('106 global rules'));

  for (const s of manifest.styles) {
    for (const rel of Object.values(s.paths)) {
      assertNonEmptyFile(rel);
    }
    const exportEntry = manifest.tokenExports.byStyle[s.id];
    assert.ok(exportEntry, `Missing tokenExports.byStyle.${s.id}`);
    for (const rel of Object.values(exportEntry)) {
      assertNonEmptyFile(rel);
    }
  }

  for (const r of manifest.rules) {
    assertNonEmptyFile(r.shardPath);
  }
  for (const c of manifest.components) {
    assertNonEmptyFile(c.shardPath);
    if (c.reactSnippetPath) {
      assertNonEmptyFile(c.reactSnippetPath);
    }
  }
  for (const t of manifest.templates) {
    assertNonEmptyFile(t.shardPath);
  }
});

test('all 15 styles pass CSS variable completeness, non-teal leakage check, and accent overrides', () => {
  const styles = listStyles();
  assert.equal(styles.length, 15);

  for (const s of styles) {
    const cssBundle = getStyleCss(s.id);
    const check = validateStyleCss(s.id, cssBundle.tokensCss, cssBundle.componentsCss);
    assert.ok(check.usedCount > 0, `${s.id} components.css should reference CSS variables`);
    assertBalancedBraces(cssBundle.tokensCss, `${s.id}/tokens.css`);

    const meta = getStyle(s.id);
    assert.ok(meta && meta.accents.length >= 1);
    for (const accent of meta.accents) {
      const withAccent = getStyleCss(s.id, { accentId: accent.id });
      assert.equal(withAccent.accentId, accent.id);
      if (!accent.isDefault) {
        assert.ok(withAccent.accentOverrideCss.includes('--brand:'), `${s.id}/${accent.id} missing override CSS`);
        assertBalancedBraces(withAccent.accentOverrideCss, `${s.id}/accents/${accent.id}.css`);
      }
    }
  }
});

test('all 15 styles have valid Track B exports (css-vars.css, tailwind-v4.css, tokens.json)', () => {
  for (const s of listStyles()) {
    const cssVars = getTokenExport(s.id, 'css-vars');
    assertBalancedBraces(cssVars, `${s.id}/css-vars.css`);
    const { vars } = parseRootVars(cssVars);
    assert.ok(vars.has('--brand') && vars.has('--bg') && vars.has('--surface') && vars.has('--ink'));
    assert.ok(vars.has('--radius-md'), `${s.id}/css-vars.css missing --radius-md`);

    const twV4 = getTokenExport(s.id, 'tailwind-v4');
    assertBalancedBraces(twV4, `${s.id}/tailwind-v4.css`);
    assert.ok(twV4.includes('@theme {'), `${s.id}/tailwind-v4.css missing @theme block`);
    assert.ok(twV4.includes('--color-brand:') && twV4.includes('--font-sans:') && twV4.includes('--radius-md:'));

    const tokensJson = getTokenExport(s.id, 'tokens-json');
    assert.equal(tokensJson.$extensions?.speccraft?.styleId, s.id);
    assert.equal(tokensJson.color.brand.primary.$type, 'color');
    assert.ok(tokensJson.color.brand.primary.$value);
    assert.equal(tokensJson.fontFamily.sans.$type, 'fontFamily');
    assert.equal(tokensJson.borderRadius.md.$type, 'dimension');
    assert.equal(tokensJson.shadow.card.$type, 'shadow');
  }
});

test('consumer API loads rules, components, templates, and legacy aliases accurately', () => {
  assert.deepEqual(resolveStyleId('light-float-blue'), {
    styleId: 'light-float-teal',
    accentId: 'tech-blue'
  });

  const legacyStyle = getStyle('light-float-blue');
  assert.equal(legacyStyle.id, 'light-float-teal');
  assert.equal(legacyStyle.resolvedAccentId, 'tech-blue');

  const rules = listRules({ severity: 'must' });
  assert.equal(rules.length, 79);
  const r1 = getRule('R001');
  const r1BySlug = getRule('gr-no-demo-copy');
  assert.deepEqual(r1, r1BySlug);
  assert.ok(r1.fixPrompt && r1.dontSummary && r1.doSummary);

  const components = listComponents();
  assert.equal(components.length, 95);
  const tableComp = getComponent('table');
  assert.ok(tableComp.rules.length > 0 && tableComp.createPrompt && tableComp.reactSnippetCode);

  const templates = listTemplates();
  assert.equal(templates.length, 6);
  const tpl = getTemplate('list-detail-workbench');
  assert.equal(tpl.code, '01');
  assert.ok(tpl.layoutSpec.length > 0 && tpl.interactionSpec.length > 0 && tpl.verifyChecks.length > 0);
});
