import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { GhostEcho, Language, Stats } from '@/types/story';

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const SUPABASE_KEY = (import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ||
  import.meta.env.VITE_SUPABASE_ANON_KEY) as string | undefined;

let clientInstance: SupabaseClient | null = null;

export function isSupabaseConfigured(): boolean {
  return Boolean(
    SUPABASE_URL &&
      SUPABASE_KEY &&
      SUPABASE_URL.startsWith('http') &&
      !SUPABASE_URL.includes('your-project-ref')
  );
}

function fetchWithTimeout(input: RequestInfo | URL, init?: RequestInit): Promise<Response> {
  if (typeof AbortController === 'undefined') {
    return fetch(input, init);
  }
  const controller = new AbortController();
  const timer = globalThis.setTimeout(() => controller.abort(), 10000);
  const existingSignal = init?.signal;
  if (existingSignal) {
    if (existingSignal.aborted) {
      controller.abort();
    } else {
      existingSignal.addEventListener('abort', () => controller.abort(), { once: true });
    }
  }
  return fetch(input, { ...init, signal: controller.signal }).finally(() => {
    globalThis.clearTimeout(timer);
  });
}

export function getSupabaseClient(): SupabaseClient | null {
  if (!isSupabaseConfigured()) return null;
  if (!clientInstance) {
    clientInstance = createClient(SUPABASE_URL!, SUPABASE_KEY!, {
      global: {
        fetch: fetchWithTimeout,
      },
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: false,
      },
    });
  }
  return clientInstance;
}

const LOCAL_ECHOES_KEY = 'itslife_local_echoes_v1';

// Grounded, realistic starter Ghost Echoes shown offline or before players leave new ones
const SEEDED_ECHOES: GhostEcho[] = [
  {
    id: 'seed-1',
    scenarioId: 'main-life',
    nodeId: 'c1_01_veranda',
    message: 'Dulu kupikir pergi sejauh mungkin itu satu-satunya cara tumbuh. Ternyata pulang juga butuh nyali.',
    authorTag: 'R. · Jogja',
    lang: 'id',
    createdAt: '2026-11-18T14:20:00Z',
  },
  {
    id: 'seed-2',
    scenarioId: 'main-life',
    nodeId: 'c1_01_veranda',
    message: 'Took the Jakarta train at 18 in real life. Still remember the smell of fried snacks on the porch.',
    authorTag: 'D. · Depok',
    lang: 'en',
    createdAt: '2026-11-21T09:15:00Z',
  },
  {
    id: 'seed-3',
    scenarioId: 'main-life',
    nodeId: 'c1_04_tugu_platform',
    message: 'Jangan biarkan peluit kereta yang memutuskan kalimatmu.',
    authorTag: 'A. · Solo',
    lang: 'id',
    createdAt: '2026-11-24T20:55:00Z',
  },
  {
    id: 'seed-4',
    scenarioId: 'main-life',
    nodeId: 'c2_01_kos_offers',
    message: 'Kamar kos pertama selalu terlalu sempit untuk koper, tapi anehnya cukup lega untuk rencana sepuluh tahun.',
    authorTag: 'B. · Setiabudi',
    lang: 'id',
    createdAt: '2026-11-26T18:10:00Z',
  },
  {
    id: 'seed-5',
    scenarioId: 'main-life',
    nodeId: 'c2_04_thin_week',
    message: 'Pinjol itu kelihatan kecil cuma di hari pertama. Tolong jangan klik kalau masih ada jalan lain.',
    authorTag: 'M. · Tebet',
    lang: 'id',
    createdAt: '2026-11-28T08:05:00Z',
  },
  {
    id: 'seed-6',
    scenarioId: 'main-life',
    nodeId: 'c2_07_menteng_rain',
    message: 'If you kept the unstamped letter, put it on the saucer. Some chances never circle back twice.',
    authorTag: 'K. · Bandung',
    lang: 'en',
    createdAt: '2026-12-01T16:40:00Z',
  },
  {
    id: 'seed-7',
    scenarioId: 'main-life',
    nodeId: 'c3_04_er_call',
    message: 'Presentasi selalu bisa diganti minggu depan. Telepon pukul dua pagi cuma datang sekali.',
    authorTag: 'N. · Sleman',
    lang: 'id',
    createdAt: '2026-12-05T02:30:00Z',
  },
  {
    id: 'seed-8',
    scenarioId: 'main-life',
    nodeId: 'c4_04_bima_scandal',
    message: 'Simpan semua catatan rapat sebelum ruangannya mendadak berubah dingin.',
    authorTag: 'T. · Kuningan',
    lang: 'id',
    createdAt: '2026-12-07T19:40:00Z',
  },
  {
    id: 'seed-9',
    scenarioId: 'main-life',
    nodeId: 'c5_04_year_end_kettle',
    message: 'At thirty-four, the things I guard most are smaller than I ever imagined at seventeen.',
    authorTag: 'S. · Surabaya',
    lang: 'en',
    createdAt: '2026-12-09T21:10:00Z',
  },
  {
    id: 'seed-10',
    scenarioId: 'whatif-gambir',
    nodeId: 'gb_01_thamrin',
    message: 'Turun dari taksi. Sepatu basah bisa dikeringkan, pintu kereta tidak.',
    authorTag: 'F. · Menteng',
    lang: 'id',
    createdAt: '2026-12-10T23:45:00Z',
  },
  {
    id: 'seed-11',
    scenarioId: 'whatif-bookshop',
    nodeId: 'bk_01_inventory',
    message: 'A bookshop is never just shelves—check who still sits in the corner after six.',
    authorTag: 'H. · Prawirotaman',
    lang: 'en',
    createdAt: '2026-12-11T10:15:00Z',
  },
  {
    id: 'seed-12',
    scenarioId: 'whatif-cafe-lease',
    nodeId: 'cf_01_notice',
    message: 'Jangan pernah jual resep tahun pertamamu cuma karena takut pindah gang.',
    authorTag: 'Y. · Kemang',
    lang: 'id',
    createdAt: '2026-12-12T07:30:00Z',
  },
];

