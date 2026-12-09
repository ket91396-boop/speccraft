import {
  COMPONENTS_CATALOG,
  ComponentId,
  resolveCanonicalComponentId
} from '../data/componentsCatalog'
import { getStyleById } from '../data/styles'
import type { StagedComponentEntry, StagedSystemMeta } from '../staging/systems/types'

export type StagingSystemId =
  | 'antd'
  | 'tdesign'
  | 'material3'
  | 'beautifului'
  | 'carbon'
  | 'polaris'
  | 'apple-hig'
  | 'vercel-geist'
  | 'linear'
  | 'notion'
  | 'stripe'
  | 'neo-brutalism'

export interface StagingSystemInfo {
  systemId: StagingSystemId
  name: string
  shortName: string
  styleId: string
  count: number
  commonCovered: number
  badge: string
  isDark: boolean
  brandColor: string
  surfaceBg: string
  officialHome: string
  tagline: string
}

export interface LoadedStagingSystem {
  meta: StagedSystemMeta
  registry: StagedComponentEntry[]
  byKey: Map<string, StagedComponentEntry>
}

export const STAGING_SYSTEMS: StagingSystemInfo[] = [
  {
    systemId: 'antd',
    name: 'Ant Design + Ant Design X',
    shortName: 'Ant Design',
    styleId: 'antd-enterprise',
    count: 68,
    commonCovered: 25,
    badge: '蚂蚁 AntD',
    isDark: false,
    brandColor: '#1677FF',
    surfaceBg: '#FFFFFF',
    officialHome: 'https://ant.design/',
    tagline: '68 项蚂蚁企业级与 AntD X AI 原生组件：双栏 RangePicker、EditableProTable、Thinking 链与气泡对话。'
  },
  {
    systemId: 'tdesign',
    name: 'Tencent TDesign',
    shortName: 'TDesign',
    styleId: 'tdesign-tencent',
    count: 43,
    commonCovered: 20,
    badge: '腾讯 TDesign',
    isDark: false,
    brandColor: '#0052D9',
    surfaceBg: '#FFFFFF',
    officialHome: 'https://tdesign.tencent.com/',
    tagline: '43 项腾讯企业级 React 组件：带状态点 Tabs、独立确定流选择器、穿梭树与多维筛选。'
  },
  {
    systemId: 'material3',
    name: 'Google Material 3',
    shortName: 'Material 3',
    styleId: 'material-tonal-violet',
    count: 30,
    commonCovered: 12,
    badge: 'Google M3',
    isDark: false,
    brandColor: '#6750A4',
    surfaceBg: '#FEF7FF',
    officialHome: 'https://m3.material.io/',
    tagline: '30 项 Google M3 原生组件：28px Tonal 日历切输入、Navigation Rail、Bottom Sheet 与扩展 FAB。'
  },
  {
    systemId: 'beautifului',
    name: 'Beautiful UI',
    shortName: 'Beautiful UI',
    styleId: 'crafted-studio-blue',
    count: 21,
    commonCovered: 8,
    badge: 'Beautiful UI',
    isDark: false,
    brandColor: '#0285FF',
    surfaceBg: '#FFFFFF',
    officialHome: 'https://www.beautifului.dev/',
    tagline: '21 项 AI 原生交互标杆：60 行 CRM Records Table、ew-resize Fine-tune 卡、Prompt Bar 与擦洗洞察图。'
  },
  {
    systemId: 'carbon',
    name: 'IBM Carbon',
    shortName: 'IBM Carbon',
    styleId: 'carbon-sharp-grid',
    count: 25,
    commonCovered: 15,
    badge: 'IBM Carbon',
    isDark: false,
    brandColor: '#0F62FE',
    surfaceBg: '#FFFFFF',
    officialHome: 'https://carbondesignsystem.com/',
    tagline: '25 项零圆角工业网格组件：顶部纯蓝滑出 Batch Action Bar、48px 行高、Tile 与底线输入。'
  },
  {
    systemId: 'polaris',
    name: 'Shopify Polaris',
    shortName: 'Polaris',
    styleId: 'polaris-merchant-green',
    count: 26,
    commonCovered: 13,
    badge: 'Shopify Polaris',
    isDark: false,
    brandColor: '#008060',
    surfaceBg: '#F1F2F4',
    officialHome: 'https://polaris-react.shopify.com/',
    tagline: '26 项商家务实组件：IndexTable 视图表、Annotated 双栏说明表单、Popover 筛选与 Save Bar。'
  },
  {
    systemId: 'apple-hig',
    name: 'Apple HIG (macOS)',
    shortName: 'Apple HIG',
    styleId: 'frosted-glass-apple',
    count: 25,
    commonCovered: 14,
    badge: 'Apple HIG',
    isDark: false,
    brandColor: '#007AFF',
    surfaceBg: '#F5F7FA',
    officialHome: 'https://developer.apple.com/design/human-interface-guidelines',
    tagline: '25 项 macOS Web 适用原生控件：半透明 Source List、Grouped Inset、Segmented 滑块与 PathControl。'
  },
  {
    systemId: 'vercel-geist',
    name: 'Vercel Geist',
    shortName: 'Vercel Geist',
    styleId: 'minimal-bw',
    count: 23,
    commonCovered: 12,
    badge: 'Vercel Geist',
    isDark: false,
    brandColor: '#171717',
    surfaceBg: '#FFFFFF',
    officialHome: 'https://vercel.com/geist/introduction',
    tagline: '23 项极简开发态组件：1px 实线网格、黑白双极高对比、Copyable CLI 条与部署日志流。'
  },
  {
    systemId: 'linear',
    name: 'Linear Dark',
    shortName: 'Linear',
    styleId: 'linear-dark',
    count: 13,
    commonCovered: 12,
    badge: 'Linear',
    isDark: true,
    brandColor: '#6B65D8',
    surfaceBg: '#101012',
    officialHome: 'https://linear.app/docs/issues',
    tagline: '13 项暗夜丝绒键盘流：微紫炭灰层级、单行 Issue 悬停 C/L/S 快捷键弹层与自然语言日期。'
  },
  {
    systemId: 'notion',
    name: 'Notion Blocks',
    shortName: 'Notion',
    styleId: 'notion-blocks',
    count: 13,
    commonCovered: 12,
    badge: 'Notion',
    isDark: false,
    brandColor: '#2383E2',
    surfaceBg: '#FFFFFF',
    officialHome: 'https://www.notion.com/help/writing-and-editing-basics',
    tagline: '13 项文档块无框体系：去边框 Property 行、Database Table/Board/List 切换与 Peek 预览弹窗。'
  },
  {
    systemId: 'stripe',
    name: 'Stripe Fintech',
    shortName: 'Stripe',
    styleId: 'stripe-fintech',
    count: 13,
    commonCovered: 12,
    badge: 'Stripe',
    isDark: false,
    brandColor: '#635BFF',
    surfaceBg: '#F6F9FC',
    officialHome: 'https://docs.stripe.com/elements/appearance-api',
    tagline: '13 项金融精雕组件：Checkout 拼合字段与实时 Luhn/税号校验、周期对比日期与右对齐资金流水。'
  },
  {
    systemId: 'neo-brutalism',
    name: 'Neo-Brutalism',
    shortName: 'Neo-Brutalism',
    styleId: 'neo-brutalism',
    count: 13,
    commonCovered: 12,
    badge: 'Neo-Brutal',
    isDark: false,
    brandColor: '#FFDC58',
    surfaceBg: '#FFFDF5',
    officialHome: 'https://www.neobrutalism.dev/',
    tagline: '13 项新粗野主义撞色组件：2px 纯黑实线边框、4px 硬偏移投影、按压位移物理反馈。'
  }
]

