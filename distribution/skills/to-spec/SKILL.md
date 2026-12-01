---
description: Turn the current conversation into an effort's spec and write it to the local tracker. Does not interview again; only synthesizes what has already been discussed.
name: to-spec
disable-model-invocation: true
---

This Skill turns the current conversation and the codebase understanding already obtained into a spec, without interviewing the user again. Before writing, follow `docs/agents/subagent-allocation.md`, `docs/agents/agent-writes.md` and `docs/agents/specification-presentation.md`.

## Process

1. If you have not yet explored, investigate the current state of the codebase. Use the project glossary vocabulary in the spec, and follow the ADRs of the areas involved.
2. Draft the boundaries that will be used to test the feature. Prefer existing boundaries, and choose the highest-level boundary; the coverage scope is set by the minimal sufficient coverage principle of the `validation` Skill.
3. Check with the user that these boundaries match what they expect.
4. Write the spec with the template below. Write the spec into the `spec.md` of the effort the conversation has already established; when there is no effort yet, create one per the `issue-tracking` Skill. A spec carries no routing `Status:`; whether it can be implemented is expressed by the issues under it. Run the full self-check of the specification presentation rules before delivering it.

When the spec changes non-test runtime code, add a `## Module Design` section per the Governing design section of `../spec-readiness/SKILL.md`; its form (a `Not required:` paragraph or the full format) is decided by that Skill and is not repeated here. Otherwise omit that section.

Do not write concrete file paths or code snippets in the spec and issue body; they go stale quickly. Exception: a snippet produced by a prototype may be embedded in the matching decision, briefly noting that it comes from the prototype, when it states the decision more precisely than prose would, for example a state machine, a state update function, a data schema or a type structure; keep only the part that expresses the decision, not a runnable demo.

## Template

The H1 is a descriptive title in the user's document language; the H2 headings below stay in English exactly as written.

```markdown
# <Spec title>

## Problem Statement

From the user's perspective, describe the situation that triggers the problem, the risk, and why it needs solving.

## Solution

From the user's perspective, describe how the solution changes that situation and what results it produces. Where the choice needs understanding, give the reason.

## User Stories

List the user stories as a detailed, numbered list, covering every aspect of the feature. Each item uses this form:

1. As <actor>, I want <feature>, so that <benefit>

Example: As a mobile banking customer, I want to see my account balance, so that I can decide my spending more wisely.

## Implementation Decisions

List the implementation decisions made. These may include: the modules to build or modify, changes to module Interfaces, technical clarifications given by the developer, architecture decisions, data schema changes, API contracts, concrete interactions. Organize the relationships, phases, branches and failure recovery that apply using the specification design presentation rules, so that a reader can understand the decisions without the original conversation.

## Testing Decisions

Describe the verification by confirmed test boundary and risk group: which external results are observed through which boundaries, what real risk each observation guards against, why the overall verification is the minimal sufficient coverage, and similar tests in the codebase to refer to. Do not list them one by one as expected test cases, parameter combinations or implementation branches.

## Out of Scope

State what this spec does not include.

## Further Notes

Record any other necessary notes.
```
