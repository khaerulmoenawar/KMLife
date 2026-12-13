export type Language = 'id' | 'en';

export interface LocalizedText {
  id: string;
  en: string;
}

export type StatKey = 'vitality' | 'clarity' | 'bond' | 'fortune';

export const STAT_KEYS: readonly StatKey[] = [
  'vitality',
  'clarity',
  'bond',
  'fortune',
] as const;

export type Stats = Record<StatKey, number>;

export type StatDeltas = Partial<Record<StatKey, number>>;

export type Atmosphere = 'obsidian' | 'amber' | 'crimson' | 'indigo' | 'sage';

export type FlagValue = boolean | number;
export type FlagMap = Record<string, FlagValue>;

export type KeepsakeCategory = 'keepsake' | 'scar' | 'memory';

export type NpcExpression =
  | 'neutral'
  | 'happy'
  | 'worried'
  | 'angry'
  | 'shocked'
  | 'sad'
  | 'smirk';

export type HairStyleId =
  | 'short'
  | 'bob'
  | 'wavy'
  | 'curly'
  | 'bun'
  | 'hijab'
  | 'sidepart'
  | 'fringe';

export type AccessoryId =
  | 'none'
  | 'round_glasses'
  | 'square_glasses'
  | 'earrings'
  | 'headphones'
  | 'scarf';

export type OutfitId =
  | 'crewneck'
  | 'blazer'
  | 'denim'
  | 'batik'
  | 'hoodie'
  | 'cardigan';

export interface AvatarConfig {
  skinTone: string;
  hairStyle: HairStyleId;
  hairColor: string;
  expression: NpcExpression;
  accessory: AccessoryId;
  outfit: OutfitId;
  outfitColor: string;
  backdropColor: string;
}

export type OriginId =
  | 'scholarship'
  | 'smalltown'
  | 'eldest'
  | 'hustler'
  | 'creative'
  | 'heir';

export type TraitId =
  | 'empathetic'
  | 'stubborn'
  | 'silver_tongued'
  | 'overthinker'
  | 'risk_taker'
  | 'pragmatic'
  | 'observant'
  | 'loyal'
  | 'night_owl'
  | 'minimalist'
  | 'ambitious'
  | 'calm_under_fire';

export type AmbitionId =
  | 'financial_freedom'
  | 'lasting_craft'
  | 'rebuild_home'
  | 'world_traveler'
  | 'warm_circle'
  | 'quiet_justice';

export type PronounSet = 'id_neutral' | 'she_her' | 'he_him' | 'they_them';

export type StartingStageId = '17_sma' | '20_rantau' | '23_firstjob';

export interface PlayerProfile {
  name: string;
  pronouns: PronounSet;
  startingStage: StartingStageId;
  originId: OriginId;
  traits: TraitId[];
  ambitionId: AmbitionId;
  avatar: AvatarConfig;
}

export interface NpcDefinition {
  id: string;
  name: string;
  role: LocalizedText;
  bio: LocalizedText;
  accentColor: string;
  initialAffinity: number;
  avatar: AvatarConfig;
}

export interface Keepsake {
  id: string;
  category: KeepsakeCategory;
  name: LocalizedText;
  description: LocalizedText;
  originTag: LocalizedText;
  icon:
    | 'watch'
    | 'ticket'
    | 'key'
    | 'mail'
    | 'disc'
    | 'book'
    | 'flame'
    | 'compass'
    | 'heart-crack'
    | 'feather'
    | 'cloud-rain'
    | 'coffee'
    | 'receipt'
    | 'camera'
    | 'train'
    | 'shield'
    | 'award'
    | 'briefcase'
    | 'music'
    | 'star';
  secretHint?: LocalizedText;
}

export interface Condition {
  minStat?: Partial<Record<StatKey, number>>;
  maxStat?: Partial<Record<StatKey, number>>;
  requiredFlags?: Record<string, FlagValue>;
  forbiddenFlags?: string[];
  requiredKeepsakes?: string[];
  minFlagNumber?: { key: string; gte: number };
  requiredOrigin?: OriginId;
  requiredTrait?: TraitId;
  minNpcAffinity?: { npcId: string; gte: number };
}

