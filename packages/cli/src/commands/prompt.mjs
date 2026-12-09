import path from 'node:path';
import { parseArgs } from 'node:util';
import { loadRegistry, loadRuntime } from '../adapters.mjs';
import {
  CliUsageError,
  findConfigPath,
  readJsonFile,
  resolveProjectStyle
} from '../config.mjs';
import {
  AI_RULES_FILE_NAME,
  CORE_FIRST_PASS_RULES,
  buildStarterPrompt,
  getAuditCommand,
  getLockedBaseFiles
} from '../core-rules.mjs';

export const PROMPT_HELP = `Usage: speccraft prompt [options]

Print a copy-ready AI kickoff prompt (at most 40 lines) with 15 core rules
and the audit loop. Reads speccraft.config.json when present; CLI flags override it.
Without config, uses flags/defaults and includes a speccraft init command.
Only prints output; does not write or update project files.

Options:
  --name <name>               Override project name
  --style <styleId>           Override style ID or legacy alias (default: crafted-studio-blue)
  --accent <accentId>         Override accent preset ID
  --template <templateId>     Override HTML template ID (default: list-detail-workbench)
  --target <html|react-tailwind>
                              Override output track (default: html)
  --json                      Output structured JSON payload
  -h, --help                  Show this help message
`;

export async function runPrompt(args) {
  let parsed;
  try {
    parsed = parseArgs({
      args,
      allowPositionals: false,
      options: {
        name: { type: 'string' },
        style: { type: 'string' },
        accent: { type: 'string' },
        template: { type: 'string' },
        target: { type: 'string' },
        json: { type: 'boolean', default: false },
        help: { type: 'boolean', short: 'h', default: false }
      }
    });
  } catch (err) {
    throw new CliUsageError(err.message);
  }

  if (parsed.values.help) {
    console.log(PROMPT_HELP);
    return { exitCode: 0 };
  }

  const cwd = process.cwd();
  const configPath = await findConfigPath(cwd);
  const config = configPath ? await readJsonFile(configPath) : null;
  const hasConfig = Boolean(config);

  const target = parsed.values.target || config?.target || 'html';
  if (target !== 'html' && target !== 'react-tailwind') {
    throw new CliUsageError(`Invalid --target "${target}". Must be "html" or "react-tailwind".`);
  }

  const projectName =
    parsed.values.name ||
    config?.projectName ||
    path.basename(cwd) ||
    'speccraft-project';

  const styleInput = parsed.values.style || config?.style || 'crafted-studio-blue';
  const accentInput =
    parsed.values.accent !== undefined
      ? parsed.values.accent
      : parsed.values.style
        ? undefined
        : config?.accent;

  const [registry, runtime] = await Promise.all([loadRegistry(), loadRuntime()]);
  const { styleId, accentId, aliasMatched } = await resolveProjectStyle(
    registry,
    styleInput,
    accentInput
  );

  const templateId =
    target === 'html'
      ? parsed.values.template || config?.template || 'list-detail-workbench'
      : null;

  if (target === 'html' && !runtime.TEMPLATE_IDS.includes(templateId)) {
    throw new CliUsageError(
      `Unknown template "${templateId}". Valid templates: ${runtime.TEMPLATE_IDS.join(', ')}`
    );
  }

  const entryDir = config?.build?.entryDir || 'src';
  const prompt = buildStarterPrompt({
    projectName,
    styleId,
    accentId,
    templateId,
    target,
    entryDir,
    hasConfig
  });

  const payload = {
    hasConfig,
    configPath: configPath || null,
    aiRulesFile: AI_RULES_FILE_NAME,
    projectName,
    style: styleId,
    accent: accentId || null,
    aliasMatched,
    template: templateId,
    target,
    lockedFiles: getLockedBaseFiles(target, entryDir),
    auditCommand: getAuditCommand(target, entryDir),
    coreRulesCount: CORE_FIRST_PASS_RULES.length,
    coreRules: CORE_FIRST_PASS_RULES,
    prompt: prompt.trimEnd()
  };

  if (parsed.values.json) {
    console.log(JSON.stringify(payload, null, 2));
  } else {
    process.stdout.write(prompt);
  }

  return { exitCode: 0, payload };
}
