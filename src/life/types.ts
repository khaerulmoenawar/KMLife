import {
  AmbitionId,
  AvatarConfig,
  Language,
  LocalizedText,
  NpcExpression,
  OriginId,
  TraitId,
} from '@/types/story';

export type LifeStartStage = 'birth' | 'highschool';
export type LifeDifficulty = 'normal' | 'hard' | 'sandbox';
export type LifeGender = 'male' | 'female';
export type LifeEraId =
  | 'era_2000s'
  | 'era_2010s'
  | 'era_2020s'
  | 'era_2030s'
  | 'era_2045'
  | 'era_2050s';

export type LifeAgeStage =
  | 'toddler'
  | 'sd'
  | 'smp'
  | 'sma'
  | 'uni'
  | 'pro'
  | 'minister'
  | 'retired'
  | 'deceased';

export type LifeTabId = 'life' | 'activities' | 'people' | 'work' | 'assets';

export interface PrimaryStats {
  health: number; // 0-100 (Sehat)
  stress: number; // 0-100 (Stres)
  happiness: number; // 0-100 (Bahagia)
  smarts: number; // 0-100 (Cerdas)
}

export interface SecondaryAttributes {
  network: number; // 0-100 (Relasi)
  charm: number; // 0-100 (Pesona)
  intellect: number; // 0-100 (Kecerdasan)
  english: number; // 0-100 (Bahasa Inggris)
  discipline: number; // 0-100 (Disiplin)
  leadership: number; // 0-100 (Kepemimpinan)
}

export type SkillKey = 'leadership' | 'cooking' | 'business' | 'negotiation' | 'craft';

export interface SkillProgress {
  level: number; // 1-5
  xp: number; // 0-100 per level
}

export type SkillsMap = Record<SkillKey, SkillProgress>;

export type EducationTier = 'none' | 'sd' | 'smp' | 'sma' | 's1' | 's2';
export type SchoolTrackType = 'public' | 'private' | 'international' | 'overseas';

export interface EducationState {
  tier: EducationTier;
  schoolName: string;
  schoolType: SchoolTrackType;
  majorId: string | null;
  degreeSuffix: string; // e.g., 'S.Kom.', 'S.E.', 'M.B.A.'
  grades: {
    math: number;
    language: number;
    science: number;
    social: number;
  };
  ekskulId: string | null;
  tkaScore: number | null;
  thesisGrade: 'A' | 'B' | 'C' | null;
  inS2: boolean;
  s2YearsLeft: number;
  lpdpAwardee: boolean;
  alumniSchool: string | null;
}

export type CertificateId =
  | 'financial_literacy'
  | 'mediator_child'
  | 'psych_communicative'
  | 'toefl'
  | 'brevet_tax'
  | 'cloud_cert'
  | 'project_mgmt';

export type SportId = 'running' | 'gym' | 'pilates' | 'yoga';

export interface WeeklySchedule {
  courses: number; // hours/week
  friends: number;
  sleep: number;
  sideHustle: number;
  selectedCourseId: string;
}

export type InsuranceTier = 'none' | 'bpjs' | 'private';

export type PersonRole = 'parent' | 'sibling' | 'partner' | 'child' | 'friend' | 'coworker';
export type RelationshipStage = 'crush' | 'dating' | 'engaged' | 'married';
export type ParentingStyle = 'warm' | 'strict' | 'balanced' | 'absent';
export type WeddingTierId = 'kua' | 'family_hall' | 'grand_ballroom';

export interface PersonMemory {
  age: number;
  year: number;
  text: LocalizedText;
}

export interface LifePerson {
  id: string;
  name: string;
  role: PersonRole;
  gender: LifeGender;
  age: number;
  alive: boolean;
  bond: number; // 0-100
  expression: NpcExpression;
  traits: [LocalizedText, LocalizedText];
  avatar: AvatarConfig;
  occupation: LocalizedText;
  monthlyIncome: number;
  relationshipStage?: RelationshipStage;
  relationshipStartYear?: number;
  marriedYear?: number;
  sickThisYear?: boolean;
  interactedCountThisYear: number;
  memories: PersonMemory[];
  isPlayerDeceasedParent?: boolean;
  isExPartner?: boolean;
  // Active parenting fields (for role === 'child', directly shapes Gen 2 Heir)
  childParentingStyle?: ParentingStyle;
  childGrades?: number; // 0-100
  childEmergingTraits?: TraitId[];
}

