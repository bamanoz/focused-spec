# Spec Delta

## ADDED Requirements

### Requirement: Standalone focused-spec routing
The focused-spec loader SHALL contain only focused-spec activation and routing. Host workflows, SDD frameworks, OpenSpec, AGENTS.md, and other general instruction systems MAY be composed by the consuming agent when present, but SHALL NOT be prerequisites for loading the focused-spec skill, obtaining focused-spec guidance, or running standalone native scenarios.

<!-- focused-spec:id=guidance.plugins.standalone-router -->
#### Scenario: Standalone loader does not require host instructions
- **WHEN** an agent loads focused-spec in a project with no SDD framework, host workflow, AGENTS.md, or focused-spec project configuration
- **THEN** the loader routes to the selected installed focused-spec CLI and the CLI returns complete package-owned guidance without requiring any general instruction file

### Requirement: Standalone package guidance
The CLI SHALL serve its package-owned guidance offline for all supported topics without requiring project configuration, plugins, network access, or host registration. Guidance SHALL describe host and SDD integration as optional composition, not activation prerequisites.

<!-- focused-spec:id=guidance.delivery.standalone -->
#### Scenario: Guidance works in a plain project
- **WHEN** an offline consumer requests workflow or operation guidance from an installed CLI in an otherwise unconfigured project
- **THEN** it receives usable focused-spec guidance and no setup or host-registration error
