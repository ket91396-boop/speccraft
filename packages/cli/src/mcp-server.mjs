import path from 'node:path';
import { loadAuditor, loadRegistry, loadRuntime } from './adapters.mjs';
import { fetchRemoteListItems } from './remote-registry.mjs';

const TOOLS = [
  {
    name: 'speccraft_list',
    description:
      'List SpecCraft styles (15), templates (6), components (95), or rules (106) with optional category/keyword filtering and remote registry URL.',
    inputSchema: {
      type: 'object',
      additionalProperties: false,
      properties: {
        topic: {
          type: 'string',
          enum: ['styles', 'components', 'templates', 'rules'],
          default: 'styles'
        },
        category: { type: 'string' },
        query: { type: 'string' },
        registryUrl: { type: 'string' }
      },
      required: ['topic']
    }
  },
  {
    name: 'speccraft_get_component',
    description:
      'Fetch full specification, verifyChecks, AI prompts, and React/Tailwind snippet (when available) for one component ID.',
    inputSchema: {
      type: 'object',
      additionalProperties: false,
      properties: {
        id: { type: 'string', description: 'Canonical component ID such as button, table, modal, ai-approval' }
      },
      required: ['id']
    }
  },
  {
    name: 'speccraft_get_rule',
    description: 'Fetch execution standard, bad example, and single-rule fix prompt for a global rule ID (R001-R106) or slugId.',
    inputSchema: {
      type: 'object',
      additionalProperties: false,
      properties: {
        id: { type: 'string', description: 'Rule ID like R001 or R046' }
      },
      required: ['id']
    }
  },
  {
    name: 'speccraft_export_tokens',
    description: 'Export CSS variables, Tailwind v4 @theme CSS, or W3C Design Tokens JSON for any of the 15 styles.',
    inputSchema: {
      type: 'object',
      additionalProperties: false,
      properties: {
        styleId: { type: 'string' },
        format: {
          type: 'string',
          enum: ['css-vars', 'tailwind-v4', 'tokens-json']
        }
      },
      required: ['styleId', 'format']
    }
  },
  {
    name: 'speccraft_audit',
    description:
      'Run SpecCraft static or headless Chrome runtime audit on a file/directory path, URL, or raw HTML/TSX source string; returns audit-report JSON including exitCode and fixPrompt.',
    inputSchema: {
      type: 'object',
      additionalProperties: false,
      properties: {
        target: { type: 'string', description: 'File path, directory path, URL, or raw source when isRawSource=true' },
        mode: { type: 'string', enum: ['static', 'runtime', 'full'], default: 'static' },
        isRawSource: { type: 'boolean', default: false },
        failOn: { type: 'string', enum: ['error', 'warning', 'none'], default: 'error' }
      },
      required: ['target']
    }
  },
  {
    name: 'speccraft_init_plan',
    description: 'Resolve canonical style, accent, template metadata, and CLI scaffolding command without mutating disk.',
    inputSchema: {
      type: 'object',
      additionalProperties: false,
      properties: {
        style: { type: 'string', default: 'crafted-studio-blue' },
        accent: { type: 'string' },
        template: { type: 'string', default: 'list-detail-workbench' },
        target: { type: 'string', enum: ['html', 'react-tailwind'], default: 'html' }
      }
    }
  }
];

function asTextResult(payload, isError = false) {
  return {
    isError,
    content: [
      {
        type: 'text',
        text: typeof payload === 'string' ? payload : JSON.stringify(payload, null, 2)
      }
    ]
  };
}

export async function handleToolCall(name, args = {}) {
  try {
    if (name === 'speccraft_list') {
      const topic = args.topic || 'styles';
      let items;
      if (args.registryUrl) {
        const remote = await fetchRemoteListItems(args.registryUrl, topic);
        items = remote.items;
      } else {
        const registry = await loadRegistry();
        if (topic === 'styles') items = await registry.listStyles();
        else if (topic === 'components') items = await registry.listComponents();
        else if (topic === 'templates') items = await registry.listTemplates();
        else if (topic === 'rules') items = await registry.listRules();
        else return asTextResult(`Unknown topic "${topic}"`, true);
      }

      if (args.category) {
        const cat = String(args.category).toLowerCase();
        items = items.filter((item) => String(item.category || '').toLowerCase().includes(cat));
      }
      if (args.query) {
        const q = String(args.query).toLowerCase();
        items = items.filter((item) => JSON.stringify(item).toLowerCase().includes(q));
      }
      return asTextResult({ topic, count: items.length, items });
    }

    if (name === 'speccraft_get_component') {
      const registry = await loadRegistry();
      const comp = await registry.getComponent(args.id);
      if (!comp) return asTextResult(`Unknown component "${args.id}"`, true);
      return asTextResult(comp);
    }

    if (name === 'speccraft_get_rule') {
      const registry = await loadRegistry();
      const rule = await registry.getRule(args.id);
      if (!rule) return asTextResult(`Unknown rule "${args.id}"`, true);
      return asTextResult(rule);
    }

    if (name === 'speccraft_export_tokens') {
      const registry = await loadRegistry();
      const resolved = await registry.resolveStyleId(args.styleId);
      const output = await registry.getTokenExport(resolved.styleId, args.format);
      return asTextResult(output);
    }

    if (name === 'speccraft_audit') {
      const auditor = await loadAuditor();
      const mode = args.mode || 'static';
      const opts = {
        isRawSource: Boolean(args.isRawSource),
        failOn: args.failOn || 'error'
      };
      let report;
      if (mode === 'static' || args.isRawSource) {
        report = await auditor.auditStatic(args.target, opts);
      } else if (mode === 'runtime') {
        const resolvedTarget = /^https?:\/\//i.test(args.target)
          ? args.target
          : path.resolve(process.cwd(), args.target);
        report = await auditor.auditRuntime(resolvedTarget, opts);
      } else {
        const resolvedTarget = path.resolve(process.cwd(), args.target);
        report = await auditor.auditFull(resolvedTarget, opts);
      }
      return asTextResult(report);
    }

    if (name === 'speccraft_init_plan') {
      const [registry, runtime] = await Promise.all([loadRegistry(), loadRuntime()]);
      const resolved = await registry.resolveStyleId(args.style || 'crafted-studio-blue');
      const styleMeta = await registry.getStyle(resolved.styleId);
      const accent = args.accent || resolved.accentId || styleMeta.defaultAccentId;
      const templateId = args.template || 'list-detail-workbench';
      if (!runtime.TEMPLATE_IDS.includes(templateId)) {
        return asTextResult(`Unknown template "${templateId}"`, true);
      }
      const target = args.target || 'html';
      return asTextResult({
        styleId: resolved.styleId,
        accentId: accent,
        templateId: target === 'html' ? templateId : null,
        target,
        cliCommand:
          target === 'html'
            ? `speccraft init . --style ${resolved.styleId} --accent ${accent} --template ${templateId}`
            : `speccraft init . --style ${resolved.styleId} --accent ${accent} --target react-tailwind`
      });
    }

    return asTextResult(`Unknown tool "${name}"`, true);
  } catch (err) {
    return asTextResult(err?.message || String(err), true);
  }
}

