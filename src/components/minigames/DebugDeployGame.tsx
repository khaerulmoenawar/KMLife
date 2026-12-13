import { useEffect, useState } from 'react';
import { Server, ShieldAlert } from 'lucide-react';
import { Language } from '@/types/story';
import { MiniGameRequest, MiniGameResult } from '@/life/types';
import { DEBUG_DEPLOY_ROUNDS } from '@/life/data/miniGameData';
import { soundEngine, triggerHaptic } from '@/engine/audio';

interface Props {
  request: MiniGameRequest;
  lang: Language;
  craftLevel: number;
  onComplete: (res: MiniGameResult) => void;
}

export function DebugDeployGame({ request, lang, craftLevel, onComplete }: Props) {
  const [phase, setPhase] = useState<'intro' | 'practice' | 'live' | 'done'>('intro');
  const [roundIdx, setRoundIdx] = useState(0);
  const [timeLeft, setTimeLeft] = useState(14.0);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState<string>('');

  const activeRound = DEBUG_DEPLOY_ROUNDS[roundIdx] ?? DEBUG_DEPLOY_ROUNDS[0];

  useEffect(() => {
    if (phase !== 'live') return;
    const timer = window.setInterval(() => {
      setTimeLeft((prev) => {
        const next = Math.max(0, Number((prev - 0.1).toFixed(1)));
        if (next <= 0) {
          soundEngine.playWrong();
          if (roundIdx + 1 >= DEBUG_DEPLOY_ROUNDS.length) {
            setPhase('done');
          } else {
            setRoundIdx((r) => r + 1);
            return 14.0;
          }
        }
        return next;
      });
    }, 100);
    return () => window.clearInterval(timer);
  }, [phase, roundIdx]);

  const handleNodePick = (isFaulty: boolean) => {
    if (phase === 'practice') {
      if (isFaulty) {
        soundEngine.playCorrect();
        setFeedback(
          lang === 'id'
            ? 'TEPAT! Node itu punya log ERR asli (bukan cuma CPU tinggi). Siap masuk ronde asli!'
            : 'SPOT ON! That node had the real ERR log (not just high CPU). Ready for live incident!'
        );
      } else {
        soundEngine.playWrong();
        setFeedback(
          lang === 'id'
            ? 'Itu node sehat yang cuma sibuk — cari baris log ERR atau FATAL!'
            : 'That node is busy but healthy — look for an actual ERR or FATAL line!'
        );
      }
      return;
    }

    if (phase !== 'live') return;
    if (isFaulty) {
      soundEngine.playCorrect();
      triggerHaptic(14);
      setScore((s) => s + 1);
    } else {
      soundEngine.playWrong();
    }

    if (roundIdx + 1 >= DEBUG_DEPLOY_ROUNDS.length) {
      setPhase('done');
    } else {
      setRoundIdx((r) => r + 1);
      setTimeLeft(14.0);
    }
  };

  const handleAutoResolve = () => {
    const winOdds = Math.min(92, 45 + craftLevel * 12);
    const passed = Math.random() * 100 < winOdds;
    onComplete({
      requestId: request.id,
      kind: 'debug_deploy',
      passed,
      autoResolved: true,
      score: passed ? 3 : 1,
      maxScore: 3,
      summary: {
        id: passed ? 'Auto-resolve sukses berkat Keahlian Kerja!' : 'DEPLOY MACET · +7 Stres.',
        en: passed ? 'Auto-resolved cleanly via Craft skill!' : 'DEPLOY STALLED · +7 Stress.',
      },
    });
  };

  if (phase === 'intro') {
    return (
      <div className="space-y-4">
        <div className="rounded-2xl border border-[#FECDD3] bg-[#FFF1F2] p-4">
          <div className="flex items-center gap-2 text-[#BE123C]">
            <ShieldAlert className="h-4.5 w-4.5" />
            <span className="font-mono text-xs font-extrabold uppercase">SEV-1 · PRODUCTION ALERT</span>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-[#3F3F46]">
            {lang === 'id'
              ? '3 ronde · 14 detik per ronde. Dari 6 server node, pilih 1 node yang benar-benar error (ERR/FATAL). Jangan terkecoh oleh CPU tinggi yang statusnya INFO OK!'
              : '3 rounds · 14s each. Among 6 server nodes, isolate the 1 node logging a genuine ERR/FATAL. Do not get tricked by healthy high-CPU traffic!'}
          </p>
        </div>
        <div className="space-y-2">
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              setRoundIdx(0);
              setTimeLeft(14.0);
              setScore(0);
              setPhase('live');
            }}
            className="w-full rounded-2xl bg-[#18181B] py-3.5 text-sm font-bold text-white"
          >
            {lang === 'id' ? 'Langsung ke Ronde Beneran (14 Detik)' : 'Start Live Outage Triage (14s)'}
          </button>
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              setRoundIdx(0);
              setFeedback('');
              setPhase('practice');
            }}
            className="w-full rounded-2xl border border-[#E8E4DC] bg-white py-2.5 text-xs font-bold text-[#18181B] hover:border-[#3B82F6]"
          >
            {lang === 'id' ? 'Ronde Latihan (Tanpa Timer)' : 'Practice Round (Untimed)'}
          </button>
          <button
            type="button"
            onClick={handleAutoResolve}
            className="w-full rounded-xl bg-[#FAF8F5] py-2 text-xs font-semibold text-[#71717A] hover:text-[#18181B]"
          >
            {lang === 'id'
              ? `Auto-resolve pakai Keahlian Kerja Lv ${craftLevel}`
              : `Auto-resolve using Craft Skill Lv ${craftLevel}`}
          </button>
        </div>
      </div>
    );
  }

  if (phase === 'done') {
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
              ? lang === 'id' ? `DEPLOY HIJAU! (${score}/3)` : `DEPLOY GREEN! (${score}/3)`
              : lang === 'id' ? `DEPLOY MACET (${score}/3)` : `DEPLOY STALLED (${score}/3)`}
          </p>
          <p className="mt-1 text-xs text-[#52525B]">
            {passed
              ? lang === 'id' ? 'Layanan pulih dalam hitungan detik. Bonus kinerja Rp 4,5 jt cair!' : 'Production recovered cleanly. Rp 4.5M bonus earned!'
              : lang === 'id' ? 'Insiden berkepanjangan menambah stres lembur.' : 'Extended outage added overtime stress.'}
          </p>
        </div>
        <button
          type="button"
          onClick={() =>
            onComplete({
              requestId: request.id,
              kind: 'debug_deploy',
              passed,
              score,
              maxScore: 3,
              summary: {
                id: passed ? `Debug & Deploy sukses (${score}/3)!` : `DEPLOY MACET (${score}/3), +7 Stres.`,
                en: passed ? `Debug & Deploy succeeded (${score}/3)!` : `DEPLOY STALLED (${score}/3), +7 Stress.`,
              },
            })
          }
          className="w-full rounded-2xl bg-[#18181B] py-3.5 text-sm font-bold text-white"
        >
          {lang === 'id' ? 'Selesai' : 'Finish'}
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-3.5">
      <div className="flex items-center justify-between font-mono text-xs font-bold">
        <span className="text-[#18181B]">
          {phase === 'practice'
            ? lang === 'id' ? 'LATIHAN' : 'PRACTICE'
            : `${roundIdx + 1}/${DEBUG_DEPLOY_ROUNDS.length} · ${lang === 'id' ? 'TEPAT' : 'HITS'}: ${score}`}
        </span>
        {phase === 'live' && (
          <span className={timeLeft <= 4 ? 'text-[#E11D48]' : 'text-[#059669]'}>
            {timeLeft.toFixed(1)}s
          </span>
        )}
      </div>

      {phase === 'live' && (
        <div className="h-2 w-full overflow-hidden rounded-full bg-[#F4F1EA]">
          <div
            className={`h-full transition-all ${timeLeft <= 4 ? 'bg-[#E11D48]' : 'bg-[#10B981]'}`}
            style={{ width: `${(timeLeft / 14) * 100}%` }}
          />
        </div>
      )}

      <div className="rounded-xl border border-[#E8E4DC] bg-[#FAF8F5] px-3.5 py-2.5">
        <p className="text-xs font-bold text-[#18181B]">{activeRound.incidentTitle[lang]}</p>
        <p className="text-[11px] text-[#71717A]">{activeRound.hint[lang]}</p>
      </div>

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        {activeRound.nodes.map((node) => (
          <button
            key={node.id}
            type="button"
            onClick={() => handleNodePick(node.isFaulty)}
            className="rounded-xl border border-[#E8E4DC] bg-white p-3 text-left transition hover:border-[#3B82F6] hover:bg-[#EFF6FF]/40 active:scale-[0.98]"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-[#18181B]">
                <Server className="h-3.5 w-3.5 text-[#3B82F6]" />
                {node.service}
              </span>
              <span className="font-mono text-[10px] font-semibold text-[#71717A]">
                CPU {node.cpuPct}% · {node.latencyMs}ms
              </span>
            </div>
            <p className="mt-1.5 truncate rounded-md bg-[#FAF8F5] px-2 py-1 font-mono text-[10px] text-[#3F3F46]">
              {node.logLine}
            </p>
          </button>
        ))}
      </div>

      {phase === 'practice' && (
        <div className="space-y-2">
          {feedback && (
            <p className="rounded-xl bg-[#ECFDF5] px-3 py-2 text-xs font-semibold text-[#047857]">
              {feedback}
            </p>
          )}
          <button
            type="button"
            onClick={() => {
              setRoundIdx(0);
              setTimeLeft(14.0);
              setScore(0);
              setPhase('live');
            }}
            className="w-full rounded-2xl bg-[#18181B] py-3 text-xs font-bold text-white"
          >
            {lang === 'id' ? 'Masuk Ronde Asli Sekarang →' : 'Enter Live Triage Now →'}
          </button>
        </div>
      )}
    </div>
  );
}
