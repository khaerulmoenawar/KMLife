import { useCallback, useEffect, useRef, useState } from 'react';
import { Language } from '@/types/story';
import { MiniGameRequest, MiniGameResult } from '@/life/types';
import { soundEngine, triggerHaptic } from '@/engine/audio';

interface Props {
  request: MiniGameRequest;
  lang: Language;
  onComplete: (res: MiniGameResult) => void;
}

const MAX_PULLS = 4;
const TOTAL_TIME_MS = 8000;

export function TugOfWarGame({ request, lang, onComplete }: Props) {
  const [marker, setMarker] = useState(15); // 0..100
  const [timeLeftMs, setTimeLeftMs] = useState(TOTAL_TIME_MS);
  const [pulls, setPulls] = useState(0);
  const [hits, setHits] = useState(0);
  const [feedback, setFeedback] = useState<string>('');
  const [done, setDone] = useState(false);

  const markerRef = useRef(15);
  const dirRef = useRef(1);
  const doneRef = useRef(false);

  useEffect(() => {
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(50, now - last);
      last = now;
      if (!doneRef.current) {
        markerRef.current += dirRef.current * dt * 0.145;
        if (markerRef.current >= 96) {
          markerRef.current = 96;
          dirRef.current = -1;
        } else if (markerRef.current <= 4) {
          markerRef.current = 4;
          dirRef.current = 1;
        }
        setMarker(markerRef.current);
        setTimeLeftMs((prev) => {
          const next = Math.max(0, prev - dt);
          if (next <= 0 && !doneRef.current) {
            doneRef.current = true;
            setDone(true);
          }
          return next;
        });
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const handlePull = useCallback(() => {
    if (doneRef.current) return;
    const pos = markerRef.current;
    const inGreen = pos >= 38 && pos <= 62;
    const nextPulls = pulls + 1;
    const nextHits = hits + (inGreen ? 1 : 0);
    setPulls(nextPulls);
    setHits(nextHits);

    if (inGreen) {
      soundEngine.playCorrect();
      triggerHaptic(18);
      setFeedback(lang === 'id' ? 'TARIKAN MANTAP!' : 'SOLID PULL!');
    } else {
      soundEngine.playWrong();
      setFeedback(lang === 'id' ? 'MELESET SEDIKIT!' : 'SLIGHTLY OFF!');
    }

    if (nextPulls >= MAX_PULLS) {
      doneRef.current = true;
      setDone(true);
    }
  }, [hits, lang, pulls]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.code === 'Space' || e.code === 'Enter') {
        e.preventDefault();
        handlePull();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [handlePull]);

  const passed = hits >= 2;

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between text-xs font-mono font-bold">
        <span className="text-[#E11D48]">
          {lang === 'id' ? 'WAKTU' : 'TIME'}: {(timeLeftMs / 1000).toFixed(1)}s
        </span>
        <span className="text-[#18181B]">
          {lang === 'id' ? 'TARIKAN' : 'PULLS'}: {pulls}/{MAX_PULLS} · {lang === 'id' ? 'TEPAT' : 'HITS'}: {hits}
        </span>
      </div>

      {/* Animated Tug Rope Stage */}
      <div className="rounded-2xl border border-[#E8E4DC] bg-[#FAF8F5] p-5">
        <div className="relative flex h-12 items-center justify-center">
          <div className="h-2.5 w-full rounded-full bg-[#D97706]/35" />
          <div
            className="absolute h-6 w-2 rounded-full bg-[#E11D48] transition-all duration-200"
            style={{ left: `${50 - hits * 9 + (pulls - hits) * 5}%` }}
          />
          <div className="absolute left-1/2 top-0 bottom-0 w-px border-l border-dashed border-[#71717A]" />
        </div>
        <div className="mt-2 flex justify-between font-mono text-[10px] font-bold uppercase text-[#71717A]">
          <span className="text-[#059669]">{lang === 'id' ? 'TIM KAMU' : 'YOUR TEAM'}</span>
          <span className="text-[#E11D48]">{lang === 'id' ? 'TIM RT SEBELAH' : 'RIVAL BLOCK'}</span>
        </div>
      </div>

      {/* Timing Bar */}
      <div>
        <div className="relative h-10 w-full overflow-hidden rounded-2xl border border-[#E8E4DC] bg-[#F4F1EA]">
          <div
            className="absolute top-0 bottom-0 bg-[#10B981]/30 border-x-2 border-[#10B981]"
            style={{ left: '38%', width: '24%' }}
          />
          <div
            className="absolute top-1 bottom-1 w-3 -translate-x-1/2 rounded-full bg-[#18181B] shadow-md"
            style={{ left: `${marker}%` }}
          />
        </div>
        <p className="mt-2 text-center text-xs font-semibold text-[#52525B]">
          {feedback ||
            (lang === 'id'
              ? 'Tekan tombol saat penanda tepat di zona hijau!'
              : 'Tap when the marker hits the green sweet spot!')}
        </p>
      </div>

      {!done ? (
        <button
          type="button"
          onClick={handlePull}
          className="w-full rounded-2xl bg-[#FF6B6B] py-4 font-display text-base font-extrabold text-white shadow-sm transition hover:bg-[#E11D48] active:scale-[0.98]"
        >
          {lang === 'id' ? 'TARIK SEKARANG!' : 'PULL NOW!'}
        </button>
      ) : (
        <button
          type="button"
          onClick={() =>
            onComplete({
              requestId: request.id,
              kind: 'tug_of_war',
              passed,
              score: hits,
              maxScore: MAX_PULLS,
              summary: {
                id: passed
                  ? `MASUK FINAL · ${hits}/${MAX_PULLS} tarikan tepat! Hadiah +Rp 50.000 & +3 Sehat.`
                  : `Tali lepas di skor ${hits}/${MAX_PULLS}. Tetap seru dan sehat!`,
                en: passed
                  ? `FINALS WIN · ${hits}/${MAX_PULLS} sweet-spot pulls! Won +Rp 50,000 & +3 Health.`
                  : `Slipped at ${hits}/${MAX_PULLS}. Good workout anyway!`,
              },
            })
          }
          className="w-full rounded-2xl bg-[#18181B] py-3.5 text-sm font-bold text-white transition hover:bg-[#27272A]"
        >
          {passed
            ? lang === 'id' ? `Menang (${hits}/${MAX_PULLS}) · Klaim Hadiah` : `Victory (${hits}/${MAX_PULLS}) · Claim Prize`
            : lang === 'id' ? `Selesai (${hits}/${MAX_PULLS}) · Lanjut` : `Done (${hits}/${MAX_PULLS}) · Continue`}
        </button>
      )}
    </div>
  );
}
