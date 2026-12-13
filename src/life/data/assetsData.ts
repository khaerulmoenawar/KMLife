import { LocalizedText } from '@/types/story';
import { RiskTier } from '../types';

export interface InvestmentDef {
  id: string;
  ticker: string;
  name: LocalizedText;
  risk: RiskTier;
  minBuy: number;
  expectedAnnualReturn: number; // e.g. 0.055 = 5.5%
  volatility: number; // annual std dev factor
  basePrice: number;
  description: LocalizedText;
}

export const INVESTMENT_INSTRUMENTS: InvestmentDef[] = [
  // LOW RISK (4)
  {
    id: 'deposito',
    ticker: 'DEPO',
    name: { id: 'Deposito Berjangka', en: 'Time Deposit' },
    risk: 'low',
    minBuy: 5_000_000,
    expectedAnnualReturn: 0.045,
    volatility: 0.005,
    basePrice: 100,
    description: { id: 'Dijamin LPS, bunga tenang, bebas gejolak pasar.', en: 'Insured fixed yield, zero market drama.' },
  },
  {
    id: 'sbn_ori',
    ticker: 'SBN',
    name: { id: 'SBN / ORI Negara', en: 'Sovereign Retail Bonds (SBN)' },
    risk: 'low',
    minBuy: 5_000_000,
    expectedAnnualReturn: 0.062,
    volatility: 0.01,
    basePrice: 100,
    description: { id: 'Kupon rutin negara dengan pajak lebih ringan dari deposito.', en: 'Government coupons with favorable tax rate.' },
  },
  {
    id: 'rdpu',
    ticker: 'RDPU',
    name: { id: 'Reksa Dana Pasar Uang (RDPU)', en: 'Money Market Fund (RDPU)' },
    risk: 'low',
    minBuy: 1_000_000,
    expectedAnnualReturn: 0.052,
    volatility: 0.01,
    basePrice: 100,
    description: { id: 'Cair cepat, cocok untuk parkir dana darurat.', en: 'Liquid parking spot for emergency reserves.' },
  },
  {
    id: 'rdpt',
    ticker: 'RDPT',
    name: { id: 'Reksa Dana Pendapatan Tetap', en: 'Fixed Income Fund' },
    risk: 'low',
    minBuy: 1_000_000,
    expectedAnnualReturn: 0.068,
    volatility: 0.03,
    basePrice: 100,
    description: { id: 'Obligasi korporasi & negara untuk target 3–5 tahun.', en: 'Bond basket suited for 3–5 year goals.' },
  },
  // MEDIUM RISK (2)
  {
    id: 'emas',
    ticker: 'GOLD',
    name: { id: 'Emas Batangan / Digital', en: 'Gold Bullion' },
    risk: 'medium',
    minBuy: 2_000_000,
    expectedAnnualReturn: 0.082,
    volatility: 0.08,
    basePrice: 1_350_000,
    description: { id: 'Penjaga nilai klasik saat inflasi & konflik global memanas.', en: 'Classic inflation & crisis hedge.' },
  },
  {
    id: 'indeks_ihsg',
    ticker: 'IDX30',
    name: { id: 'Reksa Dana Indeks IHSG', en: 'IHSG Index Fund' },
    risk: 'medium',
    minBuy: 1_000_000,
    expectedAnnualReturn: 0.098,
    volatility: 0.14,
    basePrice: 7_250,
    description: { id: 'Ikuti 30 emiten unggulan bursa tanpa pilih saham satuan.', en: 'Diversified basket of top 30 Indonesian equities.' },
  },
  // HIGH RISK (2)
  {
    id: 'rd_campuran',
    ticker: 'BALF',
    name: { id: 'Reksa Dana Campuran', en: 'Balanced Growth Fund' },
    risk: 'high',
    minBuy: 1_000_000,
    expectedAnnualReturn: 0.105,
    volatility: 0.16,
    basePrice: 100,
    description: { id: 'Racikan saham dan obligasi oleh manajer investasi.', en: 'Actively balanced equity and bond mix.' },
  },
  {
    id: 'saham_konsumer',
    ticker: 'CONS',
    name: { id: 'Saham Sektor Konsumer & Ritel', en: 'Consumer & Retail Stocks' },
    risk: 'high',
    minBuy: 2_000_000,
    expectedAnnualReturn: 0.112,
    volatility: 0.19,
    basePrice: 4_800,
    description: { id: 'Tumbuh mengikuti daya beli kelas menengah Indonesia.', en: 'Tracks Indonesia domestic consumption growth.' },
  },
  // VERY HIGH RISK (8)
  {
    id: 'saham_bank',
    ticker: 'BANK',
    name: { id: 'Saham Sektor Perbankan', en: 'Banking Blue-Chip Stocks' },
    risk: 'very_high',
    minBuy: 2_000_000,
    expectedAnnualReturn: 0.125,
    volatility: 0.21,
    basePrice: 9_600,
    description: { id: 'Dividen kuat, sensitif pada suku bunga dan arus asing.', en: 'Strong dividends, sensitive to rate cycles.' },
  },
  {
    id: 'saham_energi',
    ticker: 'ENRG',
    name: { id: 'Saham Tambang & Energi', en: 'Mining & Energy Stocks' },
    risk: 'very_high',
    minBuy: 2_000_000,
    expectedAnnualReturn: 0.13,
    volatility: 0.3,
    basePrice: 2_900,
    description: { id: 'Siklus komoditas tajam: durian runtuh atau turun dalam.', en: 'Sharp commodity super-cycles with deep swings.' },
  },
  {
    id: 'saham_tech',
    ticker: 'TECH',
    name: { id: 'Saham Teknologi & Telko', en: 'Tech & Telco Stocks' },
    risk: 'very_high',
    minBuy: 2_000_000,
    expectedAnnualReturn: 0.135,
    volatility: 0.34,
    basePrice: 1_850,
    description: { id: 'Potensi lompatan cepat, valuasi rawan koreksi.', en: 'Fast growth upside with steep valuation swings.' },
  },
  {
    id: 'saham_properti',
    ticker: 'PROP',
    name: { id: 'Saham Properti & Konstruksi', en: 'Property & Infra Stocks' },
    risk: 'very_high',
    minBuy: 2_000_000,
    expectedAnnualReturn: 0.115,
    volatility: 0.27,
    basePrice: 1_200,
    description: { id: 'Melesat saat suku bunga turun, berat saat bunga tinggi.', en: 'Rallies on rate cuts, lags in tight credit cycles.' },
  },
  {
    id: 'saham_gorengan',
    ticker: 'GRGN',
    name: { id: 'Saham Gorengan (Spekulatif)', en: 'Speculative Penny Stocks' },
    risk: 'very_high',
    minBuy: 1_000_000,
    expectedAnnualReturn: 0.08,
    volatility: 0.58,
    basePrice: 165,
    description: { id: 'Bisa ARA berhari-hari atau nyangkut bertahun-tahun.', en: 'Wild limit-ups or brutal bag-holding traps.' },
  },
  {
    id: 'saham_us',
    ticker: 'SP500',
    name: { id: 'Saham AS (S&P 500 & Tech)', en: 'US Equities (S&P & Tech)' },
    risk: 'very_high',
    minBuy: 5_000_000,
    expectedAnnualReturn: 0.138,
    volatility: 0.24,
    basePrice: 5_800,
    description: { id: 'Eksposur dolar AS & raksasa teknologi dunia.', en: 'USD hedge plus global technology leaders.' },
  },
  {
    id: 'kripto_utama',
    ticker: 'BTC',
    name: { id: 'Kripto Utama (BTC / ETH)', en: 'Major Crypto (BTC / ETH)' },
    risk: 'very_high',
    minBuy: 2_000_000,
    expectedAnnualReturn: 0.16,
    volatility: 0.52,
    basePrice: 1_450_000_000,
    description: { id: 'Aset digital global dengan siklus bull/bear ekstrem.', en: 'Global digital assets with extreme bull/bear cycles.' },
  },
  {
    id: 'koin_micin',
    ticker: 'MEME',
    name: { id: 'Koin Micin (Meme Coin)', en: 'Meme Coins' },
    risk: 'very_high',
    minBuy: 1_000_000,
    expectedAnnualReturn: 0.04,
    volatility: 0.85,
    basePrice: 42,
    description: { id: 'Bisa 3x dalam semalam atau menguap 85% tanpa kabar.', en: 'Could triple overnight or evaporate 85% silently.' },
  },
];

