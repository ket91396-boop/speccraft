import type { StyleTheme } from '../data/styles'

export type StyleComponentsCssKey =
  | 'crafted-studio'
  | 'minimal-bw'
  | 'wireframe-gray'

const CSS_LOADERS: Record<StyleComponentsCssKey, () => Promise<{ default: string }>> = {
  'crafted-studio': () =>
    import('../../../UI设计规范/styles/精雕素白-晴蓝/components.css?raw'),
  'minimal-bw': () =>
    import('../../../UI设计规范/styles/极简黑白/components.css?raw'),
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
