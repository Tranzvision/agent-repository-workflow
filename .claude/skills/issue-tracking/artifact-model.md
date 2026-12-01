# Artifact model and Wayfinding

## Artifact model

- An effort uses `.scratch/<NNNN>-<effort-slug>/`, with `NNNN` from `0001` to `9999`. A new effort uses the current maximum number plus 1; stop when `9999` is already taken.
- Each implementation issue, Application Source Issue and Wayfinder issue uses one `.scratch/<NNNN>-<effort-slug>/issues/<NN>-<issue-slug>.md`, with `NN` from `01` to `99`.
- The optional `.scratch/<NNNN>-<effort-slug>/spec.md` is a behaviour contract, not a checklist of effort requirements. Only a Wayfinder effort has `map.md`.
- The registered ARW Artifact types are `issue`, `map` and `spec`; audit and readiness JSON are workflow records. Local Canonical IDs are `issue:<NNNN>:<NN>`, `map:<NNNN>` and `spec:<NNNN>`; Application workflows may use the qualified reference `issue:<application-or-module-name>:<NNNN>:<NN>`.
- Numbers are stable identities. In ordinary workflow, do not delete, renumber, change the type of, or reuse the identity of a committed issue, map or spec; the slug may change while the number stays the same. Descriptive slugs appear only in registered directories, issue file names and their exact paths; derived directories, companion files, record keys and persistent identity fields use the number only. An issue is retired only through an applicable terminal state.
- There is no process yet for cleaning up old efforts; a future process may delete only the oldest contiguous run of number prefixes, keeping the newer efforts and the current maximum so that numbers can never be reused. Reading never falls back to Git history for a cleaned-up effort.
- Do not reuse a completed effort for related work. Reopen an issue only when the new work exactly fixes the behaviour the original issue asked for; otherwise create a new effort with the next number, and its issues start at `01`.
- An effort carries one main goal; create a separate effort for unrelated goals. Small implementation issues merged to reduce review rounds, as described in the Issue concurrency section of `docs/agents/agent-writes.md`, are not affected by this rule.

## Wayfinding

A Wayfinder map contains `Destination`, `Notes`, `Decisions so far`, `Not yet specified` and `Out of scope`. A lower-level issue is unblocked when every identifier in its `Blocked by:` refers to a resolved issue. Before working, claim one frontmost issue; each Agent session resolves at most one, appends `## Answer`, and updates the decision pointer in the map.
