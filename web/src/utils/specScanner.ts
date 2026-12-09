export type ScanSeverity = 'error' | 'warning' | 'info'

export type ScanCategory =
  | '禁用文案'
  | '表格操作列'
  | '表单控件'
  | '动画'
  | '抽屉状态'
  | '样式令牌'
  | '视觉装饰'

export interface SpecScanIssue {
  id: string
  ruleId: string
  severity: ScanSeverity
  category: ScanCategory
  message: string
  snippet: string
  line: number
  column?: number
  suggestion: string
  /** Optional source label for displaying issues in a multi-file scan. */
  sourceName?: string
}

export interface SpecScanOptions {
  /** Optional source name, used only in the generated fix prompt. */
  fileName?: string
}

const FORBIDDEN_TERMS = [
  '原型演示',
  '演示数据',
  '模拟数据',
  '示例数据',
  '仅供参考',
  'Lorem ipsum',
  '测试数据1',
  '张三李四',
]

const EMOJI_RE = /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu
const HEX_RE = /#[0-9a-f]{3,8}\b/gi
const RGB_RE = /\b(?:rgb|rgba|hsl|hsla)\([^)]*\)/gi

function lineOf(source: string, index: number): number {
  return source.slice(0, Math.max(0, index)).split('\n').length
}

function columnOf(source: string, index: number): number {
  const lastBreak = source.lastIndexOf('\n', Math.max(0, index) - 1)
  return index - lastBreak
}

function sourceLine(source: string, index: number): string {
  const lines = source.split('\n')
  return (lines[lineOf(source, index) - 1] ?? '').trim().slice(0, 240)
}

function issue(
  source: string,
  ruleId: string,
  severity: ScanSeverity,
  category: ScanCategory,
  message: string,
  index: number,
  suggestion: string,
): SpecScanIssue {
  return {
    id: `${ruleId}:${lineOf(source, index)}:${index}`,
    ruleId,
    severity,
    category,
    message,
    snippet: sourceLine(source, index),
    line: lineOf(source, index),
    column: columnOf(source, index),
    suggestion,
  }
}

function pushForbidden(source: string, issues: SpecScanIssue[]): void {
  for (const term of FORBIDDEN_TERMS) {
    const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    const match = new RegExp(escaped, term === 'Lorem ipsum' ? 'gi' : 'g')
    let found: RegExpExecArray | null
    while ((found = match.exec(source)) !== null) {
      issues.push(issue(
        source,
        'forbidden-copy',
        'error',
        '禁用文案',
        `发现禁用占位文案“${term}”`,
        found.index,
        '替换为真实业务口径的标题、状态或数据，不要向用户暴露原型/演示性质。',
      ))
    }
  }
}

function pushNativeSelect(source: string, issues: SpecScanIssue[]): void {
  const selectRe = /<select\b[^>]*>/gi
  let match: RegExpExecArray | null
  while ((match = selectRe.exec(source)) !== null) {
    const tag = match[0]
    if (!/(CustomSelect|custom-select|data-custom-select)/i.test(tag)) {
      issues.push(issue(source, 'native-select', 'warning', '表单控件', '使用了未接管的原生 select', match.index, '改用项目 CustomSelect（或统一封装的选择器），并保留键盘与无障碍行为。'))
    }
  }
}

function pushTableActions(source: string, issues: SpecScanIssue[]): void {
  const buttonTextRe = /<(?:button|a)\b[^>]*>[\s\S]{0,100}?(?:查看|详情)[\s\S]{0,100}?(?:<\/(?:button|a)>)/gi
  let viewMatch: RegExpExecArray | null
  while ((viewMatch = buttonTextRe.exec(source)) !== null) {
    issues.push(issue(source, 'table-view-action', 'warning', '表格操作列', '表格行内直接外露“查看/详情”按钮', viewMatch.index, '将查看/详情归入紧凑的行操作菜单，保留一个主操作，其余放入“更多”。'))
  }

  const cells = /<(?:td|th)\b[^>]*>([\s\S]*?)<\/(?:td|th)>/gi
  let cell: RegExpExecArray | null
  while ((cell = cells.exec(source)) !== null) {
    const body = cell[1]
    const buttons = body.match(/<(?:button|a)\b/gi) ?? []
    if (buttons.length > 2) {
      issues.push(issue(source, 'table-action-overflow', 'error', '表格操作列', `单个操作单元格外露 ${buttons.length} 个按钮`, cell.index, '单元格最多保留 2 个外露操作，其余收进“更多”菜单或详情抽屉。'))
    }
  }
}

