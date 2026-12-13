import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion } from 'framer-motion';
import { AlertCircle, CheckCircle2, Lock, Users } from 'lucide-react';
import { Language } from '@/types/story';
import { EventChoice, LifeState } from '@/life/types';
import { useLifeStore } from '@/life/useLifeStore';
import { AvatarSvg } from '@/components/AvatarSvg';
import { GhostEchoStrip } from '@/components/GhostEchoStrip';
import { formatIdr } from '@/life/format';

interface Props {
  life: LifeState;
  lang: Language;
}

export function LifeEventModal({ life, lang }: Props) {
  const chooseEventOption = useLifeStore((s) => s.chooseEventOption);
  const dismissResolvedEvent = useLifeStore((s) => s.dismissResolvedEvent);
  const recordReflectiveRethink = useLifeStore((s) => s.recordReflectiveRethink);

  const event = life.activeEvent;
  const [reflectiveChoice, setReflectiveChoice] = useState<EventChoice | null>(null);
  const [countdown, setCountdown] = useState(0);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    setReflectiveChoice(null);
    setCountdown(0);
    setSubmitting(false);
  }, [event?.id]);

  useEffect(() => {
    if (countdown <= 0) return;
    const t = window.setTimeout(() => setCountdown((c) => Math.max(0, c - 1)), 1000);
    return () => window.clearTimeout(t);
  }, [countdown]);

  if (!event || typeof document === 'undefined') return null;

  const speaker = event.speakerId ? life.people.find((p) => p.id === event.speakerId) : undefined;

  const handleClickChoice = async (choice: EventChoice) => {
    if (submitting) return;
    if (choice.isReflectiveTrigger && life.reflectivePause && reflectiveChoice?.id !== choice.id) {
      setReflectiveChoice(choice);
      setCountdown(3);
      return;
    }
    setSubmitting(true);
    await chooseEventOption(choice);
    setSubmitting(false);
  };

  return createPortal(
    <div
      className="fixed inset-0 z-[65] flex items-center justify-center bg-[#18181B]/45 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label={event.title[lang]}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="w-full max-w-lg max-h-[90dvh] overflow-y-auto overscroll-contain rounded-3xl border-[1.5px] border-[#E8E4DC] bg-white p-5 sm:p-6 shadow-2xl"
      >
        {/* Top Tag Strip */}
        <div className="mb-3 flex items-center justify-between gap-2">
          <span
            className={`rounded-lg px-2.5 py-1 font-mono text-[10px] font-extrabold uppercase tracking-wider ${
              event.cardKind === 'TAGIHAN MENDADAK'
                ? 'bg-[#FFE4E6] text-[#BE123C]'
                : event.cardKind === 'MEMO KANTOR'
                ? 'bg-[#EFF6FF] text-[#1D4ED8]'
                : event.cardKind === 'NOTA DANA'
                ? 'bg-[#FFFBEB] text-[#B45309]'
                : 'bg-[#FAF8F5] text-[#52525B]'
            }`}
          >
            {event.cardKind} · {event.tagLabel[lang]}
          </span>
          <span className="font-mono text-[11px] font-bold text-[#71717A]">
            {lang === 'id' ? `UMUR ${life.age}` : `AGE ${life.age}`} · {life.currentYear}
          </span>
        </div>

        {/* Optional Speaker Header with Modular SVG Portrait */}
        {speaker && (
          <div className="mb-3.5 flex items-center gap-3 rounded-2xl border border-[#F4F1EA] bg-[#FAF8F5] p-3">
            <AvatarSvg
              config={speaker.avatar}
              size={48}
              age={speaker.age}
              expressionOverride={event.speakerExpression ?? speaker.expression}
            />
            <div>
              <p className="text-xs font-extrabold text-[#18181B]">{speaker.name}</p>
              {event.speakerTraits && (
                <p className="text-[11px] text-[#71717A]">{event.speakerTraits[lang]}</p>
              )}
            </div>
          </div>
        )}

        <h3 className="font-display text-xl font-extrabold leading-snug text-[#18181B]">
          {event.title[lang]}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[#3F3F46]">{event.body[lang]}</p>

        {event.isTurningPoint && !event.resolvedOutcome && (
          <p className="mt-2 font-mono text-[10px] font-bold uppercase tracking-wider text-[#B45309]">
            ★ {lang === 'id' ? 'Titik balik · Tersimpan di arsip Seandainya (Rewind)' : 'Turning point · Saved for Time-Machine Rewind'}
          </p>
        )}

        {/* Resolved Outcome vs Choices */}
        {event.resolvedOutcome ? (
          <div className="mt-5 space-y-4">
            <div className="rounded-2xl border border-[#A7F3D0] bg-[#ECFDF5]/80 p-4 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-extrabold uppercase text-[#047857]">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  {lang === 'id' ? 'HASIL KEPUTUSAN' : 'OUTCOME'}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#047857]">
                  <Users className="h-3 w-3" />
                  {lang === 'id'
                    ? `Sama dengan ${event.resolvedOutcome.communityPct}% pemain`
                    : `${event.resolvedOutcome.communityPct}% of players chose this`}
                </span>
              </div>
              <p className="text-sm font-medium leading-relaxed text-[#18181B]">
                {event.resolvedOutcome.text[lang]}
              </p>
              {event.resolvedOutcome.deltas.length > 0 && (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {event.resolvedOutcome.deltas.map((d, i) => (
                    <span key={i} className="rounded-lg bg-white px-2 py-0.5 font-mono text-[10px] font-bold text-[#18181B]">
                      {d}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {event.allowGhostEcho && (
              <GhostEchoStrip scenarioId="itslife-sandbox" nodeId={event.id} lang={lang} />
            )}

            <button
              id="btn-event-continue"
              type="button"
              onClick={dismissResolvedEvent}
              className="w-full rounded-2xl bg-[#18181B] py-3.5 text-sm font-bold text-white hover:bg-[#27272A]"
            >
              {lang === 'id' ? 'Lanjutkan →' : 'Continue →'}
            </button>
          </div>
        ) : reflectiveChoice ? (
          <div className="mt-5 rounded-2xl border-2 border-[#FF6B6B] bg-[#FFF1F2] p-4 space-y-3">
            <div className="flex items-center gap-2 text-[#BE123C]">
              <AlertCircle className="h-4.5 w-4.5" />
              <span className="font-mono text-xs font-extrabold uppercase">
                {lang === 'id' ? 'JEDA REFLEKTIF · 3 DETIK' : 'REFLECTIVE PAUSE · 3 SECONDS'}
              </span>
            </div>
            <p className="text-xs leading-relaxed text-[#3F3F46]">
              {lang === 'id'
                ? `Pilihan "${reflectiveChoice.label.id}" punya dampak jangka panjang yang berat. Tarik napas sebentar sebelum mengunci keputusan.`
                : `"${reflectiveChoice.label.en}" carries lasting long-term risk. Pause briefly before locking it in.`}
            </p>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => {
                  recordReflectiveRethink();
                  setReflectiveChoice(null);
                  setCountdown(0);
                }}
                className="flex-1 rounded-xl border border-[#E8E4DC] bg-white py-2.5 text-xs font-bold text-[#18181B]"
              >
                {lang === 'id' ? 'Pikir Ulang' : 'Rethink'}
              </button>
              <button
                type="button"
                disabled={countdown > 0 || submitting}
                onClick={() => void handleClickChoice(reflectiveChoice)}
                className="flex-1 rounded-xl bg-[#E11D48] py-2.5 text-xs font-bold text-white disabled:opacity-50"
              >
                {countdown > 0 ? `${countdown}s...` : lang === 'id' ? 'Tetap Pilih →' : 'Confirm Anyway →'}
              </button>
            </div>
          </div>
        ) : (
          <div className="mt-5 space-y-2.5">
            {event.choices
              .filter((ch) => {
                if (ch.requiredTrait && !life.traits.includes(ch.requiredTrait)) return false;
                if (ch.requiredOrigin && life.originId !== ch.requiredOrigin) return false;
                return true;
              })
              .map((ch) => {
                const isGolden = Boolean(ch.requiredTrait || ch.requiredOrigin);
                const skillLocked =
                  ch.requiredSkill && life.skills[ch.requiredSkill.skill].level < ch.requiredSkill.level;
                const cashLocked = Boolean(ch.costCash && ch.costCash > 0 && life.cash < ch.costCash);
                const disabled = Boolean(skillLocked || cashLocked || submitting);
                return (
                  <button
                    key={ch.id}
                    type="button"
                    disabled={disabled}
                    onClick={() => void handleClickChoice(ch)}
                    className={`min-h-[48px] w-full rounded-2xl border-[1.5px] p-3.5 text-left transition active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50 ${
                      isGolden
                        ? 'border-[#F59E0B] bg-[#FFFBEB]/90 hover:bg-[#FEF3C7]/70'
                        : 'border-[#E8E4DC] bg-[#FAF8F5] hover:border-[#18181B] hover:bg-white'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-sm font-bold text-[#18181B]">{ch.label[lang]}</p>
                      {disabled && <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#71717A]" />}
                    </div>
                    {ch.subtext && (
                      <p className="mt-0.5 text-xs text-[#52525B]">{ch.subtext[lang]}</p>
                    )}
                    {(isGolden || cashLocked || (life.explainImportant && ch.previewBadges?.length)) && (
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {isGolden && (
                          <span className="rounded-md bg-[#FEF3C7] px-2 py-0.5 font-mono text-[10px] font-extrabold text-[#B45309]">
                            {lang === 'id' ? 'PILIHAN EKSKLUSIF KARAKTER' : 'EXCLUSIVE BUILD CHOICE'}
                          </span>
                        )}
                        {life.explainImportant &&
                          ch.previewBadges?.map((b) => (
                            <span
                              key={b}
                              className="rounded-md border border-[#E8E4DC] bg-white px-2 py-0.5 font-mono text-[10px] font-bold text-[#52525B]"
                            >
                              {b}
                            </span>
                          ))}
                        {cashLocked && ch.costCash && (
                          <span className="rounded-md bg-[#FFE4E6] px-2 py-0.5 font-mono text-[10px] font-bold tabular-nums text-[#BE123C]">
                            {lang === 'id'
                              ? `Saldo tidak cukup · Butuh ${formatIdr(ch.costCash)}`
                              : `Insufficient funds · Needs ${formatIdr(ch.costCash)}`}
                          </span>
                        )}
                      </div>
                    )}
                  </button>
                );
              })}
          </div>
        )}
      </motion.div>
    </div>,
    document.body
  );
}
