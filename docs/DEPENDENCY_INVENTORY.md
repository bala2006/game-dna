# <span style="color:#B84D73">🧬 GameDNA dependency inventory</span>

> [!NOTE]
> Paths below use the 3.0 layout (`examples/`, `library/gamedna/`, `distributions/`). The dependency list itself is unchanged in 3.0.

This inventory lists every direct third-party dependency, its pinned version, purpose and license. It was checked against `package-lock.json` and the installed `node_modules` on 30 November 2026. The lockfile is committed and pins every transitive package. Section 3 lists the third-party material used for the Kiroween submission outside the npm workspace.

Reading key for this document:

| Symbol | Meaning |
|---|---|
| 🗃️ 🗺️ | Section icons, defined in `docs/rules.md` section 2 |
| Flowchart | Which first-party package uses each dependency, or how the submission material connects, read top to bottom |

## <span style="color:#B84D73">🗃️ 1. Dependencies</span>

| Package | Version | Purpose | License | Source | Ships in |
|---|---|---|---|---|---|
| `phaser` | 3.90.0 | Game engine for the Phaser demo games | MIT | https://github.com/phaserjs/phaser | `examples/gravity-shift`, `examples/neon-survivor` and `examples/gravity-flip` builds; peer dependency of `packages/starter` |
| `three` | 0.170.0 | 3D rendering for the GameDNA Kit and its two apps | MIT | https://github.com/mrdoob/three.js | `examples/ridgeline-racer`, `examples/trail-walk` and `examples/apex-gp` builds; peer dependency of `packages/kit` |
| `zod` | 4.6.7 | Schema validation for `@gamedna/core` | MIT | https://github.com/colinhacks/zod | Not in any build; used by `packages/core` in development and tests |
| `playwright` | 1.65.1 | Headless Chromium for the browser end-to-end tests and the real-world benchmark harness | Apache-2.0 | https://github.com/microsoft/playwright | Not bundled |
| `vite` | 7.3.8 | Dev server and production builds of the games | MIT | https://github.com/vitejs/vite | Build tool. Its module preload polyfill, 710 to 738 bytes minified, is in every game bundle (`docs/THIRD_PARTY_NOTICES.md` section 1) |
| `vitest` | 4.1.12 | Test runner | MIT | https://github.com/vitest-dev/vitest | Development only |
| `fast-check` | 4.11.0 | Property-based tests | MIT | https://github.com/dubzzz/fast-check | Development only |
| `typescript` | 5.9.3 | Type checking | Apache-2.0 | https://github.com/microsoft/TypeScript | Development only |
| `tsx` | 4.23.15 | Runs TypeScript asset scripts and tools | MIT | https://github.com/privatenumber/tsx | Development only |
| `@types/node`, `@types/three` | 22.20.5, 0.170.0 | Type definitions | MIT | https://github.com/DefinitelyTyped/DefinitelyTyped | Development only |

These are all the direct dependencies. They are declared in the root `package.json` (`devDependencies`), `packages/core` (`zod`), `packages/kit` (`three` as peer and dev dependency), `packages/starter` (`phaser` as peer dependency) and `examples/*` (`phaser` or `three`, and `vite`). Each one is still used. For the less obvious ones: `fast-check` is imported by tests in `examples/gravity-shift/tests`, `examples/neon-survivor/tests` and `packages/assets/tests`, `tsx` runs the `assets` scripts of the two Phaser apps, `@types/node` is listed in `tsconfig.json` `types`, and `playwright` is imported by `tests/e2e`.

`esbuild` 0.28.2 (MIT) is not a direct dependency. The lockfile installs it under `tsx` and `vite` for development. It is not in any build.

`eventemitter3` 5.0.4 (MIT) is not a direct dependency either. It is Phaser's only dependency. Phaser's prebuilt `dist/phaser.esm.js` already contains its own copy of eventemitter3, and that copy is what reaches the Phaser game bundles. The lockfile marks only four entries as production dependencies: `phaser`, `three`, `zod` and `eventemitter3`. All other entries are development-only.

The lockfile lists 111 third-party name and version pairs. The count excludes the eight workspace packages and their eight links, and it includes optional packages for other platforms. The table below counts them by license, measured on 30 November 2026.

| License | Lockfile entries | Installed and read from `node_modules` | Packages that are not MIT |
|---|---|---|---|
| MIT | 103 | 53 | |
| Apache-2.0 | 4 | 4 | `playwright` 1.65.1, `playwright-core` 1.65.1, `typescript` 5.9.3, `expect-type` 1.4.0 |
| BSD-3-Clause | 2 | 2 | `@webgpu/types` 0.1.74, `source-map-js` 1.2.4 |
| ISC | 2 | 2 | `picocolors` 1.1.1, `siginfo` 2.0.0 |
| Total | 111 | 61 | |

