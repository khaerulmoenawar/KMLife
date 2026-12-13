import { useCallback, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  Compass,
  Dice5,
  MapPin,
  Sparkles,
  Users,
  XCircle,
} from 'lucide-react';
import { useGameStore } from '@/store/useGameStore';
import { Atmosphere, Choice, StatKey } from '@/types/story';
import {
  computeRiskChance,
  deriveDynamicAtmosphere,
  ENDING_PREFIX,
  getNodeFromScenario,
  getTriggeredCallbacks,
  getVisibleChoices,
  pickText,
  RESOLVE_ENDING_TOKEN,
} from '@/engine/narrativeEngine';
import { MAIN_KEEPSAKES } from '@/data/keepsakes';
import { STAT_META, UI } from '@/i18n/uiStrings';
import { soundEngine } from '@/engine/audio';
import { StatsHud } from './StatsHud';
import { MaskedProse } from './MaskedProse';
import { ChoiceCard } from './ChoiceCard';
import { TimedBar } from './TimedBar';
import { GhostEchoStrip } from './GhostEchoStrip';
import { KeepsakeIcon } from './KeepsakeIcon';
import { NpcPortraitCard } from './NpcPortraitCard';

const CHAPTER_PILL: Record<Atmosphere, string> = {
  amber: 'border-[#FDE68A] bg-[#FFFBEB] text-[#B45309]',
  crimson: 'border-[#FECDD3] bg-[#FFF1F2] text-[#E11D48]',
  indigo: 'border-[#BFDBFE] bg-[#EFF6FF] text-[#1D4ED8]',
  sage: 'border-[#A7F3D0] bg-[#ECFDF5] text-[#047857]',
  obsidian: 'border-[#DDD6FE] bg-[#F5F3FF] text-[#6D28D9]',
};

interface StoryStageProps {
  onAtmosphereChange: (mood: Atmosphere) => void;
  onUrgencyChange: (urgent: boolean) => void;
}

