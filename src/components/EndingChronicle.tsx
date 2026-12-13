import { useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Check,
  Download,
  GitBranch,
  Home,
  Lock,
  RotateCcw,
  Share2,
  Sparkles,
  X,
} from 'lucide-react';
import { useGameStore } from '@/store/useGameStore';
import { computePathsUntaken, pickText } from '@/engine/narrativeEngine';
import { renderEndingReceiptPng } from '@/engine/canvasReceipt';
import { buildChallengeShareUrl } from '@/engine/urlCodec';
import { MAIN_KEEPSAKES } from '@/data/keepsakes';
import { STAT_META, UI } from '@/i18n/uiStrings';
import { ChallengePayload, STAT_KEYS } from '@/types/story';
import { soundEngine } from '@/engine/audio';
import { StatSparklines } from './StatSparklines';
import { TreeOfFateModal } from './TreeOfFateModal';
import { FateComparisonCard } from './FateComparisonCard';
import { KeepsakeIcon } from './KeepsakeIcon';

export function EndingChronicle() {
  const lang = useGameStore((s) => s.lang);
  const activeRun = useGameStore((s) => s.activeRun);
  const getActiveScenario = useGameStore((s) => s.getActiveScenario);
  const liveEndingRarity = useGameStore((s) => s.liveEndingRarity);
  const playerName = useGameStore((s) => s.playerName);
  const setPlayerName = useGameStore((s) => s.setPlayerName);
  const incomingChallenge = useGameStore((s) => s.incomingChallenge);
  const discoveredNodes = useGameStore((s) => s.discoveredNodes);
  const unlockedEndings = useGameStore((s) => s.unlockedEndings);
  const startScenario = useGameStore((s) => s.startScenario);
  const setView = useGameStore((s) => s.setView);

  const [selectedTurnIdx, setSelectedTurnIdx] = useState(0);
  const [treeOpen, setTreeOpen] = useState(false);
  const [receiptUrl, setReceiptUrl] = useState<string | null>(null);
  const [generatingReceipt, setGeneratingReceipt] = useState(false);
  const [copiedChallenge, setCopiedChallenge] = useState(false);

  const scenario = getActiveScenario();
  const ending =
    scenario && activeRun?.completedEndingId
      ? scenario.endings[activeRun.completedEndingId]
      : undefined;

  const pathsUntaken = useMemo(() => {
    if (!scenario || !activeRun || !ending) return [];
    return computePathsUntaken(
      scenario,
      ending.id,
      activeRun.stats,
      activeRun.flags,
      activeRun.keepsakeIds
    );
  }, [scenario, activeRun, ending]);

  if (!scenario || !activeRun || !ending) return null;

  const rarityPct = liveEndingRarity ?? ending.rarityFallback;
  const keepsakeCatalog = {
    ...MAIN_KEEPSAKES,
    ...(scenario.keepsakes ?? {}),
  };

  const timelineEntries = activeRun.history.filter((h) => h.isPivotal);
  const displayTimeline =
    timelineEntries.length > 0 ? timelineEntries : activeRun.history;
  const selectedEntry =
    displayTimeline[Math.min(selectedTurnIdx, displayTimeline.length - 1)];

  const handleGenerateReceipt = async () => {
    if (generatingReceipt) return;
    setGeneratingReceipt(true);
    soundEngine.playClick();
    try {
      const dataUrl = await renderEndingReceiptPng({
        scenario,
        run: activeRun,
        ending,
        rarityPct,
        lang,
        playerName: playerName || undefined,
      });
      setReceiptUrl(dataUrl);
    } finally {
      setGeneratingReceipt(false);
    }
  };

  const handleDownloadReceipt = () => {
    if (!receiptUrl) return;
    soundEngine.playMemoryUnlock();
    const link = document.createElement('a');
    link.href = receiptUrl;
    link.download = `itslife-${ending.id}.png`;
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  const handleShareChallenge = async () => {
    soundEngine.playClick();
    const payload: ChallengePayload = {
      v: 1,
      challengerName:
        playerName.trim() || (lang === 'id' ? 'Temanmu' : 'Your Friend'),
      scenarioId: scenario.id,
      mode: scenario.mode,
      dateSeed: activeRun.dateSeed,
      endingId: ending.id,
      archetype: ending.archetype,
      endingTitle: ending.title,
      finalStats: activeRun.stats,
      pivotalChoices: displayTimeline.slice(0, 6).map((e) => ({
        nodeId: e.nodeId,
        choiceId: e.choiceId,
        nodeTitle: e.nodeTitle,
        choiceLabel: e.choiceLabel,
      })),
      keepsakeIds: activeRun.keepsakeIds,
      turns: activeRun.history.length,
    };

    const url = buildChallengeShareUrl(payload);
    try {
      await navigator.clipboard.writeText(url);
      setCopiedChallenge(true);
      window.setTimeout(() => setCopiedChallenge(false), 2600);
    } catch {
      window.prompt(
        lang === 'id'
          ? 'Salin tautan tantangan ini:'
          : 'Copy this challenge link:',
        url
      );
    }
  };

  return (
    <main className="relative z-10 mx-auto w-full max-w-3xl flex-1 px-4 pt-6 pb-20 sm:px-6 sm:pt-10 space-y-6">
      {/* Finale Title Card */}
      <motion.section
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="tactile-surface relative overflow-hidden rounded-3xl p-6 sm:p-9 space-y-6"
      >
        {/* Top colorful rainbow bar */}
        <div className="absolute inset-x-0 top-0 flex h-1.5">
          <div className="flex-1 bg-[#10B981]" />
          <div className="flex-1 bg-[#3B82F6]" />
          <div className="flex-1 bg-[#FF6B6B]" />
          <div className="flex-1 bg-[#F59E0B]" />
          <div className="flex-1 bg-[#8B5CF6]" />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EFECE5] pb-4 pt-1">
          <span className="meta-label text-[11px] font-bold text-[#B45309]">
            {ending.code} · {pickText(scenario.title, lang)}
          </span>
          <span className="rounded-full border border-[#FDE68A] bg-[#FFFBEB] px-3 py-1 font-mono text-[11px] font-bold text-[#B45309]">
            {UI.unlockedBy[lang]} {rarityPct.toFixed(1)}% {UI.ofPlayers[lang]}
          </span>
        </div>

        <div className="space-y-2.5">
          <p className="inline-flex items-center rounded-full border border-[#DDD6FE] bg-[#F5F3FF] px-3 py-0.5 font-mono text-[11px] font-bold uppercase tracking-wider text-[#6D28D9]">
            {pickText(ending.archetype, lang)}
          </p>
          <h1 className="display-heading text-[2.25rem] sm:text-[3.1rem] font-extrabold text-[#18181B]">
            {pickText(ending.title, lang)}
          </h1>
          <p className="text-sm sm:text-base text-[#52525B]">
            {pickText(ending.archetypeSubtitle, lang)}
          </p>
        </div>

        <blockquote className="rounded-2xl border-l-4 border-[#FF6B6B] bg-[#FFF8F6] px-5 py-4 display-heading italic text-lg sm:text-xl font-medium text-[#27272A]">
          “{pickText(ending.quote, lang)}”
        </blockquote>

        <div className="space-y-3.5 pt-1">
          {ending.epilogue.map((p, idx) => (
            <p
              key={idx}
              className="story-prose text-[1rem] sm:text-[1.08rem] text-[#27272A]"
            >
              {pickText(p, lang)}
            </p>
          ))}
        </div>

        {/* Final 4-stat summary row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1">
          {STAT_KEYS.map((key) => {
            const meta = STAT_META[key];
            return (
              <div
                key={key}
                className="rounded-2xl border p-3.5"
                style={{
                  backgroundColor: meta.softBg,
                  borderColor: meta.border,
                }}
              >
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span style={{ color: meta.textHex }}>{meta.label[lang]}</span>
                  <span className="font-mono font-bold text-[#18181B]">
                    {activeRun.stats[key]}
                  </span>
                </div>
                <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-white/85">
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${activeRun.stats[key]}%`,
                      backgroundColor: meta.color,
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Acquired Keepsakes */}
        {activeRun.keepsakeIds.length > 0 && (
          <div className="flex flex-wrap gap-2 pt-1">
            {activeRun.keepsakeIds.map((id) => {
              const ks = keepsakeCatalog[id];
              if (!ks) return null;
              return (
                <span
                  key={id}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#FDE68A] bg-[#FFFBEB] px-3 py-1 text-xs font-semibold text-[#B45309]"
                >
                  <KeepsakeIcon icon={ks.icon} className="h-3.5 w-3.5 text-[#F59E0B]" />
                  <span>{pickText(ks.name, lang)}</span>
                </span>
              );
            })}
          </div>
        )}

        {/* Primary Action Bar */}
        <div className="border-t border-[#EFECE5] pt-5 space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center gap-2">
            <label
              htmlFor="ending-player-name"
              className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#71717A] shrink-0"
            >
              {lang === 'id'
                ? 'Nama di Kartu & Tantangan:'
                : 'Name on Card & Challenge:'}
            </label>
            <input
              id="ending-player-name"
              type="text"
              maxLength={28}
              value={playerName}
              onChange={(e) => setPlayerName(e.target.value)}
              placeholder={
                lang === 'id' ? 'Opsional (mis. Raka)' : 'Optional (e.g. Nadia)'
              }
              className="flex-1 rounded-xl border border-[#E8E4DC] bg-[#FAF8F5] px-3 py-2 text-xs text-[#18181B] placeholder-[#A1A1AA] focus:border-[#3B82F6] focus:bg-white focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            <button
              id="btn-save-ending-card"
              type="button"
              onClick={handleGenerateReceipt}
              disabled={generatingReceipt}
              className="tactile-btn-primary inline-flex items-center justify-center gap-2 rounded-2xl px-4 py-3 text-xs font-bold disabled:opacity-60"
            >
              <Download className="h-4 w-4" />
              <span>
                {generatingReceipt
                  ? lang === 'id'
                    ? 'Merender 9:16...'
                    : 'Rendering 9:16...'
                  : UI.saveCard[lang]}
              </span>
            </button>

            <button
              id="btn-open-fate-tree"
              type="button"
              onClick={() => {
                soundEngine.playCardSlide();
                setTreeOpen(true);
              }}
              className="inline-flex items-center justify-center gap-2 rounded-2xl border-[1.5px] border-[#FDE68A] border-b-[3px] bg-[#FFFBEB] px-4 py-3 text-xs font-bold text-[#B45309] transition hover:bg-[#FEF3C7] active:translate-y-[1px]"
            >
              <GitBranch className="h-4 w-4 text-[#F59E0B]" />
              <span>{UI.fateTree[lang]}</span>
            </button>

            <button
              id="btn-challenge-friend"
              type="button"
              onClick={handleShareChallenge}
              className="inline-flex items-center justify-center gap-2 rounded-2xl border-[1.5px] border-[#BFDBFE] border-b-[3px] bg-[#EFF6FF] px-4 py-3 text-xs font-bold text-[#1D4ED8] transition hover:bg-[#DBEAFE] active:translate-y-[1px]"
            >
              {copiedChallenge ? (
                <>
                  <Check className="h-4 w-4 text-[#059669]" />
                  <span className="text-[#047857]">{UI.copiedLink[lang]}</span>
                </>
              ) : (
                <>
                  <Share2 className="h-4 w-4 text-[#3B82F6]" />
                  <span>{UI.challengeFriend[lang]}</span>
                </>
              )}
            </button>
          </div>
        </div>
      </motion.section>

      {/* Side-by-Side Friend Challenge Fate Comparison */}
      {incomingChallenge && incomingChallenge.scenarioId === scenario.id && (
        <FateComparisonCard
          challenge={incomingChallenge}
          run={activeRun}
          ending={ending}
          playerName={playerName}
          lang={lang}
        />
      )}

      {/* Interactive Pivotal Choices Timeline */}
      {displayTimeline.length > 0 && (
        <section className="tactile-surface rounded-3xl p-5 sm:p-6 space-y-4">
          <div>
            <p className="meta-label text-[10px] font-bold text-[#71717A]">
              {lang === 'id' ? 'KRONIK PERJALANAN' : 'CHRONICLE'}
            </p>
            <h3 className="mt-0.5 display-heading text-xl font-bold text-[#18181B]">
              {UI.chronicleTitle[lang]}
            </h3>
          </div>

          <div className="flex gap-2 overflow-x-auto pb-1">
            {displayTimeline.map((entry, idx) => {
              const active = idx === selectedTurnIdx;
              return (
                <button
                  key={`${entry.turn}-${entry.nodeId}`}
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    setSelectedTurnIdx(idx);
                  }}
                  className={`relative shrink-0 rounded-xl border px-3.5 py-2 text-left transition ${
                    active
                      ? 'border-[#3B82F6] text-[#1D4ED8]'
                      : 'border-[#E8E4DC] bg-[#FAF8F5] text-[#52525B] hover:border-[#D4CEC2] hover:text-[#18181B]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="chronicle-node"
                      className="absolute inset-0 -z-10 rounded-xl bg-[#EFF6FF]"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="block font-mono text-[9px] font-bold text-[#3B82F6]">
                    {entry.age !== undefined
                      ? `${lang === 'id' ? 'Umur' : 'Age'} ${entry.age}`
                      : `#${entry.turn}`}
                  </span>
                  <span className="block text-xs font-semibold max-w-[135px] truncate">
                    {pickText(entry.nodeTitle, lang)}
                  </span>
                </button>
              );
            })}
          </div>

          {selectedEntry && (
            <div className="rounded-2xl border border-[#E8E4DC] bg-[#FAF8F5] p-4 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="display-heading text-lg font-bold text-[#18181B]">
                  {pickText(selectedEntry.nodeTitle, lang)}
                </span>
                {selectedEntry.communitySharePct !== undefined && (
                  <span className="rounded-full bg-[#EFF6FF] px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#1D4ED8]">
                    {selectedEntry.communitySharePct}%{' '}
                    {lang === 'id' ? 'pemain' : 'agreed'}
                  </span>
                )}
              </div>
              <p className="text-xs font-bold text-[#2563EB]">
                → {pickText(selectedEntry.choiceLabel, lang)}
              </p>
              <p className="text-xs leading-relaxed text-[#52525B]">
                {pickText(selectedEntry.outcomeText, lang)}
              </p>
            </div>
          )}
        </section>
      )}

      {/* Stat Trajectory Sparklines */}
      <StatSparklines history={activeRun.statHistory} lang={lang} />

      {/* Paths Untaken Teaser */}
      {pathsUntaken.length > 0 && (
        <section className="tactile-surface rounded-3xl p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="meta-label text-[10px] font-bold text-[#71717A]">
                {lang === 'id' ? 'SEBERAPA DEKAT' : 'NEAR MISSES'}
              </p>
              <h3 className="mt-0.5 display-heading text-xl font-bold text-[#18181B]">
                {UI.pathsUntaken[lang]}
              </h3>
            </div>
            <Sparkles className="h-4.5 w-4.5 text-[#F59E0B]" />
          </div>

          <div className="space-y-2.5">
            {pathsUntaken.map((item) => {
              const alreadyUnlocked = (
                unlockedEndings[scenario.id] ?? []
              ).includes(item.ending.id);
              return (
                <div
                  key={item.ending.id}
                  className="rounded-2xl border border-[#E8E4DC] bg-[#FAF8F5] p-4 space-y-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      {!alreadyUnlocked && (
                        <Lock className="h-3.5 w-3.5 shrink-0 text-[#A1A1AA]" />
                      )}
                      <span className="display-heading text-base font-bold text-[#18181B] truncate">
                        {alreadyUnlocked
                          ? pickText(item.ending.title, lang)
                          : `${item.ending.code} · ${pickText(item.ending.archetype, lang)}`}
                      </span>
                    </div>
                    <span className="rounded-full bg-[#FFFBEB] border border-[#FDE68A] px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#B45309] shrink-0">
                      {item.closenessScore}% {lang === 'id' ? 'dekat' : 'close'}
                    </span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#EAE5DC]">
                    <div
                      className="h-full rounded-full bg-[#F59E0B]"
                      style={{ width: `${item.closenessScore}%` }}
                    />
                  </div>
                  <p className="text-xs text-[#52525B]">
                    {item.missingReasons
                      .map((r) => pickText(r, lang))
                      .join(' · ')}
                  </p>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Replay & Home Footer Buttons */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
        <button
          id="btn-ending-home"
          type="button"
          onClick={() => setView('home')}
          className="tactile-card inline-flex items-center gap-2 rounded-2xl px-5 py-3 text-xs font-bold text-[#3F3F46] hover:text-[#18181B]"
        >
          <Home className="h-4 w-4" />
          <span>{UI.backHome[lang]}</span>
        </button>

        <button
          id="btn-ending-replay"
          type="button"
          onClick={() =>
            startScenario(scenario, { dateSeed: activeRun.dateSeed })
          }
          className="tactile-btn-primary inline-flex items-center gap-2 rounded-2xl px-6 py-3 text-xs font-bold"
        >
          <RotateCcw className="h-4 w-4" />
          <span>{UI.playAgain[lang]}</span>
        </button>
      </div>

      {/* Tree of Fate Interactive Modal */}
      <TreeOfFateModal
        open={treeOpen}
        onClose={() => setTreeOpen(false)}
        scenario={scenario}
        runVisitedIds={activeRun.visitedNodeIds}
        runEndingId={ending.id}
        discoveredNodeIds={discoveredNodes[scenario.id] ?? []}
        unlockedEndingIds={unlockedEndings[scenario.id] ?? []}
        lang={lang}
      />

      {/* 9:16 Ending Receipt Preview & Download Modal */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {receiptUrl && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                role="dialog"
                aria-modal="true"
                aria-label="Ending Card Preview"
                className="fixed inset-0 z-[60] flex items-center justify-center bg-[#18181B]/45 p-4 backdrop-blur-sm"
                onClick={() => setReceiptUrl(null)}
              >
                <motion.div
                  initial={{ scale: 0.95, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.95, opacity: 0 }}
                  onClick={(e) => e.stopPropagation()}
                  className="tactile-surface flex max-h-[92dvh] w-full max-w-sm flex-col rounded-3xl p-4 space-y-3 shadow-2xl"
                >
                  <div className="flex items-center justify-between">
                    <span className="meta-label text-[10px] font-bold text-[#B45309]">
                      ItsLife · 1080 × 1920 · 9:16 PNG
                    </span>
                    <button
                      id="btn-close-receipt-modal"
                      type="button"
                      aria-label="Close card preview"
                      onClick={() => setReceiptUrl(null)}
                      className="flex h-7 w-7 items-center justify-center rounded-lg border border-[#E8E4DC] bg-[#FAF8F5] text-[#52525B] hover:text-[#18181B]"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="flex-1 overflow-hidden rounded-2xl border border-[#E8E4DC] bg-[#FAF8F5] flex items-center justify-center">
                    <img
                      src={receiptUrl}
                      alt={pickText(ending.title, lang)}
                      className="max-h-[66dvh] w-auto object-contain"
                    />
                  </div>

                  <button
                    id="btn-download-receipt-png"
                    type="button"
                    onClick={handleDownloadReceipt}
                    className="tactile-btn-primary inline-flex w-full items-center justify-center gap-2 rounded-2xl py-3 text-xs font-bold"
                  >
                    <Download className="h-4 w-4" />
                    <span>
                      {lang === 'id'
                        ? 'Unduh Poster PNG (Bebas Watermark)'
                        : 'Download Watermark-Free PNG'}
                    </span>
                  </button>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </main>
  );
}
