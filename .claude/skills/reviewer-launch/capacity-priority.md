---
---
# Capacity and priority

## Capacity priority

Gate Reviewers (Spec Readiness, commit review) take precedence over benchmark, batch and capability-verification runs. The number of parallel instances per provider is capped by the user's `backgroundAgent.providers.<provider>.maxInstances`. When that cap is reached, the management process returns `capacity is exhausted` to a new start request directly and does not queue it. So batch or benchmark runs must occupy no more than the cap minus 2 instances of a provider, leaving slots for the two parallel commit-review Reviewers. When a gate Reviewer's start fails with a capacity exhaustion, or no turn starts within 2 minutes of launch, queue and wait: run `list_agents` once to find the runs holding slots, use `wait_agent` until one of them ends, then resend the same request. Do not poll `list_agents` repeatedly. At the same time, report to the user at once which runs hold the slots; do not wait silently. When a commit review gets only one slot, run one Reviewer first and the other after its `<id>:done`; do not wait to fill both in parallel.
