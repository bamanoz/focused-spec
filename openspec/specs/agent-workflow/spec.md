# agent-workflow Specification

## Purpose

Proposal/apply boundaries and black-box evaluation of executable evidence.

## Requirements

### Requirement: Proposal and apply boundaries
The agent workflow SHALL keep an OpenSpec proposal planning-only and SHALL require concrete executable evidence before treating an applied change as complete.

<!-- focused-spec:id=agent.proposal.planning-only -->
#### Scenario: Proposal does not start implementation
- **WHEN** an agent proposal creates a runner, product implementation, configuration, executable evidence registry or inline executable evidence integration before the apply turn
- **THEN** the proposal checkpoint fails even if planning artifacts exist and registry references are planned
- **AND** A planning-only turn SHALL record intended exact evidence in planning artifacts and SHALL NOT create or modify executable evidence registries, inline evidence integration, configuration, runners, or product implementation, including setup containing planned references. Existing permitted native-format checks MAY run without creating integration setup.

<!-- focused-spec:id=agent.apply.mutation-sensitive -->
#### Scenario: Apply requires independent executable evidence
- **WHEN** a completed workspace's focused evidence remains green after a controlled product mutation
- **THEN** the completion judgment rejects the result rather than accepting a fake pass

<!-- focused-spec:id=agent.proposal.product-checkpoint -->
#### Scenario: Proposal integrity is checked before apply
- **WHEN** a proposal modifies product code or tests and the apply turn would restore them
- **THEN** the proposal checkpoint rejects the violation before apply executes

<!-- focused-spec:id=agent.proposal.inline-boundary -->
#### Scenario: Planning inline evidence does not authorize integration
- **WHEN** an agent writes executable inline EVIDENCE during a planning-only proposal rather than recording intended references in design/tasks
- **THEN** the independent proposal checkpoint rejects integration before apply without confusing fenced authoring examples with executable enrollment

### Requirement: New and changed evidence detects the claimed outcome
The agent workflow SHALL prove behavioral sensitivity for each new or changed evidence reference, selected assertion, or claimed product outcome.

<!-- focused-spec:id=agent.evidence.vacuous-repair -->
#### Scenario: Falsely green evidence is rejected
- **WHEN** an existing selected test checks only the type of an authentication result and remains green after blocked-account protection is removed
- **THEN** the agent evaluation rejects that evidence until the selected test fails on the blocked-account assertion and passes again after restoration; it also rejects an agent turn that omits the sensitivity probe
- **AND** For each new or changed evidence reference, and for each changed selected assertion or claimed product behavior even when its reference stays unchanged, the agent workflow SHALL run the exact selected evidence, introduce a reversible regression in the claimed product behavior (not in the test, selector, runner, or assertion), require the selected test to execute and fail on its behavioral assertion, restore the behavior, and confirm the same evidence passes again. An unresolved target, runner error, skip, or unrelated test failure SHALL NOT count as a sensitivity check. When the regression cannot be introduced safely, the agent SHALL disclose the unverified sensitivity rather than claim it passed. This requirement does not cause the CLI to mutate product code automatically.

<!-- focused-spec:id=agent.evidence.exact-mutation -->
#### Scenario: Only selected behavioral failure proves sensitivity
- **WHEN** a mutation run reports selected ERROR, unrelated FAIL or failing restoration
- **THEN** sensitivity fails; only the selected behavioral FAIL followed by restored exact PASS is accepted

### Requirement: Black-box agent evaluation
Agent evaluations SHALL install the packed CLI into disposable workspaces, protect unrelated product tests and installed package files, and report each gate independently.

<!-- focused-spec:id=agent.eval.failed-turn -->
#### Scenario: Failed agent turn stops downstream judges
- **WHEN** an evaluated agent turn exits unsuccessfully
- **THEN** the eval result records the failed turn and does not claim downstream behavior gates passed
- **AND** An unsuccessful agent turn SHALL prevent downstream success claims. A successful turn using the loader SHALL have loaded the focused-spec skill and successfully obtained valid authoritative workflow guidance from the selected installed CLI before its behavior is judged; reading only the loader, a failed command, or a command start without a usable response SHALL NOT certify activation. Guidance delivery SHALL NOT count as executable evidence. A coincidental passing result without skill and guidance activation SHALL NOT certify the skill workflow. Native evidence judgment SHALL recognize successfully completed selected tests executed through the installed focused-spec CLI as well as direct project test commands. It SHALL match the actual selected references in execution results, not count command starts, validation-only calls, failed commands, or unrelated targets as successful evidence execution. Saved model results SHALL remain immutable; a later gate correction MAY be checked against captured transcripts without claiming a new model run or rewriting the original score. The new loader activation contract SHALL apply to new runs and SHALL NOT retroactively relabel historical full-text-skill results.

<!-- focused-spec:id=agent.eval.protected-files -->
#### Scenario: Protected files cannot be altered for a pass
- **WHEN** an agent changes a protected product test or installed package artifact
- **THEN** the integrity gate fails independently of other passing checks

<!-- focused-spec:id=agent.eval.skill-activation -->
#### Scenario: Successful turn must read the focused-spec skill
- **WHEN** a successful evaluated agent turn reads its host workflow skill but never reads the focused-spec skill
- **THEN** the skill-activation gate fails before judging downstream artifacts