export type PetKind = 'stray_cat' | 'breed_cat' | 'dog';

export interface OwnedPet {
  id: string;
  kind: PetKind;
  name: string;
  adoptedAge: number;
  monthlyCost: number;
  alive: boolean;
}

export interface JobState {
  trackId: string;
  title: LocalizedText;
  organization: string;
  level: number; // 1-5
  baseSalary: number; // monthly IDR
  allowance: number; // monthly IDR
  isPns: boolean;
  isMinister: boolean;
  ministryName?: LocalizedText;
  publicImage: number; // 0-100 for Minister
  ministerAgendaDoneThisYear: boolean;
  tenureYears: number;
  memoDoneThisYear: boolean;
  raiseAskedThisYear: boolean;
  nik: string;
}

export interface PayslipBreakdown {
  baseSalary: number;
  allowance: number;
  grossMonthly: number;
  bpjsHealth: number;
  bpjsTk: number;
  pph21: number;
  netMonthly: number;
  estimatedLivingCost: number;
  kprAndDebtCost: number;
  insuranceAndPetCost: number;
  monthlySurplus: number;
}

export interface OwnedBusiness {
  id: string;
  businessId: string;
  name: LocalizedText;
  startedAge: number;
  monthlyRevenue: number;
  monthlyExpense: number;
  level: number;
  reputation?: number; // 0-100
  employees?: number;
  valuation?: number; // IDR exit buyout valuation
  upgradedThisYear?: boolean;
}

export type RiskTier = 'low' | 'medium' | 'high' | 'very_high';

export interface InvestmentHolding {
  instrumentId: string;
  costBasis: number;
  currentValue: number;
}

export type AutoInvestProfile = 'conservative' | 'moderate' | 'aggressive' | 'custom';

export interface AutoInvestConfig {
  enabled: boolean;
  monthlyAmount: number;
  profile: AutoInvestProfile;
  autoRebalance: boolean;
  customWeights: Record<string, number>; // instrumentId -> %
}

export interface OwnedVehicle {
  id: string;
  vehicleId: string;
  boughtAge: number;
  boughtYear: number;
  purchasePrice: number;
}

export interface OwnedProperty {
  id: string;
  propertyId: string;
  boughtAge: number;
  boughtYear: number;
  purchasePrice: number;
  marketValue: number;
  isKpr: boolean;
  kprMonthlyPayment: number;
  kprRemainingMonths: number;
  rentalMonthlyIncome: number;
}

export interface OwnedGadget {
  kind: 'phone' | 'laptop';
  boughtAge: number;
  expiresAge: number;
}

export interface MacroShock {
  id: string;
  headline: LocalizedText;
  summary: LocalizedText;
  year: number;
  ihsgDeltaPct: number;
  inflationPct: number;
  sectorMultipliers: Record<RiskTier, number>;
}

export interface NewsAlert {
  id: string;
  year: number;
  age: number;
  tag: LocalizedText;
  headline: LocalizedText;
  body: LocalizedText;
}

export interface DiaryEntry {
  id: string;
  age: number;
  year: number;
  category:
    | 'life'
    | 'school'
    | 'work'
    | 'money'
    | 'people'
    | 'health'
    | 'milestone'
    | 'remember'
    | 'warning';
  title: LocalizedText;
  body: LocalizedText;
  deltaSummary?: string;
  turningPointCheckpointId?: string;
}

export interface KeepsakeDocument {
  id: string;
  age: number;
  year: number;
  kind:
    | 'ktp'
    | 'ijazah'
    | 'akta'
    | 'polaroid'
    | 'sk_kerja'
    | 'sk_pensiun'
    | 'surat_tugas'
    | 'wedding'
    | 'anniversary';
  title: LocalizedText;
  subtitle: LocalizedText;
  stampText?: string;
  detailLines: LocalizedText[];
}

