# Tasks

## 1. Regression and repair

- [x] 1.1 Add `official framework runners > retains the timeout cause and stack for a selected Vitest test` in `test/official-runners.spec.ts`; execute it against the original collector and observe the missing timeout cause.
- [x] 1.2 Repair selected-test error formatting in `packages/runners/vitest/src/collect.ts` to retain message and stack without duplicating a message already in the stack; set the existing packed CLI consumer test in `test/package.spec.ts` to 60 seconds without changing its assertions; rerun both affected tests.
- [x] 1.3 Bind `runner.official.vitest-timeout-diagnostic` in change scope through `.focused-spec/evidence/runner-protocol.yaml` to `vitest::test/official-runners.spec.ts::official framework runners > retains the timeout cause and stack for a selected Vitest test`; validate strictly and execute this scope.

## 2. Verification and lifecycle

- [x] 2.1 Update `docs/guides/runners.md` and `docs/development/workflow.md` for retained failure diagnostics and independent test/host deadlines; verify links and README accuracy.
- [x] 2.2 Run `npm test` and the actual repository CLI evidence with ten Vitest workers using a temporary Vitest configuration; retain observed full results without weakening assertions or changing checkout defaults.
- [x] 2.3 Sync the delta into `openspec/specs/runner-protocol/spec.md`, enroll its `current` occurrence with the same exact test, validate main specs, archive through OpenSpec, retire change-scope enrollment, then strictly validate and execute the final repository discovery set.
