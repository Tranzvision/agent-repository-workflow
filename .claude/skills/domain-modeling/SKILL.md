---
description: Explore an unfamiliar domain, name durable domain concepts, decide architecture boundaries, or write long-term specifications; read the domain documents first. Use when unifying domain terms and their meanings in a design, recording architecture decisions, or when another skill needs to maintain the domain model.
name: domain-modeling
---

# Domain modeling

During design, actively build and refine the project's domain model: challenge terms, construct boundary scenarios, and record in the applicable documents the terms and decisions the user has explicitly confirmed.

## Read domain documents

Before exploring an unfamiliar domain, naming a durable domain concept or deciding an architecture boundary, read the existing durable domain documents. If a `CONTEXT-MAP.md` exists at the root, start from it: follow each applicable `CONTEXT-MAP.md` to read the `CONTEXT.md` that identifies each context for the current area. When no applicable map covers the current area, read each applicable root or in-domain `CONTEXT.md` directly. When those documents exist, also read the applicable decisions under `docs/adr/` and the applicable long-term specification in `docs/specs/<domain>/spec.md`.

`CONTEXT.md`, `CONTEXT-MAP.md`, `docs/specs/**` and `docs/adr/**` are domain documents. They follow the language rules in `docs/agents/writing.md` and are not classified by the current reader or author. Reuse the vocabulary already established. For a decision that a durable document owns, record the decision there and show the conflict explicitly; do not overwrite it silently. Create an ADR or `docs/specs/<domain>/spec.md` only when a durable decision or long-term behavior needs to be kept. A missing one is not a readiness gap, and an empty placeholder fulfills no duty.

## File structure

Most repositories have a single context:

```
/
├── CONTEXT.md
├── docs/
│   └── adr/
│       ├── 0001-event-sourced-orders.md
│       └── 0002-postgres-for-write-model.md
└── src/
```

When `CONTEXT-MAP.md` exists at the root, the repository has several contexts. The map gives the location of each context:

```
/
├── CONTEXT-MAP.md
├── docs/
│   └── adr/                          ← system-wide decisions
├── src/
│   ├── ordering/
│   │   ├── CONTEXT.md
│   │   └── docs/adr/                 ← decisions specific to the context
│   └── billing/
│       ├── CONTEXT.md
│       └── docs/adr/
```

The ARW repository already has a chosen domain layout: a root `CONTEXT.md`, or a root `CONTEXT-MAP.md` whose entries point to the context files. The `## Language` section of a context file may stay empty until the first term is settled. If the chosen layout is missing, report the repository setup gap; do not choose a layout or create context files.

## During the session

### Challenge against the glossary

When a term the user uses, or its meaning, conflicts with a term and meaning already registered in the applicable context file, point it out at once: "Your glossary defines 'cancel' as X, but you seem to mean Y. Which one is it?"

### Sharpen fuzzy language

When the user uses a vague or overloaded term, propose a precise canonical term: "You said 'account'. Do you mean the customer or the user? They are different concepts."

### Discuss concrete scenarios

When discussing domain relationships, test them against concrete scenarios. Construct scenarios that probe edge cases, so the user states exactly where the boundaries between concepts lie.

### Cross-reference with code

When the user describes how something works, check the code for consistency. If you find a contradiction, point it out: "Your code cancels the whole order, but you just said partial cancellation is allowed. Which one is correct?"

### Update the applicable context file inline

Once a term is settled and the user has explicitly confirmed it, prepare the matching change to the applicable context file. Do not accumulate changes into a batch. Before writing, follow `docs/agents/agent-writes.md` and the `rule-and-design-changes` Skill. Use the format in `./CONTEXT-FORMAT.md`.

A context file must not contain implementation details. It is not a specification, a scratch pad, or a place to store implementation decisions. It is only a glossary.

### Offer ADRs sparingly

Offer to create an ADR only when all three conditions in the "When to offer an ADR" section of `./ADR-FORMAT.md` are met, and use the format in that file.

## Long-term specification boundary

A long-term specification must be readable on its own and must keep the product behavior that persists. It records what implementers, callers, tests and reviewers must preserve:

- Product boundaries and public behavior.
- Security constraints.
- Persistent state and state transitions.
- Required ordering and failure semantics.
- Responsibility relations across documents.

Do not put implementation file navigation, helper functions, complete dependency-injection objects, test files, test fixture details, exhaustive test lists, or payload file enumerations into a long-term specification.

Put navigation into the README or developer guide, implementation detail into code and tests, specific operations into the applicable Agent guidance, and payload identity into its specification manifest. If an exact identity is part of a stable public or security contract, the specification may still name the file, command, field or result.

If the product provides a command-line interface, define its exact command-line contract once, in the applicable public behavior section. Do not copy it into a command appendix.

## Glossary removal

When removing a glossary entry, check the applicable `CONTEXT-MAP.md`, current and past issues, research material, ADRs, specifications and audit evidence. Find the references that still treat the glossary as the authority for a decision. Keep the decision in the document that actually owns the still-valid decision, and, while the term is still useful, explain it in that document.
