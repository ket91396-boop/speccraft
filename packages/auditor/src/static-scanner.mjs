import fs from 'node:fs';
import path from 'node:path';
import { buildAuditReport } from './reporter.mjs';

const DEFAULT_DISALLOWED_COPY = [
  '原型演示',
  '演示数据',
  '模拟数据',
  '示例数据',
  '测试占位',
  '仅供参考'
];

const FAKE_DATA_PATTERNS = [
  { term: 'Lorem ipsum', re: /\bLorem\s+ipsum\b/gi },
  { term: '张三 / 李四', re: /(?:张三|李四)/g },
  { term: 'Test 1 / 测试数据1', re: /(?:\bTest\s*1\b|测试数据1)/g },
  { term: 'xxx.com', re: /\b[a-z0-9._%+-]+@xxx\.com\b|\bxxx\.com\b/gi }
];

const MARKETING_SLOP_TERMS = ['一站式智能赋能', '打造极致丝滑体验', '全方位数字化升级'];
const DEAD_PLACEHOLDER_TERMS = ['敬请期待', '功能开发中'];

const EMOJI_RE = /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu;
const HEX_RE = /#[0-9a-f]{3,8}\b/gi;
const RGB_RE = /\b(?:rgb|rgba|hsl|hsla)\([^)]*\)/gi;

const SCANNABLE_EXTS = new Set(['.html', '.htm', '.css', '.jsx', '.tsx', '.js', '.mjs']);

export const STATIC_RULE_IDS = [
  'R001',
  'R003',
  'R004',
  'R005',
  'R006',
  'R007',
  'R017',
  'R018',
  'R019',
  'R041',
  'R046',
  'R073',
  'R078',
  'R087'
];

function lineOf(source, index) {
  return source.slice(0, Math.max(0, index)).split('\n').length;
}

function columnOf(source, index) {
  const lastBreak = source.lastIndexOf('\n', Math.max(0, index) - 1);
  return index - lastBreak;
}

function snippetAt(source, index) {
  const lines = source.split('\n');
  return (lines[lineOf(source, index) - 1] ?? '').trim().slice(0, 240);
}

/**
 * Replaces matched spans with spaces while preserving `\n` characters so line/column offsets remain exact.
 */
function maskSpanKeepingLines(source, re) {
  return source.replace(re, (full) => full.replace(/[^\n]/g, ' '));
}

/**
 * Masks elements marked with `data-sc-ignore-audit="true"` or `data-sc-devbar`, plus DEVBAR blocks.
 */
