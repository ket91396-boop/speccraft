import { parseArgs } from 'node:util';
import path from 'node:path';
import { loadAuditor } from '../adapters.mjs';
import {
  CliUsageError,
  findConfigPath,
  readJsonFile,
  resolveConfiguredPath
} from '../config.mjs';

export const AUDIT_HELP = `Usage: speccraft audit [targetPathOrUrl] [options]

Run static and headless browser runtime checks against a prototype or project directory.

Options:
  --static-only                 Run only static source checks
  --runtime                     Include headless browser runtime inspection
  --json                        Output audit report JSON (conforms to audit-report.schema.json)
  --fix-prompt                  Output structured AI fix prompt for failed checks
  --fail-on <error|warning|none> Exit code failure threshold (default: error or config)
  -h, --help                    Show this help message
`;

const VALID_FAIL_ON = new Set(['error', 'warning', 'none']);

export async function runAudit(args) {
  let parsed;
  try {
    parsed = parseArgs({
      args,
      allowPositionals: true,
      options: {
        'static-only': { type: 'boolean', default: false },
        runtime: { type: 'boolean', default: false },
        json: { type: 'boolean', default: false },
        'fix-prompt': { type: 'boolean', default: false },
        'fail-on': { type: 'string' },
        help: { type: 'boolean', short: 'h', default: false }
      }
    });
  } catch (err) {
    throw new CliUsageError(err.message);
  }

  if (parsed.values.help) {
    console.log(AUDIT_HELP);
    return { exitCode: 0 };
  }

  if (parsed.values['static-only'] && parsed.values.runtime) {
    throw new CliUsageError('Cannot combine --static-only and --runtime.');
  }

  const configPath = await findConfigPath(process.cwd());
  const projectDir = configPath ? path.dirname(configPath) : process.cwd();
  const projectConfig = configPath ? await readJsonFile(configPath) : null;

  const failOn = parsed.values['fail-on'] || projectConfig?.audit?.failOn || 'error';
  if (!VALID_FAIL_ON.has(failOn)) {
    throw new CliUsageError(`Invalid --fail-on "${failOn}". Expected error, warning, or none.`);
  }

  const rawTarget = parsed.positionals[0];
  const isUrl = Boolean(rawTarget && /^https?:\/\//i.test(rawTarget));
  let target = rawTarget;
  if (!target) {
    if (projectConfig) {
      const entryDir = resolveConfiguredPath(projectDir, projectConfig.build?.entryDir || 'src');
      target = projectConfig.target === 'html' ? path.join(entryDir, 'index.html') : entryDir;
    } else {
      target = process.cwd();
    }
  } else if (!isUrl) {
    target = path.resolve(process.cwd(), target);
  }

  const auditor = await loadAuditor();
  const options = {
    failOn,
    rules: projectConfig?.rules,
    ignorePaths: projectConfig?.audit?.ignorePaths,
    viewport: projectConfig?.audit?.viewport
  };

  let report;
  if (isUrl) {
    if (parsed.values['static-only']) {
      throw new CliUsageError('Remote URLs require --runtime inspection; --static-only cannot scan URLs.');
    }
    report = await auditor.auditRuntime(target, options);
  } else if (parsed.values.runtime) {
    report = await auditor.auditFull(target, options);
  } else if (parsed.values['static-only']) {
    report = await auditor.auditStatic(target, options);
  } else if (projectConfig?.audit?.enableRuntime) {
    report = await auditor.auditFull(target, options);
  } else {
    report = await auditor.auditStatic(target, options);
  }

  if (parsed.values.json) {
    console.log(auditor.formatAuditReport(report, 'json'));
  } else if (parsed.values['fix-prompt']) {
    console.log(report.fixPrompt || auditor.buildFixPrompt(report));
  } else {
    console.log(auditor.formatAuditReport(report, 'text'));
  }

  const exitCode = Number.isInteger(report?.exitCode) ? report.exitCode : 2;
  return { exitCode, report };
}
