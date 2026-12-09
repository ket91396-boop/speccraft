import craftedStudioTokensRaw from '../../../UI设计规范/styles/精雕素白-晴蓝/tokens.css?raw'
import minimalBwTokensRaw from '../../../UI设计规范/styles/极简黑白/tokens.css?raw'
import wireframeTokensRaw from '../../../UI设计规范/styles/低保真线框-灰阶/tokens.css?raw'
import type { StagingSystemId } from '../utils/stagingLoader'
import type { StyleComponentsCssKey } from '../utils/styleCssLoader'

export interface ColorSwatch {
  name: string
  variable: string
  hex: string
  usage: string
  group: '品牌与主题' | '表面与线条' | '文字层级' | '语义状态'
}

export interface AccentPreset {
  id: string
  name: string
  brand: string
  brandD: string
  brand2: string
  brandBg: string
  brandLine: string
  brandRing: string
  btnBg?: string
  btnBgH?: string
  btnLine?: string
  btnSh?: string
}

export interface StyleTheme {
  id: string
  stagingSystemId?: StagingSystemId
  name: string
  folderName: string
  /** 是否在 UI设计规范/styles/<folderName>/ 下拥有独立专属目录 */
  hasDedicatedFolder?: boolean
  badge: string
  isDark: boolean
  hasWireframeExtras?: boolean
  tagline: string
  previewPalette: {
    bg: string
    sideBg: string
    panelBg: string
    surface: string
    brand: string
    ink: string
    line: string
    radius: string
  }
  nativeSignature: {
    tableLabel: string
    formLabel: string
    interactionNote: string
  }
  accentPresets: AccentPreset[]
  suitableFor: string[]
  notSuitableFor: string[]
  forbidden: string[]
  tokensCss: string
  componentsCssKey: StyleComponentsCssKey
  swatches: ColorSwatch[]
  coreTokens: { label: string; variable: string; hex: string }[]
  fonts: {
    sans: string
    fallback: string
    mono: string
  }
  spacingSpec: {
    baseUnit: string
    borderRadius: string
    controlHeight: string
    shadowStrategy: string
  }
  personality: {
    tone: string
    energy: string
    target: string
  }
  initPrompt: string
}

