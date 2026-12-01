# Synchronisation

Use this stage in the Application-type repository, once the work of every configured Module has been committed and pushed to its distribution branch.

Before synchronising, every configured Module must have a clean working tree and Git index, and be on `application.submoduleDistributionBranch`. Run:

```text
arw application sync
```

The command processes every configured Module, and fetches the configured remote branch to check the current state and whether synchronisation is safe:

- It accepts only the `equal` or `behind` relation.
- A `behind` Module is fast-forwarded.
- An `ahead` or `diverged` Module blocks synchronisation.
- When a later Module fails, the earlier successful fast-forwards stay valid.

Only when every Module has converged is the repository state needed for mirroring complete. The command then reads each associated Module issue, mirrors the Module's `Status:` exactly, and reads the complete current `### Downstream changes` list. For each Application Source Issue, the command:

- Replaces the old `Downstream changes` list in full.
- Keeps the previous ordinary comments.
- Writes `- None.` when the Module list is missing or empty.

`Downstream changes` always reflects the complete current list. The command uses no cursor, baseline, commit range or incremental diff.

The synchronisation operation changes no Application specification, requirement, acceptance criterion, blocker or association. `Downstream changes` does not change JIRA acceptance or completion eligibility. An invalid association, a duplicate or misplaced subsection, and an unsafe list structure each produce a diagnostic before the Application issue is replaced.

Replacing an issue in the Application is an all-or-nothing file transaction, using the bytes in the Application's Git index as the recovery baseline. On success, the issue changes and any submodule gitlinks that were fast-forwarded stay unstaged, and the Application's Git index is unchanged. Review those bytes, and commit them separately through the ordinary commit workflow.
