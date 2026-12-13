import { Language, LocalizedText } from '@/types/story';
import { ArchivedLifeSummary, LifeSaveSlot } from '@/life/types';
import { getSupabaseClient, isSupabaseConfigured } from '@/lib/supabase';

export const USERNAME_REGEX = /^[a-zA-Z0-9_]{3,20}$/;
export const MIN_PASSWORD_LEN = 6;
export const MAX_PASSWORD_LEN = 128;

const SESSION_STORAGE_KEY = 'itslife_account_session_v1';
const LOCAL_ACCOUNTS_KEY = 'itslife_local_accounts_v1';

export type AccountAuthErrorCode =
  | 'INVALID_USERNAME'
  | 'WEAK_PASSWORD'
  | 'USERNAME_TAKEN'
  | 'ACCOUNT_NOT_FOUND'
  | 'INVALID_CREDENTIALS'
  | 'CLOUD_UNREACHABLE_LOGIN'
  | 'INVALID_SESSION'
  | 'PAYLOAD_TOO_LARGE'
  | 'NETWORK_ERROR';

export const AUTH_ERROR_COPY: Record<AccountAuthErrorCode, LocalizedText> = {
  INVALID_USERNAME: {
    id: 'Username harus 3–20 karakter tanpa spasi/email (huruf, angka, atau _). Contoh: khaerul_km',
    en: 'Username must be 3–20 characters without spaces/email (letters, numbers, or _). Example: khaerul_km',
  },
  WEAK_PASSWORD: {
    id: 'Password minimal 6 karakter.',
    en: 'Password must be at least 6 characters.',
  },
  USERNAME_TAKEN: {
    id: 'Username sudah dipakai. Coba kombinasi lain atau pindah ke tab Masuk.',
    en: 'Username already taken. Try another handle or switch to Log In.',
  },
  ACCOUNT_NOT_FOUND: {
    id: 'Akun dengan username ini belum terdaftar. Buat akun baru dalam 1 klik di bawah!',
    en: 'No account found with this username yet. Create it in 1 tap below!',
  },
  INVALID_CREDENTIALS: {
    id: 'Password salah untuk username ini. Cek kembali huruf besar/kecil passwordmu.',
    en: 'Incorrect password for this username. Please check your password and try again.',
  },
  CLOUD_UNREACHABLE_LOGIN: {
    id: 'Jaringan saat ini tidak bisa menjangkau server cloud & akun belum ada di perangkat ini. Kamu bisa klik Buat Akun di bawah untuk langsung main (tersimpan lokal), atau aktifkan Private DNS (1.1.1.1 / dns.google) untuk cloud sync.',
    en: 'Could not reach the cloud server on this network and no local account was found on this device. Tap Create Account below to play locally, or enable Private DNS (1.1.1.1 / dns.google) for cloud sync.',
  },
  INVALID_SESSION: {
    id: 'Sesi login berakhir. Silakan masuk kembali.',
    en: 'Session expired. Please log in again.',
  },
  PAYLOAD_TOO_LARGE: {
    id: 'Data simpanan melebihi batas sinkronisasi cloud.',
    en: 'Save payload exceeds cloud sync size limit.',
  },
  NETWORK_ERROR: {
    id: 'Koneksi sedang terganggu. Progres tetap aman tersimpan lokal.',
    en: 'Connection interrupted. Progress remains safely stored locally.',
  },
};

export interface AccountCloudSavePayload {
  v: 1;
  savedAt: string;
  life: {
    activeSlotId: 1 | 2 | 3;
    saveSlots: Partial<Record<1 | 2 | 3, LifeSaveSlot>>;
    archivedLives: ArchivedLifeSummary[];
    allUnlockedStamps: string[];
    totalLivesStarted: number;
  };
  story: {
    unlockedEndings: Record<string, string[]>;
    discoveredNodes: Record<string, string[]>;
    discoveredKeepsakes: string[];
    dailyCompletedDates: string[];
    totalRuns: number;
  };
}

export interface AuthenticatedAccount {
  accountId: string;
  username: string;
  sessionToken: string;
  isLive: boolean;
  updatedAt: string | null;
}

export interface AuthActionResult {
  ok: boolean;
  account?: AuthenticatedAccount;
  savePayload?: AccountCloudSavePayload | null;
  code?: AccountAuthErrorCode;
  message?: string;
}

interface StoredSessionRef {
  token: string;
  username: string;
  accountId: string;
  isLive: boolean;
}

interface LocalAccountRecord {
  id: string;
  username: string;
  usernameLower: string;
  saltHex: string;
  passwordHashHex: string;
  savePayload: AccountCloudSavePayload | null;
  updatedAt: string;
}

