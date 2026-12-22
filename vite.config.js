import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'

const page = (path) => fileURLToPath(new URL(path, import.meta.url))

export default defineConfig({
  base: './',
  build: {
    // The street is the main page. The design it replaced stays at /anterior/.
    rollupOptions: { input: { main: page('./index.html'), anterior: page('./anterior/index.html') } },
  },
})