function readLocalEchoes(): GhostEcho[] {
  try {
    const raw = window.localStorage.getItem(LOCAL_ECHOES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as GhostEcho[]) : [];
  } catch {
    return [];
  }
}

function writeLocalEchoes(echoes: GhostEcho[]): void {
  try {
    window.localStorage.setItem(LOCAL_ECHOES_KEY, JSON.stringify(echoes.slice(0, 60)));
  } catch {
    // Graceful fallback when storage is unavailable
  }
}

export async function ensureAnonymousSession(): Promise<string | null> {
  const client = getSupabaseClient();
  if (!client) return null;
  try {
    const { data: sessionData } = await client.auth.getSession();
    if (sessionData.session?.user?.id) {
      return sessionData.session.user.id;
    }
    const { data, error } = await client.auth.signInAnonymously();
    if (error) return null;
    return data.user?.id ?? null;
  } catch {
    return null;
  }
}

export async function recordChoiceVote(
  scenarioId: string,
  nodeId: string,
  choiceId: string
): Promise<Record<string, number> | null> {
  const client = getSupabaseClient();
  if (!client) return null;
  try {
    const { data, error } = await client.rpc('record_choice_vote', {
      p_scenario_id: scenarioId,
      p_node_id: nodeId,
      p_choice_id: choiceId,
    });
    if (error || !Array.isArray(data)) return null;
    const map: Record<string, number> = {};
    for (const row of data as Array<{ choice_id: string; vote_count: number }>) {
      map[row.choice_id] = Number(row.vote_count) || 0;
    }
    return map;
  } catch {
    return null;
  }
}

export async function recordEndingUnlock(
  scenarioId: string,
  endingId: string
): Promise<{ rarityPct: number; totalCompletions: number } | null> {
  const client = getSupabaseClient();
  if (!client) return null;
  try {
    const { data, error } = await client.rpc('record_ending_unlock', {
      p_scenario_id: scenarioId,
      p_ending_id: endingId,
    });
    if (error || !Array.isArray(data) || data.length === 0) return null;
    const rows = data as Array<{ ending_id: string; unlock_count: number }>;
    const total = rows.reduce((sum, r) => sum + (Number(r.unlock_count) || 0), 0);
    const mine = rows.find((r) => r.ending_id === endingId);
    if (!mine || total < 10) return null;
    const pct = Math.max(0.1, Math.round((Number(mine.unlock_count) / total) * 1000) / 10);
    return { rarityPct: pct, totalCompletions: total };
  } catch {
    return null;
  }
}

export async function fetchGhostEchoes(
  scenarioId: string,
  nodeId: string
): Promise<GhostEcho[]> {
  const localMatches = [...readLocalEchoes(), ...SEEDED_ECHOES].filter(
    (e) => e.scenarioId === scenarioId && e.nodeId === nodeId
  );

  const client = getSupabaseClient();
  if (!client) {
    return localMatches.slice(0, 4);
  }

  try {
    const { data, error } = await client
      .from('ghost_echoes')
      .select('id, scenario_id, node_id, message, author_tag, lang, created_at')
      .eq('scenario_id', scenarioId)
      .eq('node_id', nodeId)
      .order('created_at', { ascending: false })
      .limit(5);

    if (error || !data || data.length === 0) {
      return localMatches.slice(0, 4);
    }

    const remote: GhostEcho[] = data.map((row) => ({
      id: String(row.id),
      scenarioId: String(row.scenario_id),
      nodeId: String(row.node_id),
      message: String(row.message),
      authorTag: String(row.author_tag || 'Anonim'),
      lang: (row.lang === 'en' ? 'en' : 'id') as Language,
      createdAt: String(row.created_at),
    }));

    return remote;
  } catch {
    return localMatches.slice(0, 4);
  }
}

