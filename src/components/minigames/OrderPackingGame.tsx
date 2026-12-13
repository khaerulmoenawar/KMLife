import { useEffect, useState } from 'react';
import { Package } from 'lucide-react';
import { Language } from '@/types/story';
import { MiniGameRequest, MiniGameResult } from '@/life/types';
import { ORDER_PACKING_ROUNDS } from '@/life/data/miniGameData';
import { soundEngine, triggerHaptic } from '@/engine/audio';

interface Props {
  request: MiniGameRequest;
  lang: Language;
  businessLevel: number;
  onComplete: (res: MiniGameResult) => void;
}

export function OrderPackingGame({ request, lang, businessLevel, onComplete }: Props) {
  const [roundIdx, setRoundIdx] = useState(0);
  const [timeLeft, setTimeLeft] = useState(14.0);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState<'none' | 'right' | 'wrong'>('none');
  const [done, setDone] = useState(false);

  const currentRound = ORDER_PACKING_ROUNDS[roundIdx] ?? ORDER_PACKING_ROUNDS[0];

  useEffect(() => {
    if (done || feedback !== 'none') return;
    const timer = window.setInterval(() => {
      setTimeLeft((prev) => {
        const next = Math.max(0, Number((prev - 0.1).toFixed(1)));
        if (next <= 0) {
          setDone(true);
        }
        return next;
      });
    }, 100);
    return () => window.clearInterval(timer);
  }, [done, feedback]);

  const handlePick = (isCorrect: boolean) => {
    if (feedback !== 'none' || done) return;
    if (isCorrect) {
      soundEngine.playCorrect();
      triggerHaptic(12);
      setScore((s) => s + 1);
      setFeedback('right');
    } else {
      soundEngine.playWrong();
      setFeedback('wrong');
    }
  };

  const handleNext = () => {
    setFeedback('none');
    if (roundIdx + 1 >= ORDER_PACKING_ROUNDS.length) {
      setDone(true);
    } else {
      setRoundIdx((r) => r + 1);
    }
  };

  const handleAutoResolve = () => {
    const winOdds = Math.min(92, 48 + businessLevel * 12);
    const passed = Math.random() * 100 < winOdds;
    onComplete({
      requestId: request.id,
      kind: 'order_packing',
      passed,
      autoResolved: true,
      score: passed ? 3 : 1,
      maxScore: 3,
      summary: {
        id: passed ? 'ORDER BERES via Auto-resolve Bisnis!' : 'PESANAN NUMPUK · +5 Stres.',
        en: passed ? 'ORDERS CLEARED via Business skill!' : 'BACKLOG PILED UP · +5 Stress.',
      },
    });
  };

  if (done) {
    const passed = score >= 2;
    return (
      <div className="space-y-4">
        <div
          className={`rounded-2xl border p-4 text-center ${
            passed ? 'border-[#A7F3D0] bg-[#ECFDF5] text-[#047857]' : 'border-[#FECDD3] bg-[#FFF1F2] text-[#BE123C]'
          }`}
        >
          <p className="font-display text-xl font-extrabold">
            {passed
              ? lang === 'id' ? `ANTREAN LANCAR! (${score}/3)` : `ORDERS CLEARED! (${score}/3)`
              : lang === 'id' ? `PESANAN NUMPUK (${score}/3)` : `QUEUE BACKLOG (${score}/3)`}
          </p>
          <p className="mt-1 text-xs text-[#52525B]">
            {passed
              ? lang === 'id' ? 'Kurir tersenyum, ulasan bintang 5, laba +Rp 6 jt!' : 'Couriers happy, 5-star reviews, +Rp 6M profit!'
              : lang === 'id' ? 'Beberapa paket terlambat dikirim — stres bertambah.' : 'A few parcels missed pickup — added stress.'}
          </p>
        </div>
        <button
          type="button"
          onClick={() =>
            onComplete({
              requestId: request.id,
              kind: 'order_packing',
              passed,
              score,
              maxScore: 3,
              summary: {
                id: passed ? `Kejar Packing Harbolnas sukses (${score}/3)!` : `PESANAN NUMPUK (${score}/3), +5 Stres.`,
                en: passed ? `Harbolnas packing cleared (${score}/3)!` : `Backlog piled up (${score}/3), +5 Stress.`,
              },
            })
          }
          className="w-full rounded-2xl bg-[#18181B] py-3.5 text-sm font-bold text-white"
        >
          {lang === 'id' ? 'Selesai' : 'Continue'}
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between font-mono text-xs font-bold">
        <span className="text-[#059669]">
          {lang === 'id' ? `Sisa ${timeLeft.toFixed(1)} dtk` : `${timeLeft.toFixed(1)}s left`}
        </span>
        <span className="text-[#18181B]">
          {lang === 'id' ? `Keputusan ${roundIdx + 1} dari 3` : `Decision ${roundIdx + 1} of 3`}
        </span>
      </div>

      <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#F4F1EA]">
        <div
          className={`h-full transition-all ${timeLeft <= 4 ? 'bg-[#E11D48]' : 'bg-[#10B981]'}`}
          style={{ width: `${(timeLeft / 14) * 100}%` }}
        />
      </div>

      {/* Explicit Rule Banner */}
      <div className="rounded-2xl border border-[#FDE68A] bg-[#FFFBEB] p-3.5 text-xs font-bold text-[#B45309]">
        {currentRound.ruleBanner[lang]}
      </div>

      <div className="space-y-2.5">
        {currentRound.options.map((opt) => (
          <button
            key={opt.id}
            type="button"
            disabled={feedback !== 'none'}
            onClick={() => handlePick(opt.isCorrect)}
            className={`flex w-full items-center justify-between gap-3 rounded-2xl border-[1.5px] p-3.5 text-left transition ${
              feedback === 'none'
                ? 'border-[#E8E4DC] bg-white hover:border-[#10B981] hover:bg-[#ECFDF5]/40'
                : opt.isCorrect
                ? 'border-[#10B981] bg-[#ECFDF5]'
                : 'border-[#E8E4DC] bg-white opacity-55'
            }`}
          >
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#FAF8F5] text-[#D97706]">
                <Package className="h-4.5 w-4.5" />
              </div>
              <div>
                <p className="font-mono text-[11px] font-bold text-[#71717A]">
                  {opt.orderCode} · {opt.courier}
                  {opt.fragile ? (lang === 'id' ? ' · PECAH BELAH' : ' · FRAGILE') : ''}
                </p>
                <p className="text-sm font-bold text-[#18181B]">{opt.item[lang]}</p>
              </div>
            </div>
            <span className="shrink-0 rounded-lg bg-[#F4F1EA] px-2.5 py-1 font-mono text-[10px] font-bold text-[#3F3F46]">
              {opt.deadlineLabel[lang]}
            </span>
          </button>
        ))}
      </div>

      {feedback !== 'none' ? (
        <div className="flex items-center justify-between gap-3 rounded-2xl border border-[#E8E4DC] bg-[#FAF8F5] p-3">
          <span
            className={`text-sm font-extrabold ${
              feedback === 'right' ? 'text-[#059669]' : 'text-[#E11D48]'
            }`}
          >
            {feedback === 'right'
              ? lang === 'id' ? 'Tepat!' : 'Exact match!'
              : lang === 'id' ? 'Salah prioritas.' : 'Wrong priority.'}
          </span>
          <button
            type="button"
            onClick={handleNext}
            className="rounded-xl bg-[#18181B] px-4 py-2 text-xs font-bold text-white"
          >
            {lang === 'id' ? 'Lanjut →' : 'Next →'}
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={handleAutoResolve}
          className="w-full rounded-xl bg-[#FAF8F5] py-2 text-xs font-semibold text-[#71717A] hover:text-[#18181B]"
        >
          {lang === 'id'
            ? `Auto-resolve pakai Skill Bisnis Lv ${businessLevel}`
            : `Auto-resolve using Business Skill Lv ${businessLevel}`}
        </button>
      )}
    </div>
  );
}
