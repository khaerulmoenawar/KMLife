import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { HeartPulse } from 'lucide-react';
import { Language } from '@/types/story';
import { UI } from '@/i18n/uiStrings';
import { soundEngine } from '@/engine/audio';

interface TimedBarProps {
  seconds: number;
  active: boolean;
  lang: Language;
  onExpire: () => void;
  onUrgencyChange: (urgent: boolean) => void;
}

export function TimedBar({
  seconds,
  active,
  lang,
  onExpire,
  onUrgencyChange,
}: TimedBarProps) {
  const prefersReduced = useReducedMotion();
  const [remainingMs, setRemainingMs] = useState(seconds * 1000);
  const expiredRef = useRef(false);
  const lastBeatRef = useRef(0);

  useEffect(() => {
    setRemainingMs(seconds * 1000);
    expiredRef.current = false;
    lastBeatRef.current = 0;
  }, [seconds]);

  useEffect(() => {
    if (!active) {
      onUrgencyChange(false);
      return;
    }

    const startedAt = performance.now();
    const totalMs = seconds * 1000;
    const interval = window.setInterval(() => {
      const elapsed = performance.now() - startedAt;
      const left = Math.max(0, totalMs - elapsed);
      setRemainingMs(left);

      const urgent = left <= 7500 && left > 0;
      onUrgencyChange(urgent);

      const beatGap = left <= 4500 ? 680 : left <= 9000 ? 1050 : 1650;
      const now = performance.now();
      if (left > 0 && now - lastBeatRef.current >= beatGap) {
        lastBeatRef.current = now;
        const intensity = Math.min(1, 0.35 + (1 - left / totalMs) * 0.65);
        soundEngine.playHeartbeat(intensity);
      }

      if (left <= 0 && !expiredRef.current) {
        expiredRef.current = true;
        window.clearInterval(interval);
        onUrgencyChange(false);
        onExpire();
      }
    }, 80);

    return () => {
      window.clearInterval(interval);
      onUrgencyChange(false);
    };
  }, [active, seconds, onExpire, onUrgencyChange]);

  const pct = Math.max(0, Math.min(100, (remainingMs / (seconds * 1000)) * 100));
  const secsDisplay = Math.ceil(remainingMs / 1000);
  const isCritical = secsDisplay <= 6;

  return (
    <div
      role="timer"
      aria-live="off"
      className={`rounded-2xl border-[1.5px] px-4 py-3 transition-colors ${
        isCritical
          ? 'border-[#FECDD3] bg-[#FFF1F2]'
          : 'border-[#FDE68A] bg-[#FFFBEB]'
      }`}
    >
      <div className="flex items-center justify-between gap-2 mb-2">
        <div className="flex items-center gap-2">
          <motion.span
            animate={
              active && !prefersReduced
                ? { scale: [1, 1.25, 1] }
                : { scale: 1 }
            }
            transition={{
              duration: isCritical ? 0.6 : 1.15,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className={isCritical ? 'text-[#E11D48]' : 'text-[#D97706]'}
          >
            <HeartPulse className="h-4 w-4" />
          </motion.span>
          <span
            className={`meta-label text-[10px] font-bold ${
              isCritical ? 'text-[#BE123C]' : 'text-[#B45309]'
            }`}
          >
            {UI.timedWarning[lang]}
          </span>
        </div>
        <span
          className={`font-mono text-xs font-bold tabular-nums ${
            isCritical ? 'text-[#E11D48]' : 'text-[#B45309]'
          }`}
        >
          {secsDisplay} {UI.secondsLeft[lang]}
        </span>
      </div>

      <div className="h-2 w-full overflow-hidden rounded-full bg-white/85">
        <div
          className="h-full rounded-full transition-[width] duration-100 ease-linear"
          style={{
            width: `${pct}%`,
            backgroundColor: isCritical ? '#FF6B6B' : '#F59E0B',
          }}
        />
      </div>
    </div>
  );
}
