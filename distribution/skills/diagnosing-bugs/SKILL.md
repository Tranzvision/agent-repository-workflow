---
description: Diagnosis loop for hard bugs and performance regressions. Use when the user says "diagnose" or "debug this", or reports something broken, throwing, failing or slow.
name: diagnosing-bugs
---

# Diagnosing Bugs

A discipline for hard bugs. A phase may be skipped only with a stated reason.

When exploring the codebase, read `CONTEXT.md` (if it exists), build a clear mental model of the relevant modules, and check the ADRs for the area you are changing.

## Redact

This Skill has you show commands, output and captured artifacts. **Redact every secret first**, replacing it in place with `<REDACTED>`. Have the loop read credentials from environment variables so they stay in the environment and do not appear in what you show. Captured artifacts carry auth headers, so quote only the lines that carry the signal.

If the redacted output is not enough to diagnose the bug, say so and ask the user.

## Phase 1: Build a feedback loop

**This is the core of the Skill.** The rest is mechanical work. If you have a **tight** pass/fail signal for _this_ bug, one that goes red for _this_ bug, you can find the cause; bisection, hypothesis testing and instrumentation only consume that signal. Without one, staring at the code will not save you.

Invest disproportionate effort here. **Be aggressive. Be creative. Refuse to give up.**

### Ways to build the loop (roughly in this order)

1. Write a **failing test** at any seam that reaches the bug: unit, integration or e2e.
2. Write a **curl / HTTP script** against a running dev server.
3. **CLI invocation** with fixture input, diffing stdout against a known-correct snapshot.
4. **Headless browser script** (Playwright / Puppeteer): drive the UI and assert on the DOM, console or network.
5. **Replay a captured trace.** Save a real network request, payload or event log to disk, and replay it through the code path in isolation.
6. **Throwaway harness.** Start a minimal subset of the system (one service, mocked dependencies), and call one function that reaches the code path with the bug.
7. **Property or fuzz loop.** If the bug is "sometimes the output is wrong", run 1000 random inputs and find the failure pattern.
8. **Bisection harness.** If the bug appears between two known states (commits, datasets, versions), automate "start at state X, check, repeat" so it runs under `git bisect run`.
9. **Differential loop.** Send the same input to the old and new versions (or two configurations) and diff the outputs.
10. **HITL bash script.** Last resort. If a person must click through something, drive _them_ with `scripts/hitl-loop.template.sh` so the loop still has structure. Their captured output feeds back to you.

Once you have the right feedback loop, you are nine-tenths of the way to fixing the bug.

### Tighten the loop

Treat the loop as a product. Once you have _a_ loop, **tighten** it:

- Can it be faster? (Cache setup, skip unrelated initialization, narrow the test scope.)
- Can the signal be sharper? (Assert the specific symptom, not "did not crash".)
- Can it be more deterministic? (Pin time, seed the RNG, isolate the file system, freeze the network.)

A 30-second flaky loop is barely better than no loop. A 2-second deterministic loop is a debugging superpower.

### Non-deterministic bugs

The goal is not a clean reproduction but a **higher reproduction rate**. Loop the trigger 100 times, parallelise it, add stress, narrow the timing window, and inject sleeps. A bug that reproduces 50% of the time can be debugged. A bug at 1% cannot, so keep raising the rate until it can be.

### When you genuinely cannot build a loop

Stop and say so explicitly. List what you tried. Ask the user for: (a) access to an environment where the problem reproduces, (b) redacted captured artifacts (HAR file, log dump, core dump, timestamped screen recording), or (c) permission to add temporary production instrumentation. **Do not** keep forming hypotheses without a loop.

### Completion criterion: a tight loop that goes red

Phase 1 is complete when the loop is both **tight** and **red-capable**: you can name **one command** (a script path, a test invocation or a curl), it **has run at least once** (show the invocation and its redacted output), and:

- [ ] **Red-capable**: it drives the real bug code path and asserts the **exact symptom the user described**, so it goes red for this bug and green once fixed. "It runs without errors" is not enough; it must _catch this specific bug_.
- [ ] **Deterministic**: the same conclusion on every run (for a flaky bug, a high reproduction rate as above).
- [ ] **Fast**: seconds, not minutes.
- [ ] **Agent-runnable**: you can run it unattended; a person is involved in the loop only through `scripts/hitl-loop.template.sh`.

