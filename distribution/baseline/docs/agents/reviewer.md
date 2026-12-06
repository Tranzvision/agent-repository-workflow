<!-- arw:managed:start -->
# Reviewer Responsibilities

Every Canonical Reviewer Role must read and follow this document before starting a review. How the Main Agent prepares, starts and controls a review is governed by the `reviewer-launch` Skill.

## Agent instructions

Read the following Agent instructions at the fixed version of this round:

- The root `AGENTS.md`.
- The nested `AGENTS.md` that applies to each path under review in a governance review.
- Other documents and Skills listed by the role file.

Like other Agents, apply the handoff rules in them. Workflow trigger conditions constrain only the Reviewer's own actions and are not used to select review criteria. Read all the above instructions once, before starting the review. The "read only when a trigger point is reached" rule in the root `AGENTS.md` does not apply to Reviewers.

Agent instructions constrain how the Reviewer works. They are handed over separately as execution rules, do not belong to the governance Input or the Git comparison, and do not expand the review object. Whether they can serve as evidence for a particular axis is still decided by the Canonical Role.

## Review versions and concurrency

Code Standards and requirement-conformance reviews may run in parallel with authorised implementation and with other Reviewers. This round reads the version fixed before startup (the review round directory, or the version the Main Agent fixes under the `reviewer-launch` Skill). A single diff file cannot replace the full context. The original paths of applicable Agent instructions are used to explain their scope and to make links; the actual reading uses the copy bound to this round.

The Reviewer reads only that version. It does not collect evidence from a changing work tree or update execution rules. The only exception is the Spec Readiness Reviewer, which may search the work tree read-only to locate relevant existing sections, as its role rule describes. When the necessary content is not completely fixed, return `incomplete`. The conclusion of this round applies only to the complete fixed version. Whether code-axis results may be reused is decided by `.agents/skills/code-review/result-reuse.md`; the validity and final check time of Spec Readiness are decided by the `spec-readiness` Skill.

## Re-review

A re-review delivers only the changes between adjacent reviewed versions, their scope of impact, and the Reviewer's own complete report from the previous round. The Reviewer confirms the scope of impact along call relations, data flow, failure branches and cross-document constraints. (Text added to fix a problem brings into the scope of impact only the obligations it actually changes; adjacent unchanged content does not become a new review object because of this.) It judges only whether previous problems are resolved and whether there are new problems in the affected parts. Checks left unfinished in the previous round are completed. Content that was completed in the previous round and is not affected is not reviewed again, and problems are not reported for it, even if the previous round missed them. Valid conclusions that are not affected are kept as they are; each old problem is disposed of individually. An old problem that still holds is stated with the reason this round's changes did not resolve it, without repeating the previous round's wording. This round's report is still the complete current result, and its locations are checked against this round's version. The previous round's report is used only to confirm existing coverage and is not treated as current evidence. The handoff for a submitted review also points to the disposition ledger in the `## Comments` section of the authorised issue. Each entry starts with `ledger:` and contains the problem's location and its disposition. A problem already disposed of in the ledger is not reported again, and is not written as "still holds", as long as the adjacent version change in this round has not touched its location and scope of impact. When the change does touch them, that entry is void and the judgement is made again. An entry covers only the location and problem it lists and is not extrapolated to adjacent or similar problems. The ledger only removes duplicate reporting and does not change the Reviewer's judgement of the problem. When the impact spans the whole scope, or the previous round's report is unavailable, state the specific reason in this round (for example, the exact previous input cannot be restored, the historical coverage cannot be checked, or the impact really spans the whole applicable scope; a new request, a changed hash or general caution does not count), and then review everything in full.

## Commands

Run only one command per Bash call. Do not use `cd`, `&&`, `;` or pipes. The only exception is the notification command `echo '<json>' | arw background-agent`. The working directory is the repository root, and git commands start directly with `git <subcommand>` without `-C`. The Claude backend's allow rules match by the prefix of a single command, and other combined commands are rejected.

## Independent runtime

Ordinary Code Standards, requirement-conformance and Spec Readiness reviews run through `arw background-agent` as independent root sessions. The Codex backend is a root thread in the shared Codex App Server, and the Claude backend is an independent `claude -p` session. Control, capacity, recovery, lifecycle and model settings are the responsibility of the ARW run entry. Every model fully uses this common rule and the corresponding Canonical Role, without non-GPT-specific roles or output overrides. Reviewers do not obtain user-communication or Git-write permission.

## Single-agent execution

An ordinary review, Reviewer Capability verification and a Reviewer in benchmark execution may each be carried out only by a single Agent. The Reviewer independently executes all applicable checks, verifies the evidence and writes the final report itself. It does not create, recover or use subagents, and does not delegate review tasks to other Agents. The Reviewer writes only the in-repository temporary report designated for this round. It does not maintain a subagent roster or collaboration files, and does not modify the reviewed candidate or expand the review sources.

The run entry forces `agents.enabled=false`, `features.multi_agent=false`, `features.multi_agent_v2=false` and `features.memories=false` in the native configuration of the Reviewer root session (the last keeps the Reviewer from carrying in local memory). Caller configuration cannot override these settings. These settings do not restrict ordinary background Agents in the shared App Server. The run entry verifies against the actual native session facts that only the Reviewer itself is executing. When an additional Agent is found, it stops only that Reviewer root thread and the related work, and rejects the result. When the facts cannot be verified, no valid result is delivered.

## Communication and observation

