import { AvatarConfig, LocalizedText, TraitId } from '@/types/story';
import {
  AutoInvestProfile,
  ArchivedLifeSummary,
  CertificateId,
  DiaryEntry,
  DynastyAncestorRecord,
  EventChoice,
  FinancialLedgerEntry,
  KeepsakeDocument,
  LifeCheckpoint,
  LifeEventModalData,
  LifeGender,
  LifePerson,
  LifeSetupConfig,
  LifeState,
  MiniGameResult,
  PayslipBreakdown,
  SkillKey,
  SkillsMap,
} from './types';
import { clamp, computeNetWorth, formatIdr, hashStr, seededRand } from './format';
import {
  getCityById,
  getCountryById,
  getFamilyBackgroundById,
  INDONESIAN_FIRST_NAMES,
  INDONESIAN_SURNAMES,
  MACRO_SHOCK_TEMPLATES,
} from './data/worldData';
import { getCareerTrackById } from './data/careersData';
import {
  getInstrumentById,
  INVESTMENT_INSTRUMENTS,
  PROPERTIES_CATALOG,
  VEHICLES_CATALOG,
} from './data/assetsData';
import {
  INSURANCE_TIERS,
  UNIVERSITY_MAJORS,
  WEEKLY_COURSES,
} from './data/activitiesData';
import { evaluateNewStamps } from './data/stampsData';
import { generateYearlyEvents } from './data/eventsData';
import { ORIGIN_OPTIONS, TRAIT_OPTIONS } from '@/data/characterOptions';

export function makeDefaultSkills(): SkillsMap {
  return {
    leadership: { level: 1, xp: 0 },
    cooking: { level: 1, xp: 0 },
    business: { level: 1, xp: 0 },
    negotiation: { level: 1, xp: 0 },
    craft: { level: 1, xp: 0 },
  };
}

export function addSkillXp(skills: SkillsMap, key: SkillKey, xpGain: number): SkillsMap {
  const cur = skills[key];
  let level = cur.level;
  let xp = cur.xp + xpGain;
  while (xp >= 100 && level < 5) {
    xp -= 100;
    level += 1;
  }
  if (level >= 5) xp = 100;
  return {
    ...skills,
    [key]: { level, xp },
  };
}

export function makeProceduralAvatar(seed: number, gender: LifeGender): AvatarConfig {
  const r = seededRand(seed);
  const skins = ['#FCE2CE', '#F4C9A8', '#E0A882', '#C5855A', '#9A603D'];
  const hairColors = ['#18181B', '#3B2518', '#523A28', '#27272A', '#6B3E26'];
  const maleHairs: AvatarConfig['hairStyle'][] = ['short', 'sidepart', 'curly', 'fringe'];
  const femaleHairs: AvatarConfig['hairStyle'][] = ['bob', 'wavy', 'bun', 'hijab', 'curly'];
  const outfits: AvatarConfig['outfit'][] = ['crewneck', 'blazer', 'denim', 'batik', 'cardigan', 'hoodie'];
  const outfitColors = ['#FF6B6B', '#3B82F6', '#10B981', '#F59E0B', '#8B5CF6', '#EC4899', '#0EA5E9'];
  const backdrops = ['#FEF3C7', '#DBEAFE', '#FCE7F3', '#D1FAE5', '#EDE9FE', '#FFEDD5'];
  const hairs = gender === 'male' ? maleHairs : femaleHairs;

  return {
    skinTone: skins[Math.floor(r() * skins.length)],
    hairStyle: hairs[Math.floor(r() * hairs.length)],
    hairColor: hairColors[Math.floor(r() * hairColors.length)],
    expression: 'happy',
    accessory: r() < 0.28 ? (r() < 0.5 ? 'round_glasses' : 'square_glasses') : 'none',
    outfit: outfits[Math.floor(r() * outfits.length)],
    outfitColor: outfitColors[Math.floor(r() * outfitColors.length)],
    backdropColor: backdrops[Math.floor(r() * backdrops.length)],
  };
}

export function randomPersonName(seed: number, gender: LifeGender, surname?: string): string {
  const r = seededRand(seed);
  const pool = INDONESIAN_FIRST_NAMES[gender];
  const first = pool[Math.floor(r() * pool.length)];
  const last = surname ?? INDONESIAN_SURNAMES[Math.floor(r() * INDONESIAN_SURNAMES.length)];
  return `${first} ${last}`;
}

export function computePayslip(state: LifeState): PayslipBreakdown {
  const city = getCityById(state.cityId);
  const country = getCountryById(state.countryId);
  const costMult = country ? country.costMultiplier : city.costMultiplier;

  const baseSalary = state.job ? state.job.baseSalary : 0;
  const allowance = state.job ? state.job.allowance : 0;
  const grossMonthly = baseSalary + allowance;

  const bpjsHealth = state.job ? Math.min(120_000, Math.round(baseSalary * 0.01)) : 0;
  const bpjsTk = state.job ? Math.min(360_000, Math.round(baseSalary * 0.03)) : 0;

  // Indonesian progressive PPh 21 estimate (simplified annual bracket / 12)
  const annualTaxable = Math.max(0, (grossMonthly - bpjsHealth - bpjsTk) * 12 - 54_000_000);
  let annualTax = 0;
  if (annualTaxable > 0) {
    const b1 = Math.min(annualTaxable, 60_000_000);
    const b2 = Math.min(Math.max(0, annualTaxable - 60_000_000), 190_000_000);
    const b3 = Math.min(Math.max(0, annualTaxable - 250_000_000), 250_000_000);
    const b4 = Math.max(0, annualTaxable - 500_000_000);
    annualTax = b1 * 0.05 + b2 * 0.15 + b3 * 0.25 + b4 * 0.3;
  }
  const pph21 = state.job ? Math.round(annualTax / 12) : 0;
  const netMonthly = Math.max(0, grossMonthly - bpjsHealth - bpjsTk - pph21);

  const dependents = state.people.filter((p) => p.role === 'child' && p.alive && p.age < 22).length;
  const ownsHome = state.properties.some((p) =>
    ['rumah_subsidi', 'rumah_cluster', 'rumah_tengah_kota', 'apt_studio', 'apt_2br'].includes(p.propertyId)
  );
  const baseLiving = state.age < 18 ? 0 : ownsHome ? 2_400_000 : 3_800_000;
  const estimatedLivingCost =
    state.age < 18 ? 0 : Math.round((baseLiving + dependents * 1_650_000) * costMult);

  const kprMonthly = state.properties.reduce(
    (s, p) => s + (p.isKpr && p.kprRemainingMonths > 0 ? p.kprMonthlyPayment : 0),
    0
  );
  const vehicleMonthly = state.vehicles.reduce((s, v) => {
    const def = VEHICLES_CATALOG.find((x) => x.id === v.vehicleId);
    return s + (def?.monthlyUpkeep ?? 0);
  }, 0);
  const insuranceDef = INSURANCE_TIERS.find((t) => t.id === state.insurance);
  const insuranceMonthly = state.age < 18 ? 0 : (insuranceDef?.monthlyCost ?? 0);
  const petMonthly = state.pets.filter((p) => p.alive).reduce((s, p) => s + p.monthlyCost, 0);
  const insuranceAndPetCost = insuranceMonthly + petMonthly + vehicleMonthly;

  const businessNet = state.businesses.reduce(
    (s, b) => s + (b.monthlyRevenue - b.monthlyExpense),
    0
  );
  const rentalNet = state.properties.reduce((s, p) => s + p.rentalMonthlyIncome, 0);
  const pensionNet = state.retired ? state.pensionMonthly : 0;

  const totalIn = netMonthly + businessNet + rentalNet + pensionNet;
  const monthlySurplus = Math.round(totalIn - estimatedLivingCost - kprMonthly - insuranceAndPetCost);

  return {
    baseSalary,
    allowance,
    grossMonthly,
    bpjsHealth,
    bpjsTk,
    pph21,
    netMonthly,
    estimatedLivingCost,
    kprAndDebtCost: kprMonthly,
    insuranceAndPetCost,
    monthlySurplus,
  };
}

