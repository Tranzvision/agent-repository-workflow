# Recovery

Treat the result of any operation that reported completion as persistent state, unless the current state proves that it did not take effect. Do not invent cross-operation rollbacks.

## Association files

Application association uses each repository's Git index as the file recovery baseline. When a write fails, check each operation that reported completion and the recovery result. A failed recovery means the named working-tree paths may differ from their Git index. Do not stage or continue publishing until the user has reviewed the actual bytes.

## Branch switching and synchronization

Submodule branch switching pre-checks all Modules, and after a failed switch it attempts recovery in reverse order. Check the final branch and commit that each Module reports.

Synchronisation keeps the Module fast-forwards that completed before a later Module failed, and never moves that branch backwards. After correcting the later blocker, retry from the current state.

A failed Application issue transaction reports the file operations that completed and the rollback result of each. Before retrying, compare any unrecovered path with the Application Git index baseline.

## Git publication

Successful commits and pushes remain valid. If a later operation fails, check the local `HEAD`, the upstream branch, the Application submodule gitlink and the Module distribution branch. Continue forward from the confirmed state. Do not assume a push failed merely because its response was uncertain.

## JIRA convergence

The JIRA acceptance and completion operations create the exact comment before changing the status. If the comment is created but the status transition fails, keep the comment. After correcting the blocker, retry the same command: it finds the existing exact comment and performs only the missing status transition.

When an HTTP result is uncertain, re-read Git and JIRA before writing again. Do not use deleting a valid comment or reversing a valid status as an automatic recovery method. Any new commit, push, JIRA write or destructive fix still needs ordinary authorisation.
