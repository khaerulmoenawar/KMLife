import { LocalizedText } from '@/types/story';
import { MacroShock } from '../types';

export interface CityDef {
  id: string;
  name: string;
  district: string;
  airportCode: string;
  costMultiplier: number; // relative monthly living cost
  salaryMultiplier: number;
  hardMode?: boolean;
  accentHex: string;
  tagline: LocalizedText;
}

export const INDONESIAN_CITIES: CityDef[] = [
  {
    id: 'jaksel',
    name: 'Jakarta Selatan',
    district: 'Kemang · Kebayoran',
    airportCode: 'JKT',
    costMultiplier: 1.35,
    salaryMultiplier: 1.25,
    accentHex: '#FF6B6B',
    tagline: { id: 'Kopi susu, peluang cepat, biaya hidup tinggi.', en: 'Iced lattes, rapid deals, steep rent.' },
  },
  {
    id: 'jakarta',
    name: 'Jakarta',
    district: 'Menteng · Sudirman',
    airportCode: 'JKT',
    costMultiplier: 1.25,
    salaryMultiplier: 1.22,
    accentHex: '#3B82F6',
    tagline: { id: 'Pusat karier nasional, ritme tak pernah tidur.', en: 'National career hub with relentless pace.' },
  },
  {
    id: 'yogya',
    name: 'Yogyakarta',
    district: 'Sleman · Kotabaru',
    airportCode: 'JOG',
    costMultiplier: 0.78,
    salaryMultiplier: 0.85,
    accentHex: '#F59E0B',
    tagline: { id: 'Kota pelajar, biaya ramah, komunitas hangat.', en: 'Student city, friendly living costs, warm circles.' },
  },
  {
    id: 'bali',
    name: 'Bali',
    district: 'Denpasar · Canggu',
    airportCode: 'DPS',
    costMultiplier: 1.15,
    salaryMultiplier: 1.05,
    accentHex: '#10B981',
    tagline: { id: 'Ekonomi kreatif, pariwisata, dan jejaring global.', en: 'Creative economy, tourism, and global network.' },
  },
  {
    id: 'bandung',
    name: 'Bandung',
    district: 'Dago · Cihapit',
    airportCode: 'BDO',
    costMultiplier: 0.92,
    salaryMultiplier: 0.96,
    accentHex: '#8B5CF6',
    tagline: { id: 'Studio desain, teknologi, dan udara sejuk.', en: 'Design studios, tech campuses, cool highland air.' },
  },
  {
    id: 'surabaya',
    name: 'Surabaya',
    district: 'Gubeng · Pakuwon',
    airportCode: 'SUB',
    costMultiplier: 1.02,
    salaryMultiplier: 1.08,
    accentHex: '#EC4899',
    tagline: { id: 'Kota niaga dan pelabuhan terbesar di timur.', en: 'Eastern Java trade, port, and industry powerhouse.' },
  },
  {
    id: 'semarang',
    name: 'Semarang',
    district: 'Tembalang · Simpang Lima',
    airportCode: 'SRG',
    costMultiplier: 0.86,
    salaryMultiplier: 0.92,
    accentHex: '#06B6D4',
    tagline: { id: 'Seimbang antara pesisir, logistik, dan keluarga.', en: 'Balanced port city with steady family rhythm.' },
  },
  {
    id: 'malang',
    name: 'Malang',
    district: 'Lowokwaru · Klojen',
    airportCode: 'MLG',
    costMultiplier: 0.8,
    salaryMultiplier: 0.86,
    accentHex: '#22C55E',
    tagline: { id: 'Sejuk, santai, cocok menabung sejak muda.', en: 'Cool highland town ideal for saving early.' },
  },
  {
    id: 'medan',
    name: 'Medan',
    district: 'Polonia · Kesawan',
    airportCode: 'KNO',
    costMultiplier: 0.95,
    salaryMultiplier: 0.98,
    accentHex: '#F97316',
    tagline: { id: 'Dagang keras, kuliner legendaris, jaringan luas.', en: 'Bold commerce, legendary food, strong trade ties.' },
  },
  {
    id: 'makassar',
    name: 'Makassar',
    district: 'Losari · Panakkukang',
    airportCode: 'UPG',
    costMultiplier: 0.94,
    salaryMultiplier: 0.96,
    accentHex: '#0EA5E9',
    tagline: { id: 'Gerbang Indonesia timur dengan semangat dagang.', en: 'Gateway to eastern Indonesia with maritime grit.' },
  },
  {
    id: 'batam',
    name: 'Batam',
    district: 'Nagoya · Batam Center',
    airportCode: 'BTH',
    costMultiplier: 1.06,
    salaryMultiplier: 1.12,
    accentHex: '#6366F1',
    tagline: { id: 'Manufaktur & lintas selat dekat Singapura.', en: 'Manufacturing hub across the strait from Singapore.' },
  },
  {
    id: 'magelang',
    name: 'Magelang',
    district: 'Mertoyudan · Alun-alun',
    airportCode: 'MGL',
    costMultiplier: 0.74,
    salaryMultiplier: 0.82,
    accentHex: '#14B8A6',
    tagline: { id: 'Tenang, hijau, dan dekat jalur kedinasan.', en: 'Quiet green town with strong public-service roots.' },
  },
  {
    id: 'kabupaten',
    name: 'Kabupaten Kecil',
    district: 'Kecamatan · Jalur Pantura',
    airportCode: 'KAB',
    costMultiplier: 0.68,
    salaryMultiplier: 0.72,
    hardMode: true,
    accentHex: '#E11D48',
    tagline: {
      id: 'MODE SULIT · Akses terbatas, setiap lompatan butuh ekstra nyali.',
      en: 'HARD MODE · Limited local access; every leap takes extra grit.',
    },
  },
];