export function createNewLife(config: LifeSetupConfig, runNumber: number): LifeState {
  const startAge = config.startStage === 'highschool' ? 15 : 0;
  const currentYear = config.birthYear + startAge;
  const seed = hashStr(`${config.name}-${config.birthYear}-${runNumber}-${config.dailySeed ?? Date.now()}`);
  const r = seededRand(seed);

  const bg = getFamilyBackgroundById(config.familyBackgroundId);
  const city = getCityById(config.cityId);
  const origin = ORIGIN_OPTIONS.find((o) => o.id === config.originId);
  const selectedTraits = TRAIT_OPTIONS.filter((t) => config.traits.includes(t.id));

  let health = 86;
  let stress = 14;
  let happiness = 76 + (bg.statBonuses.happiness ?? 0);
  let smarts = 58 + (bg.statBonuses.smarts ?? 0);

  let network = 36 + (bg.statBonuses.network ?? 0);
  let charm = 48;
  let intellect = smarts;
  let english = 32 + (bg.statBonuses.english ?? 0);
  let discipline = 45 + (bg.statBonuses.discipline ?? 0);
  let leadership = 36;

  // Apply origin & trait modifiers meaningfully
  if (origin) {
    smarts += origin.statBonuses.clarity ?? 0;
    happiness += origin.statBonuses.bond ?? 0;
    health += origin.statBonuses.vitality ?? 0;
    network += Math.round((origin.statBonuses.bond ?? 0) * 1.2);
  }
  for (const t of selectedTraits) {
    if (t.id === 'empathetic' || t.id === 'loyal') charm += 6;
    if (t.id === 'silver_tongued') { charm += 8; network += 8; }
    if (t.id === 'overthinker') { intellect += 8; stress += 6; }
    if (t.id === 'pragmatic' || t.id === 'minimalist') discipline += 10;
    if (t.id === 'ambitious' || t.id === 'risk_taker') leadership += 9;
    if (t.id === 'observant') smarts += 6;
    if (t.id === 'calm_under_fire') stress -= 6;
  }

  let cash = bg.startingCash + (config.difficulty === 'sandbox' ? 250_000_000 : 0);
  if (startAge === 15) {
    cash += 1_500_000;
  }
  if (city.hardMode) {
    cash = Math.round(cash * 0.7);
    network = Math.max(20, network - 8);
  }

  const familySurname = config.name.trim().split(' ').slice(-1)[0] || 'Pratama';
  const dadAge = 28 + Math.floor(r() * 7) + startAge;
  const momAge = 26 + Math.floor(r() * 6) + startAge;

  const people: LifePerson[] = [
    {
      id: 'person_mom',
      name: `Ibu ${INDONESIAN_FIRST_NAMES.female[Math.floor(r() * INDONESIAN_FIRST_NAMES.female.length)]}`,
      role: 'parent',
      gender: 'female',
      age: momAge,
      alive: true,
      bond: 86,
      expression: 'happy',
      traits: [{ id: 'hangat', en: 'warm' }, { id: 'teliti', en: 'careful' }],
      avatar: makeProceduralAvatar(seed + 11, 'female'),
      occupation: { id: 'Ibu Rumah Tangga & Usaha Kecil', en: 'Homemaker & Small Business' },
      monthlyIncome: Math.round(bg.parentIncomeMonthly * 0.4),
      interactedCountThisYear: 0,
      memories: [{ age: 0, year: config.birthYear, text: { id: 'Menyambut kelahiranmu di rumah sakit.', en: 'Welcomed you home on day one.' } }],
    },
  ];

  if (bg.id !== 'single_parent') {
    people.push({
      id: 'person_dad',
      name: `Bapak ${INDONESIAN_FIRST_NAMES.male[Math.floor(r() * INDONESIAN_FIRST_NAMES.male.length)]}`,
      role: 'parent',
      gender: 'male',
      age: dadAge,
      alive: true,
      bond: 82,
      expression: 'neutral',
      traits: [{ id: 'pekerja keras', en: 'hardworking' }, { id: 'pendiam', en: 'reserved' }],
      avatar: makeProceduralAvatar(seed + 23, 'male'),
      occupation: bg.label,
      monthlyIncome: Math.round(bg.parentIncomeMonthly * 0.6),
      interactedCountThisYear: 0,
      memories: [{ age: 0, year: config.birthYear, text: { id: 'Menggendongmu keluar dari ruang bersalin.', en: 'Carried you out of the delivery room.' } }],
    });
  }

  // Add sibling + friend
  const sibGender: LifeGender = r() < 0.5 ? 'female' : 'male';
  people.push({
    id: 'person_sibling',
    name: randomPersonName(seed + 37, sibGender, familySurname).split(' ')[0] + ' ' + familySurname,
    role: 'sibling',
    gender: sibGender,
    age: startAge + (r() < 0.5 ? 2 : -2) < 0 ? 0 : startAge + 2,
    alive: true,
    bond: 72,
    expression: 'smirk',
    traits: [{ id: 'usil', en: 'playful' }, { id: 'setia', en: 'loyal' }],
    avatar: makeProceduralAvatar(seed + 41, sibGender),
    occupation: { id: 'Pelajar', en: 'Student' },
    monthlyIncome: 0,
    interactedCountThisYear: 0,
    memories: [{ age: startAge, year: currentYear, text: { id: 'Sering berebut remote TV di ruang tengah.', en: 'Fought over the living-room TV remote.' } }],
  });

  if (startAge >= 15) {
    const friendGender: LifeGender = r() < 0.5 ? 'male' : 'female';
    people.push({
      id: 'person_friend_1',
      name: randomPersonName(seed + 59, friendGender),
      role: 'friend',
      gender: friendGender,
      age: 15,
      alive: true,
      bond: 74,
      expression: 'happy',
      traits: [{ id: 'supel', en: 'outgoing' }, { id: 'jujur', en: 'honest' }],
      avatar: makeProceduralAvatar(seed + 67, friendGender),
      occupation: { id: 'Siswa SMA', en: 'High School Student' },
      monthlyIncome: 0,
      interactedCountThisYear: 0,
      memories: [{ age: 15, year: currentYear, text: { id: 'Teman sebangku sejak masa orientasi.', en: 'Desk mate since orientation week.' } }],
    });
  }

  const marketMultipliers: Record<string, number> = {};
  const marketPriceHistory: Record<string, number[]> = {};
  for (const inst of INVESTMENT_INSTRUMENTS) {
    marketMultipliers[inst.id] = 1;
    marketPriceHistory[inst.id] = [inst.basePrice];
  }

  const initialKeepsake: KeepsakeDocument = {
    id: `ks_akta_${config.birthYear}`,
    age: 0,
    year: config.birthYear,
    kind: 'akta',
    title: { id: 'Akta Kelahiran', en: 'Birth Certificate' },
    subtitle: { id: `${config.name} · ${city.name}`, en: `${config.name} · ${city.name}` },
    stampText: 'CAPIL',
    detailLines: [
      { id: `Lahir di ${city.name}, tahun ${config.birthYear}`, en: `Born in ${city.name}, ${config.birthYear}` },
      { id: bg.label.id, en: bg.label.en },
    ],
  };

  const state: LifeState = {
    lifeId: `life_${Date.now()}_${runNumber}`,
    runNumber,
    generation: 1,
    ancestorNames: [],
    dynastyLineage: [],
    dailySeed: config.dailySeed,
    name: config.name.trim() || 'Kevin Pratama',
    gender: config.gender,
    birthYear: config.birthYear,
    currentYear,
    age: startAge,
    cityId: config.cityId,
    countryId: null,
    familyBackgroundId: config.familyBackgroundId,
    difficulty: config.difficulty,
    originId: config.originId,
    traits: config.traits,
    ambitionId: config.ambitionId,
    avatar: config.avatar,
    reflectivePause: config.reflectivePause,
    explainImportant: config.explainImportant,

    primary: {
      health: clamp(health),
      stress: clamp(stress),
      happiness: clamp(happiness),
      smarts: clamp(smarts),
    },
    secondary: {
      network: clamp(network),
      charm: clamp(charm),
      intellect: clamp(intellect),
      english: clamp(english),
      discipline: clamp(discipline),
      leadership: clamp(leadership),
    },
    skills: makeDefaultSkills(),
    sportLevels: { running: 1, gym: 1, pilates: 1, yoga: 1 },
    followers: 120,
    burnoutRisk: 8,
    stressSources: [],

    cash,
    pinjolDebt: 0,
    paylaterDebt: 0,
    usedPinjolEver: false,
    criminalRecordSkck: false,
    ledger: [
      {
        id: `led_init_${Date.now()}`,
        age: startAge,
        year: currentYear,
        amount: cash,
        category: 'family',
        label: startAge === 0
          ? { id: 'Tabungan awal kelahiran dari keluarga', en: 'Family birth savings gift' }
          : { id: 'Tabungan pelajar awal', en: 'Initial student savings' },
      },
    ],

    education: {
      tier: startAge >= 15 ? 'sma' : 'none',
      schoolName: startAge >= 15 ? `SMA Negeri 1 ${city.name}` : '',
      schoolType: 'public',
      majorId: null,
      degreeSuffix: '',
      grades: { math: 78, language: 82, science: 76, social: 80 },
      ekskulId: null,
      tkaScore: null,
      thesisGrade: null,
      inS2: false,
      s2YearsLeft: 0,
      lpdpAwardee: false,
      alumniSchool: null,
    },
    schedule: {
      courses: 6,
      friends: 8,
      sleep: 14,
      sideHustle: 0,
      selectedCourseId: 'self_study',
    },
    certificates: [],
    licenses: { simC: false, simA: false },
    simFailedThisYear: { simC: false, simA: false },
    certTakenThisYear: false,
    sportDoneThisYear: false,
    lifestyleDoneThisYear: false,
    retirementActivityDoneThisYear: false,
    toddlerActivityDoneThisYear: false,
    piggyBankCountedThisYear: false,
    sideHustleRoundsThisYear: 0,
    shadyShortcutDoneThisYear: false,
    temuSapaLeftThisYear: 2,
    insurance: bg.id === 'corporate_middle' || bg.id === 'dynasty_conglomerate' ? 'private' : 'bpjs',
    sickCondition: null,

    job: null,
    retired: false,
    pensionMonthly: 0,
    businesses: [],

    holdings: {},
    marketMultipliers,
    marketPriceHistory,
    autoInvest: {
      enabled: false,
      monthlyAmount: 1_000_000,
      profile: 'moderate',
      autoRebalance: true,
      customWeights: { rdpu: 40, indeks_ihsg: 40, emas: 20 },
    },
    vehicles: [],
    properties: [],
    gadgets: [],
    currentMacroShock: null,
    ihsgIndex: 7250,
    inflationPct: 3.1,

    people,
    pets: [],

    flags: {},
    seenEventIds: [],
    stamps: [],
    keepsakes: [initialKeepsake],
    diary: [
      {
        id: `d_start_${startAge}`,
        age: startAge,
        year: currentYear,
        category: 'milestone',
        title: startAge === 0
          ? { id: `Lahir di ${city.name}`, en: `Born in ${city.name}` }
          : { id: `Memasuki Usia 15 di ${city.name}`, en: `Starting at Age 15 in ${city.name}` },
        body: {
          id: `${bg.label.id}. ${bg.description.id}`,
          en: `${bg.label.en}. ${bg.description.en}`,
        },
      },
    ],
    news: [],
    netWorthHistory: [
      {
        age: startAge,
        year: currentYear,
        cash,
        investments: 0,
        property: 0,
        otherAssets: 0,
        debt: 0,
      },
    ],
    checkpoints: [],
    yearlyChecklist: [],
    lastYearFinancialSummary: { income: 0, expenses: 0, investmentDelta: 0 },
    nextYearPreview:
      startAge === 15
        ? { id: 'Tahun ini waktunya TKA & memilih jalur SMA!', en: 'Time for TKA exam & choosing your high school!' }
        : { id: 'Nikmati masa kecil dan bangun kebiasaan baik sejak dini.', en: 'Grow up curious and build strong early habits.' },

    eventQueue: [],
    activeEvent: null,
    activeMiniGame: null,
    pendingMiniGameCallback: null,

    statsTracker: {
      impulsiveChoices: 0,
      measuredChoices: 0,
      reflectiveRethinks: 0,
      empathyChoices: 0,
      integrityChoices: 0,
      shortcutAttempts: 0,
      miniGamesWon: 0,
      miniGamesPlayed: 0,
      highestNetWorth: cash,
      lowestHealth: health,
      yearsInCity: { [config.cityId]: 1 },
    },

    isDead: false,
    causeOfDeath: null,
    regretNote: null,
    eulogyHighlights: [],
  };

  if (startAge === 15) {
    const startEvents = generateYearlyEvents(state, r);
    state.eventQueue = startEvents;
  }

  state.yearlyChecklist = buildYearlyChecklist(state);
  return state;
}

export function buildYearlyChecklist(state: LifeState): LifeState['yearlyChecklist'] {
  const list: LifeState['yearlyChecklist'] = [];
  if (state.isDead) return list;

  if (state.eventQueue.length > 0 || state.activeEvent) {
    list.push({
      id: 'chk_event',
      label: { id: `Ada ${state.eventQueue.length + (state.activeEvent ? 1 : 0)} kejadian tahun ini`, en: `${state.eventQueue.length + (state.activeEvent ? 1 : 0)} life event(s) waiting this year` },
      ctaLabel: { id: 'Jawab →', en: 'Respond →' },
      actionType: 'event',
      done: false,
    });
  }
  if (state.job && !state.job.memoDoneThisYear) {
    list.push({
      id: 'chk_memo',
      label: { id: 'Ada memo keputusan di tempat kerja', en: 'Work decision memo waiting' },
      ctaLabel: { id: 'Tangani →', en: 'Handle →' },
      targetTab: 'work',
      actionType: 'memo',
      done: false,
    });
  }
  if (state.retired && !state.retirementActivityDoneThisYear) {
    list.push({
      id: 'chk_retire',
      label: { id: 'Ada kegiatan masa pensiun yang bisa dipilih', en: 'Choose a retirement activity this year' },
      ctaLabel: { id: 'Pilih →', en: 'Pick →' },
      targetTab: 'activities',
      actionType: 'retirement',
      done: false,
    });
  }
  const sickPerson = state.people.find((p) => p.alive && p.sickThisYear);
  if (sickPerson) {
    list.push({
      id: 'chk_sick_person',
      label: { id: `${sickPerson.name} sedang kurang sehat`, en: `${sickPerson.name} isn’t feeling well` },
      ctaLabel: { id: 'Buka kontak →', en: 'Check in →' },
      targetTab: 'people',
      actionType: 'people',
      done: false,
    });
  }
  if (state.age >= 20 && state.cash >= 15_000_000 && Object.keys(state.holdings).length === 0) {
    list.push({
      id: 'chk_idle_cash',
      label: { id: 'Uangmu cuma diam di tabungan tergerus inflasi', en: 'Idle cash is losing value to inflation' },
      ctaLabel: { id: 'Lihat aset →', en: 'Invest →' },
      targetTab: 'assets',
      actionType: 'assets',
      done: false,
    });
  }
  if (state.sickCondition || state.primary.health < 45) {
    list.push({
      id: 'chk_health',
      label: { id: 'Kesehatanmu butuh perhatian klinik', en: 'Your health needs a clinic checkup' },
      ctaLabel: { id: 'Cek kesehatan →', en: 'Visit clinic →' },
      targetTab: 'activities',
      actionType: 'health',
      done: false,
    });
  }
  return list;
}

export function getAutoInvestWeights(
  profile: AutoInvestProfile,
  customWeights: Record<string, number>
): Record<string, number> {
  if (profile === 'conservative') return { rdpu: 50, sbn_ori: 35, emas: 15 };
  if (profile === 'moderate') return { rdpu: 25, emas: 25, indeks_ihsg: 35, saham_bank: 15 };
  if (profile === 'aggressive') return { indeks_ihsg: 30, saham_tech: 25, saham_us: 30, kripto_utama: 15 };
  return customWeights;
}

export function createCheckpointSnapshot(
  state: LifeState,
  title: LocalizedText,
  chosenLabel: LocalizedText
): LifeCheckpoint {
  const { checkpoints: _c, ...rest } = state;
  const slim = { ...rest, checkpoints: [], activeEvent: null, activeMiniGame: null };
  return {
    id: `cp_${state.age}_${Date.now()}_${Math.floor(Math.random() * 999)}`,
    age: state.age,
    year: state.currentYear,
    title,
    chosenLabel,
    snapshotJson: JSON.stringify(slim),
  };
}

