import { createPortal } from 'react-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Award, Scale, Sparkles, Trophy, X } from 'lucide-react';
import { Language } from '@/types/story';
import { SharedLifeSummary } from '@/life/types';
import { useLifeStore } from '@/life/useLifeStore';
import { buildSharedLifeSummary } from '@/life/socialAndDaily';
import { formatIdr } from '@/life/format';
import { getCityById } from '@/life/data/worldData';

interface Props {
  friendLife: SharedLifeSummary;
  lang: Language;
  onClose: () => void;
  onStartNewLife: () => void;
}

const PILLAR_NAMES: { id: string; en: string; color: string }[] = [
  { id: 'Finansial', en: 'Finance', color: '#F59E0B' },
  { id: 'Mental', en: 'Mind', color: '#10B981' },
  { id: 'Integritas', en: 'Integrity', color: '#3B82F6' },
  { id: 'Relasi', en: 'Bonds', color: '#FF6B6B' },
];

export function CompareLifeModal({ friendLife, lang, onClose, onStartNewLife }: Props) {
  const currentLife = useLifeStore((s) => s.life);
  const mySummary: SharedLifeSummary | null = currentLife
    ? buildSharedLifeSummary(currentLife, lang)
    : null;

  if (typeof document === 'undefined') return null;

  const friendCity = getCityById(friendLife.cityId);
  const myCity = mySummary ? getCityById(mySummary.cityId) : null;

  // Build normalized dual wealth curve points
  const allCurveVals = [...friendLife.curve, ...(mySummary?.curve ?? [0])];
  const maxCurve = Math.max(50, ...allCurveVals);
  const minCurve = Math.min(0, ...allCurveVals);
  const span = Math.max(1, maxCurve - minCurve);

  const toPath = (curve: number[]) =>
    curve
      .map((v, i) => {
        const x = curve.length <= 1 ? 180 : 14 + (i / (curve.length - 1)) * 332;
        const y = 96 - ((v - minCurve) / span) * 78;
        return `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
      })
      .join(' ');

  return createPortal(
    <div
      className="fixed inset-0 z-[75] flex items-center justify-center bg-[#18181B]/50 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xl max-h-[90dvh] overflow-y-auto overscroll-contain rounded-3xl border-[1.5px] border-[#E8E4DC] bg-white p-5 sm:p-6 shadow-2xl space-y-5"
      >
        <div className="flex items-center justify-between border-b border-[#F4F1EA] pb-3">
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF1F2] text-[#FF6B6B]">
              <Scale className="h-4.5 w-4.5" />
            </div>
            <div>
              <p className="font-mono text-[10px] font-extrabold uppercase tracking-wider text-[#FF6B6B]">
                {lang === 'id' ? 'PERBANDINGAN TAKDIR · ITSLIFE' : 'COMPARE LIVES · ITSLIFE'}
              </p>
              <h2 className="font-display text-lg font-extrabold text-[#18181B]">
                {mySummary
                  ? `${mySummary.name.split(' ')[0]} vs ${friendLife.name.split(' ')[0]}`
                  : friendLife.name}
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl text-[#71717A] hover:bg-[#FAF8F5] hover:text-[#18181B]"
          >
            <X className="h-4.5 w-4.5" />
          </button>
        </div>

        {/* Side-by-Side Identity Cards */}
        <div className={`grid gap-3 ${mySummary ? 'grid-cols-2' : 'grid-cols-1'}`}>
          <div className="rounded-2xl border-[1.5px] border-[#FECDD3] bg-[#FFF1F2]/55 p-3.5 space-y-1.5">
            <span className="inline-block rounded-full bg-[#FF6B6B] px-2 py-0.5 font-mono text-[9px] font-extrabold uppercase text-white">
              {lang === 'id' ? 'HIDUP TEMAN' : 'SHARED LIFE'}
            </span>
            <p className="truncate font-display text-base font-extrabold text-[#18181B]">
              {friendLife.name}
            </p>
            <p className="font-mono text-[10px] font-bold text-[#BE123C]">
              {friendLife.archetype}
            </p>
            <p className="text-[11px] text-[#52525B]">
              {friendCity.name} · {friendLife.birthYear}–{friendLife.deathYear} ({friendLife.deathAge} th · GEN {friendLife.generation})
            </p>
            <p className="truncate text-[11px] font-semibold text-[#18181B]">{friendLife.career}</p>
            <div className="pt-1.5 flex items-center justify-between border-t border-[#FECDD3]/60 text-xs">
              <span className="font-mono font-extrabold text-[#047857] tabular-nums">
                {formatIdr(friendLife.netWorth)}
              </span>
              <span className="inline-flex items-center gap-1 font-mono text-[10px] font-bold text-[#B45309] tabular-nums">
                <Award className="h-3 w-3" />
                {friendLife.stamps}
              </span>
            </div>
          </div>

          {mySummary && (
            <div className="rounded-2xl border-[1.5px] border-[#BFDBFE] bg-[#EFF6FF]/60 p-3.5 space-y-1.5">
              <span className="inline-block rounded-full bg-[#3B82F6] px-2 py-0.5 font-mono text-[9px] font-extrabold uppercase text-white">
                {lang === 'id' ? 'HIDUPMU SAAT INI' : 'YOUR LIFE'}
              </span>
              <p className="truncate font-display text-base font-extrabold text-[#18181B]">
                {mySummary.name}
              </p>
              <p className="font-mono text-[10px] font-bold text-[#1D4ED8]">
                {mySummary.archetype}
              </p>
              <p className="text-[11px] text-[#52525B]">
                {myCity?.name} · {mySummary.birthYear}–{mySummary.deathYear} ({mySummary.deathAge} th · GEN {mySummary.generation})
              </p>
              <p className="truncate text-[11px] font-semibold text-[#18181B]">{mySummary.career}</p>
              <div className="pt-1.5 flex items-center justify-between border-t border-[#BFDBFE]/60 text-xs">
                <span className="font-mono font-extrabold text-[#047857] tabular-nums">
                  {formatIdr(mySummary.netWorth)}
                </span>
                <span className="inline-flex items-center gap-1 font-mono text-[10px] font-bold text-[#B45309] tabular-nums">
                  <Award className="h-3 w-3" />
                  {mySummary.stamps}
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Wealth Curve Overlay */}
        <div className="rounded-2xl border border-[#E8E4DC] bg-[#FAF8F5] p-3.5 space-y-2">
          <div className="flex items-center justify-between">
            <p className="font-mono text-[10px] font-extrabold uppercase text-[#52525B]">
              {lang === 'id' ? 'KURVA KEKAYAAN BERSIH (JUTA RP)' : 'NET-WORTH CURVE (MILLION RP)'}
            </p>
            <div className="flex items-center gap-3 font-mono text-[10px] font-bold">
              <span className="flex items-center gap-1 text-[#E11D48]">
                <span className="h-2 w-2 rounded-full bg-[#FF6B6B]" />
                {friendLife.name.split(' ')[0]}
              </span>
              {mySummary && (
                <span className="flex items-center gap-1 text-[#1D4ED8]">
                  <span className="h-2 w-2 rounded-full bg-[#3B82F6]" />
                  {lang === 'id' ? 'Kamu' : 'You'}
                </span>
              )}
            </div>
          </div>
          <svg viewBox="0 0 360 110" className="h-28 w-full rounded-xl bg-white p-1">
            <line x1="14" y1="96" x2="346" y2="96" stroke="#F4F1EA" strokeWidth="1.5" />
            <path
              d={toPath(friendLife.curve)}
              fill="none"
              stroke="#FF6B6B"
              strokeWidth="3.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {mySummary && (
              <path
                d={toPath(mySummary.curve)}
                fill="none"
                stroke="#3B82F6"
                strokeWidth="3.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            )}
          </svg>
        </div>

        {/* 4 Pillar Duel */}
        <div className="space-y-2.5">
          <p className="flex items-center gap-1.5 font-mono text-[10px] font-extrabold uppercase text-[#71717A]">
            <Sparkles className="h-3.5 w-3.5 text-[#F59E0B]" />
            {lang === 'id' ? '4 PILAR CERMIN DIRI' : '4 LIFE MIRROR PILLARS'}
          </p>
          {PILLAR_NAMES.map((p, idx) => {
            const fv = friendLife.pillars[idx] ?? 50;
            const mv = mySummary?.pillars[idx];
            return (
              <div key={p.en} className="space-y-1">
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="text-[#18181B]">{p[lang]}</span>
                  <span className="font-mono text-[11px] tabular-nums">
                    <span className="text-[#E11D48]">{fv}</span>
                    {mv !== undefined && (
                      <>
                        <span className="mx-1.5 text-[#A1A1AA]">vs</span>
                        <span className="text-[#1D4ED8]">{mv}</span>
                      </>
                    )}
                  </span>
                </div>
                <div className="space-y-1">
                  <div className="h-2 w-full overflow-hidden rounded-full bg-[#F4F1EA]">
                    <div className="h-full rounded-full bg-[#FF6B6B]" style={{ width: `${fv}%` }} />
                  </div>
                  {mv !== undefined && (
                    <div className="h-2 w-full overflow-hidden rounded-full bg-[#F4F1EA]">
                      <div className="h-full rounded-full bg-[#3B82F6]" style={{ width: `${mv}%` }} />
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex flex-wrap gap-2 pt-1">
          <button
            type="button"
            onClick={() => {
              onClose();
              onStartNewLife();
            }}
            className="flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-2xl bg-[#FF6B6B] px-5 py-3 text-xs font-extrabold text-white shadow-xs transition hover:bg-[#E11D48]"
          >
            <Trophy className="h-4 w-4" />
            <span>
              {lang === 'id' ? 'Mulai Hidup & Tandingi Rekor Ini' : 'Start a Life & Beat This Record'}
            </span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={onClose}
            className="min-h-[48px] rounded-2xl border border-[#E8E4DC] bg-[#FAF8F5] px-4 py-3 text-xs font-bold text-[#52525B] hover:text-[#18181B]"
          >
            {lang === 'id' ? 'Tutup' : 'Close'}
          </button>
        </div>
      </motion.div>
    </div>,
    document.body
  );
}
