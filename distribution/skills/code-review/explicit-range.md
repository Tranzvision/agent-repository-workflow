# Explicit Git range

When the user provides either boundary, require both boundaries. Do not infer a missing boundary.

- Resolve the start point to an immutable Git commit identity.
- The end point may resolve to a Git commit, or to an explicitly chosen staged index.
- For a commit end point, resolve its identity once and keep the three-dot comparison semantics. Compute the actual start with `git merge-base <start-commit> <end-commit>`. Compare that actual start with the resolved end commit, and read the full context from those objects.
- For a staged-index end point, resolve `HEAD` first and compute the actual start with `git merge-base <start-commit> <head-commit>`. Then the Main Agent fixes the index once with `git write-tree`. Obtain the paths with `git diff <actual-start> <captured-tree> --name-only -z`, compare with `git diff <actual-start> <captured-tree> -- <included-paths>`, and read the full context with `git show <captured-tree>:<path>`.

The fully bound review version and the path filtering follow the main skill file. The review round does not resolve moving references and does not read the live index or the working tree.
