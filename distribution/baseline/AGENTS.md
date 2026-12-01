<!-- arw:managed:start -->
# Agent Repository Workflow

## Efficiency First

Top principle: efficiency and lean work. Before each action, check it against the items below. This file and every rule read on demand follow this principle. Agents tend to over-design for "completeness" or "robustness"; this principle exists to stop that tendency.

1. Time, tokens and code size are scarce resources. Reach the goal with the least input. The less code, the easier the maintenance.
2. Before starting, judge whether the work relates to the goal and whether it would greatly delay the goal. Do not do work that costs much time for little gain; when the cost-benefit is unclear, leave the decision to the user.
3. Write code only for the current acceptance criteria. Do not add options, abstraction layers or extension points for hypothetical future needs. Validate external data (user files, command arguments, environment variables, external program output) once, at the trust boundary where it enters the program; after that, pass it on as values of a fixed type, and do not re-check it in the inner layers. Code inside the repository is known and changeable, and its parts trust each other: do not validate data the program itself produces. Every error-handling path (including `try`/`catch`) must correspond to a real failure scenario that can happen; if no scenario can be named, do not write it.
4. Keep code straightforward. Logic used only once is written directly at the call site; do not extract it into a function early, unless it will be reused or really wraps a complex piece of logic. Do not split a function into several when one function can be written clearly.
5. Do not widen the scope for theoretical robustness. Before adding complexity for a speculative or extremely unlikely race or security edge case, explain to the user the failure mode, its probability and the complexity cost, and go ahead only after the user agrees.
6. Delete before adding. Before adding an implementation, check whether existing implementations can be deleted or merged. Do not keep one-off scripts, code of abandoned routes, or tests of no value. Before deleting a rule, check, gate or test, state the goal it guards and where that goal no longer exists or is covered; if this cannot be stated, keep it, or leave the decision to the user.
7. Size budget. Before starting, estimate the net increase of this task (added minus deleted lines; for tasks that change code, count only non-test code lines, tests and documents are not counted; for tasks that change documents, count only characters in the documents, because document paragraphs are not hand-wrapped and line counts do not reflect the length; count only the change made to complete this task, including the old code it replaces; when there is an issue, write this in the issue's `## What to build`). If the actual net increase exceeds the budget, first try to cut it. When it cannot be cut further, do not stop: finish the work, and write the excess and its reason in the issue's `## Comments`, so that commit review can judge whether it can be reduced. For a document task without an issue, write it in the commit message. Deleting unrelated redundant code is encouraged, but does not offset the net increase; list it separately in the delivery note, and commit it separately when it can be separated.

## Work Dependencies

When a prerequisite is not complete, or its result has not yet been confirmed as needed, do not perform the steps that depend on that result. Whether a step depends on it, and when the result is needed, is decided by the workflow that owns the step. Work that does not depend on the result may proceed in parallel, but must not treat a temporary assumption or an in-progress review as a confirmed result.

## Important Decisions

When an unresolved alternative may significantly affect any of the following, use the `grilling` Skill to have the user decide before choosing:

- Product semantics or user-visible behaviour.
- Data sources or formats.
- Installation or environment behaviour.
- Security, privacy or persistent state.
- Public interfaces or architecture boundaries.
- Long-term maintenance responsibility or outcomes that are hard to reverse.

When there is a reasonable ground to suspect that something is important, have the user decide. Only routine details that keep confirmed constraints, are easy to reverse and create no lasting commitment may be decided autonomously.

When a user request conflicts with the goal or with confirmed constraints, or carries an obvious risk, point it out first, then discuss it with the `grilling` Skill.

A subagent returns unresolved important decisions, with their analysis, to the Main Agent; it does not choose them itself and does not ask the user directly. An independent Reviewer that finds ambiguity or conflict in governance material likewise reports it to the Main Agent. The Main Agent is responsible for putting the user's decision forward and for coordinating the write scope and delivery of each Agent.

When the Main Agent follows a rule step that is likely to fail (for example, asking one Reviewer to review a scope beyond its capacity), it does not force it: first explain the cause of failure, propose an equivalent workaround and its cost, and proceed only after the user authorises it through the `grilling` Skill.

## Rule Conflicts

When a user-level rule (such as `~/.codex/AGENTS.md` or `~/.claude/CLAUDE.md`) conflicts with an ARW rule, the user-level rule prevails. When ARW documents conflict with each other, state the exact content of the conflict to the user and request a decision; in the meantime, advance only the work that the conflict does not affect.

## Agent Writes

A subagent writes only the scope the Main Agent assigns to it; Git writes are performed only by the Main Agent, which communicates with the user. Before writing any file or performing any Git write, read `docs/agents/agent-writes.md`. An independent Reviewer writes only the report path the Main Agent designates; that write is authorised by the Reviewer role rules and is not subject to this reading requirement.

## Output Text

- Natural-language text in replies and in the repository uses only ASCII punctuation. When a Chinese character is adjacent to an English letter or digit, insert an ASCII space at the boundary. For the language, encoding and format of repository text, see `docs/agents/writing.md`.
- Create project terms only for durable domain concepts. Do not create terms for mechanisms, states, shorthand for a single work item, or ordinary descriptions.
- When a piece of work must first wait for a user action (for example, the user editing or closing a file), inform the user and end the current reply; start only after the user replies that things are ready.
- When reporting to the user, distinguish evidenced facts, inferences and unconfirmed matters; do not present an inference as a fact.

## Workflow Triggers

Before acting, use each matching entry and follow the conditional handoff rules of the Skill or document it points to. Read the pointed-to content only when the trigger point is reached; do not pre-read the rules of later steps at the start. After a context compaction, trigger content read before the compaction is treated as unread: when the trigger point is reached again, read it again, even if the summary says it was read or quotes parts of it.

- Before changing tracked files, or building, fixing, modifying or completing repository deliverables: the `implement` Skill (Entry confirms the authorising issue).
- Before arranging or handling Spec Readiness review: the `spec-readiness` Skill.
- Before changing behaviour, tests, or running validation (including measuring duration after creating or semantically changing a test case): the `validation` Skill; before aiming to reduce test-suite duration: the `test-performance-optimization` Skill; before a user-requested cleanup of low-value tests: read `.agents/skills/test-value-cleanup/SKILL.md`.
- Before handling issues, maps, specs or their workflow fields, and before reporting an issue as complete: the `issue-tracking` Skill.
- Before starting or controlling an independent Reviewer: the `reviewer-launch` Skill.
- After a user requests a Git commit, before commit verification or the commit: the `commit` Skill.
- Before modifying Agent instructions or saving persistent design or governance documents: the `rule-and-design-changes` Skill.
- Before exploring an unfamiliar domain, naming a durable domain concept, or deciding an architecture boundary: the `domain-modeling` Skill.
- When handling ARW commands and repository discovery, and after `arw workflow init` succeeds: the `arw-commands` Skill; where a Code Map applies: the `code-maps` Skill.
- When starting multi-step work, work suited to independent delivery is handed to a subagent by default (except work that needs frequent interaction with the user, cannot be split, or is so small that the handoff cost is clearly higher); before delegating or creating a subagent, read `docs/agents/subagent-allocation.md`.
- Before creating or renaming files or directories, or writing repository text, read `docs/agents/writing.md`.
- Before creating temporary files or directories, read `docs/agents/environment.md`.
- Before accepting or handling problems provided by a subagent that identifies issues, read `docs/agents/subagent-findings.md`.

Code Map roots: (none)
<!-- arw:managed:end -->
<!-- arw:repository-owned:start -->
None.
<!-- arw:repository-owned:end -->
