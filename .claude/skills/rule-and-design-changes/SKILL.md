---
description: Use before changing agent instructions (`AGENTS.md`, `docs/agents/**`, Skills), long-term specs, ADRs, context documents, or specs and PRDs that hold persistent design: first obtain the user's confirmation of the change, and write according to each document's responsibility.
name: rule-and-design-changes
---

# Rule and design changes

## Protected documents

Decide whether a document is protected by its responsibility, not by a closed list of paths. Agent instructions, Skill Packages, long-term specs, ADRs, context documents, and tracker specs or PRDs that hold persistent design are protected. Ordinary issue completion evidence and other work records are not protected by file type.

## User confirmation

Before editing a protected document, state the target path and the concrete change (the main points of the change or the proposed text) to the user, and get the user's explicit confirmation of that content before editing. A request that already gives the concrete change is itself the confirmation; when the user gives only a target or a problem, the content the Agent drafts must be confirmed. The confirmation is valid only in the current conversation; it is not inherited through a handoff, an issue comment or an Agent summary. If the actual change deviates from the confirmed content, confirm again. Writing still follows `docs/agents/agent-writes.md`; the confirmation does not authorize staging or committing.

## Reviewer-proposed changes

When an independent Reviewer's finding (Spec Readiness or commit review) asks for a change to a spec or PRD, do not confirm it with the user one finding at a time. The Main Agent and one independent subagent together decide whether and how to change it. The subagent's model and reasoning effort are in `docs/agents/subagent-allocation.md`.

- All findings of this kind from the same review round (commit review has two reports) are merged into one decision. Each review round starts only one subagent, not one per finding.
- The subagent receives the reports, the relevant spec or PRD, and the issue, but not the Main Agent's conclusion. For each finding it gives whether to change it and the proposed content. The Main Agent compares the two views.
- Findings on which both agree are changed to the agreed content directly. Findings on which both agree that no change should be made are returned to the original Reviewer under the challenge rules of `docs/agents/subagent-findings.md`; the reasons they jointly settled on become the challenge evidence, and from then on that rule applies. Findings on which they disagree go to the user under the User confirmation section, and work that does not depend on them continues in the meantime.
- The change is limited to resolving these findings; anything beyond that still needs confirmation under the User confirmation section.

## Writing durable documents

- Before adding a rule, confirm that it changes what the Agent does toward the goal. Problems that concern only appearance or format (layout, spacing) are fixed directly in the body text, without adding a rule.
- Write long-term specs as the current durable design: state the final behaviour, responsibilities, public or architectural boundaries, and the reasons needed to maintain those choices. Put implementation steps, the migration work of an individual issue, and superseded implementation history into the issue, the validation evidence or other work records. When replacing existing behaviour, state the final contract and its long-term reasons, without narrating the old mechanism.
- Write an ADR as the currently valid decision, the reasons needed to maintain that choice, and the rejected alternatives that still matter. Note the immediately preceding decision only briefly, and only when it helps explain the current trade-off; do not accumulate multiple rounds of old decisions, dated logs or implementation details. An ADR that has been fully superseded keeps its original number and path, states only the supersession relation, and links the current decision.

## Installed workflow

In a repository where ARW is installed, do not modify the `arw:managed` region or the Skills ARW installed; they are maintained by `arw workflow update`. To add, tighten or relax a rule in them, write it in the Repository-owned region of the owning document, per the Baseline exceptions section of `docs/agents/writing.md`. Improvements that apply to every repository are handed to the user as feedback to ARW.
