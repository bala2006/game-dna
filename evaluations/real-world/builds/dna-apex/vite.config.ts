import { defineConfig } from 'vite';

// `base: './'` lets the build run from any folder or from disk. three alone is about 600 KB minified.
export default defineConfig({
  base: './',
  build: { target: 'es2022', chunkSizeWarningLimit: 2000 },
});
