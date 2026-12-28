import { copyFileSync } from 'node:fs'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Pages serves 404.html for unknown paths. A copy of index.html there
// lets links such as /whoweare open directly.
const spaFallback = () => {
  let outDir
  return {
    name: 'spa-fallback',
    apply: 'build',
    configResolved(config) { outDir = config.build.outDir },
    closeBundle() { copyFileSync(`${outDir}/index.html`, `${outDir}/404.html`) },
  }
}

export default defineConfig(({ mode }) => ({
  plugins: [react(), spaFallback()],
  base: mode === 'preview' ? './' : '/',
}))
