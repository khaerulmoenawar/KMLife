import { LocalizedText } from '@/types/story';
import { CertificateId, EducationTier, SkillKey } from '../types';

export interface CareerRankDef {
  level: number;
  title: LocalizedText;
  baseSalary: number; // monthly IDR
  allowance: number;
}

export interface CareerTrackDef {
  id: string;
  category: 'public' | 'corporate' | 'specialist' | 'flexible';
  name: LocalizedText;
  defaultOrg: string;
  isPns?: boolean;
  requiresDegree: EducationTier;
  preferredMajors?: string[];
  minEnglish?: number;
  requiredCert?: CertificateId;
  requiresPsychotest?: boolean;
  ranks: CareerRankDef[];
}

export const CAREER_TRACKS: CareerTrackDef[] = [
  {
    id: 'pns',
    category: 'public',
    name: { id: 'Aparatur Sipil Negara (PNS)', en: 'Civil Servant (PNS)' },
    defaultOrg: 'Kementerian Komunikasi & Digital',
    isPns: true,
    requiresDegree: 's1',
    requiresPsychotest: true,
    ranks: [
      { level: 1, title: { id: 'Staf PNS (Gol III/a)', en: 'Junior Civil Servant' }, baseSalary: 6_500_000, allowance: 4_500_000 },
      { level: 2, title: { id: 'Analis Kebijakan Muda', en: 'Policy Analyst' }, baseSalary: 9_200_000, allowance: 7_800_000 },
      { level: 3, title: { id: 'Kepala Subdirektorat (Eselon III)', en: 'Division Head (Eselon III)' }, baseSalary: 14_500_000, allowance: 13_500_000 },
      { level: 4, title: { id: 'Direktur (Eselon II)', en: 'Director (Eselon II)' }, baseSalary: 21_000_000, allowance: 24_000_000 },
      { level: 5, title: { id: 'Direktur Jenderal (Eselon I)', en: 'Director General (Eselon I)' }, baseSalary: 29_000_000, allowance: 42_000_000 },
    ],
  },
  {
    id: 'bumn',
    category: 'public',
    name: { id: 'Karyawan BUMN', en: 'State-Owned Enterprise (BUMN)' },
    defaultOrg: 'PT TelNusa Persero',
    requiresDegree: 's1',
    requiresPsychotest: true,
    ranks: [
      { level: 1, title: { id: 'Management Trainee', en: 'Management Trainee' }, baseSalary: 9_500_000, allowance: 2_500_000 },
      { level: 2, title: { id: 'Officer Senior', en: 'Senior Officer' }, baseSalary: 14_000_000, allowance: 4_500_000 },
      { level: 3, title: { id: 'Assistant Vice President', en: 'Assistant Vice President' }, baseSalary: 23_000_000, allowance: 8_000_000 },
      { level: 4, title: { id: 'Vice President', en: 'Vice President' }, baseSalary: 38_000_000, allowance: 14_000_000 },
      { level: 5, title: { id: 'Direktur Operasional', en: 'Chief Operating Director' }, baseSalary: 65_000_000, allowance: 28_000_000 },
    ],
  },
  {
    id: 'corp_local',
    category: 'corporate',
    name: { id: 'Karyawan Perusahaan Lokal', en: 'Local Corporate Staff' },
    defaultOrg: 'PT Cipta Nusantara',
    requiresDegree: 'sma',
    ranks: [
      { level: 1, title: { id: 'Staf Administrasi', en: 'Operations Staff' }, baseSalary: 5_800_000, allowance: 800_000 },
      { level: 2, title: { id: 'Supervisor Operasional', en: 'Operations Supervisor' }, baseSalary: 9_000_000, allowance: 1_500_000 },
      { level: 3, title: { id: 'Manajer Divisi', en: 'Division Manager' }, baseSalary: 16_000_000, allowance: 3_500_000 },
      { level: 4, title: { id: 'General Manager', en: 'General Manager' }, baseSalary: 28_000_000, allowance: 6_500_000 },
      { level: 5, title: { id: 'Direktur Utama', en: 'Managing Director' }, baseSalary: 48_000_000, allowance: 12_000_000 },
    ],
  },
  {
    id: 'mnc',
    category: 'corporate',
    name: { id: 'Karyawan Multinasional', en: 'Multinational Corporate' },
    defaultOrg: 'Nusantara Pacific Global',
    requiresDegree: 's1',
    minEnglish: 65,
    requiresPsychotest: true,
    ranks: [
      { level: 1, title: { id: 'Associate Analyst', en: 'Associate Analyst' }, baseSalary: 13_000_000, allowance: 2_500_000 },
      { level: 2, title: { id: 'Regional Specialist', en: 'Regional Specialist' }, baseSalary: 21_000_000, allowance: 4_500_000 },
      { level: 3, title: { id: 'Senior Manager', en: 'Senior Manager' }, baseSalary: 35_000_000, allowance: 8_000_000 },
      { level: 4, title: { id: 'Country Head', en: 'Country Head' }, baseSalary: 62_000_000, allowance: 15_000_000 },
      { level: 5, title: { id: 'VP Asia-Pacific', en: 'VP Asia-Pacific' }, baseSalary: 98_000_000, allowance: 25_000_000 },
    ],
  },
  {
    id: 'startup_early',
    category: 'corporate',
    name: { id: 'Startup Rintisan', en: 'Early-Stage Startup' },
    defaultOrg: 'KaryaLabs.id',
    requiresDegree: 'sma',
    preferredMajors: ['cs', 'design', 'business'],
    ranks: [
      { level: 1, title: { id: 'Junior Builder / Product', en: 'Junior Builder / Product' }, baseSalary: 8_500_000, allowance: 1_200_000 },
      { level: 2, title: { id: 'Core Engineer / PM', en: 'Core Engineer / PM' }, baseSalary: 15_500_000, allowance: 2_500_000 },
      { level: 3, title: { id: 'Lead Product / Tech', en: 'Lead Product / Tech' }, baseSalary: 26_000_000, allowance: 5_000_000 },
      { level: 4, title: { id: 'Head of Engineering', en: 'Head of Engineering' }, baseSalary: 42_000_000, allowance: 9_000_000 },
      { level: 5, title: { id: 'CTO / Co-Executive', en: 'CTO / Co-Executive' }, baseSalary: 68_000_000, allowance: 18_000_000 },
    ],
  },
  {
    id: 'startup_big',
    category: 'corporate',
    name: { id: 'Startup Besar / Unicorn', en: 'Tech Unicorn' },
    defaultOrg: 'TunasPay Digital',
    requiresDegree: 's1',
    preferredMajors: ['cs', 'business', 'engineering'],
    minEnglish: 55,
    ranks: [
      { level: 1, title: { id: 'Software / Data Engineer I', en: 'Software / Data Engineer I' }, baseSalary: 14_000_000, allowance: 2_500_000 },
      { level: 2, title: { id: 'Senior Engineer / PM', en: 'Senior Engineer / PM' }, baseSalary: 24_000_000, allowance: 4_500_000 },
      { level: 3, title: { id: 'Staff Engineer / Group PM', en: 'Staff Engineer / Group PM' }, baseSalary: 40_000_000, allowance: 8_000_000 },
      { level: 4, title: { id: 'VP of Technology', en: 'VP of Technology' }, baseSalary: 68_000_000, allowance: 16_000_000 },
      { level: 5, title: { id: 'Chief Product Officer', en: 'Chief Product Officer' }, baseSalary: 105_000_000, allowance: 28_000_000 },
    ],
  },
  {
    id: 'inv_banking',
    category: 'specialist',
    name: { id: 'Investment Banking & Aset', en: 'Investment Banking & Asset Mgmt' },
    defaultOrg: 'Merdeka Sekuritas & Capital',
    requiresDegree: 's1',
    preferredMajors: ['business', 'engineering'],
    minEnglish: 70,
    ranks: [
      { level: 1, title: { id: 'IB Analyst', en: 'IB Analyst' }, baseSalary: 18_000_000, allowance: 5_000_000 },
      { level: 2, title: { id: 'Associate', en: 'Associate' }, baseSalary: 32_000_000, allowance: 9_000_000 },
      { level: 3, title: { id: 'Vice President', en: 'Vice President' }, baseSalary: 56_000_000, allowance: 18_000_000 },
      { level: 4, title: { id: 'Executive Director', en: 'Executive Director' }, baseSalary: 90_000_000, allowance: 30_000_000 },
      { level: 5, title: { id: 'Managing Director', en: 'Managing Director' }, baseSalary: 140_000_000, allowance: 50_000_000 },
    ],
  },
  {
    id: 'lawyer',
    category: 'specialist',
    name: { id: 'Advokat & Konsultan Hukum', en: 'Corporate Lawyer' },
    defaultOrg: 'Surya & Rekan Law Firm',
    requiresDegree: 's1',
    preferredMajors: ['law'],
    ranks: [
      { level: 1, title: { id: 'Junior Associate', en: 'Junior Associate' }, baseSalary: 12_000_000, allowance: 2_500_000 },
      { level: 2, title: { id: 'Mid-Level Associate', en: 'Mid-Level Associate' }, baseSalary: 21_000_000, allowance: 4_500_000 },
      { level: 3, title: { id: 'Senior Counsel', en: 'Senior Counsel' }, baseSalary: 36_000_000, allowance: 9_000_000 },
      { level: 4, title: { id: 'Junior Partner', en: 'Junior Partner' }, baseSalary: 62_000_000, allowance: 18_000_000 },
      { level: 5, title: { id: 'Managing Partner', en: 'Managing Partner' }, baseSalary: 110_000_000, allowance: 32_000_000 },
    ],
  },
  {
    id: 'accountant',
    category: 'specialist',
    name: { id: 'Akuntan Publik (KAP)', en: 'Public Accountant (KAP)' },
    defaultOrg: 'KAP Pradana & Partners',
    requiresDegree: 's1',
    preferredMajors: ['business'],
    ranks: [
      { level: 1, title: { id: 'Junior Auditor', en: 'Junior Auditor' }, baseSalary: 9_500_000, allowance: 1_500_000 },
      { level: 2, title: { id: 'Senior Auditor', en: 'Senior Auditor' }, baseSalary: 16_000_000, allowance: 3_000_000 },
      { level: 3, title: { id: 'Audit Manager', en: 'Audit Manager' }, baseSalary: 28_000_000, allowance: 6_000_000 },
      { level: 4, title: { id: 'Senior Tax Director', en: 'Senior Tax Director' }, baseSalary: 48_000_000, allowance: 12_000_000 },
      { level: 5, title: { id: 'Signing Partner', en: 'Signing Partner' }, baseSalary: 82_000_000, allowance: 22_000_000 },
    ],
  },
  {
    id: 'psychologist',
    category: 'specialist',
    name: { id: 'Psikolog Klinis & Organisasi', en: 'Clinical Psychologist' },
    defaultOrg: 'Klinik Ruang Teduh',
    requiresDegree: 's1',
    preferredMajors: ['psychology'],
    ranks: [
      { level: 1, title: { id: 'Asisten Konselor', en: 'Assistant Counselor' }, baseSalary: 7_500_000, allowance: 1_200_000 },
      { level: 2, title: { id: 'Psikolog Praktik', en: 'Practicing Psychologist' }, baseSalary: 13_500_000, allowance: 2_500_000 },
      { level: 3, title: { id: 'Psikolog Senior', en: 'Senior Psychologist' }, baseSalary: 22_000_000, allowance: 4_500_000 },
      { level: 4, title: { id: 'Kepala Klinik', en: 'Clinic Director' }, baseSalary: 34_000_000, allowance: 7_500_000 },
      { level: 5, title: { id: 'Pendiri Jaringan Biro Psikologi', en: 'Psychology Network Founder' }, baseSalary: 52_000_000, allowance: 12_000_000 },
    ],
  },
  {
    id: 'architect',
    category: 'specialist',
    name: { id: 'Arsitek & Tata Ruang', en: 'Architect & Urban Designer' },
    defaultOrg: 'Biro Arsitektur Rona',
    requiresDegree: 's1',
    preferredMajors: ['design', 'engineering'],
    ranks: [
      { level: 1, title: { id: 'Junior Architect', en: 'Junior Architect' }, baseSalary: 8_500_000, allowance: 1_200_000 },
      { level: 2, title: { id: 'Project Architect', en: 'Project Architect' }, baseSalary: 15_500_000, allowance: 3_000_000 },
      { level: 3, title: { id: 'Lead Design Architect', en: 'Lead Design Architect' }, baseSalary: 27_000_000, allowance: 6_000_000 },
      { level: 4, title: { id: 'Associate Principal', en: 'Associate Principal' }, baseSalary: 44_000_000, allowance: 11_000_000 },
      { level: 5, title: { id: 'Principal Architect', en: 'Principal Architect' }, baseSalary: 72_000_000, allowance: 20_000_000 },
    ],
  },
  {
    id: 'pharmacist',
    category: 'specialist',
    name: { id: 'Apoteker & Farmasi', en: 'Pharmacist' },
    defaultOrg: 'Apotek & Lab Medika',
    requiresDegree: 's1',
    preferredMajors: ['medicine'],
    ranks: [
      { level: 1, title: { id: 'Apoteker Pendamping', en: 'Associate Pharmacist' }, baseSalary: 8_000_000, allowance: 1_500_000 },
      { level: 2, title: { id: 'Apoteker Penanggung Jawab', en: 'Lead Pharmacist' }, baseSalary: 13_500_000, allowance: 2_800_000 },
      { level: 3, title: { id: 'Manajer R&D Farmasi', en: 'Pharma R&D Manager' }, baseSalary: 23_000_000, allowance: 5_000_000 },
      { level: 4, title: { id: 'Kepala Regulasi Obat', en: 'Head of Regulatory' }, baseSalary: 38_000_000, allowance: 8_500_000 },
      { level: 5, title: { id: 'Direktur Manufaktur Farmasi', en: 'Pharma Operations Director' }, baseSalary: 60_000_000, allowance: 14_000_000 },
    ],
  },
  {
    id: 'dentist',
    category: 'specialist',
    name: { id: 'Dokter Gigi', en: 'Dentist' },
    defaultOrg: 'Klinik Gigi Senyum Sehat',
    requiresDegree: 's1',
    preferredMajors: ['medicine'],
    ranks: [
      { level: 1, title: { id: 'Dokter Gigi Praktik', en: 'Resident Dentist' }, baseSalary: 12_000_000, allowance: 3_000_000 },
      { level: 2, title: { id: 'Dokter Gigi Tetap', en: 'Staff Dentist' }, baseSalary: 21_000_000, allowance: 5_500_000 },
      { level: 3, title: { id: 'Spesialis Ortodonti', en: 'Orthodontist' }, baseSalary: 36_000_000, allowance: 10_000_000 },
      { level: 4, title: { id: 'Kepala Klinik Spesialis', en: 'Lead Dental Specialist' }, baseSalary: 56_000_000, allowance: 16_000_000 },
      { level: 5, title: { id: 'Pemilik Jaringan Klinik Gigi', en: 'Dental Clinic Chain Owner' }, baseSalary: 88_000_000, allowance: 26_000_000 },
    ],
  },
  {
    id: 'freelancer',
    category: 'flexible',
    name: { id: 'Freelancer Kreatif & Digital', en: 'Creative / Digital Freelancer' },
    defaultOrg: 'Independen · Remote',
    requiresDegree: 'none',
    ranks: [
      { level: 1, title: { id: 'Freelancer Pemula', en: 'Entry Freelancer' }, baseSalary: 5_200_000, allowance: 600_000 },
      { level: 2, title: { id: 'Desainer / Penulis Tetap', en: 'Retained Specialist' }, baseSalary: 10_500_000, allowance: 1_500_000 },
      { level: 3, title: { id: 'Konsultan Independen', en: 'Independent Consultant' }, baseSalary: 19_000_000, allowance: 3_500_000 },
      { level: 4, title: { id: 'Klien Global (USD)', en: 'Global Retainer Consultant' }, baseSalary: 34_000_000, allowance: 7_000_000 },
      { level: 5, title: { id: 'Studio Solopreneur', en: 'Boutique Studio Principal' }, baseSalary: 54_000_000, allowance: 12_000_000 },
    ],
  },
  {
    id: 'ojol',
    category: 'flexible',
    name: { id: 'Mitra Ojek Online (Ojol)', en: 'Ride-Hailing Driver (Ojol)' },
    defaultOrg: 'Mitra Mobilitas Kota',
    requiresDegree: 'none',
    ranks: [
      { level: 1, title: { id: 'Driver Baru', en: 'New Driver' }, baseSalary: 3_800_000, allowance: 500_000 },
      { level: 2, title: { id: 'Mitra Prioritas', en: 'Priority Partner' }, baseSalary: 5_400_000, allowance: 900_000 },
      { level: 3, title: { id: 'Mitra Mobil / Bandara', en: 'Airport Car Partner' }, baseSalary: 7_800_000, allowance: 1_400_000 },
      { level: 4, title: { id: 'Koordinator Armada', en: 'Fleet Coordinator' }, baseSalary: 11_500_000, allowance: 2_200_000 },
      { level: 5, title: { id: 'Pemilik Rental Armada', en: 'Micro-Fleet Operator' }, baseSalary: 18_000_000, allowance: 4_000_000 },
    ],
  },
  {
    id: 'service_staff',
    category: 'flexible',
    name: { id: 'Staf Layanan & Hospitality', en: 'Hospitality & Retail Staff' },
    defaultOrg: 'Kopi & Hotel Nusantara',
    requiresDegree: 'none',
    ranks: [
      { level: 1, title: { id: 'Barista / Kasir', en: 'Barista / Cashier' }, baseSalary: 4_200_000, allowance: 500_000 },
      { level: 2, title: { id: 'Shift Leader', en: 'Shift Leader' }, baseSalary: 6_500_000, allowance: 900_000 },
      { level: 3, title: { id: 'Store Manager', en: 'Store Manager' }, baseSalary: 11_000_000, allowance: 2_000_000 },
      { level: 4, title: { id: 'Area Supervisor', en: 'Area Supervisor' }, baseSalary: 18_500_000, allowance: 3_500_000 },
      { level: 5, title: { id: 'Head of Retail Ops', en: 'Head of Retail Ops' }, baseSalary: 31_000_000, allowance: 6_500_000 },
    ],
  },
];

