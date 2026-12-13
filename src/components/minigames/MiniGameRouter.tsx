import { createPortal } from 'react-dom';
import { motion } from 'framer-motion';
import { Gamepad2, X } from 'lucide-react';
import { Language } from '@/types/story';
import { LifeState, MiniGameResult } from '@/life/types';
import { BucketAllocatorGame } from './BucketAllocatorGame';
import { QuizExamGame } from './QuizExamGame';
import { TugOfWarGame } from './TugOfWarGame';
import { SimSCurveGame } from './SimSCurveGame';
import { TicketWarGame } from './TicketWarGame';
import { SalaryNegotiationGame } from './SalaryNegotiationGame';
import { DebugDeployGame } from './DebugDeployGame';
import { OrderPackingGame } from './OrderPackingGame';

interface Props {
  life: LifeState;
  lang: Language;
  onComplete: (res: MiniGameResult) => void;
  onClose?: () => void;
}

export function MiniGameRouter({ life, lang, onComplete, onClose }: Props) {
  const req = life.activeMiniGame;
  if (!req || typeof document === 'undefined') return null;

  const canClose = req.kind === 'pro_cert_exam' || req.kind === 'salary_nego';

  const renderBody = () => {
    switch (req.kind) {
      case 'bucket_allocator':
        return <BucketAllocatorGame request={req} lang={lang} onComplete={onComplete} />;
      case 'tug_of_war':
        return <TugOfWarGame request={req} lang={lang} onComplete={onComplete} />;
      case 'sim_scurve':
        return <SimSCurveGame request={req} lang={lang} onComplete={onComplete} />;
      case 'ticket_war':
        return <TicketWarGame request={req} lang={lang} onComplete={onComplete} />;
      case 'salary_nego':
        return (
          <SalaryNegotiationGame
            request={req}
            lang={lang}
            negotiationLevel={life.skills.negotiation.level}
            hasSilverTongue={life.traits.includes('silver_tongued')}
            onComplete={onComplete}
          />
        );
      case 'debug_deploy':
        return (
          <DebugDeployGame
            request={req}
            lang={lang}
            craftLevel={life.skills.craft.level}
            onComplete={onComplete}
          />
        );
      case 'order_packing':
        return (
          <OrderPackingGame
            request={req}
            lang={lang}
            businessLevel={life.skills.business.level}
            onComplete={onComplete}
          />
        );
      default:
        return <QuizExamGame request={req} lang={lang} onComplete={onComplete} />;
    }
  };

  return createPortal(
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-[#18181B]/45 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label={req.title[lang]}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="w-full max-w-lg max-h-[90dvh] overflow-y-auto overscroll-contain rounded-3xl border-[1.5px] border-[#E8E4DC] bg-white p-5 sm:p-6 shadow-2xl"
      >
        <div className="mb-4 flex items-start justify-between gap-3 border-b border-[#F4F1EA] pb-3.5">
          <div className="flex items-start gap-2.5">
            <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#FFFBEB] text-[#D97706] border border-[#FDE68A]">
              <Gamepad2 className="h-4.5 w-4.5" />
            </div>
            <div>
              <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#D97706]">
                {lang === 'id' ? 'TANTANGAN INTERAKTIF' : 'INTERACTIVE CHALLENGE'}
              </p>
              <h3 className="font-display text-lg font-extrabold text-[#18181B]">
                {req.title[lang]}
              </h3>
              {req.subtitle && (
                <p className="mt-0.5 text-xs text-[#71717A]">{req.subtitle[lang]}</p>
              )}
            </div>
          </div>
          {canClose && onClose && (
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl p-1.5 text-[#71717A] hover:bg-[#FAF8F5] hover:text-[#18181B]"
              aria-label="Close"
            >
              <X className="h-4.5 w-4.5" />
            </button>
          )}
        </div>

        {renderBody()}
      </motion.div>
    </div>,
    document.body
  );
}
