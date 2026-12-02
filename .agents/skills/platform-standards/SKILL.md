---
name: platform-standards
description: Use in the ARW source repository when researching or changing the standards of supported Agent platforms (Codex, Claude Code): Projection configuration, Skill reference rules, target paths and platform format differences. Not triggered automatically; invoked by the maintainer or read through the AGENTS.md index.
disable-model-invocation: true
---

# Agent platform standards

Use only when researching or changing platform standards in the ARW Source Checkout. It does not enter the Workflow Distribution. Before changing, read `docs/specs/agent-repository-workflow-development/spec.md`.

## Responsibility boundary

The actual workflow files of the Source Checkout are the authoring authority. `distribution/` is the reviewed release payload produced by the pre-release sync. Target repository operations read only the Workflow Distribution carried by their Engine Installation, and do not read Source Checkout files or network documents.

Change only the source responsible for the behaviour:

- `distribution/projections/config.json`: the format differences and target mappings from the unified Codex-format Skill source to each platform. It contains only `source`, `skills` and `platforms`; a platform entry contains the reference-only `supportedVersionRange`, the format differences and the target roots.
- `distribution/config.json`: the declaration of Repository-owned initial files. The corresponding files in `distribution/baseline/` are the deliberately maintained defaults of those files.
- `distribution/projections/codex/config.toml`: the default content of the Codex repository configuration, mapped to `.codex/config.toml` by `platforms.codex.targets.configuration`.
- When shared workflow content changes, change the actual `.agents/skills/`, the managed Agent document regions, the Role documents or the licenses.
- Change `lib/arw-common/platform-adapter.mjs` only when the current data contract cannot express a confirmed behaviour.

The Platform Adapter is operation-independent and read-only: it interprets the Projection configuration, generates ordered target bytes, and performs Skill reference analysis and conversion. It does not scan user-level, system or nested repository Agent and Skill locations, does not probe the Agent command line, and does not write repository files.

Platform projection handles only files and invocation formats, and does not store a role's model choice or execution permission. To change how a role works, edit the role document; to change runtime settings, use the owning user configuration; to change a platform format, edit the projection configuration.

Do not store evidence URLs, check dates, document digests or priority declarations in the configuration; do not recreate platform fact files, versioned Grammar files, evidence ledgers or static expected-output lists. Do not add version fields unless the data must be read or upgraded independently of the code revision.

## Researching a platform change

When the platform syntax or target contract may have changed, verify the behaviour against the platform's current official material. Keep research evidence in the issue or in an explicitly authorized research record.

## Skill references

Only Markdown files in a Skill Package take part in reference analysis and conversion; other files keep their exact bytes. The unified source syntax is Codex `$name`. A valid identity ends only before an ASCII space, a horizontal tab, a newline or a backtick.

A known identity followed by a non-terminator makes the pre-release sync fail. An unknown identity outside the current Skill identity set becomes a hint, which the Main Agent judges per the Reference check section of `docs/specs/agent-repository-workflow-development/spec.md`, the long-term development specification, and writes into `additionalSkillReferences`. No non-Skill rejection list is maintained and no platform-name mapping is inferred.

## Validation

Tests call the production Workflow Distribution Module and Platform Adapter directly, assert the exact Codex and Claude Code target paths and bytes, and use mutation tests to prove that the check fails when the source, configuration or output is wrong. No second expected-output tree or golden file is maintained. Coverage focus: flat layout, closed configuration, `agents/openai.yaml` kept for Codex and excluded for Claude Code, Markdown-only reference conversion, extra references and terminator errors, the exact `CLAUDE.md` projection, stable order and unsafe paths.

Then run `pnpm typecheck`, `pnpm test`, `node scripts/check-workflow-distribution.mjs` and `node scripts/project-claude-skills.mjs --check`. Claude Code support is verified with deterministic projection bytes, and no live Agent session test is required.
