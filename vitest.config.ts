import { defineConfig } from 'vitest/config'
import { fileURLToPath } from 'url'

export default defineConfig({
  esbuild: {
    jsx: 'automatic',
  },
  test: {
    environment: 'jsdom',
    include: ['tests/**/*.spec.ts', 'tests/**/*.spec.tsx'],
    setupFiles: ['tests/setup-local-storage.ts'],
    globals: true,
  },
  resolve: {
    alias: {
      '@clarity/core': fileURLToPath(new URL('./packages/core/src', import.meta.url)),
      '@clarity/extractor': fileURLToPath(new URL('./packages/extractor/src', import.meta.url)),
      '@clarity/ai-controller': fileURLToPath(new URL('./packages/ai-controller/src', import.meta.url)),
      '@clarity/audio': fileURLToPath(new URL('./packages/audio/src', import.meta.url)),
      '@clarity/storage': fileURLToPath(new URL('./packages/storage/src', import.meta.url)),
      react: fileURLToPath(new URL('./packages/reader-app/node_modules/react', import.meta.url)),
      'react-dom': fileURLToPath(new URL('./packages/reader-app/node_modules/react-dom', import.meta.url)),
    },
  },
})
