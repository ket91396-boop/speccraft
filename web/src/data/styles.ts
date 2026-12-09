import tealTokensRaw from '../../../UI设计规范/styles/浅色悬浮-青绿/tokens.css?raw'

import darkIndigoTokensRaw from '../../../UI设计规范/styles/深色专业-靛紫/tokens.css?raw'

import minimalBwTokensRaw from '../../../UI设计规范/styles/极简黑白/tokens.css?raw'

import wireframeTokensRaw from '../../../UI设计规范/styles/低保真线框-灰阶/tokens.css?raw'

import craftedStudioTokensRaw from '../../../UI设计规范/styles/精雕素白-晴蓝/tokens.css?raw'

import materialMorandiTokensRaw from '../../../UI设计规范/styles/色阶柔和-莫兰迪/tokens.css?raw'

import carbonSharpTokensRaw from '../../../UI设计规范/styles/瑞士直角-工业蓝/tokens.css?raw'

import frostedAppleTokensRaw from '../../../UI设计规范/styles/通透磨砂-极光蓝/tokens.css?raw'

import polarisMerchantTokensRaw from '../../../UI设计规范/styles/商家务实-墨绿/tokens.css?raw'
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
  /** 是否在 UI设计规范/styles/<folderName>/ 下拥有独立专属目录（false 表示复用基础目录 + 内置定制 Token） */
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

interface CustomTokenSeed {
  isDark?: boolean
  bg: string
  panel: string
  surface: string
  surface2: string
  line: string
  line2: string
  lineH: string
  fill: string
  hover: string
  ink: string
  ink2: string
  ink3: string
  brand: string
  brandD: string
  brand2: string
  brandBg: string
  brandLine: string
  brandRing: string
  shCard: string
  shLg: string
  sans?: string
}