export function rewindToCheckpoint(currentState: LifeState, checkpointId: string): LifeState | null {
  const cp = currentState.checkpoints.find((c) => c.id === checkpointId);
  if (!cp) return null;
  try {
    const restored = JSON.parse(cp.snapshotJson) as LifeState;
    const keptCheckpoints = currentState.checkpoints.filter((c) => c.age < cp.age);
    const diaryEntry: DiaryEntry = {
      id: `d_rewind_${Date.now()}`,
      age: restored.age,
      year: restored.currentYear,
      category: 'milestone',
      title: { id: `SEANDAINYA… Memutar Ulang Usia ${restored.age}`, en: `WHAT IF… Rewound to Age ${restored.age}` },
      body: {
        id: `Pilihan lamamu ("${cp.chosenLabel.id}") dicoret. Waktu kini terbuka kembali dari titik ini.`,
        en: `Your old choice ("${cp.chosenLabel.en}") was crossed out. The timeline branches anew from here.`,
      },
    };
    return {
      ...restored,
      isDead: false,
      causeOfDeath: null,
      checkpoints: keptCheckpoints,
      diary: [diaryEntry, ...restored.diary],
      yearlyChecklist: buildYearlyChecklist(restored),
    };
  } catch {
    return null;
  }
}

export function advanceOneYear(prev: LifeState): LifeState {
  if (prev.isDead) return prev;

  const nextAge = prev.age + 1;
  const nextYear = prev.currentYear + 1;
  const seed = prev.dailySeed
    ? hashStr(`daily-${prev.dailySeed}-${nextAge}`)
    : hashStr(`${prev.lifeId}-${nextYear}-${nextAge}`);
  const rand = seededRand(seed);

  let cash = prev.cash;
  let pinjolDebt = prev.pinjolDebt;
  let paylaterDebt = prev.paylaterDebt;
  let primary = { ...prev.primary };
  let secondary = { ...prev.secondary };
  let skills = { ...prev.skills };
  let education = { ...prev.education };
  let job = prev.job ? { ...prev.job } : null;
  let retired = prev.retired;
  let pensionMonthly = prev.pensionMonthly;
  const diaryEntries: DiaryEntry[] = [];
  const ledgerEntries: FinancialLedgerEntry[] = [];
  const keepsakes = [...prev.keepsakes];
  const news = [...prev.news];
  const flags = { ...prev.flags };
  const statsTracker = {
    ...prev.statsTracker,
    yearsInCity: { ...prev.statsTracker.yearsInCity },
  };
  statsTracker.yearsInCity[prev.cityId] = (statsTracker.yearsInCity[prev.cityId] ?? 0) + 1;

  // 1. Macro economic environment & KORAN EKONOMI
  const shockRoll = rand();
  const macroTemplate =
    shockRoll < 0.16
      ? MACRO_SHOCK_TEMPLATES[0]
      : shockRoll < 0.34
      ? MACRO_SHOCK_TEMPLATES[1]
      : shockRoll < 0.48
      ? MACRO_SHOCK_TEMPLATES[2]
      : shockRoll < 0.56
      ? MACRO_SHOCK_TEMPLATES[3]
      : shockRoll < 0.74
      ? MACRO_SHOCK_TEMPLATES[4]
      : MACRO_SHOCK_TEMPLATES[5];

  const currentMacroShock = { ...macroTemplate, year: nextYear };
  const ihsgIndex = Math.max(
    3200,
    Math.round(prev.ihsgIndex * (1 + (currentMacroShock.ihsgDeltaPct + (rand() * 6 - 3)) / 100))
  );
  const inflationPct = currentMacroShock.inflationPct;

  if (nextAge >= 18 && macroTemplate.id !== 'steady_growth') {
    news.unshift({
      id: `news_${nextYear}`,
      year: nextYear,
      age: nextAge,
      tag: { id: 'KORAN EKONOMI', en: 'ECONOMY DESK' },
      headline: currentMacroShock.headline,
      body: currentMacroShock.summary,
    });
  }

  // 2. Annual cashflow (allowance for schoolkids, salary, pension, businesses, rental, living costs, KPR, debt interest)
  const payslip = computePayslip(prev);
  const bg = getFamilyBackgroundById(prev.familyBackgroundId);
  const annualAllowance =
    nextAge >= 6 && nextAge <= 17
      ? Math.max(600_000, Math.min(4_800_000, Math.round(bg.parentIncomeMonthly * 0.08 * 12)))
      : 0;

  const annualIncome =
    annualAllowance +
    payslip.netMonthly * 12 +
    prev.businesses.reduce((s, b) => s + Math.max(0, b.monthlyRevenue - b.monthlyExpense) * 12, 0) +
    prev.properties.reduce((s, p) => s + p.rentalMonthlyIncome * 12, 0) +
    (retired ? pensionMonthly * 12 : 0);

  let annualExpenses =
    (payslip.estimatedLivingCost + payslip.kprAndDebtCost + payslip.insuranceAndPetCost) * 12;

  // Tuition costs if currently in S2 (unless LPDP)
  if (education.inS2 && !education.lpdpAwardee) {
    annualExpenses += 22_000_000;
  }

  // Debt interest compounding
  if (pinjolDebt > 0) {
    const interest = Math.round(pinjolDebt * 0.55);
    pinjolDebt += interest;
    primary.stress = clamp(primary.stress + 6);
    diaryEntries.push({
      id: `d_pinjol_${nextAge}`,
      age: nextAge,
      year: nextYear,
      category: 'warning',
      title: { id: 'Bunga Pinjol Membengkak', en: 'Predatory Loan Interest Compounds' },
      body: {
        id: `Total utang pinjol kini ${formatIdr(pinjolDebt)}. Lunasi segera dari tab Aset sebelum menggerus hidupmu.`,
        en: `Pinjol debt has swollen to ${formatIdr(pinjolDebt)}. Pay it down in Assets ASAP.`,
      },
    });
  }
  if (paylaterDebt > 0) {
    paylaterDebt = Math.round(paylaterDebt * 1.18);
  }

  cash += annualIncome - annualExpenses;
  if (annualIncome > 0) {
    ledgerEntries.push({
      id: `led_inc_${nextYear}_${nextAge}`,
      age: nextAge,
      year: nextYear,
      amount: Math.round(annualIncome),
      category: 'income',
      label: annualAllowance > 0 && annualIncome === annualAllowance
        ? { id: `Uang jajan tahunan (${nextYear})`, en: `Annual pocket allowance (${nextYear})` }
        : { id: `Pemasukan tahunan (${nextYear})`, en: `Annual income (${nextYear})` },
    });
  }
  if (annualExpenses > 0) {
    ledgerEntries.push({
      id: `led_exp_${nextYear}_${nextAge}`,
      age: nextAge,
      year: nextYear,
      amount: -Math.round(annualExpenses),
      category: 'living',
      label: { id: `Biaya hidup, cicilan & pemeliharaan (${nextYear})`, en: `Living, upkeep & installments (${nextYear})` },
    });
  }

  // 3. Investments valuation + recurring auto-invest
  const holdings = { ...prev.holdings };
  const marketMultipliers = { ...prev.marketMultipliers };
  const marketPriceHistory = { ...prev.marketPriceHistory };
  let investmentDelta = 0;

  for (const inst of INVESTMENT_INSTRUMENTS) {
    const shockMult = currentMacroShock.sectorMultipliers[inst.risk];
    const noise = (rand() - 0.5) * 2 * inst.volatility;
    const annualReturn = inst.expectedAnnualReturn + noise + (shockMult - 1.05);
    const boundedMult = Math.max(0.28, 1 + annualReturn);
    const prevMult = marketMultipliers[inst.id] ?? 1;
    const nextMult = Math.max(0.15, prevMult * boundedMult);
    marketMultipliers[inst.id] = nextMult;

    const hist = [...(marketPriceHistory[inst.id] ?? [inst.basePrice]), Math.round(inst.basePrice * nextMult)].slice(-14);
    marketPriceHistory[inst.id] = hist;

    if (holdings[inst.id] && holdings[inst.id].currentValue > 0) {
      const oldVal = holdings[inst.id].currentValue;
      const newVal = Math.max(0, Math.round(oldVal * boundedMult));
      investmentDelta += newVal - oldVal;
      holdings[inst.id] = { ...holdings[inst.id], currentValue: newVal };
    }
  }

  // Execute monthly recurring Auto-Invest if enabled and cash permits
  if (prev.autoInvest.enabled && prev.autoInvest.monthlyAmount > 0 && nextAge >= 18) {
    const annualContribution = prev.autoInvest.monthlyAmount * 12;
    if (cash >= annualContribution + 2_000_000) {
      cash -= annualContribution;
      ledgerEntries.push({
        id: `led_auto_${nextYear}_${nextAge}`,
        age: nextAge,
        year: nextYear,
        amount: -annualContribution,
        category: 'invest',
        label: { id: 'Pembelian otomatis portofolio', en: 'Recurring auto-invest contribution' },
      });
      const weights = getAutoInvestWeights(prev.autoInvest.profile, prev.autoInvest.customWeights);
      const totalWeight = Object.values(weights).reduce((a, b) => a + b, 0) || 100;
      for (const [instId, w] of Object.entries(weights)) {
        if (w <= 0) continue;
        const alloc = Math.round((annualContribution * w) / totalWeight);
        const cur = holdings[instId] ?? { instrumentId: instId, costBasis: 0, currentValue: 0 };
        holdings[instId] = {
          instrumentId: instId,
          costBasis: cur.costBasis + alloc,
          currentValue: cur.currentValue + alloc,
        };
      }
      if (prev.autoInvest.autoRebalance) {
        const totalPorto = Object.values(holdings).reduce((s, h) => s + h.currentValue, 0);
        if (totalPorto > 0) {
          for (const [instId, w] of Object.entries(weights)) {
            if (w <= 0) continue;
            const target = Math.round((totalPorto * w) / totalWeight);
            const cur = holdings[instId] ?? { instrumentId: instId, costBasis: 0, currentValue: 0 };
            holdings[instId] = { ...cur, currentValue: target };
          }
        }
      }
    }
  }

  // 4. Properties appreciation & KPR amortization + Business valuation refresh
  const properties = prev.properties.map((p) => {
    const def = PROPERTIES_CATALOG.find((x) => x.id === p.propertyId);
    const app = def?.annualAppreciation ?? 0.06;
    const rateCutBoost = currentMacroShock.id === 'rate_cut_expansion' ? 0.025 : 0;
    return {
      ...p,
      marketValue: Math.round(p.marketValue * (1 + app + rateCutBoost)),
      kprRemainingMonths: p.isKpr ? Math.max(0, p.kprRemainingMonths - 12) : 0,
      isKpr: p.isKpr && p.kprRemainingMonths > 12,
    };
  });

  const businesses = prev.businesses.map((b) => {
    const annualProfit = Math.max(8_000_000, (b.monthlyRevenue - b.monthlyExpense) * 12);
    const rep = b.reputation ?? 65;
    const growthDrift = 0.96 + (rep / 100) * 0.1 + (rand() * 0.06 - 0.03);
    const nextRev = Math.max(b.monthlyExpense + 500_000, Math.round(b.monthlyRevenue * growthDrift));
    return {
      ...b,
      monthlyRevenue: nextRev,
      valuation: Math.max(60_000_000, Math.round(annualProfit * (2.6 + b.level * 0.75) * (0.85 + rep / 200))),
      upgradedThisYear: false,
    };
  });

  // Expire gadgets
  const gadgets = prev.gadgets.filter((g) => nextAge <= g.expiresAge);
  const hasLaptop = gadgets.some((g) => g.kind === 'laptop');

  // 5. Weekly Schedule effects & Burnout (strictly Age 12+)
  const totalScheduled =
    nextAge >= 12 ? prev.schedule.courses + prev.schedule.friends + prev.schedule.sideHustle : 0;
  const sleepDeficit = nextAge >= 12 ? Math.max(0, 12 - prev.schedule.sleep) : 0;
  const burnoutRisk = clamp(
    prev.burnoutRisk * 0.55 + Math.max(0, totalScheduled - 18) * 2.4 + sleepDeficit * 3.5 + (job ? 10 : 0)
  );

  const courseDef = WEEKLY_COURSES.find((c) => c.id === prev.schedule.selectedCourseId);
  if (nextAge >= 12 && prev.schedule.courses > 0 && courseDef) {
    if (cash >= courseDef.annualCost) {
      cash -= courseDef.annualCost;
      if (courseDef.annualCost > 0) {
        annualExpenses += courseDef.annualCost;
        ledgerEntries.push({
          id: `led_course_${nextYear}_${nextAge}`,
          age: nextAge,
          year: nextYear,
          amount: -courseDef.annualCost,
          category: 'education',
          label: { id: `Kursus: ${courseDef.name.id}`, en: `Course: ${courseDef.name.en}` },
        });
      }
      const mult = hasLaptop ? 1.25 : 1;
      const xpGain = Math.round(prev.schedule.courses * 4.5 * mult);
      if (courseDef.targetSkill) {
        skills = addSkillXp(skills, courseDef.targetSkill, xpGain);
      }
      if (courseDef.targetAttr) {
        secondary[courseDef.targetAttr] = clamp(
          secondary[courseDef.targetAttr] + Math.round(prev.schedule.courses * 0.45 * mult)
        );
      }
      primary.smarts = clamp(primary.smarts + 1);
    }
  }
  if (prev.schedule.friends >= 6) {
    primary.happiness = clamp(primary.happiness + 3);
    secondary.network = clamp(secondary.network + 2);
  }
  if (prev.schedule.sleep >= 14) {
    primary.health = clamp(primary.health + 2);
    primary.stress = clamp(primary.stress - 5);
  }
  if (prev.schedule.sideHustle > 0 && nextAge >= 16) {
    const hustleGain = Math.round(prev.schedule.sideHustle * 650_000 * (hasLaptop ? 1.5 : 1));
    cash += hustleGain;
    primary.stress = clamp(primary.stress + Math.round(prev.schedule.sideHustle * 0.6));
  }

  // 6. Education progression
  if (nextAge === 6 && education.tier === 'none') {
    education = {
      ...education,
      tier: 'sd',
      schoolName: `SD Negeri 01 ${getCityById(prev.cityId).name}`,
    };
    diaryEntries.push({
      id: `d_sd_${nextAge}`,
      age: nextAge,
      year: nextYear,
      category: 'school',
      title: { id: 'Hari Pertama Masuk SD!', en: 'First Day of Elementary School!' },
      body: { id: 'Seragam merah-putih masih kebesaran sedikit, tas barumu berbau plastik segar.', en: 'Your red-and-white uniform is slightly oversized and your backpack smells brand new.' },
    });
  } else if (nextAge === 12 && education.tier === 'sd') {
    education = {
      ...education,
      tier: 'smp',
      schoolName: `SMP Negeri 1 ${getCityById(prev.cityId).name}`,
    };
    diaryEntries.push({
      id: `d_smp_${nextAge}`,
      age: nextAge,
      year: nextYear,
      category: 'school',
      title: { id: 'Naik ke SMP (Putih Biru)', en: 'Started Junior High School' },
      body: { id: 'Dunia mulai terasa lebih luas—teman baru, tugas baru, dan rasa ingin tahu baru.', en: 'The world widens—new friends, tougher subjects, bigger curiosity.' },
    });
  } else if (nextAge >= 15 && education.tier === 'smp') {
    education = {
      ...education,
      tier: 'sma',
      schoolName: `SMA Negeri 1 ${getCityById(prev.cityId).name}`,
    };
  } else if (nextAge === 19 && flags.enrolled_uni && education.tier === 'sma') {
    const major = UNIVERSITY_MAJORS.find((m) => m.id === education.majorId) ?? UNIVERSITY_MAJORS[0];
    education = {
      ...education,
      tier: 's1',
      majorId: major.id,
      schoolName: education.schoolName.includes('Universitas') ? education.schoolName : `Universitas Nusantara ${getCityById(prev.cityId).name}`,
    };
  }
  if (education.inS2) {
    const rem = education.s2YearsLeft - 1;
    if (rem <= 0) {
      education = {
        ...education,
        tier: 's2',
        inS2: false,
        s2YearsLeft: 0,
        degreeSuffix: education.degreeSuffix ? `${education.degreeSuffix}, M.M.` : 'M.M.',
      };
      primary.smarts = clamp(primary.smarts + 6);
      secondary.intellect = clamp(secondary.intellect + 8);
      diaryEntries.push({
        id: `d_s2_grad_${nextAge}`,
        age: nextAge,
        year: nextYear,
        category: 'milestone',
        title: { id: 'Wisuda Pascasarjana (S2)!', en: 'Master’s Degree Graduation!' },
        body: { id: 'Bertahun-tahun begadang kuliah malam akhirnya terbayar dengan toga S2.', en: 'Years of night classes culminate in your Master’s hood.' },
      });
    } else {
      education = { ...education, s2YearsLeft: rem };
    }
  }

  // 7. Job tenure, auto-promotion check & Age 58 Retirement
  if (job) {
    job = {
      ...job,
      tenureYears: job.tenureYears + 1,
      memoDoneThisYear: false,
      raiseAskedThisYear: false,
      ministerAgendaDoneThisYear: false,
    };
    // Natural promotion if tenure & performance strong
    if (!job.isMinister && job.level < 5 && job.tenureYears > 0 && job.tenureYears % 3 === 0) {
      const track = getCareerTrackById(job.trackId);
      const nextRank = track.ranks.find((rk) => rk.level === job!.level + 1);
      if (nextRank && (primary.smarts >= 55 || skills.leadership.level >= 2 || rand() < 0.6)) {
        job = {
          ...job,
          level: nextRank.level,
          title: nextRank.title,
          baseSalary: nextRank.baseSalary,
          allowance: nextRank.allowance,
        };
        primary.happiness = clamp(primary.happiness + 6);
        diaryEntries.push({
          id: `d_promo_${nextAge}`,
          age: nextAge,
          year: nextYear,
          category: 'work',
          title: { id: `Naik Jabatan: ${nextRank.title.id}!`, en: `Promoted to ${nextRank.title.en}!` },
          body: {
            id: `Gaji pokok barumu ${formatIdr(nextRank.baseSalary)}/bln di ${job.organization}.`,
            en: `New base pay ${formatIdr(nextRank.baseSalary)}/mo at ${job.organization}.`,
          },
        });
      }
    }

    // Minister term ends after 5 years gracefully
    if (job.isMinister && nextAge >= 56) {
      diaryEntries.push({
        id: `d_min_end_${nextAge}`,
        age: nextAge,
        year: nextYear,
        category: 'milestone',
        title: { id: 'Purna Tugas Sebagai Menteri Kabinet', en: 'Completed Cabinet Minister Term' },
        body: { id: 'Lima tahun masa bakti di kabinet selesai dengan catatan terhormat.', en: 'Five years of national cabinet service conclude with distinction.' },
      });
      job = { ...job, isMinister: false };
    }

    // Mandatory / graceful retirement at Age 58
    if (nextAge >= 58 && !retired) {
      retired = true;
      pensionMonthly = Math.max(
        4_500_000,
        Math.round((job.baseSalary + job.allowance) * (job.isPns ? 0.45 : 0.3))
      );
      keepsakes.push({
        id: `ks_pensiun_${nextYear}`,
        age: nextAge,
        year: nextYear,
        kind: 'sk_pensiun',
        title: { id: 'SK Pensiun · Purnabakti', en: 'Official Retirement Decree' },
        subtitle: { id: `${job.title.id} · ${job.organization}`, en: `${job.title.en} · ${job.organization}` },
        stampText: 'PURNA',
        detailLines: [
          { id: `Uang pensiun bulanan: ${formatIdr(pensionMonthly)}/bln`, en: `Monthly pension: ${formatIdr(pensionMonthly)}/mo` },
          { id: 'Pagi kini bebas; usaha mandiri tetap terbuka.', en: 'Mornings are yours; side businesses remain open.' },
        ],
      });
      diaryEntries.push({
        id: `d_retire_${nextAge}`,
        age: nextAge,
        year: nextYear,
        category: 'milestone',
        title: { id: 'Memasuki Masa Pensiun (Usia 58)', en: 'Entered Retirement (Age 58)' },
        body: {
          id: `Selamat purnabakti! Uang pensiun ${formatIdr(pensionMonthly)}/bln mulai masuk rutin. Tombol LONCAT kini tersedia.`,
          en: `Happy retirement! ${formatIdr(pensionMonthly)}/mo pension begins. The SKIP button is now unlocked.`,
        },
      });
      job = null;
    }
  } else if (nextAge === 58 && !retired) {
    retired = true;
    pensionMonthly = Math.max(pensionMonthly, 3_500_000);
  }

  // 8. Age NPCs, Pets & Relationships
  const people: LifePerson[] = prev.people.map((p) => {
    if (!p.alive) return { ...p, interactedCountThisYear: 0, sickThisYear: false };
    const newPAge = p.age + 1;
    let alive = true;
    let sickThisYear = false;

    if (newPAge >= 74 && rand() < (newPAge - 70) * 0.045) {
      alive = false;
      primary.happiness = clamp(primary.happiness - 14);
      primary.stress = clamp(primary.stress + 8);
      diaryEntries.push({
        id: `d_pass_${p.id}_${nextAge}`,
        age: nextAge,
        year: nextYear,
        category: 'people',
        title: { id: `${p.name} Berpulang dengan Tenang`, en: `${p.name} Passed Away Peacefully` },
        body: {
          id: `Di usia ${newPAge} tahun, ${p.name} meninggalkan kenangan hangat yang selalu kamu simpan.`,
          en: `At age ${newPAge}, ${p.name} leaves behind memories you will carry forever.`,
        },
      });
      // Parents leave modest inheritance
      if (p.role === 'parent') {
        const inherit = Math.round(p.monthlyIncome * 18);
        if (inherit > 0) {
          cash += inherit;
          diaryEntries.push({
            id: `d_inh_${p.id}_${nextAge}`,
            age: nextAge,
            year: nextYear,
            category: 'money',
            title: { id: `Warisan Keluarga dari ${p.name}`, en: `Family Inheritance from ${p.name}` },
            body: { id: `Menerima bagian warisan sebesar ${formatIdr(inherit)}.`, en: `Received inheritance share of ${formatIdr(inherit)}.` },
          });
        }
      }
    } else if (newPAge >= 60 && rand() < 0.14) {
      sickThisYear = true;
    }

    // Children grow into adult careers!
    let occupation = p.occupation;
    let monthlyIncome = p.monthlyIncome;
    if (p.role === 'child') {
      if (newPAge === 6) occupation = { id: 'Siswa SD', en: 'Elementary Student' };
      else if (newPAge === 15) occupation = { id: 'Siswa SMA', en: 'High School Student' };
      else if (newPAge === 19) occupation = { id: 'Mahasiswa', en: 'University Student' };
      else if (newPAge === 23) {
        occupation = { id: 'Analis & Profesional Muda', en: 'Young Professional' };
        monthlyIncome = 12_000_000;
      } else if (newPAge === 32) {
        occupation = { id: 'Manajer · Menikah', en: 'Manager · Married' };
        monthlyIncome = 28_000_000;
      }
    }

    // Wedding anniversary keepsakes
    if (p.role === 'partner' && p.relationshipStage === 'married' && p.marriedYear) {
      const yrs = nextYear - p.marriedYear;
      if ([5, 10, 25, 40].includes(yrs)) {
        keepsakes.push({
          id: `ks_anniv_${yrs}_${nextYear}`,
          age: nextAge,
          year: nextYear,
          kind: 'anniversary',
          title: { id: `Hari Jadi Pernikahan ke-${yrs}`, en: `${yrs}th Wedding Anniversary` },
          subtitle: { id: `Bersama ${p.name} · ${nextYear}`, en: `With ${p.name} · ${nextYear}` },
          stampText: `${yrs} TH`,
          detailLines: [{ id: 'Satu foto polaroid baru terselip di album keluarga.', en: 'Another polaroid tucked into the family album.' }],
        });
      }
    }

    return {
      ...p,
      age: newPAge,
      alive,
      sickThisYear,
      occupation,
      monthlyIncome,
      interactedCountThisYear: 0,
      expression: sickThisYear ? 'sad' : p.bond >= 75 ? 'happy' : p.bond <= 30 ? 'worried' : 'neutral',
    };
  });

  const pets = prev.pets.map((pet) => {
    if (!pet.alive) return pet;
    const petYears = nextAge - pet.adoptedAge;
    if (petYears >= 13 && rand() < 0.35) {
      primary.happiness = clamp(primary.happiness - 6);
      diaryEntries.push({
        id: `d_pet_${pet.id}_${nextAge}`,
        age: nextAge,
        year: nextYear,
        category: 'people',
        title: { id: `Selamat Jalan, ${pet.name}`, en: `Goodbye, ${pet.name}` },
        body: { id: `${pet.name} menemanimu selama ${petYears} tahun penuh kasih.`, en: `${pet.name} stood by you for ${petYears} joyful years.` },
      });
      return { ...pet, alive: false };
    }
    return pet;
  });

  // 9. Health, Aging & Stress Sources
  const stressSources: { label: LocalizedText; amount: number }[] = [];
  if (job) stressSources.push({ label: { id: 'Tuntutan pekerjaan & tenggat', en: 'Work deadlines & load' }, amount: 18 });
  if (burnoutRisk > 55) stressSources.push({ label: { id: 'Jadwal mingguan terlalu padat (Burnout)', en: 'Overpacked weekly schedule (Burnout)' }, amount: 22 });
  if (pinjolDebt > 0 || paylaterDebt > 0) stressSources.push({ label: { id: 'Beban cicilan & bunga utang', en: 'Debt & interest pressure' }, amount: 28 });
  if (people.some((p) => p.alive && p.sickThisYear)) stressSources.push({ label: { id: 'Mengurus keluarga yang sakit', en: 'Caring for sick family' }, amount: 16 });

  let sickCondition: LocalizedText | null = null;
  if (burnoutRisk > 72) {
    primary.health = clamp(primary.health - 6);
    primary.stress = clamp(primary.stress + 8);
    sickCondition = { id: 'Kelelahan Kronis / Burnout', en: 'Chronic Fatigue / Burnout' };
  } else if (nextAge >= 45) {
    const agingDrain = nextAge >= 70 ? 5 : nextAge >= 60 ? 3 : 1;
    primary.health = clamp(primary.health - agingDrain);
    if (rand() < 0.12) {
      sickCondition = { id: 'Hipertensi & Asam Urat Ringan', en: 'Mild Hypertension & Fatigue' };
    }
  } else {
    primary.stress = clamp(primary.stress - 2);
  }

  // Natural passing check (Age 72+ or Health <= 0)
  let isDead = false;
  let causeOfDeath: LocalizedText | null = null;
  if (primary.health <= 0) {
    isDead = true;
    causeOfDeath = { id: 'Komplikasi kesehatan & kelelahan panjang', en: 'Health complications & exhaustion' };
  } else if (nextAge >= 72) {
    const deathChance = (nextAge - 71) * 0.065 + Math.max(0, (55 - primary.health) * 0.006);
    if (nextAge >= 88 || rand() < deathChance) {
      isDead = true;
      causeOfDeath = { id: 'Berpulang dengan tenang di usia senja', en: 'Passed away peacefully in old age' };
    }
  }

  // Next-year preview hint
  let nextYearPreview: LocalizedText | null = null;
  if (!isDead) {
    if (nextAge === 14) nextYearPreview = { id: 'Tahun depan usia 15: bersiap untuk TKA & seleksi SMA!', en: 'Next year (Age 15): TKA exam & high school admissions!' };
    else if (nextAge === 16) nextYearPreview = { id: 'Tahun depan usia 17: KTP pertama & Ujian SIM C menanti!', en: 'Next year (Age 17): First ID card & SIM C license exam!' };
    else if (nextAge === 20 && education.tier === 's1') nextYearPreview = { id: 'Tahun depan waktunya Sidang Skripsi S1!', en: 'Next year: University Thesis Defense!' };
    else if (nextAge === 57 && !retired) nextYearPreview = { id: 'Tahun depan memasuki usia pensiun (58). Pastikan portofoliomu siap!', en: 'Retiring next year at 58. Review your portfolio & cashflow!' };
  }

  const nextState: LifeState = {
    ...prev,
    age: nextAge,
    currentYear: nextYear,
    cash: Math.round(cash),
    pinjolDebt: Math.round(pinjolDebt),
    paylaterDebt: Math.round(paylaterDebt),
    primary,
    secondary,
    skills,
    burnoutRisk,
    stressSources,
    education,
    job,
    retired,
    pensionMonthly,
    businesses,
    holdings,
    marketMultipliers,
    marketPriceHistory,
    properties,
    gadgets,
    currentMacroShock,
    ihsgIndex,
    inflationPct,
    people,
    pets,
    flags,
    keepsakes,
    ledger: [...ledgerEntries, ...(prev.ledger ?? [])].slice(0, 80),
    news: news.slice(0, 30),
    sickCondition,
    simFailedThisYear: { simC: false, simA: false },
    certTakenThisYear: false,
    sportDoneThisYear: false,
    lifestyleDoneThisYear: false,
    retirementActivityDoneThisYear: false,
    toddlerActivityDoneThisYear: false,
    piggyBankCountedThisYear: false,
    sideHustleRoundsThisYear: 0,
    shadyShortcutDoneThisYear: false,
    temuSapaLeftThisYear: 2,
    lastYearFinancialSummary: {
      income: Math.round(annualIncome),
      expenses: Math.round(annualExpenses),
      investmentDelta: Math.round(investmentDelta),
    },
    nextYearPreview,
    isDead,
    causeOfDeath,
    statsTracker,
  };

  // Record Net Worth snapshot
  const nw = computeNetWorth(nextState);
  nextState.statsTracker.highestNetWorth = Math.max(nextState.statsTracker.highestNetWorth, nw.total);
  nextState.statsTracker.lowestHealth = Math.min(nextState.statsTracker.lowestHealth, nextState.primary.health);
  nextState.netWorthHistory = [
    ...prev.netWorthHistory,
    {
      age: nextAge,
      year: nextYear,
      cash: nw.cash,
      investments: nw.investments,
      property: nw.property,
      otherAssets: nw.otherAssets,
      debt: nw.debt,
    },
  ];

  // Check newly earned stamps
  const newStamps = evaluateNewStamps(nextState);
  if (newStamps.length > 0) {
    nextState.stamps = [...nextState.stamps, ...newStamps.map((s) => s.id)];
    for (const st of newStamps) {
      diaryEntries.push({
        id: `d_stamp_${st.id}_${nextAge}`,
        age: nextAge,
        year: nextYear,
        category: 'milestone',
        title: { id: `Stempel Baru: ${st.name.id}`, en: `New Stamp: ${st.name.en}` },
        body: st.description,
      });
    }
  }

  // Death diary entry vs yearly event generation
  if (isDead) {
    diaryEntries.unshift({
      id: `d_death_${nextAge}`,
      age: nextAge,
      year: nextYear,
      category: 'warning',
      title: { id: `Berpulang di Usia ${nextAge} Tahun`, en: `Passed Away at Age ${nextAge}` },
      body: {
        id: 'Doa, bunga, dan cerita hangat memenuhi satu gang. Seluruh perjalanan hidupmu kini tersimpan di arsip.',
        en: 'Prayers, flowers, and warm stories fill the street. Your entire life archive is now ready.',
      },
    });
    if (nextState.usedPinjolEver && nextState.pinjolAge) {
      nextState.regretNote = {
        id: `Pernah menyentuh pinjol di usia ${nextState.pinjolAge}`,
        en: `Touching predatory pinjol debt at age ${nextState.pinjolAge}`,
      };
    } else if (nextState.criminalRecordSkck) {
      nextState.regretNote = {
        id: 'Mengambil jalan pintas yang sempat mencederai integritas',
        en: 'Taking a risky shortcut that scarred your record',
      };
    } else if (nextState.people.every((p) => p.role !== 'partner')) {
      nextState.regretNote = {
        id: 'Terlalu sibuk sampai lupa memberi ruang untuk pasangan hidup',
        en: 'Staying too busy to make room for a life partner',
      };
    } else {
      nextState.regretNote = {
        id: 'Hampir tak ada penyesalan besar—hanya berharap punya lebih banyak Minggu santai bersama keluarga',
        en: 'Few regrets—only wishing for a few more slow Sundays with family',
      };
    }
    nextState.eventQueue = [];
    nextState.activeEvent = null;
  } else {
    const generated = generateYearlyEvents(nextState, rand);
    nextState.eventQueue = generated;
    nextState.activeEvent = null;

    if (diaryEntries.length === 0) {
      diaryEntries.push({
        id: `d_yr_${nextAge}`,
        age: nextAge,
        year: nextYear,
        category: 'life',
        title: { id: `Usia ${nextAge} · Tahun ${nextYear}`, en: `Age ${nextAge} · Year ${nextYear}` },
        body:
          annualIncome > 0
            ? {
                id: `Menjalani tahun dengan pemasukan ${formatIdr(annualIncome)} dan kekayaan bersih ${formatIdr(nw.total)}.`,
                en: `Earned ${formatIdr(annualIncome)} this year with net worth at ${formatIdr(nw.total)}.`,
              }
            : {
                id: `Satu tahun bertambah di ${getCityById(nextState.cityId).name}.`,
                en: `Another year older in ${getCityById(nextState.cityId).name}.`,
              },
      });
    }
  }

  nextState.diary = [...diaryEntries, ...prev.diary].slice(0, 450);
  nextState.yearlyChecklist = buildYearlyChecklist(nextState);
  return nextState;
}

