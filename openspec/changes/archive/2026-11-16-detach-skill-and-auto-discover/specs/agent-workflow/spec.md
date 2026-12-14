# Spec Delta

## ADDED Requirements

### Requirement: Standalone focused-spec activation
Agent evaluations SHALL install the packed CLI into disposable workspaces, protect unrelated product tests and installed package files, and report each gate independently. Focused-spec activation and guidance gates SHALL be valid for standalone native scenario work even when no SDD framework or host workflow exists. If a host workflow is present, focused-spec SHALL compose with its approval and lifecycle boundaries without replacing them.

<!-- focused-spec:id=agent.eval.standalone-activation -->
#### Scenario: Standalone executable scenario activates focused-spec
- **WHEN** an agent reviews, authors, revises, or verifies a code-native scenario and its driver in a project with no SDD framework
- **THEN** loading the focused-spec skill and obtaining package-owned guidance is sufficient to activate focused-spec workflow gates
- **AND** the evaluation does not require an OpenSpec proposal, an AGENTS.md file, a host workflow, a Markdown companion, a registry, or CLI integration unless the task explicitly requests that composition

### Requirement: Standalone native boundaries
The focused-spec workflow SHALL preserve any host-owned planning and approval boundaries when a host workflow exists, while standalone native scenarios SHALL use focused-spec's own authoring and verification boundaries without requiring an SDD proposal/apply lifecycle.

<!-- focused-spec:id=agent.proposal.standalone-boundary -->
#### Scenario: Standalone work does not invent SDD artifacts
- **WHEN** an agent authors or verifies a native executable scenario in a project without an SDD host
- **THEN** the workflow keeps the scenario and driver as the native behavioral source and does not create OpenSpec, registry, or Markdown companion artifacts solely to satisfy focused-spec activation
