---
name: wizard
description: Generate an interactive bash wizard that guides a human through steps only a human can perform. Use to configure infrastructure, set credentials or CI secrets, walk through an unfamiliar third-party console step by step, or perform a one-time migration or cutover. Do not invoke for steps the Agent can perform itself.
---

# Wizard

A **wizard** is a bash script that guides a human step by step through a manual procedure that is tedious to do by hand and tedious to re-explain to an AI each time. It opens each URL, states exactly what to click and copy, captures those values, writes them where they belong (`.env`, GitHub secrets), confirms at each stage, and shows how many stages remain. It can configure third-party services, perform a one-time migration, or move a project from one state to another.

`./template.sh` already solves the interaction experience: staged progress, confirmation gates, cross-platform URL opening (including WSL), hidden input for secrets, idempotent `.env` updates, `gh secret`/`gh variable` writes, and a closing summary. **Your job is only to scope the procedure and author the stages.** The library above the `STAGES` marker is identical in every wizard; that consistency is the point, so never edit it by hand.

Wizards are temporary by default. One-time scripts are kept in the current session workspace defined by `docs/agents/environment.md`. Before writing any script, prepare its recovery baseline per `docs/agents/agent-writes.md`. For a reusable script to be delivered in the repository, first confirm the authorized issue through the Entry of `../implement/SKILL.md`, then choose its path from the target repository's directory layout.

## Process

### 1. Scope the procedure

List every manual step the human must perform, and every value captured along the way. Read the repository first; do not start by asking questions:

- For setup: `.env`, `.env.example`, `.env.*`, `README`, `docker-compose*`, framework configuration, and `.github/workflows/*` (every `secrets.*` / `vars.*` reference is a value the wizard must produce).
- For migration or conversion: the current state, the target state, and the irreversible operations between them.

Then show the user the ordered list of stages and the value each stage produces, and ask them to confirm. They may add, remove or reorder stages.

**Done when:** every stage is named in order, and for every captured value you know (a) where the human obtains it, (b) where it is written (`.env`, a GitHub secret, both, or nowhere, since some stages are pure operations), and (c) whether it is a secret (hidden input) or public.

### 2. Map each stage's journey

For each stage, write the exact path the human follows: which URL to open, what to do there, where the value appears, which variable it fills, for example "Dashboard → Developers → API keys → Reveal test key → copy". If you do not know the current interface or the exact command, say so, and ask the user or consult the documentation; never invent a step that may not exist.

**Done when:** every stage traces back to concrete instructions that a stranger could follow.

### 3. Author the wizard

Copy `template.sh` to the target path. Replace the example stages with one `stage` per step, in dependency order. Use the library's helpers: `stage`, `say`/`step`, `open_url`, `ask`/`ask_secret`, `write_env`, `set_secret`/`set_var`, `pause`/`confirm`, and set `TOTAL_STAGES` to the number of stages you wrote.

Keep the standards the template sets: open the URL before asking for its value, use `ask_secret` for any secret, use `write_env` for every value that must persist, use `set_secret` only for values CI actually needs, and use `confirm` before any irreversible operation. Each `stage` clears the screen so only the current step is visible, so give each stage one focused task and avoid content the human needs scrolling off the screen. Do not modify the library above the marker.

### 4. Verify and hand off

- Run `bash -n <script>`. Use `../validation/SKILL.md` to choose the checks the target repository declares.
- `chmod +x <script>`.
- Do not run it end to end yourself, because it opens a browser and blocks waiting for human input. Instead, trace it statically: every value from step 1 is captured and lands where step 1 says, and every `set_secret` name matches a `secrets.*` reference in CI exactly.
- Tell the user how to run it. For a reusable setup path, record its entry as the issue authorizes, and handle any commit through the `../commit/SKILL.md` Skill.
