import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite'


const target = 'https://localhost:7022'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  define: {
  "process.env.IS_PREACT": JSON.stringify("true"),
  },
  server: {
    proxy: {
      '/api': {target, secure: false},
      '/hubs': {target, ws: true, secure: false}
    }
  },
  build: {
    outDir: '../DrawCoop/wwwroot',
    emptyOutDir: false,
  }
})
