---
description: Use after the user asks for a Git commit: classify the staged candidate, run the implementation-issue commit or the non-implementation mechanical commit, and write the commit message. Completing or resolving an issue by itself does not trigger it.
name: commit
---

# Commit

Use this only when the user asks for a Git commit. Completing or resolving an issue by itself does not start a review, or staging or commit validation.

## Select the workflow

- Each commit contains one effort only, and the Main Agent stages only that effort's content. Decide the ownership of changes in shared files by their actual meaning, not by guessing from paths.
- Check the exact set of staged paths. When every item meets the conditions in `./non-implementation-workflow.md`, use the non-implementation workflow and read that file. When any item is implementation work in the current repository, use the implementation workflow for the complete candidate (including Commit Audit) and read `./implementation-workflow.md`. When an item cannot be classified, stop first and resolve its ownership; do not assume it is implementation work.
- A candidate that changes only Agent rules and documents (`AGENTS.md`, `docs/**`, Markdown in Skills and their `.claude/skills` projections, and the repository-root `README.md`, `CONTEXT.md`, `CLAUDE.md`) belongs to the non-implementation category and does not require an effort. Code is still implementation work.
- When one implementation authorisation covers the complete candidate, the eligible non-implementation content may stay together with the implementation work. Do not split it because one atomic change also updates planning records or repository state. Content outside the authorised scope must first obtain its own authorisation before it joins the candidate.

## Commit messages

Follow Conventional Commits 1.0.0, with the subject `<type>[optional scope][!]: <description>`. User-visible features use `feat`, defects use `fix`. Common auxiliary types are `docs`, `test`, `refactor`, `style`, `build`, `ci`, `perf` and `chore`. A breaking change adds `!` before the colon, or uses a `BREAKING CHANGE: <description>` footer. Keep the description short and in the imperative mood. Write a body only when the reason, the migration note or the trade-off is not obvious.

## Failure

Stop before committing when any gate fails, a required input is unavailable, a problem reported by a Reviewer is unresolved, or a Reviewer returns `incomplete`.
