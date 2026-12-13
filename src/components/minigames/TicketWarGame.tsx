import { useEffect, useState } from 'react';
import { Language } from '@/types/story';
import { MiniGameRequest, MiniGameResult } from '@/life/types';
import { soundEngine, triggerHaptic } from '@/engine/audio';

interface Props {
  request: MiniGameRequest;
  lang: Language;
  onComplete: (res: MiniGameResult) => void;
}

type CellState = 'open' | 'busy' | 'sold';

function buildGrid(): CellState[] {
  const cells: CellState[] = Array.from({ length: 9 }, () => 'sold');
  const openIdx = Math.floor(Math.random() * 9);
  cells[openIdx] = 'open';
  let busyCount = 0;
  while (busyCount < 3) {
    const i = Math.floor(Math.random() * 9);
    if (cells[i] === 'sold') {
      cells[i] = 'busy';
      busyCount += 1;
    }
  }
  return cells;
}

const STAGES_ID = ['1. Pilih Kursi', '2. Verifikasi', '3. Bayar'];
const STAGES_EN = ['1. Pick Seat', '2. Verify', '3. Checkout'];

export function TicketWarGame({ request, lang, onComplete }: Props) {
  const [mode, setMode] = useState<'live' | 'relaxed'>('live');
  const [stage, setStage] = useState(0);
  const [timeLeft, setTimeLeft] = useState(10.0);
  const [grid, setGrid] = useState<CellState[]>(() => buildGrid());
  const [relaxedProgress, setRelaxedProgress] = useState(0);
  const [relaxedStep, setRelaxedStep] = useState(0);
  const [resultState, setResultState] = useState<'playing' | 'won' | 'lost'>('playing');

  useEffect(() => {
    if (mode !== 'live' || resultState !== 'playing') return;
    const timer = window.setInterval(() => {
      setTimeLeft((prev) => {
        const next = Math.max(0, Number((prev - 0.1).toFixed(1)));
        if (next <= 0) setResultState('lost');
        return next;
      });
    }, 100);
    const reshuffle = window.setInterval(() => {
      setGrid(buildGrid());
    }, 1350);
    return () => {
      window.clearInterval(timer);
      window.clearInterval(reshuffle);
    };
  }, [mode, resultState]);

  const handleCellClick = (state: CellState) => {
    if (resultState !== 'playing') return;
    if (state === 'open') {
      soundEngine.playCorrect();
      triggerHaptic(14);
      if (stage + 1 >= 3) {
        setResultState('won');
      } else {
        setStage(stage + 1);
        setGrid(buildGrid());
      }
    } else if (state === 'busy') {
      soundEngine.playWrong();
      setTimeLeft((prev) => {
        const next = Math.max(0, Number((prev - 1.2).toFixed(1)));
        if (next <= 0) setResultState('lost');
        return next;
      });
    }
  };

  const handleRelaxedPick = (pts: number) => {
    soundEngine.playClick();
    const nextProg = relaxedProgress + pts;
    setRelaxedProgress(nextProg);
    if (relaxedStep + 1 >= 3) {
      setResultState(nextProg >= 6 ? 'won' : 'lost');
    } else {
      setRelaxedStep(relaxedStep + 1);
    }
  };

  if (resultState !== 'playing') {
    const won = resultState === 'won';
    return (
      <div className="space-y-4">
        <div
          className={`rounded-2xl border p-4 text-center ${
            won ? 'border-[#A7F3D0] bg-[#ECFDF5] text-[#047857]' : 'border-[#FECDD3] bg-[#FFF1F2] text-[#BE123C]'
          }`}
        >
          <p className="font-display text-xl font-extrabold">
            {won ? (lang === 'id' ? 'LOLOS WAR TIKET!' : 'TICKETS SECURED!') : lang === 'id' ? 'KACAU · KEHABISAN!' : 'SOLD OUT!'}
          </p>
          <p className="mt-1 text-xs text-[#3F3F46]">
            {won
              ? lang === 'id' ? 'E-ticket mudik resmi terbit di kotak masukmu.' : 'Your e-ticket is confirmed in your inbox.'
              : lang === 'id' ? 'Server penuh sebelum pembayaran selesai.' : 'Seats vanished before checkout finished.'}
          </p>
        </div>
        <button
          type="button"
          onClick={() =>
            onComplete({
              requestId: request.id,
              kind: 'ticket_war',
              passed: won,
              score: won ? 3 : stage,
              maxScore: 3,
              summary: {
                id: won ? 'Berhasil lolos War Tiket Mudik!' : 'Gagal mendapatkan tiket mudik kali ini.',
                en: won ? 'Won the homecoming Ticket War!' : 'Missed the homecoming ticket rush.',
              },
            })
          }
          className="w-full rounded-2xl bg-[#18181B] py-3.5 text-sm font-bold text-white"
        >
          {lang === 'id' ? 'Lanjutkan' : 'Continue'}
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-xs font-bold text-[#E11D48]">
          {mode === 'live'
            ? `${lang === 'id' ? 'SISA' : 'TIME'}: ${timeLeft.toFixed(1)}s`
            : `${lang === 'id' ? 'PROGRES' : 'PROGRESS'}: ${relaxedProgress}/9`}
        </span>
        <button
          type="button"
          onClick={() => setMode(mode === 'live' ? 'relaxed' : 'live')}
          className="rounded-lg border border-[#E8E4DC] bg-[#FAF8F5] px-2.5 py-1 text-[11px] font-bold text-[#52525B] hover:border-[#18181B]"
        >
          {mode === 'live'
            ? lang === 'id' ? 'Pakai mode pilihan santai' : 'Switch to Relaxed Mode'
            : lang === 'id' ? 'Kembali ke Grid 3×3' : 'Back to Live 3×3 Grid'}
        </button>
      </div>

      {mode === 'live' ? (
        <>
          <div className="grid grid-cols-3 gap-1.5">
            {(lang === 'id' ? STAGES_ID : STAGES_EN).map((sLabel, i) => (
              <div
                key={sLabel}
                className={`rounded-xl px-2 py-1.5 text-center font-mono text-[10px] font-bold ${
                  i < stage
                    ? 'bg-[#D1FAE5] text-[#047857]'
                    : i === stage
                    ? 'bg-[#18181B] text-white'
                    : 'bg-[#F4F1EA] text-[#71717A]'
                }`}
              >
                {sLabel}
              </div>
            ))}
          </div>
          <p className="text-center text-xs text-[#52525B]">
            {lang === 'id'
              ? 'Klik kotak HIJAU (TERSEDIA)! Hindari MERAH (-1,2 dtk) dan ABU (HABIS).'
              : 'Tap GREEN (OPEN)! Avoid RED (BUSY -1.2s) and GRAY (SOLD).'}
          </p>
          <div className="grid grid-cols-3 gap-2.5">
            {grid.map((cell, i) => (
              <button
                key={i}
                type="button"
                onClick={() => handleCellClick(cell)}
                className={`h-20 rounded-2xl border-2 font-mono text-xs font-extrabold transition-transform duration-75 active:scale-95 ${
                  cell === 'open'
                    ? 'border-[#10B981] bg-[#ECFDF5] text-[#047857]'
                    : cell === 'busy'
                    ? 'border-[#FECDD3] bg-[#FFF1F2] text-[#E11D48]'
                    : 'border-[#E8E4DC] bg-[#F4F1EA] text-[#A1A1AA]'
                }`}
              >
                {cell === 'open'
                  ? lang === 'id' ? 'TERSEDIA' : 'OPEN'
                  : cell === 'busy'
                  ? lang === 'id' ? 'SIBUK' : 'BUSY'
                  : lang === 'id' ? 'HABIS' : 'SOLD'}
              </button>
            ))}
          </div>
        </>
      ) : (
        <div className="space-y-3">
          <div className="rounded-2xl border border-[#E8E4DC] bg-[#FAF8F5] p-4 text-sm font-semibold text-[#18181B]">
            {relaxedStep === 0 && (lang === 'id' ? 'Langkah 1/3 · Persiapan sebelum pukul 00.00:' : 'Step 1/3 · Prep before midnight:')}
            {relaxedStep === 1 && (lang === 'id' ? 'Langkah 2/3 · Halaman antrean macet di 80%:' : 'Step 2/3 · Queue freezes at 80%:')}
            {relaxedStep === 2 && (lang === 'id' ? 'Langkah 3/3 · Pembayaran tersisa 2 menit:' : 'Step 3/3 · 2 minutes left to pay:')}
          </div>
          <button
            type="button"
            onClick={() => handleRelaxedPick(3)}
            className="w-full rounded-2xl border border-[#E8E4DC] bg-white p-3.5 text-left text-xs font-semibold text-[#18181B] hover:border-[#10B981]"
          >
            {relaxedStep === 0
              ? lang === 'id' ? 'Simpan data penumpang & isi saldo VA lebih awal (+3)' : 'Pre-fill passenger data & top up VA early (+3)'
              : relaxedStep === 1
              ? lang === 'id' ? 'Tunggu 5 detik tenang tanpa spam refresh (+3)' : 'Wait 5 calm seconds without breaking queue token (+3)'
              : lang === 'id' ? 'Pakai Virtual Account instan sekali klik (+3)' : 'Use instant 1-tap Virtual Account (+3)'}
          </button>
          <button
            type="button"
            onClick={() => handleRelaxedPick(1)}
            className="w-full rounded-2xl border border-[#E8E4DC] bg-white p-3.5 text-left text-xs font-semibold text-[#18181B] hover:border-[#F59E0B]"
          >
            {relaxedStep === 0
              ? lang === 'id' ? 'Baru buka aplikasi tepat jam 23.59 (+1)' : 'Open the app right at 23:59 (+1)'
              : relaxedStep === 1
              ? lang === 'id' ? 'Spam F5 berkali-kali hingga terlempar ke belakang (+1)' : 'Spam refresh repeatedly (+1)'
              : lang === 'id' ? 'Cari kartu debit fisik dulu di tas (+1)' : 'Hunt for physical card in your bag (+1)'}
          </button>
        </div>
      )}
    </div>
  );
}
