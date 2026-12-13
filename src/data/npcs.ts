import { NpcDefinition } from '@/types/story';

export const NPC_CAST: Record<string, NpcDefinition> = {
  nadia: {
    id: 'nadia',
    name: 'Nadia Lestari',
    role: { id: 'Kurator & Penulis Zine', en: 'Curator & Zine Editor' },
    bio: {
      id: 'Teman lama yang selalu membawa tas kanvas bernoda tinta dan pertanyaan jujur yang membuatmu berhenti sejenak.',
      en: 'An old friend carrying an ink-smudged tote and candid questions that make you pause.',
    },
    accentColor: '#FF6B6B',
    initialAffinity: 58,
    avatar: {
      skinTone: '#F2C9A5',
      hairStyle: 'bob',
      hairColor: '#1F1D24',
      expression: 'happy',
      accessory: 'earrings',
      outfit: 'cardigan',
      outfitColor: '#FF6B6B',
      backdropColor: '#FFE4E6',
    },
  },
  raka: {
    id: 'raka',
    name: 'Raka Pratama',
    role: { id: 'Desainer & Sahabat Studio', en: 'Designer & Co-Founder' },
    bio: {
      id: 'Rekan kuliah yang rela mengecat garasi jam dua pagi demi ide yang ia percaya.',
      en: 'A college friend who will paint a garage at 2 AM for an idea he believes in.',
    },
    accentColor: '#3B82F6',
    initialAffinity: 60,
    avatar: {
      skinTone: '#DFA67B',
      hairStyle: 'curly',
      hairColor: '#1F1D24',
      expression: 'smirk',
      accessory: 'headphones',
      outfit: 'hoodie',
      outfitColor: '#3B82F6',
      backdropColor: '#DBEAFE',
    },
  },
  ayah: {
    id: 'ayah',
    name: 'Pak Darmawan',
    role: { id: 'Ayah · Pemilik Bengkel', en: 'Father · Repair Workshop' },
    bio: {
      id: 'Jarang memberi nasihat panjang—cukup menyodorkan teh panas dan arloji tua saat waktunya tepat.',
      en: 'Rarely lectures—just slides warm tea and an old watch across the table when it counts.',
    },
    accentColor: '#F59E0B',
    initialAffinity: 68,
    avatar: {
      skinTone: '#C4865B',
      hairStyle: 'short',
      hairColor: '#4A3327',
      expression: 'neutral',
      accessory: 'square_glasses',
      outfit: 'batik',
      outfitColor: '#F59E0B',
      backdropColor: '#FEF3C7',
    },
  },
  ibu: {
    id: 'ibu',
    name: 'Bu Ratna',
    role: { id: 'Ibu · Penjaga Rumah', en: 'Mother · Hearth Keeper' },
    bio: {
      id: 'Menyimpan buku tabungan hijau dan resep kuah soto yang tak pernah gagal menghangatkan ruang makan.',
      en: 'Keeps a green passbook and a broth notebook that warms every holiday evening.',
    },
    accentColor: '#10B981',
    initialAffinity: 72,
    avatar: {
      skinTone: '#DFA67B',
      hairStyle: 'hijab',
      hairColor: '#7C4D32',
      expression: 'happy',
      accessory: 'none',
      outfit: 'cardigan',
      outfitColor: '#10B981',
      backdropColor: '#D1FAE5',
    },
  },
  bima: {
    id: 'bima',
    name: 'Pak Bima Mahendra',
    role: { id: 'Direktur Senior · SCBD', en: 'Senior Director · SCBD' },
    bio: {
      id: 'Mentor tajam dengan senyum rapi yang menguji seberapa jauh kamu mau melangkah demi naik lantai.',
      en: 'A sharp mentor with an immaculate smile who tests how high you’re willing to climb.',
    },
    accentColor: '#3B82F6',
    initialAffinity: 46,
    avatar: {
      skinTone: '#C4865B',
      hairStyle: 'sidepart',
      hairColor: '#1F1D24',
      expression: 'smirk',
      accessory: 'square_glasses',
      outfit: 'blazer',
      outfitColor: '#27272A',
      backdropColor: '#DBEAFE',
    },
  },
  harun: {
    id: 'harun',
    name: 'Pak Harun',
    role: { id: 'Pensiunan Guru Musik', en: 'Retired Music Teacher' },
    bio: {
      id: 'Tetangga gang sebelah yang merawat kaset pita lama dan percaya suara hujan punya ingatan sendiri.',
      en: 'The alley neighbor who guards old cassettes and insists rain recordings keep memory alive.',
    },
    accentColor: '#8B5CF6',
    initialAffinity: 56,
    avatar: {
      skinTone: '#C4865B',
      hairStyle: 'short',
      hairColor: '#7C4D32',
      expression: 'happy',
      accessory: 'round_glasses',
      outfit: 'crewneck',
      outfitColor: '#8B5CF6',
      backdropColor: '#EDE9FE',
    },
  },
  tari: {
    id: 'tari',
    name: 'Tari Wijayanti',
    role: { id: 'Analis & Rival Jujur', en: 'Lead Analyst & Candid Rival' },
    bio: {
      id: 'Cepat, lugas, dan jarang berbasa-basi—bisa jadi lawan terberat atau sekutu paling andal.',
      en: 'Fast, blunt, allergic to flattery—either your sharpest rival or most reliable ally.',
    },
    accentColor: '#FF6B6B',
    initialAffinity: 48,
    avatar: {
      skinTone: '#FCE3CD',
      hairStyle: 'bun',
      hairColor: '#4A3327',
      expression: 'neutral',
      accessory: 'round_glasses',
      outfit: 'blazer',
      outfitColor: '#FF6B6B',
      backdropColor: '#FFE4E6',
    },
  },
  sinta: {
    id: 'sinta',
    name: 'Sinta Dewi',
    role: { id: 'Jurnalis Investigasi', en: 'Investigative Reporter' },
    bio: {
      id: 'Menulis laporan tentang kota, teknologi, dan angka-angka kecil yang orang lain coba sembunyikan.',
      en: 'Reports on cities, tech, and small print powerful people hope stays buried.',
    },
    accentColor: '#10B981',
    initialAffinity: 50,
    avatar: {
      skinTone: '#F2C9A5',
      hairStyle: 'wavy',
      hairColor: '#1F1D24',
      expression: 'neutral',
      accessory: 'scarf',
      outfit: 'denim',
      outfitColor: '#10B981',
      backdropColor: '#D1FAE5',
    },
  },
};

export function getInitialNpcAffinities(): Record<string, number> {
  const map: Record<string, number> = {};
  for (const npc of Object.values(NPC_CAST)) {
    map[npc.id] = npc.initialAffinity;
  }
  return map;
}
