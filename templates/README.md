# Contributor templates

Copy a template, fill every placeholder in angle brackets, then run the checks named in `docs/EXTENDING-GAMEDNA.md`. Do not add a file that a template does not need. Each template keeps the sections the validator checks.

| Template | Copy to | Checked by |
|---|---|---|
| `skill.md` | `library/gamedna/skills/<category>/<name>/SKILL.md` | `npm run check:knowledge` |
| `module-SKILL.md` | `library/gamedna/modules/<category>/<name>/SKILL.md` | `npm run check:library` |
| `module-metadata.json` | `library/gamedna/modules/<category>/<name>/metadata.json` | `npm run check:library` |
| `engine.json` | `library/gamedna/engines/<engine>/engine.json` | `npm run check:library` |
| `genre.md` | `library/gamedna/genres/<genre>.md` | `npm run check:library` |
| `role.md` | `library/gamedna/agents/<role>.md` | `npm run check:library` |
| `host-adapter.mjs` | `integrations/<host>/adapter.mjs` | `npm test` (installer tests) |
| `evaluation-case.md` | `evaluations/<suite>/cases/<id>.md` | `npm run check:eval` for the dataset form |
