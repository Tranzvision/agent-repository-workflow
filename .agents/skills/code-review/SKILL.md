---
description: Review a Git comparison against two independent review axes, implementation standards and requirement conformance. Use for branch, pull request, commit-range and in-progress change reviews; commit audits go through the `commit` Skill.
name: code-review
---

# Code Review

Review one complete Git comparison along two independent review axes:

- **Standards**: does the change follow the applicable agent instructions and implementation quality standards?
- **Requirements**: does the change implement the governing requirements that were supplied?

Use the named `code-standards-reviewer` and `requirements-reviewer`. Their role documents own the review criteria and output rules. For commits, both axes are prepared and run in parallel by the `arw commit-audit prepare` review round of the `commit` Skill, which handles the comparison, path filtering and handoff; this Skill's process is for non-commit comparisons.

## Process

### 1. Require explicit governing requirements

For a non-commit comparison, the caller must supply the applicable governing requirements for the Requirements axis. Accept repository-relative paths. Before either axis starts, save each source path, its SHA-256 and its full content in a temporary copy bound to this round. Do not discover other issues, specs, PRDs or ADRs.

The Main Agent fixes the applicable agent instructions as described in `../reviewer-launch/other-reviews.md`. The Standards Reviewer reads these full bound copies according to its standards role. They are execution rules, not governing input. The Standards axis does not require the caller to choose a set of standards document paths, nor to confirm that no standards exist.

When governing requirements are missing, ask the user to provide them, or to confirm explicitly that there are none.

Only when the user explicitly confirms that there are no governing requirements may the Requirements Reviewer be skipped, and the result is exactly:

```text
Not reviewed: no governing requirements were supplied.
```

The caller should already have supplied the issue-tracking rules. If the `issue-tracking` Skill is missing, run the read-only `arw workflow verify`. If verification shows the repository is not yet initialised, tell the user to run `arw workflow init` separately. This check only verifies the repository workflow setup; it does not discover or supply review input.

Before invoking this Skill, the Main Agent must determine the expected repository scope and prepare the Git index. This Skill consumes the comparison as it already exists; it does not stage or unstage files. A scope the Main Agent has already prepared does not add a second user confirmation gate.

### 2. Verify the prepared review candidate

Continue only when the expected comparison and the governing input or confirmation from step 1 are both ready. Read `./result-reuse.md` to judge existing results per axis; reuse valid results and go to step 5. Otherwise hand the fixed comparison to the affected axes only. Incomplete results do not provide passing facts.

### 3. Resolve the comparison

Use one of the two modes below.

#### Default workspace mode

When the caller gives no comparison boundary:

- Resolve `HEAD` once and use it as the start commit.
- The Main Agent fixes the already prepared index once with `git write-tree`, and records the returned tree object as the end point. This Git write remains the sole responsibility of the Main Agent.
- Build the changed path set with `git diff <actual-start> <captured-tree> --name-only -z`.
- Read the full contents of staged additions from the fixed tree object.
- Do not include unstaged or untracked content.

When the caller supplies any comparison boundary, read `./explicit-range.md` and do not use default workspace mode.

In both the default staged mode and an explicit Git range, the comparison baseline is resolved only once and the complete changed path set is built only once. Before starting a Reviewer, resolve references to immutable object identities. In default workspace mode the actual start is the resolved `HEAD` commit.

Before reading diff content, apply one path selection to the complete set. When `.arwignore` exists, apply its `.gitignore`-style rules in order, including later re-inclusion rules. Then exclude only paths that match exactly the repository-relative forms `.scratch/<NNNN>-<effort-slug>/prototype/**` and `.scratch/<NNNN>-<effort-slug>/research/**` inside each effort directory. These structural exclusions do not match similar names, paths outside `.scratch`, or other content at the effort root. Do not add these two exclusions to `.arwignore`.

Keep the original order of the changed path set. Do not sort or deduplicate it. Remove excluded paths before building the Reviewer command or file list. A Reviewer must not receive or read excluded diff content.

