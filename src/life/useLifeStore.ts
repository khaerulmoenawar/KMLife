import { create } from 'zustand';
import { createJSONStorage, persist, StateStorage } from 'zustand/middleware';
import {
  ArchivedLifeSummary,
  AutoInvestConfig,
  EventChoice,
  InsuranceTier,
  LifePerson,
  LifeSetupConfig,
  LifeState,
  LifeTabId,
  MiniGameResult,
  PetKind,
  SportId,
  WeeklySchedule,
} from './types';
import {
  addSkillXp,
  advanceOneYear,
  applyMiniGameResult,
  buildArchivedSummary,
  buildYearlyChecklist,
  continueAsHeir,
  createCheckpointSnapshot,
  createNewLife,
  makeProceduralAvatar,
  randomPersonName,
  resolveEventChoice,
  rewindToCheckpoint,
  skipQuietYears,
} from './engine';
import { clamp, computeNetWorth, formatIdr, hashStr, seededRand } from './format';
import {
  CAREER_TRACKS,
  INDEPENDENT_BUSINESSES,
  MINISTER_AGENDAS,
  SHADY_SHORTCUTS,
  SIDE_HUSTLES,
  WORK_MEMO_TEMPLATES,
} from './data/careersData';
import {
  computeKprMonthly,
  GADGETS_CATALOG,
  getInstrumentById,
  PROPERTIES_CATALOG,
  VEHICLES_CATALOG,
} from './data/assetsData';
import {
  CAMPUS_OPTIONS,
  INSURANCE_TIERS,
  LIFESTYLE_ACTIONS,
  PETS_CATALOG,
  PRO_CERTIFICATIONS,
  SMA_OPTIONS,
  SPORTS_CATALOG,
  UNIVERSITY_MAJORS,
} from './data/activitiesData';
import { getCityById, getCountryById } from './data/worldData';
import { evaluateNewStamps } from './data/stampsData';
import { soundEngine, triggerHaptic } from '@/engine/audio';
import { recordChoiceVote, recordEndingUnlock, syncCloudProfile } from '@/lib/supabase';

export type LifeShortcutModal = 'look' | 'stamps' | 'news' | 'move' | 'history' | 'diary' | 'status' | null;

const memFallback = new Map<string, string>();
const safeStorage: StateStorage = {
  getItem: (name) => {
    try {
      return window.localStorage.getItem(name);
    } catch {
      return memFallback.get(name) ?? null;
    }
  },
  setItem: (name, value) => {
    try {
      window.localStorage.setItem(name, value);
    } catch {
      memFallback.set(name, value);
    }
  },
  removeItem: (name) => {
    try {
      window.localStorage.removeItem(name);
    } catch {
      memFallback.delete(name);
    }
  },
};

export interface ToastNotice {
  id: number;
  textId: string;
  textEn: string;
  tone: 'success' | 'info' | 'warn';
}

interface LifeStoreState {
  life: LifeState | null;
  activeTab: LifeTabId;
  shortcutModal: LifeShortcutModal;
  showRecap: boolean;
  archivedLives: ArchivedLifeSummary[];
  allUnlockedStamps: string[];
  totalLivesStarted: number;
  toast: ToastNotice | null;

  // Navigation & UI
  setActiveTab: (tab: LifeTabId) => void;
  setShortcutModal: (m: LifeShortcutModal) => void;
  setShowRecap: (show: boolean) => void;
  clearToast: () => void;
  pushToast: (textId: string, textEn: string, tone?: 'success' | 'info' | 'warn') => void;

  // Core Life Loop
  startNewLife: (config: LifeSetupConfig) => void;
  ageUp: () => void;
  skipYears: () => void;
  openNextEvent: () => void;
  chooseEventOption: (choice: EventChoice) => Promise<void>;
  recordReflectiveRethink: () => void;
  dismissResolvedEvent: () => void;
  completeMiniGame: (result: MiniGameResult) => void;
  abandonMiniGame: () => void;

  // Legacy & Rewind
  rewindLife: (checkpointId: string) => void;
  continueWithHeir: (heirId: string, donateQuarter: boolean) => void;
  saveRealLifeAction: (value: string, ifThen: string) => void;

  // Tab 2: Activities
  chooseSchool: (schoolId: string, stage: 'sma' | 'uni', majorId?: string) => void;
  chooseEkskul: (ekskulId: string) => void;
  enrollS2: () => void;
  updateWeeklySchedule: (schedule: WeeklySchedule) => void;
  startSimExam: (licenseType: 'simC' | 'simA') => void;
  startProCertExam: (certId: 'toefl' | 'brevet_tax' | 'cloud_cert' | 'project_mgmt') => void;
  doSport: (sportId: SportId) => void;
  doLifestyleAction: (actionId: string) => void;
  setInsurance: (tier: InsuranceTier) => void;
  visitClinic: () => void;

  // Tab 3: People
  useTemuSapa: () => { matched: LifePerson | null };
  interactWithPerson: (personId: string, action: 'meet' | 'honest' | 'treat') => void;
  advancePartnerStage: () => void;
  haveChildWithPartner: () => void;
  adoptPet: (kind: PetKind, petName: string) => void;

  // Tab 4: Work
  applyForJob: (trackId: string) => void;
  resolveWorkMemo: (memoIdx: number, mode: 'skill' | 'reckless' | 'safe') => void;
  askForRaise: () => void;
  resignJob: () => void;
  runMinisterAgenda: (agendaId: string) => void;
  runSideHustle: (hustleId: string) => void;
  startIndependentBusiness: (businessId: string) => void;
  attemptShadyShortcut: (shortcutId: string) => void;

  // Tab 5: Assets
  buyInvestment: (instrumentId: string, amount: number) => void;
  sellInvestment: (instrumentId: string, amount: number) => void;
  updateAutoInvest: (cfg: AutoInvestConfig) => void;
  buyVehicle: (vehicleId: string) => void;
  buyProperty: (propertyId: string, mode: 'cash' | 'kpr') => void;
  buyGadget: (kind: 'phone' | 'laptop') => void;
  repayDebt: (kind: 'pinjol' | 'paylater', amount: number) => void;

  // Shortcuts
  moveToCity: (cityId: string) => void;
  moveToCountry: (countryId: string) => void;
}

function finalizeStamps(state: LifeState, prevAllStamps: string[]): { life: LifeState; allUnlockedStamps: string[] } {
  const newOnes = evaluateNewStamps(state);
  let nextLife = state;
  if (newOnes.length > 0) {
    soundEngine.playStamp();
    nextLife = {
      ...state,
      stamps: [...state.stamps, ...newOnes.map((s) => s.id)],
    };
  }
  const allUnlockedStamps = Array.from(new Set([...prevAllStamps, ...nextLife.stamps]));
  nextLife.yearlyChecklist = buildYearlyChecklist(nextLife);
  return { life: nextLife, allUnlockedStamps };
}

