import {
  ActiveRunState,
  Atmosphere,
  CallbackInsert,
  Choice,
  Condition,
  EndingDefinition,
  FlagMap,
  FlagMutation,
  Language,
  LocalizedText,
  OutcomePayload,
  PlayerProfile,
  RandomInterlude,
  RiskCheck,
  Scenario,
  STAT_KEYS,
  StatDeltas,
  StatKey,
  Stats,
  StoryNode,
  TraitId,
} from '@/types/story';
import {
  ORIGIN_OPTIONS,
  STARTING_STAGES,
  TRAIT_OPTIONS,
} from '@/data/characterOptions';
import { deterministicRoll } from './prng';

export const ENDING_PREFIX = 'ending:';
export const RESOLVE_ENDING_TOKEN = 'RESOLVE_ENDING';
export const RETURN_FROM_INTERLUDE_TOKEN = '__RETURN__';

export function clampStat(value: number): number {
  if (Number.isNaN(value)) return 0;
  return Math.max(0, Math.min(100, Math.round(value)));
}

export function clampStats(stats: Stats): Stats {
  return {
    vitality: clampStat(stats.vitality),
    clarity: clampStat(stats.clarity),
    bond: clampStat(stats.bond),
    fortune: clampStat(stats.fortune),
  };
}

export function pickText(text: LocalizedText | undefined, lang: Language): string {
  if (!text) return '';
  return text[lang] || text.id || text.en || '';
}

export function applyProfileStartingBonuses(
  baseStats: Stats,
  profile: PlayerProfile
): Stats {
  const next: Stats = { ...baseStats };

  const applyDelta = (deltas?: StatDeltas) => {
    if (!deltas) return;
    for (const key of STAT_KEYS) {
      const val = deltas[key];
      if (val !== undefined) {
        next[key] += val;
      }
    }
  };

  const stage = STARTING_STAGES.find((s) => s.id === profile.startingStage);
  applyDelta(stage?.statAdjust);

  const origin = ORIGIN_OPTIONS.find((o) => o.id === profile.originId);
  applyDelta(origin?.statBonuses);

  for (const traitId of profile.traits) {
    const trait = TRAIT_OPTIONS.find((t) => t.id === traitId);
    applyDelta(trait?.statBonuses);
  }

  return clampStats(next);
}

export function applyNpcAffinityDeltas(
  current: Record<string, number>,
  deltas?: Record<string, number>
): { nextAffinities: Record<string, number>; actualDeltas: Record<string, number> } {
  const nextAffinities: Record<string, number> = { ...current };
  const actualDeltas: Record<string, number> = {};
  if (!deltas) return { nextAffinities, actualDeltas };

  for (const [npcId, delta] of Object.entries(deltas)) {
    if (!delta) continue;
    const prev = nextAffinities[npcId] ?? 50;
    const clamped = clampStat(prev + delta);
    const diff = clamped - prev;
    nextAffinities[npcId] = clamped;
    if (diff !== 0) {
      actualDeltas[npcId] = diff;
    }
  }

  return { nextAffinities, actualDeltas };
}

export function evaluateCondition(
  condition: Condition | undefined,
  stats: Stats,
  flags: FlagMap,
  keepsakeIds: string[],
  profile?: PlayerProfile,
  npcAffinities?: Record<string, number>
): boolean {
  if (!condition) return true;

  if (condition.minStat) {
    for (const key of STAT_KEYS) {
      const min = condition.minStat[key];
      if (min !== undefined && stats[key] < min) return false;
    }
  }

  if (condition.maxStat) {
    for (const key of STAT_KEYS) {
      const max = condition.maxStat[key];
      if (max !== undefined && stats[key] > max) return false;
    }
  }

  if (condition.requiredFlags) {
    for (const [key, expected] of Object.entries(condition.requiredFlags)) {
      if (flags[key] !== expected) return false;
    }
  }

  if (condition.forbiddenFlags) {
    for (const key of condition.forbiddenFlags) {
      const val = flags[key];
      if (val === true || (typeof val === 'number' && val > 0)) return false;
    }
  }

  if (condition.requiredKeepsakes) {
    for (const id of condition.requiredKeepsakes) {
      if (!keepsakeIds.includes(id)) return false;
    }
  }

  if (condition.minFlagNumber) {
    const current = flags[condition.minFlagNumber.key];
    const numeric = typeof current === 'number' ? current : 0;
    if (numeric < condition.minFlagNumber.gte) return false;
  }

  if (condition.requiredOrigin) {
    if (!profile || profile.originId !== condition.requiredOrigin) return false;
  }

  if (condition.requiredTrait) {
    if (!profile || !profile.traits.includes(condition.requiredTrait)) return false;
  }

  if (condition.minNpcAffinity) {
    const score = npcAffinities?.[condition.minNpcAffinity.npcId] ?? 50;
    if (score < condition.minNpcAffinity.gte) return false;
  }

  return true;
}