export const STYLE_THEMES: StyleTheme[] = [
  {
    id: 'crafted-studio-blue',
    stagingSystemId: 'beautifului',
    name: '精雕素白 · Beautiful UI',
    folderName: '精雕素白-晴蓝',
    badge: 'Beautiful UI',
    isDark: false,
    tagline:
      '参考 beautifului.dev：序号悬停变勾选、字母徽标、8 色低饱和粉彩胶囊、底部统计栏 Records Table 与内嵌浅灰检查器表单。',
    previewPalette: {
      bg: '#F5F5F5',
      sideBg: '#FAFAFB',
      panelBg: '#F1F2F3',
      surface: '#FFFFFF',
      brand: '#0285FF',
      ink: '#1F2124',
      line: '#ECEDEF',
      radius: '10px'
    },
    nativeSignature: {
      tableLabel: 'Records Table · 序号切勾选 + 8 色粉彩胶囊 + 统计底栏',
      formLabel: 'Inspector + Approval Card · 内嵌字段 + 胶囊主钮',
      interactionNote: '行悬停将序号转为复选框；主按钮带顶部高光与 scale(0.96) 按压反馈'
    },
    accentPresets: [
      {
        id: 'sky',
        name: '晴空蓝（原版）',
        brand: '#0285FF',
        brandD: '#0070DD',
        brand2: '#3BA0FF',
        brandBg: '#E9F3FF',
        brandLine: '#BBD9FF',
        brandRing: 'rgba(2,133,255,.16)'
      },
      {
        id: 'ink',
        name: '石墨黑',
        brand: '#1F2124',
        brandD: '#000000',
        brand2: '#52555B',
        brandBg: '#F1F2F3',
        brandLine: '#D5D8DD',
        brandRing: 'rgba(31,33,36,.12)',
        btnBg: '#1F2124',
        btnBgH: '#000000',
        btnLine: '#1F2124',
        btnSh: 'rgba(0,0,0,.18)'
      },
      {
        id: 'emerald',
        name: '翡翠绿',
        brand: '#199A4D',
        brandD: '#137A3C',
        brand2: '#34C76E',
        brandBg: '#E8F5ED',
        brandLine: '#B7E4C9',
        brandRing: 'rgba(25,154,77,.16)',
        btnBg: '#199A4D',
        btnBgH: '#137A3C',
        btnLine: '#137A3C',
        btnSh: 'rgba(25,154,77,.22)'
      }
    ],
    suitableFor: [
      '主力高保真：AI 原生应用、现代工作台、CRM / 数据记录表格与精细表单配置器',
      '追求高完成度微交互、紧凑信息密度与工坊级精致卡片/列表质感的 SaaS'
    ],
    notSuitableFor: ['强情绪化 C 端营销落地页', '需求早期低保真结构评审（用「低保真线框」）'],
    forbidden: [
      '不要把 --info 信息色改回蓝色（必须用青色 #0891B2，避免与 #0285FF 主色撞色）',
      '不要使用厚重实体边框或大面积彩色背景光晕，保持素白 1px 细线环 + 超漫反射柔阴影',
      '不要去掉主按钮的 999px 胶囊圆角与顶部内高光质感'
    ],
    tokensCss: craftedStudioTokensRaw,
    componentsCssKey: 'crafted-studio',
    coreTokens: [
      { label: 'Sky Accent', variable: '--brand', hex: '#0285FF' },
      { label: 'Accent Deep', variable: '--brand-d', hex: '#0070DD' },
      { label: 'Accent Tint', variable: '--brand-bg', hex: '#E9F3FF' },
      { label: 'Stage Canvas', variable: '--canvas', hex: '#F1F2F3' },
      { label: 'Inset Field', variable: '--surface-2', hex: '#F7F8F9' },
      { label: 'Text Ink', variable: '--ink', hex: '#1F2124' }
    ],
    fonts: { sans: 'Inter / PingFang SC', fallback: 'HarmonyOS Sans SC', mono: 'JetBrains Mono' },
    spacingSpec: {
      baseUnit: '4px',
      borderRadius: '8px · 10px · 14px · 999px 胶囊',
      controlHeight: '32px / sm 27px',
      shadowStrategy: '1px 细线环 + 6 级超漫反射柔阴影'
    },
    personality: {
      tone: '精雕 · 素雅 · 通透',
      energy: '高密度微交互 · 工坊级克制',
      target: 'AI 原生应用 / 现代工作台 / CRM'
    },
    swatches: [
      { name: '晴空蓝主色', variable: '--brand', hex: '#0285FF', usage: '胶囊主按钮、聚焦光环、激活状态', group: '品牌与主题' },
      { name: '主色深态', variable: '--brand-d', hex: '#0070DD', usage: '主钮悬停加深态、激活文字', group: '品牌与主题' },
      { name: '主色浅底', variable: '--brand-bg', hex: '#E9F3FF', usage: '选中高亮底与选区底色', group: '品牌与主题' },
      { name: '主色描边', variable: '--brand-line', hex: '#BBD9FF', usage: '激活胶囊边框与提示框描边', group: '品牌与主题' },
      { name: '素灰底色', variable: '--bg', hex: '#F5F5F5', usage: '外围底布（可叠 -45deg 细斜线纹）', group: '表面与线条' },
      { name: '工作区面板', variable: '--panel', hex: '#FAFAFB', usage: '主栏表面与侧栏底色', group: '表面与线条' },
      { name: '纯白卡片层', variable: '--surface', hex: '#FFFFFF', usage: '卡片、表格、悬浮菜单与弹层', group: '表面与线条' },
      { name: '内嵌控件底', variable: '--surface-2', hex: '#F7F8F9', usage: '表单输入框默认底与行悬停底', group: '表面与线条' },
      { name: '主细分割线', variable: '--line', hex: '#ECEDEF', usage: '虚线架构线与组件 1px 细线环', group: '表面与线条' },
      { name: '一级深墨字', variable: '--ink', hex: '#1F2124', usage: '标题、主正文与激活图标', group: '文字层级' },
      { name: '二级灰字', variable: '--ink-2', hex: '#62656B', usage: '次要说明、表单标签、表头', group: '文字层级' },
      { name: '三级弱灰字', variable: '--ink-3', hex: '#9A9DA3', usage: '占位符、序号与辅助时间戳', group: '文字层级' },
      { name: '严重 / FATAL', variable: '--fatal', hex: '#7C3AED', usage: '严重级别语义', group: '语义状态' },
      { name: '错误红', variable: '--error', hex: '#E3474C', usage: '错误告警、删减 diff 行', group: '语义状态' },
      { name: '警告橙', variable: '--warn', hex: '#EF720D', usage: '待办与阈值预警', group: '语义状态' },
      { name: '信息青', variable: '--info', hex: '#0891B2', usage: '与晴空蓝错开的信息提示色', group: '语义状态' },
      { name: '正常绿', variable: '--ok', hex: '#199A4D', usage: '完成态、新增 diff 行', group: '语义状态' }
    ],
    initPrompt: `请严格采用「精雕素白 · Beautiful UI」设计语言构建界面（参考 beautifului.dev）：
1. 素白建筑感骨架：底色 #F5F5F5 叠加 -45deg 极淡斜线底纹，主栏 #FAFAFB，内部组件舞台 #F1F2F3；结构分区采用 1px dashed #ECEDEF 虚线分隔，卡片用纯白 #FFFFFF + 10px 圆角 + 1px 细线环与 6 级超漫反射柔和阴影。
2. 表格与列表形态：Records Table 首列序号在悬停或选中时切换为复选框，名称前配圆角字母徽标，分类列采用 8 色低饱和粉彩胶囊，底部带汇总统计条（如 60 count | + Add calculation）。
3. 晴空蓝胶囊与精雕微交互：主按钮采用 999px 全圆角胶囊 + 顶部微高光（inset 0 1px 0 rgba(255,255,255,.18)），点击保留 scale(0.96) 反馈；表单输入框默认使用内嵌浅灰 --surface-2 (#F7F8F9)。`
  },
  {
    id: 'minimal-bw',
    stagingSystemId: 'vercel-geist',
    name: '极简黑白 · Vercel Geist',
    folderName: '极简黑白',
    badge: 'Vercel Geist',
    isDark: false,
    tagline:
      '参考 Vercel Geist：1px 极细建筑实线网格、黑白双极高对比、Mono 部署日志流、Copyable CLI 条与零模糊清晰边界。',
    previewPalette: {
      bg: '#F5F5F5',
      sideBg: '#F5F5F5',
      panelBg: '#FFFFFF',
      surface: '#FFFFFF',
      brand: '#111111',
      ink: '#111111',
      line: '#EAEAEA',
      radius: '7px'
    },
    nativeSignature: {
      tableLabel: 'Linear Issue List · 等宽编号 + 优先级信号条 + 零阴影行',
      formLabel: 'Minimal Command Form · 1px 细线分组 + 黑底白字激活胶囊',
      interactionNote: '零卡片阴影与零彩光晕；彩色仅用于状态小圆点，强调全部靠纯黑反白实现'
    },
    accentPresets: [
      {
        id: 'ink',
        name: '极简纯黑（原版）',
        brand: '#111111',
        brandD: '#000000',
        brand2: '#555555',
        brandBg: '#F2F2F2',
        brandLine: '#D4D4D4',
        brandRing: 'rgba(0,0,0,.10)'
      },
      {
        id: 'blue',
        name: 'Geist 电光蓝',
        brand: '#0070F3',
        brandD: '#0051B3',
        brand2: '#3291FF',
        brandBg: '#EAF3FF',
        brandLine: '#B8D6FF',
        brandRing: 'rgba(0,112,243,.14)',
        btnBg: '#0070F3',
        btnBgH: '#005AD1',
        btnLine: '#0070F3',
        btnSh: 'rgba(0,112,243,.16)'
      }
    ],
    suitableFor: [
      '极简效率后台、开发者产品、AI 应用、内容 / 知识管理 SaaS',
      '设计敏感型客户，追求类似 Linear / Vercel / Notion 的克制观感'
    ],
    notSuitableFor: ['状态色彩密集的监控告警后台', '偏好彩色正式感的政企系统'],
    forbidden: [
      '不要引入第二个品牌色（强调只用加粗或黑底白字）',
      '不要恢复卡片大阴影，保持细线纯白分层'
    ],
    tokensCss: minimalBwTokensRaw,
    componentsCssKey: 'minimal-bw',
    coreTokens: [
      { label: 'Primary Ink', variable: '--brand', hex: '#111111' },
      { label: 'Canvas', variable: '--bg', hex: '#F5F5F5' },
      { label: 'Surface', variable: '--surface', hex: '#FFFFFF' },
      { label: 'Hairline', variable: '--line', hex: '#EAEAEA' },
      { label: 'Text Secondary', variable: '--ink-2', hex: '#555555' },
      { label: 'Text Muted', variable: '--ink-3', hex: '#8F8F8F' }
    ],
    fonts: { sans: 'Inter / PingFang SC', fallback: 'HarmonyOS Sans SC', mono: 'JetBrains Mono' },
    spacingSpec: {
      baseUnit: '4px',
      borderRadius: '7px · 10px · 12px',
      controlHeight: '34px / sm 28px',
      shadowStrategy: '几乎无阴影 · 纯 1px 细线分层'
    },
    personality: {
      tone: '克制 · 高级 · 冷静',
      energy: '大留白 · 零噪点',
      target: 'AI 应用 / 开发者 / 效率 SaaS'
    },
    swatches: [
      { name: '纯黑主色', variable: '--brand', hex: '#111111', usage: '主按钮实心黑、激活胶囊反白', group: '品牌与主题' },
      { name: '极黑深化', variable: '--brand-d', hex: '#000000', usage: '强对比选中态', group: '品牌与主题' },
      { name: '浅灰激活底', variable: '--brand-bg', hex: '#F2F2F2', usage: '悬停与温和选中底', group: '品牌与主题' },
      { name: '灰底画布', variable: '--bg', hex: '#F5F5F5', usage: '无光晕纯灰画布', group: '表面与线条' },
      { name: '纯白面板', variable: '--surface', hex: '#FFFFFF', usage: '卡片与工作区底色', group: '表面与线条' },
      { name: '极细分割线', variable: '--line', hex: '#EAEAEA', usage: '结构分隔（替代阴影）', group: '表面与线条' },
      { name: '一级文字', variable: '--ink', hex: '#111111', usage: '主标题与核心文案', group: '文字层级' },
      { name: '二级文字', variable: '--ink-2', hex: '#555555', usage: '正文描述', group: '文字层级' },
      { name: '三级文字', variable: '--ink-3', hex: '#8F8F8F', usage: '辅助说明', group: '文字层级' },
      { name: '严重 / FATAL', variable: '--fatal', hex: '#7C3AED', usage: '语义级别', group: '语义状态' },
      { name: '错误红', variable: '--error', hex: '#E5484D', usage: '仅用于错误语义', group: '语义状态' },
      { name: '警告琥珀', variable: '--warn', hex: '#F5A524', usage: '仅用于警告语义', group: '语义状态' },
      { name: '信息蓝', variable: '--info', hex: '#0070F3', usage: '仅用于信息语义', group: '语义状态' },
      { name: '成功绿', variable: '--ok', hex: '#18A058', usage: '仅用于成功语义', group: '语义状态' }
    ],
    initPrompt: `请严格采用「极简黑白 · Vercel Geist」设计语言构建界面：
1. 主色即纯黑 #111111：实心黑主按钮，激活态胶囊（.chip.on / .btn.on）使用黑底白字；导航当前项用极浅灰底无阴影。
2. Linear / Geist 列表：高密度等宽 Mono 编号 + 1px #EAEAEA 极细网格分割，零阴影边界。
3. 零彩光晕、零卡片阴影：彩色仅用于语义状态点，不要给常规按钮或标题上色。`
  },
  {
    id: 'wireframe-gray',
    name: '低保真线框 · 需求评审',
    folderName: '低保真线框-灰阶',
    badge: 'Wireframe',
    isDark: false,
    hasWireframeExtras: true,
    tagline:
      '全灰阶、零渐变、零阴影、小圆角：自带骨架线（.wf-line）、虚线待定区（.wf-box）、蓝色批注锚点（.wf-no）与黄色评审便签（.wf-sticky）。',
    previewPalette: {
      bg: '#F2F2F2',
      sideBg: '#F2F2F2',
      panelBg: '#FAFAFA',
      surface: '#FFFFFF',
      brand: '#333333',
      ink: '#222222',
      line: '#CFCFCF',
      radius: '4px'
    },
    nativeSignature: {
      tableLabel: 'Wireframe Skeleton · 灰阶占位条 + 批注编号圆点',
      formLabel: 'Wireframe Spec Form · 虚线待定框 + 需求便签',
      interactionNote: '去色彩化排除视觉干扰，评审会议只聚焦信息结构、流程与边界状态'
    },
    accentPresets: [
      {
        id: 'gray',
        name: '纯灰阶（推荐）',
        brand: '#333333',
        brandD: '#111111',
        brand2: '#666666',
        brandBg: '#EBEBEB',
        brandLine: '#BDBDBD',
        brandRing: 'rgba(51,51,51,.14)'
      }
    ],
    suitableFor: [
      '需求早期：方案评审、需求澄清、与研发/业务对齐页面结构与交互流',
      '同一需求快速对比多套布局结构，避免颜色干扰决策'
    ],
    notSuitableFor: ['给最终用户做高保真可用性测试', '需要表达品牌视觉效果的汇报展示'],
    forbidden: [
      '不要在线框里加彩色（仅保留错误红与批注蓝），否则评审视线会被颜色带偏',
      '不要为了“好看”加阴影或渐变',
      '批注蓝仅用于 .wf-no / .wf-callout，不可当作按钮颜色'
    ],
    tokensCss: wireframeTokensRaw,
    componentsCssKey: 'wireframe-gray',
    coreTokens: [
      { label: 'Primary Charcoal', variable: '--brand', hex: '#333333' },
      { label: 'Canvas Gray', variable: '--bg', hex: '#F2F2F2' },
      { label: 'Wire Border', variable: '--line', hex: '#CFCFCF' },
      { label: 'Strong Border', variable: '--line-h', hex: '#9E9E9E' },
      { label: 'Annotation Blue', variable: '--note', hex: '#2F6FEB' },
      { label: 'Sticky Note', variable: '--sticky', hex: '#FFF6BF' }
    ],
    fonts: { sans: 'PingFang SC', fallback: 'Microsoft YaHei', mono: 'JetBrains Mono' },
    spacingSpec: {
      baseUnit: '4px',
      borderRadius: '4px · 6px · 8px',
      controlHeight: '34px / sm 28px',
      shadowStrategy: '零阴影 · 纯灰阶实线与虚线框'
    },
    personality: {
      tone: '客观 · 结构化 · 去装饰',
      energy: '全灰阶 · 聚焦流程',
      target: '需求早期评审 / 架构比选'
    },
    swatches: [
      { name: '深灰主色', variable: '--brand', hex: '#333333', usage: '主按钮与激活态（全灰阶）', group: '品牌与主题' },
      { name: '批注说明蓝', variable: '--note', hex: '#2F6FEB', usage: '仅用于 .wf-no 与 .wf-callout 批注', group: '品牌与主题' },
      { name: '便签浅黄', variable: '--sticky', hex: '#FFF6BF', usage: '待确认问题便签 .wf-sticky', group: '品牌与主题' },
      { name: '线框底色', variable: '--bg', hex: '#F2F2F2', usage: '中性灰底', group: '表面与线条' },
      { name: '骨架线框边', variable: '--line', hex: '#CFCFCF', usage: '卡片与表单边框', group: '表面与线条' },
      { name: '占位灰填充', variable: '--fill', hex: '#EBEBEB', usage: '骨架线与图框填充', group: '表面与线条' },
      { name: '深灰主字', variable: '--ink', hex: '#222222', usage: '主文案', group: '文字层级' },
      { name: '弱灰文字', variable: '--ink-3', hex: '#8C8C8C', usage: '说明与占位文字', group: '文字层级' },
      { name: '弱化错误红', variable: '--error', hex: '#C0392B', usage: '校验失败与删除语义', group: '语义状态' },
      { name: '灰阶正常态', variable: '--ok', hex: '#444444', usage: '去彩色化状态', group: '语义状态' }
    ],
    initPrompt: `请严格采用「低保真线框 · 需求评审」设计语言构建评审原型：
1. 全灰阶、零渐变、零阴影、小圆角：底色 #F2F2F2、主色深灰 #333333、边框 #CFCFCF，卡片圆角 6px、按钮 4px。
2. 善用 6 个线框专用组件表达结构：图片占位 .wf-img（带对角线 X）、文本骨架 .wf-line.w30/.w60/.w80、虚线待定区 .wf-box、蓝色批注编号 .wf-no、说明气泡 .wf-callout 和黄色便签 .wf-sticky。
3. 严禁出现彩色装饰按钮或大阴影，批注蓝仅用于说明锚点，不作交互按钮色。`
  }
]

