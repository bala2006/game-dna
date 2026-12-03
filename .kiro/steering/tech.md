---
inclusion: always
---

# Tech stack and conventions

- TypeScript 5.9 (strict, `noUncheckedIndexedAccess`), Node.js 22 LTS, npm workspaces. `.npmrc` sets `legacy-peer-deps=true`.
- Phaser 3.90.0 and three.js 0.170.0 are the `reference-tested` engines. Vite 7.3.8 builds the examples, Zod 4.6.7 validates data in `@gamedna/core`, Vitest 4.1.12 and fast-check 4.11.0 test the code, Playwright 1.65.1 drives Chromium in the browser tests.
- Pin exact versions. Record every new dependency in `docs/DEPENDENCY_INVENTORY.md` with its license.
- Game rules go in deterministic fixed-step simulation classes. No `Math.random()` or wall-clock time in rules. Use the seeded random source or the passed time.
- Generated files (`library/gamedna/registry/`, `distributions/`) are never edited by hand. Run `npm run build:registry` and `npm run build:distributions`.
- Commands: `npm test`, `npm run test:e2e`, `npm run typecheck`, `npm run check:docs`, `npm run check:knowledge`, `npm run check:library`, `npm run check:registry`, `npm run check:distributions`, `npm run check:eval`, `npm run build`, `npm run install:kiro`.
- Canonical library text names no host. Host-specific text belongs in `integrations/` and `distributions/`.
- CI (`.github/workflows/ci.yml`) runs the checks above on Node 22 and 24, builds the examples, and runs the browser tests on every pull request. Keep it green.
