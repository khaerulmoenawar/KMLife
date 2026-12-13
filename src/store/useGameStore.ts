import { create } from 'zustand';
import { createJSONStorage, persist, StateStorage } from 'zustand/middleware';
import {
  ActiveQuestState,
  ActiveRunState,
  ChallengePayload,
  FlagMap,
  Language,
  LocalizedText,
  NpcExpression,
  PlayerProfile,
  RunHistoryEntry,
  Scenario,
  StatDeltas,
  Stats,
} from '@/types/story';
import {
  applyFlagMutations,
  applyNpcAffinityDeltas,
  applyProfileStartingBonuses,
  applyStatDeltas,
  clampStats,
  computeSimulatedChoiceDistribution,
  ENDING_PREFIX,
  getNodeFromScenario,
  getTriggeredCallbacks,
  pickInterludeIfEligible,
  RESOLVE_ENDING_TOKEN,
  resolveChoiceOutcome,
  resolveEnding,
  RETURN_FROM_INTERLUDE_TOKEN,
} from '@/engine/narrativeEngine';
import { findScenarioById, MAIN_SCENARIO } from '@/data/scenarios';
import { DEFAULT_PROFILE } from '@/data/characterOptions';
import { getInitialNpcAffinities } from '@/data/npcs';
import { getTodayDateSeed } from '@/engine/prng';
import { soundEngine, triggerHaptic } from '@/engine/audio';
import {
  fetchCloudProfile,
  recordChoiceVote,
  recordEndingUnlock,
  syncCloudProfile,
} from '@/lib/supabase';

export type AppView =
  | 'home'
  | 'life_setup'
  | 'life_play'
  | 'creator'
  | 'play'
  | 'ending'
  | 'studio';
export type DrawerTab =
  | 'stats'
  | 'quests'
  | 'people'
  | 'keepsakes'
  | 'log'
  | 'archive'
  | null;

// Safe storage wrapper with in-memory fallback when localStorage is blocked/unavailable
const memoryFallback = new Map<string, string>();
const safeStorage: StateStorage = {
  getItem: (name) => {
    try {
      return window.localStorage.getItem(name);
    } catch {
      return memoryFallback.get(name) ?? null;
    }
  },
  setItem: (name, value) => {
    try {
      window.localStorage.setItem(name, value);
    } catch {
      memoryFallback.set(name, value);
    }
  },
  removeItem: (name) => {
    try {
      window.localStorage.removeItem(name);
    } catch {
      memoryFallback.delete(name);
    }
  },
};

export interface CompletedRunRecord {
  runId: string;
  scenarioId: string;
  endingId: string;
  completedAt: number;
  finalStats: Stats;
  turns: number;
}

export interface QuestStepFeedback {
  questId: string;
  stepTitle: LocalizedText;
  outcomeText: LocalizedText;
  expression: NpcExpression;
  actualDeltas: StatDeltas;
  npcAffinityDeltas: Record<string, number>;
  completedMission: boolean;
  rewardKeepsakeId?: string;
}

interface GameStoreState {
  // Preferences & UI
  lang: Language;
  muted: boolean;
  playerName: string;
  savedProfile: PlayerProfile;
  view: AppView;
  activeDrawer: DrawerTab;
  activeQuestModalId: string | null;
  questStepFeedback: QuestStepFeedback | null;
  isTransitioning: boolean;

  // Active playthrough & custom/challenge state
  activeRun: ActiveRunState | null;
  customScenario: Scenario | null;
  incomingChallenge: ChallengePayload | null;
  liveEndingRarity: number | null;
  lastDeltas: StatDeltas | null;
  lastDeltaSeq: number;
  newlyUnlockedKeepsakeId: string | null;

  // Persistent lifetime archive
  unlockedEndings: Record<string, string[]>;
  discoveredNodes: Record<string, string[]>;
  discoveredKeepsakes: string[];
  completedQuestIds: string[];
  dailyCompletedDates: string[];
  completedRuns: CompletedRunRecord[];
  totalChoicesMade: number;

