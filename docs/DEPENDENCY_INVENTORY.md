# <span style="color:#B84D73">🧬 GameDNA dependency inventory</span>

This inventory lists every direct third-party dependency, its pinned version, purpose and license. It was checked against `package-lock.json` on 28 November 2026. The lockfile is committed and pins every transitive package.

Reading key for this document:

| Symbol | Meaning |
|---|---|
| 🗃️ 🗺️ | Section icons, defined in `docs/rules.md` section 2 |
| Flowchart | Which first-party package uses each dependency, read top to bottom |

## <span style="color:#B84D73">🗃️ 1. Dependencies</span>

| Package | Version | Purpose | License | Source | Ships in |
|---|---|---|---|---|---|
| `phaser` | 3.90.0 | Game engine for the Phaser demo games | MIT | https://github.com/phaserjs/phaser | `apps/gravity-shift` and `apps/neon-survivor` builds; peer dependency of `packages/starter` |
| `three` | 0.170.0 | 3D rendering for the GameDNA Kit and its two apps | MIT | https://github.com/mrdoob/three.js | `apps/ridgeline-racer` and `apps/trail-walk` builds; peer dependency of `packages/kit` |
| `zod` | 4.6.7 | Schema validation for `@gamedna/core` | MIT | https://github.com/colinhacks/zod | Not in any build; used by `packages/core` in development and tests |
| `playwright` | 1.65.1 | Headless Chromium for the browser end-to-end tests | Apache-2.0 | https://github.com/microsoft/playwright | Not bundled |
| `vite` | 7.3.8 | Dev server and production builds of the games | MIT | https://github.com/vitejs/vite | Development only |
| `vitest` | 4.1.12 | Test runner | MIT | https://github.com/vitest-dev/vitest | Development only |
| `fast-check` | 4.11.0 | Property-based tests | MIT | https://github.com/dubzzz/fast-check | Development only |
| `typescript` | 5.9.3 | Type checking | Apache-2.0 | https://github.com/microsoft/TypeScript | Development only |
| `tsx` | 4.23.15 | Runs TypeScript asset scripts and tools | MIT | https://github.com/privatenumber/tsx | Development only |
| `@types/node`, `@types/three` | 22.20.5, 0.170.0 | Type definitions | MIT | https://github.com/DefinitelyTyped/DefinitelyTyped | Development only |

`esbuild` 0.28.2 (MIT) is not a direct dependency. The lockfile installs it under `tsx` and `vite` for development. It is not in any build.

The lockfile lists 111 third-party name and version pairs, measured on 28 November 2026: MIT 103, Apache-2.0 4, BSD-3-Clause 2, ISC 2. The count excludes workspace packages and comes from `package-lock.json`, so it includes optional packages for other platforms.

No fonts, images, audio or art packs are installed. Games use system fonts and GameDNA-generated assets.

## <span style="color:#B84D73">🗺️ 2. Dependency usage</span>

The flowchart below shows which first-party package uses each dependency from the table in section 1. Dashed arrows mark peer dependencies and test-only use.

```mermaid
flowchart TD
  CORE["packages/core"] --> ZOD["zod"]
  KIT["packages/kit"] -.->|"peer"| THREE["three"]
  STARTER["packages/starter"] -.->|"peer"| PH["phaser"]
  GS["apps/gravity-shift"] --> PH
  NS["apps/neon-survivor"] --> PH
  RR["apps/ridgeline-racer"] --> KIT
  RR --> THREE
  TW["apps/trail-walk"] --> KIT
  TW --> THREE
  E2E["tests/e2e"] -.->|"test only"| PW["playwright"]
  classDef kiro fill:#6B2038,stroke:#6B2038,color:#FAF7F2
  classDef gd fill:#E7DCCB,stroke:#6B2038,color:#242424
  classDef game fill:#FAF7F2,stroke:#9A7B5F,color:#242424
  class CORE,KIT,STARTER gd
  class GS,NS,RR,TW,E2E game
  class ZOD,THREE,PH,PW game
```

Game builds contain the engine each game uses and first-party code. On 28 November 2026, a search of the built JavaScript in `apps/*/dist` found no `zod` code and no development bridge. Each build's `THIRD_PARTY_LICENSES.txt` lists only its engine.