export function skipQuietYears(prev: LifeState): LifeState {
  let state = prev;
  for (let i = 0; i < 5; i += 1) {
    if (state.isDead) break;
    state = advanceOneYear(state);
    if (state.eventQueue.length > 0 || state.isDead) break;
  }
  return state;
}

export function resolveEventChoice(
  prev: LifeState,
  event: LifeEventModalData,
  choice: EventChoice,
  communityPct: number
): LifeState {
  // STRICT FINANCIAL GUARD: never allow choosing a paid option without sufficient cash
  if (choice.costCash && choice.costCash > 0 && prev.cash < choice.costCash) {
    return prev;
  }

  let checkpoints = prev.checkpoints;
  if (event.isTurningPoint) {
    checkpoints = [createCheckpointSnapshot(prev, event.title, choice.label), ...prev.checkpoints].slice(0, 60);
  }

  const eff = choice.effects;
  const primary = { ...prev.primary };
  const secondary = { ...prev.secondary };
  let skills = { ...prev.skills };
  const deltas: string[] = [];

  if (eff.primary) {
    for (const [k, v] of Object.entries(eff.primary)) {
      if (typeof v === 'number') {
        const key = k as keyof typeof primary;
        primary[key] = clamp(primary[key] + v);
        deltas.push(`${v > 0 ? '+' : ''}${v} ${k}`);
      }
    }
  }
  if (eff.secondary) {
    for (const [k, v] of Object.entries(eff.secondary)) {
      if (typeof v === 'number') {
        const key = k as keyof typeof secondary;
        secondary[key] = clamp(secondary[key] + v);
      }
    }
  }
  if (eff.skillXp) {
    for (const [k, v] of Object.entries(eff.skillXp)) {
      if (typeof v === 'number') {
        skills = addSkillXp(skills, k as SkillKey, v);
      }
    }
  }

  // STRICT CASH DEDUCTION: deduct costCash once without double-subtracting when cashDelta already equals -costCash
  const costDeduct =
    choice.costCash && choice.costCash > 0
      ? eff.cashDelta !== undefined && eff.cashDelta < 0 && Math.abs(eff.cashDelta) === choice.costCash
        ? 0
        : choice.costCash
      : 0;
  let netCashDelta = (eff.cashDelta ?? 0) - costDeduct;

  // Apply living business updates or Startup Acquisition Exit!
  let businesses = prev.businesses;
  if (eff.businessUpdate) {
    const bu = eff.businessUpdate;
    if (bu.exitSellPrice && bu.exitSellPrice > 0) {
      netCashDelta += bu.exitSellPrice;
      businesses = prev.businesses.filter((b) => b.id !== bu.businessId && b.businessId !== bu.businessId);
    } else {
      businesses = prev.businesses.map((b) => {
        if (b.id !== bu.businessId && b.businessId !== bu.businessId) return b;
        const nextRev = bu.revenueMult ? Math.max(b.monthlyExpense + 500_000, Math.round(b.monthlyRevenue * bu.revenueMult)) : b.monthlyRevenue;
        const nextRep = clamp((b.reputation ?? 65) + (bu.reputationDelta ?? 0));
        const annualProfit = Math.max(8_000_000, (nextRev - b.monthlyExpense) * 12);
        return {
          ...b,
          monthlyRevenue: nextRev,
          reputation: nextRep,
          valuation: Math.max(60_000_000, Math.round(annualProfit * (2.6 + b.level * 0.75) * (0.85 + nextRep / 200))),
        };
      });
    }
  }

  const cash = prev.cash + netCashDelta;
  if (netCashDelta !== 0) {
    deltas.push(`${netCashDelta > 0 ? '+' : ''}${formatIdr(netCashDelta)}`);
  }

  const ledgerCategory: FinancialLedgerEntry['category'] = eff.businessUpdate?.exitSellPrice
    ? 'business'
    : netCashDelta > 0
    ? 'income'
    : 'purchase';

  const nextLedger: FinancialLedgerEntry[] =
    netCashDelta !== 0
      ? [
          {
            id: `led_ev_${event.id}_${Date.now()}`,
            age: prev.age,
            year: prev.currentYear,
            amount: Math.round(netCashDelta),
            category: ledgerCategory,
            label: choice.label,
          },
          ...(prev.ledger ?? []),
        ].slice(0, 80)
      : prev.ledger ?? [];

  const pinjolDebt = Math.max(0, prev.pinjolDebt + (eff.pinjolDelta ?? 0));
  const paylaterDebt = Math.max(0, prev.paylaterDebt + (eff.paylaterDelta ?? 0));
  const usedPinjolEver = prev.usedPinjolEver || Boolean(choice.isPinjol);
  const pinjolAge = prev.pinjolAge ?? (choice.isPinjol ? prev.age : undefined);

  const people = prev.people.map((p) => {
    if (!p.alive) return p; // NEVER mutate deceased NPCs in live event interactions
    let bond = p.bond;
    if (eff.bondDeltaAll) bond = clamp(bond + eff.bondDeltaAll);
    if (eff.bondDeltaRole && p.role === eff.bondDeltaRole.role) bond = clamp(bond + eff.bondDeltaRole.delta);
    const memories =
      eff.memoryNote && eff.bondDeltaRole && p.role === eff.bondDeltaRole.role
        ? [{ age: prev.age, year: prev.currentYear, text: eff.memoryNote }, ...p.memories]
        : p.memories;

    // Active Parenting updates -> directly shapes Gen 2 Heir!
    if (eff.childUpdate && p.id === eff.childUpdate.childId && p.role === 'child') {
      const nextGrades = clamp((p.childGrades ?? 78) + (eff.childUpdate.gradesDelta ?? 0));
      const existingTraits = p.childEmergingTraits ?? [];
      const nextTraits: TraitId[] =
        eff.childUpdate.addTrait && !existingTraits.includes(eff.childUpdate.addTrait)
          ? [...existingTraits, eff.childUpdate.addTrait].slice(-3)
          : existingTraits;
      return {
        ...p,
        bond,
        memories,
        childGrades: nextGrades,
        childParentingStyle: eff.childUpdate.parentingStyle ?? p.childParentingStyle,
        childEmergingTraits: nextTraits,
      };
    }
    return { ...p, bond, memories };
  });

  const flags: Record<string, boolean | number | string> = { ...prev.flags };
  if (eff.setFlag) {
    for (const [fk, fv] of Object.entries(eff.setFlag)) {
      if (fv !== undefined) flags[fk] = fv;
    }
  }
  let job = prev.job;
  if (flags.become_minister && (!job || !job.isMinister)) {
    job = {
      trackId: 'pns',
      title: { id: 'Menteri Komunikasi dan Digital', en: 'Minister of Communications & Digital' },
      organization: 'Kabinet Republik Indonesia',
      level: 5,
      baseSalary: 19_000_000,
      allowance: 85_000_000,
      isPns: true,
      isMinister: true,
      ministryName: { id: 'Kementerian Komunikasi & Digital', en: 'Ministry of Digital Affairs' },
      publicImage: 64,
      ministerAgendaDoneThisYear: false,
      tenureYears: 0,
      memoDoneThisYear: false,
      raiseAskedThisYear: false,
      nik: `RI-MIN-${prev.birthYear}`,
    };
  }

  const certificates: CertificateId[] =
    eff.grantCert && !prev.certificates.includes(eff.grantCert)
      ? [...prev.certificates, eff.grantCert]
      : prev.certificates;

  const keepsakes = eff.keepsake
    ? [
        ...prev.keepsakes,
        {
          ...eff.keepsake,
          id: `ks_${event.id}_${Date.now()}`,
          age: prev.age,
          year: prev.currentYear,
        },
      ]
    : prev.keepsakes;

  const diary: DiaryEntry[] = [
    {
      id: `d_ev_${event.id}_${Date.now()}`,
      age: prev.age,
      year: prev.currentYear,
      category: event.cardKind === 'NOTA DANA' || event.cardKind === 'TAGIHAN MENDADAK' ? 'money' : 'life',
      title: eff.diaryTitle ?? event.title,
      body: eff.outcomeText,
      deltaSummary: deltas.join(' · ') || undefined,
      turningPointCheckpointId: event.isTurningPoint ? checkpoints[0]?.id : undefined,
    },
    ...prev.diary,
  ];

  const statsTracker = { ...prev.statsTracker };
  if (choice.isPinjol || choice.isPaylater) statsTracker.impulsiveChoices += 1;
  else statsTracker.measuredChoices += 1;
  if (eff.bondDeltaAll || eff.bondDeltaRole) statsTracker.empathyChoices += 1;
  if (choice.isEmergencyFund) statsTracker.integrityChoices += 1;

  const seenEventIds = Array.from(new Set([...(prev.seenEventIds ?? []), event.id]));

  const nextState: LifeState = {
    ...prev,
    cash: Math.round(cash),
    pinjolDebt,
    paylaterDebt,
    usedPinjolEver,
    pinjolAge,
    ledger: nextLedger,
    primary,
    secondary,
    skills,
    businesses,
    people,
    flags,
    seenEventIds,
    job,
    certificates,
    keepsakes,
    checkpoints,
    diary,
    statsTracker,
    activeMiniGame: eff.triggerMiniGame ?? prev.activeMiniGame,
    activeEvent: eff.triggerMiniGame
      ? null
      : {
          ...event,
          resolvedOutcome: {
            choiceId: choice.id,
            choiceLabel: choice.label,
            text: eff.outcomeText,
            communityPct,
            deltas,
          },
        },
  };

  const newStamps = evaluateNewStamps(nextState);
  if (newStamps.length > 0) {
    nextState.stamps = [...nextState.stamps, ...newStamps.map((s) => s.id)];
  }
  nextState.yearlyChecklist = buildYearlyChecklist(nextState);
  return nextState;
}

