import { useState } from 'react';
import { motion } from 'framer-motion';
import { Language } from '@/types/story';
import { MiniGameRequest, MiniGameResult } from '@/life/types';
import { formatIdr } from '@/life/format';
import { soundEngine } from '@/engine/audio';

interface Props {
  request: MiniGameRequest;
  lang: Language;
  negotiationLevel: number;
  hasSilverTongue: boolean;
  onComplete: (res: MiniGameResult) => void;
}

export function SalaryNegotiationGame({
  request,
  lang,
  negotiationLevel,
  hasSilverTongue,
  onComplete,
}: Props) {
  const baseSalary = request.baseOfferSalary ?? 10_000_000;
  const skillBonus = (negotiationLevel - 1) * 7 + (hasSilverTongue ? 10 : 0);

  const tiers = [
    {
      id: 'safe',
      pct: 5,
      odds: Math.min(95, 76 + skillBonus),
      title: { id: 'AMAN · +5%', en: 'SAFE · +5%' },
      tag: { id: 'PELUANG BESAR', en: 'HIGH ODDS' },
      color: 'border-[#A7F3D0] bg-[#ECFDF5] text-[#047857]',
    },
    {
      id: 'bold',
      pct: 15,
      odds: Math.min(82, 46 + skillBonus),
      title: { id: 'BERANI · +15%', en: 'BOLD · +15%' },
      tag: { id: 'PELUANG SEDANG', en: 'MEDIUM ODDS' },
      color: 'border-[#FDE68A] bg-[#FFFBEB] text-[#B45309]',
    },
    {
      id: 'reckless',
      pct: 25,
      odds: Math.min(62, 22 + skillBonus),
      title: { id: 'NEKAT · +25%', en: 'RECKLESS · +25%' },
      tag: { id: 'PELUANG TIPIS', en: 'SLIM ODDS' },
      color: 'border-[#FECDD3] bg-[#FFF1F2] text-[#BE123C]',
    },
  ];

  const [outcome, setOutcome] = useState<{ won: boolean; pct: number; finalPay: number } | null>(null);

  const pickTier = (pct: number, odds: number) => {
    const roll = Math.random() * 100;
    const won = roll < odds;
    if (won) soundEngine.playCoin();
    else soundEngine.playWrong();
    setOutcome({
      won,
      pct: won ? pct : 0,
      finalPay: Math.round(baseSalary * (1 + (won ? pct : 0) / 100)),
    });
  };

  if (outcome) {
    return (
      <div className="space-y-4">
        <div
          className={`rounded-2xl border p-5 text-center ${
            outcome.won
              ? 'border-[#A7F3D0] bg-[#ECFDF5] text-[#047857]'
              : 'border-[#FECDD3] bg-[#FFF1F2] text-[#BE123C]'
          }`}
        >
          <p className="font-mono text-xs font-bold uppercase tracking-widest">
            {outcome.won
              ? lang === 'id' ? `DEAL · +${outcome.pct}%` : `DEAL · +${outcome.pct}%`
              : lang === 'id' ? 'DITOLAK HR' : 'COUNTEROFFER DECLINED'}
          </p>
          <p className="mt-1 font-display text-2xl font-extrabold text-[#18181B]">
            {formatIdr(outcome.finalPay)}/bln
          </p>
          <p className="mt-1 text-xs text-[#52525B]">
            {outcome.won
              ? lang === 'id' ? 'Argumenmu meyakinkan — angka baru resmi ditandatangani!' : 'Your pitch landed cleanly — new rate signed!'
              : request.negoMode === 'offer'
              ? lang === 'id' ? 'Mereka bertahan di tawaran awal, tapi posisimu tetap aman.' : 'They held firm at initial offer, position still yours.'
              : lang === 'id' ? 'Belum disetujui tahun ini. Bangun prestasi lalu coba tahun depan.' : 'Declined this year. Build momentum and retry next year.'}
          </p>
        </div>
        <button
          type="button"
          onClick={() =>
            onComplete({
              requestId: request.id,
              kind: 'salary_nego',
              passed: outcome.won,
              score: outcome.won ? outcome.pct : 0,
              maxScore: 25,
              negotiatedPct: outcome.pct,
              summary: {
                id: outcome.won ? `Nota Nego DEAL +${outcome.pct}% (${formatIdr(outcome.finalPay)}/bln).` : 'Negosiasi gaji belum disetujui kali ini.',
                en: outcome.won ? `Negotiation DEAL +${outcome.pct}% (${formatIdr(outcome.finalPay)}/mo).` : 'Salary counteroffer declined.',
              },
            })
          }
          className="w-full rounded-2xl bg-[#18181B] py-3.5 text-sm font-bold text-white"
        >
          {lang === 'id' ? 'Tanda Tangani & Lanjut' : 'Sign & Continue'}
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-[#E8E4DC] bg-[#FAF8F5] p-4">
        <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#71717A]">
          {request.targetOrg ?? 'PERUSAHAAN'} · {lang === 'id' ? 'ANGKA SAAT INI' : 'CURRENT BASE'}
        </p>
        <p className="mt-1 font-display text-2xl font-extrabold text-[#18181B]">
          {formatIdr(baseSalary, false)} / {lang === 'id' ? 'bln' : 'mo'}
        </p>
        <p className="mt-1 text-[11px] font-medium text-[#52525B]">
          {lang === 'id'
            ? `Bonus peluang dari Skill Negosiasi Lv ${negotiationLevel}${hasSilverTongue ? ' + Lidah Perak' : ''}: +${skillBonus}%`
            : `Odds boost from Negotiation Lv ${negotiationLevel}${hasSilverTongue ? ' + Silver-Tongued' : ''}: +${skillBonus}%`}
        </p>
      </div>

      <div className="space-y-2.5">
        {tiers.map((t) => (
          <motion.button
            key={t.id}
            whileTap={{ scale: 0.99 }}
            type="button"
            onClick={() => pickTier(t.pct, t.odds)}
            className={`flex w-full items-center justify-between rounded-2xl border-[1.5px] p-4 text-left transition hover:shadow-xs ${t.color}`}
          >
            <div>
              <p className="font-display text-base font-extrabold">{t.title[lang]}</p>
              <p className="font-mono text-xs font-semibold opacity-90">
                → {formatIdr(Math.round(baseSalary * (1 + t.pct / 100)))}/{lang === 'id' ? 'bln' : 'mo'}
              </p>
            </div>
            <div className="text-right">
              <span className="rounded-lg bg-white/80 px-2 py-0.5 font-mono text-[10px] font-bold">
                {t.tag[lang]}
              </span>
              <p className="mt-1 font-mono text-xs font-extrabold">{t.odds}%</p>
            </div>
          </motion.button>
        ))}
      </div>
    </div>
  );
}
