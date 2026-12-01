# Association and distribution

This stage associates one Application Source Issue with one Module implementation issue, and publishes the generated records in dependency order.

## Prepare the pair

Create one ordinary issue in each of the two repositories. Before associating, the following must hold:

- Both issues are in a non-terminal state and have the same `Status:`.
- The expected issue bytes in both repositories have been reviewed and staged, so the Git index is the recovery baseline.
- Every configured Module is on `application.submoduleDistributionBranch`.
- Efforts that the association operation may normalise contain no unstaged or untracked content.

Run in the Application-type repository:

```text
arw application associate issue:<application-effort-number>:<application-issue-number> issue:<module-name>:<module-effort-number>:<module-issue-number>
```

The command first analyses all configured Modules, then performs these operations:

- Writes `Module implementation issue:` on the Application side and `Application source issue:` on the Module side.
- May normalise the affected blocker references.
- On success, leaves the replaced content unstaged.

The command does not stage, commit or push. Main Agent does these separately after the user has reviewed the result.

Once the association is published, neither side may change the association fields or suggest a different association target. The Application Source Issue is not a local implementation issue. The synchronisation operation is responsible for mirroring the status and `Downstream changes` of the Application Source Issue.

## Publish in dependency order

After the user has reviewed the complete association result:

1. Stage and commit the approved association files in each affected Module-type repository.
2. Obtain separate push authorisation, and push those commits to the configured Module remote and distribution branch.
3. Verify that the remote branch contains each Module commit.
4. In the Application-type repository, review and stage the replaced Application issue content and the affected submodule gitlinks.
5. Commit the Application-type repository's result only through the ordinary commit workflow.

If all configured Modules must switch branch together, use:

```text
arw submodule switch-branch <branch>
```

Users may use the shorthand `arw ssb <branch>`. The command requires each Module to have a clean working tree and Git index. It pre-checks every Module, does not fetch remote updates, and reports the final branch and commit state when a switch or recovery fails.