export function validateUsernameInput(raw: string): { ok: boolean; clean: string; code?: AccountAuthErrorCode } {
  const clean = raw.trim().replace(/^@+/, '');
  if (!USERNAME_REGEX.test(clean)) {
    return { ok: false, clean, code: 'INVALID_USERNAME' };
  }
  return { ok: true, clean };
}

export function validatePasswordInput(raw: string): { ok: boolean; code?: AccountAuthErrorCode } {
  if (!raw || raw.length < MIN_PASSWORD_LEN || raw.length > MAX_PASSWORD_LEN) {
    return { ok: false, code: 'WEAK_PASSWORD' };
  }
  return { ok: true };
}

export function formatAuthError(code: AccountAuthErrorCode | undefined, lang: Language): string {
  if (!code) return AUTH_ERROR_COPY.NETWORK_ERROR[lang];
  return (AUTH_ERROR_COPY[code] ?? AUTH_ERROR_COPY.NETWORK_ERROR)[lang];
}

export function getStoredAccountSession(): StoredSessionRef | null {
  try {
    const raw = window.localStorage.getItem(SESSION_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<StoredSessionRef>;
    if (parsed && typeof parsed.token === 'string' && typeof parsed.username === 'string') {
      return {
        token: parsed.token,
        username: parsed.username,
        accountId: typeof parsed.accountId === 'string' ? parsed.accountId : '',
        isLive: Boolean(parsed.isLive),
      };
    }
    return null;
  } catch {
    return null;
  }
}

export function getStoredAccountSessionToken(): string | null {
  const ref = getStoredAccountSession();
  return ref?.isLive ? ref.token : null;
}

export function getStoredAccountUsername(): string | null {
  return getStoredAccountSession()?.username ?? null;
}

function saveStoredAccountSession(ref: StoredSessionRef | null): void {
  try {
    if (!ref) {
      window.localStorage.removeItem(SESSION_STORAGE_KEY);
    } else {
      window.localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(ref));
    }
  } catch {
    // Graceful fallback if storage unavailable
  }
}

// =========================================================================
// Salted SHA-256 helper for offline / fallback local accounts
// =========================================================================
function randomHex(byteCount: number): string {
  const bytes = new Uint8Array(byteCount);
  if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
    crypto.getRandomValues(bytes);
  } else {
    for (let i = 0; i < byteCount; i += 1) {
      bytes[i] = Math.floor(Math.random() * 256);
    }
  }
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
}

async function hashSaltedPassword(saltHex: string, password: string): Promise<string> {
  const input = `${saltHex}:itslife_v1:${password}`;
  try {
    if (typeof crypto !== 'undefined' && crypto.subtle && typeof crypto.subtle.digest === 'function') {
      const data = new TextEncoder().encode(input);
      const buf = await crypto.subtle.digest('SHA-256', data);
      return Array.from(new Uint8Array(buf), (b) => b.toString(16).padStart(2, '0')).join('');
    }
  } catch {
    // Fall back safely on restricted mobile WebViews where crypto.subtle throws
  }
  // Deterministic fallback hash for non-WebCrypto runtimes
  let h1 = 0x811c9dc5;
  let h2 = 0x1000193;
  for (let i = 0; i < input.length; i += 1) {
    const ch = input.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 0x01000193) >>> 0;
    h2 = Math.imul(h2 ^ (ch + i), 0x85ebca6b) >>> 0;
  }
  return `${h1.toString(16).padStart(8, '0')}${h2.toString(16).padStart(8, '0')}`;
}

function readLocalAccounts(): LocalAccountRecord[] {
  try {
    const raw = window.localStorage.getItem(LOCAL_ACCOUNTS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as LocalAccountRecord[]) : [];
  } catch {
    return [];
  }
}

function writeLocalAccounts(list: LocalAccountRecord[]): void {
  try {
    window.localStorage.setItem(LOCAL_ACCOUNTS_KEY, JSON.stringify(list));
  } catch {
    // ignore storage quota errors
  }
}

function isCloudSavePayload(raw: unknown): raw is AccountCloudSavePayload {
  if (!raw || typeof raw !== 'object') return false;
  const obj = raw as Record<string, unknown>;
  return obj.v === 1 && typeof obj.life === 'object' && obj.life !== null;
}

