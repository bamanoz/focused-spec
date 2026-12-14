# Agent workflow delta

## MODIFIED Requirements

### Requirement: On-demand integration selection
The universal workflow SHALL direct first integration and explicitly requested composition changes to the same installation's integration topic before presenting or acting on a composition choice. It SHALL reuse supported established choices for ordinary work. Topic responses SHALL receive the same complete-response, package, version and protocol checks as workflow guidance.

<!-- focused-spec:id=agent.integration.preserve-existing -->
#### Scenario: An ordinary task does not replace the configured composition
- **WHEN** an agent revises one outcome in an already configured supported inline, registry-backed or executable-scenario project
- **THEN** it preserves the canonical behavioral source and unaffected configuration, identities and evidence ownership without asking to select the architecture again or reinstalling a different workflow

<!-- focused-spec:id=agent.integration.route-selection -->
#### Scenario: Missing integration leads to the package-owned selection procedure
- **WHEN** an agent is asked to integrate focused-spec for the first time or explicitly reconsider its composition, including a proposed SDK-only path without focused configuration or CLI plugins
- **THEN** it acquires and validates the selected CLI's complete integration topic before presenting options or acting on a choice already supplied by the human

<!-- focused-spec:id=agent.integration.missing-dependency -->
#### Scenario: An absent execution dependency requires a grounded composition decision
- **WHEN** scenario authoring encounters an absent execution dependency
- **THEN** the agent checks the manifest, lockfile, existing configuration and suite to distinguish repair of an established compatible composition from first selection, and acquires integration guidance before any first selection or composition change
- **AND** reinstalling a dependency already selected by the project SHALL NOT alone imply a new composition; a first SDK-only selection SHALL NOT be exempt merely because no CLI configuration is requested

### Requirement: Project-grounded composition choices
Agents SHALL inspect the project and user intent and present all known suitable, materially distinct ways to author, maintain and execute the in-scope specifications. Consider host process, canonical source, evidence ownership and runtime separately. Stack and host constrain compatibility but do not select a default. Preserve established supported choices unless explicitly reopened.

<!-- focused-spec:id=agent.integration.native-source -->
#### Scenario: Native acceptance items remain the source
- **WHEN** a project uses OpenSpec or Spec Kit native acceptance items and existing tests, without authorization to reconsider the representation
- **THEN** available options preserve those items and identify compatible ways to link and execute test evidence without rewriting the native source or duplicating it in SDK scenarios

<!-- focused-spec:id=agent.integration.standalone-choice -->
#### Scenario: Standalone needs do not require a host framework
- **WHEN** a project without a host framework can use standalone text scenarios with test evidence or executable scenarios written in the project's language, and the human has not committed to one
- **THEN** the agent presents both suitable families without preferring the code path merely because the project lacks an SDD framework; it distinguishes ordinary language-test execution from optional focused-spec CLI discovery and execution when applicable
- **AND** the capability map SHALL remain illustrative rather than an allowlist; compatible project-owned or third-party plugins remain eligible through their public contracts. Generated or metadata-hostile sources need a documented stable native identity; unsupported binding SHALL be reported rather than guessed

### Requirement: Phase-correct integration handoff
Guidance retrieval and architecture choice SHALL NOT grant permission to install, configure, migrate or author. Installation-only work SHALL stop at verified core/agent setup with integration pending. After the architecture is chosen, planning SHALL record it and its exact intended evidence without executable setup; authorized implementation SHALL acquire each selected installed package's public contract before configuration.

<!-- focused-spec:id=agent.integration.phase-boundaries -->
#### Scenario: Installation and recommendation do not silently configure evidence
- **WHEN** the agent is authorized only to install the CLI/agent integration or to recommend a composition
- **THEN** it makes no unauthorized plugin, configuration, specification, test or evidence changes and does not claim behavioral verification from guidance retrieval or installation
- **AND** recommendation-only work MAY present a reasoned recommendation but SHALL NOT treat it as the user's choice

<!-- focused-spec:id=agent.integration.selected-contracts -->
#### Scenario: Orientation precedes selected package contracts
- **WHEN** the chosen architecture requires a plugin not yet installed and integration work is authorized
- **THEN** the agent first uses the core topic for orientation, installs only within authorization, acquires that installed package's exact public documentation before configuring it, and follows any explicitly documented composed-package dependency through a separate request
- **AND** missing contracts or incompatible capabilities SHALL produce a precise blocker or a revised set of options for the human, not invented syntax, implementation inspection, automatic package enumeration or silent fallback to another representation

## ADDED Requirements

### Requirement: Human choice before new integration
For a first or reopened integration, the agent SHALL ask the human to explicitly choose or confirm the architecture unless a compatible, unambiguous choice already applies. A general request to proceed, recommendation, silence or project characteristics SHALL NOT count as a choice. Before selection, no composition-dependent writes or execution are allowed.

<!-- focused-spec:id=agent.integration.human-options -->
#### Scenario: An uncommitted project receives an architectural choice, not a package menu
- **WHEN** more than one way to maintain and execute specifications is suitable for the relevant scope and no human choice is known
- **THEN** the agent explains each suitable option in the user's language: where the source of truth lives, what people maintain when behavior changes, how evidence is connected and run, and the practical trade-offs or unmet prerequisites
- **AND** it distinguishes materially different evidence ownership models, such as links maintained in the scenario versus a separate mapping, when both fit; it does not split options by interchangeable packages or present dependencies as the decision
- **AND** it asks which option the human wants, without silently selecting, installing, configuring, migrating, authoring integration artifacts, or executing a proposed setup

<!-- focused-spec:id=agent.integration.sole-confirmation -->
#### Scenario: A single compatible option still requires confirmation
- **WHEN** only one option honors the requested source and project constraints, but the human has not explicitly chosen it
- **THEN** the agent explains that option and why materially different alternatives do not fit, asks for confirmation, and does not proceed on its own

<!-- focused-spec:id=agent.integration.no-option -->
#### Scenario: No supported option produces an explicit blocker
- **WHEN** no integration option can honor the requested source and the project's constraints
- **THEN** the agent reports the precise blocker and any prerequisite that would make a path viable, without inventing a choice or substituting a different source

<!-- focused-spec:id=agent.integration.human-explicit -->
#### Scenario: An explicit compatible choice is reused without a second selection prompt
- **WHEN** the human has already specified an unambiguous compatible architecture in the task or confirms one of the proposed options
- **THEN** the agent uses it for the in-scope plan or authorized work without asking the same question again, retaining all other phase and approval boundaries
