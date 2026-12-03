# Integration: reuse, port and combine

Integration joins finished parts into a playable game and proves the joins work. Reuse existing code first. Port only when reuse does not fit.

## Reuse decision

1. Search `registry/modules.json` for a module that solves the problem.
2. Read the module's guide and its public interface. Check its units, axes and assumptions against the project's contract.
3. Use it as is when the behavior matches. Wrap it in the game when the game needs extra rules. Do not copy the module into the game and edit the copy unless the change is meant for every user.
4. Port it when the project's language or engine cannot use it directly. Follow the porting checklist below.
5. Write new code only when no module fits. Keep it deterministic and test it.

## Porting checklist

A translated implementation must behave the same. Matching syntax is not enough. Check each item in the target engine:

- Coordinate system, handedness and up axis.
- Units and scale.
- Time-step semantics, and whether the update runs in a fixed step or a variable one.
- Update lifecycle and the order of systems within a frame.
- Vector and quaternion conventions, including multiplication order.
- Floating-point behavior and the seeded random source.
- Memory ownership, pooling and disposal.
- The engine's native collision queries and their result types.
- Threading restrictions. Many engines require scene access on the main thread.
- The engine's own components that already do the job reliably. Prefer them to hand-written versions.

Validate the port with the shared fixtures for the module, and with the module's behavioral tests translated to the target language.

## Joining systems

- Connect systems through the typed interfaces in the contract, not through each other's internals.
- Route events through the declared event names. An undeclared event is a defect.
- Keep one owner for each state field. Two writers on one field is a defect even when the result looks right.
- After joining, run the whole game's checks, not only the new system's checks.

## Reporting

Say what was reused, what was ported, and what was written new. For ports, say which checks passed in the target engine and which checks could not run there.
