import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, MessageCircleWarning, XCircle } from 'lucide-react';
import { Language } from '@/types/story';
import { MiniGameRequest, MiniGameResult } from '@/life/types';
import {
  CHILD_MATH_QUESTIONS,
  FINANCIAL_QUIZ_QUESTIONS,
  HOAX_CHECKER_QUESTIONS,
  LPDP_INTERVIEW_QUESTIONS,
  PRO_CERT_BANKS,
  PSYCHOTEST_QUESTIONS,
  QuizQuestion,
  SIM_THEORY_QUESTIONS,
  THESIS_DEFENSE_QUESTIONS,
  TKA_EXAM_QUESTIONS,
  TRIVIA_17AN_QUESTIONS,
} from '@/life/data/miniGameData';
import { soundEngine } from '@/engine/audio';

interface Props {
  request: MiniGameRequest;
  lang: Language;
  onComplete: (res: MiniGameResult) => void;
}

function getQuestionsForRequest(req: MiniGameRequest): { questions: QuizQuestion[]; passMin: number } {
  switch (req.kind) {
    case 'trivia_17an':
      return { questions: TRIVIA_17AN_QUESTIONS.slice(0, 3), passMin: 2 };
    case 'tka_exam':
      return { questions: TKA_EXAM_QUESTIONS.slice(0, 5), passMin: 3 };
    case 'sim_theory':
      return { questions: SIM_THEORY_QUESTIONS.slice(0, 5), passMin: 4 };
    case 'thesis_defense':
      return { questions: THESIS_DEFENSE_QUESTIONS.slice(0, 3), passMin: 2 };
    case 'psychotest':
      return { questions: PSYCHOTEST_QUESTIONS.slice(0, 3), passMin: 2 };
    case 'financial_quiz':
      return { questions: FINANCIAL_QUIZ_QUESTIONS.slice(0, 3), passMin: 2 };
    case 'hoax_checker':
      return { questions: HOAX_CHECKER_QUESTIONS.slice(0, 3), passMin: 2 };
    case 'lpdp_interview':
      return { questions: LPDP_INTERVIEW_QUESTIONS.slice(0, 3), passMin: 2 };
    case 'child_math':
      return { questions: CHILD_MATH_QUESTIONS.slice(0, 3), passMin: 2 };
    case 'pro_cert_exam': {
      const bank = PRO_CERT_BANKS[req.certType ?? 'cloud_cert'];
      return { questions: bank.slice(0, 4), passMin: 3 };
    }
    default:
      return { questions: TRIVIA_17AN_QUESTIONS.slice(0, 3), passMin: 2 };
  }
}

