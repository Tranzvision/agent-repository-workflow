---
---
# Reviews without prepare

## Other reviews

A review without `prepare`, such as the independent comparison of `code-review`, is prepared by hand with the same structure as a review-round directory: pin the immutable Git objects that `code-review` specifies; in a session temporary directory, save a copy of the execution rules together with their source paths and SHA-256; allocate an independent directory for the report that contains only an empty report file; then call `spawn_agent` with an `input` that provides:

- `role`: the Canonical Role ID. `identity`: for an ordinary review, `{kind: "ordinary", issueIds: [...]}`, with `issueIds` in full sorted order.
- `instructions`: the full Canonical Role and the content of `docs/agents/reviewer.md`. `handoff`: all review inputs the owning review workflow requires, and it writes `reportPath` (the runtime layer does not tell the Reviewer where the report is).
- `cwd`: the root of the current Git repository; omit `readPaths`. `writePaths`: contains only the report directory, which must be inside the repository's `.tmp/` (outside it the runtime rejects the call with `invalid-input`). It is normally placed under the current session workspace `.tmp/<platform>/<sessionId>/`, where `<platform>` is only `codex` or `claude-code`. `reportPath`: the exact report file. `stateDirectory`: a subdirectory created for each independent comparison inside the current session workspace (not another session's). A re-review of the same comparison reuses it; it is not in `writePaths`.

All paths are absolute. The model setting is decided by the user's `config.json` and the repository's `arw.config.json`; the Main Agent does not override it. Only isolated instances of Reviewer Capability and benchmarks may override it in `settings`. For a re-review, call `followup_task` with the `runId` and the same complete fields. Use `newThread` to create a replacement thread only when the set of issue identities changes, the original thread is unavailable or cannot be restored, or the user explicitly asks for it.