export interface NetWorthSnapshot {
  age: number;
  year: number;
  cash: number;
  investments: number;
  property: number;
  otherAssets: number;
  debt: number;
}

export interface YearlyChecklistItem {
  id: string;
  label: LocalizedText;
  ctaLabel: LocalizedText;
  targetTab?: LifeTabId;
  actionType?: 'event' | 'memo' | 'retirement' | 'people' | 'assets' | 'health';
  done: boolean;
}

export interface FinancialLedgerEntry {
  id: string;
  age: number;
  year: number;
  amount: number; // positive = income, negative = expense
  category: 'income' | 'living' | 'purchase' | 'invest' | 'education' | 'health' | 'family' | 'business' | 'debt';
  label: LocalizedText;
}

export interface FloatingDeltaItem {
  id: string;
  label: string;
  tone: 'positive' | 'negative' | 'money_pos' | 'money_neg' | 'neutral';
}

export interface DynastyAncestorRecord {
  lifeId: string;
  generation: number;
  name: string;
  degreeSuffix: string;
  gender: LifeGender;
  birthYear: number;
  deathYear: number;
  deathAge: number;
  cityId: string;
  avatar: AvatarConfig;
  peakCareerTitle: LocalizedText;
  finalNetWorth: number;
  archetypeTitle: LocalizedText;
  inheritedByName?: string;
  passedTraits: TraitId[];
}

export interface LifeSaveSlot {
  slotId: 1 | 2 | 3;
  savedAt: string;
  life: LifeState;
}

export interface DailyLeaderboardEntry {
  id: string;
  challengeDate: string;
  playerName: string;
  archetypeTitle: string;
  deathAge: number;
  finalNetWorth: number;
  happiness: number;
  stampsCount: number;
  score: number;
  cityId: string;
  verifiedUsername?: string | null;
  createdAt: string;
}

export interface SharedLifeSummary {
  v: 1;
  name: string;
  birthYear: number;
  deathYear: number;
  deathAge: number;
  cityId: string;
  career: string;
  archetype: string;
  netWorth: number;
  stamps: number;
  generation: number;
  pillars: [number, number, number, number];
  curve: number[];
}

export interface EventChoice {
  id: string;
  label: LocalizedText;
  subtext?: LocalizedText;
  previewBadges?: string[];
  requiredSkill?: { skill: SkillKey; level: number };
  requiredAttr?: { attr: keyof SecondaryAttributes; min: number };
  requiredTrait?: TraitId;
  requiredOrigin?: OriginId;
  costCash?: number;
  isReflectiveTrigger?: boolean;
  isPinjol?: boolean;
  isPaylater?: boolean;
  isEmergencyFund?: boolean;
  // Outcome resolver key or direct payload
  effects: {
    primary?: Partial<PrimaryStats>;
    secondary?: Partial<SecondaryAttributes>;
    skillXp?: Partial<Record<SkillKey, number>>;
    cashDelta?: number;
    debtDelta?: number;
    pinjolDelta?: number;
    paylaterDelta?: number;
    bondDeltaAll?: number;
    bondDeltaRole?: { role: PersonRole; delta: number };
    setFlag?: Record<string, boolean | number | string | undefined>;
    grantCert?: CertificateId;
    grantStamp?: string;
    triggerMiniGame?: MiniGameRequest;
    businessUpdate?: {
      businessId: string;
      revenueMult?: number;
      reputationDelta?: number;
      exitSellPrice?: number;
    };
    childUpdate?: {
      childId: string;
      gradesDelta?: number;
      parentingStyle?: ParentingStyle;
      addTrait?: TraitId;
    };
    outcomeText: LocalizedText;
    diaryTitle?: LocalizedText;
    memoryNote?: LocalizedText;
    keepsake?: Omit<KeepsakeDocument, 'id' | 'age' | 'year'>;
  };
}

