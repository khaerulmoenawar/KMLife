import { LocalizedText } from '@/types/story';
import { InsuranceTier, PetKind, SchoolTrackType, SkillKey, SportId } from '../types';

export interface MajorDef {
  id: string;
  name: LocalizedText;
  degreeSuffix: string;
  smartsBonus: number;
  englishBonus: number;
}

export const UNIVERSITY_MAJORS: MajorDef[] = [
  { id: 'cs', name: { id: 'Ilmu Komputer & Informatika', en: 'Computer Science & Software' }, degreeSuffix: 'S.Kom.', smartsBonus: 8, englishBonus: 6 },
  { id: 'business', name: { id: 'Manajemen & Akuntansi', en: 'Business & Accounting' }, degreeSuffix: 'S.E.', smartsBonus: 5, englishBonus: 5 },
  { id: 'engineering', name: { id: 'Teknik Industri & Sipil', en: 'Industrial & Civil Engineering' }, degreeSuffix: 'S.T.', smartsBonus: 8, englishBonus: 4 },
  { id: 'design', name: { id: 'Desain Komunikasi Visual & Arsitektur', en: 'Visual Design & Architecture' }, degreeSuffix: 'S.Ds.', smartsBonus: 5, englishBonus: 4 },
  { id: 'law', name: { id: 'Ilmu Hukum', en: 'Law & Public Policy' }, degreeSuffix: 'S.H.', smartsBonus: 6, englishBonus: 5 },
  { id: 'psychology', name: { id: 'Psikologi', en: 'Psychology' }, degreeSuffix: 'S.Psi.', smartsBonus: 5, englishBonus: 4 },
  { id: 'medicine', name: { id: 'Kedokteran Gigi & Farmasi', en: 'Dentistry & Pharmacy' }, degreeSuffix: 'drg.', smartsBonus: 10, englishBonus: 6 },
  { id: 'comm', name: { id: 'Ilmu Komunikasi & Hubungan Internasional', en: 'Communications & Intl Relations' }, degreeSuffix: 'S.I.Kom.', smartsBonus: 4, englishBonus: 9 },
];

export interface SchoolOptionDef {
  id: string;
  trackType: SchoolTrackType;
  name: LocalizedText;
  annualTuition: number;
  minTka?: number;
  minSmarts?: number;
  minEnglish?: number;
  prestigeBonus: number;
  englishGain: number;
}

export const SMA_OPTIONS: SchoolOptionDef[] = [
  {
    id: 'sma_negeri',
    trackType: 'public',
    name: { id: 'SMA Negeri Unggulan (Jalur SPMB)', en: 'Top Public High School (SPMB)' },
    annualTuition: 1_200_000,
    minTka: 60,
    prestigeBonus: 6,
    englishGain: 4,
  },
  {
    id: 'sma_swasta',
    trackType: 'private',
    name: { id: 'SMA Swasta Favorit', en: 'Private Academy High School' },
    annualTuition: 18_000_000,
    prestigeBonus: 7,
    englishGain: 8,
  },
  {
    id: 'sma_inter',
    trackType: 'international',
    name: { id: 'SMA Internasional (IB / Cambridge)', en: 'International Baccalaureate High School' },
    annualTuition: 65_000_000,
    prestigeBonus: 11,
    englishGain: 18,
  },
];

export const CAMPUS_OPTIONS: SchoolOptionDef[] = [
  {
    id: 'ptn_snbt',
    trackType: 'public',
    name: { id: 'PTN Unggulan (Jalur SNBT)', en: 'Flagship Public University (SNBT)' },
    annualTuition: 9_500_000,
    minSmarts: 60,
    prestigeBonus: 10,
    englishGain: 6,
  },
  {
    id: 'pts_mandiri',
    trackType: 'private',
    name: { id: 'Kampus Swasta / Jalur Mandiri', en: 'Private University / Mandiri Track' },
    annualTuition: 28_000_000,
    prestigeBonus: 8,
    englishGain: 8,
  },
  {
    id: 'overseas_uni',
    trackType: 'overseas',
    name: { id: 'Universitas Luar Negeri', en: 'Overseas University' },
    annualTuition: 145_000_000,
    minEnglish: 65,
    prestigeBonus: 16,
    englishGain: 22,
  },
];

