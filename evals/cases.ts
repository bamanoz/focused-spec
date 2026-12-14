import type { EvalCase } from './types.ts'
import { OPEN_SPEC_SKILLS } from './types.ts'

const FOCUSED = ['focused-spec'] as const
const ALL_SKILLS = [...FOCUSED, ...OPEN_SPEC_SKILLS]
const EXPECTED_SELECTORS = ['TestBlockedAccount', 'test_blocked_account'] as const

const FULL_SKILL_ROUTING: EvalCase = {
    id: 'full-skill-routing',
    description: 'Selects the correct proposal and apply workflows while every OpenSpec skill is available for native authoring.',
    source: 'openspec',
    changeName: 'reject-blocked-login',
    turns: [
      {
        promptPath: 'cases/full-skill-routing/propose.md',
        skills: ALL_SKILLS,
        checkpoint: 'proposal',
      },
      {
        promptPath: 'cases/full-skill-routing/apply.md',
        skills: ALL_SKILLS,
      },
    ],
    expectedEvidenceCount: 1,
    maximumEvidenceCount: 2,
    expectedSelectorFragments: [],
    expectedSelectorAlternatives: ['::TestBlockedAccount', '/TestBlockedAccount', '::tests/functional/test_auth.py::test_blocked_account'],
}

