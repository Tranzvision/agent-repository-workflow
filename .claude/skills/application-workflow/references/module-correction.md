# Module correction

Without an explicit `application-workflow` invocation from the user, this reference is the only part of the shared Module rules to read. Reading it authorises no Application work.

## Governance gate

Use this path only when both of the following hold:

- The published Module implementation issue has a valid `Application source issue:` association.
- The protected Module content has a real problem, and that problem blocks the implementation scope already agreed.

Explain the problem and the exact proposed change, then obtain the user's explicit authorisation for those changes before editing.

The soft-locked content is:

- `## What to build`.
- `## Acceptance criteria`, excluding the checkbox state of task lists.
- `## Blocked by`.
- The `spec.md` in the same effort, when it exists and is tracked by Git.

The `Application source issue:` association is hard-locked. Do not change it, and do not suggest a new association target. Issue content outside the soft and hard locks continues to follow the ordinary issue workflow.

## Record the current correction

After authorisation, edit the actual Module issue or the tracked spec. Maintain the single `### Downstream changes` subsection, which must be the last one, under the issue's single `## Comments` section.

Add one list item for the current correction, recording the problem, the necessary changes and the user's authorisation. Delete a list item only when the correction it describes has been withdrawn or superseded.

The list follows this structure:

- Only an empty list uses `- None.`, and it must not coexist with real list items.
- A real list item starts with `- ` in column 0, and has non-empty content on the same line.
- Every non-empty continuation line, nested list line or fenced code block line is indented by at least 2 ASCII spaces or 1 tab.
- All ordinary comments stay before this final subsection.

Before submitting the correction to the ordinary review workflow, run this read-only mechanical check:

```text
arw module check-correction <local-module-issue-id>
```

The command compares the issue and the applicable tracked spec in `HEAD` with the current bytes on the file system. The current bytes may contain both staged and unstaged changes.

Success requires that the soft-locked content has actually changed, the association is unchanged, the `Downstream changes` subsection has changed, and it contains at least one real list item that currently exists.

The command does not judge whether the problem is real, whether the change is authorised, or whether each list item semantically describes each change. It writes no files, does not change the Git index, and does not perform Git staging or diff review.
