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

`evaluations/context-efficiency/measure.mjs` estimates the knowledge text each arm would hold, for five sample tasks. The estimates are characters divided by four of the files each arm would read. They are not host token counts.

| Measure | Estimated tokens |
|---|---|
| Bulk arm: every guide, profile, genre, role and procedure | About 117,000 |
| Dynamic arm, per task: root, index, one category file, the query result and one guide | About 3,900 to 4,600 |

The dynamic arm is much smaller than the bulk arm because the root and the registry are small and only one guide loads. The delegated arm is higher than the dynamic arm for the same task, because each specialist's role file and packet add to the total. The per-agent context is close to the dynamic arm.

The keyword ranking chose the wrong top skill for some sample tasks (for example, it ranked procedural assets first for an enemy request). That is a limit of the deterministic lookup. The host agent makes the final relevance decision, and the estimate counts only what the lookup returned.
