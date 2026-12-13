import {
  AccessoryId,
  AmbitionId,
  AvatarConfig,
  BadgeTone,
  HairStyleId,
  LocalizedText,
  OriginId,
  OutfitId,
  PlayerProfile,
  PronounSet,
  StartingStageId,
  StatDeltas,
  TraitId,
} from '@/types/story';

export interface OriginOption {
  id: OriginId;
  name: LocalizedText;
  tagline: LocalizedText;
  statBonuses: StatDeltas;
  perkSummary: LocalizedText;
  tone: BadgeTone;
}

export interface TraitOption {
  id: TraitId;
  name: LocalizedText;
  description: LocalizedText;
  statBonuses: StatDeltas;
  tone: BadgeTone;
}

export interface AmbitionOption {
  id: AmbitionId;
  name: LocalizedText;
  description: LocalizedText;
  tone: BadgeTone;
}

export interface StartingStageOption {
  id: StartingStageId;
  ageLabel: LocalizedText;
  title: LocalizedText;
  description: LocalizedText;
  statAdjust: StatDeltas;
}

export const STARTING_STAGES: StartingStageOption[] = [
  {
    id: '17_sma',
    ageLabel: { id: 'Umur 17', en: 'Age 17' },
    title: { id: 'Akhir SMA · Beranda Awal', en: 'Final Year · The Porch' },
    description: {
      id: 'Mulai dari nol saat dua amplop pertama baru saja tiba di meja makan.',
      en: 'Start fresh the afternoon your first two envelopes arrive on the table.',
    },
    statAdjust: { vitality: 4, clarity: 0, bond: 2, fortune: -2 },
  },
  {
    id: '20_rantau',
    ageLabel: { id: 'Umur 20', en: 'Age 20' },
    title: { id: 'Tengah Kuliah · Jiwa Perantau', en: 'Mid-Uni · Restless Start' },
    description: {
      id: 'Bawa perspektif yang lebih matang sejak langkah pertama dengan ekstra kejernihan.',
      en: 'Enter with slightly sharper instincts and early city grit.',
    },
    statAdjust: { vitality: 0, clarity: 5, bond: 0, fortune: 2 },
  },
  {
    id: '23_firstjob',
    ageLabel: { id: 'Umur 23', en: 'Age 23' },
    title: { id: 'Lulusan Baru · Ambisi Tinggi', en: 'First Job · Fast Tempo' },
    description: {
      id: 'Mulai dengan naluri finansial lebih siap, walau ritme tidur sudah sedikit menipis.',
      en: 'Begin with steadier financial leverage, trading a touch of rest.',
    },
    statAdjust: { vitality: -3, clarity: 3, bond: 0, fortune: 7 },
  },
];

export const PRONOUN_OPTIONS: Array<{ id: PronounSet; label: LocalizedText }> = [
  { id: 'id_neutral', label: { id: 'Aku / Kamu (Netral)', en: 'Neutral (You)' } },
  { id: 'she_her', label: { id: 'Dia (Perempuan · She/Her)', en: 'She / Her' } },
  { id: 'he_him', label: { id: 'Dia (Laki-laki · He/Him)', en: 'He / Him' } },
  { id: 'they_them', label: { id: 'Mereka (They/Them)', en: 'They / Them' } },
];

