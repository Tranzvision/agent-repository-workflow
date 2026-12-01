# ADR format

ADRs live in `docs/adr/` and use sequential numbers: `0001-slug.md`, `0002-slug.md`, and so on.

Create the `docs/adr/` directory only when the first ADR is needed.

## Template

```md
# {Short title of the decision}

{One to three sentences: the context, the decision that was made, and why.}
```

That is all. An ADR can be a single paragraph. Its value is recording what decision was _made_ and _why_, not filling in sections.

## Optional sections

Add the following sections only when they add real value. Most ADRs do not need them.

- **Status** front matter (`proposed | accepted | deprecated | superseded by ADR-NNNN`) - useful when the decision is revisited
- **Considered Options** - add only when the rejected alternatives are worth keeping
- **Consequences** - add only when a non-obvious downstream impact needs to be stated

## Numbering

Scan `docs/adr/` for the highest existing number and add one.

## When to offer an ADR

All three conditions must hold:

1. **Hard to reverse** - the cost of changing one's mind later is not negligible.
2. **Surprising without context** - a future reader looking at the code will ask: "Why did they do it this way?"
3. **The result of a real trade-off** - real alternatives existed, and one was chosen for specific reasons.

If the decision is easy to reverse, do not create an ADR, since it can simply be reversed later. If it is not surprising, nobody will ask why. If no real alternative existed, there is nothing to record beyond "we used the obvious option".

### What qualifies

- **Architectural shape.** "We use a single repository." "The write model is event-sourced; the read model is projected to Postgres."
- **Integration patterns between contexts.** "Ordering and Billing communicate through domain events, not synchronous HTTP."
- **Technology choices that lock you in.** Databases, message buses, auth providers, deployment targets. Not every library, only choices that would take a quarter to replace.
- **Boundary and scope decisions.** "Customer data is owned by the Customer context; other contexts reference it only by ID." Explicit negatives are as valuable as positives.
- **Deliberate departures from the obvious path.** "We use hand-written SQL instead of an ORM because of X." Include any case where a reasonable reader would expect the opposite. These records stop the next engineer from "fixing" a choice that was made on purpose.
- **Constraints not visible in the code.** "We cannot use AWS because of compliance requirements." "Response time must stay under 200 ms because of the partner API contract."
- **Rejected alternatives whose reasons are not obvious.** If GraphQL was considered and REST chosen for a subtle reason, record it, or six months later someone will propose GraphQL again.