export interface SideHustleDef {
  id: string;
  name: LocalizedText;
  description: LocalizedText;
  minAge: number;
  studentFriendly?: boolean;
  capitalPerRound: number;
  minPayout: number;
  maxPayout: number;
  stressCost: number;
  skillBoost: SkillKey;
}

export const SIDE_HUSTLES: SideHustleDef[] = [
  {
    id: 'student_tutor',
    name: { id: 'Les Privat SD/SMP', en: 'Neighborhood Tutoring' },
    description: { id: 'Bantu adik kelas belajar matematika & bahasa Inggris sepulang sekolah.', en: 'Tutor younger kids after school.' },
    minAge: 15,
    studentFriendly: true,
    capitalPerRound: 0,
    minPayout: 350_000,
    maxPayout: 850_000,
    stressCost: 5,
    skillBoost: 'leadership',
  },
  {
    id: 'student_pulsa',
    name: { id: 'Jualan Snack & Pulsa Kelas', en: 'School Snack & Top-Up Counter' },
    description: { id: 'Titip risoles buatan rumah & jual paket data ke teman seangkatan.', en: 'Sell homemade snacks and data top-ups to classmates.' },
    minAge: 15,
    studentFriendly: true,
    capitalPerRound: 150_000,
    minPayout: 450_000,
    maxPayout: 1_100_000,
    stressCost: 4,
    skillBoost: 'business',
  },
  {
    id: 'student_design',
    name: { id: 'Komisi Poster & Edit Video', en: 'Poster & Short-Video Commissions' },
    description: { id: 'Terima order desain poster acara sekolah, turnamen, atau UMKM sekitar.', en: 'Design event posters and edit short clips for local shops.' },
    minAge: 15,
    studentFriendly: true,
    capitalPerRound: 0,
    minPayout: 400_000,
    maxPayout: 1_250_000,
    stressCost: 6,
    skillBoost: 'craft',
  },
  {
    id: 'food_stall',
    name: { id: 'Jualan Makanan', en: 'Pop-Up Food Pre-Order' },
    description: { id: 'Buka PO lauk rumahan atau kopi botol tiap akhir pekan.', en: 'Weekend homemade meal boxes and bottled coffee.' },
    minAge: 18,
    capitalPerRound: 350_000,
    minPayout: 650_000,
    maxPayout: 1_150_000,
    stressCost: 4,
    skillBoost: 'cooking',
  },
  {
    id: 'small_repair',
    name: { id: 'Jasa Servis Kecil', en: 'Tech & Home Repair Gig' },
    description: { id: 'Perbaiki laptop, AC, atau instalasi listrik ringan tetangga.', en: 'Fix laptops, gadgets, and neighborhood electronics.' },
    minAge: 18,
    capitalPerRound: 400_000,
    minPayout: 750_000,
    maxPayout: 1_400_000,
    stressCost: 5,
    skillBoost: 'craft',
  },
  {
    id: 'reselling',
    name: { id: 'Jual Barang Lagi (Reseller)', en: 'Curated Thrift & Reselling' },
    description: { id: 'Cari barang diskonan atau preloved lalu jual ulang daring.', en: 'Flip curated thrift finds and clearance deals online.' },
    minAge: 18,
    capitalPerRound: 500_000,
    minPayout: 800_000,
    maxPayout: 1_350_000,
    stressCost: 4,
    skillBoost: 'negotiation',
  },
];

