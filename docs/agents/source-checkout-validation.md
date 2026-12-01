# Source Checkout Validation Commands

## Source Checkout validation commands

Before completion, obtain the current valid results of all of the following required source checkout validations. During implementation, first run the relevant targeted checks; run independent commands in parallel or reuse them as described in the Reuse and parallel runs section of `.agents/skills/validation/SKILL.md`. The order of the list does not constitute a dependency between commands. When a command actually needs a certain artifact or the current main repository source, keep that dependency and verify the exact version.

- `pnpm typecheck` - runs the complete strict JavaScript check, without emitting files.
- `pnpm test` - runs the complete Node.js built-in test suite, hiding successful entries while keeping test logs, failure diagnostics and the complete final statistics. When per-item results are needed, use `pnpm test:verbose` instead; there is no need to run both modes. Neither mode saves logs automatically.
- `node scripts/check-workflow-distribution.mjs` - validates the production Workflow Distribution projection.
- `node scripts/project-claude-skills.mjs --check` - compares the projection of `.claude/skills/` with `.agents/skills/`; exits with code `1` when they differ.
- `node scripts/generate-install-arw.mjs --check` - checks whether the generated install bootstrap script matches the source.
- `node --check <file>` - checks the syntax only of the JavaScript or ESM files affected by this change, without executing them; skipped when no applicable file exists.
- `node arw.mjs text check` - validates the current Git-visible text selected by `.arwignore`.
- `node arw.mjs terms check --include .scratch/<NNNN>-<effort-slug>/` - in immediate mode, validates the current working tree and the actual effort directory of the current issue against the glossary.
- `git diff --check` - checks tracked diffs for whitespace errors.

When the management process runs code in the installation directory (when the installation directory has `lib/arw-background-agent-host.mjs`), a change on the management process side takes effect end-to-end in the real management process only after `node install.mjs` is run (for the authorisation of installation, see the root `AGENTS.md`). Deterministic tests construct the management process directly and are not affected.

Source Checkout uses pnpm 11, TypeScript and Node.js 24 type declarations as development tools. Unless a later issue explicitly adds that scope, do not introduce or run Vitest, ESLint, Prettier, Playwright, browser checks or other third-party tools.
