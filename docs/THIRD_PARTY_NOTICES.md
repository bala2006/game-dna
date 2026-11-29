# <span style="color:#B84D73">🧬 GameDNA third-party notices</span>

GameDNA's own code is MIT licensed (see `LICENSE`). This file lists third-party code that GameDNA redistributes and the notices it requires. It was checked against the game builds on 28 November 2026.

Reading key for this document:

| Symbol | Meaning |
|---|---|
| ⚖️ 🗜️ | Section icons, defined in `docs/rules.md` section 2 |
| Flowchart | Steps each game build runs, read top to bottom |

## <span style="color:#B84D73">⚖️ 1. License notices</span>

| Package | License | Copyright holder | Redistributed in |
|---|---|---|---|
| Phaser 3.90.0 | MIT | Richard Davey, Phaser Studio Inc. | `apps/gravity-shift/dist` and `apps/neon-survivor/dist` |
| three.js 0.170.0 | MIT | three.js authors, copyright 2010-2024 | `apps/ridgeline-racer/dist` and `apps/trail-walk/dist` |

The MIT license requires the copyright notice and license text to travel with redistributed copies. Each game build writes the full license text of its engine to `dist/THIRD_PARTY_LICENSES.txt`.

Playwright, Vite, Vitest, TypeScript, tsx and Zod are not redistributed. They run only during development and testing. The game builds contain no Zod code and no development bridge.

## <span style="color:#B84D73">🗜️ 2. Bundled code</span>

The flowchart below shows the steps that each game's `build` script runs, as written in `apps/*/package.json`.

```mermaid
flowchart TD
  A["vite build"] --> B["node scripts/copy-licenses.mjs dist engine"]
  B --> C["dist/THIRD_PARTY_LICENSES.txt"]
  C --> D["Engine license text: Phaser or three.js"]
  classDef kiro fill:#6B2038,stroke:#6B2038,color:#FAF7F2
  classDef gd fill:#E7DCCB,stroke:#6B2038,color:#242424
  classDef game fill:#FAF7F2,stroke:#9A7B5F,color:#242424
  class A,B gd
  class C,D game
```

The license text comes from each package's installed copy, so a version change in `package-lock.json` changes the file. Rebuild the game with `npm run build` after any engine upgrade.
