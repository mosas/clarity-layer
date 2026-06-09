import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    environment: 'jsdom',
    include: ['tests/**/*.spec.ts'],
    globals: true,
  },
  resolve: {
    alias: {
      '@clarity/core': new URL('./packages/core/src', import.meta.url).pathname,
      '@clarity/extractor': new URL('./packages/extractor/src', import.meta.url).pathname,
      '@clarity/ai-controller': new URL('./packages/ai-controller/src', import.meta.url).pathname,
      '@clarity/audio': new URL('./packages/audio/src', import.meta.url).pathname,
      '@clarity/storage': new URL('./packages/storage/src', import.meta.url).pathname,
    },
  },
})
