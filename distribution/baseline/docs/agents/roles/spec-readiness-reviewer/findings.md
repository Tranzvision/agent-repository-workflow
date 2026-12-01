# Spec Readiness Reviewer Problem Records

Read this document only when the review has found at least one problem whose result is `gap` or `uncertain`.

Each problem begins with `- ` as the Report section of `../../reviewer.md` describes, and states in order: the responsible check name (for example `MODULE-DESIGN-INTERFACES`), `gap` or `uncertain`, the specific defect, the missing content or conflicting contract, and its effect on readiness. Before writing, complete the item-by-item verification in the Coverage and attribution section of `../spec-readiness-reviewer.md`. Do not suggest repair methods.

A location starts with the full `filePath` of an Input, followed by a colon and a 1-based line number or range, for example `docs/specs/example/spec.md:14-17,18`. Line numbers correspond to the `content` of that Input within the request, not to the request JSON file or other versions in the working tree. Only `SPEC-READINESS-INPUTS` and `SPEC-READINESS-REQUIREMENTS` may also reference the subject's `filePath` (line numbers correspond to `subject.content`), to identify delivery-scope defects.

For each assertion, cite the minimal sufficient text. A conclusion that lacks a necessary fact must still cite the text that establishes the obligation and shows the omission or unknown. For a cross-document conflict, cite the text on both sides that directly states the contract. Do not use section anchors, or file paths alone, in place of line numbers.

Example:

```text
- MODULE-DESIGN-INTERFACES, gap: the upload Interface does not define the caller-visible result when a write fails (`docs/specs/example/spec.md:14-17,18`), so this failure contract cannot be implemented or verified.
```
