import { defineConfig } from 'vite';

// Relative base so the built game can be served from any sub-path.
// The only large chunk is three.js itself, so lift the size warning.
export default defineConfig({
  base: './',
  build: {
    chunkSizeWarningLimit: 900,
  },
});
