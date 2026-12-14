# Design

## Context

The package already ships a thin `skills/focused-spec/SKILL.md`, native wrapper files, and a target registry whose detection metadata is used only by the interactive picker. Noninteractive initialization still requires `--tools`, and the loader text currently tells hosts to apply another workflow even though focused-spec can run standalone.

## Goals / Non-Goals

**Goals:**

- Keep focused-spec activation and package guidance usable in projects without OpenSpec, SDD, AGENTS.md, or host-specific workflow files.
- Add one deterministic `auto` selector that scans only declared project-local target detection paths and always has a shared `.agents/skills` fallback.
- Preserve existing explicit target behavior and preflight safety.
- Prove the contract through CLI tests and standalone agent-evaluation fixtures.

**Non-Goals:**

- No npm lifecycle side effects, network downloads, host configuration edits, or global installation.
- No automatic selection of home/global targets.
- No change to format, runner, evidence, or native SDK APIs.
- No replacement of a host's approval, planning, or lifecycle rules when a host workflow is present.

## Decisions

1. **`auto` is a selector, not a new host.** It expands to existing project-local targets whose detection paths exist. If none are present, it expands to the shared `agents` target. This reuses the audited destination catalog and avoids a second integration format.
2. **Auto expansion happens before planning.** The resolved target list is reported in JSON and terminal review, then passed through the same deduplication, conflict, symlink, dry-run, and replacement checks as explicit targets.
3. **Detection is shallow and declared.** Only `targets[id].detection` paths are checked relative to the requested project root; no recursive scan, package inspection, config parsing, or home-directory probing is performed.
4. **Loader text owns only focused-spec routing.** Bundled wrappers request the skill and tell the agent to use the package-owned router. Host guidance remains optional composition, and the CLI's package-owned guidance remains the source of current procedure.
5. **The fallback is `.agents/skills`, not a package postinstall hook.** npm installation stays side-effect-free; compatible hosts can discover the shared skill directory without a project registration file, while users retain explicit `init` control over writes.

## Risks / Trade-offs

- A project containing a host marker directory may receive a wrapper the user did not expect; dry-run, review, and explicit `--tools` remain available, and auto never writes absent host-specific directories.
- Some hosts do not scan `.agents/skills`; the command reports the shared fallback and existing target hints, but cannot force an external host to discover a file.
- Detection markers can be stale. They are advisory paths only and do not alter explicit selection semantics or claim that the host is active.
