import LZString from 'lz-string';
import { ChallengePayload, Scenario } from '@/types/story';

const SCENARIO_HASH_PREFIX = '#s=';
const CHALLENGE_QUERY_KEY = 'challenge';

export function encodeCustomScenarioToHash(scenario: Scenario): string {
  const json = JSON.stringify(scenario);
  const compressed = LZString.compressToEncodedURIComponent(json);
  return `${SCENARIO_HASH_PREFIX}${compressed}`;
}

export function decodeCustomScenarioFromHash(hash: string): Scenario | null {
  if (!hash || !hash.startsWith(SCENARIO_HASH_PREFIX)) return null;
  try {
    const raw = hash.slice(SCENARIO_HASH_PREFIX.length);
    const json = LZString.decompressFromEncodedURIComponent(raw);
    if (!json) return null;
    const parsed = JSON.parse(json) as Scenario;
    if (
      !parsed ||
      typeof parsed.id !== 'string' ||
      typeof parsed.startNodeId !== 'string' ||
      !parsed.nodes ||
      !parsed.endings
    ) {
      return null;
    }
    return {
      ...parsed,
      mode: 'custom',
    };
  } catch {
    return null;
  }
}

export function buildCustomScenarioShareUrl(scenario: Scenario): string {
  const origin =
    typeof window !== 'undefined'
      ? `${window.location.origin}${window.location.pathname}`
      : 'https://itslife.vercel.app/';
  return `${origin}${encodeCustomScenarioToHash(scenario)}`;
}

export function encodeChallengePayload(payload: ChallengePayload): string {
  return LZString.compressToEncodedURIComponent(JSON.stringify(payload));
}

export function decodeChallengeFromSearch(
  search: string
): ChallengePayload | null {
  try {
    const params = new URLSearchParams(search);
    const encoded = params.get(CHALLENGE_QUERY_KEY);
    if (!encoded) return null;
    const json = LZString.decompressFromEncodedURIComponent(encoded);
    if (!json) return null;
    const parsed = JSON.parse(json) as ChallengePayload;
    if (
      !parsed ||
      parsed.v !== 1 ||
      typeof parsed.scenarioId !== 'string' ||
      typeof parsed.endingId !== 'string' ||
      !parsed.finalStats
    ) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export function buildChallengeShareUrl(payload: ChallengePayload): string {
  const origin =
    typeof window !== 'undefined'
      ? `${window.location.origin}${window.location.pathname}`
      : 'https://itslife.vercel.app/';
  return `${origin}?${CHALLENGE_QUERY_KEY}=${encodeChallengePayload(payload)}`;
}
