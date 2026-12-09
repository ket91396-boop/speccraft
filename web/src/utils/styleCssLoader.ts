import type { StyleTheme } from '../data/styles'

export type StyleComponentsCssKey =
  | 'crafted-studio'
  | 'material-morandi'
  | 'carbon-sharp'
  | 'frosted-apple'
  | 'polaris-merchant'
  | 'minimal-bw'
  | 'light-float-teal'
  | 'dark-pro-indigo'
  | 'wireframe-gray'

const CSS_LOADERS: Record<StyleComponentsCssKey, () => Promise<{ default: string }>> = {
  'crafted-studio': () =>
    import('../../../UI设计规范/styles/精雕素白-晴蓝/components.css?raw'),
  'material-morandi': () =>
    import('../../../UI设计规范/styles/色阶柔和-莫兰迪/components.css?raw'),
  'carbon-sharp': () =>
    import('../../../UI设计规范/styles/瑞士直角-工业蓝/components.css?raw'),
  'frosted-apple': () =>
    import('../../../UI设计规范/styles/通透磨砂-极光蓝/components.css?raw'),
  'polaris-merchant': () =>
    import('../../../UI设计规范/styles/商家务实-墨绿/components.css?raw'),
  'minimal-bw': () =>
    import('../../../UI设计规范/styles/极简黑白/components.css?raw'),
  'light-float-teal': () =>
    import('../../../UI设计规范/styles/浅色悬浮-青绿/components.css?raw'),
  'dark-pro-indigo': () =>
    import('../../../UI设计规范/styles/深色专业-靛紫/components.css?raw'),
  'wireframe-gray': () =>
    import('../../../UI设计规范/styles/低保真线框-灰阶/components.css?raw')
}

const cssCache = new Map<StyleComponentsCssKey, string>()
const inflight = new Map<StyleComponentsCssKey, Promise<string>>()

export function getComponentsCssKeyForStyle(style: Pick<StyleTheme, 'componentsCssKey'>): StyleComponentsCssKey {
  return style.componentsCssKey
}

export function getCachedStyleComponentsCss(key: StyleComponentsCssKey): string | undefined {
  return cssCache.get(key)
}

export async function loadStyleComponentsCss(key: StyleComponentsCssKey): Promise<string> {
  const cached = cssCache.get(key)
  if (cached !== undefined) return cached
  const pending = inflight.get(key)
  if (pending) return pending

  const promise = CSS_LOADERS[key]()
    .then((mod) => {
      cssCache.set(key, mod.default)
      inflight.delete(key)
      return mod.default
    })
    .catch((err) => {
      inflight.delete(key)
      throw err
    })

  inflight.set(key, promise)
  return promise
}
