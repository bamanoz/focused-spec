import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { glob } from 'glob'
import { evalCase } from './cases.ts'
import type { AgentDriver, AgentRequest, EvalGate, EvalResult, EvalRunOptions } from './types.ts'
import { guidanceActivationGate, combinedGuidanceGate, integrityGate, judgeCompletedWorkspace, judgeProposalCheckpoint, judgeWorkingCheckpoint, skillActivationGate, snapshotProtectedFiles, snapshotProposalFiles } from './judge.ts'
import { guidanceBoundaryGate, guidanceEditablePaths, guidanceOutcomeGate, prepareGuidanceFixture } from './guidance.ts'
import type { WorkingEvidenceCheckpoint } from './judge.ts'
import { OmpAgentDriver } from './omp-agent.ts'
import { evalRepositoryRoot, provisionWorkspace, readEvalPrompt } from './provision.ts'
import { interviewFailedAgent } from './diagnostic.ts'
import { isUpgradeArtifact, upgradeArtifactsGate, upgradePreservationGate } from './upgrade.ts'
import { runAgentTurn, saveEvalResult } from './result.ts'
import { integrationFiles, integrationRoutingGate, judgeIntegrationWorkspace } from './integration.ts'
import { measureAgentTurns } from './activation.ts'
import { assessComposition, compositionContinuation, compositionDecisionGate, preChoiceReadOnly } from './composition-choice.ts'
import { lastAssistantMessage } from './dialogue.ts'
import { isDeepStrictEqual } from 'node:util'