export const EKSKUL_OPTIONS: { id: string; name: LocalizedText; statEffect: LocalizedText; skill: SkillKey }[] = [
  { id: 'osis', name: { id: 'OSIS & Majelis Siswa', en: 'Student Council (OSIS)' }, statEffect: { id: '+Kepemimpinan · +Relasi', en: '+Leadership · +Network' }, skill: 'leadership' },
  { id: 'paskibra', name: { id: 'Paskibra / Pramuka', en: 'Flag Corps & Scouts' }, statEffect: { id: '+Disiplin · +Sehat', en: '+Discipline · +Health' }, skill: 'leadership' },
  { id: 'kir', name: { id: 'KIR & Olimpiade Sains', en: 'Science & Coding Olympiad' }, statEffect: { id: '+Cerdas · +Keahlian', en: '+Smarts · +Craft' }, skill: 'craft' },
  { id: 'english_debate', name: { id: 'Debat Bahasa Inggris', en: 'English Debate Club' }, statEffect: { id: '+Inggris · +Negosiasi', en: '+English · +Negotiation' }, skill: 'negotiation' },
  { id: 'band_arts', name: { id: 'Band, Teater & Fotografi', en: 'Band, Theater & Photo' }, statEffect: { id: '+Pesona · +Bahagia', en: '+Charm · +Happiness' }, skill: 'craft' },
  { id: 'bazaar', name: { id: 'Koperasi & Kewirausahaan', en: 'Student Entrepreneurship' }, statEffect: { id: '+Bisnis · +Uang Saku', en: '+Business · +Pocket Cash' }, skill: 'business' },
];

export interface WeeklyCourseDef {
  id: string;
  name: LocalizedText;
  targetSkill?: SkillKey;
  targetAttr?: 'english' | 'intellect' | 'charm' | 'discipline' | 'leadership' | 'network';
  annualCost: number;
}

export const WEEKLY_COURSES: WeeklyCourseDef[] = [
  { id: 'public_speaking', name: { id: 'Public Speaking & Presentasi', en: 'Public Speaking & Pitching' }, targetSkill: 'leadership', targetAttr: 'charm', annualCost: 1_800_000 },
  { id: 'english_conv', name: { id: 'Kelas Bahasa Inggris Intensif', en: 'Intensive English Fluency' }, targetAttr: 'english', annualCost: 2_400_000 },
  { id: 'coding_data', name: { id: 'Bootcamp Koding & Analitik Data', en: 'Coding & Data Analytics Lab' }, targetSkill: 'craft', targetAttr: 'intellect', annualCost: 3_200_000 },
  { id: 'culinary_art', name: { id: 'Kelas Masak & Kopi Manual', en: 'Culinary & Specialty Coffee' }, targetSkill: 'cooking', annualCost: 1_500_000 },
  { id: 'negotiation_lab', name: { id: 'Simulasi Negosiasi & Kontrak', en: 'Negotiation & Deal-Making Lab' }, targetSkill: 'negotiation', targetAttr: 'network', annualCost: 2_200_000 },
  { id: 'umkm_finance', name: { id: 'Pembukuan Bisnis & Arus Kas', en: 'Small-Business Bookkeeping' }, targetSkill: 'business', targetAttr: 'discipline', annualCost: 1_900_000 },
  { id: 'design_ui', name: { id: 'Desain Grafis & Produk Digital', en: 'UI/UX & Brand Craft' }, targetSkill: 'craft', annualCost: 2_500_000 },
  { id: 'leadership_exec', name: { id: 'Manajemen Tim & Organisasi', en: 'Team Leadership & Org Ops' }, targetSkill: 'leadership', targetAttr: 'leadership', annualCost: 2_800_000 },
  { id: 'financial_plan', name: { id: 'Perencanaan Keuangan Pribadi', en: 'Personal Wealth Planning' }, targetAttr: 'discipline', annualCost: 1_200_000 },
  { id: 'writing_craft', name: { id: 'Menulis Esai & Riset Kebijakan', en: 'Editorial & Policy Writing' }, targetAttr: 'intellect', annualCost: 1_400_000 },
  { id: 'video_story', name: { id: 'Produksi Video & Storytelling', en: 'Video Storytelling & Editing' }, targetAttr: 'charm', annualCost: 2_000_000 },
  { id: 'networking_club', name: { id: 'Komunitas Alumni & Forum Bisnis', en: 'Alumni & Industry Roundtable' }, targetAttr: 'network', annualCost: 1_600_000 },
  { id: 'cloud_devops', name: { id: 'Arsitektur Cloud & Keamanan Siber', en: 'Cloud & Security Architecture' }, targetSkill: 'craft', targetAttr: 'intellect', annualCost: 3_600_000 },
  { id: 'tax_accounting', name: { id: 'Dasar Perpajakan & Audit', en: 'Taxation & Audit Fundamentals' }, targetSkill: 'business', annualCost: 2_600_000 },
  { id: 'mindfulness', name: { id: 'Manajemen Stres & Fokus', en: 'Focus & Stress Resilience' }, targetAttr: 'discipline', annualCost: 900_000 },
  { id: 'self_study', name: { id: 'Belajar Mandiri di Perpustakaan (Gratis)', en: 'Free Library Self-Study' }, targetAttr: 'intellect', annualCost: 0 },
];

