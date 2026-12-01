---
description: Use when the Main Agent starts, follows up, waits for, interrupts or resumes an independent Reviewer (Code Standards, requirement-conformance review, Spec Readiness). Reviewers themselves do not use it.
name: reviewer-launch
---

# Reviewer launch and control

The Reviewer's review behaviour is set by `docs/agents/reviewer.md` and each Canonical Role. This Skill only sets out how the Main Agent, which talks to the user, prepares and controls a review.

Platform differences:

- Codex: run `arw background-agent` directly. If the output is `Background Agent control is blocked by the sandbox` (the management process must be started outside the sandbox; when the sandbox disables the network, connections are refused too), request escalation and rerun the same command outside the sandbox. On the first escalation, choose to always allow that command in this session (when the sandbox blocks the network, each call needs escalation), or request a standing approval for the `arw background-agent` prefix. If the approval policy is `never` or otherwise cannot escalate, stop and ask the user to run it in a session that can escalate. You may keep one tool session that writes requests line by line, or write a long request to a file and send it with `arw background-agent < <request.jsonl>`. The management process creates an independent root thread for each Reviewer on the shared Codex App Server; it does not use the Main Agent's native sub-agent slots, and native sub-agent tools must not replace this entry point. If the tool call returns while the `--wait` process has not ended, continue waiting on the same session with empty input and the longest wait time (for example `yield_time_ms` set to `300000`); the call returns when the process exits. Do not use `sleep`, short-interval polling or `list_agents` in place of waiting.
- Claude Code: the Bash tool does not keep a resumable process session, so run `arw background-agent` once per operation, feeding the JSONL requests to its standard input through a file or a pipe. For commands that wait a long time, use the Bash tool's own background run (it sends a notification when it ends), not a shell `&`, `nohup` or `setsid`, which detach without a notification. Reviewer settings are resolved from configuration; the default GPT runs through Codex. If Codex is not installed, fall back to the Claude backend `haiku` with `high`; the start result carries a `notice`, pass it to the user verbatim. Do not use Claude Code's native sub-agent in place of an independent Reviewer.
- Both platforms: after standard input closes, the process first waits for responses to all requests not yet returned, then exits; the management process and the started reviews keep running. The `timeout_ms` of `wait_agent` must be between `10000` and `3600000`; request `id` values must not repeat within one process.

## Review rounds

Each round of Spec Readiness and commit review is written by the `prepare` of its workflow as a review-round directory: pinned inputs, a copy of the execution rules, an empty report for each Reviewer, and a one-line `<role>.jsonl` request per Reviewer (`spawn_agent` for the first round, `followup_task` for a re-review). The Main Agent does not assemble requests or copy rules by hand.

1. Run `cat <round-dir>/*.jsonl | arw background-agent --wait`; to re-review only one Reviewer, pass only its file.
2. Each request first prints a receipt, and at the end one line `<id>:done`. When `completion` is non-empty, read the report at its `reportPath`. When `completion` is `null` and `messages` contains a message whose `source` is `provider-program`, handle it as described in the Long-running and paused reviews section. A message whose source is `agent` is a Reviewer's mid-run notice; the result is what the report says. For `ok: false` (including `reviewer-not-ready`), `state: "exited"` or `providerError`, handle the specific cause. `reviewer-not-ready` and `incomplete` are not review results: when re-dispatching, run `prepare` again and then rerun.
3. After a Reviewer ends normally, the Main Agent picks one or two requirements or code locations that the Reviewer should have checked and spot-checks them each round. At least one spot-check submitted for review is a regression spot-check (whether an existing requirement that the changed code serves still holds). If a miss is found, the round's result is void and the review is rerun.
4. Before a re-review, fix the issues and run `prepare` again to get the next round directory. Inputs of a running review are not rewritten, and a review that has not finished is not treated as passed.

## Read on demand

- When no `prepare` is available for a review (for example the independent comparison of `code-review`), read `./other-reviews.md`.
- To observe or control a Reviewer with `list_agents`, `wait_agent`, `followup_task`, `send_message`, `messages` or `interrupt_agent`, or when the receipt times out, the connection fails, or `--wait` returns early, read `./machine-operations.md`.
- Before starting a batch, benchmark or capability-verification run, read `./capacity-priority.md`.
- When a start fails with `capacity is exhausted`, or no turn starts within 2 minutes of launch, read `./capacity-priority.md`.

## Long-running and paused reviews

- For an ordinary review that has been waiting 30 minutes while the Reviewer is still running, report the current status and any facts not yet verified to the user, ask whether to keep waiting or to end, then end the current reply; after that, ask again every 15 minutes. Until the user decides, keep the Reviewer running; do not stop or replace it on your own.
- When a cumulative early-exit pause notice arrives, tell the user the cumulative count and the pause state, ask whether to continue or end, then end the current reply. If the user agrees to continue, send the work instruction to the original task with `send_message`; if the user asks to end, use `interrupt_agent`. While the decision is pending, only query status.