export interface FlagMutation {
  key: string;
  value?: FlagValue;
  increment?: number;
}

export interface OutcomePayload {
  narrative: LocalizedText;
  statDeltas?: StatDeltas;
  flagMutations?: FlagMutation[];
  grantKeepsakeId?: string;
  removeKeepsakeId?: string;
  npcAffinityDeltas?: Record<string, number>;
  npcReaction?: {
    npcId: string;
    expression: NpcExpression;
    line?: LocalizedText;
  };
  offerQuestId?: string;
  nextNodeId: string; // Node ID, 'ending:<id>', 'RESOLVE_ENDING', or '__RETURN__'
}

export interface RiskCheck {
  stat: StatKey;
  baseChance: number;
  statWeight?: number;
  bonusKeepsakeId?: string;
  bonusKeepsakeAmount?: number;
  bonusTraitId?: TraitId;
  bonusTraitAmount?: number;
  successLabel: LocalizedText;
  failureLabel: LocalizedText;
  onSuccess: OutcomePayload;
  onFailure: OutcomePayload;
}

export type BadgeTone = 'coral' | 'marigold' | 'mint' | 'cobalt' | 'lilac';

export interface Choice {
  id: string;
  label: LocalizedText;
  subtext?: LocalizedText;
  impactHints?: StatKey[];
  condition?: Condition;
  unlockBadge?: LocalizedText;
  badgeTone?: BadgeTone;
  isPivotal?: boolean;
  baseCommunityShare?: number;
  outcome?: OutcomePayload;
  riskCheck?: RiskCheck;
}

export interface CallbackInsert {
  id: string;
  condition: Condition;
  callbackLabel: LocalizedText;
  text: LocalizedText;
}

export interface StoryNode {
  id: string;
  act: number; // 1..5
  chapter: LocalizedText;
  age?: number;
  year?: number;
  location: LocalizedText;
  title: LocalizedText;
  atmosphere: Atmosphere;
  speaker?: {
    npcId: string;
    expression: NpcExpression;
    caption?: LocalizedText;
  };
  paragraphs: LocalizedText[];
  callbacks?: CallbackInsert[];
  timerSeconds?: number;
  timeoutOutcome?: OutcomePayload;
  allowGhostEcho?: boolean;
  choices: Choice[];
}

export interface EndingDefinition {
  id: string;
  code: string;
  title: LocalizedText;
  archetype: LocalizedText;
  archetypeSubtitle: LocalizedText;
  atmosphere: Atmosphere;
  quote: LocalizedText;
  epilogue: LocalizedText[];
  rarityFallback: number;
  priority: number;
  isSecret?: boolean;
  condition?: Condition;
  unlockHint: LocalizedText;
}

export type QuestCategory = 'career' | 'social' | 'family' | 'mystery';

export interface SideMissionChoice {
  id: string;
  label: LocalizedText;
  subtext?: LocalizedText;
  requiredTrait?: TraitId;
  requiredOrigin?: OriginId;
  badgeTone?: BadgeTone;
  outcomeText: LocalizedText;
  statDeltas?: StatDeltas;
  npcAffinityDeltas?: Record<string, number>;
  flagMutations?: FlagMutation[];
  reactionExpression?: NpcExpression;
}

export interface SideMissionStep {
  id: string;
  title: LocalizedText;
  location: LocalizedText;
  prompt: LocalizedText;
  speakerExpression: NpcExpression;
  choices: SideMissionChoice[];
}

export interface SideMission {
  id: string;
  category: QuestCategory;
  title: LocalizedText;
  summary: LocalizedText;
  giverNpcId: string;
  unlockAct: number; // 1..4
  deadlineTurns: number;
  rewardKeepsakeId?: string;
  rewardStatDeltas: StatDeltas;
  rewardAffinityDelta: number;
  completionFlag: string;
  mainStoryPayoffHint: LocalizedText;
  steps: SideMissionStep[];
}

