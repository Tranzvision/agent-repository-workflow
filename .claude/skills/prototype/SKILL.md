---
description: Build a throwaway prototype to answer a design question. Use when the user wants to sanity-check whether a state model or logic feels right, or explore what a UI should look like.
name: prototype
---

# Prototype

A prototype is throwaway code that answers one design question; the question determines its shape. The Main Agent allocates the prototype task and its write scope. Before writing, follow `docs/agents/subagent-allocation.md` and `docs/agents/agent-writes.md`.

The prototype author returns the verified result and any unresolved important decisions to the Main Agent. The author does not merge the prototype into production code on their own, and does not decide the long-term design.

## Pick a branch

Identify the question to answer; it may come from the user's request, the surrounding code, or context the Main Agent provides:

- `Is the logic or state model right?` -> `./LOGIC.md`.
- `How should it look and behave?` -> `./UI.md`.

The two branches produce different artifacts. When the question is genuinely unclear, hand the choices that need the user's decision back to the Main Agent.

## Shared rules

1. Mark it as throwaway from the start. Put the prototype close to the thing it explores, and name it so it is clearly not production code. Throwaway UI routes follow the existing route convention and do not create a new top-level structure.
2. Keep it easy to run. A UI prototype starts with one command from the project's task runner, such as `pnpm <name>`, `python <path>` or `bun <path>`. A logic demo is a single HTML file that can be opened directly.
3. Do not persist by default. State stays in memory. Persistence should be the question the prototype tests, not a precondition for running it. If the question explicitly concerns the database, use a temporary database or local file clearly marked `PROTOTYPE - wipe me`.
4. Do not aim for production completeness. Keep only the error handling needed for the prototype to run; add no tests or abstractions.
5. After every logic operation or variant switch, show the full relevant state so the user can see the change.
6. When the prototype has answered its question, return to the Main Agent the question it solved, the conclusion and the reasons. The Main Agent checks the conclusion, handles any choice that needs user confirmation under the important-decision rules, and arranges for the verified decision to be carried into production code.

   Then keep the prototype itself as a primary source under the matching effort at `.scratch/<NNNN>-<effort-slug>/prototype/<name>/`. The Main Agent records the question and the conclusion in the issue or commit message, and commits the prototype together with the applicable effort record, following the repository's normal flow and the existing commit authorization.
