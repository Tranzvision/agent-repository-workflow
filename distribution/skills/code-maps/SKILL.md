---
description: Use when the Repository Profile configures Code Map root directories, before changing source code within their coverage, or when writing, modifying or verifying Code Map READMEs.
name: code-maps
---

# Code Map

## When to use Code Maps

Use Code Maps only when the Repository Profile in `arw-lock.json` configures one or more Code Map root directories. Before changing source code within coverage, read the Code Map README of each configured root, and each more specific Code Map that governs a changed file.

If an issue adds, deletes, moves or substantially changes source within coverage, review the full affected scope and update every applicable Code Map in the same issue. Do not create a Code Map merely because a directory exists.

## Authority and ownership

The repository owns each Code Map README. The Main Agent writes its prose from the current repository source and from the confirmed design documents. ARW commands only verify coverage and structure; they do not generate, rewrite, migrate, demote or delete Code Map prose.

Treat the Repository Profile as the authoritative source for the configured roots, the path-matching patterns and the exclusion path-matching patterns. Do not infer Code Map scope from the language, the framework, the test configuration or an earlier installed copy of the rules.

A Code Map describes the current source tree. It contains:

- Directory responsibilities.
- Important files and subdirectories.
- Relationships among those files and directories.
- Interfaces and modification boundaries needed to understand and change the code.

Do not use a Code Map to record future design, to-do lists, mechanically generated inventories, or content that belongs in a spec, an ADR or domain context.

## Required format

A Code Map is a plain UTF-8 `README.md` with LF line endings. Its front matter contains exactly one supported version field and one kind field:

```markdown
---
code-map-version: 1
code-map-kind: directory
---
```

For a source area whose main purpose is to explain directory structure and usage, the Code Map uses `code-map-kind: directory`. Its level-two headings appear in this exact order:

1. `Overview`
2. `Directory Or File List`
3. `Directory Or File Relationships`
4. `Usage`
5. `Modification Boundaries`
6. `Related Documents`

If the covered area provides a consistent public interface and needs an explicit reading entry point, use `code-map-kind: module`. Its level-two headings appear in this exact order:

1. `Overview`
2. `Directory Or File List`
3. `Directory Or File Relationships`
4. `Public Interface`
5. `Reading Entry Points`
6. `Modification Boundaries`
7. `Related Documents`

List content must be selective. Mention an item only when its responsibility or relationships help a reader navigate or safely modify the source within coverage. A parent Code Map describes the necessary child Code Maps and the relevant source relationships, but does not enumerate excluded paths, test-only paths or every descendant item.

## Verification and conflicts

After changing a configured Code Map or source within coverage, run `arw code-map verify`.

Do not overwrite an ordinary README at a required Code Map path. Without an applicable explicit user choice, do not delete or demote a Code Map outside the changed Repository Profile. If the divergence among the current source, the Repository Profile and the existing Code Maps requires a design or responsibility decision, stop the affected writes and ask the user.