export const useLifeStore = create<LifeStoreState>()(
  persist(
    (set, get) => ({
      life: null,
      activeTab: 'life',
      shortcutModal: null,
      showRecap: false,
      archivedLives: [],
      allUnlockedStamps: [],
      totalLivesStarted: 0,
      toast: null,

      setActiveTab: (tab) => {
        soundEngine.playClick();
        set({ activeTab: tab });
      },

      setShortcutModal: (m) => {
        if (m) soundEngine.playCardSlide();
        set({ shortcutModal: m });
      },

      setShowRecap: (show) => set({ showRecap: show }),
      clearToast: () => set({ toast: null }),
      pushToast: (textId, textEn, tone = 'info') =>
        set({ toast: { id: Date.now(), textId, textEn, tone } }),

      startNewLife: (config) => {
        soundEngine.playMemoryUnlock();
        const runNumber = get().totalLivesStarted + 1;
        const fresh = createNewLife(config, runNumber);
        set({
          life: fresh,
          activeTab: 'life',
          shortcutModal: null,
          showRecap: false,
          totalLivesStarted: runNumber,
          toast: null,
        });
      },

      ageUp: () => {
        const cur = get().life;
        if (!cur || cur.isDead) return;
        // If there's an unaddressed event in queue, open it instead of skipping
        if (cur.eventQueue.length > 0 && !cur.activeEvent) {
          soundEngine.playCardSlide();
          const [nextEv, ...rest] = cur.eventQueue;
          set({ life: { ...cur, activeEvent: nextEv, eventQueue: rest } });
          return;
        }
        soundEngine.playClick();
        triggerHaptic(10);
        const aged = advanceOneYear(cur);
        const { life, allUnlockedStamps } = finalizeStamps(aged, get().allUnlockedStamps);

        let archivedLives = get().archivedLives;
        if (life.isDead && !archivedLives.some((a) => a.id === life.lifeId)) {
          soundEngine.playEndingChime('amber');
          const summary = buildArchivedSummary(life);
          archivedLives = [summary, ...archivedLives].slice(0, 30);
          void recordEndingUnlock('itslife-sandbox', summary.archetypeTitle.en.toLowerCase().replace(/\s+/g, '_'));
          void syncCloudProfile({
            displayName: life.name,
            unlockedEndings: { 'itslife-sandbox': allUnlockedStamps },
            discoveredKeepsakes: life.keepsakes.map((k) => k.kind),
            totalRuns: archivedLives.length,
          });
        }

        // Auto-open first yearly event modal if queued
        let finalLife = life;
        if (!life.isDead && life.eventQueue.length > 0) {
          const [firstEv, ...rest] = life.eventQueue;
          finalLife = { ...life, activeEvent: firstEv, eventQueue: rest };
        }

        set({ life: finalLife, archivedLives, allUnlockedStamps });
      },

      skipYears: () => {
        const cur = get().life;
        if (!cur || cur.isDead || !cur.retired) return;
        soundEngine.playCardSlide();
        const skipped = skipQuietYears(cur);
        const { life, allUnlockedStamps } = finalizeStamps(skipped, get().allUnlockedStamps);
        let archivedLives = get().archivedLives;
        if (life.isDead && !archivedLives.some((a) => a.id === life.lifeId)) {
          soundEngine.playEndingChime('amber');
          archivedLives = [buildArchivedSummary(life), ...archivedLives].slice(0, 30);
        }
        let finalLife = life;
        if (!life.isDead && life.eventQueue.length > 0) {
          const [firstEv, ...rest] = life.eventQueue;
          finalLife = { ...life, activeEvent: firstEv, eventQueue: rest };
        }
        set({ life: finalLife, archivedLives, allUnlockedStamps });
      },

      openNextEvent: () => {
        const cur = get().life;
        if (!cur || cur.activeEvent || cur.eventQueue.length === 0) return;
        soundEngine.playCardSlide();
        const [first, ...rest] = cur.eventQueue;
        set({ life: { ...cur, activeEvent: first, eventQueue: rest } });
      },

      chooseEventOption: async (choice) => {
        const cur = get().life;
        if (!cur || !cur.activeEvent) return;
        const event = cur.activeEvent;
        soundEngine.playClick();

        // Fallback deterministic community %, upgraded with live Supabase RPC if configured
        const fallbackPct = 24 + (hashStr(`${event.id}-${choice.id}`) % 52);
        let livePct = fallbackPct;
        try {
          const votes = await recordChoiceVote('itslife-sandbox', event.id, choice.id);
          if (votes) {
            const total = Object.values(votes).reduce((a, b) => a + b, 0);
            if (total >= 3 && votes[choice.id]) {
              livePct = Math.max(1, Math.round((votes[choice.id] / total) * 100));
            }
          }
        } catch {
          // Graceful offline fallback
        }

        const updated = resolveEventChoice(cur, event, choice, livePct);
        const { life, allUnlockedStamps } = finalizeStamps(updated, get().allUnlockedStamps);
        set({ life, allUnlockedStamps });
      },

      recordReflectiveRethink: () => {
        const cur = get().life;
        if (!cur) return;
        set({
          life: {
            ...cur,
            statsTracker: {
              ...cur.statsTracker,
              reflectiveRethinks: cur.statsTracker.reflectiveRethinks + 1,
            },
          },
        });
      },

      dismissResolvedEvent: () => {
        const cur = get().life;
        if (!cur) return;
        soundEngine.playClick();
        if (cur.eventQueue.length > 0) {
          const [nextEv, ...rest] = cur.eventQueue;
          set({ life: { ...cur, activeEvent: nextEv, eventQueue: rest } });
        } else {
          set({ life: { ...cur, activeEvent: null, yearlyChecklist: buildYearlyChecklist({ ...cur, activeEvent: null }) } });
        }
      },

      completeMiniGame: (result) => {
        const cur = get().life;
        if (!cur) return;
        if (result.passed) soundEngine.playCorrect();
        else soundEngine.playWrong();
        const updated = applyMiniGameResult(cur, result);
        const { life, allUnlockedStamps } = finalizeStamps(updated, get().allUnlockedStamps);
        set({ life, allUnlockedStamps });
      },

      abandonMiniGame: () => {
        const cur = get().life;
        if (!cur) return;
        set({ life: { ...cur, activeMiniGame: null } });
      },

      rewindLife: (checkpointId) => {
        const cur = get().life;
        if (!cur) return;
        const restored = rewindToCheckpoint(cur, checkpointId);
        if (!restored) return;
        soundEngine.playMemoryUnlock();
        set({
          life: restored,
          showRecap: false,
          activeTab: 'life',
          toast: {
            id: Date.now(),
            textId: `Waktu diputar kembali ke Usia ${restored.age}!`,
            textEn: `Timeline rewound to Age ${restored.age}!`,
            tone: 'success',
          },
        });
      },

      continueWithHeir: (heirId, donateQuarter) => {
        const cur = get().life;
        if (!cur) return;
        const nextGen = continueAsHeir(cur, heirId, donateQuarter);
        if (!nextGen) return;
        soundEngine.playMemoryUnlock();
        const { life, allUnlockedStamps } = finalizeStamps(nextGen, get().allUnlockedStamps);
        set({
          life,
          allUnlockedStamps,
          showRecap: false,
          activeTab: 'life',
          toast: {
            id: Date.now(),
            textId: `Generasi ${life.generation} dimulai sebagai ${life.name}!`,
            textEn: `Generation ${life.generation} begins as ${life.name}!`,
            tone: 'success',
          },
        });
      },

      saveRealLifeAction: (value, ifThen) => {
        const cur = get().life;
        if (!cur) return;
        soundEngine.playStamp();
        set({
          life: {
            ...cur,
            statsTracker: { ...cur.statsTracker, realLifeActionNote: { value, ifThen } },
          },
          toast: {
            id: Date.now(),
            textId: 'Niat nyata berhasil dicatat di Cermin Diri.',
            textEn: 'Real-life intention saved to your Life Mirror.',
            tone: 'success',
          },
        });
      },

      // --- TAB 2: ACTIVITIES ---
      chooseSchool: (schoolId, stage, majorId) => {
        const cur = get().life;
        if (!cur) return;
        const options = stage === 'sma' ? SMA_OPTIONS : CAMPUS_OPTIONS;
        const opt = options.find((o) => o.id === schoolId);
        if (!opt) return;
        if (opt.minTka && (cur.education.tkaScore ?? 0) < opt.minTka) {
          get().pushToast(`Butuh nilai TKA minimal ${opt.minTka}.`, `Requires TKA score of at least ${opt.minTka}.`, 'warn');
          return;
        }
        if (opt.minSmarts && cur.primary.smarts < opt.minSmarts) {
          get().pushToast(`Butuh Cerdas minimal ${opt.minSmarts}.`, `Requires Smarts of at least ${opt.minSmarts}.`, 'warn');
          return;
        }
        if (opt.minEnglish && cur.secondary.english < opt.minEnglish) {
          get().pushToast(`Butuh Bahasa Inggris minimal ${opt.minEnglish}.`, `Requires English of at least ${opt.minEnglish}.`, 'warn');
          return;
        }
        if (cur.cash < opt.annualTuition && stage === 'uni') {
          get().pushToast(`Uang pangkal butuh ${formatIdr(opt.annualTuition)}.`, `Tuition requires ${formatIdr(opt.annualTuition)}.`, 'warn');
          return;
        }

        soundEngine.playCorrect();
        const major = UNIVERSITY_MAJORS.find((m) => m.id === majorId) ?? UNIVERSITY_MAJORS[0];
        const cp = createCheckpointSnapshot(cur, { id: stage === 'sma' ? 'Pilih SMA' : 'Pilih Kampus', en: stage === 'sma' ? 'Choose High School' : 'Choose University' }, opt.name);
        const updated: LifeState = {
          ...cur,
          cash: stage === 'uni' ? cur.cash - opt.annualTuition : cur.cash,
          primary: { ...cur.primary, smarts: clamp(cur.primary.smarts + 4) },
          secondary: {
            ...cur.secondary,
            english: clamp(cur.secondary.english + opt.englishGain),
            network: clamp(cur.secondary.network + opt.prestigeBonus),
          },
          education: {
            ...cur.education,
            tier: stage === 'sma' ? 'sma' : 's1',
            schoolName: opt.name.id,
            schoolType: opt.trackType,
            majorId: stage === 'uni' ? major.id : cur.education.majorId,
          },
          flags: {
            ...cur.flags,
            ...(stage === 'sma' ? { spmb_chosen: true } : { enrolled_uni: true }),
          },
          checkpoints: [cp, ...cur.checkpoints],
          diary: [
            {
              id: `d_school_${Date.now()}`,
              age: cur.age,
              year: cur.currentYear,
              category: 'school',
              title: { id: `Diterima di ${opt.name.id}`, en: `Enrolled at ${opt.name.en}` },
              body:
                stage === 'uni'
                  ? { id: `Mengambil jurusan ${major.name.id}.`, en: `Majoring in ${major.name.en}.` }
                  : { id: 'Lembaran baru masa putih abu-abu dimulai.', en: 'A brand new high school chapter begins.' },
            },
            ...cur.diary,
          ],
        };
        const { life, allUnlockedStamps } = finalizeStamps(updated, get().allUnlockedStamps);
        set({ life, allUnlockedStamps });
        get().pushToast(`Resmi masuk ${opt.name.id}!`, `Enrolled at ${opt.name.en}!`, 'success');
      },

      chooseEkskul: (ekskulId) => {
        const cur = get().life;
        if (!cur) return;
        soundEngine.playClick();
        set({
          life: {
            ...cur,
            education: { ...cur.education, ekskulId },
            primary: { ...cur.primary, happiness: clamp(cur.primary.happiness + 3) },
            secondary: { ...cur.secondary, network: clamp(cur.secondary.network + 4) },
          },
        });
        get().pushToast('Ekskul dipilih!', 'Club joined!', 'success');
      },

      enrollS2: () => {
        const cur = get().life;
        if (!cur || cur.education.inS2 || cur.education.tier === 's2') return;
        if (cur.cash < 22_000_000) {
          get().pushToast('Butuh Rp 22 jt untuk semester awal S2 malam.', 'Needs Rp 22M for evening Master’s enrollment.', 'warn');
          return;
        }
        soundEngine.playCorrect();
        set({
          life: {
            ...cur,
            cash: cur.cash - 22_000_000,
            education: { ...cur.education, inS2: true, s2YearsLeft: 2 },
            primary: { ...cur.primary, stress: clamp(cur.primary.stress + 6) },
          },
        });
        get().pushToast('Terdaftar kuliah S2 malam (2 tahun)!', 'Enrolled in 2-year evening Master’s!', 'success');
      },

      updateWeeklySchedule: (schedule) => {
        const cur = get().life;
        if (!cur) return;
        soundEngine.playClick();
        const total = schedule.courses + schedule.friends + schedule.sideHustle;
        const sleepDef = Math.max(0, 12 - schedule.sleep);
        const burnoutRisk = clamp(Math.max(0, total - 18) * 3 + sleepDef * 4 + (cur.job ? 12 : 0));
        set({ life: { ...cur, schedule, burnoutRisk } });
      },

      startSimExam: (licenseType) => {
        const cur = get().life;
        if (!cur) return;
        if (cur.licenses[licenseType]) return;
        if (cur.simFailedThisYear[licenseType]) {
          get().pushToast('Gagal tahun ini — coba lagi tahun depan!', 'Failed this year — retry next year!', 'warn');
          return;
        }
        const fee = licenseType === 'simA' ? 300_000 : 150_000;
        if (cur.cash < fee) {
          get().pushToast(`Biaya ujian ${formatIdr(fee)}.`, `Exam fee is ${formatIdr(fee)}.`, 'warn');
          return;
        }
        soundEngine.playCardSlide();
        set({
          life: {
            ...cur,
            cash: cur.cash - fee,
            activeMiniGame: {
              id: `mg_sim_${licenseType}_${Date.now()}`,
              kind: 'sim_theory',
              licenseType,
              title: {
                id: licenseType === 'simA' ? 'Ujian Teori SIM A (Mobil)' : 'Ujian Teori SIM C (Motor)',
                en: licenseType === 'simA' ? 'SIM A Car Theory Exam' : 'SIM C Motorcycle Theory Exam',
              },
            },
          },
        });
      },

      startProCertExam: (certId) => {
        const cur = get().life;
        if (!cur) return;
        if (cur.certTakenThisYear) {
          get().pushToast('Maksimal 1 ujian sertifikasi per tahun.', 'Limit 1 certification exam per year.', 'warn');
          return;
        }
        const def = PRO_CERTIFICATIONS.find((c) => c.id === certId);
        if (!def) return;
        if (cur.cash < def.fee) {
          get().pushToast(`Biaya ujian ${formatIdr(def.fee)}.`, `Exam fee is ${formatIdr(def.fee)}.`, 'warn');
          return;
        }
        soundEngine.playCardSlide();
        set({
          life: {
            ...cur,
            cash: cur.cash - def.fee,
            activeMiniGame: {
              id: `mg_cert_${certId}_${Date.now()}`,
              kind: 'pro_cert_exam',
              certType: certId,
              title: def.name,
            },
          },
        });
      },

      doSport: (sportId) => {
        const cur = get().life;
        if (!cur) return;
        if (cur.sportDoneThisYear) {
          get().pushToast('Latihan tahunan sudah dilakukan tahun ini.', 'Annual training session already completed this year.', 'info');
          return;
        }
        const def = SPORTS_CATALOG.find((s) => s.id === sportId);
        if (!def) return;
        if (cur.cash < def.annualCost) {
          get().pushToast(`Biaya ${formatIdr(def.annualCost)}.`, `Requires ${formatIdr(def.annualCost)}.`, 'warn');
          return;
        }
        soundEngine.playCorrect();
        const nextLv = Math.min(10, (cur.sportLevels[sportId] ?? 1) + 1);
        set({
          life: {
            ...cur,
            cash: cur.cash - def.annualCost,
            sportDoneThisYear: true,
            sportLevels: { ...cur.sportLevels, [sportId]: nextLv },
            primary: {
              ...cur.primary,
              health: clamp(cur.primary.health + def.healthGain),
              stress: clamp(cur.primary.stress - def.stressRelief),
              happiness: clamp(cur.primary.happiness + 3),
            },
            secondary: { ...cur.secondary, charm: clamp(cur.secondary.charm + def.charmGain) },
          },
        });
        get().pushToast(`${def.name.id} naik ke Lv ${nextLv}!`, `${def.name.en} reached Lv ${nextLv}!`, 'success');
      },

      doLifestyleAction: (actionId) => {
        const cur = get().life;
        if (!cur) return;
        const def = LIFESTYLE_ACTIONS.find((a) => a.id === actionId);
        if (!def) return;
        if (def.category === 'retirement' && cur.retirementActivityDoneThisYear) {
          get().pushToast('Kegiatan pensiun tahun ini sudah dilakukan.', 'Retirement activity already done this year.', 'info');
          return;
        }
        if (def.category !== 'retirement' && cur.lifestyleDoneThisYear) {
          get().pushToast('Sudah melakukan aktivitas gaya hidup tahun ini.', 'Already completed a lifestyle activity this year.', 'info');
          return;
        }
        if (cur.cash < def.cost) {
          get().pushToast(`Butuh ${formatIdr(def.cost)}.`, `Needs ${formatIdr(def.cost)}.`, 'warn');
          return;
        }
        soundEngine.playCoin();
        const hasPhone = cur.gadgets.some((g) => g.kind === 'phone');
        const followersAdded = def.followerGain ? Math.round(def.followerGain * (hasPhone ? 1.3 : 1)) : 0;
        const nextSkills = def.skillBoost ? addSkillXp(cur.skills, def.skillBoost, 35) : cur.skills;

        const updated: LifeState = {
          ...cur,
          cash: cur.cash - def.cost + (def.cashReward ?? 0),
          followers: cur.followers + followersAdded,
          skills: nextSkills,
          lifestyleDoneThisYear: def.category !== 'retirement' ? true : cur.lifestyleDoneThisYear,
          retirementActivityDoneThisYear: def.category === 'retirement' ? true : cur.retirementActivityDoneThisYear,
          primary: {
            ...cur.primary,
            happiness: clamp(cur.primary.happiness + def.happinessDelta),
            stress: clamp(cur.primary.stress + def.stressDelta),
            health: clamp(cur.primary.health + (def.healthDelta ?? 0)),
          },
          secondary: {
            ...cur.secondary,
            charm: clamp(cur.secondary.charm + (def.charmDelta ?? 0)),
          },
          people:
            def.id === 'ret_grandkids'
              ? cur.people.map((p) => (p.alive ? { ...p, bond: clamp(p.bond + 6) } : p))
              : cur.people,
        };
        const { life, allUnlockedStamps } = finalizeStamps(updated, get().allUnlockedStamps);
        set({ life, allUnlockedStamps });
        get().pushToast(
          followersAdded > 0 ? `${def.name.id} (+${followersAdded} pengikut)!` : `${def.name.id} selesai!`,
          followersAdded > 0 ? `${def.name.en} (+${followersAdded} followers)!` : `${def.name.en} done!`,
          'success'
        );
      },

      setInsurance: (tier) => {
        const cur = get().life;
        if (!cur) return;
        soundEngine.playClick();
        set({ life: { ...cur, insurance: tier } });
        const def = INSURANCE_TIERS.find((t) => t.id === tier);
        get().pushToast(`Asuransi diganti ke ${def?.name.id}.`, `Switched coverage to ${def?.name.en}.`, 'info');
      },

      visitClinic: () => {
        const cur = get().life;
        if (!cur) return;
        const tier = INSURANCE_TIERS.find((t) => t.id === cur.insurance) ?? INSURANCE_TIERS[0];
        if (cur.cash < tier.clinicCost) {
          get().pushToast(`Biaya klinik ${formatIdr(tier.clinicCost)}.`, `Clinic fee is ${formatIdr(tier.clinicCost)}.`, 'warn');
          return;
        }
        soundEngine.playCorrect();
        set({
          life: {
            ...cur,
            cash: cur.cash - tier.clinicCost,
            sickCondition: null,
            primary: {
              ...cur.primary,
              health: clamp(cur.primary.health + 14),
              stress: clamp(cur.primary.stress - 10),
            },
          },
        });
        get().pushToast('Selesai berobat di klinik! Kondisi membaik.', 'Clinic visit complete! Feeling much better.', 'success');
      },

      // --- TAB 3: PEOPLE ---
      useTemuSapa: () => {
        const cur = get().life;
        if (!cur || cur.age < 17) return { matched: null };
        if (cur.temuSapaLeftThisYear <= 0) {
          get().pushToast('Sisa sapa TemuSapa tahun ini habis.', 'No TemuSapa swipes left this year.', 'info');
          return { matched: null };
        }
        const alreadyPartner = cur.people.some((p) => p.role === 'partner' && p.alive);
        if (alreadyPartner) {
          get().pushToast('Kamu sudah memiliki pasangan saat ini.', 'You already have a partner right now.', 'info');
          return { matched: null };
        }
        soundEngine.playMemoryUnlock();
        const seed = hashStr(`${cur.lifeId}-ts-${cur.age}-${cur.temuSapaLeftThisYear}`);
        const matchGender = cur.gender === 'male' ? 'female' : 'male';
        const matchName = randomPersonName(seed, matchGender);
        const traitPairs: [[string, string], [string, string]][] = [
          [['hangat', 'warm'], ['setia', 'loyal']],
          [['ambisius', 'ambitious'], ['humoris', 'witty']],
          [['tenang', 'calm'], ['pendengar baik', 'great listener']],
          [['kreatif', 'creative'], ['jujur', 'honest']],
        ];
        const chosenPair = traitPairs[seed % traitPairs.length];
        const newPartner: LifePerson = {
          id: `person_partner_${Date.now()}`,
          name: matchName,
          role: 'partner',
          gender: matchGender,
          age: Math.max(18, cur.age + ((seed % 5) - 2)),
          alive: true,
          bond: 54 + Math.min(20, Math.round(cur.secondary.charm / 5)),
          expression: 'happy',
          traits: [
            { id: chosenPair[0][0], en: chosenPair[0][1] },
            { id: chosenPair[1][0], en: chosenPair[1][1] },
          ],
          avatar: makeProceduralAvatar(seed + 9, matchGender),
          occupation: { id: 'Desainer & Profesional Muda', en: 'Designer & Young Professional' },
          monthlyIncome: 11_000_000,
          relationshipStage: 'crush',
          relationshipStartYear: cur.currentYear,
          interactedCountThisYear: 0,
          memories: [
            {
              age: cur.age,
              year: cur.currentYear,
              text: { id: 'Pertama kali cocok dan menyapa lewat TemuSapa.', en: 'Matched and chatted for the first time on TemuSapa.' },
            },
          ],
        };

        set({
          life: {
            ...cur,
            temuSapaLeftThisYear: cur.temuSapaLeftThisYear - 1,
            people: [newPartner, ...cur.people],
            diary: [
              {
                id: `d_match_${Date.now()}`,
                age: cur.age,
                year: cur.currentYear,
                category: 'people',
                title: { id: `Cocok di TemuSapa dengan ${matchName}!`, en: `Matched on TemuSapa with ${matchName}!` },
                body: { id: 'Percakapan kopi pertama berlanjut hingga kafe hampir tutup.', en: 'First coffee chat stretched until closing time.' },
              },
              ...cur.diary,
            ],
          },
        });
        return { matched: newPartner };
      },

      interactWithPerson: (personId, action) => {
        const cur = get().life;
        if (!cur) return;
        const person = cur.people.find((p) => p.id === personId);
        if (!person || !person.alive) return;
        if (person.interactedCountThisYear >= 2) {
          get().pushToast('Maksimal 2 interaksi per orang tiap tahun.', 'Max 2 interactions per person each year.', 'info');
          return;
        }
        const cost = action === 'treat' ? 500_000 : 0;
        if (cur.cash < cost) {
          get().pushToast('Butuh Rp 500.000 untuk traktir.', 'Needs Rp 500,000 for a treat.', 'warn');
          return;
        }
        soundEngine.playCorrect();
        const bondGain = action === 'treat' ? 12 : action === 'honest' ? 9 : 6;
        const memText =
          action === 'treat'
            ? { id: 'Makan malam enak bersama (ditraktir).', en: 'Shared a celebratory dinner treat.' }
            : action === 'honest'
            ? { id: 'Obrolan jujur dari hati ke hati.', en: 'Had an honest heart-to-heart talk.' }
            : { id: 'Bertemu santai dan bertukar kabar.', en: 'Met up to catch up warmly.' };

        set({
          life: {
            ...cur,
            cash: cur.cash - cost,
            primary: {
              ...cur.primary,
              happiness: clamp(cur.primary.happiness + 4),
              stress: clamp(cur.primary.stress - 3),
            },
            people: cur.people.map((p) =>
              p.id === personId
                ? {
                    ...p,
                    bond: clamp(p.bond + bondGain),
                    expression: 'happy',
                    sickThisYear: false,
                    interactedCountThisYear: p.interactedCountThisYear + 1,
                    memories: [{ age: cur.age, year: cur.currentYear, text: memText }, ...p.memories].slice(0, 15),
                  }
                : p
            ),
          },
        });
        get().pushToast(`Kedekatan dengan ${person.name} +${bondGain}!`, `Bond with ${person.name} +${bondGain}!`, 'success');
      },

      advancePartnerStage: () => {
        const cur = get().life;
        if (!cur) return;
        const partner = cur.people.find((p) => p.role === 'partner' && p.alive);
        if (!partner) return;

        const stage = partner.relationshipStage ?? 'crush';
        if (stage === 'married') return;
        const nextStage = stage === 'crush' ? 'dating' : stage === 'dating' ? 'engaged' : 'married';
        const minBond = nextStage === 'dating' ? 60 : nextStage === 'engaged' ? 74 : 82;
        if (partner.bond < minBond) {
          get().pushToast(`Butuh kedekatan minimal ${minBond} dulu.`, `Requires at least ${minBond} bond first.`, 'warn');
          return;
        }
        const cost = nextStage === 'married' ? 25_000_000 : nextStage === 'engaged' ? 4_000_000 : 0;
        if (cur.cash < cost) {
          get().pushToast(`Biaya prosesi butuh ${formatIdr(cost)}.`, `Ceremony budget requires ${formatIdr(cost)}.`, 'warn');
          return;
        }

        soundEngine.playMemoryUnlock();
        const keepsakes = [...cur.keepsakes];
        if (nextStage === 'married') {
          keepsakes.push({
            id: `ks_wed_${cur.currentYear}`,
            age: cur.age,
            year: cur.currentYear,
            kind: 'wedding',
            title: { id: 'Hari Pernikahan · Buku Nikah', en: 'Wedding Day · Official Certificate' },
            subtitle: { id: `${cur.name} & ${partner.name} · ${cur.currentYear}`, en: `${cur.name} & ${partner.name} · ${cur.currentYear}` },
            stampText: 'SAH',
            detailLines: [{ id: 'Dua keluarga bersatu di meja panjang.', en: 'Two families gathered at one warm table.' }],
          });
        } else if (nextStage === 'dating' || nextStage === 'engaged') {
          keepsakes.push({
            id: `ks_rel_${nextStage}_${cur.currentYear}`,
            age: cur.age,
            year: cur.currentYear,
            kind: 'polaroid',
            title: nextStage === 'dating' ? { id: 'Resmi Jadian', en: 'Officially Dating' } : { id: 'Hari Lamaran', en: 'Engagement Day' },
            subtitle: { id: `Bersama ${partner.name} · ${cur.currentYear}`, en: `With ${partner.name} · ${cur.currentYear}` },
            stampText: 'POLAROID',
            detailLines: [{ id: 'Disimpan di Album Kenangan.', en: 'Saved to your Keepsake Album.' }],
          });
        }

        const weddingEnvelopeGame =
          nextStage === 'married'
            ? {
                id: `mg_wed_env_${Date.now()}`,
                kind: 'bucket_allocator' as const,
                title: { id: 'Slip Bagi Amplop Nikah', en: 'Wedding Envelope Allocator' },
                totalAmount: 35_000_000,
                bucketVariant: 'wedding' as const,
              }
            : null;

        const updated: LifeState = {
          ...cur,
          cash: cur.cash - cost,
          primary: { ...cur.primary, happiness: clamp(cur.primary.happiness + 12) },
          keepsakes,
          activeMiniGame: weddingEnvelopeGame ?? cur.activeMiniGame,
          people: cur.people.map((p) =>
            p.id === partner.id
              ? {
                  ...p,
                  relationshipStage: nextStage,
                  marriedYear: nextStage === 'married' ? cur.currentYear : p.marriedYear,
                  bond: clamp(p.bond + 10),
                  memories: [
                    {
                      age: cur.age,
                      year: cur.currentYear,
                      text:
                        nextStage === 'married'
                          ? { id: 'Resmi menikah!', en: 'Officially got married!' }
                          : nextStage === 'engaged'
                          ? { id: 'Bertunangan dengan restu keluarga.', en: 'Got engaged with family blessings.' }
                          : { id: 'Resmi mulai berpacaran.', en: 'Started dating officially.' },
                    },
                    ...p.memories,
                  ],
                }
              : p
          ),
        };
        const { life, allUnlockedStamps } = finalizeStamps(updated, get().allUnlockedStamps);
        set({ life, allUnlockedStamps });
      },

      haveChildWithPartner: () => {
        const cur = get().life;
        if (!cur) return;
        const partner = cur.people.find((p) => p.role === 'partner' && p.alive && p.relationshipStage === 'married');
        if (!partner) {
          get().pushToast('Menikah dulu untuk menyambut buah hati.', 'Get married first to welcome a child.', 'info');
          return;
        }
        const existingChildren = cur.people.filter((p) => p.role === 'child').length;
        if (existingChildren >= 3) {
          get().pushToast('Meja makan sudah ramai dengan 3 anak!', 'Your home is already full with 3 kids!', 'info');
          return;
        }
        soundEngine.playMemoryUnlock();
        const seed = hashStr(`${cur.lifeId}-child-${existingChildren}-${cur.currentYear}`);
        const childGender = seed % 2 === 0 ? 'male' : 'female';
        const firstWord = cur.name.split(' ')[0];
        const childName = `${randomPersonName(seed, childGender).split(' ')[0]} ${firstWord}`;
        const child: LifePerson = {
          id: `person_child_${Date.now()}`,
          name: childName,
          role: 'child',
          gender: childGender,
          age: 0,
          alive: true,
          bond: 92,
          expression: 'happy',
          traits: [{ id: 'penasaran', en: 'curious' }, { id: 'ceria', en: 'cheerful' }],
          avatar: makeProceduralAvatar(seed + 13, childGender),
          occupation: { id: 'Balita', en: 'Toddler' },
          monthlyIncome: 0,
          interactedCountThisYear: 0,
          memories: [{ age: cur.age, year: cur.currentYear, text: { id: `Lahir di tahun ${cur.currentYear} disambut tangis bahagia.`, en: `Born in ${cur.currentYear} to tears of joy.` } }],
        };
        const updated: LifeState = {
          ...cur,
          primary: { ...cur.primary, happiness: clamp(cur.primary.happiness + 14), stress: clamp(cur.primary.stress + 5) },
          people: [child, ...cur.people],
          diary: [
            {
              id: `d_birth_child_${Date.now()}`,
              age: cur.age,
              year: cur.currentYear,
              category: 'milestone',
              title: { id: `Selamat Datang ke Dunia, ${childName}!`, en: `Welcome to the World, ${childName}!` },
              body: { id: 'Kini kamu punya penerus untuk melanjutkan cerita di Generasi berikutnya.', en: 'You now have an heir who can carry your legacy into the next generation.' },
            },
            ...cur.diary,
          ],
        };
        const { life, allUnlockedStamps } = finalizeStamps(updated, get().allUnlockedStamps);
        set({ life, allUnlockedStamps });
        get().pushToast(`${childName} lahir sehat!`, `${childName} was born healthy!`, 'success');
      },

      adoptPet: (kind, petName) => {
        const cur = get().life;
        if (!cur) return;
        const def = PETS_CATALOG.find((p) => p.kind === kind);
        if (!def) return;
        if (cur.cash < def.adoptFee) {
          get().pushToast(`Biaya adopsi ${formatIdr(def.adoptFee)}.`, `Adoption fee is ${formatIdr(def.adoptFee)}.`, 'warn');
          return;
        }
        soundEngine.playCorrect();
        const updated: LifeState = {
          ...cur,
          cash: cur.cash - def.adoptFee,
          primary: {
            ...cur.primary,
            happiness: clamp(cur.primary.happiness + def.happinessGain),
            stress: clamp(cur.primary.stress - def.stressRelief),
          },
          pets: [
            ...cur.pets,
            {
              id: `pet_${Date.now()}`,
              kind,
              name: petName.trim() || (kind === 'dog' ? 'Boby' : 'Mochi'),
              adoptedAge: cur.age,
              monthlyCost: def.monthlyCost,
              alive: true,
            },
          ],
        };
        const { life, allUnlockedStamps } = finalizeStamps(updated, get().allUnlockedStamps);
        set({ life, allUnlockedStamps });
        get().pushToast(`Berhasil mengadopsi ${petName || def.name.id}!`, `Adopted ${petName || def.name.en}!`, 'success');
      },

      // --- TAB 4: WORK ---
      applyForJob: (trackId) => {
        const cur = get().life;
        if (!cur || cur.age < 17) return;
        const track = CAREER_TRACKS.find((c) => c.id === trackId);
        if (!track) return;

        const tierOrder = { none: 0, sd: 1, smp: 2, sma: 3, s1: 4, s2: 5 };
        if (tierOrder[cur.education.tier] < tierOrder[track.requiresDegree]) {
          get().pushToast(`Butuh pendidikan minimal ${track.requiresDegree.toUpperCase()}.`, `Requires at least ${track.requiresDegree.toUpperCase()} degree.`, 'warn');
          return;
        }
        if (track.minEnglish && cur.secondary.english < track.minEnglish) {
          get().pushToast(`Butuh Bahasa Inggris minimal ${track.minEnglish}.`, `Requires English ${track.minEnglish}+.`, 'warn');
          return;
        }
        if (cur.criminalRecordSkck && (track.isPns || track.id === 'bumn' || track.id === 'inv_banking')) {
          get().pushToast('Catatan SKCK menghalangi jalur instansi ini.', 'Your SKCK record blocks this track.', 'warn');
          return;
        }

        soundEngine.playCardSlide();
        const rank1 = track.ranks[0];
        if (track.requiresPsychotest && !cur.certificates.includes('psych_communicative')) {
          set({
            life: {
              ...cur,
              activeMiniGame: {
                id: `mg_psy_apply_${Date.now()}`,
                kind: 'psychotest',
                title: { id: `Psikotes · ${track.defaultOrg}`, en: `Psychotest · ${track.defaultOrg}` },
                targetJobTrackId: track.id,
                targetOrg: track.defaultOrg,
              },
            },
          });
          return;
        }

        // Open Nota Nego Salary Negotiation (#10) directly!
        set({
          life: {
            ...cur,
            activeMiniGame: {
              id: `mg_nego_${Date.now()}`,
              kind: 'salary_nego',
              negoMode: 'offer',
              targetJobTrackId: track.id,
              targetJobTitle: rank1.title,
              targetOrg: track.defaultOrg,
              baseOfferSalary: rank1.baseSalary,
              title: { id: `Nota Nego · ${track.defaultOrg}`, en: `Offer Negotiation · ${track.defaultOrg}` },
            },
          },
        });
      },

      resolveWorkMemo: (memoIdx, mode) => {
        const cur = get().life;
        if (!cur || !cur.job || cur.job.memoDoneThisYear) return;
        const memo = WORK_MEMO_TEMPLATES[memoIdx % WORK_MEMO_TEMPLATES.length];
        const rand = seededRand(hashStr(`${cur.lifeId}-memo-${cur.age}-${mode}`));

        let cashDelta = 0;
        let stressDelta = 0;
        let happyDelta = 0;
        let msgId = '';
        let msgEn = '';

        if (mode === 'skill') {
          cashDelta = Math.round(cur.job.baseSalary * 0.45);
          happyDelta = 5;
          msgId = `Keputusan terukur berbasis keahlian! Dapat bonus +${formatIdr(cashDelta)}.`;
          msgEn = `Skill-backed leadership paid off! Bonus +${formatIdr(cashDelta)}.`;
          soundEngine.playCorrect();
        } else if (mode === 'reckless') {
          if (rand() < 0.55) {
            cashDelta = Math.round(cur.job.baseSalary * 0.9);
            stressDelta = 10;
            happyDelta = 6;
            msgId = `Taruhan berani berhasil! Bonus besar +${formatIdr(cashDelta)} tapi badan remuk.`;
            msgEn = `Bold gamble worked! Huge bonus +${formatIdr(cashDelta)} at steep stress cost.`;
            soundEngine.playCoin();
          } else {
            stressDelta = 12;
            happyDelta = -6;
            msgId = 'Taruhan terlalu nekat — proyek tersendat dan teguran keras datang.';
            msgEn = 'Overextended gamble backfired — heavy stress and a stern reprimand.';
            soundEngine.playWrong();
          }
        } else {
          stressDelta = -2;
          happyDelta = 2;
          msgId = 'Langkah aman disetujui atasan tanpa drama.';
          msgEn = 'Steady, safe call kept the quarter calm.';
          soundEngine.playClick();
        }

        const updated: LifeState = {
          ...cur,
          cash: cur.cash + cashDelta,
          skills: addSkillXp(cur.skills, memo.skillCheck.skill, mode === 'skill' ? 40 : 20),
          primary: {
            ...cur.primary,
            stress: clamp(cur.primary.stress + stressDelta),
            happiness: clamp(cur.primary.happiness + happyDelta),
          },
          job: { ...cur.job, memoDoneThisYear: true },
          diary: [
            {
              id: `d_memo_${Date.now()}`,
              age: cur.age,
              year: cur.currentYear,
              category: 'work',
              title: memo.title,
              body: { id: msgId, en: msgEn },
            },
            ...cur.diary,
          ],
        };
        updated.yearlyChecklist = buildYearlyChecklist(updated);
        set({ life: updated });
        get().pushToast(msgId, msgEn, cashDelta > 0 ? 'success' : 'info');
      },

      askForRaise: () => {
        const cur = get().life;
        if (!cur || !cur.job) return;
        if (cur.job.isMinister) {
          get().pushToast('Gaji menteri diatur peraturan negara, nggak bisa nego.', 'Cabinet minister pay is set by law and cannot be negotiated.', 'info');
          return;
        }
        if (cur.job.raiseAskedThisYear) {
          get().pushToast('Sudah minta naik gaji tahun ini.', 'Already requested a raise this year.', 'info');
          return;
        }
        soundEngine.playCardSlide();
        set({
          life: {
            ...cur,
            activeMiniGame: {
              id: `mg_raise_${Date.now()}`,
              kind: 'salary_nego',
              negoMode: 'raise',
              baseOfferSalary: cur.job.baseSalary,
              targetOrg: cur.job.organization,
              title: { id: 'Nota Nego · Minta Naik Gaji', en: 'Salary Raise Negotiation' },
            },
          },
        });
      },

      resignJob: () => {
        const cur = get().life;
        if (!cur || !cur.job) return;
        soundEngine.playCardSlide();
        const oldTitle = cur.job.title;
        set({
          life: {
            ...cur,
            job: null,
            primary: { ...cur.primary, stress: clamp(cur.primary.stress - 10) },
            diary: [
              {
                id: `d_resign_${Date.now()}`,
                age: cur.age,
                year: cur.currentYear,
                category: 'work',
                title: { id: `Mengundurkan Diri dari ${oldTitle.id}`, en: `Resigned as ${oldTitle.en}` },
                body: { id: 'Menutup satu bab karier untuk mencari ruang tumbuh baru.', en: 'Closed one chapter to seek fresh room to grow.' },
              },
              ...cur.diary,
            ],
          },
        });
      },

      runMinisterAgenda: (agendaId) => {
        const cur = get().life;
        if (!cur || !cur.job?.isMinister || cur.job.ministerAgendaDoneThisYear) return;
        const ag = MINISTER_AGENDAS.find((a) => a.id === agendaId);
        if (!ag) return;
        soundEngine.playStamp();
        set({
          life: {
            ...cur,
            primary: { ...cur.primary, stress: clamp(cur.primary.stress + ag.stressDelta) },
            secondary: { ...cur.secondary, network: clamp(cur.secondary.network + ag.networkDelta) },
            job: {
              ...cur.job,
              publicImage: clamp(cur.job.publicImage + ag.publicImageDelta),
              ministerAgendaDoneThisYear: true,
            },
            diary: [
              {
                id: `d_min_${Date.now()}`,
                age: cur.age,
                year: cur.currentYear,
                category: 'work',
                title: ag.name,
                body: ag.description,
              },
              ...cur.diary,
            ],
          },
        });
        get().pushToast(`Agenda Menteri selesai! Citra Publik +${ag.publicImageDelta}.`, `Cabinet agenda done! Public Image +${ag.publicImageDelta}.`, 'success');
      },

      runSideHustle: (hustleId) => {
        const cur = get().life;
        if (!cur) return;
        if (cur.sideHustleRoundsThisYear >= 10) {
          get().pushToast('Maksimal 10 ronde usaha sampingan per tahun.', 'Max 10 side-hustle rounds per year.', 'info');
          return;
        }
        const def = SIDE_HUSTLES.find((h) => h.id === hustleId);
        if (!def) return;
        if (cur.cash < def.capitalPerRound) {
          get().pushToast(`Modal per ronde ${formatIdr(def.capitalPerRound)}.`, `Round capital requires ${formatIdr(def.capitalPerRound)}.`, 'warn');
          return;
        }
        const hasLaptop = cur.gadgets.some((g) => g.kind === 'laptop');
        const r = seededRand(hashStr(`${cur.lifeId}-sh-${cur.age}-${cur.sideHustleRoundsThisYear}-${hustleId}`));
        const rawPayout = Math.round(def.minPayout + r() * (def.maxPayout - def.minPayout));
        const payout = Math.round(rawPayout * (hasLaptop ? 1.5 : 1));
        const net = payout - def.capitalPerRound;
        soundEngine.playCoin();

        set({
          life: {
            ...cur,
            cash: cur.cash + net,
            sideHustleRoundsThisYear: cur.sideHustleRoundsThisYear + 1,
            skills: addSkillXp(cur.skills, def.skillBoost, 14),
            primary: { ...cur.primary, stress: clamp(cur.primary.stress + def.stressCost) },
          },
        });
        get().pushToast(`Untung bersih ${formatIdr(net)} dari ${def.name.id}!`, `Net profit ${formatIdr(net)} from ${def.name.en}!`, 'success');
      },

      startIndependentBusiness: (businessId) => {
        const cur = get().life;
        if (!cur) return;
        const def = INDEPENDENT_BUSINESSES.find((b) => b.id === businessId);
        if (!def) return;
        if (cur.businesses.some((b) => b.businessId === businessId)) {
          get().pushToast('Usaha ini sudah berjalan.', 'You already run this business.', 'info');
          return;
        }
        if (def.minCharm && cur.secondary.charm < def.minCharm) {
          get().pushToast(`Butuh Pesona minimal ${def.minCharm}.`, `Requires Charm ${def.minCharm}+.`, 'warn');
          return;
        }
        if (def.requiresPropertyId && !cur.properties.some((p) => p.propertyId === def.requiresPropertyId)) {
          get().pushToast('Butuh aset Tanah Kavling di tab Aset dulu.', 'Requires owning a Land Plot in Assets first.', 'warn');
          return;
        }
        if (cur.cash < def.startupCapital) {
          get().pushToast(`Modal awal ${formatIdr(def.startupCapital)}.`, `Startup capital is ${formatIdr(def.startupCapital)}.`, 'warn');
          return;
        }
        soundEngine.playMemoryUnlock();
        const updated: LifeState = {
          ...cur,
          cash: cur.cash - def.startupCapital,
          businesses: [
            ...cur.businesses,
            {
              id: `biz_${Date.now()}`,
              businessId: def.id,
              name: def.name,
              startedAge: cur.age,
              monthlyRevenue: def.baseMonthlyRevenue,
              monthlyExpense: def.baseMonthlyExpense,
              level: 1,
            },
          ],
          skills: addSkillXp(cur.skills, 'business', 45),
          diary: [
            {
              id: `d_biz_${Date.now()}`,
              age: cur.age,
              year: cur.currentYear,
              category: 'work',
              title: { id: `Membuka Usaha: ${def.name.id}`, en: `Launched Business: ${def.name.en}` },
              body: { id: `Modal awal ${formatIdr(def.startupCapital)} — mesin arus kas baru resmi menyala.`, en: `Capital ${formatIdr(def.startupCapital)} — new revenue engine live.` },
            },
            ...cur.diary,
          ],
        };
        const { life, allUnlockedStamps } = finalizeStamps(updated, get().allUnlockedStamps);
        set({ life, allUnlockedStamps });
        get().pushToast(`${def.name.id} resmi beroperasi!`, `${def.name.en} is now open!`, 'success');
      },

      attemptShadyShortcut: (shortcutId) => {
        const cur = get().life;
        if (!cur) return;
        if (cur.shadyShortcutDoneThisYear) {
          get().pushToast('Sudah mencoba jalur pintas tahun ini.', 'Already attempted a shortcut this year.', 'info');
          return;
        }
        const def = SHADY_SHORTCUTS.find((s) => s.id === shortcutId);
        if (!def) return;
        if (cur.age < def.minAge || (def.maxAge && cur.age > def.maxAge)) {
          get().pushToast('Usiamu tidak memenuhi syarat jalur ini.', 'Age does not qualify for this shortcut.', 'warn');
          return;
        }
        if (shortcutId === 'insider_tip' && !cur.job) {
          get().pushToast('Hanya tersedia jika sedang bekerja di kantor.', 'Only available while employed.', 'warn');
          return;
        }

        const r = seededRand(hashStr(`${cur.lifeId}-shady-${cur.age}-${shortcutId}`));
        const caught = r() * 100 < def.catchRiskPct;

        if (!caught) {
          const gain = Math.round(def.minPayout + r() * (def.maxPayout - def.minPayout));
          soundEngine.playCoin();
          set({
            life: {
              ...cur,
              cash: cur.cash + gain,
              shadyShortcutDoneThisYear: true,
              primary: { ...cur.primary, stress: clamp(cur.primary.stress + 6) },
              statsTracker: { ...cur.statsTracker, shortcutAttempts: cur.statsTracker.shortcutAttempts + 1 },
              diary: [
                {
                  id: `d_shady_ok_${Date.now()}`,
                  age: cur.age,
                  year: cur.currentYear,
                  category: 'money',
                  title: { id: `Struk Jalur Pintas: ${def.name.id}`, en: `Shortcut Payout: ${def.name.en}` },
                  body: { id: `Lolos tanpa jejak dan membawa pulang untung bersih +${formatIdr(gain)}.`, en: `Slipped past detection and netted +${formatIdr(gain)}.` },
                },
                ...cur.diary,
              ],
            },
          });
          get().pushToast(`Struk +${formatIdr(gain)}! Lolos kali ini…`, `Netted +${formatIdr(gain)}! Escaped cleanly this time…`, 'warn');
        } else {
          const fine = Math.round(def.minPayout * 1.4);
          soundEngine.playWrong();
          set({
            life: {
              ...cur,
              cash: Math.max(0, cur.cash - fine),
              job: shortcutId === 'insider_tip' || cur.job?.isPns ? null : cur.job,
              criminalRecordSkck: true,
              shadyShortcutDoneThisYear: true,
              primary: { ...cur.primary, stress: clamp(cur.primary.stress + 18), happiness: clamp(cur.primary.happiness - 14) },
              statsTracker: { ...cur.statsTracker, shortcutAttempts: cur.statsTracker.shortcutAttempts + 1 },
              diary: [
                {
                  id: `d_shady_fail_${Date.now()}`,
                  age: cur.age,
                  year: cur.currentYear,
                  category: 'warning',
                  title: { id: `TERTANGKAP · ${def.name.id}`, en: `CAUGHT · ${def.name.en}` },
                  body: { id: `Didenda ${formatIdr(fine)} dan catatan SKCK tercoreng.`, en: `Fined ${formatIdr(fine)} with a permanent record mark.` },
                },
                ...cur.diary,
              ],
            },
          });
          get().pushToast(`TERTANGKAP! Denda ${formatIdr(fine)} & catatan SKCK.`, `CAUGHT! Fined ${formatIdr(fine)} & criminal mark.`, 'warn');
        }
      },

      // --- TAB 5: ASSETS ---
      buyInvestment: (instrumentId, amount) => {
        const cur = get().life;
        if (!cur) return;
        const inst = getInstrumentById(instrumentId);
        if (!inst) return;
        const buyAmt = Math.max(inst.minBuy, Math.round(amount));
        if (cur.cash < buyAmt) {
          get().pushToast(`Saldo tunai tidak cukup (min ${formatIdr(inst.minBuy)}).`, `Insufficient cash (min ${formatIdr(inst.minBuy)}).`, 'warn');
          return;
        }
        soundEngine.playCoin();
        const prevH = cur.holdings[instrumentId] ?? { instrumentId, costBasis: 0, currentValue: 0 };
        const updated: LifeState = {
          ...cur,
          cash: cur.cash - buyAmt,
          holdings: {
            ...cur.holdings,
            [instrumentId]: {
              instrumentId,
              costBasis: prevH.costBasis + buyAmt,
              currentValue: prevH.currentValue + buyAmt,
            },
          },
        };
        const { life, allUnlockedStamps } = finalizeStamps(updated, get().allUnlockedStamps);
        set({ life, allUnlockedStamps });
        get().pushToast(`Beli ${inst.ticker} senilai ${formatIdr(buyAmt)}!`, `Bought ${formatIdr(buyAmt)} of ${inst.ticker}!`, 'success');
      },

      sellInvestment: (instrumentId, amount) => {
        const cur = get().life;
        if (!cur) return;
        const prevH = cur.holdings[instrumentId];
        if (!prevH || prevH.currentValue <= 0) return;
        const sellAmt = Math.min(prevH.currentValue, Math.round(amount));
        const ratio = sellAmt / prevH.currentValue;
        const nextVal = Math.max(0, prevH.currentValue - sellAmt);
        const nextBasis = Math.max(0, Math.round(prevH.costBasis * (1 - ratio)));
        const nextHoldings = { ...cur.holdings };
        if (nextVal <= 1000) delete nextHoldings[instrumentId];
        else nextHoldings[instrumentId] = { instrumentId, costBasis: nextBasis, currentValue: nextVal };

        soundEngine.playCoin();
        set({ life: { ...cur, cash: cur.cash + sellAmt, holdings: nextHoldings } });
        get().pushToast(`Cairkan ${formatIdr(sellAmt)} ke tabungan!`, `Sold ${formatIdr(sellAmt)} back to cash!`, 'success');
      },

      updateAutoInvest: (cfg) => {
        const cur = get().life;
        if (!cur) return;
        soundEngine.playCorrect();
        const updated: LifeState = { ...cur, autoInvest: cfg };
        const { life, allUnlockedStamps } = finalizeStamps(updated, get().allUnlockedStamps);
        set({ life, allUnlockedStamps });
        get().pushToast('Instruksi pembelian berkala tersimpan!', 'Recurring auto-invest mandate saved!', 'success');
      },

      buyVehicle: (vehicleId) => {
        const cur = get().life;
        if (!cur) return;
        const def = VEHICLES_CATALOG.find((v) => v.id === vehicleId);
        if (!def) return;
        if (!cur.licenses[def.requiresLicense]) {
          get().pushToast(
            `Wajib punya ${def.requiresLicense === 'simC' ? 'SIM C' : 'SIM A'} dulu!`,
            `Requires ${def.requiresLicense === 'simC' ? 'SIM C' : 'SIM A'} license first!`,
            'warn'
          );
          return;
        }
        if (cur.cash < def.price) {
          get().pushToast(`Harga ${formatIdr(def.price)}.`, `Costs ${formatIdr(def.price)}.`, 'warn');
          return;
        }
        soundEngine.playMemoryUnlock();
        set({
          life: {
            ...cur,
            cash: cur.cash - def.price,
            primary: { ...cur.primary, happiness: clamp(cur.primary.happiness + def.happinessBonus) },
            secondary: { ...cur.secondary, charm: clamp(cur.secondary.charm + def.charmBonus) },
            vehicles: [
              ...cur.vehicles,
              { id: `veh_${Date.now()}`, vehicleId: def.id, boughtAge: cur.age, boughtYear: cur.currentYear, purchasePrice: def.price },
            ],
          },
        });
        get().pushToast(`Kunci ${def.name.id} resmi di tanganmu!`, `Keys to ${def.name.en} are yours!`, 'success');
      },

      buyProperty: (propertyId, mode) => {
        const cur = get().life;
        if (!cur) return;
        const def = PROPERTIES_CATALOG.find((p) => p.id === propertyId);
        if (!def) return;
        if (def.flppMaxNetWorth && computeNetWorth(cur).total > def.flppMaxNetWorth) {
          get().pushToast(
            `Rumah subsidi khusus MBR (kekayaan bersih maks ${formatIdr(def.flppMaxNetWorth)}).`,
            `FLPP Subsidized Home requires net worth under ${formatIdr(def.flppMaxNetWorth)}.`,
            'warn'
          );
          return;
        }
        const isKpr = mode === 'kpr' && def.kprEligible;
        const upfront = isKpr ? Math.round(def.price * def.dpPct) : def.price;
        if (cur.cash < upfront) {
          get().pushToast(`Butuh dana awal ${formatIdr(upfront)}.`, `Requires upfront ${formatIdr(upfront)}.`, 'warn');
          return;
        }
        const loanPrincipal = isKpr ? def.price - upfront : 0;
        const kprMonthly = isKpr ? computeKprMonthly(loanPrincipal, def.kprRateAnnual, def.kprYears) : 0;

        soundEngine.playMemoryUnlock();
        const updated: LifeState = {
          ...cur,
          cash: cur.cash - upfront,
          primary: { ...cur.primary, happiness: clamp(cur.primary.happiness + 10) },
          properties: [
            ...cur.properties,
            {
              id: `prop_${Date.now()}`,
              propertyId: def.id,
              boughtAge: cur.age,
              boughtYear: cur.currentYear,
              purchasePrice: def.price,
              marketValue: def.price,
              isKpr,
              kprMonthlyPayment: kprMonthly,
              kprRemainingMonths: isKpr ? def.kprYears * 12 : 0,
              rentalMonthlyIncome: def.rentalMonthlyIncome,
            },
          ],
          diary: [
            {
              id: `d_prop_${Date.now()}`,
              age: cur.age,
              year: cur.currentYear,
              category: 'milestone',
              title: { id: `Akad Properti: ${def.name.id}`, en: `Property Acquired: ${def.name.en}` },
              body: isKpr
                ? { id: `DP ${formatIdr(upfront)}, cicilan KPR ${formatIdr(kprMonthly)}/bln selama ${def.kprYears} tahun.`, en: `DP ${formatIdr(upfront)}, mortgage ${formatIdr(kprMonthly)}/mo for ${def.kprYears} yrs.` }
                : { id: `Lunas tunai ${formatIdr(def.price)}! Sertifikat kini atas namamu.`, en: `Paid cash ${formatIdr(def.price)}! Deed is now in your name.` },
            },
            ...cur.diary,
          ],
        };
        const { life, allUnlockedStamps } = finalizeStamps(updated, get().allUnlockedStamps);
        set({ life, allUnlockedStamps });
        get().pushToast(`${def.name.id} berhasil dimiliki!`, `${def.name.en} acquired!`, 'success');
      },

      buyGadget: (kind) => {
        const cur = get().life;
        if (!cur) return;
        const def = GADGETS_CATALOG.find((g) => g.kind === kind);
        if (!def) return;
        if (cur.cash < def.price) {
          get().pushToast(`Harga ${formatIdr(def.price)}.`, `Price is ${formatIdr(def.price)}.`, 'warn');
          return;
        }
        soundEngine.playCoin();
        const others = cur.gadgets.filter((g) => g.kind !== kind);
        set({
          life: {
            ...cur,
            cash: cur.cash - def.price,
            primary: { ...cur.primary, happiness: clamp(cur.primary.happiness + 3) },
            gadgets: [...others, { kind, boughtAge: cur.age, expiresAge: cur.age + def.durationYears }],
          },
        });
        get().pushToast(`${def.name.id} aktif untuk ${def.durationYears} tahun!`, `${def.name.en} active for ${def.durationYears} yrs!`, 'success');
      },

      repayDebt: (kind, amount) => {
        const cur = get().life;
        if (!cur) return;
        const owed = kind === 'pinjol' ? cur.pinjolDebt : cur.paylaterDebt;
        const pay = Math.min(owed, cur.cash, Math.round(amount));
        if (pay <= 0) return;
        soundEngine.playCorrect();
        set({
          life: {
            ...cur,
            cash: cur.cash - pay,
            pinjolDebt: kind === 'pinjol' ? cur.pinjolDebt - pay : cur.pinjolDebt,
            paylaterDebt: kind === 'paylater' ? cur.paylaterDebt - pay : cur.paylaterDebt,
            primary: { ...cur.primary, stress: clamp(cur.primary.stress - 5) },
          },
        });
        get().pushToast(`Utang terbayar ${formatIdr(pay)}!`, `Repaid ${formatIdr(pay)} of debt!`, 'success');
      },

      // --- SHORTCUTS: MOVE ---
      moveToCity: (cityId) => {
        const cur = get().life;
        if (!cur || (cur.cityId === cityId && !cur.countryId)) return;
        const moveFee = 3_500_000;
        if (cur.cash < moveFee && cur.age >= 18) {
          get().pushToast(`Biaya pindah kota ${formatIdr(moveFee)}.`, `City relocation costs ${formatIdr(moveFee)}.`, 'warn');
          return;
        }
        const city = getCityById(cityId);
        soundEngine.playCardSlide();
        const updated: LifeState = {
          ...cur,
          cash: cur.age >= 18 ? cur.cash - moveFee : cur.cash,
          cityId,
          countryId: null,
          flags: { ...cur.flags, moved_city: true },
          diary: [
            {
              id: `d_move_${Date.now()}`,
              age: cur.age,
              year: cur.currentYear,
              category: 'milestone',
              title: { id: `Pindah ke ${city.name}`, en: `Relocated to ${city.name}` },
              body: city.tagline,
            },
            ...cur.diary,
          ],
        };
        const { life, allUnlockedStamps } = finalizeStamps(updated, get().allUnlockedStamps);
        set({ life, allUnlockedStamps, shortcutModal: null });
        get().pushToast(`Selamat datang di ${city.name}!`, `Welcome to ${city.name}!`, 'success');
      },

      moveToCountry: (countryId) => {
        const cur = get().life;
        if (!cur) return;
        const c = getCountryById(countryId);
        if (!c) return;
        if (cur.secondary.english < c.minEnglish) {
          get().pushToast(`Butuh Bahasa Inggris minimal ${c.minEnglish}.`, `Requires English ${c.minEnglish}+.`, 'warn');
          return;
        }
        if (cur.cash < c.moveCost) {
          get().pushToast(`Biaya visa & tiket butuh ${formatIdr(c.moveCost)}.`, `Visa & flight require ${formatIdr(c.moveCost)}.`, 'warn');
          return;
        }
        soundEngine.playMemoryUnlock();
        const updated: LifeState = {
          ...cur,
          cash: cur.cash - c.moveCost,
          countryId,
          flags: { ...cur.flags, lived_abroad: true },
          job: cur.job
            ? {
                ...cur.job,
                baseSalary: Math.round(cur.job.baseSalary * 1.45),
                organization: `${cur.job.organization} (${c.airportCode})`,
              }
            : null,
          diary: [
            {
              id: `d_abroad_${Date.now()}`,
              age: cur.age,
              year: cur.currentYear,
              category: 'milestone',
              title: { id: `Merantau ke ${c.name.id} (${c.airportCode})`, en: `Moved Abroad to ${c.name.en} (${c.airportCode})` },
              body: { id: 'Paspor baru dicap—kehidupan lintas benua dimulai.', en: 'Passport stamped—a new chapter abroad begins.' },
            },
            ...cur.diary,
          ],
        };
        const { life, allUnlockedStamps } = finalizeStamps(updated, get().allUnlockedStamps);
        set({ life, allUnlockedStamps, shortcutModal: null });
        get().pushToast(`Resmi tinggal di ${c.name.id}!`, `Now living in ${c.name.en}!`, 'success');
      },
    }),
    {
      name: 'itslife-sandbox-v3',
      storage: createJSONStorage(() => safeStorage),
      partialize: (s) => ({
        life: s.life,
        archivedLives: s.archivedLives,
        allUnlockedStamps: s.allUnlockedStamps,
        totalLivesStarted: s.totalLivesStarted,
      }),
    }
  )
);
