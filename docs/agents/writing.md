<!-- arw:managed:start -->
# Repository Writing Rules

Follow the language, format, encoding and documentation conventions owned by this repository. Keep literal source text and literal syntax as they are. Keep terms consistent with `CONTEXT.md` and the applicable ADRs.

Agent rule documents are written entirely in English, and no Chinese copy of them is kept. Other documents the repository writes for itself, such as design documents, reports and task files, use the language set by the user. User manuals are kept in two languages: `X.md` in English and `X.zh-CN.md` in Simplified Chinese, each linking to the other. The plain natural language of each document must be written entirely in one language and must not mix two. Agent rule documents must not quote user statements or record their dates.

After creating or substantially rewriting a document, run `arw language inspect <file or directory>` to see the Chinese, English and Other character proportions of each document. The command only reports proportions and does not judge whether a document qualifies; the Agent judges against the rules above. Exact text lowers the proportion of the main language, which is normal; correct the document only when its proportions clearly deviate from the language it should use. The source-contract of a document copied verbatim from outside still decides whether its content may be rewritten; where rewriting is allowed, the modified plain natural language must still use one language throughout.

Long-term documents must state the currently valid rules, design and necessary reasons independently. Do not cite short-term work records under `.scratch` as a reference target, basis, or context required to understand their meaning. (Long-term documents may describe the general structure, path syntax and operating contracts of `.scratch`, and may use example paths that do not correspond to real work records.) If a decision in a short-term work record must be kept long-term, write that decision and its necessary reasons into the long-term document that owns the relevant responsibility, and do not keep a reference to the short-term record.

Tracked repository text, including the ARW Artifacts and work records under `.scratch`, must not record content that holds only on one machine, such as absolute paths containing a user name or host name, and local service addresses. Replace them with repository-relative paths, platform-general notation (such as `~/.codex` or `CODEX_HOME`) or placeholders. When a command output or log quoted verbatim contains such content, first replace it with placeholders.

In Chinese or English documents, keep text that must be exact and is not plain natural language. This includes identity names already established in governance documents, commands, fields, status values, paths, code identifiers, external platform names, code, test fixtures, verbatim sources, and established module or Interface names.

In Chinese documents, only English content that is such exact text is kept in its original form. A word that comes from a common technical field or workflow does not by itself make it exact text. If Chinese can express an ordinary narrative without losing the contractual meaning, use Chinese.

These exact texts do not determine the document language, and they do not constitute mixed-language writing. The choice of document language is independent of the heading contract. An exact English heading required by a template or a common heading contract does not turn a Chinese document into a mixed-language document.

For rules installed by ARW, the version installed in the target repository governs. Agent guidance after installation must be usable on its own and must not depend on global documents outside the repository, nor repeat source information for each document. The Repository-owned section records only the rules this repository adds or the explicit exceptions to the Baseline, and must not repeat Baseline content.

Unless the repository has an explicit exception, all Agent-managed text must be valid UTF-8 without a BOM and use LF line endings.

Before writing or modifying repository code that creates temporary files or directories, read `./environment.md`.

When creating or renaming a file or directory in a file within the Agent's responsibility, do not use `#` or `:` in any new path component. Apply this rule when choosing new paths.

Agent-managed documents and planning artifacts use English file names. This rule does not apply to introduced third-party resources. ARW Artifacts under `.scratch` must also follow the tracker path syntax, and where the latter is more specific it governs.

Do not manually wrap Markdown prose. In the source, keep each paragraph on one natural line and leave line wrapping to the renderer.

## Minimal sufficient contracts

Follow the highest principle of the root Agent instructions, `Efficiency First`. In addition:

- When several methods all meet the acceptance criteria, choose the method with fewer rules, states, data sources and mechanisms.
- Modules, workflows, validation and implementation processes take on only confirmed responsibilities. Do not add separate protocols, gates, records or evidence chains for internal steps merely because those steps can be split further.
- Delete any mechanism that has no current user or compatibility responsibility.
- Keep only one authoritative source for each fact. State a rule in the document that owns the responsibility for it, and have other documents reference that rule rather than copy it.
- In Agent-facing documents such as rule documents, long-term specifications and ADRs, cite references as backtick-quoted paths, not as Markdown links (when a link points to a directory or to a file without an extension, keep the Markdown link; within the same file, write a section as plain text "X section"). Documents written for human readers, such as the README and user manuals, keep Markdown links. When citing a section, write "the <heading> section of `path`" and do not use anchors. A path starting with `./` or `../` resolves relative to the file it is in; otherwise it resolves relative to the repository root (`docs/agents/`, `.agents/skills/`). When both forms are available, choose the one with fewer bytes; if the byte counts are equal, choose the repository-root form.

## Common capabilities

- Before writing code, check existing common modules and common methods, and reuse them where possible.
- Common functions that do not depend on current business semantics must be placed in a common module, and must not require multiple existing callers as a precondition.
- Do not create a common wrapper that only forwards calls without hiding any complexity.
- Common capabilities still follow the minimal sufficient contract. Do not add options or extension points to methods and modules merely because a capability is general, without a confirmed need.

## Baseline exceptions

Repository-owned rules may add to, tighten or specialise the Baseline. Any rule that relaxes a Baseline requirement must be explicitly declared as a Baseline exception in the Repository-owned section of the document that owns that rule.

## Batch operations

When several data items need the same file system, process, database or remote service operation, first judge whether they can be handled in batch. If batching reduces repeated access while preserving authorisation, order, observable results, failure handling, transaction and resource boundaries, merge them into one operation, or process them in batches within resource limits. Read-only operations may also obtain complete data once and then process it in memory.

Batch writes only when several writes share the same authorisation and the same transaction. A batched write must preserve the original failure reporting, retry and recovery results. If an operation needs independent authorisation, isolates failures item by item, keeps semantic order, or lacks a safe batch Interface, execute it separately.

## Code comments

Add comments only for complex or non-obvious behaviour. Use a detailed `/** ... */` comment block for a public method only when its behaviour, settings, return results or important edge cases cannot be clearly seen from the code and Interface.

## Markdown structure

Heading structures and fixed text prescribed by a template must remain unchanged; placeholders in them are replaced with the actual values of the current document. When there is no fixed template, H1 follows the document language, and H2 and deeper headings are all in English.

In `CONTEXT.md`, replace its context name in H1, and keep `## Language` exactly as written.

## Specification and terminology

- Before writing or modifying an effort spec or a long-term specification, read `./specification-presentation.md`.
- Before using a reserved term whose meaning is not obvious, or a new name allowed by the root `Output Text`, read `./repository-terminology.md`.
<!-- arw:managed:end -->
<!-- arw:repository-owned:start -->
# Source Checkout Reader Documentation

Before writing any document under the root `README.md`, the root `README.zh-CN.md`, or `docs/manuals/`, read `../specs/arw-reader-documentation/spec.md`. As a Baseline exception, all ordinary headings of user documents in this section follow the document language; template-fixed headings and established exact names remain in their original form.

# Source Checkout Distribution Copy

The files under `distribution/` are installed into target repositories and must be self-contained: they must not contain `distribution/`, `node scripts/`, `README.zh-CN.md`, `readIssueSubject`, or the two names Source Checkout and Workflow Distribution. Markdown links, `docs/agents/` and `.agents/skills/` paths, and `./` and `../` file-relative paths must resolve within the distribution payload, except for the target repository's own conventions (the list is in the `Workflow Distribution` section of the development specification). The production check of `node scripts/check-workflow-distribution.mjs` enforces this rule. As a Baseline exception, the language of the distribution copies is checked only by the `release` Skill calling `arw language inspect` in the release process; this command is not run when rewriting these copies.

# Source Checkout JavaScript Style

Use descriptive names and small functions with clear inputs and outputs. Avoid `class` unless an external Interface requires it.
<!-- arw:repository-owned:end -->
