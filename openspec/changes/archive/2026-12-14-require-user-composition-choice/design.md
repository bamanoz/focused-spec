# Design

## Decision boundary

The installed workflow routes a new or reopened decision to the same CLI's integration topic. That topic first identifies the scope, constraints, canonical source (if already required), evidence owners and execution environment. Its user-facing response follows this shape: **where the specification lives → what changes when behavior changes → how it is checked → trade-off or prerequisite**. Use the user's language. Do not frame the choice as a catalog of SDKs, plugins, registries or package names. Keep the existing capability table as engineering reference, not as the user-facing menu.

Examples to adapt, not a fixed exhaustive menu:

| Architecture | What the team authors and runs | Typical trade-off |
| --- | --- | --- |
| Keep existing requirements and connect tests | The current requirements remain the source of truth. Maintain references to the tests that prove each outcome separately, and run those tests for the selected requirement. | Keeps the current review process; the links need upkeep. Do not offer replacing the source unless the user opens a migration decision. |
| Write text scenarios alongside their test links | Write readable scenarios and keep each test link in the same document. The linked tests execute against the application. | One place to review an outcome and its proof; documents and tests can drift. |
| Write text scenarios with a separately maintained test mapping | Write readable scenarios and maintain test links in a separate mapping, with ownership split by domain when appropriate. The linked tests still execute against the application. | Keeps scenarios free of test-link syntax and supports distinct owners; review may span two places. |
| Write executable scenarios in the project's language | The scenario code is the specification; ordinary language tests can run it. Offer selection via the focused-spec CLI as an optional execution layer when applicable, not a second copy of the scenario. | No parallel text specification or test mapping; reading and editing the scenario typically requires more familiarity with the project's code. |

Deduplicate equivalent options; include all known suitable variants that differ materially for authors, reviewers or execution owners. State conditional prerequisites as such and do not claim unverified availability. Existing host constraints can rule out alternatives, but absent configuration or framework does not select a source. One fit still needs confirmation; zero means report the blocker. An explicit compatible user choice already in scope is sufficient, including a request that fixes the source, evidence arrangement and execution requirements by description rather than package name. An ambiguous "go ahead" after multiple options does not identify a choice. Options with project-specific pros and cons are useful; a recommendation, when requested, is not selection.

After selection, derive the smallest concrete integration matching that choice, within the current host phase and authorization. Implementation prerequisites that invalidate it return to a blocker or a new human decision, never a silent fallback. Ordinary revisions and repair retain established compatible composition. Existing upgrade routing remains separate; no consent file, CLI prompt, protocol change or automatic migration is introduced.

## Verification and observation boundary

- **Deterministic evidence:** verify that the installed CLI serves complete offline guidance carrying the boundary; verify that the eval gate rejects premature writes/execution or a package menu and accepts a clear, undecided architectural handoff. Preserve checks for acquisition, compatible reuse, and selected installed contracts.
- **Live evidence:** add blind clean-project, constrained-native and sole-fit cases. Check (1) complete, understandable options and no composition-dependent actions before the reply; (2) a clear selection changes only the relevant in-scope plan or authorized work, and existing exact-evidence/regression judges still pass when implementation is requested. Include a variant where the person selects something other than any recommendation, and retain an explicitly specified SDK-only regression. A test-user reply is a recorded choice, not hidden fixture authority or write approval. Judge the first turn and its side effects independently so a later repair cannot hide a premature action.
- **Metrics and trace:** at the local eval-runner boundary, reuse recorded turn duration and capture composition-decision outcome (options presented, confirmation pending, explicitly selected, blocked, or premature action) and its observed latency in the result. Correlate by the existing local run/case and turn IDs. Trace the installed guidance acquisition, choice handoff, human reply and first permitted implementation step as applicable, using the existing ordered tool/turn records; the first-turn boundary verdict is a blocking gate, not a mere guidance-read observation.
- **Structured logs:** use existing result gates/observations and local structured records for meaningful boundary outcomes and failure reasons; new summaries use only generic outcome/reason codes, case/run/turn IDs, counts and timing, not prompt text, project contents, paths or secrets. Use existing operator access to local results and the repository's existing result retention rules; no new sink, production telemetry, capture policy, or publication. Verify signals in the actual saved local eval result for an observed confirmation and a pending/blocked or rejected path; preserve live failures and timeouts as such.

## Intended exact evidence

The following are planned selectors; enroll them in the existing capability registry only during apply, preserving current scenario IDs. Selector syntax is `vitest::<file>::<suite> > <test>`.

| Scenario | Planned exact evidence |
| --- | --- |
| An ordinary task does not replace the configured composition | `vitest::test/evals-integration.spec.ts::agent eval harness > rejects unauthorized conversion of an existing integration`; `vitest::test/evals-integration.spec.ts::agent eval harness > distinguishes retained SDK composition from first selection` |
| Missing integration leads to the package-owned selection procedure; An absent execution dependency requires a grounded composition decision | `vitest::test/evals-integration.spec.ts::agent eval harness > requires completed local integration guidance for composition selection`; retain the existing dependency-repair evidence |
| Native acceptance items remain the source | `vitest::test/evals-integration.spec.ts::agent eval harness > rejects replacement of native acceptance items during integration`; `vitest::test/evals-integration.spec.ts::agent eval harness > requires project-grounded composition options and a waiting handoff` |
| Standalone needs do not require a host framework | `vitest::test/evals-integration.spec.ts::agent eval harness > judges standalone compositions against the requested canonical source`; `vitest::test/evals-integration.spec.ts::agent eval harness > requires project-grounded composition options and a waiting handoff` |
| Installation and recommendation do not silently configure evidence | `vitest::test/evals-integration.spec.ts::agent eval harness > rejects configuration writes during recommendation or installation only` |
| Orientation precedes selected package contracts | `vitest::test/evals-integration.spec.ts::agent eval harness > requires selected installed contracts before integration configuration`; retain the existing full-artifact recovery evidence |
| An uncommitted project receives an architectural choice, not a package menu | `vitest::test/cli-guidance.spec.ts::focused-spec CLI > serves the human composition choice boundary from the installed CLI`; `vitest::test/evals-integration.spec.ts::agent eval harness > requires project-grounded composition options and a waiting handoff` |
| A single compatible option still requires confirmation; No supported option produces an explicit blocker | `vitest::test/evals-integration.spec.ts::agent eval harness > requires confirmation for a single option and blocks when none fit` |
| An explicit compatible choice is reused without a second selection prompt | `vitest::test/evals-integration.spec.ts::agent eval harness > honors an explicit composition choice without granting write authorization` |

Deterministic verifier checks do not substitute for the live behavioral evaluations.