function pushKeyframes(source: string, issues: SpecScanIssue[]): void {
  const keyframes = /@(?:-webkit-)?keyframes\s+([\w-]+)\s*\{([\s\S]*?)\}/gi
  let match: RegExpExecArray | null
  while ((match = keyframes.exec(source)) !== null) {
    const body = match[2]
    const hasFrom = /(?:^|[;{}\s])from\s*\{/i.test(body)
    const hasTo = /(?:^|[;{}\s])to\s*\{/i.test(body) || /(?:^|[;{}\s])100%\s*\{/i.test(body)
    if (hasFrom && !hasTo) {
      issues.push(issue(source, 'keyframes-without-to', 'warning', '动画', `@keyframes ${match[1]} 只有 from，没有 to/100%`, match.index, '补齐 to 或 100% 终态，确保动画结束状态稳定且可预测。'))
    }
  }
}

function pushDrawerTop(source: string, issues: SpecScanIssue[]): void {
  const drawerTop = /(?:class(?:Name)?\s*=\s*["'`][^"'`]*\b(?:drawer|抽屉)[^"'`]*\btop\b[^"'`]*["'`]|\.(?:drawer|抽屉)\.top\b)/gi
  let match: RegExpExecArray | null
  while ((match = drawerTop.exec(source)) !== null) {
    issues.push(issue(source, 'drawer-top-state', 'warning', '抽屉状态', '抽屉状态误用了 top 类名', match.index, '使用 is-open/is-visible 或 data-state 表达开合状态；top 应只表示布局位置，不要承担状态语义。'))
  }
}

function pushHardcodedColors(source: string, issues: SpecScanIssue[]): void {
  const lines = source.split('\n')
  let offset = 0
  for (const rawLine of lines) {
    const line = rawLine.trim()
    const isCssLine = /[{:;]/.test(line) && !/^\s*(?:\/\/|\/\*|\*)/.test(line)
    const values = isCssLine ? [...line.matchAll(HEX_RE), ...line.matchAll(RGB_RE)] : []
    const externalToken = /var\(\s*--[\w-]+/.test(line)
    if (values.length > 0 && !externalToken && !/^\s*--[\w-]+\s*:/.test(line)) {
      const first = values[0].index ?? 0
      issues.push(issue(source, 'hardcoded-color', values.length >= 2 ? 'error' : 'warning', '样式令牌', '样式中存在未走 CSS 变量的硬编码色值', offset + first, '将颜色提取为语义化 CSS 变量（如 --color-surface/--color-text），组件中统一使用 var(--token)。'))
    }
    offset += rawLine.length + 1
  }
}

function pushEmoji(source: string, issues: SpecScanIssue[]): void {
  const emojis = [...source.matchAll(EMOJI_RE)]
  if (emojis.length >= 3) {
    const index = emojis[2]?.index ?? 0
    issues.push(issue(source, 'decorative-emoji', 'warning', '视觉装饰', `发现 ${emojis.length} 个装饰性 Emoji，可能造成视觉噪声`, index, '减少装饰性 Emoji；使用图标组件和明确的语义状态色，避免 Emoji 代替产品图标。'))
  }
}

/** Scan HTML, JSX, TSX or CSS source without parsing or external dependencies. */
export function scanSpec(source: string, options: SpecScanOptions = {}): SpecScanIssue[] {
  if (!source.trim()) return []
  const issues: SpecScanIssue[] = []
  pushForbidden(source, issues)
  pushTableActions(source, issues)
  pushNativeSelect(source, issues)
  pushKeyframes(source, issues)
  pushDrawerTop(source, issues)
  pushHardcodedColors(source, issues)
  pushEmoji(source, issues)
  if (options.fileName) {
    for (const item of issues) item.sourceName = options.fileName
  }
  return issues.sort((a, b) => a.line - b.line || (a.column ?? 0) - (b.column ?? 0))
}

export function buildFixPromptFromScan(issues: SpecScanIssue[], fileName = '当前页面'): string {
  if (issues.length === 0) return `请检查${fileName}并保持现有功能不变；本次扫描未发现需要修复的问题。`
  const grouped = new Map<string, SpecScanIssue[]>()
  for (const item of issues) grouped.set(item.ruleId, [...(grouped.get(item.ruleId) ?? []), item])
  const sections = [...grouped.values()].map((items, index) => {
    const first = items[0]
    const locations = items.map((item) => `第 ${item.line} 行（${item.snippet || '命中片段'}）`).join('；')
    return `${index + 1}. 【${first.category}/${first.severity}】${first.message}\n   位置：${locations}\n   修复：${first.suggestion}`
  }).join('\n')
  return `请修复${fileName}中以下扫描问题，保持现有业务逻辑、数据结构与视觉风格不变，不要引入外部依赖：\n${sections}\n\n完成后请逐项自检：禁用文案已清理、表格操作收敛、选择器已统一接管、动画有稳定终态、抽屉状态语义清晰、颜色走 CSS 变量、装饰 Emoji 克制。`
}

export { FORBIDDEN_TERMS }
