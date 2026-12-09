import { COMPONENTS_CATALOG, type ComponentCatalogItem } from '../data/componentsCatalog'
import { RULE_MODULES, RuleModule } from '../data/rules'
import {
  buildAccentOverrideCssBlock,
  buildEffectiveTokensCss,
  getAccentPreset,
  getStyleById,
  hasDedicatedStyleFolder,
  isDefaultAccentPreset
} from '../data/styles'

export type PromptBuildMode = 'standalone' | 'local'

export interface CombinedPromptOptions {
  styleId: string
  accentId?: string
  selectedRuleIds: string[]
  mode: PromptBuildMode
  projectName: string
  requirement: string
  includeTokensCss: boolean
  extraGlobalRules?: string[]
  techStack?: TechStack
}

export type TechStack = 'html' | 'react-tailwind' | 'react-antd' | 'vue'

function buildGlobalRulesBlock(rules?: string[]): string {
  const cleaned = (rules ?? []).map((rule) => rule.trim()).filter(Boolean)
  return cleaned.length > 0
    ? `\n## Always-On 全局设计铁律（最高优先级）\n${cleaned.map((rule, index) => `${index + 1}. ${rule}`).join('\n')}\n`
    : ''
}

function buildTechStackBlock(techStack?: TechStack): string {
  if (!techStack) return ''
  const constraints: Record<TechStack, string> = {
    html: '使用语义化 HTML、原生 CSS 与少量无依赖 JavaScript；避免引入框架运行时。',
    'react-tailwind': '使用 React 函数组件与 Tailwind CSS utility classes；状态通过 hooks 管理，避免内联重复样式。',
    'react-antd': '使用 React 函数组件与 Ant Design 组件；优先复用 antd tokens/组件，必要时用 CSS Modules 做局部覆盖。',
    vue: '使用 Vue 3 Composition API 与单文件组件；状态通过 ref/reactive 管理，模板保持语义清晰。'
  }
  return `\n## 目标技术栈落地约束（${techStack}）\n- ${constraints[techStack]}\n`
}

export function getRuleModuleForComponent(item: ComponentCatalogItem): RuleModule {
  const direct = RULE_MODULES.find((r) => r.id === item.ruleId)
  if (direct) return direct

  const fallback = item.legacySpecId
    ? RULE_MODULES.find((r) => r.id === item.legacySpecId)
    : undefined

  const rules =
    item.specRules && item.specRules.length > 0
      ? item.specRules
      : fallback?.rules ?? [
          `严格遵循「${item.title}」的视觉结构与交互状态机：${item.subtitle}`,
          `关键能力覆盖：${item.highlights.join('、')}，状态反馈清晰且支持键盘可访问性。`,
          '主色与表面层级统一引用 var(--brand)、--surface、--ink 与 --line，确保切换风格时形态自洽。'
        ]

  const verifyChecks =
    item.verifyChecks && item.verifyChecks.length > 0
      ? item.verifyChecks
      : fallback?.verifyChecks ?? [
          `${item.title} 的核心状态切换与交互反馈真实生效`,
          '组件在浅色、深色、直角与高对比线框风格下均保持清晰可读',
          '键盘聚焦环与 Esc 退出/收起逻辑正常'
        ]

  return {
    id: item.ruleId,
    title: item.title,
    category: item.category,
    defaultSelected: false,
    summary: item.subtitle,
    rules,
    refactorPrompt: `请按以下「${item.title}」规范改造当前界面中的对应模块：
${rules.map((r, i) => `${i + 1}. ${r}`).join('\n')}`,
    createPrompt: `新建「${item.title}」组件或业务模块时请严格遵守：
${rules.map((r, i) => `${i + 1}. ${r}`).join('\n')}`,
    verifyChecks
  }
}

const RULE_MODULE_BY_ID = new Map<string, RuleModule>(RULE_MODULES.map((m) => [m.id, m]))
const CATALOG_BY_RULE_ID = new Map<string, ComponentCatalogItem>(
  COMPONENTS_CATALOG.map((c) => [c.ruleId, c])
)

/**
 * 统一解析任意 ruleId（覆盖 RULE_MODULES 与全部 95 项组件内联 specRules），彻底避免打包袋静默丢项。
 */
export function resolveRuleModuleById(ruleId: string): RuleModule | undefined {
  const direct = RULE_MODULE_BY_ID.get(ruleId)
  if (direct) return direct
  const item = CATALOG_BY_RULE_ID.get(ruleId)
  if (item) return getRuleModuleForComponent(item)
  return undefined
}

/**
 * 全站规范目录：合并 RULE_MODULES 与其余由 componentsCatalog 内联定义的组件规范（按 ruleId 去重）。
 */
