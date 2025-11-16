// --- 这是 vite.config.ts 的全部内容 (V1.3 净化版) ---
// (此版本移除了所有 __dirname)

import { defineConfig } from 'vite'
import path from 'node:path' // 保留 path 模块，以防万一
import electron from 'vite-plugin-electron/simple'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    electron({
      main: {
        entry: 'electron/main.ts',
      },
      preload: {
        // 【关键修复】: 移除了 path.join(__dirname, ...)
        // 插件会自动从根目录解析
        input: 'electron/preload.ts',
      },
      renderer: process.env.NODE_ENV === 'test'
        ? undefined
        : {},
    }),
  ],
  // 生产环境构建优化
  build: {
    // 启用压缩 (使用 esbuild，更快且无需额外依赖)
    minify: 'esbuild',
    // 减小 chunk 大小警告阈值
    chunkSizeWarningLimit: 1000,
    // 启用 rollup 优化
    rollupOptions: {
      output: {
        manualChunks: {
          // 将大型依赖分离到单独的 chunk
          'react-vendor': ['react', 'react-dom'],
          'arco-vendor': ['@arco-design/web-react'],
        },
      },
    },
  },
  // esbuild 优化选项
  esbuild: {
    drop: ['console', 'debugger'], // 生产环境移除 console 和 debugger
  },
})