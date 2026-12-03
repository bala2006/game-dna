# Task decomposition: turning a game request into work items

Split work by system boundary, not by file. A system is a set of state and rules that one role can own: movement, camera, enemy decisions, a level, a HUD.

## Steps

1. Write the player experience in one line: who the player is, what they do, what they should feel.
2. List the systems the experience needs. Use the genre profile in `genres/` as a checklist. Keep only the systems this game needs.
3. For each system, note its inputs, outputs, state owner and the units it uses.
4. Mark which systems share an interface. Those pairs need an order or a contract.
5. Assign each system to one role using the table in `agents/`. A system with no fitting role stays with the Director.
6. Write one work item per system. Each item has an objective, a role, owned paths, read paths, interfaces and acceptance checks.

## Size

- A work item fits in one specialist's context with its skills and the packet. If it does not, split the system at a clear interface.
- Do not split a single tight loop, such as one controller's update and its tuning, across roles.
- A work item with more than about five acceptance checks usually hides two systems.

## Output

Keep the plan short. A plan is a list of work items with their roles and dependencies, plus the open risks. Do not write a planning document longer than the work it plans. For small games, a few lines in `.gamedna/contract.md` are enough.
