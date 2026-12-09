import { getAccentPreset, getStyleById, resolveLegacyStyle } from '../data/styles'
import { getCachedStyleComponentsCss, loadStyleComponentsCss } from './styleCssLoader'

const THEME_STYLE_ELEMENT_ID = 'speccraft-active-theme'
const STORAGE_KEY = 'speccraft_active_style_v1'
const ACCENT_STORAGE_KEY = 'speccraft_active_accent_v1'
let applySeq = 0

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
  styleEl.textContent = `${theme.tokensCss}\n${cachedComponentsCss ?? ''}\n${accentOverride}`

  if (cachedComponentsCss === undefined) {
    void loadStyleComponentsCss(theme.componentsCssKey)
      .then((componentsCss) => {
        if (seq !== applySeq || !styleEl) return
        styleEl.textContent = `${theme.tokensCss}\n${componentsCss}\n${accentOverride}`
      })
      .catch(() => {
        // 保留已生效的 tokens 与 site.css 基础样式
      })
  }
}