export function applyMiniGameResult(prev: LifeState, result: MiniGameResult): LifeState {
  const req = prev.activeMiniGame;
  let cash = prev.cash;
  const primary = { ...prev.primary };
  const secondary = { ...prev.secondary };
  let skills = { ...prev.skills };
  const education = { ...prev.education };
  const licenses = { ...prev.licenses };
  const simFailedThisYear = { ...prev.simFailedThisYear };
  const certificates = [...prev.certificates];
  const holdings = { ...prev.holdings };
  let job = prev.job ? { ...prev.job } : null;
  let people = [...prev.people];
  let nextMiniGame = null as LifeState['activeMiniGame'];
  const keepsakes = [...prev.keepsakes];
  let certTakenThisYear = prev.certTakenThisYear;

  const statsTracker = {
    ...prev.statsTracker,
    miniGamesPlayed: prev.statsTracker.miniGamesPlayed + 1,
    miniGamesWon: prev.statsTracker.miniGamesWon + (result.passed ? 1 : 0),
  };

  let diaryTitle: LocalizedText = req?.title ?? { id: 'Hasil Tantangan', en: 'Challenge Result' };
  let diaryBody: LocalizedText = result.summary;

  switch (result.kind) {
    case 'bucket_allocator': {
      const alloc = result.bucketAlloc ?? { save: 50, family: 25, fun: 25 };
      const total = req?.totalAmount ?? 5_000_000;
      const saveAmt = Math.round((total * alloc.save) / 100);
      const familyAmt = Math.round((total * alloc.family) / 100);
      const funAmt = Math.max(0, total - saveAmt - familyAmt);

      if (req?.bucketVariant === 'allowance') {
        cash += saveAmt;
      } else {
        cash += Math.round(saveAmt * 0.4);
        const investPart = saveAmt - Math.round(saveAmt * 0.4);
        const curRdpu = holdings.rdpu ?? { instrumentId: 'rdpu', costBasis: 0, currentValue: 0 };
        holdings.rdpu = {
          instrumentId: 'rdpu',
          costBasis: curRdpu.costBasis + investPart,
          currentValue: curRdpu.currentValue + investPart,
        };
      }
      if (familyAmt > 0) {
        people = people.map((p) =>
          p.role === 'parent' && p.alive
            ? {
                ...p,
                bond: clamp(p.bond + Math.min(12, Math.round(alloc.family / 4))),
                memories: [
                  {
                    age: prev.age,
                    year: prev.currentYear,
                    text: { id: `Berbagi ${formatIdr(familyAmt)} dari rezeki tahun ini.`, en: `Shared ${formatIdr(familyAmt)} with family.` },
                  },
                  ...p.memories,
                ],
              }
            : p
        );
      }
      if (funAmt > 0) {
        primary.happiness = clamp(primary.happiness + Math.min(10, Math.round(alloc.fun / 6) + 1));
        primary.stress = clamp(primary.stress - 4);
      }
      secondary.discipline = clamp(secondary.discipline + (alloc.save >= 40 ? 6 : 2));
      diaryBody = {
        id: `Dibagi rapi: ${formatIdr(saveAmt)} tabungan/investasi · ${formatIdr(familyAmt)} keluarga · ${formatIdr(funAmt)} healing.`,
        en: `Allocated: ${formatIdr(saveAmt)} saved/invested · ${formatIdr(familyAmt)} family · ${formatIdr(funAmt)} fun.`,
      };
      break;
    }

    case 'trivia_17an': {
      const prize = result.score * 50_000;
      cash += prize;
      primary.smarts = clamp(primary.smarts + result.score * 2);
      primary.happiness = clamp(primary.happiness + (result.passed ? 5 : 2));
      diaryBody = {
        id: `Skor Cerdas Cermat ${result.score}/${result.maxScore}. Hadiah ${formatIdr(prize)} masuk celengan!`,
        en: `Trivia score ${result.score}/${result.maxScore}. Won ${formatIdr(prize)}!`,
      };
      break;
    }

    case 'tug_of_war': {
      if (result.passed) {
        cash += 50_000;
        primary.health = clamp(primary.health + 3);
        primary.happiness = clamp(primary.happiness + 5);
      } else {
        primary.health = clamp(primary.health + 1);
      }
      break;
    }

    case 'tka_exam': {
      const tkaPct = Math.round((result.score / Math.max(1, result.maxScore)) * 100);
      education.tkaScore = tkaPct;
      primary.smarts = clamp(primary.smarts + Math.round(tkaPct / 15));
      diaryBody = {
        id: `Nilai TKA resmi: ${tkaPct}/100. ${tkaPct >= 60 ? 'Jalur SMA Negeri Unggulan terbuka!' : 'Bisa mendaftar lewat jalur swasta.'}`,
        en: `Official TKA score: ${tkaPct}/100. ${tkaPct >= 60 ? 'Flagship Public High School unlocked!' : 'Private school paths remain open.'}`,
      };
      break;
    }

    case 'sim_theory': {
      const lic = req?.licenseType ?? 'simC';
      if (result.passed) {
        if (lic === 'simC') {
          // Immediately proceed to Practical S-Curve Motorcycle Track (Mini-Game #6)!
          nextMiniGame = {
            id: `mg_scurve_${Date.now()}`,
            kind: 'sim_scurve',
            licenseType: 'simC',
            title: { id: 'Ujian Praktik Satpas · Lintasan S', en: 'Satpas S-Curve Practical Track' },
            subtitle: { id: 'Lulus teori! Sekarang kendalikan motor di lintasan S selama 10 detik.', en: 'Theory passed! Steer cleanly through the 10-second S-curve.' },
          };
        } else {
          licenses.simA = true;
          primary.happiness = clamp(primary.happiness + 5);
          diaryBody = { id: 'Lulus Ujian SIM A! Kini resmi boleh membeli dan mengemudikan mobil.', en: 'Passed SIM A! You can now legally buy and drive cars.' };
        }
      } else {
        simFailedThisYear[lic] = true;
        primary.happiness = clamp(primary.happiness - 2);
      }
      break;
    }

    case 'sim_scurve': {
      if (result.passed || result.skippedWithTheory) {
        licenses.simC = true;
        primary.happiness = clamp(primary.happiness + 5);
        diaryBody = { id: 'SIM C resmi terbit! Sepeda motor di tab Aset kini terbuka.', en: 'SIM C issued! Motorcycles in the Assets tab are now unlocked.' };
      } else {
        simFailedThisYear.simC = true;
        primary.stress = clamp(primary.stress + 3);
      }
      break;
    }

    case 'ticket_war': {
      if (result.passed) {
        const ticketCost = Math.min(cash, 3_500_000);
        cash -= ticketCost;
        primary.happiness = clamp(primary.happiness + 6);
        people = people.map((p) => (p.role === 'parent' && p.alive ? { ...p, bond: clamp(p.bond + 6) } : p));
        diaryBody = { id: `Berhasil dapat tiket mudik (${formatIdr(ticketCost)})! Pulang kampung terasa hangat.`, en: `Secured homecoming tickets (${formatIdr(ticketCost)})! Warm family reunion.` };
      } else {
        primary.stress = clamp(primary.stress + 5);
        primary.happiness = clamp(primary.happiness - 3);
      }
      break;
    }

    case 'thesis_defense': {
      const grade: 'A' | 'B' | 'C' = result.score === 3 ? 'A' : result.score === 2 ? 'B' : 'C';
      education.thesisGrade = grade;
      const major = UNIVERSITY_MAJORS.find((m) => m.id === education.majorId) ?? UNIVERSITY_MAJORS[0];
      education.degreeSuffix = major.degreeSuffix;
      education.alumniSchool = education.schoolName;
      primary.happiness = clamp(primary.happiness + (grade === 'A' ? 9 : 5));
      primary.stress = clamp(primary.stress - 6);
      keepsakes.push({
        id: `ks_ijazah_${prev.currentYear}`,
        age: prev.age,
        year: prev.currentYear,
        kind: 'ijazah',
        title: { id: `Ijazah Sarjana (${major.degreeSuffix})`, en: `Bachelor Diploma (${major.degreeSuffix})` },
        subtitle: { id: `${prev.name}, ${major.degreeSuffix} · Nilai Sidang ${grade}`, en: `${prev.name}, ${major.degreeSuffix} · Thesis Grade ${grade}` },
        stampText: `NILAI ${grade}`,
        detailLines: [{ id: major.name.id, en: major.name.en }],
      });
      diaryBody = { id: `Lulus Sidang Skripsi dengan Nilai ${grade}! Gelar ${major.degreeSuffix} resmi disandang.`, en: `Graduated with Thesis Grade ${grade}! Earned ${major.degreeSuffix}.` };
      break;
    }

    case 'psychotest': {
      if (result.passed) {
        if (!certificates.includes('psych_communicative')) certificates.push('psych_communicative');
        const track = getCareerTrackById(req?.targetJobTrackId ?? 'bumn');
        const rank1 = track.ranks[0];
        // Chain immediately into Nota Nego Salary Negotiation (#10)!
        nextMiniGame = {
          id: `mg_nego_offer_${Date.now()}`,
          kind: 'salary_nego',
          negoMode: 'offer',
          targetJobTrackId: track.id,
          targetJobTitle: rank1.title,
          targetOrg: req?.targetOrg ?? track.defaultOrg,
          baseOfferSalary: rank1.baseSalary,
          title: { id: `Nota Nego · Tawaran ${req?.targetOrg ?? track.defaultOrg}`, en: `Salary Negotiation · ${req?.targetOrg ?? track.defaultOrg}` },
        };
      } else {
        primary.happiness = clamp(primary.happiness - 3);
      }
      break;
    }

    case 'salary_nego': {
      const pct = result.passed ? (result.negotiatedPct ?? 5) : 0;
      if (req?.negoMode === 'offer') {
        const track = getCareerTrackById(req.targetJobTrackId ?? 'bumn');
        const rank1 = track.ranks[0];
        const finalBase = Math.round(rank1.baseSalary * (1 + pct / 100));
        job = {
          trackId: track.id,
          title: rank1.title,
          organization: req.targetOrg ?? track.defaultOrg,
          level: 1,
          baseSalary: finalBase,
          allowance: rank1.allowance,
          isPns: Boolean(track.isPns),
          isMinister: false,
          publicImage: 50,
          ministerAgendaDoneThisYear: false,
          tenureYears: 0,
          memoDoneThisYear: false,
          raiseAskedThisYear: false,
          nik: `ID-${prev.birthYear}-${Math.floor(1000 + Math.random() * 8999)}`,
        };
        if (track.isPns) prev.flags.ever_pns = true;
        primary.happiness = clamp(primary.happiness + (result.passed ? 7 : 3));
        skills = addSkillXp(skills, 'negotiation', result.passed ? 40 : 15);
        keepsakes.push({
          id: `ks_job_${prev.currentYear}`,
          age: prev.age,
          year: prev.currentYear,
          kind: 'sk_kerja',
          title: { id: 'Surat Keterangan Kerja', en: 'Employment Appointment Letter' },
          subtitle: { id: `${rank1.title.id} · ${job.organization}`, en: `${rank1.title.en} · ${job.organization}` },
          stampText: 'DEAL',
          detailLines: [{ id: `Gaji pokok disepakati: ${formatIdr(finalBase)}/bln`, en: `Agreed base salary: ${formatIdr(finalBase)}/mo` }],
        });
        diaryBody = {
          id: result.passed
            ? `DEAL (+${pct}%)! Resmi bergabung di ${job.organization} dengan gaji pokok ${formatIdr(finalBase)}/bln.`
            : `Nego mentok, tapi kamu tetap diterima dengan tawaran awal ${formatIdr(finalBase)}/bln.`,
          en: result.passed
            ? `DEAL (+${pct}%)! Joined ${job.organization} at ${formatIdr(finalBase)}/mo.`
            : `Counteroffer declined, joined at the initial ${formatIdr(finalBase)}/mo.`,
        };
      } else if (job) {
        job.raiseAskedThisYear = true;
        if (result.passed) {
          job.baseSalary = Math.round(job.baseSalary * (1 + pct / 100));
          primary.happiness = clamp(primary.happiness + 5);
          skills = addSkillXp(skills, 'negotiation', 35);
          diaryBody = { id: `Kenaikan gaji +${pct}% disetujui! Gaji pokok kini ${formatIdr(job.baseSalary)}/bln.`, en: `Raise of +${pct}% approved! Base salary is now ${formatIdr(job.baseSalary)}/mo.` };
        } else {
          primary.stress = clamp(primary.stress + 3);
        }
      }
      break;
    }

    case 'financial_quiz': {
      if (result.passed && !certificates.includes('financial_literacy')) {
        certificates.push('financial_literacy');
        secondary.discipline = clamp(secondary.discipline + 8);
        primary.smarts = clamp(primary.smarts + 4);
      }
      break;
    }

    case 'hoax_checker': {
      if (result.passed) {
        people = people.map((p) => (p.role === 'parent' || p.role === 'sibling' ? { ...p, bond: clamp(p.bond + 5) } : p));
        primary.happiness = clamp(primary.happiness + 4);
      } else {
        primary.stress = clamp(primary.stress + 3);
      }
      break;
    }

    case 'debug_deploy': {
      if (result.passed) {
        cash += 4_500_000;
        skills = addSkillXp(skills, 'craft', 55);
        primary.happiness = clamp(primary.happiness + 5);
        diaryBody = { id: 'Insiden SEV-1 tertangani bersih! Bonus kinerja Rp 4,5 jt cair.', en: 'SEV-1 resolved cleanly! Earned Rp 4.5M performance bonus.' };
      } else {
        primary.stress = clamp(primary.stress + 7);
      }
      break;
    }

    case 'lpdp_interview': {
      if (result.passed) {
        education.lpdpAwardee = true;
        education.inS2 = true;
        education.s2YearsLeft = 2;
        primary.happiness = clamp(primary.happiness + 10);
        secondary.english = clamp(secondary.english + 10);
        diaryBody = { id: 'Selamat! Kamu dinyatakan LULUS sebagai Awardee Beasiswa LPDP (S2 Gratis 2 Tahun)!', en: 'Congratulations! Selected as an LPDP Graduate Fellow (Full 2-Yr Tuition)!' };
      } else {
        primary.happiness = clamp(primary.happiness - 5);
      }
      break;
    }

    case 'order_packing': {
      if (result.passed) {
        const bonus = 6_000_000;
        cash += bonus;
        skills = addSkillXp(skills, 'business', 45);
        primary.happiness = clamp(primary.happiness + 4);
        diaryBody = { id: `Antrean Harbolnas 11.11 beres tepat waktu! Laba bersih +${formatIdr(bonus)}.`, en: `Harbolnas 11.11 packing queue cleared on time! Net profit +${formatIdr(bonus)}.` };
      } else {
        primary.stress = clamp(primary.stress + 5);
      }
      break;
    }

    case 'child_math': {
      const boost = result.passed ? 10 : 4;
      people = people.map((p) =>
        p.role === 'child' && p.alive
          ? {
              ...p,
              bond: clamp(p.bond + boost),
              memories: [{ age: prev.age, year: prev.currentYear, text: { id: 'Ditemani mengerjakan PR matematika malam hari.', en: 'Helped with math homework late at night.' } }, ...p.memories],
            }
          : p
      );
      primary.happiness = clamp(primary.happiness + 4);
      break;
    }

    case 'pro_cert_exam': {
      certTakenThisYear = true;
      const certId = req?.certType;
      if (result.passed && certId) {
        if (!certificates.includes(certId)) certificates.push(certId);
        if (certId === 'toefl') secondary.english = clamp(secondary.english + 14);
        if (certId === 'brevet_tax') skills = addSkillXp(skills, 'business', 100);
        if (certId === 'cloud_cert') skills = addSkillXp(skills, 'craft', 100);
        if (certId === 'project_mgmt') skills = addSkillXp(skills, 'leadership', 100);
        primary.happiness = clamp(primary.happiness + 6);
      } else {
        primary.stress = clamp(primary.stress + 3);
      }
      break;
    }
  }

  const nextState: LifeState = {
    ...prev,
    cash: Math.round(cash),
    primary,
    secondary,
    skills,
    education,
    licenses,
    simFailedThisYear,
    certTakenThisYear,
    certificates,
    holdings,
    job,
    people,
    keepsakes,
    statsTracker,
    activeMiniGame: nextMiniGame,
    diary: [
      {
        id: `d_mg_${result.kind}_${Date.now()}`,
        age: prev.age,
        year: prev.currentYear,
        category: result.passed ? 'milestone' : 'life',
        title: diaryTitle,
        body: diaryBody,
      },
      ...prev.diary,
    ],
  };

  const newStamps = evaluateNewStamps(nextState);
  if (newStamps.length > 0) {
    nextState.stamps = [...nextState.stamps, ...newStamps.map((s) => s.id)];
  }
  nextState.yearlyChecklist = buildYearlyChecklist(nextState);
  return nextState;
}

