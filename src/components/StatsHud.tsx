import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Activity, Coins, Eye, Heart } from 'lucide-react';
import { Language, STAT_KEYS, StatDeltas, StatKey, Stats } from '@/types/story';
import { STAT_META } from '@/i18n/uiStrings';

const STAT_ICONS: Record<StatKey, typeof Activity> = {
  vitality: Activity,
  clarity: Eye,
  bond: Heart,
  fortune: Coins,
};

function AnimatedNumber({ value }: { value: number }) {
  const prefersReduced = useReducedMotion();
  const [displayed, setDisplayed] = useState(value);
  const prevRef = useRef(value);

  useEffect(() => {
    if (prefersReduced || prevRef.current === value) {
      setDisplayed(value);
      prevRef.current = value;
      return;
    }

    const start = prevRef.current;
    const diff = value - start;
    const duration = 420;
    const startTime = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const t = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplayed(Math.round(start + diff * eased));
      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        prevRef.current = value;
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [value, prefersReduced]);

  return <span className="tabular-nums">{displayed}</span>;
}

interface StatsHudProps {
  stats: Stats;
  lang: Language;
  hoveredHints: StatKey[];
  lastDeltas: StatDeltas | null;
  deltaSeq: number;
  onInspectStats: () => void;
}

export function StatsHud({
  stats,
  lang,
  hoveredHints,
  lastDeltas,
  deltaSeq,
  onInspectStats,
}: StatsHudProps) {
  const prefersReduced = useReducedMotion();
  const [showDeltas, setShowDeltas] = useState(false);

  useEffect(() => {
    if (!lastDeltas || deltaSeq === 0) return;
    setShowDeltas(true);
    const timer = window.setTimeout(() => setShowDeltas(false), 2100);
    return () => window.clearTimeout(timer);
  }, [lastDeltas, deltaSeq]);

  return (
    <button
      id="hud-stats-strip"
      type="button"
      onClick={onInspectStats}
      aria-label={lang === 'id' ? 'Lihat rincian status' : 'Inspect life metrics'}
      className="tactile-surface group w-full rounded-2xl px-4 py-3.5 sm:px-5 sm:py-3.5 text-left transition hover:border-[#D6CFC2] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]/35"
    >
      <div className="grid grid-cols-2 gap-x-4 gap-y-3 sm:grid-cols-4 sm:gap-5">
        {STAT_KEYS.map((key) => {
          const Icon = STAT_ICONS[key];
          const meta = STAT_META[key];
          const val = stats[key];
          const isLow = val <= 25;
          const isHinted = hoveredHints.includes(key);
          const delta = showDeltas && lastDeltas ? lastDeltas[key] : undefined;

          return (
            <div key={key} className="relative flex flex-col gap-1.5">
              <div className="flex items-center justify-between gap-1.5">
                <div className="flex items-center gap-1.5 min-w-0">
                  <motion.span
                    animate={
                      isHinted && !prefersReduced
                        ? { scale: [1, 1.24, 1] }
                        : { scale: 1 }
                    }
                    transition={
                      isHinted
                        ? { duration: 0.95, repeat: Infinity, ease: 'easeInOut' }
                        : { duration: 0.2 }
                    }
                    className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg"
                    style={{
                      backgroundColor: isLow ? '#FFF1F2' : meta.softBg,
                      color: isLow ? '#E11D48' : meta.color,
                    }}
                  >
                    <Icon className="h-3.5 w-3.5" />
                  </motion.span>
                  <span className="truncate text-xs font-semibold text-[#3F3F46] group-hover:text-[#18181B] transition-colors">
                    {meta.label[lang]}
                  </span>
                </div>
                <span
                  className={`font-mono text-xs font-bold ${
                    isLow ? 'text-[#E11D48]' : 'text-[#18181B]'
                  }`}
                >
                  <AnimatedNumber value={val} />
                </span>
              </div>

              {/* Clean warm progress track */}
              <div className="relative h-2 w-full overflow-hidden rounded-full bg-[#F1ECE4]">
                <motion.div
                  className="h-full rounded-full"
                  style={{ backgroundColor: isLow ? '#FF6B6B' : meta.color }}
                  initial={false}
                  animate={{ width: `${val}%` }}
                  transition={{ type: 'spring', stiffness: 190, damping: 24 }}
                />
                {isHinted && (
                  <motion.div
                    className="absolute inset-0 rounded-full"
                    style={{ backgroundColor: meta.color }}
                    animate={
                      prefersReduced
                        ? { opacity: 0.2 }
                        : { opacity: [0.08, 0.35, 0.08] }
                    }
                    transition={{ duration: 0.95, repeat: Infinity }}
                  />
                )}
              </div>

              {/* Floating spring delta pill */}
              <AnimatePresence>
                {delta !== undefined && delta !== 0 && (
                  <motion.span
                    key={`${deltaSeq}-${key}`}
                    initial={{ opacity: 0, y: 6, scale: 0.85 }}
                    animate={{ opacity: 1, y: -19, scale: 1 }}
                    exit={{ opacity: 0, y: -28, scale: 0.9 }}
                    transition={{ type: 'spring', stiffness: 320, damping: 22 }}
                    className={`pointer-events-none absolute right-0 top-0 rounded-full px-2 py-0.5 font-mono text-[10px] font-bold shadow-sm border ${
                      delta > 0
                        ? 'bg-[#ECFDF5] text-[#047857] border-[#A7F3D0]'
                        : 'bg-[#FFF1F2] text-[#E11D48] border-[#FECDD3]'
                    }`}
                  >
                    {delta > 0 ? `+${delta}` : delta}
                  </motion.span>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </button>
  );
}
