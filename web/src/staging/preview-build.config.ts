import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
export default defineConfig({
  root: '/Users/kt/Desktop/UIWEB/web',
  plugins: [react()],
  build: {
    outDir: '/Users/kt/Desktop/UIWEB/web/src/staging/_scripts/preview-build',
    emptyOutDir: false,
    rollupOptions: { input: '/Users/kt/Desktop/UIWEB/web/src/staging/preview.html' },
  },
});