export interface CountryDef {
  id: string;
  name: LocalizedText;
  airportCode: string;
  moveCost: number;
  minEnglish: number;
  salaryMultiplier: number;
  costMultiplier: number;
}

export const OVERSEAS_COUNTRIES: CountryDef[] = [
  { id: 'sg', name: { id: 'Singapura', en: 'Singapore' }, airportCode: 'SIN', moveCost: 35_000_000, minEnglish: 65, salaryMultiplier: 2.35, costMultiplier: 2.1 },
  { id: 'jp', name: { id: 'Jepang', en: 'Japan' }, airportCode: 'TYO', moveCost: 48_000_000, minEnglish: 60, salaryMultiplier: 2.1, costMultiplier: 1.85 },
  { id: 'au', name: { id: 'Australia', en: 'Australia' }, airportCode: 'MEL', moveCost: 55_000_000, minEnglish: 70, salaryMultiplier: 2.45, costMultiplier: 2.05 },
  { id: 'uk', name: { id: 'Inggris', en: 'United Kingdom' }, airportCode: 'LON', moveCost: 65_000_000, minEnglish: 75, salaryMultiplier: 2.5, costMultiplier: 2.25 },
  { id: 'de', name: { id: 'Jerman', en: 'Germany' }, airportCode: 'BER', moveCost: 58_000_000, minEnglish: 68, salaryMultiplier: 2.3, costMultiplier: 1.95 },
  { id: 'nl', name: { id: 'Belanda', en: 'Netherlands' }, airportCode: 'AMS', moveCost: 60_000_000, minEnglish: 72, salaryMultiplier: 2.35, costMultiplier: 2.0 },
  { id: 'us', name: { id: 'Amerika Serikat', en: 'United States' }, airportCode: 'SFO', moveCost: 85_000_000, minEnglish: 78, salaryMultiplier: 3.0, costMultiplier: 2.5 },
  { id: 'kr', name: { id: 'Korea Selatan', en: 'South Korea' }, airportCode: 'SEL', moveCost: 45_000_000, minEnglish: 60, salaryMultiplier: 2.0, costMultiplier: 1.8 },
  { id: 'my', name: { id: 'Malaysia', en: 'Malaysia' }, airportCode: 'KUL', moveCost: 20_000_000, minEnglish: 50, salaryMultiplier: 1.5, costMultiplier: 1.25 },
  { id: 'ca', name: { id: 'Kanada', en: 'Canada' }, airportCode: 'YYZ', moveCost: 70_000_000, minEnglish: 74, salaryMultiplier: 2.45, costMultiplier: 2.15 },
  { id: 'ae', name: { id: 'Uni Emirat Arab', en: 'United Arab Emirates' }, airportCode: 'DXB', moveCost: 52_000_000, minEnglish: 68, salaryMultiplier: 2.6, costMultiplier: 2.0 },
  { id: 'se', name: { id: 'Swedia', en: 'Sweden' }, airportCode: 'ARN', moveCost: 64_000_000, minEnglish: 74, salaryMultiplier: 2.35, costMultiplier: 2.05 },
  { id: 'nz', name: { id: 'Selandia Baru', en: 'New Zealand' }, airportCode: 'AKL', moveCost: 58_000_000, minEnglish: 70, salaryMultiplier: 2.2, costMultiplier: 1.9 },
];