export async function submitGhostEcho(params: {
  scenarioId: string;
  nodeId: string;
  message: string;
  authorTag: string;
  lang: Language;
}): Promise<{ ok: boolean; echo?: GhostEcho; error?: string }> {
  const trimmed = params.message.trim().replace(/\s+/g, ' ');
  if (trimmed.length < 4 || trimmed.length > 140) {
    return { ok: false, error: 'Message must be 4–140 characters.' };
  }
  const cleanAuthor = (params.authorTag.trim() || 'Anonim').slice(0, 24);

  const localEcho: GhostEcho = {
    id: `local-${Date.now()}`,
    scenarioId: params.scenarioId,
    nodeId: params.nodeId,
    message: trimmed,
    authorTag: cleanAuthor,
    lang: params.lang,
    createdAt: new Date().toISOString(),
  };

  // Save locally immediately so the player always sees their reflection
  writeLocalEchoes([localEcho, ...readLocalEchoes()]);

  const client = getSupabaseClient();
  if (!client) {
    return { ok: true, echo: localEcho };
  }

  try {
    await ensureAnonymousSession();
    const { error } = await client.rpc('submit_ghost_echo', {
      p_scenario_id: params.scenarioId,
      p_node_id: params.nodeId,
      p_message: trimmed,
      p_author_tag: cleanAuthor,
      p_lang: params.lang,
    });
    if (error) {
      return { ok: true, echo: localEcho };
    }
    return { ok: true, echo: localEcho };
  } catch {
    return { ok: true, echo: localEcho };
  }
}

export interface CloudProfileSnapshot {
  displayName: string;
  unlockedEndings: Record<string, string[]>;
  discoveredNodes: Record<string, string[]>;
  discoveredKeepsakes: string[];
  dailyCompletedDates: string[];
  totalRuns: number;
}

export async function fetchCloudProfile(): Promise<CloudProfileSnapshot | null> {
  const client = getSupabaseClient();
  if (!client) return null;

  try {
    const { data: sessionData } = await client.auth.getSession();
    const userId = sessionData.session?.user?.id;
    if (!userId) return null;

    const { data, error } = await client
      .from('player_profiles')
      .select(
        'display_name, unlocked_endings, discovered_nodes, discovered_keepsakes, daily_completed_dates, total_runs'
      )
      .eq('user_id', userId)
      .maybeSingle();

    if (error || !data) return null;

    return {
      displayName: typeof data.display_name === 'string' ? data.display_name : '',
      unlockedEndings:
        data.unlocked_endings && typeof data.unlocked_endings === 'object'
          ? (data.unlocked_endings as Record<string, string[]>)
          : {},
      discoveredNodes:
        data.discovered_nodes && typeof data.discovered_nodes === 'object'
          ? (data.discovered_nodes as Record<string, string[]>)
          : {},
      discoveredKeepsakes: Array.isArray(data.discovered_keepsakes)
        ? (data.discovered_keepsakes as string[])
        : [],
      dailyCompletedDates: Array.isArray(data.daily_completed_dates)
        ? (data.daily_completed_dates as string[])
        : [],
      totalRuns: Number(data.total_runs) || 0,
    };
  } catch {
    return null;
  }
}

export async function syncCloudProfile(profile: {
  displayName: string;
  unlockedEndings: Record<string, string[]>;
  discoveredNodes?: Record<string, string[]>;
  discoveredKeepsakes: string[];
  dailyCompletedDates?: string[];
  totalRuns: number;
  lastStats?: Stats;
}): Promise<boolean> {
  const client = getSupabaseClient();
  if (!client) return false;

  try {
    const userId = await ensureAnonymousSession();
    if (!userId) return false;

    const { error } = await client.from('player_profiles').upsert(
      {
        user_id: userId,
        display_name: (profile.displayName.trim() || 'Pengelana').slice(0, 32),
        unlocked_endings: profile.unlockedEndings,
        discovered_nodes: profile.discoveredNodes ?? {},
        discovered_keepsakes: profile.discoveredKeepsakes,
        daily_completed_dates: profile.dailyCompletedDates ?? [],
        total_runs: profile.totalRuns,
        updated_at: new Date().toISOString(),
      },
      { onConflict: 'user_id' }
    );
    return !error;
  } catch {
    return false;
  }
}
