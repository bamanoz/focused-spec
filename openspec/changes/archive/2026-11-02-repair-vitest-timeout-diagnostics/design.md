# Design

## Context

See proposal.md for motivation and specs/runner-protocol/spec.md for the observable diagnostic requirement. The official collector serializes selected test errors using `error.stack || error.message`, so Vitest's synthetic timeout stack can hide its separate explanatory message. The packed-consumer test `package distribution > installs and executes the packed CLI from a consumer project` performs npm installation and two real CLI operations without an explicit Vitest test timeout. The repository runner's separate 300-second host budget cannot extend that test's default five seconds.

## Goals / Non-Goals

Preserve the cause and stack of selected Vitest failures without changing statuses, selectors, runner contracts or existing diagnostic bounds. Keep the consumer check bounded under concurrent integration work. Do not change global timeouts, execution concurrency defaults, published artifacts or the deferred Windows verification obligation.

## Decisions

1. Format each selected test error message-first when its stack does not already contain the message; retain the existing stack unchanged when it already contains the message, and retain the message when no stack exists. This fixes the information loss at collection rather than special-casing timeout text or changing downstream output rendering. Collection and runtime invocation errors already serialize the full object or Error message and need no speculative changes.
2. Add a real runner regression at `test/official-runners.spec.ts`, selector `official framework runners > retains the timeout cause and stack for a selected Vitest test`. Its disposable consumer has a deliberately never-settling test with a short explicit deadline. Resolve and execute that exact test through the official runner; require `fail`, an explanatory timeout message and test-source context. Run it before editing the collector to prove it rejects the old behavior. This is stronger than testing a formatter with fabricated fields.
3. Give only the identified packed-consumer test a 60-second deadline. Keep all existing validation/execution assertions and the repository's global deadline intact. The explicit limit bounds the whole integration operation without treating npm/CLI work as a small unit test.
4. During apply, bind `runner.official.vitest-timeout-diagnostic` in both `repair-vitest-timeout-diagnostics` and, after sync, `current` through `.focused-spec/evidence/runner-protocol.yaml` to `vitest::test/official-runners.spec.ts::official framework runners > retains the timeout cause and stack for a selected Vitest test`. Planning does not modify executable enrollment.

## Risks / Trade-offs

- A short inner timeout must test the diagnostic, not overall machine speed: time out a never-resolving promise and give the outer integration test 60 seconds.
- Message and stack can repeat: include the message only when absent from the stack. Existing downstream truncation remains authoritative.
- Ten-worker execution stresses integration work and may expose independent failures: report actual results rather than retrying or weakening assertions to claim success.

## Migration Plan

No public API or configuration migration. Validate planning, apply the regression and fixes, run focused change evidence and the full test suite, then run all repository evidence with a temporary ten-worker configuration derived from the checkout configuration. Record actual statuses, sync the delta and enrollment through the native lifecycle, archive only after verification, and validate/execute the final discovery set. Remove newly created throwaway verification configuration and scripts after successful use; preserve earlier user artifacts.
