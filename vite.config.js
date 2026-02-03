import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  // GitHub Pages 需要子路径，Docker/本地使用根路径
  const isGitHubPages = process.env.GITHUB_PAGES === 'true'

  return {
    plugins: [react()],
    // GitHub Pages 使用子路径，其他环境使用根路径
    base: isGitHubPages ? '/demo-snap-dom/' : '/',
    build: {
      outDir: 'dist',
      assetsDir: 'assets',
      // 生成 sourcemap 便于调试
      sourcemap: true,
    },
  }
})