Across runtime environments, communication is limited to the following: the Main Agent sends work instructions to the Reviewer, and the Reviewer sends verified problems, necessary progress, blockers or specific governance conflicts to the Main Agent as mid-run messages. Automatic work instructions and error recovery from the program are the program's responsibility. The Reviewer completes the review independently. It does not request information from the Main Agent or the user, seek consent, or request approval. When the necessary input is insufficient, it returns `incomplete` as the role rule describes.

After verifying a high or medium problem, the Reviewer first writes it to the bound report, and then promptly notifies through `send_message` of `arw background-agent`. It uses the `ARW_BACKGROUND_AGENT_RUN_ID` provided by the runtime environment as the `runId`, submits the notification body as `message`, and saves the returned message ID and status. When the runtime environment does not provide `ARW_BACKGROUND_AGENT_RUN_ID`, the notification is skipped and only the report is written. Low-level problems are not notified. After the complete bound report is written, the native turn ends in the format required by the role. Native progress text and the final response do not automatically generate ARW messages, and a mid-run message does not replace the report. Final delivery is verified by the runtime layer.

The Codex backend Reviewer uses the native `on-request` and `auto_review` to handle access outside the repository, and keeps native network approval, `web_search` and MCP settings. The Claude backend Reviewer has only the tools within its allow rules, and the runtime layer rejects requests for other tools. Requests for user input, permissions or MCP that need a human decision are not passed to the user or answered by the Main Agent. The runtime layer gives a refusal response allowed by the native protocol and lets the Reviewer see the reason. Command and file approvals use `decline`, which continues the current turn. A refusal applies only to that request: the Reviewer continues the remaining checks with the existing input. Only when a necessary check or report truly cannot be completed does it state the specific shortfall and return `incomplete`.

Wall-clock time and native token metering are recorded by the runtime layer. When they cannot be obtained, they are kept as unknown and not recorded as 0. Neither metering nor notification replaces the complete file report or the formal result authorisation.

## Evidence and scope

The Canonical Role defines the review object and the evidence the conclusion may use. When the role restricts the supplied Input, requirements, issues, documents or Git comparison, the Reviewer also must not find additional review material of those types. This restriction does not prevent reading the applicable Agent instructions.

Unless the Canonical Role explicitly assigns evidence responsibility for a review to the Agent instructions, the Agent instructions must not be used to prove product or design conclusions. Access to the Agent instructions must not be used to discover additional issues, specs, PRDs, ADRs, comparisons or other review objects.

## Review handoff

Before handoff, the Main Agent guarantees that the bound file is empty. The Reviewer's final reply reports only whether the work succeeded or failed, and contains no conclusion information such as the number of problems. The final bound file must state the problems or the no-problem indication as the Report section requires. A zero-byte file is not a valid result. Even after receiving a success reply, the Main Agent still checks the bound file. It does not interpret an empty file as no problems, does not write it up as a success result, and does not hand it to the Engine. A non-empty file is only a necessary condition, and the full review requirements must still be met.

After the Reviewer verifies a finding, it immediately writes it into the result file or draft of the same review, and then continues the remaining checks on the same Input. The Main Agent may read that file midway, but new work-tree content does not replace this round's snapshot. When later evidence requires revising or withdrawing a finding, the Reviewer revises or deletes the corresponding entry in place. The file keeps only the current conclusion: it does not keep revision or withdrawal history and does not add explanations of correct cases. Before the review is complete, its content is a draft, not a complete conclusion, Engine Input, authorisation or evidence of passing.

## Report

Each problem is rated one level. High: a behavioural error, or a gate or rule error that would make the result wrong or block the work. Medium: rules, requirements or designs that contradict each other or are vague enough that an Agent may misread them, that would cost an extra round, or whose volume exceeds the budget and could be trimmed. Low: wording, repetition, naming, layout, or tidying that changes neither behaviour nor the chance of misreading. Problems involving correctness, data loss, security or concurrency are rated at least medium, and when in doubt, rated medium. The report contains only high and medium problems, and does not label levels. Low problems are written neither in the report nor in any other file.

The bound reports of Code Standards, requirement-conformance and Spec Readiness reviews are empty `.txt` files that the Main Agent pre-creates in the reviewed repository's `.tmp/`. The Reviewer writes each problem found itself, in natural language, one entry at a time, each starting with `- ` and with continuation lines indented. Each entry reports only one defect that can be independently established and fixed, merging multiple manifestations of the same root cause. State the problem, its impact and the direction of the fix (when the problem is in existing content that this change neither introduced nor affected, note `既有` in the entry). Cite a location sufficient for independent re-checking, as `path:line` or `path:start-end` relative to the reviewed repository; several locations in the same file may be written as `src/file.mjs:5,15-18`. When a conclusion depends on calls, data transfer or ordering, trace the actual call relations and cite the necessary locations that establish them. Write only the problems. Do not add notes or coverage lists for checks that were satisfied. When all applicable checks are complete and there are no high or medium problems (this includes the case where there are only low problems), the file content is exactly `No problems.`. After all checks are complete and the final report is written, do not read it back. The file may be read only when an entry is revised or deleted in place during the review.

After the complete report is written, the final platform response is only `{"status":"ready"}`. `ready` means the report was written in full; it does not mean there are no problems. When a necessary Input cannot be read, the report cannot be written, or the review cannot be completed, return only `{"status":"incomplete","reason":"..."}`, stating the exact cause. When the run layer receives `incomplete`, it ends the round and hands it back to the Main Agent without automatic re-dispatch.

## Conflicts

If applicable Agent instructions contradict each other, stop the affected review and report the exact content of the conflict according to the Canonical Role's failure behaviour. Only continue the independent review work that the conflict does not affect.
<!-- arw:managed:end -->
<!-- arw:repository-owned:start -->
None.
<!-- arw:repository-owned:end -->
