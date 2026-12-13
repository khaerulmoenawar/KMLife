import React from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Clock,
  MapPin,
  Sparkles,
  X,
} from 'lucide-react';
import { useGameStore } from '@/store/useGameStore';
import { NPC_CAST } from '@/data/npcs';
import { MAIN_KEEPSAKES } from '@/data/keepsakes';
import { pickText } from '@/engine/narrativeEngine';
import { AvatarSvg } from './AvatarSvg';
import { QuestCategory, STAT_KEYS } from '@/types/story';
import { UI } from '@/i18n/uiStrings';

const CATEGORY_BADGE: Record<
  QuestCategory,
  { id: string; en: string; cls: string }
> = {
  career: {
    id: 'Misi Karier',
    en: 'Career Quest',
    cls: 'bg-[#EFF6FF] text-[#1D4ED8] border-[#BFDBFE]',
  },
  social: {
    id: 'Misi Sosial',
    en: 'Social Quest',
    cls: 'bg-[#FFF1F2] text-[#E11D48] border-[#FECDD3]',
  },
  family: {
    id: 'Misi Keluarga',
    en: 'Family Quest',
    cls: 'bg-[#FFFBEB] text-[#B45309] border-[#FDE68A]',
  },
  mystery: {
    id: 'Misi Misteri',
    en: 'Mystery Quest',
    cls: 'bg-[#F5F3FF] text-[#6D28D9] border-[#DDD6FE]',
  },
};

