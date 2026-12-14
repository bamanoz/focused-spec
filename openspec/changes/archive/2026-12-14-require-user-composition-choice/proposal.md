# Human selection of executable specification architecture

## Why

The installed integration procedure tells agents to recommend the smallest compatible composition. It does not default clean projects to a language SDK, but it does not require the human to choose where behavioral specifications will live and how they will be maintained and executed.

## What Changes

- For the first integration of an outcome or domain without an established choice, or for explicit reconsideration, inspect the project and present all known suitable, meaningfully different ways of maintaining and executing specifications. Explain the differences and any prerequisites in the user's language without asking the user to select packages.
- Require an explicit human architecture choice before proceeding with a concrete integration plan or integration changes, even when only one option fits. A clear choice already supplied by the human satisfies this gate. A recommendation, general request to integrate, or the absence of an SDD framework does not.
- Preserve the existing compatible composition for ordinary work and keep architecture selection separate from authorization to install, configure, migrate or implement.

## Capabilities

### Modified Capabilities

- `agent-workflow`: project-grounded composition options, human selection and a phase-correct integration handoff.

## Impact

Update the CLI-owned workflow and integration topics, the owning installation/CLI documentation and the agent evaluation boundary. No loader, CLI command or protocol, SDK, plugin, configuration schema, or existing consumer migration is required. Package-level integration remains an engineering step after the architecture decision.
