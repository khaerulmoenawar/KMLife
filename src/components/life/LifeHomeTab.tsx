import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Award,
  BookOpen,
  ChevronDown,
  ChevronUp,
  FolderKanban,
  GitBranch,
  Lock,
  MapPin,
  Newspaper,
  Sparkles,
  TrendingDown,
  TrendingUp,
  UserRound,
} from 'lucide-react';
import { Language } from '@/types/story';
import { LifeState } from '@/life/types';
import { useLifeStore } from '@/life/useLifeStore';
import { AGE_GATES, getAgeGateStatus } from '@/life/ageGates';
import { computeNetWorth, formatIdr, getAgeStage, getIdCardHeader } from '@/life/format';
import { getCityById, getCountryById } from '@/life/data/worldData';
import { AvatarSvg } from '@/components/AvatarSvg';

interface Props {
  life: LifeState;
  lang: Language;
}

export function LifeHomeTab({ life, lang }: Props) {
  const setActiveTab = useLifeStore((s) => s.setActiveTab);
  const setShortcutModal = useLifeStore((s) => s.setShortcutModal);
  const openNextEvent = useLifeStore((s) => s.openNextEvent);
  const setShowRecap = useLifeStore((s) => s.setShowRecap);

  const [showAllStats, setShowAllStats] = useState(false);

  const stage = getAgeStage(life);
  const gates = getAgeGateStatus(life.age);
  const city = getCityById(life.cityId);
  const country = getCountryById(life.countryId);
  const netWorth = computeNetWorth(life);
  const partner = life.people.find((p) => p.role === 'partner' && p.alive);

  const primaryBars = [
    { key: 'health', label: lang === 'id' ? 'Sehat' : 'Health', val: life.primary.health, color: '#10B981', bg: '#ECFDF5' },
    { key: 'stress', label: lang === 'id' ? 'Stres' : 'Stress', val: life.primary.stress, color: '#FF6B6B', bg: '#FFF1F2' },
    { key: 'happiness', label: lang === 'id' ? 'Bahagia' : 'Happy', val: life.primary.happiness, color: '#F59E0B', bg: '#FFFBEB' },
    { key: 'smarts', label: lang === 'id' ? 'Cerdas' : 'Smarts', val: life.primary.smarts, color: '#3B82F6', bg: '#EFF6FF' },
  ];

  const secondaryRows = [
    { label: lang === 'id' ? 'Relasi' : 'Network', val: life.secondary.network, color: '#8B5CF6' },
    { label: lang === 'id' ? 'Pesona' : 'Charm', val: life.secondary.charm, color: '#EC4899' },
    { label: lang === 'id' ? 'Kecerdasan' : 'Intellect', val: life.secondary.intellect, color: '#3B82F6' },
    { label: lang === 'id' ? 'Bahasa Inggris' : 'English', val: life.secondary.english, color: '#06B6D4' },
    { label: lang === 'id' ? 'Disiplin' : 'Discipline', val: life.secondary.discipline, color: '#10B981' },
    { label: lang === 'id' ? 'Kepemimpinan' : 'Leadership', val: life.secondary.leadership, color: '#F59E0B' },
  ];

  const cardAccent =
    stage === 'minister'
      ? 'border-[#FECDD3] bg-gradient-to-br from-white to-[#FFF1F2]'
      : stage === 'retired'
      ? 'border-[#FDE68A] bg-gradient-to-br from-white to-[#FFFBEB]'
      : stage === 'deceased'
      ? 'border-[#D4D4D8] bg-[#F4F4F5]'
      : 'border-[#E8E4DC] bg-white';

  return (
    <div className="space-y-4">
      {/* Stage-Adaptive Identity Card */}
      <motion.section
        layout
        className={`relative overflow-hidden rounded-3xl border-[1.5px] p-4 sm:p-5 shadow-xs ${cardAccent}`}
      >
        <div className="flex items-center justify-between gap-2 border-b border-[#F4F1EA] pb-2.5">
          <div className="flex items-center gap-2">
            <span className="rounded-lg bg-[#18181B] px-2 py-0.5 font-mono text-[10px] font-bold tracking-wider text-white">
              {getIdCardHeader(stage, lang)}
            </span>
            {life.job && (
              <span className="rounded-lg bg-[#FFFBEB] border border-[#FDE68A] px-2 py-0.5 font-mono text-[10px] font-bold text-[#B45309] tabular-nums">
                {life.job.isMinister ? 'MENTERI' : life.job.isPns ? 'PNS' : `LV ${life.job.level}`}
              </span>
            )}
          </div>
          <span className="font-mono text-[11px] font-extrabold tracking-widest text-[#71717A] tabular-nums">
            {country ? country.airportCode : city.airportCode} · {life.currentYear}
          </span>
        </div>

        <div className="mt-4 flex items-start gap-4">
          <button
            type="button"
            onClick={() => setShortcutModal('look')}
            className="group relative shrink-0"
            title={lang === 'id' ? 'Buka Cermin & Arsip Pas Foto' : 'Open Mirror & Photo Archive'}
          >
            <AvatarSvg
              config={life.avatar}
              size={84}
              age={life.age}
              stage={stage}
              pasFotoYear={life.birthYear}
              expressionOverride={
                life.isDead
                  ? 'neutral'
                  : life.primary.stress >= 75
                  ? 'worried'
                  : life.primary.happiness >= 70
                  ? 'happy'
                  : 'neutral'
              }
            />
            <span className="mt-1 block text-center font-mono text-[9px] font-bold uppercase tracking-wider text-[#3B82F6] group-hover:underline">
              {lang === 'id' ? 'CERMIN' : 'MIRROR'}
            </span>
          </button>

          <div className="min-w-0 flex-1">
            <h2 className="truncate font-display text-xl font-extrabold text-[#18181B]">
              {life.name}
              {life.education.degreeSuffix ? `, ${life.education.degreeSuffix}` : ''}
            </h2>
            <p className="mt-0.5 text-xs font-semibold text-[#52525B] tabular-nums">
              {lang === 'id' ? `Umur ${life.age}` : `Age ${life.age}`} ·{' '}
              {country ? country.name[lang] : city.name}
            </p>
            <p className="mt-0.5 truncate text-xs text-[#71717A]">
              {life.job
                ? `${life.job.title[lang]} · ${life.job.organization}`
                : life.retired
                ? lang === 'id'
                  ? `Pensiun · ${formatIdr(life.pensionMonthly)}/bln`
                  : `Retired · ${formatIdr(life.pensionMonthly)}/mo`
                : life.education.schoolName || (lang === 'id' ? 'Masa Balita' : 'Early Childhood')}
            </p>

            <div className="mt-3 flex flex-wrap items-center gap-2">
              <div className="rounded-xl border border-[#A7F3D0] bg-[#ECFDF5] px-2.5 py-1">
                <span className="block font-mono text-[9px] font-bold uppercase text-[#047857]">
                  {gates.isChild
                    ? lang === 'id'
                      ? 'CELENGAN'
                      : 'PIGGY BANK'
                    : lang === 'id'
                    ? 'TABUNGAN'
                    : 'CASH'}
                </span>
                <span className="font-mono text-xs font-extrabold text-[#065F46] tabular-nums">
                  {formatIdr(life.cash)}
                </span>
              </div>
              {gates.isAdult && (
                <div className="rounded-xl border border-[#E8E4DC] bg-[#FAF8F5] px-2.5 py-1">
                  <span className="block font-mono text-[9px] font-bold uppercase text-[#71717A]">
                    {lang === 'id' ? 'KEKAYAAN BERSIH' : 'NET WORTH'}
                  </span>
                  <span className="font-mono text-xs font-extrabold text-[#18181B] tabular-nums">
                    {formatIdr(netWorth.total)}
                  </span>
                </div>
              )}
              {partner && (
                <span className="rounded-full border border-[#FECDD3] bg-[#FFF1F2] px-2.5 py-1 text-[10px] font-bold text-[#BE123C]">
                  {partner.relationshipStage === 'married'
                    ? lang === 'id'
                      ? `Menikah · ${partner.name.split(' ')[0]}`
                      : `Married · ${partner.name.split(' ')[0]}`
                    : `${partner.name.split(' ')[0]}`}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* 4 Primary Segmented Stat Bars */}
        <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          {primaryBars.map((bar) => (
            <div
              key={bar.key}
              className="rounded-2xl border border-[#F4F1EA] px-3 py-2"
              style={{ backgroundColor: bar.bg }}
            >
              <div className="flex items-center justify-between text-[11px] font-bold text-[#18181B]">
                <span>{bar.label}</span>
                <span className="font-mono tabular-nums">{bar.val}</span>
              </div>
              <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-white/80">
                <div
                  className="h-full rounded-full transition-all duration-300"
                  style={{ width: `${bar.val}%`, backgroundColor: bar.color }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Expandable 6 Secondary Modal Diri Attributes */}
        <button
          type="button"
          onClick={() => setShowAllStats((v) => !v)}
          className="mt-3 flex min-h-[44px] w-full items-center justify-between rounded-xl bg-[#FAF8F5] px-3 py-2 text-xs font-bold text-[#52525B] hover:text-[#18181B]"
        >
          <span>{lang === 'id' ? 'Semua Status & 6 Modal Diri' : 'All Status & 6 Core Attributes'}</span>
          {showAllStats ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
        </button>

        {showAllStats && (
          <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-3">
            {secondaryRows.map((row) => (
              <div key={row.label} className="rounded-xl border border-[#E8E4DC] bg-white px-3 py-2">
                <div className="flex justify-between text-[11px] font-semibold text-[#52525B]">
                  <span>{row.label}</span>
                  <span className="font-mono font-bold text-[#18181B] tabular-nums">{row.val}</span>
                </div>
                <div className="mt-1 h-1.5 w-full rounded-full bg-[#F4F1EA]">
                  <div
                    className="h-full rounded-full"
                    style={{ width: `${row.val}%`, backgroundColor: row.color }}
                  />
                </div>
              </div>
            ))}
          </div>
        )}
      </motion.section>

      {/* Shortcut Toolbar (6 Crisp Tiles: Mirror, Stamps, Dynasty, News, Move, Slots) */}
      <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
        {[
          { id: 'look' as const, icon: UserRound, label: lang === 'id' ? 'Cermin' : 'Mirror', color: 'text-[#8B5CF6]', locked: false },
          { id: 'stamps' as const, icon: Award, label: `${lang === 'id' ? 'Stempel' : 'Stamps'} (${life.stamps.length})`, color: 'text-[#F59E0B]', locked: false },
          { id: 'dynasty' as const, icon: GitBranch, label: lang === 'id' ? 'Dinasti' : 'Dynasty', color: 'text-[#7C3AED]', locked: false },
          { id: 'news' as const, icon: Newspaper, label: lang === 'id' ? 'Kabar' : 'News', color: 'text-[#3B82F6]', locked: false },
          { id: 'move' as const, icon: MapPin, label: lang === 'id' ? 'Pindah' : 'Move', color: 'text-[#10B981]', locked: life.age < AGE_GATES.ADULT_MIN },
          { id: 'slots' as const, icon: FolderKanban, label: lang === 'id' ? 'Slot' : 'Slots', color: 'text-[#FF6B6B]', locked: false },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setShortcutModal(item.id)}
              className="relative flex min-h-[54px] flex-col items-center justify-center gap-1 rounded-2xl border border-[#E8E4DC] bg-white px-1.5 py-2.5 text-center shadow-2xs transition hover:border-[#18181B]"
            >
              {item.locked && (
                <span className="absolute top-1.5 right-1.5 inline-flex items-center gap-0.5 rounded bg-[#FAF8F5] px-1 font-mono text-[8px] font-bold text-[#71717A]">
                  <Lock className="h-2.5 w-2.5" />
                  18
                </span>
              )}
              <Icon className={`h-4 w-4 ${item.color}`} />
              <span className="w-full truncate text-[10px] font-bold text-[#3F3F46] tabular-nums">
                {item.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* Death Banner */}
      {life.isDead && (
        <div className="rounded-3xl border-2 border-[#18181B] bg-white p-5 text-center shadow-sm">
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#E11D48] tabular-nums">
            {life.birthYear} – {life.currentYear} · {life.age} {lang === 'id' ? 'TAHUN' : 'YEARS'}
          </p>
          <h3 className="mt-1 font-display text-xl font-extrabold text-[#18181B]">
            {life.causeOfDeath?.[lang]}
          </h3>
          <button
            id="btn-open-recap"
            type="button"
            onClick={() => setShowRecap(true)}
            className="mt-4 min-h-[48px] w-full rounded-2xl bg-[#18181B] py-3.5 text-sm font-bold text-white hover:bg-[#27272A]"
          >
            {lang === 'id'
              ? `Buka Arsip & Surat Wasiat (${life.birthYear}–${life.currentYear})`
              : `Open Legacy Recap & Will (${life.birthYear}–${life.currentYear})`}
          </button>
        </div>
      )}

      {/* TAHUN INI Action Checklist */}
      {!life.isDead && life.yearlyChecklist.length > 0 && (
        <section className="rounded-2xl border border-[#FDE68A] bg-[#FFFBEB]/85 p-4">
          <p className="mb-2.5 flex items-center gap-1.5 font-mono text-[10px] font-extrabold uppercase tracking-widest text-[#B45309]">
            <Sparkles className="h-3.5 w-3.5" />
            {lang === 'id' ? 'TAHUN INI' : 'THIS YEAR'}
          </p>
          <div className="space-y-2">
            {life.yearlyChecklist.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between gap-2 rounded-xl border border-[#FDE68A]/70 bg-white px-3 py-2"
              >
                <span className="text-xs font-semibold text-[#18181B]">{item.label[lang]}</span>
                <button
                  type="button"
                  onClick={() => {
                    if (item.actionType === 'event') openNextEvent();
                    else if (item.targetTab) setActiveTab(item.targetTab);
                  }}
                  className="min-h-[36px] shrink-0 rounded-lg bg-[#18181B] px-3 py-1.5 text-[11px] font-bold text-white hover:bg-[#27272A]"
                >
                  {item.ctaLabel[lang]}
                </button>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* KORAN EKONOMI Macro Banner (Age 18+ only) */}
      {life.currentMacroShock && gates.isAdult && (
        <section className="rounded-2xl border border-[#BFDBFE] bg-[#EFF6FF]/85 p-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="font-mono text-[10px] font-extrabold uppercase tracking-wider text-[#1D4ED8] tabular-nums">
                {lang === 'id' ? 'KORAN EKONOMI' : 'MACRO DESK'} · IHSG {life.ihsgIndex.toLocaleString('id-ID')}
              </p>
              <h4 className="mt-0.5 font-display text-sm font-extrabold text-[#18181B]">
                {life.currentMacroShock.headline[lang]}
              </h4>
              <p className="mt-1 text-xs text-[#3F3F46]">{life.currentMacroShock.summary[lang]}</p>
            </div>
            <div className="shrink-0">
              {life.currentMacroShock.ihsgDeltaPct >= 0 ? (
                <TrendingUp className="h-5 w-5 text-[#059669]" />
              ) : (
                <TrendingDown className="h-5 w-5 text-[#E11D48]" />
              )}
            </div>
          </div>
          <button
            type="button"
            onClick={() => setActiveTab('assets')}
            className="mt-2.5 text-xs font-bold text-[#1D4ED8] hover:underline"
          >
            {lang === 'id' ? 'Cek portofolio →' : 'Check portfolio →'}
          </button>
        </section>
      )}

      {/* Next Year Preview Hint */}
      {life.nextYearPreview && !life.isDead && (
        <div className="rounded-2xl border border-[#DDD6FE] bg-[#F5F3FF]/80 px-4 py-3 text-xs font-semibold text-[#6D28D9]">
          <span className="mr-1.5 font-mono text-[10px] font-extrabold uppercase">
            {lang === 'id' ? 'TAHUN DEPAN:' : 'NEXT YEAR:'}
          </span>
          {life.nextYearPreview[lang]}
        </div>
      )}

      {/* BUKU HARIAN (Reverse-Chronological Life Diary) */}
      <section className="rounded-3xl border border-[#E8E4DC] bg-white p-4 sm:p-5 shadow-2xs">
        <div className="mb-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <BookOpen className="h-4 w-4 text-[#FF6B6B]" />
            <h3 className="font-display text-base font-extrabold text-[#18181B]">
              {lang === 'id' ? 'Buku Harian Hidup' : 'Life Chronicle Diary'}
            </h3>
          </div>
          <span className="font-mono text-[10px] font-bold text-[#71717A] tabular-nums">
            {life.diary.length} {lang === 'id' ? 'CATATAN' : 'ENTRIES'}
          </span>
        </div>

        <div className="space-y-3">
          {life.diary.slice(0, 18).map((entry) => (
            <div
              key={entry.id}
              className={`rounded-2xl border p-3.5 ${
                entry.category === 'warning'
                  ? 'border-[#FECDD3] bg-[#FFF1F2]/70'
                  : entry.category === 'milestone'
                  ? 'border-[#FDE68A] bg-[#FFFBEB]/70'
                  : 'border-[#F4F1EA] bg-[#FAF8F5]'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] font-extrabold uppercase text-[#71717A] tabular-nums">
                  {lang === 'id' ? `UMUR ${entry.age}` : `AGE ${entry.age}`} · {entry.year}
                </span>
                {entry.deltaSummary && (
                  <span className="rounded-md bg-white px-2 py-0.5 font-mono text-[10px] font-bold text-[#059669] tabular-nums">
                    {entry.deltaSummary}
                  </span>
                )}
              </div>
              <p className="mt-1 font-display text-sm font-bold text-[#18181B]">
                {entry.title[lang]}
              </p>
              <p className="mt-0.5 text-xs leading-relaxed text-[#52525B]">{entry.body[lang]}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
