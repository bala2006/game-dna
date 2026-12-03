# Dependency planning: order the work

Represent work as a directed acyclic graph. A node is a work item. An edge means the target needs the source's interface, numbers or files before it can start.

## Ordering rules

Give interfaces before their users. Even a typed stub counts. Then run the dependents in parallel.

| Before | After |
|---|---|
| Spatial scale and world units | Terrain, levels, assets, cameras |
| Vehicle or character dimensions | Collision shapes, camera mounts, animation |
| Simulation interfaces and state | Camera, HUD, audio, feedback |
| Input action names | Control code, touch layout, prompts |
| Visual contract | Materials, generated assets, effects |
| Event names | HUD, audio, game feel |
| Shared data format | Save system, tools, tests that read it |

## Procedure

1. List the work items and their owned paths.
2. Draw an edge from each provider to each consumer of an interface, number or file.
3. Check for cycles. A cycle means two systems need each other's state. Break it with a stub, a shared contract value, or by moving the shared state to one owner.
4. Group the nodes into waves. A wave holds items whose providers are all finished.
5. Within a wave, run items in parallel only when their owned paths do not overlap.
6. After each wave, integrate and verify before starting the next.

## When the graph changes

- A specialist that discovers a missing dependency reports it in `dependencyRequests`. Add the edge, then reorder the waves.
- A new requirement that changes a contract restarts every item that reads that contract.
- Keep the graph in the plan, not in code. Record only the decisions a later reader needs.