function maskIgnoredAuditRegions(source) {
  let out = source;
  // 1. DEVBAR paired marker block
  out = maskSpanKeepingLines(out, /<!--\s*SPECCRAFT:DEVBAR:START\s*-->[\s\S]*?<!--\s*SPECCRAFT:DEVBAR:END\s*-->/gi);

  // 2. Elements carrying data-sc-ignore-audit="true" or data-sc-devbar (handles nested same-tag elements)
  const openTagRe = /<([a-z][a-z0-9-]*)\b[^>]*(?:data-sc-ignore-audit\s*=\s*["']true["']|data-sc-devbar\b)[^>]*>/gi;
  let match;
  const ranges = [];
  while ((match = openTagRe.exec(out)) !== null) {
    const tag = match[1];
    const startIdx = match.index;
    const tagTokenRe = new RegExp(`<(\\/?)${tag}\\b[^>]*>`, 'gi');
    tagTokenRe.lastIndex = startIdx;
    let depth = 0;
    let endIdx = match.index + match[0].length;
    let tok;
    while ((tok = tagTokenRe.exec(out)) !== null) {
      const isClose = tok[1] === '/';
      const isSelfClose = !isClose && /\/>$/.test(tok[0]);
      if (isClose) depth--;
      else if (!isSelfClose) depth++;
      endIdx = tok.index + tok[0].length;
      if (depth <= 0) break;
    }
    ranges.push([startIdx, endIdx]);
    openTagRe.lastIndex = Math.max(openTagRe.lastIndex, endIdx);
  }

  if (ranges.length > 0) {
    const chars = out.split('');
    for (const [s, e] of ranges) {
      for (let i = s; i < e && i < chars.length; i++) {
        if (chars[i] !== '\n') chars[i] = ' ';
      }
    }
    out = chars.join('');
  }
  return out;
}

/**
 * Masks `<script>...</script>`, `<style>...</style>`, and HTML comments for visible markup text scanning.
 */
function maskCodeAndComments(source) {
  let out = maskSpanKeepingLines(source, /<!--[\s\S]*?-->/g);
  out = maskSpanKeepingLines(out, /<script\b[^>]*>[\s\S]*?<\/script>/gi);
  out = maskSpanKeepingLines(out, /<style\b[^>]*>[\s\S]*?<\/style>/gi);
  return out;
}

function makeIssue(source, fileName, ruleId, severity, category, message, index, suggestion) {
  const line = lineOf(source, index);
  const column = columnOf(source, index);
  const loc = { line, column };
  if (fileName) loc.file = fileName;
  return {
    id: `${ruleId}:static:${fileName || 'inline'}:${line}:${column}`,
    ruleId,
    engine: 'static',
    severity,
    category,
    message,
    location: loc,
    snippet: snippetAt(source, index),
    suggestion
  };
}

function applyRulePolicy(issues, rulesConfig) {
  const disabled = new Set(rulesConfig?.disabled || []);
  const overrides = rulesConfig?.severityOverrides || {};
  const result = [];
  for (const iss of issues) {
    if (disabled.has(iss.ruleId)) continue;
    const ov = overrides[iss.ruleId];
    if (ov === 'off') continue;
    if (ov && ['error', 'warning', 'info'].includes(ov)) {
      iss.severity = ov;
    }
    result.push(iss);
  }
  return result;
}

/**
 * Scans a single source string (HTML, CSS, JSX, TSX, JS).
 */
export function scanStaticSource(source, { fileName = '', rulesConfig = {} } = {}) {
  if (!source || !source.trim()) return [];
  const maskedAudit = maskIgnoredAuditRegions(source);
  const isPureCss = /\.(?:css)$/i.test(fileName);
  const visibleMarkup = isPureCss ? '' : maskCodeAndComments(maskedAudit);
  const issues = [];

  const push = (ruleId, severity, category, message, index, suggestion) => {
    issues.push(makeIssue(source, fileName, ruleId, severity, category, message, index, suggestion));
  };

  // 1. R001: Disallowed prototype/demo copy + customDisallowedTerms
  const disallowedTerms = [...DEFAULT_DISALLOWED_COPY, ...(rulesConfig.customDisallowedTerms || [])];
  const textScanBase = isPureCss ? '' : maskSpanKeepingLines(maskedAudit, /<!--[\s\S]*?-->/g);
  for (const term of disallowedTerms) {
    const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const re = new RegExp(escaped, 'g');
    let m;
    while ((m = re.exec(textScanBase)) !== null) {
      push(
        'R001',
        'error',
        '禁令与真实感',
        `发现禁用占位或演示文案“${term}”`,
        m.index,
        '删除原型/演示/模拟等声明字样，按真实线上产品口径自然表达。'
      );
    }
  }

  // 2. R004: Fake data patterns
  for (const pat of FAKE_DATA_PATTERNS) {
    let m;
    pat.re.lastIndex = 0;
    while ((m = pat.re.exec(visibleMarkup)) !== null) {
      push(
        'R004',
        'error',
        '禁令与真实感',
        `发现敷衍假数据“${m[0]}”（${pat.term}）`,
        m.index,
        '替换为贴合当前业务域的确定性真实业务命名、单号与邮箱。'
      );
    }
  }

  // 3. R006 & R007: Marketing slop & dead placeholders
  for (const term of MARKETING_SLOP_TERMS) {
    const re = new RegExp(term, 'g');
    let m;
    while ((m = re.exec(visibleMarkup)) !== null) {
      push(
        'R006',
        'warning',
        '禁令与真实感',
        `发现空洞营销套话“${term}”`,
        m.index,
        '改为具体功能范围说明或直接省略副标题。'
      );
    }
  }
  for (const term of DEAD_PLACEHOLDER_TERMS) {
    const re = new RegExp(term, 'g');
    let m;
    while ((m = re.exec(visibleMarkup)) !== null) {
      push(
        'R007',
        'error',
        '禁令与真实感',
        `发现未闭环占位入口“${term}”`,
        m.index,
        '移除“敬请期待 / 功能开发中”死按钮或补全真实可执行的交互闭环。'
      );
    }
  }

  // 4. R005: Exposed null / undefined / NaN / raw error codes in visible text
  const textOnly = maskSpanKeepingLines(visibleMarkup, /<[^>]+>/g);
  const devJargonRe = /(?:\bnull\b|\bundefined\b|\bNaN\b|500\s+Internal\s+Server\s+Error|\bECONNREFUSED\b)/g;
  let jm;
  while ((jm = devJargonRe.exec(textOnly)) !== null) {
    push(
      'R005',
      'error',
      '禁令与真实感',
      `界面文本直接暴露了技术字面量“${jm[0]}”`,
      jm.index,
      '将空值映射为“—”或可读业务状态文案，禁止向界面裸露 null / undefined / NaN。'
    );
  }

  // 5. R017: Raw Markdown tokens (**bold**, `code`, ### heading) in visible text
  const visibleNonCode = maskSpanKeepingLines(visibleMarkup, /<(?:code|pre)\b[^>]*>[\s\S]*?<\/(?:code|pre)>/gi);
  const visibleNonCodeText = maskSpanKeepingLines(visibleNonCode, /<[^>]+>/g);
  const rawMdRe = /(?:\*\*[^*\n]{1,60}\*\*|`[^`\n]{1,60}`|^\s*#{2,4}\s+\S)/gm;
  let mdm;
  while ((mdm = rawMdRe.exec(visibleNonCodeText)) !== null) {
    push(
      'R017',
      'error',
      '禁令与真实感',
      `富文本或界面中裸露原始 Markdown 标记“${mdm[0].trim()}”`,
      mdm.index,
      '将 ** 或 ` 等原始 Markdown 解析渲染为真实 <strong> / <code> HTML 标签，禁止裸露字符。'
    );
  }

  // 6. R018 & R019: Table RowActions violations
  const rowActionCellRe = /<td\b[^>]*(?:data-sc-row-actions|table-actions-cell)[^>]*>([\s\S]*?)<\/td>/gi;
  let cell;
  while ((cell = rowActionCellRe.exec(visibleMarkup)) !== null) {
    const body = cell[1];
    const detailBtnRe = /<(?:button|a)\b[^>]*>[\s\S]{0,80}?(?:查看详情|详情|查看)[\s\S]{0,80}?<\/(?:button|a)>/gi;
    let dm;
    while ((dm = detailBtnRe.exec(body)) !== null) {
      push(
        'R018',
        'error',
        '表格与操作列',
        '操作列中违规出现“详情 / 查看”按钮',
        cell.index + dm.index,
        '删除操作列中的“详情 / 查看”按钮，统一改为点击加粗主名称或整行触发详情抽屉。'
      );
    }

    const buttons = [...body.matchAll(/<(?:button|a)\b[^>]*>/gi)].filter(
      (b) => !/tra-more|aria-label=["']更多|>\s*···\s*</i.test(b[0]) && !/data-act=["']more["']/i.test(b[0])
    );
    if (buttons.length > 2) {
      push(
        'R019',
        'error',
        '表格与操作列',
        `单个操作列单元格外露了 ${buttons.length} 个独立操作（超出 1 主 + 1 次上限）`,
        cell.index,
        '收敛为最多 1 个主色主操作 + 1 个高频次操作，其余动作收进 ··· 溢出菜单。'
      );
    }
  }

  // Also catch standalone "查看详情" buttons inside any <td>
  const anyTdDetailRe = /<td\b[^>]*>[\s\S]*?(<(?:button|a)\b[^>]*>[\s\S]{0,40}?(?:查看详情|详情|查看)[\s\S]{0,40}?<\/(?:button|a)>)[\s\S]*?<\/td>/gi;
  let tdDet;
  while ((tdDet = anyTdDetailRe.exec(visibleMarkup)) !== null) {
    if (!/data-sc-row-actions|table-actions-cell/i.test(tdDet[0])) {
      push(
        'R018',
        'error',
        '表格与操作列',
        '表格单元格中违规出现“详情 / 查看”按钮',
        tdDet.index,
        '移除“详情 / 查看”按钮，改为点击主名称或整行打开详情抽屉。'
      );
    }
  }

  // 7. R073: Unmanaged native <select> & window.alert/confirm/prompt
  const selectRe = /<select\b[^>]*>/gi;
  let sm;
  while ((sm = selectRe.exec(visibleMarkup)) !== null) {
    const tag = sm[0];
    const isManagedHidden =
      /sr-only|aria-hidden\s*=\s*["']true["']|tabindex\s*=\s*["']-1["']|CustomSelect|data-custom-select/i.test(tag);
    if (isManagedHidden) continue;
    const lookback = visibleMarkup.slice(Math.max(0, sm.index - 220), sm.index);
    if (/data-sc-select\b/i.test(lookback) && !/<\/div>\s*$/i.test(lookback.trim())) {
      continue;
    }
    push(
      'R073',
      'warning',
      '浮层与键盘交互',
      '使用了未被 CustomSelect 接管的原生 <select>',
      sm.index,
      '改用包裹 [data-sc-select] 的自绘 CustomSelect 组件（Portal 挂载 document.body）。'
    );
  }

  const nativeDialogRe = /\b(?:window\.)?(alert|confirm|prompt)\s*\(/g;
  const scriptSrc = isPureCss ? '' : maskSpanKeepingLines(maskedAudit, /<!--[\s\S]*?-->/g);
  let ndm;
  while ((ndm = nativeDialogRe.exec(scriptSrc)) !== null) {
    // Ignore custom function definitions like `function confirmDanger` or `SC.confirm`
    const prevSlice = scriptSrc.slice(Math.max(0, ndm.index - 16), ndm.index);
    if (/function\s+$|\.\s*$/.test(prevSlice) && !/window\.\s*$/.test(prevSlice)) continue;
    push(
      'R073',
      'error',
      '浮层与键盘交互',
      `调用了阻塞式浏览器原生弹窗 ${ndm[1]}()`,
      ndm.index,
      '禁用 window.alert/confirm/prompt，替换为 SC.showToast 或 SC.confirmDanger 自绘弹窗。'
    );
  }

  // 8. R087: @keyframes with `from` missing `to` or `100%`
  const keyframesRe = /@(?:-webkit-)?keyframes\s+([\w-]+)\s*\{((?:[^{}]|\{[^}]*\})*)\}/gi;
  let km;
  while ((km = keyframesRe.exec(maskedAudit)) !== null) {
    const body = km[2];
    const hasFrom = /(?:^|[;{}\s])from\s*\{/i.test(body);
    const hasTo = /(?:^|[;{}\s])(?:to|100%)\s*\{/i.test(body);
    if (hasFrom && !hasTo) {
      push(
        'R087',
        'error',
        '浮层与键盘交互',
        `@keyframes ${km[1]} 仅定义了 from，缺少 to / 100% 终态`,
        km.index,
        '显式补齐 to { ... } 或 100% { ... } 终态并配合 animation-fill-mode: both。'
      );
    }
  }

  // 9. R078: `.drawer.top` or `class="drawer ... top"`
  const drawerTopRe = /(?:class(?:Name)?\s*=\s*["'`][^"'`]*\bdrawer\b[^"'`]*\btop\b[^"'`]*["'`]|\.drawer\.top\b)/gi;
  let dtm;
  while ((dtm = drawerTopRe.exec(maskedAudit)) !== null) {
    push(
      'R078',
      'error',
      '浮层与键盘交互',
      '抽屉状态类名误用了 `.top`（会与顶栏 .top 样式冲突）',
      dtm.index,
      '将抽屉顶层激活态类名改为 `is-top`（严禁命名为 `.top`）。'
    );
  }

  // 10. R041: Grid repeat(N, 1fr) without minmax(0, 1fr)
  const gridRe = /repeat\(\s*(\d+)\s*,\s*1fr\s*\)/gi;
  let gm;
  while ((gm = gridRe.exec(maskedAudit)) !== null) {
    push(
      'R041',
      'error',
      '布局与页面减法',
      `多列网格使用了 repeat(${gm[1]}, 1fr) 而未约束 minmax(0, 1fr)`,
      gm.index,
      `替换为 repeat(${gm[1]}, minmax(0, 1fr))，防止内部长文本或代码块撑破列宽。`
    );
  }

  // 11. R046: Hardcoded colors in CSS / inline styles
  const lines = maskedAudit.split('\n');
  let offset = 0;
  let insideRoot = false;
  let insideSvg = false;
  for (const rawLine of lines) {
    const trimmed = rawLine.trim();
    if (/<svg\b/i.test(trimmed)) insideSvg = true;
    if (/:root\b/.test(trimmed)) insideRoot = true;

    const isComment = /^(?:\/\/|\/\*|\*|<!--)/.test(trimmed);
    const isCustomVarDecl = /^--[\w-]+\s*:/.test(trimmed);
    const isCssStyleLine =
      !insideSvg &&
      !insideRoot &&
      !isComment &&
      !isCustomVarDecl &&
      (/(?:color|background|background-color|border|border-color|fill|stroke|box-shadow)\s*:/i.test(trimmed) ||
        /style\s*=\s*["'][^"']*(?:#[0-9a-f]{3,8}|rgba?\()/i.test(trimmed));

    if (isCssStyleLine) {
      const hasVar = /var\(\s*--[\w-]+/.test(trimmed);
      const matches = [...trimmed.matchAll(HEX_RE), ...trimmed.matchAll(RGB_RE)];
      if (matches.length > 0 && !hasVar) {
        const firstCol = matches[0].index ?? 0;
        push(
          'R046',
          matches.length >= 2 ? 'error' : 'warning',
          '布局与页面减法',
          `样式中存在未走语义 CSS 变量的硬编码色值（${matches[0][0]}）`,
          offset + firstCol,
          '替换为语义 CSS 变量（如 var(--surface) / var(--ink) / var(--line) / var(--brand)）。'
        );
      }
    }

    if (insideRoot && /\}/.test(trimmed)) insideRoot = false;
    if (insideSvg && /<\/svg>/i.test(trimmed)) insideSvg = false;
    offset += rawLine.length + 1;
  }

  // 12. R003: Decorative emoji spam (>= 3 emojis in visible non-code text)
  const emojis = [...visibleNonCodeText.matchAll(EMOJI_RE)];
  if (emojis.length >= 3) {
    push(
      'R003',
      'warning',
      '禁令与真实感',
      `页面中出现 ${emojis.length} 个装饰性 Emoji（建议统一单色线性 SVG 图标）`,
      emojis[0].index ?? 0,
      '清理标题/按钮/菜单中的装饰性 Emoji，统一改用单色线性 SVG 图标。'
    );
  }

  const filtered = applyRulePolicy(issues, rulesConfig);
  return filtered.sort((a, b) => (a.location.line ?? 0) - (b.location.line ?? 0) || (a.location.column ?? 0) - (b.location.column ?? 0));
}

function collectFiles(targetPath, ignorePaths = []) {
  const stat = fs.statSync(targetPath);
  if (stat.isFile()) return [targetPath];
  const files = [];
  const walk = (dir) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (entry.name.startsWith('.') || entry.name === 'node_modules') continue;
      const full = path.join(dir, entry.name);
      const rel = path.relative(targetPath, full);
      if (ignorePaths.some((p) => rel.startsWith(p.replace(/\/\*+$/, '')))) continue;
      if (entry.isDirectory()) walk(full);
      else if (entry.isFile() && SCANNABLE_EXTS.has(path.extname(entry.name).toLowerCase())) {
        files.push(full);
      }
    }
  };
  walk(targetPath);
  return files.sort();
}

/**
 * Runs static audit on a source string, file path, or directory path.
 */
export async function auditStatic(sourceOrPath, options = {}) {
  const start = Date.now();
  const isPathLike =
    !options.isRawSource &&
    typeof sourceOrPath === 'string' &&
    sourceOrPath.length < 512 &&
    !sourceOrPath.includes('\n') &&
    fs.existsSync(sourceOrPath);

  try {
    let issues = [];
    let targetLabel = options.fileName || 'inline-source';

    if (isPathLike) {
      targetLabel = sourceOrPath;
      const files = collectFiles(sourceOrPath, options.ignorePaths || []);
      for (const f of files) {
        const content = fs.readFileSync(f, 'utf8');
        const rel = files.length === 1 ? f : path.relative(sourceOrPath, f);
        issues.push(...scanStaticSource(content, { fileName: rel, rulesConfig: options.rules }));
      }
    } else if (typeof sourceOrPath === 'string') {
      if (!options.isRawSource && sourceOrPath.length < 512 && !sourceOrPath.includes('\n') && /\.(html|css|jsx|tsx|js|mjs)$/i.test(sourceOrPath)) {
        return buildAuditReport({
          target: sourceOrPath,
          mode: 'static',
          toolError: `Target file or directory not found: ${sourceOrPath}`
        });
      }
      issues = scanStaticSource(sourceOrPath, {
        fileName: options.fileName || 'inline-source',
        rulesConfig: options.rules
      });
    } else {
      return buildAuditReport({
        target: String(sourceOrPath),
        mode: 'static',
        toolError: 'auditStatic requires a source string or existing file/directory path'
      });
    }

    return buildAuditReport({
      target: targetLabel,
      mode: 'static',
      issues,
      checkedRulesCount: STATIC_RULE_IDS.length,
      durationMs: Math.max(0, Date.now() - start),
      failOn: options.failOn || 'error'
    });
  } catch (err) {
    return buildAuditReport({
      target: String(sourceOrPath),
      mode: 'static',
      toolError: err?.message || String(err)
    });
  }
}
