---
name: release
description: Use only when the maintainer explicitly invokes it, in the ARW source repository, to validate and publish a stable version: local checks, install validation in Windows and Linux VMs, PATH registration, `arw workflow init` and `arw workflow update`, then pushing the tag and the GitHub Release.
disable-model-invocation: true
---

# Release

Use only when the maintainer explicitly invokes this Skill in the ARW Source Checkout. It does not enter the Workflow Distribution. Pushing the branch, pushing the tag and creating the GitHub Release are all external writes, and each one needs the maintainer's explicit authorization for the exact project, branch and version. Confirming the version does not by itself authorize publishing. A publication authorization also covers rolling back the tag and Release of the same version on failure.

## 1. Confirm the version

1. Bump the version by the 0.x rules. Relative to the changes since the previous stable version tag: when they include a new feature (a new user-visible capability or behaviour change), bump the second digit (MINOR) and reset the third to zero; when they are fixes only, bump the third digit (PATCH). Read `version` in `package.json` and check it against `git log <previous tag>..HEAD` for compliance; when it does not comply, stop, and let another issue change `package.json`.
2. Ask the maintainer: `Do you confirm release validation for version <version>?`. Continue only on an explicit yes. If the maintainer says the version is wrong, stop, and let another issue change `package.json`.
3. Confirm `<version>` is higher than all stable version tags in `git tag --merged HEAD`, and that the `<version>` tag exists neither locally nor in `git ls-remote --tags origin <version>`.

## 2. Check the candidate locally

The candidate is one committed commit with a clean working tree, usually the commit of the release preparation issue, and it has not been pushed yet. First run `pnpm install --frozen-lockfile`; the other checks do not depend on each other and can run in parallel:

- `pnpm typecheck`, `pnpm test` (pnpm 11)
- `node scripts/check-workflow-distribution.mjs`
- `node scripts/generate-install-arw.mjs --check`
- `node arw.mjs text check`, `node arw.mjs terms check --strict`
- `node arw.mjs language inspect distribution`, then judge the report against the language rules of `docs/agents/writing.md`; when it does not comply, fix it and commit a new candidate

When any check fails, fix it, commit a new candidate and restart from this section.

## 3. Validate on VMs