export interface VehicleDef {
  id: string;
  name: LocalizedText;
  kind: 'motor' | 'car';
  requiresLicense: 'simC' | 'simA';
  price: number;
  monthlyUpkeep: number;
  charmBonus: number;
  happinessBonus: number;
}

export const VEHICLES_CATALOG: VehicleDef[] = [
  { id: 'motor_bekas', name: { id: 'Motor Bekas', en: 'Used Scooter' }, kind: 'motor', requiresLicense: 'simC', price: 9_000_000, monthlyUpkeep: 220_000, charmBonus: 1, happinessBonus: 3 },
  { id: 'motor_listrik', name: { id: 'Motor Listrik', en: 'Electric Scooter' }, kind: 'motor', requiresLicense: 'simC', price: 19_000_000, monthlyUpkeep: 140_000, charmBonus: 3, happinessBonus: 5 },
  { id: 'motor_matic', name: { id: 'Motor Matic Baru', en: 'New Commuter Scooter' }, kind: 'motor', requiresLicense: 'simC', price: 22_000_000, monthlyUpkeep: 260_000, charmBonus: 3, happinessBonus: 5 },
  { id: 'motor_sport', name: { id: 'Motor Sport 250cc', en: '250cc Sport Bike' }, kind: 'motor', requiresLicense: 'simC', price: 45_000_000, monthlyUpkeep: 550_000, charmBonus: 7, happinessBonus: 7 },
  { id: 'mobil_bekas', name: { id: 'Mobil Bekas Terawat', en: 'Used Compact Car' }, kind: 'car', requiresLicense: 'simA', price: 110_000_000, monthlyUpkeep: 1_350_000, charmBonus: 5, happinessBonus: 7 },
  { id: 'mobil_lcgc', name: { id: 'Mobil LCGC Irit', en: 'Eco LCGC Hatchback' }, kind: 'car', requiresLicense: 'simA', price: 165_000_000, monthlyUpkeep: 1_500_000, charmBonus: 6, happinessBonus: 8 },
  { id: 'mobil_pikap', name: { id: 'Mobil Pikap Niaga', en: 'Utility Pickup Truck' }, kind: 'car', requiresLicense: 'simA', price: 210_000_000, monthlyUpkeep: 1_800_000, charmBonus: 4, happinessBonus: 6 },
  { id: 'mobil_mpv', name: { id: 'MPV Keluarga', en: 'Family MPV' }, kind: 'car', requiresLicense: 'simA', price: 285_000_000, monthlyUpkeep: 2_300_000, charmBonus: 8, happinessBonus: 11 },
  { id: 'mobil_ev', name: { id: 'Mobil Listrik (EV)', en: 'Electric Vehicle (EV)' }, kind: 'car', requiresLicense: 'simA', price: 460_000_000, monthlyUpkeep: 1_650_000, charmBonus: 12, happinessBonus: 13 },
  { id: 'mobil_suv', name: { id: 'SUV Flagship', en: 'Flagship SUV' }, kind: 'car', requiresLicense: 'simA', price: 520_000_000, monthlyUpkeep: 3_600_000, charmBonus: 14, happinessBonus: 14 },
];

