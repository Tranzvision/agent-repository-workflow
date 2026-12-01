---
description: "Build, fix, change or complete the repository deliverable from one implementation issue and its applicable spec. Use when the user asks to actually change code, tests or docs; before any change to a tracked file (including Wayfinder issue handling and initial planning records), confirm authorization from its Entry here. Read-only diagnosis, review, research and grilling do not trigger it."
name: implement
---

# Implement

First check the root `AGENTS.md` highest principle of efficiency and minimalism: deliver only what the current acceptance criteria require, using the least time, tokens and code; delete before you add; do not widen the scope for speculative robustness.

Proceed in the order Entry, Preparation, Implementation, Validation, Completion. When a condition of a phase stops holding, go back to the phase that owns that condition.

## Entry

1. Find the issue that authorizes this work. Use the path or ID already identified in the conversation first, resolve it to `.scratch/<NNNN>-<effort-slug>/issues/<NN>-<issue-slug>.md`, check that it still matches the requested work, and state the issue title before starting. Otherwise search all issues in the current repository. When there is no match or more than one reasonable match, ask the user to specify; do not choose or create the implementation scope on the user's behalf. Exception: a change that only touches Agent rules and documents (scope in the non-implementation workflow of the `commit` Skill) may proceed without an issue, when the user request or the repository workflow authorizes it, and is committed under that workflow's no-issue rules. An urgent fix (blocking an ongoing release verification, or the user explicitly asks for an immediate fix) may change the implementation first, when the user has confirmed that no governance design is needed and it becomes a single-issue effort on its own; before the implementation commit, create the issue and exception record, and write one line in `## Comments` stating which case applies.
2. Confirm the file structure and record types per the `issue-tracking` Skill, then decide authorization by type:
   - An implementation issue authorizes changes to tracked files only when it directly covers the requested scope, uses `Status: ready-for-agent`, and every blocking item has reached its applicable terminal state. `Status: ready-for-human` does not authorize Agent implementation.
   - An Application Source Issue never authorizes local implementation; association and synchronization content is changed only by the Application and JIRA workflows.
   - A Wayfinder issue is claimed with `Status: claimed`; its recorded problems are authorized for handling only after every blocking item is `Status: resolved`. `claimed` and `resolved` are not implementation issue states.
   - Authorization of an initial planning record allows only creating or updating the planning artifacts that its governing Skill authorizes; it does not authorize production code, tests or unrelated docs.
3. Mechanical support changes that the issue needs in order to complete, and that add no behaviour, rule, public contract or architecture decision, may stay within this issue. Any other new requirement is first recorded through the issue workflow and authorized; do not silently widen the issue.
4. Read the issue and its effort spec (if any) in full. Read them again in full when a new Agent takes over, after an interruption or resumption, or when any byte of the spec changes.
5. An issue that changes only Agent rules and documents is not scheduled for readiness review, and its terminal state is also committed under that workflow. An issue that delivers only a behaviour-preserving refactor is likewise not scheduled for readiness review, provided that all of the following hold: it only deletes dead code or unreachable branches, or merges exactly identical duplicate implementations; command output, the public Interface, error results and persistent state are unchanged; Module responsibility, Interface, Seam, dependency direction, authoritative source or data flow are not changed; and long-term specs are not changed. `## What to build` contains a paragraph starting with `行为保持重构例外:` that restates these four conditions, so that the commit review Gate 1 checks them. Commit review runs as usual and serves as the backstop; the terminal state is reached only through the implementation commit, and when there is no readiness record at commit time, `arw spec-readiness verify --subject-only` is not run. Changes that fail these conditions are not put into this issue; create another issue and schedule its readiness review per the `spec-readiness` Skill. Every other implementation issue is scheduled for readiness review per the `spec-readiness` Skill; before the first change to this issue's implementation files, run `arw spec-readiness verify --issue issue:<NNNN>:<NN>` and get `0`, otherwise do not start implementation (except an issue that generates an exception record per `../spec-readiness/exception-workflow.md`); when it is stale, re-review incrementally per the `spec-readiness` Skill. The scope of implementation files and the meaning of "implementation has started" are defined in the Authorization timing section of the `spec-readiness` Skill; after implementation has started, the full verification is not rerun.

## Preparation

1. Decide the division of work per `docs/agents/subagent-allocation.md`; prepare the recovery baseline and the exact write scope per `docs/agents/agent-writes.md`.
2. Apply every matching Workflow Trigger in the root `AGENTS.md`. When an important decision is unresolved, handle it per `Important Decisions` before continuing.

## Implementation

Deliver what the issue authorizes, using `$tdd` where it applies. The Testing Decisions of the spec and the validation boundaries written in the issue are treated as Seams already confirmed with the user (checked in step 3 of `to-spec`); they are not confirmed one by one again under `$tdd`. When authorization or context stops holding, go back to Entry; when division of work or write scope changes, go back to Preparation.

## Validation

Validate the completed result per the `validation` Skill. When a fix needs new authorization, go back to Entry; when it needs re-preparation, go back to Preparation; when only the deliverable needs changing, go back to Implementation.

## Completion

1. Check the acceptance criteria per the `issue-tracking` Skill, record the completion evidence and update the status.
2. Once the acceptance criteria are met, the necessary validation has succeeded, and the records and status are updated, the implementation flow ends.
