import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Activity,
  Archive,
  Award,
  BookOpen,
  CheckCircle2,
  Clock,
  Compass,
  Heart,
  Lock,
  Play,
  Plus,
  Sparkles,
  Users,
  X,
  XCircle,
} from 'lucide-react';
import { DrawerTab, useGameStore } from '@/store/useGameStore';
import { KeepsakeCategory, QuestCategory, STAT_KEYS } from '@/types/story';
import { STAT_META, UI } from '@/i18n/uiStrings';
import { getNodeFromScenario, pickText } from '@/engine/narrativeEngine';
import { MAIN_KEEPSAKES } from '@/data/keepsakes';
import { NPC_CAST } from '@/data/npcs';
import { ORIGIN_OPTIONS } from '@/data/characterOptions';
import { getBuiltInScenarios } from '@/data/scenarios';
import { KeepsakeIcon } from './KeepsakeIcon';
import { AvatarSvg } from './AvatarSvg';

const QUEST_CAT_STYLE: Record<
  QuestCategory,
  { id: string; en: string; cls: string }
> = {
  career: {
    id: 'Karier',
    en: 'Career',
    cls: 'bg-[#EFF6FF] text-[#1D4ED8] border-[#BFDBFE]',
  },
  social: {
    id: 'Sosial',
    en: 'Social',
    cls: 'bg-[#FFF1F2] text-[#E11D48] border-[#FECDD3]',
  },
  family: {
    id: 'Keluarga',
    en: 'Family',
    cls: 'bg-[#FFFBEB] text-[#B45309] border-[#FDE68A]',
  },
  mystery: {
    id: 'Misteri',
    en: 'Mystery',
    cls: 'bg-[#F5F3FF] text-[#6D28D9] border-[#DDD6FE]',
  },
};

