import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Activity,
  Briefcase,
  FastForward,
  FileText,
  Home,
  MessageSquareText,
  Plus,
  Users,
  Wallet,
} from 'lucide-react';
import { Language } from '@/types/story';
import { LifeTabId } from '@/life/types';
import { useLifeStore } from '@/life/useLifeStore';
import { getEraForYear } from '@/life/format';
import { LifeHomeTab } from './LifeHomeTab';
import { ActivitiesTab } from './ActivitiesTab';
import { PeopleTab } from './PeopleTab';
import { WorkTab } from './WorkTab';
import { AssetsTab } from './AssetsTab';
import { LifeEventModal } from './LifeEventModal';
import { LifeShortcutsModals } from './LifeShortcutsModals';
import { LifeRecapView } from './LifeRecapView';
import { MiniGameRouter } from '@/components/minigames/MiniGameRouter';

interface Props {
  lang: Language;
  onRequestNewLife: () => void;
}

export function LifeShell({ lang, onRequestNewLife }: Props) {
  const life = useLifeStore((s) => s.life);
  const activeTab = useLifeStore((s) => s.activeTab);
  const setActiveTab = useLifeStore((s) => s.setActiveTab);
  const showRecap = useLifeStore((s) => s.showRecap);
  const setShowRecap = useLifeStore((s) => s.setShowRecap);
  const ageUp = useLifeStore((s) => s.ageUp);
  const skipYears = useLifeStore((s) => s.skipYears);
  const openNextEvent = useLifeStore((s) => s.openNextEvent);
  const completeMiniGame = useLifeStore((s) => s.completeMiniGame);
  const abandonMiniGame = useLifeStore((s) => s.abandonMiniGame);
  const toast = useLifeStore((s) => s.toast);
  const clearToast = useLifeStore((s) => s.clearToast);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(clearToast, 3200);
    return () => window.clearTimeout(t);
  }, [toast, clearToast]);

  if (!life) return null;

  const era = getEraForYear(life.currentYear);
  const pendingEvents = life.eventQueue.length;

  const tabs: { id: LifeTabId; icon: typeof Home; idL: string; enL: string }[] = [
    { id: 'life', icon: FileText, idL: 'HIDUP', enL: 'LIFE' },
    { id: 'activities', icon: Activity, idL: 'AKTIVITAS', enL: 'ACTIVITY' },
    { id: 'people', icon: Users, idL: 'ORANG', enL: 'PEOPLE' },
    { id: 'work', icon: Briefcase, idL: 'KERJA', enL: 'WORK' },
    { id: 'assets', icon: Wallet, idL: 'ASET', enL: 'ASSETS' },
  ];

  return (
    <main className="relative z-10 mx-auto w-full max-w-2xl flex-1 px-4 pt-4 pb-40 sm:px-6">
      {/* Subtle Era & Run Header Strip */}
      <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 font-mono text-[10px] font-extrabold uppercase tracking-wider text-[#71717A]">
          <span className="rounded-lg border border-[#E8E4DC] bg-white px-2 py-0.5 text-[#18181B]">
            {lang === 'id' ? `HIDUP KE-${life.runNumber}` : `LIFE #${life.runNumber}`}
          </span>
          <span>{life.currentYear}</span>
          <span>·</span>
          <span className="text-[#D97706]">{era.label[lang]}</span>
          {life.generation >= 2 && (
            <span className="rounded-lg bg-[#F5F3FF] px-2 py-0.5 text-[#6D28D9]">
              GEN {life.generation}
            </span>
          )}
        </div>

        {(life.pinjolDebt > 0 || life.primary.health < 35) && !life.isDead && (
          <span className="rounded-lg bg-[#FFE4E6] px-2 py-0.5 font-mono text-[10px] font-extrabold text-[#BE123C]">
            SIAGA
          </span>
        )}
      </div>

      {/* Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className={`mb-3 rounded-2xl border px-4 py-2.5 text-xs font-bold shadow-xs ${
              toast.tone === 'warn'
                ? 'border-[#FECDD3] bg-[#FFF1F2] text-[#BE123C]'
                : toast.tone === 'success'
                ? 'border-[#A7F3D0] bg-[#ECFDF5] text-[#047857]'
                : 'border-[#BFDBFE] bg-[#EFF6FF] text-[#1D4ED8]'
            }`}
          >
            {lang === 'id' ? toast.textId : toast.textEn}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content: Recap OR Active Tab */}
      {showRecap ? (
        <LifeRecapView life={life} lang={lang} onStartNewLife={onRequestNewLife} />
      ) : (
        <>
          {activeTab === 'life' && <LifeHomeTab life={life} lang={lang} />}
          {activeTab === 'activities' && <ActivitiesTab life={life} lang={lang} />}
          {activeTab === 'people' && <PeopleTab life={life} lang={lang} />}
          {activeTab === 'work' && <WorkTab life={life} lang={lang} />}
          {activeTab === 'assets' && <AssetsTab life={life} lang={lang} />}
        </>
      )}

      {/* Fixed Bottom Action Dock + 5-Tab Bar (Zero keyboard shortcut cheat-sheet text!) */}
      {!showRecap && (
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#E8E4DC] bg-[#FAF8F5]/95 backdrop-blur-md">
          <div className="mx-auto max-w-2xl px-4 pt-2.5 pb-[max(0.65rem,env(safe-area-inset-bottom))]">
            {/* Primary Year Action Row */}
            <div className="mb-2.5 flex items-center gap-2">
              {life.isDead ? (
                <button
                  id="btn-dock-recap"
                  type="button"
                  onClick={() => setShowRecap(true)}
                  className="w-full rounded-2xl bg-[#18181B] py-3 text-xs font-extrabold uppercase tracking-wider text-white shadow-sm"
                >
                  {lang === 'id'
                    ? `Buka Arsip ${life.birthYear}–${life.currentYear}`
                    : `Open Archive ${life.birthYear}–${life.currentYear}`}
                </button>
              ) : pendingEvents > 0 ? (
                <button
                  id="btn-answer-event"
                  type="button"
                  onClick={openNextEvent}
                  className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#18181B] py-3 text-xs font-extrabold uppercase tracking-wider text-white shadow-sm hover:bg-[#27272A]"
                >
                  <MessageSquareText className="h-4 w-4 text-[#F59E0B]" />
                  {lang === 'id'
                    ? `Jawab Kejadian (${pendingEvents})`
                    : `Respond to Event (${pendingEvents})`}
                </button>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={() => setActiveTab('activities')}
                    className="relative rounded-2xl border border-[#E8E4DC] bg-white px-4 py-3 text-xs font-extrabold text-[#18181B] hover:border-[#18181B]"
                  >
                    {lang === 'id' ? 'Gaya Hidup' : 'Lifestyle'}
                    {!life.sportDoneThisYear && (
                      <span className="absolute -top-1 -right-1 h-2.5 w-2.5 rounded-full bg-[#FF6B6B]" />
                    )}
                  </button>

                  <button
                    id="btn-age-up"
                    type="button"
                    onClick={ageUp}
                    className="flex flex-1 items-center justify-center gap-1.5 rounded-2xl bg-[#FF6B6B] py-3 font-display text-sm font-extrabold text-white shadow-sm transition hover:bg-[#E11D48] active:scale-[0.99]"
                  >
                    <Plus className="h-4 w-4 stroke-[2.75]" />
                    {lang === 'id' ? `UMUR +1 (Ke ${life.age + 1})` : `AGE UP +1 (To ${life.age + 1})`}
                  </button>

                  {life.retired && (
                    <button
                      id="btn-skip-years"
                      type="button"
                      onClick={skipYears}
                      className="inline-flex items-center gap-1 rounded-2xl border border-[#FDE68A] bg-[#FFFBEB] px-3.5 py-3 text-xs font-extrabold text-[#B45309] hover:bg-[#FEF3C7]"
                    >
                      {lang === 'id' ? 'Loncat' : 'Skip'}
                      <FastForward className="h-3.5 w-3.5" />
                    </button>
                  )}
                </>
              )}
            </div>

            {/* 5 Persistent Sandbox Tabs */}
            <nav aria-label="Primary sandbox navigation" className="grid grid-cols-5 gap-1">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    id={`tab-life-${tab.id}`}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex flex-col items-center justify-center gap-0.5 rounded-xl py-2 transition ${
                      active
                        ? 'bg-[#18181B] text-white shadow-2xs'
                        : 'text-[#52525B] hover:bg-white hover:text-[#18181B]'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    <span className="font-mono text-[9px] font-extrabold tracking-wider">
                      {lang === 'id' ? tab.idL : tab.enL}
                    </span>
                  </button>
                );
              })}
            </nav>
          </div>
        </div>
      )}

      {/* Modals */}
      <LifeEventModal life={life} lang={lang} />
      <MiniGameRouter
        life={life}
        lang={lang}
        onComplete={completeMiniGame}
        onClose={abandonMiniGame}
      />
      <LifeShortcutsModals life={life} lang={lang} />
    </main>
  );
}