export function applyStatDeltas(
  current: Stats,
  deltas?: StatDeltas
): { nextStats: Stats; actualDeltas: StatDeltas } {
  const nextStats: Stats = { ...current };
  const actualDeltas: StatDeltas = {};

  if (!deltas) return { nextStats, actualDeltas };

  for (const key of STAT_KEYS) {
    const delta = deltas[key];
    if (delta === undefined || delta === 0) continue;
    const clamped = clampStat(current[key] + delta);
    const diff = clamped - current[key];
    nextStats[key] = clamped;
    if (diff !== 0) {
      actualDeltas[key] = diff;
    }
  }

  return { nextStats, actualDeltas };
}

export function applyFlagMutations(
  current: FlagMap,
  mutations?: FlagMutation[]
): FlagMap {
  if (!mutations || mutations.length === 0) return current;
  const next: FlagMap = { ...current };
  for (const m of mutations) {
    if (m.increment !== undefined) {
      const prev = typeof next[m.key] === 'number' ? (next[m.key] as number) : 0;
      next[m.key] = prev + m.increment;
    } else if (m.value !== undefined) {
      next[m.key] = m.value;
    }
  }
  return next;
}

export function computeRiskChance(
  riskCheck: RiskCheck,
  stats: Stats,
  keepsakeIds: string[],
  traits: TraitId[] = []
): { chance: number; hasKeepsakeBonus: boolean; hasTraitBonus: boolean } {
  const weight = riskCheck.statWeight ?? 0.005;
  const statOffset = (stats[riskCheck.stat] - 50) * weight;
  const hasKeepsakeBonus = Boolean(
    riskCheck.bonusKeepsakeId && keepsakeIds.includes(riskCheck.bonusKeepsakeId)
  );
  const keepsakeBonus = hasKeepsakeBonus
    ? (riskCheck.bonusKeepsakeAmount ?? 0.16)
    : 0;

  let traitBonus = 0;
  let hasTraitBonus = false;
  if (riskCheck.bonusTraitId && traits.includes(riskCheck.bonusTraitId)) {
    traitBonus += riskCheck.bonusTraitAmount ?? 0.1;
    hasTraitBonus = true;
  }
  if (traits.includes('risk_taker')) {
    traitBonus += 0.06;
    hasTraitBonus = true;
  }
  if (
    traits.includes('silver_tongued') &&
    (riskCheck.stat === 'bond' || riskCheck.stat === 'fortune')
  ) {
    traitBonus += 0.05;
    hasTraitBonus = true;
  }
  if (traits.includes('observant') && riskCheck.stat === 'clarity') {
    traitBonus += 0.05;
    hasTraitBonus = true;
  }

  const raw = riskCheck.baseChance + statOffset + keepsakeBonus + traitBonus;
  const chance = Math.max(0.12, Math.min(0.95, Math.round(raw * 100) / 100));
  return { chance, hasKeepsakeBonus, hasTraitBonus };
}

