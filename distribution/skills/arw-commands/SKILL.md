---
description: Write or run `arw` commands, query issues, maps, specs or the background Agent list, handle repository discovery, or run the Post-init Handoff audit after `arw workflow init`.
name: arw-commands
---

# ARW commands

Use the full canonical command form in Agent-written output. A command discovers the nearest Git worktree root from the current directory; a nested repository never falls back to the outer repository. For all commands, exit code `0` means success or an accepted no-op, `1` means a problem was found or the operation failed, and `2` means invalid command usage.

## Commands

```text
arw workflow init [--non-interactive (--reuse-profile | --platform <platform>... --domain-layout <layout> --code-map-root [<root>]... --code-map-include [<glob>]... --code-map-exclude [<glob>]...) [--transform-existing-agent-docs <true|false>] [--orphan-code-map-readmes <delete|demote>]]
arw workflow update [--non-interactive] [--dry-run] [--transform-existing-agent-docs <true|false>]
arw workflow verify
arw workflow remove [--non-interactive --arwignore <retain|delete> --code-maps <retain|delete> --mixed-agent-documents <retain|delete> --platform-agent-configs <retain|delete>]
arw code-map verify
arw text check
arw text fix
arw terms check [--strict] [--include <repository-relative-directory>]...
arw language inspect <repository-relative-path>...
arw module check-correction <local-module-issue-id>
arw list issues [--all-statuses | --status <status>[,<status>...]] [--type <implementation|application-source|wayfinder>[,...]] [--full]
arw list maps [--full]
arw list specs [--full]
arw list background-agents [--full]
arw print <canonical-id>
arw open <canonical-id>
arw migrate artifacts
arw spec-readiness prepare --issue issue:<NNNN>:<NN> [--input <temp-json-path>]
arw spec-readiness generate --issue issue:<NNNN>:<NN> --input <draft-path>
arw spec-readiness promote --input <generated-path>
arw spec-readiness verify --issue issue:<NNNN>:<NN> [--subject-only]
arw commit-audit prepare --input <absolute-input-path>
arw commit-audit verify [--non-implementation]
arw --version
```

`--transform-existing-agent-docs` and `--orphan-code-map-readmes` are required only where they apply, and are omitted otherwise.

A non-interactive `arw workflow init` either uses `--reuse-profile`, or gives a complete Profile replacement: `--platform`, `--domain-layout` and the three `--code-map-*` options must be given together. An option given without a value means an empty list, for example:

```text
arw workflow init --non-interactive --platform codex --platform claude-code --domain-layout single-context --code-map-root --code-map-include --code-map-exclude
```

The commands that write are `arw workflow init`, `arw workflow update` (without `--dry-run`), `arw workflow remove`, `arw text fix`, `arw migrate artifacts`, `arw spec-readiness prepare`, `arw spec-readiness generate`, `arw spec-readiness promote` and `arw commit-audit prepare`. Run them only in their own separately authorised workflows. The rest are read-only. `arw migrate artifacts` migrates only the legacy ARW Artifact format. Claiming and resolving are ARW Artifact workflow rules, not commands.

The short aliases for users are `li`, `lm`, `ls` and `lba`. Agent-written instructions use the canonical forms above.

## Command notes

- `arw list issues` returns the current frontier issues by default. When used with arguments, verify the expected entries, or count the entries (excluding the header and separator lines), preferably with a filter tool such as `rg`. Keep `arw`'s own exit code and diagnostics, and distinguish a filter that matched nothing from a failed command. Return the full list only when each item really needs to be inspected. `li`, `lm`, `ls`, `lba` and `jl` truncate the name column to 100 columns by default (`Title`, and the session title for `lba`). When filtering, counting or reading full names, add `--full | -f`.
- `arw list background-agents` is a read-only query of the background environments of the current user, across repositories, that have not yet been confirmed as exited. It starts no manager process or model, and grants no dispatch or control permission. When the manager process is not running, it prints `The manager process is not running; ...` and returns `0`. `arw background-agent` is the machine entry point for the Agent tool to connect to, not part of the user-facing command list; for how to use it, see the `reviewer-launch` skill. When starting an ordinary Agent through it: the `spawn_agent` of an ordinary Agent must provide `settings` containing `model`, `modelProvider`, `reasoningEffort`, `serviceTier` and `config`. When these are missing or invalid, it returns `background-agent-operation-failed` with the message `Background Agent settings require model, modelProvider, reasoningEffort, serviceTier and config.`. `--wait` returns `<id>:done` when the ordinary Agent's task turn ends.
- `print` writes the raw ARW Artifact content to standard output and diagnostics to standard error. `open` is the convenience operation for users. Both accept only a local `issue:<NNNN>:<NN>`, `map:<NNNN>` or `spec:<NNNN>`, reject qualified issue IDs, and do not read other repositories or the Git history.
- `arw terms check` uses the nearest Git repository root and the live worktree; `--strict` uses the release-mode reserved requirements. Neither writes repository state. By default it excludes `.scratch/**` at the repository root. Repeating `--include` overrides only this one exclusion, and it remains subject to Git ignore rules, `.arwignore` and the other general exclusions. Handle the results according to the `validation` skill.
- `arw language inspect` analyses the Markdown language composition only of the explicit files or directories given, and does not judge the expected language. It expands directories recursively, is not limited by Git tracking state or `.arwignore`, does not follow symbolic links, and always excludes `.git`. If any target is invalid, the whole call fails and shows no partial results.

## Post-init handoff

After `arw workflow init` succeeds, read `./post-init-handoff.md` and audit according to it.
