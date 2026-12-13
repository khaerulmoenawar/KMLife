import {
  OutcomePayload,
  Scenario,
  STAT_KEYS,
  ValidationIssue,
  ValidationReport,
} from '@/types/story';
import { NPC_CAST } from '@/data/npcs';
import {
  ENDING_PREFIX,
  RESOLVE_ENDING_TOKEN,
  RETURN_FROM_INTERLUDE_TOKEN,
} from './narrativeEngine';

function collectOutcomeTargets(outcome: OutcomePayload): string[] {
  return [outcome.nextNodeId];
}

function collectNodeTargets(scenario: Scenario, nodeId: string): string[] {
  const node = scenario.nodes[nodeId];
  if (!node) return [];
  const targets: string[] = [];

  for (const choice of node.choices) {
    if (choice.outcome) {
      targets.push(...collectOutcomeTargets(choice.outcome));
    }
    if (choice.riskCheck) {
      targets.push(...collectOutcomeTargets(choice.riskCheck.onSuccess));
      targets.push(...collectOutcomeTargets(choice.riskCheck.onFailure));
    }
  }

  if (node.timeoutOutcome) {
    targets.push(...collectOutcomeTargets(node.timeoutOutcome));
  }

  return targets;
}

/**
 * Compile-time & Studio-time structural integrity checker.
 * Verifies:
 * 1. Start node exists
 * 2. Zero broken nextNodeId / ending references
 * 3. Zero unreachable nodes or unreachable endings
 * 4. Every timed node defines a timeoutOutcome
 * 5. Every choice defines an outcome or riskCheck
 * 6. Balanced stat deltas (warns on extreme single-choice swings)
 * 7. All referenced keepsakes, NPC speaker IDs, interludes, and side missions are valid
 */