This section validates the candidate against the `Validation coverage` section of `docs/specs/agent-repository-workflow-release/spec.md`: each Windows and Linux VM runs the guest check, and the host completes the "once on the host" case of that section (the spec's term is `宿主一次`). The guest check consumes the candidate install archive that the host packs with `scripts/pack-release.mjs`, which matches the source of the real release artifact.

1. First read the `release` object of `.arw.local.json` at the repository root (ignored by Git; the ARW release configuration: shared machines file path, `fixturesDirectory`, the ARW-specific keys of each machine). Only when the file is missing or has no `release` object, ask the maintainer for each path and write it into that file (paths only, no secrets); never ask again afterwards. The configuration format and the requirements on the validated systems are in `./references/vm.md`. Configuration contents, VM identities and credentials are not written into the repository, an issue or a report.
2. `<tmp>` is the `release` directory under the session workspace (see `docs/agents/environment.md`); this Skill and every reference file use that placeholder. Run `mkdir -p <tmp>`, then `git bundle create <tmp>/candidate.bundle HEAD` and `node scripts/pack-release.mjs <tmp>/arw.tar.gz`.
3. For each machine in the configuration run `node scripts/release-vm.mjs check <machine> <bundle> --archive <tmp>/arw.tar.gz`. The script reverts the snapshot, starts the VM, passes in the bundle, the archive and the `agent-assisted.tgz` from the configured `fixturesDirectory`, runs `scripts/release-guest-check.mjs`, and finally hard-powers-off and reverts the snapshot. Machines do not depend on each other and can run in parallel, but no more than the configured `maxParallelMachines`. When operating a VM on a Windows host from WSL, run it with the Windows `node.exe` as described in the WSL and Windows host section of `./references/vm.md`.
4. A machine passes only when its last line is `<machine>: PASS`. Record the `PASS <platform> node <node-version> <version> <commit>` line the guest outputs for each Node.js.
5. The node version of every PASS line must satisfy the Node.js requirements in the Guest requirements section of `./references/vm.md`; when it does not, fix the VM configuration and rerun.
6. Upgrade from the previous release: add `--previous <commit>` to `check`, where `<commit>` is the commit the highest stable version tag in `git tag --merged HEAD` points to. The guest check first installs that version, then installs the candidate, then runs `arw workflow update` and `arw workflow verify` on the agent-assisted fixture checked out at the `arw-<that version>` tag (coverage is in the `Validation coverage` section of the release spec). Omit it for the first release, which has no previous version; the fixture is then checked out at the latest state of the default branch before the update. On Windows the guest check ends with one more round that checks out the ARW source with `core.autocrlf=true` (the repository root `.gitattributes` keeps distribution files LF); after confirming, it installs from that checked-out source and runs `workflow init`, `update` and `verify` on a new repository and on the fixture.
7. Plain fixture validation: steps in `./references/fixtures.md`; the agent-assisted fixture is covered by the guest check. This section is complete only after it passes.

8. Agent CLI check (once on the host, after all VMs pass): extract `<tmp>/arw.tar.gz` to `<tmp>/agent/extracted`; with `HOME=<tmp>/agent/home` run `node install.mjs --release-tag <version> --non-interactive --register-path false` from it; run `git init` in `<tmp>/agent/repo`, then run `workflow init` with the `arw` installed in the isolated home, using the same arguments as `INIT_ARGUMENTS` in `scripts/release-guest-check.mjs`; inside that repository, with the normal HOME, run `claude -p "List the Skill names available in this repository and give the level-1 heading of AGENTS.md"` and `codex exec "<same question>"` (the login credentials are in the normal HOME, and each run spends the quota of one question). Both answers must contain `implement` and `Agent Repository Workflow`, otherwise the check fails. Do not use a real TTY.

9. Post-init handoff smoke test (optional, once on the host, after step 8; the maintainer chooses run or skip with no default, and skip does not block the release; about 10 to 30 minutes and the quota of one Agent task): extract the plain fixture (`./references/fixtures.md`) to `<tmp>/handoff/repo`, run `workflow init` with the same arguments using the `arw` of the isolated home from step 8, and before running note the fixture's initial commit `<base>` with `git rev-parse HEAD`. In that repository, with the normal HOME (the login credentials are there), run `claude -p` with `PATH` prefixed by the install directory of the isolated home from step 8, so that the `arw` it runs is the candidate's installation; grant it permission to write files in that repository and run `arw` and `git`; have it complete the handoff following the Post-init handoff of the installed `arw-commands` Skill, taking the default and saying so whenever something needs the user's decision. It passes only when all of the following hold (commands use the same `PATH`): `arw workflow verify` exits 0; `arw list issues --all-statuses --full` exits 0 and the number of issue lines it lists equals the number of `.scratch/*/issues/*.md` files (an issue with an invalid structure is not listed, so a mismatch means the produced issues are non-compliant; when there are no issue files the output is one line starting with `No matching`, and 0 lines equal 0 files, which also counts as satisfied); in `git diff --name-status --no-renames <base>` the files whose status is not `A` may only be `AGENTS.md` and `CLAUDE.md`, and the README and source must not change.
10. Reviewer capability drift check (optional, after all VMs pass; the maintainer chooses run or skip with no default; skip neither blocks the release nor is replaced by other checks, because the other checks prove the candidate's behaviour and not the Reviewer's capability): follow `../reviewer-capability/drift-check.md`, about 1 to 2 hours of quota; whether to continue or abandon the release after drift is found is the maintainer's decision, and the check itself does not block the release steps. When steps 9 and 10 are skipped, record one line "skip" for each in `## Comments` of the release preparation issue.

On failure, first save the raw output. When live diagnosis is needed, rerun with `--keep`, inspect the VM with `node scripts/release-vm.mjs ssh <machine> <command>`, and run `down` after diagnosing to revert the snapshot. Judge the cause of the failure:

- Candidate defect: fix it, commit a new candidate, and restart from section 2.
- Environment problem: fix the environment and rerun only the affected machines.

A run with a temporary workaround is for diagnosis only and does not count as a pass.

## 4. Publish

After all machines pass and the maintainer authorizes publishing, follow `./references/publication.md`: push the branch, push the tag, publish the GitHub Release with the `arw.tar.gz` asset, then verify the public Bootstrap. When pushing the branch or the tag fails, stop and report; when a step after the tag push fails, handle it with the rollback steps of that file.

## 5. Advance main

After publishing and the public Bootstrap validation are complete, use a separate issue to advance `version` in `package.json` to the next development version (first bump PATCH by one; before releasing it was checked in section 1 step 1, and if there has been a new feature since the previous tag, change it to the next MINOR and reset PATCH to zero), then run `node scripts/generate-install-arw.mjs` and commit. After that, the `-pre` identity of source installs is based on the new version. The fixture update for the released version is also done at this point, per `./references/fixtures.md`; when the drift check was run in section 3 step 10, write the results back to the register per item 4 of `../reviewer-capability/drift-check.md`.

## Records

Append the problems found and their fixes to `## Comments` of the release preparation issue. Record the `PASS` line of each machine in `## Validation` as validation evidence. Do not save VM paths, addresses or credentials.