/**
 * 95 项权威组件 ID → 12 套设计系统下已注册的真实 componentKey 映射
 * 严格对应 12 个 registry.ts（共 313 条注册 / 111 个独特键值），无任何伪造或遗漏
 */
export const NATIVE_STAGING_MAP: Record<ComponentId, Partial<Record<StagingSystemId, string[]>>> = {
  // 1. 通用基础 (01-09)
  button: {
    antd: ['button'],
    'apple-hig': ['button'],
    carbon: ['button'],
    linear: ['button'],
    material3: ['button'],
    'neo-brutalism': ['button'],
    notion: ['button'],
    polaris: ['button'],
    stripe: ['button'],
    tdesign: ['button'],
    'vercel-geist': ['button']
  },
  'float-button': {
    antd: ['float-button'],
    material3: ['float-button', 'extended-fab', 'fab-menu']
  },
  typography: {
    antd: ['typography'],
    'apple-hig': ['typography'],
    polaris: ['typography'],
    tdesign: ['typography']
  },
  link: {
    carbon: ['link']
  },
  'icon-badge': {
    antd: ['icon-badge'],
    material3: ['icon-badge'],
    polaris: ['icon-badge'],
    tdesign: ['icon-badge'],
    'vercel-geist': ['icon-badge']
  },
  'tag-chip': {
    antd: ['tag-chip'],
    carbon: ['tag-chip'],
    material3: ['tag-chip'],
    polaris: ['tag-chip']
  },
  'divider-space': {
    antd: ['divider-space'],
    material3: ['divider-space'],
    tdesign: ['divider-space'],
    'vercel-geist': ['divider-space']
  },
  'kbd-action': {},
  'border-beam': {
    antd: ['border-beam']
  },

  // 2. 导航与布局 (10-19)
  'sidebar-nav': {
    antd: ['sidebar-nav'],
    'apple-hig': ['sidebar-nav'],
    beautifului: ['sidebar-nav'],
    carbon: ['sidebar-nav'],
    linear: ['sidebar-nav'],
    material3: ['sidebar-nav', 'navigation-rail'],
    'neo-brutalism': ['sidebar-nav'],
    notion: ['sidebar-nav'],
    stripe: ['sidebar-nav'],
    tdesign: ['sidebar-nav']
  },
  toolbar: {
    'apple-hig': ['toolbar', 'apple-window-toolbar'],
    material3: ['toolbar', 'app-bars']
  },
  'bottom-bar': {
    material3: ['bottom-bar']
  },
  breadcrumb: {
    antd: ['breadcrumb'],
    'apple-hig': ['breadcrumb'],
    carbon: ['breadcrumb'],
    polaris: ['breadcrumb']
  },
  'dropdown-menu': {
    antd: ['dropdown-menu'],
    'apple-hig': ['dropdown-menu'],
    carbon: ['dropdown-menu'],
    material3: ['dropdown-menu'],
    'vercel-geist': ['dropdown-menu']
  },
  'tabs-segmented': {
    antd: ['tabs-segmented'],
    'apple-hig': ['tabs-segmented'],
    carbon: ['tabs-segmented'],
    linear: ['tabs-segmented'],
    material3: ['tabs-segmented'],
    'neo-brutalism': ['tabs-segmented'],
    notion: ['tabs-segmented'],
    polaris: ['tabs-segmented'],
    stripe: ['tabs-segmented'],
    tdesign: ['tabs-segmented']
  },
  pagination: {
    antd: ['pagination'],
    carbon: ['pagination'],
    polaris: ['pagination'],
    tdesign: ['pagination']
  },
  steps: {
    antd: ['steps'],
    tdesign: ['steps']
  },
  anchor: {
    antd: ['anchor'],
    tdesign: ['anchor']
  },
  'layout-savebar': {
    antd: ['layout-savebar']
  },

  // 3. 表单录入 (20-37)
  form: {
    antd: ['form'],
    'apple-hig': ['form'],
    carbon: ['form'],
    linear: ['form'],
    material3: ['form'],
    'neo-brutalism': ['form'],
    notion: ['form'],
    polaris: ['form'],
    stripe: ['form'],
    tdesign: ['form'],
    'vercel-geist': ['form']
  },
  input: {
    antd: ['antd-input'],
    polaris: ['semantic-fields'],
    tdesign: ['tdesign-input-family']
  },
  'input-number': {
    antd: ['input-number'],
    carbon: ['input-number'],
    linear: ['input-number'],
    'neo-brutalism': ['input-number'],
    notion: ['input-number'],
    stripe: ['input-number'],
    tdesign: ['input-number']
  },
  'search-bar': {
    carbon: ['search-bar'],
    material3: ['search-bar']
  },
  select: {
    antd: ['select'],
    'apple-hig': ['select'],
    carbon: ['select'],
    linear: ['select'],
    'neo-brutalism': ['select'],
    notion: ['select'],
    polaris: ['select'],
    stripe: ['select'],
    tdesign: ['select'],
    'vercel-geist': ['select']
  },
  cascader: {
    antd: ['cascader'],
    tdesign: ['cascader']
  },
  'tree-select': {
    antd: ['tree-select'],
    tdesign: ['tree-select']
  },
  'choice-controls': {
    antd: ['choice-controls'],
    'apple-hig': ['choice-controls'],
    carbon: ['choice-controls'],
    material3: ['choice-controls'],
    polaris: ['choice-controls'],
    tdesign: ['choice-controls'],
    'vercel-geist': ['choice-controls']
  },
  'slider-rate': {
    antd: ['slider-rate'],
    'apple-hig': ['slider-rate'],
    material3: ['slider-rate'],
    tdesign: ['slider-rate']
  },
  'date-picker': {
    antd: ['date-picker'],
    'apple-hig': ['date-picker'],
    carbon: ['date-picker'],
    linear: ['date-picker'],
    material3: ['date-picker'],
    'neo-brutalism': ['date-picker'],
    notion: ['date-picker'],
    polaris: ['date-picker'],
    stripe: ['date-picker'],
    tdesign: ['date-picker']
  },
  'time-picker': {
    antd: ['time-picker'],
    'apple-hig': ['time-picker'],
    material3: ['time-picker'],
    tdesign: ['time-picker']
  },
  'color-picker': {
    antd: ['color-picker'],
    'apple-hig': ['color-picker'],
    polaris: ['color-picker'],
    tdesign: ['color-picker']
  },
  upload: {
    antd: ['upload'],
    carbon: ['upload'],
    polaris: ['upload'],
    tdesign: ['upload']
  },
  transfer: {
    antd: ['transfer'],
    tdesign: ['transfer']
  },
  'mention-tags': {
    antd: ['mention-tags'],
    'apple-hig': ['mention-tags']
  },
  'condition-builder': {
    tdesign: ['condition-builder']
  },
  'address-phone': {
    'vercel-geist': ['address-phone']
  },
  'checkout-form': {
    stripe: ['checkout-workspace']
  },

  // 4. 数据展示 (38-58)
  table: {
    antd: ['table'],
    'apple-hig': ['table'],
    beautifului: ['table'],
    carbon: ['table'],
    linear: ['table'],
    'neo-brutalism': ['table'],
    notion: ['table'],
    polaris: ['table', 'resource-table'],
    stripe: ['table'],
    tdesign: ['table'],
    'vercel-geist': ['table']
  },
  filter: {
    beautifului: ['filter'],
    linear: ['filter'],
    'neo-brutalism': ['filter'],
    notion: ['filter'],
    stripe: ['filter']
  },
  'card-list': {
    antd: ['card-list'],
    carbon: ['card-list'],
    material3: ['card-list', 'm3-lists'],
    polaris: ['card'],
    tdesign: ['card-list']
  },
  accordion: {
    antd: ['accordion'],
    'apple-hig': ['accordion'],
    carbon: ['accordion'],
    tdesign: ['accordion'],
    'vercel-geist': ['accordion']
  },
  tree: {
    antd: ['tree'],
    'apple-hig': ['tree'],
    carbon: ['tree'],
    tdesign: ['tree'],
    'vercel-geist': ['tree']
  },
  descriptions: {
    antd: ['descriptions'],
    tdesign: ['descriptions']
  },
  timeline: {
    antd: ['timeline'],
    tdesign: ['timeline']
  },
  calendar: {
    antd: ['calendar'],
    tdesign: ['calendar'],
    'vercel-geist': ['calendar']
  },
  statistic: {
    antd: ['statistic']
  },
  qrcode: {
    antd: ['qrcode-statistic'],
    tdesign: ['qrcode-statistic']
  },
  carousel: {
    antd: ['carousel'],
    material3: ['carousel'],
    tdesign: ['carousel']
  },
  'image-preview': {
    antd: ['image-preview'],
    tdesign: ['image-preview']
  },
  video: {
    'vercel-geist': ['video']
  },
  comment: {
    tdesign: ['comment']
  },
  masonry: {
    antd: ['masonry']
  },
  'virtual-list': {
    antd: ['virtual-list']
  },
  'relative-time-card': {
    'vercel-geist': ['relative-time-card']
  },
  'developer-media': {
    'vercel-geist': ['developer-media']
  },
  'block-editor': {
    notion: ['block-editor']
  },
  'workspace-showcase': {
    'apple-hig': ['apple-system-experiences'],
    linear: ['issue-workspace'],
    'neo-brutalism': ['action-workspace'],
    'vercel-geist': ['deployment-workspace']
  },
  'config-provider': {
    antd: ['config-provider', 'x-provider']
  },

  // 5. 反馈与可视化 (59-72)
  modal: {
    antd: ['modal'],
    'apple-hig': ['modal'],
    carbon: ['modal'],
    linear: ['modal'],
    material3: ['modal'],
    'neo-brutalism': ['modal'],
    notion: ['modal'],
    polaris: ['modal'],
    stripe: ['modal'],
    tdesign: ['modal'],
    'vercel-geist': ['modal']
  },
  drawer: {
    antd: ['drawer'],
    material3: ['drawer'],
    polaris: ['drawer'],
    tdesign: ['drawer'],
    'vercel-geist': ['drawer']
  },
  'bottom-sheet': {
    material3: ['bottom-sheet']
  },
  alert: {
    antd: ['alert'],
    polaris: ['alert'],
    tdesign: ['alert'],
    'vercel-geist': ['alert']
  },
  'toast-message': {
    antd: ['toast-message'],
    linear: ['toast-message'],
    material3: ['toast-message'],
    'neo-brutalism': ['toast-message'],
    notion: ['toast-message'],
    stripe: ['toast-message']
  },
  notification: {
    antd: ['notification'],
    'apple-hig': ['notification'],
    carbon: ['notification'],
    tdesign: ['notification']
  },
  'tooltip-popover': {
    antd: ['tooltip-popover'],
    'apple-hig': ['tooltip-popover'],
    carbon: ['tooltip-popover'],
    material3: ['tooltip-popover'],
    polaris: ['tooltip-popover', 'popover'],
    tdesign: ['tooltip-popover'],
    'vercel-geist': ['tooltip-popover']
  },
  popconfirm: {
    antd: ['popconfirm']
  },
  progress: {
    antd: ['progress'],
    'apple-hig': ['progress'],
    carbon: ['progress'],
    material3: ['progress'],
    polaris: ['progress'],
    tdesign: ['progress'],
    'vercel-geist': ['progress']
  },
  'skeleton-spin': {
    antd: ['skeleton-spin'],
    material3: ['skeleton-spin'],
    polaris: ['skeleton', 'spinner']
  },
  'empty-result': {
    antd: ['empty-result'],
    polaris: ['empty-result'],
    tdesign: ['empty-result']
  },
  tour: {
    antd: ['tour'],
    tdesign: ['tour']
  },
  watermark: {
    antd: ['watermark'],
    tdesign: ['watermark']
  },
  chart: {
    'apple-hig': ['chart']
  },

  // 6. AI 原生 (73-95)
  'ai-chat': {
    antd: ['ai-chat'],
    beautifului: ['ai-chat']
  },
  'ai-conversations': {
    antd: ['ai-conversations'],
    beautifului: ['ai-conversations']
  },
  'ai-thought': {
    antd: ['ai-thought'],
    beautifului: ['ai-thought']
  },
  'ai-tool-calls': {
    beautifului: ['ai-tool-calls']
  },
  'ai-prompts': {
    antd: ['ai-prompts']
  },
  'ai-prompt-bar': {
    antd: ['ai-prompt-bar'],
    beautifului: ['ai-prompt-bar']
  },
  'ai-attachments': {
    antd: ['ai-attachments']
  },
  'ai-file-folder': {
    antd: ['ai-file-folder']
  },
  'ai-actions': {
    antd: ['ai-actions']
  },
  'ai-approval': {
    beautifului: ['ai-approval']
  },
  'ai-loading': {
    beautifului: ['ai-loading']
  },
  'ai-tasks': {
    beautifului: ['ai-tasks']
  },
  'ai-recommendation': {
    beautifului: ['ai-recommendation']
  },
  'ai-context-cards': {
    antd: ['ai-context-cards'],
    beautifului: ['ai-context-cards']
  },
  'ai-diff-table': {
    beautifului: ['ai-diff-table']
  },
  'ai-command-search': {
    antd: ['ai-command-search'],
    beautifului: ['ai-command-search'],
    linear: ['ai-command-search'],
    'neo-brutalism': ['ai-command-search'],
    notion: ['ai-command-search'],
    stripe: ['ai-command-search'],
    'vercel-geist': ['ai-command-search']
  },
  'ai-flowchart': {
    antd: ['ai-flowchart'],
    beautifului: ['ai-flowchart']
  },
  'ai-insight-cards': {
    beautifului: ['ai-insight-cards']
  },
  'ai-code-block': {
    antd: ['ai-code-block'],
    beautifului: ['ai-code-block'],
    carbon: ['ai-code-block'],
    'vercel-geist': ['ai-code-block']
  },
  'ai-fine-tune': {
    beautifului: ['layout-inspector']
  },
  'ai-selection-actions': {
    beautifului: ['selection-actions']
  },
  'ai-agent-screen': {
    beautifului: ['ai-agent-screen']
  },
  'ai-label': {
    carbon: ['ai-label']
  }
}