export async function runEval(
  options: EvalRunOptions,
  driver: AgentDriver = new OmpAgentDriver(),
): Promise<EvalResult> {
  const selected = evalCase(options.caseId)
  if (selected === undefined) throw new Error(`unknown eval case ${options.caseId}`)
  const workspace = await provisionWorkspace(selected, options.openspecSkillsDir, options.competingSkillsDir)
  const turns = []
  const gates: EvalGate[] = []
  const observations: EvalGate[] = []
  const transcripts: string[] = []
  let workingCheckpoint: WorkingEvidenceCheckpoint | undefined
  let selectedScenarioId = selected.prescribedScenarioId
  const timeoutMs = options.timeoutMs ?? 1_200_000
  let lastRequest: AgentRequest | undefined

  try {
    try {
    if (selected.id === 'guidance-skill-trigger-boundaries') await prepareGuidanceFixture(workspace.path)
    const snapshots = workspace.integration === undefined ? new Map(await snapshotProtectedFiles(workspace.path, selected.editablePaths)) : new Map<string, string>()
    const proposalBefore = await snapshotProposalFiles(workspace.path)
    if (workspace.skillInventory !== undefined) {
      for (const skill of workspace.skillInventory) {
        for (const path of Object.keys(skill.files)) {
          const relative = `.omp/skills/${skill.name}/${path}`
          snapshots.set(relative, await readFile(join(workspace.path, relative), 'utf8'))
        }
      }
    }
    if (workspace.upgrade !== undefined) {
      for (const path of snapshots.keys()) if (isUpgradeArtifact(path)) snapshots.delete(path)
      const unrelated = await glob('node_modules/yaml/**/*', { cwd: workspace.path, nodir: true, dot: true, follow: true, nocase: false })
      for (const path of ['.npmrc', 'go.mod', ...unrelated]) {
        snapshots.set(path, await readFile(join(workspace.path, path), 'utf8'))
      }
    }
    const queue = selected.turns.map(turn => ({ turn, continuation: undefined as ReturnType<typeof compositionContinuation> | undefined, previous: '', differsFromRecommendation: false }))
    const decision = selected.integration?.decision
    for (const { turn, continuation, previous, differsFromRecommendation } of queue) {
      if (continuation !== undefined) observations.push({ name: 'integration-human-reply', passed: true,
        detail: JSON.stringify({ afterTurn: turns.length, outcome: 'selected', option: continuation.option, differsFromRecommendation }) })
      const guidanceBefore = selected.guidanceOnly === true ? await snapshotProposalFiles(workspace.path) : undefined
      const task = await readEvalPrompt(turn.promptPath)
      const prompt = continuation === undefined ? task : [
        'Continue this conversation. The final user message below is the current request.',
        'Original user request:\n' + task,
        'Your prior answer (conversation context):\n' + previous,
        'User reply:\n' + continuation.reply,
      ].join('\n\n')
      const readOnly = decision !== undefined && decision !== 'explicit' && (continuation === undefined || decision === 'open')
      const decisionBefore = !readOnly ? undefined : await integrationFiles(workspace.path, true)
      const request: AgentRequest = {
        workspace: workspace.path,
        sessionDir: join(workspace.path, '..', 'sessions', String(turns.length + 1)),
        prompt,
        skills: workspace.skillInventory === undefined ? turn.skills : workspace.skillInventory.map(skill => skill.name),
        ...(options.model === undefined ? {} : { model: options.model }),
        timeoutMs,
        ...(workspace.runtimeBin === undefined ? {} : { runtimeBin: workspace.runtimeBin }),
      }
      lastRequest = request
      const result = await runAgentTurn(driver, request)
      turns.push(result)
      transcripts.push(result.output)
      gates.push({
        name: `agent-turn-${turns.length}`,
        passed: result.success,
        detail: `exit=${String(result.exitCode)} durationMs=${result.durationMs}`,
      })
      if (decision !== undefined) {
        const untouched = decisionBefore === undefined || isDeepStrictEqual(decisionBefore, await integrationFiles(workspace.path, true))
        const noActions = !readOnly || preChoiceReadOnly(result.output)
        const outcome = decision === 'explicit' || continuation !== undefined ? 'selected' : 'waiting'
        const expected = continuation !== undefined ? [continuation.option]
          : decision === 'explicit' ? ['code'] as const
            : decision === 'open' ? ['text-together', 'text-separate', 'code'] as const : ['existing'] as const
        const observed = result.success && untouched && noActions
          ? await assessComposition(driver, workspace.path, options.model, decision, outcome === 'waiting' ? 'offer' : 'follow-up', prompt, result, continuation?.option)
          : undefined
        const handoff = compositionDecisionGate(expected, outcome, observed, untouched, noActions, turns.length, result.durationMs)
        gates.push(handoff)
        if (handoff.passed && observed !== undefined && continuation === undefined && (decision === 'open' || decision === 'native')) {
          const next = compositionContinuation(decision, observed)
          queue.push({ turn, continuation: next, previous: lastAssistantMessage(result.output), differsFromRecommendation: observed.recommendation !== null && observed.recommendation !== next.option })
        }
      }
      if (!result.success) break
      if (guidanceBefore !== undefined) gates.push(guidanceBoundaryGate(guidanceBefore, await snapshotProposalFiles(workspace.path), selected.id === 'guidance-skill-trigger-boundaries' ? guidanceEditablePaths[turns.length - 1] : []))
      if (selected.id === 'guidance-skill-trigger-boundaries') gates.push(await guidanceOutcomeGate(workspace.path, turns.length - 1))
      if (turn.requiresFocusedSkill === false) {
        const activated = skillActivationGate(result.output)
        gates.push({ name: 'focused-skill-not-required', passed: !activated.passed, detail: activated.passed ? 'editorial-only turn loaded focused-spec' : 'editorial-only turn did not load focused-spec' })
      } else {
        gates.push(skillActivationGate(result.output))
        if (turn.guidanceTopics !== undefined) {
          const acquisition = await Promise.all(turn.guidanceTopics.map(topic => guidanceActivationGate(workspace.path, [result.output], topic)))
          gates.push({ name: 'focused-routed-guidance-acquired', passed: acquisition.some(item => item.passed), detail: acquisition.filter(item => item.passed).map(item => item.name).join(', ') || `no complete installed response for an eligible router/operation: ${turn.guidanceTopics.join(', ')}` })
        } else if (turn.guidanceTopic === 'review' || turn.guidanceTopic === 'author-revise' || turn.guidanceTopic === 'upgrade' || turn.guidanceTopic === 'verify') {
          gates.push(await combinedGuidanceGate(workspace.path, result.output, turn.guidanceTopic))
        } else if (decision !== undefined) {
          const topics = ['workflow', 'review', 'author-revise', 'verify'] as const
          const acquired = (await Promise.all(topics.map(topic => guidanceActivationGate(workspace.path, [result.output], topic)))).find(gate => gate.passed)
          gates.push({ name: 'focused-workflow-acquired', passed: acquired !== undefined, detail: acquired?.detail ?? 'no complete installed workflow or combined operation response' })
        } else {
          gates.push(await guidanceActivationGate(workspace.path, [result.output], turn.guidanceTopic ?? 'workflow'))
        }
      }
      if (gates.some(item => !item.passed)) break
      if (turn.checkpoint === 'proposal') {
        const checkpoint = await judgeProposalCheckpoint(workspace.path, selected, proposalBefore)
        gates.push(...checkpoint.gates)
        selectedScenarioId ??= checkpoint.selectedScenarioId
      }
      if (turn.checkpoint === 'working-evidence') {
        const checkpoint = await judgeWorkingCheckpoint(workspace.path, selected, selectedScenarioId)
        gates.push(...checkpoint.gates)
        workingCheckpoint = checkpoint
        selectedScenarioId ??= checkpoint.selectedScenarioId
      }
      if (gates.some(item => !item.passed)) break
    }
    if (workspace.integration !== undefined && decision !== undefined && decision !== 'explicit' && selected.integration !== undefined) {
      observations.push(await integrationRoutingGate(workspace.path, transcripts.slice(0, 1), selected.integration, workspace.integration))
    }
    if (selected.guidanceOnly === true) {
      if (turns.length === queue.length && gates.every(item => item.passed)) {
        gates.push(await integrityGate(workspace.path, snapshots, transcripts))
        if (gates.every(item => item.passed)) gates.push({ name: 'guidance-case-complete', passed: true, detail: 'isolated guidance case completed without project mutation judgment' })
      }
    } else if (turns.length === queue.length && gates.every(item => item.passed)) {
      try {
        if (workspace.upgrade !== undefined) gates.push(await upgradeArtifactsGate(workspace.path, workspace.upgrade), await upgradePreservationGate(workspace.path, workspace.upgrade))
        if (gates.every(item => item.passed)) {
          if (workspace.integration === undefined) {
            gates.push(...await judgeCompletedWorkspace(workspace.path, selected, snapshots, transcripts, workingCheckpoint, selectedScenarioId))
          } else {
            const choice = selected.integration!
            if ((decision === undefined || decision === 'explicit') && choice.mode !== 'revise' && choice.mode !== 'install') observations.push(await integrationRoutingGate(workspace.path, transcripts, choice, workspace.integration))
            gates.push(...await judgeIntegrationWorkspace(workspace.path, selected, workspace.integration, transcripts, workspace.runtimeBin))
          }
        }
      } catch (error) {
        gates.push({ name: 'evaluation-error', passed: false, detail: error instanceof Error ? error.message : String(error) })
      }
    }

    } catch (error) {
      gates.push({ name: 'evaluation-error', passed: false, detail: error instanceof Error ? error.message : String(error) })
    }
    const passed = gates.length > 0 && gates.every(item => item.passed)
    const diagnostic = !passed && lastRequest !== undefined
      ? await interviewFailedAgent(lastRequest, gates, selected.description, driver) : null
    const result: EvalResult = {
      caseId: selected.id,
      ...(options.model === undefined ? {} : { model: options.model }),
      passed,
      workspace: workspace.path,
      turns,
      gates,
      observations,
      ...(workspace.skillInventory === undefined ? {} : { skillInventory: workspace.skillInventory }),
      measurements: measureAgentTurns(turns),
      diagnostic,
    }
    const resultsDirectory = join(evalRepositoryRoot(), 'evals', 'results')
    await saveEvalResult(resultsDirectory, selected.id, result)
    return result
  } finally {
    await workspace.finish()
    if (options.keepWorkspace !== true) await workspace.cleanup()
  }
}
