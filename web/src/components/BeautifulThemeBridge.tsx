import { createContext, useContext, type ReactNode } from 'react'
import '../staging/systems/beautifului/tokens.css'
import '../styles/beautiful-bridge.css'
import { BeautifulThemeProvider } from '../staging/systems/beautifului/components/runtime'

export interface UnifiedThemeValue {
  styleId: string
  isDark: boolean
}

export const UnifiedThemeContext = createContext<UnifiedThemeValue | null>(null)

export function useUnifiedTheme(): UnifiedThemeValue | null {
  return useContext(UnifiedThemeContext)
}

interface BeautifulThemeBridgeProps {
  styleId?: string
  isDark?: boolean
  className?: string
  children: ReactNode
}

/**
 * 全站共用的 Beautiful UI 原生组件主题桥接器：
 * 确保 Beautiful UI Primitives 及其 Portal 浮层在全站 15 套风格、深浅色与双风格并排对比下保持原版质感与语义联动。
 */
export function BeautifulThemeBridge({
  styleId,
  isDark,
  className = '',
  children
}: BeautifulThemeBridgeProps) {
  const unified = useUnifiedTheme()
  const resolvedStyleId = styleId ?? unified?.styleId
  const resolvedDark = isDark ?? unified?.isDark ?? false

  return (
    <BeautifulThemeProvider dark={resolvedDark}>
      <div
        className={`stg-bu bu-theme-bridge ${className}`.trim()}
        data-stg-system="beautifului"
        data-theme={resolvedDark ? 'dark' : 'light'}
        data-bridge-style={resolvedStyleId}
      >
        {children}
      </div>
    </BeautifulThemeProvider>
  )
}