export const KEY_ALIASES: Partial<Record<StagingSystemId, Record<string, string>>> = {
  'vercel-geist': { 'kbd-action': 'ai-command-search' },
  polaris: { tooltip: 'tooltip-popover' },
  material3: { 'm3-toolbars': 'toolbar' }
}

export function resolveAliasKey(systemId: StagingSystemId, key: string): string {
  return KEY_ALIASES[systemId]?.[key] ?? key
}

export function getNativeKeysForStyle(styleId: string, componentId: ComponentId): string[] {
  const theme = getStyleById(styleId)
  if (!theme.stagingSystemId) return []
  return NATIVE_STAGING_MAP[componentId]?.[theme.stagingSystemId] ?? []
}

export function hasNativeImplForStyle(styleId: string, componentId: ComponentId): boolean {
  return getNativeKeysForStyle(styleId, componentId).length > 0
}

export function getNativeStylesForComponent(componentId: ComponentId): string[] {
  const map = NATIVE_STAGING_MAP[componentId] ?? {}
  return STAGING_SYSTEMS.filter((s) => (map[s.systemId]?.length ?? 0) > 0).map((s) => s.styleId)
}

export function getStyleCoverageStats(styleId: string): {
  total: number
  nativeCount: number
  adaptedCount: number
} {
  const total = COMPONENTS_CATALOG.length
  const nativeCount = COMPONENTS_CATALOG.filter((c) => hasNativeImplForStyle(styleId, c.id)).length
  return {
    total,
    nativeCount,
    adaptedCount: total - nativeCount
  }
}