export const ORIGIN_OPTIONS: OriginOption[] = [
  {
    id: 'scholarship',
    name: { id: 'Mahasiswa Beasiswa', en: 'Scholarship Student' },
    tagline: {
      id: 'Terbiasa menulis esai tajam, membaca peluang tipis, dan hidup dari rencana matang.',
      en: 'Trained on sharp essays, thin odds, and disciplined long-term plans.',
    },
    statBonuses: { clarity: 8, fortune: -2 },
    perkSummary: {
      id: 'Membuka opsi [Beasiswa] di wawancara & negosiasi akademik',
      en: 'Unlocks [Scholarship] dialogue in interviews & panels',
    },
    tone: 'cobalt',
  },
  {
    id: 'smalltown',
    name: { id: 'Pemimpi Kota Kecil', en: 'Small-Town Dreamer' },
    tagline: {
      id: 'Tahu cara menyapa tetangga sekaligus membawa rasa lapar yang tenang untuk dunia luar.',
      en: 'Knows every alley greeting while carrying quiet hunger for wider horizons.',
    },
    statBonuses: { bond: 8, vitality: 4, fortune: -4 },
    perkSummary: {
      id: 'Membuka opsi [Kota Kecil] saat membangun koneksi tulus',
      en: 'Unlocks [Small-Town] responses that earn deep NPC trust',
    },
    tone: 'mint',
  },
  {
    id: 'eldest',
    name: { id: 'Anak Sulung Perfeksionis', en: 'Overachieving Eldest Child' },
    tagline: {
      id: 'Sejak kecil terbiasa jadi patokan keluarga—kuat menanggung beban, sulit bilang lelah.',
      en: 'Raised as the family benchmark—reliable under weight, slow to ask for help.',
    },
    statBonuses: { clarity: 6, bond: 5, vitality: -5 },
    perkSummary: {
      id: 'Membuka opsi [Anak Sulung] di krisis keluarga & tanggung jawab',
      en: 'Unlocks [Eldest Child] options during family crossroads',
    },
    tone: 'coral',
  },
  {
    id: 'hustler',
    name: { id: 'Pejuang Jalanan', en: 'Street-Smart Hustler' },
    tagline: {
      id: 'Cepat menghitung nilai nyata, berani menawar di meja negosiasi, dan tahan banting.',
      en: 'Reads leverage fast, bargains without blinking, and lands on both feet.',
    },
    statBonuses: { fortune: 9, vitality: 2, clarity: 2, bond: -3 },
    perkSummary: {
      id: 'Membuka opsi [Hustler] di penawaran klien & peluang finansial',
      en: 'Unlocks [Hustler] plays in client deals & financial gambles',
    },
    tone: 'marigold',
  },
  {
    id: 'creative',
    name: { id: 'Kreator Pendiam', en: 'Quiet Creative' },
    tagline: {
      id: 'Menyimpan buku sketsa di tas dan melihat hal-hal kecil yang dilewatkan orang terburu-buru.',
      en: 'Carries a notebook everywhere and notices details hurried people miss.',
    },
    statBonuses: { clarity: 5, vitality: 5, bond: 3, fortune: -4 },
    perkSummary: {
      id: 'Membuka opsi [Kreator] bersama Nadia, Raka, dan Pak Harun',
      en: 'Unlocks [Creative] paths with Nadia, Raka, and Pak Harun',
    },
    tone: 'lilac',
  },
  {
    id: 'heir',
    name: { id: 'Pewaris Zona Nyaman', en: 'Comfort-Zone Heir' },
    tagline: {
      id: 'Tumbuh tanpa pernah cemas soal uang saku, tapi diam-diam ingin membuktikan diri sendiri.',
      en: 'Grew up cushioned from thin months, quietly itching to earn your own name.',
    },
    statBonuses: { fortune: 12, vitality: 4, clarity: -4, bond: -2 },
    perkSummary: {
      id: 'Membuka opsi [Jaringan Lama] saat butuh modal atau akses cepat',
      en: 'Unlocks [Old Network] shortcuts when capital or doors matter',
    },
    tone: 'marigold',
  },
];