// =========================================================================
// 1. REGISTER (Supabase RPC with salted localStorage fallback)
// =========================================================================
export async function registerPlayerAccount(
  usernameInput: string,
  password: string,
  initialSave: AccountCloudSavePayload | null,
  lang: Language
): Promise<AuthActionResult> {
  const uCheck = validateUsernameInput(usernameInput);
  if (!uCheck.ok) {
    return { ok: false, code: uCheck.code, message: formatAuthError(uCheck.code, lang) };
  }
  const pCheck = validatePasswordInput(password);
  if (!pCheck.ok) {
    return { ok: false, code: pCheck.code, message: formatAuthError(pCheck.code, lang) };
  }

  const client = getSupabaseClient();
  if (client && isSupabaseConfigured()) {
    try {
      const { data, error } = await client.rpc('register_player_account', {
        p_username: uCheck.clean,
        p_password: password,
        p_initial_save: initialSave ?? {},
      });
      if (!error && data && typeof data === 'object') {
        const res = data as Record<string, unknown>;
        if (res.ok === true && typeof res.session_token === 'string') {
          const account: AuthenticatedAccount = {
            accountId: String(res.account_id),
            username: String(res.username),
            sessionToken: res.session_token,
            isLive: true,
            updatedAt: typeof res.updated_at === 'string' ? res.updated_at : new Date().toISOString(),
          };
          saveStoredAccountSession({
            token: account.sessionToken,
            username: account.username,
            accountId: account.accountId,
            isLive: true,
          });
          return { ok: true, account, savePayload: initialSave };
        }
        const code = (res.code as AccountAuthErrorCode) || 'NETWORK_ERROR';
        return { ok: false, code, message: formatAuthError(code, lang) };
      }
    } catch {
      // Fall through to local fallback if Supabase is unreachable
    }
  }

  // Graceful local fallback (offline / blocked ISP / no Supabase keys)
  const accounts = readLocalAccounts();
  const lower = uCheck.clean.toLowerCase();
  if (accounts.some((a) => a.usernameLower === lower)) {
    return { ok: false, code: 'USERNAME_TAKEN', message: formatAuthError('USERNAME_TAKEN', lang) };
  }

  const saltHex = randomHex(16);
  const passwordHashHex = await hashSaltedPassword(saltHex, password);
  const now = new Date().toISOString();
  const newAcc: LocalAccountRecord = {
    id: `local_acc_${randomHex(8)}`,
    username: uCheck.clean,
    usernameLower: lower,
    saltHex,
    passwordHashHex,
    savePayload: initialSave,
    updatedAt: now,
  };
  writeLocalAccounts([...accounts, newAcc]);

  const token = `local_${newAcc.id}_${randomHex(16)}`;
  const account: AuthenticatedAccount = {
    accountId: newAcc.id,
    username: newAcc.username,
    sessionToken: token,
    isLive: false,
    updatedAt: now,
  };
  saveStoredAccountSession({
    token,
    username: account.username,
    accountId: account.accountId,
    isLive: false,
  });
  return { ok: true, account, savePayload: initialSave };
}

// =========================================================================
// 2. LOGIN (Supabase RPC with salted localStorage fallback)
// =========================================================================
export async function loginPlayerAccount(
  usernameInput: string,
  password: string,
  lang: Language
): Promise<AuthActionResult> {
  const clean = usernameInput.trim().replace(/^@+/, '');
  if (!clean || !password) {
    return {
      ok: false,
      code: 'INVALID_CREDENTIALS',
      message: formatAuthError('INVALID_CREDENTIALS', lang),
    };
  }

  let cloudUnreachable = false;
  let cloudNotFound = false;

  const client = getSupabaseClient();
  if (client && isSupabaseConfigured()) {
    try {
      const { data, error } = await client.rpc('login_player_account', {
        p_username: clean,
        p_password: password,
      });
      if (!error && data && typeof data === 'object') {
        const res = data as Record<string, unknown>;
        if (res.ok === true && typeof res.session_token === 'string') {
          const account: AuthenticatedAccount = {
            accountId: String(res.account_id),
            username: String(res.username),
            sessionToken: res.session_token,
            isLive: true,
            updatedAt: typeof res.updated_at === 'string' ? res.updated_at : null,
          };
          saveStoredAccountSession({
            token: account.sessionToken,
            username: account.username,
            accountId: account.accountId,
            isLive: true,
          });
          return {
            ok: true,
            account,
            savePayload: isCloudSavePayload(res.save_payload) ? res.save_payload : null,
          };
        }
        const code = (res.code as AccountAuthErrorCode) || 'INVALID_CREDENTIALS';
        if (code === 'ACCOUNT_NOT_FOUND') {
          cloudNotFound = true;
        } else {
          return { ok: false, code, message: formatAuthError(code, lang) };
        }
      } else {
        cloudUnreachable = true;
      }
    } catch {
      cloudUnreachable = true;
    }
  }

  // Check local fallback accounts (covers offline mode or accounts created while cloud was blocked)
  const accounts = readLocalAccounts();
  const match = accounts.find((a) => a.usernameLower === clean.toLowerCase());
  if (!match) {
    const code: AccountAuthErrorCode =
      cloudUnreachable && !cloudNotFound ? 'CLOUD_UNREACHABLE_LOGIN' : 'ACCOUNT_NOT_FOUND';
    return {
      ok: false,
      code,
      message: formatAuthError(code, lang),
    };
  }
  const computed = await hashSaltedPassword(match.saltHex, password);
  if (computed !== match.passwordHashHex) {
    return {
      ok: false,
      code: 'INVALID_CREDENTIALS',
      message: formatAuthError('INVALID_CREDENTIALS', lang),
    };
  }

  const token = `local_${match.id}_${randomHex(16)}`;
  const account: AuthenticatedAccount = {
    accountId: match.id,
    username: match.username,
    sessionToken: token,
    isLive: false,
    updatedAt: match.updatedAt,
  };
  saveStoredAccountSession({
    token,
    username: account.username,
    accountId: account.accountId,
    isLive: false,
  });
  return {
    ok: true,
    account,
    savePayload: isCloudSavePayload(match.savePayload) ? match.savePayload : null,
  };
}

