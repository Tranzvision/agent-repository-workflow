---
name: writing-for-agents
description: Writing documents for agents. Use when creating or editing skills, or modifying AGENTS.md or CLAUDE.md.
---

A reference for writing any document that an agent reads, including skills, `AGENTS.md` / `CLAUDE.md`, and documents reached through a pointer. The packaging differs, but the same levers apply: they make every kind of document predictable, so the agent runs the same _process_ on every run instead of producing the same output.

When the document you are writing is a skill, read `./SKILL-MECHANICS.md` for frontmatter, the choice of invocation, and routing skills.

## Context pointers

A **context pointer** is a reference held in the agent's context that names some material not in the context and encodes the conditions for reaching it. A skill's description is a context pointer, and a line in `AGENTS.md` that names a document is the same kind of object. What decides when and how reliably the agent reaches the material is the _wording_ of the pointer, not its target. Required reading placed behind a weakly worded pointer is a variance defect: polish the wording first, and inline the material only when polishing does not work.

A pointer does two jobs: it says what the material is, and it lists the **branches** that should trigger reaching it (a branch is a distinct situation the document handles, so different runs take different paths through it). A pointer that is always loaded costs on every turn, so every word in it deserves cutting harder than the body:

- **Leading words**: the pointer is where they do their triggering work.
- **One trigger per branch.** A synonym for the same branch is that branch written twice. Merge them and keep only the branches that really differ.
- **Remove identity information the body already carries.**

## The two loads

Every document and pointer you add spends one of two budgets:

- **Context load**: the cost to the agent's window of material that is always loaded, such as a line in `AGENTS.md` or a skill's description. Anything that sits in the context every turn costs tokens and attention whether or not it triggers.
- **Cognitive load**: the cost to the human, meaning which documents exist and when to look for which one. The human is the index. It is not a cost to minimize but the price of human authority: spend it where human judgment is needed, and remove it where it is not.

Material reached only through a pointer avoids context load, at the cost of the pointer's own line. Material with no pointer at all depends entirely on cognitive load.

## Information hierarchy

A document has two kinds of content: **steps** (actions the agent performs in order) and **reference** (definitions, rules and facts consulted as needed). They can mix freely: all steps (a recipe), all reference (review rules, or this skill), or both. The core decision is where each piece of material sits in the **information hierarchy**, a ladder ordered by how immediately the agent needs the material:

1. **Steps in the file**: the main level, meaning what the agent does, in order.
2. **Reference in the file**: consulted as needed. It is often a reasonable set of peers (all the rules of one review sit on the same level), which is a good arrangement, not a smell.
3. **Disclosed reference**: moved into a separate file and reached through a context pointer, loaded only when the pointer triggers. The range runs from sibling files in the same folder to a fully external reference that any document can point to.

Push too little down and the top level bloats; push too much down and you hide material the agent really needs. That tension is the whole decision.

**Progressive disclosure** is the act of moving material down the ladder: out of the main file and behind a pointer, so the top level stays clear. It is mainly a way to protect the hierarchy, not a token optimization. Branches are the cleanest criterion for disclosure: inline what every branch needs, and push behind a pointer what only some branches reach. When a document contains steps, reference that should have been disclosed buries the steps and makes whether the agent notices them a coin toss. That makes disclosure a lever on variance, not only on clarity.

**Co-location** is the in-file companion principle: the hierarchy decides how deep a piece of material sinks, and co-location decides what sits beside it once it arrives. Put one concept's definition, rules and caveats under the same heading instead of scattering them, so that reading one part brings its neighbors along. Test: the document should read like an explanatory document written for the agent, and grouped material reads that way while scattered material does not. (Unlike duplication, where one meaning appears in two places, scattering splits one meaning into fragments across several places.)

**Sprawl** is the failure mode here: a document is simply too long, even when every line is useful and unique. Attention is diluted by excess content, and each added line is one more line that must stay relevant. The remedy is the ladder: disclose reference behind pointers, and split by branch or by sequence, so each path carries only what it needs.

## Steps and completion criteria

Every step ends with a **completion criterion**, the condition that tells the agent the work is done. Two properties make it a lever:

