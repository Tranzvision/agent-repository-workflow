---
description: Run a retrospective on one coding session and propose improvements to the agent working environment.
name: retro
disable-model-invocation: true
---

The user asks for a **retro**. You propose improvements to the coding agent's **environment** so that later runs go better.

## Steps

1. Use the `$writing-for-agents` Skill to get the writing style guide.

2. Read the first-hand material of the session the user names; this may require searching the session logs on this machine. When the user names no session, look only at the current session by default; read the logs of other sessions only when the user names them.

3. Look for improvement candidates in these categories.

- **Navigation**: How easily does the agent find the right file? Are there hidden dependencies between files? Could a **navigation pointer** make it easier? _Applies when_ the session took a long time to find a piece of information.
- **Automated checks**: Is there an automated check that would have caught the mistake the agent made? Lint, type checks, tests, a filesystem linter? First read the repository's own check commands (the `lint`/`check` scripts in its `package.json` or build tool, the CI workflows), so that what you find is an existing check that is not wired up or has quietly broken, rather than reinventing one. A repository with no **guardrails** (neither a pre-commit hook nor a CI job running its lint, type-check or test commands) is itself a finding: a repository without lint is a missed opportunity that persists, not a neutral default. _Applies when_ the agent made a mistake that an automated check could have caught, or the repository has no guardrails at all.
- **Coding standards**: Should the independent Reviewer enforce a new rule? Should an existing rule be removed or clarified? First classify the violations: **mechanical** ones (fixed syntax patterns, banned APIs, import shapes, file location rules) always get a deterministic check, that is, a custom rule of the repository's own linter, a new pre-commit hook, or a new CI job, whichever is cheapest given the repository language and existing guardrails. Default to a build check rather than a written rule. Only true **judgment** rules (cross-file consistency, "consistent with the surrounding style", anything no guardrail can replace) are written into the applicable Agent instructions that the Code Standards Reviewer applies item by item (usually the document under `docs/agents/**` that owns the topic). _Applies when_ the Reviewer failed to catch an error.
- **Global AGENTS.md**: Is there a guiding instruction that should move into the coding standards (or into an automated check)? _Applies when_ `AGENTS.md` is especially large, at the repository or the user-global level.
- **Tool economy**: Did the agent make an expensive tool call that could be trimmed? Is there a custom tool (CLI, MCP) that uses a lot of tokens? _Applies when_ the agent made an expensive tool call.
- **Dead instructions**: Find instructions in the guidance files that do not change the agent's behaviour. _Applies when_ the guidance files are too large to navigate.
- **Information access**: Find chances to improve the agent's access to information, such as separating dev server logs, or read-only access to third-party services. _Applies when_ the agent could not get a key piece of information.

4. Present these candidates to the user ordered from highest to lowest severity. For each candidate, state the target path and the key points of the proposed change.

5. Implement only after the user selects candidates. When changing protected documents such as Agent instructions, Skills, specs or ADRs, follow `$rule-and-design-changes`: the user's selection of a candidate with proposed wording counts as confirmation of that wording; when the actual change departs from it, confirm again.

## Reference

### Implementation vs Review

All work passes through two phases: implementation and review. The implementation Agent has the greatest **context pressure**: it does the exploration, writes the code and debugs failures.

The review Agent has the least context pressure: it receives the diff, and usually needs neither exploration nor code writing or debugging.

So the review Agent, not the implementation Agent, should enforce the coding standards.

### Files

You can access several kinds of files in the repository:

- `CLAUDE.md`/`AGENTS.md`: these files are pushed into the context window of every Agent working in this repository. Use them with great restraint; usually they hold only **navigation pointers** to other files.
- `docs/agents/**`: the implementation Agent reads these on demand when their trigger conditions apply; the Code Standards Reviewer reads them during review and applies every applicable instruction item by item. Judgment-type coding standards go in the document that owns the topic under here, not in the root `AGENTS.md`. When a document exceeds 1000 lines, add **navigation pointers** to other documents.
- Documents: use documents as reference files that other files point to. Look for an existing document before writing a new one.
- Skills: a Skill is used for documents (because its description enters the Agent's context window), or for user-invoked commands. Follow the advice in the `$writing-for-agents` Skill.
