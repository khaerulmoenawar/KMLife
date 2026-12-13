import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Atmosphere } from '@/types/story';
import { SharedLifeSummary } from '@/life/types';
import { decodeSharedLife } from '@/life/socialAndDaily';
import { useGameStore } from '@/store/useGameStore';
import {
  decodeChallengeFromSearch,
  decodeCustomScenarioFromHash,
} from '@/engine/urlCodec';
import { AmbientBackdrop } from '@/components/AmbientBackdrop';
import { TopNav } from '@/components/TopNav';
import { HomeLanding } from '@/components/HomeLanding';
import { CharacterCreator } from '@/components/CharacterCreator';
import { StoryStage } from '@/components/StoryStage';
import { EndingChronicle } from '@/components/EndingChronicle';
import { ScenarioStudio } from '@/components/ScenarioStudio';
import { SlideOverDrawers } from '@/components/SlideOverDrawers';
import { QuestModal } from '@/components/QuestModal';
import { ErrorBoundary } from '@/components/ErrorBoundary';
import { LifeSetupWizard } from '@/components/life/LifeSetupWizard';
import { LifeShell } from '@/components/life/LifeShell';
import { CompareLifeModal } from '@/components/life/CompareLifeModal';
import { AccountModal } from '@/components/AccountModal';
import { useLifeStore } from '@/life/useLifeStore';
import { useAccountStore } from '@/store/useAccountStore';
import {
  APP_SCROLL_CONTAINER_ID,
  installIosPullToRefreshGuard,
  scrollAppToTop,
} from '@/lib/scroll';

export function App() {
  const view = useGameStore((s) => s.view);
  const lang = useGameStore((s) => s.lang);
  const toggleMute = useGameStore((s) => s.toggleMute);
  const setCustomScenario = useGameStore((s) => s.setCustomScenario);
  const setIncomingChallenge = useGameStore((s) => s.setIncomingChallenge);
  const setView = useGameStore((s) => s.setView);
  const hydrateFromCloud = useGameStore((s) => s.hydrateFromCloud);
  const getActiveScenario = useGameStore((s) => s.getActiveScenario);
  const activeRun = useGameStore((s) => s.activeRun);
  const startNewLife = useLifeStore((s) => s.startNewLife);
  const restoreAccountSession = useAccountStore((s) => s.restoreSession);

  const [atmosphere, setAtmosphere] = useState<Atmosphere>('amber');
  const [urgentPulse, setUrgentPulse] = useState(false);
  const [sharedFriendLife, setSharedFriendLife] = useState<SharedLifeSummary | null>(null);

  useEffect(() => {
    void hydrateFromCloud();
    void restoreAccountSession();
  }, [hydrateFromCloud, restoreAccountSession]);

  useEffect(() => {
    return installIosPullToRefreshGuard();
  }, []);

  useEffect(() => {
    const checkUrlLinks = () => {
      const custom = decodeCustomScenarioFromHash(window.location.hash);
      if (custom) {
        setCustomScenario(custom);
        setView('home');
      }
      const challenge = decodeChallengeFromSearch(window.location.search);
      if (challenge) {
        setIncomingChallenge(challenge);
        setView('home');
      }
      const params = new URLSearchParams(window.location.search);
      const lifeToken = params.get('life');
      if (lifeToken) {
        const decoded = decodeSharedLife(lifeToken);
        if (decoded) {
          setSharedFriendLife(decoded);
        }
      }
    };

    checkUrlLinks();
    window.addEventListener('hashchange', checkUrlLinks);
    return () => window.removeEventListener('hashchange', checkUrlLinks);
  }, [setCustomScenario, setIncomingChallenge, setView]);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    scrollAppToTop();
    setUrgentPulse(false);
    if (view === 'home' || view === 'creator' || view === 'life_setup' || view === 'life_play') {
      setAtmosphere('amber');
    } else if (view === 'studio') {
      setAtmosphere('indigo');
    } else if (view === 'ending' && activeRun?.completedEndingId) {
      const sc = getActiveScenario();
      const end = sc?.endings[activeRun.completedEndingId];
      if (end) setAtmosphere(end.atmosphere);
    }
  }, [view, activeRun?.completedEndingId, getActiveScenario]);

  // Silent 'M' mute toggle (no visible shortcut banner anywhere)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }
      if (e.key === 'm' || e.key === 'M') {
        e.preventDefault();
        toggleMute();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [toggleMute]);

  const handleAtmosphereChange = useCallback((mood: Atmosphere) => {
    setAtmosphere(mood);
  }, []);

  const handleUrgencyChange = useCallback((urgent: boolean) => {
    setUrgentPulse(urgent);
  }, []);

  return (
    <ErrorBoundary>
      <MotionConfig reducedMotion="user">
        <AmbientBackdrop atmosphere={atmosphere} urgentPulse={urgentPulse} />
        <div id={APP_SCROLL_CONTAINER_ID} className="relative z-10 text-[#18181B]">
          <div className="relative flex min-h-dvh flex-col">
            <TopNav />

            {view === 'home' && <HomeLanding />}
            {view === 'life_setup' && (
              <LifeSetupWizard
                lang={lang}
                onBack={() => setView('home')}
                onStart={(cfg) => {
                  startNewLife(cfg);
                  setView('life_play');
                }}
              />
            )}
            {view === 'life_play' && (
              <LifeShell
                lang={lang}
                onRequestNewLife={() => setView('life_setup')}
              />
            )}
            {view === 'creator' && <CharacterCreator />}
            {view === 'play' && (
              <StoryStage
                onAtmosphereChange={handleAtmosphereChange}
                onUrgencyChange={handleUrgencyChange}
              />
            )}
            {view === 'ending' && <EndingChronicle />}
            {view === 'studio' && <ScenarioStudio />}

            {/* Clean uncluttered bottom stage (zero keyboard shortcut hints) */}
            {view !== 'play' && view !== 'life_play' && (
              <footer className="relative z-10 border-t border-[#E8E4DC] bg-[#FAF8F5]/80 py-5 text-center">
                <p className="font-mono text-[11px] font-medium tracking-[0.12em] text-[#71717A] uppercase">
                  ItsLife by KM ·{' '}
                  {lang === 'id'
                    ? 'Hidup cuma sekali, kecuali di sini.'
                    : 'You only live once, except right here.'}
                </p>
              </footer>
            )}
          </div>
        </div>

        <SlideOverDrawers />
        <QuestModal />
        <AccountModal />

        {sharedFriendLife && (
          <CompareLifeModal
            friendLife={sharedFriendLife}
            lang={lang}
            onClose={() => setSharedFriendLife(null)}
            onStartNewLife={() => setView('life_setup')}
          />
        )}
      </MotionConfig>
    </ErrorBoundary>
  );
}

export default App;
