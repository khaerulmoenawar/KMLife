import React from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { Language, LocalizedText, NpcExpression } from '@/types/story';
import { NPC_CAST } from '@/data/npcs';
import { pickText } from '@/engine/narrativeEngine';
import { AvatarSvg } from './AvatarSvg';

interface NpcPortraitCardProps {
  npcId: string;
  expression: NpcExpression;
  affinity: number;
  affinityDelta?: number;
  caption?: LocalizedText;
  lang: Language;
}

const EXPRESSION_BADGE: Record<
  NpcExpression,
  { id: string; en: string; cls: string }
> = {
  neutral: {
    id: 'Tenang',
    en: 'Composed',
    cls: 'bg-[#FAF8F5] text-[#52525B] border-[#E8E4DC]',
  },
  happy: {
    id: 'Hangat',
    en: 'Warm',
    cls: 'bg-[#ECFDF5] text-[#047857] border-[#A7F3D0]',
  },
  worried: {
    id: 'Cemas',
    en: 'Concerned',
    cls: 'bg-[#FFFBEB] text-[#B45309] border-[#FDE68A]',
  },
  angry: {
    id: 'Tegas',
    en: 'Sharp',
    cls: 'bg-[#FFF1F2] text-[#BE123C] border-[#FECDD3]',
  },
  shocked: {
    id: 'Terkejut',
    en: 'Startled',
    cls: 'bg-[#F5F3FF] text-[#6D28D9] border-[#DDD6FE]',
  },
  sad: {
    id: 'Haru',
    en: 'Reflective',
    cls: 'bg-[#EFF6FF] text-[#1D4ED8] border-[#BFDBFE]',
  },
  smirk: {
    id: 'Tersenyum Tipis',
    en: 'Knowing',
    cls: 'bg-[#FFFBEB] text-[#B45309] border-[#FDE68A]',
  },
};

export const NpcPortraitCard: React.FC<NpcPortraitCardProps> = ({
  npcId,
  expression,
  affinity,
  affinityDelta,
  caption,
  lang,
}) => {
  const npc = NPC_CAST[npcId];
  if (!npc) return null;

  const badge = EXPRESSION_BADGE[expression] ?? EXPRESSION_BADGE.neutral;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ type: 'spring', stiffness: 320, damping: 26 }}
      className="mb-5 rounded-2xl bg-[#FAF8F5] border border-[#E8E4DC] p-3.5 sm:p-4 flex items-center gap-3.5 sm:gap-4"
    >
      {/* Portrait with subtle breathing motion */}
      <motion.div
        animate={{ y: [0, -2, 0] }}
        transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
        className="relative shrink-0"
      >
        <AvatarSvg
          config={npc.avatar}
          expressionOverride={expression}
          size={64}
          className="rounded-2xl shadow-sm"
          label={npc.name}
        />
      </motion.div>

      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center justify-between gap-1.5">
          <div className="min-w-0">
            <h3 className="font-display text-base font-bold text-[#18181B] leading-tight truncate">
              {npc.name}
            </h3>
            <p className="text-[11px] font-medium text-[#71717A] truncate">
              {pickText(npc.role, lang)}
            </p>
          </div>

          <div className="flex items-center gap-1.5">
            <span
              className={`px-2 py-0.5 rounded-full text-[10px] font-semibold border ${badge.cls}`}
            >
              {lang === 'id' ? badge.id : badge.en}
            </span>
            {affinityDelta !== undefined && affinityDelta !== 0 && (
              <motion.span
                initial={{ opacity: 0, y: 6, scale: 0.85 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                className={`px-2 py-0.5 rounded-full font-mono text-[10px] font-bold border ${
                  affinityDelta > 0
                    ? 'bg-[#FFF1F2] text-[#E11D48] border-[#FECDD3]'
                    : 'bg-[#F4F4F5] text-[#52525B] border-[#D4D4D8]'
                }`}
              >
                {affinityDelta > 0 ? `+${affinityDelta}` : affinityDelta} ♥
              </motion.span>
            )}
          </div>
        </div>

        {/* Live Affinity / Bond bar */}
        <div className="mt-2.5 flex items-center gap-2">
          <Heart className="w-3 h-3 shrink-0" style={{ color: npc.accentColor }} />
          <div className="flex-1 h-1.5 rounded-full bg-[#E8E4DC] overflow-hidden">
            <motion.div
              className="h-full rounded-full"
              style={{ backgroundColor: npc.accentColor }}
              animate={{ width: `${Math.max(0, Math.min(100, affinity))}%` }}
              transition={{ type: 'spring', stiffness: 260, damping: 24 }}
            />
          </div>
          <span className="font-mono text-[10px] font-semibold text-[#52525B] tabular-nums">
            {lang === 'id' ? 'Ikatan' : 'Bond'} {affinity}
          </span>
        </div>

        {caption && (
          <p className="mt-2 text-xs italic text-[#52525B] leading-snug">
            “{pickText(caption, lang).replace(/^[“"]+|[”"]+$/g, '')}”
          </p>
        )}
      </div>
    </motion.div>
  );
};