export interface IndependentBusinessDef {
  id: string;
  name: LocalizedText;
  description: LocalizedText;
  startupCapital: number;
  baseMonthlyRevenue: number;
  baseMonthlyExpense: number;
  minCharm?: number;
  requiresPropertyId?: string;
}

export const INDEPENDENT_BUSINESSES: IndependentBusinessDef[] = [
  {
    id: 'online_seller',
    name: { id: 'Penjual Online', en: 'E-Commerce Store' },
    description: { id: 'Toko marketplace dengan katalog cepat putar.', en: 'Marketplace storefront with fast-moving stock.' },
    startupCapital: 15_000_000,
    baseMonthlyRevenue: 14_500_000,
    baseMonthlyExpense: 5_800_000,
  },
  {
    id: 'ruko_shop',
    name: { id: 'Usaha Ruko & Kedai', en: 'Shophouse Café & Retail' },
    description: { id: 'Kedai kopi atau minimarket lingkungan yang ramai.', en: 'Neighborhood café or convenience shop.' },
    startupCapital: 150_000_000,
    baseMonthlyRevenue: 34_000_000,
    baseMonthlyExpense: 18_500_000,
  },
  {
    id: 'kontrakan',
    name: { id: 'Juragan Kontrakan', en: 'Rental Room Operator' },
    description: { id: 'Kelola kamar kontrakan/kos dengan arus kas stabil.', en: 'Manage steady-cashflow boarding rooms.' },
    startupCapital: 60_000_000,
    baseMonthlyRevenue: 16_500_000,
    baseMonthlyExpense: 3_500_000,
  },
  {
    id: 'stock_trader',
    name: { id: 'Trader Saham Mandiri', en: 'Independent Equity Trader' },
    description: { id: 'Analisis grafik harian; untung besar tapi volatil.', en: 'Daily technical setups; sharp upside and swings.' },
    startupCapital: 5_000_000,
    baseMonthlyRevenue: 14_000_000,
    baseMonthlyExpense: 4_000_000,
  },
  {
    id: 'finfluencer',
    name: { id: 'Finfluencer & Edukator', en: 'Personal Finance Creator' },
    description: { id: 'Konten literasi keuangan, kelas daring, dan sponsor.', en: 'Finance explainers, workshops, and sponsorships.' },
    startupCapital: 4_000_000,
    baseMonthlyRevenue: 12_500_000,
    baseMonthlyExpense: 2_500_000,
  },
  {
    id: 'influencer',
    name: { id: 'Kreator Konten / Influencer', en: 'Lifestyle Content Creator' },
    description: { id: 'Endorsement KilasGram dan kolaborasi merek.', en: 'KilasGram brand deals and viral storytelling.' },
    startupCapital: 3_000_000,
    baseMonthlyRevenue: 13_000_000,
    baseMonthlyExpense: 3_000_000,
  },
  {
    id: 'artist_musician',
    name: { id: 'Artis / Musisi Independen', en: 'Independent Artist / Musician' },
    description: { id: 'Royalti streaming, manggung festival, dan merchandise.', en: 'Streaming royalties, festival gigs, and merch.' },
    startupCapital: 8_000_000,
    baseMonthlyRevenue: 15_500_000,
    baseMonthlyExpense: 4_500_000,
    minCharm: 55,
  },
  {
    id: 'startup_founder',
    name: { id: 'Founder Startup', en: 'Startup Founder' },
    description: { id: 'Bangun produk digital skala nasional; risiko tinggi.', en: 'Build a scalable digital product; high burn & ceiling.' },
    startupCapital: 100_000_000,
    baseMonthlyRevenue: 32_000_000,
    baseMonthlyExpense: 19_000_000,
  },
  {
    id: 'modern_farmer',
    name: { id: 'Petani & Agribisnis Modern', en: 'Modern Agritech Farmer' },
    description: { id: 'Kebun hidroponik/kopi di atas lahan milik sendiri.', en: 'Specialty coffee or hydroponics on owned land.' },
    startupCapital: 25_000_000,
    baseMonthlyRevenue: 12_800_000,
    baseMonthlyExpense: 4_100_000,
    requiresPropertyId: 'land_plot',
  },
];