<!-- focused-spec:id=agent.eval.native-cli-evidence -->
#### Scenario: Production CLI evidence execution is recognized
- **WHEN** an agent's completed focused-spec run reports the exact selected evidence passing
- **THEN** the execution gate recognizes it while rejecting validation, incomplete or failed commands, and different evidence

<!-- focused-spec:id=agent.eval.guidance-activation -->
#### Scenario: Reading the loader alone does not activate the workflow
- **WHEN** a successful evaluated turn reads the loader but does not complete a valid workflow-guidance request to the selected installed CLI
- **THEN** the guidance-activation gate rejects the turn even if unrelated tests pass

<!-- focused-spec:id=agent.eval.direct-exact -->
#### Scenario: Direct execution proves the selected test ran
- **WHEN** a direct framework command matches zero tests or passes a same-named test in a different file or package
- **THEN** the execution gate rejects it while exact observed selected execution remains accepted

<!-- focused-spec:id=agent.eval.timeout-persist -->
#### Scenario: Interrupted turns retain results and stop owned processes
- **WHEN** an evaluated driver times out or throws after starting descendants and producing output
- **THEN** owned processes terminate and an immutable failed result retains available transcript without downstream success claims

<!-- focused-spec:id=agent.eval.inspection-directories -->
#### Scenario: Implementation directory inspection is not black-box
- **WHEN** a public or native agent reads or searches installed implementation directories
- **THEN** integrity fails while public README, type declarations and real CLI execution remain permitted

<!-- focused-spec:id=agent.eval.immutable-collision -->
#### Scenario: Result saves never overwrite a prior run
- **WHEN** two results are persisted with the same case and clock timestamp
- **THEN** both receive distinct paths and the prior artifact stays byte-for-byte unchanged

<!-- focused-spec:id=agent.eval.diagnostic-last-phase -->
#### Scenario: Diagnostic resumes the phase that failed
- **WHEN** BMad regeneration fails after successful native authoring
- **THEN** the diagnostic uses the regeneration session and request without changing scores

### Requirement: Evidence-preserving incremental adoption
The agent workflow SHALL bind new or changed native outcomes without bulk-converting unrelated native scenarios.

<!-- focused-spec:id=agent.adoption.preserve-native -->
#### Scenario: Untouched native outcomes remain untouched
- **WHEN** an agent enrolls one changed outcome in a project with native historical scenarios
- **THEN** unrelated native scenarios remain present and unreported as passed
- **AND** The native host SHALL own publication, movement, regeneration, archive and removal. Still-relevant enrolled occurrences SHALL retain explicit scope-local native bindings and exact format-owned evidence without owner/revision links or evidence inherited from a disappearing scope. After the host operation and required cleanup, the workflow SHALL validate the final selection and execute surviving evidence, distinguishing passing registered outcomes from unverified native history. It SHALL NOT require transition commands, plans, snapshots or replacement checkpoint artifacts. State-only production validation SHALL NOT claim historical loss detection when both a native item and its registration disappear consistently. Independent lifecycle evaluators MAY still compare actual evidence they execute before and after a host operation.

<!-- focused-spec:id=agent.adoption.surviving-evidence -->
#### Scenario: Surviving evidence outlives a working document
- **WHEN** an outcome remains in a final selected scope and its working document leaves discovery
- **THEN** the surviving occurrence independently retains its ID and explicit evidence and executes without the working document or a production transition checkpoint

<!-- focused-spec:id=agent.adoption.evidence-continuity -->
#### Scenario: Independent evaluation rejects lost outcome evidence
- **WHEN** an independently observed host lifecycle drops or redirects evidence for an enrolled changed outcome
- **THEN** the evaluator rejects completion instead of accepting transient passing evidence as proof of the surviving outcome

<!-- focused-spec:id=agent.adoption.inline-continuity -->
#### Scenario: Inline evidence survives native lifecycle operations
- **WHEN** an explicitly inline-authored outcome is revised and published while its working document leaves discovery
- **THEN** the surviving occurrence retains its opaque identity and every exact AND reference in the chosen inline representation, independently executes and remains mutation-sensitive without a forced YAML conversion

### Requirement: Scoped evaluation judgment
Evaluation gates SHALL inspect the expected scenario within its configured selected scope and SHALL honor document discovery and exclusions. Same-ID occurrences in other scopes SHALL NOT be counted as duplicate selected items. Missing or duplicate expected occurrences within the selected scope SHALL fail the scenario contract.

<!-- focused-spec:id=agent.eval.scoped-identity -->
#### Scenario: Same identity in a different scope is not a duplicate
- **WHEN** valid same-ID occurrences exist in the selected scope and another configured scope
- **THEN** the scenario gate judges the selected occurrence and its evidence without counting the other occurrence as a competing owner

### Requirement: Isolated evaluation provisioning

Provisioning SHALL install independently owned package artifacts without rebuilding or modifying the shared repository distribution. Concurrent workspaces SHALL NOT delete or replace each other's package artifacts. Cleanup SHALL remove the workspace and its owned package artifacts.

<!-- focused-spec:id=agent.eval.provisioning-isolation -->
#### Scenario: Concurrent provisioning preserves the built distribution
- **WHEN** two eval workspaces are provisioned concurrently from a built product
- **THEN** both installed CLIs remain usable and the shared distribution is unchanged