export interface PropertyDef {
  id: string;
  name: LocalizedText;
  description: LocalizedText;
  price: number;
  flppMaxNetWorth?: number; // Subsidized home MBR cap
  kprEligible: boolean;
  dpPct: number;
  kprYears: number;
  kprRateAnnual: number;
  rentalMonthlyIncome: number; // passive rent if investment property
  annualAppreciation: number;
}

export const PROPERTIES_CATALOG: PropertyDef[] = [
  {
    id: 'rumah_subsidi',
    name: { id: 'Rumah Subsidi (FLPP)', en: 'Subsidized Starter Home (FLPP)' },
    description: { id: 'Khusus MBR (kekayaan bersih maks Rp 300 jt). Cicilan ringan 5% tetap.', en: 'For first-time buyers under Rp 300M net worth. Fixed 5% rate.' },
    price: 280_000_000,
    flppMaxNetWorth: 300_000_000,
    kprEligible: true,
    dpPct: 0.1,
    kprYears: 15,
    kprRateAnnual: 0.05,
    rentalMonthlyIncome: 0,
    annualAppreciation: 0.055,
  },
  {
    id: 'apt_studio',
    name: { id: 'Apartemen Studio', en: 'City Studio Apartment' },
    description: { id: 'Dekat stasiun MRT/KRL, hemat waktu komuter atau bisa disewakan.', en: 'Near transit lines; saves commute or generates rent.' },
    price: 895_000_000,
    kprEligible: true,
    dpPct: 0.2,
    kprYears: 15,
    kprRateAnnual: 0.095,
    rentalMonthlyIncome: 4_200_000,
    annualAppreciation: 0.05,
  },
  {
    id: 'land_plot',
    name: { id: 'Tanah Kavling Produktif', en: 'Productive Land Plot' },
    description: { id: 'Aset lahan di pinggir kota; membuka usaha Agribisnis Modern.', en: 'Suburban land plot; unlocks Modern Farming business.' },
    price: 945_000_000,
    kprEligible: false,
    dpPct: 1,
    kprYears: 0,
    kprRateAnnual: 0,
    rentalMonthlyIncome: 1_500_000,
    annualAppreciation: 0.085,
  },
  {
    id: 'kos_kosan',
    name: { id: 'Gedung Kos-Kosan (10 Pintu)', en: '10-Room Boarding House (Kos)' },
    description: { id: 'Mesin arus kas pasif dekat kawasan kampus/perkantoran.', en: 'Steady passive cashflow near campus or business districts.' },
    price: 1_400_000_000,
    kprEligible: true,
    dpPct: 0.25,
    kprYears: 15,
    kprRateAnnual: 0.1,
    rentalMonthlyIncome: 14_500_000,
    annualAppreciation: 0.065,
  },
  {
    id: 'rumah_cluster',
    name: { id: 'Rumah Cluster Keluarga', en: 'Suburban Cluster Home' },
    description: { id: 'Halaman aman, 3 kamar tidur, ideal untuk membesarkan anak.', en: 'Safe gated 3-bedroom home ideal for raising a family.' },
    price: 1_500_000_000,
    kprEligible: true,
    dpPct: 0.2,
    kprYears: 20,
    kprRateAnnual: 0.105,
    rentalMonthlyIncome: 0,
    annualAppreciation: 0.07,
  },
  {
    id: 'apt_2br',
    name: { id: 'Apartemen 2BR Premium', en: 'Premium 2BR Residence' },
    description: { id: 'Fasilitas lengkap di pusat kota dengan imbal sewa tinggi.', en: 'Full amenities downtown with high executive rental demand.' },
    price: 1_900_000_000,
    kprEligible: true,
    dpPct: 0.2,
    kprYears: 15,
    kprRateAnnual: 0.098,
    rentalMonthlyIncome: 11_000_000,
    annualAppreciation: 0.06,
  },
  {
    id: 'ruko',
    name: { id: 'Ruko 3 Lantai Strategis', en: '3-Story Commercial Shophouse' },
    description: { id: 'Lokasi jalan utama, bisa disewakan ke bank/kedai atau dipakai usaha.', en: 'Main-road storefront earning hefty commercial lease yield.' },
    price: 2_500_000_000,
    kprEligible: true,
    dpPct: 0.25,
    kprYears: 15,
    kprRateAnnual: 0.105,
    rentalMonthlyIncome: 22_000_000,
    annualAppreciation: 0.075,
  },
  {
    id: 'rumah_tengah_kota',
    name: { id: 'Rumah Tengah Kota', en: 'Prime City-Center House' },
    description: { id: 'Alamat prestisius dengan taman luas dan nilai warisan tinggi.', en: 'Prestigious central address with heirloom appreciation.' },
    price: 3_700_000_000,
    kprEligible: true,
    dpPct: 0.25,
    kprYears: 20,
    kprRateAnnual: 0.105,
    rentalMonthlyIncome: 0,
    annualAppreciation: 0.08,
  },
];

