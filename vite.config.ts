import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { resolve } from 'node:path'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    rolldownOptions: {
      input: {
        hub: resolve(import.meta.dirname, 'index.html'),
        legends: resolve(import.meta.dirname, 'legends/index.html'),
      },
    },
  },
})
