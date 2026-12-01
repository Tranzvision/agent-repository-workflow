# Design it twice

Use this parallel sub-agent pattern when the user wants to explore alternative interfaces for a chosen deepening candidate. It is based on "Design It Twice" (Ousterhout): your first idea is unlikely to be the best one.

Use the vocabulary in `./SKILL.md`: **module**, **interface**, **seam**, **adapter**, **leverage**.

## Process

### 1. Frame the problem space

Before asking collaborators to work, write a user-facing problem-space note for the chosen candidate:

- The constraints any new interface would need to satisfy
- The dependencies it would rely on, and which category each falls into (see `./DEEPENING.md`)
- A rough illustrative code sketch to make the constraints concrete (not a proposal, only grounding)

Show this to the user, then move to step 2. While the collaborators work in parallel, the user reads and thinks.

### 2. Allocate collaborators

The Main Agent creates or reuses at least three collaborators, within the capacity and task-allocation rules in `docs/agents/subagent-allocation.md`. If you are a sub-agent, ask the Main Agent for collaborators and wait for your assigned identity and scope. Each collaborator must produce a **radically different** interface for the deepened module.

Give each sub-agent its own technical brief (file paths, coupling details, the dependency categories from `./DEEPENING.md`, what sits behind the seam). This brief is separate from the user-facing problem-space note of step 1. Give each agent a different design constraint:

- Agent 1: "Minimise the interface, at most 1 to 3 entry points. Maximise the leverage of each entry point."
- Agent 2: "Maximise flexibility, supporting many use cases and extension."
- Agent 3: "Optimise for the most common caller, so the default case is effortless."
- Agent 4 (if applicable): "Design the cross-seam dependency around ports and adapters."

Include the vocabulary of `./SKILL.md` and the terms of CONTEXT.md in the brief, so each sub-agent names things consistently with the architecture language and the project's domain language.

Each sub-agent outputs:

1. The interface (types, methods, parameters, and invariants, ordering, error modes)
2. A usage example showing how a caller uses it
3. What the implementation hides behind the seam
4. The dependency strategy and adapters (see `./DEEPENING.md`)
5. Trade-offs: where the leverage is high, and where it is weak

### 3. Present and compare

Present the designs one at a time so the user can digest each, then compare them in prose. Compare by **depth** (leverage at the interface), **locality** (where change concentrates), and **seam placement**.

After the comparison, give your own recommendation: which design you think is strongest, and why. If elements of different designs combine well, propose a hybrid. Take a clear position: the user wants strong judgement, not a menu.