export const QuestModal: React.FC = () => {
  const {
    lang,
    activeRun,
    activeQuestModalId,
    questStepFeedback,
    getActiveScenario,
    closeQuestModal,
    clearQuestFeedback,
    resolveQuestStepChoice,
  } = useGameStore();

  const scenario = getActiveScenario();
  if (typeof document === 'undefined' || !activeRun || !activeQuestModalId || !scenario?.sideMissions) {
    return null;
  }

  const mission = scenario.sideMissions.find((m) => m.id === activeQuestModalId);
  const qState = activeRun.quests?.[activeQuestModalId];
  if (!mission || !qState) return null;

  const giver = NPC_CAST[mission.giverNpcId];
  const cat = CATEGORY_BADGE[mission.category];
  const currentStep = mission.steps[qState.currentStepIndex];
  const turnsLeft = Math.max(0, qState.deadlineTurn - activeRun.turn);
  const rewardKeepsake = questStepFeedback?.rewardKeepsakeId
    ? MAIN_KEEPSAKES[questStepFeedback.rewardKeepsakeId]
    : undefined;

  const currentExpr = questStepFeedback
    ? questStepFeedback.expression
    : currentStep?.speakerExpression ?? 'neutral';

  const content = (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[60] flex items-center justify-center bg-[#18181B]/35 backdrop-blur-sm p-3 sm:p-5 overflow-y-auto overscroll-contain"
        onClick={closeQuestModal}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 14 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 14 }}
          transition={{ type: 'spring', stiffness: 360, damping: 28 }}
          onClick={(e) => e.stopPropagation()}
          className="w-full max-w-xl rounded-3xl bg-[#FFFFFF] border border-[#E8E4DC] shadow-2xl overflow-hidden my-auto"
        >
          {/* Header */}
          <div className="px-5 py-4 bg-[#FAF8F5] border-b border-[#E8E4DC] flex items-start justify-between gap-3">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2 mb-1.5">
                <span
                  className={`px-2.5 py-0.5 rounded-full text-[10px] font-semibold border ${cat.cls}`}
                >
                  {lang === 'id' ? cat.id : cat.en}
                </span>
                <span className="font-mono text-[10px] font-semibold text-[#52525B] px-2 py-0.5 rounded-full bg-white border border-[#E8E4DC]">
                  {lang === 'id' ? 'Langkah' : 'Step'}{' '}
                  {Math.min(qState.currentStepIndex + (questStepFeedback ? 0 : 1), mission.steps.length)} /{' '}
                  {mission.steps.length}
                </span>
                {qState.status === 'active' && (
                  <span className="inline-flex items-center gap-1 font-mono text-[10px] font-semibold text-[#B45309]">
                    <Clock className="w-3 h-3" />
                    {lang === 'id' ? `Sisa ${turnsLeft} giliran` : `${turnsLeft} turns left`}
                  </span>
                )}
              </div>
              <h2 className="font-display text-xl font-bold text-[#18181B]">
                {pickText(mission.title, lang)}
              </h2>
            </div>

            <button
              type="button"
              onClick={closeQuestModal}
              aria-label="Close quest"
              className="h-8 w-8 rounded-xl bg-white border border-[#E8E4DC] text-[#52525B] hover:text-[#18181B] flex items-center justify-center shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-5 sm:p-6 space-y-5">
            {/* Giver NPC Card */}
            {giver && (
              <div className="rounded-2xl bg-[#FAF8F5] border border-[#E8E4DC] p-3.5 flex items-center gap-3.5">
                <AvatarSvg
                  config={giver.avatar}
                  expressionOverride={currentExpr}
                  size={56}
                  className="rounded-2xl shadow-sm"
                  label={giver.name}
                />
                <div className="min-w-0 flex-1">
                  <p className="font-display text-sm font-bold text-[#18181B]">
                    {giver.name}
                  </p>
                  <p className="text-[11px] text-[#71717A]">
                    {pickText(giver.role, lang)}
                  </p>
                  {currentStep && !questStepFeedback && (
                    <p className="mt-1 inline-flex items-center gap-1 text-[11px] font-medium text-[#52525B]">
                      <MapPin className="w-3 h-3 text-[#FF6B6B]" />
                      {pickText(currentStep.location, lang)}
                    </p>
                  )}
                </div>
              </div>
            )}

            {/* FEEDBACK VIEW AFTER RESOLVING A STEP */}
            {questStepFeedback ? (
              <div className="space-y-4">
                <div className="rounded-2xl bg-[#FAF8F5] border border-[#E8E4DC] p-4">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#047857] mb-1.5 flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    {questStepFeedback.completedMission
                      ? lang === 'id'
                        ? 'Misi Sampingan Tuntas!'
                        : 'Side Mission Completed!'
                      : pickText(questStepFeedback.stepTitle, lang)}
                  </p>
                  <p className="text-sm text-[#18181B] leading-relaxed">
                    {pickText(questStepFeedback.outcomeText, lang)}
                  </p>

                  {/* Stat & Affinity Deltas */}
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {STAT_KEYS.map((k) => {
                      const d = questStepFeedback.actualDeltas[k];
                      if (!d) return null;
                      return (
                        <span
                          key={k}
                          className={`px-2 py-0.5 rounded-lg font-mono text-[11px] font-bold border ${
                            d > 0
                              ? 'bg-[#ECFDF5] text-[#047857] border-[#A7F3D0]'
                              : 'bg-[#FFF1F2] text-[#BE123C] border-[#FECDD3]'
                          }`}
                        >
                          {pickText(UI.stats[k], lang)} {d > 0 ? `+${d}` : d}
                        </span>
                      );
                    })}
                    {Object.entries(questStepFeedback.npcAffinityDeltas).map(
                      ([npcId, delta]) => {
                        const npcName = NPC_CAST[npcId]?.name.split(' ')[0] ?? npcId;
                        return (
                          <span
                            key={npcId}
                            className="px-2 py-0.5 rounded-lg font-mono text-[11px] font-bold bg-[#FFF1F2] text-[#E11D48] border border-[#FECDD3]"
                          >
                            {npcName} {delta > 0 ? `+${delta}` : delta} ♥
                          </span>
                        );
                      }
                    )}
                  </div>
                </div>

                {/* Reward Keepsake Unlock Card */}
                {rewardKeepsake && (
                  <div className="rounded-2xl bg-gradient-to-r from-[#FFFBEB] to-[#FFF1F2] border border-[#FDE68A] p-4 flex items-start gap-3">
                    <div className="h-9 w-9 rounded-xl bg-white border border-[#FDE68A] flex items-center justify-center shrink-0">
                      <Award className="w-5 h-5 text-[#F59E0B]" />
                    </div>
                    <div>
                      <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#B45309]">
                        {lang === 'id' ? 'Kenangan Misi Diperoleh' : 'Quest Keepsake Unlocked'}
                      </p>
                      <p className="font-display text-base font-bold text-[#18181B]">
                        {pickText(rewardKeepsake.name, lang)}
                      </p>
                      <p className="text-xs text-[#52525B] mt-0.5">
                        {pickText(mission.mainStoryPayoffHint, lang)}
                      </p>
                    </div>
                  </div>
                )}

                <div className="flex items-center justify-end gap-2.5 pt-1">
                  {!questStepFeedback.completedMission ? (
                    <>
                      <button
                        type="button"
                        onClick={closeQuestModal}
                        className="px-4 py-2.5 rounded-xl bg-white border border-[#E8E4DC] text-xs font-semibold text-[#52525B] hover:text-[#18181B]"
                      >
                        {lang === 'id' ? 'Kembali ke Cerita' : 'Return to Story'}
                      </button>
                      <button
                        type="button"
                        onClick={clearQuestFeedback}
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#18181B] text-white text-xs font-semibold hover:bg-[#27272A]"
                      >
                        <span>
                          {lang === 'id' ? 'Lanjut Langkah Berikutnya' : 'Continue Next Step'}
                        </span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </>
                  ) : (
                    <button
                      type="button"
                      onClick={closeQuestModal}
                      className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#18181B] text-white text-xs font-semibold hover:bg-[#27272A]"
                    >
                      <span>{lang === 'id' ? 'Selesai & Kembali' : 'Done & Return'}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            ) : currentStep && qState.status === 'active' ? (
              /* ACTIVE STEP PROMPT & CHOICES */
              <div className="space-y-4">
                <div>
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#71717A] mb-1">
                    {pickText(currentStep.title, lang)}
                  </p>
                  <p className="font-display text-lg text-[#18181B] leading-relaxed">
                    {pickText(currentStep.prompt, lang)}
                  </p>
                </div>

                <div className="space-y-2.5">
                  {currentStep.choices.map((c) => {
                    const traitLocked =
                      c.requiredTrait &&
                      !activeRun.profile.traits.includes(c.requiredTrait);
                    const originLocked =
                      c.requiredOrigin &&
                      activeRun.profile.originId !== c.requiredOrigin;
                    if (traitLocked || originLocked) return null;

                    return (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => resolveQuestStepChoice(mission.id, c.id)}
                        className="w-full text-left p-4 rounded-2xl bg-[#FAF8F5] hover:bg-white border border-[#E8E4DC] hover:border-[#3B82F6] shadow-xs hover:shadow-md transition-all group"
                      >
                        {(c.requiredTrait || c.requiredOrigin) && (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#EFF6FF] text-[#1D4ED8] border border-[#BFDBFE] font-mono text-[10px] font-semibold mb-1.5">
                            <Sparkles className="w-2.5 h-2.5" />
                            {c.requiredTrait
                              ? c.requiredTrait.replace('_', ' ')
                              : c.requiredOrigin}
                          </span>
                        )}
                        <div className="flex items-center justify-between gap-3">
                          <span className="text-sm font-semibold text-[#18181B] leading-snug">
                            {pickText(c.label, lang)}
                          </span>
                          <ArrowRight className="w-4 h-4 text-[#A1A1AA] group-hover:text-[#3B82F6] group-hover:translate-x-0.5 transition-all shrink-0" />
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : (
              <div className="text-center py-6 space-y-3">
                <p className="text-sm text-[#52525B]">
                  {lang === 'id'
                    ? 'Misi sampingan ini telah selesai.'
                    : 'This side mission has already concluded.'}
                </p>
                <button
                  type="button"
                  onClick={closeQuestModal}
                  className="px-4 py-2 rounded-xl bg-[#18181B] text-white text-xs font-semibold"
                >
                  {lang === 'id' ? 'Tutup' : 'Close'}
                </button>
              </div>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );

  return createPortal(content, document.body);
};
