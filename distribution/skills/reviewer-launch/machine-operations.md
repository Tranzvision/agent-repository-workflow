---
---
# Machine operations

## Machine operations

| Operation | Usage |
| --- | --- |
| `list_agents` | Observe status by `runId`: native thread and turn identity, notices within the retention period, pending requests, `cursor`, `completion` and `measurement`. A query does not start a review. |
| `wait_agent` | `runId`, the `cursor` already obtained, and an optional `timeout_ms`. Returns as soon as there is an update; a timeout does not mean the Reviewer failed, and cancelling the wait does not stop the review. |
| `followup_task` | Delivers a new complete round of work to a reachable original thread, updating the input and binding the report. If the original thread has been unloaded, the management process restores it internally and starts a new turn. |
| `send_message` | Queues a message to a `runId`; an active turn requires its exact `turnId`. Does not wake an idle Reviewer. If the turn has changed, handle the error; do not redirect to a replacement thread. |
| `messages` | `runId` with optional `direction`, `limit` and `beforeMessageId`. When a reply is uncertain, use it to decide whether to wait, resend, or report the outcome as uncertain. |
| `interrupt_agent` | `runId` and the current `turnId`. Interrupts active work, or ends a paused task waiting for the user, keeping the runtime environment and the original thread. |

- When a receipt times out or the connection fails, do not resend automatically. Use `messages` to query the most recent messages sent to that Reviewer, then decide whether to wait, resend, or report the result as uncertain. Finding no record does not by itself prove that sending failed.
- A `--wait` command that returns before printing `<id>:done` (the tool times out after a receipt has been read, or the process is killed) does not mean the review has ended; the review is still running. The same applies when the tool session is lost and reconnected: use the `runId` from the receipt to call `list_agents` and take a `cursor` to observe, then `wait_agent` again as needed, until `completion` is non-empty. If the original thread or its original path and settings cannot be restored, fail explicitly; do not silently create a new thread.
- After obtaining a result from `completion`, read the bound report (its validity is set by the Review handoff section of `docs/agents/reviewer.md`). If finalisation fails, handle the specific cause.
