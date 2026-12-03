# <span style="color:#B84D73">🧬 GameDNA third-party notices</span>

> [!NOTE]
> Paths use the 3.0 layout. The shipped games and their bundles are unchanged by the 3.0 restructure.

GameDNA's own code is MIT licensed (see `LICENSE`). This file lists third-party code that GameDNA redistributes, the notices it requires, and the third-party material used for the Kiroween submission outside the games. It was checked against fresh game builds from `npm run build:apps` on 30 November 2026.

Reading key for this document:

| Symbol | Meaning |
|---|---|
| ⚖️ 🗜️ | Section icons, defined in `docs/rules.md` section 2 |
| Flowchart | Steps each game build runs, read top to bottom |

## <span style="color:#B84D73">⚖️ 1. License notices</span>

This section covers the four games in `examples/*`. The separate historical benchmark builds are covered in section 3. The table lists every third-party component found inside their JavaScript bundles. Section 2 explains how each one was found.

| Component | Version | License | Copyright holder | Redistributed in | In `dist/THIRD_PARTY_LICENSES.txt` |
|---|---|---|---|---|---|
| Phaser | 3.90.0 | MIT | Richard Davey, Phaser Studio Inc., 2024 | `examples/gravity-shift/dist` and `examples/neon-survivor/dist` | Yes |
| Matter.js, inside Phaser | 0.20.0 | MIT | Liam Brummitt and contributors | Both Phaser games | Yes (build script) |
| eventemitter3, inside Phaser | Inlined by Phaser, which declares `^5.0.1`. 5.0.4 is installed | MIT | Arnout Kazemier, 2014 | Both Phaser games | Yes (build script) |
| Earcut, inside Phaser | 2.2.4 | ISC | Mapbox, 2016 | Both Phaser games | Yes (build script) |
| poly-decomp, inside Phaser | Not stated in Phaser's source | MIT | Stefan Hedman, 2013 | Both Phaser games | Yes (build script) |
| RBush, forked as Phaser's `RTree` | Not stated in Phaser's source | MIT | Vladimir Agafonkin | Both Phaser games | Yes (build script) |
| three.js, including the `three/addons` files the games import | 0.170.0 | MIT | three.js authors, 2010-2024 | `examples/ridgeline-racer/dist` and `examples/trail-walk/dist` | Yes |
| Vite module preload polyfill, 710 to 738 bytes minified | 7.3.8 | MIT | VoidZero Inc. and Vite contributors, 2019-present | All four games | Yes (build script) |

The MIT and ISC licenses require the copyright notice and the permission notice to travel with redistributed copies. Each game build writes the first-party MIT license and the full license text of its engine, Vite and applicable bundled dependencies to `dist/THIRD_PARTY_LICENSES.txt`. The minified bundles keep no license comments, so the notices in Phaser's source files do not reach the build.

The earlier missing-notice findings were addressed in the build scripts. Phaser builds include eventemitter3, Vite and the bundled Matter.js, poly-decomp, RBush and Earcut notices; three.js builds include Vite. GameDNA 3.0.0 also includes the full first-party MIT license in generated notices and standalone skill and Kit distributions. The latest successful CI built all four games and checked the standalone distribution licenses; a full independent dependency and artifact audit is not claimed.

Playwright, Vitest, TypeScript, tsx, fast-check and Zod are not redistributed. They run only during development and testing. Vite runs at build time, and only its module preload polyfill reaches the bundles. The game builds contain no Zod code and no development bridge. The Phaser games contain no three.js code, and the three.js games contain no Phaser code.

### <span style="color:#9A7B5F">1.1 Notice texts</span>

The MIT components use the MIT permission text that is in `LICENSE` and in each build's `THIRD_PARTY_LICENSES.txt`. Their copyright lines, with the file each line was read from:

- Matter.js: "Copyright (c) Liam Brummitt and contributors." (`node_modules/phaser/src/physics/matter-js/lib/license.js`)
- eventemitter3: "Copyright (c) 2014 Arnout Kazemier" (`node_modules/eventemitter3/LICENSE`)
- poly-decomp: "Copyright (c) 2013 Stefan Hedman" ([poly-decomp.js LICENSE](https://github.com/schteppe/poly-decomp.js/blob/master/LICENSE)). Phaser's `src/physics/matter-js/poly-decomp/index.js` names the same author and the MIT license.
- RBush: Phaser's `src/structs/RTree.js` names Vladimir Agafonkin as author, says it is forked from `mourner/rbush` and labels the file MIT. The upstream [rbush LICENSE](https://github.com/mourner/rbush/blob/main/LICENSE) is MIT.
- Vite: "Copyright (c) 2019-present, VoidZero Inc. and Vite contributors" (`node_modules/vite/LICENSE.md`)

Earcut 2.2.4 uses the ISC license. This is the text in `node_modules/phaser/src/geom/polygon/Earcut.js`:

```text
ISC License

Copyright (c) 2016, Mapbox

Permission to use, copy, modify, and/or distribute this software for any purpose
with or without fee is hereby granted, provided that the above copyright notice
and this permission notice appear in all copies.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY AND
FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM LOSS
OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR OTHER
TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR PERFORMANCE OF
THIS SOFTWARE.
```

## <span style="color:#B84D73">🗜️ 2. Bundled code</span>

The flowchart below shows the steps that each game's `build` script runs, as written in `examples/*/package.json`.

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

Each build has one JavaScript bundle in `dist/assets/`. The sizes are the ones Vite reported on 30 November 2026.

| Build | Bundle size | Third-party code found |
|---|---|---|
| `examples/gravity-shift/dist` | 1,229.39 kB | Phaser with Matter.js, eventemitter3, Earcut, poly-decomp and RBush; Vite polyfill |
| `examples/neon-survivor/dist` | 1,226.96 kB | Phaser with Matter.js, eventemitter3, Earcut, poly-decomp and RBush; Vite polyfill |
| `examples/ridgeline-racer/dist` | 599.57 kB | three.js; Vite polyfill |
| `examples/trail-walk/dist` | 580.60 kB | three.js; Vite polyfill |

Vite resolves `phaser` to `node_modules/phaser/dist/phaser.esm.js` (the `module` field in Phaser's `package.json`). That file is prebuilt and has no imports. It already contains eventemitter3, Matter.js, poly-decomp, Earcut and RBush, so these reach both Phaser bundles. The bundles contain Matter.js warning strings (`Matter.Engine.update`, `Matter.Runner`), poly-decomp's `quickDecomp` and `makeCCW`, and eventemitter3's `prefixed` property. Phaser's `src/polyfills/AudioContextMonkeyPatch.js` (Apache-2.0, Chris Wilson) is not part of `phaser.esm.js`, and no string from it appears in the bundles.

The three.js games import `three` and these `three/addons` files: `EffectComposer`, `RenderPass`, `ShaderPass`, `OutputPass` and `UnrealBloomPass` (from `packages/kit/src/stage.ts`), and `BufferGeometryUtils` (from each game's `src/scenery.ts`). The addons ship in the `three` package under its MIT license, and none of them carries a separate license header.

Every bundle starts with Vite's module preload polyfill, a function that Vite adds by default. It is 710 bytes in the three.js bundles and 738 bytes in the Phaser bundles, where the minifier picked longer variable names. Its source is the `polyfill` function in `node_modules/vite/dist/node/chunks/config.js`.

## <span style="color:#B84D73">⚖️ 3. Material outside the game builds</span>

These items are part of the Kiroween submission. None of them is shipped inside the four games. `docs/DEPENDENCY_INVENTORY.md` section 3 lists their versions and sources.

| Item | Third-party material | License | Notice needed |
|---|---|---|---|
| Project website in `site/`, published with GitHub Pages | Google Fonts Playfair Display, Anton, Courier Prime and Inter, loaded from `fonts.googleapis.com` | SIL Open Font License 1.1 | None while the site links to Google Fonts. The font files are not in this repository. If the site ever hosts the files itself, it must ship each family's `OFL.txt` with them |
| The four demo games, hosted on the website | The components in section 1 | As in section 1 | Each hosted game keeps its generated `THIRD_PARTY_LICENSES.txt`, including the applicable notices listed in section 1 |
| Four benchmark game builds made by Kiro, hosted on the website | three.js 0.170.0 | MIT | Each hosted benchmark build ships its `THIRD_PARTY_LICENSES.txt` with three.js and first-party MIT notices |
| Benchmark harness in `evaluations/real-world/` | Playwright 1.65.1, a root devDependency | Apache-2.0 | None. Playwright runs locally and is not redistributed |
| 2.0 demo video (removed 3 December 2026; branch `video/demo` deleted) | Rendered with Remotion 4.0.541. Narration made with Kokoro-82M, OpenVoice V2 and Resemble Perth. Encoded with FFmpeg | See `docs/DEPENDENCY_INVENTORY.md` section 3.3 | None for the tools: they were run only to make the video and are not distributed. The MP4 holds rendered pictures and sound, not their code |