For each of the 61 installed entries, the version and the `license` field in `node_modules/<name>/package.json` match the lockfile. The 50 entries that are not installed are optional binaries for other operating systems and processors: 25 `@esbuild/*` 0.28.2 packages, 24 `@rollup/rollup-*` 4.68.8 packages and `fsevents` 2.3.3. Their license, MIT for all 50, comes from the lockfile. `npm ls --all` reports no missing, invalid or extraneous packages.

No package uses a GPL, AGPL, LGPL, MPL, EPL or CC-BY-SA license, and none has a missing or unknown license. Four installed packages declare MIT but ship no license file: `@esbuild/linux-x64` 0.28.2, `@rollup/rollup-linux-x64-gnu` 4.68.8, `@rollup/rollup-linux-x64-musl` 4.68.8 and `stackback` 0.0.2. All four are development-only and are not in any build.

No fonts, images, audio or art packs are installed. Games use system fonts and GameDNA-generated assets.

## <span style="color:#B84D73">🗺️ 2. Dependency usage</span>

The flowchart below shows which first-party package uses each dependency from the table in section 1. Dashed arrows mark peer dependencies and test-only use.

```mermaid
flowchart TD
  CORE["packages/core"] --> ZOD["zod"]
  KIT["packages/kit"] -.->|"peer"| THREE["three"]
  STARTER["packages/starter"] -.->|"peer"| PH["phaser"]
  GS["examples/gravity-shift"] --> PH
  NS["examples/neon-survivor"] --> PH
  GF["examples/gravity-flip"] --> PH
  RR["examples/ridgeline-racer"] --> KIT
  RR --> THREE
  TW["examples/trail-walk"] --> KIT
  AG["examples/apex-gp"] --> THREE
  TW --> THREE
  E2E["tests/e2e"] -.->|"test only"| PW["playwright"]
  RW["evaluations/real-world harness"] -.->|"test only"| PW
  classDef kiro fill:#6B2038,stroke:#6B2038,color:#FAF7F2
  classDef gd fill:#E7DCCB,stroke:#6B2038,color:#242424
  classDef game fill:#FAF7F2,stroke:#9A7B5F,color:#242424
  class CORE,KIT,STARTER gd
  class GS,NS,GF,RR,TW,AG,E2E,RW game
  class ZOD,THREE,PH,PW game
```

Game builds contain the engine each game uses, the Vite module preload polyfill and first-party code. On 30 November 2026, a search of the built JavaScript in `examples/*/dist` found no `zod` code and no development bridge. Each build's `THIRD_PARTY_LICENSES.txt` now includes its engine, Vite and the relevant bundled notices; GameDNA 3.0.0 also includes the first-party MIT notice. `docs/THIRD_PARTY_NOTICES.md` section 1 lists the other third-party code that Phaser's prebuilt file brings into the two Phaser bundles.

## <span style="color:#B84D73">🗃️ 3. Submission material outside the games</span>

These items are part of the Kiroween submission. They are not part of the npm workspace in section 1, and none of them is shipped inside the six games.

The flowchart below shows how the items in sections 3.1 to 3.3 connect.

```mermaid
flowchart TD
  SITE["Project website in site/"] --> FONTS["Google Fonts from fonts.googleapis.com"]
  SITE --> DEMOS["Six demo games from examples/*"]
  SITE --> BENCH["Four benchmark game builds made by Kiro"]
  SITE --> YT["YouTube player for the 3.0 demo"]
  BENCH --> THREE["three 0.170.0"]
  HARNESS["Benchmark harness in evaluations/real-world"] -.->|"measures"| BENCH
  HARNESS -.->|"test only"| PW["playwright 1.65.1"]
  VIDEO["2.0 demo video (removed 3 December 2026; branch deleted)"] --> VOX["Vox-Style-Motion-mcp with Remotion"]
  VIDEO --> TTS["youtube-voice-tts"]
  classDef kiro fill:#6B2038,stroke:#6B2038,color:#FAF7F2
  classDef gd fill:#E7DCCB,stroke:#6B2038,color:#242424
  classDef game fill:#FAF7F2,stroke:#9A7B5F,color:#242424
  class SITE,HARNESS gd
  class DEMOS,BENCH,VIDEO game
  class FONTS,THREE,PW,VOX,TTS,YT game
```

### <span style="color:#9A7B5F">3.1 Project website</span>

The project website is published with GitHub Pages from `site/`. It hosts the six demo games and four benchmark game builds made by Kiro. `site/` itself has no npm dependencies; its only third-party material is the four fonts and the YouTube player below. Checked on 30 November 2026 after it was written, and again on 4 December 2026 when the YouTube player was added.

