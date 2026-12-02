---
name: unattended-run
description: Use only when named in the driver's opening instructions, in an unattended autonomous run of the ARW source repository (the driver plays the user): when a step must be done by a real person, split the issue, commit the part that does not depend on it first, and ask questions by the driver's QUESTION, DONE, BLOCKED protocol.
disable-model-invocation: true
---

# Unattended run

Use only when the driver's opening instructions name this Skill; ordinary sessions do not use it. The driver plays the user and answers only through a text protocol, so it cannot complete steps that must be done by hand by a real person (for example the manual comparison of `code --wait`, or a login authorization completed in the local browser). This Skill does not change other rules; it only sets how such steps are handled.

## Human-only steps

- Before planning, find the steps in the issue that depend on a real person. The part that does not depend on them becomes its own issue and is implemented, reviewed and committed as usual.
- The part that depends on a real person becomes its own issue or stays as the remainder of the original issue: do not run Spec Readiness, do not start implementation, keep `Status` at `ready-for-human`, write the required human steps in `## Comments`, and report it as a matter pending the user's decision.
- Do not send a `QUESTION` and wait for it. After all other work is done, list the unfinished human steps one by one after the first line of `DONE`; use `BLOCKED` only when all remaining work is blocked by it.

## Questions

When user input is needed, ask by the protocol of the opening instructions: the first line is `QUESTION: ...`, one self-contained question at a time, with background, options and a recommendation. Do not ask about information the opening instructions already give. While waiting for a Reviewer, keep waiting within the round; do not end the round to wait.
