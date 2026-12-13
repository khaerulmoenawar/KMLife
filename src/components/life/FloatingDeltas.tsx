import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Language } from '@/types/story';
import { useLifeStore } from '@/life/useLifeStore';

interface Props {
  lang: Language;
}

/**
 * Floating Stat & Rupiah Delta Pills (#5 Flagship Polish)
 * Animates crisp spring pills whenever choices, purchases, or annual transitions mutate stats or cash.
 */
export function FloatingDeltas({ lang: _lang }: Props) {
  const deltas = useLifeStore((s) => s.floatingDeltas);
  const clearFloatingDeltas = useLifeStore((s) => s.clearFloatingDeltas);

  useEffect(() => {
    if (deltas.length === 0) return;
    const timer = window.setTimeout(clearFloatingDeltas, 2300);
    return () => window.clearTimeout(timer);
  }, [deltas, clearFloatingDeltas]);

  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed inset-x-0 top-16 z-[70] flex justify-center px-4"
    >
      <AnimatePresence>
        {deltas.length > 0 && (
          <motion.div
            key={deltas[0].id}
            initial={{ opacity: 0, y: 12, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -18, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 420, damping: 28 }}
            className="flex flex-wrap items-center justify-center gap-1.5 rounded-2xl border border-[#E8E4DC] bg-white/95 px-3 py-2 shadow-lg backdrop-blur-md"
          >
            {deltas.map((item) => {
              const cls =
                item.tone === 'positive' || item.tone === 'money_pos'
                  ? 'border-[#A7F3D0] bg-[#ECFDF5] text-[#047857]'
                  : item.tone === 'negative' || item.tone === 'money_neg'
                  ? 'border-[#FECDD3] bg-[#FFF1F2] text-[#BE123C]'
                  : 'border-[#BFDBFE] bg-[#EFF6FF] text-[#1D4ED8]';
              return (
                <span
                  key={item.id}
                  className={`inline-flex items-center rounded-xl border px-2.5 py-1 font-mono text-[11px] font-extrabold tabular-nums ${cls}`}
                >
                  {item.label}
                </span>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