Run comparison commands as read-only Git commands restricted to the included paths. Where applicable, hand over the commit list of the resolved commit range. For a staged end point use `git diff <actual-start> <captured-tree> -- <included-paths>`. Read the full text of necessary files with `git show <captured-tree>:<path>`; for a commit end point use the resolved commit identity. Deleted files and prior related behaviour are read from the resolved start commit. When reading related context, keep the included-path and exclusion limits. A single diff snapshot may not give full context, but a Reviewer must not read changing working-tree files to fill the gap.

Build a comparison note that contains the fixed base and end point, the read-only Git commands, the included paths, the commit range, the bound requirements and the agent instructions. Give the same version to any Reviewer that needs a new judgement, and keep a complete valid result for the other axis. Do not let a Reviewer resolve or filter the comparison again.

The next user-visible scope statement states the requested boundary, the actual start commit and the fixed end point identity, and lists only the included paths. Do not list excluded, unstaged or untracked paths, or the path sets before and after selection. When no paths are included, report that there is no reviewable change and stop. Otherwise, have each applicable axis review the included comparison.

If any Git read, comparison resolution or filtering step fails, mark the review incomplete and stop before creating any Reviewer. These filters do not change the scope managed by the Agent; the requirements check at commit time still covers the complete staged implementation candidate and is not narrowed by this filtering.

Completion criterion: each axis that needs a new judgement receives the same complete immutable comparison, axes not affected already have a complete valid result, and no comparison resolution or filtering work is repeated.

### 4. Run both axes independently

A Reviewer identity consists of the `input.role` value fixed for the review axis and the complete ordered set of authorised issue IDs. Standards uses `code-standards-reviewer`, Requirements uses `requirements-reviewer`. The Requirements and commit-audit threads are kept apart by different `stateDirectory` values (commit audit uses the parent of the review-round directory; this process uses a new subdirectory for each independent comparison inside the session workspace). Re-reviews and issue handling follow `./result-reuse.md`.

Each review round of each axis uses a new, empty `reportPath` as described in the Report section of `docs/agents/reviewer.md`. The previous round's report is never reused as a new draft.

Following the `reviewer-launch` Skill, start the axes that need a new judgement at a fixed version and in parallel, each with the exact `reportPath` of this round. Parallel changes do not replace this round's version or automatically authorise a new candidate.

Each invocation receives:

- `instructions` and `handoff` prepared as described in the Other reviews section of `../reviewer-launch/other-reviews.md`.
- The immutable comparison identity, the read-only Git commands and the applicable commit range.
- The complete set of included paths.
- The applicable verification facts, clearly marking checks that are not yet complete. The Standards axis also receives the estimated net added lines written in the authorised issue.
- The fully bound applicable agent instructions with their source paths and SHA-256 map.
- Only the Requirements axis receives the full bound copy of the governing requirements, with their source paths and SHA-256 records.
- The exact bound `reportPath` and an instruction to deliver the result only.

Completion criterion: each axis that needs a new judgement confirms complete delivery with `{"status":"ready"}`, or states that it is unavailable. Axes that were not re-run have a complete valid passing result, and this round's inputs stay unchanged. A new report is read as a result only after complete delivery. A missing, unreadable or empty file does not prove success, and the Main Agent does not rebuild a replacement report.

### 5. Aggregate without reranking

Present the resolved scope first, as stated above.

Present results under `## Standards` and `## Requirements`. Read and keep each successful axis's result from its bound report file. Do not merge, rewrite, rerank across axes, or let one axis offset the other. The report file is the authoritative result; the Reviewer's final message only confirms completion.

The Main Agent may attach a plain-language explanation for the user, but the original report and its result format stay unchanged.

When a required axis fails, keep the successful axis's result and use:

```text
Review unavailable: <reason>.
```

Mark the overall review `incomplete`. A failed axis must never show `No problems.`. When the user confirmed there are no governing requirements, use the exact not-reviewed result specified in step 1, and do not claim conformance.

Completion criterion: the report identifies the exact comparison and the Reviewer's paths, each applicable axis has its own result, and the report states clearly whether the review is complete or incomplete.
