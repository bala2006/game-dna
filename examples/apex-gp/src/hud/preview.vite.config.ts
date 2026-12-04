// Builds the HUD preview harness into src/hud/.preview-dist for headless review. Run from the project root:
//   npx vite build --config src/hud/preview.vite.config.ts
//   node tests/hud/browser-check.mjs
// The output folder is a throwaway; delete it after review.
import { defineConfig } from 'vite';

export default defineConfig({
  root: 'src/hud',
  base: './',
  logLevel: 'warn',
  build: {
    outDir: '.preview-dist',
    emptyOutDir: true,
    modulePreload: false,
    rollupOptions: { input: 'src/hud/preview.html' },
  },
});