const LEGACY_STYLE_MAP: Record<string, { styleId: string; accentId?: string }> = {
  'material-tonal-violet': { styleId: 'crafted-studio-blue', accentId: 'sky' },
  'carbon-sharp-grid': { styleId: 'minimal-bw', accentId: 'blue' },
  'frosted-glass-apple': { styleId: 'crafted-studio-blue', accentId: 'sky' },
  'polaris-merchant-green': { styleId: 'crafted-studio-blue', accentId: 'emerald' },
  'antd-enterprise': { styleId: 'crafted-studio-blue', accentId: 'sky' },
  'tdesign-tencent': { styleId: 'crafted-studio-blue', accentId: 'sky' },
  'linear-dark': { styleId: 'minimal-bw', accentId: 'ink' },
  'stripe-fintech': { styleId: 'crafted-studio-blue', accentId: 'sky' },
  'notion-blocks': { styleId: 'minimal-bw', accentId: 'ink' },
  'neo-brutalism': { styleId: 'minimal-bw', accentId: 'ink' },
  'light-float-teal': { styleId: 'crafted-studio-blue', accentId: 'emerald' },
  'dark-pro-indigo': { styleId: 'minimal-bw', accentId: 'ink' },
  'light-float-blue': { styleId: 'crafted-studio-blue', accentId: 'sky' },
  'warm-orange': { styleId: 'crafted-studio-blue', accentId: 'sky' },
  'classic-navy': { styleId: 'crafted-studio-blue', accentId: 'ink' }
}

