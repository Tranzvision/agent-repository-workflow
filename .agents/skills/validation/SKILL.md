---
description: Use before changing behaviour, adding or modifying tests, or running verification: determine the required checks (`arw text check`, `arw terms check`, the Code Map and the repository test command), the principles for test coverage and selection, result reuse, and verification of pure documentation changes.
name: validation
---

# Validation

Determine what to verify from the active issue and the validation commands the repository declares. The repository declares its runner, build, browser and online verification commands in the Repository-owned region of the root `AGENTS.md`. Do not infer these commands from the source project, and do not add tools the repository has not chosen. During implementation, use the minimal targeted checks; before completion, obtain a valid result from the full repository test suite.

## Required checks

Before reporting that any implementation or documentation issue is complete, obtain current valid results for the following checks. They supplement the repository test suite and do not replace it:

- `arw text check` passes.
- `arw terms check --include .scratch/<NNNN>-<effort-slug>/` passes, with the placeholder replaced by the issue's actual repository-relative effort directory.
- When the Repository Profile configures a Code Map, `arw code-map verify` passes. It proves only structural coverage; when the issue changes the corresponding code or the responsibility of a directory, check the description itself.

Language proportion is not a required check; call `arw language inspect` when needed, as described in `docs/agents/writing.md`.

For each acceptance criterion, record concrete evidence that identifies the test, command, file or check supporting the result. A passing command does not prove a requirement it did not actually exercise.

## Coverage

- Apply minimal sufficient coverage: based on the requirements, the test boundaries and the actual regression risk, choose the smallest set of tests that proves the behaviour. Parameter variations are covered separately only when they produce different observable results, failure impacts or recovery outcomes. Before adding a test, confirm that existing tests cannot prove that independent risk; when several tests prove the same behaviour, keep the cheaper test whose failure reason is clear.
- Do not write tautological tests that only repeat the implementation logic, for example asserting that a document contains a rule sentence; fixed formats that machines read are the exception.
- Routine tests do not use the network. Where feasible, isolate file system, process and online-service behaviour behind the repository's existing public boundaries.
- Within the authorized scope, choose ordinary and real end-to-end cases on your own. A real end-to-end flow already executed in routine work usually does not get a new test; for a situation that routine work almost never covers and that carries an independent regression risk, state with a concrete observable result why it is necessary, and keep the minimum number of cases. Adding a test does not grant permission to change product semantics, widen the issue, or delete core coverage.
- When a design produces observable results through several implementation layers, verify the final result directly. Require an intermediate value on its own only when that value is itself part of a public contract, a persistent piece of evidence, an authorization or security boundary, or when the final result cannot prove the governed property.
- For operations that `docs/agents/writing.md` (Batch operations) says should be batched, compare different input sizes; verify that all inputs and the necessary semantics are preserved, and that the number of mergeable calls does not grow with the number of data items. Batch writes must also verify the authorization scope, failure impact, retry, recovery and transaction outcome. When independent facts need independent operations, do not assert a fixed total number of calls, and do not treat measured elapsed time as an automatic failure condition.
- The per-test callback time threshold is declared by the target repository in the Repository-owned region of the root `AGENTS.md`; when none is declared the default is 100 milliseconds, and the agent does not ask the user. The threshold counts the setup the callback waits on and the behaviour and assertions it actually executes; a parent callback that only groups sub-cases is not constrained again by the cumulative time of its sub-cases. After creating a test case or making a semantic change to one, measure the time of the corresponding callback in the current candidate content before staging or reporting completion. The measured time must not exceed the threshold, unless the user has approved an exception for the exact case and its measured time; exception requests are merged into one batch only when the cases share the same reason. The threshold constrains test design and modification decisions. Ordinary test runs do not fail automatically because wall-clock time exceeds it, unless the test itself verifies timing behaviour, and it does not set a uniform suite-time limit for every repository's daily runs. The default full-command target for a cleanup task is owned by the Default scope and goals section of `../test-value-cleanup/SKILL.md`; this threshold does not change it.

## Reuse and parallel runs

Checks that do not depend on each other and have no conflicting shared writes may run in parallel. Before running, make explicit the candidate version, configuration, dependencies, environment and validation contract of each check. When these inputs are exactly the same and there is no new failure or counter-evidence, reuse the completed valid result; when they have actually changed, rerun according to the real impact. Reuse does not narrow the required coverage, does not replace the full suite with a targeted check, and does not treat an unfinished check or similar output as a pass. A result that must be obtained at a specific authorization point keeps the check for that point.

A time-consuming check may run in an ordinary candidate snapshot prepared per `docs/agents/environment.md`, but first prove that all necessary sources and the execution environment are equivalent. The final check of anything that depends on a live index, the current ready design, or Git-visible documents runs in the main repository against the exact version. Other changes in the main work tree must not be mixed into a snapshot or treated as evidence for the snapshot's result.

When a validation command fails for a reason attributable to the Agent's execution environment (the sandbox forbids child processes or local loopback networking, reporting EPERM and similar), do not change product code, do not delete or relax tests; rerun the same command unchanged in an environment that has that capability.

## Documentation changes

For changed projected workflow documents, check the paths, headings, exact commands, tracker fields, internal links, UTF-8 without BOM and LF line endings, and the document language required by `docs/agents/writing.md`. For tracked content the Agent is responsible for, run `git diff --check` with an explicit list of paths; check untracked content separately. Pure documentation work records these checks and does not invent behaviour tests that cannot exercise the change.