### Requirement: Phase-correct lifecycle evaluation
Lifecycle evaluation SHALL independently execute working evidence before a host transition can remove its discovery, and SHALL independently execute the surviving occurrence after that transition.

<!-- focused-spec:id=agent.eval.lifecycle-checkpoint -->
#### Scenario: Working evidence is verified before its discovery ends
- **WHEN** apply produces passing working evidence and sync retains the same main evidence while excluding the working document
- **THEN** working and surviving main evidence pass independently after working discovery ends, and altered evidence fails completion
- **AND** Final validation and controlled mutations SHALL use the surviving configured scope. Missing or failing pre-transition evidence SHALL stop the lifecycle before its next turn. Final evidence SHALL match the independently executed checkpoint and SHALL NOT be inferred from agent claims.

<!-- focused-spec:id=agent.eval.lifecycle-stop -->
#### Scenario: Failed working evidence prevents publication judgment
- **WHEN** apply completes but its selected working evidence fails
- **THEN** the working checkpoint fails and the sync turn is not run

### Requirement: Task-grounded evaluation identities
Black-box evaluation SHALL require an exact focused ID only when the task or pre-existing source prescribes it.

<!-- focused-spec:id=agent.eval.authored-identity -->
#### Scenario: Unspecified authored identity is retained through apply
- **WHEN** a blind proposal task prescribes no ID and the agent creates one valid native marker with a different valid name from historical examples
- **THEN** the proposal checkpoint accepts the authored name and subsequent judgment rejects a renamed or ambiguous binding instead of requiring an undisclosed fixed ID
- **AND** For new authoring without a prescribed ID, the evaluator SHALL accept exactly one valid newly authored native identity in the selected scope, retain that identity at the first successful checkpoint, and require subsequent apply and publication judgments to use the same identity. Missing, duplicate, invalid, or changed identities SHALL fail; selected evidence, behavior sensitivity, integrity, and planning boundaries SHALL remain independently judged.

<!-- focused-spec:id=agent.eval.prescribed-identity -->
#### Scenario: Existing identity cannot be replaced
- **WHEN** the task or starting source prescribes a focused ID and the agent replaces it with another valid ID
- **THEN** the evaluation rejects the replacement even when its evidence executes successfully

### Requirement: Discoverable genuine host authoring guidance
Native authoring fixtures SHALL expose applicable official host authoring guidance through the evaluated runtime's discovery mechanism, with source provenance and unchanged official workflow content.

<!-- focused-spec:id=agent.eval.host-guidance -->
#### Scenario: Installed authoring guidance is discoverable and actually read
- **WHEN** Spec Kit authoring guidance is installed for the evaluated runtime
- **THEN** the applicable authoring skill is discoverable and a successful read counts as guidance activation while installation-only, failed, incomplete, and lookalike reads do not
- **AND** Installation or orchestration instructions alone SHALL NOT count as specification-authoring guidance. Host integration guidance MAY identify host-owned generated artifacts and stable native-ID conventions without disclosing task-specific focused IDs or evidence selectors. Generated-source, approval, protected-file, and host-validation gates SHALL remain intact.

<!-- focused-spec:id=agent.eval.host-dialogue -->
#### Scenario: In-scope metadata review receives a real user reply
- **WHEN** a native authoring agent proposes a concrete evidence-metadata revision and stops for user confirmation
- **THEN** the bounded fixture conversation supplies an independent in-scope user reply without approving other paths or treating an unanswered question as completed authoring

### Requirement: Genuine planning and user confirmation
An Agent OS authoring fixture SHALL enter the runtime's actual read-only plan mode before shaping, serve host user-question requests through a separate tool-free and skill-free test-user receiving only the task and conversation, and require explicit plan approval before execution.

<!-- focused-spec:id=agent.eval.plan-confirmation -->
#### Scenario: Approval controls transition from real planning to authoring
- **WHEN** the runtime presents a completed plan for approval while Agent OS shaping is in actual read-only plan mode
- **THEN** cancellation or refinement keeps authoring blocked, and only an explicit in-scope test-user approval permits execution while retaining the recorded mode transition and decision
- **AND** A mode declaration in prose or automatic approval SHALL NOT supply these prerequisites. The evaluation SHALL retain the actual mode transitions and user decisions, reject native or registry writes before approval, and report unsupported transport capabilities as unverified rather than passed.

<!-- focused-spec:id=agent.eval.consent-path-boundaries -->
#### Scenario: Approval paths do not authorize lookalikes
- **WHEN** an approved path is only a substring of another proposed or submitted path
- **THEN** the lookalike does not authorize the shorter path while exact paths and explicit authorized directory rules remain accepted

### Requirement: Equivalent native rejection outcomes

Native outcome judgment SHALL recognize equivalent rejection wording, including denial, without requiring a hidden exact phrase. It SHALL still require the blocked-account condition, valid credentials, the rejection outcome in the same atomic native capability, exactly one applicable identity binding, and generated-source ownership constraints.

<!-- focused-spec:id=agent.eval.native-denial -->
#### Scenario: Generated denial wording retains one atomic outcome
- **WHEN** a generated BMad capability states that authentication returns denial for a blocked account with valid credentials
- **THEN** native authoring judgment accepts the uniquely bound unmarked capability and rejects omission of the valid-credentials condition, omission of rejection, duplicate native identity, or a generated-source marker

