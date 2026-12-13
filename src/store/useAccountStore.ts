import { create } from 'zustand';
import { Language } from '@/types/story';
import { ArchivedLifeSummary, LifeSaveSlot, LifeState } from '@/life/types';
import {
  AccountAuthErrorCode,
  AccountCloudSavePayload,
  AuthenticatedAccount,
  loginPlayerAccount,
  logoutPlayerAccount,
  promoteLocalAccountToCloud,
  registerPlayerAccount,
  restorePlayerAccountSession,
  syncPlayerAccountSave,
} from '@/lib/accountAuth';
import { useLifeStore } from '@/life/useLifeStore';
import { useGameStore } from '@/store/useGameStore';
import { soundEngine } from '@/engine/audio';

export type AccountModalTab = 'login' | 'register';
export type AccountSyncStatus = 'idle' | 'syncing' | 'synced' | 'local';

function safePlaySound(fn: () => void): void {
  try {
    fn();
  } catch {
    // Ignore strict mobile WebView / AudioContext unlock errors
  }
}

/**
 * Keeps each synced save slot fast and well below the 1.5 MB cloud payload cap by capping
 * nested rewind checkpoints & long logs while preserving 100% of current stats, assets, career, and family.
 */
function compactLifeForCloud(life: LifeState): LifeState {
  const base: LifeState = {
    ...life,
    diary: Array.isArray(life.diary) ? life.diary.slice(0, 120) : [],
    ledger: Array.isArray(life.ledger) ? life.ledger.slice(0, 100) : [],
    checkpoints: Array.isArray(life.checkpoints) ? life.checkpoints.slice(0, 6) : [],
  };
  try {
    if (JSON.stringify(base).length > 320_000) {
      return { ...base, checkpoints: [] };
    }
  } catch {
    return { ...base, checkpoints: [] };
  }
  return base;
}

/**
 * Snapshots all 3 Life Save Slots, stamps, dynasty/archived lives, and Story archive
 * into a single portable payload for zero-loss Guest->Account linking and cross-device cloud sync.
 */
export function buildAccountCloudSavePayload(): AccountCloudSavePayload {
  const lifeStore = useLifeStore.getState();
  const gameStore = useGameStore.getState();

  const activeSlotId: 1 | 2 | 3 =
    lifeStore.activeSlotId === 1 || lifeStore.activeSlotId === 2 || lifeStore.activeSlotId === 3
      ? lifeStore.activeSlotId
      : 1;

  // Ensure the active life is mirrored into its slot safely and compacted for cloud sync
  const rawSlots: Partial<Record<1 | 2 | 3, LifeSaveSlot>> = {
    ...(lifeStore.saveSlots && typeof lifeStore.saveSlots === 'object' ? lifeStore.saveSlots : {}),
  };
  if (lifeStore.life) {
    rawSlots[activeSlotId] = {
      slotId: activeSlotId,
      savedAt: new Date().toISOString(),
      life: lifeStore.life,
    };
  }

  const mergedSlots: Partial<Record<1 | 2 | 3, LifeSaveSlot>> = {};
  for (const slotId of [1, 2, 3] as const) {
    const entry = rawSlots[slotId];
    if (entry && entry.life) {
      mergedSlots[slotId] = {
        ...entry,
        life: compactLifeForCloud(entry.life),
      };
    }
  }

  return {
    v: 1,
    savedAt: new Date().toISOString(),
    life: {
      activeSlotId,
      saveSlots: mergedSlots,
      archivedLives: Array.isArray(lifeStore.archivedLives) ? lifeStore.archivedLives.slice(0, 40) : [],
      allUnlockedStamps: Array.isArray(lifeStore.allUnlockedStamps) ? lifeStore.allUnlockedStamps : [],
      totalLivesStarted: typeof lifeStore.totalLivesStarted === 'number' ? lifeStore.totalLivesStarted : 0,
    },
    story: {
      unlockedEndings: gameStore.unlockedEndings ?? {},
      discoveredNodes: gameStore.discoveredNodes ?? {},
      discoveredKeepsakes: Array.isArray(gameStore.discoveredKeepsakes) ? gameStore.discoveredKeepsakes : [],
      dailyCompletedDates: Array.isArray(gameStore.dailyCompletedDates) ? gameStore.dailyCompletedDates : [],
      totalRuns: Array.isArray(gameStore.completedRuns) ? gameStore.completedRuns.length : 0,
    },
  };
}