export const ALL_RULE_MODULES: RuleModule[] = (() => {
  const list: RuleModule[] = [...RULE_MODULES]
  const seen = new Set(list.map((r) => r.id))
  for (const item of COMPONENTS_CATALOG) {
    if (!seen.has(item.ruleId)) {
      list.push(getRuleModuleForComponent(item))
      seen.add(item.ruleId)
    }
  }
  return list
})()

export function resolveSelectedRuleModules(selectedRuleIds: string[]): RuleModule[] {
  const seen = new Set<string>()
  const resolved: RuleModule[] = []
  for (const id of selectedRuleIds) {
    if (seen.has(id)) continue
    const mod = resolveRuleModuleById(id)
    if (mod) {
      resolved.push(mod)
      seen.add(id)
    }
  }
  return resolved
}

export function buildStyleInitPrompt(styleId: string, accentId?: string): string {
  const style = getStyleById(styleId)
  const accent = getAccentPreset(style, accentId)
  if (isDefaultAccentPreset(style, accent.id)) {
    return style.initPrompt
  }
  const overrideCss = buildAccentOverrideCssBlock(style, accent.id)
  return `${style.initPrompt}\n\n【主题色切换：${accent.name}】\n- 请将当前风格主色变量统一覆写为：--brand: ${accent.brand}、--brand-d: ${accent.brandD}、--brand-2: ${accent.brand2}、--brand-bg: ${accent.brandBg}、--brand-line: ${accent.brandLine}、--brand-ring: ${accent.brandRing}。\n\`\`\`css\n${overrideCss}\n\`\`\``
}

export function buildCombinedPrompt(options: CombinedPromptOptions): string {
  const style = getStyleById(options.styleId)
  const accent = getAccentPreset(style, options.accentId)
  const isDefaultAccent = isDefaultAccentPreset(style, accent.id)
  const effectiveTokensCss = buildEffectiveTokensCss(style, accent.id)
  const accentOverrideCss = buildAccentOverrideCssBlock(style, accent.id)
  const selectedRules = resolveSelectedRuleModules(options.selectedRuleIds)
  const projectLabel = options.projectName.trim() || '目标项目高保真原型'
  const requirementBlock = options.requirement.trim()
    ? `\n## 本次需求说明\n${options.requirement.trim()}\n`
    : ''
  const globalRulesBlock = buildGlobalRulesBlock(options.extraGlobalRules)
  const techStackBlock = buildTechStackBlock(options.techStack)

  if (options.mode === 'local') {
    const ruleFocus =
      selectedRules.length > 0
        ? selectedRules.map((r) => `- **${r.title}**：${r.summary}`).join('\n')
        : '- 遵循 `00-全局规则.md` 全部核心交互约束'

    const dedicated = hasDedicatedStyleFolder(style)
    const folderPath = `UI设计规范/styles/${style.folderName}`
    const annotationStep = options.selectedRuleIds.includes('annotation')
      ? `${dedicated ? '4' : '4'}. \`UI设计规范/01-批注与PRD规范.md\`\n`
      : ''

    const step1 = dedicated
      ? `1. \`UI设计规范/README.md\`
2. \`UI设计规范/00-全局规则.md\`
3. \`${folderPath}/风格说明.md\`
${annotationStep}`
      : `1. \`UI设计规范/README.md\`
2. \`UI设计规范/00-全局规则.md\`
3. 基础结构样式目录参考 \`${folderPath}/风格说明.md\`（「${style.name}」无独立本地样式目录，以下方内置视觉描述与 CSS 变量为准）
${annotationStep}`

    const accentNote = isDefaultAccent
      ? ''
      : `\n- **主题色覆写（${accent.name}）**：在引入基础样式后追加以下主题色变量（主色 \`--brand: ${accent.brand}\` / \`--brand-d: ${accent.brandD}\` / \`--brand-bg: ${accent.brandBg}\`），切勿继续写死默认主色：\n\`\`\`css\n${accentOverrideCss}\n\`\`\``

    const step2 = dedicated
      ? `- 视觉样式直接复用 \`${folderPath}/tokens.css\` 与 \`${folderPath}/components.css\`，不要自行重写平行样式，也不要新增无关主色。${accentNote}
- ${style.forbidden.slice(0, 2).join('；')}。`
      : `- 「${style.name}」在本地目录中没有独立文件夹，组件基础结构请复用 \`${folderPath}/components.css\`，设计变量请直接使用下方针对「${style.name}${isDefaultAccent ? '' : ` · ${accent.name}`}」定制的 \`tokens.css\` 覆盖，不要凭空创建不存在的样式路径。
- 视觉指引：${style.initPrompt}
\`\`\`css
${effectiveTokensCss.trim()}
\`\`\`
- ${style.forbidden.slice(0, 2).join('；')}。`

    return `请为「${projectLabel}」构建或迭代高保真原型，严格按本仓库 UI 设计规范执行。

## 第一步：先按顺序读取规范文件（不要跳过）
${step1}
## 第二步：样式复用约定
${step2}

## 第三步：本次重点遵守的规则模块（共 ${selectedRules.length} 项）
${ruleFocus}
${globalRulesBlock}${techStackBlock}${requirementBlock}
## 交付前要求
- 先用不超过 10 行说明你的理解与页面/浮层规划，有歧义先确认再编码。
- 完成后按规范逐项自检（交互无报错、布局无重复大标题/孤立按钮行、视觉符合预期），并说明已验证内容与未验证边界。`
  }

  const ruleSections = selectedRules
    .map((rule, index) => {
      const bullets = rule.rules.map((line) => `  - ${line}`).join('\n')
      return `### ${index + 1}. ${rule.title}\n${bullets}`
    })
    .join('\n\n')

  const accentSection = isDefaultAccent
    ? ''
    : `\n### 当前选中主题色：「${accent.name}」\n- 主色变量统一覆写为：\`--brand: ${accent.brand}\`、\`--brand-d: ${accent.brandD}\`、\`--brand-2: ${accent.brand2}\`、\`--brand-bg: ${accent.brandBg}\`、\`--brand-line: ${accent.brandLine}\`、\`--brand-ring: ${accent.brandRing}\`${
        options.includeTokensCss
          ? '（已同步写入下方 tokens.css）。'
          : `。\n\`\`\`css\n${accentOverrideCss}\n\`\`\``
      }\n`

  const tokensSnippet = options.includeTokensCss
    ? `\n## 附：核心 CSS 变量（tokens.css${isDefaultAccent ? '' : ` · 已应用「${accent.name}」`}，直接引入勿写死色值）\n\`\`\`css\n${effectiveTokensCss.trim()}\n\`\`\`\n`
    : ''

  return `你现在担任资深 B 端产品与前端工程师，请为「${projectLabel}」设计并实现高保真原型。请严格遵守以下视觉风格与交互规范：

## 一、视觉风格：「${style.name}」${isDefaultAccent ? '' : `（主题色：${accent.name}）`}
${style.initPrompt}
${accentSection}
### 视觉红线（禁止事项）
${style.forbidden.map((item) => `- ${item}`).join('\n')}
${tokensSnippet}
## 二、交互与组件规范（已选 ${selectedRules.length} 项）
${ruleSections || '- 请保持克制的导航层级与一致的交互体验。'}
${globalRulesBlock}${techStackBlock}${requirementBlock}
## 三、执行与自检约定
1. 动手前先简要说明页面结构与交互流（能用抽屉/弹窗解决的不新增独立主页面）。
2. 所有数据按真实产品口径自然呈现，界面与文案中不要出现任何非真实产品口径的占位声明。
3. 完成后汇报已验证的构建与交互路径。`
}

