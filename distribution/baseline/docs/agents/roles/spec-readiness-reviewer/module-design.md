# Spec Readiness Reviewer Module Design Checks

Read this file only when a governance spec or PRD uses `Not required:` or the complete Module Design format. Apply `MODULE-DESIGN-EXEMPTION` to each substantively applicable `Not required:` format, then apply the 5 complete-form checks only to documents that use the complete format.

## Exemption checks

For `MODULE-DESIGN-EXEMPTION`, enumerate each governance spec or PRD that substantively applies the `Not required:` format, and independently evaluate each paragraph. Judge whether it specifically explains why no module-related change is needed. One document's evidence or conclusion cannot cover another document. Circular, generic or internally contradictory reasoning is a `gap`. Do not evaluate a document whose format choice is already wrong. If there is no substantive exception, do not execute `MODULE-DESIGN-EXEMPTION` and write no line for it; continue directly with the other applicable checks.

## Complete-form checks

### `MODULE-DESIGN-MODULES`

Check whether each Module is defined through its responsibilities and non-responsibilities, whether each important behaviour and datum has exactly one responsible party, and whether the design avoids duplicated policy orchestration, boundaries defined by file lists, and pass-through wrappers. In a long-term specification, require a stable and unique responsibility, while excluding implementation navigation and temporary structure.

### `MODULE-DESIGN-INTERFACES`

Check caller inputs, outputs, invariants, errors, ordering, results and side effects. Compare each representation and failure form with the supplied usage contract and architecture contract. Compare each public success, error and recovery result with Testing Decisions, and report separately each missing public lifecycle test boundary. The Interface must hide implementation details and provide the caller and tests with one small, complete boundary.

### `MODULE-DESIGN-SEAMS-ADAPTERS`

Evaluate only behaviour assigned to non-test runtime code.

Do not reclassify an operation that belongs to a user, the Main Agent, the Platform Host or another external participant as a runtime Module merely because the operation has a necessary order, calls a platform-specific tool, or has failure and recovery rules. If the complete Input keeps the operation outside runtime code, evaluate whether the runtime Module and Seam preserve that responsibility assignment, rather than requiring an Interface or Adapter for the external participant.

Check whether each actual runtime Seam represents a concrete behaviour change, whether it has an explicit Interface, and whether it has at least two concrete Adapters. A deterministic test Adapter that satisfies the same Interface, and that changes behaviour observable through the Module Interface, may count. The same Interface requires the same operation and result contract, but does not require the configured results to be the same. Require such proof only when the design claims existing runtime behaviour or equivalent results.

If the Input identifies an Adapter but explicitly leaves Interface conformance unknown, report `uncertain`. Use `gap` for explicit absence or contradiction. Reject duplicated runtime domain policy, platform steps that bypass the applicable Module Interface and are orchestrated by the caller, hypothetical Seams with only one Adapter, and test helpers that bypass the described Interface.

### `MODULE-DESIGN-DEPENDENCIES-DATA-FLOW`

Check dependency direction, the source of specifications, the responsible party for mutable state, transformations, failure and recovery propagation, cycles, and cross-section consistency. For a long-term specification, require a single authoritative source table in `Dependencies and Data Flow`, with other locations using references rather than duplicated responsibility tables, and with an explicit final commit point. Trace each declared authority to its source, responsible party, transformations, propagation, failure and recovery behaviour, and final commit point. Unless an applicable governance rule requires it, the fenced `mermaid` diagram is optional. Prose remains normative.

### `MODULE-DESIGN-RATIONALE`

In every complete-format document, independently enumerate each non-obvious Module boundary in `Modules`, and each authority choice and dependency-direction choice in `Dependencies and Data Flow`. For each choice, check the alternatives, the chosen priority, the accepted cost or limitation, and the reason for rejection, without repeating a shared design rationale. A rationale for one boundary, authority or direction cannot satisfy another.