export function StoryStage({
  onAtmosphereChange,
  onUrgencyChange,
}: StoryStageProps) {
  const prefersReduced = useReducedMotion();
  const lang = useGameStore((s) => s.lang);
  const activeRun = useGameStore((s) => s.activeRun);
  const getActiveScenario = useGameStore((s) => s.getActiveScenario);
  const isTransitioning = useGameStore((s) => s.isTransitioning);
  const lastDeltas = useGameStore((s) => s.lastDeltas);
  const lastDeltaSeq = useGameStore((s) => s.lastDeltaSeq);
  const activeDrawer = useGameStore((s) => s.activeDrawer);
  const activeQuestModalId = useGameStore((s) => s.activeQuestModalId);
  const setActiveDrawer = useGameStore((s) => s.setActiveDrawer);
  const openQuestModal = useGameStore((s) => s.openQuestModal);
  const chooseOption = useGameStore((s) => s.chooseOption);
  const triggerTimeout = useGameStore((s) => s.triggerTimeout);
  const advanceFromOutcome = useGameStore((s) => s.advanceFromOutcome);

  const [hoveredHints, setHoveredHints] = useState<StatKey[]>([]);
  const [proseReady, setProseReady] = useState(false);
  const [forceReveal, setForceReveal] = useState(false);
  const [rollingChoice, setRollingChoice] = useState<{
    choice: Choice;
    chancePct: number;
    displayRoll: number;
  } | null>(null);

  const scenario = getActiveScenario();
  const node =
    scenario && activeRun
      ? getNodeFromScenario(scenario, activeRun.currentNodeId)
      : undefined;

  const visibleChoices = useMemo(() => {
    if (!node || !activeRun) return [];
    return getVisibleChoices(
      node,
      activeRun.stats,
      activeRun.flags,
      activeRun.keepsakeIds,
      activeRun.profile,
      activeRun.npcAffinities
    );
  }, [node, activeRun]);

  const callbacks = useMemo(() => {
    if (!node || !activeRun) return [];
    return getTriggeredCallbacks(
      node,
      activeRun.stats,
      activeRun.flags,
      activeRun.keepsakeIds,
      activeRun.profile,
      activeRun.npcAffinities
    );
  }, [node, activeRun]);

  // Active side quests summary for subtle quick-pill
  const activeQuestSummary = useMemo(() => {
    if (!activeRun || !scenario?.sideMissions) return null;
    const activeEntries = Object.values(activeRun.quests ?? {}).filter(
      (q) => q.status === 'active'
    );
    if (activeEntries.length === 0) return null;
    const first = activeEntries[0];
    const mission = scenario.sideMissions.find((m) => m.id === first.questId);
    if (!mission) return null;
    return {
      count: activeEntries.length,
      firstMission: mission,
      firstState: first,
    };
  }, [activeRun, scenario]);

  const nodeRenderKey = activeRun
    ? `${activeRun.runId}-${activeRun.turn}-${activeRun.currentNodeId}`
    : 'none';

  useEffect(() => {
    setProseReady(Boolean(prefersReduced));
    setForceReveal(Boolean(prefersReduced));
    setHoveredHints([]);
    setRollingChoice(null);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [nodeRenderKey, prefersReduced]);

  useEffect(() => {
    if (activeRun?.pendingOutcome) {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [activeRun?.pendingOutcome]);

  useEffect(() => {
    if (!node || !activeRun) return;
    const hasTimer = Boolean(
      node.timerSeconds && !activeRun.pendingOutcome && !rollingChoice
    );
    const mood = deriveDynamicAtmosphere(
      node.atmosphere,
      activeRun.stats,
      hasTimer
    );
    onAtmosphereChange(mood);
    soundEngine.setAmbientMood(mood);
  }, [node, activeRun, rollingChoice, onAtmosphereChange]);

  const handleSelectChoice = useCallback(
    (choice: Choice) => {
      if (
        isTransitioning ||
        rollingChoice ||
        !activeRun ||
        activeRun.pendingOutcome
      ) {
        return;
      }
      setHoveredHints([]);

      if (choice.riskCheck && !prefersReduced) {
        const { chance } = computeRiskChance(
          choice.riskCheck,
          activeRun.stats,
          activeRun.keepsakeIds,
          activeRun.profile?.traits ?? []
        );
        const chancePct = Math.round(chance * 100);
        setRollingChoice({ choice, chancePct, displayRoll: 50 });

        let step = 0;
        const interval = window.setInterval(() => {
          step += 1;
          soundEngine.playRollTick(step);
          setRollingChoice((prev) =>
            prev
              ? {
                  ...prev,
                  displayRoll: ((step * 23 + 17) % 88) + 8,
                }
              : null
          );
          if (step >= 8) {
            window.clearInterval(interval);
            setRollingChoice(null);
            void chooseOption(choice.id);
          }
        }, 90);
        return;
      }

      void chooseOption(choice.id);
    },
    [isTransitioning, rollingChoice, activeRun, prefersReduced, chooseOption]
  );

  // Silent keyboard shortcuts (1-3 choose, Space/Enter advance) — zero visible shortcut chrome
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable)
      ) {
        return;
      }
      if (activeDrawer || activeQuestModalId) return;
      if (!activeRun || !node) return;

      if (e.code === 'Space' || e.key === 'Enter') {
        if (activeRun.pendingOutcome) {
          e.preventDefault();
          advanceFromOutcome();
          return;
        }
        if (!proseReady) {
          e.preventDefault();
          setForceReveal(true);
          setProseReady(true);
          return;
        }
      }

      if (
        !activeRun.pendingOutcome &&
        proseReady &&
        !rollingChoice &&
        !isTransitioning
      ) {
        const idx = Number(e.key) - 1;
        if (idx >= 0 && idx < visibleChoices.length) {
          e.preventDefault();
          handleSelectChoice(visibleChoices[idx]);
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    activeDrawer,
    activeQuestModalId,
    activeRun,
    node,
    proseReady,
    rollingChoice,
    isTransitioning,
    visibleChoices,
    handleSelectChoice,
    advanceFromOutcome,
  ]);

  const handleRevealComplete = useCallback(() => {
    setProseReady(true);
  }, []);

  const handleRequestFastForward = useCallback(() => {
    setForceReveal(true);
    setProseReady(true);
  }, []);

  const handleTimeoutExpire = useCallback(() => {
    void triggerTimeout();
  }, [triggerTimeout]);

  if (!activeRun || !scenario || !node) return null;

  const pending = activeRun.pendingOutcome;
  const keepsakeCatalog = {
    ...MAIN_KEEPSAKES,
    ...(scenario.keepsakes ?? {}),
  };
  const grantedKeepsake = pending?.grantedKeepsakeId
    ? keepsakeCatalog[pending.grantedKeepsakeId]
    : undefined;

  const isFinalStep =
    pending?.outcome.nextNodeId === RESOLVE_ENDING_TOKEN ||
    pending?.outcome.nextNodeId.startsWith(ENDING_PREFIX);

  // Calm Under Fire trait grants +5 extra seconds on timed dilemmas
  const effectiveTimerSeconds = node.timerSeconds
    ? node.timerSeconds +
      (activeRun.profile?.traits?.includes('calm_under_fire') ? 5 : 0)
    : undefined;

  const outcomeNpcId =
    pending?.outcome.npcReaction?.npcId ?? node.speaker?.npcId;
  const outcomeNpcExpr =
    pending?.outcome.npcReaction?.expression ??
    node.speaker?.expression ??
    'neutral';

  return (
    <main className="relative z-10 mx-auto flex w-full max-w-2xl flex-1 flex-col px-4 pt-4 pb-14 sm:px-6 sm:pt-6">
      {/* Persistent Metrics HUD */}
      <StatsHud
        stats={activeRun.stats}
        lang={lang}
        hoveredHints={hoveredHints}
        lastDeltas={lastDeltas}
        deltaSeq={lastDeltaSeq}
        onInspectStats={() => setActiveDrawer('stats')}
      />

      {/* Compact Active Side Mission Banner (Main Story) */}
      {activeQuestSummary && !pending && (
        <div className="mt-3 flex items-center justify-between gap-2 rounded-2xl border border-[#BFDBFE] bg-[#EFF6FF]/85 px-3.5 py-2 shadow-2xs">
          <button
            type="button"
            onClick={() => openQuestModal(activeQuestSummary.firstMission.id)}
            className="flex items-center gap-2 min-w-0 text-left group"
          >
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-white border border-[#BFDBFE] text-[#2563EB]">
              <Compass className="h-3.5 w-3.5" />
            </span>
            <div className="min-w-0">
              <p className="text-xs font-bold text-[#18181B] truncate group-hover:text-[#1D4ED8] transition-colors">
                {pickText(activeQuestSummary.firstMission.title, lang)}
              </p>
              <p className="font-mono text-[10px] text-[#52525B]">
                {lang === 'id' ? 'Langkah' : 'Step'}{' '}
                {activeQuestSummary.firstState.currentStepIndex + 1}/
                {activeQuestSummary.firstMission.steps.length} ·{' '}
                {lang === 'id'
                  ? `Sisa ${Math.max(0, activeQuestSummary.firstState.deadlineTurn - activeRun.turn)} giliran`
                  : `${Math.max(0, activeQuestSummary.firstState.deadlineTurn - activeRun.turn)} turns left`}
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => setActiveDrawer('quests')}
            className="shrink-0 rounded-xl bg-white border border-[#BFDBFE] px-2.5 py-1 text-[11px] font-semibold text-[#1D4ED8] hover:bg-[#DBEAFE] transition-colors"
          >
            {lang === 'id'
              ? `Semua Misi (${activeQuestSummary.count})`
              : `Quests (${activeQuestSummary.count})`}
          </button>
        </div>
      )}

      {/* Main Tactile Story Stage */}
      <div className="mt-4 sm:mt-5 flex-1">
        <AnimatePresence mode="wait">
          {!pending ? (
            <motion.article
              key={nodeRenderKey}
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -10 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="tactile-surface rounded-3xl p-5 sm:p-8"
            >
              {/* Node Top Meta Bar */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#EFECE5] pb-4 mb-5">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`meta-label inline-flex items-center rounded-full border px-2.5 py-0.5 text-[10px] font-bold ${CHAPTER_PILL[node.atmosphere]}`}
                  >
                    {pickText(node.chapter, lang)}
                  </span>
                  {node.age !== undefined && (
                    <span className="font-mono text-[11px] font-medium text-[#71717A]">
                      {lang === 'id' ? `Umur ${node.age}` : `Age ${node.age}`}
                      {node.year ? ` · ${node.year}` : ''}
                    </span>
                  )}
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-medium text-[#71717A]">
                  <MapPin className="h-3.5 w-3.5 text-[#FF6B6B]" />
                  {pickText(node.location, lang)}
                </span>
              </div>

              {/* Expressive Illustrated NPC Portrait */}
              {node.speaker && (
                <NpcPortraitCard
                  npcId={node.speaker.npcId}
                  expression={node.speaker.expression}
                  affinity={activeRun.npcAffinities?.[node.speaker.npcId] ?? 50}
                  caption={node.speaker.caption}
                  lang={lang}
                />
              )}

              {/* Expressive Bricolage Grotesque Title */}
              <h1 className="display-heading text-[1.75rem] sm:text-[2.2rem] font-bold text-[#18181B] mb-5">
                {pickText(node.title, lang)}
              </h1>

              {/* Staggered Masked Prose + Delayed Callbacks */}
              <MaskedProse
                nodeKey={nodeRenderKey}
                paragraphs={node.paragraphs}
                callbacks={callbacks}
                lang={lang}
                forceReveal={forceReveal}
                onRevealComplete={handleRevealComplete}
                onRequestFastForward={handleRequestFastForward}
              />

              {/* Timed Panic Bar */}
              {effectiveTimerSeconds && (
                <div className="mt-5">
                  <TimedBar
                    seconds={effectiveTimerSeconds}
                    active={
                      proseReady &&
                      !rollingChoice &&
                      !isTransitioning &&
                      !activeQuestModalId
                    }
                    lang={lang}
                    onExpire={handleTimeoutExpire}
                    onUrgencyChange={onUrgencyChange}
                  />
                </div>
              )}

              {/* Probability Roll Anticipation Strip */}
              <AnimatePresence>
                {rollingChoice && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="mt-6 rounded-2xl border border-[#DDD6FE] bg-[#F5F3FF] p-5 text-center space-y-2"
                  >
                    <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-[#6D28D9]">
                      <Dice5 className="h-4 w-4 animate-spin text-[#8B5CF6]" />
                      <span>{UI.rollingFate[lang]}</span>
                    </div>
                    <div className="font-mono text-2xl font-bold text-[#18181B] tabular-nums">
                      {rollingChoice.displayRoll}%{' '}
                      <span className="text-xs font-medium text-[#71717A]">
                        / {rollingChoice.chancePct}%
                      </span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Tactile Choice List */}
              {!rollingChoice && (
                <div
                  className={`mt-6 space-y-3 transition-opacity duration-300 ${
                    proseReady ? 'opacity-100' : 'opacity-45'
                  }`}
                >
                  {visibleChoices.map((choice, idx) => (
                    <ChoiceCard
                      key={choice.id}
                      choice={choice}
                      index={idx}
                      lang={lang}
                      stats={activeRun.stats}
                      keepsakeIds={activeRun.keepsakeIds}
                      traits={activeRun.profile?.traits ?? []}
                      disabled={isTransitioning}
                      onSelect={handleSelectChoice}
                      onHoverHints={setHoveredHints}
                    />
                  ))}
                </div>
              )}

              {/* Ghost Echoes on Pivotal Nodes */}
              {node.allowGhostEcho && proseReady && (
                <GhostEchoStrip
                  scenarioId={scenario.id}
                  nodeId={node.id}
                  lang={lang}
                />
              )}
            </motion.article>
          ) : (
            /* CONSEQUENCE / OUTCOME STAGE */
            <motion.section
              key={`outcome-${nodeRenderKey}`}
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -10 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="tactile-surface rounded-3xl p-5 sm:p-8 space-y-5"
            >
              {/* Choice Recap & Risk/Timeout Pill */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#EFECE5] pb-4">
                <span className="meta-label text-[10px] font-bold text-[#71717A]">
                  {lang === 'id' ? 'Hasil Pilihan' : 'Consequence'} · #{activeRun.turn}
                </span>

                {pending.wasRiskCheck && (
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-0.5 font-mono text-[11px] font-bold ${
                      pending.riskSucceeded
                        ? 'border-[#A7F3D0] bg-[#ECFDF5] text-[#047857]'
                        : 'border-[#FECDD3] bg-[#FFF1F2] text-[#E11D48]'
                    }`}
                  >
                    {pending.riskSucceeded ? (
                      <CheckCircle2 className="h-3.5 w-3.5" />
                    ) : (
                      <XCircle className="h-3.5 w-3.5" />
                    )}
                    {pending.riskSucceeded
                      ? lang === 'id'
                        ? 'Berhasil'
                        : 'Succeeded'
                      : lang === 'id'
                        ? 'Meleset'
                        : 'Missed'}{' '}
                    ({Math.round((pending.riskChance ?? 0.5) * 100)}%)
                  </span>
                )}

                {pending.wasTimeout && (
                  <span className="inline-flex items-center gap-1 rounded-full border border-[#FECDD3] bg-[#FFF1F2] px-3 py-0.5 font-mono text-[11px] font-bold text-[#E11D48]">
                    {lang === 'id'
                      ? 'Waktu Habis · Kebimbangan'
                      : 'Timed Out · Indecision'}
                  </span>
                )}
              </div>

              {/* Dynamic NPC Reaction Portrait */}
              {outcomeNpcId && (
                <NpcPortraitCard
                  npcId={outcomeNpcId}
                  expression={outcomeNpcExpr}
                  affinity={activeRun.npcAffinities?.[outcomeNpcId] ?? 50}
                  affinityDelta={pending.npcAffinityDeltas?.[outcomeNpcId]}
                  caption={pending.outcome.npcReaction?.line}
                  lang={lang}
                />
              )}

              {/* Chosen option reminder */}
              <div className="rounded-xl bg-[#FAF8F5] border border-[#EFECE5] px-3.5 py-2.5 text-xs font-semibold text-[#3F3F46]">
                <span className="text-[#3B82F6] mr-1.5">→</span>
                {pickText(pending.choiceLabel, lang)}
              </div>

              {/* Narrative consequence prose */}
              <p className="story-prose text-[1.08rem] sm:text-[1.16rem] text-[#18181B]">
                {pickText(pending.outcome.narrative, lang)}
              </p>

              {/* Stat Delta Chips */}
              {Object.keys(pending.actualDeltas).length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {(
                    Object.entries(pending.actualDeltas) as Array<[StatKey, number]>
                  ).map(([key, delta]) => (
                    <span
                      key={key}
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-xs font-bold ${
                        delta > 0
                          ? 'border-[#A7F3D0] bg-[#ECFDF5] text-[#047857]'
                          : 'border-[#FECDD3] bg-[#FFF1F2] text-[#E11D48]'
                      }`}
                    >
                      <span>{STAT_META[key].label[lang]}</span>
                      <span>{delta > 0 ? `+${delta}` : delta}</span>
                    </span>
                  ))}
                </div>
              )}

              {/* Newly Acquired Keepsake / Scar / Memory Banner */}
              {grantedKeepsake && (
                <motion.div
                  initial={prefersReduced ? false : { opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="rounded-2xl border-[1.5px] border-[#FDE68A] bg-[#FFFBEB] p-4 flex items-start gap-3.5"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#FCD34D] bg-white text-[#D97706] shadow-2xs">
                    <KeepsakeIcon icon={grantedKeepsake.icon} className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#B45309]">
                      <Sparkles className="h-3 w-3 text-[#F59E0B]" />
                      <span>
                        {grantedKeepsake.category === 'scar'
                          ? lang === 'id'
                            ? 'Bekas Luka Baru'
                            : 'New Scar'
                          : grantedKeepsake.category === 'memory'
                            ? lang === 'id'
                              ? 'Ingatan Inti Tersimpan'
                              : 'Core Memory Saved'
                            : lang === 'id'
                              ? 'Kenang-Kenangan Baru'
                              : 'Keepsake Acquired'}
                      </span>
                    </div>
                    <p className="mt-0.5 display-heading text-base font-bold text-[#18181B]">
                      {pickText(grantedKeepsake.name, lang)}
                    </p>
                    <p className="mt-0.5 text-xs leading-relaxed text-[#52525B]">
                      {pickText(grantedKeepsake.description, lang)}
                    </p>
                  </div>
                </motion.div>
              )}

              {/* Live Community Telemetry Split */}
              <div className="rounded-2xl border border-[#E8E4DC] bg-[#FAF8F5] p-4 space-y-2.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#52525B]">
                    <Users className="h-3.5 w-3.5 text-[#3B82F6]" />
                    {UI.communityLabel[lang]}
                  </span>
                  <span className="font-mono text-[10px] font-semibold text-[#71717A]">
                    {pending.communityTotalVotes.toLocaleString()}{' '}
                    {UI.votesWord[lang]}
                  </span>
                </div>

                {!pending.wasTimeout ? (
                  <div className="space-y-2">
                    <p className="text-xs text-[#3F3F46]">
                      <span className="font-mono font-bold text-[#1D4ED8]">
                        {pending.communityPercentages[pending.choiceId] ?? 0}%
                      </span>{' '}
                      {UI.playersChose[lang]}
                    </p>
                    <div className="flex h-2.5 w-full overflow-hidden rounded-full bg-[#EAE5DC] gap-0.5 p-0.5">
                      {node.choices.map((c) => {
                        const pct = pending.communityPercentages[c.id] ?? 0;
                        const isMine = c.id === pending.choiceId;
                        return (
                          <motion.div
                            key={c.id}
                            initial={{ width: 0 }}
                            animate={{ width: `${pct}%` }}
                            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                            className={`h-full rounded-full ${
                              isMine ? 'bg-[#3B82F6]' : 'bg-[#D6CFC2]'
                            }`}
                          />
                        );
                      })}
                    </div>
                  </div>
                ) : (
                  <p className="text-xs text-[#3F3F46]">
                    <span className="font-mono font-bold text-[#E11D48]">
                      {pending.communityPercentages['__TIMEOUT__'] ?? 9}%
                    </span>{' '}
                    {lang === 'id'
                      ? 'pemain ikut kehabisan waktu di persimpangan ini.'
                      : 'of players also ran out of time at this crossroads.'}
                  </p>
                )}
              </div>

              {/* Continue CTA */}
              <button
                id="btn-advance-outcome"
                type="button"
                disabled={isTransitioning}
                onClick={advanceFromOutcome}
                className="tactile-btn-primary group flex w-full items-center justify-center gap-2 rounded-2xl px-6 py-3.5 text-sm font-bold disabled:opacity-50"
              >
                <span>
                  {isFinalStep ? UI.seeEndingBtn[lang] : UI.continueBtn[lang]}
                </span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </button>
            </motion.section>
          )}
        </AnimatePresence>
      </div>
    </main>
  );
}