export const TRAIT_OPTIONS: TraitOption[] = [
  {
    id: 'empathetic',
    name: { id: 'Empatik', en: 'Empathetic' },
    description: {
      id: 'Cepat menangkap nada suara yang disembunyikan orang lain.',
      en: 'Picks up unspoken feelings before anyone explains them.',
    },
    statBonuses: { bond: 6 },
    tone: 'coral',
  },
  {
    id: 'stubborn',
    name: { id: 'Keras Kepala', en: 'Stubborn' },
    description: {
      id: 'Tidak mudah goyah saat ditekan menyerah atau berkompromi.',
      en: 'Holds the line when pressured into convenient compromises.',
    },
    statBonuses: { vitality: 5, clarity: 3, bond: -2 },
    tone: 'marigold',
  },
  {
    id: 'silver_tongued',
    name: { id: 'Pandai Bicara', en: 'Silver-Tongued' },
    description: {
      id: 'Tahu kalimat mana yang meluluhkan ruangan tegang (+peluang negosiasi).',
      en: 'Finds the exact phrasing that softens a tense room (+negotiation odds).',
    },
    statBonuses: { bond: 4, fortune: 4 },
    tone: 'cobalt',
  },
  {
    id: 'overthinker',
    name: { id: 'Overthinker', en: 'Overthinker' },
    description: {
      id: 'Melihat tiga langkah ke depan dan jebakan kecil di lampiran kontrak.',
      en: 'Spots traps three moves ahead and fine-print clauses others miss.',
    },
    statBonuses: { clarity: 7, vitality: -3 },
    tone: 'lilac',
  },
  {
    id: 'risk_taker',
    name: { id: 'Pengambil Risiko', en: 'Risk-Taker' },
    description: {
      id: 'Nyaman melompat saat peluang masih kabur (+bonus cek peluang).',
      en: 'Leaps cleanly into uncertain odds (+probability check edge).',
    },
    statBonuses: { fortune: 5, clarity: -1, vitality: 2 },
    tone: 'coral',
  },
  {
    id: 'pragmatic',
    name: { id: 'Pragmatis', en: 'Pragmatic' },
    description: {
      id: 'Menimbang biaya nyata di atas romantisme sesaat.',
      en: 'Measures concrete trade-offs ahead of fleeting sentiment.',
    },
    statBonuses: { fortune: 5, clarity: 4, bond: -2 },
    tone: 'cobalt',
  },
  {
    id: 'observant',
    name: { id: 'Peka Detail', en: 'Observant' },
    description: {
      id: 'Membuka petunjuk tersembunyi di misi misteri & arsip lama.',
      en: 'Unlocks hidden clues inside mystery missions & old archives.',
    },
    statBonuses: { clarity: 6 },
    tone: 'mint',
  },
  {
    id: 'loyal',
    name: { id: 'Setia Kawan', en: 'Loyal' },
    description: {
      id: 'Orang-orang mengingat kehadiranmu di hari-hari paling sepi.',
      en: 'People remember who stayed when the room emptied out.',
    },
    statBonuses: { bond: 7, fortune: -1 },
    tone: 'coral',
  },
  {
    id: 'night_owl',
    name: { id: 'Anak Malam', en: 'Night Owl' },
    description: {
      id: 'Pikiran paling tajam justru lewat tengah malam.',
      en: 'Sharpest ideas arrive cleanly past midnight.',
    },
    statBonuses: { clarity: 4, fortune: 3, vitality: -2 },
    tone: 'lilac',
  },
  {
    id: 'minimalist',
    name: { id: 'Sederhana', en: 'Minimalist' },
    description: {
      id: 'Tahu batas cukup — tidak mudah dibeli oleh gengsi.',
      en: 'Knows what enough looks like—hard to bait with status.',
    },
    statBonuses: { vitality: 5, fortune: 4 },
    tone: 'mint',
  },
  {
    id: 'ambitious',
    name: { id: 'Ambisius', en: 'Ambitious' },
    description: {
      id: 'Selalu mengincar meja yang lebih tinggi dan target nyata.',
      en: 'Always eyes the next rung and measurable upward leverage.',
    },
    statBonuses: { fortune: 7, vitality: -2 },
    tone: 'marigold',
  },
  {
    id: 'calm_under_fire',
    name: { id: 'Tenang di Badai', en: 'Calm Under Fire' },
    description: {
      id: 'Tidak panik saat waktu menipis (+waktu ekstra pada keputusan berwaktu).',
      en: 'Steady breath when clocks run low (+extra seconds on timed choices).',
    },
    statBonuses: { vitality: 4, clarity: 4 },
    tone: 'mint',
  },
];

export const AMBITION_OPTIONS: AmbitionOption[] = [
  {
    id: 'financial_freedom',
    name: { id: 'Merdeka Finansial', en: 'Financial Freedom' },
    description: {
      id: 'Bebas memilih tanpa pernah dikejar tagihan tanggal tua.',
      en: 'Freedom to choose without end-of-month anxiety.',
    },
    tone: 'marigold',
  },
  {
    id: 'lasting_craft',
    name: { id: 'Karya yang Bertahan', en: 'Lasting Craft' },
    description: {
      id: 'Menciptakan sesuatu yang tetap bermakna jauh melampaui tren.',
      en: 'Build honest work that outlives passing trends.',
    },
    tone: 'lilac',
  },
  {
    id: 'rebuild_home',
    name: { id: 'Menjaga Akar Rumah', en: 'Tend the Old Porch' },
    description: {
      id: 'Memastikan keluarga dan rumah asal tetap hangat sampai tua.',
      en: 'Keep family and home standing warm through every decade.',
    },
    tone: 'coral',
  },
  {
    id: 'world_traveler',
    name: { id: 'Menjelajah Lintas Kota', en: 'Across Horizons' },
    description: {
      id: 'Melihat seberapa jauh kakimu bisa melangkah di peta dunia.',
      en: 'See how far your curiosity carries across borders.',
    },
    tone: 'cobalt',
  },
  {
    id: 'warm_circle',
    name: { id: 'Lingkaran Hangat', en: 'Small Warm Circle' },
    description: {
      id: 'Dikelilingi segelintir orang yang benar-benar mengenal namamu.',
      en: 'Surrounded by a few people who truly know your name.',
    },
    tone: 'mint',
  },
  {
    id: 'quiet_justice',
    name: { id: 'Kejujuran yang Berdampak', en: 'Quiet Integrity' },
    description: {
      id: 'Memperbaiki sistem yang timpang tanpa perlu menjadi selebritas.',
      en: 'Repair broken systems without chasing applause.',
    },
    tone: 'cobalt',
  },
];

export const SKIN_TONES = [
  '#FCE3CD',
  '#F2C9A5',
  '#DFA67B',
  '#C4865B',
  '#9C633F',
  '#6F442B',
];

export const HAIR_COLORS = [
  '#1F1D24',
  '#4A3327',
  '#7C4D32',
  '#C47D3B',
  '#3B5998',
  '#9B4D6B',
];