export function QuizExamGame({ request, lang, onComplete }: Props) {
  const { questions, passMin } = useMemo(() => getQuestionsForRequest(request), [request]);
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [pickedNow, setPickedNow] = useState<number | null>(null);
  const [finished, setFinished] = useState(false);

  const current = questions[idx];
  const score = answers.reduce((acc, ans, i) => acc + (ans === questions[i]?.correctIndex ? 1 : 0), 0);
  const passed = score >= passMin;
  const isChatSkin = request.kind === 'hoax_checker';

  const handlePick = (optIdx: number) => {
    if (pickedNow !== null) return;
    setPickedNow(optIdx);
    const correct = optIdx === current.correctIndex;
    if (correct) soundEngine.playCorrect();
    else soundEngine.playWrong();

    window.setTimeout(() => {
      const nextAnswers = [...answers, optIdx];
      setAnswers(nextAnswers);
      setPickedNow(null);
      if (idx + 1 >= questions.length) {
        setFinished(true);
      } else {
        setIdx(idx + 1);
      }
    }, 520);
  };

  if (finished) {
    return (
      <div className="space-y-4">
        <div
          className={`rounded-2xl border p-4 text-center ${
            passed
              ? 'border-[#A7F3D0] bg-[#ECFDF5] text-[#047857]'
              : 'border-[#FECDD3] bg-[#FFF1F2] text-[#BE123C]'
          }`}
        >
          <div className="mx-auto mb-2 flex h-11 w-11 items-center justify-center rounded-full bg-white shadow-2xs">
            {passed ? (
              <CheckCircle2 className="h-6 w-6 text-[#10B981]" />
            ) : (
              <XCircle className="h-6 w-6 text-[#E11D48]" />
            )}
          </div>
          <p className="font-mono text-xs font-bold uppercase tracking-widest">
            {passed
              ? lang === 'id' ? 'LULUS' : 'PASSED'
              : lang === 'id' ? 'BELUM LULUS' : 'NOT PASSED'}{' '}
            · {score}/{questions.length}
          </p>
          <p className="mt-1 text-xs text-[#3F3F46]">
            {lang === 'id'
              ? `Syarat kelulusan: minimal benar ${passMin} dari ${questions.length} soal.`
              : `Passing requirement: at least ${passMin} of ${questions.length} correct.`}
          </p>
        </div>

        {/* Full Answer-Key Review */}
        <div className="max-h-60 space-y-2 overflow-y-auto pr-1">
          {questions.map((q, qi) => {
            const wasRight = answers[qi] === q.correctIndex;
            return (
              <div
                key={q.id}
                className="rounded-xl border border-[#E8E4DC] bg-[#FAF8F5] p-3 text-xs"
              >
                <div className="flex items-start justify-between gap-2">
                  <p className="font-semibold text-[#18181B]">
                    {qi + 1}. {q.prompt[lang]}
                  </p>
                  <span
                    className={`shrink-0 rounded-md px-1.5 py-0.5 font-mono text-[10px] font-bold ${
                      wasRight ? 'bg-[#D1FAE5] text-[#047857]' : 'bg-[#FFE4E6] text-[#BE123C]'
                    }`}
                  >
                    {wasRight ? 'OK' : 'X'}
                  </span>
                </div>
                <p className="mt-1 text-[11px] font-medium text-[#059669]">
                  {lang === 'id' ? 'Kunci: ' : 'Key: '}
                  {q.options[q.correctIndex][lang]}
                </p>
                <p className="mt-0.5 text-[11px] text-[#71717A]">{q.explanation[lang]}</p>
              </div>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() =>
            onComplete({
              requestId: request.id,
              kind: request.kind,
              passed,
              score,
              maxScore: questions.length,
              summary: {
                id: `${passed ? 'LULUS' : 'BELUM LULUS'} · Skor ${score}/${questions.length}.`,
                en: `${passed ? 'PASSED' : 'FAILED'} · Score ${score}/${questions.length}.`,
              },
            })
          }
          className="w-full rounded-2xl bg-[#18181B] py-3.5 text-sm font-bold text-white transition hover:bg-[#27272A]"
        >
          {lang === 'id' ? 'Selesai & Simpan Hasil' : 'Finish & Apply Result'}
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Progress */}
      <div className="flex items-center justify-between text-xs">
        <span className="font-mono font-bold text-[#71717A]">
          {lang === 'id' ? `SOAL ${idx + 1} DARI ${questions.length}` : `QUESTION ${idx + 1} OF ${questions.length}`}
        </span>
        <span className="rounded-full bg-[#F4F1EA] px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#52525B]">
          {lang === 'id' ? `Minimal ${passMin} benar` : `Need ${passMin}+ correct`}
        </span>
      </div>
      <div className="h-2 w-full overflow-hidden rounded-full bg-[#F4F1EA]">
        <div
          className="h-full rounded-full bg-[#3B82F6] transition-all duration-300"
          style={{ width: `${((idx + 1) / questions.length) * 100}%` }}
        />
      </div>

      {/* Question Card */}
      {isChatSkin ? (
        <div className="rounded-2xl border border-[#A7F3D0] bg-[#ECFDF5]/60 p-4">
          <div className="mb-1.5 flex items-center gap-1.5 text-[11px] font-bold text-[#047857]">
            <MessageCircleWarning className="h-3.5 w-3.5" />
            <span>{current.sender ?? 'Grup Keluarga Besar'}</span>
          </div>
          <p className="rounded-xl bg-white p-3 text-sm leading-relaxed text-[#18181B] shadow-2xs">
            {current.prompt[lang]}
          </p>
        </div>
      ) : (
        <div className="rounded-2xl border border-[#E8E4DC] bg-[#FAF8F5] p-4">
          <p className="font-display text-base font-bold leading-snug text-[#18181B]">
            {current.prompt[lang]}
          </p>
        </div>
      )}

      {/* A-D Options */}
      <div className="space-y-2.5">
        {current.options.map((opt, oi) => {
          const letters = ['A', 'B', 'C', 'D'];
          const isPicked = pickedNow === oi;
          const isRight = oi === current.correctIndex;
          const highlight =
            pickedNow === null
              ? 'border-[#E8E4DC] bg-white hover:border-[#3B82F6] hover:bg-[#EFF6FF]/40'
              : isPicked && isRight
              ? 'border-[#10B981] bg-[#ECFDF5]'
              : isPicked && !isRight
              ? 'border-[#FF6B6B] bg-[#FFF1F2]'
              : isRight
              ? 'border-[#10B981] bg-[#ECFDF5]/60'
              : 'border-[#E8E4DC] bg-white opacity-55';

          return (
            <motion.button
              key={oi}
              whileTap={{ scale: 0.99 }}
              type="button"
              disabled={pickedNow !== null}
              onClick={() => handlePick(oi)}
              className={`flex w-full items-start gap-3 rounded-2xl border-[1.5px] p-3.5 text-left transition ${highlight}`}
            >
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#F4F1EA] font-mono text-xs font-bold text-[#18181B]">
                {letters[oi]}
              </span>
              <span className="text-sm font-medium leading-snug text-[#18181B]">{opt[lang]}</span>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