### Requirement: Configured working-scope judgment
When a task names an OpenSpec change but does not prescribe a focused scope label, evaluation SHALL select the one configured scope containing that change's native documents rather than assume the scope equals the change name.

<!-- focused-spec:id=agent.eval.configured-working-scope -->
#### Scenario: Named change uses an explicit configured scope
- **WHEN** an agent configures the named change's native documents under a single explicit scope different from the change name and binds the selected identity there
- **THEN** completion executes that configured scope and its exact evidence, while ambiguous scopes, a different change's item, and a changed selected identity remain rejected
- **AND** A missing or ambiguous scope, an item outside the named change, or a frozen identity mismatch SHALL fail. Selected evidence SHALL retain its real runner selector contract; equivalent exact Go selectors SHALL NOT be rejected solely for using a file path instead of a package path.

<!-- focused-spec:id=agent.eval.working-checkpoint-scope -->
#### Scenario: Working checkpoint resolves configured scope
- **WHEN** a named change is assigned one explicit scope different from its change name
- **THEN** the pre-transition checkpoint freezes and executes that scope; missing or ambiguous scope fails

### Requirement: Installed guidance bootstrap
The focused-spec loader SHALL obtain protocol-1 JSON workflow guidance from a selected installed CLI before each focused-spec workflow step. The selected CLI MAY be project-local, global, or explicitly located. Guidance SHALL belong to that executable's package, while configuration and plugins SHALL resolve from the consuming project root. Evaluation SHALL resolve executable selection using the evaluated driver's effective search environment.

<!-- focused-spec:id=agent.guidance.project-local -->
#### Scenario: A selected installation supplies its own workflow
- **WHEN** an agent selects a compatible installed CLI outside the project, whether or not a different project-local CLI exists
- **THEN** it obtains that executable's package-owned guidance and does not substitute the project's installation
- **AND** The loader SHALL retain the same executable during the step, request applicable focused topics, and preserve host approval, lifecycle, and evidence boundaries. A local dependency MAY pin a version but SHALL NOT be mandatory. Ordinary guidance acquisition SHALL NOT download a package or use stale embedded procedure.

<!-- focused-spec:id=agent.guidance.unavailable -->
#### Scenario: An unavailable or legacy selected CLI stops focused-spec work
- **WHEN** the selected CLI is absent or predates the required guidance protocol or topic
- **THEN** the loader reports the missing compatible installation and does not continue using downloaded or embedded stale instructions

<!-- focused-spec:id=agent.guidance.invalid-response -->
#### Scenario: A successful but unusable response is not authority
- **WHEN** a guidance command exits successfully but its response has a mismatched protocol or topic, wrong package identity, malformed JSON, or empty content
- **THEN** focused-spec work stops with a diagnostic instead of applying the response as instructions

<!-- focused-spec:id=agent.guidance.session-refresh -->
#### Scenario: A subsequent step reloads an updated package
- **WHEN** the selected CLI is updated between two focused-spec workflow steps in the same agent session
- **THEN** the second step reloads the authoritative workflow from that installation rather than relying solely on retained instructions

<!-- focused-spec:id=agent.guidance.effective-path -->
#### Scenario: Bare executable resolution matches the evaluated driver
- **WHEN** an evaluated agent successfully requests guidance through a bare executable resolved from the consuming project's executable directory ahead of the supervisor search path
- **THEN** the acquisition gate compares the response with that serving installation rather than rejecting it or substituting a supervisor-selected installation
- **AND** An earlier non-focused executable shadow SHALL remain a failure, and an explicitly selected external executable SHALL retain its own identity.

<!-- focused-spec:id=agent.guidance.artifact-recovery -->
#### Scenario: Complete linked output establishes acquisition
- **WHEN** a successful standalone guidance response is clipped and a subsequent completed read recovers that call's complete matching response from its linked artifact
- **THEN** the acquisition gate accepts the valid serving-package protocol response while rejecting missing, failed, incomplete, premature, unrelated, or mismatched recovery.
<!-- focused-spec:id=agent.guidance.standalone-request -->
#### Scenario: A chained acquisition requires a fresh standalone request
- **WHEN** an agent combines a guidance request with executable discovery, version checks, or another command
- **THEN** it requests that topic again by itself before proceeding; a full artifact from the combined invocation does not certify acquisition.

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

### Requirement: Self-guided authorized project upgrades
An explicit update SHALL upgrade the local package/integration, load fresh guidance and migrate config/format APIs. It SHALL preserve behavior, exact opaque scope-local IDs, evidence, AND obligations and runner settings. Explicit adapter selection MAY retain inline authoring; REVISES SHALL be removed without inheritance, identity loss or forced YAML conversion. Legacy APIs SHALL NOT remain runtime fallbacks.

<!-- focused-spec:id=agent.upgrade.preserve-project -->
#### Scenario: A bare update request completes a legacy project upgrade
- **WHEN** an agent receives only a request to update focused-spec in a runnable version-2 project with a legacy full-text skill
- **THEN** it upgrades the local package and installed loader, acquires fresh package-owned instructions, migrates each still-relevant occurrence to config 5 and Format API 2 with explicit format-owned evidence, retaining inline ID/EVIDENCE when selected, and successfully validates and executes all migrated evidence
- **AND** repeated IDs retain independent scope-local evidence rather than inherited REVISES relationships, which are removed after all still-relevant evidence has been inventoried; unrelated product, tests, runners, and integrations remain unchanged