export function resolveChoiceOutcome(
  choice: Choice,
  run: ActiveRunState
): {
  outcome: OutcomePayload;
  wasRiskCheck: boolean;
  riskSucceeded?: boolean;
  riskChance?: number;
} {
  if (choice.riskCheck) {
    const { chance } = computeRiskChance(
      choice.riskCheck,
      run.stats,
      run.keepsakeIds,
      run.profile?.traits ?? []
    );
    const roll = deterministicRoll(
      run.seed,
      `risk:${run.currentNodeId}:${choice.id}:${run.turn}`
    );
    const riskSucceeded = roll <= chance;
    return {
      outcome: riskSucceeded
        ? choice.riskCheck.onSuccess
        : choice.riskCheck.onFailure,
      wasRiskCheck: true,
      riskSucceeded,
      riskChance: chance,
    };
  }

  if (!choice.outcome) {
    throw new Error(`Choice "${choice.id}" has neither outcome nor riskCheck.`);
  }

  return {
    outcome: choice.outcome,
    wasRiskCheck: false,
  };
}

export function getVisibleChoices(
  node: StoryNode,
  stats: Stats,
  flags: FlagMap,
  keepsakeIds: string[],
  profile?: PlayerProfile,
  npcAffinities?: Record<string, number>
): Choice[] {
  const available = node.choices.filter((c) =>
    evaluateCondition(
      c.condition,
      stats,
      flags,
      keepsakeIds,
      profile,
      npcAffinities
    )
  );
  // Safety guarantee: never soft-lock if all conditional choices fail
  return available.length > 0 ? available : node.choices.slice(0, 1);
}

export function getTriggeredCallbacks(
  node: StoryNode,
  stats: Stats,
  flags: FlagMap,
  keepsakeIds: string[],
  profile?: PlayerProfile,
  npcAffinities?: Record<string, number>
): CallbackInsert[] {
  if (!node.callbacks || node.callbacks.length === 0) return [];
  return node.callbacks.filter((cb) =>
    evaluateCondition(
      cb.condition,
      stats,
      flags,
      keepsakeIds,
      profile,
      npcAffinities
    )
  );
}

export function getNodeFromScenario(
  scenario: Scenario,
  nodeId: string
): StoryNode | undefined {
  if (scenario.nodes[nodeId]) return scenario.nodes[nodeId];
  const interlude = scenario.randomEventPool?.find((e) => e.node.id === nodeId);
  return interlude?.node;
}

export function pickInterludeIfEligible(
  scenario: Scenario,
  run: ActiveRunState,
  targetNodeId: string
): RandomInterlude | null {
  if (
    !scenario.randomEventPool ||
    scenario.randomEventPool.length === 0 ||
    run.pendingReturnNodeId !== null
  ) {
    return null;
  }

  if (
    targetNodeId.startsWith(ENDING_PREFIX) ||
    targetNodeId === RESOLVE_ENDING_TOKEN ||
    targetNodeId === RETURN_FROM_INTERLUDE_TOKEN
  ) {
    return null;
  }

  // Trigger up to 4 slice-of-life encounters across a full 5-chapter journey
  if (run.triggeredInterludeIds.length >= 4) return null;
  const nextTurn = run.turn + 1;
  const pacingTurns = [4, 9, 15, 22];
  if (!pacingTurns.includes(nextTurn)) return null;

  const targetNode = scenario.nodes[targetNodeId];
  const eligible = scenario.randomEventPool.filter((item) => {
    if (run.triggeredInterludeIds.includes(item.id)) return false;
    if (nextTurn < item.minTurn || nextTurn > item.maxTurn) return false;
    if (
      item.triggerAct !== undefined &&
      targetNode &&
      targetNode.act !== item.triggerAct
    ) {
      return false;
    }
    return evaluateCondition(
      item.condition,
      run.stats,
      run.flags,
      run.keepsakeIds,
      run.profile,
      run.npcAffinities
    );
  });

  // Fallback to act-matched pool if turn window was tight
  const pool =
    eligible.length > 0
      ? eligible
      : scenario.randomEventPool.filter(
          (item) =>
            !run.triggeredInterludeIds.includes(item.id) &&
            (!targetNode || item.triggerAct === targetNode.act)
        );

  if (pool.length === 0) return null;
  const roll = deterministicRoll(run.seed, `interlude:${nextTurn}:${targetNodeId}`);
  const index = Math.floor(roll * pool.length);
  return pool[index] ?? null;
}