// =========================================================================
// 3. RESTORE SESSION ON PAGE LOAD
// =========================================================================
export async function restorePlayerAccountSession(): Promise<AuthActionResult> {
  const stored = getStoredAccountSession();
  if (!stored) return { ok: false, code: 'INVALID_SESSION' };

  if (stored.isLive) {
    const client = getSupabaseClient();
    if (client && isSupabaseConfigured()) {
      try {
        const { data, error } = await client.rpc('get_player_account_session', {
          p_session_token: stored.token,
        });
        if (!error && data && typeof data === 'object') {
          const res = data as Record<string, unknown>;
          if (res.ok === true && typeof res.username === 'string') {
            return {
              ok: true,
              account: {
                accountId: String(res.account_id),
                username: res.username,
                sessionToken: stored.token,
                isLive: true,
                updatedAt: typeof res.updated_at === 'string' ? res.updated_at : null,
              },
              savePayload: isCloudSavePayload(res.save_payload) ? res.save_payload : null,
            };
          }
          // Server explicitly rejected expired/revoked token
          saveStoredAccountSession(null);
          return { ok: false, code: 'INVALID_SESSION' };
        }
      } catch {
        // Offline while holding a live token — keep identity gracefully in local mode
        return {
          ok: true,
          account: {
            accountId: stored.accountId,
            username: stored.username,
            sessionToken: stored.token,
            isLive: false,
            updatedAt: null,
          },
          savePayload: null,
        };
      }
    }
  }

  // Local fallback session restore
  const accounts = readLocalAccounts();
  const match = accounts.find(
    (a) => a.id === stored.accountId || a.usernameLower === stored.username.toLowerCase()
  );
  if (!match) {
    saveStoredAccountSession(null);
    return { ok: false, code: 'INVALID_SESSION' };
  }
  return {
    ok: true,
    account: {
      accountId: match.id,
      username: match.username,
      sessionToken: stored.token,
      isLive: false,
      updatedAt: match.updatedAt,
    },
    savePayload: isCloudSavePayload(match.savePayload) ? match.savePayload : null,
  };
}

// =========================================================================
// 4. SYNC CLOUD SAVE PAYLOAD
// =========================================================================
export async function syncPlayerAccountSave(
  account: AuthenticatedAccount,
  payload: AccountCloudSavePayload
): Promise<{ ok: boolean; updatedAt?: string; isLive: boolean }> {
  if (account.isLive) {
    const client = getSupabaseClient();
    if (client && isSupabaseConfigured()) {
      try {
        const { data, error } = await client.rpc('sync_player_account_save', {
          p_session_token: account.sessionToken,
          p_save_payload: payload,
        });
        if (!error && data && typeof data === 'object') {
          const res = data as Record<string, unknown>;
          if (res.ok === true) {
            return {
              ok: true,
              updatedAt: typeof res.updated_at === 'string' ? res.updated_at : new Date().toISOString(),
              isLive: true,
            };
          }
        }
      } catch {
        // fall back to local mirror below
      }
    }
  }

  const accounts = readLocalAccounts();
  const now = new Date().toISOString();
  const idx = accounts.findIndex((a) => a.id === account.accountId);
  if (idx >= 0) {
    accounts[idx] = { ...accounts[idx], savePayload: payload, updatedAt: now };
    writeLocalAccounts(accounts);
    return { ok: true, updatedAt: now, isLive: false };
  }
  return { ok: false, isLive: false };
}

// =========================================================================
// 5. LOGOUT (Server-side session revocation + clear local session ref)
// =========================================================================
export async function logoutPlayerAccount(account: AuthenticatedAccount | null): Promise<void> {
  const token = account?.sessionToken ?? getStoredAccountSession()?.token ?? null;
  saveStoredAccountSession(null);

  if (token && account?.isLive) {
    const client = getSupabaseClient();
    if (client && isSupabaseConfigured()) {
      try {
        await client.rpc('logout_player_account', { p_session_token: token });
      } catch {
        // Ignore network errors on sign-out
      }
    }
  }
}
