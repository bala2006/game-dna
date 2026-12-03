# <span style="color:#B84D73">🧬 Skill system</span>

A skill is one area's decisions, written as a guide an agent can follow. In 3.0, skills are guides inside one root skill. The host discovers only the root. Everything else is loaded on demand.

Reading key:

| Symbol | Meaning |
|---|---|
| 📚 | Skill guides |
| 🧠 | Discovery and loading |
| 🧪 | Checks |

## <span style="color:#B84D73">📚 1. Layout</span>

```text
library/gamedna/skills/<category>/<skill>/
  SKILL.md        guide: frontmatter, then Scope, Decisions, Mistakes, Reuse, Engines, Verify
  references/     deeper material, loaded only when SKILL.md points to it
  scripts/        optional, dependency-free helpers
```

There are 12 categories: architecture, game-design, gameplay, simulation, graphics, animation, world-design, interaction, user-experience, audio, optimization and verification. Each has at least one skill.

## <span style="color:#B84D73">🧠 2. Discovery in three levels</span>

1. The host sees the root skill's name and description. Nothing else is listed.
2. The agent reads the registry: the index, then one category file or one query result. `registry/skills.json` holds each skill's description, owner roles, related skills, dependencies and verify summary.
3. The agent opens the one guide a decision needs.

Distributions rename nested `SKILL.md` files to `GUIDE.md`. Hosts that discover every nested `SKILL.md` therefore see only the root.

## <span style="color:#B84D73">📚 3. Frontmatter</span>

| Field | Rule |
|---|---|
| `name` | Equal to the folder name. Lowercase words joined by single hyphens, at most 64 characters. |
| `description` | 100 to 330 characters. States the capability and when to use it, then a `Not for` clause. |
| `license` | Required. |
| `metadata.owner` | A canonical role id, such as `simulation-engineer`. That role must list the skill. |
| `metadata.topics` | Topics only this skill owns. No topic may appear in two skills. |
| `metadata.engines` | Engines the guide covers. |
| `metadata.kit` | Kit modules the guide relies on. Each must be a real package export. |
| `metadata.requires` | Optional. Skills this one depends on. Cycles fail validation. |

## <span style="color:#B84D73">🧪 4. Checks</span>

`npm run check:knowledge` runs the skill rules and compiles every marked code sample. `npm run check:library` checks the root, the registry links, the owners, the dependency cycles and host neutrality. `npm run check:registry` fails when the registry is out of date.