export function continueAsHeir(
  deceased: LifeState,
  heirId: string,
  donateQuarter: boolean
): LifeState | null {
  const heir = deceased.people.find((p) => p.id === heirId && p.role === 'child' && p.alive);
  if (!heir) return null;

  const factor = donateQuarter ? 0.75 : 1;
  const inheritedCash = Math.max(2_000_000, Math.round(Math.max(0, deceased.cash) * factor));
  const inheritedHoldings: LifeState['holdings'] = {};
  for (const [id, h] of Object.entries(deceased.holdings)) {
    const val = Math.round(h.currentValue * factor);
    if (val > 0) {
      inheritedHoldings[id] = { instrumentId: id, costBasis: val, currentValue: val };
    }
  }

  const deceasedParentCard: LifePerson = {
    id: `person_ancestor_${deceased.generation}`,
    name: `${deceased.name}${deceased.education.degreeSuffix ? `, ${deceased.education.degreeSuffix}` : ''}`,
    role: 'parent',
    gender: deceased.gender,
    age: deceased.age,
    alive: false,
    bond: Math.max(85, heir.bond),
    expression: 'happy',
    traits: [{ id: 'pendahulu', en: 'ancestor' }, { id: 'dikenang', en: 'cherished' }],
    avatar: deceased.avatar,
    occupation: deceased.job?.title ?? { id: 'Purnabakti', en: 'Retired' },
    monthlyIncome: 0,
    interactedCountThisYear: 0,
    isPlayerDeceasedParent: true,
    memories: [
      {
        age: heir.age,
        year: deceased.currentYear,
        text: { id: `Mewariskan kisah keluarga & aset ke Generasi ${deceased.generation + 1}.`, en: `Passed down the family legacy to Generation ${deceased.generation + 1}.` },
      },
    ],
  };

  const otherFamily = deceased.people
    .filter((p) => p.id !== heir.id && (p.role === 'partner' || p.role === 'child'))
    .map((p) => ({
      ...p,
      role: (p.role === 'partner' ? 'parent' : 'sibling') as LifePerson['role'],
      interactedCountThisYear: 0,
    }));

  const heirBirthYear = deceased.currentYear - heir.age;
  const nextGen = deceased.generation + 1;
  const heirTrack = getCareerTrackById('corp_local');
  const heirRank = heir.age >= 30 ? heirTrack.ranks[2] : heirTrack.ranks[1];

  // Shape Gen 2 Heir directly from Active Parenting choices!
  const style = heir.childParentingStyle ?? 'balanced';
  const grades = heir.childGrades ?? 76;
  const passedTraits: TraitId[] =
    heir.childEmergingTraits && heir.childEmergingTraits.length > 0
      ? heir.childEmergingTraits.slice(0, 3)
      : style === 'warm'
      ? ['empathetic', 'observant']
      : style === 'strict'
      ? ['ambitious', 'pragmatic']
      : style === 'absent'
      ? ['pragmatic', 'overthinker']
      : ['calm_under_fire', 'pragmatic'];

  const heirHappiness = clamp(style === 'warm' ? 78 : style === 'absent' ? 54 : style === 'strict' ? 62 : 70 + Math.round((heir.bond - 60) * 0.2));
  const heirSmarts = clamp(Math.round(52 + grades * 0.36));
  const heirDiscipline = clamp(style === 'strict' ? 82 : style === 'balanced' ? 72 : 62);
  const heirStress = clamp(style === 'strict' ? 32 : style === 'absent' ? 28 : 16);

  const mirror = buildLifeMirrorAnalysis(deceased);
  const ancestorRecord: DynastyAncestorRecord = {
    lifeId: deceased.lifeId,
    generation: deceased.generation,
    name: deceased.name,
    degreeSuffix: deceased.education.degreeSuffix,
    gender: deceased.gender,
    birthYear: deceased.birthYear,
    deathYear: deceased.currentYear,
    deathAge: deceased.age,
    cityId: deceased.cityId,
    avatar: deceased.avatar,
    peakCareerTitle: deceased.job?.title ?? { id: 'Purnabakti / Mandiri', en: 'Retired / Independent' },
    finalNetWorth: computeNetWorth(deceased).total,
    archetypeTitle: mirror.archetype,
    inheritedByName: heir.name,
    passedTraits,
  };

  const heirState: LifeState = {
    ...deceased,
    lifeId: `life_gen${nextGen}_${Date.now()}`,
    generation: nextGen,
    ancestorNames: [...deceased.ancestorNames, deceased.name],
    dynastyLineage: [...(deceased.dynastyLineage ?? []), ancestorRecord],
    dailySeed: undefined,
    name: heir.name,
    gender: heir.gender,
    birthYear: heirBirthYear,
    age: heir.age,
    avatar: heir.avatar,
    traits: passedTraits,
    primary: { health: 86, stress: heirStress, happiness: heirHappiness, smarts: heirSmarts },
    secondary: {
      network: clamp(56 + Math.round(deceased.secondary.network * 0.2)),
      charm: clamp(style === 'warm' ? 72 : 60),
      intellect: heirSmarts,
      english: clamp(60 + Math.round((grades - 70) * 0.4)),
      discipline: heirDiscipline,
      leadership: clamp(style === 'strict' || style === 'balanced' ? 68 : 58),
    },
    skills: {
      leadership: { level: 2, xp: 20 },
      cooking: { level: 2, xp: 10 },
      business: { level: 2, xp: 30 },
      negotiation: { level: 2, xp: 25 },
      craft: { level: 2, xp: 40 },
    },
    cash: inheritedCash,
    pinjolDebt: 0,
    paylaterDebt: 0,
    usedPinjolEver: false,
    pinjolAge: undefined,
    criminalRecordSkck: false,
    ledger: [
      {
        id: `led_inherit_${Date.now()}`,
        age: heir.age,
        year: deceased.currentYear,
        amount: inheritedCash,
        category: 'family',
        label: { id: `Warisan dari ${deceased.name}`, en: `Inheritance from ${deceased.name}` },
      },
    ],
    seenEventIds: [],
    education: {
      ...deceased.education,
      tier: heir.age >= 22 ? 's1' : heir.age >= 15 ? 'sma' : heir.age >= 12 ? 'smp' : heir.age >= 6 ? 'sd' : 'none',
      degreeSuffix: heir.age >= 22 ? 'S.E.' : '',
      inS2: false,
      s2YearsLeft: 0,
      thesisGrade: heir.age >= 22 ? (grades >= 82 ? 'A' : 'B') : null,
    },
    licenses: { simC: heir.age >= 18, simA: heir.age >= 22 },
    job:
      heir.age >= 22 && heir.age < 58
        ? {
            trackId: heirTrack.id,
            title: heirRank.title,
            organization: heirTrack.defaultOrg,
            level: heirRank.level,
            baseSalary: heirRank.baseSalary,
            allowance: heirRank.allowance,
            isPns: false,
            isMinister: false,
            publicImage: 50,
            ministerAgendaDoneThisYear: false,
            tenureYears: 2,
            memoDoneThisYear: false,
            raiseAskedThisYear: false,
            nik: `GEN${nextGen}-${heirBirthYear}`,
          }
        : null,
    retired: heir.age >= 58,
    pensionMonthly: heir.age >= 58 ? 14_000_000 : 0,
    holdings: inheritedHoldings,
    people: [deceasedParentCard, ...otherFamily],
    isDead: false,
    causeOfDeath: null,
    regretNote: null,
    eventQueue: [],
    activeEvent: null,
    activeMiniGame: null,
    checkpoints: [],
    stamps: Array.from(new Set([...deceased.stamps, 'penerus', ...(nextGen >= 3 ? ['tiga_generasi'] : [])])),
    diary: [
      {
        id: `d_gen_${nextGen}_${Date.now()}`,
        age: heir.age,
        year: deceased.currentYear,
        category: 'milestone',
        title: { id: `Generasi ${nextGen} Dimulai: ${heir.name}`, en: `Generation ${nextGen} Begins: ${heir.name}` },
        body: {
          id: `Meneruskan wasiat dari ${deceased.name}${donateQuarter ? ' (25% disumbangkan untuk sosial)' : ''}. Pola asuh & nilai yang ditanamkan membentuk sifat awalmu.`,
          en: `Carrying forward ${deceased.name}’s legacy${donateQuarter ? ' (25% donated to charity)' : ''}. Your upbringing shaped your starting traits & strengths.`,
        },
      },
    ],
    netWorthHistory: [
      {
        age: heir.age,
        year: deceased.currentYear,
        cash: inheritedCash,
        investments: Object.values(inheritedHoldings).reduce((s, h) => s + h.currentValue, 0),
        property: deceased.properties.reduce((s, p) => s + p.marketValue, 0),
        otherAssets: 0,
        debt: 0,
      },
    ],
  };

  heirState.yearlyChecklist = buildYearlyChecklist(heirState);
  return heirState;
}