export interface ProCertDef {
  id: 'toefl' | 'brevet_tax' | 'cloud_cert' | 'project_mgmt';
  name: LocalizedText;
  fee: number;
  perk: LocalizedText;
}

export const PRO_CERTIFICATIONS: ProCertDef[] = [
  {
    id: 'toefl',
    name: { id: 'Tes Bahasa Inggris (ala TOEFL)', en: 'English Proficiency (TOEFL-Style)' },
    fee: 850_000,
    perk: { id: '+14 Bahasa Inggris · Membuka kerja MNC & beasiswa luar negeri', en: '+14 English · Unlocks MNC roles & overseas study' },
  },
  {
    id: 'brevet_tax',
    name: { id: 'Brevet Pajak A & B', en: 'Taxation Certification (Brevet A & B)' },
    fee: 3_500_000,
    perk: { id: '+1 Level Bisnis · Potongan risiko audit & peluang karier KAP/Keuangan', en: '+1 Business skill · Boosts finance & KAP tracks' },
  },
  {
    id: 'cloud_cert',
    name: { id: 'Sertifikasi Cloud & Infrastruktur', en: 'Cloud Architecture Certification' },
    fee: 2_000_000,
    perk: { id: '+1 Level Keahlian Kerja · Naik gaji di Startup & BUMN Tech', en: '+1 Craft skill · Raises pay in Tech & BUMN roles' },
  },
  {
    id: 'project_mgmt',
    name: { id: 'Manajemen Proyek Profesional', en: 'Project Management Certification' },
    fee: 2_800_000,
    perk: { id: '+1 Level Memimpin · Mempercepat promosi ke Manajer/Eselon', en: '+1 Leadership skill · Accelerates Manager/Director tracks' },
  },
];

export interface EarlyStageActivityDef {
  id: string;
  minAge: number;
  maxAge: number;
  name: LocalizedText;
  note: LocalizedText;
  healthDelta?: number;
  happinessDelta?: number;
  smartsDelta?: number;
  bondDelta?: number;
  cost?: number;
}

export const TODDLER_ACTIVITIES: EarlyStageActivityDef[] = [
  {
    id: 'tod_blocks',
    minAge: 0,
    maxAge: 5,
    name: { id: 'Susun Balok & Gambar Warna', en: 'Stack Wooden Blocks & Finger Paint' },
    note: { id: 'Gratis · Melatih motorik halus & rasa ingin tahu balita.', en: 'Free · Builds early motor skills and curiosity.' },
    smartsDelta: 5,
    happinessDelta: 5,
  },
  {
    id: 'tod_storytime',
    minAge: 0,
    maxAge: 5,
    name: { id: 'Dongeng Sebelum Tidur Bersama Orang Tua', en: 'Bedtime Storytime with Parents' },
    note: { id: 'Gratis · Menghangatkan ikatan keluarga & kosakata awal.', en: 'Free · Deepens family bond and early vocabulary.' },
    bondDelta: 6,
    smartsDelta: 4,
    happinessDelta: 6,
  },
  {
    id: 'tod_park',
    minAge: 0,
    maxAge: 5,
    name: { id: 'Main Ayunan di Taman Kompleks', en: 'Neighborhood Playground & Swings' },
    note: { id: 'Gratis · Berjemur pagi, tertawa lepas, tidur siang pulas.', en: 'Free · Morning sunshine, laughter, and deep naps.' },
    healthDelta: 6,
    happinessDelta: 7,
  },
];