export function validateStoryGraph(scenario: Scenario): ValidationReport {
  const issues: ValidationIssue[] = [];
  const nodeIds = Object.keys(scenario.nodes);
  const endingIds = Object.keys(scenario.endings);
  const interludeCount = scenario.randomEventPool?.length ?? 0;
  const questCount = scenario.sideMissions?.length ?? 0;

  if (nodeIds.length === 0) {
    issues.push({
      severity: 'error',
      code: 'EMPTY_GRAPH',
      message: `Scenario "${scenario.id}" contains no story nodes.`,
    });
  }

  if (endingIds.length === 0) {
    issues.push({
      severity: 'error',
      code: 'NO_ENDINGS',
      message: `Scenario "${scenario.id}" contains no endings.`,
    });
  }

  if (!scenario.nodes[scenario.startNodeId]) {
    issues.push({
      severity: 'error',
      code: 'MISSING_START_NODE',
      nodeId: scenario.startNodeId,
      message: `Start node "${scenario.startNodeId}" does not exist in "${scenario.id}".`,
    });
  }

  // BFS reachability from startNodeId
  const visitedNodes = new Set<string>();
  const reachableEndings = new Set<string>();
  let reachesDynamicResolver = false;
  const queue: string[] = [];

  if (scenario.nodes[scenario.startNodeId]) {
    visitedNodes.add(scenario.startNodeId);
    queue.push(scenario.startNodeId);
  }

  while (queue.length > 0) {
    const currentId = queue.shift()!;
    const targets = collectNodeTargets(scenario, currentId);

    for (const target of targets) {
      if (target === RESOLVE_ENDING_TOKEN) {
        reachesDynamicResolver = true;
        continue;
      }
      if (target.startsWith(ENDING_PREFIX)) {
        const endingId = target.slice(ENDING_PREFIX.length);
        if (!scenario.endings[endingId]) {
          issues.push({
            severity: 'error',
            code: 'BROKEN_ENDING_LINK',
            nodeId: currentId,
            message: `Node "${currentId}" points to missing ending "${endingId}".`,
          });
        } else {
          reachableEndings.add(endingId);
        }
        continue;
      }
      if (target === RETURN_FROM_INTERLUDE_TOKEN) {
        issues.push({
          severity: 'error',
          code: 'INVALID_RETURN_TOKEN',
          nodeId: currentId,
          message: `Standard node "${currentId}" cannot use ${RETURN_FROM_INTERLUDE_TOKEN}.`,
        });
        continue;
      }
      if (!scenario.nodes[target]) {
        issues.push({
          severity: 'error',
          code: 'BROKEN_NODE_LINK',
          nodeId: currentId,
          message: `Node "${currentId}" points to missing nextNodeId "${target}".`,
        });
        continue;
      }
      if (!visitedNodes.has(target)) {
        visitedNodes.add(target);
        queue.push(target);
      }
    }
  }

  if (reachesDynamicResolver) {
    for (const id of endingIds) {
      reachableEndings.add(id);
    }
  }

  const validateOutcome = (
    nodeId: string,
    label: string,
    outcome: OutcomePayload,
    isInterlude = false
  ) => {
    if (isInterlude && outcome.nextNodeId !== RETURN_FROM_INTERLUDE_TOKEN) {
      issues.push({
        severity: 'error',
        code: 'INTERLUDE_MUST_RETURN',
        nodeId,
        message: `Interlude "${nodeId}" (${label}) must use nextNodeId "${RETURN_FROM_INTERLUDE_TOKEN}".`,
      });
    }
    if (
      outcome.grantKeepsakeId &&
      scenario.keepsakes &&
      !scenario.keepsakes[outcome.grantKeepsakeId]
    ) {
      issues.push({
        severity: 'error',
        code: 'MISSING_KEEPSAKE',
        nodeId,
        message: `Node "${nodeId}" grants unknown keepsake "${outcome.grantKeepsakeId}".`,
      });
    }
    if (outcome.npcReaction && !NPC_CAST[outcome.npcReaction.npcId]) {
      issues.push({
        severity: 'error',
        code: 'UNKNOWN_NPC_REACTION',
        nodeId,
        message: `Node "${nodeId}" (${label}) references unknown NPC "${outcome.npcReaction.npcId}".`,
      });
    }
    if (outcome.statDeltas) {
      let totalSwing = 0;
      for (const key of STAT_KEYS) {
        const val = outcome.statDeltas[key];
        if (val !== undefined) {
          totalSwing += Math.abs(val);
          if (Math.abs(val) > 35) {
            issues.push({
              severity: 'warning',
              code: 'EXTREME_STAT_DELTA',
              nodeId,
              message: `Node "${nodeId}" (${label}) has large ${key} delta (${val}).`,
            });
          }
        }
      }
      if (totalSwing > 65) {
        issues.push({
          severity: 'warning',
          code: 'UNBALANCED_CURVE',
          nodeId,
          message: `Node "${nodeId}" (${label}) has total stat swing of ${totalSwing}.`,
        });
      }
    }
  };

  for (const node of Object.values(scenario.nodes)) {
    if (node.speaker && !NPC_CAST[node.speaker.npcId]) {
      issues.push({
        severity: 'error',
        code: 'UNKNOWN_SPEAKER_NPC',
        nodeId: node.id,
        message: `Node "${node.id}" references unknown speaker NPC "${node.speaker.npcId}".`,
      });
    }

    if (!node.choices || node.choices.length === 0) {
      issues.push({
        severity: 'error',
        code: 'DEAD_END_NODE',
        nodeId: node.id,
        message: `Node "${node.id}" has zero choices.`,
      });
    }

    if (node.timerSeconds && !node.timeoutOutcome) {
      issues.push({
        severity: 'error',
        code: 'MISSING_TIMEOUT_OUTCOME',
        nodeId: node.id,
        message: `Timed node "${node.id}" is missing timeoutOutcome.`,
      });
    }

    if (node.timeoutOutcome) {
      validateOutcome(node.id, 'timeout', node.timeoutOutcome);
    }

    const seenChoiceIds = new Set<string>();
    for (const choice of node.choices) {
      if (seenChoiceIds.has(choice.id)) {
        issues.push({
          severity: 'error',
          code: 'DUPLICATE_CHOICE_ID',
          nodeId: node.id,
          message: `Node "${node.id}" has duplicate choice id "${choice.id}".`,
        });
      }
      seenChoiceIds.add(choice.id);

      if (!choice.outcome && !choice.riskCheck) {
        issues.push({
          severity: 'error',
          code: 'EMPTY_CHOICE_RESOLUTION',
          nodeId: node.id,
          message: `Choice "${choice.id}" on node "${node.id}" has neither outcome nor riskCheck.`,
        });
      }
      if (choice.outcome) {
        validateOutcome(node.id, choice.id, choice.outcome);
      }
      if (choice.riskCheck) {
        validateOutcome(node.id, `${choice.id}:success`, choice.riskCheck.onSuccess);
        validateOutcome(node.id, `${choice.id}:failure`, choice.riskCheck.onFailure);
        if (
          choice.riskCheck.bonusKeepsakeId &&
          scenario.keepsakes &&
          !scenario.keepsakes[choice.riskCheck.bonusKeepsakeId]
        ) {
          issues.push({
            severity: 'error',
            code: 'MISSING_BONUS_KEEPSAKE',
            nodeId: node.id,
            message: `RiskCheck on "${node.id}:${choice.id}" references unknown keepsake "${choice.riskCheck.bonusKeepsakeId}".`,
          });
        }
      }
    }
  }

  // Validate random interludes
  const seenInterludeIds = new Set<string>();
  for (const interlude of scenario.randomEventPool ?? []) {
    if (seenInterludeIds.has(interlude.id)) {
      issues.push({
        severity: 'error',
        code: 'DUPLICATE_INTERLUDE_ID',
        nodeId: interlude.id,
        message: `Duplicate interlude id "${interlude.id}".`,
      });
    }
    seenInterludeIds.add(interlude.id);

    if (interlude.node.speaker && !NPC_CAST[interlude.node.speaker.npcId]) {
      issues.push({
        severity: 'error',
        code: 'UNKNOWN_INTERLUDE_NPC',
        nodeId: interlude.id,
        message: `Interlude "${interlude.id}" references unknown NPC "${interlude.node.speaker.npcId}".`,
      });
    }

    for (const choice of interlude.node.choices) {
      if (choice.outcome) {
        validateOutcome(interlude.node.id, choice.id, choice.outcome, true);
      }
      if (choice.riskCheck) {
        validateOutcome(
          interlude.node.id,
          `${choice.id}:success`,
          choice.riskCheck.onSuccess,
          true
        );
        validateOutcome(
          interlude.node.id,
          `${choice.id}:failure`,
          choice.riskCheck.onFailure,
          true
        );
      }
    }
  }

  // Validate multi-step side missions
  const seenQuestIds = new Set<string>();
  for (const mission of scenario.sideMissions ?? []) {
    if (seenQuestIds.has(mission.id)) {
      issues.push({
        severity: 'error',
        code: 'DUPLICATE_QUEST_ID',
        message: `Duplicate side mission id "${mission.id}".`,
      });
    }
    seenQuestIds.add(mission.id);

    if (!NPC_CAST[mission.giverNpcId]) {
      issues.push({
        severity: 'error',
        code: 'UNKNOWN_QUEST_GIVER',
        message: `Side mission "${mission.id}" references unknown giver NPC "${mission.giverNpcId}".`,
      });
    }
    if (
      mission.rewardKeepsakeId &&
      scenario.keepsakes &&
      !scenario.keepsakes[mission.rewardKeepsakeId]
    ) {
      issues.push({
        severity: 'error',
        code: 'MISSING_QUEST_KEEPSAKE',
        message: `Side mission "${mission.id}" rewards unknown keepsake "${mission.rewardKeepsakeId}".`,
      });
    }
    if (!mission.steps || mission.steps.length < 2) {
      issues.push({
        severity: 'error',
        code: 'QUEST_TOO_SHORT',
        message: `Side mission "${mission.id}" must have at least 2 steps.`,
      });
    }
    for (const step of mission.steps ?? []) {
      if (!step.choices || step.choices.length === 0) {
        issues.push({
          severity: 'error',
          code: 'QUEST_STEP_NO_CHOICES',
          message: `Step "${step.id}" in side mission "${mission.id}" has zero choices.`,
        });
      }
    }
  }

  const unreachableNodeIds = nodeIds.filter((id) => !visitedNodes.has(id));
  for (const id of unreachableNodeIds) {
    issues.push({
      severity: 'error',
      code: 'UNREACHABLE_NODE',
      nodeId: id,
      message: `Node "${id}" is unreachable from start node "${scenario.startNodeId}".`,
    });
  }

  const unreachableEndingIds = endingIds.filter(
    (id) => !reachableEndings.has(id)
  );
  for (const id of unreachableEndingIds) {
    issues.push({
      severity: 'error',
      code: 'UNREACHABLE_ENDING',
      message: `Ending "${id}" is unreachable in scenario "${scenario.id}".`,
    });
  }

  const hasErrors = issues.some((i) => i.severity === 'error');

  return {
    scenarioId: scenario.id,
    valid: !hasErrors,
    nodeCount: nodeIds.length,
    interludeCount,
    questCount,
    endingCount: endingIds.length,
    reachableNodeCount: visitedNodes.size,
    reachableEndingIds: Array.from(reachableEndings),
    unreachableNodeIds,
    unreachableEndingIds,
    issues,
  };
}
