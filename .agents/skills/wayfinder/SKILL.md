---
description: Plan large work that exceeds one agent session: build a shared map of decision issues in the local tracker, resolve them one by one until the path to the destination is clear.
name: wayfinder
disable-model-invocation: true
---

A vague idea has arrived: it is too big for one agent session, it sits in fog, and the path from where you are to the **destination** is not visible. Wayfinding finds that path instead of charging straight at the destination. This Skill draws the path as a **shared map**, then works through **decision issues** (an issue whose resolution is a decision, not a build slice to execute), one at a time, until the route is clear.

The destination varies by effort. Naming the destination is the first step of charting, and it determines the shape of each issue. It can be a spec to hand off and iterate on, decisions to lock before planning starts, or an in-place change such as a data-structure migration. The map is domain-independent.

The map, the issue fields, blocking, claiming, answer placement and terminal states follow the Wayfinding section of `artifact-model.md` in the `issue-tracking` Skill. This Skill does not repeat them; read it before creating or updating a map or an issue.

## Plan, don't do

Wayfinder is **planning** by default: each issue resolves one decision, and the map is complete when no decision remains to be made before acting. Wanting to act directly usually means you have reached the edge of the map and should hand off. An effort may rewrite this rule in **Notes** to fold execution into the map; otherwise, the map produces decisions only, not deliverables.

Resolving a Wayfinder issue does not produce Gate 1 or Gate 2. When the user asks for a Git commit, classify the candidate under the `commit` Skill.

## Refer by name

Every map and every issue has a **name**, which is its title. In everything a person reads (including narrative and Decisions so far), refer to them by name, not by bare ID, number or slug. When an exact reference is needed, attach a link next to the name.

## The map

The map is an **index**, not a repository. It lists the decisions made and points to the issues that hold the details; a decision lives only in its own issue, and the map records only the gist and a link.

The map presents the whole at low resolution and is loaded once per session. Unresolved issues are not listed under Decisions so far; the current frontier is queried through the tracker.

```markdown
## Destination

What reaching the end of this map looks like: the spec, decision or change this effort is navigating toward. One or two lines; each session aligns with it before choosing an issue.

## Notes

The domain; the Skills each session should consult; standing preferences for this effort.

## Decisions so far

- [<title of a resolved in-scope issue>](link): <one-line gist of the answer>

## Not yet specified

Fog inside scope that is not yet ready to become an issue; it turns into issues as the frontier advances.

## Out of scope

Work ruled beyond the destination; resolved, and never to become an issue.
```

### Issues

Each Wayfinder issue belongs to the effort the map is for, and is sized to fit one agent session. Pick `research`, `prototype`, `grilling` or `task` per the Ticket Types section. An issue is **unblocked** when every issue blocking it is resolved; the **frontier** is the set of unresolved, unblocked, unclaimed issues in the effort, at the known edge. Assets created while resolving an issue are linked from that issue.

## Ticket Types

Every issue is either **HITL** (human in the loop: handled with a person who speaks for themselves) or **AFK** (the agent proceeds alone). HITL issues are resolved only through real exchange; the agent does not answer the human's side itself (a self-posed follow-up question violates this).

- **Research** (AFK): read documentation, third-party APIs or local material to establish the facts a decision is waiting on. The Main Agent allocates a `$research` collaborator per `docs/agents/subagent-allocation.md` (a subagent asks the Main Agent for one); findings are saved to `.scratch/<NNNN>-<effort-slug>/research/<name>/` for that effort. Use it when knowledge is needed from outside the current working directory. Mutually independent Research issues created in the same session may run in parallel in their own collaborator sessions.
- **Prototype** (HITL): build something cheap, rough and concrete for people to react to (an outline, a draft, a stub, or UI or logic code via `$prototype`), and link the prototype as an asset. Use it when the key question is "what should it look like" or "how should it behave".
- **Grilling** (HITL): hold a round-by-round conversation along the current frontier through `$grilling` and `$domain-modeling`. This is the default type.
- **Task** (HITL or AFK): hand work that must be done before a decision can be made, for example registering a service to evaluate its API, obtaining permissions, or moving data to see its shape. This is the only type that _does_ work rather than _decides_, and its value is unblocking decisions, not delivering the destination. The agent does it alone when it can (AFK); otherwise it gives the person a precise checklist (HITL). On completion, the answer records what was done and the facts later issues depend on (credential location, new URL, row count).

