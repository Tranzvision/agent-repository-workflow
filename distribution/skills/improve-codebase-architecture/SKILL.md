---
description: Scan the codebase for deepening opportunities, present them as a visual HTML report, then grill the one you pick.
name: improve-codebase-architecture
disable-model-invocation: true
---

# Improve Codebase Architecture

Find architectural friction and propose **deepening opportunities**: refactors that turn shallow modules into deep ones. The aim is testability and AI navigability.

This command is grounded in the project's domain model and built on a shared design vocabulary:

- Run the `$codebase-design` Skill to get the architectural vocabulary (**module**, **interface**, **depth**, **seam**, **adapter**, **leverage**, **locality**) and its principles (the deletion test, "the interface is the test surface", "one adapter = hypothetical seam, two adapters = real seam").
- The domain language in `CONTEXT.md` names good seams; ADRs in `docs/adr/` record decisions this command should not re-litigate.

## Process

### 1. Explore

**Scope first, YAGNI.** The payoff of deepening a module is making future changes to it easier, so weight recently changed areas more heavily. Decide _where to look_ before looking:

- If the user named a direction (a module, a subsystem, a pain point), follow it and skip the inference below.
- Otherwise, walk back through a meaningful stretch of history (`git log --oneline`) and find the codebase's hotspots: the files and areas that keep reappearing, so that those paths draw your attention first. If changes are scattered and no clear hotspot emerges, widen the scope.

Read the applicable context files first, along with any ADRs for the area you are changing.

The Main Agent creates or reuses a collaborator to walk the codebase, per `docs/agents/subagent-allocation.md`. If you are a subagent, ask the Main Agent for that collaborator and wait for the allocation. The Main Agent checks capacity and assigns the scope. Explore naturally, and note where you feel friction:

- Where does understanding one concept require bouncing between many small modules?
- Where are modules **shallow**, that is, the interface is nearly as complex as the implementation?
- Where have pure functions been extracted for testability, while the real bugs hide in how they are called (no **locality**)?
- Where do tightly coupled modules leak across their seams?
- Which parts of the codebase are untested, or hard to test through the existing interface?

Apply the **deletion test** to anything you suspect is shallow: would deleting it concentrate complexity, or just move it? "Concentrates" is the signal you want.

### 2. Present candidates as an HTML report

Write a CDN-dependent HTML file to the session workspace (see `docs/agents/environment.md`), so nothing is left in the repo's tracked paths. Write it to `<workspace>/architecture-review-<timestamp>.html`, so each run gets a new file. Open it for the user (`xdg-open <path>` on Linux, `open <path>` on macOS, `start <path>` on Windows), and tell them the absolute path.

The report uses **Tailwind (CDN)** for layout and styling, and **Mermaid (CDN)** for diagrams wherever a graph, flow or sequence expresses the structure reliably. Mix Mermaid with hand-crafted CSS/SVG visuals: use Mermaid where the relationships are graph-shaped (call graphs, dependencies, sequences), and hand-built divs/SVG where you want something more editorial (quality diagrams, cross-sections, collapsing animations). Each candidate gets a **before/after visualisation**. Make it visual.

Render one card per candidate, with the fields described in the Candidate card section of `./HTML-REPORT.md`. Explain the benefit in terms of locality and leverage, and say how the tests would improve.

Close the report with a **Recommended first** section: which candidate you would tackle first, and why.

**Use the vocabulary of the applicable context file for the domain parts, and the vocabulary of `$codebase-design` for the architectural parts.** If the file defines "Order", say "Order intake module", not "FooBarHandler", and not "Order service".

**ADR conflicts**: if a candidate contradicts an existing ADR, raise it only when the friction is real enough to warrant revisiting that ADR. Flag it in the card explicitly (for example as a warning callout: _"Contradicts ADR-0007, but worth reopening because..."_). Do not list every theoretical refactor the ADR forbids.

For the full HTML skeleton, diagram patterns and styling guidance, see `./HTML-REPORT.md`.

Do **not** propose interfaces yet. Once the file is written, ask the user: "Which of these would you like to explore?"

### 3. Grilling loop

Once the user picks a candidate, run the `$grilling` Skill to walk the decision tree with them: constraints, dependencies, the shape of the deepened module, what sits behind the seam, and which tests survive.

As decisions crystallise, update the domain model in place by running the `$domain-modeling` Skill:

- **Naming the deepened module with a concept not in the applicable context file?** Add the term there.
- **Clarifying a fuzzy term during the conversation?** Update the applicable context file on the spot.
- **User rejects the candidate for a load-bearing reason?** Offer to record an ADR, phrased along these lines: _"Want me to record this as an ADR so future architecture reviews don't re-suggest it?"_ Offer only when a future explorer genuinely needs the reason to avoid re-suggesting the same thing. Skip ephemeral reasons ("not worth it right now") and self-evident ones.
- **Want to explore alternative interfaces for the deepened module?** Run the `$codebase-design` Skill and use its design-it-twice parallel sub-agent pattern.