export interface ActiveQuestState {
  questId: string;
  status: 'active' | 'completed' | 'failed';
  currentStepIndex: number;
  startedAtTurn: number;
  deadlineTurn: number;
  completedAtTurn?: number;
}

export type ScenarioMode = 'main' | 'whatif' | 'daily' | 'custom';

export interface RandomInterlude {
  id: string;
  minTurn: number;
  maxTurn: number;
  triggerAct?: number;
  condition?: Condition;
  node: StoryNode;
}

export interface Scenario {
  id: string;
  mode: ScenarioMode;
  title: LocalizedText;
  subtitle: LocalizedText;
  tagline: LocalizedText;
  durationLabel: LocalizedText;
  twistLabel?: LocalizedText;
  atmosphere: Atmosphere;
  initialStats: Stats;
  startNodeId: string;
  nodes: Record<string, StoryNode>;
  endings: Record<string, EndingDefinition>;
  keepsakes?: Record<string, Keepsake>;
  randomEventPool?: RandomInterlude[];
  sideMissions?: SideMission[];
  author?: string;
}

export interface RunHistoryEntry {
  turn: number;
  nodeId: string;
  nodeTitle: LocalizedText;
  chapter: LocalizedText;
  age?: number;
  choiceId: string;
  choiceLabel: LocalizedText;
  outcomeText: LocalizedText;
  statDeltas: StatDeltas;
  statsAfter: Stats;
  isPivotal: boolean;
  wasRiskCheck?: boolean;
  riskSucceeded?: boolean;
  riskChance?: number;
  wasTimeout?: boolean;
  grantedKeepsakeId?: string;
  triggeredCallbacks: string[];
  communitySharePct?: number;
}

export interface PendingOutcomeView {
  nodeId: string;
  choiceId: string;
  choiceLabel: LocalizedText;
  outcome: OutcomePayload;
  actualDeltas: StatDeltas;
  npcAffinityDeltas?: Record<string, number>;
  grantedKeepsakeId?: string;
  wasRiskCheck?: boolean;
  riskSucceeded?: boolean;
  riskChance?: number;
  wasTimeout?: boolean;
  communityPercentages: Record<string, number>;
  communityTotalVotes: number;
}

export interface ActiveRunState {
  runId: string;
  scenarioId: string;
  mode: ScenarioMode;
  seed: string;
  dateSeed?: string;
  profile: PlayerProfile;
  currentNodeId: string;
  pendingReturnNodeId: string | null;
  triggeredInterludeIds: string[];
  turn: number;
  stats: Stats;
  statHistory: Array<{ turn: number; stats: Stats }>;
  npcAffinities: Record<string, number>;
  flags: FlagMap;
  keepsakeIds: string[];
  quests: Record<string, ActiveQuestState>;
  visitedNodeIds: string[];
  history: RunHistoryEntry[];
  pendingOutcome: PendingOutcomeView | null;
  completedEndingId: string | null;
  startedAt: number;
  completedAt: number | null;
}

export interface ChallengePayload {
  v: 1;
  challengerName: string;
  scenarioId: string;
  mode: ScenarioMode;
  dateSeed?: string;
  endingId: string;
  archetype: LocalizedText;
  endingTitle: LocalizedText;
  finalStats: Stats;
  pivotalChoices: Array<{
    nodeId: string;
    choiceId: string;
    nodeTitle: LocalizedText;
    choiceLabel: LocalizedText;
  }>;
  keepsakeIds: string[];
  turns: number;
}

export interface GhostEcho {
  id: string;
  scenarioId: string;
  nodeId: string;
  message: string;
  authorTag: string;
  lang: Language;
  createdAt: string;
}

export interface ValidationIssue {
  severity: 'error' | 'warning';
  code: string;
  nodeId?: string;
  message: string;
}

export interface ValidationReport {
  scenarioId: string;
  valid: boolean;
  nodeCount: number;
  interludeCount: number;
  questCount: number;
  endingCount: number;
  reachableNodeCount: number;
  reachableEndingIds: string[];
  unreachableNodeIds: string[];
  unreachableEndingIds: string[];
  issues: ValidationIssue[];
}
