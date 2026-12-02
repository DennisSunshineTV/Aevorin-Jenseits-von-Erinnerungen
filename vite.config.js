import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // Nicht nach dist bauen: dort liegt das fertige Spiel ohne Quellcode.
  build: { outDir: 'dist-platzhalter' },
})
