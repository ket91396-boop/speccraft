import path from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const webRoot = __dirname
const uiSpecDir = path.resolve(webRoot, '../UI设计规范')

export default defineConfig({
  base: './',
  plugins: [react()],
  publicDir: 'public',
  server: {
    fs: {
      // 仅允许开发服务器访问 web 目录与必要的 UI设计规范 目录，不放开整个上级目录
      strict: true,
      allow: [webRoot, uiSpecDir, path.resolve(webRoot, '../packages/cli/src')]
    },
    port: 5173
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('/react/') || id.includes('/react-dom/') || id.includes('/scheduler/')) {
              return 'vendor-react'
            }
            if (id.includes('lucide-react')) {
              return 'vendor-icons'
            }
            return 'vendor-misc'
          }
          if (id.includes('/UI设计规范/styles/') && id.includes('tokens.css?raw')) {
            return 'style-tokens-raw'
          }
          if (id.includes('/src/data/rules.ts')) {
            return 'data-rules'
          }
          if (id.includes('/src/data/componentsCatalog.ts')) {
            return 'data-catalog'
          }
          if (id.includes('/src/data/styles.ts')) {
            return 'data-styles'
          }
          if (id.includes('/src/components/ComponentPreviewCard.tsx')) {
            return 'preview-cards'
          }
          return undefined
        }
      }
    }
  }
})
