import fs from 'node:fs';
import path from 'node:path';
import { auditStatic, scanStaticSource, STATIC_RULE_IDS } from './static-scanner.mjs';
import { auditRuntime, findChromeBinary, RUNTIME_RULE_IDS } from './runtime-inspector.mjs';
import { buildAuditReport, buildFixPrompt, formatAuditReport } from './reporter.mjs';

export {
  auditStatic,
  scanStaticSource,
  auditRuntime,
  findChromeBinary,
  buildAuditReport,
  buildFixPrompt,
  formatAuditReport
};

/**
 * Runs combined static + headless runtime audit and returns a single schema-compliant report (`mode: 'full'`).
 */
export async function auditFull(targetPath, options = {}) {
  const start = Date.now();
  const staticReport = await auditStatic(targetPath, options);
  if (staticReport.exitCode === 2) {
    return {
      ...staticReport,
      mode: 'full'
    };
  }

  let runtimeTarget = targetPath;
  if (typeof targetPath === 'string' && fs.existsSync(targetPath) && fs.statSync(targetPath).isDirectory()) {
    const indexCandidate = path.join(targetPath, 'index.html');
    if (fs.existsSync(indexCandidate)) {
      runtimeTarget = indexCandidate;
    } else {
      return buildAuditReport({
        target: targetPath,
        mode: 'full',
        issues: staticReport.issues,
        checkedRulesCount: STATIC_RULE_IDS.length,
        durationMs: Math.max(0, Date.now() - start),
        viewport: options.viewport || { width: 1440, height: 900 },
        failOn: options.failOn || 'error'
      });
    }
  }

  const runtimeReport = await auditRuntime(runtimeTarget, options);
  if (runtimeReport.exitCode === 2) {
    return buildAuditReport({
      target: targetPath,
      mode: 'full',
      issues: staticReport.issues,
      checkedRulesCount: STATIC_RULE_IDS.length + RUNTIME_RULE_IDS.length,
      durationMs: Math.max(0, Date.now() - start),
      viewport: options.viewport || { width: 1440, height: 900 },
      failOn: options.failOn || 'error',
      toolError: runtimeReport.toolError
    });
  }

  const mergedRulesCount = new Set([...STATIC_RULE_IDS, ...RUNTIME_RULE_IDS]).size;
  return buildAuditReport({
    target: targetPath,
    mode: 'full',
    issues: [...staticReport.issues, ...runtimeReport.issues],
    checkedRulesCount: mergedRulesCount,
    durationMs: Math.max(0, Date.now() - start),
    viewport: runtimeReport.viewport || options.viewport || { width: 1440, height: 900 },
    failOn: options.failOn || 'error'
  });
}