export interface GadgetDef {
  kind: 'phone' | 'laptop';
  name: LocalizedText;
  price: number;
  durationYears: number;
  perkLabel: LocalizedText;
}

export const GADGETS_CATALOG: GadgetDef[] = [
  {
    kind: 'phone',
    name: { id: 'Smartphone Flagship', en: 'Flagship Smartphone' },
    price: 4_000_000,
    durationYears: 3,
    perkLabel: { id: '+30% jangkauan Medsos selama 3 tahun · +3 Bahagia', en: '+30% Social reach for 3 yrs · +3 Happiness' },
  },
  {
    kind: 'laptop',
    name: { id: 'Laptop Kerja Pro', en: 'Pro Work Laptop' },
    price: 9_000_000,
    durationYears: 4,
    perkLabel: { id: '+50% hasil usaha sampingan & +25% efektivitas kursus selama 4 tahun', en: '+50% side-hustle pay & +25% course gains for 4 yrs' },
  },
];

export function computeKprMonthly(principal: number, annualRate: number, years: number): number {
  const n = years * 12;
  const r = annualRate / 12;
  if (n <= 0 || r <= 0) return Math.round(principal / Math.max(1, n));
  const factor = Math.pow(1 + r, n);
  return Math.round((principal * r * factor) / (factor - 1));
}

export function getInstrumentById(id: string): InvestmentDef | undefined {
  return INVESTMENT_INSTRUMENTS.find((i) => i.id === id);
}
