import { Language, OriginId, TraitId } from '@/types/story';
import {
  DailyLeaderboardEntry,
  LifeSetupConfig,
  LifeState,
  SharedLifeSummary,
} from './types';
import { computeNetWorth, hashStr, seededRand } from './format';
import { buildLifeMirrorAnalysis } from './engine';
import {
  FAMILY_BACKGROUNDS,
  INDONESIAN_CITIES,
  INDONESIAN_FIRST_NAMES,
  INDONESIAN_SURNAMES,
} from './data/worldData';
import {
  AMBITION_OPTIONS,
  BACKDROP_COLORS,
  HAIR_COLORS,
  ORIGIN_OPTIONS,
  OUTFIT_COLORS,
  SKIN_TONES,
  TRAIT_OPTIONS,
} from '@/data/characterOptions';
import { getSupabaseClient, isSupabaseConfigured } from '@/lib/supabase';
import { getStoredAccountSessionToken, getStoredAccountUsername } from '@/lib/accountAuth';

const LOCAL_DAILY_BOARD_KEY = 'itslife-daily-board-v1';

export function getTodayDateKey(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/**
 * Generates the exact same Daily Seeded Life Challenge setup for every player worldwide on a given date.
 */
export function buildDailyChallengeConfig(dateKey: string = getTodayDateKey()): LifeSetupConfig {
  const seed = hashStr(`itslife-daily-challenge-${dateKey}`);
  const r = seededRand(seed);

  const gender = r() < 0.5 ? 'male' : 'female';
  const firstPool = INDONESIAN_FIRST_NAMES[gender];
  const first = firstPool[Math.floor(r() * firstPool.length)];
  const last = INDONESIAN_SURNAMES[Math.floor(r() * INDONESIAN_SURNAMES.length)];

  const city = INDONESIAN_CITIES[Math.floor(r() * INDONESIAN_CITIES.length)];
  const commonBgs = FAMILY_BACKGROUNDS.filter((b) => b.rarity !== 'rare_dynasty');
  const bg = commonBgs[Math.floor(r() * commonBgs.length)];
  const origin = ORIGIN_OPTIONS[Math.floor(r() * ORIGIN_OPTIONS.length)];
  const t1 = TRAIT_OPTIONS[Math.floor(r() * TRAIT_OPTIONS.length)].id;
  let t2 = TRAIT_OPTIONS[Math.floor(r() * TRAIT_OPTIONS.length)].id;
  if (t2 === t1) t2 = TRAIT_OPTIONS[(TRAIT_OPTIONS.findIndex((x) => x.id === t1) + 1) % TRAIT_OPTIONS.length].id;
  const ambition = AMBITION_OPTIONS[Math.floor(r() * AMBITION_OPTIONS.length)];
  const birthYear = 1998 + Math.floor(r() * 8);

  return {
    name: `${first} ${last}`,
    gender,
    birthYear,
    startStage: 'highschool',
    cityId: city.id,
    familyBackgroundId: bg.id,
    difficulty: 'normal',
    originId: origin.id as OriginId,
    traits: [t1, t2] as TraitId[],
    ambitionId: ambition.id,
    avatar: {
      skinTone: SKIN_TONES[Math.floor(r() * SKIN_TONES.length)],
      hairStyle: gender === 'female' ? 'wavy' : 'sidepart',
      hairColor: HAIR_COLORS[Math.floor(r() * HAIR_COLORS.length)],
      expression: 'happy',
      accessory: r() < 0.4 ? 'round_glasses' : 'none',
      outfit: 'cardigan',
      outfitColor: OUTFIT_COLORS[Math.floor(r() * OUTFIT_COLORS.length)],
      backdropColor: BACKDROP_COLORS[Math.floor(r() * BACKDROP_COLORS.length)],
    },
    reflectivePause: true,
    explainImportant: true,
    dailySeed: dateKey,
  };
}

export function computeDailyLifeScore(life: LifeState): number {
  const nw = Math.max(0, computeNetWorth(life).total);
  const nwScore = Math.min(4500, Math.round(Math.log10(1 + nw / 1_000_000) * 1400));
  const happyScore = Math.round(life.primary.happiness * 22);
  const healthScore = Math.round(life.primary.health * 10);
  const stampScore = life.stamps.length * 180;
  const ageScore = Math.min(1200, life.age * 14);
  const cleanBonus = !life.usedPinjolEver && !life.criminalRecordSkck ? 600 : 0;
  return Math.max(100, nwScore + happyScore + healthScore + stampScore + ageScore + cleanBonus);
}

const FALLBACK_BOARD_ENTRIES = (dateKey: string): DailyLeaderboardEntry[] => [
  {
    id: `seed_1_${dateKey}`,
    challengeDate: dateKey,
    playerName: 'Nadia Kusuma',
    verifiedUsername: 'nadia_km',
    archetypeTitle: 'Arsitek Kemandirian',
    deathAge: 78,
    finalNetWorth: 3_420_000_000,
    happiness: 84,
    stampsCount: 14,
    score: 9820,
    cityId: 'bandung',
    createdAt: `${dateKey}T02:15:00Z`,
  },
  {
    id: `seed_2_${dateKey}`,
    challengeDate: dateKey,
    playerName: 'Bagas Pratama',
    verifiedUsername: 'bagas_jkt',
    archetypeTitle: 'Penjaga Api Keluarga',
    deathAge: 74,
    finalNetWorth: 1_280_000_000,
    happiness: 89,
    stampsCount: 12,
    score: 8940,
    cityId: 'jakarta',
    createdAt: `${dateKey}T03:40:00Z`,
  },
  {
    id: `seed_3_${dateKey}`,
    challengeDate: dateKey,
    playerName: 'Clara Wijaya',
    verifiedUsername: null,
    archetypeTitle: 'Pemikir Tenang',
    deathAge: 76,
    finalNetWorth: 890_000_000,
    happiness: 79,
    stampsCount: 10,
    score: 8110,
    cityId: 'yogyakarta',
    createdAt: `${dateKey}T04:05:00Z`,
  },
];

export async function fetchDailyLeaderboard(
  dateKey: string = getTodayDateKey()
): Promise<{ entries: DailyLeaderboardEntry[]; isLive: boolean }> {
  const client = getSupabaseClient();
  if (client && isSupabaseConfigured()) {
    try {
      const { data, error } = await client
        .from('daily_life_leaderboard')
        .select(
          'id, challenge_date, player_name, archetype_title, death_age, final_net_worth, happiness, stamps_count, score, city_id, verified_username, created_at'
        )
        .eq('challenge_date', dateKey)
        .order('score', { ascending: false })
        .limit(25);
      if (!error && Array.isArray(data)) {
        const mapped: DailyLeaderboardEntry[] = data.map((row) => ({
          id: String(row.id),
          challengeDate: row.challenge_date,
          playerName: row.player_name,
          archetypeTitle: row.archetype_title,
          deathAge: Number(row.death_age),
          finalNetWorth: Number(row.final_net_worth),
          happiness: Number(row.happiness),
          stampsCount: Number(row.stamps_count),
          score: Number(row.score),
          cityId: row.city_id,
          verifiedUsername: typeof row.verified_username === 'string' ? row.verified_username : null,
          createdAt: row.created_at,
        }));
        if (mapped.length > 0) return { entries: mapped, isLive: true };
        return { entries: FALLBACK_BOARD_ENTRIES(dateKey), isLive: true };
      }
    } catch {
      // fall back to local
    }
  }

  try {
    const raw = localStorage.getItem(LOCAL_DAILY_BOARD_KEY);
    const localList: DailyLeaderboardEntry[] = raw ? JSON.parse(raw) : [];
    const sameDay = localList.filter((e) => e.challengeDate === dateKey);
    const merged = [...sameDay, ...FALLBACK_BOARD_ENTRIES(dateKey)]
      .sort((a, b) => b.score - a.score)
      .slice(0, 20);
    return { entries: merged, isLive: false };
  } catch {
    return { entries: FALLBACK_BOARD_ENTRIES(dateKey), isLive: false };
  }
}

export async function submitDailyChallengeScore(
  life: LifeState,
  lang: Language
): Promise<{ ok: boolean; score: number; isLive: boolean }> {
  const dateKey = life.dailySeed ?? getTodayDateKey();
  const mirror = buildLifeMirrorAnalysis(life);
  const nw = computeNetWorth(life).total;
  const score = computeDailyLifeScore(life);
  const sessionToken = getStoredAccountSessionToken();
  const verifiedUsername = getStoredAccountUsername();

  const client = getSupabaseClient();
  if (client && isSupabaseConfigured()) {
    try {
      const { error } = await client.rpc('submit_daily_life_score', {
        p_challenge_date: dateKey,
        p_player_name: life.name.slice(0, 32),
        p_archetype_title: mirror.archetype[lang].slice(0, 64),
        p_death_age: Math.max(18, life.age),
        p_final_net_worth: Math.round(nw),
        p_happiness: Math.round(life.primary.happiness),
        p_stamps_count: life.stamps.length,
        p_score: score,
        p_city_id: life.cityId,
        p_session_token: sessionToken,
      });
      if (!error) return { ok: true, score, isLive: true };
    } catch {
      // fallback to local
    }
  }

  try {
    const raw = localStorage.getItem(LOCAL_DAILY_BOARD_KEY);
    const prev: DailyLeaderboardEntry[] = raw ? JSON.parse(raw) : [];
    prev.unshift({
      id: `local_${Date.now()}`,
      challengeDate: dateKey,
      playerName: life.name,
      verifiedUsername,
      archetypeTitle: mirror.archetype[lang],
      deathAge: life.age,
      finalNetWorth: Math.round(nw),
      happiness: Math.round(life.primary.happiness),
      stampsCount: life.stamps.length,
      score,
      cityId: life.cityId,
      createdAt: new Date().toISOString(),
    });
    localStorage.setItem(LOCAL_DAILY_BOARD_KEY, JSON.stringify(prev.slice(0, 50)));
  } catch {
    // ignore storage quota
  }
  return { ok: true, score, isLive: false };
}

/**
 * Fetches live global rarity percentage for a Life Sandbox ending / archetype from Supabase ending_telemetry,
 * with a crisp deterministic fallback if offline.
 */
export async function fetchGlobalLifeRarity(
  endingId: string
): Promise<{ pct: number; isLive: boolean }> {
  const client = getSupabaseClient();
  if (client && isSupabaseConfigured()) {
    try {
      const { data, error } = await client
        .from('ending_telemetry')
        .select('ending_id, unlock_count')
        .eq('scenario_id', 'itslife-sandbox');
      if (!error && Array.isArray(data) && data.length > 0) {
        const total = data.reduce((s, r) => s + Number(r.unlock_count || 0), 0);
        const match = data.find((r) => r.ending_id === endingId);
        if (total > 0 && match) {
          const pct = Math.max(0.4, Math.min(99.9, Number(((Number(match.unlock_count) / total) * 100).toFixed(1))));
          return { pct, isLive: true };
        }
      }
    } catch {
      // fall through
    }
  }
  const h = hashStr(`rarity-${endingId}`) % 180;
  const fallbackPct = Number((2.4 + h / 10).toFixed(1));
  return { pct: fallbackPct, isLive: false };
}

// =========================================================================
// SHAREABLE ?life= COMPARE LIVES URL CODEC
// =========================================================================
export function buildSharedLifeSummary(life: LifeState, lang: Language): SharedLifeSummary {
  const mirror = buildLifeMirrorAnalysis(life);
  const nw = computeNetWorth(life).total;
  const hist = life.netWorthHistory;
  const samples = 6;
  const curve: number[] = [];
  for (let i = 0; i < samples; i += 1) {
    const idx = hist.length <= 1 ? 0 : Math.min(hist.length - 1, Math.round((i / (samples - 1)) * (hist.length - 1)));
    const snap = hist[idx];
    const totalM = snap
      ? Math.round((snap.cash + snap.investments + snap.property + snap.otherAssets - snap.debt) / 1_000_000)
      : Math.round(nw / 1_000_000);
    curve.push(totalM);
  }
  return {
    v: 1,
    name: life.name.slice(0, 32),
    birthYear: life.birthYear,
    deathYear: life.currentYear,
    deathAge: life.age,
    cityId: life.cityId,
    career: (life.job?.title[lang] ?? (lang === 'id' ? 'Mandiri / Pensiun' : 'Independent / Retired')).slice(0, 40),
    archetype: mirror.archetype[lang].slice(0, 48),
    netWorth: Math.round(nw),
    stamps: life.stamps.length,
    generation: life.generation,
    pillars: [
      mirror.pillars[0]?.score ?? 50,
      mirror.pillars[1]?.score ?? 50,
      mirror.pillars[2]?.score ?? 50,
      mirror.pillars[3]?.score ?? 50,
    ],
    curve,
  };
}

export function encodeSharedLife(summary: SharedLifeSummary): string {
  const json = JSON.stringify(summary);
  const bytes = new TextEncoder().encode(json);
  let bin = '';
  for (let i = 0; i < bytes.length; i += 1) {
    bin += String.fromCharCode(bytes[i]);
  }
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

export function decodeSharedLife(token: string): SharedLifeSummary | null {
  try {
    const padded = token.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((token.length + 3) % 4);
    const bin = atob(padded);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i += 1) bytes[i] = bin.charCodeAt(i);
    const json = new TextDecoder().decode(bytes);
    const parsed = JSON.parse(json) as SharedLifeSummary;
    if (parsed && parsed.v === 1 && typeof parsed.name === 'string' && typeof parsed.netWorth === 'number') {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}

export function buildCompareLifeUrl(summary: SharedLifeSummary): string {
  const siteBase =
    (import.meta.env.VITE_SITE_URL as string | undefined)?.replace(/\/+$/, '') ||
    (typeof window !== 'undefined' ? `${window.location.origin}${window.location.pathname}` : 'https://khaerulmoenawar.github.io/KMLife/');
  const encoded = encodeSharedLife(summary);
  return `${siteBase}?life=${encoded}`;
}
