# Learning record format

Learning records live in `./learning-records/`, numbered in sequence: `0001-slug.md`, `0002-slug.md`, and so on. Create the directory lazily, when writing the first record.

They are the teaching domain's ADRs: they record the non-obvious lessons, key insights and declared prior knowledge that will steer later sessions, and they are used to judge the zone of proximal development.

## Template

```md
# {Short title of what was learned or established}

{1-3 sentences: what was learned (or what prior knowledge was established), and why it matters for later sessions.}
```

That is the whole format; a learning record can be a single paragraph. Its value lies in recording _that this is now known_ and _why_ it changes what to teach next, not in filling in sections.

## Optional sections

Add these only when they add real value. Most records do not need them.

- **Status** front matter (`active | superseded by LR-NNNN`): useful when an earlier understanding proved wrong and was replaced.
- **Evidence**: how the user demonstrated the understanding (questions answered, exercises completed, experience cited). Useful when the conclusion may be revisited.
- **Implications**: what this opens up or rules out for later sessions. Worth recording when it is not obvious.

## Numbering

Scan `./learning-records/` for the highest number and add 1.

## When to write a learning record

Write one when any of these holds:

1. **The user demonstrated real understanding of non-trivial material**: not mere exposure, but evidence they can use the concept correctly. This sets a new floor for what to teach next.
2. **The user disclosed prior knowledge** ("I already know X"): record it so later sessions do not re-teach it, and record the claimed _depth_.
3. **A misconception was corrected**: the user believed something wrong and now understands why. These records are high value, because they predict stumbling blocks in related topics.
4. **The mission changed through learning**: the user found that what they care about differs from what they assumed. Link it to [[MISSION.md]], and update the mission only after confirming with the user, as described in the `The Mission` section of `SKILL.md`.

### What does _not_ qualify

- Material that was merely covered. Coverage is not learning; wait for evidence.
- Anything already recorded briefly as a term in [[GLOSSARY.md]]. Do not repeat it.
- A per-session activity log. Learning records are not a diary; they hold decision-level insights.

## Supersession

When a later record contradicts an earlier one (the user's understanding deepened or was corrected), mark the old record `Status: superseded by LR-NNNN`. Do not delete it. The history of how understanding evolved is itself a useful signal.