export function buildArchivedSummary(state: LifeState): ArchivedLifeSummary {
  const nw = computeNetWorth(state);
  const mirror = buildLifeMirrorAnalysis(state);
  return {
    id: state.lifeId,
    runNumber: state.runNumber,
    generation: state.generation,
    name: state.name,
    degreeSuffix: state.education.degreeSuffix,
    birthYear: state.birthYear,
    deathYear: state.currentYear,
    deathAge: state.age,
    cityId: state.cityId,
    lastCareerTitle: state.job?.title ?? (state.retired ? { id: 'Purnabakti', en: 'Retired' } : { id: 'Mandiri', en: 'Independent' }),
    finalNetWorth: nw.total,
    stampsCount: state.stamps.length,
    causeOfDeath: state.causeOfDeath ?? { id: 'Berpulang dengan tenang', en: 'Peaceful passing' },
    archetypeTitle: mirror.archetype,
  };
}

export interface LifeMirrorReport {
  archetype: LocalizedText;
  storyArc: LocalizedText;
  decisionStyle: LocalizedText;
  psychPattern: LocalizedText;
  digitalLens: LocalizedText;
  strongestAnchor: LocalizedText;
  blindSpot: LocalizedText;
  pillars: { label: LocalizedText; score: number; color: string }[];
  closingReflection: LocalizedText;
}

