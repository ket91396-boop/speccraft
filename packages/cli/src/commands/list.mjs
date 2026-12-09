import { parseArgs } from 'node:util';
import { loadRegistry } from '../adapters.mjs';
import { CliUsageError } from '../config.mjs';
import { fetchRemoteListItems } from '../remote-registry.mjs';

export const LIST_HELP = `Usage: speccraft list [styles|components|templates|rules] [options]

List SpecCraft styles, components, templates, or rules from the registry.

Options:
  --category <category>   Filter by category
  --query <keyword>       Case-insensitive keyword search
  --registry-url <url>    Fetch from a remote published Registry URL (or SPECCRAFT_REGISTRY_URL)
  --json                  Output raw JSON
  -h, --help              Show this help message
`;

const VALID_TOPICS = new Set(['styles', 'components', 'templates', 'rules']);

export async function runList(args) {
  let parsed;
  try {
    parsed = parseArgs({
      args,
      allowPositionals: true,
      options: {
        category: { type: 'string' },
        query: { type: 'string' },
        'registry-url': { type: 'string' },
        json: { type: 'boolean', default: false },
        help: { type: 'boolean', short: 'h', default: false }
      }
    });
  } catch (err) {
    throw new CliUsageError(err.message);
  }

  if (parsed.values.help) {
    console.log(LIST_HELP);
    return { exitCode: 0 };
  }

  const topic = parsed.positionals[0] || 'styles';
  if (!VALID_TOPICS.has(topic)) {
    throw new CliUsageError(
      `Unknown list target "${topic}". Expected one of: styles, components, templates, rules.`
    );
  }

  const { category, query, json } = parsed.values;
  const registryUrl = parsed.values['registry-url'] || process.env.SPECCRAFT_REGISTRY_URL;
  const q = query ? query.toLowerCase() : null;

  let items;
  if (registryUrl) {
    const remote = await fetchRemoteListItems(registryUrl, topic);
    items = remote.items;
  } else {
    const registry = await loadRegistry();
    if (topic === 'styles') {
      items = await registry.listStyles();
    } else if (topic === 'components') {
      items = await registry.listComponents({ category, query });
    } else if (topic === 'templates') {
      items = await registry.listTemplates();
    } else {
      items = await registry.listRules({ category, query });
    }
  }

  if (category) {
    const catLower = category.toLowerCase();
    items = items.filter((item) => String(item.category || '').toLowerCase().includes(catLower));
  }
  if (q) {
    items = items.filter((item) => JSON.stringify(item).toLowerCase().includes(q));
  }

  if (json) {
    console.log(JSON.stringify({ topic, count: items.length, items }, null, 2));
    return { exitCode: 0 };
  }

  console.log(`SpecCraft ${topic} (${items.length}):`);
  for (const item of items) {
    if (topic === 'styles') {
      console.log(`  ${item.id.padEnd(26)} ${item.name || item.title || ''} (${item.category || (item.isDark ? 'dark' : 'light')})`);
    } else if (topic === 'components') {
      console.log(`  ${item.id.padEnd(28)} [${item.category || 'component'}] ${item.title || item.name || ''}`);
    } else if (topic === 'templates') {
      console.log(`  ${item.id.padEnd(24)} ${item.title || item.name || ''} - ${item.scene || item.subtitle || ''}`);
    } else {
      console.log(`  ${item.id.padEnd(10)} [${item.severity || 'info'}] ${item.title || item.summary || ''}`);
    }
  }

  return { exitCode: 0 };
}
