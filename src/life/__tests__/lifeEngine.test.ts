import { describe, expect, it } from 'vitest';
import {
  advanceOneYear,
  applyMiniGameResult,
  buildLifeMirrorAnalysis,
  computePayslip,
  continueAsHeir,
  createCheckpointSnapshot,
  createNewLife,
  resolveEventChoice,
  rewindToCheckpoint,
  skipQuietYears,
} from '../engine';
import {
  checkCareerExtraPrereq,
  checkCareerMajorMatch,
  getAgeGateStatus,
} from '../ageGates';
import {
  buildDailyChallengeConfig,
  buildSharedLifeSummary,
  decodeSharedLife,
  encodeSharedLife,
} from '../socialAndDaily';
import { DEFAULT_AVATAR } from '@/data/characterOptions';
import { EventChoice, LifeEventModalData, LifeSetupConfig } from '../types';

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
    state.age = 22;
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

  it('enforces strict costCash deduction, insufficient-funds guard, and ledger logging in events', () => {
    const base = createNewLife({ ...SAMPLE_CONFIG, startStage: 'highschool' }, 4);
    base.age = 24;
    base.cash = 1_000_000;

    const paidChoice: EventChoice = {
      id: 'buy_course',
      label: { id: 'Ikut Bootcamp Premium', en: 'Join Premium Bootcamp' },
      costCash: 2_500_000,
      effects: {
        primary: { smarts: 8 },
        outcomeText: { id: 'Selesai belajar.', en: 'Completed bootcamp.' },
      },
    };
    const event: LifeEventModalData = {
      id: 'ev_test_cost',
      cardKind: 'PERSIMPANGAN',
      tagLabel: { id: 'TEST', en: 'TEST' },
      title: { id: 'Kursus', en: 'Bootcamp' },
      body: { id: 'Pilih kursus.', en: 'Pick a bootcamp.' },
      choices: [paidChoice],
    };

    // 1. Insufficient cash must reject purchase and leave cash untouched
    const rejected = resolveEventChoice(base, event, paidChoice, 50);
    expect(rejected.cash).toBe(1_000_000);

    // 2. Sufficient cash deducts exact costCash once (never free, never double-deducted) + logs ledger
    const funded = { ...base, cash: 5_000_000 };
    const accepted = resolveEventChoice(funded, event, paidChoice, 50);
    expect(accepted.cash).toBe(2_500_000);
    expect(accepted.ledger?.[0]?.amount).toBe(-2_500_000);

    // 3. Even when both costCash and negative cashDelta are supplied, never double-deduct
    const dualChoice: EventChoice = {
      ...paidChoice,
      id: 'dual_cost',
      effects: {
        ...paidChoice.effects,
        cashDelta: -2_500_000,
      },
    };
    const dualAccepted = resolveEventChoice(funded, event, dualChoice, 50);
    expect(dualAccepted.cash).toBe(2_500_000);
  });

  it('enforces real-world age-gating across Ages 0, 10, 16, and 18+ plus career prerequisites', () => {
    const age0 = getAgeGateStatus(0);
    expect(age0.isToddler).toBe(true);
    expect(age0.canFullCareer).toBe(false);
    expect(age0.canStudentHustle).toBe(false);
    expect(age0.canInvest).toBe(false);
    expect(age0.canTeenDating).toBe(false);

    const age10 = getAgeGateStatus(10);
    expect(age10.isChild).toBe(true);
    expect(age10.canPiggyBank).toBe(true);
    expect(age10.canAdoptPet).toBe(true);
    expect(age10.canFullCareer).toBe(false);
    expect(age10.canBusiness).toBe(false);
    expect(age10.canTakeSimC).toBe(false);

    const age16 = getAgeGateStatus(16);
    expect(age16.isTeen).toBe(true);
    expect(age16.canStudentHustle).toBe(true);
    expect(age16.canTeenDating).toBe(true);
    expect(age16.canBuyGadget).toBe(true);
    expect(age16.canFullCareer).toBe(false);
    expect(age16.canBusiness).toBe(false);
    expect(age16.canInvest).toBe(false);
    expect(age16.canAdultMarriage).toBe(false);
    expect(age16.canTakeSimC).toBe(false);

    const age18 = getAgeGateStatus(18);
    expect(age18.isAdult).toBe(true);
    expect(age18.canFullCareer).toBe(true);
    expect(age18.canBusiness).toBe(true);
    expect(age18.canInvest).toBe(true);
    expect(age18.canBuyProperty).toBe(true);
    expect(age18.canAdultMarriage).toBe(true);

    // Minors pay 0 health insurance monthly
    const minorState = createNewLife({ ...SAMPLE_CONFIG, startStage: 'highschool' }, 5);
    minorState.insurance = 'private';
    minorState.pets = [];
    expect(computePayslip(minorState).insuranceAndPetCost).toBe(0);

    // Specialist major matching (Lawyer requires Law S1) & Ojol requires SIM + vehicle
    const csGrad = createNewLife({ ...SAMPLE_CONFIG, startStage: 'highschool' }, 6);
    csGrad.age = 23;
    csGrad.education.tier = 's1';
    csGrad.education.majorId = 'cs';
    expect(checkCareerMajorMatch(csGrad, 'lawyer').ok).toBe(false);
    csGrad.education.majorId = 'law';
    expect(checkCareerMajorMatch(csGrad, 'lawyer').ok).toBe(true);
    expect(checkCareerExtraPrereq(csGrad, 'ojol').ok).toBe(false);
    csGrad.licenses.simC = true;
    csGrad.vehicles.push({
      id: 'veh_1',
      vehicleId: 'beat',
      boughtAge: 22,
      boughtYear: 2028,
      purchasePrice: 18_000_000,
    });
    expect(checkCareerExtraPrereq(csGrad, 'ojol').ok).toBe(true);
  });

  it('handles Living Business Acquisition Exit payout and Active Parenting shaping Gen 2 Dynasty', () => {
    let state = createNewLife({ ...SAMPLE_CONFIG, startStage: 'highschool' }, 3);
    state.age = 35;
    state.cash = 100_000_000;
    state.businesses.push({
      id: 'biz_1',
      businessId: 'coffee_shop',
      name: { id: 'Kedai Kopi Senja', en: 'Sunset Coffee Roastery' },
      startedAge: 28,
      monthlyRevenue: 32_000_000,
      monthlyExpense: 14_000_000,
      level: 3,
      reputation: 84,
      employees: 6,
      valuation: 650_000_000,
    });

    const exitChoice: EventChoice = {
      id: 'accept_buyout',
      label: { id: 'Terima Akuisisi Rp 720 jt', en: 'Accept Rp 720M Buyout' },
      effects: {
        businessUpdate: { businessId: 'coffee_shop', exitSellPrice: 720_000_000 },
        outcomeText: { id: 'Exit sukses!', en: 'Successful exit!' },
      },
    };
    const exitEvent: LifeEventModalData = {
      id: 'ev_biz_exit_test',
      cardKind: 'PERSIMPANGAN',
      tagLabel: { id: 'EXIT', en: 'EXIT' },
      title: { id: 'Akuisisi', en: 'Acquisition' },
      body: { id: 'Tawaran akuisisi masuk.', en: 'Acquisition offer received.' },
      choices: [exitChoice],
    };

    const afterExit = resolveEventChoice(state, exitEvent, exitChoice, 62);
    expect(afterExit.businesses).toHaveLength(0);
    expect(afterExit.cash).toBe(820_000_000);
    expect(afterExit.ledger?.[0]?.category).toBe('business');

    // Time-Machine Rewind check
    const cp = createCheckpointSnapshot(
      state,
      { id: 'Pilihan Usia 35', en: 'Age 35 Choice' },
      { id: 'Pilihan Lama', en: 'Old Choice' }
    );
    state.checkpoints = [cp];
    state = advanceOneYear(state);
    expect(state.age).toBe(36);
    const rewound = rewindToCheckpoint(state, cp.id);
    expect(rewound?.age).toBe(35);

    // Active Parenting -> Gen 2 Heir traits, stats, and dynastyLineage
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
      bond: 92,
      expression: 'happy',
      traits: [{ id: 'jujur', en: 'honest' }, { id: 'cerdas', en: 'smart' }],
      avatar: DEFAULT_AVATAR,
      occupation: { id: 'Manajer', en: 'Manager' },
      monthlyIncome: 25_000_000,
      interactedCountThisYear: 0,
      memories: [],
      childGrades: 94,
      childParentingStyle: 'warm',
      childEmergingTraits: ['empathetic', 'observant'],
    });
    state.isDead = true;

    const gen2 = continueAsHeir(state, 'heir_bumi', true);
    expect(gen2).not.toBeNull();
    expect(gen2!.generation).toBe(2);
    expect(gen2!.name).toBe('Bumi Kevin');
    expect(gen2!.stamps).toContain('penerus');
    expect(gen2!.traits).toContain('empathetic');
    expect(gen2!.dynastyLineage).toHaveLength(1);
    expect(gen2!.dynastyLineage?.[0].name).toBe('Kevin Pratama');
    expect(gen2!.people.some((p) => p.isPlayerDeceasedParent && !p.alive)).toBe(true);
  });

  it('encodes & decodes ?life= compare links and generates deterministic daily challenges', () => {
    const d1 = buildDailyChallengeConfig('2026-12-13');
    const d2 = buildDailyChallengeConfig('2026-12-13');
    expect(d1.name).toBe(d2.name);
    expect(d1.cityId).toBe(d2.cityId);
    expect(d1.dailySeed).toBe('2026-12-13');

    const life = createNewLife(d1, 1);
    life.cash = 250_000_000;
    const summary = buildSharedLifeSummary(life, 'id');
    const encoded = encodeSharedLife(summary);
    const decoded = decodeSharedLife(encoded);
    expect(decoded).not.toBeNull();
    expect(decoded!.name).toBe(summary.name);
    expect(decoded!.netWorth).toBe(summary.netWorth);
    expect(decoded!.pillars).toEqual(summary.pillars);
  });
});
