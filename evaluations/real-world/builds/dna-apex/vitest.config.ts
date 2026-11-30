import { defineConfig } from 'vitest/config';

// Rules, track and contracts run in Node: none of them needs a DOM or a GL context.
export default defineConfig({
  test: { environment: 'node', include: ['tests/**/*.test.ts'], testTimeout: 120_000 },
});