export interface ComponentPromptOptions {
  rule: RuleModule
  styleId: string
  accentId?: string
  intent: 'refactor' | 'create'
  withStyleTokens: boolean
  extraGlobalRules?: string[]
  techStack?: TechStack
}

export function buildComponentPrompt({
  rule,
  styleId,
  accentId,
  intent,
  withStyleTokens,
  extraGlobalRules,
  techStack
}: ComponentPromptOptions): string {
  const style = getStyleById(styleId)
  const accent = getAccentPreset(style, accentId)
  const isDefaultAccent = isDefaultAccentPreset(style, accent.id)
  const base = intent === 'refactor' ? rule.refactorPrompt : rule.createPrompt

  const accentTitle = isDefaultAccent ? '' : ` · 主题色「${accent.name}」`
  const accentDetail = isDefaultAccent
    ? `- 主色引用 var(--brand) (${accent.brand}) / var(--brand-d) (${accent.brandD}) / var(--brand-bg) (${accent.brandBg})，文字使用 --ink / --ink-2 / --ink-3，全局开启 tabular-nums。`
    : `- 当前已切换主题色「${accent.name}」：主色变量统一使用 --brand: ${accent.brand}、--brand-d: ${accent.brandD}、--brand-bg: ${accent.brandBg}、--brand-line: ${accent.brandLine}、--brand-ring: ${accent.brandRing}，文字使用 --ink / --ink-2 / --ink-3，全局开启 tabular-nums。`

  const styleBlock = withStyleTokens
    ? `\n\n【同步套用「${style.name}」${accentTitle}视觉约束】\n- ${style.tagline}\n${accentDetail}\n- 边界限制：${style.forbidden.join('；')}。`
    : '\n\n【样式边界】\n- 仅按上述规范调整组件交互逻辑、DOM 结构与层级关系，保留当前项目既有视觉色板。'

  const verifyBlock = `\n\n【改完必查验收点】\n${rule.verifyChecks.map((c) => `- [ ] ${c}`).join('\n')}`
  const globalRulesBlock = buildGlobalRulesBlock(extraGlobalRules)
  const techStackBlock = buildTechStackBlock(techStack)

  return `${base}${globalRulesBlock}${techStackBlock}${styleBlock}${verifyBlock}`
}
