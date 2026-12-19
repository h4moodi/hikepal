import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { fileURLToPath, URL } from 'node:url'

/**
 * The site is served from the root unless a host needs a sub-folder.
 * GitHub Pages serves a project site from /<repo>/, so its build sets
 * BASE_PATH=/hikepal/. Everything in the app reads it back through
 * import.meta.env.BASE_URL.
 */
export default defineConfig({
  base: process.env.BASE_PATH || '/',
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
})
