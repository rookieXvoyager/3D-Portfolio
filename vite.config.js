import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  // three.js is about 950 kB, but it loads separately from the page itself
  build: { chunkSizeWarningLimit: 1000 },
})