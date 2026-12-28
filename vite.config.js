import { copyFileSync } from 'node:fs'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Puts the stylesheet inside index.html, so the page can never appear unstyled
// because a separate file was missing or cached wrongly.
const inlineStyles = () => ({
  name: 'inline-styles',
  apply: 'build',
  enforce: 'post',
  transformIndexHtml: {
    order: 'post',
    handler(html, { bundle }) {
      return html.replace(/\s*<link rel="stylesheet"[^>]*href="[^"]*?([^/"]+\.css)"[^>]*>/g, (tag, name) => {
        const file = Object.values(bundle).find((item) => item.fileName.endsWith(name))
        if (!file) return tag
        delete bundle[file.fileName]
        return `\n    <style>${file.source}</style>`
      })
    },
  },
})

// With a 404.html, Cloudflare Pages answers "not found" for a missing file.
// Without it, a script requested while a new version is still spreading gets
// the home page instead, and browsers cache that for hours.
// The real pages are listed in public/_redirects.
const notFoundPage = () => {
  let outDir
  return {
    name: 'not-found-page',
    apply: 'build',
    configResolved(config) { outDir = config.build.outDir },
    closeBundle() { copyFileSync(`${outDir}/index.html`, `${outDir}/404.html`) },
  }
}

export default defineConfig(({ mode }) => ({
  plugins: [react(), inlineStyles(), notFoundPage()],
  base: mode === 'preview' ? './' : '/',
}))