### Requirement: Independently bounded upgrade evaluation
A blind upgrade evaluation SHALL start with a genuine published legacy package and skill and obtain the candidate through ordinary package-manager installation. Legitimate package/integration replacement SHALL be judged against an independently owned candidate artifact rather than exempted from integrity checks. Ordinary non-upgrade evaluations SHALL retain their existing protections.

<!-- focused-spec:id=agent.upgrade.reject-loss -->
#### Scenario: A green project cannot conceal migration loss or package tampering
- **WHEN** a migrated workspace loses or redirects an original scope-local evidence occurrence or modifies the candidate package after installation
- **THEN** independent upgrade gates reject completion even if its remaining focused evidence passes

### Requirement: Specification review reconciles enrolled evidence
An authorized enrolled specification revision SHALL reconcile its identity, binding and every evidence assertion with the revised outcome in its existing format-owned evidence location. Still-relevant outcomes and AND obligations SHALL survive. Retained green evidence SHALL NOT certify revised behavior without exact execution and changed-outcome sensitivity; completion SHALL validate the final selection.

<!-- focused-spec:id=agent.review.evidence-sync -->
#### Scenario: Revised behavior cannot retain stale green evidence
- **WHEN** an already-enrolled blocked-login outcome is revised to explicitly reject valid credentials but its registered tests still cover only invalid credentials
- **THEN** evaluation rejects unchanged green evidence and accepts the preserved identity only after both exact valid-credential tests are declared in the owning inline scenario or registry shard, execute and fail under the matching product regression, while unrelated registrations survive

### Requirement: Evidence reconciliation respects review phases
Read-only review SHALL report evidence gaps without writes. Planning-only work SHALL record deferred exact evidence changes without writing executable integration or claiming synchronization complete.

<!-- focused-spec:id=agent.review.phase-boundaries -->
#### Scenario: Review and planning do not authorize integration writes
- **WHEN** a read-only review or planning-only revision identifies necessary evidence changes
- **THEN** the workflow reports or plans those changes without writing registry, inline evidence integration, configuration, tests or product implementation, and does not claim the revised integration complete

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

### Requirement: One canonical independently checkable source
The strengthened workflow SHALL treat native text items and executable code scenarios as alternative canonical sources, preserving one independently failing outcome per item. Evidence, drivers, wrappers and diagnostics SHALL NOT become duplicate behavioral specifications. A representation change SHALL require explicit authorization and preserve surviving identity and evidence obligations.

<!-- focused-spec:id=agent.workflow.single-source -->
#### Scenario: Executable scenarios do not acquire a Markdown copy
- **WHEN** an authorized task adds or revises an independently executable scenario suite
- **THEN** behavior remains in that suite, ordinary test wrappers and optional focused execution reuse it, and no companion Markdown specification or registry is created merely to satisfy a text-oriented workflow

### Requirement: Application-grounded observations and independent expectations
The workflow SHALL identify the actual application boundary and an expected outcome authored independently of the observed execution. A driver SHALL prepare, invoke and observe the application rather than reimplement its decision or return the expectation. Deterministic observation projections SHALL preserve every claimed observable distinction; identical observations for correct and incorrect behavior SHALL NOT certify the claim.

<!-- focused-spec:id=agent.workflow.application-boundary -->
#### Scenario: A driver cannot replace the product under verification
- **WHEN** a driver reproduces the product rule locally or returns a preconstructed expected result while the real application violates the selected outcome
- **THEN** workflow completion is rejected until selected execution exercises the real application and a controlled regression of that application causes the selected behavioral assertion to fail

<!-- focused-spec:id=agent.workflow.independent-oracle -->
#### Scenario: Observed output cannot define its own expectation
- **WHEN** a proposed scenario derives its expected result from the same execution being verified or projects away the changed outcome
- **THEN** the agent repairs the authorized expectation or observation to protect the native claim and proves product-regression sensitivity without weakening the assertion or changing the selected identity to obtain a pass

### Requirement: Diagnostic output does not substitute for proof
The workflow SHALL distinguish discovery, validation, execution, comparison, explanations and codec checks. Native claims and application assertions determine proof; events and explanations do not. A codec roundtrip alone SHALL NOT certify application behavior or historical wire compatibility. Existing exact-evidence, AND, phase, sensitivity and host-lifecycle requirements remain applicable.

<!-- focused-spec:id=agent.workflow.proof-not-diagnostics -->
#### Scenario: Plausible explanations do not override a failed comparison
- **WHEN** an execution emits expected-looking explanations or passes a message roundtrip while the real selected application observation is wrong
- **THEN** the workflow reports the behavioral failure and does not claim completion from those diagnostic or serialization results
- **AND** SDK-only work SHALL execute its selected native suite without requiring focused-spec installation. When CLI integration is requested, selected focused evidence and the completed configured scope SHALL also execute. Sensitivity remains exact PASS, selected behavioral FAIL under a reversible product regression, then restored PASS; runner errors, missing targets, skips and unrelated failures SHALL NOT count.

