<!-- arw:managed:start -->
# Subagent Allocation

## Scope

This document governs task delegation, instance creation and reuse, and the model and reasoning effort of non-predefined subagents. The Main Agent that talks with the user and the Main Agent of other non-Reviewer runtime environments each manage their own subagents. Independent Reviewers follow the Single-agent execution section of `./reviewer.md`; the delegation and model-mapping rules below do not apply to them. Concurrency, capacity and idle threads are managed by the harness and by user-level configuration. Other predefined roles use their existing complete configuration. The subagent that jointly decides the Reviewer's spec change suggestions (the `rule-and-design-changes` Skill) is a predefined role and uses the same model and reasoning effort as its owning Main Agent.

## Delegation and reuse

Each runtime environment's Main Agent delegates work to suitable subagents where this does not reduce work quality, and keeps for itself the coordination, decisions and operations that it must perform personally. When the Main Agent that talks with the user must stop to ask the user a question, delegated work that is independent can still proceed, so that waiting does not hold back overall progress. That Main Agent may forward a small amount of user communication and does not block ordinary task delegation. When a Reviewer's input is missing or its work is blocked, it delivers an incomplete status as described in the Communication and observation section of `./reviewer.md`; it does not ask the user or the Main Agent that talks with the user. When a new user message changes the basis, authorisation or order of delegated work, the Main Agent that talks with the user promptly notifies the affected subagents.

Each runtime environment's Main Agent may delegate work that would pollute its own context, take up a large amount of context for no purpose, or does not justify using its own reasoning capacity and effort. After delegating, that Main Agent coordinates, and the delegated Agent carries out the execution. Reuse within the same domain keeps the understanding already gained.

Each runtime environment's Main Agent creates and assigns all instances in its own runtime environment, and prefers reusing a suitable existing instance that already holds context in the same domain. The following situations can justify creating a new instance:

- The work requires an independent review.
- The existing instance's context is already mixed or too long.
- The work truly needs parallel execution.

A new instance starts from a fresh context and does not fork the creator's context, so that it does not carry over the creator's untested assumptions.

The identity of an independent Reviewer, its initial context isolation and the reuse of its original thread follow the `reviewer-launch` Skill. The validity of its conclusions follows the Review handoff section of `./reviewer.md`.

A subagent may request a collaborator from its owning runtime environment's Main Agent, and does not create its own subordinate instances. That Main Agent provides the identifier of the assigned instance and the task relationship, so that the two can communicate directly.

Direct communication does not grant permission to change the task scope, assign write responsibility or decide important questions. File delivery uses `./agent-writes.md`, and a subagent is not required to return only advice for the Main Agent to rewrite.

## Task assessment

Assess the intellectual demand and the effort demand of a task separately. Intellectual demand measures the judgement required; effort demand measures the reasoning investment required.

| Tier | Intellectual demand | Effort demand |
| --- | --- | --- |
| Low | Find, extract or check facts by following explicit steps | Can be completed with a few direct deductions |
| Medium | Judge in context, analyse local problems | Needs multi-step deduction, comparison or cross-checking |
| High | Handle ambiguity, cross-domain constraints or open-ended design | Needs deep exploration of several paths, testing of assumptions and counterexamples |

The number of files and the amount of mechanical repetition do not by themselves raise a tier. Extracting explicit fields from many files may need only low-tier judgement and deduction, while a short open-ended architecture question may need high-tier judgement and deep reasoning.

## Allocation

Before creating each non-predefined subagent, read this document and select the parameters in this order:

1. Read the current repository configuration in the repository-owned section. If it is not yet configured, first complete the initial configuration according to `./subagent-model-setup.md`.
2. Select the model from the task's intellectual tier, then select the reasoning effort for that model from the effort tier. The configuration of the owning runtime environment's Main Agent is not used as a reference.
3. Create the subagent with the selected parameters. Codex's creation interface cannot set Fast per call, so this rule does not treat Fast state as a configurable mapping or a creation promise; Claude Code passes the selected mapping through the `model` and `effort` parameters of the Agent tool.

Agents do not enable Fast mode by default. Where a service tier can be set (the Reviewer configuration's `serviceTier`, Codex's `service_tier`, Claude Code's `/fast`), use the standard tier; enable Fast only when the user explicitly asks for it, and only for the scope the user names.
<!-- arw:managed:end -->
<!-- arw:repository-owned:start -->
## Repository model mapping

This repository uses the following Codex model mapping. First select the model by intellectual demand, then select the reasoning effort in that row by effort demand.

| Intellectual demand | Model | Low effort | Medium effort | High effort |
| --- | --- | --- | --- | --- |
| Low | `gpt-6-luna` | `low` | `medium` | `xhigh` |
| Medium | `gpt-6.1-terra` | `low` | `medium` | `high` |
| High | `gpt-6.1-sol` | `low` | `medium` | `high` |

Claude Code uses the following mapping. Where user-level rules set other model-selection requirements, the user-level rules take precedence.

| Intellectual demand | Model | Low effort | Medium effort | High effort |
| --- | --- | --- | --- | --- |
| Low | `haiku` | `low` | `medium` | `high` |
| Medium | `sonnet` | `low` | `medium` | `high` |
| High | `opus` | `low` | `medium` | `high` |

As a Baseline exception, this repository does not enable Fast mode: the positions above always use the standard tier and do not apply the exception that enables Fast when the user asks for it.
<!-- arw:repository-owned:end -->