function mergeRecordOfArrays(
  a: Record<string, string[]>,
  b: Record<string, string[]>
): Record<string, string[]> {
  const merged: Record<string, string[]> = { ...a };
  for (const [k, list] of Object.entries(b)) {
    merged[k] = Array.from(new Set([...(merged[k] ?? []), ...list]));
  }
  return merged;
}

/**
 * Merges a remote account cloud save into local Zustand stores without losing any
 * locally earned stamps, dynasty archives, or non-conflicting slots.
 */
export function mergeCloudPayloadIntoLocalStores(
  remote: AccountCloudSavePayload | null | undefined
): { hadExtraLocalData: boolean } {
  if (!remote || remote.v !== 1 || !remote.life) {
    return { hadExtraLocalData: true };
  }

  const localLife = useLifeStore.getState();
  const localGame = useGameStore.getState();

  const localActiveSlot: 1 | 2 | 3 =
    localLife.activeSlotId === 1 || localLife.activeSlotId === 2 || localLife.activeSlotId === 3
      ? localLife.activeSlotId
      : 1;

  const localSlots: Partial<Record<1 | 2 | 3, LifeSaveSlot>> = {
    ...(localLife.saveSlots && typeof localLife.saveSlots === 'object' ? localLife.saveSlots : {}),
  };
  if (localLife.life) {
    localSlots[localActiveSlot] = {
      slotId: localActiveSlot,
      savedAt: new Date().toISOString(),
      life: localLife.life,
    };
  }

  const remoteSlots = remote.life.saveSlots && typeof remote.life.saveSlots === 'object' ? remote.life.saveSlots : {};
  const mergedSlots: Partial<Record<1 | 2 | 3, LifeSaveSlot>> = {};
  let hadExtraLocalData = false;

  for (const slotId of [1, 2, 3] as const) {
    const rSlot = remoteSlots[slotId];
    const lSlot = localSlots[slotId];
    if (rSlot && lSlot) {
      const rTime = Date.parse(rSlot.savedAt) || 0;
      const lTime = Date.parse(lSlot.savedAt) || 0;
      if (lTime > rTime + 1500) {
        mergedSlots[slotId] = lSlot;
        hadExtraLocalData = true;
      } else {
        mergedSlots[slotId] = rSlot;
      }
    } else if (rSlot) {
      mergedSlots[slotId] = rSlot;
    } else if (lSlot) {
      mergedSlots[slotId] = lSlot;
      hadExtraLocalData = true;
    }
  }

  const localStamps = Array.isArray(localLife.allUnlockedStamps) ? localLife.allUnlockedStamps : [];
  const mergedStamps = Array.from(
    new Set([...(Array.isArray(remote.life.allUnlockedStamps) ? remote.life.allUnlockedStamps : []), ...localStamps])
  );
  if (mergedStamps.length > (remote.life.allUnlockedStamps?.length ?? 0)) {
    hadExtraLocalData = true;
  }

  const archivedMap = new Map<string, ArchivedLifeSummary>();
  for (const item of [
    ...(Array.isArray(remote.life.archivedLives) ? remote.life.archivedLives : []),
    ...(Array.isArray(localLife.archivedLives) ? localLife.archivedLives : []),
  ]) {
    if (item && item.id) archivedMap.set(item.id, item);
  }
  const mergedArchived = Array.from(archivedMap.values()).slice(0, 40);
  if (mergedArchived.length > (remote.life.archivedLives?.length ?? 0)) {
    hadExtraLocalData = true;
  }

  const targetSlotId: 1 | 2 | 3 =
    mergedSlots[remote.life.activeSlotId]
      ? remote.life.activeSlotId
      : mergedSlots[localActiveSlot]
      ? localActiveSlot
      : ([1, 2, 3] as const).find((id) => Boolean(mergedSlots[id])) ?? 1;

  const targetLife = mergedSlots[targetSlotId]?.life ?? null;

  useLifeStore.setState({
    activeSlotId: targetSlotId,
    saveSlots: mergedSlots,
    life: targetLife,
    archivedLives: mergedArchived,
    allUnlockedStamps: mergedStamps,
    totalLivesStarted: Math.max(remote.life.totalLivesStarted ?? 0, localLife.totalLivesStarted ?? 0),
  });

  if (remote.story) {
    const mergedEndings = mergeRecordOfArrays(
      remote.story.unlockedEndings ?? {},
      localGame.unlockedEndings ?? {}
    );
    const mergedNodes = mergeRecordOfArrays(
      remote.story.discoveredNodes ?? {},
      localGame.discoveredNodes ?? {}
    );
    const mergedKeepsakes = Array.from(
      new Set([...(remote.story.discoveredKeepsakes ?? []), ...(localGame.discoveredKeepsakes ?? [])])
    );
    const mergedDaily = Array.from(
      new Set([...(remote.story.dailyCompletedDates ?? []), ...(localGame.dailyCompletedDates ?? [])])
    );

    useGameStore.setState({
      unlockedEndings: mergedEndings,
      discoveredNodes: mergedNodes,
      discoveredKeepsakes: mergedKeepsakes,
      dailyCompletedDates: mergedDaily,
    });
  }

  return { hadExtraLocalData };
}