export interface ShadyShortcutDef {
  id: string;
  name: LocalizedText;
  description: LocalizedText;
  minAge: number;
  maxAge?: number;
  minPayout: number;
  maxPayout: number;
  catchRiskPct: number; // % chance caught
  riskStat: 'smarts' | 'network' | 'charm';
}

export const SHADY_SHORTCUTS: ShadyShortcutDef[] = [
  {
    id: 'joki_skripsi',
    name: { id: 'Joki Tugas & Skripsi', en: 'Thesis Ghostwriting' },
    description: {
      id: 'Umur 18–28. Uang cepat, tapi rawan bocor ke kampus dan merusak reputasi.',
      en: 'Ages 18–28. Fast cash, but risks campus scandal and permanent record.',
    },
    minAge: 18,
    maxAge: 28,
    minPayout: 6_000_000,
    maxPayout: 12_000_000,
    catchRiskPct: 24,
    riskStat: 'smarts',
  },
  {
    id: 'calo_tiket',
    name: { id: 'Calo Tiket Konser', en: 'Concert Ticket Scalping' },
    description: {
      id: 'Umur 17+. Margin tebal sebelum soundcheck, tapi bisa viral atau diciduk.',
      en: 'Age 17+. Fat margins before soundcheck, but risks going viral or arrest.',
    },
    minAge: 17,
    minPayout: 5_000_000,
    maxPayout: 14_000_000,
    catchRiskPct: 28,
    riskStat: 'network',
  },
  {
    id: 'arisan_bodong',
    name: { id: 'Arisan / Investasi Bodong', en: 'Shady Ponzi Pool' },
    description: {
      id: 'Umur 20+. Cuan besar instan, tapi ancaman SKCK merah dan gugatan berat.',
      en: 'Age 20+. Massive quick payout, severe criminal record and lawsuit risk.',
    },
    minAge: 20,
    minPayout: 18_000_000,
    maxPayout: 38_000_000,
    catchRiskPct: 40,
    riskStat: 'charm',
  },
  {
    id: 'insider_tip',
    name: { id: 'Goreng Saham / Insider Tip Kantor', en: 'Insider Office Stock Tip' },
    description: {
      id: 'Umur 22+ & bekerja. Keuntungan besar, risiko dipecat seketika dan pidana pasar modal.',
      en: 'Age 22+ employed. Huge gains, immediate dismissal and regulatory penalty risk.',
    },
    minAge: 22,
    minPayout: 25_000_000,
    maxPayout: 55_000_000,
    catchRiskPct: 38,
    riskStat: 'network',
  },
];

