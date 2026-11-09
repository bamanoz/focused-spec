# Proposal

## Why

The ten-worker evidence experiment exposed an integration test using Vitest's default five-second deadline for npm installation and two CLI invocations. Its failure was obscured because the official Vitest collector preferred a framework stack containing `STACK_TRACE_ERROR` over the actual timeout message.

## What Changes

- Give the existing packed-CLI consumer test an explicit, bounded integration-test deadline without changing its assertions or the global timeout.
- Preserve meaningful Vitest error messages alongside available stack context, including when those fields differ; keep existing failure statuses and diagnostic limits.
- Add a deterministic regression for a real selected Vitest timeout, then verify the complete repository evidence with ten workers.
- Document the distinction between per-test deadlines and runner-host deadlines and the retained diagnostic behavior.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `runner-protocol`: Official Vitest failure diagnostics retain the actual error message when a stack does not contain it.

## Impact

Implementation targets `packages/runners/vitest/src/collect.ts`, `test/official-runners.spec.ts`, and `test/package.spec.ts`. Documentation targets `docs/guides/runners.md` and `docs/development/workflow.md`; evidence remains owned by `.focused-spec/evidence/runner-protocol.yaml`. Apply and lifecycle completion also affect the runner-protocol delta/current specification and this change's tasks. Runner API 1, package versions, global timeouts, default worker counts, published release artifacts, and the unrelated deferred Windows verification remain unchanged.
