# Result reuse and re-review

When no problem is open and the following conditions hold, reuse a fully passed result of an axis and do not call the Reviewer:

- The comparison content, the related code context, the authorisation, the applicable Agent instructions and the completed verification facts that the axis actually depends on are the same as in the reviewed version. The only exception is the mechanical check difference in the Completion records section and the Issue record sections of `../issue-tracking/SKILL.md`. For a candidate, rule or context that changes only the governance requirements and not the Standards, keep the Standards result. Do not guess dependencies from document paths or names.
- No new failure or contrary evidence weakens the existing conclusion.

When a new judgement is needed, re-review only the affected axis: prepare a new empty report, deliver the change, its scope of impact and the previous round's report of that Reviewer according to the Re-review section of `docs/agents/reviewer.md`, and reuse the original thread with the same identity through `followup_task` of `reviewer-launch`. Previous problems and fix locations only point out what must be checked; they do not replace current evidence. A repeated submission request, or recording an unchanged candidate again, does not invalidate the result; a missing or incomplete result cannot prove coverage.

During a review, the Main Agent may read interim results of the bound report, and independently verify a problem that needs handling before requesting a necessary user decision (according to `docs/agents/subagent-findings.md`). Each conclusion applies only to its reviewed version.

## Completion records

Before the review starts, the Main Agent may set `Status: completed` based only on work already finished, and tick the acceptance items that are satisfied, without changing their text. The record sections are updated according to the Issue record sections of `../issue-tracking/SKILL.md`; a success claim in them is not an independent review pass. New requirements, scope changes, user exceptions or changes to the acceptance text are not covered by the completion-marking exception.