export async function handleRpcMessage(msg) {
  if (!msg || typeof msg !== 'object') {
    return null;
  }
  const { id, method, params } = msg;

  // Notifications have no id and expect no response
  if (id === undefined || id === null) {
    return null;
  }

  if (method === 'initialize') {
    return {
      jsonrpc: '2.0',
      id,
      result: {
        protocolVersion: params?.protocolVersion || '2024-11-05',
        capabilities: {
          tools: { listChanged: false }
        },
        serverInfo: {
          name: 'speccraft-mcp',
          version: '0.1.0'
        }
      }
    };
  }

  if (method === 'ping') {
    return { jsonrpc: '2.0', id, result: {} };
  }

  if (method === 'tools/list') {
    return {
      jsonrpc: '2.0',
      id,
      result: { tools: TOOLS }
    };
  }

  if (method === 'tools/call') {
    const result = await handleToolCall(params?.name, params?.arguments || {});
    return {
      jsonrpc: '2.0',
      id,
      result
    };
  }

  return {
    jsonrpc: '2.0',
    id,
    error: {
      code: -32601,
      message: `Method not found: ${method}`
    }
  };
}

export function startMcpStdioServer() {
  let buffer = Buffer.alloc(0);
  let framingMode = 'unknown';

  function writeMessage(payload) {
    const json = JSON.stringify(payload);
    if (framingMode === 'content-length') {
      const len = Buffer.byteLength(json, 'utf8');
      process.stdout.write(`Content-Length: ${len}\r\n\r\n${json}`);
    } else {
      process.stdout.write(`${json}\n`);
    }
  }

  async function processMessageText(rawText) {
    if (!rawText.trim()) return;
    let parsed;
    try {
      parsed = JSON.parse(rawText);
    } catch {
      return;
    }
    const response = await handleRpcMessage(parsed);
    if (response) {
      writeMessage(response);
    }
  }

  let queue = Promise.resolve();

  function drainBuffer() {
    while (buffer.length > 0) {
      const asStr = buffer.toString('utf8');
      if (asStr.startsWith('Content-Length:')) {
        framingMode = 'content-length';
        const sepIdx = asStr.indexOf('\r\n\r\n');
        if (sepIdx === -1) return;
        const header = asStr.slice(0, sepIdx);
        const lenMatch = header.match(/Content-Length:\s*(\d+)/i);
        if (!lenMatch) {
          buffer = Buffer.alloc(0);
          return;
        }
        const contentLen = Number(lenMatch[1]);
        const headerBytes = Buffer.byteLength(asStr.slice(0, sepIdx + 4), 'utf8');
        if (buffer.length < headerBytes + contentLen) return;
        const body = buffer.subarray(headerBytes, headerBytes + contentLen).toString('utf8');
        buffer = buffer.subarray(headerBytes + contentLen);
        queue = queue.then(() => processMessageText(body));
      } else {
        if (framingMode === 'unknown') framingMode = 'ndjson';
        const nlIdx = buffer.indexOf('\n');
        if (nlIdx === -1) return;
        const line = buffer.subarray(0, nlIdx).toString('utf8').replace(/\r$/, '');
        buffer = buffer.subarray(nlIdx + 1);
        queue = queue.then(() => processMessageText(line));
      }
    }
  }

  process.stdin.on('data', (chunk) => {
    buffer = Buffer.concat([buffer, Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk)]);
    drainBuffer();
  });
  process.stdin.on('end', () => {
    queue = queue.then(() => {
      process.exit(0);
    });
  });
  process.stdin.resume();
}