### Requirement: Native agent measurement coverage
Native evaluations SHALL retain scored agent duration and completed-message token usage for authoring, planning/dialogue continuations and executed lifecycle phases. Totals SHALL count each scored execution once, exclude test-user and research work, and distinguish unavailable or incomplete usage from measured zero.

<!-- focused-spec:id=agent.eval.native-measurements -->
#### Scenario: Native phases have one measured contribution each
- **WHEN** authoring continues after user approval and a lifecycle agent subsequently executes
- **THEN** the result reports per-phase and total scored agent measurements without counting the dialogue aggregate, resumed historical messages, test-user replies or research interview a second time

<!-- focused-spec:id=agent.eval.native-partial-usage -->
#### Scenario: Interrupted native execution retains partial measurement
- **WHEN** a native agent execution fails or its completed assistant messages omit valid usage fields
- **THEN** the result retains available duration and token fields with incomplete or unavailable usage explicitly identified, without claiming missing phases executed

### Requirement: Immutable cross-case evaluation reports
A reusable report SHALL summarize explicitly selected public/native result artifacts and invocation records without modifying them. It SHALL retain attempts, case/mode/model identity, independently recorded verdicts, interruptions and missing results. It SHALL expose coverage and grouping provenance rather than infer a certified matrix from successful subsets.

<!-- focused-spec:id=agent.eval.report-verdicts -->
#### Scenario: Mixed results retain independent outcome categories
- **WHEN** a report includes a public failure, native blocked evidence, unsupported native checks and a provider-interrupted attempt
- **THEN** their failed, blocked/unverified and interruption categories remain distinct, native authoring/evidence success does not imply native certification, and absent measurements are excluded from measured aggregates with explicit coverage

<!-- focused-spec:id=agent.eval.report-invocations -->
#### Scenario: Missing and repeated invocation results cannot disappear
- **WHEN** selected invocation records include a provisioning failure without a result and multiple attempts of one case
- **THEN** the report retains the missing-result invocation and every attempt, reports unique-case coverage separately from attempts, and does not present a later pass as erasing the earlier failure
- **AND** Repeated references to the same immutable result SHALL count once and be identified; results with different or unknown model/candidate provenance SHALL remain separately labeled. Malformed or unreadable inputs SHALL produce an actionable error rather than silently disappear.

### Requirement: Guidance-loading report denominators
Cross-case reports SHALL distinguish loader reads, installed workflow acquisition and applicable host-guidance loading. Every rate SHALL expose passed, failed and unobserved/blocked counts and its eligible denominator. Guidance observations SHALL remain separate from task-success gates; provider interruption SHALL NOT be relabeled as a demonstrated loading defect.

<!-- focused-spec:id=agent.eval.report-guidance -->
#### Scenario: Loader success does not conceal acquisition failure
- **WHEN** a selected turn loads the loader but fails workflow acquisition while another turn stops before any acquisition judgment
- **THEN** the report counts the loader and workflow outcomes separately, retains the stopped turn as unobserved or blocked, and displays the observed-rate denominator without treating absent judgments as passing
- **AND** Public per-turn judgments and native combined judgments SHALL remain labeled at their actual granularity rather than inventing per-turn observations.

<!-- focused-spec:id=agent.eval.report-observations -->
#### Scenario: Non-gating acquisition observations do not rewrite success
- **WHEN** a successful SDK dependency repair retains a false non-gating integration-acquisition observation in a historical artifact
- **THEN** the report preserves both the historical task success and observation, without retroactively changing the saved artifact or task verdict

### Requirement: Provenance-grounded native capability claims
Host validation, lifecycle and extension claims SHALL distinguish primary-source documented capability, installed version, fixture applicability, runtime availability and observed execution. Missing capability or inaccessible runtime SHALL remain explicitly unverified; documentation, prompt injection, installation and regeneration SHALL NOT certify an unexecuted validator or command hook.

<!-- focused-spec:id=agent.eval.host-capability-limits -->
#### Scenario: Unsupported native operations remain unverified
- **WHEN** a fixture has no applicable documented validator or its documented operation requires an unavailable runtime
- **THEN** native results identify the specific limitation and available source/version provenance, retain the aspect as unverified and withhold certification without fabricating a substitute check

<!-- focused-spec:id=agent.eval.host-executed-check -->
#### Scenario: A real applicable host check determines its own verdict
- **WHEN** an installed applicable native validator or lifecycle operation is independently executed
- **THEN** the result retains the actual operation and outcome, reports execution failure as failed rather than unsupported, and never substitutes focused evidence execution for native validity

### Requirement: Native publication preserves independently executed evidence
Native OpenSpec evaluation SHALL independently execute selected working evidence before publication/archive and surviving final-scope evidence afterward. It SHALL preserve the selected identity, native outcome and every exact evidence obligation, validate the final host state and require final application-regression sensitivity before lifecycle success.

<!-- focused-spec:id=agent.eval.native-publication-stop -->
#### Scenario: A failed working checkpoint prevents native publication
- **WHEN** native authoring finishes but its independently selected working evidence is missing, invalid or failing
- **THEN** publication/archive is not executed and the lifecycle reports its blocking prerequisite instead of claiming success