export interface FamilyBackgroundDef {
  id: string;
  label: LocalizedText;
  description: LocalizedText;
  rarity: 'common' | 'uncommon' | 'rare_dynasty';
  startingCash: number;
  parentIncomeMonthly: number;
  statBonuses: {
    smarts?: number;
    happiness?: number;
    network?: number;
    english?: number;
    discipline?: number;
  };
}

export const FAMILY_BACKGROUNDS: FamilyBackgroundDef[] = [
  {
    id: 'working_class',
    label: { id: 'Keluarga Pekerja Bengkel & Warung', en: 'Workshop & Small-Shop Family' },
    description: {
      id: 'Rumah sederhana yang hangat; uang bulanan ketat tapi mental tahan banting.',
      en: 'Modest, warm household; tight monthly margins yet tough everyday grit.',
    },
    rarity: 'common',
    startingCash: 450_000,
    parentIncomeMonthly: 6_500_000,
    statBonuses: { discipline: 12, happiness: 5 },
  },
  {
    id: 'civil_servant',
    label: { id: 'Keluarga PNS & Guru', en: 'Civil Servant & Teacher Household' },
    description: {
      id: 'Stabil, teratur, rak buku penuh, dan harapan akademik tinggi.',
      en: 'Steady, structured home with full bookshelves and high academic expectations.',
    },
    rarity: 'common',
    startingCash: 1_800_000,
    parentIncomeMonthly: 12_500_000,
    statBonuses: { smarts: 10, discipline: 8 },
  },
  {
    id: 'merchant_family',
    label: { id: 'Keluarga Pedagang Grosir', en: 'Wholesale Merchant Family' },
    description: {
      id: 'Sejak kecil terbiasa mendengar negosiasi, kalkulator, dan putaran stok.',
      en: 'Raised around supplier negotiations, ledgers, and cashflow discipline.',
    },
    rarity: 'common',
    startingCash: 4_200_000,
    parentIncomeMonthly: 22_000_000,
    statBonuses: { network: 14, discipline: 6 },
  },
  {
    id: 'corporate_middle',
    label: { id: 'Keluarga Profesional Kota', en: 'Urban Professional Family' },
    description: {
      id: 'Akses kursus bahasa Inggris dan laptop lebih awal, tapi jadwal orang tua padat.',
      en: 'Early English lessons and tech access, though parents work long hours.',
    },
    rarity: 'uncommon',
    startingCash: 7_500_000,
    parentIncomeMonthly: 32_000_000,
    statBonuses: { english: 18, smarts: 8, network: 8 },
  },
  {
    id: 'single_parent',
    label: { id: 'Keluarga Orang Tua Tunggal', en: 'Single-Parent Household' },
    description: {
      id: 'Mandiri lebih cepat; ikatan keluarga sangat erat di tengah biaya terbatas.',
      en: 'Fast independence and deep family loyalty amidst careful budgeting.',
    },
    rarity: 'common',
    startingCash: 350_000,
    parentIncomeMonthly: 5_200_000,
    statBonuses: { discipline: 14, happiness: 4 },
  },
  {
    id: 'dynasty_conglomerate',
    label: { id: 'Dinasti Konglomerat (Langka 1/500)', en: 'Conglomerate Dynasty (Rare 1/500)' },
    description: {
      id: 'Nama keluarga dikenal nasional, dana pendidikan aman, ekspektasi publik ketat.',
      en: 'Nationally recognized surname, ample capital, relentless public scrutiny.',
    },
    rarity: 'rare_dynasty',
    startingCash: 150_000_000,
    parentIncomeMonthly: 180_000_000,
    statBonuses: { network: 35, english: 25, smarts: 12 },
  },
];