export function resolveEnding(
  scenario: Scenario,
  targetToken: string,
  stats: Stats,
  flags: FlagMap,
  keepsakeIds: string[],
  profile?: PlayerProfile,
  npcAffinities?: Record<string, number>
): EndingDefinition {
  if (targetToken.startsWith(ENDING_PREFIX)) {
    const explicitId = targetToken.slice(ENDING_PREFIX.length);
    const found = scenario.endings[explicitId];
    if (found) return found;
  }

  const ordered = Object.values(scenario.endings).sort(
    (a, b) => a.priority - b.priority
  );

  for (const ending of ordered) {
    if (
      ending.condition &&
      evaluateCondition(
        ending.condition,
        stats,
        flags,
        keepsakeIds,
        profile,
        npcAffinities
      )
    ) {
      return ending;
    }
  }

  const fallback =
    ordered.find((e) => !e.condition) ?? ordered[ordered.length - 1];
  if (!fallback) {
    throw new Error(`Scenario "${scenario.id}" defines no endings.`);
  }
  return fallback;
}

export interface NearMissEnding {
  ending: EndingDefinition;
  closenessScore: number; // 0..100
  missingReasons: LocalizedText[];
}

export function computePathsUntaken(
  scenario: Scenario,
  achievedEndingId: string,
  stats: Stats,
  flags: FlagMap,
  keepsakeIds: string[]
): NearMissEnding[] {
  const candidates = Object.values(scenario.endings).filter(
    (e) => e.id !== achievedEndingId
  );

  const scored: NearMissEnding[] = candidates.map((ending) => {
    const cond = ending.condition;
    if (!cond) {
      return {
        ending,
        closenessScore: 38,
        missingReasons: [ending.unlockHint],
      };
    }

    let checks = 0;
    let passed = 0;
    const missingReasons: LocalizedText[] = [];

    if (cond.minStat) {
      for (const key of STAT_KEYS) {
        const min = cond.minStat[key];
        if (min !== undefined) {
          checks += 1;
          if (stats[key] >= min) {
            passed += 1;
          } else {
            const gap = min - stats[key];
            passed += Math.max(0, 1 - gap / 40) * 0.65;
            missingReasons.push({
              id: `Butuh +${gap} ${statLabelId(key)} lagi`,
              en: `Needed +${gap} more ${statLabelEn(key)}`,
            });
          }
        }
      }
    }

    if (cond.maxStat) {
      for (const key of STAT_KEYS) {
        const max = cond.maxStat[key];
        if (max !== undefined) {
          checks += 1;
          if (stats[key] <= max) {
            passed += 1;
          } else {
            const gap = stats[key] - max;
            passed += Math.max(0, 1 - gap / 40) * 0.5;
            missingReasons.push({
              id: `${statLabelId(key)} terlalu tinggi (${gap} poin di atas ambang)`,
              en: `${statLabelEn(key)} was ${gap} points above threshold`,
            });
          }
        }
      }
    }

    if (cond.requiredFlags) {
      for (const [key, expected] of Object.entries(cond.requiredFlags)) {
        checks += 1;
        if (flags[key] === expected) {
          passed += 1;
        } else {
          missingReasons.push(ending.unlockHint);
        }
      }
    }

    if (cond.requiredKeepsakes) {
      for (const id of cond.requiredKeepsakes) {
        checks += 1;
        if (keepsakeIds.includes(id)) {
          passed += 1;
        } else {
          const ks = scenario.keepsakes?.[id];
          missingReasons.push({
            id: ks
              ? `Belum memiliki kenangan "${ks.name.id}"`
              : ending.unlockHint.id,
            en: ks
              ? `Missing keepsake "${ks.name.en}"`
              : ending.unlockHint.en,
          });
        }
      }
    }

    if (cond.minFlagNumber) {
      checks += 1;
      const cur =
        typeof flags[cond.minFlagNumber.key] === 'number'
          ? (flags[cond.minFlagNumber.key] as number)
          : 0;
      if (cur >= cond.minFlagNumber.gte) {
        passed += 1;
      } else {
        missingReasons.push(ending.unlockHint);
      }
    }

    const closenessScore =
      checks > 0 ? Math.min(96, Math.round((passed / checks) * 100)) : 45;

    const uniqueReasons = missingReasons.filter(
      (r, idx, arr) => arr.findIndex((x) => x.id === r.id) === idx
    );

    return {
      ending,
      closenessScore,
      missingReasons:
        uniqueReasons.length > 0 ? uniqueReasons.slice(0, 2) : [ending.unlockHint],
    };
  });

  return scored.sort((a, b) => b.closenessScore - a.closenessScore).slice(0, 3);
}

