import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Dice5, Sparkles } from 'lucide-react';
import { BadgeTone, Choice, Language, StatKey, Stats, TraitId } from '@/types/story';
import { computeRiskChance, pickText } from '@/engine/narrativeEngine';
import { STAT_META, UI } from '@/i18n/uiStrings';
import { soundEngine } from '@/engine/audio';

const CHOICE_ACCENTS = [
  {
    hoverBorder: 'hover:border-[#3B82F6]/55 hover:border-b-[#3B82F6]/70 hover:bg-[#EFF6FF]/45',
    dot: 'bg-[#3B82F6]',
    arrow: 'text-[#A1A1AA] group-hover:text-[#3B82F6]',
  },
  {
    hoverBorder: 'hover:border-[#FF6B6B]/55 hover:border-b-[#FF6B6B]/70 hover:bg-[#FFF1F2]/45',
    dot: 'bg-[#FF6B6B]',
    arrow: 'text-[#A1A1AA] group-hover:text-[#FF6B6B]',
  },
  {
    hoverBorder: 'hover:border-[#10B981]/55 hover:border-b-[#10B981]/70 hover:bg-[#ECFDF5]/45',
    dot: 'bg-[#10B981]',
    arrow: 'text-[#A1A1AA] group-hover:text-[#10B981]',
  },
  {
    hoverBorder: 'hover:border-[#8B5CF6]/55 hover:border-b-[#8B5CF6]/70 hover:bg-[#F5F3FF]/45',
    dot: 'bg-[#8B5CF6]',
    arrow: 'text-[#A1A1AA] group-hover:text-[#8B5CF6]',
  },
];

const UNLOCK_TONE_CLASSES: Record<BadgeTone, string> = {
  coral: 'border-[#FECDD3] bg-[#FFF1F2] text-[#E11D48]',
  marigold: 'border-[#FDE68A] bg-[#FFFBEB] text-[#B45309]',
  mint: 'border-[#A7F3D0] bg-[#ECFDF5] text-[#047857]',
  cobalt: 'border-[#BFDBFE] bg-[#EFF6FF] text-[#1D4ED8]',
  lilac: 'border-[#DDD6FE] bg-[#F5F3FF] text-[#6D28D9]',
};

interface ChoiceCardProps {
  choice: Choice;
  index: number;
  lang: Language;
  stats: Stats;
  keepsakeIds: string[];
  traits?: TraitId[];
  disabled: boolean;
  onSelect: (choice: Choice) => void;
  onHoverHints: (hints: StatKey[]) => void;
}

export function ChoiceCard({
  choice,
  index,
  lang,
  stats,
  keepsakeIds,
  traits = [],
  disabled,
  onSelect,
  onHoverHints,
}: ChoiceCardProps) {
  const prefersReduced = useReducedMotion();
  const accent = CHOICE_ACCENTS[index % CHOICE_ACCENTS.length];
  const unlockToneClass =
    UNLOCK_TONE_CLASSES[choice.badgeTone ?? 'marigold'];

  const riskInfo = choice.riskCheck
    ? computeRiskChance(choice.riskCheck, stats, keepsakeIds, traits)
    : null;

  const handleMouseEnter = () => {
    if (!disabled) {
      soundEngine.playHover();
      onHoverHints(choice.impactHints ?? []);
    }
  };

  return (
    <motion.button
      id={`choice-card-${choice.id}`}
      type="button"
      disabled={disabled}
      initial={prefersReduced ? false : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.34,
        delay: index * 0.055,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={disabled || prefersReduced ? undefined : { y: -2 }}
      whileTap={disabled || prefersReduced ? undefined : { scale: 0.99, y: 1 }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={() => onHoverHints([])}
      onFocus={() => onHoverHints(choice.impactHints ?? [])}
      onBlur={() => onHoverHints([])}
      onClick={() => onSelect(choice)}
      className={`group relative w-full rounded-2xl border-[1.5px] border-[#E8E4DC] border-b-[3px] border-b-[#DDD7CA] bg-white p-4 sm:px-5 sm:py-4 text-left shadow-xs transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]/40 disabled:pointer-events-none disabled:opacity-50 ${accent.hoverBorder}`}
    >
      <div className="flex items-start gap-3.5">
        {/* Clean colored tactile indicator dot (no visible keycap number badges) */}
        <span
          aria-hidden="true"
          className={`mt-2 h-2.5 w-2.5 shrink-0 rounded-full ${accent.dot} opacity-80 transition-transform duration-200 group-hover:scale-125 group-hover:opacity-100`}
        />

        <div className="flex-1 min-w-0 space-y-1.5">
          {/* Origin / Trait / Quest Unlock or Risk chips */}
          {(choice.unlockBadge || riskInfo) && (
            <div className="flex flex-wrap items-center gap-2 pb-0.5">
              {choice.unlockBadge && (
                <span
                  className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold ${unlockToneClass}`}
                >
                  <Sparkles className="h-2.5 w-2.5" />
                  {pickText(choice.unlockBadge, lang)}
                </span>
              )}
              {riskInfo && choice.riskCheck && (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#DDD6FE] bg-[#F5F3FF] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#6D28D9]">
                  <Dice5 className="h-3 w-3 text-[#8B5CF6]" />
                  <span>{Math.round(riskInfo.chance * 100)}%</span>
                  <span className="font-normal text-[#7C3AED]">
                    · {UI.bolsteredBy[lang]}{' '}
                    {STAT_META[choice.riskCheck.stat].label[lang]}
                  </span>
                  {riskInfo.hasKeepsakeBonus && (
                    <span className="font-bold text-[#B45309]">
                      {UI.keepsakeBonus[lang]}
                    </span>
                  )}
                  {riskInfo.hasTraitBonus && (
                    <span className="font-bold text-[#047857]">
                      {UI.traitBonus[lang]}
                    </span>
                  )}
                </span>
              )}
            </div>
          )}

          {/* Primary choice label */}
          <p className="text-[15px] sm:text-[15.5px] font-semibold leading-snug text-[#18181B]">
            {pickText(choice.label, lang)}
          </p>

          {/* Subtle human subtext */}
          {choice.subtext && (
            <p className="text-xs sm:text-[13px] leading-relaxed text-[#52525B]">
              {pickText(choice.subtext, lang)}
            </p>
          )}
        </div>

        <ArrowRight
          aria-hidden="true"
          className={`mt-1 h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 ${accent.arrow}`}
        />
      </div>
    </motion.button>
  );
}
