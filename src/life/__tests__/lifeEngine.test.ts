import { describe, expect, it } from 'vitest';
import {
  advanceOneYear,
  applyMiniGameResult,
  buildLifeMirrorAnalysis,
  computePayslip,
  continueAsHeir,
  createCheckpointSnapshot,
  createNewLife,
  rewindToCheckpoint,
  skipQuietYears,
} from '../engine';
import { DEFAULT_AVATAR } from '@/data/characterOptions';
import { LifeSetupConfig } from '../types';

const SAMPLE_CONFIG: LifeSetupConfig = {
  name: 'Kevin Pratama',
  gender: 'male',
  birthYear: 2006,
  startStage: 'birth',
  cityId: 'jakarta',
  familyBackgroundId: 'civil_servant',
  difficulty: 'normal',
  originId: 'scholarship',
  traits: ['pragmatic', 'silver_tongued'],
  ambitionId: 'financial_freedom',
  avatar: DEFAULT_AVATAR,
  reflectivePause: true,
  explainImportant: true,
};

describe('ItsLife Year-by-Year Simulation Engine', () => {
  it('initializes birth life cleanly with family, akta keepsake, and 16 market tickers', () => {
    const state = createNewLife(SAMPLE_CONFIG, 1);
    expect(state.age).toBe(0);
    expect(state.currentYear).toBe(2006);
    expect(state.people.length).toBeGreaterThanOrEqual(2);
    expect(state.keepsakes.some((k) => k.kind === 'akta')).toBe(true);
    expect(Object.keys(state.marketMultipliers).length).toBe(16);
  });

  it('simulates full lifespan from Age 0 through retirement (58) to natural passing with net-worth history', () => {
    let state = createNewLife(SAMPLE_CONFIG, 1);
    state.autoInvest = {
      enabled: true,
      monthlyAmount: 500_000,
      profile: 'moderate',
      autoRebalance: true,
      customWeights: {},
    };

    for (let yr = 0; yr < 92 && !state.isDead; yr += 1) {
      state = advanceOneYear(state);
    }

    expect(state.isDead).toBe(true);
    expect(state.age).toBeGreaterThanOrEqual(58);
    expect(state.retired).toBe(true);
    expect(state.netWorthHistory.length).toBeGreaterThan(50);
    const mirror = buildLifeMirrorAnalysis(state);
    expect(mirror.pillars).toHaveLength(4);
  });

  it('chains SIM C theory pass into S-Curve practical and Psychotest pass into Nota Nego', () => {
    let state = createNewLife({ ...SAMPLE_CONFIG, startStage: 'highschool' }, 2);
    state.activeMiniGame = {
      id: 'mg_simc',
      kind: 'sim_theory',
      licenseType: 'simC',
      title: { id: 'SIM C', en: 'SIM C' },
    };
    state = applyMiniGameResult(state, {
      requestId: 'mg_simc',
      kind: 'sim_theory',
      passed: true,
      score: 5,
      maxScore: 5,
      summary: { id: 'Lulus', en: 'Passed' },
    });
    expect(state.activeMiniGame?.kind).toBe('sim_scurve');

    state = applyMiniGameResult(state, {
      requestId: state.activeMiniGame!.id,
      kind: 'sim_scurve',
      passed: true,
      score: 1,
      maxScore: 1,
      summary: { id: 'Lulus S', en: 'Passed S' },
    });
    expect(state.licenses.simC).toBe(true);

    state.activeMiniGame = {
      id: 'mg_psy',
      kind: 'psychotest',
      targetJobTrackId: 'bumn',
      targetOrg: 'PT TelNusa',
      title: { id: 'Psikotes', en: 'Psychotest' },
    };
    state = applyMiniGameResult(state, {
      requestId: 'mg_psy',
      kind: 'psychotest',
      passed: true,
      score: 3,
      maxScore: 3,
      summary: { id: 'Lulus', en: 'Passed' },
    });
    expect(state.activeMiniGame?.kind).toBe('salary_nego');

    state = applyMiniGameResult(state, {
      requestId: state.activeMiniGame!.id,
      kind: 'salary_nego',
      passed: true,
      score: 15,
      maxScore: 25,
      negotiatedPct: 15,
      summary: { id: 'DEAL', en: 'DEAL' },
    });
    expect(state.job).not.toBeNull();
    const slip = computePayslip(state);
    expect(slip.netMonthly).toBeGreaterThan(0);
    expect(slip.bpjsHealth).toBeGreaterThan(0);
  });

  it('supports Time-Machine Rewind and Gen 2 Heir Continuation via Last Will', () => {
    let state = createNewLife({ ...SAMPLE_CONFIG, startStage: 'highschool' }, 3);
    const cp = createCheckpointSnapshot(
      state,
      { id: 'Pilihan Usia 15', en: 'Age 15 Choice' },
      { id: 'Pilihan Lama', en: 'Old Choice' }
    );
    state.checkpoints = [cp];
    state = advanceOneYear(state);
    state = advanceOneYear(state);
    expect(state.age).toBe(17);

    const rewound = rewindToCheckpoint(state, cp.id);
    expect(rewound).not.toBeNull();
    expect(rewound!.age).toBe(15);

    // Add child heir and verify Gen 2 transition
    state.cash = 400_000_000;
    state.retired = true;
    state = skipQuietYears(state);
    state.people.push({
      id: 'heir_bumi',
      name: 'Bumi Kevin',
      role: 'child',
      gender: 'male',
      age: 30,
      alive: true,
      bond: 90,
      expression: 'happy',
      traits: [{ id: 'jujur', en: 'honest' }, { id: 'cerdas', en: 'smart' }],
      avatar: DEFAULT_AVATAR,
      occupation: { id: 'Manajer', en: 'Manager' },
      monthlyIncome: 25_000_000,
      interactedCountThisYear: 0,
      memories: [],
    });
    state.isDead = true;

    const gen2 = continueAsHeir(state, 'heir_bumi', true);
    expect(gen2).not.toBeNull();
    expect(gen2!.generation).toBe(2);
    expect(gen2!.name).toBe('Bumi Kevin');
    expect(gen2!.stamps).toContain('penerus');
    expect(gen2!.people.some((p) => p.isPlayerDeceasedParent && !p.alive)).toBe(true);
  });
});
