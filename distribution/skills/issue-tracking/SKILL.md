---
description: Use when reading, creating or updating effort, issue, map, spec and their workflow fields (Status, triage labels, completion records) in the local tracker; also use before reporting an issue as complete.
name: issue-tracking
---

# Issue Tracking

The local tracker stores every ARW Artifact in `.scratch` under the root of the nearest Git working tree, and never falls back to an outer repository. The document language of an Artifact follows `docs/agents/writing.md`; exact tracker fields, status values, commands, paths, identifiers and established names are kept as they are.

Before creating an effort, issue, map, spec, assigning or changing a number, or working on a Wayfinder map, read `./artifact-model.md` first (the numbering model and Wayfinding).

## Issue structure

The first thing after rendering is the H1.

- Implementation issue: the first paragraph after the H1 is `Status:`; do not add `Type:`. The body then has the level-2 sections `## What to build` and `## Acceptance criteria` in that order, without demoting them to deeper headings, followed by `## Blocked by`, which contains only bullets; when nothing blocks it, write `- None - can start immediately`. `## What to build` may refer to spec sections; such references are not checked mechanically. Every implementation issue states the expected validation and the relevant edge cases. `## What to build` and the acceptance criteria are written to the final state the user's request asks for, not only its first step; after writing them, check them against the user's words and confirm each request item has a matching acceptance criterion.
- Application Source Issue: follows the implementation issue structure, identified by the exact `Module implementation issue:` link field. It mirrors the Module state; the state comes only from Application synchronization. It does not perform local implementation, Spec Readiness, validation or Commit Audit, and adds no local completion evidence.
- Wayfinder issue: after the H1, use `Type:`, with optional `Status:` and `Blocked by:` metadata; the body uses `##### Question`. Here `Type:` is a Wayfinder field.

When protected content of a published Module implementation issue has a real problem that stops the agreed scope from proceeding, explain the problem and request the user's authorization for an exact correction. Once authorized, follow only `../application-workflow/references/module-correction.md`; do not change, or suggest changing, the linked Application issue.

Acceptance criteria must not include items conditional on facts that come only after the commit (Commit Audit passing, the commit itself, the commit number, a push) or on the results of other reviews; the `commit` workflow guarantees those, and the expected validation records them.

When an acceptance item requires a judgement that classifies natural-language wording (matching by regular expression, keyword or word list), list a finite set of positive and negative examples (written in the acceptance item, or pointing to the test that lists them). Acceptance is judged only against the listed examples; do not write open conditions such as "any ... phrasing" or "do not report ordinary items".

## Triage labels

Use these values when reading or updating triage state:

- `needs-triage`: needs maintainer evaluation.
- `needs-info`: needs more information from the reporter.
- `ready-for-agent`: the work is defined enough for an Agent.
- `ready-for-human`: the work needs the user to act or to judge.
- `wontfix`: the request will not be handled.

## Issue lifecycle

- The issue's terminal state is independent of Commit Audit: an implementation issue may reach `completed`, an Application Source Issue may mirror `completed | wontfix`, a Wayfinder issue may reach `resolved`; none of them needs an audit companion file.
- Implementation completion evidence is written under the exact `## Validation` heading and must not be empty; other headings do not satisfy the lifecycle requirement. A Wayfinder issue records the resolution evidence it needs, and its state is updated only when the work is actually complete.
- When a `code-review` result has been obtained and `Status` or acceptance ticks are recorded afterwards, judge whether the result is still valid under the Completion records section of `../code-review/result-reuse.md`; after `prepare` for a commit review these fields must not be changed again, see the `commit` Skill.
- Each implementation issue (except behaviour-preserving refactor issues) has its own readiness record at `.scratch/<NNNN>-<effort-slug>/issues/<NN>.spec-readiness.json`. It authorizes only that issue and is not shared through the effort root. For the readiness subject and its invalidation rules, see the `spec-readiness` Skill.

## Issue record sections

`## Validation` holds the actual commands, tests, file locations and results that match the current acceptance items; `## Comments` holds, at the bottom of the issue, the discussion, review events and conclusions obtained. These two sections are records as a whole:

- They carry no implementation requirements, acceptance conditions or authorized exceptions, and are not an independent authority for passing. The effective requirement and any replacing decision are written into `## What to build` or `## Acceptance criteria`. Once implementation has started, changes that only concern wording, repetition or consistency are handled as stated in the Authorization timing section of `../spec-readiness/SKILL.md`, and recorded in `## Comments` in the `ledger:` format of `../commit/fix-rounds.md`; these two sections are not otherwise changed.
- Their changes do not change the identity of the review object and do not trigger Spec Readiness, Code Standards or a semantic re-review for conformance. After such a change, mechanically check the exact section range, text and evidence location, and confirm that no other implementation, requirement, input or authorization has changed. While a commit-review run is in progress, the working tree may be edited; for the staging point see the `commit` Skill. `Status` and acceptance ticks are not covered by this exception.
- Links do not widen the reviewer's read permission, and a success claim does not replace independent judgement. New failures and counter-evidence must still be handled, and deleting a record does not remove known failures.
- Other workflows' parsing, synchronization, linking and correction contracts for the structured information in records are unchanged.

## Effort reading scope

An Agent has exactly one current effort and may read its complete directory. Before reading another effort, the Main Agent states the exact effort and the purpose, and obtains the user's explicit authorization; the authorization covers the Main Agent and its subagents in the same root session, and is cleared when the effort is switched. This rule governs what the Agent reads, not what a program reads internally; but calling a program to return another effort's content is also the Agent reading it. Checking paths, Git status, file modes and hashes needs no authorization. These rules grant no write or external-operation permission.