export interface MinisterAgendaDef {
  id: string;
  category: 'foreign' | 'policy' | 'blusukan' | 'press';
  name: LocalizedText;
  description: LocalizedText;
  publicImageDelta: number;
  stressDelta: number;
  networkDelta: number;
}

export const MINISTER_AGENDAS: MinisterAgendaDef[] = [
  {
    id: 'asean_sg',
    category: 'foreign',
    name: { id: 'Kunjungan KTT ASEAN · Singapura', en: 'ASEAN Digital Summit · Singapore' },
    description: { id: 'Perkuat kerja sama kabel laut dan talenta digital regional.', en: 'Sign regional subsea-cable and digital talent accords.' },
    publicImageDelta: 6,
    stressDelta: 5,
    networkDelta: 8,
  },
  {
    id: 'trade_tokyo',
    category: 'foreign',
    name: { id: 'Forum Dagang & AI · Tokyo', en: 'Trade & AI Forum · Tokyo' },
    description: { id: 'Tarik investasi pusat data ramah lingkungan ke nusantara.', en: 'Attract green data-center investment back home.' },
    publicImageDelta: 7,
    stressDelta: 6,
    networkDelta: 9,
  },
  {
    id: 'policy_infra',
    category: 'policy',
    name: { id: 'Dorong Kebijakan: Infrastruktur & Beasiswa', en: 'Push Policy: Fiber Infra & Scholarships' },
    description: { id: 'Perluas internet desa 3T dan kuota beasiswa STEM nasional.', en: 'Expand rural broadband and national STEM scholarships.' },
    publicImageDelta: 10,
    stressDelta: 8,
    networkDelta: 5,
  },
  {
    id: 'policy_anticorruption',
    category: 'policy',
    name: { id: 'Reformasi Antikorupsi & Kredit UMKM', en: 'Anti-Corruption & MSME Credit Reform' },
    description: { id: 'Buka lelang proyek transparan; populer di publik, panas di parlemen.', en: 'Open transparent e-procurement; loved by public, tense in parliament.' },
    publicImageDelta: 14,
    stressDelta: 12,
    networkDelta: -4,
  },
  {
    id: 'blusukan_region',
    category: 'blusukan',
    name: { id: 'Blusukan & Reses Daerah', en: 'Grassroots Regional Field Visit' },
    description: { id: 'Dengar langsung keluhan warga pasar dan sekolah pinggiran.', en: 'Listen directly to market vendors and outer-district teachers.' },
    publicImageDelta: 9,
    stressDelta: 4,
    networkDelta: 6,
  },
  {
    id: 'press_podcast',
    category: 'press',
    name: { id: 'Konferensi Pers & Podcast Nasional', en: 'National Press Briefing & Podcast' },
    description: { id: 'Jawab pertanyaan kritis secara lugas tanpa menghindar.', en: 'Answer tough questions transparently in long-form media.' },
    publicImageDelta: 8,
    stressDelta: 6,
    networkDelta: 7,
  },
];

