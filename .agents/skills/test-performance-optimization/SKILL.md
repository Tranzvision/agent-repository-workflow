---
description: Use when optimizing to reduce the runtime of an existing test suite.
name: test-performance-optimization
---

# Test performance optimization procedure

This procedure applies to optimization work whose goal is to reduce the runtime of an existing test suite. The runtime threshold for a single test callback, and the measurement after creating or semantically changing a test case, are owned by the Coverage section of `../validation/SKILL.md`. Use the target repository's existing test command, reporter or profiling feature. Do not presume a language, runtime or test framework.

## Baseline

Before starting performance optimization of an existing test suite, first confirm the authorized issue covering this work, using the Entry of the `implement` Skill. Before the first change, run the complete test suite once. Record the total suite runtime and the top 10 single test callbacks by runtime. Record the measurement command, the run environment and the unit of measurement, so later results can be compared on the same basis.

Prefer the repository's existing test command, reporter or profiling feature. If they cannot report the runtime of single callbacks, build a temporary and removable measurement entry point. Remove it after measuring, unless the issue explicitly requires it as a long-term capability.

If a known faster historical version exists, or the change in performance matches the scope of a batch of new tests, use that version or change scope as a structural control. Compare test declarations with actual callback counts, shared preparation and lifecycle calls, parameter matrices, instance counts and real external boundaries, to locate where repeated work starts. A historical control does not replace the complete-suite baseline of the current candidate.

When the current top 10 are independent slow cases, handle them one by one. If a single file or test group dominates the suite's runtime, or many new cases share the same preparation and verification cost, profile that file or group once and refactor it by the shared root cause. A shared refactor may affect cases outside this batch's list. The next batch still selects targets only from the complete-suite ranking taken after this batch ends.

## Optimization methods

Before optimizing, read the long-term specification and the applicable verification rules, and extract each observable result that must be proven. Existing compatibility or behavior contracts keep their responsibility to retain the corresponding results even when no single document restates them word for word. First judge the contract from the public Interface, the external results, and the failure and recovery commitments. Do not treat a behavior that a document does not list word for word as deletable product behavior.

Keep one minimal representative for each result that must be proven. Existing test callbacks, fixtures, test data and parameter matrices are only verification implementation. They are not an independent basis for keeping anything. Only an existing compatibility or behavior contract, or a requirement of an applicable document, can give a test point the responsibility to be kept. When one case can prove several necessary results, keep those assertions in it. Do not add extra test boundaries to it based on internal steps.

- Distinguish real boundary wiring from semantic combination. File systems, processes, command-line entry points, installation and release paths usually keep one or two real boundary cases that prove a success result or a key failure result. This number is a common starting point for finding the smallest sufficient set, not a cross-repository cap. Each independent boundary responsibility must have a corresponding case.
- Narrow each real boundary case itself. Use the smallest representative data that proves the wiring result, create the fewest files, start the fewest processes, and run the fewest complete lifecycle calls. Only the participants, scenarios, instances and data that the real boundary contract itself requires stay in that case. Parameters, formats, failures, multiple instances, multiple roles and aggregate combinations call the formal production parsing, binding, scoring or aggregation Interface with in-memory data.
- Place the equivalence classes of parameters, formats and errors for one production entry point into a single table-driven test callback. Choose representative inputs by the different observable results, failure impacts or recovery results. Do not aim for exhaustive parameters.
- Reuse shared and immutable preparation results. When several cases need the same input, do the source checkout, installation, Git operations, copying, release build or prepare/verify step once. Then create isolated copies for data that will be modified. Reuse must not turn case order into a passing condition.
- Remove preparation, data and lifecycle stages that are unrelated to the assertion's responsibility. If a formal lower-level Interface is already proven wired by one real boundary case, a semantic combination case calls that Interface directly and does not repeat the outer complete chain.
- For mutually independent reads or preparation work, use batch Interfaces, or run concurrently within resource limits. Keep a deterministic order, the first error, the concurrency limit, the failure impact and the recovery result. Where the results require sequential execution, keep it sequential.
- Command-line, installation and release tests keep the fewest end-to-end cases that prove the real entry point, parameter passing, output, exit status and the final file results. Verify other errors and combinations in a targeted way through the formal module Interface.

After a unified refactor, check the declared and actual callback counts together. For ordinary optimizations that keep coverage, state for each deleted or merged item which kept case or table row proves its original responsibility. In a value cleanup triggered by the user, low-risk independent observation losses that this run explicitly accepted are recorded honestly under the Value and authorization section of `../test-value-cleanup/SKILL.md`. Full replacement that does not exist is not required. Core guarantees are always kept. An unstated loss must not be counted as a timing optimization.

## Iteration

Each batch starts with one complete test-suite measurement. Record the total runtime and the current top 10 single callbacks by runtime. Freeze this batch's list of at most 10 cases. The first batch uses the baseline measurement. Later batches use directly the complete-suite result obtained when the previous batch ended, and do not repeat the same boundary measurement.

Work through each case in the batch list in turn:

1. Before editing, take a targeted measurement of the target case. If shared optimizations earlier in this batch may already have affected the case, use this result in place of the runtime at the start of the batch. A case that is already within the threshold records its result and is skipped.
2. For a case still over the threshold, analyze its main cost and its independent coverage responsibility. Then implement one improvement that keeps the necessary semantic coverage. Reduce cost by cutting repeated preparation, unnecessary file or process operations, or repeated work across boundaries. Do not split a test case just to reach the threshold.
3. Take a targeted measurement of the modified target case, and run the adjacent verification that the change requires.

During a batch, run broader verification only when a targeted verification fails, the measurement basis becomes invalid, or the risk of the change requires it. The complete test suite is not a fixed step for each case. After all cases in the batch are handled or skipped, run the complete test suite once, record the new total runtime and the top 10 single callbacks, and use that result as the baseline for the next batch.

Measure the target case both before and after the change, in a targeted way. Only when the result is near the threshold, the ranking is unstable, or the fluctuation is clear, measure at least 3 times and judge by the median. Otherwise measure once each by default.

The agent may on its own implement optimizations that are easy to revert, have no external effect, and change neither product semantics nor an independent coverage contract. Low-risk independent losses obtain authorization for this run's exact scope under the cleanup procedure, and an authorized batch does not request it again. A new independent loss, a public Interface or architecture change, a long-term dependency or a threshold exception is still handled under the important-decision rules, and does not expand an existing trade-off.

## Completion

When the goal is single-case performance, end the single-case loop once the new top 10 at the end of a batch all meet the repository threshold or an exact measured exception. When the total runtime still needs to fall, continue with the total-runtime goal the current issue has explicitly set, analyzing shared preparation, process startup, concurrency and the cost of test groups. Without such a goal, first record it and obtain the applicable decision. For value cleanup, judge the default complete-command goal and the end point of optimization by the Delete and optimize section of `../test-value-cleanup/SKILL.md`. Do not require a goal to be set again, and do not add unmodified slow callbacks to the extra targets. Keep the measurement and threshold-exception responsibility for each newly created or semantically changed callback. Do not treat callback-level compliance as completion of a complete-command goal that has not been reached.
