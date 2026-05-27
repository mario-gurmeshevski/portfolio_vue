import { fileURLToPath, URL } from 'node:url'
import { copyFileSync } from 'node:fs'
import { join } from 'node:path'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'
import vueDevTools from 'vite-plugin-vue-devtools'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    vueDevTools(),
    tailwindcss(),
    {
      name: 'generate-404',
      closeBundle() {
        const dist = fileURLToPath(new URL('./dist', import.meta.url))
        copyFileSync(join(dist, 'index.html'), join(dist, '404.html'))
      },
    },
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
})