function buildCustomTokensCss(s: CustomTokenSeed): string {
  const isDark = Boolean(s.isDark)
  return `:root{
  ${isDark ? 'color-scheme:dark;' : ''}
  --bg:${s.bg};--panel:${s.panel};--canvas:${s.fill};--surface:${s.surface};--surface-2:${s.surface2};
  --line:${s.line};--line-2:${s.line2};--line-h:${s.lineH};--line-soft:${isDark ? 'rgba(255,255,255,.06)' : 'rgba(16,24,40,.06)'};
  --fill:${s.fill};--hover:${s.hover};--hover-2:${s.line};--tint:${isDark ? 'rgba(255,255,255,.05)' : 'rgba(16,24,40,.04)'};--tint-2:${isDark ? 'rgba(255,255,255,.09)' : 'rgba(16,24,40,.07)'};
  --glass:${isDark ? 'rgba(16,16,18,.84)' : 'rgba(255,255,255,.88)'};--glass-2:${isDark ? 'rgba(23,23,26,.72)' : 'rgba(255,255,255,.72)'};--scrim:${isDark ? 'rgba(0,0,0,.55)' : 'rgba(16,24,40,.26)'};--tip-bg:${isDark ? '#2A2A32' : '#141923'};
  --ink:${s.ink};--ink-2:${s.ink2};--ink-3:${s.ink3};--ink-4:${s.ink3};
  --brand:${s.brand};--brand-d:${s.brandD};--brand-2:${s.brand2};--brand-bg:${s.brandBg};--brand-line:${s.brandLine};
  --brand-ring:${s.brandRing};--brand-sel:${s.brandBg};--brand-on-dark:${s.brand2};
  --btn-primary-bg:${s.brand};--btn-primary-bg-h:${s.brandD};--btn-primary-line:${s.brandD};--btn-primary-sh:${s.brandRing};
  --bg-glow-1:transparent;--bg-glow-2:transparent;--ai-line:${s.brandLine};--ai-a:${s.brandBg};--ai-b:${s.surface2};
  --fatal:#7C3AED;--error:${isDark ? '#F87171' : '#DC2626'};--warn:${isDark ? '#FBBF24' : '#D97706'};--info:${isDark ? '#60A5FA' : '#0284C7'};--debug:${s.ink3};
  --fatal-bg:${isDark ? 'rgba(192,132,252,.16)' : '#F3EEFE'};--error-bg:${isDark ? 'rgba(248,113,113,.15)' : '#FEE2E2'};--warn-bg:${isDark ? 'rgba(251,191,36,.15)' : '#FEF3C7'};--info-bg:${isDark ? 'rgba(96,165,250,.15)' : '#E0F2FE'};--debug-bg:${s.fill};
  --ok:${isDark ? '#34D399' : '#16A34A'};--ok-bg:${isDark ? 'rgba(52,211,153,.15)' : '#DCFCE7'};
  --error-ink:${isDark ? '#FCA5A5' : '#991B1B'};--error-line:${isDark ? 'rgba(248,113,113,.38)' : '#FECACA'};
  --warn-ink:${isDark ? '#FCD34D' : '#92400E'};--warn-line:${isDark ? 'rgba(251,191,36,.38)' : '#FDE68A'};--ok-line:${isDark ? 'rgba(52,211,153,.38)' : '#BBF7D0'};
  --incident-a:${isDark ? 'rgba(248,113,113,.16)' : '#FEF2F2'};--incident-b:${s.surface};--incident-line:${isDark ? 'rgba(248,113,113,.36)' : '#FECACA'};--mark:${isDark ? 'rgba(250,204,21,.34)' : '#FEF08A'};
  --bs-bg:#0B1120;--bs-glow-1:#1E293B;--bs-glow-2:#172554;--bs-title-1:${s.brand2};--bs-title-2:#E2E8F0;
  --bs-line:rgba(255,255,255,.12);--bs-orb:${s.brandRing};--bs-glow-text:${s.brandRing};--bs-h3:#CBD5E1;
  --mono:"JetBrains Mono","SF Mono",ui-monospace,Menlo,Consolas,monospace;
  --sans:${s.sans ?? '"Inter","PingFang SC","HarmonyOS Sans SC",-apple-system,sans-serif'};
  --sh-sm:0 1px 2px rgba(0,0,0,${isDark ? '.35' : '.04'});
  --sh-card:${s.shCard};
  --shadow-lg:${s.shLg};
}`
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
      'AI 原生应用、现代工作台、CRM / 数据记录表格与精细表单配置器',
      '追求高完成度微交互、紧凑信息密度与工坊级精致卡片/列表质感的 SaaS'
    ],
    notSuitableFor: ['强情绪化 C 端营销落地页', '暗黑夜间值班大屏（用「深色专业」）'],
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
    id: 'material-tonal-violet',
    stagingSystemId: 'material3',
    name: '色阶柔和 · Material 3',
    folderName: '色阶柔和-莫兰迪',
    badge: 'Google M3',
    isDark: false,
    tagline:
      '参考 Google Material Design 3：同色相 Tonal 色阶分层列表 + 悬浮 FAB、浮动标签填充输入框与带对勾分段选择器。',
    previewPalette: {
      bg: '#F3EDF7',
      sideBg: '#F3EDF7',
      panelBg: '#FEF7FF',
      surface: '#FFFFFF',
      brand: '#6750A4',
      ink: '#1D1B20',
      line: '#CAC4D0',
      radius: '16px'
    },
    nativeSignature: {
      tableLabel: 'Tonal List + FAB · 圆形头像色阶卡片 + 14px 圆角悬浮按钮',
      formLabel: 'Filled Floating-Label · 上浮标签底线输入框 + 对勾分段条',
      interactionNote: '靠 Surface Container 明度差而非阴影分层；分段按钮选中态自动展示对勾图标'
    },
    accentPresets: [
      {
        id: 'morandi-violet',
        name: '莫兰迪紫（Baseline）',
        brand: '#6750A4',
        brandD: '#4F378B',
        brand2: '#8C74C9',
        brandBg: '#EADDFF',
        brandLine: '#D0BCFF',
        brandRing: 'rgba(103,80,164,.18)'
      },
      {
        id: 'sage-green',
        name: '鼠尾草绿',
        brand: '#386A20',
        brandD: '#22510C',
        brand2: '#5A9140',
        brandBg: '#B8F397',
        brandLine: '#9ED67F',
        brandRing: 'rgba(56,106,32,.18)',
        btnBg: '#386A20',
        btnBgH: '#2B5317',
        btnLine: '#386A20',
        btnSh: 'rgba(56,106,32,.2)'
      },
      {
        id: 'terracotta',
        name: '陶土绯红',
        brand: '#9C4146',
        brandD: '#7D292F',
        brand2: '#BF6468',
        brandBg: '#FFDAD9',
        brandLine: '#F5B8B6',
        brandRing: 'rgba(156,65,70,.18)',
        btnBg: '#9C4146',
        btnBgH: '#803237',
        btnLine: '#9C4146',
        btnSh: 'rgba(156,65,70,.2)'
      }
    ],
    suitableFor: [
      '消费级 SaaS、AI 创作与知识协作工具、健康/教育管理后台',
      '追求低饱和柔和配色、无重阴影、视觉久看不疲劳的轻盈工作台'
    ],
    notSuitableFor: ['极高密度的金融/工业监控表（用「瑞士直角 · IBM Carbon」）', '暗黑值班大屏'],
    forbidden: [
      '不要在卡片上加回大阴影或硬黑色边框（破坏 M3 Tonal 色阶分层）',
      '不要用高饱和荧光紫大面积铺底'
    ],
    tokensCss: materialMorandiTokensRaw,
    componentsCssKey: 'material-morandi',
    coreTokens: [
      { label: 'M3 Primary', variable: '--brand', hex: '#6750A4' },
      { label: 'Primary Deep', variable: '--brand-d', hex: '#4F378B' },
      { label: 'Primary Container', variable: '--brand-bg', hex: '#EADDFF' },
      { label: 'Surface Container', variable: '--bg', hex: '#F3EDF7' },
      { label: 'Surface', variable: '--panel', hex: '#FEF7FF' },
      { label: 'On Surface', variable: '--ink', hex: '#1D1B20' }
    ],
    fonts: { sans: 'Roboto / PingFang SC', fallback: 'HarmonyOS Sans SC', mono: 'JetBrains Mono' },
    spacingSpec: {
      baseUnit: '4px',
      borderRadius: '12px · 16px · 24px · 999px 胶囊',
      controlHeight: '36px / sm 30px',
      shadowStrategy: 'Tonal 明度色阶分层 · 几乎无阴影'
    },
    personality: {
      tone: '柔和 · 包容 · 表达力',
      energy: '低饱和舒适 · 胶囊触控',
      target: '消费级 SaaS / 知识协作 / AI 创作'
    },
    swatches: [
      { name: '莫兰迪紫主色', variable: '--brand', hex: '#6750A4', usage: '胶囊主按钮、FAB 与强动作', group: '品牌与主题' },
      { name: '主容器深字', variable: '--brand-d', hex: '#4F378B', usage: '选中容器文字与强调', group: '品牌与主题' },
      { name: '主色容器底', variable: '--brand-bg', hex: '#EADDFF', usage: '导航激活胶囊、选中态容器', group: '品牌与主题' },
      { name: '浅紫容器底', variable: '--bg', hex: '#F3EDF7', usage: '页面底层 Surface Container', group: '表面与线条' },
      { name: '主面板表面', variable: '--panel', hex: '#FEF7FF', usage: 'M3 Surface 主工作区底色', group: '表面与线条' },
      { name: '柔和轮廓线', variable: '--line', hex: '#CAC4D0', usage: 'Outline Variant 低对比边界', group: '表面与线条' },
      { name: '主文字', variable: '--ink', hex: '#1D1B20', usage: 'On Surface 主标题与正文', group: '文字层级' },
      { name: '次级文字', variable: '--ink-2', hex: '#49454F', usage: 'On Surface Variant 说明', group: '文字层级' },
      { name: '弱灰文字', variable: '--ink-3', hex: '#79747E', usage: '占位与辅助标注', group: '文字层级' },
      { name: '错误红', variable: '--error', hex: '#B3261E', usage: 'M3 Error 校验失败', group: '语义状态' },
      { name: '警告琥珀', variable: '--warn', hex: '#B56C00', usage: '提醒警告', group: '语义状态' },
      { name: '信息蓝', variable: '--info', hex: '#00639B', usage: '常规信息', group: '语义状态' },
      { name: '正常绿', variable: '--ok', hex: '#146C2E', usage: '完成与健康态', group: '语义状态' }
    ],
    initPrompt: `请严格采用「色阶柔和 · Material 3」设计语言构建界面：
1. Tonal 色阶分层：以 #F3EDF7（Surface Container）和 #FEF7FF（Surface）同色相明度差区分区块，卡片采用 16px 圆角 + 极细 #E7E0EC 描边，不堆叠厚重阴影。
2. M3 专属组件形态：列表使用圆形 Tonal 头像行卡配右下角圆角方形 FAB；输入框采用上浮标签填充态（Filled TextField）；分段控制器选中项带对勾图标。
3. 胶囊触控语言：主按钮与一级导航激活态一律使用 999px 全圆角胶囊，导航激活态采用 Primary Container 浅底配深字。`
  },
  {
    id: 'carbon-sharp-grid',
    stagingSystemId: 'carbon',
    name: '瑞士直角 · IBM Carbon',
    folderName: '瑞士直角-工业蓝',
    badge: 'IBM Carbon',
    isDark: false,
    tagline:
      '参考 IBM Carbon Gray 10：0px 绝对锐利直角、勾选行顶部滑出整条实色 Batch Action Bar、可展开详情行与底线输入框。',
    previewPalette: {
      bg: '#F4F4F4',
      sideBg: '#FFFFFF',
      panelBg: '#F4F4F4',
      surface: '#FFFFFF',
      brand: '#0F62FE',
      ink: '#161616',
      line: '#E0E0E0',
      radius: '0px'
    },
    nativeSignature: {
      tableLabel: 'Carbon DataTable · 勾选即滑出整条蓝色 Batch Action Bar',
      formLabel: 'Carbon Fluid Form · 顶部标签 + 灰底底线 + 2px 内嵌蓝框聚焦',
      interactionNote: '选中 ≥1 行后工具栏切为高强调批量操作条；全组件 0px 直角与展开子行'
    },
    accentPresets: [
      {
        id: 'ibm-blue',
        name: 'IBM Blue 60（原版）',
        brand: '#0F62FE',
        brandD: '#0043CE',
        brand2: '#4589FF',
        brandBg: '#EDF5FF',
        brandLine: '#A6C8FF',
        brandRing: 'rgba(15,98,254,.24)'
      },
      {
        id: 'carbon-teal',
        name: '工业青 Teal 60',
        brand: '#007D79',
        brandD: '#005D5D',
        brand2: '#08BDBA',
        brandBg: '#D9FBFB',
        brandLine: '#9EF0F0',
        brandRing: 'rgba(0,125,121,.22)',
        btnBg: '#007D79',
        btnBgH: '#005D5D',
        btnLine: '#007D79',
        btnSh: 'transparent'
      },
      {
        id: 'carbon-magenta',
        name: '警示洋红 Magenta 60',
        brand: '#D02670',
        brandD: '#9F1853',
        brand2: '#EE5396',
        brandBg: '#FFF0F7',
        brandLine: '#FFAFD2',
        brandRing: 'rgba(208,38,112,.22)',
        btnBg: '#D02670',
        btnBgH: '#9F1853',
        btnLine: '#D02670',
        btnSh: 'transparent'
      }
    ],
    suitableFor: [
      '金融风控、云基础设施控制台、工业监控与硬核数据分析平台',
      '要求极高信息密度、精密网格秩序与零装饰噪声的专业工作台'
    ],
    notSuitableFor: ['需要圆润亲和感的 C 端消费运营页'],
    forbidden: [
      '严禁在卡片、按钮、输入框与弹窗上恢复大圆角与模糊投影（保持 0px 锐利直角）',
      '不要去掉输入框的“底线 1px + 聚焦 2px 内嵌蓝框”特征'
    ],
    tokensCss: carbonSharpTokensRaw,
    componentsCssKey: 'carbon-sharp',
    coreTokens: [
      { label: 'IBM Blue 60', variable: '--brand', hex: '#0F62FE' },
      { label: 'Blue Hover', variable: '--brand-d', hex: '#0043CE' },
      { label: 'Layer 01', variable: '--bg', hex: '#F4F4F4' },
      { label: 'Surface White', variable: '--surface', hex: '#FFFFFF' },
      { label: 'Border Strong', variable: '--line-h', hex: '#8D8D8D' },
      { label: 'Gray 100', variable: '--ink', hex: '#161616' }
    ],
    fonts: { sans: 'IBM Plex Sans / PingFang SC', fallback: 'HarmonyOS Sans SC', mono: 'IBM Plex Mono' },
    spacingSpec: {
      baseUnit: '4px',
      borderRadius: '0px 锐利直角（仅标签胶囊圆角）',
      controlHeight: '34px / sm 28px',
      shadowStrategy: '零阴影 · 1px 瑞士精密网格分层'
    },
    personality: {
      tone: '精密 · 工业 · 理性',
      energy: '超高密度 · 零装饰秩序',
      target: '金融风控 / 云控制台 / 工业平台'
    },
    swatches: [
      { name: 'IBM 工业蓝', variable: '--brand', hex: '#0F62FE', usage: '主按钮、Batch Bar、3px 导航条', group: '品牌与主题' },
      { name: '深蓝悬停态', variable: '--brand-d', hex: '#0043CE', usage: '主操作加深与链接文字', group: '品牌与主题' },
      { name: '浅蓝高亮底', variable: '--brand-bg', hex: '#EDF5FF', usage: '选中行与 AI 提示底', group: '品牌与主题' },
      { name: 'Gray 10 底色', variable: '--bg', hex: '#F4F4F4', usage: '工作区层与输入框底色', group: '表面与线条' },
      { name: '纯白表层', variable: '--surface', hex: '#FFFFFF', usage: '侧栏、顶栏、数据卡片', group: '表面与线条' },
      { name: '网格细线', variable: '--line', hex: '#E0E0E0', usage: '结构分割与表格行线', group: '表面与线条' },
      { name: 'Gray 100 主字', variable: '--ink', hex: '#161616', usage: '超高对比主文字', group: '文字层级' },
      { name: 'Gray 70 次字', variable: '--ink-2', hex: '#525252', usage: '次要正文与操作', group: '文字层级' },
      { name: 'Gray 60 弱字', variable: '--ink-3', hex: '#6F6F6F', usage: '表头与时间戳', group: '文字层级' },
      { name: '错误红', variable: '--error', hex: '#DA1E28', usage: 'Carbon Support Error', group: '语义状态' },
      { name: '警告黄', variable: '--warn', hex: '#F1C21B', usage: 'Carbon Support Warning', group: '语义状态' },
      { name: '信息蓝', variable: '--info', hex: '#0072C3', usage: 'Carbon Support Info', group: '语义状态' },
      { name: '正常绿', variable: '--ok', hex: '#198038', usage: 'Carbon Support Success', group: '语义状态' }
    ],
    initPrompt: `请严格采用「瑞士直角 · IBM Carbon」设计语言构建界面：
1. 绝对 0px 锐利直角：卡片、按钮、输入框、抽屉、弹窗全部保持 0px 直角（仅状态胶囊保留圆角以区分属性），严禁加投影。
2. Carbon 表格交互：勾选 ≥1 行后，顶部工具栏立即切换为整条主色 Batch Action Bar（展示已选计数与批量动作）；支持行展开子详情区。
3. 底线输入框：采用 #F4F4F4 底 + 底部 1px #8D8D8D 实线，聚焦时显示 2px 内嵌蓝框（outline-offset: -2px）。`
  },
  {
    id: 'frosted-glass-apple',
    stagingSystemId: 'apple-hig',
    name: '通透磨砂 · Apple HIG',
    folderName: '通透磨砂-极光蓝',
    badge: 'Apple / Fluent 2',
    isDark: false,
    tagline:
      '参考 Apple HIG 与 Microsoft Fluent 2：macOS 分组磨砂列表（彩色方圆图标 + 内缩分割线）、极光云母底与内嵌开关设置项。',
    previewPalette: {
      bg: '#E7ECF3',
      sideBg: '#EEF2F8',
      panelBg: '#F6F8FC',
      surface: '#FFFFFF',
      brand: '#007AFF',
      ink: '#1D1D1F',
      line: '#DCE2EC',
      radius: '16px'
    },
    nativeSignature: {
      tableLabel: 'macOS Grouped List · 彩色 Squircle 图标 + 50px 内缩分割线',
      formLabel: 'macOS Settings Form · 行内左右对齐开关 + 分段胶囊控制',
      interactionNote: '分组圆角容器内分割线从图标右侧起算；半透磨砂配顶部 1px 亮白内高光'
    },
    accentPresets: [
      {
        id: 'system-blue',
        name: 'System Blue（原版）',
        brand: '#007AFF',
        brandD: '#005EC4',
        brand2: '#4DA3FF',
        brandBg: 'rgba(0,122,255,.11)',
        brandLine: 'rgba(0,122,255,.28)',
        brandRing: 'rgba(0,122,255,.22)'
      },
      {
        id: 'apple-purple',
        name: 'System Purple',
        brand: '#AF52DE',
        brandD: '#8944AB',
        brand2: '#DA8FFF',
        brandBg: 'rgba(175,82,222,.12)',
        brandLine: 'rgba(175,82,222,.28)',
        brandRing: 'rgba(175,82,222,.22)',
        btnBg: 'linear-gradient(180deg,#C066EC,#A042CE)',
        btnBgH: 'linear-gradient(180deg,#B054DD,#8F36BC)',
        btnLine: '#8F36BC',
        btnSh: 'rgba(175,82,222,.26)'
      },
      {
        id: 'graphite',
        name: 'macOS 石墨灰',
        brand: '#515154',
        brandD: '#1D1D1F',
        brand2: '#86868B',
        brandBg: 'rgba(81,81,84,.10)',
        brandLine: 'rgba(81,81,84,.24)',
        brandRing: 'rgba(81,81,84,.18)',
        btnBg: 'linear-gradient(180deg,#68686C,#4A4A4E)',
        btnBgH: 'linear-gradient(180deg,#58585C,#3A3A3E)',
        btnLine: '#3A3A3E',
        btnSh: 'rgba(29,29,31,.22)'
      }
    ],
    suitableFor: [
      '桌面级生产力应用、高端消费级 SaaS、设计/创意工具与系统控制台',
      '强调通透空间质感、原生亲和力与层次呼吸感的产品'
    ],
    notSuitableFor: ['老旧低性能内网终端', '要求无透明度的严苛对比度打印报表'],
    forbidden: [
      '不要去掉半透容器的白色顶部内高光与 1px 亮边（会失去玻璃立体感）',
      '不要降低文字背景不透明度导致阅读对比度不足'
    ],
    tokensCss: frostedAppleTokensRaw,
    componentsCssKey: 'frosted-apple',
    coreTokens: [
      { label: 'System Blue', variable: '--brand', hex: '#007AFF' },
      { label: 'Blue Deep', variable: '--brand-d', hex: '#005EC4' },
      { label: 'Mica Base', variable: '--bg', hex: '#E7ECF3' },
      { label: 'Aurora Glow 1', variable: '--bg-glow-1', hex: '#C8DEFF' },
      { label: 'Aurora Glow 2', variable: '--bg-glow-2', hex: '#DFD2FA' },
      { label: 'Label Ink', variable: '--ink', hex: '#1D1D1F' }
    ],
    fonts: { sans: 'SF Pro / PingFang SC', fallback: 'HarmonyOS Sans SC', mono: 'SF Mono / JetBrains Mono' },
    spacingSpec: {
      baseUnit: '4px',
      borderRadius: '9px · 16px · 18px',
      controlHeight: '34px / sm 28px',
      shadowStrategy: '多层 backdrop-filter 磨砂 + 顶部白色内高光'
    },
    personality: {
      tone: '通透 · 原生 · 优雅',
      energy: '桌面级材质层次 · 极光呼吸',
      target: '桌面生产力 / 设计工具 / 协同工作台'
    },
    swatches: [
      { name: '系统极光蓝', variable: '--brand', hex: '#007AFF', usage: '主操作按钮、激活指示、聚焦态', group: '品牌与主题' },
      { name: '蓝深态', variable: '--brand-d', hex: '#005EC4', usage: '文字高亮与加深态', group: '品牌与主题' },
      { name: '系统蓝浅底', variable: '--brand-bg', hex: 'rgba(0,122,255,.11)', usage: '选中高亮底', group: '品牌与主题' },
      { name: '云母冷灰底', variable: '--bg', hex: '#E7ECF3', usage: '底层叠加蓝紫极光渐变', group: '表面与线条' },
      { name: '磨砂工作面板', variable: '--panel', hex: 'rgba(255,255,255,.76)', usage: '20px blur 主面板', group: '表面与线条' },
      { name: '玻璃高亮边', variable: '--line', hex: 'rgba(15,23,42,.09)', usage: '细分隔边与亮白描边配对', group: '表面与线条' },
      { name: 'Apple 深墨字', variable: '--ink', hex: '#1D1D1F', usage: '标题与核心文本', group: '文字层级' },
      { name: '次级文字', variable: '--ink-2', hex: '#515154', usage: '辅助正文', group: '文字层级' },
      { name: '系统灰字', variable: '--ink-3', hex: '#86868B', usage: '说明与时间戳', group: '文字层级' },
      { name: '系统红', variable: '--error', hex: '#FF3B30', usage: '错误与危险动作', group: '语义状态' },
      { name: '系统橙', variable: '--warn', hex: '#FF9500', usage: '警告状态', group: '语义状态' },
      { name: '天空青', variable: '--info', hex: '#0EA5E9', usage: '与系统蓝错开的信息色', group: '语义状态' },
      { name: '系统绿', variable: '--ok', hex: '#28A745', usage: '正常与完成态', group: '语义状态' }
    ],
    initPrompt: `请严格采用「通透磨砂 · Apple HIG」设计语言构建界面：
1. 极光云母基底：底层 #E7ECF3 叠加冷蓝 #C8DEFF 与淡紫 #DFD2FA 柔和光晕，侧栏与主面板启用 backdrop-filter: blur(20px) saturate(180%) 半透磨砂材质并保留 inset 0 1px 0 rgba(255,255,255,.85) 顶部高光。
2. macOS 分组列表：采用圆角 Grouped Inset 卡片，左侧配 26px 彩色 Squircle 方圆图标，内部分割线从文字起始位置缩进（left: 50px）。
3. 原生系统控件：设置表单采用“左侧说明 + 右侧开关/胶囊分段器”的行内对称结构，信息色使用天空青 #0EA5E9 避免撞色。`
  },
  {
    id: 'polaris-merchant-green',
    stagingSystemId: 'polaris',
    name: '商家务实 · Shopify Polaris',
    folderName: '商家务实-墨绿',
    badge: 'Shopify Polaris',
    isDark: false,
    tagline:
      '参考 Shopify Polaris：带视图标签的 IndexTable、标志性 3D 微立体倒角按钮、两栏注释表单（左说明右白卡）与顶部 Save Bar。',
    previewPalette: {
      bg: '#F1F1F1',
      sideBg: '#EBEBEB',
      panelBg: '#F1F1F1',
      surface: '#FFFFFF',
      brand: '#008060',
      ink: '#303030',
      line: '#E3E3E3',
      radius: '12px'
    },
    nativeSignature: {
      tableLabel: 'IndexTable · 顶部状态视图标签（全部/活跃/草稿）+ 3D 倒角动作',
      formLabel: 'Annotated Form · 左文案说明 + 右纯白卡片 + 脏数据 Save Bar',
      interactionNote: '表格自带视图标签筛选；表单修改任意字段自动出现深炭灰 Save Bar 提示保存/放弃'
    },
    accentPresets: [
      {
        id: 'merchant-green',
        name: '商家墨绿（经典）',
        brand: '#008060',
        brandD: '#006E52',
        brand2: '#00A47C',
        brandBg: '#E3F1DF',
        brandLine: '#95C9B4',
        brandRing: 'rgba(0,128,96,.18)'
      },
      {
        id: 'polaris-charcoal',
        name: '新版炭黑（Admin v12）',
        brand: '#303030',
        brandD: '#1A1A1A',
        brand2: '#616161',
        brandBg: '#EBEBEB',
        brandLine: '#CCCCCC',
        brandRing: 'rgba(48,48,48,.16)',
        btnBg: 'linear-gradient(180deg,#404040,#242424)',
        btnBgH: 'linear-gradient(180deg,#303030,#1A1A1A)',
        btnLine: '#1A1A1A',
        btnSh: 'rgba(26,26,26,.28)'
      },
      {
        id: 'polaris-blue',
        name: '商务蓝',
        brand: '#2C6ECB',
        brandD: '#1F5199',
        brand2: '#4B8AE6',
        brandBg: '#EBF5FA',
        brandLine: '#A4C8F0',
        brandRing: 'rgba(44,110,203,.18)',
        btnBg: 'linear-gradient(180deg,#3479DB,#225FB8)',
        btnBgH: 'linear-gradient(180deg,#2C6ECB,#1B4F9E)',
        btnLine: '#1A4B96',
        btnSh: 'rgba(44,110,203,.26)'
      }
    ],
    suitableFor: [
      '电商商家中心、商品订单管理、供应链与仓储系统、SaaS 计费后台',
      '字段多、录入频率高、强调操作确定性与信息可读性的实用型后台'
    ],
    notSuitableFor: ['极简留白艺术展示页', '暗黑值班大屏'],
    forbidden: [
      '不要去掉按钮的上下 3D 微立体倒角质感（Polaris 标志性触感）',
      '不要使用大范围彩色背景光晕，保持 #F1F1F1 灰底 + 纯白卡片的清晰对比'
    ],
    tokensCss: polarisMerchantTokensRaw,
    componentsCssKey: 'polaris-merchant',
    coreTokens: [
      { label: 'Merchant Green', variable: '--brand', hex: '#008060' },
      { label: 'Green Hover', variable: '--brand-d', hex: '#006E52' },
      { label: 'Polaris Canvas', variable: '--bg', hex: '#F1F1F1' },
      { label: 'Surface Card', variable: '--surface', hex: '#FFFFFF' },
      { label: 'Input Border', variable: '--line-h', hex: '#B5B5B5' },
      { label: 'Text Charcoal', variable: '--ink', hex: '#303030' }
    ],
    fonts: { sans: 'Inter / PingFang SC', fallback: 'HarmonyOS Sans SC', mono: 'JetBrains Mono' },
    spacingSpec: {
      baseUnit: '4px',
      borderRadius: '8px · 12px · 14px',
      controlHeight: '32px / sm 28px',
      shadowStrategy: '3D 倒角按钮底沿 + 1px 微立体卡边'
    },
    personality: {
      tone: '务实 · 稳健 · 确定感',
      energy: '商家高频录入 · 清晰分层',
      target: '电商商家中心 / 供应链 / SaaS 后台'
    },
    swatches: [
      { name: '商家墨绿主色', variable: '--brand', hex: '#008060', usage: '3D 主按钮、关键提交动作', group: '品牌与主题' },
      { name: '墨绿深态', variable: '--brand-d', hex: '#006E52', usage: '主钮悬停与选中文字', group: '品牌与主题' },
      { name: '墨绿浅底', variable: '--brand-bg', hex: '#E3F1DF', usage: '选中态与正向提示底', group: '品牌与主题' },
      { name: 'Polaris 灰底', variable: '--bg', hex: '#F1F1F1', usage: '工作区平铺背景底色', group: '表面与线条' },
      { name: '微立体白卡', variable: '--surface', hex: '#FFFFFF', usage: '12px 圆角业务白卡', group: '表面与线条' },
      { name: '浅灰边线', variable: '--line', hex: '#E3E3E3', usage: '表头与区块分隔', group: '表面与线条' },
      { name: '深炭主字', variable: '--ink', hex: '#303030', usage: '主标题与正文', group: '文字层级' },
      { name: '中灰文字', variable: '--ink-2', hex: '#616161', usage: '标签与次要说明', group: '文字层级' },
      { name: '弱灰文字', variable: '--ink-3', hex: '#8A8A8A', usage: '占位符与提示', group: '文字层级' },
      { name: '错误红', variable: '--error', hex: '#D72C0D', usage: '校验错误与删除确认', group: '语义状态' },
      { name: '警告琥珀', variable: '--warn', hex: '#B98900', usage: '待处理/库存预警', group: '语义状态' },
      { name: '信息蓝', variable: '--info', hex: '#2C6ECB', usage: '引导与常规状态', group: '语义状态' },
      { name: '正常绿', variable: '--ok', hex: '#008060', usage: '已上架/完成状态', group: '语义状态' }
    ],
    initPrompt: `请严格采用「商家务实 · Shopify Polaris」设计语言构建界面：
1. 商家后台骨架：#EBEBEB 浅灰侧栏 + #F1F1F1 平铺灰底 + 12px 圆角纯白微立体卡片（四边 1px 细阴影包边）。
2. IndexTable 与 Annotated Form：表格顶部内嵌状态视图切换标签（全部 / 活跃 / 草稿）；表单使用“左侧业务说明 + 右侧纯白卡片”两栏布局，修改表单触发深炭灰 Save Bar。
3. 标志性 3D 倒角按钮：主按钮采用渐变搭配底部内阴影倒角，次按钮白底配 #CCCCCC 描边与底部 1px #C4C4C4 内影。`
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
        id: 'pure-black',
        name: '极简纯黑（原版）',
        brand: '#111111',
        brandD: '#000000',
        brand2: '#555555',
        brandBg: '#F2F2F2',
        brandLine: '#D4D4D4',
        brandRing: 'rgba(0,0,0,.10)'
      },
      {
        id: 'vercel-blue',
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
      },
      {
        id: 'linear-indigo',
        name: 'Linear 靛紫',
        brand: '#5E6AD2',
        brandD: '#4852B3',
        brand2: '#7C86E8',
        brandBg: '#EEF0FC',
        brandLine: '#C6CBF5',
        brandRing: 'rgba(94,106,210,.15)',
        btnBg: '#5E6AD2',
        btnBgH: '#4852B3',
        btnLine: '#5E6AD2',
        btnSh: 'rgba(94,106,210,.18)'
      }
    ],
    suitableFor: [
      '效率工具、开发者产品、AI 应用、内容 / 知识管理 SaaS',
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
    id: 'antd-enterprise',
    stagingSystemId: 'antd',
    name: '蚂蚁企业 · Ant Design + X',
    folderName: '浅色悬浮-青绿',
    hasDedicatedFolder: false,
    badge: 'Ant Design',
    isDark: false,
    tagline: 'Ant Design 5.x + AntD X 企业级标准：6px 标准圆角、#1677FF 蚂蚁蓝主色、清晰必填星号表单与双栏联动日历。',
    previewPalette: {
      bg: '#F5F5F5',
      sideBg: '#FFFFFF',
      panelBg: '#FFFFFF',
      surface: '#FFFFFF',
      brand: '#1677FF',
      ink: '#1F1F1F',
      line: '#D9D9D9',
      radius: '6px'
    },
    nativeSignature: {
      tableLabel: 'AntD Table / EditableProTable · 行内编辑 + 固定列 + 密度切换',
      formLabel: 'AntD Form.Item · 必填红星 + 水平/垂直切换 + 错误提示',
      interactionNote: '规范严谨的企业级 B 端标准：双月联动 RangePicker、Bubble/ThoughtChain 对话流与完整 68 项大厂组件'
    },
    accentPresets: [
      { id: 'antd-blue', name: '蚂蚁蓝 #1677FF', brand: '#1677FF', brandD: '#0958D9', brand2: '#4096FF', brandBg: '#E6F4FF', brandLine: '#91CAFF', brandRing: 'rgba(22,119,255,.16)' },
      { id: 'antd-cyan', name: '极客青 #13C2C2', brand: '#13C2C2', brandD: '#08979C', brand2: '#36CFC9', brandBg: '#E6FFFB', brandLine: '#87E8DE', brandRing: 'rgba(19,194,194,.16)' }
    ],
    suitableFor: ['复杂后台管理系统、金融/政务/SaaS 控制台、AntD X AI 对话应用'],
    notSuitableFor: ['重创意营销着陆页或拟物游戏界面'],
    forbidden: ['不要过度叠加彩色渐变阴影', '校验文案必须紧贴字段下方留出 22px 稳定高度'],
    tokensCss: buildCustomTokensCss({
      bg: '#F5F5F5', panel: '#FFFFFF', surface: '#FFFFFF', surface2: '#FAFAFA',
      line: '#E6E8EB', line2: '#F0F0F0', lineH: '#D9D9D9', fill: '#F5F5F5', hover: '#F5F7FA',
      ink: '#1F1F1F', ink2: '#595959', ink3: '#8C8C8C',
      brand: '#1677FF', brandD: '#0958D9', brand2: '#4096FF', brandBg: '#E6F4FF', brandLine: '#91CAFF', brandRing: 'rgba(22,119,255,.16)',
      shCard: '0 1px 2px rgba(0,0,0,.04), 0 1px 6px -1px rgba(0,0,0,.03)',
      shLg: '0 6px 16px rgba(0,0,0,.08), 0 3px 6px -4px rgba(0,0,0,.12)'
    }),
    componentsCssKey: 'crafted-studio',
    coreTokens: [
      { label: 'Color Primary', variable: '--brand', hex: '#1677FF' },
      { label: 'Layout Bg', variable: '--bg', hex: '#F5F5F5' },
      { label: 'Container Surface', variable: '--surface', hex: '#FFFFFF' },
      { label: 'Border Base', variable: '--line', hex: '#E6E8EB' }
    ],
    fonts: { sans: 'PingFang SC', fallback: 'Microsoft YaHei', mono: 'JetBrains Mono' },
    spacingSpec: { baseUnit: '4px', borderRadius: '6px · 8px', controlHeight: '32px / lg 40px', shadowStrategy: '极轻底部扩散投影 + 1px #D9D9D9 边界' },
    personality: { tone: '自然 · 确定 · 意义感', energy: '稳重高效 · 规范严谨', target: '中后台系统 / AntD X 应用' },
    swatches: [
      { name: '蚂蚁蓝', variable: '--brand', hex: '#1677FF', usage: '主按钮与激活控件', group: '品牌与主题' },
      { name: '浅蓝高亮底', variable: '--brand-bg', hex: '#E6F4FF', usage: '选中行与胶囊底', group: '品牌与主题' },
      { name: '中性灰底', variable: '--bg', hex: '#F5F5F5', usage: '工作区背景', group: '表面与线条' },
      { name: '主文字', variable: '--ink', hex: '#1F1F1F', usage: '88% 不透明度墨黑', group: '文字层级' },
      { name: '成功绿', variable: '--ok', hex: '#52C41A', usage: '完成态语义', group: '语义状态' }
    ],
    initPrompt: `请严格遵循 Ant Design 5.x + Ant Design X 规范：#1677FF 蚂蚁蓝主色、6px 标准圆角、带必填星号 Form.Item 及双栏联动 RangePicker。`
  },
  {
    id: 'tdesign-tencent',
    stagingSystemId: 'tdesign',
    name: '腾讯企业 · TDesign',
    folderName: '浅色悬浮-青绿',
    hasDedicatedFolder: false,
    badge: 'Tencent TDesign',
    isDark: false,
    tagline: '腾讯企业级设计体系：#0052D9 腾讯蓝主色、3px/6px 精密圆角、带确定底栏的时间选择器与高密度企业表格。',
    previewPalette: {
      bg: '#F3F4F7',
      sideBg: '#FFFFFF',
      panelBg: '#FFFFFF',
      surface: '#FFFFFF',
      brand: '#0052D9',
      ink: '#18191C',
      line: '#DCDCDC',
      radius: '3px'
    },
    nativeSignature: {
      tableLabel: 'TDesign Table · 行选中高亮 + 固定列 + 紧凑企业排布',
      formLabel: 'TDesign Form · 右对齐标签 + 状态图标 + 独立确认底栏控件',
      interactionNote: '腾讯企业级严格中性阶与精密边框，时间/日期选择器带明确底部“确定”触发流，43 项核心组件独立建模'
    },
    accentPresets: [
      { id: 'td-blue', name: '腾讯蓝 #0052D9', brand: '#0052D9', brandD: '#003CAB', brand2: '#366EF4', brandBg: '#ECF2FE', brandLine: '#B5C7FF', brandRing: 'rgba(0,82,217,.16)' },
      { id: 'td-emerald', name: '云服务绿 #00A870', brand: '#00A870', brandD: '#008858', brand2: '#2BA471', brandBg: '#E3F9E9', brandLine: '#92DAB2', brandRing: 'rgba(0,168,112,.16)' }
    ],
    suitableFor: ['腾讯云控制台、大型企业门户、复杂多维表单与组织权限系统'],
    notSuitableFor: ['卡通娱乐或超大圆角年轻消费产品'],
    forbidden: ['不要使用超大胶囊圆角破坏精密工程感'],
    tokensCss: buildCustomTokensCss({
      bg: '#F3F4F7', panel: '#FFFFFF', surface: '#FFFFFF', surface2: '#F3F3F3',
      line: '#DCDCDC', line2: '#EEEEEE', lineH: '#C5C5C5', fill: '#EEEEEE', hover: '#F3F3F3',
      ink: 'rgba(0,0,0,.90)', ink2: 'rgba(0,0,0,.60)', ink3: 'rgba(0,0,0,.40)',
      brand: '#0052D9', brandD: '#003CAB', brand2: '#366EF4', brandBg: '#ECF2FE', brandLine: '#B5C7FF', brandRing: 'rgba(0,82,217,.16)',
      shCard: '0 1px 10px rgba(0,0,0,.05)',
      shLg: '0 6px 30px 5px rgba(0,0,0,.05), 0 16px 24px 2px rgba(0,0,0,.04)'
    }),
    componentsCssKey: 'crafted-studio',
    coreTokens: [
      { label: 'Brand Color', variable: '--brand', hex: '#0052D9' },
      { label: 'Bg Page', variable: '--bg', hex: '#F3F4F7' },
      { label: 'Border Level 1', variable: '--line', hex: '#DCDCDC' },
      { label: 'Text Primary', variable: '--ink', hex: '#18191C' }
    ],
    fonts: { sans: 'PingFang SC', fallback: 'Microsoft YaHei', mono: 'JetBrains Mono' },
    spacingSpec: { baseUnit: '4px', borderRadius: '3px · 6px', controlHeight: '32px', shadowStrategy: '低饱和层级灰面 + 3px/6px 精致边界' },
    personality: { tone: '包容 · 精密 · 务实', energy: '大厂工程感 · 稳定清晰', target: '云平台 / 企业协同 / B 端' },
    swatches: [
      { name: '腾讯蓝', variable: '--brand', hex: '#0052D9', usage: '主按钮与焦点高亮', group: '品牌与主题' },
      { name: '浅蓝高亮底', variable: '--brand-bg', hex: '#ECF2FE', usage: '选中列表与菜单项', group: '品牌与主题' },
      { name: '标准分割灰', variable: '--line', hex: '#DCDCDC', usage: '组件描边', group: '表面与线条' },
      { name: '一级文字', variable: '--ink', hex: '#18191C', usage: '90% 墨黑', group: '文字层级' },
      { name: '通过绿', variable: '--ok', hex: '#2BA471', usage: '成功提示', group: '语义状态' }
    ],
    initPrompt: `请遵循腾讯 TDesign 规范：#0052D9 主色、3px/6px 精密圆角与企业级灰度，复杂面板提供明确确认底栏。`
  },
  {
    id: 'linear-dark',
    stagingSystemId: 'linear',
    name: '暗夜丝绒 · Linear',
    folderName: '深色专业-靛紫',
    hasDedicatedFolder: false,
    badge: 'Linear',
    isDark: true,
    tagline: 'Linear 暗夜丝绒键盘流：微紫炭灰多阶表面（#101012 → #17171A → #202024）、顶部 1px 内高光与行内快捷键 C/L/S 弹层。',
    previewPalette: {
      bg: '#101012',
      sideBg: '#131316',
      panelBg: '#17171A',
      surface: '#202024',
      brand: '#6B65D8',
      ink: '#EEEDF1',
      line: '#2B2B32',
      radius: '6px'
    },
    nativeSignature: {
      tableLabel: 'Linear Issue Rows · 极紧凑单行 + 优先级图标 + 悬停 C/L/S 弹层',
      formLabel: 'Linear Command Form · 自然语言日期快捷词 + 顶部 1px 高光框',
      interactionNote: '全暗夜微紫调（绝非纯黑）、极度克制的高密键盘流交互，支持单行快捷键快速流转状态'
    },
    accentPresets: [
      { id: 'linear-indigo', name: 'Linear 暮紫 #6B65D8', brand: '#6B65D8', brandD: '#8D88EB', brand2: '#A39FF5', brandBg: 'rgba(107,101,216,.18)', brandLine: 'rgba(107,101,216,.42)', brandRing: 'rgba(107,101,216,.28)' },
      { id: 'linear-sky', name: '电光天蓝 #38BDF8', brand: '#38BDF8', brandD: '#7DD3FC', brand2: '#BAE6FD', brandBg: 'rgba(56,189,248,.16)', brandLine: 'rgba(56,189,248,.38)', brandRing: 'rgba(56,189,248,.25)' }
    ],
    suitableFor: ['研发协同工具、Issue 追踪系统、AI Coding IDE 与极客效率产品'],
    notSuitableFor: ['长文档打印或阳光直射下使用的现场大字报表'],
    forbidden: ['严禁出现刺眼的纯白大色块', '严禁使用模糊毛玻璃糊掉精细文字'],
    tokensCss: buildCustomTokensCss({
      isDark: true,
      bg: '#101012', panel: '#17171A', surface: '#1D1D21', surface2: '#202024',
      line: '#2B2B32', line2: '#232329', lineH: '#3C3C46', fill: '#25252B', hover: '#232329',
      ink: '#EEEDF1', ink2: '#B0AFBA', ink3: '#8A8994',
      brand: '#6B65D8', brandD: '#8D88EB', brand2: '#A39FF5', brandBg: 'rgba(107,101,216,.18)', brandLine: 'rgba(107,101,216,.42)', brandRing: 'rgba(107,101,216,.28)',
      shCard: 'inset 0 1px rgba(255,255,255,.04), 0 8px 24px rgba(0,0,0,.4)',
      shLg: 'inset 0 1px rgba(255,255,255,.06), 0 24px 80px rgba(0,0,0,.6)'
    }),
    componentsCssKey: 'dark-pro-indigo',
    coreTokens: [
      { label: 'Obsidian Base', variable: '--bg', hex: '#101012' },
      { label: 'Velvet Surface', variable: '--surface', hex: '#1D1D21' },
      { label: 'Linear Indigo', variable: '--brand', hex: '#6B65D8' },
      { label: 'Silk Text', variable: '--ink', hex: '#EEEDF1' }
    ],
    fonts: { sans: 'Inter', fallback: 'PingFang SC', mono: 'JetBrains Mono' },
    spacingSpec: { baseUnit: '4px', borderRadius: '6px', controlHeight: '30px', shadowStrategy: 'inset 0 1px rgba(255,255,255,.04) + 微紫阶深邃阴影' },
    personality: { tone: '锐利 · 丝绒 · 键盘优先', energy: '极速专注 · 毫厘必争', target: '研发协同 / Issue / 开发者桌面' },
    swatches: [
      { name: '暮夜紫蓝', variable: '--brand', hex: '#6B65D8', usage: '主交互强调', group: '品牌与主题' },
      { name: '深炭底层', variable: '--bg', hex: '#101012', usage: '主画布', group: '表面与线条' },
      { name: '丝绒面板', variable: '--panel', hex: '#17171A', usage: '侧栏与列表底', group: '表面与线条' },
      { name: '丝绸白字', variable: '--ink', hex: '#EEEDF1', usage: '主文案', group: '文字层级' },
      { name: '翡翠绿', variable: '--ok', hex: '#34D399', usage: '已完成环', group: '语义状态' }
    ],
    initPrompt: `请遵循 Linear 暗夜丝绒风格：#101012 微紫深炭底、#6B65D8 暮紫、顶部 1px 内高光，列表行极紧凑且配键盘快捷入口。`
  },
  {
    id: 'stripe-fintech',
    stagingSystemId: 'stripe',
    name: '金融精雕 · Stripe',
    folderName: '精雕素白-晴蓝',
    hasDedicatedFolder: false,
    badge: 'Stripe Fintech',
    isDark: false,
    tagline: 'Stripe 金融精雕体系：#F6F9FC 冰冷画布、#635BFF 标志靛紫、#0A2540 深海墨字、Checkout 拼合输入组与多维弥散投影。',
    previewPalette: {
      bg: '#F6F9FC',
      sideBg: '#FFFFFF',
      panelBg: '#FFFFFF',
      surface: '#FFFFFF',
      brand: '#635BFF',
      ink: '#0A2540',
      line: '#E6EBF1',
      radius: '8px'
    },
    nativeSignature: {
      tableLabel: 'Stripe Transactions · 右对齐等宽金额 + 实时退款状态胶囊',
      formLabel: 'Stripe Checkout Grouped Inputs · 拼合边框 + Luhn 实时校验',
      interactionNote: '高信任度金融视觉：深墨蓝 #0A2540 文字配冷蓝灰画布，表格金额严格 tabular-nums 右对齐，报表支持上一周期对比'
    },
    accentPresets: [
      { id: 'stripe-indigo', name: 'Stripe 靛紫 #635BFF', brand: '#635BFF', brandD: '#4B45C6', brand2: '#807BFF', brandBg: '#F0EFFF', brandLine: '#C5C2FF', brandRing: 'rgba(99,91,255,.18)' },
      { id: 'stripe-mint', name: '金融青 #00D4B6', brand: '#00A68C', brandD: '#00826D', brand2: '#00D4B6', brandBg: '#E6FAF6', brandLine: '#9FE6D8', brandRing: 'rgba(0,166,140,.18)' }
    ],
    suitableFor: ['支付结算后台、账单与发票系统、SaaS 营收分析面板与金融产品'],
    notSuitableFor: ['零阴影原始线框原型或粗野风界面'],
    forbidden: ['金额与汇率禁止使用非等宽字体', '表单错误反馈禁止遮挡相邻拼接输入框'],
    tokensCss: buildCustomTokensCss({
      bg: '#F6F9FC', panel: '#FFFFFF', surface: '#FFFFFF', surface2: '#F7FAFC',
      line: '#E6EBF1', line2: '#EFF3F7', lineH: '#CBD5E1', fill: '#EDF2F7', hover: '#F4F7FA',
      ink: '#0A2540', ink2: '#425466', ink3: '#6B7C93',
      brand: '#635BFF', brandD: '#4B45C6', brand2: '#807BFF', brandBg: '#F0EFFF', brandLine: '#C5C2FF', brandRing: 'rgba(99,91,255,.18)',
      shCard: '0 6px 12px -2px rgba(50,50,93,.08), 0 3px 7px -3px rgba(0,0,0,.06)',
      shLg: '0 15px 35px rgba(50,50,93,.12), 0 5px 15px rgba(0,0,0,.07)'
    }),
    componentsCssKey: 'crafted-studio',
    coreTokens: [
      { label: 'Stripe Indigo', variable: '--brand', hex: '#635BFF' },
      { label: 'Abyss Ink', variable: '--ink', hex: '#0A2540' },
      { label: 'Ice Canvas', variable: '--bg', hex: '#F6F9FC' },
      { label: 'Soft Border', variable: '--line', hex: '#E6EBF1' }
    ],
    fonts: { sans: 'Inter', fallback: 'PingFang SC', mono: 'JetBrains Mono' },
    spacingSpec: { baseUnit: '4px', borderRadius: '8px · 12px', controlHeight: '38px', shadowStrategy: '招牌两层 rgba(50,50,93) 蓝调弥散阴影' },
    personality: { tone: '精致 · 金融级 · 高信任', energy: '现代优雅 · 数据清晰', target: '支付收银 / 财务报表 / 开发者 API' },
    swatches: [
      { name: 'Stripe 靛紫', variable: '--brand', hex: '#635BFF', usage: 'CTA 按钮与聚焦描边', group: '品牌与主题' },
      { name: '深墨蓝主字', variable: '--ink', hex: '#0A2540', usage: '标题与金额主力字色', group: '文字层级' },
      { name: '金融冷灰底', variable: '--bg', hex: '#F6F9FC', usage: '全局冷调白底', group: '表面与线条' },
      { name: '石板灰次字', variable: '--ink-2', hex: '#425466', usage: '表单标签', group: '文字层级' },
      { name: '结算绿', variable: '--ok', hex: '#15803D', usage: '已结算状态', group: '语义状态' }
    ],
    initPrompt: `请遵循 Stripe 金融精雕规范：#635BFF 靛紫、#0A2540 深墨蓝文字、#F6F9FC 冷白画布、多维蓝调阴影及分组拼合字段校验。`
  },
  {
    id: 'notion-blocks',
    stagingSystemId: 'notion',
    name: '无框文档 · Notion',
    folderName: '极简黑白',
    hasDedicatedFolder: false,
    badge: 'Notion Blocks',
    isDark: false,
    tagline: 'Notion 块级无框极简风：温暖素纸白 #FFFFFF、暖炭墨 #37352F、去卡片阴影的文档流、Property 属性行与 Database 多视图切换。',
    previewPalette: {
      bg: '#FFFFFF',
      sideBg: '#F7F7F5',
      panelBg: '#FFFFFF',
      surface: '#FFFFFF',
      brand: '#2383E2',
      ink: '#37352F',
      line: '#E9E9E7',
      radius: '4px'
    },
    nativeSignature: {
      tableLabel: 'Notion Database · Table / Board / List 视图无缝切换 + 底部 + New',
      formLabel: 'Notion Property Rows · 无边框行内点击直接编辑属性',
      interactionNote: '彻底弱化重装饰边框与阴影：用极浅暖灰背景悬停交互、3–4px 微圆角、行内日期提醒开关与 Peek 侧滑浏览'
    },
    accentPresets: [
      { id: 'notion-blue', name: 'Notion 柔蓝 #2383E2', brand: '#2383E2', brandD: '#1A6AC2', brand2: '#529CCA', brandBg: '#EBF5FE', brandLine: '#B5D7F8', brandRing: 'rgba(35,131,226,.16)' },
      { id: 'notion-ink', name: '素墨炭黑 #37352F', brand: '#37352F', brandD: '#191917', brand2: '#6B6860', brandBg: '#F1F1EF', brandLine: '#DFDFDC', brandRing: 'rgba(55,53,47,.12)' }
    ],
    suitableFor: ['知识库、文档协作平台、轻量化多视图任务看板与个人生产力工具'],
    notSuitableFor: ['工业重型电网大屏或炫彩营销落地页'],
    forbidden: ['禁止到处套重阴影和大粗框卡片', '文档流区域维持充足单栏阅读留白'],
    tokensCss: buildCustomTokensCss({
      bg: '#FFFFFF', panel: '#FFFFFF', surface: '#FFFFFF', surface2: '#F7F7F5',
      line: '#E9E9E7', line2: '#F1F1EF', lineH: '#DFDFDC', fill: '#F1F1EF', hover: '#F1F1EF',
      ink: '#37352F', ink2: '#686660', ink3: '#9B9A97',
      brand: '#2383E2', brandD: '#1A6AC2', brand2: '#529CCA', brandBg: '#EBF5FE', brandLine: '#B5D7F8', brandRing: 'rgba(35,131,226,.16)',
      shCard: 'none',
      shLg: '0 4px 18px rgba(0,0,0,.10), 0 0 0 1px rgba(15,15,15,.05)'
    }),
    componentsCssKey: 'crafted-studio',
    coreTokens: [
      { label: 'Warm Ink', variable: '--ink', hex: '#37352F' },
      { label: 'Sidebar Linen', variable: '--surface-2', hex: '#F7F7F5' },
      { label: 'Notion Blue', variable: '--brand', hex: '#2383E2' },
      { label: 'Warm Border', variable: '--line', hex: '#E9E9E7' }
    ],
    fonts: { sans: 'PingFang SC', fallback: '-apple-system', mono: 'SF Mono' },
    spacingSpec: { baseUnit: '4px', borderRadius: '4px', controlHeight: '30px', shadowStrategy: '文档正文零阴影；浮层极轻扩散影' },
    personality: { tone: '温暖 · 素雅 · 文档原生', energy: '无压迫阅读 · 块级自由', target: '知识库 / 多视图表格 / 协作文档' },
    swatches: [
      { name: 'Notion 蓝', variable: '--brand', hex: '#2383E2', usage: '主按钮与链接高亮', group: '品牌与主题' },
      { name: '暖炭黑字', variable: '--ink', hex: '#37352F', usage: '全站文档级温柔深墨字', group: '文字层级' },
      { name: '亚麻侧栏灰', variable: '--surface-2', hex: '#F7F7F5', usage: '侧栏与表头', group: '表面与线条' },
      { name: '极浅暖边框', variable: '--line', hex: '#E9E9E7', usage: 'Database 细格子线', group: '表面与线条' }
    ],
    initPrompt: `请遵循 Notion 文档块极简规范：温暖素白底 #FFFFFF、#37352F 暖炭墨字、去重卡片边框与投影、Database 多视图与行内 Property 编辑。`
  },
  {
    id: 'neo-brutalism',
    stagingSystemId: 'neo-brutalism',
    name: '新粗野主义 · Neo-Brutalism',
    folderName: '极简黑白',
    hasDedicatedFolder: false,
    badge: 'Neo-Brutalism',
    isDark: false,
    tagline: '新粗野主义高反差视觉：2px 纯黑实线边框、明黄/粉/天蓝撞色块、4px 硬偏移实心阴影与按压位移吃掉投影的物理手感。',
    previewPalette: {
      bg: '#FFFDF5',
      sideBg: '#FFDC58',
      panelBg: '#FFFFFF',
      surface: '#FFFFFF',
      brand: '#FFDC58',
      ink: '#000000',
      line: '#000000',
      radius: '0px'
    },
    nativeSignature: {
      tableLabel: 'Neo-Brutal Table · 2px 黑线网格 + 高反差明黄选中行',
      formLabel: 'Neo-Brutal Form · 纯黑粗描边输入框 + 硬阴影按压提交钮',
      interactionNote: '绝对零模糊投影（全是实心硬边阴影），按钮按下去真实向右下角位移 4px 贴紧阴影'
    },
    accentPresets: [
      { id: 'brutal-yellow', name: '明黄撞色 #FFDC58', brand: '#FFDC58', brandD: '#000000', brand2: '#FF90E8', brandBg: '#FFF3B0', brandLine: '#000000', brandRing: 'rgba(0,0,0,.22)', btnBg: '#FFDC58', btnBgH: '#F5CE3E', btnLine: '#000000', btnSh: '#000000' },
      { id: 'brutal-pink', name: '芭比粉 #FF90E8', brand: '#FF90E8', brandD: '#000000', brand2: '#A6D8FF', brandBg: '#FFE3FA', brandLine: '#000000', brandRing: 'rgba(0,0,0,.22)', btnBg: '#FF90E8', btnBgH: '#F774DB', btnLine: '#000000', btnSh: '#000000' },
      { id: 'brutal-sky', name: '波普蓝 #A6D8FF', brand: '#A6D8FF', brandD: '#000000', brand2: '#FFDC58', brandBg: '#DFF0FF', brandLine: '#000000', brandRing: 'rgba(0,0,0,.22)', btnBg: '#A6D8FF', btnBgH: '#85C7FA', btnLine: '#000000', btnSh: '#000000' }
    ],
    suitableFor: ['创意工具、独立开发者产品、黑客松项目、营销落地页与潮流电商'],
    notSuitableFor: ['医疗/银行等保守高密度 ERP 审批台'],
    forbidden: ['禁止使用柔焦模糊阴影（box-shadow blur 必须为 0px）', '禁止半透明淡灰描边，统一实心黑边'],
    tokensCss: buildCustomTokensCss({
      bg: '#FFFDF5', panel: '#FFFFFF', surface: '#FFFFFF', surface2: '#FFF8D6',
      line: '#000000', line2: '#000000', lineH: '#000000', fill: '#FEF3C7', hover: '#FFF3B0',
      ink: '#000000', ink2: '#1F1F1F', ink3: '#4A4A4A',
      brand: '#111111', brandD: '#000000', brand2: '#FFDC58', brandBg: '#FFDC58', brandLine: '#000000', brandRing: 'rgba(0,0,0,.22)',
      shCard: '4px 4px 0 #000000',
      shLg: '6px 6px 0 #000000',
      sans: '"Space Grotesk","PingFang SC","Arial Black",sans-serif'
    }),
    componentsCssKey: 'crafted-studio',
    coreTokens: [
      { label: 'Acid Yellow', variable: '--brand-2', hex: '#FFDC58' },
      { label: 'Cream Paper', variable: '--bg', hex: '#FFFDF5' },
      { label: 'Solid Black', variable: '--line', hex: '#000000' },
      { label: 'Hard Shadow', variable: '--sh-card', hex: '4px 4px 0 #000' }
    ],
    fonts: { sans: 'Space Grotesk', fallback: 'Arial Black', mono: 'JetBrains Mono' },
    spacingSpec: { baseUnit: '4px', borderRadius: '0px · 4px', controlHeight: '38px', shadowStrategy: '零模糊硬偏移实心黑影 4px 4px 0 #000' },
    personality: { tone: '大胆 · 反叛 · 街头波普', energy: '强烈撞色 · 物理按压感', target: '创意应用 / AI 玩具 / 个人作品集' },
    swatches: [
      { name: '波普明黄', variable: '--brand-bg', hex: '#FFDC58', usage: '主卡撞色与高亮填充', group: '品牌与主题' },
      { name: '纯黑实边', variable: '--line', hex: '#000000', usage: '所有边框与硬阴影色', group: '表面与线条' },
      { name: '奶油纸底', variable: '--bg', hex: '#FFFDF5', usage: '暖白底色', group: '表面与线条' },
      { name: '纯黑粗字', variable: '--ink', hex: '#000000', usage: '高反差正文', group: '文字层级' }
    ],
    initPrompt: `请严格采用 Neo-Brutalism 新粗野主义规范：2px 纯黑实线边框、#FFFDF5 奶油纸底 + #FFDC58/#FF90E8 撞色块、零模糊硬偏移黑影（4px 4px 0 #000）及按压位移。`
  },
  {
    id: 'light-float-teal',
    name: '浅色悬浮 · B端标准',
    folderName: '浅色悬浮-青绿',
    badge: 'B端母版（4 配色）',
    isDark: false,
    tagline:
      '真实 B 端项目沉淀母版：20px 圆角悬浮面板 + 白色投影侧栏、TableRowActions 规范操作列与“如果/则”渐进展开表单（内含青绿/科技蓝/活力橙/深海蓝 4 套主色预设）。',
    previewPalette: {
      bg: '#EDF1F5',
      sideBg: '#EDF1F5',
      panelBg: '#F7F9FB',
      surface: '#FFFFFF',
      brand: '#0E9F8E',
      ink: '#101C28',
      line: '#E3E8EE',
      radius: '14px'
    },
    nativeSignature: {
      tableLabel: 'TableRowActions · 1 主 + 1 次 + ··· 溢出菜单 + 整行详情',
      formLabel: '如果 / 则渐进表单 · 条件开关联动 + 互斥折叠面板',
      interactionNote: '同一套成熟 B 端结构支持右上角一键切换「青绿 / 科技蓝 / 活力橙 / 深海蓝」主题色'
    },
    accentPresets: [
      {
        id: 'teal',
        name: '青绿（运维监控母版）',
        brand: '#0E9F8E',
        brandD: '#0A7A6D',
        brand2: '#22D3B6',
        brandBg: '#E6F6F3',
        brandLine: '#BCE4DD',
        brandRing: 'rgba(14,159,142,.15)',
        btnBg: 'linear-gradient(180deg,#17AE9C,#0C8E7F)',
        btnBgH: 'linear-gradient(180deg,#14A594,#0A8173)',
        btnLine: '#0B8577',
        btnSh: 'rgba(10,120,105,.35)'
      },
      {
        id: 'tech-blue',
        name: '科技蓝（SaaS / CRM）',
        brand: '#2B63F0',
        brandD: '#1D4ED8',
        brand2: '#4F8BFF',
        brandBg: '#EBF1FF',
        brandLine: '#C3D5FD',
        brandRing: 'rgba(43,99,240,.16)',
        btnBg: 'linear-gradient(180deg,#3B73F7,#2457E0)',
        btnBgH: 'linear-gradient(180deg,#336AF0,#1F4FD3)',
        btnLine: '#2152D6',
        btnSh: 'rgba(33,82,214,.35)'
      },
      {
        id: 'warm-orange',
        name: '活力橙（电商 / 运营）',
        brand: '#F2600C',
        brandD: '#C94A04',
        brand2: '#FF843D',
        brandBg: '#FFF0E6',
        brandLine: '#FFD1B5',
        brandRing: 'rgba(242,96,12,.16)',
        btnBg: 'linear-gradient(180deg,#FF711F,#E05306)',
        btnBgH: 'linear-gradient(180deg,#F2600C,#C94A04)',
        btnLine: '#C94A04',
        btnSh: 'rgba(224,83,6,.32)'
      },
      {
        id: 'navy-blue',
        name: '深海蓝（政企 / ERP）',
        brand: '#1F5FBF',
        brandD: '#174A99',
        brand2: '#3B7DE0',
        brandBg: '#E8F0FB',
        brandLine: '#BBD1F4',
        brandRing: 'rgba(31,95,191,.16)',
        btnBg: '#1F5FBF',
        btnBgH: '#174A99',
        btnLine: '#174A99',
        btnSh: 'rgba(31,95,191,.28)'
      }
    ],
    suitableFor: [
      '运维、监控、日志、数据分析、企业 SaaS、CRM 与管理后台类 B 端产品',
      '信息密度中高，需要长时间使用与阅读的工作台（可按品牌切换 4 种主题色）'
    ],
    notSuitableFor: ['要求全界面暗黑驻留的夜间大屏台（用「深色专业」）'],
    forbidden: [
      '不要在表格操作列放“详情/查看”按钮，详情一律由主名称与整行点击触发',
      '不要加粗边框或使用高饱和大色块，保持浅色悬浮 + 柔和投影层次'
    ],
    tokensCss: tealTokensRaw,
    componentsCssKey: 'light-float-teal',
    coreTokens: [
      { label: 'Primary', variable: '--brand', hex: '#0E9F8E' },
      { label: 'Primary Deep', variable: '--brand-d', hex: '#0A7A6D' },
      { label: 'Brand Surface', variable: '--brand-bg', hex: '#E6F6F3' },
      { label: 'Canvas', variable: '--bg', hex: '#EDF1F5' },
      { label: 'Panel', variable: '--panel', hex: '#F7F9FB' },
      { label: 'Text Primary', variable: '--ink', hex: '#101C28' }
    ],
    fonts: { sans: 'PingFang SC', fallback: 'HarmonyOS Sans SC', mono: 'JetBrains Mono' },
    spacingSpec: {
      baseUnit: '4px',
      borderRadius: '9px · 14px · 20px',
      controlHeight: '34px / sm 28px',
      shadowStrategy: '白色悬浮 + 柔和多层阴影'
    },
    personality: {
      tone: '轻盈 · 克制 · 专业',
      energy: '中高密度 · 久看不累',
      target: '运维 / 监控 / SaaS / B端后台'
    },
    swatches: [
      { name: '主品牌色', variable: '--brand', hex: '#0E9F8E', usage: '主操作按钮、激活指示、聚焦光圈', group: '品牌与主题' },
      { name: '主色深态', variable: '--brand-d', hex: '#0A7A6D', usage: '选中文字、悬停加深态', group: '品牌与主题' },
      { name: '主色浅底', variable: '--brand-bg', hex: '#E6F6F3', usage: '选中行、芯片激活底', group: '品牌与主题' },
      { name: '主色描边', variable: '--brand-line', hex: '#BCE4DD', usage: '激活态边框、AI 区块边线', group: '品牌与主题' },
      { name: '底层画布', variable: '--bg', hex: '#EDF1F5', usage: '底层画布与侧栏底色', group: '表面与线条' },
      { name: '主面板底', variable: '--panel', hex: '#F7F9FB', usage: '右侧 20px 圆角主面板底色', group: '表面与线条' },
      { name: '悬浮卡片白', variable: '--surface', hex: '#FFFFFF', usage: '卡片、表格、弹窗、抽屉', group: '表面与线条' },
      { name: '主分割线', variable: '--line', hex: '#E3E8EE', usage: '卡片边框、控件边框', group: '表面与线条' },
      { name: '一级主文字', variable: '--ink', hex: '#101C28', usage: '标题、正文主内容', group: '文字层级' },
      { name: '二级辅助文字', variable: '--ink-2', hex: '#4A5A6B', usage: '导航、次要描述', group: '文字层级' },
      { name: '三级弱灰文字', variable: '--ink-3', hex: '#8896A5', usage: '表头、时间、单位', group: '文字层级' },
      { name: '严重 / FATAL', variable: '--fatal', hex: '#7C2D92', usage: '严重故障级别', group: '语义状态' },
      { name: '错误 / 告警', variable: '--error', hex: '#D92D20', usage: '错误告警、危险操作', group: '语义状态' },
      { name: '警告 / WARN', variable: '--warn', hex: '#E09400', usage: '阈值警告', group: '语义状态' },
      { name: '信息 / INFO', variable: '--info', hex: '#2563EB', usage: '常规信息提示', group: '语义状态' },
      { name: '正常 / 成功', variable: '--ok', hex: '#12945A', usage: '正常、在线、成功态', group: '语义状态' }
    ],
    initPrompt: `请严格采用「浅色悬浮 · B端标准」设计语言构建界面：
1. 外壳结构：左侧 252px 浅色悬浮侧栏（当前导航为白色 10px 圆角小卡片 + 微阴影）+ 右侧 20px 圆角悬浮主面板（--panel #F7F9FB）。
2. 核心交互组件：表格使用 TableRowActions（1 主 + 1 次 + ···，禁用“详情/查看”按钮）；长表单按“如果 / 则”拆组并默认折叠高级配置。
3. 控件规格：卡片 14px 圆角白底 + 1px 细边；按钮/输入框高 34px 圆角 9px；全局启用 tabular-nums，主色引用 var(--brand)。`
  },
  {
    id: 'dark-pro-indigo',
    name: '深色专业 · 暗夜控制台',
    folderName: '深色专业-靛紫',
    badge: 'Dark Mode',
    isDark: true,
    tagline:
      '深底亮度台阶分层（#0A0D14 < #10141D < #161B26）：左侧告警级别色带实时事件流、等宽命令输入框与半透明状态标签。',
    previewPalette: {
      bg: '#0A0D14',
      sideBg: '#0A0D14',
      panelBg: '#10141D',
      surface: '#161B26',
      brand: '#7C7FFF',
      ink: '#E7EAF0',
      line: '#252C3A',
      radius: '10px'
    },
    nativeSignature: {
      tableLabel: 'SOC Event Stream · 3px 级别左色带 + 脉冲灯 + 等宽耗时',
      formLabel: 'Dark Terminal Form · 深色凹陷输入区 + 高亮提亮光环',
      interactionNote: '严禁纯黑 #000 底或纯白大块；靠 3 级灰蓝明度台阶与 1px 暗描边拉出深邃层次'
    },
    accentPresets: [
      {
        id: 'indigo',
        name: '靛紫（原版）',
        brand: '#7C7FFF',
        brandD: '#A9ABFF',
        brand2: '#9E9FFF',
        brandBg: 'rgba(124,127,255,.14)',
        brandLine: 'rgba(124,127,255,.32)',
        brandRing: 'rgba(124,127,255,.24)'
      },
      {
        id: 'cyber-cyan',
        name: '极客青',
        brand: '#06B6D4',
        brandD: '#67E8F9',
        brand2: '#22D3EE',
        brandBg: 'rgba(6,182,212,.14)',
        brandLine: 'rgba(6,182,212,.32)',
        brandRing: 'rgba(6,182,212,.24)',
        btnBg: 'linear-gradient(180deg,#0891B2,#0E7490)',
        btnBgH: 'linear-gradient(180deg,#06B6D4,#0891B2)',
        btnLine: '#0E7490',
        btnSh: 'rgba(6,182,212,.28)'
      },
      {
        id: 'matrix-green',
        name: '终端绿',
        brand: '#10B981',
        brandD: '#6EE7B7',
        brand2: '#34D399',
        brandBg: 'rgba(16,185,129,.14)',
        brandLine: 'rgba(16,185,129,.32)',
        brandRing: 'rgba(16,185,129,.24)',
        btnBg: 'linear-gradient(180deg,#10B981,#059669)',
        btnBgH: 'linear-gradient(180deg,#34D399,#10B981)',
        btnLine: '#059669',
        btnSh: 'rgba(16,185,129,.28)'
      }
    ],
    suitableFor: [
      '开发者工具、数据平台、监控告警值班台、安全运营中心（SOC）',
      '需要在夜间或会议室大屏常驻展示的控制台'
    ],
    notSuitableFor: ['长段文字录入为主的表单系统', '需要打印或放进浅色 Word/PPT 的常规文档截图'],
    forbidden: [
      '严禁在深色中出现纯白大色块（底色一律用 var(--surface) / var(--fill)）',
      '不要用纯黑 #000 做底色（会与阴影糊在一起失去层次）',
      '不要把浅色字变量写死，状态字一律用 --error-ink / --warn-ink 等提亮变量'
    ],
    tokensCss: darkIndigoTokensRaw,
    componentsCssKey: 'dark-pro-indigo',
    coreTokens: [
      { label: 'Primary Indigo', variable: '--brand', hex: '#7C7FFF' },
      { label: 'Brand Text', variable: '--brand-d', hex: '#A9ABFF' },
      { label: 'Canvas Base', variable: '--bg', hex: '#0A0D14' },
      { label: 'Panel Layer', variable: '--panel', hex: '#10141D' },
      { label: 'Surface Card', variable: '--surface', hex: '#161B26' },
      { label: 'Text Primary', variable: '--ink', hex: '#E7EAF0' }
    ],
    fonts: { sans: 'PingFang SC', fallback: 'HarmonyOS Sans SC', mono: 'JetBrains Mono' },
    spacingSpec: {
      baseUnit: '4px',
      borderRadius: '9px · 14px · 20px',
      controlHeight: '34px / sm 28px',
      shadowStrategy: '亮度台阶分层 + 1px 暗灰描边'
    },
    personality: {
      tone: '深邃 · 专注 · 极客',
      energy: '暗夜护眼 · 光感层次',
      target: '开发者工具 / SOC / 监控大屏'
    },
    swatches: [
      { name: '靛紫主色', variable: '--brand', hex: '#7C7FFF', usage: '主按钮、聚焦光圈、激活态', group: '品牌与主题' },
      { name: '提亮主色字', variable: '--brand-d', hex: '#A9ABFF', usage: '深底浅底上的高亮文字', group: '品牌与主题' },
      { name: '主色半透底', variable: '--brand-bg', hex: 'rgba(124,127,255,.14)', usage: '选中行与胶囊底', group: '品牌与主题' },
      { name: '最底层画布', variable: '--bg', hex: '#0A0D14', usage: '1级底层暗夜蓝黑', group: '表面与线条' },
      { name: '面板中层', variable: '--panel', hex: '#10141D', usage: '2级工作区主面板', group: '表面与线条' },
      { name: '悬浮卡片表层', variable: '--surface', hex: '#161B26', usage: '3级卡片与浮层表层', group: '表面与线条' },
      { name: '暗色分割线', variable: '--line', hex: '#252C3A', usage: '面板与浮层 1px 边界', group: '表面与线条' },
      { name: '浅灰主文字', variable: '--ink', hex: '#E7EAF0', usage: '核心文字（不刺眼纯白）', group: '文字层级' },
      { name: '次级文字', variable: '--ink-2', hex: '#A9B1C1', usage: '辅助说明', group: '文字层级' },
      { name: '弱化文字', variable: '--ink-3', hex: '#747E92', usage: '表头与时间戳', group: '文字层级' },
      { name: '严重 / FATAL', variable: '--fatal', hex: '#C084FC', usage: '严重告警（配深字 #1A0B24）', group: '语义状态' },
      { name: '错误红', variable: '--error', hex: '#F87171', usage: '提亮错误红', group: '语义状态' },
      { name: '警告黄', variable: '--warn', hex: '#FBBF24', usage: '提亮琥珀黄', group: '语义状态' },
      { name: '信息蓝', variable: '--info', hex: '#60A5FA', usage: '提亮信息蓝', group: '语义状态' },
      { name: '正常绿', variable: '--ok', hex: '#34D399', usage: '提亮翡翠绿', group: '语义状态' }
    ],
    initPrompt: `请严格采用「深色专业 · 暗夜控制台」设计语言构建界面：
1. 亮度台阶分层：严格遵循 --bg #0A0D14 < --panel #10141D < --surface #161B26 逐级提亮，靠 1px 描边（--line #252C3A）与亮度区分层级，严禁出现纯白色块或纯黑 #000 底色。
2. 实时监控列表：采用左侧 3px 级别色带、等宽时间戳与半透明状态标签，事件流自带轻微梯度高亮。
3. 代码与浮层：代码块用更深的 #0B0E15 + 1px 描边；浮层必须带 1px --line 描边。`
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
        id: 'charcoal',
        name: '纯灰阶（推荐）',
        brand: '#333333',
        brandD: '#111111',
        brand2: '#666666',
        brandBg: '#EBEBEB',
        brandLine: '#BDBDBD',
        brandRing: 'rgba(51,51,51,.14)'
      },
      {
        id: 'blueprint-blue',
        name: '蓝图线框蓝',
        brand: '#2F6FEB',
        brandD: '#1F4EB8',
        brand2: '#5C92F5',
        brandBg: '#EBF2FF',
        brandLine: '#B3CBFA',
        brandRing: 'rgba(47,111,235,.15)',
        btnBg: '#2F6FEB',
        btnBgH: '#1F4EB8',
        btnLine: '#1F4EB8',
        btnSh: 'none'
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
  'light-float-blue': { styleId: 'light-float-teal', accentId: 'tech-blue' },
  'warm-orange': { styleId: 'light-float-teal', accentId: 'warm-orange' },
  'classic-navy': { styleId: 'light-float-teal', accentId: 'navy-blue' }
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
