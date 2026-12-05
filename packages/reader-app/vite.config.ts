import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // Relative base so the bundle works when copied under extension/dist/reader/
  base: './',
  resolve: {
    dedupe: ['react', 'react-dom'],
  },
  server: { port: 5173 },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
  },
})
