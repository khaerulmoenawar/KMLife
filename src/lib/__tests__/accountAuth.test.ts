import { beforeEach, describe, expect, it, vi } from 'vitest';
import {
  formatAuthError,
  loginPlayerAccount,
  logoutPlayerAccount,
  registerPlayerAccount,
  restorePlayerAccountSession,
  syncPlayerAccountSave,
  validatePasswordInput,
  validateUsernameInput,
} from '../accountAuth';

// Force localStorage fallback path during deterministic unit tests
vi.mock('@/lib/supabase', () => ({
  isSupabaseConfigured: () => false,
  getSupabaseClient: () => null,
}));

function installMemoryStorage() {
  const store = new Map<string, string>();
  const mockStorage = {
    getItem: (k: string) => store.get(k) ?? null,
    setItem: (k: string, v: string) => {
      store.set(k, v);
    },
    removeItem: (k: string) => {
      store.delete(k);
    },
    clear: () => store.clear(),
  };
  Object.defineProperty(globalThis, 'window', {
    value: { localStorage: mockStorage },
    writable: true,
    configurable: true,
  });
}

describe('ItsLife Username & Password Auth', () => {
  beforeEach(() => {
    installMemoryStorage();
  });

  it('validates usernames (3-20 alphanumeric + underscore) and passwords (min 6 chars)', () => {
    expect(validateUsernameInput('khaerul_km').ok).toBe(true);
    expect(validateUsernameInput('@khaerul_km').clean).toBe('khaerul_km');
    expect(validateUsernameInput('ab').code).toBe('INVALID_USERNAME');
    expect(validateUsernameInput('bad-name!').code).toBe('INVALID_USERNAME');
    expect(validateUsernameInput('a'.repeat(21)).code).toBe('INVALID_USERNAME');

    expect(validatePasswordInput('12345').code).toBe('WEAK_PASSWORD');
    expect(validatePasswordInput('secret123').ok).toBe(true);
    expect(formatAuthError('USERNAME_TAKEN', 'id')).toContain('Username sudah dipakai');
    expect(formatAuthError('INVALID_CREDENTIALS', 'en')).toContain('Incorrect password');
    expect(formatAuthError('ACCOUNT_NOT_FOUND', 'id')).toContain('belum terdaftar');
  });

  it('registers, enforces case-insensitive uniqueness, persists session, syncs saves, and revokes on logout', async () => {
    const initialSave = {
      v: 1 as const,
      savedAt: '2026-12-13T10:00:00Z',
      life: {
        activeSlotId: 1 as const,
        saveSlots: {},
        archivedLives: [],
        allUnlockedStamps: ['akta', 'penerus'],
        totalLivesStarted: 2,
      },
      story: {
        unlockedEndings: { 'main-life': ['end_1'] },
        discoveredNodes: {},
        discoveredKeepsakes: [],
        dailyCompletedDates: [],
        totalRuns: 1,
      },
    };

    // Unregistered username returns ACCOUNT_NOT_FOUND cleanly
    const notFound = await loginPlayerAccount('never_registered_user', 'secret123', 'id');
    expect(notFound.ok).toBe(false);
    expect(notFound.code).toBe('ACCOUNT_NOT_FOUND');

    const reg = await registerPlayerAccount('Khaerul_KM', 'strongPass1', initialSave, 'id');
    expect(reg.ok).toBe(true);
    expect(reg.account?.username).toBe('Khaerul_KM');

    // Case-insensitive duplicate rejection
    const dup = await registerPlayerAccount('khaerul_km', 'anotherPass', null, 'id');
    expect(dup.ok).toBe(false);
    expect(dup.code).toBe('USERNAME_TAKEN');

    // Session restore keeps username + linked guest save
    const restored = await restorePlayerAccountSession();
    expect(restored.ok).toBe(true);
    expect(restored.account?.username).toBe('Khaerul_KM');
    expect(restored.savePayload?.life.allUnlockedStamps).toEqual(['akta', 'penerus']);

    // Sync updated save payload
    const updatedSave = {
      ...initialSave,
      life: { ...initialSave.life, allUnlockedStamps: ['akta', 'penerus', 'miliarder'] },
    };
    const synced = await syncPlayerAccountSave(reg.account!, updatedSave);
    expect(synced.ok).toBe(true);

    // Logout clears active session
    await logoutPlayerAccount(reg.account!);
    const afterLogout = await restorePlayerAccountSession();
    expect(afterLogout.ok).toBe(false);

    // Wrong password fails cleanly
    const badLogin = await loginPlayerAccount('khaerul_km', 'wrongpass', 'en');
    expect(badLogin.ok).toBe(false);
    expect(badLogin.code).toBe('INVALID_CREDENTIALS');

    // Correct password restores synced save
    const goodLogin = await loginPlayerAccount('khaerul_km', 'strongPass1', 'en');
    expect(goodLogin.ok).toBe(true);
    expect(goodLogin.account?.username).toBe('Khaerul_KM');
    expect(goodLogin.savePayload?.life.allUnlockedStamps).toContain('miliarder');
  });

  it('routes auth via same-origin /api/account proxy on Vercel and supports local-to-cloud promotion', async () => {
    // 1. Register while offline (no location/fetch proxy) -> saved locally (isLive: false)
    const offlineReg = await registerPlayerAccount('local_hero', 'secret123', null, 'id');
    expect(offlineReg.ok).toBe(true);
    expect(offlineReg.account?.isLive).toBe(false);

    // 2. Simulate coming online on https://itslife.vercel.app with working /api/account proxy
    Object.defineProperty(globalThis.window, 'location', {
      value: {
        protocol: 'https:',
        hostname: 'itslife.vercel.app',
        origin: 'https://itslife.vercel.app',
      },
      writable: true,
      configurable: true,
    });

    const mockFetch = vi.fn(async (url: string, init?: RequestInit) => {
      expect(url).toBe('/api/account');
      const parsed = JSON.parse(String(init?.body || '{}')) as { rpc: string; params: Record<string, unknown> };
      if (parsed.rpc === 'register_player_account') {
        return new Response(
          JSON.stringify({
            ok: true,
            rpcData: {
              ok: true,
              account_id: 'cloud-uuid-1',
              username: parsed.params.p_username,
              session_token: 'tok_'.padEnd(64, 'a'),
              updated_at: '2026-12-13T17:00:00Z',
            },
          }),
          { status: 200, headers: { 'Content-Type': 'application/json' } }
        );
      }
      if (parsed.rpc === 'login_player_account') {
        return new Response(
          JSON.stringify({
            ok: true,
            rpcData: {
              ok: false,
              code: 'ACCOUNT_NOT_FOUND',
            },
          }),
          { status: 200, headers: { 'Content-Type': 'application/json' } }
        );
      }
      return new Response(JSON.stringify({ ok: false }), { status: 400 });
    });

    vi.stubGlobal('fetch', mockFetch);
    try {
      // Logging in on device 1 when cloud is reachable auto-promotes local_hero to cloud!
      const autoPromoted = await loginPlayerAccount('local_hero', 'secret123', 'id');
      expect(autoPromoted.ok).toBe(true);
      expect(autoPromoted.account?.isLive).toBe(true);
      expect(autoPromoted.account?.accountId).toBe('cloud-uuid-1');
      expect(mockFetch).toHaveBeenCalledWith('/api/account', expect.anything());
    } finally {
      vi.unstubAllGlobals();
    }
  });
});
