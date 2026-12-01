---
description: Keep questioning to refine a plan or design, and record the terms and architecture decisions confirmed during the discussion.
name: grill-with-docs
disable-model-invocation: true
---

Use `$grilling` to organize the discussion, and `$domain-modeling` to work out the domain model and record what has been confirmed.

Once the user explicitly confirms a term or a decision, before sending the next round of questions you may prepare a documentation change that records only that confirmed item. The change must not depend on decisions that are still open. Before writing, follow the `docs/agents/agent-writes.md` rules and the `rule-and-design-changes` Skill. The document types and the conditions for recording are owned by `domain-modeling`.

These discussion records may be prepared before overall consensus. Implementation of the plan under discussion still waits for the user's confirmation of overall consensus.
