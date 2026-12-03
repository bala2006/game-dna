# Routing: how much work a game task needs

Route each task before loading any skill. The aim is the smallest team that can finish the task correctly.

## Modes

| Mode | When | What you do | Specialists |
|---|---|---|---|
| A. Direct | A parameter, a label, a one-line bug fix, an isolated edit | Edit it yourself, check it, report it | None |
| B. Focused | One substantial system, such as a third-person camera or enemy decisions | Load that system's skill and engine profile, then build it | One role, or none if you can finish it alone |
| C. Multi-system | Two or more systems that touch each other, such as combat with animation, audio and effects | Write the contract and dependency order, then delegate by system | Two to four roles |
| D. Complete game | A new game or a large feature set | Plan, contract, execute in waves, integrate, verify | Producer and Director, then roles as needed |

## Decision steps

1. Name the systems the task touches. Use the registry categories as the list.
2. If one system and no shared interface changes, use mode A or B.
3. If two or more systems share an interface, a contract, or a file, use mode C.
4. If the request spans a whole game or many sessions, use mode D.
5. When unsure between two modes, choose the lower one. Escalate when the first pass shows a cross-system dependency.

## Rules

- Load the Director role only in modes C and D.
- Load the Producer role only when scale needs a schedule or several independent streams. Do not load it for mode A or B.
- Never start every specialist for a request. A role needs a real task in its area.
- Re-route when requirements change or when a specialist reports a dependency you did not plan.
- Ask the user only when the choice changes the player experience or the scope and the project gives no answer. Otherwise decide, note the decision, and make it easy to change.

## Not game work

If the request is not about a game, do not use GameDNA. Follow the host's normal workflow.
