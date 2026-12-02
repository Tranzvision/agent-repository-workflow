---
name: upstream-sync
description: Use only when the maintainer explicitly invokes it, in the ARW source repository, to adopt a new version of an upstream Skill source (such as mattpocock-skills) into `.agents/skills/` after the maintainer reviews it batch by batch, and to record the adoption result.
disable-model-invocation: true
---

# Upstream Sync

Use only when the maintainer explicitly invokes this Skill in the ARW Source Checkout. It does not enter the Workflow Distribution and is not `arw workflow update`. Goal: the maintainer sees the three-way difference between the old upstream snapshot (Base), the new upstream version (Theirs) and the current local Skill (Ours), decides which changes to adopt, and the adoption result is recorded.

The source is configured in `upstream/sources/<source>/source.json`: `url`, the pinned adopted commit `commit`, `map` from upstream paths to local paths (a key ending in `/` matches by prefix, the others match exactly) and the overriding `exclude`. Adoption records are appended to `adoptions.md` in the same directory.

## 1. Determine the target commit

1. When the maintainer has not specified a commit, take the commit that the latest upstream release (the latest GitHub Release or version tag) points at, and confirm this full 40-character commit ID with the maintainer; do not sync commits on the default branch that are not yet released.
2. Confirm that `.agents/skills/`, `.claude/skills/` and `docs/licenses/arw/` have no uncommitted changes in the working tree, so they do not mix into the sync result.

## 2. Generate the three-way view

Run `node scripts/upstream-sync.mjs <source> <commit>`. The script obtains Base and Theirs, first prints the upstream commit log in range, then one line per upstream change: `<A|M|D|R>`, the Ours status, and the local path (for a rename, `(from <old local path>)` is appended and Ours is taken from the old path). A path moved out of the mapped range shows as `D` and one moved in shows as `A`; compare against the commit log to tell a real upstream deletion from a move to another category (such as `in-progress`). The Git cache and snapshots are written to `.tmp/<agent-platform>/<sessionId>/_upstream-sync/<source>/` of the current session, with the snapshots in `base/` and `theirs/`; when Ours has local changes and both sides have the file, the `git merge-file` result is written to `merged/`, and `conflicts=<n>` on the line is the number of conflict blocks.

The platform and session identity come from the existing Platform Adapter; when the identity is missing, the script stops before creating directories and fetching. The temporary workspace follows `docs/agents/environment.md`.

Decide the candidate by the Ours status:

- `ours=base`: local is unchanged, and the candidate is Theirs (for a deletion the candidate is the deletion).
- `ours=theirs`: already identical, nothing to do.
- `ours-changed`: local has customization. Start from `merged/` and resolve the conflict blocks one by one; a merge without conflicts must also be checked for meaning. For a rename (`R`), write the candidate to the new path and delete the old path. When upstream deleted a file that was customized locally, confirm with the maintainer whether to delete it.
- `A` whose status is not `ours-missing`: a new upstream file has the same name as an ARW-owned file (such as a new upstream Skill named like `release` or `commit`). Do not merge; ask the maintainer first, and usually add that upstream path to `exclude`.
- `ours-missing`: deleted locally, or a new upstream file. For a new Skill or new file, ask the maintainer whether to adopt it; when adopting a new Skill, also ask whether to distribute it, and register the result in `distributedSkills` or `sourceOnlySkills` of `distribution/config.json`; add a path that is not adopted to `exclude`.

`agents/openai.yaml` is local Codex metadata, and upstream may provide it too. When merging, keep the local `policy` and take upstream's changes to display text.

## 3. Rewrite into the ARW format

Rewrite the adopted Markdown content into the ARW unified source format:

- Adopted content (licenses excepted) is written in English like every other agent rule document, so a new Skill or new file enters the repository in English; no Chinese copy is kept.
- Write Skill references in the Codex form `$name`. Convert upstream's `/name` and Claude Code phrasings such as "Call the Skill tool with ..."; keep a reference as it is when it is not a Skill (a path, URL or command).
- Keep the meaning and wording of local customization (ARW terms, and paragraphs already deleted are not revived), unless the maintainer decides to adopt the upstream wording.
- License files are adopted from Theirs byte for byte only and are not merged. When a license changes, hand it to the maintainer in a separate commit.

## 4. Review and apply batch by batch

Batch by meaning (usually one Skill per batch; a rename is one batch; the same kind of change across Skills can be one batch). For each batch:

1. Explain in plain language what upstream changed, what the local customization is and how the merge is planned. Settle unresolved important semantic choices with the maintainer through `/grilling`.
2. Write the candidate into `.agents/skills/` (or the mapped target path) and give `git diff -- <paths of this batch>` for the maintainer to review.
3. Move to the next batch only after the maintainer approves. When an approved path is modified again afterwards, review that batch again.

Changes the maintainer rejects are not written; when a whole file or Skill is rejected, add the upstream path to `exclude`.

## 5. Record and commit

After all batches are approved:

1. Change `commit` in `source.json` to the target commit.
2. Append a section at the end of `adoptions.md`: the date, old commit -> new commit, and the Skills or paths adopted, partly adopted and rejected, with reasons.
3. Run `node scripts/project-claude-skills.mjs` to update the projection, and complete all applicable checks per `../validation/SKILL.md` and `docs/agents/source-checkout-validation.md`. When the adopted changes are to go into a release, also run the single-step command `node scripts/sync-workflow-distribution.mjs` per the pre-release sync route of `docs/manuals/development.zh-CN.md`, and handle the hints per the Reference check section of `docs/specs/agent-repository-workflow-development/spec.md`, the long-term development specification.
4. After the maintainer confirms the final `git diff`, commit `.agents/skills/`, `.claude/skills/`, the licenses, `source.json` and `adoptions.md`, with a commit message that states the source and the old and new commits.

When abandoning midway, restore the paths written this time per `docs/agents/agent-writes.md`. The maintainer may delete the current-session source directory generated this time; the management boundary of the temporary directory follows environment.md and agent-writes.md.
