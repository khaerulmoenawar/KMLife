import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { CallbackInsert, Language, LocalizedText } from '@/types/story';
import { pickText } from '@/engine/narrativeEngine';
import { UI } from '@/i18n/uiStrings';

interface MaskedProseProps {
  nodeKey: string;
  paragraphs: LocalizedText[];
  callbacks: CallbackInsert[];
  lang: Language;
  forceReveal: boolean;
  onRevealComplete: () => void;
  onRequestFastForward: () => void;
}

export function MaskedProse({
  nodeKey,
  paragraphs,
  callbacks,
  lang,
  forceReveal,
  onRevealComplete,
  onRequestFastForward,
}: MaskedProseProps) {
  const prefersReduced = useReducedMotion();
  const totalBlocks = paragraphs.length + callbacks.length;
  const [revealedCount, setRevealedCount] = useState(
    prefersReduced || forceReveal ? totalBlocks : 1
  );

  useEffect(() => {
    if (prefersReduced || forceReveal) {
      setRevealedCount(totalBlocks);
      onRevealComplete();
      return;
    }
    setRevealedCount(1);
  }, [nodeKey, totalBlocks, prefersReduced, forceReveal, onRevealComplete]);

  useEffect(() => {
    if (prefersReduced || forceReveal) return;
    if (revealedCount >= totalBlocks) {
      onRevealComplete();
      return;
    }
    const timer = window.setTimeout(() => {
      setRevealedCount((c) => Math.min(totalBlocks, c + 1));
    }, 520);
    return () => window.clearTimeout(timer);
  }, [revealedCount, totalBlocks, prefersReduced, forceReveal, onRevealComplete]);

  const isComplete = revealedCount >= totalBlocks;

  return (
    <div
      onClick={() => {
        if (!isComplete) onRequestFastForward();
      }}
      className={`space-y-4 ${!isComplete ? 'cursor-pointer select-none' : ''}`}
    >
      {paragraphs.map((p, idx) => {
        const visible = idx < revealedCount;
        return (
          <div key={`${nodeKey}-p-${idx}`} className="overflow-hidden">
            <motion.p
              initial={prefersReduced ? false : { y: 12, opacity: 0 }}
              animate={visible ? { y: 0, opacity: 1 } : { y: 12, opacity: 0 }}
              transition={{
                duration: prefersReduced ? 0 : 0.42,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="story-prose text-[1.03rem] sm:text-[1.1rem] text-[#27272A]"
            >
              {pickText(p, lang)}
            </motion.p>
          </div>
        );
      })}

      {/* Delayed Butterfly-Effect Callback inserts */}
      {callbacks.map((cb, idx) => {
        const blockIdx = paragraphs.length + idx;
        const visible = blockIdx < revealedCount;
        return (
          <motion.aside
            key={`${nodeKey}-cb-${cb.id}`}
            initial={prefersReduced ? false : { y: 10, opacity: 0 }}
            animate={visible ? { y: 0, opacity: 1 } : { y: 10, opacity: 0 }}
            transition={{
              duration: prefersReduced ? 0 : 0.46,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="rounded-2xl border border-[#FDE68A] bg-[#FFFBEB] px-4 py-3.5"
          >
            <p className="meta-label flex items-center gap-1.5 text-[10px] font-bold text-[#B45309] mb-1">
              <Sparkles className="h-3 w-3 text-[#F59E0B]" />
              {pickText(cb.callbackLabel, lang)}
            </p>
            <p className="story-prose text-[0.97rem] sm:text-[1.02rem] italic text-[#451A03]">
              {pickText(cb.text, lang)}
            </p>
          </motion.aside>
        );
      })}

      {!isComplete && (
        <p className="font-mono text-[11px] text-[#71717A] pt-1">
          {UI.tapToReveal[lang]}
        </p>
      )}
    </div>
  );
}
