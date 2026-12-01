---
description: Shared vocabulary for designing deep modules. Use when the user wants to design or improve a module's interface, find deepening opportunities, decide where a seam goes, make code more testable or AI-navigable, or when another skill needs the deep-module vocabulary.
name: codebase-design
---

# Codebase Design

Design **deep modules**: a small interface hiding a large amount of behaviour, placed on a clean seam, and testable through that interface. Use this language and these principles whenever you design or refactor code. The goal is for callers to get leverage, maintainers to get locality, and everyone to get testability.

## Glossary

Use these terms strictly. Do not substitute "component", "service", "API" or "boundary". Consistent language is the entire point of this vocabulary.

**Module**: anything with an interface and an implementation. Deliberately scale-agnostic: it can be a function, a class, a package, or a slice across layers. _Avoid_: unit, component, service.

**Interface**: everything a caller must know to use the module correctly, including the type signature and also the invariants, ordering constraints, error modes, required configuration and performance characteristics. _Avoid_: API, signature (too narrow, refers only to the type-level surface).

**Implementation**: what sits inside a module, its body of code. It differs from an **Adapter**: a thing can be a small adapter with a large implementation (such as a Postgres repository), or a large adapter with a small implementation (such as an in-memory fake). Use "adapter" when discussing seams, and "implementation" otherwise.

**Depth**: leverage at the interface, meaning the amount of behaviour a caller (or test) can exercise per unit of interface learned. A module is **deep** when a large amount of behaviour sits behind a small interface, and **shallow** when the interface is nearly as complex as the implementation.

**Seam** _(Michael Feathers)_: a place where you can alter behaviour without editing in that place. It is the _location_ at which a module's interface lives. Deciding where a seam goes is itself a design decision, separate from what sits behind it. _Avoid_: boundary (clashes with DDD's bounded context).

**Adapter**: a concrete thing that satisfies an interface at a seam. It describes the _role_ (which slot it fills), not the substance (what is inside it).

**Leverage**: what callers get from depth: more capability per unit of interface learned. One implementation can pay back across N call sites and M tests.

**Locality**: what maintainers get from depth: change, bugs, knowledge and verification concentrated in one place rather than spread across callers. Fix it once, and the fix works everywhere.

## Deep vs shallow

**Deep module** = small interface + large implementation:

```
┌─────────────────────┐
│   Small Interface   │  ← few methods, simple parameters
├─────────────────────┤
│                     │
│  Deep Implementation│  ← complex logic hidden
│                     │
└─────────────────────┘
```

**Shallow module** = large interface + little implementation (avoid):

```
┌─────────────────────────────────┐
│       Large Interface           │  ← many methods, complex parameters
├─────────────────────────────────┤
│  Thin Implementation            │  ← just passes through
└─────────────────────────────────┘
```

When designing an interface, ask:

- Can I reduce the number of methods?
- Can I simplify the parameters?
- Can I hide more complexity inside?

## Principles

- **Depth is a property of the interface, not the implementation.** A deep module can be made of small, mockable, swappable parts inside, but those parts are not part of the interface. A module can have **internal seams** (private to its implementation, used by its own tests) as well as the **external seam** at its interface.
- **The deletion test.** Imagine deleting the module. If the complexity vanishes, the module was a pass-through. If the complexity reappears across N callers, the module was earning its keep.
- **The interface is the test surface.** Callers and tests cross the same seam. Wanting to test past the interface usually means the module is the wrong shape.
- **Criterion for introducing a seam**: see `./DEEPENING.md` (at least two plausible adapters).

## Designing for testability

Good interfaces make testing natural:

1. **Accept dependencies, do not create them.**

   ```typescript
   // Testable
   function processOrder(order, paymentGateway) {}

   // Hard to test
   function processOrder(order) {
     const gateway = new StripeGateway();
   }
   ```

2. **Return results, do not produce side effects.**

   ```typescript
   // Testable
   function calculateDiscount(cart): Discount {}

   // Hard to test
   function applyDiscount(cart): void {
     cart.total -= discount;
   }
   ```

3. **Keep the surface area small.** Fewer methods means fewer tests needed. Fewer parameters means simpler test setup.

## Relationships

- A **Module** has exactly one **Interface** (the surface it presents to callers and tests).
- **Depth** is a property of a **Module**, measured against its **Interface**.
- A **Seam** is where a **Module**'s **Interface** lives.
- An **Adapter** sits at a **Seam** and satisfies the **Interface**.
- **Depth** produces **Leverage** for callers and **Locality** for maintainers.

## Rejected framings

- **Depth as the ratio of implementation lines to interface lines** (Ousterhout): rewards padding the implementation. Use depth as leverage instead.
- **"Interface" as the TypeScript `interface` keyword or a class's public methods**: too narrow. The interface here includes every fact a caller must know.
- **"Boundary"**: clashes with DDD's bounded context. Say **seam** or **interface**.

## Going deeper

- **Deepen a cluster of modules given known dependencies**: see `./DEEPENING.md`, which covers dependency categories, seam discipline, and a testing strategy of replacing rather than layering.
- **Explore alternative interfaces**: see `./DESIGN-IT-TWICE.md`, which launches several sub-agents in parallel to design the interface in radically different ways, then compares them on depth, locality and seam placement.
