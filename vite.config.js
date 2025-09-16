import { defineConfig } from 'vite'
import { resolve } from 'path'

export default defineConfig({
  base: '/CSS-tarea-entregable-3/',
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        location: resolve(__dirname, 'location.html'), 
      }
    }
  }
})