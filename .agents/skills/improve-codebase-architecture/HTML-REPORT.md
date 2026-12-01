# HTML Report Format

An architecture review is rendered as a single self-contained HTML file in the session workspace (see `docs/agents/environment.md`). Tailwind and Mermaid both come from a CDN. Mermaid handles graph-shaped diagrams reliably; hand-built divs and inline SVG give a more editorial look (quality charts, cross-sections). Mix the two: do not let everything rely on Mermaid, or the report starts to look uniform.

The visible text of the report is written in the user's language. The `lang` attribute carries that language's code (a machine value, not translated).

## Scaffold

```html
<!doctype html>
<html lang="{{report language code}}">
  <head>
    <meta charset="utf-8" />
    <title>{{architecture review title in the report language}} - {{repo name}}</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <script type="module">
      import mermaid from "https://cdn.jsdelivr.net/npm/mermaid@11/dist/mermaid.esm.min.mjs";
      mermaid.initialize({ startOnLoad: true, theme: "neutral", securityLevel: "loose" });
    </script>
    <style>
      /* A small layer of custom styles for what Tailwind cannot override cleanly:
         dashed Seams, hand-drawn-looking arrows, etc. */
      .seam { stroke-dasharray: 4 4; }
      .leak { stroke: #dc2626; }
      .deep { background: linear-gradient(135deg, #0f172a, #1e293b); }
    </style>
  </head>
  <body class="bg-stone-50 text-slate-900 font-sans">
    <main class="max-w-5xl mx-auto px-6 py-12 space-y-12">
      <header>...</header>
      <section id="candidates" class="space-y-10">...</section>
      <section id="top-recommendation">...</section>
    </main>
  </body>
</html>
```

## Header

Repository name, date, and a compact legend: solid frame = module, dashed = seam, red arrow = leak, thick black frame = deep module. Do not write an introduction paragraph; go straight to the candidates.

## Candidate card

The diagram carries the main weight. Text is sparse and plain, and uses the terms of the glossary without decoration (from the `$codebase-design` Skill).

Each candidate is an `<article>`:

- **Title**: short, naming what is being deepened (for example "Fold the Order intake pipeline").
- **Badge row**: recommendation strength (`Strong` = emerald, `Worth exploring` = amber, `Speculative` = slate grey), plus dependency category tags (`in-process`, `local-substitutable`, `ports & adapters`, `mock`).
- **Files**: monospaced list, `font-mono text-sm`.
- **Before/after diagram**: the core. Two columns side by side. See the patterns below.
- **Problem**: one sentence. What is wrong.
- **Solution**: one sentence. What changes.
- **Benefits**: bullet list, no more than 6 words each. For example "tests cross one Interface only", "pricing logic no longer leaks", "4 shallow wrappers deleted".
- **ADR hint** (if applicable): one line in an amber-tinted box.

No long explanations. If a diagram needs a whole paragraph to be understood, redraw the diagram.

## Diagram patterns

Choose the pattern that fits the candidate. They can be mixed. Do not make every diagram look the same; the variety is part of the meaning.

### Mermaid graph (the workhorse for dependency / call flows)

When the point is "X calls Y calls Z, a tangle", use Mermaid `flowchart` or `graph`. Wrap it in a Tailwind-styled card so it does not look out of place. Use classDef to colour leaking edges red and deep modules black. A sequence diagram suits "before: 6 round trips; after: 1".

```html
<div class="rounded-lg border border-slate-200 bg-white p-4">
  <pre class="mermaid">
    flowchart LR
      A[OrderHandler] --> B[OrderValidator]
      B --> C[OrderRepo]
      C -.leak.-> D[PricingClient]
      classDef leak stroke:#dc2626,stroke-width:2px;
      class C,D leak
  </pre>
</div>
```

### Hand-built boxes-and-arrows (when Mermaid's layout does not cooperate)

Modules are `<div>`s with a border and a label. Arrows are inline SVG `<line>` or `<path>` elements positioned absolutely over the container. Use this when you want the "after" diagram to look like one thick-bordered deep module with its internal detail greyed out, which Mermaid cannot render at the right visual weight.

### Cross-section (for layered shallowness)

Stacked horizontal bands (`h-12 border-l-4`) show the layers one call passes through. Before: 6 thin layers that do nothing. After: 1 thick band labelled with the merged responsibility.

### Mass diagram (for "the Interface is as wide as the implementation")

Each module is drawn as two rectangles, one for the Interface surface area and one for the implementation. Before: the Interface rectangle is nearly as tall as the implementation rectangle (shallow). After: the Interface rectangle is short and the implementation rectangle is tall (deep).

### Call-graph collapse

Before: a function call tree rendered as nested boxes. After: the same tree collapsed into one box, with the calls that are now internal shown faded inside it.

## Style guidance

- Editorial, not corporate dashboard. Generous whitespace. Headings may use a serif face (`font-serif` with stone/slate works well).
- Restrained colour: one accent (emerald or indigo), red for leaks, amber for warnings.
- Keep diagrams at about 320px high, so a before/after pair sits side by side without scrolling.
- Module labels inside diagrams use `text-xs uppercase tracking-wider`, so they read as schematic labels, not UI.
- The only scripts are the Tailwind CDN and the Mermaid ESM import. The rest of the report is static: no application code and no interaction beyond Mermaid's own rendering.

## Top recommendation section

One larger card: the candidate name, a one-sentence reason, and an anchor link to its card. Nothing more.

## Tone

Plain and concise, with architectural nouns and verbs taken directly from the `$codebase-design` Skill. Brevity is not an excuse to leave the vocabulary. Also do not use "layer" or "wrapper" to mean a module.

**Wording that fits the style** (shown in English; write them in the report language):

- "The Order intake module is shallow: its interface is nearly as large as its implementation."
- "Pricing logic leaks across the seam."
- "Deepen it: one Interface, one test site."
- "Two adapters make the seam real: HTTP in production, in-memory in tests."

**Benefit bullets** state the gain with glossary terms: _"locality: the bug is concentrated in one module"_, _"leverage: one Interface, N call sites"_, _"the interface shrinks; the implementation absorbs those wrappers"_. Do not write _"easier to maintain"_ or _"cleaner code"_: these words are not in the glossary and do not deserve that place.

No hedging, no preamble, no "It is worth noting that...". If a sentence can be a bullet, make it a bullet. If a bullet can be deleted, delete it. If a word is not in the `$codebase-design` glossary, first look for a word that is, before inventing a new one.
