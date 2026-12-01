# MISSION.md format

`MISSION.md` sits at the workspace root and records _why_ the user is learning this topic. Every teaching decision (what to teach next, which resources to offer, which exercises to design) should trace back to this document.

## Template

```md
# Mission: {Topic}

## Why
{1-3 sentences. The concrete real-world goal the user is pursuing. What changes in their life or work once they have the skill? Avoid abstract phrasing like "to understand X"; keep asking until you reach the underlying outcome.}

## Success looks like
- {One concrete, observable thing the user will be able to do}
- {Another concrete thing}
- {...}

## Constraints
- {Time, budget, existing commitments, learning preferences, anything that limits the approach}

## Out of scope
- {Adjacent topics the user has explicitly said they do not want to pursue for now, to protect the zone of proximal development}
```

## Rules

- **One mission per workspace.** If the user wants to learn two unrelated things, that is two workspaces.
- **Concrete beats abstract.** "Finish a half marathon by October" beats "get healthier"; "ship a Rust command-line tool to my team" beats "learn Rust".
- **Resist vagueness.** When the user cannot say why, interview them before writing. A bad mission is worse than no mission.
- **Revise when reality changes.** Missions shift. When the user's goal moves, update this file (confirm with the user first, as described in the `The Mission` section of `SKILL.md`). Do not let an outdated mission keep steering later sessions.
- **Keep it short.** If `MISSION.md` runs past one screen, it has become a plan rather than a compass.
