# JIRA completion

Use this stage once every associated Module has published its results and the Application synchronisation operation has mirrored the current Module state.

The `spec.md` of an Application effort identifies one local implementation issue with `Application validation issue: <NN>`. That issue performs integration validation in the Application-type repository, stays an ordinary implementation issue, and must end as `completed`. It waits for all other issues in the same effort, which must be `completed` or `wontfix`.

The `arw application sync` command does not run automatically. Run it separately, then complete the work in this order:

1. Review the mirrored state and `Downstream changes`.
2. Execute the Application validation issue, and record the evidence it requires.

`Downstream changes` is information for the Application Leader. It is not an extra condition for completion, and its absence does not block completion.

Before completion, the approved effort bytes and the validation evidence must already be committed and pushed, so that the upstream of the current branch contains the exact effort directory tree in `HEAD`. Show the user the exact staged paths, the upstream branch, the JIRA issue identifier, the full completion comment and the target status. Obtain explicit authorisation for this exact set of commit, push and JIRA writes.

After the authorised commit and push are complete, run:

```text
arw jira complete <spec-id>
```

The command reads the committed configuration and effort files, and verifies the effort directory tree on the upstream branch together with the effort's completion state. It then creates the exact completion comment first, and only then transitions the JIRA task's status. It does not synchronise, commit or push.
