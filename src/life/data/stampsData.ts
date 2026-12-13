import { LocalizedText } from '@/types/story';
import { computeNetWorth } from '../format';
import { LifeState } from '../types';

export type StampCategory = 'school' | 'career' | 'family_wealth' | 'rare_finale';

export interface StampDef {
  id: string;
  category: StampCategory;
  name: LocalizedText;
  description: LocalizedText;
  colorHex: string;
  check: (s: LifeState) => boolean;
}

export const STAMPS_CATALOG: StampDef[] = [
  // SCHOOL & CAMPUS (8)
  {
    id: 'tiket_rapor',
    category: 'school',
    name: { id: 'Tiket Rapor', en: 'Honor Roll Ticket' },
    description: { id: 'Raih nilai TKA minimal 80 atau nilai rapor rata-rata 85+.', en: 'Score 80+ on TKA or hold an 85+ school report average.' },
    colorHex: '#3B82F6',
    check: (s) => (s.education.tkaScore ?? 0) >= 80 || (s.education.grades.math + s.education.grades.language + s.education.grades.science + s.education.grades.social) / 4 >= 85,
  },
  {
    id: 'lulus_sma',
    category: 'school',
    name: { id: 'Seragam Putih Abu', en: 'High School Grad' },
    description: { id: 'Selesaikan jenjang SMA dan terima KTP pertamamu.', en: 'Graduate high school and receive your national ID card.' },
    colorHex: '#2563EB',
    check: (s) => s.age >= 18 && ['sma', 's1', 's2'].includes(s.education.tier),
  },
  {
    id: 'cumlaude_sidang',
    category: 'school',
    name: { id: 'Sidang Nilai A', en: 'Grade-A Thesis' },
    description: { id: 'Lulus sidang skripsi S1 dengan predikat A.', en: 'Pass university thesis defense with an A.' },
    colorHex: '#10B981',
    check: (s) => s.education.thesisGrade === 'A',
  },
  {
    id: 'awardee_lpdp',
    category: 'school',
    name: { id: 'Awardee Beasiswa', en: 'Scholarship Fellow' },
    description: { id: 'Lolos wawancara beasiswa S2 / LPDP.', en: 'Pass the LPDP / graduate scholarship interview.' },
    colorHex: '#F59E0B',
    check: (s) => s.education.lpdpAwardee,
  },
  {
    id: 'gelar_s2',
    category: 'school',
    name: { id: 'Pascasarjana S2', en: 'Master Degree' },
    description: { id: 'Tuntaskan kuliah malam atau beasiswa hingga menyandang gelar S2.', en: 'Complete graduate school and earn a Master’s degree.' },
    colorHex: '#8B5CF6',
    check: (s) => s.education.tier === 's2',
  },
  {
    id: 'sim_lengkap',
    category: 'school',
    name: { id: 'SIM Lengkap C & A', en: 'Full Driver Licenses' },
    description: { id: 'Lulus ujian SIM C dan SIM A secara resmi.', en: 'Earn both SIM C motorcycle and SIM A car licenses.' },
    colorHex: '#0EA5E9',
    check: (s) => s.licenses.simC && s.licenses.simA,
  },
  {
    id: 'melek_finansial',
    category: 'school',
    name: { id: 'Melek Finansial', en: 'Financially Literate' },
    description: { id: 'Lulus kuis literasi keuangan dan bebas tipu-tipu.', en: 'Pass the financial literacy & scam awareness quiz.' },
    colorHex: '#059669',
    check: (s) => s.certificates.includes('financial_literacy'),
  },
  {
    id: 'kolektor_sertifikat',
    category: 'school',
    name: { id: 'Pembelajar Seumur Hidup', en: 'Lifelong Learner' },
    description: { id: 'Kumpulkan minimal 3 sertifikasi profesional resmi.', en: 'Earn at least 3 professional certifications.' },
    colorHex: '#6366F1',
    check: (s) => s.certificates.length >= 3,
  },

  // CAREER & WANDER (8)
  {
    id: 'senin_khaki',
    category: 'career',
    name: { id: 'Senin Khaki (Lolos CPNS)', en: 'Civil Service Badge' },
    description: { id: 'Diterima bekerja sebagai Aparatur Sipil Negara (PNS).', en: 'Join Indonesia’s civil service (PNS).' },
    colorHex: '#D97706',
    check: (s) => Boolean(s.job?.isPns || s.flags.ever_pns),
  },
  {
    id: 'bos_sendiri',
    category: 'career',
    name: { id: 'Bos Sendiri', en: 'Self-Made Owner' },
    description: { id: 'Dirikan minimal satu jalur usaha mandiri.', en: 'Launch at least one independent business.' },
    colorHex: '#F97316',
    check: (s) => s.businesses.length > 0,
  },
  {
    id: 'anak_startup',
    category: 'career',
    name: { id: 'Anak Startup', en: 'Startup Builder' },
    description: { id: 'Berkarier di startup rintisan/unicorn atau mendirikan startup.', en: 'Work at a startup/unicorn or found your own startup.' },
    colorHex: '#8B5CF6',
    check: (s) => s.job?.trackId === 'startup_early' || s.job?.trackId === 'startup_big' || s.businesses.some((b) => b.businessId === 'startup_founder'),
  },
  {
    id: 'puncak_karier',
    category: 'career',
    name: { id: 'Puncak Tangga', en: 'Top of the Ladder' },
    description: { id: 'Mencapai jenjang Level 5 di karier profesionalmu.', en: 'Reach Rank Level 5 in your career track.' },
    colorHex: '#E11D48',
    check: (s) => (s.job?.level ?? 0) >= 5,
  },
  {
    id: 'kursi_menteri',
    category: 'career',
    name: { id: 'Kursi Kabinet', en: 'Cabinet Minister' },
    description: { id: 'Dipercaya mengemban amanah sebagai Menteri Kabinet.', en: 'Appointed to serve as a national Cabinet Minister.' },
    colorHex: '#DC2626',
    check: (s) => Boolean(s.job?.isMinister || s.flags.ever_minister),
  },
  {
    id: 'jauh_dari_rumah',
    category: 'career',
    name: { id: 'Anak Rantau', en: 'City Mover' },
    description: { id: 'Berani merantau dan pindah kota dari tempat lahir.', en: 'Relocate to a new city outside your birthplace.' },
    colorHex: '#06B6D4',
    check: (s) => Boolean(s.flags.moved_city),
  },
  {
    id: 'tiket_sekali_jalan',
    category: 'career',
    name: { id: 'Paspor Rantau', en: 'Global Nomad' },
    description: { id: 'Pindah bekerja atau tinggal di luar negeri.', en: 'Move abroad to live or work internationally.' },
    colorHex: '#2563EB',
    check: (s) => Boolean(s.countryId || s.flags.lived_abroad),
  },
  {
    id: 'era_batik',
    category: 'career',
    name: { id: 'Era Batik (Purnabakti)', en: 'Golden Retirement' },
    description: { id: 'Memasuki masa pensiun dengan tenang di usia 58+.', en: 'Enter retirement gracefully at age 58+.' },
    colorHex: '#B45309',
    check: (s) => s.retired || s.age >= 58,
  },

  // FAMILY & WEALTH (8)
  {
    id: 'buku_nikah',
    category: 'family_wealth',
    name: { id: 'Sah! Buku Nikah', en: 'Officially Married' },
    description: { id: 'Melangsungkan pernikahan dengan pasangan hidupmu.', en: 'Tie the knot with your life partner.' },
    colorHex: '#EC4899',
    check: (s) => s.people.some((p) => p.role === 'partner' && p.relationshipStage === 'married'),
  },
  {
    id: 'meja_penuh',
    category: 'family_wealth',
    name: { id: 'Meja Makan Penuh', en: 'Full Dinner Table' },
    description: { id: 'Memiliki anak dan membesarkan generasi penerus.', en: 'Welcome children and raise the next generation.' },
    colorHex: '#F43F5E',
    check: (s) => s.people.some((p) => p.role === 'child'),
  },
  {
    id: 'eyang',
    category: 'family_wealth',
    name: { id: 'Eyang Bahagia', en: 'Beloved Grandparent' },
    description: { id: 'Mencapai usia 60+ dengan anak dewasa di sisimu.', en: 'Reach age 60+ with adult children at your side.' },
    colorHex: '#D946EF',
    check: (s) => s.age >= 60 && s.people.some((p) => p.role === 'child' && p.age >= 24),
  },
  {
    id: 'atap_lunas',
    category: 'family_wealth',
    name: { id: 'Atap Sendiri', en: 'Homeowner' },
    description: { id: 'Memiliki minimal satu properti rumah atau apartemen.', en: 'Own at least one house or apartment.' },
    colorHex: '#10B981',
    check: (s) => s.properties.length > 0,
  },
  {
    id: 'sembilan_nol',
    category: 'family_wealth',
    name: { id: 'Sembilan Nol (1 Miliar)', en: 'Rupiah Billionaire' },
    description: { id: 'Tembus kekayaan bersih Rp 1 Miliar.', en: 'Cross Rp 1 Billion in net worth.' },
    colorHex: '#F59E0B',
    check: (s) => computeNetWorth(s).total >= 1_000_000_000,
  },
  {
    id: 'sepuluh_miliar',
    category: 'family_wealth',
    name: { id: 'Sultan Sepuluh Miliar', en: '10B Wealth Milestone' },
    description: { id: 'Tembus kekayaan bersih Rp 10 Miliar.', en: 'Cross Rp 10 Billion in net worth.' },
    colorHex: '#CA8A04',
    check: (s) => computeNetWorth(s).total >= 10_000_000_000,
  },
  {
    id: 'sahabat_berbulu',
    category: 'family_wealth',
    name: { id: 'Sahabat Berbulu', en: 'Pet Parent' },
    description: { id: 'Adopsi dan rawat hewan peliharaan di rumahmu.', en: 'Adopt and care for a companion pet.' },
    colorHex: '#14B8A6',
    check: (s) => s.pets.length > 0,
  },
  {
    id: 'penerus',
    category: 'family_wealth',
    name: { id: 'Penerus (Generasi 2)', en: 'Torchbearer (Gen 2)' },
    description: { id: 'Lanjutkan kisah keluarga sebagai ahli waris Generasi 2.', en: 'Continue the family story as a Generation 2 heir.' },
    colorHex: '#7C3AED',
    check: (s) => s.generation >= 2,
  },

  // RARE & FINALE (8)
  {
    id: 'tanpa_pinjol',
    category: 'rare_finale',
    name: { id: 'Bersih Tanpa Pinjol', en: 'Zero Predatory Loans' },
    description: { id: 'Capai usia 50+ tanpa pernah menyentuh pinjaman online berbunga tinggi.', en: 'Reach age 50+ without ever touching predatory instant loans.' },
    colorHex: '#059669',
    check: (s) => s.age >= 50 && !s.usedPinjolEver,
  },
  {
    id: 'sehat_tujuh_puluh',
    category: 'rare_finale',
    name: { id: 'Bugar di Usia 70', en: 'Thriving at 70' },
    description: { id: 'Masih bugar dengan skor Sehat 65+ di usia 70 tahun.', en: 'Reach age 70 with 65+ Health.' },
    colorHex: '#22C55E',
    check: (s) => s.age >= 70 && s.primary.health >= 65,
  },
  {
    id: 'penutup_damai',
    category: 'rare_finale',
    name: { id: 'Penutup Damai', en: 'Peaceful Finale' },
    description: { id: 'Menutup perjalanan hidup dengan bahagia di usia 70+.', en: 'Complete life peacefully at age 70+ with warm bonds.' },
    colorHex: '#3B82F6',
    check: (s) => s.isDead && s.age >= 70 && s.primary.happiness >= 55,
  },
  {
    id: 'tiga_generasi',
    category: 'rare_finale',
    name: { id: 'Tiga Generasi', en: 'Three Generations' },
    description: { id: 'Bawa garis keturunan keluarga hingga Generasi 3.', en: 'Carry your family dynasty to Generation 3.' },
    colorHex: '#9333EA',
    check: (s) => s.generation >= 3,
  },
  {
    id: 'jagoan_minigame',
    category: 'rare_finale',
    name: { id: 'Tangan Dingin', en: 'Clutch Performer' },
    description: { id: 'Menangkan minimal 5 mini-game atau ujian dalam satu hidup.', en: 'Win at least 5 mini-games or exams in a single life.' },
    colorHex: '#EA580C',
    check: (s) => s.statsTracker.miniGamesWon >= 5,
  },
  {
    id: 'bintang_kilasgram',
    category: 'rare_finale',
    name: { id: 'Suara Didengar', en: 'Verified Voice' },
    description: { id: 'Kumpulkan 10.000+ pengikut di KilasGram.', en: 'Reach 10,000+ followers on KilasGram.' },
    colorHex: '#E11D48',
    check: (s) => s.followers >= 10_000,
  },
  {
    id: 'mode_sulit_sukses',
    category: 'rare_finale',
    name: { id: 'Tembus Batas', en: 'Against the Odds' },
    description: { id: 'Lahir di Kabupaten Kecil (Mode Sulit) dan tembus aset Rp 500 jt+.', en: 'Born in Hard-Mode rural district and surpass Rp 500M net worth.' },
    colorHex: '#DC2626',
    check: (s) => s.cityId === 'kabupaten' && computeNetWorth(s).total >= 500_000_000,
  },
  {
    id: 'investor_disiplin',
    category: 'rare_finale',
    name: { id: 'Disiplin Investasi', en: 'Compounder' },
    description: { id: 'Miliki portofolio investasi aktif minimal Rp 250 juta dengan auto-invest.', en: 'Build a Rp 250M+ portfolio using disciplined auto-investing.' },
    colorHex: '#0D9488',
    check: (s) => s.autoInvest.enabled && computeNetWorth(s).investments >= 250_000_000,
  },
];

export function evaluateNewStamps(state: LifeState): StampDef[] {
  const newlyUnlocked: StampDef[] = [];
  for (const stamp of STAMPS_CATALOG) {
    if (!state.stamps.includes(stamp.id) && stamp.check(state)) {
      newlyUnlocked.push(stamp);
    }
  }
  return newlyUnlocked;
}
