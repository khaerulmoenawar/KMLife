import { StoryNode } from '@/types/story';

/**
 * Chapter 5 — Babak V: Laci Kenangan & Akhir (21 Handcrafted Bilingual Nodes, Ages 33–36)
 * Converges every relationship, Keepsake, and Side Mission payoff into 16 distinct endings.
 */
export const CHAPTER5_NODES: Record<string, StoryNode> = {
  c5_01_thirtythree_rain: {
    id: 'c5_01_thirtythree_rain',
    act: 5,
    chapter: { id: 'Babak V · Kotak 1998', en: 'Chapter V · The 1998 Box' },
    age: 33,
    year: 2028,
    location: { id: 'Teras Pak Harun · Gerimis', en: 'Pak Harun’s Porch · Drizzle' },
    title: { id: 'Arsip yang Menunggu Pemilik Baru', en: 'An Archive Waiting for Its Keeper' },
    atmosphere: 'amber',
    speaker: { npcId: 'harun', expression: 'happy' },
    paragraphs: [
      {
        id: 'Pak Harun memindahkan sebuah kotak kayu tua ke atas meja teras. "Tangan saya sudah mulai gemetar merawat pita-pita ini. Di usia tiga puluh tiga, mana medan yang paling ingin kamu tuntaskan lebih dulu?"',
        en: 'Pak Harun sets a worn timber box on the porch table. "My hands shake too much to tend these reels now. At thirty-three, which chapter of your life still calls loudest?"',
      },
    ],
    choices: [
      {
        id: 'secret_locker_revelation',
        label: { id: '[Kunci Loker #19] Buka kompartemen rahasia bersama Pak Harun — satukan rekaman 1998', en: '[Locker #19 Key] Unlock the hidden sleeve with Pak Harun — reunite the 1998 master tape' },
        subtext: { id: 'Terbuka dari penyelesaian Misi Misteri Stasiun Tugu.', en: 'Unlocked via Mystery Side Mission!' },
        condition: { requiredKeepsakes: ['quest_station_locker_key'] },
        unlockBadge: { id: 'Payoff Misi Misteri', en: 'Mystery Quest Payoff' },
        badgeTone: 'lilac',
        impactHints: ['clarity', 'bond'],
        isPivotal: true,
        baseCommunityShare: 0.18,
        outcome: {
          narrative: {
            id: 'Di dalam kompartemen itu tersimpan foto muda Ayahmu sedang memperbaiki amplifier panggung 1998 bersama Pak Harun—lingkaran dua generasi yang akhirnya bertemu utuh.',
            en: 'Inside rests a 1998 photo of your young father repairing a stage amp beside Pak Harun—two generations finally meeting full circle.',
          },
          statDeltas: { clarity: 10, bond: 12, vitality: 6 },
          npcAffinityDeltas: { harun: 15, ayah: 12 },
          flagMutations: [{ key: 'reunited_1998_archive', value: true }],
          nextNodeId: 'c5_02_civic_reckon',
        },
      },
      {
        id: 'reckon_career_horizon',
        label: { id: 'Tuntaskan babak karier & kemandirian finansialmu di meja teratas', en: 'Settle your career and independence on your own terms' },
        impactHints: ['fortune', 'clarity'],
        baseCommunityShare: 0.3,
        outcome: {
          narrative: {
            id: 'Tawaran besar terakhir menunggumu di meja pertemuan minggu ini.',
            en: 'One final defining seat awaits your decision this week.',
          },
          statDeltas: { fortune: 5, clarity: 4 },
          nextNodeId: 'c5_02_career_reckon',
        },
      },
      {
        id: 'reckon_heart_home',
        label: { id: 'Prioritaskan orang-orang yang kamu cintai dan rumah yang kamu bangun', en: 'Center the people you love and the hearth you built' },
        impactHints: ['bond', 'vitality'],
        baseCommunityShare: 0.34,
        outcome: {
          narrative: {
            id: 'Kamu memilih menengok lagi wajah-wajah yang tak pernah benar-benar pergi.',
            en: 'You turn toward the faces that quietly stayed.',
          },
          statDeltas: { bond: 6, vitality: 4 },
          nextNodeId: 'c5_02_heart_reckon',
        },
      },
      {
        id: 'reckon_civic_voice',
        label: { id: 'Dorong karya publik & arsip kota bersama Sinta Dewi dan komunitas', en: 'Pour your energy into civic work & public archives with Sinta' },
        impactHints: ['clarity', 'bond'],
        baseCommunityShare: 0.18,
        outcome: {
          narrative: {
            id: 'Sinta sudah menyiapkan meja diskusi terakhir untuk laporan publik tahun ini.',
            en: 'Sinta already cleared the newsroom table for this year’s public report.',
          },
          statDeltas: { clarity: 6, bond: 5 },
          nextNodeId: 'c5_02_civic_reckon',
        },
      },
    ],
  },

  c5_02_career_reckon: {
    id: 'c5_02_career_reckon',
    act: 5,
    chapter: { id: 'Babak V · Kursi Puncak', en: 'Chapter V · Top Chair' },
    age: 34,
    year: 2029,
    location: { id: 'Lantai 40 · Pagi Cerah', en: 'Floor 40 · Clear Morning' },
    title: { id: 'Mitra Eksekutif atau Koperasi Mandiri', en: 'Executive Partner or Independent Co-Op' },
    atmosphere: 'indigo',
    speaker: { npcId: 'tari', expression: 'neutral' },
    paragraphs: [
      {
        id: 'Dua kertas kontrak terletak berdampingan—mirip malam dua amplop tujuh belas tahun lalu: kursi mitra eksekutif dengan kompensasi puncak, atau memimpin studio & koperasi independen bersama Raka dan Tari.',
        en: 'Two contracts sit side by side—echoing two envelopes seventeen years ago: an executive partner chair at peak compensation, or co-leading an independent co-op alongside Raka and Tari.',
      },
    ],
    choices: [
      {
        id: 'take_partner_chair',
        label: { id: 'Tanda tangani kursi mitra — buktikan kamu sanggup mencapai puncak', en: 'Sign the partner chair — claim the summit you worked for' },
        impactHints: ['fortune', 'bond'],
        isPivotal: true,
        baseCommunityShare: 0.42,
        outcome: {
          narrative: {
            id: 'Dari lantai empat puluh, hujan tampak seperti garis putih senyap di kaca tertutup.',
            en: 'From floor forty, rain looks like silent silver lines across sealed glass.',
          },
          statDeltas: { fortune: 14, bond: -6, vitality: -4 },
          npcAffinityDeltas: { bima: 10 },
          nextNodeId: 'c5_03_partner_seat',
        },
      },
      {
        id: 'lead_indie_coop',
        label: { id: 'Bangun koperasi desain & riset jujur bersama Raka dan Tari', en: 'Co-lead an honest independent studio with Raka and Tari' },
        impactHints: ['clarity', 'bond', 'fortune'],
        isPivotal: true,
        baseCommunityShare: 0.58,
        outcome: {
          narrative: {
            id: 'Raka mengangkat gelas kopi kertas, Tari menandatangani halaman kedua—tidak pernah terlalu besar, tidak pernah bisa dibeli.',
            en: 'Raka raises a paper cup as Tari signs page two—never bloated, never for sale.',
          },
          statDeltas: { clarity: 10, bond: 10, fortune: 5 },
          npcAffinityDeltas: { raka: 12, tari: 12 },
          flagMutations: [{ key: 'studio_patron_arc', value: true }],
          nextNodeId: 'c5_03_indie_charter',
        },
      },
    ],
  },

  c5_02_heart_reckon: {
    id: 'c5_02_heart_reckon',
    act: 5,
    chapter: { id: 'Babak V · Meja Hangat', en: 'Chapter V · Warm Table' },
    age: 34,
    year: 2029,
    location: { id: 'Beranda Sore · Cahaya Emas', en: 'Golden Hour Porch' },
    title: { id: 'Rumah yang Kita Rawat', en: 'The House We Keep' },
    atmosphere: 'amber',
    speaker: { npcId: 'nadia', expression: 'happy' },
    paragraphs: [
      {
        id: 'Sore berwarna madu jatuh di lantai teras. Kamu menimbang apa yang paling menghangatkan hari-harimu selama satu dekade terakhir.',
        en: 'Honeyed dusk light crosses the porch tiles. You look at what actually warmed your days over the past decade.',
      },
    ],
    choices: [
      {
        id: 'seal_life_with_nadia',
        label: { id: 'Katakan pada Nadia bahwa rumah yang kamu cari selalu ada di mejanya', en: 'Tell Nadia the home you kept searching for was always at her table' },
        impactHints: ['bond', 'vitality'],
        isPivotal: true,
        baseCommunityShare: 0.54,
        outcome: {
          narrative: {
            id: 'Nadia tersenyum tenang dan menuang teh untuk dua cangkir yang tak lagi buru-buru.',
            en: 'Nadia smiles and pours tea for two mugs that no longer watch the clock.',
          },
          statDeltas: { bond: 12, vitality: 7 },
          npcAffinityDeltas: { nadia: 14 },
          flagMutations: [{ key: 'joint_horizon', value: true }],
          nextNodeId: 'c5_03_nadia_letter',
        },
      },
      {
        id: 'tend_family_porch',
        label: { id: 'Dedikasikan akhir pekan dan ruangmu untuk merawat rumah Ayah dan Ibu', en: 'Anchor your rhythm around tending your parents’ porch and neighborhood' },
        impactHints: ['bond', 'clarity'],
        isPivotal: true,
        baseCommunityShare: 0.46,
        outcome: {
          narrative: {
            id: 'Ayah masih menyeduh teh setiap pukul lima, dan kini kursi di sebelahnya tak pernah kosong terlalu lama.',
            en: 'Your father still brews five o’clock tea, and the chair beside him stays warm.',
          },
          statDeltas: { bond: 11, vitality: 6, clarity: 4 },
          npcAffinityDeltas: { ayah: 12, ibu: 12 },
          nextNodeId: 'c5_03_family_porch',
        },
      },
    ],
  },

  c5_02_civic_reckon: {
    id: 'c5_02_civic_reckon',
    act: 5,
    chapter: { id: 'Babak V · Ruang Publik', en: 'Chapter V · Public Room' },
    age: 34,
    year: 2029,
    location: { id: 'Ruang Baca Cikini · Siang', en: 'Cikini Reading Room · Noon' },
    title: { id: 'Suara yang Bertahan Lebih Lama dari Tren', en: 'Work That Outlives the Feed' },
    atmosphere: 'sage',
    speaker: { npcId: 'sinta', expression: 'happy' },
    paragraphs: [
      {
        id: 'Sinta Dewi dan Pak Harun berkumpul di satu meja—dua dunia yang keduanya membentukmu: kejujuran data dan kehangatan arsip ingatan.',
        en: 'Sinta Dewi and Pak Harun share one table—both halves of who shaped you: honest reporting and living memory.',
      },
    ],
    choices: [
      {
        id: 'launch_public_watchdog',
        label: { id: 'Dirikan koalisi literasi kontrak & transparansi digital bersama Sinta', en: 'Launch a permanent civic transparency & fair-contract initiative with Sinta' },
        impactHints: ['clarity', 'bond'],
        isPivotal: true,
        baseCommunityShare: 0.52,
        outcome: {
          narrative: {
            id: 'Laporan tahunan pertamamu langsung menjadi rujukan regulator dan jurnalis muda.',
            en: 'Your first annual brief becomes an immediate reference for reporters and regulators.',
          },
          statDeltas: { clarity: 12, bond: 8 },
          npcAffinityDeltas: { sinta: 14 },
          flagMutations: [{ key: 'investigative_legacy', value: true }, { key: 'honesty_score', increment: 1 }],
          nextNodeId: 'c5_03_public_report',
        },
      },
      {
        id: 'build_living_sound_archive',
        label: { id: 'Bangun ruang arsip suara, buku, dan ruang baca terbuka untuk kota', en: 'Open a living neighborhood archive of sound, zines, and books' },
        impactHints: ['bond', 'vitality', 'clarity'],
        isPivotal: true,
        baseCommunityShare: 0.48,
        outcome: {
          narrative: {
            id: 'Di rak paling depan berdiri kaset 1998 Pak Harun dan zine edisi pertama yang dulu dijilid saat hujan.',
            en: 'Front and center sit Pak Harun’s 1998 tape and the first rain-soaked zine.',
          },
          statDeltas: { bond: 10, clarity: 9, vitality: 6 },
          npcAffinityDeltas: { harun: 14, nadia: 8 },
          flagMutations: [{ key: 'living_archive_founder', value: true }],
          nextNodeId: 'c5_03_local_archive',
        },
      },
    ],
  },

  c5_03_partner_seat: {
    id: 'c5_03_partner_seat',
    act: 5,
    chapter: { id: 'Babak V · Kaca Tinggi', en: 'Chapter V · High Glass' },
    age: 34,
    year: 2029,
    location: { id: 'Ruang Kerja Lantai 40', en: 'Floor 40 Office' },
    title: { id: 'Jujur Pada Harga Ketinggian', en: 'Honest About the Altitude' },
    atmosphere: 'obsidian',
    speaker: { npcId: 'bima', expression: 'neutral' },
    paragraphs: [
      {
        id: 'Kamu memiliki keamanan finansial yang dulu hanya jadi angka di papan tulis. Kamu menatap kaca jendela dengan kepala dingin dan bertanya satu hal kecil: siapa yang ingin kamu telepon malam ini?',
        en: 'You hold the financial security that once existed only on whiteboards. Looking out across the skyline, you ask one quiet question: who do you call tonight?',
      },
    ],
    choices: [
      {
        id: 'call_home_from_tower',
        label: { id: 'Telepon Ibu dan Ayah sebelum meninggalkan kantor', en: 'Call home before locking the office' },
        impactHints: ['bond'],
        baseCommunityShare: 0.7,
        outcome: {
          narrative: {
            id: 'Suara Ibu langsung memecah senyap lantai empat puluh.',
            en: 'Your mother’s laugh breaks the hush of the fortieth floor.',
          },
          statDeltas: { bond: 6, vitality: 3 },
          nextNodeId: 'c5_04_year_end_kettle',
        },
      },
      {
        id: 'finish_quarterly_brief',
        label: { id: 'Selesaikan tinjauan terakhir lalu pulang menikmati sunyi', en: 'Close the final brief and ride home in quiet satisfaction' },
        impactHints: ['fortune', 'clarity'],
        baseCommunityShare: 0.3,
        outcome: {
          narrative: {
            id: 'Kamu tak lagi menyangkal pilihanmu—setiap puncak punya cuacanya sendiri.',
            en: 'No excuses—every summit carries its own weather.',
          },
          statDeltas: { fortune: 5, clarity: 4 },
          nextNodeId: 'c5_04_year_end_kettle',
        },
      },
    ],
  },

  c5_03_indie_charter: {
    id: 'c5_03_indie_charter',
    act: 5,
    chapter: { id: 'Babak V · Meja Panjang', en: 'Chapter V · The Long Table' },
    age: 34,
    year: 2029,
    location: { id: 'Studio Baru · Kemang', en: 'New Studio · Kemang' },
    title: { id: 'Enam Kursi yang Setara', en: 'Six Equal Chairs' },
    atmosphere: 'amber',
    speaker: { npcId: 'raka', expression: 'happy' },
    paragraphs: [
      {
        id: 'Studio kecil yang dulu berawal dari cat sisa kini mempekerjakan enam orang dengan pembagian hasil transparan. Raka tersenyum menunjuk papan nama kayu di depan pintu.',
        en: 'The garage painted with leftover primer now employs six people with transparent profit-sharing. Raka points proudly at the timber sign out front.',
      },
    ],
    choices: [
      {
        id: 'toast_studio_future',
        label: { id: 'Angkat gelas kopi untuk sepuluh tahun berikutnya tanpa utang', en: 'Raise a coffee mug to the next decade debt-free' },
        impactHints: ['bond', 'fortune'],
        baseCommunityShare: 0.72,
        outcome: {
          narrative: {
            id: 'Seluruh ruangan tertawa bersama di bawah cahaya pagi.',
            en: 'The entire room laughs together in bright morning sun.',
          },
          statDeltas: { bond: 7, fortune: 5, vitality: 4 },
          nextNodeId: 'c5_04_year_end_kettle',
        },
      },
      {
        id: 'fund_apprentice_desk',
        label: { id: 'Sediakan satu meja magang berbayar bagi mahasiswa rantau tiap semester', en: 'Fund one paid apprentice desk every semester for out-of-town students' },
        impactHints: ['bond', 'clarity'],
        baseCommunityShare: 0.28,
        outcome: {
          narrative: {
            id: 'Pintu yang dulu pernah kamu ketuk kini kamu buka untuk orang lain.',
            en: 'The door you once knocked on now swings open for newcomers.',
          },
          statDeltas: { bond: 8, clarity: 6 },
          nextNodeId: 'c5_04_year_end_kettle',
        },
      },
    ],
  },

  c5_03_nadia_letter: {
    id: 'c5_03_nadia_letter',
    act: 5,
    chapter: { id: 'Babak V · Map Biru', en: 'Chapter V · Blue Folder' },
    age: 34,
    year: 2029,
    location: { id: 'Dapur Hangat · Sore', en: 'Warm Kitchen · Dusk' },
    title: { id: 'Tiket-Tiket yang Akhirnya Berhenti Berpisah', en: 'Stubs That Finally Stay Put' },
    atmosphere: 'amber',
    speaker: { npcId: 'nadia', expression: 'happy' },
    paragraphs: [
      {
        id: 'Nadia merapikan map biru berisi tiket kereta lama, kartu pos Melbourne, dan foto-foto pameran. "Lucu ya, kita hampir kalah sama jadwal kereta sekali."',
        en: 'Nadia sorts a blue sleeve of train stubs, Melbourne postcards, and gallery flyers. "Funny how a train whistle almost beat us once."',
      },
    ],
    choices: [
      {
        id: 'laugh_cook_together',
        label: { id: 'Tertawa kecil dan mulai memasak makan malam bersama', en: 'Laugh gently and start simmering dinner together' },
        impactHints: ['bond', 'vitality'],
        baseCommunityShare: 1.0,
        outcome: {
          narrative: {
            id: 'Tidak ada lagi yang perlu dibuktikan saat rumah sudah terasa penuh.',
            en: 'Nothing left to prove when the kitchen already feels full.',
          },
          statDeltas: { bond: 8, vitality: 6 },
          nextNodeId: 'c5_04_year_end_kettle',
        },
      },
    ],
  },

  c5_03_family_porch: {
    id: 'c5_03_family_porch',
    act: 5,
    chapter: { id: 'Babak V · Teh Sore', en: 'Chapter V · Five O’Clock Tea' },
    age: 34,
    year: 2029,
    location: { id: 'Beranda Rumah · Sore', en: 'Family Porch · Dusk' },
    title: { id: 'Saat Kamu Menjadi Penjaga Lampu', en: 'Switching On the Porch Bulb' },
    atmosphere: 'amber',
    speaker: { npcId: 'ibu', expression: 'happy' },
    paragraphs: [
      {
        id: 'Ibu menyeduh teh melati di teko lurik lama sementara Ayah membetulkan engsel jendela sambil bersenandung pelan. Waktu melambat tepat di tempat yang benar.',
        en: 'Your mother steeps jasmine tea in the old striped pot while your father oils a window hinge humming softly. Time slows in the exact right room.',
      },
    ],
    choices: [
      {
        id: 'keep_recipe_alive',
        label: { id: 'Salin catatan kuah soto Ibu agar tak pernah hilang termakan usia', en: 'Copy your mother’s broth notebook onto fresh linen paper' },
        impactHints: ['bond', 'vitality'],
        baseCommunityShare: 1.0,
        outcome: {
          narrative: {
            id: 'Hal-hal yang paling awet ternyata selalu ditulis dengan tangan.',
            en: 'What endures longest is nearly always handwritten.',
          },
          statDeltas: { bond: 8, vitality: 5 },
          nextNodeId: 'c5_04_year_end_kettle',
        },
      },
    ],
  },

  c5_03_public_report: {
    id: 'c5_03_public_report',
    act: 5,
    chapter: { id: 'Babak V · Edisi Khusus', en: 'Chapter V · Special Edition' },
    age: 34,
    year: 2029,
    location: { id: 'Redaksi Independen · Sore', en: 'Independent Newsroom · Dusk' },
    title: { id: 'Tinta yang Mengubah Aturan', en: 'Ink That Moves Rules' },
    atmosphere: 'sage',
    speaker: { npcId: 'sinta', expression: 'happy' },
    paragraphs: [
      {
        id: 'Otoritas keuangan meresmikan aturan keterbukaan biaya mikro baru berdasarkan laporan kalian. Tidak ada piala megah—hanya jutaan kontrak yang kini ditulis dalam bahasa manusia.',
        en: 'Regulators enact new plain-language lending disclosure rules citing your report. No flashy trophy—just millions of contracts suddenly readable.',
      },
    ],
    choices: [
      {
        id: 'celebrate_quiet_tea',
        label: { id: 'Rayakan sederhana dengan teh hangat di warung depan redaksi', en: 'Celebrate quietly over hot tea across the street' },
        impactHints: ['clarity', 'bond'],
        baseCommunityShare: 1.0,
        outcome: {
          narrative: {
            id: 'Sinta tersenyum puas. "Kita berhasil bikin dunia sedikit kurang licik."',
            en: 'Sinta grins over her cup. "We made the fine print a little less cruel."',
          },
          statDeltas: { clarity: 8, bond: 6 },
          nextNodeId: 'c5_04_year_end_kettle',
        },
      },
    ],
  },

  c5_03_local_archive: {
    id: 'c5_03_local_archive',
    act: 5,
    chapter: { id: 'Babak V · Rak Suara', en: 'Chapter V · Sound Shelves' },
    age: 34,
    year: 2029,
    location: { id: 'Ruang Arsip Kota · Sore', en: 'City Archive Room · Dusk' },
    title: { id: 'Saat Kota Mendengar Dirinya Sendiri', en: 'When a City Hears Itself' },
    atmosphere: 'amber',
    speaker: { npcId: 'harun', expression: 'happy' },
    paragraphs: [
      {
        id: 'Anak-anak SMA datang meminjam headphone untuk mendengarkan rekaman hujan dan pasar lama tahun 1998. Pak Harun duduk di kursi rotan tersenyum tanpa berhenti.',
        en: 'High schoolers put on headphones to hear 1998 rain and market bells. Pak Harun sits in his rattan chair beaming quietly.',
      },
    ],
    choices: [
      {
        id: 'record_today_rain',
        label: { id: 'Rekam suara hujan hari ini untuk ditambahkan ke pita berikutnya', en: 'Press record on today’s afternoon rain for the next reel' },
        impactHints: ['clarity', 'bond'],
        baseCommunityShare: 1.0,
        outcome: {
          narrative: {
            id: 'Satu generasi berbicara pelan kepada generasi sesudahnya.',
            en: 'One generation hands its rain quietly to the next.',
          },
          statDeltas: { clarity: 7, bond: 7, vitality: 4 },
          nextNodeId: 'c5_04_year_end_kettle',
        },
      },
    ],
  },

  c5_04_year_end_kettle: {
    id: 'c5_04_year_end_kettle',
    act: 5,
    chapter: { id: 'Babak V · Persimpangan Akhir', en: 'Chapter V · The Final Compass' },
    age: 34,
    year: 2029,
    location: { id: 'Jendela Sore · Akhir Desember', en: 'Late Window · December' },
    title: { id: 'Untuk Apa Tiga Puluh Tahun Berikutnya?', en: 'What the Next Thirty Years Are For' },
    atmosphere: 'crimson',
    timerSeconds: 20,
    speaker: { npcId: 'ayah', expression: 'neutral' },
    allowGhostEcho: true,
    paragraphs: [
      {
        id: 'Akhir Desember. Ketel di kompor mulai mendesis pelan. Di belakangmu terbentang tujuh belas tahun tikungan tajam, pertemuan tak terencana, dan hal-hal yang nyaris terjadi.',
        en: 'Late December. The kettle hisses gently on the burner. Behind you stretch seventeen years of sharp bends, unplanned rooms, and almost-lives.',
      },
      {
        id: 'Satu kompas terakhir meminta jawaban jujur: apa yang sungguh ingin kamu jaga sampai tua nanti?',
        en: 'One final compass asks plainly: what are you truly protecting from here on?',
      },
    ],
    timeoutOutcome: {
      narrative: {
        id: 'Kamu membiarkan ketel dingin tanpa memilih slogan besar—menyadari bahwa menjalani hari satu per satu dengan sadar juga adalah jawaban.',
        en: 'You let the kettle cool without picking a grand banner—taking days honestly as they come.',
      },
      statDeltas: { clarity: 4, vitality: 4 },
      flagMutations: [{ key: 'final_drift', value: true }],
      nextNodeId: 'c5_05_vow_peace',
    },
    choices: [
      {
        id: 'final_vow_peace',
        label: { id: 'Jaga ketenangan dan lingkaran kecil yang sungguh mengenal namaku', en: 'Protect calm mornings and the small circle who truly know my name' },
        impactHints: ['bond', 'vitality'],
        isPivotal: true,
        baseCommunityShare: 0.45,
        outcome: {
          narrative: {
            id: 'Kamu mematikan kompor pelan. Ambisi lama tidak hilang—hanya berganti rupa menjadi sabar.',
            en: 'You turn off the flame. Old ambition hasn’t vanished—it has simply turned patient.',
          },
          statDeltas: { bond: 8, vitality: 7 },
          flagMutations: [{ key: 'peace_vow', value: true }],
          nextNodeId: 'c5_05_vow_peace',
        },
      },
      {
        id: 'final_vow_legacy',
        label: { id: 'Bangun karya atau aturan main yang tetap berguna setelah aku pergi', en: 'Build honest work that remains useful long after I leave the room' },
        impactHints: ['clarity', 'fortune'],
        isPivotal: true,
        baseCommunityShare: 0.32,
        outcome: {
          narrative: {
            id: 'Kamu membuka halaman baru bukan untuk membuktikan apa-apa kepada orang asing, melainkan untuk masa depan yang kamu pilih sendiri.',
            en: 'You open a fresh page not to impress strangers, but for the future you genuinely want.',
          },
          statDeltas: { clarity: 8, fortune: 7 },
          flagMutations: [{ key: 'legacy_vow', value: true }],
          nextNodeId: 'c5_05_vow_legacy',
        },
      },
      {
        id: 'final_vow_mend',
        label: { id: 'Tutup satu celah lama yang belum selesai sebelum waktu memutuskannya', en: 'Mend one unfinished fracture before time decides for me' },
        impactHints: ['bond', 'clarity'],
        isPivotal: true,
        baseCommunityShare: 0.23,
        outcome: {
          narrative: {
            id: 'Kamu mengambil amplop bersih dari laci dan menuliskan satu nama lama dengan tangan mantap.',
            en: 'You pull a clean envelope from the drawer and write an old name with a steady hand.',
          },
          statDeltas: { bond: 7, clarity: 7 },
          flagMutations: [{ key: 'return_vow', value: true }, { key: 'honesty_score', increment: 1 }],
          nextNodeId: 'c5_05_vow_mend',
        },
      },
    ],
  },

  c5_05_vow_peace: {
    id: 'c5_05_vow_peace',
    act: 5,
    chapter: { id: 'Babak V · Dering Hangat', en: 'Chapter V · Warm Ring' },
    age: 35,
    year: 2030,
    location: { id: 'Ruang Tamu · Malam Tahun Baru', en: 'Living Room · New Year’s Eve' },
    title: { id: 'Suara di Seberang Telepon', en: 'Voices Across the Line' },
    atmosphere: 'sage',
    speaker: { npcId: 'ibu', expression: 'happy' },
    paragraphs: [
      {
        id: 'Malam tahun baru tanpa kembang api berlebihan—hanya obrolan hangat di meja makan dan pesan masuk dari sahabat lama.',
        en: 'New Year’s Eve without excess fireworks—just easy conversation and texts lighting up from old friends.',
      },
    ],
    choices: [
      {
        id: 'answer_raka_call',
        label: { id: 'Angkat panggilan video dari Raka sambil tersenyum', en: 'Pick up Raka’s video call with a grin' },
        baseCommunityShare: 1.0,
        outcome: {
          narrative: {
            id: 'Anak kecil Raka melambai ke kamera sambil memegang spidol gambar.',
            en: 'Raka’s toddler waves at the lens holding a bright crayon.',
          },
          statDeltas: { bond: 5, vitality: 4 },
          nextNodeId: 'c5_06_old_friend_call',
        },
      },
    ],
  },

  c5_05_vow_legacy: {
    id: 'c5_05_vow_legacy',
    act: 5,
    chapter: { id: 'Babak V · Generasi Berikut', en: 'Chapter V · Next Desk' },
    age: 35,
    year: 2030,
    location: { id: 'Ruang Kerja · Pagi', en: 'Studio · Morning' },
    title: { id: 'Pertanyaan Anak Magang Baru', en: 'The New Intern’s Question' },
    atmosphere: 'indigo',
    speaker: { npcId: 'tari', expression: 'happy' },
    paragraphs: [
      {
        id: 'Seorang lulusan baru berusia dua puluh satu bertanya ragu bagaimana tahu kapan sebuah pilihan benar. Tari melirikmu sambil tersenyum.',
        en: 'A twenty-one-year-old newcomer asks nervously how to tell if a choice is right. Tari glances over with a knowing smile.',
      },
    ],
    choices: [
      {
        id: 'answer_intern_kindly',
        label: { id: '"Kita tidak pernah yakin seratus persen—yang penting kamu sanggup hidup dengan orang yang kamu temui di cermin."', en: '"Nobody’s ever 100% sure—just pick the road whose reflection you can greet calmly."' },
        baseCommunityShare: 1.0,
        outcome: {
          narrative: {
            id: 'Bahu anak muda itu langsung turun lega.',
            en: 'Their shoulders drop visibly in relief.',
          },
          statDeltas: { clarity: 5, bond: 5 },
          nextNodeId: 'c5_06_young_intern',
        },
      },
    ],
  },

  c5_05_vow_mend: {
    id: 'c5_05_vow_mend',
    act: 5,
    chapter: { id: 'Babak V · Bangku Peron', en: 'Chapter V · Platform Bench' },
    age: 35,
    year: 2030,
    location: { id: 'Stasiun Tugu · Sore', en: 'Tugu Station · Afternoon' },
    title: { id: 'Kembali ke Peron Dua', en: 'Back on Platform Two' },
    atmosphere: 'amber',
    speaker: { npcId: 'nadia', expression: 'happy' },
    paragraphs: [
      {
        id: 'Tujuh belas tahun setelah malam Argo Lawu, peron dua sudah direnovasi bersih dengan papan LED baru, tapi bau hujan sore di atas rel masih persis sama.',
        en: 'Seventeen years after the Argo Lawu night, Platform 2 gleams with new LEDs, yet late rain on steel rails smells identical.',
      },
    ],
    choices: [
      {
        id: 'walk_platform_calm',
        label: { id: 'Duduk lima menit di bangku peron dan lepaskan sisa penyesalan lama', en: 'Sit five minutes on the bench and lay old regrets down cleanly' },
        baseCommunityShare: 1.0,
        outcome: {
          narrative: {
            id: 'Kereta datang dan berangkat tanpa membuat dadamu lagi terburu-buru.',
            en: 'Trains pull in and out without hurrying your pulse.',
          },
          statDeltas: { clarity: 6, vitality: 5 },
          nextNodeId: 'c5_06_station_bench',
        },
      },
    ],
  },

  c5_06_old_friend_call: {
    id: 'c5_06_old_friend_call',
    act: 5,
    chapter: { id: 'Babak V · Pagi Cerah', en: 'Chapter V · Clear Morning' },
    age: 35,
    year: 2030,
    location: { id: 'Jendela Pagi', en: 'Morning Window' },
    title: { id: 'Langkah yang Seirama', en: 'Matching Stride' },
    atmosphere: 'sage',
    speaker: { npcId: 'raka', expression: 'happy' },
    paragraphs: [
      {
        id: 'Matahari pertama tahun baru menyapu lantai kayu dengan hangat. Tidak ada lagi alarm yang terasa seperti ancaman.',
        en: 'First sunlight of the new year washes warmly across floorboards. No alarm feels like a threat anymore.',
      },
    ],
    choices: [
      {
        id: 'step_to_morning_sun_a',
        label: { id: 'Seduh teh pagi dan buka jendela lebar-lebar', en: 'Steep morning tea and push the window wide' },
        baseCommunityShare: 1.0,
        outcome: {
          narrative: { id: 'Udara pagi membawa aroma tanah basah yang segar.', en: 'Crisp morning air fills the room.' },
          nextNodeId: 'c5_07_morning_sun',
        },
      },
    ],
  },

  c5_06_young_intern: {
    id: 'c5_06_young_intern',
    act: 5,
    chapter: { id: 'Babak V · Estafet', en: 'Chapter V · Relay' },
    age: 35,
    year: 2030,
    location: { id: 'Kedai Kopi · Pagi', en: 'Coffee Bar · Morning' },
    title: { id: 'Tanda Tangan yang Kini Berarti', en: 'A Name That Holds Weight' },
    atmosphere: 'indigo',
    speaker: { npcId: 'sinta', expression: 'happy' },
    paragraphs: [
      {
        id: 'Sinta mengirim pesan singkat: "Selamat kepala tiga setengah. Jangan lupa istirahat." Kamu tersenyum sambil melangkah pulang.',
        en: 'Sinta texts: "Happy thirty-five. Remember to rest." You smile heading home.',
      },
    ],
    choices: [
      {
        id: 'step_to_morning_sun_b',
        label: { id: 'Pulang membuka laci kenangan lama', en: 'Head home to open the old keepsake drawer' },
        baseCommunityShare: 1.0,
        outcome: {
          narrative: { id: 'Semua bab bermuara pada pagi yang jernih.', en: 'Every chapter converges on a clear morning.' },
          nextNodeId: 'c5_07_morning_sun',
        },
      },
    ],
  },

  c5_06_station_bench: {
    id: 'c5_06_station_bench',
    act: 5,
    chapter: { id: 'Babak V · Lingkaran Penuh', en: 'Chapter V · Full Circle' },
    age: 35,
    year: 2030,
    location: { id: 'Jalan Pulang · Sore', en: 'Road Home · Dusk' },
    title: { id: 'Tidak Ada Detour yang Sia-Sia', en: 'No Detour Wasted' },
    atmosphere: 'amber',
    speaker: { npcId: 'harun', expression: 'happy' },
    paragraphs: [
      {
        id: 'Menyusuri jalan pulang dari stasiun, kamu akhirnya melihat seluruh garis hidupmu bukan sebagai kumpulan salah langkah, melainkan peta yang utuh.',
        en: 'Walking home from the station, you finally see seventeen years not as detours, but one whole map.',
      },
    ],
    choices: [
      {
        id: 'step_to_morning_sun_c',
        label: { id: 'Melangkah pulang menuju pagi esok', en: 'Walk home toward tomorrow morning' },
        baseCommunityShare: 1.0,
        outcome: {
          narrative: { id: 'Langit senja mengantar langkahmu dengan tenang.', en: 'Dusk light walks you all the way to the door.' },
          nextNodeId: 'c5_07_morning_sun',
        },
      },
    ],
  },

  c5_07_morning_sun: {
    id: 'c5_07_morning_sun',
    act: 5,
    chapter: { id: 'Babak V · Cahaya Pagi', en: 'Chapter V · Daylight' },
    age: 35,
    year: 2030,
    location: { id: 'Meja Kerja · Pukul 07.15', en: 'Desk · 07:15' },
    title: { id: 'Sebelum Laci Dibuka', en: 'Before Opening the Drawer' },
    atmosphere: 'amber',
    speaker: { npcId: 'ayah', expression: 'happy' },
    paragraphs: [
      {
        id: 'Delapan belas tahun telah berlalu sejak hujan miring di beranda bengkel Ayah. Di depanmu, laci paling bawah menyimpan tiket, kunci, surat, dan kaset yang menempuh perjalanan bersamamu.',
        en: 'Eighteen years have passed since rain slanted across your father’s porch. Before you, the bottom drawer holds tickets, brass keys, letters, and tapes carried across the years.',
      },
    ],
    choices: [
      {
        id: 'listen_secret_tapes',
        label: { id: 'Putar kaset hujan 1998 sambil menggenggam arloji Seiko Ayah', en: 'Play the 1998 rain cassette with your father’s Seiko in your palm' },
        condition: { requiredKeepsakes: ['seiko_watch', 'cassette_rain'] },
        unlockBadge: { id: 'Arsip Lengkap', en: 'Complete Archive' },
        badgeTone: 'marigold',
        baseCommunityShare: 0.25,
        outcome: {
          narrative: {
            id: 'Detik mekanik jam Ayah berpadu dengan desis lembut pita hujan 1998.',
            en: 'The Seiko’s mechanical tick blends with the soft hiss of 1998 rain on tape.',
          },
          statDeltas: { clarity: 5, bond: 5 },
          flagMutations: [{ key: 'archive_blessing', value: true }],
          nextNodeId: 'c5_08_secret_tapes',
        },
      },
      {
        id: 'open_morning_window',
        label: { id: 'Buka jendela lebar dan tarik napas panjang menghadap pagi', en: 'Push the window wide and take a slow breath into the morning' },
        baseCommunityShare: 0.75,
        outcome: {
          narrative: {
            id: 'Cahaya pagi jatuh terang di atas meja kayu.',
            en: 'Clean morning sun falls across the tabletop.',
          },
          statDeltas: { vitality: 4 },
          nextNodeId: 'c5_08_open_window',
        },
      },
    ],
  },

  c5_08_secret_tapes: {
    id: 'c5_08_secret_tapes',
    act: 5,
    chapter: { id: 'Babak V · Resonansi', en: 'Chapter V · Resonance' },
    age: 35,
    year: 2030,
    location: { id: 'Ruang Kerja · Pagi', en: 'Study · Morning' },
    title: { id: 'Semua Versi Dirimu di Satu Meja', en: 'Every Version of You at One Table' },
    atmosphere: 'amber',
    speaker: { npcId: 'harun', expression: 'happy' },
    paragraphs: [
      {
        id: 'Sejenak, anak tujuh belas tahun yang gugup memegang dua amplop, perantau dua puluh dua tahun di kamar 3×3, dan dirimu hari ini terasa duduk tenang di meja yang sama.',
        en: 'For a quiet moment, the nervous seventeen-year-old holding two envelopes, the twenty-two-year-old in Room #4, and you today all sit peacefully at one table.',
      },
    ],
    choices: [
      {
        id: 'to_drawer_from_secret',
        label: { id: 'Buka laci kenang-kenangan untuk terakhir kalinya', en: 'Open the keepsake drawer one last time' },
        baseCommunityShare: 1.0,
        outcome: {
          narrative: { id: 'Setiap benda kecil menemukan tempatnya.', en: 'Every small relic finds its place.' },
          nextNodeId: 'c5_09_keepsake_drawer',
        },
      },
    ],
  },

  c5_08_open_window: {
    id: 'c5_08_open_window',
    act: 5,
    chapter: { id: 'Babak V · Udara Baru', en: 'Chapter V · Fresh Air' },
    age: 35,
    year: 2030,
    location: { id: 'Beranda · Pagi Cerah', en: 'Porch · Bright Morning' },
    title: { id: 'Hari yang Tidak Perlu Dihindari', en: 'A Morning You Don’t Want to Escape' },
    atmosphere: 'sage',
    speaker: { npcId: 'nadia', expression: 'happy' },
    paragraphs: [
      {
        id: 'Suara kota terdengar riuh sekaligus akrab di kejauhan. Kamu tidak lagi tergesa mengejar garis finis milik orang lain.',
        en: 'The city hums lively and familiar below. You are no longer sprinting toward anyone else’s finish line.',
      },
    ],
    choices: [
      {
        id: 'to_drawer_from_window',
        label: { id: 'Tarik laci arsip untuk melihat seluruh jejak perjalananmu', en: 'Slide open the archive drawer to claim your story' },
        baseCommunityShare: 1.0,
        outcome: {
          narrative: { id: 'Semua halaman telah ditulis oleh tanganmu sendiri.', en: 'Every page was written by your own hand.' },
          nextNodeId: 'c5_09_keepsake_drawer',
        },
      },
    ],
  },

  c5_09_keepsake_drawer: {
    id: 'c5_09_keepsake_drawer',
    act: 5,
    chapter: { id: 'Babak Akhir · Laci Arsip', en: 'Finale · Archive Drawer' },
    age: 36,
    year: 2031,
    location: { id: 'Pagi Cerah · ItsLife', en: 'Sunlit Morning · ItsLife' },
    title: { id: 'Menutup Arsip dengan Utuh', en: 'Claiming Your Story Whole' },
    atmosphere: 'amber',
    paragraphs: [
      {
        id: 'Jika kamu bisa kembali ke beranda hujan di usia tujuh belas, mungkin beberapa tikungan akan kamu coba berbeda. Namun melihat semua yang duduk di dalam laci ini—setiap luka, kenangan, dan nama yang tetap tinggal—hidup ini sungguh milikmu.',
        en: 'If you could return to that rainy porch at seventeen, maybe a few turns would read differently. Yet looking at everything gathered in this drawer—every bruise, keepsake, and name that stayed—this life is unmistakably yours.',
      },
    ],
    choices: [
      {
        id: 'resolve_final_ending',
        label: { id: 'Tutup laci perlahan — buka arsip akhir hidup & kartumu', en: 'Close the drawer gently — reveal your ending & keepsake card' },
        baseCommunityShare: 1.0,
        outcome: {
          narrative: {
            id: 'Cahaya pagi memenuhi ruangan saat halaman akhirmu terbuka.',
            en: 'Warm morning light crosses the floor as your final page turns.',
          },
          nextNodeId: 'RESOLVE_ENDING',
        },
      },
    ],
  },
};
