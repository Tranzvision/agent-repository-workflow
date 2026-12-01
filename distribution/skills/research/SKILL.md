---
description: Investigate a question against high-trust primary sources and capture the findings as a Markdown file in the repo. Use when the user wants a topic researched, docs or API facts gathered, or reading legwork delegated to a background agent.
name: research
---

The Main Agent assigns the research task to a suitable subagent, so the Main Agent can keep handling coordination. Before writing, follow `docs/agents/subagent-allocation.md` and `docs/agents/agent-writes.md`.

Within its assigned scope, the researcher:

1. Investigates the question against primary sources, including official documentation, source code, specifications and first-party APIs; secondary articles do not replace the original material. Every claim is traced to the source that directly provides that fact.
2. Writes the findings directly into one Markdown file, with a source reference for every claim.
3. Uses the repository's existing location for research records. When there is no existing convention, chooses a location that fits the current effort and states the path in the handoff.
4. Returns to the Main Agent the findings, the evidence and any unresolved important decisions. The Main Agent submits important decisions to the user for confirmation.
