<!-- arw:managed:start -->
# Agent Writes and Recovery

## Scope

This rule applies to every Agent file write, including code, tests, documents, new files and temporary artifacts. The Main Agent of each runtime environment is responsible for the recoverable baseline, write assignments and handoffs within its authorised scope; the Main Agent that communicates with the user has exclusive responsibility for Git writes and Git recovery. An Agent that writes a file itself observes the same responsibility boundary. Task delegation and instance reuse follow `./subagent-allocation.md`.

This rule governs the division of Agent writes and does not replace the transaction and recovery contracts that each ARW Engine operation already has. The write restrictions for an independent Reviewer are in the Single-agent execution section of `./reviewer.md`, which keeps independent judgement and the requirement for exact byte-level promotion.

## Prepare the baseline

Before starting its own writes or dispatching write tasks, the Main Agent of each runtime environment checks the current state of the targets and confirms a recoverable baseline. The normal baseline uses the exact committed or staged content.

When a target already contains modifications, that Main Agent first confirms who owns the content and the applicable staging authorisation. Once those conditions are met, the Main Agent that communicates with the user stages the exact content as the baseline. When the conditions are not yet met, resolve those prerequisites first, and only then start writing in that scope.

A new file's recovery starting point is its non-existence before the write. Within its existing authorisation, the Main Agent of the relevant runtime environment defines the path scope in which new files may be created, and creates none outside that scope. Only when it is truly impossible to stage first and then work may that Main Agent keep a copy of existing content as an exception. Recoverability must not depend on the Agent carrying out the task not making mistakes.

User confirmation for protected documents follows the `rule-and-design-changes` Skill. Its specific confirmation scope is not widened because this rule applies to all files. Preparing a baseline does not by itself grant permission to stage, commit, delete or discard modifications.

## Assign and hand off

The Main Agent of each runtime environment assigns non-overlapping write scopes by exact file or directory, checks for directory containment, and includes the scope it is writing itself in the coordination. Only one writer may modify a given file at a time. Do not assign concurrent writes by function or by area.

When dispatching, state the task requirements, the permitted write scope, the recovery baseline, the targeted validation required, and the evidence to be returned.

An Agent carrying out a task that finds it must modify a file outside its assigned scope, or meets an unresolved important decision, first reports to the Main Agent of its runtime environment. The Main Agent that communicates with the user coordinates the write scope, or submits the decision for user confirmation under the important-decisions rule. An independent Reviewer is not assigned write tasks; when a necessary input or authorisation is missing, it returns an incomplete status with the reason, as described in the Communication and observation section of `./reviewer.md`. Until then, do not make any change that depends on that coordination or decision.

A shared file is modified serially by the Main Agent of its runtime environment within its authorised scope. That Main Agent may also first confirm that the previous writer has stopped and handed over its current result, then transfer the file, so the recipient knows the exact current content and baseline. Do not introduce file locks or task-claiming commands.

## Issue concurrency

Writes are serial by default: at any time only one Agent may modify the tracked files of the project, that is, only one issue is implemented at a time, in the main work tree. The next issue starts writing only after the previous issue is committed, or after it stops in a state with no uncommitted modifications. The limit applies to writing project files at the same time, not to running at the same time: work that does not write tracked files may run in parallel, and should do so whenever spare quota and slots are available. This includes the parts of research, review, measurement and daily checks that do not write tracked files, and the preparatory and purely analytical work for later issues (design analysis, review of plans, issue drafts, implementation plans; their results are returned as reports or written under `.tmp/`, and are placed on disk when their issue's turn to write comes). Merge small issues into one issue where possible, to reduce review rounds: the merged work only needs to be completable within one context, and unrelated content may also be merged, but related work should preferably be grouped into the same issue. Before starting the next issue, check the backlog for issues that can be merged. When the expected change of a merged issue (the sum of added and deleted lines from `git diff --numstat`, including `.scratch` and each copy) exceeds about 1000 lines, split it into several issues by relevance, and do not merge into a larger issue just to reduce review rounds. This count is used only as the merge ceiling, and it is unrelated to the budget counting of the root `AGENTS.md` (code lines only, or document characters, by task type); neither replaces the other.

The user may change the default to implement several issues in parallel. Before implementing in parallel, or before deleting a worktree, a repository or its `.tmp`, read `./parallel-implementation.md`.

## Git and recovery

All Git write commands, including `git add`, unstaging and restoring, are run only by the Main Agent that communicates with the user. Subagents and independent Reviewers must also not change the actual repository's Git state indirectly through scripts or other tools. Necessary read-only Git operations may be performed by subagents, including fetching historical content and exact review comparisons; a subagent does not take on repository state management.

The Main Agent that communicates with the user centralises Git writes so that subagents cannot change the basis of recovery and user review on their own.

When an error occurs, the Main Agent of the affected runtime environment first stops the affected writes, then restores the corresponding scope within the applicable authorisation, including erroneous modifications, deletions and new files. Recovery involving Git writes is still performed only by the Main Agent that communicates with the user. Recovery must not lose the user's existing modifications or other tasks' results, and must not extend beyond the unrelated scope.

## Delivery and review

An Agent carrying out a task completes delivery and targeted validation within its scope, and returns the modification results, validation evidence and unresolved problems to the Main Agent of its runtime environment. The Main Agent of that runtime environment checks the results delivered by subagents. The Main Agent that communicates with the user organises the final integration validation, manages the formal completion records and status, and organises the pre-implementation and pre-commit reviews under the applicable workflow.

The Main Agent that communicates with the user independently checks the results of independent Reviewers under `./subagent-findings.md`, and dispatches fixes only after the necessary user decisions are complete. Reconfirm the scope and baseline before handing off. The implementer does not organise these reviews and does not review its own candidate content.
<!-- arw:managed:end -->
<!-- arw:repository-owned:start -->
None.
<!-- arw:repository-owned:end -->
