import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '^/activity/leetcode/IndSumit06$': {
        target: 'https://leetcode-stats.tashif.codes',
        changeOrigin: true,
        rewrite: () => '/IndSumit06',
      },
    },
  },
})
