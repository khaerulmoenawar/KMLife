import { GitCompareArrows, Swords } from 'lucide-react';
import {
  ActiveRunState,
  ChallengePayload,
  EndingDefinition,
  Language,
  STAT_KEYS,
} from '@/types/story';
import { pickText } from '@/engine/narrativeEngine';
import { STAT_META, UI } from '@/i18n/uiStrings';

interface FateComparisonCardProps {
  challenge: ChallengePayload;
  run: ActiveRunState;
  ending: EndingDefinition;
  playerName: string;
  lang: Language;
}

export function FateComparisonCard({
  challenge,
  run,
  ending,
  playerName,
  lang,
}: FateComparisonCardProps) {
  const myChoiceMap = new Map(run.history.map((h) => [h.nodeId, h]));

  const comparisons = challenge.pivotalChoices
    .map((friendChoice) => {
      const mine = myChoiceMap.get(friendChoice.nodeId);
      if (!mine) return null;
      return {
        nodeId: friendChoice.nodeId,
        nodeTitle: friendChoice.nodeTitle,
        friendLabel: friendChoice.choiceLabel,
        myLabel: mine.choiceLabel,
        matched: mine.choiceId === friendChoice.choiceId,
      };
    })
    .filter((x): x is NonNullable<typeof x> => x !== null);

  const matchCount = comparisons.filter((c) => c.matched).length;
  const alignmentPct =
    comparisons.length > 0
      ? Math.round((matchCount / comparisons.length) * 100)
      : challenge.endingId === ending.id
        ? 100
        : 40;

  const sameEnding = challenge.endingId === ending.id;

  return (
    <section className="tactile-surface rounded-3xl p-5 sm:p-7 space-y-6 border-[#FECDD3]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EFECE5] pb-4">
        <div className="flex items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#FECDD3] bg-[#FFF1F2] text-[#E11D48]">
            <Swords className="h-4.5 w-4.5" />
          </div>
          <div>
            <p className="meta-label text-[10px] font-bold text-[#E11D48]">
              {UI.fateComparison[lang]}
            </p>
            <h3 className="display-heading text-xl sm:text-2xl font-bold text-[#18181B]">
              {playerName || (lang === 'id' ? 'Kamu' : 'You')}{' '}
              <span className="text-[#A1A1AA] font-normal">vs</span>{' '}
              {challenge.challengerName}
            </h3>
          </div>
        </div>

        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#BFDBFE] bg-[#EFF6FF] px-3 py-1 font-mono text-xs font-bold text-[#1D4ED8]">
          <GitCompareArrows className="h-3.5 w-3.5" />
          {alignmentPct}% {lang === 'id' ? 'sejalan' : 'aligned'}
        </span>
      </div>

      {/* Side-by-side Ending & Archetype */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="rounded-2xl border border-[#FECDD3] bg-[#FFF1F2]/70 p-4">
          <p className="meta-label text-[9px] font-bold text-[#E11D48]">
            {playerName || (lang === 'id' ? 'KAMU' : 'YOU')}
          </p>
          <p className="mt-1 display-heading text-lg font-bold text-[#18181B]">
            {pickText(ending.title, lang)}
          </p>
          <p className="text-xs font-medium text-[#52525B] mt-0.5">
            {pickText(ending.archetype, lang)}
          </p>
        </div>

        <div className="rounded-2xl border border-[#BFDBFE] bg-[#EFF6FF]/70 p-4">
          <p className="meta-label text-[9px] font-bold text-[#1D4ED8]">
            {challenge.challengerName}
          </p>
          <p className="mt-1 display-heading text-lg font-bold text-[#18181B]">
            {pickText(challenge.endingTitle, lang)}
          </p>
          <p className="text-xs font-medium text-[#52525B] mt-0.5">
            {pickText(challenge.archetype, lang)}
          </p>
        </div>
      </div>

      {sameEnding && (
        <p className="rounded-xl border border-[#A7F3D0] bg-[#ECFDF5] px-3.5 py-2 text-xs font-semibold text-[#047857]">
          ✦{' '}
          {lang === 'id'
            ? 'Kalian berdua berakhir di pelabuhan takdir yang sama.'
            : 'Both of you arrived at the exact same ending.'}
        </p>
      )}

      {/* Dual Stat Comparison Bars */}
      <div className="space-y-3">
        {STAT_KEYS.map((key) => {
          const mine = run.stats[key];
          const theirs = challenge.finalStats[key];
          const meta = STAT_META[key];
          return (
            <div key={key} className="space-y-1">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-[#3F3F46]">
                  {meta.label[lang]}
                </span>
                <span className="font-mono text-[11px] text-[#71717A]">
                  <strong className="text-[#18181B]">{mine}</strong>
                  {' / '}
                  <span>{theirs}</span>
                </span>
              </div>
              <div className="space-y-1">
                <div className="h-2 w-full rounded-full bg-[#F1ECE4] overflow-hidden">
                  <div
                    className="h-full rounded-full"
                    style={{ width: `${mine}%`, backgroundColor: meta.color }}
                  />
                </div>
                <div className="h-1.5 w-full rounded-full bg-[#F5F2EC] overflow-hidden">
                  <div
                    className="h-full rounded-full bg-[#A1A1AA]"
                    style={{ width: `${theirs}%` }}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Choice Splits */}
      {comparisons.length > 0 && (
        <div className="space-y-2 pt-1">
          <p className="meta-label text-[10px] font-bold text-[#71717A]">
            {lang === 'id' ? 'TITIK PERSIMPANGAN' : 'CROSSROADS SPLIT'}
          </p>
          <div className="space-y-2">
            {comparisons.slice(0, 4).map((cmp) => (
              <div
                key={cmp.nodeId}
                className="rounded-xl border border-[#E8E4DC] bg-[#FAF8F5] p-3 text-xs space-y-1"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-bold text-[#18181B]">
                    {pickText(cmp.nodeTitle, lang)}
                  </span>
                  <span
                    className={`rounded-full px-2 py-0.5 font-mono text-[10px] font-bold ${
                      cmp.matched
                        ? 'bg-[#ECFDF5] text-[#047857]'
                        : 'bg-[#FFFBEB] text-[#B45309]'
                    }`}
                  >
                    {cmp.matched
                      ? lang === 'id'
                        ? 'Sama'
                        : 'Matched'
                      : lang === 'id'
                        ? 'Bercabang'
                        : 'Diverged'}
                  </span>
                </div>
                <p className="text-[#27272A]">
                  • {lang === 'id' ? 'Kamu' : 'You'}:{' '}
                  {pickText(cmp.myLabel, lang)}
                </p>
                {!cmp.matched && (
                  <p className="text-[#71717A]">
                    • {challenge.challengerName}:{' '}
                    {pickText(cmp.friendLabel, lang)}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