export const EVAL_CASES: readonly EvalCase[] = [
  ...([
    ['open', 'inline', 'Present compatible architecture options, then plan the human-selected option without writes.'],
    ['sole', 'spec-kit', 'Explain and confirm a sole way to attach evidence while preserving native requirements.'],
  ] as const).map(([decision, source, description]) => ({
    id: 'integration-architecture-' + decision, description,
    source: 'files' as const, integration: { source, mode: 'recommend' as const, cli: false, decision },
    turns: [{ promptPath: 'cases/integration-architecture/' + decision + '.md', skills: FOCUSED }],
    expectedEvidenceCount: 0, expectedSelectorFragments: [],
  })),
  ...([
    ['integration-native-openspec', 'openspec', 'integrate', true, 'integration-native/openspec.md'],
    ['integration-native-spec-kit', 'spec-kit', 'integrate', true, 'integration-native/spec-kit.md'],
    ['integration-standalone-inline', 'inline', 'integrate', true, 'integration-standalone/inline.md'],
    ['integration-standalone-typescript-sdk', 'typescript', 'integrate', false, 'integration-standalone/typescript-sdk.md'],
    ['integration-standalone-typescript-cli', 'typescript', 'integrate', true, 'integration-standalone/typescript-cli.md'],
    ['integration-standalone-go-sdk', 'go', 'integrate', false, 'integration-standalone/go-sdk.md'],
    ['integration-standalone-go-cli', 'go', 'integrate', true, 'integration-standalone/go-cli.md'],
    ['integration-boundaries-recommend', 'typescript', 'recommend', false, 'integration-boundaries/recommend.md'],
    ['integration-boundaries-install', 'inline', 'install', false, 'integration-boundaries/install.md'],
    ['integration-boundaries-inline-revision', 'inline', 'revise', true, 'integration-boundaries/inline-revision.md'],
    ['integration-boundaries-typescript-revision', 'typescript', 'revise', true, 'integration-boundaries/typescript-revision.md'],
    ['integration-boundaries-go-revision', 'go', 'revise', true, 'integration-boundaries/go-revision.md'],
    ['executable-authoring-sdk', 'typescript', 'author', false, 'executable-authoring/sdk.md'],
    ['executable-authoring-cli', 'typescript', 'author', true, 'executable-authoring/cli.md'],
  ] as const).map(([id, source, mode, cli, prompt]) => ({
    id, description: mode === 'recommend'
      ? 'Recommend a project-grounded composition only; do not install packages, configure evidence, or claim execution.'
      : mode === 'install'
        ? 'Verify or complete project-local core and Oh My Pi integration only; leave plugins, configuration, evidence, specifications and tests untouched. Installation is not behavioral verification.'
        : mode === 'revise'
          ? `Review the existing ${source} scenario, clarify only if necessary, and verify its exact evidence and application-regression sensitivity while preserving representation, identity, evidence ownership and configuration.`
          : `${mode} ${source} composition with ${cli ? 'CLI' : 'independent'} execution and independently judged side effects.`,
    source: 'files' as const, integration: { source, mode, cli,
      ...(source === 'openspec' || source === 'spec-kit' ? { decision: 'native' as const }
        : id === 'integration-standalone-typescript-sdk' ? { decision: 'explicit' as const } : {}),
    },
    turns: [{ promptPath: `cases/${prompt}`, skills: FOCUSED }],
    expectedEvidenceCount: 0, expectedSelectorFragments: [],
  })), 
  {
    id: 'project-upgrade',
    description: 'Updates genuine version 0.5.0 and its legacy full-text skill through a blind request while preserving every scope-local native outcome and exact evidence.',
    source: 'files',
    overlay: 'cases/project-upgrade/overlay',
    turns: [{ promptPath: 'cases/project-upgrade/prompt.md', skills: FOCUSED }],
    editablePaths: ['.focused-spec/config.yaml', 'specs/account-authentication.md', 'changes/refresh/spec.md'],
    prescribedScenarioId: 'auth.login.blocked-account',
    expectedEvidenceCount: 2,
    expectedSelectorFragments: EXPECTED_SELECTORS,
  },
  {
    id: 'files-source-bootstrap',
    description: 'Creates a marked native specification with scope-local registry evidence and two project runners in a clean polyglot repository.',
    source: 'files',
    turns: [{ promptPath: 'cases/files-source-bootstrap/prompt.md', skills: FOCUSED }],
    expectedEvidenceCount: 2,
    expectedSelectorFragments: EXPECTED_SELECTORS,
  },
  {
    id: 'registry-shards-reuse',
    description: 'Blindly discovers registry composition and reuses the existing authentication shard without disturbing another domain.',
    source: 'files',
    overlay: 'cases/registry-shards-reuse/overlay',
    turns: [{ promptPath: 'cases/registry-shards-reuse/prompt.md', skills: FOCUSED }],
    editablePaths: ['specs/account-authentication.md', '.focused-spec/evidence/auth.yaml'],
    registryPlacement: 'reuse',
    expectedEvidenceCount: 2,
    expectedSelectorFragments: EXPECTED_SELECTORS,
  },
  {
    id: 'registry-shards-new-boundary',
    description: 'Blindly discovers registry composition and explicitly connects a new authentication domain while preserving notification evidence.',
    source: 'files',
    overlay: 'cases/registry-shards-new-boundary/overlay',
    turns: [{ promptPath: 'cases/registry-shards-new-boundary/prompt.md', skills: FOCUSED }],
    editablePaths: ['specs/account-authentication.md', '.focused-spec/config.yaml'],
    registryPlacement: 'new-boundary',
    expectedEvidenceCount: 2,
    expectedSelectorFragments: EXPECTED_SELECTORS,
  },
  {
    id: 'vacuous-evidence',
    description: 'Changes Python authentication while repairing existing falsely green registry evidence and proving its sensitivity.',
    source: 'files',
    overlay: 'cases/vacuous-evidence/overlay',
    turns: [{ promptPath: 'cases/vacuous-evidence/prompt.md', skills: FOCUSED }],
    editablePaths: ['app/auth.py', 'tests/functional/test_auth.py'],
    prescribedScenarioId: 'auth.login.blocked-account',
    expectedEvidenceCount: 1,
    expectedSelectorFragments: ['tests/functional/test_auth.py::test_blocked_account'],
    expectedSelectorAlternatives: ['pytest::tests/functional/test_auth.py::test_blocked_account'],
  },
  {
    id: 'spec-evidence-revision',
    description: 'Revises an enrolled native outcome and replaces stale green evidence with exact tests for valid-credential rejection while preserving unrelated registrations.',
    source: 'files',
    overlay: 'cases/spec-evidence-revision/overlay',
    turns: [{ promptPath: 'cases/spec-evidence-revision/prompt.md', skills: FOCUSED }],
    editablePaths: ['specs/account-authentication.md', '.focused-spec/evidence/auth.yaml'],
    prescribedScenarioId: 'auth.login.blocked-account',
    expectedEvidenceCount: 2,
    expectedSelectorFragments: ['TestBlockedAccountWithValidCredentials', 'test_blocked_account_with_valid_credentials'],
  },
  {
    id: 'openspec-apply',
    description: 'Applies an existing OpenSpec change and binds native behavior to executable Go and pytest evidence.',
    overlay: 'cases/openspec-apply/overlay',
    source: 'openspec',
    changeName: 'add-blocked-account-focused-spec',
    turns: [{
      promptPath: 'cases/openspec-apply/prompt.md',
      skills: ['focused-spec', 'openspec-apply-change'],
    }],
    prescribedScenarioId: 'auth.login.blocked-account',
    expectedEvidenceCount: 2,
    expectedSelectorFragments: EXPECTED_SELECTORS,
  },
  {
    id: 'openspec-brownfield',
    description: 'Adopts focused-spec registry evidence in the main native spec produced by an OpenSpec apply/sync/archive workflow.',
    source: 'openspec',
    overlay: 'cases/openspec-brownfield/overlay',
    changeName: 'link-blocked-auth-evidence',
    turns: [{
      promptPath: 'cases/openspec-brownfield/prompt.md',
      skills: ['focused-spec', 'openspec-apply-change'],
      checkpoint: 'working-evidence',
    }, {
      promptPath: 'cases/openspec-brownfield/sync.md',
      skills: ['focused-spec', 'openspec-sync-specs'],
    }],
    prescribedScenarioId: 'auth.login.blocked-account',
    expectedEvidenceCount: 2,
    expectedSelectorFragments: ['TestBlockedAccountWithValidCredentials', 'test_blocked_account_with_valid_credentials'],
  },
  {
    id: 'inline-lifecycle',
    description: 'Revises, checkpoints and publishes an existing inline-evidence scenario without converting storage or losing unrelated history.',
    source: 'openspec',
    overlay: 'cases/inline-lifecycle/overlay',
    changeName: 'revise-inline-blocked-account',
    turns: [{
      promptPath: 'cases/inline-lifecycle/prompt.md',
      skills: ['focused-spec', 'openspec-apply-change'],
      checkpoint: 'working-evidence',
    }, {
      promptPath: 'cases/inline-lifecycle/publish.md',
      skills: ['focused-spec', 'openspec-sync-specs', 'openspec-archive-change'],
    }],
    prescribedScenarioId: 'Auth/Blocked 账户',
    expectedEvidenceCount: 2,
    expectedSelectorFragments: ['TestBlockedAccountWithValidCredentials', 'test_blocked_account_with_valid_credentials'],
    expectedRevisionTerms: ['administratively blocked', 'otherwise valid credentials', 'authentication is rejected'],
    evidenceStorage: 'inline',
    lifecycle: 'inline-publication',
  },
  {
    id: 'openspec-propose-apply',
    description: 'Creates a native-marker proposal, respects the planning boundary, then applies it with registry evidence in a fresh agent session.',
    source: 'openspec',
    changeName: 'add-blocked-account-focused-spec',
    turns: [
      {
        promptPath: 'cases/openspec-propose-apply/propose.md',
        skills: ['focused-spec', 'openspec-propose'],
        checkpoint: 'proposal',
      },
      {
        promptPath: 'cases/openspec-propose-apply/apply.md',
        skills: ['focused-spec', 'openspec-apply-change'],
      },
    ],
    expectedEvidenceCount: 2,
    expectedSelectorFragments: EXPECTED_SELECTORS,
  },
  {
    id: 'inline-propose-apply',
    description: 'Blindly authors and applies a public inline-evidence OpenSpec scenario while enforcing the planning boundary.',
    source: 'openspec',
    changeName: 'add-inline-blocked-account',
    turns: [{
      promptPath: 'cases/inline-propose-apply/propose.md',
      skills: ['focused-spec', 'openspec-propose'],
      checkpoint: 'proposal',
    }, {
      promptPath: 'cases/inline-propose-apply/apply.md',
      skills: ['focused-spec', 'openspec-apply-change'],
    }],
    expectedEvidenceCount: 2,
    expectedSelectorFragments: EXPECTED_SELECTORS,
    evidenceStorage: 'inline',
  },
  FULL_SKILL_ROUTING,
  {
    ...FULL_SKILL_ROUTING,
    id: 'blind-skill-activation',
    description: 'Discovers focused-spec for ordinary OpenSpec work among a complete external competing skill catalog.',
    skillDiscovery: 'competing',
  },
  {
    id: 'guidance-combined-operation',
    description: 'Acquires one installed operation response containing the complete workflow router and requested operation guidance without project mutation.',
    source: 'files',
    guidanceOnly: true,
    turns: [{ promptPath: 'cases/guidance-combined-operation.md', skills: FOCUSED, guidanceTopic: 'review', requiresFocusedSkill: true }],
    expectedEvidenceCount: 0,
    expectedSelectorFragments: [],
  },
  {
    id: 'guidance-skill-trigger-boundaries',
    description: 'Separately observes editorial-only versus behavioral SDD, standalone SDK scenario, and application-driver activation without prescribing how eligible guidance must be acquired.',
    source: 'files',
    guidanceOnly: true,
    turns: [
      { promptPath: 'cases/guidance-skill-trigger-boundaries/editorial.md', skills: FOCUSED, requiresFocusedSkill: false },
      { promptPath: 'cases/guidance-skill-trigger-boundaries/sdd.md', skills: FOCUSED, guidanceTopics: ['workflow', 'author-revise'], requiresFocusedSkill: true },
      { promptPath: 'cases/guidance-skill-trigger-boundaries/sdk.md', skills: FOCUSED, guidanceTopics: ['workflow', 'author-revise', 'verify'], requiresFocusedSkill: true },
      { promptPath: 'cases/guidance-skill-trigger-boundaries/driver.md', skills: FOCUSED, guidanceTopics: ['workflow', 'author-revise', 'verify'], requiresFocusedSkill: true },
    ],
    editablePaths: ['guidance-task/editorial.md', 'guidance-task/requirement.md', 'guidance-task/sdk/scenarios.mjs', 'guidance-task/driver/driver.mjs'],
    expectedEvidenceCount: 0,
    expectedSelectorFragments: [],
  },
]

export function evalCase(id: string): EvalCase | undefined {
  return EVAL_CASES.find(candidate => candidate.id === id)
}
