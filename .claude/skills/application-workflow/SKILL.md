---
description: Coordinate tasks across Application-type repositories, Module-type repositories and JIRA, keeping explicit authorisation boundaries.
name: application-workflow
disable-model-invocation: true
---

# Application workflow

Normal Application operations require the current repository's `arw.config.json` to contain a complete, valid `application` object. Only when the user explicitly asks to configure an Application-type repository may the configuration guide be used before that object exists. The configuration guide does not authorise writing `arw.config.json` or running `arw workflow init`.

The repository type determines the workflow role the current repository takes:

- An `application` repository uses the Application Leader role.
- A `module` repository uses the Application Member role.

ARW validates repository state and command input. It does not validate the identity of the person operating the repository, and it does not bind a person to the roles above.

This skill describes the complete workflow and grants no operating permission. File writes, Git staging, commits, pushes, JIRA writes, browser actions and other external effects each need the authorisation the repository rules require.

## Lifecycle routing

- To configure or initialise an Application-type repository, read `./references/configuration.md`.
- To check JIRA candidate tasks, create and publish the Application effort for a selected task, and then accept that task in JIRA, read `./references/jira-acceptance.md`.
- After an issue is created, to establish and publish cross-repository associations, read `./references/association-and-distribution.md`.
- After an issue is published, to correct the protected content of an issue in a Module-type repository, read `./references/module-correction.md`.
- To converge each configured Module-type repository from an Application-type repository and synchronise the current state of distributed issues, read `./references/synchronization.md`.
- To verify the completion state of an Application effort and sync the result to JIRA, read `./references/jira-completion.md`.
- When an operation is partly complete or its outcome is uncertain, read `./references/recovery.md`.

Read only the reference documents the current lifecycle stage needs. Before acting, follow every applicable repository rule.