If you find yourself reading code to form theories before this command exists, **stop: you are jumping to hypotheses, the failure this Skill exists to prevent.** Without a red-capable command there is no Phase 2.

## Phase 2: Reproduce and minimise

Run the loop. Watch it go red, and the bug appears.

Confirm:

- [ ] The loop produces the failure mode the **user** described, not another failure that happens to be nearby. A wrong bug fixed is a wrong fix.
- [ ] The failure reproduces across multiple runs (for a non-deterministic bug, at a rate high enough to debug against).
- [ ] You have captured the exact symptom (error message, wrong output, slow timing) so that later phases can verify the fix targets it.

### Minimise

Once it is red, shrink the reproduction to the **smallest scenario that still goes red**. Remove inputs, callers, configuration, data and steps **one at a time**, re-running the loop after each cut, and keep only the parts the failure depends on.

Why: a minimal reproduction shrinks the hypothesis space in Phase 3 (fewer moving parts to suspect) and becomes the clean regression test in Phase 5.

Done means **every remaining element is load-bearing**: remove any one of them and the loop goes green.

Do not move on until the bug is both reproduced **and** minimised.

## Phase 3: Hypothesise

Before testing any hypothesis, generate **3 to 5 ranked hypotheses**. Producing only one anchors you on the first plausible idea.

Each hypothesis must be **falsifiable**: state the prediction it makes.

> Format: "If <X> is the cause, then <changing Y> will make the bug disappear / <changing Z> will make it worse."

If you cannot write the prediction, the hypothesis is a feeling. Discard it or sharpen it.

**Show the ranked list to the user before testing.** They often have domain knowledge that re-ranks it immediately ("we just deployed a change touching item 3"), or they know which hypotheses they have already ruled out. This checkpoint is cheap and can save a lot of time. Do not block on it: if the user is not available, continue with your own ranking.

## Phase 4: Instrument

Each probe must map to one specific prediction from Phase 3. **Change one variable at a time.**

Tool preference:

1. **Debugger or REPL inspection** where the environment supports it. One breakpoint beats ten log lines.
2. **Targeted logs** at the boundaries that distinguish the hypotheses.
3. Never "log everything and grep".

**Tag every debug log** with a unique prefix such as `[DEBUG-a4f2]`. Cleanup is then a single grep. Untagged logs survive; tagged logs get removed.

**Performance branch.** For a performance regression, logs are usually the wrong tool. Instead, establish a baseline measurement first (a timing harness, `performance.now()`, a profiler, a query plan), then bisect. Measure first, fix second.

## Phase 5: Fix and regression test

Write the regression test **before** the fix, but only when a **correct seam** exists.

A correct seam is one where the test can reproduce the **real pattern** in which the bug occurs at the call site. If the only available seam is too shallow (the bug needs several callers but the test has only one, or a unit test cannot reproduce the call chain that triggers the bug), a regression test written there gives false confidence.

**If no correct seam exists, that is itself a finding.** Record it. The codebase's architecture is blocking the bug from being locked down. Flag it for the next stage.

If a correct seam exists:

1. Turn the minimised reproduction into a failing test at that seam.
2. Watch it fail. If you forced it red by changing code or fixtures, first `diff` against the original copy to prove the change took effect, then trust the failure.
3. Apply the fix.
4. Watch it pass.
5. Re-run the Phase 1 feedback loop against the original, un-minimised scenario.

## Phase 6: Cleanup

Before declaring the work complete:

- [ ] The original reproduction no longer reproduces (re-run the Phase 1 loop)
- [ ] The regression test passes (or the absence of a seam is recorded)
- [ ] All `[DEBUG-...]` instrumentation is removed (`grep` for the prefix)
- [ ] Throwaway prototypes are deleted (or moved to the session workspace, see `docs/agents/environment.md`)
- [ ] The hypothesis that was proven correct is written in the commit or PR description, so the next debugger can learn from it