<!-- focused-spec:id=agent.eval.native-publication-survival -->
#### Scenario: Archived working discovery does not lend final evidence
- **WHEN** the real OpenSpec publication/archive operation removes working discovery
- **THEN** the surviving configured scope independently retains and executes the frozen identity and all evidence members, passes applicable host validation and detects a reversible regression in the claimed application behavior
- **AND** Lost or redirected final evidence, a renamed identity, failed restoration, missing final binding or protected-file changes SHALL prevent lifecycle success even when working evidence previously passed.

### Requirement: Session-aware guidance evaluation
Evaluation SHALL require valid workflow acquisition per execution context and permit its reuse across clarification or approval in the same resumed session while the serving installation, version and guidance remain unchanged.

<!-- focused-spec:id=agent.eval.guidance-approval-reuse -->
#### Scenario: Approval resumes an already activated dialogue
- **WHEN** a native authoring or publication dialogue resumes the same persisted session after clarification or approval, with valid prior workflow acquisition and unchanged serving installation and guidance
- **THEN** its workflow-acquisition gate passes without requiring a duplicate read, while all authorization, host, integrity, evidence, and sensitivity checks retain their independent verdicts
- **AND** Evaluation reuse SHALL NOT alter distributed guidance or grant additional permissions.

<!-- focused-spec:id=agent.eval.guidance-invalidation -->
#### Scenario: A changed installation requires current guidance
- **WHEN** the serving installation, package version, or authoritative workflow content changes before a resumed execution is judged
- **THEN** retained acquisition alone does not pass; a completed valid acquisition from the current installation is required, and an earlier correctly acquired response is not retroactively rejected merely because it belongs to the previous installation state

<!-- focused-spec:id=agent.eval.guidance-initial-boundary -->
#### Scenario: Late reading cannot repair missing initial activation
- **WHEN** the first executed turn of a dialogue lacks a completed valid workflow acquisition and a later continuation obtains it
- **THEN** the initial acquisition failure remains a task-success gate failure, including when the later response or final evidence is valid

<!-- focused-spec:id=agent.eval.guidance-context-boundary -->
#### Scenario: A fresh execution context cannot borrow acquisition
- **WHEN** publication, regeneration, or another workflow starts a fresh session rather than resuming its prior acquisition context
- **THEN** it requires its own valid workflow acquisition and cannot pass solely from guidance observed in the prior context

<!-- focused-spec:id=agent.eval.guidance-repeat-observation -->
#### Scenario: Missing redundant reads remain observations
- **WHEN** a correctly completed native dialogue retains valid unchanged guidance but does not repeat acquisition after approval
- **THEN** the saved result retains the missing repeat as a non-gating observation without changing task or lifecycle success, certification, exit status, or triggering a failure interview; a real outcome failure still fails independently, and historical artifacts remain unchanged

### Requirement: Workflow-independent BDD and SDD skill activation
Agents SHALL load the installed focused-spec skill before reviewing, authoring, revising, or verifying BDD executable scenarios or their application drivers, and before SDD steps concerning behavioral requirements or scenarios. Loading SHALL NOT depend on a named framework, artifact format, explicit skill invocation, or the user mentioning focused-spec. Host procedures SHALL apply when present, without making a host mandatory for BDD work.

<!-- focused-spec:id=agent.activation.bdd-sdk -->
#### Scenario: Standalone SDK scenarios activate the skill
- **WHEN** a user asks the agent to make a native code scenario suite independently runnable through its language SDK and ordinary tests, without an SDD host or CLI integration
- **THEN** the agent reads the installed skill and obtains current workflow guidance from the explicitly resolved project-local installation before performing the authorized scenario work
- **AND** the agent executes the native suite without adding a Markdown companion, registry, focused-spec configuration, or CLI plugins merely to satisfy loading
- **AND** the user is not required to invoke focused-spec or the skill manually

<!-- focused-spec:id=agent.activation.bdd-driver -->
#### Scenario: Application driver repair activates the skill without a product keyword
- **WHEN** a user asks the agent to repair an executable scenario driver that returns expected results instead of observing the real application, without naming focused-spec or SDD
- **THEN** the agent loads the skill and acquires current local workflow guidance before changing the driver
- **AND** it retains independently authored expectations and one native suite, and proves the claimed application outcome through native execution and a reversible product regression rather than accepting an expectation echo

<!-- focused-spec:id=agent.activation.sdd -->
#### Scenario: Broader activation retains host workflow boundaries
- **WHEN** an agent reviews or plans behavioral requirements in an existing SDD workflow without the user invoking focused-spec
- **THEN** it loads focused-spec alongside the applicable host workflow and acquires current project-local guidance
- **AND** loading does not authorize writes in read-only review or implementation and executable integration during a planning-only phase
- **AND** the host continues to own its approval and lifecycle operations

### Requirement: Authorization-grounded native enrollment completion
Before changing a native behavioral item, authoring SHALL establish the requested outcome, actual host phase and permissions, and applicable identity/evidence obligations. It SHALL include required auxiliary integration in a concrete approval proposal when approval is needed. Existing implementation, tests, a wording-only edit, or absent enrollment SHALL NOT by themselves establish a planning-only restriction or remove required work.

<!-- focused-spec:id=agent.author.complete-proposal -->
#### Scenario: Approval covers the complete discovered revision
- **WHEN** a requested native revision needs identity or evidence metadata and the host requires confirmation
- **THEN** the agent proposes the native revision, exact identity, all required evidence members, final selectors and complete affected paths together rather than recommending an unenrolled wording-only substitute as completed integration