  // Actions
  setLang: (lang: Language) => void;
  toggleMute: () => void;
  setPlayerName: (name: string) => void;
  setSavedProfile: (profile: PlayerProfile) => void;
  setView: (view: AppView) => void;
  setActiveDrawer: (tab: DrawerTab) => void;
  setCustomScenario: (scenario: Scenario | null) => void;
  setIncomingChallenge: (challenge: ChallengePayload | null) => void;
  clearNewKeepsakeToast: () => void;
  hydrateFromCloud: () => Promise<void>;

  startScenario: (
    scenario: Scenario,
    options?: {
      dateSeed?: string;
      keepChallenge?: boolean;
      profile?: PlayerProfile;
    }
  ) => void;
  resumeSavedRun: () => void;
  chooseOption: (choiceId: string) => Promise<void>;
  triggerTimeout: () => Promise<void>;
  advanceFromOutcome: () => void;
  abandonRun: () => void;
  getActiveScenario: () => Scenario | null;

  // Multi-step Side Missions
  acceptQuest: (questId: string) => void;
  openQuestModal: (questId: string) => void;
  closeQuestModal: () => void;
  clearQuestFeedback: () => void;
  resolveQuestStepChoice: (questId: string, choiceId: string) => void;
}

function uniquePush(list: string[] | undefined, value: string): string[] {
  const existing = list ?? [];
  return existing.includes(value) ? existing : [...existing, value];
}

function mergeUniqueLists(a: string[] | undefined, b: string[] | undefined): string[] {
  const set = new Set<string>([...(a ?? []), ...(b ?? [])]);
  return Array.from(set);
}

function mergeRecordLists(
  local: Record<string, string[]>,
  remote: Record<string, string[]>
): Record<string, string[]> {
  const merged: Record<string, string[]> = { ...local };
  for (const [key, list] of Object.entries(remote)) {
    if (Array.isArray(list)) {
      merged[key] = mergeUniqueLists(merged[key], list);
    }
  }
  return merged;
}

