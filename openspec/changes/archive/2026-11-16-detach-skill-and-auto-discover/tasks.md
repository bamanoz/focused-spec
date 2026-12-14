# Tasks

## 1. Standalone loader

- [x] 1.1 Rewrite the authored focused-spec skill and bundled wrappers so focused-spec routing is self-contained and host/SDD guidance is optional.
- [x] 1.2 Update package-owned workflow and install documentation to describe standalone activation, optional host composition, and the no-registration boundary.

## 2. Automatic discovery

- [x] 2.1 Add the `auto` selector and declared-path expansion for project-local host integrations with the shared `.agents/skills` fallback.
- [x] 2.2 Preserve explicit target behavior and run automatic destinations through existing deduplication, preflight, conflict, dry-run, and replacement safety checks.

## 3. Verification

- [x] 3.1 Add CLI behavior coverage for auto fallback, detected wrappers, explicit-target isolation, and conflict safety.
- [x] 3.2 Add standalone activation coverage and validate the OpenSpec change, build the package, and run the focused regression suite.