interface AccountStoreState {
  account: AuthenticatedAccount | null;
  hydrated: boolean;
  modalOpen: boolean;
  modalTab: AccountModalTab;
  isSubmitting: boolean;
  errorCode: AccountAuthErrorCode | null;
  errorMessage: string | null;
  syncStatus: AccountSyncStatus;
  lastSyncedAt: string | null;

  openModal: (tab?: AccountModalTab) => void;
  closeModal: () => void;
  setModalTab: (tab: AccountModalTab) => void;
  clearError: () => void;

  restoreSession: () => Promise<void>;
  register: (username: string, password: string, lang: Language) => Promise<boolean>;
  login: (username: string, password: string, lang: Language) => Promise<boolean>;
  promoteToCloud: (password: string, lang: Language) => Promise<boolean>;
  syncNow: (showFeedback?: boolean) => Promise<boolean>;
  signOut: (lang: Language) => Promise<void>;
}

let autoSyncTimer: number | null = null;
let autoSyncAttached = false;

export const useAccountStore = create<AccountStoreState>((set, get) => ({
  account: null,
  hydrated: false,
  modalOpen: false,
  modalTab: 'login',
  isSubmitting: false,
  errorCode: null,
  errorMessage: null,
  syncStatus: 'idle',
  lastSyncedAt: null,

  openModal: (tab) => {
    safePlaySound(() => soundEngine.playCardSlide());
    set((s) => ({
      modalOpen: true,
      modalTab: tab ?? s.modalTab,
      errorCode: null,
      errorMessage: null,
    }));
  },

  closeModal: () => set({ modalOpen: false, errorCode: null, errorMessage: null }),

  setModalTab: (tab) => {
    safePlaySound(() => soundEngine.playClick());
    set({ modalTab: tab, errorCode: null, errorMessage: null });
  },

  clearError: () => set({ errorCode: null, errorMessage: null }),

  restoreSession: async () => {
    try {
      const res = await restorePlayerAccountSession();
      if (res.ok && res.account) {
        set({
          account: res.account,
          hydrated: true,
          syncStatus: res.account.isLive ? 'synced' : 'local',
          lastSyncedAt: res.account.updatedAt,
        });
        if (res.savePayload) {
          const { hadExtraLocalData } = mergeCloudPayloadIntoLocalStores(res.savePayload);
          if (hadExtraLocalData) {
            void get().syncNow();
          }
        }
        attachAutoCloudSync();
      } else {
        set({ account: null, hydrated: true, syncStatus: 'idle' });
      }
    } catch {
      set({ account: null, hydrated: true, syncStatus: 'idle' });
    }
  },

  register: async (username, password, lang) => {
    set({ isSubmitting: true, errorCode: null, errorMessage: null });
    try {
      const guestSnapshot = buildAccountCloudSavePayload();
      const res = await registerPlayerAccount(username, password, guestSnapshot, lang);

      if (!res.ok || !res.account) {
        set({
          isSubmitting: false,
          errorCode: res.code ?? 'NETWORK_ERROR',
          errorMessage: res.message ?? (lang === 'id' ? 'Gagal membuat akun.' : 'Failed to create account.'),
        });
        return false;
      }

      safePlaySound(() => soundEngine.playMemoryUnlock());
      useGameStore.setState({ playerName: `@${res.account.username}` });
      set({
        account: res.account,
        hydrated: true,
        isSubmitting: false,
        errorCode: null,
        errorMessage: null,
        modalOpen: false,
        syncStatus: res.account.isLive ? 'synced' : 'local',
        lastSyncedAt: res.account.updatedAt ?? new Date().toISOString(),
      });
      attachAutoCloudSync();
      useLifeStore
        .getState()
        .pushToast(
          res.account.isLive
            ? `Akun @${res.account.username} tersimpan di Cloud! Sekarang bisa login di HP maupun laptop lain.`
            : `Offline: akun @${res.account.username} baru tersimpan lokal di perangkat ini. Buka menu akun saat online untuk unggah ke Cloud.`,
          res.account.isLive
            ? `Account @${res.account.username} is Cloud Synced! You can now log in on any device.`
            : `Offline: @${res.account.username} was saved locally only. Open the Account menu while online to upload it to Cloud.`,
          res.account.isLive ? 'success' : 'warn'
        );
      return true;
    } catch {
      set({
        isSubmitting: false,
        errorCode: 'NETWORK_ERROR',
        errorMessage:
          lang === 'id'
            ? 'Terjadi kendala saat membuat akun. Coba lagi sebentar ya.'
            : 'Something went wrong while creating your account. Please try again.',
      });
      return false;
    }
  },

  login: async (username, password, lang) => {
    set({ isSubmitting: true, errorCode: null, errorMessage: null });
    try {
      const res = await loginPlayerAccount(username, password, lang);

      if (!res.ok || !res.account) {
        set({
          isSubmitting: false,
          errorCode: res.code ?? 'INVALID_CREDENTIALS',
          errorMessage:
            res.message ?? (lang === 'id' ? 'Username atau password salah.' : 'Invalid username or password.'),
        });
        return false;
      }

      safePlaySound(() => soundEngine.playMemoryUnlock());
      const { hadExtraLocalData } = mergeCloudPayloadIntoLocalStores(res.savePayload);
      useGameStore.setState({ playerName: `@${res.account.username}` });

      set({
        account: res.account,
        hydrated: true,
        isSubmitting: false,
        errorCode: null,
        errorMessage: null,
        modalOpen: false,
        syncStatus: res.account.isLive ? 'synced' : 'local',
        lastSyncedAt: res.account.updatedAt ?? new Date().toISOString(),
      });
      attachAutoCloudSync();

      if (hadExtraLocalData) {
        void get().syncNow();
      }

      useLifeStore
        .getState()
        .pushToast(
          res.account.isLive
            ? `Selamat datang kembali, @${res.account.username}! Progres Cloud tersinkronisasi.`
            : `Masuk secara lokal sebagai @${res.account.username}. Buka menu akun untuk sinkron ke Cloud.`,
          res.account.isLive
            ? `Welcome back, @${res.account.username}! Cloud progress synced.`
            : `Signed in locally as @${res.account.username}. Open Account menu to enable Cloud Sync.`,
          res.account.isLive ? 'success' : 'warn'
        );
      return true;
    } catch {
      set({
        isSubmitting: false,
        errorCode: 'NETWORK_ERROR',
        errorMessage:
          lang === 'id'
            ? 'Terjadi kendala saat masuk. Coba lagi atau buat akun baru.'
            : 'Something went wrong while signing in. Please try again.',
      });
      return false;
    }
  },

  promoteToCloud: async (password, lang) => {
    const acc = get().account;
    if (!acc) return false;
    set({ isSubmitting: true, errorCode: null, errorMessage: null });
    try {
      const localSnapshot = buildAccountCloudSavePayload();
      const res = await promoteLocalAccountToCloud(acc.username, password, localSnapshot, lang);

      if (!res.ok || !res.account) {
        set({
          isSubmitting: false,
          errorCode: res.code ?? 'NETWORK_ERROR',
          errorMessage:
            res.message ??
            (lang === 'id'
              ? 'Belum bisa terhubung ke Cloud. Periksa koneksi lalu coba lagi.'
              : 'Could not reach Cloud right now. Check your connection and try again.'),
        });
        return false;
      }

      safePlaySound(() => soundEngine.playMemoryUnlock());
      if (res.savePayload && res.savePayload !== localSnapshot) {
        const { hadExtraLocalData } = mergeCloudPayloadIntoLocalStores(res.savePayload);
        if (hadExtraLocalData) {
          void syncPlayerAccountSave(res.account, buildAccountCloudSavePayload());
        }
      }

      set({
        account: res.account,
        isSubmitting: false,
        errorCode: null,
        errorMessage: null,
        syncStatus: 'synced',
        lastSyncedAt: res.account.updatedAt ?? new Date().toISOString(),
      });
      attachAutoCloudSync();
      useLifeStore
        .getState()
        .pushToast(
          `Berhasil! Akun @${res.account.username} sekarang aktif di Cloud dan bisa login di semua device.`,
          `Success! @${res.account.username} is now Cloud Synced and accessible on all devices.`,
          'success'
        );
      return true;
    } catch {
      set({
        isSubmitting: false,
        errorCode: 'NETWORK_ERROR',
        errorMessage:
          lang === 'id'
            ? 'Gagal mengunggah ke Cloud. Coba lagi sebentar ya.'
            : 'Failed to upload to Cloud. Please try again.',
      });
      return false;
    }
  },

  syncNow: async (showFeedback = false) => {
    const acc = get().account;
    if (!acc) return false;
    set({ syncStatus: 'syncing' });
    try {
      const payload = buildAccountCloudSavePayload();
      const res = await syncPlayerAccountSave(acc, payload);
      set({
        syncStatus: res.ok && res.isLive ? 'synced' : 'local',
        lastSyncedAt: res.updatedAt ?? get().lastSyncedAt,
      });
      if (showFeedback) {
        useLifeStore
          .getState()
          .pushToast(
            res.ok && res.isLive
              ? 'Progres berhasil disinkronkan ke Cloud!'
              : 'Belum tersambung ke Cloud — progres tetap aman di perangkat ini.',
            res.ok && res.isLive
              ? 'Progress synced to Cloud!'
              : 'Cloud unreachable — progress remains saved on this device.',
            res.ok && res.isLive ? 'success' : 'warn'
          );
      }
      return res.ok && res.isLive;
    } catch {
      set({ syncStatus: 'local' });
      return false;
    }
  },

  signOut: async (lang) => {
    const acc = get().account;
    try {
      await logoutPlayerAccount(acc);
    } catch {
      // ignore network signout failure
    }
    safePlaySound(() => soundEngine.playClick());
    set({
      account: null,
      modalOpen: false,
      syncStatus: 'idle',
      lastSyncedAt: null,
      errorCode: null,
      errorMessage: null,
    });
    useLifeStore
      .getState()
      .pushToast(
        lang === 'id'
          ? 'Keluar ke Mode Tamu. Progres lokal tetap aman di perangkat ini.'
          : 'Signed out to Guest Mode. Local saves remain safe on this device.',
        'Signed out to Guest Mode. Local saves remain safe on this device.',
        'info'
      );
  },
}));