export function findCanonicalIdForStagingKey(
  systemId: StagingSystemId,
  rawKey: string
): ComponentId {
  const key = resolveAliasKey(systemId, rawKey)
  for (const item of COMPONENTS_CATALOG) {
    const keys = NATIVE_STAGING_MAP[item.id]?.[systemId]
    if (keys && keys.includes(key)) {
      return item.id
    }
  }
  return resolveCanonicalComponentId(key) ?? 'button'
}

export function getSystemsSupportingKey(componentKey: string): StagingSystemId[] {
  const result = new Set<StagingSystemId>()
  for (const map of Object.values(NATIVE_STAGING_MAP)) {
    for (const [sysId, keys] of Object.entries(map) as [StagingSystemId, string[]][]) {
      if (keys.includes(componentKey)) result.add(sysId)
    }
  }
  return STAGING_SYSTEMS.map((s) => s.systemId).filter((id) => result.has(id))
}

export function getStagingSystemInfo(systemId: string): StagingSystemInfo | undefined {
  return STAGING_SYSTEMS.find((s) => s.systemId === systemId)
}

type RegistryModule = {
  SYSTEM_META: StagedSystemMeta
  SYSTEM_REGISTRY: StagedComponentEntry[]
}

const SYSTEM_IMPORTERS: Record<StagingSystemId, () => Promise<RegistryModule>> = {
  antd: () => import('../staging/systems/antd/registry'),
  tdesign: () => import('../staging/systems/tdesign/registry'),
  material3: () => import('../staging/systems/material3/registry'),
  beautifului: () => import('../staging/systems/beautifului/registry'),
  carbon: () => import('../staging/systems/carbon/registry'),
  polaris: () => import('../staging/systems/polaris/registry'),
  'apple-hig': () => import('../staging/systems/apple-hig/registry'),
  'vercel-geist': () => import('../staging/systems/vercel-geist/registry'),
  linear: () => import('../staging/systems/linear/registry'),
  notion: () => import('../staging/systems/notion/registry'),
  stripe: () => import('../staging/systems/stripe/registry'),
  'neo-brutalism': () => import('../staging/systems/neo-brutalism/registry')
}

