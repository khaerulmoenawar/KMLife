import { useState } from 'react';
import { motion } from 'framer-motion';
import { Minus, Plus, PiggyBank, HeartHandshake, Sparkles } from 'lucide-react';
import { Language } from '@/types/story';
import { MiniGameRequest, MiniGameResult } from '@/life/types';
import { formatIdr } from '@/life/format';
import { soundEngine } from '@/engine/audio';

interface Props {
  request: MiniGameRequest;
  lang: Language;
  onComplete: (res: MiniGameResult) => void;
}

const PRESETS = [
  { label: '50 / 30 / 20', save: 50, family: 30, fun: 20 },
  { label: '70 / 20 / 10', save: 70, family: 20, fun: 10 },
  { label: '30 / 50 / 20', save: 30, family: 50, fun: 20 },
  { label: '20 / 20 / 60', save: 20, family: 20, fun: 60 },
];

export function BucketAllocatorGame({ request, lang, onComplete }: Props) {
  const total = request.totalAmount ?? 5_000_000;
  const variant = request.bucketVariant ?? 'thr';
  const [save, setSave] = useState(50);
  const [family, setFamily] = useState(30);
  const fun = Math.max(0, 100 - save - family);

  const adjust = (bucket: 'save' | 'family', delta: number) => {
    soundEngine.playClick();
    if (bucket === 'save') {
      const next = Math.max(0, Math.min(100 - family, save + delta));
      setSave(next);
    } else {
      const next = Math.max(0, Math.min(100 - save, family + delta));
      setFamily(next);
    }
  };

  const labels =
    variant === 'allowance'
      ? {
          save: lang === 'id' ? 'Celengan & Tabungan' : 'Piggy Bank',
          family: lang === 'id' ? 'Traktir Teman / Keluarga' : 'Share With Friends/Family',
          fun: lang === 'id' ? 'Beli Jajanan Favorit' : 'Favorite Snacks',
        }
      : {
          save: lang === 'id' ? 'Tabung & Investasi (RDPU)' : 'Save & Invest (RDPU)',
          family: lang === 'id' ? 'Kirim Orang Tua / Keluarga' : 'Send to Family',
          fun: lang === 'id' ? 'Jajan & Healing' : 'Treat Yourself & Rest',
        };

  const handleConfirm = () => {
    soundEngine.playCoin();
    onComplete({
      requestId: request.id,
      kind: 'bucket_allocator',
      passed: true,
      score: save >= 40 ? 3 : 2,
      maxScore: 3,
      bucketAlloc: { save, family, fun },
      summary: {
        id: `Alokasi selesai: ${save}% tabungan, ${family}% keluarga, ${fun}% healing.`,
        en: `Split confirmed: ${save}% saved, ${family}% family, ${fun}% fun.`,
      },
    });
  };

  return (
    <div className="space-y-5">
      <div className="rounded-2xl border border-[#FDE68A] bg-[#FFFBEB] p-4 text-center">
        <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#B45309]">
          {variant === 'allowance'
            ? lang === 'id' ? 'UANG JAJAN' : 'ALLOWANCE'
            : variant === 'wedding'
            ? lang === 'id' ? 'AMPLOP PERNIKAHAN' : 'WEDDING ENVELOPE'
            : lang === 'id' ? 'TOTAL THR CAIR' : 'ANNUAL BONUS'}
        </p>
        <p className="mt-1 font-display text-3xl font-extrabold text-[#18181B]">
          {formatIdr(total, false)}
        </p>
      </div>

      {/* Quick Presets */}
      <div className="flex flex-wrap gap-2">
        {PRESETS.map((p) => {
          const active = save === p.save && family === p.family;
          return (
            <button
              key={p.label}
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setSave(p.save);
                setFamily(p.family);
              }}
              className={`rounded-xl border px-3 py-1.5 font-mono text-xs font-bold transition ${
                active
                  ? 'border-[#18181B] bg-[#18181B] text-white'
                  : 'border-[#E8E4DC] bg-white text-[#52525B] hover:border-[#18181B]'
              }`}
            >
              {p.label}
            </button>
          );
        })}
      </div>

      {/* Visual stacked bar */}
      <div className="flex h-3.5 w-full overflow-hidden rounded-full bg-[#F4F1EA]">
        <motion.div animate={{ width: `${save}%` }} className="bg-[#10B981]" />
        <motion.div animate={{ width: `${family}%` }} className="bg-[#FF6B6B]" />
        <motion.div animate={{ width: `${fun}%` }} className="bg-[#F59E0B]" />
      </div>

      {/* 3 Buckets */}
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-3 rounded-2xl border border-[#A7F3D0] bg-[#ECFDF5]/70 p-3.5">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-[#059669] shadow-2xs">
              <PiggyBank className="h-4.5 w-4.5" />
            </div>
            <div>
              <p className="text-xs font-bold text-[#18181B]">{labels.save}</p>
              <p className="font-mono text-xs font-semibold text-[#047857]">
                {save}% · {formatIdr(Math.round((total * save) / 100), false)}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => adjust('save', -10)}
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#A7F3D0] bg-white text-[#047857] hover:bg-[#D1FAE5]"
              aria-label="Decrease savings"
            >
              <Minus className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => adjust('save', 10)}
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#A7F3D0] bg-white text-[#047857] hover:bg-[#D1FAE5]"
              aria-label="Increase savings"
            >
              <Plus className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between gap-3 rounded-2xl border border-[#FECDD3] bg-[#FFF1F2]/70 p-3.5">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-[#E11D48] shadow-2xs">
              <HeartHandshake className="h-4.5 w-4.5" />
            </div>
            <div>
              <p className="text-xs font-bold text-[#18181B]">{labels.family}</p>
              <p className="font-mono text-xs font-semibold text-[#BE123C]">
                {family}% · {formatIdr(Math.round((total * family) / 100), false)}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => adjust('family', -10)}
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#FECDD3] bg-white text-[#BE123C] hover:bg-[#FFE4E6]"
              aria-label="Decrease family"
            >
              <Minus className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => adjust('family', 10)}
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#FECDD3] bg-white text-[#BE123C] hover:bg-[#FFE4E6]"
              aria-label="Increase family"
            >
              <Plus className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between gap-3 rounded-2xl border border-[#FDE68A] bg-[#FFFBEB]/70 p-3.5">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-[#D97706] shadow-2xs">
              <Sparkles className="h-4.5 w-4.5" />
            </div>
            <div>
              <p className="text-xs font-bold text-[#18181B]">{labels.fun}</p>
              <p className="font-mono text-xs font-semibold text-[#B45309]">
                {fun}% · {formatIdr(Math.round((total * fun) / 100), false)}
              </p>
            </div>
          </div>
          <span className="rounded-lg bg-white/80 px-2.5 py-1 font-mono text-[10px] font-bold text-[#B45309]">
            {lang === 'id' ? 'OTOMATIS SISA' : 'AUTO REMAINDER'}
          </span>
        </div>
      </div>

      <button
        type="button"
        onClick={handleConfirm}
        className="w-full rounded-2xl bg-[#18181B] py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#27272A] active:scale-[0.99]"
      >
        {lang === 'id' ? 'Bagi Sekarang' : 'Confirm Allocation'}
      </button>
    </div>
  );
}