export function buildLifeMirrorAnalysis(state: LifeState): LifeMirrorReport {
  const nw = computeNetWorth(state);
  const avgBond =
    state.people.length > 0
      ? Math.round(state.people.reduce((s, p) => s + p.bond, 0) / state.people.length)
      : 50;

  const financeScore = clamp(
    Math.round(
      (nw.total >= 1_000_000_000 ? 88 : nw.total >= 250_000_000 ? 72 : nw.total >= 50_000_000 ? 58 : 38) -
        (state.usedPinjolEver ? 18 : 0) +
        (state.certificates.includes('financial_literacy') ? 8 : 0)
    )
  );
  const mentalScore = clamp(Math.round(100 - state.primary.stress * 0.6 + state.primary.health * 0.25 - 15));
  const integrityScore = clamp(
    Math.round(78 + state.statsTracker.integrityChoices * 5 - (state.criminalRecordSkck ? 35 : 0) - state.statsTracker.shortcutAttempts * 8)
  );
  const relationScore = clamp(Math.round(avgBond * 0.8 + (state.people.some((p) => p.role === 'partner') ? 14 : 0)));

  const archetype: LocalizedText =
    state.flags.ever_minister
      ? { id: 'NEGARAWAN PENJAGA AMANAH', en: 'STATESMAN OF THE ERA' }
      : nw.total >= 2_000_000_000 && !state.usedPinjolEver
      ? { id: 'ARSITEK KEMANDIRIAN', en: 'ARCHITECT OF INDEPENDENCE' }
      : relationScore >= 82
      ? { id: 'PENJAGA MEJA MAKAN', en: 'KEEPER OF THE TABLE' }
      : state.usedPinjolEver || state.statsTracker.lowestHealth < 35
      ? { id: 'PENYINTAS YANG BANGKIT', en: 'RESILIENT SURVIVOR' }
      : { id: 'PENGELANA TERUKUR', en: 'MEASURED WAYFARER' };

  const storyArc: LocalizedText =
    nw.total > 500_000_000 && state.statsTracker.lowestHealth < 45
      ? { id: 'BANGKIT DARI TEKANAN', en: 'RISE THROUGH PRESSURE' }
      : state.generation >= 2
      ? { id: 'ESTAFET LINTAS GENERASI', en: 'GENERATIONAL TORCHBEARER' }
      : { id: 'TUMBUH PERLAHAN & PASTI', en: 'STEADY COMPOUNDING' };

  const decisionStyle: LocalizedText =
    state.statsTracker.impulsiveChoices > state.statsTracker.measuredChoices
      ? { id: 'SERBA CEPAT', en: 'FAST & IMPULSIVE' }
      : state.statsTracker.reflectiveRethinks >= 2
      ? { id: 'REFLEKTIF & TERUKUR', en: 'REFLECTIVE & MEASURED' }
      : { id: 'TERUKUR & PRAGMATIS', en: 'MEASURED & PRAGMATIC' };

  const psychPattern: LocalizedText = state.usedPinjolEver
    ? { id: 'EFEK LERENG LICIN (Utang Darurat)', en: 'SLIPPERY SLOPE EFFECT (Emergency Debt)' }
    : state.autoInvest.enabled
    ? { id: 'DISIPLIN KUMULATIF (Compounding)', en: 'COMPOUNDING DISCIPLINE' }
    : { id: 'PENJAGA ZONA NYAMAN', en: 'STEADY COMFORT ANCHOR' };

  const digitalLens: LocalizedText =
    state.followers >= 5000
      ? { id: 'SUARA PUBLIK AKTIF', en: 'ACTIVE PUBLIC VOICE' }
      : { id: 'PENGGUNA TENANG & SELEKTIF', en: 'QUIET, SELECTIVE DIGITAL LIFE' };

  const pillars = [
    { label: { id: 'Finansial & Jebakan', en: 'Finance & Safety' }, score: financeScore, color: '#F59E0B' },
    { label: { id: 'Mental & Istirahat', en: 'Mind & Rest' }, score: mentalScore, color: '#10B981' },
    { label: { id: 'Integritas Harian', en: 'Daily Integrity' }, score: integrityScore, color: '#3B82F6' },
    { label: { id: 'Relasi & Empati', en: 'Bonds & Empathy' }, score: relationScore, color: '#FF6B6B' },
  ];

  const sorted = [...pillars].sort((a, b) => b.score - a.score);
  return {
    archetype,
    storyArc,
    decisionStyle,
    psychPattern,
    digitalLens,
    strongestAnchor: sorted[0].label,
    blindSpot: sorted[sorted.length - 1].label,
    pillars,
    closingReflection: {
      id: `Di akhir usia ${state.age}, yang paling lama tinggal ternyata bukan angka tertinggi di slip gaji—melainkan siapa yang masih duduk di sebelahmu saat lampu mulai redup.`,
      en: `At age ${state.age}, what stayed longest wasn’t the peak figure on your payslip—it was who still sat beside you when the evening quieted down.`,
    },
  };
}

export { getInstrumentById };
