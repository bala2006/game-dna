# <span style="color:#B84D73">🧬 GameDNA workflow</span>

This page shows what happens from a user's request to a verified game. The steps match the library's orchestration files, so the agent follows the same procedure as this page.

Reading key:

| Symbol | Meaning |
|---|---|
| 🧠 | Knowledge activation |
| 🎬 | Director |
| 👥 | Specialist agents |
| 📐 | Game Contracts |
| 🧪 | Verification |

## <span style="color:#B84D73">🧠 1. Activation</span>

The host activates GameDNA when a request is about game work. The root skill sets out the procedure. A request about another kind of software does not activate it, so the host works as usual.

## <span style="color:#B84D73">🧭 2. Route the task</span>

The agent classifies the task with `orchestration/routing.md`. Direct edits need no specialist. One system needs one specialist. Several systems, or a whole game, need the Director, with the Producer when a schedule is needed.

```mermaid
flowchart TD
  A["Game request"] --> B["Find the engine"]
  B --> C{"Size of the task"}
  C -->|"One value or one edit"| D["Direct edit"]
  C -->|"One system"| E["One specialist"]
  C -->|"Several systems or a whole game"| F["Director plan"]
  F --> G["Contracts and dependency order"]
  G --> H["Specialists in waves"]
  D --> I["Verify"]
  E --> I
  H --> I
  I --> J["Report what was and was not verified"]
  classDef kiro fill:#6B2038,stroke:#6B2038,color:#FAF7F2
  classDef gd fill:#E7DCCB,stroke:#6B2038,color:#242424
  classDef game fill:#FAF7F2,stroke:#9A7B5F,color:#242424
  class A game
  class B,C,D,E,F,G,H,I,J gd
```

## <span style="color:#B84D73">📐 3. Contracts before parallel work</span>

When two or more roles write code, the Director writes the contract first. The contract records the units, axes, timestep, update order, state owners, action names, budgets and event names. Roles read the contract and never change it.

## <span style="color:#B84D73">🧪 4. Verify and deliver</span>

Each change runs the strongest check the environment allows: typecheck, unit tests, scenario tests, then a browser or engine run. The report lists each check and its result, and it lists every check that was not run. A passing build alone does not count as proof that a mechanic works.