## Fog of war

The map is _deliberately_ incomplete: it does not draw parts that cannot yet be seen. Beyond the active issues lies **fog**: decisions and investigations you can see coming but cannot shape yet, because they depend on questions still unresolved. Resolving an issue clears the fog ahead of it, turning what can now be stated into new issues, one at a time, until the path is clear and no issues remain.

**Not yet specified** records this vague horizon: suspected problems and areas to revisit later. It is the frontier not yet discovered on the way to the destination; everything in it is in scope, just not clear enough to become an issue. Its length is up to you, and it doubles as a signpost that tells collaborators where the effort is heading.

**Fog or issue?** The test is whether the problem can be stated precisely now, _not_ whether it can be answered now.

- The problem is already clear, even if blocked for now: create an issue.
- It cannot yet be stated that clearly: put it in Not yet specified. Do not pre-cut fog into issue-sized pieces; fog is coarser than issues, and when a patch of fog resolves it may become several issues or none.

Not yet specified excludes anything already decided (Decisions so far), anything that is an active issue, and anything out of scope.

## Out of scope

Fog only gathers toward the destination. The destination sets the scope; work beyond it is **out of scope**, not fog, and does not belong in Not yet specified. It is recorded separately under **Out of scope**: work you deliberately exclude from _this_ effort. Scope decides it, not clarity.

Out-of-scope work never becomes an issue, and it returns only if the destination is redrawn, and then as a new effort, not a continuation.

Ruling something out of scope is an act of drawing the boundary, not a step on the route. When an existing issue is found to lie beyond the destination, record the conclusion as `## Answer`, leave a one-line gist with the reason and a link to that issue under Out of scope, and only after the map is updated set the issue's `Status:` to `resolved`. It does not enter Decisions so far, which records only the route actually travelled.

## Invocation

Two modes.

### Chart the map

Invoked by the user with a vague idea.

1. **Name the destination.** Use `$grilling` and `$domain-modeling` to settle what this map is looking for (a spec, a decision or a change). The destination sets the scope, so fix it first.
2. **Chart the frontier.** Question again, this time **breadth-first**: spread across the whole space without digging deep into any single thread, and identify the open questions and the first step that can be taken now. **If no fog is found** (the path is already clear, and the whole journey fits in one session), no map is needed; stop and ask the user how to proceed.
3. **Create the map**: fill in Destination and Notes, leave Decisions so far empty, and sketch the fog into Not yet specified.
4. **Create the issues that can be stated now**, then record blockers in a second pass (issues need numbers before they can reference each other); this separates the frontier from the blocked. Anything that cannot yet be stated stays in the fog.
5. **Start Research collaborators**: for each Research issue created in this session, allocate or reuse a collaborator; results are recorded through the tracker workflow.
6. Stop. Charting is one session's work; Research collaborators resolve their own issues in their own sessions.

### Work through the map

Invoked by the user with a reference to the map. An issue is **optional**: when none is named, you choose the next decision, not the user.

1. Load the **map** (the low-resolution view), not the body of every issue.
2. Choose an issue. Use the one the user names, otherwise take the first frontier issue in order, and **claim it** before working.
3. Work the question and **zoom in as needed**: read the full body of any related or closed issue at any time; invoke the Skills the `## Notes` names; when unsure, use `$grilling` and `$domain-modeling`.
4. Complete the issue. If it lies on the route, record `## Answer`, **append a context pointer under the map's Decisions so far**, then set `Status:` to `resolved`; if it lies beyond the destination, follow the Out of scope section instead.
5. Add newly surfaced issues and record their blocking; turn fog that the answer has made statable into issues, and remove it from Not yet specified so it exists only as the new issues. If the answer shows another issue lies beyond the destination, leave it for a separate session to handle. If a decision invalidates other parts of the map, update the affected issues.

The user may run unblocked issues in parallel, so other sessions may be editing the tracker at the same time.
