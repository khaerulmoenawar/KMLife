import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion } from 'framer-motion';
import {
  Award,
  Calendar,
  Cloud,
  FolderKanban,
  GitBranch,
  Globe2,
  History,
  Lock,
  LogIn,
  LogOut,
  MapPin,
  Newspaper,
  Play,
  Plus,
  RefreshCw,
  ShieldCheck,
  Trash2,
  Trophy,
  UserRound,
  X,
} from 'lucide-react';
import { Language } from '@/types/story';
import { DailyLeaderboardEntry, LifeAgeStage, LifeState } from '@/life/types';
import { useLifeStore } from '@/life/useLifeStore';
import { useAccountStore } from '@/store/useAccountStore';
import { STAMPS_CATALOG } from '@/life/data/stampsData';
import { getCityById, INDONESIAN_CITIES, OVERSEAS_COUNTRIES } from '@/life/data/worldData';
import { AGE_GATES, insufficientFundsText, unlockBadgeText } from '@/life/ageGates';
import { fetchDailyLeaderboard, getTodayDateKey } from '@/life/socialAndDaily';
import { computeNetWorth, formatIdr, getAgeStage } from '@/life/format';
import { AvatarSvg } from '@/components/AvatarSvg';

interface Props {
  life: LifeState;
  lang: Language;
  onRequestNewLife?: () => void;
}