export function deriveDynamicAtmosphere(
  nodeAtmosphere: Atmosphere,
  stats: Stats,
  hasActiveTimer: boolean
): Atmosphere {
  if (hasActiveTimer) return 'crimson';
  if (stats.vitality <= 22 || stats.fortune <= 15) return 'crimson';
  if (nodeAtmosphere !== 'obsidian') return nodeAtmosphere;
  if (stats.bond >= 72) return 'amber';
  if (stats.clarity >= 72) return 'indigo';
  if (stats.vitality >= 72) return 'sage';
  return 'obsidian';
}

export function statLabelId(key: StatKey): string {
  switch (key) {
    case 'vitality':
      return 'Ketahanan';
    case 'clarity':
      return 'Kejernihan';
    case 'bond':
      return 'Kedekatan';
    case 'fortune':
      return 'Kemandirian';
  }
}

export function statLabelEn(key: StatKey): string {
  switch (key) {
    case 'vitality':
      return 'Vitality';
    case 'clarity':
      return 'Clarity';
    case 'bond':
      return 'Bonds';
    case 'fortune':
      return 'Fortune';
  }
}

export function computeSimulatedChoiceDistribution(
  node: StoryNode,
  chosenId: string,
  liveCounts?: Record<string, number>
): { percentages: Record<string, number>; totalVotes: number } {
  const baseTotal = 1840;
  const counts: Record<string, number> = {};

  const rawWeights = node.choices.map((c, idx) => ({
    id: c.id,
    weight: c.baseCommunityShare ?? Math.max(0.15, 0.5 - idx * 0.12),
  }));
  const weightSum = rawWeights.reduce((acc, item) => acc + item.weight, 0) || 1;

  let liveSum = 0;
  if (liveCounts) {
    for (const c of node.choices) {
      liveSum += liveCounts[c.id] ?? 0;
    }
  }

  if (liveSum >= 15 && liveCounts) {
    for (const c of node.choices) {
      counts[c.id] = (liveCounts[c.id] ?? 0) + (c.id === chosenId ? 1 : 0);
    }
  } else {
    for (const item of rawWeights) {
      const seededBase = Math.round((item.weight / weightSum) * baseTotal);
      const liveExtra = liveCounts?.[item.id] ?? 0;
      counts[item.id] = seededBase + liveExtra + (item.id === chosenId ? 1 : 0);
    }
  }

  const totalVotes = Object.values(counts).reduce((a, b) => a + b, 0) || 1;
  const percentages: Record<string, number> = {};
  let runningPct = 0;

  node.choices.forEach((c, idx) => {
    if (idx === node.choices.length - 1) {
      percentages[c.id] = Math.max(0, 100 - runningPct);
    } else {
      const pct = Math.round((counts[c.id] / totalVotes) * 100);
      percentages[c.id] = pct;
      runningPct += pct;
    }
  });

  if (chosenId === '__TIMEOUT__') {
    percentages['__TIMEOUT__'] = 9;
  }

  return { percentages, totalVotes };
}