export function resolveLegacyStyle(id: string): { styleId: string; accentId?: string } {
  return LEGACY_STYLE_MAP[id] ?? { styleId: id }
}

export function getStyleById(id: string): StyleTheme {
  const mappedId = LEGACY_STYLE_MAP[id]?.styleId ?? id
  return STYLE_THEMES.find((item) => item.id === mappedId) ?? STYLE_THEMES[0]
}

export function getAccentPreset(style: StyleTheme, accentId?: string): AccentPreset {
  return style.accentPresets.find((a) => a.id === accentId) ?? style.accentPresets[0]
}

export function isDefaultAccentPreset(style: StyleTheme, accentId?: string): boolean {
  const accent = getAccentPreset(style, accentId)
  return accent.id === style.accentPresets[0].id
}

export function hasDedicatedStyleFolder(style: StyleTheme): boolean {
  return style.hasDedicatedFolder !== false
}

/**
 * 将当前选中的 Accent 主题色变量实时写入 tokens.css，供预览、下载及 Prompt 内联保持一致。
 */
export function buildEffectiveTokensCss(style: StyleTheme, accentId?: string): string {
  const accent = getAccentPreset(style, accentId)
  if (accent.id === style.accentPresets[0].id) {
    return style.tokensCss
  }

  const overrides: Array<[string, string]> = [
    ['--brand', accent.brand],
    ['--brand-d', accent.brandD],
    ['--brand-2', accent.brand2],
    ['--brand-bg', accent.brandBg],
    ['--brand-line', accent.brandLine],
    ['--brand-ring', accent.brandRing],
    ['--btn-primary-bg', accent.btnBg ?? accent.brand],
    ['--btn-primary-bg-h', accent.btnBgH ?? accent.brandD],
    ['--btn-primary-line', accent.btnLine ?? accent.brand],
    ['--btn-primary-sh', accent.btnSh ?? accent.brandRing]
  ]

  let css = style.tokensCss
  const missing: Array<[string, string]> = []

  for (const [varName, value] of overrides) {
    const pattern = new RegExp(`(${varName}\\s*:\\s*)([^;}\\n]+)`, 'g')
    if (pattern.test(css)) {
      css = css.replace(pattern, `$1${value}`)
    } else {
      missing.push([varName, value])
    }
  }

  if (missing.length > 0) {
    const extraBlock = missing.map(([k, v]) => `  ${k}: ${v};`).join('\n')
    const trimmed = css.trimEnd()
    const closeIdx = trimmed.lastIndexOf('}')
    if (closeIdx !== -1) {
      css = `${trimmed.slice(0, closeIdx)}\n  /* 主题色扩展覆写：${accent.name} */\n${extraBlock}\n}\n`
    } else {
      css = `${trimmed}\n\n:root {\n  /* 主题色覆写：${accent.name} */\n${extraBlock}\n}\n`
    }
  }

  return css
}