export const OUTFIT_COLORS = [
  '#3B82F6',
  '#FF6B6B',
  '#10B981',
  '#F59E0B',
  '#8B5CF6',
  '#27272A',
];

export const BACKDROP_COLORS = [
  '#FEF3C7',
  '#DBEAFE',
  '#FFE4E6',
  '#D1FAE5',
  '#EDE9FE',
  '#F3EFE8',
];

export const HAIR_STYLES: Array<{ id: HairStyleId; label: LocalizedText }> = [
  { id: 'short', label: { id: 'Pendek Rapi', en: 'Neat Short' } },
  { id: 'sidepart', label: { id: 'Belah Samping', en: 'Side Part' } },
  { id: 'fringe', label: { id: 'Poni Santai', en: 'Soft Fringe' } },
  { id: 'bob', label: { id: 'Bob Modern', en: 'Modern Bob' } },
  { id: 'wavy', label: { id: 'Bergelombang', en: 'Wavy' } },
  { id: 'curly', label: { id: 'Keriting', en: 'Curly' } },
  { id: 'bun', label: { id: 'Cepol Atas', en: 'Top Bun' } },
  { id: 'hijab', label: { id: 'Hijab Kasual', en: 'Casual Hijab' } },
];

export const ACCESSORIES: Array<{ id: AccessoryId; label: LocalizedText }> = [
  { id: 'none', label: { id: 'Polos', en: 'None' } },
  { id: 'round_glasses', label: { id: 'Kacamata Bulat', en: 'Round Glasses' } },
  { id: 'square_glasses', label: { id: 'Frame Tegas', en: 'Square Frames' } },
  { id: 'earrings', label: { id: 'Anting Kecil', en: 'Studs' } },
  { id: 'headphones', label: { id: 'Headphone', en: 'Headphones' } },
  { id: 'scarf', label: { id: 'Syal Hangat', en: 'Warm Scarf' } },
];

export const OUTFITS: Array<{ id: OutfitId; label: LocalizedText }> = [
  { id: 'crewneck', label: { id: 'Crewneck', en: 'Crewneck' } },
  { id: 'cardigan', label: { id: 'Kardigan', en: 'Cardigan' } },
  { id: 'blazer', label: { id: 'Blazer', en: 'Blazer' } },
  { id: 'denim', label: { id: 'Jaket Denim', en: 'Denim Jacket' } },
  { id: 'batik', label: { id: 'Kerah Batik', en: 'Batik Collar' } },
  { id: 'hoodie', label: { id: 'Hoodie', en: 'Hoodie' } },
];

export const DEFAULT_AVATAR: AvatarConfig = {
  skinTone: '#DFA67B',
  hairStyle: 'sidepart',
  hairColor: '#1F1D24',
  expression: 'happy',
  accessory: 'round_glasses',
  outfit: 'cardigan',
  outfitColor: '#3B82F6',
  backdropColor: '#FEF3C7',
};

export const DEFAULT_PROFILE: PlayerProfile = {
  name: '',
  pronouns: 'id_neutral',
  startingStage: '17_sma',
  originId: 'smalltown',
  traits: ['empathetic', 'observant'],
  ambitionId: 'lasting_craft',
  avatar: DEFAULT_AVATAR,
};

const RANDOM_NAMES = [
  'Naya',
  'Bintang',
  'Sora',
  'Kiran',
  'Arga',
  'Laras',
  'Tama',
  'Dara',
  'Reno',
  'Mika',
  'Gilang',
  'Hana',
];

export function generateRandomProfile(): PlayerProfile {
  const pick = <T,>(arr: readonly T[]): T =>
    arr[Math.floor(Math.random() * arr.length)];

  const shuffledTraits = [...TRAIT_OPTIONS]
    .sort(() => Math.random() - 0.5)
    .slice(0, Math.random() > 0.45 ? 3 : 2)
    .map((t) => t.id);

  return {
    name: pick(RANDOM_NAMES),
    pronouns: pick(PRONOUN_OPTIONS).id,
    startingStage: pick(STARTING_STAGES).id,
    originId: pick(ORIGIN_OPTIONS).id,
    traits: shuffledTraits,
    ambitionId: pick(AMBITION_OPTIONS).id,
    avatar: {
      skinTone: pick(SKIN_TONES),
      hairStyle: pick(HAIR_STYLES).id,
      hairColor: pick(HAIR_COLORS),
      expression: pick(['happy', 'neutral', 'smirk'] as const),
      accessory: pick(ACCESSORIES).id,
      outfit: pick(OUTFITS).id,
      outfitColor: pick(OUTFIT_COLORS),
      backdropColor: pick(BACKDROP_COLORS),
    },
  };
}