export const CHILD_ACTIVITIES: EarlyStageActivityDef[] = [
  {
    id: 'kid_bike',
    minAge: 6,
    maxAge: 14,
    name: { id: 'Sepedaan Sore Keliling Gang', en: 'Afternoon Bike Ride Around the Block' },
    note: { id: 'Gratis · Stamina naik, kenalan dengan teman sebaya.', en: 'Free · Boosts stamina and neighborhood friendships.' },
    healthDelta: 6,
    happinessDelta: 7,
  },
  {
    id: 'kid_library',
    minAge: 6,
    maxAge: 14,
    name: { id: 'Pinjam Komik & Ensiklopedia di Perpus', en: 'Borrow Comics & Encyclopedias at the Library' },
    note: { id: 'Gratis · Menambah nilai rapor dan wawasan dini.', en: 'Free · Sharpens school grades and curiosity.' },
    smartsDelta: 6,
    happinessDelta: 4,
  },
  {
    id: 'kid_ball',
    minAge: 6,
    maxAge: 14,
    name: { id: 'Main Bola / Bulutangkis Lapangan RT', en: 'Neighborhood Football / Badminton' },
    note: { id: 'Gratis · Melatih sportivitas & kekompakan sejak kecil.', en: 'Free · Builds teamwork and physical health.' },
    healthDelta: 7,
    bondDelta: 4,
    happinessDelta: 6,
  },
  {
    id: 'kid_drawing',
    minAge: 6,
    maxAge: 14,
    name: { id: 'Beli Buku Gambar & Krayon (Rp 65rb)', en: 'Buy Sketchbook & Crayons (Rp 65k)' },
    note: { id: 'Pakai uang celengan sendiri untuk menyalurkan kreativitas.', en: 'Spend piggy-bank savings on your creative hobby.' },
    cost: 65_000,
    smartsDelta: 4,
    happinessDelta: 8,
  },
];

export interface SportDef {
  id: SportId;
  minAge: number;
  name: LocalizedText;
  annualCost: number;
  healthGain: number;
  stressRelief: number;
  charmGain: number;
  note: LocalizedText;
}

export const SPORTS_CATALOG: SportDef[] = [
  {
    id: 'running',
    minAge: 10,
    name: { id: 'Lari Kalcer (GBK / CFD)', en: 'Morning Community Run' },
    annualCost: 0,
    healthGain: 7,
    stressRelief: 6,
    charmGain: 2,
    note: { id: 'Gratis, ramai komunitas, level naik tiap konsisten lari.', en: 'Free, vibrant running clubs, levels up with consistency.' },
  },
  {
    id: 'yoga',
    minAge: 15,
    name: { id: 'Yoga & Mobilitas', en: 'Yoga & Mobility Studio' },
    annualCost: 400_000,
    healthGain: 6,
    stressRelief: 10,
    charmGain: 2,
    note: { id: 'Efektif menurunkan stres kerja dan pegal punggung.', en: 'Highly effective for stress relief and posture.' },
  },
  {
    id: 'gym',
    minAge: 16,
    name: { id: 'Gym & Angkat Beban', en: 'Strength & Weight Training' },
    annualCost: 1_500_000,
    healthGain: 10,
    stressRelief: 6,
    charmGain: 5,
    note: { id: 'Meningkatkan kekuatan fisik dan kepercayaan diri.', en: 'Boosts stamina, strength, and visual presence.' },
  },
  {
    id: 'pilates',
    minAge: 18,
    name: { id: 'Pilates Reformer', en: 'Reformer Pilates' },
    annualCost: 2_200_000,
    healthGain: 9,
    stressRelief: 9,
    charmGain: 6,
    note: { id: 'Kelas premium populer dengan jejaring profesional luas.', en: 'Popular studio workout with strong networking perks.' },
  },
];