export function buildAccentOverrideCssBlock(style: StyleTheme, accentId?: string): string {
  const accent = getAccentPreset(style, accentId)
  if (accent.id === style.accentPresets[0].id) return ''
  return `:root {\n  --brand: ${accent.brand};\n  --brand-d: ${accent.brandD};\n  --brand-2: ${accent.brand2};\n  --brand-bg: ${accent.brandBg};\n  --brand-line: ${accent.brandLine};\n  --brand-ring: ${accent.brandRing};\n  --btn-primary-bg: ${accent.btnBg ?? accent.brand};\n  --btn-primary-bg-h: ${accent.btnBgH ?? accent.brandD};\n  --btn-primary-line: ${accent.btnLine ?? accent.brand};\n  --btn-primary-sh: ${accent.btnSh ?? accent.brandRing};\n}`
}

export function resolveStyleCoreTokens(
  style: StyleTheme,
  accentId?: string
): { label: string; variable: string; hex: string }[] {
  const accent = getAccentPreset(style, accentId)
  if (accent.id === style.accentPresets[0].id) return style.coreTokens
  const map: Record<string, string> = {
    '--brand': accent.brand,
    '--brand-d': accent.brandD,
    '--brand-2': accent.brand2,
    '--brand-bg': accent.brandBg,
    '--brand-line': accent.brandLine,
    '--brand-ring': accent.brandRing
  }
  return style.coreTokens.map((t) => (map[t.variable] ? { ...t, hex: map[t.variable] } : t))
}

export function resolveStyleSwatches(style: StyleTheme, accentId?: string): ColorSwatch[] {
  const accent = getAccentPreset(style, accentId)
  if (accent.id === style.accentPresets[0].id) return style.swatches
  const map: Record<string, string> = {
    '--brand': accent.brand,
    '--brand-d': accent.brandD,
    '--brand-2': accent.brand2,
    '--brand-bg': accent.brandBg,
    '--brand-line': accent.brandLine,
    '--brand-ring': accent.brandRing
  }
  return style.swatches.map((s) => (map[s.variable] ? { ...s, hex: map[s.variable] } : s))
}
