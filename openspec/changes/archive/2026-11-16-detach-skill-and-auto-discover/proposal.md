# Proposal

## Why

The focused-spec loader is intended to work for executable scenarios and behavioral evidence in projects that may use no SDD framework at all, but its bundled entrypoints still defer to host/general workflow language and setup requires selecting a host target manually. A package-owned loader plus a deterministic auto-discovery path will make focused-spec independently usable across ordinary projects without OpenSpec, AGENTS-style registration, or host-specific authoring rules.

## What Changes

- Make the focused-spec skill a self-contained behavioral-spec router: SDD/OpenSpec and host/general instructions become optional context, never prerequisites for activation or execution.
- Add a host-independent `auto` initialization mode that detects compatible project-local agent roots and falls back to the shared `.agents/skills` loader, without requiring a target ID or project registration file.
- Keep explicit target selection, conflict checks, dry runs, and global-only destinations unchanged; `auto` must not overwrite divergent files or create project configuration, registries, runners, or evidence.
- Update bundled command wrappers and user guidance to describe the standalone loader and automatic discovery contract.
- Add executable acceptance coverage for standalone loading and auto initialization in an otherwise unconfigured project.

## Capabilities

### New Capabilities

- `agent-discovery`

### Modified Capabilities

- `agent-guidance`
- `agent-workflow`

## Impact

The authored skill and bundled host entrypoints, CLI init selection, package guidance, OpenSpec agent specs, and focused-spec tests are affected. Scenario formats, runner APIs, project configuration, evidence storage, and native SDK contracts remain unchanged. Existing explicit init targets remain compatible; automatic mode adds one opt-in/default discovery path and does not grant execution or write permissions beyond the selected integration file.