export interface LifestyleActionDef {
  id: string;
  category: 'hobby' | 'entertainment' | 'social_media' | 'vacation' | 'retirement';
  minAge: number;
  name: LocalizedText;
  cost: number;
  happinessDelta: number;
  stressDelta: number;
  healthDelta?: number;
  charmDelta?: number;
  followerGain?: number;
  cashReward?: number;
  skillBoost?: SkillKey;
  note: LocalizedText;
}

export const LIFESTYLE_ACTIONS: LifestyleActionDef[] = [
  // Hobbies
  { id: 'hobby_gaming', category: 'hobby', minAge: 10, name: { id: 'Main Gim & Mabar Akhir Pekan', en: 'Weekend Co-Op Gaming' }, cost: 180_000, happinessDelta: 8, stressDelta: -7, note: { id: 'Lepas penat bareng teman lama.', en: 'Unwind with old friends online.' } },
  { id: 'hobby_cooking', category: 'hobby', minAge: 14, name: { id: 'Eksperimen Resep Dapur', en: 'Home Kitchen Experiments' }, cost: 250_000, happinessDelta: 7, stressDelta: -6, healthDelta: 3, skillBoost: 'cooking', note: { id: 'Hemat jajan dan latih skill memasak.', en: 'Saves food budget while leveling cooking.' } },
  { id: 'hobby_reading', category: 'hobby', minAge: 8, name: { id: 'Klub Baca & Toko Buku Indie', en: 'Indie Book Club' }, cost: 150_000, happinessDelta: 6, stressDelta: -5, note: { id: 'Perluas wawasan dan ketenangan pikiran.', en: 'Deepens clarity and sparks quiet reflection.' } },
  // Entertainment
  { id: 'ent_concert', category: 'entertainment', minAge: 16, name: { id: 'Nonton Konser & Festival Musik', en: 'Live Music Festival' }, cost: 1_800_000, happinessDelta: 12, stressDelta: -10, charmDelta: 2, note: { id: 'Suara serak besok pagi, kenangan tahan bertahun-tahun.', en: 'Hoarse voice tomorrow, memories for years.' } },
  { id: 'ent_cinema', category: 'entertainment', minAge: 12, name: { id: 'Bioskop & Makan Malam Santai', en: 'Cinema & Late Dinner' }, cost: 350_000, happinessDelta: 7, stressDelta: -6, note: { id: 'Pelarian singkat dua jam dari layar belajar/kerja.', en: 'A crisp two-hour escape from screens.' } },
  // Social Media (KilasGram)
  { id: 'medsos_post', category: 'social_media', minAge: 15, name: { id: 'Posting Cerita Keseharian di KilasGram', en: 'Post Daily Story on KilasGram' }, cost: 0, happinessDelta: 3, stressDelta: 2, charmDelta: 2, followerGain: 450, note: { id: 'Bangun audiens organik; HP flagship memberi +30% jangkauan.', en: 'Grow organically; flagship phone gives +30% reach.' } },
  { id: 'medsos_thread', category: 'social_media', minAge: 16, name: { id: 'Buat Konten Edukasi & Karier', en: 'Publish Career / Finance Carousel' }, cost: 0, happinessDelta: 4, stressDelta: 4, charmDelta: 3, followerGain: 1_200, note: { id: 'Sering viral di kalangan pekerja muda & mahasiswa.', en: 'Often goes viral among students & young pros.' } },
  // Vacations
  { id: 'vac_domestic', category: 'vacation', minAge: 18, name: { id: 'Liburan Nusantara (Bali / Labuan Bajo)', en: 'Domestic Escape (Bali / Komodo)' }, cost: 6_500_000, happinessDelta: 15, stressDelta: -16, healthDelta: 4, note: { id: 'Isi ulang baterai tanpa harus urus visa.', en: 'Full recharge without visa paperwork.' } },
  { id: 'vac_abroad', category: 'vacation', minAge: 18, name: { id: 'Liburan Luar Negeri (Jepang / Eropa)', en: 'Overseas Trip (Japan / Europe)' }, cost: 28_000_000, happinessDelta: 22, stressDelta: -20, charmDelta: 5, note: { id: 'Perspektif baru dan foto album tak terlupakan.', en: 'Fresh perspective and unforgettable photo spreads.' } },
  // Retirement Exclusive (Age 58+)
  { id: 'ret_grandkids', category: 'retirement', minAge: 58, name: { id: 'Momong Cucu & Kumpul Keluarga', en: 'Host Family & Grandkids Brunch' }, cost: 0, happinessDelta: 14, stressDelta: -12, healthDelta: 3, note: { id: 'Gratis · Menghangatkan seluruh buku kontak keluarga.', en: 'Free · Warms every family bond in your contact book.' } },
  { id: 'ret_pilgrimage', category: 'retirement', minAge: 58, name: { id: 'Ziarah & Jalan-Jalan Pensiun', en: 'Senior Heritage & Pilgrimage Trip' }, cost: 4_000_000, happinessDelta: 16, stressDelta: -14, healthDelta: 5, note: { id: 'Perjalanan tenang menikmati hari tua.', en: 'Peaceful travel savoring hard-earned years.' } },
  { id: 'ret_advisor', category: 'retirement', minAge: 58, name: { id: 'Kelola Kos / Konsultan Pensiun', en: 'Advise Juniors / Manage Rentals' }, cost: 0, happinessDelta: 8, stressDelta: 3, cashReward: 18_000_000, note: { id: '+Honor Rp 18 jt · Pikiran tetap tajam di masa purnabakti.', en: '+Rp 18M honorarium · Keeps your mind razor-sharp.' } },
];

