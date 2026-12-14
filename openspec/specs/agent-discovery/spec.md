# agent-discovery Specification

## Purpose
Provide a deterministic, host-independent way for a project to expose the focused-spec skill to compatible coding agents without requiring a host-specific registration file or a manually chosen integration target.

## Requirements

### Requirement: Automatic skill discovery
The focused-spec package SHALL support an automatic initialization mode that selects only project-local skill destinations discoverable by compatible agents. When no compatible host directory is present, it SHALL use the shared `.agents/skills/focused-spec/SKILL.md` destination. The mode SHALL not require OpenSpec, SDD configuration, AGENTS.md, a focused-spec project configuration, or a user-supplied host target.

<!-- focused-spec:id=agent.discovery.auto-project -->
#### Scenario: Auto mode installs in an unconfigured project
- **WHEN** a consumer runs automatic initialization in an existing project with no host-specific integration directory and no focused-spec configuration
- **THEN** initialization plans or installs the shared `.agents/skills/focused-spec/SKILL.md` loader without creating any project specification, configuration, registry, runner, or evidence file

<!-- focused-spec:id=agent.discovery.detect-existing-host -->
#### Scenario: Auto mode detects a compatible host directory
- **WHEN** automatic initialization runs in a project containing one or more supported host directories
- **THEN** it installs the loader and only the native command wrappers whose host directories are already present, deduplicating shared destinations and preserving unrelated files

<!-- focused-spec:id=agent.discovery.safe-preflight -->
#### Scenario: Auto mode remains transactional on conflict
- **WHEN** any selected automatic destination is divergent, unsafe, or a symlink
- **THEN** initialization reports the conflict before writing any selected destination and requires explicit replacement authorization for regular divergent files

### Requirement: Automatic discovery is optional and explicit
Automatic initialization SHALL be opt-in through a named `auto` selector or equivalent interactive choice. Existing explicit target selection SHALL retain its current destination, conflict, dry-run, and reporting semantics. Automatic initialization SHALL never inspect or modify a home-only integration unless the user explicitly selects that global target.

<!-- focused-spec:id=agent.discovery.explicit-boundary -->
#### Scenario: Explicit targets remain stable
- **WHEN** a consumer selects a named host target instead of automatic mode
- **THEN** only that target's existing project or explicitly authorized home destinations are planned, with no automatic host scan
