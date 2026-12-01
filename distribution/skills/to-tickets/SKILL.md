---
description: Split a plan, spec or the current conversation into a set of vertical-slice issues, each declaring its blocking relations, and write them into the current effort's issues directory.
name: to-tickets
disable-model-invocation: true
---

# Ticket splitting

Split a plan, spec or the current conversation into a set of vertical-slice issues, each declaring which other issues block it. Before writing, follow `docs/agents/subagent-allocation.md` and `docs/agents/agent-writes.md`.

## Process

### 1. Gather context

Use the information already in the conversation. When the user passes a spec or issue path, read its full body.

### 2. Explore the codebase

If you have not yet explored, investigate the current state of the codebase. Use the project glossary vocabulary in issue titles and bodies, and follow the ADRs of the areas involved. Schedule any preparatory refactoring that makes the implementation easier before the remaining slices.

### 3. Draft vertical slices

- Each slice covers one narrow but complete path through every layer (data schema, API, UI and tests), not only a single layer.
- A completed slice can be demonstrated or verified on its own and fits within one new context window.
- Prefer coarse granularity over fine. Every implementation issue carries its own Spec Readiness and commit review overhead (except issues that only change rules and docs; a behaviour-preserving refactoring issue has no Spec Readiness overhead, see the `implement` Skill). An issue that is too small makes the review overhead exceed the change itself. Merge rules are in the Issue concurrency section of `docs/agents/agent-writes.md`; split only when the work exceeds one context window, or when it must be verified or rolled back independently.

For each issue, state its blocking relations: the other issues that must be completed first. An issue with no blockers can start immediately.

Large-scope refactoring is the exception to vertical slicing. A single mechanical change, such as renaming a column or changing the type of a shared identifier, may break a large number of call sites across the codebase at once, so that no single vertical slice can pass its tests. In that case schedule the work in this order:

1. Expand: add the new form and keep the old form, so existing calls are unaffected.
2. Migrate: migrate call sites in batches by impact area, for example by package or directory. Each batch is one issue that depends on the expand step, and it uses the old form that is still present so that each batch can pass the verification required by the `validation` Skill.
3. Contract: one issue that depends on all migration batches deletes the old form once no caller uses it.

If a migration batch cannot pass verification on its own, merge it with the adjacent batch into one issue rather than deferring all verification to the end.

### 4. Confirm with the user

Show the proposed split as a numbered list. For each issue, state:

- **Title**: a short descriptive title.
- **Blocked by**: the issues that must be completed first.
- **What it delivers**: the end-to-end behaviour delivered, from the user's perspective.

Ask whether the granularity is right, whether each blocking relation really blocks that issue, and whether any issues should be merged or split. Iterate until the user approves the split.

### 5. Write the issues

Write the issues into the effort the conversation has already established; when a new effort is needed, create it per the `issue-tracking` Skill. Each issue is one file; its path, number and structure follow the `issue-tracking` Skill, numbered in dependency order. The H1 is a descriptive title in the user's document language; the H2 headings below stay in English, and the body avoids the file paths and code snippets that `../to-spec/SKILL.md` prohibits.

```markdown
# <issue title>

Status: ready-for-agent

## What to build

Describe the end-to-end behaviour this issue implements, from the user's perspective, not as a list of implementation layers.

## Acceptance criteria

- [ ] Criterion 1
- [ ] Criterion 2

## Blocked by

- <number> - <title>
```

When there are no blockers, `## Blocked by` says exactly `- None - can start immediately`.

For how to write `## What to build` and the acceptance criteria (written to the final state, checked against the user's own words), see the Issue structure section of `../issue-tracking/SKILL.md`.
