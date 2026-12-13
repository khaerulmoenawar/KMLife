import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Compass,
  GitBranch,
  PenTool,
  Play,
  Sparkles,
  Swords,
  Users,
} from 'lucide-react';
import { useGameStore } from '@/store/useGameStore';
import {
  buildDailyScenario,
  findScenarioById,
  MAIN_SCENARIO,
  WHATIF_SCENARIOS,
} from '@/data/scenarios';
import { getTodayDateSeed } from '@/engine/prng';
import { pickText } from '@/engine/narrativeEngine';
import { UI } from '@/i18n/uiStrings';
import { NPC_CAST } from '@/data/npcs';
import { AvatarSvg } from './AvatarSvg';
import { CreatorBadge } from './CreatorBadge';

const WHATIF_ACCENTS = [
  {
    badgeBg: 'bg-[#FFF1F2] border-[#FECDD3] text-[#E11D48]',
    bar: 'bg-[#FF6B6B]',
    arrow: 'text-[#FF6B6B]',
  },
  {
    badgeBg: 'bg-[#FFFBEB] border-[#FDE68A] text-[#B45309]',
    bar: 'bg-[#F59E0B]',
    arrow: 'text-[#D97706]',
  },
  {
    badgeBg: 'bg-[#EFF6FF] border-[#BFDBFE] text-[#1D4ED8]',
    bar: 'bg-[#3B82F6]',
    arrow: 'text-[#2563EB]',
  },
  {
    badgeBg: 'bg-[#ECFDF5] border-[#A7F3D0] text-[#047857]',
    bar: 'bg-[#10B981]',
    arrow: 'text-[#059669]',
  },
  {
    badgeBg: 'bg-[#F5F3FF] border-[#DDD6FE] text-[#6D28D9]',
    bar: 'bg-[#8B5CF6]',
    arrow: 'text-[#7C3AED]',
  },
  {
    badgeBg: 'bg-[#FFF7ED] border-[#FED7AA] text-[#C2410C]',
    bar: 'bg-[#F97316]',
    arrow: 'text-[#EA580C]',
  },
];

