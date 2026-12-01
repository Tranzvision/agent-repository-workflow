<!-- arw:managed:start -->
# Subagent Findings Handling

## Verify findings

Before accepting or acting on a problem reported by a subagent whose responsibility is to identify problems, the Main Agent must independently check the evidence and reasoning it cites. The problem informs the Main Agent's judgement but does not constitute proof.

Before changing the candidate content for an ordinary Code Review problem under the `code-review` Skill (for the disposition of commit review and readiness review, see `commit`, `spec-readiness` and `rule-and-design-changes`), request a user decision if any of the following applies:

- The Main Agent questions the validity of the problem.
- The impact may be too small to justify changing the candidate content and repeating each affected downstream gate.
- The proposed fix would change Agent instructions or documents that hold persistent design or governance.

When requesting a user decision, provide the material this process requires:

- The evidence cited by the Reviewer.
- The Main Agent's reasoning.
- The expected impact of keeping the candidate content unchanged.
- The proposed change.
- The cost of repeating the affected verifications, the Code Review axes actually affected, and the applicable commit audit.
- Where applicable, the extra wait this causes for obtaining all valid results for the current candidate.

If the user rejects the problem, or decides that its impact does not justify the change and the repeated gates, do not change the candidate content on the basis of that problem. A user decision to correct Agent instructions or persistent design or governance documents does not approve a specific diff. Before editing, follow the `rule-and-design-changes` Skill.

## Triage by origin

Triage problems by their origin, not by their severity:

- A problem that points to an existing gap neither introduced nor affected by this change is recorded as an issue (issues for the same effort are merged into one follow-up implementation issue) and does not block the current readiness or commit. The user-decision rule above for impact that may be too small to justify a change does not apply to such problems.
- The report contains only high and medium problems (for low problems, see the Report section of `./reviewer.md`; a problem that the Main Agent confirms as low is handled under the rules of `commit` or `spec-readiness`). A problem introduced or affected by this change is fixed in this implementation issue; only when the fix itself is large and beyond the scope of the implementation issue is it recorded as an issue.
- Existing content that the Reviewer does not report within its role's scope produces no problem and needs no record.

## Authorization results

The Main Agent must not override an independent Spec Readiness or Commit Audit authorisation result. A disputed readiness result blocks the corresponding start of implementation and commit at the authorisation point defined by the `spec-readiness` Skill, and does not automatically stop authorised work that does not depend on that result. A disputed Commit Audit result still blocks the corresponding commit. A replacement conclusion is re-judged by the responsible Reviewer against the complete reviewed version; the current version's formal authorisation must still complete the generation, promotion and verification of its owning workflow.

## Reviewer challenges

If the Main Agent independently confirms a specific error in a Reviewer's problem or result, or the user explicitly confirms that the conclusion needs to be checked again, the Main Agent may send the responsible Reviewer one combined challenge message.

The message contains each challenged problem, the relevant evidence and the specific reasoning error. It only requests a re-check; it is not review evidence, an authorisation or a leaning conclusion.

If the Reviewer is still running, it must address the challenge in the complete result for this round's fixed version. If it has already finished, it must check the challenge and its related impact against the complete and unchanged reviewed input, and return a complete replacement result through the applicable review workflow. Retention of completed coverage, and the boundaries of re-review scope and version, follow the Review versions and concurrency section of `./reviewer.md`. A retained problem must answer the challenge specifically and must not repeat the earlier wording.

A challenge is allowed again only when the Reviewer's latest response contains a new specific error. Do not resend reasons the Reviewer has already addressed. If the reviewed object or the governance input has changed, use an ordinary new review workflow.
<!-- arw:managed:end -->
<!-- arw:repository-owned:start -->
None.
<!-- arw:repository-owned:end -->
