# Delegation: packets, results and limits

Delegate only when the routing in `routing.md` calls for it. Each delegated task is a packet. Each specialist returns a short result. Nothing else passes between agents.

## When to delegate

- The task needs a role's skills and the work is large enough that loading them costs more than the handoff.
- The work is independent of other running work, or its dependencies are already done.
- The task has observable acceptance checks.

Do not delegate a one-line edit, a read-only question you can answer from a file, or a task whose owned paths another running task already uses.

## Packet

Send the packet as the specialist's task. Keep it near 150 to 500 tokens. Point at files instead of pasting them.

```yaml
taskId: vehicle-handling-001
role: simulation-engineer
objective: Responsive arcade driving that holds the road at 50 m/s
project:
  engine: threejs              # from orchestration/engine-detection.md
  language: typescript         # the language the project uses
  engineVersion: 0.170.0       # detected from the project, never assumed
libraryRoot: resolved-by-host   # absolute path to the directory that holds SKILL.md
skills: [fixed-step-simulation, vehicle-dynamics]
modules: [physics, vehicle]
contracts: [.gamedna/contract.md, src/contracts.ts]
owned: [src/vehicle/**, tests/vehicle/**]
read: [src/contracts.ts, src/track.ts]
interfaces:
  input: VehicleInput
  output: VehicleState used by the camera and HUD
constraints:
  - Preserve the existing player interface
  - Do not modify unrelated systems
acceptance:
  - 0 to 100 km/h in 3 to 5 s on flat road
  - braking from top speed stops within 60 m
  - same inputs and seed give the same state (test)
```

Packet rules:

- One packet per system. Do not split one system across two roles.
- `owned` must not overlap another packet that runs at the same time.
- Acceptance checks are observable: a test, a measurement or a browser check. "Feels good" is not one. Translate it into numbers from the role's skill.
- Name the interfaces that already exist and the ones the specialist must create.
- Give the specialist only the skills it needs. It may load more when a decision requires it.

## Result

Ask for this shape, near 100 to 300 tokens:

```yaml
taskId: vehicle-handling-001
status: done | partial | blocked
changed: [src/vehicle/physics.ts, tests/vehicle/physics.test.ts]
publicApi: stepCar(state, input, dt) in src/vehicle/physics.ts
decisions: [drift keeps 0.9 of lateral speed]
contractDeviations: none
verified: [npx vitest --run tests/vehicle, 12 passed]
unverified: [feel on touch devices]
blockers: none
dependencyRequests: [needs camera follow target from interaction-engineer]
```

No reasoning transcripts and no full file contents in the result.

## Ownership

- Each writable path has one owner at a time.
- Shared files such as the entry point, the contract files and the package manifest belong to the Director. Specialists propose changes to them in their result.
- A specialist that needs a file outside `owned` stops that part and reports the file in `dependencyRequests`. It does not write the file.
- When two tasks must edit the same file, run them in sequence, or give each one its own Git worktree and merge the results afterwards.
- After each task, check the writes against `owned`. A write outside scope is a defect to resolve before integration. `scripts/scope-check.mjs` performs this check in a project that uses the packet format.

## Concurrency

Run tasks in parallel only when their `owned` paths are disjoint and their dependencies are done. Read-only work such as exploration, test runs and log review parallelizes well. Parallel writes need more care because agents can conflict.

## Reuse or start fresh

Resume the same specialist when it holds state that is expensive to rebuild, such as uncommitted work or a running investigation. Start a fresh specialist for unrelated work. Do trivial follow-ups yourself.

## Independent review

Ask the Quality Engineer to review when a change touches game rules, collision, saves, determinism or several systems at once. Skip review for presentation-only changes and one-line fixes.

## Host without subagents

Run the roles one after another. Load only each role's skills and close one role's context before opening the next. Report that the roles shared one context, so the review is not isolated.

## Host with generic subagents only

When named role agents are unavailable, delegate through the host's generic native subagent mechanism. Include the resolved library root, role definition path and bounded packet; instruct the subagent to read only that role and the relevant guides. Do not invent a tool or claim isolation if the host has none.