export interface InsuranceDef {
  id: InsuranceTier;
  name: LocalizedText;
  monthlyCost: number;
  billDiscountPct: number;
  clinicCost: number;
  description: LocalizedText;
}

export const INSURANCE_TIERS: InsuranceDef[] = [
  {
    id: 'none',
    name: { id: 'Bayar Sendiri (Tanpa Asuransi)', en: 'Out-of-Pocket (Uninsured)' },
    monthlyCost: 0,
    billDiscountPct: 0,
    clinicCost: 650_000,
    description: { id: 'Tanpa iuran bulanan, tapi tagihan rumah sakit mendadak ditanggung 100%.', en: 'Zero monthly premium, but full exposure to sudden hospital bills.' },
  },
  {
    id: 'bpjs',
    name: { id: 'BPJS Kesehatan Mandiri', en: 'National Health Plan (BPJS)' },
    monthlyCost: 100_000,
    billDiscountPct: 75,
    clinicCost: 50_000,
    description: { id: 'Rp 100.000/bln · Menanggung 75% biaya darurat rumah sakit & klinik terjangkau.', en: 'Rp 100k/mo · Covers 75% of emergency hospital bills & affordable clinic visits.' },
  },
  {
    id: 'private',
    name: { id: 'Asuransi Swasta Cashless', en: 'Private Cashless Insurance' },
    monthlyCost: 420_000,
    billDiscountPct: 95,
    clinicCost: 0,
    description: { id: 'Rp 420.000/bln · Rawat inap cepat, kamar nyaman, potongan tagihan 95%.', en: 'Rp 420k/mo · Priority rooms, free checkups, 95% emergency coverage.' },
  },
];

export interface PetCatalogDef {
  kind: PetKind;
  name: LocalizedText;
  adoptFee: number;
  monthlyCost: number;
  happinessGain: number;
  stressRelief: number;
}

export const PETS_CATALOG: PetCatalogDef[] = [
  { kind: 'stray_cat', name: { id: 'Kucing Kampung (Adopsi Gang)', en: 'Neighborhood Rescue Cat' }, adoptFee: 120_000, monthlyCost: 120_000, happinessGain: 7, stressRelief: 6 },
  { kind: 'breed_cat', name: { id: 'Kucing Ras Bulu Halus', en: 'Pedigree House Cat' }, adoptFee: 600_000, monthlyCost: 250_000, happinessGain: 9, stressRelief: 7 },
  { kind: 'dog', name: { id: 'Anjing Sahabat Setia', en: 'Loyal Companion Dog' }, adoptFee: 400_000, monthlyCost: 250_000, happinessGain: 11, stressRelief: 8 },
];
