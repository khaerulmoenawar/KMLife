import { Language, LocalizedText } from '@/types/story';
import { LifeAgeStage, LifeEraId, LifeState } from './types';

export function clamp(val: number, min = 0, max = 100): number {
  return Math.max(min, Math.min(max, Math.round(val)));
}

export function formatIdr(amount: number, compact = true): string {
  const neg = amount < 0;
  const abs = Math.abs(Math.round(amount));
  const prefix = neg ? '-Rp ' : 'Rp ';

  if (!compact || abs < 1_000_000) {
    return `${prefix}${abs.toLocaleString('id-ID')}`;
  }
  if (abs >= 1_000_000_000_000) {
    const t = abs / 1_000_000_000_000;
    return `${prefix}${t.toFixed(t >= 10 ? 1 : 2).replace('.', ',')} T`;
  }
  if (abs >= 1_000_000_000) {
    const m = abs / 1_000_000_000;
    return `${prefix}${m.toFixed(m >= 10 ? 1 : 2).replace('.', ',')} M`;
  }
  const jt = abs / 1_000_000;
  return `${prefix}${jt.toFixed(jt >= 10 ? 1 : 2).replace(/\.00$/, '').replace('.', ',')} jt`;
}

export function getEraForYear(year: number): { id: LifeEraId; label: LocalizedText } {
  if (year < 2010) return { id: 'era_2000s', label: { id: 'ERA 2000-AN', en: '2000s ERA' } };
  if (year < 2020) return { id: 'era_2010s', label: { id: 'ERA 2010-AN', en: '2010s ERA' } };
  if (year < 2030) return { id: 'era_2020s', label: { id: 'ERA 2020-AN', en: '2020s ERA' } };
  if (year < 2040) return { id: 'era_2030s', label: { id: 'ERA 2030-AN', en: '2030s ERA' } };
  if (year < 2050)
    return { id: 'era_2045', label: { id: 'INDONESIA 2045', en: 'INDONESIA 2045' } };
  return { id: 'era_2050s', label: { id: 'ERA 2050+', en: '2050+ ERA' } };
}

export function getAgeStage(state: Pick<LifeState, 'age' | 'isDead' | 'retired' | 'job' | 'education'>): LifeAgeStage {
  if (state.isDead) return 'deceased';
  if (state.retired || state.age >= 58) return 'retired';
  if (state.job?.isMinister) return 'minister';
  if (state.age < 6) return 'toddler';
  if (state.age < 12) return 'sd';
  if (state.age < 15) return 'smp';
  if (state.age < 18) return 'sma';
  if (state.age < 22 && state.education.tier === 's1' && !state.job) return 'uni';
  return 'pro';
}

export function getIdCardHeader(stage: LifeAgeStage, lang: Language): string {
  const map: Record<LifeAgeStage, LocalizedText> = {
    toddler: { id: 'KARTU IDENTITAS ANAK', en: 'CHILD IDENTITY CARD' },
    sd: { id: 'KARTU PELAJAR · SD', en: 'STUDENT ID · ELEMENTARY' },
    smp: { id: 'KARTU PELAJAR · SMP', en: 'STUDENT ID · JUNIOR HIGH' },
    sma: { id: 'KARTU PELAJAR · SMA', en: 'STUDENT ID · HIGH SCHOOL' },
    uni: { id: 'KARTU MAHASISWA', en: 'UNIVERSITY STUDENT ID' },
    pro: { id: 'KARTU PEGAWAI', en: 'EMPLOYEE BADGE' },
    minister: { id: 'KARTU PEJABAT NEGARA', en: 'CABINET OFFICIAL ID' },
    retired: { id: 'KARTU PENSIUN', en: 'RETIREMENT CARD' },
    deceased: { id: 'MENGENANG', en: 'IN LOVING MEMORY' },
  };
  return map[stage][lang];
}

export function computeNetWorth(state: LifeState): {
  cash: number;
  investments: number;
  property: number;
  otherAssets: number;
  debt: number;
  total: number;
} {
  const investments = Object.values(state.holdings).reduce(
    (sum, h) => sum + Math.max(0, h.currentValue),
    0
  );
  const property = state.properties.reduce((sum, p) => sum + p.marketValue, 0);
  const kprDebt = state.properties.reduce(
    (sum, p) => sum + (p.isKpr ? p.kprMonthlyPayment * p.kprRemainingMonths : 0),
    0
  );
  const otherAssets = state.vehicles.reduce(
    (sum, v) => sum + Math.round(v.purchasePrice * Math.max(0.35, 1 - (state.age - v.boughtAge) * 0.08)),
    0
  );
  const debt = Math.max(0, state.pinjolDebt) + Math.max(0, state.paylaterDebt) + kprDebt;
  const total = Math.round(state.cash + investments + property + otherAssets - debt);
  return {
    cash: Math.round(state.cash),
    investments: Math.round(investments),
    property: Math.round(property),
    otherAssets: Math.round(otherAssets),
    debt: Math.round(debt),
    total,
  };
}

export function seededRand(seed: number): () => number {
  let s = seed >>> 0 || 123456789;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export function hashStr(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}