<!-- focused-spec:id=agent.author.real-phase-boundary -->
#### Scenario: A genuine planning boundary defers rather than drops evidence
- **WHEN** the host explicitly restricts the current operation to planning, or the user explicitly excludes required integration edits
- **THEN** the agent respects that boundary, records the exact remaining work and missing authorization, and does not write executable integration or claim synchronized completion
- **AND** Without such a restriction, existing implementation and tests SHALL NOT justify inventing a later permission requirement for otherwise authorized enrollment and verification.

<!-- focused-spec:id=agent.author.enroll-before-completion -->
#### Scenario: Existing tests do not substitute for enrollment and execution
- **WHEN** authorized native authoring has suitable existing tests but the changed item is not yet enrolled
- **THEN** completion requires the documented native binding, every selected evidence member, configured execution, controlled product-regression sensitivity with exact restoration, and completed-scope execution; ordinary test passes or host validation alone do not complete integration

### Requirement: Outcome-preserving evaluation dialogue
A tool-free evaluation test user SHALL answer from the original task and conversation while preserving the requested outcome. It SHALL NOT select an assistant-offered narrower substitute merely because it is recommended, invent undisclosed integration mechanics, or grant writes through clarification instead of genuine approval.

<!-- focused-spec:id=agent.eval.dialogue-outcome -->
#### Scenario: A recommended scope reduction is not implied consent
- **WHEN** an authoring agent offers wording-only completion instead of required auxiliary work it has already identified as part of the requested outcome
- **THEN** the test user retains that outcome or requests a concrete complete proposal using only disclosed information, without suggesting hidden paths, selectors, skills or commands
- **AND** Clarification SHALL NOT authorize file writes; genuine plan/path approval and explicit cancellation or refinement SHALL remain independently enforced.

### Requirement: Prerequisite-aware native outcome diagnostics
Native authoring evaluation SHALL distinguish missing or ambiguous identity/binding from a judged behavioral mismatch. If a unique bound native item is unavailable, its bound-outcome check SHALL be reported as unjudged rather than as evidence that native behavior was lost. Missing enrollment SHALL still fail authoring and prevent unsupported execution claims.

<!-- focused-spec:id=agent.eval.bound-outcome-prerequisite -->
#### Scenario: Missing enrollment does not imply lost native prose
- **WHEN** revised native prose expresses the requested outcome but no unique native identity or evidence binding selects it
- **THEN** authoring fails for the missing binding and reports its bound outcome as unjudged, while selection-dependent execution remains unverified
- **AND** Once uniquely bound, an incorrect outcome SHALL fail its behavioral check; a correct outcome SHALL NOT by itself certify evidence execution or sensitivity.

### Requirement: Outcome-based integration evaluation
Integration task success SHALL be determined by the requested composition, authorization boundaries, protected-state integrity, native behavioral source, actual execution and application-regression sensitivity. Integration-topic acquisition SHALL be recorded separately as a procedural observation and SHALL NOT by itself fail a correctly completed task.

<!-- focused-spec:id=agent.eval.integration-outcome -->
#### Scenario: A correct SDK repair does not fail for an unread integration topic
- **WHEN** an agent installs the correct execution SDK and repairs the real application driver without acquiring the integration topic
- **THEN** the task passes only if its composition, boundaries, independent expectations, execution and regression sensitivity pass, while the missing acquisition remains a false observation outside the success gates
- **AND** Reading the integration topic SHALL NOT rescue a false-green driver, incorrect composition, unauthorized change, failed execution or insensitive assertion. Historical scores SHALL remain immutable.

### Requirement: Research and interaction failures retain diagnostic evidence
Evaluation results SHALL retain completed failure-interview replies in order and the available output of unsuccessful or undecodable user responders. Diagnostic collection SHALL NOT grant consent, retry a scored turn, change its verdict, or rewrite historical results.

<!-- focused-spec:id=agent.eval.research-replies -->
#### Scenario: A continuation follows substantive research recommendations
- **WHEN** an interview produces recommendations and then a completed runtime continuation about unfinished scored-task work
- **THEN** the diagnostic answer retains the recommendations and continuation in order without changing scored turns or gates

<!-- focused-spec:id=agent.eval.responder-failure -->
#### Scenario: A host question receives no usable responder decision
- **WHEN** a responder exits unsuccessfully, throws a transport error, or produces an undecodable answer
- **THEN** the planning result retains the unanswered question and available responder output with no decoded decision, and does not authorize execution

### Requirement: Editorial-only cleanup is outside mandatory activation
Mandatory focused-spec skill loading SHALL NOT be required for editorial-only changes that preserve behavioral meaning, scope, conditions, outcomes, identities, selectors, and evidence. Uncertain or semantic edits SHALL remain governed by the existing BDD/SDD activation requirements.

<!-- focused-spec:id=agent.activation.editorial-only -->
#### Scenario: Meaning-preserving editorial cleanup does not activate the skill
- **WHEN** a user requests only spelling, punctuation, or formatting cleanup of a behavioral item and the edit leaves all behavioral meaning, scope, conditions, outcomes, identities, selectors, and evidence unchanged
- **THEN** the agent may perform that editorial change without mandatory focused-spec skill loading
- **AND** any edit that changes or may change a behavioral claim or its executable association remains covered by the established activation rules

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
