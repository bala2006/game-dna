---
inclusion: always
---

# Tech stack and conventions

Chosen for speed, low latency and reliability. The comparison with Rust, Go, Python and Bun is in `.kiro/specs/gamedna-mvp/design.md` section 1.

- TypeScript 5.9 (strict, `noUncheckedIndexedAccess`), Node.js 22 LTS, npm workspaces. `.npmrc` sets `legacy-peer-deps=true`.
- Phaser 3.90.0 and three.js 0.170.0 are the supported engines. Vite 7.3.8 builds the games, Zod 4.6.7 validates data in `@gamedna/core`, Vitest 4.1.12 and fast-check 4.11.0 test the code, and Playwright 1.65.1 drives Chromium in the browser tests.
- Pin exact versions. Record every new dependency in `docs/DEPENDENCY_INVENTORY.md` with its license.
- Game rules go in deterministic fixed-step simulation classes. No `Math.random()` or wall-clock time in rules; use the seeded `rng` or the passed time.
- Kit modules import no workspace package. Each module states its units, axes and assumptions in its opening comment.
- Skills point only at code that exists. `npm run check:knowledge` fails on a missing Kit module, a name that is not a package export or a broken reference.
- Commands: `npm test`, `npm run test:e2e`, `npm run typecheck`, `npm run check:docs`, `npm run check:knowledge`, `npm run check:eval`, `npm run build`, `npm run build:power`, `npm run install:kiro`.
- CI (`.github/workflows/ci.yml`) runs typecheck, docs, knowledge, the evaluation dataset check and unit tests on Node 22 and 24, the build with the Power kit freshness check, and the browser end-to-end tests on every pull request. Keep it green; add tests next to new code.
