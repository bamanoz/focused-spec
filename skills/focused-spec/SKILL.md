---
name: focused-spec
description: "MUST LOAD for behavioral specification work: review, create, revise, plan, publish, regenerate, verify, or complete requirements, acceptance criteria, executable Given/When/Expect scenarios, application drivers, or associated evidence. Meaning-preserving spelling, punctuation, or formatting edits may proceed without loading only when behavior, scope, conditions, outcomes, identities, selectors, and evidence remain unchanged. This project-agnostic skill applies to standalone scenarios and evidence attached to behavioral documents."
---

# Focused Spec

This is a self-contained activation and routing skill. It embeds no host workflow, SDD procedure, format, runner, upgrade, or verification manual. Host instructions may be composed when a project has them, but they are never required to load or use focused-spec.

## Select an installed CLI

Before each focused-spec step, identify the consuming project root from repository or package context. If a workspace establishes a separate dependency owner, keep both roots explicit.

Select one already installed `focused-spec` executable:

1. Use an executable path explicitly supplied by the user or host.
2. Otherwise prefer the consuming project or declared workspace installation when present, so the project can pin its guidance version.
3. Otherwise use an installed `focused-spec` available on `PATH`, including a global installation.

Do not download a package, invoke remote `npx`, use `latest`, or treat a repository checkout or retained guidance as an installed fallback. A global loader does not require a project-local CLI. Complete executable discovery and selection first, then use the selected executable for the focused operation.

## Route focused-spec guidance

For `review`, `author-revise`, `upgrade`, or `verify`, make one standalone request for the requested operation:

```text
<focused-spec-cli> instructions --protocol 1 --topic <operation> --json
```

When no operation topic is needed, request only the router:

```text
<focused-spec-cli> instructions --protocol 1 --topic workflow --json
```

Validate protocol `1`, package name `focused-spec`, the selected installation's nonempty version, the exact requested topic, and complete nonempty Markdown. Operation responses must contain both the common router and requested topic; workflow responses contain only the router. Keep the same executable for the whole step and do not combine discovery with another command.

The CLI installation and consuming project are independent. Project configuration, documents, format/runner packages, and project modules resolve from the explicit project root passed to project-reading commands; they do not resolve from the CLI installation directory.

Loading the skill or guidance does not authorize writes, installation, configuration, evidence changes, or actions forbidden by the current task. Standalone scenarios need no host framework, project registration, focused configuration, or CLI plugins. If host instructions exist, preserve their permissions and lifecycle rules without making them a focused-spec prerequisite.

Recover complete stdout from the successful guidance call's linked full-output artifact when the host clips the preview. A clipped preview, extracted content, stale guidance, repository file, or different installation is not a substitute. If the selected installation is upgraded, reacquire fresh guidance. Missing or failed guidance blocks focused-spec work; report it without downloaded, embedded, stale, or repository fallback.
