---
name: <skill-name>
description: <One or two sentences on what the skill decides and when it is needed, ending with a "Not for <neighbor> (<skill>)" clause. 100 to 330 characters.>
license: MIT
metadata:
  owner: <role-id>
  topics: <topics only this skill owns, comma-separated>
  engines: portable
  kit: <kit/module, comma-separated, each a real export>
---

# <Title>

## Scope
What this skill owns, then which neighboring skills own the rest, each with its condition.

## Decisions
The choices that matter, with numbers where they exist, and the invariants that must hold.

## Mistakes
Specific failure modes and how to recognize them.

## Reuse
The modules that already solve part of the problem, with the exact exports to call.

## Engines
One line per supported engine, pointing at its profile.

## Verify
The checks that prove the work.
