import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MessageSquareQuote, Send } from 'lucide-react';
import { GhostEcho, Language } from '@/types/story';
import { fetchGhostEchoes, submitGhostEcho } from '@/lib/supabase';
import { UI } from '@/i18n/uiStrings';
import { useGameStore } from '@/store/useGameStore';
import { soundEngine } from '@/engine/audio';

interface GhostEchoStripProps {
  scenarioId: string;
  nodeId: string;
  lang: Language;
}

export function GhostEchoStrip({
  scenarioId,
  nodeId,
  lang,
}: GhostEchoStripProps) {
  const playerName = useGameStore((s) => s.playerName);
  const [echoes, setEchoes] = useState<GhostEcho[]>([]);
  const [composerOpen, setComposerOpen] = useState(false);
  const [draft, setDraft] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);

  useEffect(() => {
    let mounted = true;
    setComposerOpen(false);
    setDraft('');
    setSubmitted(false);
    void fetchGhostEchoes(scenarioId, nodeId).then((items) => {
      if (mounted) setEchoes(items);
    });
    return () => {
      mounted = false;
    };
  }, [scenarioId, nodeId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (sending || draft.trim().length < 4) return;
    setSending(true);
    const res = await submitGhostEcho({
      scenarioId,
      nodeId,
      message: draft,
      authorTag: playerName || (lang === 'id' ? 'Pejalan' : 'Traveler'),
      lang,
    });
    setSending(false);
    if (res.ok && res.echo) {
      soundEngine.playMemoryUnlock();
      setEchoes((prev) => [res.echo!, ...prev.slice(0, 3)]);
      setDraft('');
      setSubmitted(true);
      setComposerOpen(false);
    }
  };

  return (
    <div className="mt-6 rounded-2xl border border-[#EDE9FE] bg-[#FAF8FF] p-4">
      <div className="flex items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-2 text-[#6D28D9]">
          <MessageSquareQuote className="h-3.5 w-3.5 text-[#8B5CF6]" />
          <span className="meta-label text-[10px] font-bold">
            {UI.ghostEchoTitle[lang]}
          </span>
        </div>

        {!submitted && (
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              setComposerOpen((o) => !o);
            }}
            className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#7C3AED] hover:text-[#5B21B6] transition"
          >
            {composerOpen
              ? lang === 'id'
                ? 'Tutup'
                : 'Close'
              : `+ ${UI.sendEcho[lang]}`}
          </button>
        )}
      </div>

      {echoes.length > 0 ? (
        <div className="space-y-2.5">
          {echoes.slice(0, 2).map((echo) => (
            <div
              key={echo.id}
              className="flex flex-col gap-0.5 border-l-2 border-[#DDD6FE] pl-3"
            >
              <p className="text-xs sm:text-[13px] italic text-[#3F3F46] leading-relaxed">
                “{echo.message}”
              </p>
              <span className="font-mono text-[10px] text-[#71717A]">
                — {echo.authorTag}
              </span>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-xs text-[#71717A] italic">
          {lang === 'id'
            ? 'Belum ada catatan di persimpangan ini.'
            : 'No reflections left at this crossroads yet.'}
        </p>
      )}

      <AnimatePresence>
        {composerOpen && (
          <motion.form
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            onSubmit={handleSubmit}
            className="overflow-hidden pt-3"
          >
            <div className="flex gap-2">
              <input
                type="text"
                maxLength={140}
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder={UI.leaveEchoPlaceholder[lang]}
                className="flex-1 rounded-xl border border-[#DDD6FE] bg-white px-3 py-2 text-xs text-[#18181B] placeholder-[#A1A1AA] focus:border-[#8B5CF6] focus:outline-none"
              />
              <button
                type="submit"
                disabled={sending || draft.trim().length < 4}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#8B5CF6] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-[#7C3AED] disabled:opacity-40"
              >
                <Send className="h-3.5 w-3.5" />
              </button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>

      {submitted && (
        <p className="mt-2.5 font-mono text-[10px] font-semibold text-[#059669]">
          {UI.echoSent[lang]}
        </p>
      )}
    </div>
  );
}
