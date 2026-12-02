# Fixture reference

The maintainer keeps two Git-tracked fixture archives in the `fixturesDirectory` of the ARW release configuration, outside the repository:

- `agent-assisted.tgz`: a repository managed by the previous released ARW.
- `plain.tgz`: a repository that never initialized ARW.

## Validate the candidate

Extract the archive only into a fresh temporary directory (under `<tmp>`), validate in the extracted result, and do not modify the archive. Installing the candidate uses the archive and the temporary `HOME` of section 3 of the Skill and does not touch the maintainer's own installation. agent-assisted is not validated here; the guest check covers it.

- plain: run `arw workflow init --non-interactive --platform codex --platform claude-code --domain-layout single-context --code-map-root --code-map-include --code-map-exclude`, then run `arw workflow verify`.

When any command fails, judge a candidate defect or an environment problem per section 3 of the Skill.

## Update after a successful release

Update `agent-assisted.tgz` only after the release succeeds (the Release is created and the public Bootstrap validation passes), and update only it:

1. Extract to a fresh temporary directory and install the just-released version `<ver>` with the public Bootstrap in a temporary `HOME`.
2. In the extracted repository run `arw workflow update --non-interactive` and `arw workflow verify`.
3. Commit with the message `fixture: arw workflow update to <ver>` and create the tag `arw-<ver>`.
4. Repack and overwrite `agent-assisted.tgz`; the top level of the archive must be the `agent-assisted/` repository directory. Delete the temporary directory.