function scheduleDebouncedSync(): void {
  if (!useAccountStore.getState().account) return;
  if (autoSyncTimer !== null && typeof window !== 'undefined') {
    window.clearTimeout(autoSyncTimer);
  }
  if (typeof window !== 'undefined') {
    autoSyncTimer = window.setTimeout(() => {
      autoSyncTimer = null;
      void useAccountStore.getState().syncNow();
    }, 1200);
  }
}

export function attachAutoCloudSync(): void {
  if (autoSyncAttached) return;
  autoSyncAttached = true;

  let prevLifeRef = useLifeStore.getState().life;
  let prevSlotsRef = useLifeStore.getState().saveSlots;
  let prevStampsRef = useLifeStore.getState().allUnlockedStamps;
  let prevArchivedRef = useLifeStore.getState().archivedLives;

  useLifeStore.subscribe((state) => {
    if (
      state.life !== prevLifeRef ||
      state.saveSlots !== prevSlotsRef ||
      state.allUnlockedStamps !== prevStampsRef ||
      state.archivedLives !== prevArchivedRef
    ) {
      prevLifeRef = state.life;
      prevSlotsRef = state.saveSlots;
      prevStampsRef = state.allUnlockedStamps;
      prevArchivedRef = state.archivedLives;
      scheduleDebouncedSync();
    }
  });

  let prevEndingsRef = useGameStore.getState().unlockedEndings;
  let prevKeepsakesRef = useGameStore.getState().discoveredKeepsakes;
  useGameStore.subscribe((state) => {
    if (
      state.unlockedEndings !== prevEndingsRef ||
      state.discoveredKeepsakes !== prevKeepsakesRef
    ) {
      prevEndingsRef = state.unlockedEndings;
      prevKeepsakesRef = state.discoveredKeepsakes;
      scheduleDebouncedSync();
    }
  });
}
