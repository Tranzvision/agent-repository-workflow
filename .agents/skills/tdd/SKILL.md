---
description: Test-driven development. Use when the user wants to build a feature or fix a bug test-first, mentions "red-green-refactor", or wants integration tests.
name: tdd
---

# Test-driven development

TDD is a red → green cycle. This Skill is the reference for making the cycle produce tests worth keeping: what a good test is, where tests go, anti-patterns, and the rules of the loop. Every section applies in every cycle; consult it before and during the loop, not after.

When exploring the codebase, read `CONTEXT.md` (if it exists) so that test names and Interface vocabulary match the project's domain language, and follow the ADRs of the area you are changing.

## What a good test is

A test verifies behaviour through the public Interface, not implementation details. The code can be rewritten entirely and the test should not change. A good test reads like a specification: "user can checkout with valid cart" states exactly what capability exists, and because it does not depend on internal structure, it survives refactoring.

Examples are in `./tests.md`; mocking guidance is in `./mocking.md`.

## Seams: where tests go

A **seam** is the public boundary you test through: observe behaviour at that Interface without reaching into the internals. Tests sit on a seam, never against internal implementation.

**Test only on seams agreed in advance.** Before writing any test, write down the seam under test and confirm it with the user. Do not write tests on unconfirmed seams. Not everything can be tested; agreeing seams in advance keeps the test effort on critical paths and complex logic rather than every edge case.

Ask: "What is the public Interface, and which seams should be tested?" Give a one-line note for each candidate seam: what it catches, and what it does not catch.

When the shape of the Interface itself is in doubt (how deep a module is, where a seam should be, what the Interface should expose), use the `$codebase-design` Skill for vocabulary. It is the shared source for the terms module, interface, depth, seam, adapter, leverage and locality; it is a reference to consult, not a session to run.

## Anti-patterns

- **Coupling to implementation**: mocking internal collaborators, testing private methods, or verifying through a side channel (querying the database instead of using the Interface). Sign: the test breaks when you refactor, though the behaviour did not change.
- **Tautology**: the assertion recomputes the expected value the way the code does (`expect(add(a, b)).toBe(a + b)`, a snapshot derived by hand the same way, a constant equal to itself), so it always passes and never disagrees with the code. The expected value must come from an independent source: a known-correct literal, a hand-computed example, or the specification.
- **Horizontal slicing**: writing all the tests first, then all the implementation. Batch tests verify _imagined_ behaviour: you test the _shape_ of things, not user-facing behaviour, the tests become insensitive to real change, and you commit to a test structure before understanding the implementation. Use **vertical slices** instead: one test → one implementation → repeat, each test a **tracer bullet** that responds to what the previous cycle taught you.

## Rules of the loop

- **Red before green.** Write the failing test first, then only the code that just makes it pass. Do not anticipate future tests or add speculative features.
- **One slice at a time.** One seam, one test, one minimal implementation per cycle.
- **Refactoring is not part of this loop.** It belongs to the review stage (see the `code-review` Skill), not to the red → green implementation cycle.
