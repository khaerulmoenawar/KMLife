import { Scenario } from '@/types/story';
import { MAIN_KEEPSAKES } from './keepsakes';
import { CHAPTER1_NODES } from './stories/chapter1';
import { CHAPTER2_NODES } from './stories/chapter2';
import { CHAPTER3_NODES } from './stories/chapter3';
import { CHAPTER4_NODES } from './stories/chapter4';
import { CHAPTER5_NODES } from './stories/chapter5';
import { MAIN_ENDINGS } from './stories/endings';
import { RANDOM_ENCOUNTERS } from './randomEncounters';
import { ALL_SIDE_MISSIONS } from './sideMissions';
import { WHATIF_SCENARIOS } from './whatIfScenarios';
import { buildDailyScenario } from './dailyDilemmas';
import { getTodayDateSeed } from '@/engine/prng';

export const MAIN_SCENARIO: Scenario = {
  id: 'main-life',
  mode: 'main',
  title: { id: 'Garis Waktu: 17 ke 35', en: 'Timeline: Seventeen to Thirty-Five' },
  subtitle: {
    id: '5 Babak · 105 Persimpangan · 28 Misi Sampingan · 16 Akhir Hidup',
    en: '5 Chapters · 105 Crossroads · 28 Side Missions · 16 Endings',
  },
  tagline: {
    id: 'Dari beranda hujan di Yogyakarta sampai laci kenangan di usia tiga puluh lima. Rancang karaktermu, bangun ikatan dengan 8 tokoh, tuntaskan misi sampingan, dan lihat gema keputusanmu sepuluh tahun kemudian.',
    en: 'From a rainy porch in Yogyakarta to a keepsake drawer at thirty-five. Craft your character, build bonds across 8 illustrated characters, finish multi-step quests, and meet echoes of your choices a decade later.',
  },
  durationLabel: { id: '20–35 Menit · Replay Dalam', en: '20–35 Min · Deep Replay' },
  twistLabel: {
    id: 'Karakter Kustom · 8 NPC Ekspresif · 28 Misi · 42 Selingan',
    en: 'Custom Origin & Traits · 8 Expressive NPCs · 28 Quests · 42 Encounters',
  },
  atmosphere: 'amber',
  initialStats: {
    vitality: 62,
    clarity: 54,
    bond: 58,
    fortune: 44,
  },
  startNodeId: 'c1_01_veranda',
  nodes: {
    ...CHAPTER1_NODES,
    ...CHAPTER2_NODES,
    ...CHAPTER3_NODES,
    ...CHAPTER4_NODES,
    ...CHAPTER5_NODES,
  },
  endings: MAIN_ENDINGS,
  keepsakes: MAIN_KEEPSAKES,
  randomEventPool: RANDOM_ENCOUNTERS,
  sideMissions: ALL_SIDE_MISSIONS,
};

export function getBuiltInScenarios(dateSeed: string = getTodayDateSeed()): Scenario[] {
  return [MAIN_SCENARIO, ...WHATIF_SCENARIOS, buildDailyScenario(dateSeed)];
}

export function findScenarioById(
  scenarioId: string,
  customScenario?: Scenario | null,
  dateSeed?: string
): Scenario | null {
  if (customScenario && customScenario.id === scenarioId) {
    return customScenario;
  }
  if (scenarioId === MAIN_SCENARIO.id) {
    return MAIN_SCENARIO;
  }
  const whatIf = WHATIF_SCENARIOS.find((s) => s.id === scenarioId);
  if (whatIf) return whatIf;

  if (scenarioId.startsWith('daily-')) {
    const seed = dateSeed ?? scenarioId.slice('daily-'.length);
    return buildDailyScenario(seed);
  }
  return null;
}

export { WHATIF_SCENARIOS, buildDailyScenario };