export const MACRO_SHOCK_TEMPLATES: Omit<MacroShock, 'year'>[] = [
  {
    id: 'ihsg_dip',
    headline: { id: 'IHSG ANJLOK 14% AKIBAT SENTIMEN GLOBAL', en: 'IHSG SLIDES 14% ON GLOBAL RISK-OFF' },
    summary: {
      id: 'Investor asing menarik dana jangka pendek; saham siklikal & kripto tertekan, sementara emas dan SBN bertahan.',
      en: 'Foreign outflows hit equities and crypto while gold and sovereign bonds stay resilient.',
    },
    ihsgDeltaPct: -14,
    inflationPct: 4.8,
    sectorMultipliers: { low: 1.045, medium: 0.98, high: 0.88, very_high: 0.78 },
  },
  {
    id: 'tech_rally',
    headline: { id: 'RELAI TEKNOLOGI & DIGITAL NUSANTARA', en: 'DIGITAL & AI INVESTMENT BOOM' },
    summary: {
      id: 'Belanja pusat data dan semikonduktor mengangkat saham teknologi serta aset berisiko tinggi.',
      en: 'Data-center expansion lifts tech equities, US indices, and high-growth assets.',
    },
    ihsgDeltaPct: 16,
    inflationPct: 3.4,
    sectorMultipliers: { low: 1.05, medium: 1.1, high: 1.18, very_high: 1.32 },
  },
  {
    id: 'global_conflict',
    headline: { id: 'KONFLIK GLOBAL PICU LONJAKAN KOMODITAS & EMAS', en: 'GLOBAL CONFLICT LIFTS GOLD & ENERGY' },
    summary: {
      id: 'Harga energi dan emas melompat tajam; biaya hidup ikut merangkak naik.',
      en: 'Energy and gold surge sharply while household inflation ticks up.',
    },
    ihsgDeltaPct: -6,
    inflationPct: 6.2,
    sectorMultipliers: { low: 1.05, medium: 1.15, high: 0.96, very_high: 0.92 },
  },
  {
    id: 'pandemic_wave',
    headline: { id: 'WABAH KESEHATAN BATASI MOBILITAS KOTA', en: 'PUBLIC HEALTH WAVE CURBS MOBILITY' },
    summary: {
      id: 'Sektor ritel fisik tertekan, kerja jarak jauh meluas, dan dana darurat menjadi penyelamat utama.',
      en: 'Brick-and-mortar retail slows, remote work surges, and emergency savings prove vital.',
    },
    ihsgDeltaPct: -18,
    inflationPct: 2.9,
    sectorMultipliers: { low: 1.04, medium: 1.06, high: 0.86, very_high: 0.82 },
  },
  {
    id: 'rate_cut_expansion',
    headline: { id: 'SUKU BUNGA TURUN, PROPERTI & PASAR MODAL BERGAIRAH', en: 'RATE CUT SPARKS EQUITY & PROPERTY RALLY' },
    summary: {
      id: 'Cicilan KPR lebih ringan dan arus modal domestik mengalir deras ke pasar saham.',
      en: 'Lower borrowing rates lift real-estate valuations and domestic equities.',
    },
    ihsgDeltaPct: 12,
    inflationPct: 3.1,
    sectorMultipliers: { low: 1.045, medium: 1.09, high: 1.15, very_high: 1.22 },
  },
  {
    id: 'steady_growth',
    headline: { id: 'EKONOMI TUMBUH STABIL 5,3% DI TENGAH INFLASI TERKENDALI', en: 'STEADY 5.3% GROWTH WITH CALM INFLATION' },
    summary: {
      id: 'Tahun tenang bagi penabung rutin dan investor jangka panjang.',
      en: 'A calm compounding year favoring steady savers and balanced portfolios.',
    },
    ihsgDeltaPct: 7,
    inflationPct: 2.8,
    sectorMultipliers: { low: 1.055, medium: 1.08, high: 1.1, very_high: 1.12 },
  },
];

export const INDONESIAN_FIRST_NAMES = {
  male: [
    'Kevin', 'Bumi', 'Raka', 'Dimas', 'Bagas', 'Narendra', 'Arga', 'Fajar',
    'Ilham', 'Damar', 'Satria', 'Reza', 'Yudha', 'Galih', 'Hendra', 'Prasetyo',
  ],
  female: [
    'Laras', 'Nadia', 'Sekar', 'Ayu', 'Tari', 'Sinta', 'Kirana', 'Dinda',
    'Prameswari', 'Rani', 'Mutiara', 'Citra', 'Nabila', 'Kezia', 'Wulan', 'Alina',
  ],
};

export const INDONESIAN_SURNAMES = [
  'Pratama', 'Wijaya', 'Santoso', 'Nugroho', 'Kusuma', 'Setiawan',
  'Hidayat', 'Mahendra', 'Saputra', 'Utami', 'Rahmawati', 'Purnomo',
];

export function getCityById(id: string): CityDef {
  return INDONESIAN_CITIES.find((c) => c.id === id) ?? INDONESIAN_CITIES[0];
}

export function getCountryById(id: string | null): CountryDef | null {
  if (!id) return null;
  return OVERSEAS_COUNTRIES.find((c) => c.id === id) ?? null;
}

export function getFamilyBackgroundById(id: string): FamilyBackgroundDef {
  return FAMILY_BACKGROUNDS.find((f) => f.id === id) ?? FAMILY_BACKGROUNDS[0];
}
