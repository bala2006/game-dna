# <span style="color:#B84D73">🧬 Extending GameDNA</span>

A contributor can add a skill, a role, an engine profile, a genre, a module or a host by following one procedure. None of these needs a host file edited by hand, because the host output is generated.

Reading key:

| Symbol | Meaning |
|---|---|
| 🤝 | Contribution steps |
| 🧪 | Checks |
| 🎯 | Rules that apply to every change |

## <span style="color:#B84D73">🤝 1. Add a skill</span>

1. Pick a category and create `library/gamedna/skills/<category>/<name>/SKILL.md`. Follow `docs/SKILL-SYSTEM.md`.
2. Set `metadata.owner` to a role that lists the skill in its role file, and add the skill to that role's `skills` list.
3. Add a `references/` file only when the guide is too long for one page.
4. Run `npm run build:registry`, then `npm run check:knowledge`, then `npm run check:registry`.
5. Run `npm run build:distributions`, then `npm run check:distributions`. Commit the generated files.

## <span style="color:#B84D73">🤝 2. Add an engine profile</span>

Create `library/gamedna/engines/<engine>/` with `engine.json` and `profile.md`. Set the status honestly. Use `reference-tested` only with evidence paths that exist. Use `unknown` for guidance without tests.

## <span style="color:#B84D73">🤝 3. Add a role</span>

Create `library/gamedna/agents/<role>.md` with the required frontmatter and sections. Add the role id to `library.json`. Do not name a host or a host tool in the role text. Run the three generators and checks, as in step 4 of section 1.

## <span style="color:#B84D73">🧪 4. Add a host</span>

Create `integrations/<host>/adapter.mjs`. Register it in `integrations/index.mjs`. Add a test that installs into a temporary folder. Document the host's locations and discovery behavior in `docs/HOST-INTEGRATIONS.md`, with the source you checked.

## <span style="color:#B84D73">🎯 5. Rules for every change</span>

- Do not copy text from other projects. Record any inspiration in `docs/ORIGINALITY.md`.
- Pin exact dependency versions and record each new one in `docs/DEPENDENCY_INVENTORY.md`.
- Game rules use seeded randomness and fixed-step simulation. No `Math.random()` and no clock reads in rules.
- A claim of support needs evidence in the repository. Without it, mark the claim as unverified.