export interface LifeEventModalData {
  id: string;
  cardKind:
    | 'PESAN MASUK'
    | 'CATATAN RUMAH'
    | 'MEMO KANTOR'
    | 'NOTA DANA'
    | 'KARTU SEHAT'
    | 'TAGIHAN MENDADAK'
    | 'PERSIMPANGAN';
  tagLabel: LocalizedText;
  title: LocalizedText;
  body: LocalizedText;
  speakerId?: string;
  speakerName?: string;
  speakerTraits?: LocalizedText;
  speakerExpression?: NpcExpression;
  billAmount?: number;
  isTurningPoint?: boolean;
  allowGhostEcho?: boolean;
  choices: EventChoice[];
  resolvedOutcome?: {
    choiceId: string;
    choiceLabel: LocalizedText;
    text: LocalizedText;
    communityPct: number;
    deltas: string[];
  };
}

// All 17 interactive mini-game triggers
export type MiniGameKind =
  | 'bucket_allocator' // 1: Allowance / THR / Wedding Envelope
  | 'trivia_17an' // 2: Independence Day Trivia
  | 'tug_of_war' // 3: 8s Tug-of-War Timing Bar
  | 'tka_exam' // 4: High School Academic Entrance Exam
  | 'sim_theory' // 5: SIM C / SIM A Theory Exam
  | 'sim_scurve' // 6: Practical Satpas S-Curve Steering Track
  | 'ticket_war' // 7: 3x3 Real-Time Ticket War (+ Relaxed Mode)
  | 'thesis_defense' // 8: Sidang Skripsi
  | 'psychotest' // 9: Job Recruitment Psychotest
  | 'salary_nego' // 10: Nota Nego Salary / Raise Negotiation
  | 'financial_quiz' // 11: Financial Literacy & Scam Quiz
  | 'hoax_checker' // 12: Family Group Chat Hoax Checker
  | 'debug_deploy' // 13: 14s SEV-1 Server Outage Debug & Deploy
  | 'lpdp_interview' // 14: Scholarship / Overseas Interview
  | 'order_packing' // 15: 14s Harbolnas 11.11 Queue Packing Triage
  | 'child_math' // 16: Parenting Math Homework Helper
  | 'pro_cert_exam'; // 17: Annual Professional Certification Exams (TOEFL, Tax, Cloud, PM)

export interface MiniGameRequest {
  id: string;
  kind: MiniGameKind;
  title: LocalizedText;
  subtitle?: LocalizedText;
  // Context payloads for specific games
  totalAmount?: number; // for bucket_allocator
  bucketVariant?: 'allowance' | 'thr' | 'wedding';
  licenseType?: 'simC' | 'simA'; // for sim_theory / sim_scurve
  certType?: 'toefl' | 'brevet_tax' | 'cloud_cert' | 'project_mgmt'; // for pro_cert_exam
  baseOfferSalary?: number; // for salary_nego
  negoMode?: 'offer' | 'raise';
  targetJobTrackId?: string; // for psychotest / offer flow
  targetJobTitle?: LocalizedText;
  targetOrg?: string;
}

export interface MiniGameResult {
  requestId: string;
  kind: MiniGameKind;
  passed: boolean;
  score: number;
  maxScore: number;
  summary: LocalizedText;
  // Extra payload e.g. bucket split or negotiated salary
  bucketAlloc?: { save: number; family: number; fun: number };
  negotiatedPct?: number;
  skippedWithTheory?: boolean;
  autoResolved?: boolean;
}

export interface LifeCheckpoint {
  id: string;
  age: number;
  year: number;
  title: LocalizedText;
  chosenLabel: LocalizedText;
  snapshotJson: string; // serialized LifeState without nested checkpoints/archivedLives
}

export interface LifeSetupConfig {
  name: string;
  gender: LifeGender;
  birthYear: number;
  startStage: LifeStartStage;
  cityId: string;
  familyBackgroundId: string;
  difficulty: LifeDifficulty;
  originId: OriginId;
  traits: TraitId[];
  ambitionId: AmbitionId;
  avatar: AvatarConfig;
  reflectivePause: boolean;
  explainImportant: boolean;
  dailySeed?: string;
}

export interface ArchivedLifeSummary {
  id: string;
  runNumber: number;
  generation: number;
  name: string;
  degreeSuffix: string;
  birthYear: number;
  deathYear: number;
  deathAge: number;
  cityId: string;
  lastCareerTitle: LocalizedText;
  finalNetWorth: number;
  stampsCount: number;
  causeOfDeath: LocalizedText;
  archetypeTitle: LocalizedText;
}

