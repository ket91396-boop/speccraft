function sanitizeLocation(loc) {
  if (!loc || typeof loc !== 'object') return {};
  const out = {};
  if (typeof loc.file === 'string' && loc.file.length > 0) out.file = loc.file;
  if (Number.isInteger(loc.line) && loc.line >= 1) out.line = loc.line;
  if (Number.isInteger(loc.column) && loc.column >= 1) out.column = loc.column;
  if (typeof loc.selector === 'string' && loc.selector.length > 0) out.selector = loc.selector;
  return out;
}

export function sanitizeIssue(raw) {
  const iss = {
    id: String(raw.id || `${raw.ruleId || 'R000'}:${raw.engine || 'static'}`),
    ruleId: String(raw.ruleId),
    engine: raw.engine === 'runtime' ? 'runtime' : 'static',
    severity: ['error', 'warning', 'info'].includes(raw.severity) ? raw.severity : 'warning',
    category: String(raw.category || '全局规范'),
    message: String(raw.message),
    location: sanitizeLocation(raw.location),
    suggestion: String(raw.suggestion || '请依据 UI 设计规范调整对应实现。')
  };
  if (typeof raw.snippet === 'string' && raw.snippet.length > 0) {
    iss.snippet = raw.snippet.slice(0, 240);
  }
  if (typeof raw.screenshotPath === 'string' && raw.screenshotPath.length > 0) {
    iss.screenshotPath = raw.screenshotPath;
  }
  return iss;
}

const STYLE_FIDELITY_RULES = new Set([
  'sc-app-contract',
  'sc-style-tokens',
  'sc-runtime-loaded',
  'sc-style-fingerprint'
]);

const INTERACTION_REDLINE_RULES = new Set([
  'R018',
  'R019',
  'R022',
  'R023',
  'R024',
  'R072',
  'R073',
  'R078',
  'R082',
  'R084',
  'R087',
  'R089'
]);

const FIX_PROMPT_GROUPS = [
  { key: 'style', title: '样式保真错误' },
  { key: 'interaction', title: '交互红线错误' },
  { key: 'layout', title: '布局/真实感错误' }
];

function classifyFixGroup(issue) {
  const ruleId = String(issue.ruleId || '');
  const category = String(issue.category || '');
  if (STYLE_FIDELITY_RULES.has(ruleId) || category.includes('样式保真')) {
    return 'style';
  }
  if (
    INTERACTION_REDLINE_RULES.has(ruleId) ||
    category.includes('交互') ||
    category.includes('浮层') ||
    category.includes('操作列')
  ) {
    return 'interaction';
  }
  return 'layout';
}

function extractMeasuredValue(item) {
  const msg = String(item.message || '');
  const m = msg.match(/[（(]([^（）()]*?(?:实测|scrollWidth=|width=|height=|background-color=|border-radius=|white-space=|超出|外露|出现\s+\d+)[^（）()]*)[）)]/);
  if (m && m[1]) return m[1].trim();
  if (item.snippet) return item.snippet.replace(/`/g, "'");
  return msg;
}

/**
 * Generates a structured AI-ready fix instruction grouped by:
 * 样式保真错误 -> 交互红线错误 -> 布局/真实感错误.
 */
export function buildFixPrompt(report) {
  const issues = report?.issues || [];
  const target = report?.target || '当前目标';
  if (report?.toolError) {
    return `审计执行异常（${target}）：${report.toolError}。请先确认目标路径或 Chrome 运行环境后重试。`;
  }
  if (issues.length === 0) {
    return `请检查 ${target} 并保持现有业务逻辑与视觉变量不变；本次审计（模式：${report?.mode || 'full'}）未发现违反 SpecCraft 规范的问题。`;
  }

  const grouped = new Map(FIX_PROMPT_GROUPS.map((g) => [g.key, []]));
  for (const iss of issues) {
    grouped.get(classifyFixGroup(iss)).push(iss);
  }

  const sections = [];
  let idx = 1;
  for (const group of FIX_PROMPT_GROUPS) {
    const groupIssues = grouped.get(group.key) || [];
    if (groupIssues.length === 0) continue;
    const lines = [`### ${group.title}（${groupIssues.length} 项）`];
    for (const item of groupIssues) {
      const file = item.location?.file || target;
      const selector = item.location?.selector || '全局';
      const posStr = item.location?.line
        ? `${file}:${item.location.line}${item.location.column ? `:${item.location.column}` : ''}`
        : file;
      const measured = extractMeasuredValue(item);
      lines.push(
        `${idx++}. **[${item.ruleId}/${item.severity}/${item.engine}]** ${item.message}` +
          `\n   - 位置：\`${posStr}\` | 选择器：\`${selector}\`` +
          `\n   - 违规实测值：${measured}` +
          (item.snippet ? `\n   - 问题片段：\`${item.snippet.replace(/`/g, "'")}\`` : '') +
          `\n   - 修复建议：${item.suggestion}` +
          (item.screenshotPath ? `\n   - 现场截图：\`${item.screenshotPath}\`` : '')
      );
    }
    sections.push(lines.join('\n'));
  }

  return (
    `请按以下分组顺序修复 ${issues.length} 项 SpecCraft 审计问题（目标：${target}，模式：${report?.mode || 'full'}），保持现有业务逻辑、语义 CSS 变量与交互契约不变：\n\n` +
    sections.join('\n\n') +
    `\n\n修复完成后请重新执行 \`speccraft audit\` 确认 errorCount 为 0。`
  );
}

