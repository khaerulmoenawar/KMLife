import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Cloud,
  CloudOff,
  Compass,
  FolderKanban,
  GitBranch,
  LogIn,
  PenTool,
  Play,
  ShieldCheck,
  Sparkles,
  Swords,
  Trophy,
  Users,
} from 'lucide-react';
import { useGameStore } from '@/store/useGameStore';
import { useAccountStore } from '@/store/useAccountStore';
import { useLifeStore } from '@/life/useLifeStore';
import { DailyLeaderboardEntry } from '@/life/types';
import { formatIdr, getAgeStage } from '@/life/format';
import { getCityById } from '@/life/data/worldData';
import { fetchDailyLeaderboard, getTodayDateKey } from '@/life/socialAndDaily';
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

  const activeLife = useLifeStore((s) => s.life);
  const activeSlotId = useLifeStore((s) => s.activeSlotId);
  const saveSlots = useLifeStore((s) => s.saveSlots);
  const switchSaveSlot = useLifeStore((s) => s.switchSaveSlot);
  const startDailyLifeChallenge = useLifeStore((s) => s.startDailyLifeChallenge);
  const archivedLives = useLifeStore((s) => s.archivedLives);
  const allUnlockedStamps = useLifeStore((s) => s.allUnlockedStamps);

  const account = useAccountStore((s) => s.account);
  const syncStatus = useAccountStore((s) => s.syncStatus);
  const openAccountModal = useAccountStore((s) => s.openModal);

  const [dailyTop, setDailyTop] = useState<DailyLeaderboardEntry[]>([]);
  const [dailyBoardLive, setDailyBoardLive] = useState(false);

  const todayKey = getTodayDateKey();
  const todaySeed = getTodayDateSeed();
  const dailyScenario = buildDailyScenario(todaySeed);
  const dailyDone = dailyCompletedDates.includes(todaySeed);

  useEffect(() => {
    let mounted = true;
    void fetchDailyLeaderboard(todayKey).then((res) => {
      if (!mounted) return;
      setDailyTop(res.entries.slice(0, 3));
      setDailyBoardLive(res.isLive);
    });
    return () => {
      mounted = false;
    };
  }, [todayKey]);

  const savedScenario = activeRun
    ? findScenarioById(activeRun.scenarioId, customScenario, activeRun.dateSeed)
    : null;
  const canResume = Boolean(activeRun && savedScenario && !activeRun.completedEndingId);

  const mainUnlocked = unlockedEndings[MAIN_SCENARIO.id]?.length ?? 0;
  const mainTotalEndings = Object.keys(MAIN_SCENARIO.endings).length;
  const mainNodeCount = Object.keys(MAIN_SCENARIO.nodes).length;
  const mainQuestCount = MAIN_SCENARIO.sideMissions?.length ?? 0;
  const mainKeepsakeCount = Object.keys(MAIN_SCENARIO.keepsakes ?? {}).length;

  const challengeScenario = incomingChallenge
    ? findScenarioById(incomingChallenge.scenarioId, customScenario, incomingChallenge.dateSeed)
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
                {lang === 'id' ? 'Tantangan Takdir dari Teman' : 'Incoming Fate Challenge'}
              </p>
              <p className="mt-0.5 text-sm text-[#18181B]">
                <span className="font-bold">{incomingChallenge.challengerName}</span>{' '}
                {lang === 'id' ? 'meraih akhir' : 'unlocked'}{' '}
                <span className="font-bold text-[#BE123C]">
                  “{pickText(incomingChallenge.endingTitle, lang)}”
                </span>{' '}
                {lang === 'id' ? 'di' : 'in'} {pickText(challengeScenario.title, lang)}.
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
              className="tactile-btn-primary inline-flex min-h-[44px] items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-bold"
            >
              <span>{lang === 'id' ? 'Terima & Bandingkan' : 'Accept & Compare'}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setIncomingChallenge(null)}
              className="min-h-[44px] rounded-xl border border-[#FECDD3] bg-white px-3 py-2.5 text-xs font-semibold text-[#71717A] hover:text-[#18181B]"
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
              {lang === 'id' ? 'Skenario Komunitas Terdeteksi' : 'Shared Custom Scenario Loaded'}
              {customScenario.author ? ` · ${customScenario.author}` : ''}
            </p>
            <h2 className="mt-1 display-heading text-2xl font-bold text-[#18181B]">
              {pickText(customScenario.title, lang)}
            </h2>
            <p className="text-xs text-[#52525B] mt-0.5">{pickText(customScenario.tagline, lang)}</p>
          </div>
          <button
            id="btn-play-custom-loaded"
            type="button"
            onClick={() => startScenario(customScenario)}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#8B5CF6] border border-[#7C3AED] border-b-[3px] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#7C3AED] shrink-0"
          >
            <Play className="h-3.5 w-3.5 fill-current" />
            <span>{lang === 'id' ? 'Mainkan Skenario Ini' : 'Play This Scenario'}</span>
          </button>
        </motion.div>
      )}

      {/* Sunlit Expressive Hero — Year-by-Year Life Sandbox Flagship */}
      <section className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7 space-y-5">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#FDE68A] bg-[#FFFBEB] px-3 py-1">
            <span className="h-2 w-2 rounded-full bg-[#F59E0B]" />
            <span className="meta-label text-[10px] font-bold text-[#B45309]">
              ItsLife ·{' '}
              {lang === 'id'
                ? 'Simulasi Hidup 0 → 80+ · 17 Mini-Game · Gen 2'
                : 'Life Sandbox Age 0 → 80+ · 17 Mini-Games · Gen 2'}
            </span>
          </div>

          <h1 className="display-heading text-[2.85rem] sm:text-[4.15rem] font-extrabold text-[#18181B]">
            {UI.heroTitle[lang]}
            <span className="block text-[#FF6B6B]">{UI.heroSubtitle[lang]}</span>
          </h1>

          <p className="max-w-xl text-sm sm:text-[1.03rem] leading-relaxed text-[#52525B]">
            {lang === 'id'
              ? 'Jalani hidup tahun demi tahun dari lahir hingga usia senja—bangun karier, kelola portofolio, taklukkan 17 mini-game interaktif, bina keluarga, dan wariskan ceritamu ke Generasi 2.'
              : 'Live year by year from birth to your golden years—climb 16 career ladders, invest across 16 markets, master 17 interactive mini-games, raise a family, and pass your legacy to Generation 2.'}
          </p>

          {/* 3 Independent Save Slots Quick-Switcher Strip */}
          <div className="rounded-2xl border border-[#E8E4DC] bg-white p-3 shadow-2xs space-y-2.5">
            <div className="flex items-center justify-between px-1">
              <span className="flex items-center gap-1.5 font-mono text-[10px] font-extrabold uppercase tracking-wider text-[#52525B]">
                <FolderKanban className="h-3.5 w-3.5 text-[#3B82F6]" />
                {lang === 'id' ? '3 SLOT HIDUP PARALEL' : '3 PARALLEL LIFE SLOTS'}
              </span>
              <span className="font-mono text-[10px] font-bold text-[#71717A] tabular-nums">
                SLOT {activeSlotId} {lang === 'id' ? 'AKTIF' : 'ACTIVE'}
              </span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {([1, 2, 3] as const).map((slotId) => {
                const slotLife = slotId === activeSlotId ? activeLife : (saveSlots ?? {})[slotId]?.life ?? null;
                const isSelected = activeSlotId === slotId;
                return (
                  <button
                    key={slotId}
                    type="button"
                    onClick={() => {
                      switchSaveSlot(slotId);
                      if (slotLife) setView('life_play');
                      else setView('life_setup');
                    }}
                    className={`flex min-h-[54px] flex-col justify-between rounded-xl border p-2.5 text-left transition ${
                      isSelected
                        ? 'border-[#18181B] bg-[#FAF8F5]'
                        : 'border-[#E8E4DC] bg-white hover:border-[#3B82F6]'
                    }`}
                  >
                    <span className="font-mono text-[9px] font-extrabold uppercase text-[#71717A]">
                      SLOT {slotId}
                    </span>
                    {slotLife ? (
                      <div className="mt-0.5 min-w-0">
                        <p className="truncate text-xs font-extrabold text-[#18181B]">
                          {slotLife.name.split(' ')[0]}
                        </p>
                        <p className="font-mono text-[9px] font-bold text-[#059669] tabular-nums">
                          {slotLife.age} th · G{slotLife.generation}
                        </p>
                      </div>
                    ) : (
                      <span className="mt-1 text-[11px] font-semibold text-[#71717A]">
                        {lang === 'id' ? '+ Kosong' : '+ Empty'}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Sandbox Life Banner */}
          {activeLife && (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border-[1.5px] border-[#A7F3D0] bg-[#ECFDF5]/90 p-3.5 shadow-2xs">
              <div className="flex items-center gap-3">
                <AvatarSvg
                  config={activeLife.avatar}
                  size={48}
                  age={activeLife.age}
                  stage={getAgeStage(activeLife)}
                  pasFotoYear={activeLife.birthYear}
                />
                <div>
                  <p className="font-mono text-[10px] font-extrabold uppercase text-[#047857] tabular-nums">
                    {lang === 'id' ? 'HIDUP YANG BERJALAN' : 'ONGOING LIFE'} · SLOT {activeSlotId} · GEN {activeLife.generation}
                  </p>
                  <p className="font-display text-sm font-extrabold text-[#18181B] tabular-nums">
                    {activeLife.name} · {lang === 'id' ? `Umur ${activeLife.age}` : `Age ${activeLife.age}`} ·{' '}
                    {getCityById(activeLife.cityId).name}
                  </p>
                  <p className="font-mono text-[11px] font-bold text-[#059669] tabular-nums">
                    {formatIdr(activeLife.cash)} · {activeLife.currentYear}
                  </p>
                </div>
              </div>
              <button
                id="btn-continue-life-sandbox"
                type="button"
                onClick={() => setView('life_play')}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-[#059669] px-4 py-2.5 text-xs font-extrabold text-white shadow-2xs hover:bg-[#047857]"
              >
                <Play className="h-3.5 w-3.5 fill-current" />
                {lang === 'id' ? 'Lanjutkan Hidup →' : 'Continue Life →'}
              </button>
            </div>
          )}

          {/* Dual Entry Primary Actions: Play Without Login (Guest) + Login / Create Account */}
          <div className="space-y-2.5 pt-1">
            {account ? (
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  id="btn-start-life-sandbox"
                  type="button"
                  onClick={() => setView(activeLife ? 'life_play' : 'life_setup')}
                  className="tactile-btn-primary group inline-flex min-h-[50px] items-center gap-2.5 rounded-2xl px-6 py-3.5 text-sm font-bold"
                >
                  <span>
                    {activeLife
                      ? lang === 'id'
                        ? 'Lanjutkan Hidup'
                        : 'Continue Life'
                      : lang === 'id'
                      ? 'Mulai Hidup Baru (0 → 80+)'
                      : 'Start New Life (Age 0 → 80+)'}
                  </span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </button>

                {activeLife && (
                  <button
                    id="btn-new-life-logged-in"
                    type="button"
                    onClick={() => setView('life_setup')}
                    className="inline-flex min-h-[50px] items-center gap-2 rounded-2xl border-[1.5px] border-[#E8E4DC] border-b-[3px] bg-white px-5 py-3.5 text-sm font-bold text-[#18181B] transition hover:border-[#FF6B6B]"
                  >
                    <span>{lang === 'id' ? 'Hidup Baru' : 'New Life'}</span>
                  </button>
                )}

                <button
                  id="btn-open-auth-landing"
                  type="button"
                  onClick={() => openAccountModal()}
                  className={`inline-flex min-h-[50px] items-center gap-2 rounded-2xl border-[1.5px] px-4 py-3 text-xs font-extrabold transition ${
                    account.isLive
                      ? 'border-[#A7F3D0] bg-[#ECFDF5] text-[#047857] hover:bg-[#D1FAE5]'
                      : 'border-[#FDE68A] bg-[#FFFBEB] text-[#B45309] hover:bg-[#FEF3C7]'
                  }`}
                >
                  {account.isLive ? (
                    <Cloud className="h-4 w-4 text-[#10B981]" />
                  ) : (
                    <CloudOff className="h-4 w-4 text-[#D97706]" />
                  )}
                  <span className="font-mono">@{account.username}</span>
                  <span
                    className={`rounded-md bg-white px-1.5 py-0.5 font-mono text-[9px] font-extrabold ${
                      account.isLive ? 'text-[#059669]' : 'text-[#B45309]'
                    }`}
                  >
                    {syncStatus === 'syncing'
                      ? 'Sync…'
                      : account.isLive
                      ? 'Cloud Synced'
                      : lang === 'id'
                      ? 'Lokal · Sinkronkan'
                      : 'Local · Sync'}
                  </span>
                </button>
              </div>
            ) : (
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  id="btn-play-guest"
                  type="button"
                  onClick={() => setView(activeLife ? 'life_play' : 'life_setup')}
                  className="tactile-btn-primary group inline-flex min-h-[52px] items-center gap-2.5 rounded-2xl px-6 py-3.5 text-sm font-extrabold"
                >
                  <span>
                    {lang === 'id'
                      ? activeLife
                        ? 'Main Tanpa Login · Lanjutkan'
                        : 'Main Tanpa Login'
                      : activeLife
                      ? 'Play Without Login · Continue'
                      : 'Play Without Login (Guest)'}
                  </span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </button>

                <button
                  id="btn-open-auth-landing"
                  type="button"
                  onClick={() => openAccountModal('register')}
                  className="inline-flex min-h-[52px] items-center gap-2 rounded-2xl border-[1.5px] border-[#BFDBFE] border-b-[3px] bg-white px-5 py-3.5 text-sm font-extrabold text-[#1D4ED8] shadow-2xs transition hover:border-[#3B82F6] hover:bg-[#EFF6FF] active:translate-y-[1px]"
                >
                  <LogIn className="h-4 w-4 text-[#3B82F6]" />
                  <span>{lang === 'id' ? 'Login / Daftar Akun' : 'Login / Create Account'}</span>
                </button>
              </div>
            )}

            <div className="flex flex-wrap items-center gap-2 pt-0.5">
              {!account && activeLife && (
                <button
                  id="btn-start-life-sandbox"
                  type="button"
                  onClick={() => setView('life_setup')}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[#E8E4DC] bg-white px-3.5 py-2 text-xs font-bold text-[#18181B] transition hover:border-[#FF6B6B]"
                >
                  <span>{lang === 'id' ? 'Mulai Hidup Baru (0 → 80+)' : 'Start New Life (Age 0 → 80+)'}</span>
                </button>
              )}

              <button
                id="btn-start-main-story"
                type="button"
                onClick={() => setView('creator')}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#E8E4DC] bg-white px-4 py-2 text-xs font-bold text-[#52525B] transition hover:border-[#3B82F6] hover:text-[#18181B]"
              >
                <Compass className="h-3.5 w-3.5 text-[#3B82F6]" />
                <span>{lang === 'id' ? 'Mode Novel 5 Babak' : '5-Chapter Story Mode'}</span>
              </button>

              {canResume && savedScenario && activeRun && (
                <button
                  id="btn-resume-saved-run"
                  type="button"
                  onClick={resumeSavedRun}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#BFDBFE] bg-[#EFF6FF] px-3.5 py-2 text-xs font-bold text-[#1D4ED8] transition hover:bg-[#DBEAFE]"
                >
                  <Play className="h-3.5 w-3.5 fill-current" />
                  <span>
                    {UI.resumeRun[lang]} (#{activeRun.turn})
                  </span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Flagship Sandbox Dossier Card */}
        <div className="lg:col-span-5">
          <div className="tactile-surface relative overflow-hidden rounded-3xl p-5 sm:p-6 space-y-4">
            <div className="absolute inset-x-0 top-0 flex h-1.5">
              <div className="flex-1 bg-[#10B981]" />
              <div className="flex-1 bg-[#3B82F6]" />
              <div className="flex-1 bg-[#FF6B6B]" />
              <div className="flex-1 bg-[#F59E0B]" />
            </div>

            <div className="flex items-center justify-between pt-1">
              <span className="meta-label rounded-full border border-[#FDE68A] bg-[#FFFBEB] px-2.5 py-0.5 text-[10px] font-bold text-[#B45309]">
                {lang === 'id' ? 'SANDBOX LENGKAP' : 'FULL LIFE SANDBOX'}
              </span>
              <span className="font-mono text-xs font-semibold text-[#71717A] tabular-nums">
                {allUnlockedStamps.length}/32 {lang === 'id' ? 'stempel' : 'stamps'} · {archivedLives.length}{' '}
                {lang === 'id' ? 'arsip' : 'lives'}
              </span>
            </div>

            <div>
              <h2 className="display-heading text-2xl sm:text-[1.7rem] font-bold text-[#18181B]">
                {lang === 'id' ? '5 Tab Hidup · 17 Mini-Game' : '5 Sandbox Tabs · 17 Mini-Games'}
              </h2>
              <p className="mt-2 text-xs sm:text-[13px] leading-relaxed text-[#52525B]">
                {lang === 'id'
                  ? 'Mulai dari lahir atau SMA di 13 kota, urus slip gaji, BPJS, KPR, 16 instrumen investasi, TemuSapa, bisnis & akuisisi, hingga Dinasti Generasi 2.'
                  : 'Start at birth or high school across 13 cities, manage payslips, KPR mortgages, 16 investments, TemuSapa romance, startup exits & Gen 2 Dynasties.'}
              </p>
            </div>

            <div className="flex items-center justify-between gap-2 pt-1">
              <div className="flex items-center -space-x-2">
                {previewCast.map((npc, i) => (
                  <AvatarSvg
                    key={npc.id}
                    config={npc.avatar}
                    size={38}
                    age={[8, 17, 25, 42, 62][i]}
                    className="rounded-xl ring-2 ring-white shadow-xs"
                    label={npc.name}
                  />
                ))}
              </div>
              <span className="inline-flex items-center gap-1 font-mono text-[10px] font-semibold text-[#71717A]">
                <Users className="h-3.5 w-3.5 text-[#FF6B6B]" />
                {lang === 'id' ? 'Pas foto menua nyata' : 'Aging portraits'}
              </span>
            </div>

            <div className="border-t border-[#EFECE5] pt-3.5 flex flex-wrap gap-2 text-[11px] font-semibold">
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#EFF6FF] px-2.5 py-1 text-[#1D4ED8]">
                <GitBranch className="h-3.5 w-3.5" />
                17 {lang === 'id' ? 'mini-game' : 'mini-games'}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#ECFDF5] px-2.5 py-1 text-[#047857]">
                <Compass className="h-3.5 w-3.5" />
                16 {lang === 'id' ? 'karier · 16 aset' : 'careers · 16 markets'}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#FFFBEB] px-2.5 py-1 text-[#B45309]">
                <Sparkles className="h-3.5 w-3.5" />
                {mainNodeCount}+ {lang === 'id' ? 'novel' : 'story'} · {mainQuestCount}{' '}
                {lang === 'id' ? 'misi' : 'quests'} ({mainUnlocked}/{mainTotalEndings} · {mainKeepsakeCount})
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Flagship Daily Seeded Life Sandbox Challenge + Live Top-3 Leaderboard */}
      <section className="mt-10 sm:mt-12">
        <div className="rounded-3xl border-[1.5px] border-[#BFDBFE] bg-gradient-to-br from-white via-[#EFF6FF]/65 to-[#FAF8FF] p-5 sm:p-6 shadow-xs space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#BFDBFE] bg-white px-3 py-0.5 font-mono text-[10px] font-extrabold uppercase tracking-wider text-[#1D4ED8] tabular-nums">
                  <Trophy className="h-3.5 w-3.5 text-[#F59E0B]" />
                  {lang === 'id' ? 'TANTANGAN HIDUP HARIAN' : 'DAILY SEEDED LIFE CHALLENGE'} · {todayKey}
                </span>
                <span className="rounded-full bg-[#ECFDF5] border border-[#A7F3D0] px-2.5 py-0.5 font-mono text-[9px] font-extrabold uppercase text-[#047857]">
                  {dailyBoardLive ? 'LIVE SUPABASE' : 'GLOBAL SEED'}
                </span>
              </div>
              <h2 className="display-heading text-xl sm:text-2xl font-extrabold text-[#18181B]">
                {lang === 'id'
                  ? 'Benih Takdir Sama · Siapa Paling Sukses Hari Ini?'
                  : 'Same Starting Fate · Who Builds the Best Life Today?'}
              </h2>
              <p className="text-xs sm:text-sm text-[#52525B] max-w-2xl">
                {lang === 'id'
                  ? 'Setiap hari satu identitas, kota, dan rng tahunan identik dibuka untuk semua pemain. Selesaikan hidupmu dan catat namamu di papan skor global.'
                  : 'Every day a shared starting identity, city, and yearly event seed unlocks worldwide. Finish the run to post your score on the live leaderboard.'}
              </p>
            </div>
            <button
              id="btn-start-daily-life"
              type="button"
              onClick={() => {
                startDailyLifeChallenge();
                setView('life_play');
              }}
              className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-2xl bg-[#3B82F6] border border-[#2563EB] border-b-[3px] px-5 py-3 text-xs font-extrabold text-white shadow-xs transition hover:bg-[#2563EB] active:translate-y-[1px]"
            >
              <Play className="h-3.5 w-3.5 fill-current" />
              <span>{lang === 'id' ? 'Main Tantangan Harian' : 'Play Daily Life Seed'}</span>
            </button>
          </div>

          {dailyTop.length > 0 && (
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-3 pt-1">
              {dailyTop.map((row, i) => (
                <div
                  key={row.id}
                  className="flex items-center justify-between gap-2 rounded-2xl border border-[#E8E4DC] bg-white px-3.5 py-2.5"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span
                      className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-lg font-mono text-[11px] font-extrabold ${
                        i === 0
                          ? 'bg-[#F59E0B] text-white'
                          : i === 1
                          ? 'bg-[#71717A] text-white'
                          : 'bg-[#C2410C] text-white'
                      }`}
                    >
                      {i + 1}
                    </span>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1 min-w-0">
                        <p className="truncate text-xs font-extrabold text-[#18181B]">{row.playerName}</p>
                        {row.verifiedUsername && (
                          <span className="inline-flex shrink-0 items-center gap-0.5 rounded bg-[#ECFDF5] border border-[#A7F3D0] px-1 py-0.5 font-mono text-[8px] font-extrabold text-[#047857]">
                            <ShieldCheck className="h-2.5 w-2.5 text-[#10B981]" />@{row.verifiedUsername}
                          </span>
                        )}
                      </div>
                      <p className="truncate font-mono text-[9px] text-[#71717A] tabular-nums">
                        {formatIdr(row.finalNetWorth)} · {row.deathAge} th
                      </p>
                    </div>
                  </div>
                  <span className="shrink-0 font-mono text-xs font-extrabold text-[#1D4ED8] tabular-nums">
                    {row.score.toLocaleString('id-ID')}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Daily Seeded Story Dilemma Strip */}
      <section className="mt-6">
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

          <span className="inline-flex min-h-[44px] items-center gap-2 self-start sm:self-center rounded-xl border border-[#BFDBFE] bg-[#EFF6FF] px-4 py-2.5 text-xs font-bold text-[#1D4ED8] transition group-hover:bg-[#3B82F6] group-hover:text-white group-hover:border-[#3B82F6] shrink-0">
            <span>
              {dailyDone
                ? lang === 'id'
                  ? 'Main Ulang Hari Ini'
                  : 'Replay Today'
                : lang === 'id'
                ? 'Mainkan Dilema'
                : 'Play Dilemma'}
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
                    <span className="font-mono text-[11px] font-semibold text-[#71717A] tabular-nums">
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

                  <p className="text-xs leading-relaxed text-[#52525B]">{pickText(sc.tagline, lang)}</p>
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
              {lang === 'id' ? 'STUDIO PENULIS · TANPA SERVER' : 'ZERO-BACKEND AUTHORING'}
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
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-2xl border border-[#7C3AED] border-b-[3px] bg-[#8B5CF6] px-5 py-3 text-xs font-bold text-white shadow-xs transition hover:bg-[#7C3AED] active:translate-y-[1px] shrink-0"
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
