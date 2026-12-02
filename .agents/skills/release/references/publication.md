# Publication reference

All steps below happen after every VM validation has passed. Before each external write, tell the maintainer the exact project, `origin`, branch, version and commit, and obtain authorization. The authorization to roll back the tag and Release of the same version is stated at the start of the Skill. `<tmp>` is defined in section 3 of the Skill.

## Push and tag

1. Confirm that `git rev-parse HEAD` equals the commit in the VM `PASS` lines and that the working tree is clean. If the candidate changed afterwards, return to section 2 of the Skill.
2. `git push origin <branch>`, then confirm with `git ls-remote origin refs/heads/<branch>` that the remote branch points at that commit. Before pushing, confirm that `git remote get-url origin` equals the canonical HTTPS address in `release-validation.json`; stop when they differ.
3. `git tag <version> <commit>`, then `git push origin refs/tags/<version>`. The tag name is exactly `MAJOR.MINOR.PATCH`, with no `v` prefix. After pushing, confirm with `git ls-remote --tags origin <version>` that the tag points at that commit. The first time the canonical remote sees the tag it must already point at the official commit; a pushed tag is never moved in place and can only be deleted whole and recreated by the rollback steps.

## Publish the GitHub announcement

First write the announcement file outside the Repository (not under the repository `.tmp/`). The announcement title is in English, and the body is the same content in two copies, English and Simplified Chinese: one line of mutual jump links at the top, `[English](#english) | [简体中文](#简体中文)`, then `## English` first and `## 简体中文` after it:

- The comparison range is the previous official Release tag to this tag. Write only changes that an installer, user or maintainer can observe at this tag. Do not write content that an intermediate commit introduced and a later one reverted or replaced, and do not write internal details such as the release validation flow.
- After the title, first give a short introduction that summarizes the theme and benefit of this version. Then list only the categories that actually have content: new features, fixes, documentation, routine maintenance. For each item, first state the result in plain language, then link the corresponding commit.
- It must include an installation section that states, in order: the supported Node.js version and the system's own `tar`; download this version's `scripts/install-arw.mjs` and run it with Node.js; reopen the terminal and run `arw --version` to verify; initialize a new repository with `arw workflow init` and update a managed repository with `arw workflow update`. No installation by cloning the source repository is provided.
- Migration notice: when a key of the global configuration (such as a Reviewer role key) has been retired, renamed or merged, and no earlier announcement said so, the announcement states in one line which keys are now ignored and where their settings should move. Judge this against the code range and the earlier announcements.
- Last is `Changelog`: it contains the comparison link from the previous tag to this tag, and the per-commit links that are still valid. The first release has no previous tag, and then the comparison link is omitted.

Before handing it over for review, self-check: verify the comparison endpoints against the comparison range and `Changelog` rules above, and confirm that every commit link and the `Changelog` link point at an existing object. Then give the exact title and the complete announcement file to the maintainer for review. After approval it is not modified again; any modification needs a new review.

After confirming that `gh auth status` passes, first run a read-only view:

```text
gh release view <version> --repo <project> --json tagName,name,body,isDraft,isPrerelease,targetCommitish,url
```

- The Release already exists: when the tag, title and body all match the approved content, it is not a draft or prerelease, and `gh release view <version> --repo <project> --json assets` contains `arw.tar.gz`, treat it as done. When any field conflicts, stop and do not update or delete.
- When `view` fails to read because of authentication, network or another cause, stop; do not treat it as nonexistent.
- Only when `view` clearly reports that the Release does not exist: run `gh release create <version> --repo <project> --verify-tag --title <title> --notes-file <approved-file>`, where `<approved-file>` is the approved announcement file outside the Repository. Do not add `--target` and do not auto-generate the announcement. First run `node scripts/pack-release.mjs <tmp>/arw.tar.gz`, and attach that file as the asset at the end of the create command. After creating, run `view` once more to check and confirm the asset name is `arw.tar.gz`. When creation times out or the result is unclear, also run only `view`; do not blindly create again.

The commit the tag points at is decided by the `git ls-remote` result, not by `targetCommitish`.

## Verify the public Bootstrap

After the Release is created and checked, use the public HTTPS address in a temporary directory to verify the installation method users actually use:

```text
curl -fsSL https://raw.githubusercontent.com/<owner>/<repo>/<version>/scripts/install-arw.mjs -o <tmp>/install-arw.mjs
HOME=<tmp>/home node <tmp>/install-arw.mjs --version <version> --non-interactive --register-path false
<tmp>/home/.agent-repository-workflow/arw --version
HOME=<tmp>/home-latest node <tmp>/install-arw.mjs --non-interactive --register-path false
<tmp>/home-latest/.agent-repository-workflow/arw --version
```

Both `--version` commands must output `<version>` (the second installation omits `--version` to verify the path where Bootstrap picks the latest Release; the Release just created is then the latest). Delete `<tmp>` after the validation is complete.

## Rollback after the tag

Archive generation, and Release creation, checking or public Bootstrap validation failures, occur after the tag push. The rollback boundary and the handling after an announcement are in the Failure recovery and authorization section of `docs/specs/agent-repository-workflow-release/spec.md`; while this Skill runs, the release is always treated as not yet announced.

1. Run `gh release view <version> --repo <project> --json tagName,url,assets` and record the exact state in `## Comments` of the release preparation issue. Output saying the Release does not exist is a valid "no Release" state (failure before archive generation or creation); stop on any other read failure such as authentication or network.
2. Delete only objects created by this run: `git ls-remote --tags origin <version>` points at this validation commit, and the Release (if it exists) was created by this run's `gh release create`. When this is not met (including the case where the Release already existed and the run stopped), stop and do not delete.
3. When the Release exists run `gh release delete <version> --repo <project> --yes --cleanup-tag`, otherwise run `git push origin :refs/tags/<version>`. Then `git tag -d <version>`.
4. Confirm that `gh release view` reports nonexistent, and that `git ls-remote --tags origin <version>` and `git tag -l <version>` are both empty. Do not touch the pushed branch. When a real read failure in step 1, or any deletion or check, fails, stop and report the exact state; do not continue to rebuild.
5. Fix the root cause. When the fix produces a new commit, return to section 2 of the Skill and validate the new candidate again (VM included); when the candidate is unchanged (`gh`, network, temporary directory or archive environment problems), do not rerun the VM, return to step 3 of `Push and tag` to rebuild the tag and continue.
6. When the same version has been rolled back twice in a row and still fails, stop, report, and list it as pending the user's decision.
