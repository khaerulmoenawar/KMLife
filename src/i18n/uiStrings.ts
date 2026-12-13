import { Language, StatKey } from '@/types/story';

export const STAT_META: Record<
  StatKey,
  {
    label: Record<Language, string>;
    desc: Record<Language, string>;
    color: string;
    softBg: string;
    border: string;
    textHex: string;
  }
> = {
  vitality: {
    label: { id: 'Ketahanan', en: 'Vitality' },
    desc: {
      id: 'Napasku, kualitas tidur, dan ketangguhan fisik menghadapi hari panjang.',
      en: 'Physical endurance, rest, and resistance to quiet burnout.',
    },
    color: '#10B981',
    softBg: '#ECFDF5',
    border: '#A7F3D0',
    textHex: '#047857',
  },
  clarity: {
    label: { id: 'Kejernihan', en: 'Clarity' },
    desc: {
      id: 'Ketajaman membaca situasi, batas pribadi, dan kejujuran terhadap diri sendiri.',
      en: 'Clear judgment, personal boundaries, and intellectual honesty.',
    },
    color: '#3B82F6',
    softBg: '#EFF6FF',
    border: '#BFDBFE',
    textHex: '#1D4ED8',
  },
  bond: {
    label: { id: 'Kedekatan', en: 'Bonds' },
    desc: {
      id: 'Kepercayaan keluarga, teman lama, dan siapa yang tetap mengangkat teleponmu.',
      en: 'Trust held by family, old friends, and who answers past midnight.',
    },
    color: '#FF6B6B',
    softBg: '#FFF1F2',
    border: '#FECDD3',
    textHex: '#E11D48',
  },
  fortune: {
    label: { id: 'Kemandirian', en: 'Fortune' },
    desc: {
      id: 'Tabungan, daya tawar karier, dan ruang napas finansial untuk berkata tidak.',
      en: 'Savings, career leverage, and the material margin to say no.',
    },
    color: '#F59E0B',
    softBg: '#FFFBEB',
    border: '#FDE68A',
    textHex: '#B45309',
  },
};

export const UI = {
  brandName: 'ItsLife',
  brandTagline: {
    id: 'ARSIP PILIHAN HIDUP',
    en: 'INTERACTIVE LIFE STORIES',
  },
  stats: {
    vitality: { id: 'Ketahanan', en: 'Vitality' },
    clarity: { id: 'Kejernihan', en: 'Clarity' },
    bond: { id: 'Kedekatan', en: 'Bonds' },
    fortune: { id: 'Kemandirian', en: 'Fortune' },
  },
  heroTitle: {
    id: 'Hidup cuma sekali.',
    en: 'You only live once.',
  },
  heroSubtitle: {
    id: 'Kecuali di sini.',
    en: 'Except right here.',
  },
  heroLead: {
    id: 'Rancang karaktermu, bangun ikatan dengan 8 tokoh, selesaikan misi sampingan, dan jelajahi persimpangan kecil yang diam-diam mengubah arah sepuluh tahun ke depan.',
    en: 'Craft your character, build bonds across 8 illustrated characters, tackle multi-step side missions, and explore crossroads that quietly redraw the next decade.',
  },
  startMain: { id: 'Buat Karakter & Mulai', en: 'Create Character & Play' },
  resumeRun: { id: 'Lanjutkan Cerita', en: 'Resume Run' },
  dailyTitle: { id: 'Dilema Harian', en: 'Daily Dilemma' },
  dailyDone: { id: 'Selesai Hari Ini', en: 'Completed Today' },
  whatIfHeading: { id: 'Skenario "Bagaimana Jika"', en: 'Curated "What If" Stories' },
  studioCta: { id: 'Buat Skenario', en: 'Scenario Studio' },
  archiveCta: { id: 'Arsip', en: 'Archive' },
  soundOn: { id: 'Suara Aktif', en: 'Sound On' },
  soundOff: { id: 'Senyap', en: 'Muted' },
  tapToReveal: {
    id: 'Ketuk teks untuk menampilkan seluruh paragraf',
    en: 'Tap text to reveal full passage',
  },
  continueBtn: { id: 'Lanjutkan Perjalanan', en: 'Continue' },
  seeEndingBtn: { id: 'Buka Arsip Akhir', en: 'Reveal Your Ending' },
  communityLabel: { id: 'Pilihan Komunitas', en: 'Community Split' },
  playersChose: { id: 'pemain memilih jalan yang sama', en: 'of players chose this path' },
  votesWord: { id: 'suara', en: 'votes' },
  timedWarning: { id: 'Keputusan Berwaktu', en: 'Timed Decision' },
  secondsLeft: { id: 'dtk', en: 's' },
  riskLabel: { id: 'Cek Peluang', en: 'Probability Check' },
  bolsteredBy: { id: 'ditopang', en: 'bolstered by' },
  keepsakeBonus: { id: '+Bonus Kenangan', en: '+Keepsake Edge' },
  traitBonus: { id: '+Bonus Sifat', en: '+Trait Edge' },
  rollingFate: { id: 'Menimbang kemungkinan...', en: 'Weighing the odds...' },
  ghostEchoTitle: { id: 'Catatan Pejalan Lain di Persimpangan Ini', en: 'Notes Left at This Crossroads' },
  leaveEchoPlaceholder: {
    id: 'Tinggalkan 1 baris catatan untuk pemain berikutnya...',
    en: 'Leave a 1-line note for the next traveler...',
  },
  sendEcho: { id: 'Tulis Catatan', en: 'Leave Note' },
  echoSent: { id: 'Catatanmu tersimpan di persimpangan ini.', en: 'Your note lingers at this crossroads.' },
  drawerStats: { id: 'Status', en: 'Metrics' },
  drawerQuests: { id: 'Misi', en: 'Quests' },
  drawerPeople: { id: 'Tokoh', en: 'People' },
  drawerKeepsakes: { id: 'Kenangan', en: 'Keepsakes' },
  drawerLog: { id: 'Catatan', en: 'Log' },
  drawerArchive: { id: 'Arsip', en: 'Archive' },
  saveCard: { id: 'Simpan Kartu Akhir (9:16)', en: 'Save Ending Card (9:16)' },
  fateTree: { id: 'Pohon Takdir', en: 'Tree of Fate' },
  challengeFriend: { id: 'Tantang Teman', en: 'Challenge a Friend' },
  copiedLink: { id: 'Tautan Tersalin', en: 'Link Copied' },
  playAgain: { id: 'Putar Balik · Main Lagi', en: 'Rewind · Play Again' },
  backHome: { id: 'Beranda', en: 'Home' },
  unlockedBy: { id: 'Terbuka oleh', en: 'Unlocked by' },
  ofPlayers: { id: 'pemain', en: 'of players' },
  pathsUntaken: { id: 'Jalan yang Tak Terpilih', en: 'Paths Untaken' },
  chronicleTitle: { id: 'Kronik Pilihan Kunci', en: 'Chronicle of Pivotal Turns' },
  trajectoryTitle: { id: 'Grafik Perjalanan Hidup', en: 'Life Metric Trajectory' },
  fateComparison: { id: 'Perbandingan Takdir', en: 'Fate Comparison' },
} as const;
