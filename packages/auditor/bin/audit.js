#!/usr/bin/env node
import { auditFull, auditRuntime, auditStatic, formatAuditReport } from '../src/index.mjs';

function parseArgs(argv) {
  const args = {
    target: '',
    mode: 'full',
    format: 'text',
    failOn: 'error',
    screenshotDir: undefined,
    viewport: { width: 1440, height: 900 }
  };

  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--mode' && argv[i + 1]) {
      args.mode = argv[++i];
    } else if (a === '--format' && argv[i + 1]) {
      args.format = argv[++i];
    } else if (a === '--fail-on' && argv[i + 1]) {
      args.failOn = argv[++i];
    } else if (a === '--screenshot-dir' && argv[i + 1]) {
      args.screenshotDir = argv[++i];
    } else if (a === '--viewport' && argv[i + 1]) {
      const m = argv[++i].match(/^(\d+)x(\d+)$/i);
      if (m) {
        args.viewport = { width: Number(m[1]), height: Number(m[2]) };
      }
    } else if (!a.startsWith('-') && !args.target) {
      args.target = a;
    }
  }
  return args;
}

const opts = parseArgs(process.argv.slice(2));
if (!opts.target) {
  console.error('Usage: speccraft-audit <targetPathOrUrl> [--mode static|runtime|full] [--format text|json|markdown] [--screenshot-dir <dir>] [--fail-on error|warning|none] [--viewport 1440x900]');
  process.exit(2);
}

let report;
try {
  if (opts.mode === 'static') {
    report = await auditStatic(opts.target, opts);
  } else if (opts.mode === 'runtime') {
    report = await auditRuntime(opts.target, opts);
  } else if (opts.mode === 'full') {
    report = await auditFull(opts.target, opts);
  } else {
    console.error(`Invalid --mode "${opts.mode}". Expected static | runtime | full.`);
    process.exit(2);
  }
} catch (err) {
  console.error(err?.message || String(err));
  process.exit(2);
}

process.stdout.write(formatAuditReport(report, opts.format));
process.exit(report.exitCode);
