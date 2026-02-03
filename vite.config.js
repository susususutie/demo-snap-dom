import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // GitHub Pages 部署配置
  base: '/demo-snap-dom/',
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    // 生成 sourcemap 便于调试
    sourcemap: true,
  },
})