- **Clarity**: can the agent tell done from not done? A vague boundary ("reach understanding") invites **premature completion**: ending before the step is really done, with attention sliding toward _finishing_. A visible later step, a **post-completion step**, provides pull; a crisp criterion is drag. Defend in order: **first sharpen the boundary** (local and cheap). Only when it cannot be made sharper _and_ you actually observe rushing should you hide the later steps by splitting the sequence, and hiding works only at a real context boundary (a handoff, or dispatching a subagent; an inline call leaves the later steps in the context, so nothing is hidden).
- **Demand**: how much it requires. "Every modified model is accounted for" forces thorough work in a way that "produce a list of changes" does not. Demand drives **legwork**, the digging an agent does inside a piece of work. It hides in the wording instead of being written as a separate step, and it does not depend on steps: "every rule has been applied" constrains a set of peer reference rules just as "every step has been completed" constrains a sequence. This is why pure reference documents also carry an exhaustiveness criterion.

The strongest criteria are both checkable and exhaustive.

## When to split

Splitting a document into two spends one of the two loads, so split only when the cut is worth it:

- **By sequence**: when a post-completion step tempts the agent to rush the current step, split a chain of steps apart. Keeping the later steps out of view increases legwork on the current task. Beware the reverse: merging a sequence exposes every step to what follows and invites premature completion.
- **By invocation**: specific to skills, see `./SKILL-MECHANICS.md`.

## Leading words

A **leading word** is a compact concept already present in the model's pretraining that the agent uses to think when it runs the document (_lesson_, _fog of war_, _tracer bullets_). It only repeats as a token and is never written as a sentence. It builds up a distributed definition and, by drawing on the model's existing priors, anchors a whole region of behavior at the smallest token cost. A coined word works if you define it clearly, but a made-up word draws on no priors, so you pay for the defined tokens what a pretrained vocabulary gives for free. Look for an existing word first.

It anchors twice. In the body it works as _execution_: each occurrence brings the same behavior, and in peer reference it focuses attention on the class of thing to look for. In a pointer it works as _invocation_: when the same word appears in your prompt, your documents and the codebase, the agent links that shared language to the material and reaches it more reliably.

Look for chances to restructure around a leading word. A triplet spelled out three times, or a pointer that needs a whole sentence to name one idea, is a paragraph waiting to collapse into a single token:

- "fast, deterministic, low overhead" becomes _tight_ (a tight loop).
- "a loop you trust" becomes _red_, where a fuzzy gate turns into a binary observable state (the loop is red on this bug, or it is not).

You win twice: fewer tokens, and a sharper hook for the agent's thinking. Assume every document carries restatements that a leading word could replace, and go find them.

**Negation** is the failure mode beside this lever. Steering by prohibition drags the prohibited behavior into the context and makes it _more_ likely, not less. _Do not think of an elephant_ fills the mind with elephants: negation is a faint modifier, overrun by a strongly activated concept, so the prohibition is partly read as an instruction to do the thing. Prefer the **positive** form: state the target behavior ("write one line of comment") so the prohibited behavior is never spoken. A prohibition earns a place only as a hard guardrail that cannot be stated positively, and even then it should be paired with a positive target so that attention lands on what to do.

## Pruning

- Keep **one source of truth** per meaning: a single authoritative place, so changing a behavior means changing one spot. **Duplication**, the same meaning in several places, adds maintenance and token cost, and it raises the meaning's prominence on the ladder above its real rank. (This is the accidental reverse of leading words: they deliberately repeat a token, never a meaning.)
- The **environment** is also a source of truth, including `package.json` scripts, configuration files, directory layout and `--help` output. A document that restates the environment is a **cache**: a copy of a query's result, which earns its load only when the query is expensive. Cache what the agent cannot find by looking: unwritten conventions, the reason behind a choice, traps that no configuration file admits to. Leave queries that take one file or one command to the environment, where they do not go stale.
- Check **relevance** line by line: does it still relate to what the document does? A line loses relevance either because it never related to the task (pure padding, or a branch that should have been disclosed) or because the behavior or world it describes has changed and it is stale. Shorter documents stay relevant more easily. Without pruning discipline, the default fate is **sediment**: additions feel safe and deletions feel risky, so stale layers accumulate until you must dig through them to find what still holds.
- Hunt **no-ops** sentence by sentence: instructions the model would follow by default, which cost load and say nothing. The test is whether the sentence changes behavior relative to the model's default. It is relative to the model, not to the reader: when two people disagree about a no-op, they disagree about the default behavior, which is settled by running the document, not by arguing. When a sentence fails the test, delete the whole sentence rather than trimming individual words. The test also scores leading words: a word too weak to override the default (_be thorough_, which an agent already does moderately well) is a no-op, and the fix is a stronger word (_relentless_), not a different technique.
