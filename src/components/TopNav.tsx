import { motion } from 'framer-motion';
import {
  Archive,
  Award,
  BookOpen,
  Compass,
  History,
  PenTool,
  Sparkles,
  Users,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { useGameStore } from '@/store/useGameStore';
import { useLifeStore } from '@/life/useLifeStore';
import { UI } from '@/i18n/uiStrings';
import { soundEngine } from '@/engine/audio';
import { ItsLifeLogo } from './ItsLifeLogo';
import { CreatorBadge } from './CreatorBadge';

export function TopNav() {
  const lang = useGameStore((s) => s.lang);
  const setLang = useGameStore((s) => s.setLang);
  const muted = useGameStore((s) => s.muted);
  const toggleMute = useGameStore((s) => s.toggleMute);
  const view = useGameStore((s) => s.view);
  const setView = useGameStore((s) => s.setView);
  const activeRun = useGameStore((s) => s.activeRun);
  const setActiveDrawer = useGameStore((s) => s.setActiveDrawer);
  const unlockedEndings = useGameStore((s) => s.unlockedEndings);
  const setShortcutModal = useLifeStore((s) => s.setShortcutModal);
  const allUnlockedStamps = useLifeStore((s) => s.allUnlockedStamps);

  const totalUnlockedEndings = Object.values(unlockedEndings).reduce(
    (sum, list) => sum + list.length,
    0
  );

  const activeQuestCount = activeRun
    ? Object.values(activeRun.quests ?? {}).filter((q) => q.status === 'active')
        .length
    : 0;

  return (
    <header className="sticky top-0 z-30 w-full border-b border-[#E8E4DC] bg-[#FAF8F5]/88 backdrop-blur-xl">
      <div className="mx-auto flex h-15 max-w-5xl items-center justify-between gap-2 px-3.5 sm:px-6">
        {/* Brand mark + discreet By KM signature pill */}
        <div className="flex min-w-0 items-center gap-2.5">
          <button
            id="nav-brand-home"
            type="button"
            onClick={() => {
              soundEngine.playClick();
              setView('home');
            }}
            className="group flex min-w-0 shrink-0 items-center gap-2.5 text-left focus:outline-none"
            aria-label="ItsLife Home"
          >
            <ItsLifeLogo className="h-8 w-8 shrink-0 transition-transform duration-200 group-hover:scale-105 group-hover:-rotate-3" />
            <div className="flex flex-col">
              <span className="display-heading text-[19px] sm:text-[21px] font-extrabold tracking-tight text-[#18181B] leading-none">
                Its<span className="text-[#FF6B6B]">Life</span>
              </span>
              <span className="meta-label hidden text-[9px] font-semibold text-[#71717A] sm:block mt-0.5">
                {UI.brandTagline[lang]}
              </span>
            </div>
          </button>

          <div
            className={
              view === 'play' || view === 'life_play'
                ? 'hidden md:flex shrink-0'
                : 'hidden sm:flex shrink-0'
            }
          >
            <CreatorBadge variant="compact" />
          </div>
        </div>

        {/* Right Controls */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* Life Sandbox quick buttons */}
          {view === 'life_play' && (
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setShortcutModal('stamps')}
                className="flex h-8.5 items-center gap-1 rounded-xl border border-[#FDE68A] bg-[#FFFBEB] px-2.5 text-xs font-bold text-[#B45309]"
                aria-label="Stamps"
              >
                <Award className="h-3.5 w-3.5 text-[#F59E0B]" />
                <span className="font-mono text-[11px]">{allUnlockedStamps.length}</span>
              </button>
              <button
                type="button"
                onClick={() => setShortcutModal('history')}
                className="hidden sm:flex h-8.5 items-center gap-1 rounded-xl border border-[#E8E4DC] bg-white px-2.5 text-xs font-semibold text-[#52525B]"
                aria-label="History"
              >
                <History className="h-3.5 w-3.5" />
                <span className="hidden md:inline">{lang === 'id' ? 'Riwayat' : 'History'}</span>
              </button>
            </div>
          )}

          {/* Play-stage quick drawer buttons */}
          {view === 'play' && activeRun && (
            <div className="flex items-center gap-1.5">
              {activeRun.mode === 'main' && (
                <button
                  id="btn-drawer-quests"
                  type="button"
                  onClick={() => setActiveDrawer('quests')}
                  className="flex h-8.5 items-center gap-1.5 rounded-xl border border-[#BFDBFE] bg-[#EFF6FF] px-2.5 text-xs font-semibold text-[#1D4ED8] shadow-2xs transition hover:border-[#3B82F6]/60 hover:bg-[#DBEAFE]"
                  aria-label={UI.drawerQuests[lang]}
                >
                  <Compass className="h-3.5 w-3.5 text-[#3B82F6]" />
                  <span className="hidden sm:inline">{UI.drawerQuests[lang]}</span>
                  {activeQuestCount > 0 && (
                    <span className="font-mono text-[11px] font-bold text-[#1D4ED8]">
                      {activeQuestCount}
                    </span>
                  )}
                </button>
              )}

              {activeRun.mode === 'main' && (
                <button
                  id="btn-drawer-people"
                  type="button"
                  onClick={() => setActiveDrawer('people')}
                  className="hidden sm:flex h-8.5 items-center gap-1.5 rounded-xl border border-[#FECDD3] bg-[#FFF1F2] px-2.5 text-xs font-semibold text-[#E11D48] shadow-2xs transition hover:border-[#FF6B6B]/60 hover:bg-[#FFE4E6]"
                  aria-label={UI.drawerPeople[lang]}
                >
                  <Users className="h-3.5 w-3.5 text-[#FF6B6B]" />
                  <span className="hidden md:inline">{UI.drawerPeople[lang]}</span>
                </button>
              )}

              <button
                id="btn-drawer-keepsakes"
                type="button"
                onClick={() => setActiveDrawer('keepsakes')}
                className="relative flex h-8.5 items-center gap-1.5 rounded-xl border border-[#FDE68A] bg-[#FFFBEB] px-2.5 text-xs font-semibold text-[#B45309] shadow-2xs transition hover:border-[#F59E0B]/60 hover:bg-[#FEF3C7]"
                aria-label={UI.drawerKeepsakes[lang]}
              >
                <Sparkles className="h-3.5 w-3.5 text-[#F59E0B]" />
                <span className="hidden lg:inline">{UI.drawerKeepsakes[lang]}</span>
                {activeRun.keepsakeIds.length > 0 && (
                  <span className="font-mono text-[11px] font-bold text-[#B45309]">
                    {activeRun.keepsakeIds.length}
                  </span>
                )}
              </button>

              <button
                id="btn-drawer-log"
                type="button"
                onClick={() => setActiveDrawer('log')}
                className="flex h-8.5 items-center gap-1.5 rounded-xl border border-[#E8E4DC] bg-white px-2.5 text-xs font-semibold text-[#3F3F46] shadow-2xs transition hover:border-[#D4CEC2] hover:text-[#18181B]"
                aria-label={UI.drawerLog[lang]}
              >
                <BookOpen className="h-3.5 w-3.5 text-[#3B82F6]" />
                <span className="hidden lg:inline">{UI.drawerLog[lang]}</span>
              </button>
            </div>
          )}

          {/* Home / Studio quick link */}
          {view !== 'play' && view !== 'life_play' && (
            <button
              id="nav-studio-btn"
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setView(view === 'studio' ? 'home' : 'studio');
              }}
              className={`flex h-8.5 items-center gap-1.5 rounded-xl border px-2.5 sm:px-3 text-xs font-semibold shadow-2xs transition ${
                view === 'studio'
                  ? 'border-[#C4B5FD] bg-[#F5F3FF] text-[#6D28D9]'
                  : 'border-[#E8E4DC] bg-white text-[#3F3F46] hover:border-[#C4B5FD] hover:bg-[#F5F3FF]/60 hover:text-[#6D28D9]'
              }`}
            >
              {view === 'studio' ? (
                <Compass className="h-3.5 w-3.5 text-[#8B5CF6]" />
              ) : (
                <PenTool className="h-3.5 w-3.5 text-[#8B5CF6]" />
              )}
              <span className="hidden sm:inline">
                {view === 'studio' ? UI.backHome[lang] : UI.studioCta[lang]}
              </span>
            </button>
          )}

          {/* Archive drawer */}
          <button
            id="nav-archive-btn"
            type="button"
            onClick={() => setActiveDrawer('archive')}
            className={`${
              view === 'play' || view === 'life_play' ? 'hidden md:flex' : 'flex'
            } h-8.5 items-center gap-1.5 rounded-xl border border-[#E8E4DC] bg-white px-2.5 sm:px-3 text-xs font-semibold text-[#3F3F46] shadow-2xs transition hover:border-[#D4CEC2] hover:text-[#18181B]`}
            aria-label={UI.archiveCta[lang]}
          >
            <Archive className="h-3.5 w-3.5 text-[#F59E0B]" />
            <span className="hidden md:inline">{UI.archiveCta[lang]}</span>
            {totalUnlockedEndings > 0 && (
              <span className="rounded-md bg-[#FFFBEB] px-1.5 py-0.5 font-mono text-[10px] font-bold text-[#B45309]">
                {totalUnlockedEndings}
              </span>
            )}
          </button>

          {/* Bilingual ID / EN Segmented Control */}
          <div
            role="group"
            aria-label="Language"
            className="relative flex h-8.5 items-center rounded-xl border border-[#E8E4DC] bg-[#F3EFE8] p-0.5"
          >
            {(['id', 'en'] as const).map((code) => {
              const active = lang === code;
              return (
                <button
                  key={code}
                  id={`lang-toggle-${code}`}
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    setLang(code);
                  }}
                  className={`relative z-10 px-2.5 py-1 font-mono text-[11px] font-semibold uppercase transition-colors ${
                    active
                      ? 'text-[#18181B]'
                      : 'text-[#71717A] hover:text-[#18181B]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="lang-pill"
                      className="absolute inset-0 -z-10 rounded-[9px] bg-white shadow-xs border border-[#E8E4DC]/80"
                      transition={{ type: 'spring', stiffness: 460, damping: 32 }}
                    />
                  )}
                  {code}
                </button>
              );
            })}
          </div>

          {/* Audio toggle */}
          <button
            id="nav-audio-toggle"
            type="button"
            onClick={toggleMute}
            aria-label={muted ? UI.soundOff[lang] : UI.soundOn[lang]}
            className={`flex h-8.5 w-8.5 items-center justify-center rounded-xl border shadow-2xs transition ${
              muted
                ? 'border-[#E8E4DC] bg-[#F3EFE8] text-[#71717A]'
                : 'border-[#A7F3D0] bg-[#ECFDF5] text-[#059669] hover:bg-[#D1FAE5]'
            }`}
          >
            {muted ? (
              <VolumeX className="h-3.5 w-3.5" />
            ) : (
              <Volume2 className="h-3.5 w-3.5" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
