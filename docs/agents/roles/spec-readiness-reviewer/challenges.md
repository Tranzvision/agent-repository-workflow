# Spec Readiness Reviewer Challenge Review

Read this document only when executing a follow-up challenge review permitted by `../../subagent-findings.md`.

The follow-up message provides a new immutable `Reviewer Request` path, and may point to earlier problems, their relevant evidence, and the specific reasoning errors the Main Agent found. The new request is still the complete review material and binds a new `draftPath`.

The challenge message only indicates the specific problems to check; it is not evidence, an authorisation or a preferred conclusion. Responsibility for coverage of your own earlier-round material is handled under the Re-review section of `../../reviewer.md`. Re-check each challenged problem. If a problem is still retained, you must specifically answer the reasons for the challenge and must not repeat the earlier wording. When the challenge points out that a problem belongs to existing design, retaining it requires stating the specific dependency this issue's delivery has on the missing fact.

Based on the complete current request and the public re-review rules, form the current judgement for all applicable checks; write the complete replacement draft yourself at the new bound path and return a normal final status. Do not treat the earlier draft as this round's output, and do not return only a diff.