| Item | Version | License | Use | Source |
|---|---|---|---|---|
| Playfair Display | Not pinned; served by Google Fonts | SIL Open Font License 1.1 | Loaded by `site/` from `fonts.googleapis.com` | [OFL.txt](https://github.com/google/fonts/blob/main/ofl/playfairdisplay/OFL.txt) |
| Anton | Not pinned; served by Google Fonts | SIL Open Font License 1.1 | Loaded by `site/` from `fonts.googleapis.com` | [OFL.txt](https://github.com/google/fonts/blob/main/ofl/anton/OFL.txt) |
| Courier Prime | Not pinned; served by Google Fonts | SIL Open Font License 1.1 | Loaded by `site/` from `fonts.googleapis.com` | [OFL.txt](https://github.com/google/fonts/blob/main/ofl/courierprime/OFL.txt) |
| Inter | Not pinned; served by Google Fonts | SIL Open Font License 1.1 | Loaded by `site/` from `fonts.googleapis.com` | [OFL.txt](https://github.com/google/fonts/blob/main/ofl/inter/OFL.txt) |
| YouTube player | Not pinned; served by YouTube | YouTube Terms of Service | Embedded from `www.youtube-nocookie.com` on the home and demo pages to play the demo video | [Embedded players](https://developers.google.com/youtube/player_parameters) |
| Six demo games | Builds of `examples/*` | As in `docs/THIRD_PARTY_NOTICES.md` section 1 | Hosted on the site | This repository |
| Four benchmark game builds | three 0.170.0 | MIT | Hosted on the site. Each build bundles three.js | Section 3.2 |

### <span style="color:#9A7B5F">3.2 Real-world benchmark</span>

`evaluations/real-world/` holds two briefs (`BRIEFS.md`: Last Light and Apex Sprint) and the player-facing checks (`TESTS.md`). Each brief goes to two Kiro builds, so the benchmark has four builds. One harness measures all four builds with the checks in `TESTS.md`. The builds use the same versions as the root lockfile. The versions and licenses below are the ones read in section 1.

| Package | Version | License | Use |
|---|---|---|---|
| `three` | 0.170.0 | MIT | Rendering in all four builds; bundled into each build |
| `vite` | 7.3.8 | MIT | Dev server and production build |
| `vitest` | 4.1.12 | MIT | Each build's own tests |
| `typescript` | 5.9.3 | Apache-2.0 | Type checking |
| `@types/three` | 0.170.0 | MIT | Type definitions |
| `playwright` | 1.65.1 | Apache-2.0 | The harness drives headless Chromium with the root devDependency |

The four 2.0 builds' `package.json` files were checked on 30 November 2026: each pins exactly the five packages above, at the versions above. The two 3.0 games, `examples/apex-gp` and `examples/gravity-flip`, pin the same `three` 0.170.0, `phaser` 3.90.0, `vite` 7.3.8, `vitest` 4.1.12 and `typescript` 5.9.3 versions.

### <span style="color:#9A7B5F">3.3 Demo video tools</span>

**Status:** the 2.0 demo video was removed on 3 December 2026. Its branches `video/demo` and `video/demo-v2` were deleted from GitHub, so the file below is no longer published. A GameDNA 3.0 demo will replace it. The description below is the record of the 2.0 video, kept for provenance.

The 2.0 demo video was `video/gamedna-demo.mp4` on branch `video/demo`. It was not on `main`. Version 2 (pull request #5 into `video/demo`) has an MP4 header length of 146.5 seconds (2:26), under the 3:00 limit; version 1 was 167.4 seconds. It has a scene, `kiro`, on how Kiro was used to build GameDNA: specs, steering, hooks and custom agents (the 2.0 demo spec (not present in 3.0) in Vox-Style-Motion-mcp). The file is identical to `examples/gamedna-demo/gamedna-demo.mp4` in that repository (same MD5 hash). The tools below were run only to make the video. None of them is in this repository or distributed with GameDNA.

| Tool | Version | License | Use | Source |
|---|---|---|---|---|
| Vox-Style-Motion-mcp | 0.2.0, commit `4fdc2d0` | No license file; `package.json` says `UNLICENSED`. The entrant's own repository | Video spec and render pipeline | [github.com/bala2006/Vox-Style-Motion-mcp](https://github.com/bala2006/Vox-Style-Motion-mcp) |
| Remotion (`remotion`, `@remotion/renderer`, `@remotion/bundler`, `@remotion/cli`, `@remotion/google-fonts`) | 4.0.541 | Remotion License. The Free License covers individuals, for-profit organizations with up to 3 employees and non-profits. Others need a Company License | Renders the video. `@remotion/google-fonts` loads the four fonts from section 3.1 | `node_modules/remotion/LICENSE.md` in Vox-Style-Motion-mcp; [Remotion LICENSE.md](https://github.com/remotion-dev/remotion/blob/main/LICENSE.md) |
| FFmpeg inside `@remotion/compositor-linux-x64-gnu` | n7.1 | GPL-2.0-or-later: the binary reports `--enable-gpl` | Remotion's encoder | `ffmpeg -L` and `ffmpeg -version` of the installed binary |
| youtube-voice-tts | Commit `f5ba7b3` | No license file. The entrant's own repository | Narration | [github.com/bala2006/youtube-voice-tts](https://github.com/bala2006/youtube-voice-tts) |
| kokoro-onnx | 0.6.0 | MIT | Runs Kokoro with ONNX Runtime, voice `am_michael` | [kokoro-onnx LICENSE](https://github.com/thewh1teagle/kokoro-onnx/blob/main/LICENSE); [PyPI](https://pypi.org/project/kokoro-onnx/) |
| Kokoro-82M weights, ONNX export `kokoro-v1.0` | Release `model-files-v1.1` of kokoro-onnx | Apache-2.0 | Speech model | [Kokoro-82M model card](https://huggingface.co/hexgrad/Kokoro-82M) |
| OpenVoice V2 converter | Code vendored at commit `74a1d147`; checkpoint at Hugging Face revision `fd981100` | MIT, copyright 2024 MyShell.ai | Converts the speech to the saved speaker profile | `vendor/LICENSE-OpenVoice` in youtube-voice-tts; [OpenVoice README](https://github.com/myshell-ai/OpenVoice) |
| Resemble Perth (`resemble-perth`) | 1.0.1 | MIT, copyright 2025 Resemble AI | Watermarks the narration (`PerthImplicitWatermarker`) | [Perth LICENSE](https://github.com/resemble-ai/Perth/blob/master/LICENSE) |
| FFmpeg through `imageio-ffmpeg` | Wrapper 0.8.2; binary n9.0.2 | Wrapper BSD-2-Clause. The binary reports `--enable-gpl --enable-version3`, so it is GPL-3.0-or-later | Audio conversion in `narrate.py` | [imageio-ffmpeg on PyPI](https://pypi.org/project/imageio-ffmpeg/); [FFmpeg legal page](https://ffmpeg.org/legal.html) |
| `phonemizer` | 3.6.0 | GPL-3.0-or-later | Pinned in `requirements-tts.txt` next to kokoro-onnx | [phonemizer on PyPI](https://pypi.org/project/phonemizer/3.6.0/) |
| `espeakng-loader` | 0.2.4 | Loader code MIT. It loads the espeak-ng library, which is GPL-3.0-or-later | Pinned in `requirements-tts.txt` | [espeakng-loader on PyPI](https://pypi.org/project/espeakng-loader/); [espeak-ng license](https://github.com/espeak-ng/espeak-ng#license-information) |
| `soxr` | 1.1.0 | LGPL-2.1-or-later | Pinned in `requirements-converter.txt` | [soxr on PyPI](https://pypi.org/project/soxr/1.1.0/) |
| `certifi`, `tqdm` | 2026.11.20, 4.70.1 | MPL-2.0; MPL-2.0 AND MIT | Pinned in `requirements-converter.txt` | [certifi on PyPI](https://pypi.org/project/certifi/); [tqdm on PyPI](https://pypi.org/project/tqdm/) |
| Playwright | 1.65.1 from this repository's checkout | Apache-2.0 | Captures game footage and site screenshots (the 2.0 demo tools (not present in 3.0) in Vox-Style-Motion-mcp) | Section 1 |
| faster-whisper, with CTranslate2 | 1.2.1, with CTranslate2 4.9.1 | MIT; MIT | Aligns the narration words with the final audio, for the video's word timings | [faster-whisper on PyPI](https://pypi.org/project/faster-whisper/); [CTranslate2 on PyPI](https://pypi.org/project/ctranslate2/) |
| Whisper `small.en`, CTranslate2 conversion `Systran/faster-whisper-small.en` | Hugging Face main branch, 30 November 2026 | MIT | Speech model for the alignment | [Model card](https://huggingface.co/Systran/faster-whisper-small.en) |

The other Python packages pinned in `requirements-converter.txt` and `requirements-tts.txt`, and `torch` and `torchaudio` 2.6.0 from `setup.ps1`, declare permissive licenses on PyPI: MIT, MIT-0, BSD, ISC, Apache-2.0, PSF-2.0, and for `numpy` 2.5.5 also 0BSD, Zlib and CC0-1.0. The GPU-only `onnxruntime-gpu` 1.20.0 was not checked. Licenses were checked on PyPI and GitHub on 30 November 2026.
