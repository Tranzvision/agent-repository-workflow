# UI Prototype

Generate **several radically different UI variants** on a single route and switch between them with a floating bottom bar. The user flips between variants in the browser, picks one (or takes parts from each), and discards the rest.

If the question is about logic or state rather than how something looks, you picked the wrong branch: use `./LOGIC.md` instead.

## When this is the right shape

- "What should this page look like?"
- "Before we settle, I want to see a few options for this dashboard."
- "Try a different layout for the settings page."
- Any time the user would otherwise spend a day choosing between three vague sketches in their head.

## Two sub-shapes - strongly prefer sub-shape A

When the UI prototype sits **next to the rest of the app**, variants are much easier to judge: real header, real sidebar, real data, real density. A one-off route standing alone is a vacuum, where each variant looks fine in isolation. Whenever an existing page can host the variants, default to sub-shape A. Use sub-shape B only when the prototype truly has no suitable nearby place.

### Sub-shape A - adjustment to an existing page (preferred)

The route already exists. The variants render on **the same route**, controlled by a `?variant=` URL query parameter. Existing data fetching, parameters and authentication stay unchanged; only the rendering is swapped. This is the default unless there is a clear reason to choose otherwise.

If the thing being prototyped does not have a page yet, but would *naturally live inside some page* (a new block on the dashboard, a new card on the settings page, a new step in an existing flow), it is still sub-shape A. Mount the variants inside the host page.

### Sub-shape B - a new page (last resort)

Use only when the thing being prototyped truly has no existing page that can hold it, for example a brand-new top-level screen, or a flow that cannot be embedded in any reasonable place.

Create a **one-off route** following the project's existing routing conventions; do not invent a new top-level structure. Name it so it is obviously a prototype (for example, include the word `prototype` in the path or file name). Use the same `?variant=` pattern.

Before choosing sub-shape B, check yourself: is there really no existing page to embed it in? An empty route hides the design problems that only show up on a page with real content.

In both sub-shapes, the floating bottom bar is exactly the same.

## Process

### 1. State the question and pick N

The default is **3 variants**. Beyond 5 they stop being radically different and become noise, so 5 is the ceiling.

Write the plan in one line, placed where the prototype lives or in a comment at the top of the file:

> "Three variants of the settings page, switched via `?variant=`, located on the existing `/settings` route."

This works whether or not the user is present to object at the moment.

### 2. Generate radically different variants

Draft each variant. Make each one respect:

- The page's purpose and the data it can access.
- The project's component library or styling system (TailwindCSS, shadcn, MUI, plain CSS, and so on).
- Clear exported component names, for example `VariantA`, `VariantB`, `VariantC`.

Variants must be **structurally different**: different layouts, different information hierarchy, different primary actions, not merely different colours. Three slightly tweaked card grids are not a UI prototype, just wallpaper. If two drafts are too similar, redo one of them with an explicit "do not use a card grid" instruction.

### 3. Wire them together

Create a single switcher component on the route:

```tsx
// pseudo-code — adapt to the project's framework
const variant = searchParams.get('variant') ?? 'A';
return (
  <>
    {variant === 'A' && <VariantA {...data} />}
    {variant === 'B' && <VariantB {...data} />}
    {variant === 'C' && <VariantC {...data} />}
    <PrototypeSwitcher variants={['A','B','C']} current={variant} />
  </>
);
```

Sub-shape A (existing page): keep all existing data fetching above the switcher; only the rendered subtree changes with the variant.

Sub-shape B (new page): the one-off route under `/prototype/<name>` mounts the same switcher.

### 4. Build the floating switcher

A small fixed-position bar centred at the bottom of the screen, with three parts:

- **Left arrow**: switch to the previous variant (cycles).
- **Variant label**: shows the current variant's key, and its name if the variant exports one, for example `B — Sidebar layout`.
- **Right arrow**: switch forward (cycles).

Behaviour:

- Clicking an arrow updates the URL query parameter (using the framework's router, such as Next's `router.replace` or React Router's `navigate`), so the variant can be shared and survives a refresh.
- Keyboard: the `←` and `→` arrow keys also switch. Do not intercept the arrow keys when an `<input>`, `<textarea>` or `[contenteditable]` has focus.
- Visually distinct from the page (for example a high-contrast pill with a faint shadow), so it is obvious it does not belong to the design being evaluated.
- Hidden in production builds: gate it with `process.env.NODE_ENV !== 'production'` or an equivalent check, so a prototype that is merged by mistake does not show the bar to users.

Put the switcher in a single shared component so both sub-shapes can reuse it. Place it where the project keeps its shared UI.

### 5. Hand it over

Give the URL (and the keys of `?variant=`). The user looks at the variants whenever convenient. The most valuable feedback is often **"I want B's header with C's sidebar"**, which is the design they actually want.

### 6. Capture the answer and clean up

Once a variant wins, record the answer first (which variant and why), then keep the prototype as described in `./SKILL.md`. Keep the full prototype as described there, merge the winner into the production code, and delete the prototype-only variants and switcher from production code:

- **Sub-shape A**: merge the winner into the existing page; remove the losing variants and the switcher from the trunk.
- **Sub-shape B**: promote the winning variant to a permanent route; remove the one-off route and the switcher from the trunk.

Prototype-only variant components and switchers left in production code rot quickly and confuse the next reader.

## Anti-patterns

- **Variants that differ only in colour or copy.** That is fine-tuning, not a prototype. Real variants diverge structurally.
- **Variants sharing too much code.** Sharing a `<Header>` is fine; sharing a `<Layout>` defeats the purpose. Each variant must be free to discard the layout.
- **Wiring variants to real mutating actions.** A read-only prototype is fine. If a variant needs to change data, point it at a stub, because the question is "what should this look like", not "does the backend work".
- **Promoting the prototype straight to production.** Variant code is written under prototype constraints (no tests, minimal error handling). Rewrite it to project standards when merging.
