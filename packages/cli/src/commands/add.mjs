import { parseArgs } from 'node:util';
import path from 'node:path';
import { loadRegistry } from '../adapters.mjs';
import {
  CliUsageError,
  findConfigPath,
  readJsonFile,
  writeTextFile
} from '../config.mjs';

export const ADD_HELP = `Usage: speccraft add <componentIds...> [options]

Write component HTML demos or React/Tailwind snippets into the workspace.

Options:
  --target <html|react-tailwind>   Snippet output format (defaults to project config or html)
  --out <dir>                      Target output directory (default: src/components)
  --json                           Output JSON summary
  -h, --help                       Show this help message
`;

function toComponentFileName(componentId) {
  return String(componentId)
    .replace(/^sc-/, '')
    .split(/[^a-zA-Z0-9]+/)
    .filter(Boolean)
    .map((part) => part[0].toUpperCase() + part.slice(1))
    .join('');
}

function buildHtmlSnippet(component) {
  const title = component.title || component.name || component.id;
  const rulesComment = (component.rules || [])
    .slice(0, 3)
    .map((rule) => `  - ${rule}`)
    .join('\n');

  let markup = `<section class="sc-card" data-sc-component="${component.id}">\n  <div class="sc-card-body">\n    <h3>${title}</h3>\n    <p>${component.subtitle || ''}</p>\n  </div>\n</section>`;

  if (component.id === 'button') {
    markup = [
      `<div class="sc-actions" data-sc-component="button">`,
      `  <button type="button" class="sc-btn sc-btn-primary">保存配置</button>`,
      `  <button type="button" class="sc-btn sc-btn-ghost">取消</button>`,
      `  <button type="button" class="sc-btn sc-btn-danger">删除条目</button>`,
      `</div>`
    ].join('\n');
  } else if (component.id === 'modal') {
    markup = [
      `<div class="sc-modal-backdrop" data-sc-overlay="modal" data-sc-component="modal" hidden>`,
      `  <div class="sc-modal" role="dialog" aria-modal="true" aria-labelledby="sc-modal-title">`,
      `    <div class="sc-modal-header">`,
      `      <h3 id="sc-modal-title">${title}</h3>`,
      `      <button type="button" class="sc-btn sc-btn-ghost" data-sc-close aria-label="关闭弹窗">关闭</button>`,
      `    </div>`,
      `    <div class="sc-modal-body">`,
      `      <p>${component.subtitle || '请确认本次变更内容并提交。'}</p>`,
      `    </div>`,
      `    <div class="sc-modal-footer">`,
      `      <button type="button" class="sc-btn sc-btn-ghost" data-sc-close>取消</button>`,
      `      <button type="button" class="sc-btn sc-btn-primary" data-sc-confirm>确认提交</button>`,
      `    </div>`,
      `  </div>`,
      `</div>`
    ].join('\n');
  }

  return [
    `<!--`,
    `  SpecCraft Component: ${component.id} (${title})`,
    ...(rulesComment ? ['  Key Rules:', rulesComment] : []),
    `-->`,
    markup,
    ``
  ].join('\n');
}

export async function runAdd(args) {
  let parsed;
  try {
    parsed = parseArgs({
      args,
      allowPositionals: true,
      options: {
        target: { type: 'string' },
        out: { type: 'string' },
        json: { type: 'boolean', default: false },
        help: { type: 'boolean', short: 'h', default: false }
      }
    });
  } catch (err) {
    throw new CliUsageError(err.message);
  }

  if (parsed.values.help) {
    console.log(ADD_HELP);
    return { exitCode: 0 };
  }

  const componentIds = parsed.positionals;
  if (componentIds.length === 0) {
    throw new CliUsageError('At least one component ID is required. Try: speccraft add button modal');
  }

  const configPath = await findConfigPath(process.cwd());
  const projectDir = configPath ? path.dirname(configPath) : process.cwd();
  const projectConfig = configPath ? await readJsonFile(configPath) : null;

  const target = parsed.values.target || projectConfig?.target || 'html';
  if (target !== 'html' && target !== 'react-tailwind') {
    throw new CliUsageError(`Invalid --target "${target}". Must be "html" or "react-tailwind".`);
  }

  const defaultOutRel = projectConfig?.build?.entryDir
    ? path.join(projectConfig.build.entryDir, 'components')
    : 'src/components';
  const outDir = path.resolve(projectDir, parsed.values.out || defaultOutRel);

  const registry = await loadRegistry();
  const added = [];

  for (const id of componentIds) {
    const component = await registry.getComponent(id);
    if (!component) {
      throw new CliUsageError(`Unknown component "${id}". Run "speccraft list components" to view valid IDs.`);
    }

    if (target === 'html') {
      const content = buildHtmlSnippet(component);
      const outPath = path.join(outDir, `${component.id}.html`);
      await writeTextFile(outPath, content);
      added.push({ id: component.id, target, outPath, hasReactSnippet: Boolean(component.reactSnippetCode) });
    } else {
      const pascalName = toComponentFileName(component.id) || 'SpecCraftComponent';
      const title = component.title || component.name || component.id;
      const tsxContent = component.reactSnippetCode
        ? component.reactSnippetCode
        : [
            `// SpecCraft Component: ${component.id} (${title})`,
            `// Rules: ${(component.rules || []).slice(0, 2).join(' | ')}`,
            `import React from 'react';`,
            ``,
            `export function ${pascalName}() {`,
            `  return (`,
            `    <section data-sc-component="${component.id}">`,
            `      <h3>${title}</h3>`,
            `      <p>${component.subtitle || ''}</p>`,
            `    </section>`,
            `  );`,
            `}`,
            ``
          ].join('\n');
      const outPath = path.join(outDir, `${pascalName}.tsx`);
      await writeTextFile(outPath, tsxContent);
      added.push({
        id: component.id,
        target,
        outPath,
        fallbackGenerated: !component.reactSnippetCode
      });
    }
  }

  if (parsed.values.json) {
    console.log(JSON.stringify({ target, outDir, added }, null, 2));
  } else {
    console.log(`Added ${added.length} component(s) for target "${target}":`);
    for (const item of added) {
      console.log(`  - ${item.id} -> ${item.outPath}`);
    }
  }

  return { exitCode: 0 };
}
