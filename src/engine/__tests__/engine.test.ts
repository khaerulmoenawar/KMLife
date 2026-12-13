import { describe, expect, it } from 'vitest';
import { getBuiltInScenarios, MAIN_SCENARIO, WHATIF_SCENARIOS } from '@/data/scenarios';
import { validateStoryGraph } from '@/engine/validateStoryGraph';
import {
  applyFlagMutations,
  applyNpcAffinityDeltas,
  applyProfileStartingBonuses,
  applyStatDeltas,
  clampStat,
  computePathsUntaken,
  computeRiskChance,
  evaluateCondition,
  resolveEnding,
} from '@/engine/narrativeEngine';
import {
  decodeChallengeFromSearch,
  decodeCustomScenarioFromHash,
  encodeChallengePayload,
  encodeCustomScenarioToHash,
} from '@/engine/urlCodec';
import { buildDailyScenario } from '@/data/dailyDilemmas';
import { DEFAULT_PROFILE } from '@/data/characterOptions';
import { NPC_CAST } from '@/data/npcs';
import { ChallengePayload, PlayerProfile } from '@/types/story';

describe('ItsLife Narrative Engine, Quests & Graph Integrity', () => {
  it('validates every built-in scenario with zero broken links, unreachable nodes, or broken quests', () => {
    const scenarios = getBuiltInScenarios('2026-12-13');
    expect(WHATIF_SCENARIOS.length).toBeGreaterThanOrEqual(6);
    expect(Object.keys(MAIN_SCENARIO.nodes).length).toBeGreaterThanOrEqual(100);
    expect(Object.keys(MAIN_SCENARIO.endings).length).toBeGreaterThanOrEqual(15);
    expect(MAIN_SCENARIO.sideMissions?.length ?? 0).toBeGreaterThanOrEqual(25);
    expect(MAIN_SCENARIO.randomEventPool?.length ?? 0).toBeGreaterThanOrEqual(40);
    expect(Object.keys(NPC_CAST).length).toBeGreaterThanOrEqual(8);

    for (const sc of scenarios) {
      const report = validateStoryGraph(sc);
      expect(report.valid, `${sc.id}: ${JSON.stringify(report.issues)}`).toBe(true);
      expect(report.unreachableNodeIds).toEqual([]);
      expect(report.unreachableEndingIds).toEqual([]);
    }
  });

  it('strictly clamps stats and NPC affinities to 0..100', () => {
    expect(clampStat(-25)).toBe(0);
    expect(clampStat(140)).toBe(100);
    const { nextStats } = applyStatDeltas(
      { vitality: 95, clarity: 5, bond: 50, fortune: 10 },
      { vitality: 20, clarity: -18, bond: 4, fortune: -40 }
    );
    expect(nextStats).toEqual({ vitality: 100, clarity: 0, bond: 54, fortune: 0 });

    const { nextAffinities } = applyNpcAffinityDeltas(
      { nadia: 96, bima: 4 },
      { nadia: 15, bima: -12 }
    );
    expect(nextAffinities).toEqual({ nadia: 100, bima: 0 });
  });

  it('applies character origin, stage, and trait starting bonuses cleanly', () => {
    const profile: PlayerProfile = {
      ...DEFAULT_PROFILE,
      startingStage: '23_firstjob',
      originId: 'scholarship',
      traits: ['observant', 'ambitious'],
    };
    const stats = applyProfileStartingBonuses(MAIN_SCENARIO.initialStats, profile);
    expect(stats.clarity).toBeGreaterThan(MAIN_SCENARIO.initialStats.clarity);
    expect(stats.fortune).toBeGreaterThan(MAIN_SCENARIO.initialStats.fortune);
  });

  it('evaluates flags, keepsakes, origin, trait, and NPC affinity conditions', () => {
    const flags = applyFlagMutations({}, [
      { key: 'nadia_bond', increment: 1 },
      { key: 'nadia_bond', increment: 2 },
      { key: 'joint_horizon', value: true },
    ]);
    expect(flags.nadia_bond).toBe(3);

    const profile: PlayerProfile = {
      ...DEFAULT_PROFILE,
      originId: 'hustler',
      traits: ['silver_tongued', 'observant'],
    };

    expect(
      evaluateCondition(
        {
          requiredFlags: { joint_horizon: true },
          minFlagNumber: { key: 'nadia_bond', gte: 2 },
          requiredKeepsakes: ['seiko_watch'],
          requiredOrigin: 'hustler',
          requiredTrait: 'silver_tongued',
          minNpcAffinity: { npcId: 'nadia', gte: 70 },
        },
        { vitality: 60, clarity: 60, bond: 70, fortune: 55 },
        flags,
        ['seiko_watch'],
        profile,
        { nadia: 75 }
      )
    ).toBe(true);
  });

  it('resolves hidden secret endings when side mission payoffs or keepsakes qualify', () => {
    const rainArchive = resolveEnding(
      MAIN_SCENARIO,
      'RESOLVE_ENDING',
      { vitality: 60, clarity: 72, bond: 68, fortune: 55 },
      {},
      ['seiko_watch', 'cassette_rain']
    );
    expect(rainArchive.id).toBe('end_secret_rain_archivist');

    const civicReformer = resolveEnding(
      MAIN_SCENARIO,
      'RESOLVE_ENDING',
      { vitality: 58, clarity: 75, bond: 60, fortune: 58 },
      { civic_reform_hero: true },
      ['quest_audit_drive']
    );
    expect(civicReformer.id).toBe('end_secret_civic_reformer');

    const nearMisses = computePathsUntaken(
      MAIN_SCENARIO,
      rainArchive.id,
      { vitality: 60, clarity: 72, bond: 68, fortune: 55 },
      {},
      ['seiko_watch', 'cassette_rain']
    );
    expect(nearMisses.length).toBeGreaterThan(0);
  });

  it('produces identical daily scenarios for the same date seed', () => {
    const a = buildDailyScenario('2026-12-13');
    const b = buildDailyScenario('2026-12-13');
    expect(Object.keys(a.nodes)).toEqual(Object.keys(b.nodes));
    expect(a.startNodeId).toBe(b.startNodeId);
  });

  it('computes weighted probability checks with keepsake and trait bonuses', () => {
    const { chance, hasKeepsakeBonus, hasTraitBonus } = computeRiskChance(
      {
        stat: 'clarity',
        baseChance: 0.55,
        statWeight: 0.005,
        bonusKeepsakeId: 'seiko_watch',
        bonusKeepsakeAmount: 0.15,
        successLabel: { id: 'ok', en: 'ok' },
        failureLabel: { id: 'no', en: 'no' },
        onSuccess: { narrative: { id: '', en: '' }, nextNodeId: 'RESOLVE_ENDING' },
        onFailure: { narrative: { id: '', en: '' }, nextNodeId: 'RESOLVE_ENDING' },
      },
      { vitality: 50, clarity: 70, bond: 50, fortune: 50 },
      ['seiko_watch'],
      ['observant']
    );
    expect(hasKeepsakeBonus).toBe(true);
    expect(hasTraitBonus).toBe(true);
    expect(chance).toBeCloseTo(0.85, 2);
  });

  it('round-trips custom scenario hash (#s=...) and challenge payload (?challenge=...)', () => {
    const daily = buildDailyScenario('2026-12-13');
    const hash = encodeCustomScenarioToHash(daily);
    const decoded = decodeCustomScenarioFromHash(hash);
    expect(decoded?.id).toBe(daily.id);
    expect(decoded?.mode).toBe('custom');

    const challenge: ChallengePayload = {
      v: 1,
      challengerName: 'Nadia',
      scenarioId: 'main-life',
      mode: 'main',
      endingId: 'end_shared_harbor',
      archetype: { id: 'Penjaga Janji Pelan', en: 'Keeper of Patient Promises' },
      endingTitle: { id: 'Dua Cangkir di Meja yang Sama', en: 'Two Mugs on the Same Table' },
      finalStats: { vitality: 65, clarity: 70, bond: 82, fortune: 58 },
      pivotalChoices: [],
      keepsakeIds: ['seiko_watch'],
      turns: 18,
    };
    const encoded = encodeChallengePayload(challenge);
    const parsed = decodeChallengeFromSearch(`?challenge=${encoded}`);
    expect(parsed?.challengerName).toBe('Nadia');
    expect(parsed?.endingId).toBe('end_shared_harbor');
  });
});
