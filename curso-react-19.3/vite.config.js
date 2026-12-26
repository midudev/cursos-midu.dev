import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      // Dos páginas: la app principal y la demo de Trusted Types (necesita su propia CSP)
      input: ['index.html', 'trusted-types.html'],
    },
  },
})
