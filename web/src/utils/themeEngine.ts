import { getAccentPreset, getStyleById, resolveLegacyStyle } from '../data/styles'
import { getCachedStyleComponentsCss, loadStyleComponentsCss } from './styleCssLoader'

const THEME_STYLE_ELEMENT_ID = 'speccraft-active-theme'
const STORAGE_KEY = 'speccraft_active_style_v1'
const ACCENT_STORAGE_KEY = 'speccraft_active_accent_v1'
let applySeq = 0

/**
 * 为母版「浅色悬浮-青绿」补充与其他衍生风格对称的扩展变量，
 * 使官网与全部业务组件在多套风格间无缝切换；原始 tokens.css 展示与下载不受影响。
 */
const TEAL_EXTRA_VARS = `
:root {
  --surface-2: #FAFBFC;
  --line-h: #C9D2DB;
  --line-soft: rgba(16, 28, 40, .07);
  --fill: #EEF1F5;
  --hover: #F5F8FA;
  --tint: rgba(16, 28, 40, .05);
  --tint-2: rgba(16, 28, 40, .08);
  --glass: rgba(255, 255, 255, .86);
  --glass-2: rgba(255, 255, 255, .66);
  --scrim: rgba(14, 26, 38, .30);
  --tip-bg: #101C28;
  --ink-4: #9AA6B3;
  --brand-2: #22D3B6;
  --brand-ring: rgba(14, 159, 142, .15);
  --brand-sel: #BFE8E1;
  --brand-on-dark: #7FE3C5;
  --btn-primary-bg: linear-gradient(180deg, #17AE9C, #0C8E7F);
  --btn-primary-bg-h: linear-gradient(180deg, #14A594, #0A8173);
  --btn-primary-line: #0B8577;
  --btn-primary-sh: rgba(10, 120, 105, .35);
  --bg-glow-1: #D6F0EC;
  --bg-glow-2: #E0E6F8;
  --ai-line: #CDE9E4;
  --ai-a: #F2FBF9;
  --ai-b: #F6F8FF;
  --error-ink: #8C1D14;
  --error-line: #F2C6C1;
  --warn-ink: #A66B00;
  --warn-line: #F2D58A;
  --ok-line: #A9DEC4;
  --bs-bg: #07131D;
  --bs-glow-1: #0B3B4F;
  --bs-glow-2: #1B2A5C;
  --bs-title-1: #7FF0DD;
  --bs-title-2: #8EB8FF;
  --bs-line: rgba(127, 240, 221, .18);
  --bs-orb: #2EC4AA55;
  --bs-glow-text: rgba(46, 196, 170, .5);
  --bs-h3: #BFE7DF;
}
`

export function getInitialStyleId(): string {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    if (saved) {
      return getStyleById(saved).id
    }
  } catch {
    // ignore storage access issues
  }
  return 'crafted-studio-blue'
}

export function getInitialAccentId(styleId: string): string {
  const theme = getStyleById(styleId)
  try {
    const rawStyle = window.localStorage.getItem(STORAGE_KEY)
    if (rawStyle) {
      const legacy = resolveLegacyStyle(rawStyle)
      if (legacy.accentId && legacy.styleId === theme.id) {
        return getAccentPreset(theme, legacy.accentId).id
      }
    }
    const savedAccent = window.localStorage.getItem(ACCENT_STORAGE_KEY)
    if (savedAccent) {
      return getAccentPreset(theme, savedAccent).id
    }
  } catch {
    // ignore storage access issues
  }
  return theme.accentPresets[0].id
}

export function applyThemeStyle(styleId: string, accentId?: string): void {
  const theme = getStyleById(styleId)
  const accent = getAccentPreset(theme, accentId)

  try {
    window.localStorage.setItem(STORAGE_KEY, theme.id)
    window.localStorage.setItem(ACCENT_STORAGE_KEY, accent.id)
  } catch {
    // ignore storage access issues
  }

  document.documentElement.dataset.style = theme.id
  document.documentElement.dataset.accent = accent.id
  document.documentElement.dataset.mode = theme.isDark ? 'dark' : 'light'

  let styleEl = document.getElementById(THEME_STYLE_ELEMENT_ID) as HTMLStyleElement | null
  if (!styleEl) {
    styleEl = document.createElement('style')
    styleEl.id = THEME_STYLE_ELEMENT_ID
    // 插入到 <head> 最前，保证官网 site.css 规则优先生效，同时各风格组件覆盖完全保留
    document.head.prepend(styleEl)
  }

  const extraVars = theme.id === 'light-float-teal' ? TEAL_EXTRA_VARS : ''
  const isDefaultAccent = accent.id === theme.accentPresets[0].id
  const accentOverride = isDefaultAccent
    ? ''
    : `
:root {
  --brand: ${accent.brand};
  --brand-d: ${accent.brandD};
  --brand-2: ${accent.brand2};
  --brand-bg: ${accent.brandBg};
  --brand-line: ${accent.brandLine};
  --brand-ring: ${accent.brandRing};
  --btn-primary-bg: ${accent.btnBg ?? accent.brand};
  --btn-primary-bg-h: ${accent.btnBgH ?? accent.brandD};
  --btn-primary-line: ${accent.btnLine ?? accent.brand};
  --btn-primary-sh: ${accent.btnSh ?? accent.brandRing};
}
`

  const cachedComponentsCss = getCachedStyleComponentsCss(theme.componentsCssKey)
  const seq = ++applySeq

  // 先同步注入 tokens + accent 变量（零阻塞首屏色彩渲染），再按需异步注入对应风格的 components.css
  styleEl.textContent = `${theme.tokensCss}\n${extraVars}\n${cachedComponentsCss ?? ''}\n${accentOverride}`

  if (cachedComponentsCss === undefined) {
    void loadStyleComponentsCss(theme.componentsCssKey)
      .then((componentsCss) => {
        if (seq !== applySeq || !styleEl) return
        styleEl.textContent = `${theme.tokensCss}\n${extraVars}\n${componentsCss}\n${accentOverride}`
      })
      .catch(() => {
        // 保留已生效的 tokens 与 site.css 基础样式
      })
  }
}