const CACHE = new Map<StagingSystemId, Promise<LoadedStagingSystem>>()

export function loadStagingSystem(systemId: StagingSystemId): Promise<LoadedStagingSystem> {
  const cached = CACHE.get(systemId)
  if (cached) return cached

  const promise = SYSTEM_IMPORTERS[systemId]().then((mod) => {
    const byKey = new Map<string, StagedComponentEntry>()
    for (const entry of mod.SYSTEM_REGISTRY) {
      byKey.set(entry.componentKey, entry)
    }
    return {
      meta: mod.SYSTEM_META,
      registry: mod.SYSTEM_REGISTRY,
      byKey
    }
  })

  CACHE.set(systemId, promise)
  return promise
}

export const STAGING_KEY_LABELS: Record<string, string> = {
  button: 'Button 按钮',
  'float-button': 'FloatButton 悬浮按钮',
  'extended-fab': 'Extended FAB 扩展悬浮钮',
  'fab-menu': 'FAB Menu 悬浮动作组',
  typography: 'Typography 排版',
  link: 'Link 语义链接',
  'icon-badge': 'Icon / Avatar / Badge',
  'tag-chip': 'Tag 标签',
  'divider-space': 'Divider / Space',
  'border-beam': 'BorderBeam 边框流光',
  'sidebar-nav': 'Sidebar 侧栏导航',
  'navigation-rail': 'Navigation Rail 导航轨',
  toolbar: 'Window Toolbar 工具栏',
  'apple-window-toolbar': 'macOS 窗口与菜单栏',
  'app-bars': 'App Bars 顶部应用栏',
  'bottom-bar': 'BottomBar 底部导航',
  breadcrumb: 'Breadcrumb 面包屑',
  'dropdown-menu': 'Dropdown 下拉菜单',
  'tabs-segmented': 'Tabs / Segmented 标签',
  pagination: 'Pagination 分页',
  steps: 'Steps 步骤条',
  anchor: 'Anchor 锚点固钉',
  'layout-savebar': 'Layout / Splitter / SaveBar',
  form: 'Form 表单',
  'antd-input': 'Input 输入框家族',
  'tdesign-input-family': 'TDesign Input 输入家族',
  'semantic-fields': 'Semantic Fields 语义字段',
  'input-number': 'InputNumber 数字步进',
  'search-bar': 'SearchBar 检索框',
  select: 'Select 选择器',
  cascader: 'Cascader 级联选择',
  'tree-select': 'TreeSelect 树选择',
  'choice-controls': 'Radio / Checkbox / Switch',
  'slider-rate': 'Slider / Rate',
  'date-picker': 'DatePicker 日期选择',
  'time-picker': 'TimePicker 时间选择',
  'color-picker': 'ColorPicker 取色器',
  upload: 'Upload 上传',
  transfer: 'Transfer 穿梭框',
  'mention-tags': 'Mention / TokenField',
  'condition-builder': 'ConditionBuilder 条件构建器',
  'address-phone': 'Address / Phone 录入',
  'checkout-workspace': 'Checkout 支付表单',
  table: 'Table 数据表格',
  'resource-table': 'ResourceTable 资源表',
  filter: 'Filter 筛选栏',
  'card-list': 'Card / List 卡片列表',
  card: 'Card 业务卡片',
  'm3-lists': 'M3 Lists 列表',
  accordion: 'Accordion 折叠面板',
  tree: 'Tree 树形控件',
  descriptions: 'Descriptions 描述列表',
  timeline: 'Timeline 时间轴',
  calendar: 'Calendar 日历',
  statistic: 'Statistic 统计指标',
  'qrcode-statistic': 'QRCode 二维码',
  carousel: 'Carousel 轮播',
  'image-preview': 'Image 图片预览',
  video: 'Video 媒体播放',
  comment: 'Comment 评论讨论',
  masonry: 'Masonry 瀑布流',
  'virtual-list': 'VirtualList 虚拟列表',
  'relative-time-card': 'RelativeTimeCard 时区卡',
  'developer-media': 'Browser / Scroller / Truncate',
  'block-editor': 'BlockEditor 块级编辑器',
  'issue-workspace': 'Issue 工作区 Showcase',
  'deployment-workspace': '部署工作区 Showcase',
  'action-workspace': '行动工作区 Showcase',
  'apple-system-experiences': 'macOS 系统体验 Showcase',
  'config-provider': 'ConfigProvider 上下文',
  'x-provider': 'XProvider AI 上下文',
  modal: 'Modal 对话框',
  drawer: 'Drawer 抽屉',
  'bottom-sheet': 'BottomSheet 底部面板',
  alert: 'Alert 警告横幅',
  'toast-message': 'Toast / Message 轻提示',
  notification: 'Notification 通知',
  'tooltip-popover': 'Tooltip / Popover',
  popover: 'Popover 气泡卡片',
  popconfirm: 'Popconfirm 气泡确认',
  progress: 'Progress 进度与仪表',
  'skeleton-spin': 'Skeleton / Spin',
  skeleton: 'Skeleton 骨架屏',
  spinner: 'Spinner 加载旋钮',
  'empty-result': 'Empty / Result',
  tour: 'Tour 漫游引导',
  watermark: 'Watermark 水印',
  chart: 'Chart 图表与圆环',
  'ai-chat': 'AI Chat 流式对话',
  'ai-conversations': 'Conversations 会话列表',
  'ai-thought': 'AI Thought 思维链',
  'ai-tool-calls': 'ToolChips 工具芯片',
  'ai-prompts': 'Welcome / Prompts',
  'ai-prompt-bar': 'AI Prompt Bar 输入栏',
  'ai-attachments': 'Attachments 附件横轨',
  'ai-file-folder': 'FileCard / Folder 产物目录',
  'ai-actions': 'Actions 回复操作条',
  'ai-approval': 'AI Approval 人机审批',
  'ai-loading': 'Loading State 像素点阵',
  'ai-tasks': 'Task Rows 实时任务行',
  'ai-recommendation': 'Recommendation 置信建议',
  'ai-context-cards': 'Context Cards RAG 切片',
  'ai-diff-table': 'Diff Table 变更审批表',
  'ai-command-search': 'AI Search 指令搜索',
  'ai-flowchart': 'Flowchart 条件画布',
  'ai-insight-cards': 'Insight Cards 趋势洞察',
  'ai-code-block': 'Code Block 源码与 Diff',
  'layout-inspector': 'FineTune 属性检查器',
  'selection-actions': 'SelectionActions 划词',
  'ai-agent-screen': 'Agent Screen 智能视口',
  'ai-label': 'AI Label 可解释角标'
}
