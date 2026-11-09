# Spec Delta

## ADDED Requirements

### Requirement: Actionable Vitest failure diagnostics
The official Vitest runner SHALL preserve the framework's error message and available stack context within its existing diagnostic bounds when reporting a selected test failure, even when the stack omits that message. Diagnostic formatting SHALL NOT change the target's failure status.

<!-- focused-spec:id=runner.official.vitest-timeout-diagnostic -->
#### Scenario: Selected test timeout retains its actual cause
- **WHEN** a selected Vitest test exceeds its own deadline and the framework supplies the timeout message separately from its stack
- **THEN** the target reports failure with a diagnostic identifying the timeout and retaining available test-location context rather than only a framework stack placeholder