export function SlideOverDrawers() {
  const activeDrawer = useGameStore((s) => s.activeDrawer);
  const setActiveDrawer = useGameStore((s) => s.setActiveDrawer);
  const lang = useGameStore((s) => s.lang);
  const activeRun = useGameStore((s) => s.activeRun);
  const getActiveScenario = useGameStore((s) => s.getActiveScenario);
  const acceptQuest = useGameStore((s) => s.acceptQuest);
  const openQuestModal = useGameStore((s) => s.openQuestModal);
  const unlockedEndings = useGameStore((s) => s.unlockedEndings);
  const discoveredKeepsakes = useGameStore((s) => s.discoveredKeepsakes);
  const completedRuns = useGameStore((s) => s.completedRuns);
  const totalChoicesMade = useGameStore((s) => s.totalChoicesMade);

  const [keepsakeFilter, setKeepsakeFilter] = useState<KeepsakeCategory | 'all'>(
    'all'
  );
  const [questFilter, setQuestFilter] = useState<QuestCategory | 'all'>('all');

  useEffect(() => {
    if (!activeDrawer) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveDrawer(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeDrawer, setActiveDrawer]);

  const scenario = getActiveScenario();
  const currentNode =
    scenario && activeRun
      ? getNodeFromScenario(scenario, activeRun.currentNodeId)
      : undefined;
  const currentAct = currentNode?.act ?? 1;

  const keepsakeCatalog = {
    ...MAIN_KEEPSAKES,
    ...(scenario?.keepsakes ?? {}),
  };

  const tabs: Array<{
    id: Exclude<DrawerTab, null>;
    label: string;
    icon: typeof Activity;
    requiresRun?: boolean;
    mainOnly?: boolean;
  }> = [
    { id: 'stats', label: UI.drawerStats[lang], icon: Activity, requiresRun: true },
    {
      id: 'quests',
      label: UI.drawerQuests[lang],
      icon: Compass,
      requiresRun: true,
      mainOnly: true,
    },
    {
      id: 'people',
      label: UI.drawerPeople[lang],
      icon: Users,
      requiresRun: true,
      mainOnly: true,
    },
    { id: 'keepsakes', label: UI.drawerKeepsakes[lang], icon: Sparkles },
    { id: 'log', label: UI.drawerLog[lang], icon: BookOpen, requiresRun: true },
    { id: 'archive', label: UI.drawerArchive[lang], icon: Archive },
  ];

  const visibleTabs = tabs.filter(
    (t) =>
      (!t.requiresRun || Boolean(activeRun)) &&
      (!t.mainOnly || activeRun?.mode === 'main')
  );
  const builtIns = getBuiltInScenarios();

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {activeDrawer && (
        <div
          className="fixed inset-0 z-[60] flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="ItsLife Archive & Inspector"
        >
          {/* Soft daylight dim backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setActiveDrawer(null)}
            className="fixed inset-0 bg-[#18181B]/25 backdrop-blur-[3px]"
          />

          {/* Spring slide-over sunlit drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 330, damping: 32 }}
            className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-[#E8E4DC] bg-[#FAF8F5] shadow-2xl"
          >
            {/* Header + Scrollable Pill Tabs */}
            <div className="border-b border-[#E8E4DC] bg-white px-5 pt-4 pb-3.5">
              <div className="flex items-center justify-between mb-3">
                <span className="display-heading text-xl font-bold text-[#18181B]">
                  {activeDrawer === 'stats' && UI.drawerStats[lang]}
                  {activeDrawer === 'quests' && UI.drawerQuests[lang]}
                  {activeDrawer === 'people' && UI.drawerPeople[lang]}
                  {activeDrawer === 'keepsakes' && UI.drawerKeepsakes[lang]}
                  {activeDrawer === 'log' && UI.drawerLog[lang]}
                  {activeDrawer === 'archive' && UI.drawerArchive[lang]}
                </span>
                <button
                  id="drawer-close-btn"
                  type="button"
                  onClick={() => setActiveDrawer(null)}
                  aria-label="Close drawer"
                  className="flex h-8 w-8 items-center justify-center rounded-xl border border-[#E8E4DC] bg-[#FAF8F5] text-[#52525B] hover:border-[#D4CEC2] hover:text-[#18181B]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="flex gap-1 overflow-x-auto rounded-xl border border-[#E8E4DC] bg-[#F4F0E8] p-1">
                {visibleTabs.map((tab) => {
                  const Icon = tab.icon;
                  const active = activeDrawer === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveDrawer(tab.id)}
                      className={`relative flex shrink-0 items-center justify-center gap-1 rounded-lg px-2.5 py-1.5 text-[11px] font-semibold transition-colors ${
                        active
                          ? 'text-[#18181B]'
                          : 'text-[#71717A] hover:text-[#18181B]'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="drawer-tab"
                          className="absolute inset-0 rounded-lg bg-white shadow-xs border border-[#E8E4DC]/80"
                          transition={{ type: 'spring', stiffness: 440, damping: 32 }}
                        />
                      )}
                      <Icon className="relative z-10 h-3.5 w-3.5" />
                      <span className="relative z-10">{tab.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto overscroll-contain px-5 py-5 space-y-4">
              {/* STATS BREAKDOWN */}
              {activeDrawer === 'stats' && activeRun && (
                <div className="space-y-3.5">
                  {/* Player Profile Mini Summary */}
                  {activeRun.profile && (
                    <div className="rounded-2xl border border-[#E8E4DC] bg-white p-3.5 flex items-center gap-3 shadow-2xs">
                      <AvatarSvg
                        config={activeRun.profile.avatar}
                        size={50}
                        className="rounded-xl"
                      />
                      <div className="min-w-0">
                        <p className="font-display text-sm font-bold text-[#18181B] truncate">
                          {activeRun.profile.name ||
                            (lang === 'id' ? 'Pengelana' : 'Traveler')}
                        </p>
                        <p className="text-[11px] text-[#71717A] truncate">
                          {pickText(
                            ORIGIN_OPTIONS.find(
                              (o) => o.id === activeRun.profile.originId
                            )?.name,
                            lang
                          )}
                        </p>
                      </div>
                    </div>
                  )}

                  {STAT_KEYS.map((key) => {
                    const meta = STAT_META[key];
                    const value = activeRun.stats[key];
                    const isLow = value <= 25;
                    return (
                      <div
                        key={key}
                        className="rounded-2xl border border-[#E8E4DC] bg-white p-4 shadow-2xs space-y-2"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-bold text-[#18181B]">
                            {meta.label[lang]}
                          </span>
                          <span
                            className="rounded-lg px-2 py-0.5 font-mono text-xs font-bold"
                            style={{
                              backgroundColor: isLow ? '#FFF1F2' : meta.softBg,
                              color: isLow ? '#E11D48' : meta.textHex,
                            }}
                          >
                            {value} / 100
                          </span>
                        </div>
                        <div className="h-2 w-full overflow-hidden rounded-full bg-[#F1ECE4]">
                          <div
                            className="h-full rounded-full transition-all duration-300"
                            style={{
                              width: `${value}%`,
                              backgroundColor: isLow ? '#FF6B6B' : meta.color,
                            }}
                          />
                        </div>
                        <p className="text-xs leading-relaxed text-[#52525B]">
                          {meta.desc[lang]}
                        </p>
                      </div>
                    );
                  })}

                  <div className="rounded-2xl border border-[#EDE9FE] bg-[#FAF8FF] p-4 flex items-center justify-between text-xs font-medium text-[#5B21B6]">
                    <span>
                      {lang === 'id'
                        ? 'Jejak narasi tersembunyi aktif'
                        : 'Hidden butterfly-effect flags active'}
                    </span>
                    <span className="rounded-lg bg-white px-2.5 py-0.5 font-mono font-bold text-[#7C3AED] border border-[#DDD6FE]">
                      {Object.keys(activeRun.flags).length}
                    </span>
                  </div>
                </div>
              )}

              {/* MULTI-STEP SIDE MISSIONS (28 QUESTS) */}
              {activeDrawer === 'quests' && activeRun && scenario?.sideMissions && (
                <div className="space-y-4">
                  {/* Category Filter Pills */}
                  <div className="flex gap-1.5 flex-wrap">
                    {(
                      [
                        { id: 'all', label: { id: 'Semua', en: 'All' } },
                        { id: 'career', label: { id: 'Karier', en: 'Career' } },
                        { id: 'social', label: { id: 'Sosial', en: 'Social' } },
                        { id: 'family', label: { id: 'Keluarga', en: 'Family' } },
                        { id: 'mystery', label: { id: 'Misteri', en: 'Mystery' } },
                      ] as const
                    ).map((f) => (
                      <button
                        key={f.id}
                        type="button"
                        onClick={() => setQuestFilter(f.id)}
                        className={`rounded-full border px-3 py-1 text-[11px] font-semibold transition ${
                          questFilter === f.id
                            ? 'border-[#18181B] bg-[#18181B] text-white'
                            : 'border-[#E8E4DC] bg-white text-[#52525B] hover:border-[#D4CEC2]'
                        }`}
                      >
                        {f.label[lang]}
                      </button>
                    ))}
                  </div>

                  {(() => {
                    const filtered = scenario.sideMissions.filter(
                      (m) => questFilter === 'all' || m.category === questFilter
                    );
                    const activeMissions = filtered.filter(
                      (m) => activeRun.quests?.[m.id]?.status === 'active'
                    );
                    const availableMissions = filtered.filter(
                      (m) =>
                        !activeRun.quests?.[m.id] && m.unlockAct <= currentAct
                    );
                    const lockedMissions = filtered.filter(
                      (m) =>
                        !activeRun.quests?.[m.id] && m.unlockAct > currentAct
                    );
                    const finishedMissions = filtered.filter((m) => {
                      const st = activeRun.quests?.[m.id]?.status;
                      return st === 'completed' || st === 'failed';
                    });

                    return (
                      <div className="space-y-5">
                        {/* ACTIVE QUESTS */}
                        {activeMissions.length > 0 && (
                          <div className="space-y-2.5">
                            <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#1D4ED8]">
                              {lang === 'id'
                                ? `Misi Aktif (${activeMissions.length})`
                                : `Active Quests (${activeMissions.length})`}
                            </p>
                            {activeMissions.map((mission) => {
                              const st = activeRun.quests[mission.id];
                              const giver = NPC_CAST[mission.giverNpcId];
                              const cat = QUEST_CAT_STYLE[mission.category];
                              const turnsLeft = Math.max(
                                0,
                                st.deadlineTurn - activeRun.turn
                              );
                              const progressPct = Math.round(
                                (st.currentStepIndex / mission.steps.length) * 100
                              );
                              return (
                                <div
                                  key={mission.id}
                                  className="rounded-2xl border-[1.5px] border-[#BFDBFE] bg-white p-4 shadow-xs space-y-3"
                                >
                                  <div className="flex items-start gap-3">
                                    {giver && (
                                      <AvatarSvg
                                        config={giver.avatar}
                                        size={44}
                                        className="rounded-xl shrink-0"
                                      />
                                    )}
                                    <div className="min-w-0 flex-1">
                                      <div className="flex flex-wrap items-center gap-1.5 mb-1">
                                        <span
                                          className={`px-2 py-0.5 rounded-full border text-[10px] font-semibold ${cat.cls}`}
                                        >
                                          {lang === 'id' ? cat.id : cat.en}
                                        </span>
                                        <span className="inline-flex items-center gap-1 font-mono text-[10px] font-semibold text-[#B45309]">
                                          <Clock className="w-3 h-3" />
                                          {turnsLeft} {lang === 'id' ? 'giliran' : 'turns'}
                                        </span>
                                      </div>
                                      <h4 className="font-display text-base font-bold text-[#18181B]">
                                        {pickText(mission.title, lang)}
                                      </h4>
                                      <p className="mt-0.5 text-xs text-[#52525B] leading-relaxed">
                                        {pickText(mission.summary, lang)}
                                      </p>
                                    </div>
                                  </div>

                                  {/* Step Progress Bar (e.g. 1/3) */}
                                  <div className="space-y-1">
                                    <div className="flex items-center justify-between font-mono text-[10px] font-semibold text-[#52525B]">
                                      <span>
                                        {lang === 'id' ? 'Progres Langkah' : 'Progress'}
                                      </span>
                                      <span>
                                        {st.currentStepIndex}/{mission.steps.length}
                                      </span>
                                    </div>
                                    <div className="h-1.5 rounded-full bg-[#EFF6FF] overflow-hidden">
                                      <div
                                        className="h-full rounded-full bg-[#3B82F6] transition-all"
                                        style={{ width: `${Math.max(12, progressPct)}%` }}
                                      />
                                    </div>
                                  </div>

                                  {mission.rewardKeepsakeId && (
                                    <p className="flex items-center gap-1.5 text-[11px] font-semibold text-[#B45309]">
                                      <Award className="w-3.5 h-3.5 text-[#F59E0B] shrink-0" />
                                      <span>{pickText(mission.mainStoryPayoffHint, lang)}</span>
                                    </p>
                                  )}

                                  <button
                                    type="button"
                                    onClick={() => openQuestModal(mission.id)}
                                    className="w-full py-2.5 px-3 rounded-xl bg-[#18181B] hover:bg-[#27272A] text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
                                  >
                                    <Play className="w-3.5 h-3.5 fill-current" />
                                    <span>
                                      {lang === 'id'
                                        ? `Jalankan Langkah ${st.currentStepIndex + 1}/${mission.steps.length}`
                                        : `Play Step ${st.currentStepIndex + 1}/${mission.steps.length}`}
                                    </span>
                                  </button>
                                </div>
                              );
                            })}
                          </div>
                        )}

                        {/* AVAILABLE IN CURRENT ACT */}
                        {availableMissions.length > 0 && (
                          <div className="space-y-2.5">
                            <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#047857]">
                              {lang === 'id'
                                ? `Tersedia di Babak Ini (${availableMissions.length})`
                                : `Available Now (${availableMissions.length})`}
                            </p>
                            {availableMissions.map((mission) => {
                              const giver = NPC_CAST[mission.giverNpcId];
                              const cat = QUEST_CAT_STYLE[mission.category];
                              return (
                                <div
                                  key={mission.id}
                                  className="rounded-2xl border border-[#E8E4DC] bg-white p-4 shadow-2xs space-y-2.5"
                                >
                                  <div className="flex items-start gap-3">
                                    {giver && (
                                      <AvatarSvg
                                        config={giver.avatar}
                                        size={40}
                                        className="rounded-xl shrink-0"
                                      />
                                    )}
                                    <div className="min-w-0 flex-1">
                                      <div className="flex items-center gap-1.5 mb-0.5">
                                        <span
                                          className={`px-2 py-0.5 rounded-full border text-[10px] font-semibold ${cat.cls}`}
                                        >
                                          {lang === 'id' ? cat.id : cat.en}
                                        </span>
                                        <span className="font-mono text-[10px] text-[#71717A]">
                                          {mission.steps.length}{' '}
                                          {lang === 'id' ? 'langkah' : 'steps'}
                                        </span>
                                      </div>
                                      <h4 className="font-display text-sm font-bold text-[#18181B]">
                                        {pickText(mission.title, lang)}
                                      </h4>
                                      <p className="mt-0.5 text-xs text-[#52525B] leading-relaxed">
                                        {pickText(mission.summary, lang)}
                                      </p>
                                    </div>
                                  </div>
                                  <button
                                    type="button"
                                    onClick={() => acceptQuest(mission.id)}
                                    className="w-full py-2 px-3 rounded-xl bg-[#ECFDF5] hover:bg-[#D1FAE5] border border-[#A7F3D0] text-[#047857] text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
                                  >
                                    <Plus className="w-3.5 h-3.5" />
                                    <span>
                                      {lang === 'id' ? 'Terima Misi' : 'Accept Quest'}
                                    </span>
                                  </button>
                                </div>
                              );
                            })}
                          </div>
                        )}

                        {/* COMPLETED / EXPIRED */}
                        {finishedMissions.length > 0 && (
                          <div className="space-y-2">
                            <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#71717A]">
                              {lang === 'id' ? 'Riwayat Misi' : 'Completed & Expired'}
                            </p>
                            {finishedMissions.map((mission) => {
                              const st = activeRun.quests[mission.id];
                              const done = st.status === 'completed';
                              return (
                                <div
                                  key={mission.id}
                                  className={`rounded-xl border px-3.5 py-2.5 flex items-center justify-between gap-2 ${
                                    done
                                      ? 'border-[#A7F3D0] bg-[#ECFDF5]/60'
                                      : 'border-[#E8E4DC] bg-[#F4F0E8]/70 opacity-80'
                                  }`}
                                >
                                  <div className="min-w-0">
                                    <p className="text-xs font-bold text-[#18181B] truncate">
                                      {pickText(mission.title, lang)}
                                    </p>
                                    <p className="text-[11px] text-[#52525B] truncate">
                                      {pickText(mission.mainStoryPayoffHint, lang)}
                                    </p>
                                  </div>
                                  {done ? (
                                    <CheckCircle2 className="w-4 h-4 text-[#059669] shrink-0" />
                                  ) : (
                                    <XCircle className="w-4 h-4 text-[#A1A1AA] shrink-0" />
                                  )}
                                </div>
                              );
                            })}
                          </div>
                        )}

                        {/* FUTURE CHAPTER QUESTS PREVIEW */}
                        {lockedMissions.length > 0 && (
                          <div className="space-y-2">
                            <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#71717A]">
                              {lang === 'id'
                                ? `Terbuka di Babak Mendatang (${lockedMissions.length})`
                                : `Upcoming Chapters (${lockedMissions.length})`}
                            </p>
                            {lockedMissions.slice(0, 5).map((mission) => (
                              <div
                                key={mission.id}
                                className="rounded-xl border border-[#ECE7DF] bg-[#F4F0E8]/60 px-3.5 py-2.5 flex items-center justify-between gap-2 opacity-80"
                              >
                                <div className="flex items-center gap-2 min-w-0">
                                  <Lock className="w-3.5 h-3.5 text-[#A1A1AA] shrink-0" />
                                  <span className="text-xs font-semibold text-[#52525B] truncate">
                                    {pickText(mission.title, lang)}
                                  </span>
                                </div>
                                <span className="font-mono text-[10px] font-semibold text-[#71717A] shrink-0">
                                  {lang === 'id'
                                    ? `Babak ${mission.unlockAct}`
                                    : `Act ${mission.unlockAct}`}
                                </span>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  })()}
                </div>
              )}

              {/* ILLUSTRATED NPC CAST & BONDS */}
              {activeDrawer === 'people' && activeRun && (
                <div className="space-y-3">
                  <p className="text-xs text-[#52525B]">
                    {lang === 'id'
                      ? 'Ikatanmu dengan 8 tokoh utama memengaruhi pilihan dialog, dukungan di krisis, dan akhir rahasia.'
                      : 'Your bonds across 8 recurring characters shape dialogue unlocks, rescues, and secret endings.'}
                  </p>
                  {Object.values(NPC_CAST).map((npc) => {
                    const affinity =
                      activeRun.npcAffinities?.[npc.id] ?? npc.initialAffinity;
                    return (
                      <div
                        key={npc.id}
                        className="rounded-2xl border border-[#E8E4DC] bg-white p-4 shadow-2xs flex items-start gap-3.5"
                      >
                        <AvatarSvg
                          config={npc.avatar}
                          size={54}
                          className="rounded-2xl shrink-0"
                          label={npc.name}
                        />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <h4 className="font-display text-sm font-bold text-[#18181B] truncate">
                              {npc.name}
                            </h4>
                            <span
                              className="inline-flex items-center gap-1 font-mono text-[11px] font-bold"
                              style={{ color: npc.accentColor }}
                            >
                              <Heart className="w-3 h-3 fill-current" />
                              {affinity}
                            </span>
                          </div>
                          <p className="text-[11px] font-semibold text-[#71717A]">
                            {pickText(npc.role, lang)}
                          </p>
                          <p className="mt-1 text-xs text-[#52525B] leading-relaxed">
                            {pickText(npc.bio, lang)}
                          </p>
                          <div className="mt-2.5 h-1.5 rounded-full bg-[#F1ECE4] overflow-hidden">
                            <div
                              className="h-full rounded-full transition-all duration-300"
                              style={{
                                width: `${affinity}%`,
                                backgroundColor: npc.accentColor,
                              }}
                            />
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* KEEPSAKES, SCARS & CORE MEMORIES */}
              {activeDrawer === 'keepsakes' && (
                <div className="space-y-4">
                  <div className="flex gap-1.5 flex-wrap">
                    {(
                      [
                        { id: 'all', label: { id: 'Semua', en: 'All' } },
                        { id: 'keepsake', label: { id: 'Benda', en: 'Keepsakes' } },
                        { id: 'scar', label: { id: 'Bekas Luka', en: 'Scars' } },
                        { id: 'memory', label: { id: 'Ingatan Inti', en: 'Core Memories' } },
                      ] as const
                    ).map((f) => (
                      <button
                        key={f.id}
                        type="button"
                        onClick={() => setKeepsakeFilter(f.id)}
                        className={`rounded-full border px-3 py-1 text-[11px] font-semibold transition ${
                          keepsakeFilter === f.id
                            ? 'border-[#18181B] bg-[#18181B] text-white'
                            : 'border-[#E8E4DC] bg-white text-[#52525B] hover:border-[#D4CEC2] hover:text-[#18181B]'
                        }`}
                      >
                        {f.label[lang]}
                      </button>
                    ))}
                  </div>

                  {(() => {
                    const ownedSet = new Set(
                      activeRun ? activeRun.keepsakeIds : discoveredKeepsakes
                    );
                    const allItems = Object.values(keepsakeCatalog).filter(
                      (k) =>
                        keepsakeFilter === 'all' || k.category === keepsakeFilter
                    );

                    return (
                      <div className="space-y-2.5">
                        {allItems.map((item) => {
                          const owned = ownedSet.has(item.id);
                          const everFound = discoveredKeepsakes.includes(item.id);
                          const visible = owned || (!activeRun && everFound);

                          return (
                            <div
                              key={item.id}
                              className={`rounded-2xl border p-4 transition ${
                                visible
                                  ? 'border-[#E8E4DC] bg-white shadow-2xs'
                                  : 'border-[#ECE7DF] bg-[#F4F0E8]/60 opacity-75'
                              }`}
                            >
                              <div className="flex items-start gap-3">
                                <div
                                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border ${
                                    visible
                                      ? item.category === 'scar'
                                        ? 'border-[#FECDD3] bg-[#FFF1F2] text-[#E11D48]'
                                        : item.category === 'memory'
                                          ? 'border-[#BFDBFE] bg-[#EFF6FF] text-[#2563EB]'
                                          : 'border-[#FDE68A] bg-[#FFFBEB] text-[#D97706]'
                                      : 'border-[#E4DFD5] bg-white text-[#A1A1AA]'
                                  }`}
                                >
                                  {visible ? (
                                    <KeepsakeIcon icon={item.icon} />
                                  ) : (
                                    <Lock className="h-3.5 w-3.5" />
                                  )}
                                </div>
                                <div className="flex-1 min-w-0">
                                  <div className="flex items-center justify-between gap-2">
                                    <h4 className="text-sm font-bold text-[#18181B]">
                                      {visible ? pickText(item.name, lang) : '???'}
                                    </h4>
                                    <span className="meta-label text-[9px] font-semibold text-[#71717A]">
                                      {visible
                                        ? pickText(item.originTag, lang)
                                        : item.category}
                                    </span>
                                  </div>
                                  <p className="mt-1 text-xs leading-relaxed text-[#52525B]">
                                    {visible
                                      ? pickText(item.description, lang)
                                      : lang === 'id'
                                        ? 'Belum ditemukan dalam perjalanan ini.'
                                        : 'Undiscovered in this archive.'}
                                  </p>
                                  {visible && item.secretHint && (
                                    <p className="mt-1.5 font-mono text-[10px] font-semibold text-[#B45309]">
                                      ✦ {pickText(item.secretHint, lang)}
                                    </p>
                                  )}
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    );
                  })()}
                </div>
              )}

              {/* STORY LOG */}
              {activeDrawer === 'log' && activeRun && (
                <div className="space-y-3">
                  {activeRun.history.length === 0 ? (
                    <p className="text-sm text-[#71717A] py-8 text-center">
                      {lang === 'id'
                        ? 'Catatan perjalanan akan muncul setelah pilihan pertamamu.'
                        : 'Your journey log will appear after your first choice.'}
                    </p>
                  ) : (
                    [...activeRun.history].reverse().map((entry) => (
                      <div
                        key={`${entry.turn}-${entry.nodeId}`}
                        className="rounded-2xl border border-[#E8E4DC] bg-white p-4 shadow-2xs space-y-1.5"
                      >
                        <div className="flex items-center justify-between">
                          <span className="meta-label text-[10px] font-bold text-[#B45309]">
                            #{entry.turn} · {pickText(entry.chapter, lang)}
                          </span>
                          {entry.communitySharePct !== undefined && (
                            <span className="rounded-full bg-[#EFF6FF] px-2 py-0.5 font-mono text-[10px] font-semibold text-[#1D4ED8]">
                              {entry.communitySharePct}%
                            </span>
                          )}
                        </div>
                        <h4 className="display-heading text-base font-bold text-[#18181B]">
                          {pickText(entry.nodeTitle, lang)}
                        </h4>
                        <p className="text-xs font-semibold text-[#2563EB]">
                          → {pickText(entry.choiceLabel, lang)}
                        </p>
                        <p className="text-xs leading-relaxed text-[#52525B]">
                          {pickText(entry.outcomeText, lang)}
                        </p>
                      </div>
                    ))
                  )}
                </div>
              )}

              {/* LIFETIME ARCHIVE GALLERY */}
              {activeDrawer === 'archive' && (
                <div className="space-y-5">
                  <div className="grid grid-cols-3 gap-2.5">
                    <div className="rounded-2xl border border-[#BFDBFE] bg-[#EFF6FF] p-3 text-center">
                      <div className="font-mono text-lg font-bold text-[#1D4ED8]">
                        {completedRuns.length}
                      </div>
                      <div className="text-[11px] font-medium text-[#3B82F6]">
                        {lang === 'id' ? 'Selesai' : 'Runs'}
                      </div>
                    </div>
                    <div className="rounded-2xl border border-[#FDE68A] bg-[#FFFBEB] p-3 text-center">
                      <div className="font-mono text-lg font-bold text-[#B45309]">
                        {discoveredKeepsakes.length}
                      </div>
                      <div className="text-[11px] font-medium text-[#D97706]">
                        {lang === 'id' ? 'Kenangan' : 'Keepsakes'}
                      </div>
                    </div>
                    <div className="rounded-2xl border border-[#A7F3D0] bg-[#ECFDF5] p-3 text-center">
                      <div className="font-mono text-lg font-bold text-[#047857]">
                        {totalChoicesMade}
                      </div>
                      <div className="text-[11px] font-medium text-[#059669]">
                        {lang === 'id' ? 'Pilihan' : 'Choices'}
                      </div>
                    </div>
                  </div>

                  {builtIns.map((sc) => {
                    const endingsList = Object.values(sc.endings);
                    const unlockedSet = new Set(unlockedEndings[sc.id] ?? []);
                    return (
                      <div key={sc.id} className="space-y-2">
                        <div className="flex items-center justify-between">
                          <h4 className="display-heading text-base font-bold text-[#18181B]">
                            {pickText(sc.title, lang)}
                          </h4>
                          <span className="rounded-full bg-[#FFFBEB] border border-[#FDE68A] px-2 py-0.5 font-mono text-[10px] font-bold text-[#B45309]">
                            {unlockedSet.size} / {endingsList.length}
                          </span>
                        </div>
                        <div className="space-y-1.5">
                          {endingsList.map((end) => {
                            const unlocked = unlockedSet.has(end.id);
                            return (
                              <div
                                key={end.id}
                                className={`rounded-xl border px-3.5 py-2.5 ${
                                  unlocked
                                    ? 'border-[#A7F3D0] bg-[#ECFDF5]/65'
                                    : 'border-[#E8E4DC] bg-white'
                                }`}
                              >
                                <div className="flex items-center justify-between gap-2">
                                  <span
                                    className={`text-xs font-bold ${
                                      unlocked ? 'text-[#18181B]' : 'text-[#A1A1AA]'
                                    }`}
                                  >
                                    {unlocked ? pickText(end.title, lang) : '???'}
                                  </span>
                                  <span className="font-mono text-[10px] text-[#71717A]">
                                    {end.code}
                                  </span>
                                </div>
                                <p className="mt-0.5 text-[11px] text-[#52525B]">
                                  {unlocked
                                    ? pickText(end.archetype, lang)
                                    : pickText(end.unlockHint, lang)}
                                </p>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
}
