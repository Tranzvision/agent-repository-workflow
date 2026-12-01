# CONTEXT.md format

## Structure

```md
# {Context name}

{One or two sentences on what this context is and why it exists.}

## Language

**Order**:
{One or two sentences on the term.}
_Avoid_: Purchase, transaction

**Invoice**:
A payment request sent to the customer after delivery.
_Avoid_: Bill, payment request

**Customer**:
A person or organization that places an order.
_Avoid_: Client, buyer, account
```

## Rules

- **An empty glossary is allowed.** A context with no settled project terms yet keeps the `## Language` heading with no entries under it.
- **Make a choice.** When several words name one concept, pick the most suitable one and list the others under `_Avoid_`.
- **Keep definitions short.** One or two sentences at most. Define what the term _is_, not what it _does_.
- **Include only terms specific to this project's context.** General programming concepts (timeouts, error types, tool patterns) do not belong here, even if the project uses them heavily. Before adding a term, ask: is this a concept unique to this context, or a general programming concept? Only the first kind belongs here.
- **Group terms under subheadings when natural clusters appear.** If all terms belong to one coherent area, a flat list is enough.

## Single vs multi-context repos

**Single context (most repositories):** the repository root has one `CONTEXT.md`.

**Multiple contexts:** a `CONTEXT-MAP.md` at the repository root lists the contexts, where they are, and how they relate:

```md
# Context Map

## Contexts

- [Ordering](./src/ordering/CONTEXT.md) - receives and tracks customer orders
- [Billing](./src/billing/CONTEXT.md) - generates invoices and processes payments
- [Fulfillment](./src/fulfillment/CONTEXT.md) - manages warehouse picking and dispatch

## Relationships

- **Ordering → Fulfillment**: Ordering emits `OrderPlaced` events; Fulfillment consumes them to start picking
- **Fulfillment → Billing**: Fulfillment emits `ShipmentDispatched` events; Billing consumes them to generate invoices
- **Ordering ↔ Billing**: shared types `CustomerId` and `Money`
```

This Skill uses the layout the repository has already chosen:

- If `CONTEXT-MAP.md` exists, read it to find the contexts.
- If only a root `CONTEXT.md` exists, it is a single context.
- If neither exists, report the repository setup gap; do not choose a layout or create context files.

When several contexts exist, decide which one the current topic belongs to. If it is unclear, ask the user.
