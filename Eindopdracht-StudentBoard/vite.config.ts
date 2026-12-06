import { reactRouter } from '@react-router/dev/vite'
import { defineConfig } from 'vite'

// Geen Tailwind: styling = eigen CSS met tokens (CLAUDE.md, les CSS Variables).
export default defineConfig({
  plugins: [reactRouter()],
  resolve: {
    tsconfigPaths: true,
  },
})
