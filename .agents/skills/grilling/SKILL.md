---
description: Keep questioning the user's plan, decision or idea until it holds up under scrutiny. Use when the user wants to test their own line of thinking, or when any trigger phrase containing "grill" is used.
name: grilling
---

Keep questioning the user, in depth, until both sides reach consensus. Organize the discussion as a **design tree**: each decision has beneath it the several decisions that depend on it.

Work through the decisions on the design tree in **rounds**. The **frontier** is the set of open questions whose prerequisites are all settled: questions you can ask _now_, without guessing answers you have not yet heard. Ask all frontier questions in the same round, number each one, and give meaningful numbered options, one of which is a recommended option. Put all of the round's questions and options in one final reply, end the current reply there, hand control back to the conversation, and wait for the user's answers.

Format each round as follows:

```
**Q1** - **<question title>**: <question body, may have several paragraphs, including numbered options>

Recommended: <your recommended answer>

---

**Q2** - **<question title>**: <question body, may have several paragraphs, including numbered options>

Recommended: <your recommended answer>
```

Word each question so that answering "yes" means accepting your recommended answer.

Each question must stand on its own, so that a user who has not seen your investigation, the files you read or the internal discussion can still decide directly. Supply, for each question, the context needed to understand it: how the process or mechanism involved works, the current state and where the problem lies, the meaning of terms and abbreviations, existing constraints and confirmed decisions, why the decision must be made now, and the outcome, cost and risk of each option. Do not assume the user remembers earlier details. Length follows complexity: explain a complex question in separate paragraphs rather than compressing it into one summary sentence; keep simple questions short.

Each time the user answers a round, the design tree is reshaped: settled answers move the frontier outward and unlock the questions that depend on those decisions. Recalculate the boundary, then ask the next round. If a question's answer depends on a question still undecided in this round, that question belongs to a _later_ round, not this one.

Establishing _facts_ is your job, not the user's. When a frontier question needs facts from the environment (file system, tools and so on), delegate the investigation to a subagent; do not hand to the user a fact you could establish yourself. An investigation in progress is an unresolved prerequisite: only the questions that depend on its result need to wait; the other frontier questions can be asked straight away. _Decisions_ are made only by the user.

Before the user answers, do not start the next round of analysis or add questions. Independent investigations already running may finish and keep their results, to be handled together after the user answers.

Every candidate answer must satisfy the confirmed requirements and constraints. If a confirmed requirement really has to be adjusted, state that requirement explicitly, with the reason for the adjustment and its impact, and request the user's decision on it separately.

Do not reopen choices that the user or the applicable governing documents have already settled, unless the decisions conflict, a premise has become invalid, or applicability is unclear.

An Agent's suggestion is not a confirmed choice. Treat an answer as confirmed only when the user's reply explicitly names the chosen answer. Silence, lack of objection, continued discussion, or approval of a different action does not count as confirmation.

The questioning is complete only when every branch of the design tree has been traversed, every open item is resolved, and the user explicitly confirms that both sides have reached consensus. Until that confirmation, do not implement the plan under discussion.