/**
 * Builds a complete audit report strictly conforming to `contracts/audit-report.schema.json`.
 */
export function buildAuditReport({
  target,
  mode = 'static',
  issues = [],
  checkedRulesCount = 0,
  durationMs,
  viewport,
  failOn = 'error',
  toolError
}) {
  const normalizedIssues = issues.map(sanitizeIssue);

  let errorCount = 0;
  let warningCount = 0;
  let infoCount = 0;
  let staticCount = 0;
  let runtimeCount = 0;

  for (const iss of normalizedIssues) {
    if (iss.severity === 'error') errorCount++;
    else if (iss.severity === 'warning') warningCount++;
    else infoCount++;

    if (iss.engine === 'static') staticCount++;
    else runtimeCount++;
  }

  let passed = false;
  let exitCode = 1;
  if (toolError) {
    passed = false;
    exitCode = 2;
  } else {
    if (failOn === 'none') {
      passed = true;
    } else if (failOn === 'warning') {
      passed = errorCount === 0 && warningCount === 0;
    } else {
      passed = errorCount === 0;
    }
    exitCode = passed ? 0 : 1;
  }

  const report = {
    schemaVersion: '1.0.0',
    target: String(target || 'inline-source'),
    mode: ['static', 'runtime', 'full'].includes(mode) ? mode : 'static',
    timestamp: new Date().toISOString(),
    ...(Number.isInteger(durationMs) && durationMs >= 0 ? { durationMs } : {}),
    passed,
    exitCode,
    ...(viewport && Number.isInteger(viewport.width) && Number.isInteger(viewport.height)
      ? { viewport: { width: viewport.width, height: viewport.height } }
      : {}),
    summary: {
      totalIssues: normalizedIssues.length,
      errorCount,
      warningCount,
      infoCount,
      staticCount,
      runtimeCount,
      checkedRulesCount: Math.max(0, Number(checkedRulesCount) || 0)
    },
    issues: normalizedIssues,
    fixPrompt: ''
  };

  if (typeof toolError === 'string' && toolError.length > 0) {
    report.toolError = toolError;
  }

  report.fixPrompt = buildFixPrompt(report);
  return report;
}

/**
 * Formats an audit report as `'json'`, `'markdown'`, or `'text'`.
 */
export function formatAuditReport(report, format = 'text') {
  if (format === 'json') {
    return `${JSON.stringify(report, null, 2)}\n`;
  }

  const { summary } = report;
  if (format === 'markdown') {
    const header = [
      `# SpecCraft Audit Report`,
      `- **Target**: \`${report.target}\``,
      `- **Mode**: \`${report.mode}\``,
      `- **Passed**: ${report.passed ? 'YES (exitCode 0)' : `NO (exitCode ${report.exitCode})`}`,
      `- **Summary**: total=${summary.totalIssues}, errors=${summary.errorCount}, warnings=${summary.warningCount}, info=${summary.infoCount} (static=${summary.staticCount}, runtime=${summary.runtimeCount}, rules=${summary.checkedRulesCount})`
    ];
    if (report.toolError) header.push(`- **Tool Error**: ${report.toolError}`);
    return `${header.join('\n')}\n\n## FixPrompt\n\n${report.fixPrompt}\n`;
  }

  // plain text
  const lines = [
    `SpecCraft Audit [${report.mode}] -> ${report.target}`,
    `Status: ${report.passed ? 'PASSED' : 'FAILED'} (exitCode=${report.exitCode}) | total=${summary.totalIssues} (error=${summary.errorCount}, warning=${summary.warningCount}, info=${summary.infoCount})`,
    `Engines: static=${summary.staticCount}, runtime=${summary.runtimeCount} | checkedRules=${summary.checkedRulesCount}`
  ];
  if (report.toolError) {
    lines.push(`ToolError: ${report.toolError}`);
  }
  for (const iss of report.issues) {
    const loc = iss.location?.line
      ? `${iss.location.file || report.target}:${iss.location.line}${iss.location.column ? `:${iss.location.column}` : ''}`
      : iss.location?.selector || iss.location?.file || report.target;
    lines.push(`  [${iss.severity.toUpperCase()}][${iss.ruleId}/${iss.engine}] ${iss.message} @ ${loc}`);
    lines.push(`    -> ${iss.suggestion}`);
  }
  return `${lines.join('\n')}\n`;
}
