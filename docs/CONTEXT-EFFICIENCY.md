# <span style="color:#B84D73">🧬 Context efficiency</span>

GameDNA loads knowledge in levels, so an agent holds only what the current decision needs. This page states the rules and the measurement plan. It does not claim a saving. The measurement has not been run for 3.0.

Reading key:

| Symbol | Meaning |
|---|---|
| 📏 | Measures |
| 🎯 | Design rules |
| 📊 | Results |

## <span style="color:#B84D73">🎯 1. Rules</span>

- The root skill is small, and the budget is enforced: 2,000 estimated tokens.
- Discovery shows the root only. Every nested guide is named `GUIDE.md` in distributions, so a host that scans for `SKILL.md` sees one skill.
- Registry queries return one category or a ranked short list.
- One engine profile loads, for the target engine only.
- A role loads only when delegation criteria are met.
- A task packet points at files. It does not paste them.
- A specialist returns a short result, not a transcript.

Levels 0 to 6 are defined in `orchestration/context-management.md`.

## <span style="color:#B84D73">📏 2. What to measure</span>

| Measure | How |
|---|---|
| Tokens in the root skill | `node scripts/validate-library.mjs` checks the budget |
| Tokens each category query adds | Count the text returned by `library/gamedna/scripts/query-registry.mjs` |
| Tokens per agent context | The host's own counter, where it reports one |
| Total tokens across agents | The host's usage report. Do not estimate from text length. |

Count only what the host reports. Label any estimate as an estimate.

## <span style="color:#B84D73">📊 3. Status</span>

The comparison in `docs/EVALUATION.md` has four arms: a host without GameDNA, bulk-loaded GameDNA, dynamic loading, and dynamic loading with delegation. None of the arms has been run for 3.0. Delegation can raise total token use, because each agent adds its own work. The evaluation must report total and per-agent use together.

## <span style="color:#B84D73">📊 4. Recorded estimates</span>

The 3 December 2026 estimate is a historical pre-fix record. Three of five tasks selected the wrong primary skill, so those estimates must not be used as current evidence. The corrected estimator verifies the expected skill for each sample and counts the selected guide for each specialist instead of its first unrelated guide.

Run `npm run measure:context` to produce a new estimate after validating the routing regression cases. Character counts divided by four estimate library knowledge text only; they are not model usage or real host token savings.