export interface WorkMemoTemplate {
  id: string;
  title: LocalizedText;
  body: LocalizedText;
  skillCheck: { skill: SkillKey; minLevel: number; label: LocalizedText };
  recklessLabel: LocalizedText;
  safeLabel: LocalizedText;
}

export const WORK_MEMO_TEMPLATES: WorkMemoTemplate[] = [
  {
    id: 'memo_deadline',
    title: { id: 'Klien Minta Revisi Besar 48 Jam Sebelum Rilis', en: 'Client Demands Major Revision 48 Hours Pre-Launch' },
    body: {
      id: 'Tim sudah kelelahan setelah dua minggu lembur, tapi proyek ini menentukan evaluasi akhir tahun divisi.',
      en: 'Your team is already stretched thin after two late weeks, yet this deliverable drives annual reviews.',
    },
    skillCheck: { skill: 'leadership', minLevel: 2, label: { id: 'Pecah ruang lingkup jadi 2 fase & lindungi jam tidur tim', en: 'Split scope into 2 phases & protect team rest' } },
    recklessLabel: { id: 'Sanggupi semua semalam suntuk demi bonus besar', en: 'Promise everything overnight for a huge bonus' },
    safeLabel: { id: 'Kerjakan bagian inti saja sesuai kontrak awal', en: 'Deliver core scope strictly per original contract' },
  },
  {
    id: 'memo_budget',
    title: { id: 'Selisih Anggaran Vendor di Laporan Kuartal', en: 'Vendor Invoice Discrepancy in Quarterly Sheet' },
    body: {
      id: 'Ada angka Rp 180 juta yang tidak cocok dengan bukti kirim. Atasan memintamu "jangan memperlambat penutupan buku".',
      en: 'Rp 180M lacks delivery receipts. Your boss urges you not to delay quarter-end sign-off.',
    },
    skillCheck: { skill: 'negotiation', minLevel: 2, label: { id: 'Minta audit cepat 24 jam bersama keuangan secara rapi', en: 'Negotiate a quiet 24-hour finance verification' } },
    recklessLabel: { id: 'Eskalasi langsung ke direksi & komite kepatuhan', en: 'Escalate directly to the board & compliance' },
    safeLabel: { id: 'Tulis catatan keberatan tertulis sebelum tanda tangan', en: 'Attach a formal reservation memo before signing' },
  },
  {
    id: 'memo_mentor',
    title: { id: 'Rekan Baru Membuat Kesalahan di Presentasi Direksi', en: 'Junior Teammate Slip-Up in Executive Deck' },
    body: {
      id: 'Angka proyeksi slide keempat terbalik. Rapat dimulai sepuluh menit lagi.',
      en: 'Slide four projections are inverted. The executive review starts in ten minutes.',
    },
    skillCheck: { skill: 'craft', minLevel: 2, label: { id: 'Perbaiki cepat berdua & biarkan dia tetap mempresentasikan', en: 'Patch it together fast & let them present cleanly' } },
    recklessLabel: { id: 'Ambil alih seluruh panggung untuk pamer performa', en: 'Take over the whole deck to showcase yourself' },
    safeLabel: { id: 'Tunda pembahasan slide itu ke sesi tanya-jawab', en: 'Defer that slide cleanly to Q&A' },
  },
  {
    id: 'memo_expansion',
    title: { id: 'Tawaran Memimpin Proyek Cabang Baru', en: 'Offer to Lead New Regional Initiative' },
    body: {
      id: 'Beban kerja bertambah 30%, tetapi jalur promosi ke level berikutnya terbuka jauh lebih cepat.',
      en: 'Workload rises 30%, yet the promotion runway to the next band opens significantly faster.',
    },
    skillCheck: { skill: 'business', minLevel: 2, label: { id: 'Terima proyek dengan syarat tambahan satu anggota tim', en: 'Accept with a negotiated +1 headcount condition' } },
    recklessLabel: { id: 'Ambil penuh sendirian demi rekor kinerja tercepat', en: 'Take it solo for the fastest promotion record' },
    safeLabel: { id: 'Bantu sebagai penasihat paruh waktu saja', en: 'Support in a lighter advisory role' },
  },
];

export function getCareerTrackById(id: string): CareerTrackDef {
  return CAREER_TRACKS.find((c) => c.id === id) ?? CAREER_TRACKS[2];
}
