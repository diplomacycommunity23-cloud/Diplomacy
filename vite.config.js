import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Cloudflare Pages serves index.html for unknown paths as long as the build
// has no 404.html, so links such as /whoweare open directly.
export default defineConfig(({ mode }) => ({
  plugins: [react()],
  base: mode === 'preview' ? './' : '/',
}))