export const useGameStore = create<GameStoreState>()(
  persist(
    (set, get) => ({
      lang: 'id',
      muted: false,
      playerName: '',
      savedProfile: DEFAULT_PROFILE,
      view: 'home',
      activeDrawer: null,
      activeQuestModalId: null,
      questStepFeedback: null,
      isTransitioning: false,

      activeRun: null,
      customScenario: null,
      incomingChallenge: null,
      liveEndingRarity: null,
      lastDeltas: null,
      lastDeltaSeq: 0,
      newlyUnlockedKeepsakeId: null,

      unlockedEndings: {},
      discoveredNodes: {},
      discoveredKeepsakes: [],
      completedQuestIds: [],
      dailyCompletedDates: [],
      completedRuns: [],
      totalChoicesMade: 0,

      setLang: (lang) => set({ lang }),

      toggleMute: () => {
        const nextMuted = !get().muted;
        soundEngine.setMuted(nextMuted);
        set({ muted: nextMuted });
      },

      setPlayerName: (name) =>
        set((state) => ({
          playerName: name.slice(0, 28),
          savedProfile: { ...state.savedProfile, name: name.slice(0, 28) },
        })),

      setSavedProfile: (profile) =>
        set({
          savedProfile: profile,
          playerName: profile.name.slice(0, 28),
        }),

      setView: (view) =>
        set({
          view,
          activeDrawer: null,
          activeQuestModalId: null,
          questStepFeedback: null,
        }),

      setActiveDrawer: (tab) => {
        if (tab) soundEngine.playCardSlide();
        set({ activeDrawer: tab });
      },

      setCustomScenario: (scenario) => set({ customScenario: scenario }),

      setIncomingChallenge: (challenge) => set({ incomingChallenge: challenge }),

      clearNewKeepsakeToast: () => set({ newlyUnlockedKeepsakeId: null }),

      hydrateFromCloud: async () => {
        const cloud = await fetchCloudProfile();
        if (!cloud) return;
        set((state) => ({
          playerName: state.playerName || cloud.displayName.slice(0, 28),
          unlockedEndings: mergeRecordLists(state.unlockedEndings, cloud.unlockedEndings),
          discoveredNodes: mergeRecordLists(state.discoveredNodes, cloud.discoveredNodes),
          discoveredKeepsakes: mergeUniqueLists(
            state.discoveredKeepsakes,
            cloud.discoveredKeepsakes
          ),
          dailyCompletedDates: mergeUniqueLists(
            state.dailyCompletedDates,
            cloud.dailyCompletedDates
          ),
        }));
      },

      getActiveScenario: () => {
        const { activeRun, customScenario } = get();
        if (!activeRun) return null;
        return findScenarioById(
          activeRun.scenarioId,
          customScenario,
          activeRun.dateSeed
        );
      },

      startScenario: (scenario, options) => {
        const activeProfile: PlayerProfile = options?.profile ?? get().savedProfile;
        const dateSeed =
          options?.dateSeed ??
          (scenario.mode === 'daily' ? getTodayDateSeed() : undefined);
        const seed =
          scenario.mode === 'daily'
            ? `daily-${dateSeed}`
            : get().incomingChallenge && options?.keepChallenge
              ? `challenge-${scenario.id}-${get().incomingChallenge?.dateSeed ?? 'v1'}`
              : `${scenario.id}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

        const initialStats =
          scenario.mode === 'main'
            ? applyProfileStartingBonuses(scenario.initialStats, activeProfile)
            : clampStats(scenario.initialStats);

        const initialFlags: FlagMap = {
          [`origin_${activeProfile.originId}`]: true,
          [`ambition_${activeProfile.ambitionId}`]: true,
        };
        for (const trait of activeProfile.traits) {
          initialFlags[`trait_${trait}`] = true;
        }

        // Seed 2 approachable starter quests in Main Story so the Quest tracker comes alive immediately
        const initialQuests: Record<string, ActiveQuestState> = {};
        if (scenario.mode === 'main' && scenario.sideMissions) {
          const starterIds = ['sm_social_zine_night', 'sm_family_photo_album'];
          for (const id of starterIds) {
            const mission = scenario.sideMissions.find((m) => m.id === id);
            if (mission) {
              initialQuests[mission.id] = {
                questId: mission.id,
                status: 'active',
                currentStepIndex: 0,
                startedAtTurn: 1,
                deadlineTurn: 1 + mission.deadlineTurns,
              };
            }
          }
        }

        const run: ActiveRunState = {
          runId: `run-${Date.now()}`,
          scenarioId: scenario.id,
          mode: scenario.mode,
          seed,
          dateSeed,
          profile: activeProfile,
          currentNodeId: scenario.startNodeId,
          pendingReturnNodeId: null,
          triggeredInterludeIds: [],
          turn: 1,
          stats: initialStats,
          statHistory: [{ turn: 0, stats: initialStats }],
          npcAffinities: getInitialNpcAffinities(),
          flags: initialFlags,
          keepsakeIds: [],
          quests: initialQuests,
          visitedNodeIds: [scenario.startNodeId],
          history: [],
          pendingOutcome: null,
          completedEndingId: null,
          startedAt: Date.now(),
          completedAt: null,
        };

        soundEngine.setMuted(get().muted);
        soundEngine.startAmbient(scenario.atmosphere);
        soundEngine.playCardSlide();
        triggerHaptic(12);

        const discovered = get().discoveredNodes;
        set({
          savedProfile: activeProfile,
          playerName: activeProfile.name || get().playerName,
          activeRun: run,
          customScenario: scenario.mode === 'custom' ? scenario : get().customScenario,
          incomingChallenge: options?.keepChallenge ? get().incomingChallenge : null,
          view: 'play',
          activeDrawer: null,
          activeQuestModalId: null,
          questStepFeedback: null,
          isTransitioning: false,
          liveEndingRarity: null,
          lastDeltas: null,
          newlyUnlockedKeepsakeId: null,
          discoveredNodes: {
            ...discovered,
            [scenario.id]: uniquePush(discovered[scenario.id], scenario.startNodeId),
          },
        });
      },

      resumeSavedRun: () => {
        const run = get().activeRun;
        if (!run) return;
        const scenario = get().getActiveScenario();
        if (!scenario) return;

        soundEngine.setMuted(get().muted);
        soundEngine.startAmbient(scenario.atmosphere);
        soundEngine.playCardSlide();

        set({
          view: run.completedEndingId ? 'ending' : 'play',
          activeDrawer: null,
          activeQuestModalId: null,
          isTransitioning: false,
        });
      },

      chooseOption: async (choiceId) => {
        const state = get();
        if (state.isTransitioning) return;
        const run = state.activeRun;
        if (!run || run.pendingOutcome || run.completedEndingId) return;

        const scenario = state.getActiveScenario();
        if (!scenario) return;
        const node = getNodeFromScenario(scenario, run.currentNodeId);
        if (!node) return;
        const choice = node.choices.find((c) => c.id === choiceId);
        if (!choice) return;

        set({ isTransitioning: true });
        soundEngine.playClick();
        triggerHaptic(14);

        const resolved = resolveChoiceOutcome(choice, run);
        const { outcome, wasRiskCheck, riskSucceeded, riskChance } = resolved;

        if (wasRiskCheck) {
          soundEngine.playRollResult(Boolean(riskSucceeded));
          triggerHaptic(riskSucceeded ? [14, 40, 18] : [35, 30, 35]);
        }

        const { nextStats, actualDeltas } = applyStatDeltas(
          run.stats,
          outcome.statDeltas
        );
        const { nextAffinities, actualDeltas: affinityDeltas } =
          applyNpcAffinityDeltas(run.npcAffinities ?? getInitialNpcAffinities(), outcome.npcAffinityDeltas);
        const nextFlags = applyFlagMutations(run.flags, outcome.flagMutations);

        let nextKeepsakes = [...run.keepsakeIds];
        let grantedKeepsakeId: string | undefined;
        if (
          outcome.grantKeepsakeId &&
          !nextKeepsakes.includes(outcome.grantKeepsakeId)
        ) {
          nextKeepsakes.push(outcome.grantKeepsakeId);
          grantedKeepsakeId = outcome.grantKeepsakeId;
          soundEngine.playMemoryUnlock();
        }
        if (outcome.removeKeepsakeId) {
          nextKeepsakes = nextKeepsakes.filter((id) => id !== outcome.removeKeepsakeId);
        }

        // Auto-offer side mission if outcome unlocks one
        const nextQuests = { ...(run.quests ?? {}) };
        if (outcome.offerQuestId && !nextQuests[outcome.offerQuestId]) {
          const offered = scenario.sideMissions?.find(
            (m) => m.id === outcome.offerQuestId
          );
          if (offered) {
            nextQuests[offered.id] = {
              questId: offered.id,
              status: 'active',
              currentStepIndex: 0,
              startedAtTurn: run.turn,
              deadlineTurn: run.turn + offered.deadlineTurns,
            };
          }
        }

        const liveCounts = await recordChoiceVote(scenario.id, node.id, choice.id);
        const { percentages, totalVotes } = computeSimulatedChoiceDistribution(
          node,
          choice.id,
          liveCounts ?? undefined
        );

        const triggeredCallbacks = getTriggeredCallbacks(
          node,
          run.stats,
          run.flags,
          run.keepsakeIds,
          run.profile,
          run.npcAffinities
        ).map((c) => c.id);

        const historyEntry: RunHistoryEntry = {
          turn: run.turn,
          nodeId: node.id,
          nodeTitle: node.title,
          chapter: node.chapter,
          age: node.age,
          choiceId: choice.id,
          choiceLabel: choice.label,
          outcomeText: outcome.narrative,
          statDeltas: actualDeltas,
          statsAfter: nextStats,
          isPivotal: Boolean(choice.isPivotal),
          wasRiskCheck,
          riskSucceeded,
          riskChance,
          grantedKeepsakeId,
          triggeredCallbacks,
          communitySharePct: percentages[choice.id],
        };

        const nextDiscoveredKeepsakes = grantedKeepsakeId
          ? uniquePush(state.discoveredKeepsakes, grantedKeepsakeId)
          : state.discoveredKeepsakes;

        set({
          activeRun: {
            ...run,
            stats: nextStats,
            statHistory: [...run.statHistory, { turn: run.turn, stats: nextStats }],
            npcAffinities: nextAffinities,
            flags: nextFlags,
            keepsakeIds: nextKeepsakes,
            quests: nextQuests,
            history: [...run.history, historyEntry],
            pendingOutcome: {
              nodeId: node.id,
              choiceId: choice.id,
              choiceLabel: choice.label,
              outcome,
              actualDeltas,
              npcAffinityDeltas: affinityDeltas,
              grantedKeepsakeId,
              wasRiskCheck,
              riskSucceeded,
              riskChance,
              communityPercentages: percentages,
              communityTotalVotes: totalVotes,
            },
          },
          discoveredKeepsakes: nextDiscoveredKeepsakes,
          totalChoicesMade: state.totalChoicesMade + 1,
          lastDeltas: actualDeltas,
          lastDeltaSeq: state.lastDeltaSeq + 1,
          newlyUnlockedKeepsakeId: grantedKeepsakeId ?? null,
          isTransitioning: false,
        });
      },

      triggerTimeout: async () => {
        const state = get();
        if (state.isTransitioning) return;
        const run = state.activeRun;
        if (!run || run.pendingOutcome || run.completedEndingId) return;

        const scenario = state.getActiveScenario();
        if (!scenario) return;
        const node = getNodeFromScenario(scenario, run.currentNodeId);
        if (!node || !node.timeoutOutcome) return;

        set({ isTransitioning: true });
        soundEngine.playHeartbeat(0.95);
        triggerHaptic([40, 60, 40]);

        const outcome = node.timeoutOutcome;
        const { nextStats, actualDeltas } = applyStatDeltas(
          run.stats,
          outcome.statDeltas
        );
        const { nextAffinities, actualDeltas: affinityDeltas } =
          applyNpcAffinityDeltas(run.npcAffinities ?? getInitialNpcAffinities(), outcome.npcAffinityDeltas);
        const nextFlags = applyFlagMutations(run.flags, outcome.flagMutations);

        const nextKeepsakes = [...run.keepsakeIds];
        let grantedKeepsakeId: string | undefined;
        if (
          outcome.grantKeepsakeId &&
          !nextKeepsakes.includes(outcome.grantKeepsakeId)
        ) {
          nextKeepsakes.push(outcome.grantKeepsakeId);
          grantedKeepsakeId = outcome.grantKeepsakeId;
        }

        const { percentages, totalVotes } = computeSimulatedChoiceDistribution(
          node,
          '__TIMEOUT__'
        );

        const timeoutLabel = {
          id: 'Kebimbangan (Waktu Habis)',
          en: 'Indecision (Time Expired)',
        };

        const historyEntry: RunHistoryEntry = {
          turn: run.turn,
          nodeId: node.id,
          nodeTitle: node.title,
          chapter: node.chapter,
          age: node.age,
          choiceId: '__TIMEOUT__',
          choiceLabel: timeoutLabel,
          outcomeText: outcome.narrative,
          statDeltas: actualDeltas,
          statsAfter: nextStats,
          isPivotal: true,
          wasTimeout: true,
          grantedKeepsakeId,
          triggeredCallbacks: [],
          communitySharePct: percentages['__TIMEOUT__'] ?? 9,
        };

        set({
          activeRun: {
            ...run,
            stats: nextStats,
            statHistory: [...run.statHistory, { turn: run.turn, stats: nextStats }],
            npcAffinities: nextAffinities,
            flags: nextFlags,
            keepsakeIds: nextKeepsakes,
            history: [...run.history, historyEntry],
            pendingOutcome: {
              nodeId: node.id,
              choiceId: '__TIMEOUT__',
              choiceLabel: timeoutLabel,
              outcome,
              actualDeltas,
              npcAffinityDeltas: affinityDeltas,
              grantedKeepsakeId,
              wasTimeout: true,
              communityPercentages: percentages,
              communityTotalVotes: totalVotes,
            },
          },
          discoveredKeepsakes: grantedKeepsakeId
            ? uniquePush(state.discoveredKeepsakes, grantedKeepsakeId)
            : state.discoveredKeepsakes,
          totalChoicesMade: state.totalChoicesMade + 1,
          lastDeltas: actualDeltas,
          lastDeltaSeq: state.lastDeltaSeq + 1,
          newlyUnlockedKeepsakeId: grantedKeepsakeId ?? null,
          isTransitioning: false,
        });
      },

      advanceFromOutcome: () => {
        const state = get();
        if (state.isTransitioning) return;
        const run = state.activeRun;
        if (!run || !run.pendingOutcome) return;
        const scenario = state.getActiveScenario();
        if (!scenario) return;

        set({ isTransitioning: true });
        soundEngine.playCardSlide();

        let targetId = run.pendingOutcome.outcome.nextNodeId;
        let nextPendingReturn = run.pendingReturnNodeId;
        let nextTriggeredInterludes = run.triggeredInterludeIds;

        if (targetId === RETURN_FROM_INTERLUDE_TOKEN) {
          targetId = run.pendingReturnNodeId ?? RESOLVE_ENDING_TOKEN;
          nextPendingReturn = null;
        }

        if (
          targetId === RESOLVE_ENDING_TOKEN ||
          targetId.startsWith(ENDING_PREFIX)
        ) {
          const ending = resolveEnding(
            scenario,
            targetId,
            run.stats,
            run.flags,
            run.keepsakeIds,
            run.profile,
            run.npcAffinities
          );

          soundEngine.playEndingChime(ending.atmosphere);
          soundEngine.setAmbientMood(ending.atmosphere);
          triggerHaptic([20, 40, 30]);

          const updatedEndings = {
            ...state.unlockedEndings,
            [scenario.id]: uniquePush(state.unlockedEndings[scenario.id], ending.id),
          };
          const updatedDailyDates =
            run.mode === 'daily' && run.dateSeed
              ? uniquePush(state.dailyCompletedDates, run.dateSeed)
              : state.dailyCompletedDates;

          const record: CompletedRunRecord = {
            runId: run.runId,
            scenarioId: scenario.id,
            endingId: ending.id,
            completedAt: Date.now(),
            finalStats: run.stats,
            turns: run.history.length,
          };

          const completedRun: ActiveRunState = {
            ...run,
            pendingOutcome: null,
            pendingReturnNodeId: null,
            completedEndingId: ending.id,
            completedAt: Date.now(),
          };

          set({
            activeRun: completedRun,
            view: 'ending',
            unlockedEndings: updatedEndings,
            dailyCompletedDates: updatedDailyDates,
            completedRuns: [record, ...state.completedRuns].slice(0, 30),
            liveEndingRarity: ending.rarityFallback,
            isTransitioning: false,
          });

          void recordEndingUnlock(scenario.id, ending.id).then((res) => {
            if (res) {
              set({ liveEndingRarity: res.rarityPct });
            }
          });
          void syncCloudProfile({
            displayName: run.profile?.name || state.playerName || 'Pengelana',
            unlockedEndings: updatedEndings,
            discoveredNodes: state.discoveredNodes,
            discoveredKeepsakes: state.discoveredKeepsakes,
            dailyCompletedDates: updatedDailyDates,
            totalRuns: state.completedRuns.length + 1,
            lastStats: run.stats,
          });
          return;
        }

        const interlude = pickInterludeIfEligible(scenario, run, targetId);
        let actualNextId = targetId;
        if (interlude) {
          nextPendingReturn = targetId;
          actualNextId = interlude.node.id;
          nextTriggeredInterludes = [...nextTriggeredInterludes, interlude.id];
        }

        const nextTurn = run.turn + 1;

        // Expire any active side quests past their deadline turn
        const nextQuests: Record<string, ActiveQuestState> = {};
        for (const [qId, qState] of Object.entries(run.quests ?? {})) {
          if (qState.status === 'active' && nextTurn > qState.deadlineTurn) {
            nextQuests[qId] = { ...qState, status: 'failed' };
          } else {
            nextQuests[qId] = qState;
          }
        }

        const nextDiscoveredNodes = {
          ...state.discoveredNodes,
          [scenario.id]: uniquePush(state.discoveredNodes[scenario.id], actualNextId),
        };

        set({
          activeRun: {
            ...run,
            currentNodeId: actualNextId,
            pendingReturnNodeId: nextPendingReturn,
            triggeredInterludeIds: nextTriggeredInterludes,
            turn: nextTurn,
            quests: nextQuests,
            visitedNodeIds: uniquePush(run.visitedNodeIds, actualNextId),
            pendingOutcome: null,
          },
          discoveredNodes: nextDiscoveredNodes,
          isTransitioning: false,
        });
      },

      acceptQuest: (questId) => {
        const state = get();
        const run = state.activeRun;
        const scenario = state.getActiveScenario();
        if (!run || !scenario?.sideMissions) return;
        const mission = scenario.sideMissions.find((m) => m.id === questId);
        if (!mission) return;
        if (run.quests[questId]) return;

        soundEngine.playClick();
        triggerHaptic(10);

        set({
          activeRun: {
            ...run,
            quests: {
              ...run.quests,
              [questId]: {
                questId,
                status: 'active',
                currentStepIndex: 0,
                startedAtTurn: run.turn,
                deadlineTurn: run.turn + mission.deadlineTurns,
              },
            },
          },
        });
      },

      openQuestModal: (questId) => {
        soundEngine.playCardSlide();
        set({
          activeDrawer: null,
          activeQuestModalId: questId,
          questStepFeedback: null,
        });
      },

      closeQuestModal: () => {
        set({ activeQuestModalId: null, questStepFeedback: null });
      },

      clearQuestFeedback: () => {
        set({ questStepFeedback: null });
      },

      resolveQuestStepChoice: (questId, choiceId) => {
        const state = get();
        const run = state.activeRun;
        const scenario = state.getActiveScenario();
        if (!run || !scenario?.sideMissions) return;

        const mission = scenario.sideMissions.find((m) => m.id === questId);
        const qState = run.quests[questId];
        if (!mission || !qState || qState.status !== 'active') return;

        const step = mission.steps[qState.currentStepIndex];
        if (!step) return;
        const choice = step.choices.find((c) => c.id === choiceId);
        if (!choice) return;

        soundEngine.playClick();
        triggerHaptic(14);

        const isFinalStep = qState.currentStepIndex >= mission.steps.length - 1;

        // Combine step stat deltas + completion reward deltas if finishing mission
        const combinedStats: StatDeltas = { ...(choice.statDeltas ?? {}) };
        if (isFinalStep) {
          for (const [k, v] of Object.entries(mission.rewardStatDeltas)) {
            const statKey = k as keyof StatDeltas;
            combinedStats[statKey] = (combinedStats[statKey] ?? 0) + (v ?? 0);
          }
        }
        const { nextStats, actualDeltas } = applyStatDeltas(run.stats, combinedStats);

        const combinedAffinity: Record<string, number> = {
          ...(choice.npcAffinityDeltas ?? {}),
        };
        if (isFinalStep && mission.rewardAffinityDelta) {
          combinedAffinity[mission.giverNpcId] =
            (combinedAffinity[mission.giverNpcId] ?? 0) +
            mission.rewardAffinityDelta;
        }
        const { nextAffinities, actualDeltas: actualAffinityDeltas } =
          applyNpcAffinityDeltas(run.npcAffinities, combinedAffinity);

        let nextFlags = applyFlagMutations(run.flags, choice.flagMutations);
        const nextKeepsakes = [...run.keepsakeIds];
        let rewardKeepsakeId: string | undefined;

        if (isFinalStep) {
          nextFlags = applyFlagMutations(nextFlags, [
            { key: mission.completionFlag, value: true },
            { key: 'completed_quests_count', increment: 1 },
          ]);
          if (
            mission.rewardKeepsakeId &&
            !nextKeepsakes.includes(mission.rewardKeepsakeId)
          ) {
            nextKeepsakes.push(mission.rewardKeepsakeId);
            rewardKeepsakeId = mission.rewardKeepsakeId;
          }
          soundEngine.playMemoryUnlock();
          triggerHaptic([16, 40, 24]);
        }

        const updatedQuestState: ActiveQuestState = isFinalStep
          ? {
              ...qState,
              status: 'completed',
              currentStepIndex: mission.steps.length,
              completedAtTurn: run.turn,
            }
          : {
              ...qState,
              currentStepIndex: qState.currentStepIndex + 1,
            };

        set({
          activeRun: {
            ...run,
            stats: nextStats,
            npcAffinities: nextAffinities,
            flags: nextFlags,
            keepsakeIds: nextKeepsakes,
            quests: {
              ...run.quests,
              [questId]: updatedQuestState,
            },
          },
          discoveredKeepsakes: rewardKeepsakeId
            ? uniquePush(state.discoveredKeepsakes, rewardKeepsakeId)
            : state.discoveredKeepsakes,
          completedQuestIds: isFinalStep
            ? uniquePush(state.completedQuestIds, questId)
            : state.completedQuestIds,
          lastDeltas: actualDeltas,
          lastDeltaSeq: state.lastDeltaSeq + 1,
          newlyUnlockedKeepsakeId: rewardKeepsakeId ?? state.newlyUnlockedKeepsakeId,
          questStepFeedback: {
            questId,
            stepTitle: step.title,
            outcomeText: choice.outcomeText,
            expression: choice.reactionExpression ?? 'happy',
            actualDeltas,
            npcAffinityDeltas: actualAffinityDeltas,
            completedMission: isFinalStep,
            rewardKeepsakeId,
          },
        });
      },

      abandonRun: () => {
        soundEngine.playCardSlide();
        set({
          activeRun: null,
          view: 'home',
          activeDrawer: null,
          activeQuestModalId: null,
          questStepFeedback: null,
          incomingChallenge: null,
          liveEndingRarity: null,
          isTransitioning: false,
        });
      },
    }),
    {
      name: 'itslife-store-v2',
      storage: createJSONStorage(() => safeStorage),
      partialize: (state) => ({
        lang: state.lang,
        muted: state.muted,
        playerName: state.playerName,
        savedProfile: state.savedProfile,
        activeRun: state.activeRun,
        customScenario: state.customScenario,
        unlockedEndings: state.unlockedEndings,
        discoveredNodes: state.discoveredNodes,
        discoveredKeepsakes: state.discoveredKeepsakes,
        completedQuestIds: state.completedQuestIds,
        dailyCompletedDates: state.dailyCompletedDates,
        completedRuns: state.completedRuns,
        totalChoicesMade: state.totalChoicesMade,
      }),
      onRehydrateStorage: () => (state) => {
        if (state) {
          soundEngine.setMuted(state.muted);
          if (!state.savedProfile) {
            state.savedProfile = DEFAULT_PROFILE;
          }
          if (state.activeRun) {
            const exists = findScenarioById(
              state.activeRun.scenarioId,
              state.customScenario,
              state.activeRun.dateSeed
            );
            const nodeExists =
              exists &&
              Boolean(getNodeFromScenario(exists, state.activeRun.currentNodeId));
            if (!exists || !nodeExists) {
              state.activeRun = null;
            } else {
              if (!state.activeRun.profile) {
                state.activeRun.profile = state.savedProfile ?? DEFAULT_PROFILE;
              }
              if (!state.activeRun.npcAffinities) {
                state.activeRun.npcAffinities = getInitialNpcAffinities();
              }
              if (!state.activeRun.quests) {
                state.activeRun.quests = {};
              }
            }
          }
        }
      },
    }
  )
);

export { MAIN_SCENARIO };