export function LifeShortcutsModals({ life, lang, onRequestNewLife }: Props) {
  const modal = useLifeStore((s) => s.shortcutModal);
  const setModal = useLifeStore((s) => s.setShortcutModal);
  const activeSlotId = useLifeStore((s) => s.activeSlotId);
  const saveSlots = useLifeStore((s) => s.saveSlots);
  const switchSaveSlot = useLifeStore((s) => s.switchSaveSlot);
  const deleteSaveSlot = useLifeStore((s) => s.deleteSaveSlot);
  const startDailyLifeChallenge = useLifeStore((s) => s.startDailyLifeChallenge);
  const archivedLives = useLifeStore((s) => s.archivedLives);
  const allUnlockedStamps = useLifeStore((s) => s.allUnlockedStamps);
  const moveToCity = useLifeStore((s) => s.moveToCity);
  const moveToCountry = useLifeStore((s) => s.moveToCountry);

  const account = useAccountStore((s) => s.account);
  const syncStatus = useAccountStore((s) => s.syncStatus);
  const openAccountModal = useAccountStore((s) => s.openModal);
  const syncNow = useAccountStore((s) => s.syncNow);
  const signOut = useAccountStore((s) => s.signOut);

  const [dailyEntries, setDailyEntries] = useState<DailyLeaderboardEntry[]>([]);
  const [dailyLive, setDailyLive] = useState(false);
  const [dailyLoading, setDailyLoading] = useState(false);

  const todayKey = getTodayDateKey();

  useEffect(() => {
    if (modal !== 'daily_board') return;
    let active = true;
    setDailyLoading(true);
    void fetchDailyLeaderboard(todayKey).then((res) => {
      if (!active) return;
      setDailyEntries(res.entries);
      setDailyLive(res.isLive);
      setDailyLoading(false);
    });
    return () => {
      active = false;
    };
  }, [modal, todayKey]);

  useEffect(() => {
    if (!modal) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setModal(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modal, setModal]);

  if (!modal || typeof document === 'undefined') return null;

  const titles: Record<NonNullable<typeof modal>, { icon: typeof Award; id: string; en: string }> = {
    look: { icon: UserRound, id: 'Cermin & Album Pas Foto', en: 'Mirror & Aging Pas Foto Album' },
    stamps: {
      icon: Award,
      id: `Koleksi Stempel (${allUnlockedStamps.length}/${STAMPS_CATALOG.length})`,
      en: `Stamp Collection (${allUnlockedStamps.length}/${STAMPS_CATALOG.length})`,
    },
    news: { icon: Newspaper, id: 'Arsip Kabar & Koran Ekonomi', en: 'News & Macro Archive' },
    move: { icon: MapPin, id: 'Pindah Kota & Merantau Luar Negeri', en: 'Relocate City or Move Abroad' },
    history: { icon: History, id: 'Riwayat Semua Hidup', en: 'Lifetime History Archive' },
    diary: { icon: Newspaper, id: 'Buku Harian Lengkap', en: 'Full Life Diary' },
    status: { icon: Award, id: 'Status Lengkap', en: 'Full Status' },
    dynasty: { icon: GitBranch, id: 'Pohon Dinasti Keluarga', en: 'Multi-Generation Dynasty Tree' },
    slots: { icon: FolderKanban, id: '3 Slot Simpanan Hidup', en: '3 Independent Save Slots' },
    daily_board: {
      icon: Trophy,
      id: `Tantangan Harian · ${todayKey}`,
      en: `Daily Seeded Challenge · ${todayKey}`,
    },
  };

  const meta = titles[modal];
  const Icon = meta.icon;

  const agingStages: { age: number; stage: LifeAgeStage; labelId: string; labelEn: string }[] = [
    { age: 1, stage: 'toddler', labelId: 'Balita', labelEn: 'Toddler' },
    { age: 8, stage: 'sd', labelId: 'SD', labelEn: 'Elementary' },
    { age: 16, stage: 'sma', labelId: 'SMA', labelEn: 'High School' },
    { age: 21, stage: 'uni', labelId: 'Kampus', labelEn: 'University' },
    { age: 32, stage: 'pro', labelId: 'Karier', labelEn: 'Career' },
    { age: 58, stage: 'retired', labelId: 'Era Batik', labelEn: 'Retirement' },
  ];

  const moveLocked = life.age < AGE_GATES.ADULT_MIN;
  const domesticFee = 3_500_000;
  const nw = computeNetWorth(life);
  const livingKids = life.people.filter((p) => p.role === 'child' && p.alive);

  return createPortal(
    <div
      className="fixed inset-0 z-[65] flex items-center justify-center bg-[#18181B]/45 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      onClick={() => setModal(null)}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xl max-h-[88dvh] overflow-y-auto overscroll-contain rounded-3xl border-[1.5px] border-[#E8E4DC] bg-white p-5 sm:p-6 shadow-2xl"
      >
        <div className="mb-4 flex items-center justify-between border-b border-[#F4F1EA] pb-3">
          <h3 className="flex items-center gap-2 font-display text-lg font-extrabold text-[#18181B]">
            <Icon className="h-5 w-5 text-[#FF6B6B]" />
            {meta[lang]}
          </h3>
          <button
            type="button"
            onClick={() => setModal(null)}
            aria-label="Close modal"
            className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl text-[#71717A] hover:bg-[#FAF8F5] hover:text-[#18181B]"
          >
            <X className="h-4.5 w-4.5" />
          </button>
        </div>

        {/* CERMIN / AGING PAS FOTO ALBUM */}
        {modal === 'look' && (
          <div className="space-y-4">
            <p className="text-xs text-[#52525B]">
              {lang === 'id'
                ? 'Setiap babak usia menyimpan pas fotomu secara otomatis — latar biru untuk tahun lahir genap, merah untuk ganjil.'
                : 'Your portrait evolves visually across every chapter of life.'}
            </p>
            <div className="grid grid-cols-3 gap-3">
              {agingStages.map((st) => {
                const reached = life.age >= st.age;
                return (
                  <div
                    key={st.stage}
                    className={`flex flex-col items-center rounded-2xl border p-3 text-center ${
                      reached ? 'border-[#E8E4DC] bg-[#FAF8F5]' : 'border-dashed border-[#E8E4DC] bg-white opacity-45'
                    }`}
                  >
                    <AvatarSvg
                      config={life.avatar}
                      size={74}
                      age={st.age}
                      stage={st.stage}
                      pasFotoYear={life.birthYear}
                    />
                    <p className="mt-2 font-mono text-[10px] font-extrabold uppercase text-[#18181B] tabular-nums">
                      {st.age} · {lang === 'id' ? st.labelId : st.labelEn}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* 32 STAMPS */}
        {modal === 'stamps' && (
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {STAMPS_CATALOG.map((st) => {
              const unlocked = allUnlockedStamps.includes(st.id) || life.stamps.includes(st.id);
              return (
                <div
                  key={st.id}
                  className={`rounded-2xl border p-3 ${
                    unlocked ? 'border-[#E8E4DC] bg-[#FAF8F5]' : 'border-dashed border-[#E8E4DC] bg-white opacity-55'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="inline-block h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: unlocked ? st.colorHex : '#D4D4D8' }}
                    />
                    <p className="flex-1 text-xs font-extrabold text-[#18181B]">{st.name[lang]}</p>
                    <span className="font-mono text-[9px] font-bold uppercase text-[#71717A]">
                      {unlocked ? 'OK' : 'LOCK'}
                    </span>
                  </div>
                  <p className="mt-1 text-[11px] text-[#71717A]">{st.description[lang]}</p>
                </div>
              );
            })}
          </div>
        )}

        {/* DYNASTY FAMILY TREE (GEN 1 -> GEN 2 -> GEN 3+) */}
        {modal === 'dynasty' && (
          <div className="space-y-4">
            <p className="text-xs text-[#52525B]">
              {lang === 'id'
                ? 'Setiap generasi yang berpulang dan mewariskan hidup ke anak akan terukir di pohon dinasti ini lengkap dengan sifat dan harta warisan.'
                : 'Every generation that passes the torch to an heir is preserved here with their estate and inherited traits.'}
            </p>

            <div className="relative space-y-3 pl-4 before:absolute before:top-3 before:bottom-3 before:left-1.5 before:w-0.5 before:bg-[#DDD6FE]">
              {/* Past Ancestors */}
              {(life.dynastyLineage ?? []).map((anc) => (
                <div
                  key={anc.lifeId}
                  className="relative rounded-2xl border border-[#DDD6FE] bg-[#FAF8FF] p-3.5"
                >
                  <span className="absolute -left-[1.15rem] top-5 h-3 w-3 rounded-full border-2 border-white bg-[#8B5CF6]" />
                  <div className="flex items-center gap-3">
                    <AvatarSvg config={anc.avatar} size={46} age={anc.deathAge} stage="retired" />
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-1">
                        <span className="rounded bg-[#EDE9FE] px-1.5 py-0.5 font-mono text-[9px] font-extrabold text-[#6D28D9]">
                          GEN {anc.generation}
                        </span>
                        <span className="font-mono text-xs font-extrabold text-[#047857] tabular-nums">
                          {formatIdr(anc.finalNetWorth)}
                        </span>
                      </div>
                      <p className="mt-1 truncate font-display text-sm font-extrabold text-[#18181B]">
                        {anc.name}
                      </p>
                      <p className="text-[11px] text-[#52525B] tabular-nums">
                        {anc.birthYear}–{anc.deathYear} ({anc.deathAge} th) · {anc.peakCareerTitle[lang]}
                      </p>
                      <p className="font-mono text-[10px] font-bold text-[#B45309]">
                        {anc.archetypeTitle[lang]}
                      </p>
                    </div>
                  </div>
                </div>
              ))}

              {/* Active Generation Node */}
              <div className="relative rounded-2xl border-2 border-[#7C3AED] bg-white p-3.5 shadow-xs">
                <span className="absolute -left-[1.15rem] top-5 h-3 w-3 rounded-full border-2 border-white bg-[#FF6B6B]" />
                <div className="flex items-center gap-3">
                  <AvatarSvg config={life.avatar} size={50} age={life.age} stage={getAgeStage(life)} />
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-1">
                      <span className="rounded bg-[#7C3AED] px-2 py-0.5 font-mono text-[9px] font-extrabold text-white">
                        GEN {life.generation} · {lang === 'id' ? 'SAAT INI' : 'CURRENT'}
                      </span>
                      <span className="font-mono text-xs font-extrabold text-[#047857] tabular-nums">
                        {formatIdr(nw.total)}
                      </span>
                    </div>
                    <p className="mt-1 truncate font-display text-sm font-extrabold text-[#18181B]">
                      {life.name}
                      {life.education.degreeSuffix ? `, ${life.education.degreeSuffix}` : ''}
                    </p>
                    <p className="text-[11px] text-[#52525B] tabular-nums">
                      {lang === 'id' ? `Umur ${life.age}` : `Age ${life.age}`} · {getCityById(life.cityId).name} ·{' '}
                      {life.job ? life.job.title[lang] : lang === 'id' ? 'Perjalanan Aktif' : 'Active Journey'}
                    </p>
                  </div>
                </div>
              </div>

              {/* Next Generation Heirs */}
              {livingKids.length > 0 ? (
                <div className="relative rounded-2xl border border-dashed border-[#A7F3D0] bg-[#ECFDF5]/60 p-3.5 space-y-2">
                  <span className="absolute -left-[1.15rem] top-5 h-3 w-3 rounded-full border-2 border-white bg-[#10B981]" />
                  <p className="font-mono text-[10px] font-extrabold uppercase text-[#047857]">
                    GEN {life.generation + 1} · {lang === 'id' ? 'CALON AHLI WARIS' : 'NEXT HEIRS'}
                  </p>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {livingKids.map((kid) => (
                      <div key={kid.id} className="flex items-center gap-2.5 rounded-xl bg-white p-2.5 border border-[#A7F3D0]">
                        <AvatarSvg config={kid.avatar} size={36} age={kid.age} />
                        <div className="min-w-0">
                          <p className="truncate text-xs font-extrabold text-[#18181B]">{kid.name}</p>
                          <p className="font-mono text-[10px] text-[#52525B] tabular-nums">
                            {kid.age} th · {lang === 'id' ? 'Ikatan' : 'Bond'} {kid.bond}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <p className="text-xs italic text-[#71717A] pl-1">
                  {lang === 'id'
                    ? 'Belum ada anak calon Generasi berikutnya. Bangun keluarga di tab Orang saat dewasa!'
                    : 'No heirs for the next generation yet. Build a family in the People tab in adulthood!'}
                </p>
              )}
            </div>
          </div>
        )}

        {/* 3 INDEPENDENT SAVE SLOTS MANAGER */}
        {modal === 'slots' && (
          <div className="space-y-3">
            {/* Account & Cloud Sync Strip inside Save Slots */}
            {account ? (
              <div className="flex flex-wrap items-center justify-between gap-2.5 rounded-2xl border-[1.5px] border-[#A7F3D0] bg-[#ECFDF5]/80 p-3.5">
                <div className="min-w-0">
                  <p className="flex items-center gap-1.5 font-mono text-[10px] font-extrabold uppercase text-[#047857]">
                    <Cloud className="h-3.5 w-3.5 text-[#10B981]" />
                    @{account.username} · {syncStatus === 'syncing' ? 'SYNCING…' : 'CLOUD SYNCED'}
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#065F46]">
                    {lang === 'id'
                      ? 'Ketiga slot hidup, stempel, & dinastimu tersimpan aman di cloud.'
                      : 'All 3 slots, stamps & dynasty records are backed up to the cloud.'}
                  </p>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => void syncNow()}
                    className="inline-flex min-h-[40px] items-center gap-1 rounded-xl border border-[#A7F3D0] bg-white px-3 py-1.5 text-xs font-bold text-[#047857] hover:bg-[#D1FAE5]"
                  >
                    <RefreshCw className={`h-3.5 w-3.5 ${syncStatus === 'syncing' ? 'animate-spin' : ''}`} />
                    {lang === 'id' ? 'Sync' : 'Sync'}
                  </button>
                  <button
                    type="button"
                    onClick={() => void signOut(lang)}
                    className="inline-flex min-h-[40px] items-center gap-1 rounded-xl border border-[#FECDD3] bg-white px-3 py-1.5 text-xs font-bold text-[#BE123C] hover:bg-[#FFF1F2]"
                  >
                    <LogOut className="h-3.5 w-3.5" />
                    {lang === 'id' ? 'Keluar' : 'Sign Out'}
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex flex-wrap items-center justify-between gap-2.5 rounded-2xl border-[1.5px] border-[#BFDBFE] bg-[#EFF6FF]/75 p-3.5">
                <div className="min-w-0 flex-1">
                  <p className="font-mono text-[10px] font-extrabold uppercase text-[#1D4ED8]">
                    {lang === 'id' ? 'MODE TAMU · TERSIMPAN LOKAL' : 'GUEST MODE · SAVED LOCALLY'}
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#1E3A8A]">
                    {lang === 'id'
                      ? 'Buat akun username & password untuk cadangkan 3 slot ini ke cloud lintas perangkat tanpa kehilangan progres.'
                      : 'Create a username & password to back up all 3 slots to the cloud across devices with zero progress loss.'}
                  </p>
                </div>
                <button
                  id="btn-slots-open-auth"
                  type="button"
                  onClick={() => {
                    setModal(null);
                    openAccountModal('register');
                  }}
                  className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-xl bg-[#3B82F6] px-3.5 py-2 text-xs font-extrabold text-white hover:bg-[#2563EB]"
                >
                  <LogIn className="h-3.5 w-3.5" />
                  {lang === 'id' ? 'Login / Daftar' : 'Login / Sign Up'}
                </button>
              </div>
            )}

            <p className="text-xs text-[#52525B]">
              {lang === 'id'
                ? 'Jalankan hingga 3 garis hidup berbeda secara paralel — misalnya karier korporat di Slot 1, pebisnis di Slot 2, dan tantangan harian di Slot 3.'
                : 'Run up to 3 parallel lives simultaneously — corporate ladder in Slot 1, founder in Slot 2, and daily challenge in Slot 3.'}
            </p>
            {([1, 2, 3] as const).map((slotId) => {
              const slot = (saveSlots ?? {})[slotId];
              const isCurrent = activeSlotId === slotId;
              const slotLife = isCurrent ? life : slot?.life ?? null;
              return (
                <div
                  key={slotId}
                  className={`rounded-2xl border-[1.5px] p-4 ${
                    isCurrent
                      ? 'border-[#18181B] bg-[#FAF8F5]'
                      : 'border-[#E8E4DC] bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] font-extrabold uppercase tracking-wider text-[#52525B]">
                      SLOT {slotId} {isCurrent ? (lang === 'id' ? '· AKTIF' : '· ACTIVE') : ''}
                    </span>
                    {slotLife && (
                      <span className="font-mono text-[10px] font-bold text-[#047857] tabular-nums">
                        {formatIdr(computeNetWorth(slotLife).total)}
                      </span>
                    )}
                  </div>

                  {slotLife ? (
                    <div className="mt-2.5 flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <AvatarSvg
                          config={slotLife.avatar}
                          size={44}
                          age={slotLife.age}
                          stage={getAgeStage(slotLife)}
                        />
                        <div className="min-w-0">
                          <p className="truncate font-display text-sm font-extrabold text-[#18181B]">
                            {slotLife.name}
                          </p>
                          <p className="text-[11px] text-[#52525B] tabular-nums">
                            {lang === 'id' ? `Umur ${slotLife.age}` : `Age ${slotLife.age}`} · {slotLife.currentYear} · GEN {slotLife.generation}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5">
                        {!isCurrent && (
                          <button
                            type="button"
                            onClick={() => switchSaveSlot(slotId)}
                            className="inline-flex min-h-[40px] items-center gap-1 rounded-xl bg-[#18181B] px-3 py-1.5 text-xs font-bold text-white"
                          >
                            <Play className="h-3 w-3 fill-current" />
                            {lang === 'id' ? 'Muat' : 'Load'}
                          </button>
                        )}
                        {!isCurrent && (
                          <button
                            type="button"
                            onClick={() => deleteSaveSlot(slotId)}
                            aria-label={`Delete slot ${slotId}`}
                            className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl border border-[#FECDD3] bg-[#FFF1F2] text-[#E11D48] hover:bg-[#FFE4E6]"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        )}
                      </div>
                    </div>
                  ) : (
                    <div className="mt-2.5 flex items-center justify-between gap-3">
                      <p className="text-xs italic text-[#71717A]">
                        {lang === 'id' ? 'Slot kosong — siap untuk hidup baru.' : 'Empty slot — ready for a new life.'}
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          switchSaveSlot(slotId);
                          setModal(null);
                          onRequestNewLife?.();
                        }}
                        className="inline-flex min-h-[40px] items-center gap-1 rounded-xl border border-[#18181B] bg-white px-3 py-1.5 text-xs font-bold text-[#18181B] hover:bg-[#18181B] hover:text-white"
                      >
                        <Plus className="h-3.5 w-3.5" />
                        {lang === 'id' ? 'Mulai di Slot Ini' : 'Start Here'}
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* LIVE SUPABASE DAILY SEEDED CHALLENGE LEADERBOARD */}
        {modal === 'daily_board' && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#BFDBFE] bg-[#EFF6FF]/75 p-3.5">
              <div>
                <p className="flex items-center gap-1.5 font-mono text-[10px] font-extrabold uppercase text-[#1D4ED8]">
                  <Calendar className="h-3.5 w-3.5" />
                  SEED {todayKey} · {dailyLive ? 'LIVE SUPABASE' : 'LOCAL BOARD'}
                </p>
                <p className="mt-0.5 text-xs text-[#1E3A8A]">
                  {lang === 'id'
                    ? 'Semua pemain di seluruh dunia memulai identitas, kota, dan benih takdir yang persis sama hari ini.'
                    : 'Every player worldwide starts with the exact same identity, city, and fate seed today.'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  startDailyLifeChallenge();
                  setModal(null);
                }}
                className="min-h-[44px] shrink-0 rounded-xl bg-[#3B82F6] px-4 py-2 text-xs font-extrabold text-white shadow-xs hover:bg-[#2563EB]"
              >
                {lang === 'id' ? 'Main Tantangan Hari Ini' : 'Play Today’s Seed'}
              </button>
            </div>

            {dailyLoading ? (
              <p className="py-6 text-center font-mono text-xs text-[#71717A]">
                {lang === 'id' ? 'Memuat papan skor…' : 'Loading leaderboard…'}
              </p>
            ) : (
              <div className="space-y-2">
                {dailyEntries.map((entry, idx) => (
                  <div
                    key={entry.id}
                    className={`flex items-center justify-between gap-3 rounded-2xl border p-3 ${
                      idx === 0
                        ? 'border-[#FDE68A] bg-[#FFFBEB]'
                        : 'border-[#E8E4DC] bg-[#FAF8F5]'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg font-mono text-xs font-extrabold ${
                          idx === 0
                            ? 'bg-[#F59E0B] text-white'
                            : idx === 1
                            ? 'bg-[#71717A] text-white'
                            : idx === 2
                            ? 'bg-[#C2410C] text-white'
                            : 'bg-white text-[#52525B] border border-[#E8E4DC]'
                        }`}
                      >
                        {idx + 1}
                      </span>
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <p className="truncate text-xs font-extrabold text-[#18181B]">
                            {entry.playerName}
                          </p>
                          {entry.verifiedUsername && (
                            <span className="inline-flex items-center gap-0.5 rounded-md border border-[#A7F3D0] bg-[#ECFDF5] px-1.5 py-0.5 font-mono text-[9px] font-extrabold text-[#047857]">
                              <ShieldCheck className="h-2.5 w-2.5 text-[#10B981]" />
                              @{entry.verifiedUsername}
                            </span>
                          )}
                        </div>
                        <p className="truncate text-[10px] text-[#52525B] tabular-nums">
                          {entry.archetypeTitle} · {entry.deathAge} th · {formatIdr(entry.finalNetWorth)} · {entry.stampsCount}★
                        </p>
                      </div>
                    </div>
                    <span className="shrink-0 rounded-xl bg-white px-2.5 py-1 font-mono text-xs font-extrabold text-[#1D4ED8] border border-[#BFDBFE] tabular-nums">
                      {entry.score.toLocaleString('id-ID')}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* KABAR / NEWS */}
        {modal === 'news' && (
          <div className="space-y-2.5">
            {life.news.length === 0 ? (
              <p className="text-xs text-[#71717A]">
                {lang === 'id' ? 'Belum ada kabar ekonomi besar.' : 'No macro news bulletins recorded yet.'}
              </p>
            ) : (
              life.news.map((n) => (
                <div key={n.id} className="rounded-2xl border border-[#E8E4DC] bg-[#FAF8F5] p-3.5">
                  <p className="font-mono text-[10px] font-bold text-[#1D4ED8] tabular-nums">
                    {n.year} · {lang === 'id' ? `UMUR ${n.age}` : `AGE ${n.age}`} · {n.tag[lang]}
                  </p>
                  <p className="mt-0.5 text-sm font-extrabold text-[#18181B]">{n.headline[lang]}</p>
                  <p className="mt-0.5 text-xs text-[#52525B]">{n.body[lang]}</p>
                </div>
              ))
            )}
          </div>
        )}

        {/* MOVE: 13 INDONESIAN CITIES + 13 OVERSEAS COUNTRIES (Age 18+ gated + cash guarded) */}
        {modal === 'move' && (
          <div className="space-y-4">
            {moveLocked ? (
              <div className="rounded-2xl border border-dashed border-[#E8E4DC] bg-[#FAF8F5] p-5 text-center space-y-2">
                <Lock className="mx-auto h-6 w-6 text-[#71717A]" />
                <p className="font-display text-sm font-extrabold text-[#18181B]">
                  {lang === 'id' ? 'Pindah Kota Mandiri Terbuka di Usia 18' : 'Independent Relocation Unlocks at Age 18'}
                </p>
                <p className="text-xs text-[#52525B]">
                  {lang === 'id'
                    ? 'Saat ini kamu masih tinggal bersama orang tua. Begitu dewasa, kamu bisa merantau ke 13 kota Indonesia atau 13 negara luar negeri.'
                    : 'You currently live with your parents. At age 18 you can relocate across 13 Indonesian cities or 13 countries abroad.'}
                </p>
                <span className="inline-block rounded-full bg-white border border-[#E8E4DC] px-3 py-1 font-mono text-[10px] font-bold text-[#52525B]">
                  {unlockBadgeText(AGE_GATES.ADULT_MIN, lang)}
                </span>
              </div>
            ) : (
              <>
                <div>
                  <div className="mb-2 flex items-center justify-between">
                    <p className="font-mono text-[10px] font-extrabold uppercase text-[#71717A] tabular-nums">
                      {lang === 'id' ? 'DOMESTIK INDONESIA (BIAYA Rp 3,5 jt)' : 'DOMESTIC INDONESIA (Rp 3.5M)'}
                    </p>
                    {life.cash < domesticFee && (
                      <span className="font-mono text-[10px] font-bold text-[#E11D48]">
                        {insufficientFundsText(lang)}
                      </span>
                    )}
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {INDONESIAN_CITIES.map((city) => {
                      const active = life.cityId === city.id && !life.countryId;
                      const cantAfford = !active && life.cash < domesticFee;
                      return (
                        <button
                          key={city.id}
                          type="button"
                          disabled={active || cantAfford}
                          onClick={() => moveToCity(city.id)}
                          className={`min-h-[44px] rounded-xl border p-2.5 text-left text-xs transition disabled:opacity-45 ${
                            active
                              ? 'border-[#10B981] bg-[#ECFDF5] font-bold text-[#047857]'
                              : 'border-[#E8E4DC] bg-[#FAF8F5] hover:border-[#18181B]'
                          }`}
                        >
                          <p className="font-bold">
                            {city.name} ({city.airportCode})
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <p className="mb-2 flex items-center gap-1.5 font-mono text-[10px] font-extrabold uppercase text-[#1D4ED8]">
                    <Globe2 className="h-3.5 w-3.5" />
                    {lang === 'id' ? 'MERANTAU LUAR NEGERI (13 NEGARA)' : 'MOVE OVERSEAS (13 COUNTRIES)'}
                  </p>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {OVERSEAS_COUNTRIES.map((c) => {
                      const active = life.countryId === c.id;
                      const cantAfford = !active && life.cash < c.moveCost;
                      const engLow = !active && life.secondary.english < c.minEnglish;
                      return (
                        <button
                          key={c.id}
                          type="button"
                          disabled={active || cantAfford || engLow}
                          onClick={() => moveToCountry(c.id)}
                          className={`flex min-h-[54px] items-center justify-between rounded-xl border p-2.5 text-left text-xs transition disabled:opacity-45 ${
                            active
                              ? 'border-[#3B82F6] bg-[#EFF6FF] font-bold text-[#1D4ED8]'
                              : 'border-[#E8E4DC] bg-white hover:border-[#3B82F6]'
                          }`}
                        >
                          <div>
                            <p className="font-bold text-[#18181B]">
                              {c.name[lang]} ({c.airportCode})
                            </p>
                            <p className="font-mono text-[10px] text-[#71717A] tabular-nums">
                              {formatIdr(c.moveCost)} · ENG {c.minEnglish}+
                              {cantAfford ? ` · ${insufficientFundsText(lang)}` : ''}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </>
            )}
          </div>
        )}

        {/* MULTI-LIFE HISTORY */}
        {modal === 'history' && (
          <div className="space-y-2.5">
            {archivedLives.length === 0 ? (
              <p className="text-xs text-[#71717A]">
                {lang === 'id' ? 'Belum ada riwayat hidup yang selesai.' : 'No completed lives archived yet.'}
              </p>
            ) : (
              archivedLives.map((item) => (
                <div key={item.id} className="rounded-2xl border border-[#E8E4DC] bg-[#FAF8F5] p-3.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-display font-extrabold text-[#18181B]">
                      #{item.runNumber} {item.name}
                      {item.degreeSuffix ? `, ${item.degreeSuffix}` : ''} (Gen {item.generation})
                    </span>
                    <span className="font-mono font-bold text-[#059669] tabular-nums">
                      {formatIdr(item.finalNetWorth)}
                    </span>
                  </div>
                  <p className="mt-0.5 font-mono text-[10px] text-[#71717A] tabular-nums">
                    {item.birthYear}–{item.deathYear} ({item.deathAge} th) · {item.lastCareerTitle[lang]} ·{' '}
                    {item.stampsCount} stempel
                  </p>
                </div>
              ))
            )}
          </div>
        )}
      </motion.div>
    </div>,
    document.body
  );
}
