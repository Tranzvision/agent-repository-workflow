# Configuration

Use this stage only after the user explicitly invokes `application-workflow` and explicitly asks to initialise or set up the configuration of an Application-type repository.

## Repository role

The root `arw.config.json` of an Application-type repository contains a complete `application` object. A repository without that object is of the `module` type. For the role mapping, see `../SKILL.md`.

## Required configuration

Prepare the user-maintained `arw.config.json` to these requirements:

- `configVersion: 2`.
- `application.name`, using lowercase letters, digits and hyphens.
- `application.submoduleRemote` and `application.submoduleDistributionBranch`.
- `application.modules`, containing the unique names of the Module-type repositories, and for each a unique safe path relative to the repository root. No two paths may be equal or contain one another.
- `application.jira.baseUrl`, `projectKey`, `issueType`, `candidateStatus`, `acceptedStatus` and `completedStatus`.

Do not store credentials in the configuration file above. For how JIRA operations read their token, apart from opening the browser, see `./jira-acceptance.md`.

## Setup boundary

Before creating or changing the configuration, explain the proposed content to the user and request the file-write authorisation the repository rules require.

A configuration request does not authorise running `arw workflow init`. Run that command only after the requirements and authorisation for initialisation itself are met.

For an Application-type repository that is already initialised, the following command verifies the existing configuration read-only, and does not access JIRA:

```text
arw workflow verify
```

Passing configuration verification does not prove that the configured remotes, branches or submodules actually exist. Check those facts separately before any lifecycle operation that depends on them.
