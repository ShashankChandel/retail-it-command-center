
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  base: '/retail-it-command-center/',
  devtools: {
    apply: 'serve',
  },
  plugins: [react()],
})