export function HomeLanding() {
  const prefersReduced = useReducedMotion();
  const lang = useGameStore((s) => s.lang);
  const activeRun = useGameStore((s) => s.activeRun);
  const customScenario = useGameStore((s) => s.customScenario);
  const incomingChallenge = useGameStore((s) => s.incomingChallenge);
  const unlockedEndings = useGameStore((s) => s.unlockedEndings);
  const dailyCompletedDates = useGameStore((s) => s.dailyCompletedDates);
  const startScenario = useGameStore((s) => s.startScenario);
  const resumeSavedRun = useGameStore((s) => s.resumeSavedRun);
  const setView = useGameStore((s) => s.setView);
  const setIncomingChallenge = useGameStore((s) => s.setIncomingChallenge);

  const todaySeed = getTodayDateSeed();
  const dailyScenario = buildDailyScenario(todaySeed);
  const dailyDone = dailyCompletedDates.includes(todaySeed);

  const savedScenario = activeRun
    ? findScenarioById(activeRun.scenarioId, customScenario, activeRun.dateSeed)
    : null;
  const canResume = Boolean(
    activeRun && savedScenario && !activeRun.completedEndingId
  );

  const mainUnlocked = unlockedEndings[MAIN_SCENARIO.id]?.length ?? 0;
  const mainTotalEndings = Object.keys(MAIN_SCENARIO.endings).length;
  const mainNodeCount = Object.keys(MAIN_SCENARIO.nodes).length;
  const mainQuestCount = MAIN_SCENARIO.sideMissions?.length ?? 0;
  const mainKeepsakeCount = Object.keys(MAIN_SCENARIO.keepsakes ?? {}).length;

  const challengeScenario = incomingChallenge
    ? findScenarioById(
        incomingChallenge.scenarioId,
        customScenario,
        incomingChallenge.dateSeed
      )
    : null;

  const previewCast = Object.values(NPC_CAST).slice(0, 5);

  return (
    <main className="relative z-10 mx-auto w-full max-w-5xl flex-1 px-4 pt-8 pb-16 sm:px-6 sm:pt-14">
      {/* Incoming Friend Challenge Banner */}
      {incomingChallenge && challengeScenario && (
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 rounded-2xl border-[1.5px] border-[#FECDD3] bg-[#FFF1F2] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xs"
        >
          <div className="flex items-start gap-3">
            <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#FECDD3] bg-white text-[#E11D48] shadow-2xs">
              <Swords className="h-4.5 w-4.5" />
            </div>
            <div>
              <p className="meta-label text-[10px] font-bold text-[#E11D48]">
                {lang === 'id'
                  ? 'Tantangan Takdir dari Teman'
                  : 'Incoming Fate Challenge'}
              </p>
              <p className="mt-0.5 text-sm text-[#18181B]">
                <span className="font-bold">
                  {incomingChallenge.challengerName}
                </span>{' '}
                {lang === 'id' ? 'meraih akhir' : 'unlocked'}{' '}
                <span className="font-bold text-[#BE123C]">
                  “{pickText(incomingChallenge.endingTitle, lang)}”
                </span>{' '}
                {lang === 'id' ? 'di' : 'in'}{' '}
                {pickText(challengeScenario.title, lang)}.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              id="btn-accept-challenge"
              type="button"
              onClick={() =>
                startScenario(challengeScenario, {
                  dateSeed: incomingChallenge.dateSeed,
                  keepChallenge: true,
                })
              }
              className="tactile-btn-primary inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-bold"
            >
              <span>
                {lang === 'id' ? 'Terima & Bandingkan' : 'Accept & Compare'}
              </span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setIncomingChallenge(null)}
              className="rounded-xl border border-[#FECDD3] bg-white px-3 py-2.5 text-xs font-semibold text-[#71717A] hover:text-[#18181B]"
            >
              {lang === 'id' ? 'Abaikan' : 'Dismiss'}
            </button>
          </div>
        </motion.div>
      )}

      {/* Custom Shared Scenario Banner (#s=...) */}
      {customScenario && (
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 rounded-2xl border-[1.5px] border-[#DDD6FE] bg-[#F5F3FF] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xs"
        >
          <div>
            <p className="meta-label text-[10px] font-bold text-[#6D28D9]">
              {lang === 'id'
                ? 'Skenario Komunitas Terdeteksi'
                : 'Shared Custom Scenario Loaded'}
              {customScenario.author ? ` · ${customScenario.author}` : ''}
            </p>
            <h2 className="mt-1 display-heading text-2xl font-bold text-[#18181B]">
              {pickText(customScenario.title, lang)}
            </h2>
            <p className="text-xs text-[#52525B] mt-0.5">
              {pickText(customScenario.tagline, lang)}
            </p>
          </div>
          <button
            id="btn-play-custom-loaded"
            type="button"
            onClick={() => startScenario(customScenario)}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#8B5CF6] border border-[#7C3AED] border-b-[3px] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#7C3AED] shrink-0"
          >
            <Play className="h-3.5 w-3.5 fill-current" />
            <span>
              {lang === 'id' ? 'Mainkan Skenario Ini' : 'Play This Scenario'}
            </span>
          </button>
        </motion.div>
      )}

      {/* Sunlit Expressive Hero */}
      <section className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7 space-y-5">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#FDE68A] bg-[#FFFBEB] px-3 py-1">
            <span className="h-2 w-2 rounded-full bg-[#F59E0B]" />
            <span className="meta-label text-[10px] font-bold text-[#B45309]">
              ItsLife · 5 {lang === 'id' ? 'Babak' : 'Chapters'} · 17 — 35
            </span>
          </div>

          <h1 className="display-heading text-[2.85rem] sm:text-[4.15rem] font-extrabold text-[#18181B]">
            {UI.heroTitle[lang]}
            <span className="block text-[#FF6B6B]">{UI.heroSubtitle[lang]}</span>
          </h1>

          <p className="max-w-xl text-sm sm:text-[1.03rem] leading-relaxed text-[#52525B]">
            {UI.heroLead[lang]}
          </p>

          {/* Primary Actions */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              id="btn-start-main-story"
              type="button"
              onClick={() => setView('creator')}
              className="tactile-btn-primary group inline-flex items-center gap-2.5 rounded-2xl px-6 py-3.5 text-sm font-bold"
            >
              <span>{UI.startMain[lang]}</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </button>

            {canResume && savedScenario && activeRun && (
              <button
                id="btn-resume-saved-run"
                type="button"
                onClick={resumeSavedRun}
                className="inline-flex items-center gap-2 rounded-2xl border-[1.5px] border-[#A7F3D0] border-b-[3px] bg-[#ECFDF5] px-5 py-3.5 text-sm font-bold text-[#047857] transition hover:bg-[#D1FAE5] active:translate-y-[1px]"
              >
                <Play className="h-3.5 w-3.5 fill-current" />
                <span>
                  {UI.resumeRun[lang]} (#{activeRun.turn})
                </span>
              </button>
            )}
          </div>
        </div>

        {/* Main Story Dossier Card with Illustrated NPC Preview Row */}
        <div className="lg:col-span-5">
          <div className="tactile-surface relative overflow-hidden rounded-3xl p-5 sm:p-6 space-y-4">
            {/* Harmonious 4-color accent bar at top */}
            <div className="absolute inset-x-0 top-0 flex h-1.5">
              <div className="flex-1 bg-[#10B981]" />
              <div className="flex-1 bg-[#3B82F6]" />
              <div className="flex-1 bg-[#FF6B6B]" />
              <div className="flex-1 bg-[#F59E0B]" />
            </div>

            <div className="flex items-center justify-between pt-1">
              <span className="meta-label rounded-full border border-[#FDE68A] bg-[#FFFBEB] px-2.5 py-0.5 text-[10px] font-bold text-[#B45309]">
                {lang === 'id' ? 'CERITA UTAMA' : 'MAIN JOURNEY'}
              </span>
              <span className="font-mono text-xs font-semibold text-[#71717A]">
                {mainUnlocked}/{mainTotalEndings}{' '}
                {lang === 'id' ? 'akhir' : 'endings'}
              </span>
            </div>

            <div>
              <h2 className="display-heading text-2xl sm:text-[1.7rem] font-bold text-[#18181B]">
                {pickText(MAIN_SCENARIO.title, lang)}
              </h2>
              <p className="mt-2 text-xs sm:text-[13px] leading-relaxed text-[#52525B]">
                {pickText(MAIN_SCENARIO.tagline, lang)}
              </p>
            </div>

            {/* Expressive Illustrated Cast Preview */}
            <div className="flex items-center justify-between gap-2 pt-1">
              <div className="flex items-center -space-x-2">
                {previewCast.map((npc) => (
                  <AvatarSvg
                    key={npc.id}
                    config={npc.avatar}
                    size={38}
                    className="rounded-xl ring-2 ring-white shadow-xs"
                    label={npc.name}
                  />
                ))}
              </div>
              <span className="inline-flex items-center gap-1 font-mono text-[10px] font-semibold text-[#71717A]">
                <Users className="h-3.5 w-3.5 text-[#FF6B6B]" />
                {Object.keys(NPC_CAST).length} {lang === 'id' ? 'tokoh' : 'NPCs'}
              </span>
            </div>

            <div className="border-t border-[#EFECE5] pt-3.5 flex flex-wrap gap-2 text-[11px] font-semibold">
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#EFF6FF] px-2.5 py-1 text-[#1D4ED8]">
                <GitBranch className="h-3.5 w-3.5" />
                {mainNodeCount} {lang === 'id' ? 'adegan' : 'nodes'}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#ECFDF5] px-2.5 py-1 text-[#047857]">
                <Compass className="h-3.5 w-3.5" />
                {mainQuestCount} {lang === 'id' ? 'misi' : 'quests'}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#FFFBEB] px-2.5 py-1 text-[#B45309]">
                <Sparkles className="h-3.5 w-3.5" />
                {mainKeepsakeCount} {lang === 'id' ? 'kenangan' : 'keepsakes'}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Daily Seeded Dilemma Feature Strip */}
      <section className="mt-10 sm:mt-12">
        <button
          id="btn-start-daily"
          type="button"
          onClick={() => startScenario(dailyScenario, { dateSeed: todaySeed })}
          className="tactile-card group w-full rounded-3xl p-5 sm:p-6 text-left flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-[#93C5FD] hover:border-b-[#60A5FA]"
        >
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#BFDBFE] bg-[#EFF6FF] px-3 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#1D4ED8]">
                <Calendar className="h-3.5 w-3.5 text-[#3B82F6]" />
                {UI.dailyTitle[lang]} · {todaySeed}
              </span>
              {dailyDone && (
                <span className="inline-flex items-center gap-1 rounded-full border border-[#A7F3D0] bg-[#ECFDF5] px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#047857]">
                  <CheckCircle2 className="h-3 w-3" />
                  {UI.dailyDone[lang]}
                </span>
              )}
            </div>
            <h2 className="display-heading text-xl sm:text-2xl font-bold text-[#18181B]">
              {pickText(dailyScenario.subtitle, lang)}
            </h2>
            <p className="text-xs sm:text-sm text-[#52525B] max-w-2xl">
              {pickText(dailyScenario.tagline, lang)}
            </p>
          </div>

          <span className="inline-flex items-center gap-2 self-start sm:self-center rounded-xl border border-[#BFDBFE] bg-[#EFF6FF] px-4 py-2.5 text-xs font-bold text-[#1D4ED8] transition group-hover:bg-[#3B82F6] group-hover:text-white group-hover:border-[#3B82F6] shrink-0">
            <span>
              {dailyDone
                ? lang === 'id'
                  ? 'Main Ulang Hari Ini'
                  : 'Replay Today'
                : lang === 'id'
                  ? 'Mainkan Hari Ini'
                  : 'Play Today’s Seed'}
            </span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </span>
        </button>
      </section>

      {/* 6 Curated "What If" Scenarios (3x2 Grid) */}
      <section className="mt-12 space-y-4">
        <div>
          <p className="meta-label text-[10px] font-bold text-[#71717A]">
            {lang === 'id'
              ? `ANTOLOGI KHUSUS · ${WHATIF_SCENARIOS.length} CERITA`
              : `STANDALONE ANTHOLOGY · ${WHATIF_SCENARIOS.length} STORIES`}
          </p>
          <h2 className="mt-1 display-heading text-2xl sm:text-3xl font-bold text-[#18181B]">
            {UI.whatIfHeading[lang]}
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {WHATIF_SCENARIOS.map((sc, idx) => {
            const unlockedCount = unlockedEndings[sc.id]?.length ?? 0;
            const totalEnd = Object.keys(sc.endings).length;
            const theme = WHATIF_ACCENTS[idx % WHATIF_ACCENTS.length];
            return (
              <button
                key={sc.id}
                id={`btn-scenario-${sc.id}`}
                type="button"
                onClick={() => startScenario(sc)}
                className="tactile-card group relative overflow-hidden flex flex-col justify-between rounded-3xl p-5 text-left"
              >
                <div className={`absolute inset-x-0 top-0 h-1 ${theme.bar}`} />

                <div className="space-y-3 pt-1">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`meta-label rounded-full border px-2.5 py-0.5 text-[10px] font-bold ${theme.badgeBg}`}
                    >
                      {pickText(sc.durationLabel, lang)}
                    </span>
                    <span className="font-mono text-[11px] font-semibold text-[#71717A]">
                      {unlockedCount}/{totalEnd}
                    </span>
                  </div>

                  <div>
                    <h3 className="display-heading text-xl font-bold text-[#18181B]">
                      {pickText(sc.title, lang)}
                    </h3>
                    <p className="mt-1 font-mono text-[10px] font-medium text-[#71717A]">
                      {pickText(sc.subtitle, lang)}
                    </p>
                  </div>

                  <p className="text-xs leading-relaxed text-[#52525B]">
                    {pickText(sc.tagline, lang)}
                  </p>
                </div>

                <div className="mt-5 border-t border-[#EFECE5] pt-3 flex items-center justify-between text-xs">
                  <span className="text-[11px] font-medium text-[#71717A] truncate pr-2">
                    {pickText(sc.twistLabel, lang)}
                  </span>
                  <ArrowRight
                    className={`h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1 ${theme.arrow}`}
                  />
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Zero-Backend Scenario Studio Strip */}
      <section className="mt-12">
        <div className="rounded-3xl border-[1.5px] border-[#DDD6FE] bg-[#FAF8FF] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xs">
          <div className="space-y-1.5">
            <p className="meta-label text-[10px] font-bold text-[#6D28D9]">
              {lang === 'id'
                ? 'STUDIO PENULIS · TANPA SERVER'
                : 'ZERO-BACKEND AUTHORING'}
            </p>
            <h3 className="display-heading text-2xl font-bold text-[#18181B]">
              {lang === 'id'
                ? 'Tulis skenario ItsLife versimu sendiri'
                : 'Author your own branching ItsLife story'}
            </h3>
            <p className="text-xs sm:text-[13px] text-[#52525B] max-w-xl">
              {lang === 'id'
                ? 'Bangun pohon dilema interaktif, validasi alurnya seketika, dan bagikan tautan terkompresi (#s=...) agar temanmu bisa langsung memainkannya di browser.'
                : 'Craft a custom branching dilemma tree, validate its graph live, and share a compressed URL hash (#s=...) anyone can play instantly.'}
            </p>
          </div>
          <button
            id="btn-open-studio"
            type="button"
            onClick={() => setView('studio')}
            className="inline-flex items-center justify-center gap-2 rounded-2xl border border-[#7C3AED] border-b-[3px] bg-[#8B5CF6] px-5 py-3 text-xs font-bold text-white shadow-xs transition hover:bg-[#7C3AED] active:translate-y-[1px] shrink-0"
          >
            <PenTool className="h-3.5 w-3.5" />
            <span>{UI.studioCta[lang]}</span>
          </button>
        </div>
      </section>

      {/* Handcrafted Editorial "By KM" Signature */}
      <div className="mt-12 flex justify-center">
        <CreatorBadge variant="footer" />
      </div>
    </main>
  );
}
