<!-- arw:managed:start -->
# Parallel Implementation and Worktrees

## Parallel implementation

Implementation is serial by default. When the user switches to implementing several issues in parallel:

- Each issue uses its own independent Git worktree, and one worktree carries only one issue. The Main Agent that communicates with the user creates, merges and deletes worktrees.
- Writes, tests and commit review inside each worktree apply only to that issue. Git writes, including staging, committing and merging back into the main branch inside a worktree, are still performed only by the Main Agent that communicates with the user.
- Issues expected to change the same file should, where possible, not run in parallel. Merge conflicts are resolved by that Main Agent, and the complete validation is rerun on the main branch after merging.
- Before deleting a worktree, a repository or its `.tmp`, use `echo '{"id":"1","operation":"list_agents","input":{}}' | arw background-agent` to get an overview of all users, and find the loading background Agents whose `cwd` is inside that directory (including subdirectories). When deleting `.tmp`, the recovery records are kept there while the running `cwd` is usually the root of the Git repository it belongs to, so also include runs whose `cwd` equals that repository root. Runs whose `cwd` is above that repository root are not searched for. For each run belonging to this Main Agent, unload it with `unload_agent`, then list again to confirm that no such rows remain before deleting. Otherwise its recovery records are lost along with the directory, and that run can no longer be recovered; while idle, it can still be released by capacity reclamation or `unload_agent`. Runs that belong to another Main Agent, or whose unload fails (busy), are left alone: do not delete the directory, and inform the user instead.
- Parallelism does not raise the capacity limit for Reviewers and background Agents; when slots are insufficient, queue and wait.
<!-- arw:managed:end -->
<!-- arw:repository-owned:start -->
None.
<!-- arw:repository-owned:end -->