export interface LifeState {
  lifeId: string;
  runNumber: number;
  generation: number;
  ancestorNames: string[];
  dynastyLineage?: DynastyAncestorRecord[];
  dailySeed?: string;
  name: string;
  gender: LifeGender;
  birthYear: number;
  currentYear: number;
  age: number;
  cityId: string;
  countryId: string | null; // null = Indonesia
  familyBackgroundId: string;
  difficulty: LifeDifficulty;
  originId: OriginId;
  traits: TraitId[];
  ambitionId: AmbitionId;
  avatar: AvatarConfig;
  reflectivePause: boolean;
  explainImportant: boolean;

  primary: PrimaryStats;
  secondary: SecondaryAttributes;
  skills: SkillsMap;
  sportLevels: Record<SportId, number>;
  followers: number;
  burnoutRisk: number; // 0-100
  stressSources: { label: LocalizedText; amount: number }[];

  cash: number;
  pinjolDebt: number;
  paylaterDebt: number;
  usedPinjolEver: boolean;
  pinjolAge?: number;
  criminalRecordSkck: boolean;
  ledger?: FinancialLedgerEntry[];

  education: EducationState;
  schedule: WeeklySchedule;
  certificates: CertificateId[];
  licenses: { simC: boolean; simA: boolean };
  simFailedThisYear: { simC: boolean; simA: boolean };
  certTakenThisYear: boolean;
  sportDoneThisYear: boolean;
  lifestyleDoneThisYear: boolean;
  retirementActivityDoneThisYear: boolean;
  toddlerActivityDoneThisYear?: boolean;
  piggyBankCountedThisYear?: boolean;
  sideHustleRoundsThisYear: number;
  shadyShortcutDoneThisYear: boolean;
  temuSapaLeftThisYear: number;
  insurance: InsuranceTier;
  sickCondition: LocalizedText | null;

  job: JobState | null;
  retired: boolean;
  pensionMonthly: number;
  businesses: OwnedBusiness[];

  holdings: Record<string, InvestmentHolding>;
  marketMultipliers: Record<string, number>;
  marketPriceHistory: Record<string, number[]>;
  autoInvest: AutoInvestConfig;
  vehicles: OwnedVehicle[];
  properties: OwnedProperty[];
  gadgets: OwnedGadget[];
  currentMacroShock: MacroShock | null;
  ihsgIndex: number;
  inflationPct: number;

  people: LifePerson[];
  pets: OwnedPet[];

  flags: Record<string, boolean | number | string>;
  seenEventIds?: string[];
  stamps: string[];
  keepsakes: KeepsakeDocument[];
  diary: DiaryEntry[];
  news: NewsAlert[];
  netWorthHistory: NetWorthSnapshot[];
  checkpoints: LifeCheckpoint[];
  yearlyChecklist: YearlyChecklistItem[];
  lastYearFinancialSummary: {
    income: number;
    expenses: number;
    investmentDelta: number;
  };
  nextYearPreview: LocalizedText | null;

  // Active modals & queues
  eventQueue: LifeEventModalData[];
  activeEvent: LifeEventModalData | null;
  activeMiniGame: MiniGameRequest | null;
  pendingMiniGameCallback?: {
    kind: MiniGameKind;
    meta?: Record<string, string | number>;
  } | null;

  // Tracking for Life Mirror (CERMIN DIRI)
  statsTracker: {
    impulsiveChoices: number;
    measuredChoices: number;
    reflectiveRethinks: number;
    empathyChoices: number;
    integrityChoices: number;
    shortcutAttempts: number;
    miniGamesWon: number;
    miniGamesPlayed: number;
    highestNetWorth: number;
    lowestHealth: number;
    yearsInCity: Record<string, number>;
    realLifeActionNote?: { value: string; ifThen: string };
  };

  isDead: boolean;
  causeOfDeath: LocalizedText | null;
  regretNote: LocalizedText | null;
  eulogyHighlights: LocalizedText[];
}

export function l(text: LocalizedText, lang: Language): string {
  return text[lang];
}
