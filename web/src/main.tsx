import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { applyThemeStyle, getInitialStyleId } from './utils/themeEngine'
import './styles/site.css'
import './styles/unified-components.css'
import App from './App'

// 首帧同步注入激活风格的 tokens.css + components.css，保证无闪烁直出
applyThemeStyle(getInitialStyleId())

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
)
