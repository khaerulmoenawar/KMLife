import { StoryNode } from '@/types/story';

/**
 * Chapter 1 — Babak I: Beranda & Awal Mula (21 Handcrafted Bilingual Nodes, Ages 17–19)
 */
export const CHAPTER1_NODES: Record<string, StoryNode> = {
  c1_01_veranda: {
    id: 'c1_01_veranda',
    act: 1,
    chapter: { id: 'Babak I · Beranda', en: 'Chapter I · The Porch' },
    age: 17,
    year: 2012,
    location: { id: 'Yogyakarta · Pinggir Kota', en: 'Yogyakarta · Outskirts' },
    title: { id: 'Dua Amplop di Atas Taplak Plastik', en: 'Two Envelopes on the Vinyl Cloth' },
    atmosphere: 'amber',
    speaker: {
      npcId: 'ayah',
      expression: 'neutral',
      caption: { id: '"Kamu maunya mulai dari mana?"', en: '"Where do you want to begin?"' },
    },
    paragraphs: [
      {
        id: 'Hujan sore turun miring menghantam talang seng bengkel Ayah. Bau timah solder menempel tipis di ruang depan, bercampur aroma gorengan yang dibeli Ibu dari ujung gang.',
        en: 'Late rain slants across the zinc gutter of your father’s repair shop. Solder flux lingers in the front room, mixed with warm fritters your mother brought from the alley corner.',
      },
      {
        id: 'Di meja makan, dua amplop tergeletak sejajar. Kiri: surat diterima kampus negeri di Jakarta—kota yang sewa kosnya menelan separuh pemasukan bengkel bulan sepi. Kanan: beasiswa penuh kampus lokal, sepuluh menit naik motor dari rumah.',
        en: 'On the dining table, two envelopes lie side by side. Left: admission to a top university in Jakarta—where rent swallows half a slow month’s shop income. Right: a full local scholarship ten minutes from this porch.',
      },
    ],
    allowGhostEcho: true,
    choices: [
      {
        id: 'go_jakarta',
        label: { id: 'Ambil Jakarta — belajar berdiri jauh dari rumah', en: 'Take Jakarta — learn to stand far from home' },
        subtext: { id: 'Biaya tipis, tapi cakrawala yang terbuka jauh lebih lebar.', en: 'Thin margins, wider horizon.' },
        impactHints: ['clarity', 'fortune', 'bond'],
        isPivotal: true,
        baseCommunityShare: 0.43,
        outcome: {
          narrative: {
            id: 'Kamu memasukkan surat Jakarta ke map plastik biru. Ayah mengangguk satu kali tanpa nada ragu, lalu menuang teh panas untukmu.',
            en: 'You slip the Jakarta letter into a blue plastic sleeve. Your father nods once without hesitation and pours you hot tea.',
          },
          statDeltas: { clarity: 6, fortune: -8, bond: -3 },
          npcAffinityDeltas: { ayah: 4, ibu: -2 },
          npcReaction: { npcId: 'ayah', expression: 'happy', line: { id: '"Kalau sudah berangkat, jangan setengah hati."', en: '"Once you board, don’t look back halfway."' } },
          flagMutations: [{ key: 'went_jakarta', value: true }, { key: 'origin_path', value: 1 }],
          grantKeepsakeId: 'argo_ticket',
          nextNodeId: 'c1_02_jakarta_pack',
        },
      },
      {
        id: 'stay_jogja',
        label: { id: 'Terima beasiswa di Yogyakarta — jaga napas panjang', en: 'Take the Yogyakarta scholarship — keep steady footing' },
        subtext: { id: 'Rumah lega secara biaya, meski rasa penasaran soal kota besar tetap tinggal.', en: 'Spares the family budget, though curiosity about the capital stays.' },
        impactHints: ['bond', 'vitality', 'fortune'],
        isPivotal: true,
        baseCommunityShare: 0.37,
        outcome: {
          narrative: {
            id: 'Kamu memilih kertas bertanda stempel basah biru itu. Pundak Ayah turun sedikit—gerakan kecil yang baru kamu pahami penuh bertahun-tahun kemudian.',
            en: 'You pick up the sheet with the wet blue stamp. Your father’s shoulders soften half an inch—a quiet relief you won’t fully grasp for years.',
          },
          statDeltas: { bond: 8, vitality: 6, fortune: 5 },
          npcAffinityDeltas: { ayah: 6, ibu: 6 },
          npcReaction: { npcId: 'ayah', expression: 'happy' },
          flagMutations: [{ key: 'stayed_jogja', value: true }, { key: 'origin_path', value: 2 }],
          grantKeepsakeId: 'jogja_rain',
          nextNodeId: 'c1_02_jogja_campus',
        },
      },
      {
        id: 'gap_year_shop',
        label: { id: 'Tunda kuliah setahun — bantu bereskan bengkel dulu', en: 'Defer a year — help stabilize the shop first' },
        subtext: { id: 'Teman-temanmu berangkat lebih dulu, sementara kamu belajar membaca pembukuan dan kabel rusak.', en: 'Your friends leave ahead of you while you sort ledgers and blown fuses.' },
        impactHints: ['bond', 'fortune', 'clarity'],
        isPivotal: true,
        baseCommunityShare: 0.2,
        outcome: {
          narrative: {
            id: 'Ayah sempat menolak dua kali sebelum akhirnya menyerahkan gembok depan. Esok paginya kamu belajar membedakan bau kabel gosong dan kapasitor bocor.',
            en: 'Your father refuses twice before finally handing over the front padlock. By sunrise you’re learning the scent of scorched copper.',
          },
          statDeltas: { bond: 10, fortune: 6, clarity: -2, vitality: -3 },
          npcAffinityDeltas: { ayah: 10, harun: 5 },
          npcReaction: { npcId: 'ayah', expression: 'worried', line: { id: '"Satu tahun saja, ya. Habis itu kamu harus berangkat."', en: '"One year only. After that, you chase your own road."' } },
          flagMutations: [{ key: 'gap_year_shop', value: true }, { key: 'kept_fathers_watch', value: true }, { key: 'origin_path', value: 3 }],
          grantKeepsakeId: 'seiko_watch',
          nextNodeId: 'c1_02_shop_year',
        },
      },
    ],
  },

  c1_02_jakarta_pack: {
    id: 'c1_02_jakarta_pack',
    act: 1,
    chapter: { id: 'Babak I · Kardus Rafia', en: 'Chapter I · Raffia Cord' },
    age: 17,
    year: 2012,
    location: { id: 'Ruang Makan · Malam Sebelum Berangkat', en: 'Dining Room · Departure Eve' },
    title: { id: 'Buku Hijau dan Jam Retak', en: 'Green Passbook and Cracked Watch' },
    atmosphere: 'amber',
    speaker: { npcId: 'ibu', expression: 'worried' },
    paragraphs: [
      {
        id: 'Kardus mi instan berisi panci kecil, kemeja batik, dan sepatu kets sudah diikat tali rafia merah. Kereta malam berangkat besok pukul sembilan.',
        en: 'An instant-noodle carton packed with a small pot, batik shirts, and sneakers sits tied with red raffia. Tomorrow’s night train leaves at nine.',
      },
      {
        id: 'Ibu menaruh buku tabungan bersampul hijau di sebelah ranselmu. Di dekatnya, Ayah menggeser arloji Seiko retaknya. "Biar nggak telat di kota orang."',
        en: 'Your mother sets a green savings passbook beside your backpack. Beside it, your father slides his cracked Seiko watch. "So you’re never late in a fast city."',
      },
    ],
    choices: [
      {
        id: 'keep_watch_only',
        label: { id: 'Simpan jam Ayah, kembalikan buku tabungan Ibu', en: 'Keep your father’s watch, hand back the passbook' },
        subtext: { id: 'Bulan pertamamu akan ketat, tapi tabungan rumah tetap utuh.', en: 'A tight first month, keeping home savings untouched.' },
        impactHints: ['clarity', 'bond', 'fortune'],
        baseCommunityShare: 0.54,
        outcome: {
          narrative: {
            id: 'Kamu mengikat jam mekanik itu di pergelangan kiri—agak longgar satu lubang—lalu menutup buku hijau Ibu pelan.',
            en: 'You buckle the watch on your left wrist—one notch loose—and gently close your mother’s passbook.',
          },
          statDeltas: { clarity: 7, bond: 6, fortune: -5 },
          npcAffinityDeltas: { ayah: 6, ibu: 5 },
          npcReaction: { npcId: 'ibu', expression: 'sad' },
          flagMutations: [{ key: 'kept_fathers_watch', value: true }, { key: 'refused_mom_money', value: true }],
          grantKeepsakeId: 'seiko_watch',
          nextNodeId: 'c1_03_jakarta_train',
        },
      },
      {
        id: 'take_half_passbook',
        label: { id: 'Ambil separuh tabungan Ibu sebagai pegangan darurat', en: 'Accept half the passbook as a safety cushion' },
        subtext: { id: 'Lebih tenang di kota asing, dengan janji diam-diam untuk menggantinya kelak.', en: 'Safer start, carrying a silent promise to pay it back.' },
        impactHints: ['fortune', 'vitality'],
        baseCommunityShare: 0.46,
        outcome: {
          narrative: {
            id: 'Kamu menulis angkanya rapi di halaman belakang catatan—bukan sebagai beban, melainkan pengingat siapa yang dulu mendorong bahumu.',
            en: 'You jot the exact figure on your notebook’s back page—not as shame, but as a record of who gave you runway.',
          },
          statDeltas: { fortune: 11, vitality: 4, clarity: -2 },
          npcAffinityDeltas: { ibu: 4 },
          npcReaction: { npcId: 'ibu', expression: 'happy' },
          flagMutations: [{ key: 'took_mom_money', value: true }],
          grantKeepsakeId: 'passbook_old',
          nextNodeId: 'c1_03_jakarta_savings',
        },
      },
    ],
  },

  c1_02_jogja_campus: {
    id: 'c1_02_jogja_campus',
    act: 1,
    chapter: { id: 'Babak I · Kios Fotokopi', en: 'Chapter I · Copy Kiosk' },
    age: 18,
    year: 2013,
    location: { id: 'Sekitar Kampus · Yogyakarta', en: 'Campus Quarter · Yogyakarta' },
    title: { id: 'Hujan di Depan Mesin Fotokopi', en: 'Rain Outside the Copy Shop' },
    atmosphere: 'sage',
    speaker: { npcId: 'nadia', expression: 'happy' },
    paragraphs: [
      {
        id: 'Minggu kedua kuliah. Di sebelahmu, Nadia—mahasiswi tingkat dua bertas kanvas penuh noda tinta—sedang menjilid zine tipis tentang pasar tradisional.',
        en: 'Week two of college. Beside you, Nadia—a sophomore with an ink-smudged canvas tote—is stapling a thin zine about neighborhood markets.',
      },
      {
        id: 'Di papan pengumuman di belakangnya, klub konsultan mahasiswa mencari anggota baru dengan uang saku riset pertama.',
        en: 'On the corkboard behind her, a student consulting club advertises paid starter briefs.',
      },
    ],
    choices: [
      {
        id: 'join_nadia_circle',
        label: { id: 'Bantu Nadia menjilid dan ikut lingkaran baca malam itu', en: 'Help Nadia collate pages and join the reading circle' },
        subtext: { id: 'Tak berbayar, tapi percakapannya jujur dan tak tergesa.', en: 'Unpaid, unhurried, and genuinely alive.' },
        impactHints: ['bond', 'clarity'],
        baseCommunityShare: 0.52,
        outcome: {
          narrative: {
            id: 'Hujan baru reda pukul tujuh. Sebelum pulang, Nadia meminjamkan kaset rekaman hujan dari tetangganya—"Biar nugasnya nggak kering."',
            en: 'Rain clears at seven. Nadia presses a cassette of rain recordings into your palm—"So late study nights don’t feel sterile."',
          },
          statDeltas: { bond: 9, clarity: 6, fortune: -3 },
          npcAffinityDeltas: { nadia: 12 },
          npcReaction: { npcId: 'nadia', expression: 'happy' },
          flagMutations: [{ key: 'met_nadia_close', value: true }, { key: 'creative_root', value: true }],
          grantKeepsakeId: 'cassette_rain',
          nextNodeId: 'c1_03_jogja_zine',
        },
      },
      {
        id: 'join_consult_club',
        label: { id: 'Daftar klub konsultan bersama Raka — bangun portofolio awal', en: 'Join the consulting club with Raka — build early leverage' },
        subtext: { id: 'Lebih terstruktur dan berbayar, meski penuh istilah rapat.', en: 'Structured and paid, even if the jargon feels stiff.' },
        impactHints: ['fortune', 'clarity'],
        baseCommunityShare: 0.48,
        outcome: {
          narrative: {
            id: 'Kamu berkenalan dengan Raka yang sedang merapikan slide presentasi klien pertama. Dalam tiga minggu, honor riset pertamamu cair.',
            en: 'You meet Raka fixing slides for your first brief. Within three weeks, your first research stipend clears.',
          },
          statDeltas: { fortune: 9, clarity: 5, vitality: -3 },
          npcAffinityDeltas: { raka: 10 },
          npcReaction: { npcId: 'nadia', expression: 'smirk' },
          flagMutations: [{ key: 'ambitious_root', value: true }],
          nextNodeId: 'c1_03_jogja_consult',
        },
      },
    ],
  },

  c1_02_shop_year: {
    id: 'c1_02_shop_year',
    act: 1,
    chapter: { id: 'Babak I · Tahun Jeda', en: 'Chapter I · The Gap Year' },
    age: 18,
    year: 2013,
    location: { id: 'Bengkel Elektronik Ayah', en: 'Father’s Repair Shop' },
    title: { id: 'Tape Deck 1998 dan Kartu Nama Mengilap', en: 'A 1998 Tape Deck and a Broker’s Card' },
    atmosphere: 'amber',
    speaker: { npcId: 'harun', expression: 'happy' },
    paragraphs: [
      {
        id: 'Tujuh bulan menjaga konter membuatmu hafal ritme gang. Pagi ini Pak Harun membawa tape deck analog kesayangannya yang tak lagi diproduksi suku cadangnya.',
        en: 'Seven months behind the counter teach you the alley’s rhythm. Today Pak Harun carries in his beloved 1998 analog tape deck.',
      },
      {
        id: 'Lima menit kemudian, seorang perantara properti menyelipkan kartu nama di bawah pintu rolling door—menanyakan harga tanah sudut ini.',
        en: 'Five minutes later, a property broker slides a glossy card under the shutter, asking what this corner lot might fetch.',
      },
    ],
    choices: [
      {
        id: 'repair_harun_deck',
        label: { id: 'Habiskan tiga malam memperbaiki tape deck Pak Harun', en: 'Spend three evenings restoring Pak Harun’s tape deck' },
        subtext: { id: 'Ongkosnya kecil, tapi ada kepuasan merawat benda yang dicintai pemiliknya.', en: 'Small fee, deep craft satisfaction.' },
        impactHints: ['bond', 'clarity'],
        baseCommunityShare: 0.56,
        outcome: {
          narrative: {
            id: 'Malam ketiga pita kembali berputar jernih. Pak Harun menyerahkan kaset rekaman hujan 1998 sebagai ucapan terima kasih.',
            en: 'On night three the reels spin cleanly. Pak Harun gifts you his 1998 rain-and-guitar cassette.',
          },
          statDeltas: { bond: 10, clarity: 6, vitality: -2 },
          npcAffinityDeltas: { harun: 14 },
          npcReaction: { npcId: 'harun', expression: 'happy' },
          flagMutations: [{ key: 'helped_harun', value: true }],
          grantKeepsakeId: 'cassette_rain',
          nextNodeId: 'c1_03_shop_deck',
        },
      },
      {
        id: 'audit_shop_books',
        label: { id: 'Bongkar pembukuan tiga tahun terakhir & catat nilai tanah', en: 'Audit three years of receipts and check the street valuation' },
        subtext: { id: 'Praktis dan menyelamatkan arus kas bengkel.', en: 'Pragmatic move that exposes leaking margins.' },
        impactHints: ['fortune', 'clarity'],
        baseCommunityShare: 0.44,
        outcome: {
          narrative: {
            id: 'Kamu menemukan tiga pemasok komponen yang menaikkan harga diam-diam. Dalam dua bulan, kas bengkel kembali bernapas.',
            en: 'You catch three parts suppliers quietly overcharging. Within two months the shop ledger breathes again.',
          },
          statDeltas: { fortune: 10, clarity: 7 },
          npcAffinityDeltas: { ayah: 6 },
          npcReaction: { npcId: 'harun', expression: 'neutral' },
          flagMutations: [{ key: 'shop_stabilized', value: true }, { key: 'called_developer', value: true }],
          nextNodeId: 'c1_03_shop_ledger',
        },
      },
    ],
  },

  c1_03_jakarta_train: {
    id: 'c1_03_jakarta_train',
    act: 1,
    chapter: { id: 'Babak I · Gerbong Ekonomi', en: 'Chapter I · Overnight Coach' },
    age: 17,
    year: 2012,
    location: { id: 'Pintu Keberangkatan · Senja', en: 'Station Forecourt · Dusk' },
    title: { id: 'Pesan Terakhir Sebelum Masuk Gerbang', en: 'One Last Word at the Gate' },
    atmosphere: 'amber',
    speaker: { npcId: 'ayah', expression: 'neutral' },
    paragraphs: [
      {
        id: 'Ayah mengantarmu sampai batas pemeriksaan karcis. Ia merapikan kerah jaketmu sebentar, seolah kamu masih anak kelas empat SD.',
        en: 'Your father walks you to the ticket line and straightens your collar like you’re still in fourth grade.',
      },
    ],
    choices: [
      {
        id: 'promise_weekly_call',
        label: { id: 'Janji menelepon setiap Minggu malam walau cuma lima menit', en: 'Promise a five-minute Sunday phone call every week' },
        impactHints: ['bond'],
        baseCommunityShare: 0.65,
        outcome: {
          narrative: {
            id: 'Ayah tersenyum tipis. "Nggak usah lama-lama, yang penting suaramu kedengaran sehat."',
            en: 'Your father offers a thin smile. "Keep it brief—just let us hear you sound well."',
          },
          statDeltas: { bond: 7, vitality: 3 },
          npcAffinityDeltas: { ayah: 8, ibu: 6 },
          npcReaction: { npcId: 'ayah', expression: 'happy' },
          nextNodeId: 'c1_04_tugu_platform',
        },
      },
      {
        id: 'eldest_strong_front',
        label: { id: '[Anak Sulung] Tenangkan Ayah: "Semua bakal aku bereskan sendiri."', en: '[Eldest Child] Reassure him: "I’ll carry everything on my own."' },
        condition: { requiredOrigin: 'eldest' },
        unlockBadge: { id: 'Anak Sulung', en: 'Eldest Child' },
        badgeTone: 'coral',
        impactHints: ['clarity', 'fortune'],
        baseCommunityShare: 0.35,
        outcome: {
          narrative: {
            id: 'Ayah menepuk bahumu mantap—tapi matanya sebentar melembut karena tahu beban apa yang baru kamu taruh di pundak sendiri.',
            en: 'Your father squeezes your shoulder—eyes softening briefly at the quiet weight you just volunteered to carry.',
          },
          statDeltas: { clarity: 8, fortune: 4, vitality: -2 },
          npcAffinityDeltas: { ayah: 7 },
          npcReaction: { npcId: 'ayah', expression: 'worried' },
          nextNodeId: 'c1_04_tugu_platform',
        },
      },
      {
        id: 'step_in_quietly',
        label: { id: 'Cium tangan dan melangkah masuk cepat sebelum air mata jatuh', en: 'Kiss his hand and step inside before tears catch up' },
        impactHints: ['clarity', 'vitality'],
        baseCommunityShare: 0.35,
        outcome: {
          narrative: {
            id: 'Kamu berjalan menyusuri lorong peron tanpa menoleh dua kali. Di dalam saku, arloji Seiko berdetak pelan.',
            en: 'You walk down the platform without looking back twice. Inside your pocket, the Seiko ticks steadily.',
          },
          statDeltas: { clarity: 6, vitality: 2 },
          nextNodeId: 'c1_04_tugu_platform',
        },
      },
    ],
  },

  c1_03_jakarta_savings: {
    id: 'c1_03_jakarta_savings',
    act: 1,
    chapter: { id: 'Babak I · Kertas Rencana', en: 'Chapter I · First Budget' },
    age: 17,
    year: 2012,
    location: { id: 'Ruang Tunggu Stasiun', en: 'Station Waiting Hall' },
    title: { id: 'Membagi Napas Enam Bulan Pertama', en: 'Stretching the First Six Months' },
    atmosphere: 'indigo',
    speaker: { npcId: 'ibu', expression: 'happy' },
    paragraphs: [
      {
        id: 'Sambil menunggu pengumuman peron, Ibu menyelipkan bungkusan kering tempe buatan sendiri ke tas sampingmu. Kamu menimbang bagaimana mengelola uang pegangan di bulan-bulan awal.',
        en: 'Waiting for boarding, your mother tucks a jar of homemade spiced tempe into your side pocket. You plan how to manage your starter cushion.',
      },
    ],
    choices: [
      {
        id: 'split_strict_budget',
        label: { id: 'Pisahkan rekening darurat sejak hari pertama — pantang disentuh', en: 'Lock half in an untouchable emergency envelope from day one' },
        impactHints: ['fortune', 'clarity'],
        baseCommunityShare: 0.62,
        outcome: {
          narrative: {
            id: 'Disiplin kecil itu membuatmu tetap tenang saat biaya buku dan fotokopi datang bersamaan.',
            en: 'That small discipline keeps you calm when textbooks and fees hit the same week.',
          },
          statDeltas: { fortune: 6, clarity: 5 },
          flagMutations: [{ key: 'disciplined_saver', value: true }],
          nextNodeId: 'c1_04_tugu_platform',
        },
      },
      {
        id: 'invest_skills_early',
        label: { id: 'Sisihkan sebagian untuk kursus keterampilan praktis di Jakarta', en: 'Spend a slice on practical workshops and tools right away' },
        impactHints: ['clarity', 'fortune'],
        baseCommunityShare: 0.38,
        outcome: {
          narrative: {
            id: 'Saldo sedikit menyusut, tapi kamu tiba di ibu kota dengan bekal keahlian yang bisa langsung menghasilkan uang.',
            en: 'The cushion shrinks slightly, yet you arrive ready to earn.',
          },
          statDeltas: { clarity: 8, fortune: -2 },
          nextNodeId: 'c1_04_tugu_platform',
        },
      },
    ],
  },

  c1_03_jogja_zine: {
    id: 'c1_03_jogja_zine',
    act: 1,
    chapter: { id: 'Babak I · Tinta Risograf', en: 'Chapter I · Risograph Ink' },
    age: 18,
    year: 2013,
    location: { id: 'Teras Kedai Prawirotaman', en: 'Prawirotaman Terrace' },
    title: { id: 'Esai Pertama Tentang Kota', en: 'First Essay About Home' },
    atmosphere: 'sage',
    speaker: { npcId: 'nadia', expression: 'happy' },
    paragraphs: [
      {
        id: 'Nadia mengajakmu menyunting edisi perdana zine tentang pedagang pasar subuh. Di pojok teras, jurnalis muda Sinta Dewi sedang menyeruput kopi tubruk sambil memperhatikan draf kalian.',
        en: 'Nadia invites you to co-edit an issue about dawn market vendors. Across the terrace, young reporter Sinta Dewi notices your draft.',
      },
    ],
    choices: [
      {
        id: 'interview_dawn_market',
        label: { id: 'Bangun pukul empat pagi wawancara pedagang pasar secara langsung', en: 'Wake at 4 AM to interview market vendors directly' },
        impactHints: ['bond', 'clarity'],
        baseCommunityShare: 0.64,
        outcome: {
          narrative: {
            id: 'Tanganmu bau jeruk nipis dan kopi, tapi tulisanmu hidup. Sinta meninggalkan nomor kontaknya di pinggir halaman.',
            en: 'Your sleeves smell of lime and coffee, and the piece breathes. Sinta scribbles her number in the margin.',
          },
          statDeltas: { bond: 6, clarity: 7, vitality: -3 },
          npcAffinityDeltas: { nadia: 8, sinta: 10 },
          npcReaction: { npcId: 'nadia', expression: 'happy' },
          nextNodeId: 'c1_04_tugu_platform',
        },
      },
      {
        id: 'creative_photo_spread',
        label: { id: '[Kreator] Susun tata letak visual & foto arsip gang lama', en: '[Creative] Design a visual spread with alley photography' },
        condition: { requiredOrigin: 'creative' },
        unlockBadge: { id: 'Kreator', en: 'Creative' },
        badgeTone: 'lilac',
        impactHints: ['clarity', 'bond'],
        baseCommunityShare: 0.36,
        outcome: {
          narrative: {
            id: 'Nadia memandangi lembar cetak percobaan itu sambil tersenyum lebar. "Ini bukan lagi zine mahasiswa—ini arsip."',
            en: 'Nadia beams over the proof sheet. "This stopped looking like a student pamphlet—it’s a real archive."',
          },
          statDeltas: { clarity: 9, bond: 8 },
          npcAffinityDeltas: { nadia: 12 },
          nextNodeId: 'c1_04_tugu_platform',
        },
      },
      {
        id: 'edit_from_desk',
        label: { id: 'Fokus merapikan struktur tulisan dan biaya cetak agar tidak merugi', en: 'Focus on tight editing and print margins so you break even' },
        impactHints: ['fortune', 'clarity'],
        baseCommunityShare: 0.36,
        outcome: {
          narrative: {
            id: 'Lima puluh eksemplar habis terjual di akhir pekan pertama—bahkan tersisa kas untuk edisi kedua.',
            en: 'All fifty copies sell out opening weekend with enough cash left for issue two.',
          },
          statDeltas: { fortune: 6, clarity: 5 },
          nextNodeId: 'c1_04_tugu_platform',
        },
      },
    ],
  },

  c1_03_jogja_consult: {
    id: 'c1_03_jogja_consult',
    act: 1,
    chapter: { id: 'Babak I · Presentasi Pertama', en: 'Chapter I · First Pitch' },
    age: 18,
    year: 2013,
    location: { id: 'Ruang Diskusi Kampus', en: 'Campus Seminar Room' },
    title: { id: 'Angka di Atas Kertas', en: 'Numbers on the Board' },
    atmosphere: 'indigo',
    speaker: { npcId: 'raka', expression: 'smirk' },
    paragraphs: [
      {
        id: 'Raka menyodorkan spidol papan tulis. Klien UMKM pertama klub kalian bingung memilih antara ekspansi cepat pakai utang atau tumbuh pelan dari arus kas.',
        en: 'Raka tosses you a whiteboard marker. Your club’s first small-business client is torn between debt-fueled expansion and slow organic cashflow.',
      },
    ],
    choices: [
      {
        id: 'advise_steady_growth',
        label: { id: 'Sarankan tumbuh pelan dari arus kas nyata', en: 'Recommend steady growth funded by real cashflow' },
        impactHints: ['clarity', 'bond'],
        baseCommunityShare: 0.58,
        outcome: {
          narrative: {
            id: 'Pemilik usaha mengangguk lega—dan Raka menepuk punggungmu. "Kamu lebih jujur dari konsultan betulan."',
            en: 'The owner exhales in relief, and Raka grins. "More honest than half the pros."',
          },
          statDeltas: { clarity: 7, bond: 5 },
          npcAffinityDeltas: { raka: 8 },
          nextNodeId: 'c1_04_tugu_platform',
        },
      },
      {
        id: 'advise_bold_scale',
        label: { id: 'Susun skenario ekspansi cepat demi mengejar momentum pasar', en: 'Model an aggressive scale plan to capture market timing' },
        impactHints: ['fortune', 'clarity'],
        baseCommunityShare: 0.42,
        outcome: {
          narrative: {
            id: 'Tim juri kampus memuji ketajaman proyeksi finansialmu. Seorang alumni bernama Pak Bima mencatat namamu.',
            en: 'Campus judges applaud your aggressive model. An alumnus named Pak Bima jots down your name.',
          },
          statDeltas: { fortune: 8, clarity: 4 },
          npcAffinityDeltas: { bima: 8 },
          nextNodeId: 'c1_04_tugu_platform',
        },
      },
    ],
  },

  c1_03_shop_deck: {
    id: 'c1_03_shop_deck',
    act: 1,
    chapter: { id: 'Babak I · Suara Pita', en: 'Chapter I · Magnetic Tape' },
    age: 18,
    year: 2013,
    location: { id: 'Ruang Musik Pak Harun', en: 'Pak Harun’s Music Room' },
    title: { id: 'Catatan di Balik Sampul Kaset', en: 'Margin Notes on the Cassette Sleeve' },
    atmosphere: 'sage',
    speaker: { npcId: 'harun', expression: 'happy' },
    paragraphs: [
      {
        id: 'Pak Harun menyeduh kopi kental sambil memutar rekaman hujan itu. Di balik kertas sampul kaset tertera nomor loker tua Stasiun Tugu—peninggalan kelompok musik mudanya tahun 1998.',
        en: 'Pak Harun pours dark coffee while the rain tape plays. Inside the sleeve sits an old Tugu Station locker number from his 1998 music collective.',
      },
    ],
    choices: [
      {
        id: 'ask_about_1998',
        label: { id: 'Dengarkan ceritanya sampai sore tentang ruang musik yang hilang itu', en: 'Stay until dusk listening to how that music collective faded' },
        impactHints: ['bond', 'clarity'],
        baseCommunityShare: 0.68,
        outcome: {
          narrative: {
            id: 'Kamu pulang membawa lebih dari sekadar kaset—kamu membawa kunci memori sebuah generasi yang hampir terlupakan.',
            en: 'You leave carrying more than tape—you carry the memory of a neighborhood before the high-rises arrived.',
          },
          statDeltas: { bond: 8, clarity: 5 },
          npcAffinityDeltas: { harun: 10 },
          flagMutations: [{ key: 'knows_1998_story', value: true }],
          nextNodeId: 'c1_04_tugu_platform',
        },
      },
      {
        id: 'offer_digitize_tapes',
        label: { id: 'Tawarkan bantu mendigitalkan koleksi kasetnya di akhir pekan', en: 'Offer to digitize his archive on weekends' },
        impactHints: ['clarity', 'fortune'],
        baseCommunityShare: 0.32,
        outcome: {
          narrative: {
            id: 'Keahlian audio sederhanamu membuka proyek sampingan pertama bersama komunitas film kampus.',
            en: 'That simple audio skill opens your first paid side gigs with student filmmakers.',
          },
          statDeltas: { fortune: 6, clarity: 6 },
          npcAffinityDeltas: { harun: 8 },
          nextNodeId: 'c1_04_tugu_platform',
        },
      },
    ],
  },

  c1_03_shop_ledger: {
    id: 'c1_03_shop_ledger',
    act: 1,
    chapter: { id: 'Babak I · Nota Rapi', en: 'Chapter I · Balanced Counter' },
    age: 18,
    year: 2013,
    location: { id: 'Konter Bengkel · Sore', en: 'Workshop Counter · Dusk' },
    title: { id: 'Saat Ayah Menyerahkan Kunci', en: 'Handing Back the Padlock' },
    atmosphere: 'amber',
    speaker: { npcId: 'ayah', expression: 'happy' },
    paragraphs: [
      {
        id: 'Tahun jedamu hampir tuntas. Arus kas bengkel kini cukup sehat, dan surat pendaftaran kuliahmu akhirnya disetujui.',
        en: 'Your gap year closes cleanly. The shop ledger is healthy again, and your deferred university seat opens.',
      },
    ],
    choices: [
      {
        id: 'teach_digital_ledger',
        label: { id: 'Ajari Ibu dan Ayah sistem pencatatan simpel sebelum kamu berangkat', en: 'Teach your parents a clean ledger sheet before leaving' },
        impactHints: ['bond', 'fortune'],
        baseCommunityShare: 0.72,
        outcome: {
          narrative: {
            id: 'Ibu mencatat tiga kolom warna di buku baru dengan bangga. Bengkel kini bisa berjalan rapi tanpa kamu harus terus di balik konter.',
            en: 'Your mother draws three tidy columns in a fresh book. The shop can run smoothly without tying you to the counter.',
          },
          statDeltas: { bond: 7, fortune: 5, clarity: 4 },
          npcAffinityDeltas: { ayah: 8, ibu: 8 },
          nextNodeId: 'c1_04_tugu_platform',
        },
      },
      {
        id: 'keep_broker_contact',
        label: { id: 'Simpan nomor perantara properti diam-diam di kontak darurat', en: 'Keep the property broker’s number saved quietly for a rainy decade' },
        impactHints: ['fortune', 'clarity'],
        baseCommunityShare: 0.28,
        outcome: {
          narrative: {
            id: 'Kamu belum berniat menjual apa pun, tapi tahu nilai kartu di tangan selalu memberi ketenangan.',
            en: 'You have no wish to sell, yet knowing what the card is worth brings calm.',
          },
          statDeltas: { fortune: 6, clarity: 4 },
          nextNodeId: 'c1_04_tugu_platform',
        },
      },
    ],
  },

  c1_04_tugu_platform: {
    id: 'c1_04_tugu_platform',
    act: 1,
    chapter: { id: 'Babak I · Peron 2', en: 'Chapter I · Platform 2' },
    age: 18,
    year: 2013,
    location: { id: 'Stasiun Tugu · Pukul 20.58', en: 'Tugu Station · 20:58' },
    title: { id: 'Peluit Terakhir Argo Lawu', en: 'Last Whistle for the Argo Lawu' },
    atmosphere: 'crimson',
    timerSeconds: 18,
    allowGhostEcho: true,
    speaker: {
      npcId: 'nadia',
      expression: 'worried',
      caption: { id: 'Hanya tersisa detik sebelum pintu gerbong menutup.', en: 'Seconds left before the carriage doors glide shut.' },
    },
    paragraphs: [
      {
        id: 'Lampu peron memantul di rel yang basah. Peluit panjang Argo Lawu membelah udara malam. Petugas berseragam biru mengangkat plang hijau.',
        en: 'Platform lamps gleam on wet rails. The Argo Lawu whistle slices the evening air. The guard raises the green paddle.',
      },
      {
        id: 'Nadia berdiri dua langkah dari pintu geser—rambutnya lembap kena gerimis, jari-jarinya menggenggam tali tas kanvas erat-erat.',
        en: 'Nadia stands two paces from the sliding door—hair damp with drizzle, fingers tight around her canvas strap.',
      },
    ],
    callbacks: [
      {
        id: 'cb_c1_nadia_zine',
        condition: { requiredFlags: { met_nadia_close: true } },
        callbackLabel: { id: 'Ingatan Kios Fotokopi', en: 'Copy Shop Memory' },
        text: {
          id: 'Di saku jaketnya masih tampak sudut zine yang kalian jilid berdua di bawah hujan pertama.',
          en: 'Sticking from her jacket pocket is the corner of the zine you stapled together under that first rain.',
        },
      },
    ],
    timeoutOutcome: {
      narrative: {
        id: 'Kamu terlalu lama menimbang kalimat yang tidak gegabah sampai peluit kedua memotong udara. Pintu menutup pelan; kalian hanya saling melambai lewat kaca berembun.',
        en: 'You weigh your sentence one beat too long until the second whistle cuts the air. Doors glide shut; you wave once through fogging glass.',
      },
      statDeltas: { bond: -6, clarity: -3, vitality: -3 },
      npcAffinityDeltas: { nadia: -5 },
      npcReaction: { npcId: 'nadia', expression: 'sad' },
      flagMutations: [{ key: 'froze_at_station', value: true }],
      grantKeepsakeId: 'tugu_promise',
      nextNodeId: 'c1_05_first_room',
    },
    choices: [
      {
        id: 'promise_sundays',
        label: { id: '"Kabari tiap Minggu. Desember depan kita ketemu lagi di peron ini."', en: '"Write every Sunday. Next December, same platform."' },
        subtext: { id: 'Hangat malam ini, berat bila salah satu berubah arah.', en: 'Warm tonight, heavy if either of you changes.' },
        impactHints: ['bond', 'clarity'],
        isPivotal: true,
        baseCommunityShare: 0.42,
        outcome: {
          narrative: {
            id: 'Nadia mengangguk cepat menahan senyum gugup. Kereta meluncur pelan, dan janji itu mulai menuntut tempat di kalendermu.',
            en: 'Nadia nods fast behind a nervous smile. The train pulls out, and the promise takes a permanent square on your calendar.',
          },
          statDeltas: { bond: 10, clarity: -2 },
          npcAffinityDeltas: { nadia: 12 },
          npcReaction: { npcId: 'nadia', expression: 'happy' },
          flagMutations: [{ key: 'promised_nadia', value: true }, { key: 'nadia_bond', increment: 1 }],
          grantKeepsakeId: 'tugu_promise',
          nextNodeId: 'c1_05_first_room',
        },
      },
      {
        id: 'honest_space',
        label: { id: '"Kita nggak tahu jadi siapa tiga tahun lagi. Jangan saling mengikat."', en: '"We don’t know who we’ll be in three years. Don’t bind yourself."' },
        subtext: { id: 'Jujur dan dewasa, tapi dingin untuk sebuah perpisahan.', en: 'Clear-eyed and honest, cool for a goodbye.' },
        impactHints: ['clarity', 'bond'],
        isPivotal: true,
        baseCommunityShare: 0.3,
        outcome: {
          narrative: {
            id: 'Wajah Nadia diam sedetik lalu tertawa pendek. "Tumben kamu rasional." Namun genggaman tangannya hangat sebelum pintu menutup.',
            en: 'Nadia goes still a second, then lets out a quiet laugh. "Unusually sensible." Yet her handshake lingers warmly.',
          },
          statDeltas: { clarity: 9, bond: -3 },
          npcAffinityDeltas: { nadia: 4 },
          npcReaction: { npcId: 'nadia', expression: 'smirk' },
          flagMutations: [{ key: 'honest_farewell', value: true }, { key: 'honesty_score', increment: 1 }],
          nextNodeId: 'c1_05_first_room',
        },
      },
      {
        id: 'slip_draft_letter',
        label: { id: 'Selipkan surat tanpa prangko ke tasnya tanpa menunggu jawaban', en: 'Slip your unstamped letter into her tote without waiting' },
        subtext: { id: 'Biarkan kertas bicara saat ia sudah cukup tenang membacanya.', en: 'Let paper speak when the platform noise fades.' },
        impactHints: ['bond', 'clarity'],
        isPivotal: true,
        baseCommunityShare: 0.28,
        outcome: {
          narrative: {
            id: 'Kamu masih menyimpan salinan draf aslinya yang penuh coretan pensil di saku jaketmu.',
            en: 'Your fingers brush the original pencil-edited draft folded inside your jacket pocket.',
          },
          statDeltas: { bond: 7, clarity: 4 },
          npcAffinityDeltas: { nadia: 10 },
          npcReaction: { npcId: 'nadia', expression: 'shocked' },
          flagMutations: [{ key: 'left_letter', value: true }, { key: 'nadia_bond', increment: 1 }],
          grantKeepsakeId: 'unstamped_letter',
          nextNodeId: 'c1_05_first_room',
        },
      },
    ],
  },

  c1_05_first_room: {
    id: 'c1_05_first_room',
    act: 1,
    chapter: { id: 'Babak I · Jam Sendiri', en: 'Chapter I · Your Own Clock' },
    age: 19,
    year: 2014,
    location: { id: 'Kamar Sempit · Pukul 23.20', en: 'Small Room · 23:20' },
    title: { id: 'Tiga Pintu di Semester Tiga', en: 'Three Doors in Third Semester' },
    atmosphere: 'indigo',
    speaker: { npcId: 'raka', expression: 'neutral' },
    paragraphs: [
      {
        id: 'Kipas angin duduk berderit pelan di sudut kamar. Raka mampir membawa dua bungkus nasi kucing dan menanyakan rencanamu menghadapi bulan depan yang serba mepet.',
        en: 'A tabletop fan clicks in the corner. Raka drops by with late-night rice packets and asks how you plan to clear next month’s crunch.',
      },
    ],
    choices: [
      {
        id: 'aim_fellowship_panel',
        label: { id: 'Masuk panel wawancara beasiswa riset nasional besok pagi', en: 'Walk into tomorrow’s national fellowship panel' },
        subtext: { id: 'Persaingan ketat, tapi hasilnya bisa mengubah empat tahun ke depan.', en: 'Tight odds, huge upside if you land it.' },
        impactHints: ['clarity', 'fortune'],
        baseCommunityShare: 0.48,
        outcome: {
          narrative: {
            id: 'Kamu merapikan halaman catatan esaimu sampai tengah malam dan menyetel dua alarm sekaligus.',
            en: 'You tighten your essay notes past midnight and set two backup alarms.',
          },
          statDeltas: { clarity: 4 },
          nextNodeId: 'c1_06_panel_prep',
        },
      },
      {
        id: 'take_night_transcription',
        label: { id: 'Ambil shift malam transkripsi audio — uang pasti setiap Jumat', en: 'Take night-shift audio transcription — guaranteed Friday wire' },
        subtext: { id: 'Tidur terpotong, tapi dompet tenang.', en: 'Broken sleep, steady groceries.' },
        impactHints: ['fortune', 'vitality'],
        baseCommunityShare: 0.3,
        outcome: {
          narrative: {
            id: 'Kamu memasang headphone murah dan mengetik rekaman wawancara hingga azan subuh.',
            en: 'You slip on cheap headphones and type interview reels until dawn.',
          },
          statDeltas: { fortune: 10, vitality: -7 },
          flagMutations: [{ key: 'night_shift_hustle', value: true }],
          nextNodeId: 'c1_06_night_gig',
        },
      },
      {
        id: 'pitch_campus_zine',
        label: { id: 'Bangun penerbitan zine & desain lepas bareng Raka', en: 'Launch a tiny campus zine & print hustle with Raka' },
        subtext: { id: 'Kecil dan berisiko sepi, tapi sepenuhnya milik kalian.', en: 'Small and uncertain, yet entirely yours.' },
        impactHints: ['bond', 'clarity', 'fortune'],
        baseCommunityShare: 0.22,
        outcome: {
          narrative: {
            id: 'Mata Raka langsung menyala. Kalian membuat sketsa sampul pertama di balik kertas kwitansi.',
            en: 'Raka’s eyes light up immediately. You sketch issue one on the back of a receipt.',
          },
          statDeltas: { bond: 7, clarity: 5, fortune: -3 },
          npcAffinityDeltas: { raka: 10 },
          npcReaction: { npcId: 'raka', expression: 'happy' },
          nextNodeId: 'c1_06_zine_print',
        },
      },
    ],
  },

  c1_06_panel_prep: {
    id: 'c1_06_panel_prep',
    act: 1,
    chapter: { id: 'Babak I · Ruang Uji', en: 'Chapter I · The Panel' },
    age: 19,
    year: 2014,
    location: { id: 'Aula Beasiswa · Pukul 09.10', en: 'Fellowship Hall · 09:10' },
    title: { id: 'Pertanyaan yang Tidak Ada di Brosur', en: 'The Unscripted Question' },
    atmosphere: 'indigo',
    speaker: { npcId: 'bima', expression: 'smirk' },
    paragraphs: [
      {
        id: 'Pak Bima duduk di kursi tengah tim pewawancara. Ia menutup map berkasmu dan mencondongkan badan. "Semua kandidat punya nilai bagus. Kenapa kami harus bertaruh pada kamu?"',
        en: 'Pak Bima sits center panel. He closes your dossier and leans forward. "Everyone in that hallway has good grades. Why bet on you?"',
      },
    ],
    choices: [
      {
        id: 'answer_candid_story',
        label: { id: 'Ceritakan kejujuran tentang rumah, bengkel, dan hal yang ingin kamu perbaiki', en: 'Speak plainly about home, real margins, and what you want to fix' },
        subtext: { id: 'Tanpa kalimat hafalan—taruhan keberanian dan kejernihan.', en: 'No rehearsed templates—a real clarity check.' },
        impactHints: ['clarity', 'fortune'],
        baseCommunityShare: 0.62,
        riskCheck: {
          stat: 'clarity',
          baseChance: 0.58,
          statWeight: 0.006,
          bonusKeepsakeId: 'seiko_watch',
          bonusKeepsakeAmount: 0.14,
          bonusTraitId: 'silver_tongued',
          bonusTraitAmount: 0.14,
          successLabel: { id: 'Panel terpikat oleh argumenmu', en: 'The panel leans in' },
          failureLabel: { id: 'Terhenti dua baris di bawah batas', en: 'Missed by two waitlist slots' },
          onSuccess: {
            narrative: {
              id: 'Ruangan hening dua detik sebelum Pak Bima tersenyum kecil. Dua minggu kemudian, surat penerimaan resmi mendarat di pintu kamarmu.',
              en: 'Silence holds two beats before Pak Bima nods slowly. Two weeks later, the thick acceptance envelope slides under your door.',
            },
            statDeltas: { clarity: 8, fortune: 10, vitality: 4 },
            npcAffinityDeltas: { bima: 12 },
            npcReaction: { npcId: 'bima', expression: 'happy' },
            flagMutations: [{ key: 'won_fellowship', value: true }],
            nextNodeId: 'c1_07_panel_won',
          },
          onFailure: {
            narrative: {
              id: 'Namamu berhenti dua baris di bawah garis kuota. Email penolakannya sopan dan dingin—cukup tajam untuk disimpan di sisi meja.',
              en: 'Your name stops two rows below the cutoff. Polite, sterile email—sharp enough to tape beside your desk.',
            },
            statDeltas: { clarity: 4, vitality: -5, fortune: -3 },
            npcReaction: { npcId: 'bima', expression: 'neutral' },
            flagMutations: [{ key: 'missed_fellowship', value: true }],
            grantKeepsakeId: 'waitlist_name',
            nextNodeId: 'c1_07_panel_missed',
          },
        },
      },
      {
        id: 'scholarship_origin_answer',
        label: { id: '[Beasiswa] Bedah data lapangan yang kamu susun sendiri semalam', en: '[Scholarship] Present the original field breakdown you built last night' },
        condition: { requiredOrigin: 'scholarship' },
        unlockBadge: { id: 'Beasiswa', en: 'Scholarship' },
        badgeTone: 'cobalt',
        impactHints: ['clarity', 'fortune'],
        baseCommunityShare: 0.38,
        outcome: {
          narrative: {
            id: 'Ketiga penguji saling bertukar pandang melihat lampiran datamu. Tidak perlu berdebat panjang—namamu langsung masuk daftar teratas.',
            en: 'All three panelists trade glances over your appendix. Your name goes straight to the top of the shortlist.',
          },
          statDeltas: { clarity: 10, fortune: 11 },
          npcAffinityDeltas: { bima: 14 },
          npcReaction: { npcId: 'bima', expression: 'happy' },
          flagMutations: [{ key: 'won_fellowship', value: true }],
          nextNodeId: 'c1_07_panel_won',
        },
      },
    ],
  },

  c1_06_night_gig: {
    id: 'c1_06_night_gig',
    act: 1,
    chapter: { id: 'Babak I · Layar Biru', en: 'Chapter I · Blue Glow' },
    age: 19,
    year: 2014,
    location: { id: 'Kamar Kos · Subuh', en: 'Boarding Room · Dawn' },
    title: { id: 'Honor Pertama Berbau Kopi Saset', en: 'First Wages at 4 AM' },
    atmosphere: 'indigo',
    speaker: { npcId: 'ibu', expression: 'worried' },
    paragraphs: [
      {
        id: 'Empat bulan kerja malam membuat lingkaran bawah matamu menetap, tapi saldo rekeningmu akhirnya cukup tenang tanpa perlu mengecek harga lauk di warteg.',
        en: 'Four months of night shifts leave faint shadows under your eyes, yet for the first time you order dinner without mental math.',
      },
    ],
    choices: [
      {
        id: 'wire_half_home',
        label: { id: 'Transfer separuh ke Ibu tanpa menyebut kamu lembur subuh', en: 'Wire half to your mother without mentioning the night shifts' },
        impactHints: ['bond', 'fortune', 'vitality'],
        baseCommunityShare: 0.55,
        outcome: {
          narrative: {
            id: 'Ibu membalas dengan pesan suara singkat yang agak serak. Bahumu pegal, tapi dadamu terasa hangat.',
            en: 'Your mother replies with a brief, slightly misty voice note. Stiff shoulders, warm chest.',
          },
          statDeltas: { bond: 10, fortune: -4, vitality: -4 },
          npcAffinityDeltas: { ibu: 12 },
          npcReaction: { npcId: 'ibu', expression: 'happy' },
          flagMutations: [{ key: 'sent_money_home', value: true }],
          grantKeepsakeId: 'quiet_burnout',
          nextNodeId: 'c1_07_first_wages',
        },
      },
      {
        id: 'park_six_months_cushion',
        label: { id: 'Simpan semuanya di rekening cadangan "Cukup Enam Bulan"', en: 'Park it all in a separate "Six Months Clear" reserve' },
        impactHints: ['fortune', 'clarity'],
        baseCommunityShare: 0.45,
        outcome: {
          narrative: {
            id: 'Tidak ada yang tahu soal tabungan kecil itu, tapi langkahmu jadi jauh lebih tenang setiap awal bulan.',
            en: 'Nobody knows the account exists, yet every first of the month feels noticeably lighter.',
          },
          statDeltas: { fortune: 10, clarity: 6 },
          flagMutations: [{ key: 'disciplined_saver', value: true }],
          nextNodeId: 'c1_07_first_wages',
        },
      },
    ],
  },

  c1_06_zine_print: {
    id: 'c1_06_zine_print',
    act: 1,
    chapter: { id: 'Babak I · Kertas Bau Tinta', en: 'Chapter I · Fresh Ink' },
    age: 19,
    year: 2014,
    location: { id: 'Percetakan Gang Sempit', en: 'Alley Print Shop' },
    title: { id: 'Seratus Eksemplar Pertama', en: 'The First Hundred Copies' },
    atmosphere: 'sage',
    speaker: { npcId: 'nadia', expression: 'happy' },
    paragraphs: [
      {
        id: 'Cetakan pertama akhirnya selesai. Warnanya sedikit geser dua milimeter di sampul, justru membuatnya tampak hangat dan hidup.',
        en: 'Your first print run rolls off the drum—two millimeters off-register, which somehow makes every cover feel handmade.',
      },
    ],
    choices: [
      {
        id: 'sell_at_indie_fair',
        label: { id: 'Buka lapak di pasar buku akhir pekan dan ajak pembaca berdiskusi', en: 'Set up a table at the weekend indie fair and talk with readers' },
        impactHints: ['bond', 'fortune'],
        baseCommunityShare: 0.65,
        outcome: {
          narrative: {
            id: 'Sinta Dewi datang membeli tiga eksemplar dan menanyakan apakah kamu mau menulis kolom kota untuk redaksinya.',
            en: 'Sinta Dewi picks up three copies and asks if you’d pitch a city column for her newsroom.',
          },
          statDeltas: { bond: 8, fortune: 6, clarity: 5 },
          npcAffinityDeltas: { nadia: 8, raka: 8, sinta: 10 },
          nextNodeId: 'c1_07_zine_launch',
        },
      },
      {
        id: 'hustler_preorders',
        label: { id: '[Hustler] Jual sistem pre-order bundling dengan kedai kopi lokal', en: '[Hustler] Bundle pre-orders with three neighborhood coffee bars' },
        condition: { requiredOrigin: 'hustler' },
        unlockBadge: { id: 'Hustler', en: 'Hustler' },
        badgeTone: 'marigold',
        impactHints: ['fortune', 'clarity'],
        baseCommunityShare: 0.35,
        outcome: {
          narrative: {
            id: 'Modal kembali dalam empat puluh delapan jam. Raka geleng-geleng kepala tertawa.',
            en: 'You recoup print costs in forty-eight hours. Raka shakes his head laughing.',
          },
          statDeltas: { fortune: 12, clarity: 5, bond: 4 },
          npcAffinityDeltas: { raka: 10 },
          nextNodeId: 'c1_07_zine_launch',
        },
      },
    ],
  },

  c1_07_panel_won: {
    id: 'c1_07_panel_won',
    act: 1,
    chapter: { id: 'Babak I · Daftar Terpilih', en: 'Chapter I · Shortlisted' },
    age: 19,
    year: 2014,
    location: { id: 'Lobi Pengumuman', en: 'Fellowship Lounge' },
    title: { id: 'Undangan Orbit Lebih Tinggi', en: 'Invitation to a Faster Orbit' },
    atmosphere: 'sage',
    speaker: { npcId: 'bima', expression: 'happy' },
    paragraphs: [
      {
        id: 'Pak Bima menepuk bahumu sambil memegang gelas kopi saring dan menawarkan jalur magang cepat di perusahaannya musim panas ini.',
        en: 'Pak Bima taps your shoulder over pour-over coffee and offers a fast-track summer slot at his SCBD firm.',
      },
    ],
    choices: [
      {
        id: 'accept_bima_fasttrack',
        label: { id: 'Terima jalur magang Pak Bima — pelajari ruang keputusan dari dekat', en: 'Accept Pak Bima’s fast track — study decision rooms up close' },
        impactHints: ['fortune', 'clarity'],
        baseCommunityShare: 0.56,
        outcome: {
          narrative: {
            id: 'Kamu menyimpan kartu namanya di dompet dan membeli kemeja putih pertama yang benar-benar pas di bahu.',
            en: 'You tuck his card into your wallet and buy your first tailored white shirt.',
          },
          statDeltas: { fortune: 8, clarity: 4, vitality: -3 },
          npcAffinityDeltas: { bima: 10 },
          flagMutations: [{ key: 'mentor_bima', value: true }, { key: 'corporate_track', value: true }],
          nextNodeId: 'c1_08_semester_storm',
        },
      },
      {
        id: 'keep_independent_grant',
        label: { id: 'Tolak sopan — pakai dana hibah untuk proyek risetmu sendiri', en: 'Decline politely — pour the grant into your own independent project' },
        impactHints: ['clarity', 'vitality'],
        baseCommunityShare: 0.44,
        outcome: {
          narrative: {
            id: 'Pak Bima mengangkat alis sebentar lalu tersenyum. "Saya menghargai orang yang tahu maunya sendiri."',
            en: 'Pak Bima raises a brow, then nods. "I respect someone who knows their own compass."',
          },
          statDeltas: { clarity: 9, vitality: 5, fortune: -2 },
          flagMutations: [{ key: 'indie_track', value: true }],
          nextNodeId: 'c1_08_semester_storm',
        },
      },
    ],
  },

  c1_07_panel_missed: {
    id: 'c1_07_panel_missed',
    act: 1,
    chapter: { id: 'Babak I · Daftar Tunggu', en: 'Chapter I · Two Rows Short' },
    age: 19,
    year: 2014,
    location: { id: 'Warung Burjo · Malam', en: 'Corner Stall · Night' },
    title: { id: 'Cara Menerima Pintu Tertutup', en: 'How to Take a Closed Door' },
    atmosphere: 'indigo',
    speaker: { npcId: 'raka', expression: 'worried' },
    paragraphs: [
      {
        id: 'Raka duduk di seberangmu sambil mengaduk teh panas. "Mau coba lagi tahun depan, atau langsung ikut aku cari klien mulai Senin?"',
        en: 'Raka sits across from you stirring hot tea. "Reapply next cycle, or pitch real clients with me Monday?"',
      },
    ],
    choices: [
      {
        id: 'pin_waitlist_grit',
        label: { id: 'Tempel email penolakan di samping meja — tajamkan karya dulu', en: 'Tape the rejection beside your desk — sharpen your craft' },
        impactHints: ['clarity', 'vitality'],
        baseCommunityShare: 0.46,
        outcome: {
          narrative: {
            id: 'Dua baris kosong di bawah namamu menjadi pengingat yang sunyi dan jujur sepanjang tahun.',
            en: 'Those two rows below your name become a quiet, honest compass all year.',
          },
          statDeltas: { clarity: 9, vitality: 4 },
          flagMutations: [{ key: 'resilient_grit', value: true }],
          nextNodeId: 'c1_08_semester_storm',
        },
      },
      {
        id: 'pitch_clients_raka',
        label: { id: 'Ikut Raka cari klien — berhenti menunggu pengumuman komite', en: 'Pitch clients with Raka — stop waiting on committees' },
        impactHints: ['fortune', 'bond'],
        baseCommunityShare: 0.54,
        outcome: {
          narrative: {
            id: 'Dua minggu kemudian kamu belajar menagih DP dan berdebat soal revisi keempat. Tidak glamor, tapi nyata.',
            en: 'Two weeks later you’re invoicing deposits and surviving round-four revisions. Unpolished and real.',
          },
          statDeltas: { fortune: 9, bond: 7, vitality: -2 },
          npcAffinityDeltas: { raka: 10 },
          npcReaction: { npcId: 'raka', expression: 'happy' },
          flagMutations: [{ key: 'hustle_track', value: true }],
          nextNodeId: 'c1_08_semester_storm',
        },
      },
    ],
  },

  c1_07_first_wages: {
    id: 'c1_07_first_wages',
    act: 1,
    chapter: { id: 'Babak I · Napas Baru', en: 'Chapter I · Second Wind' },
    age: 19,
    year: 2014,
    location: { id: 'Perpustakaan Kampus · Siang', en: 'Campus Library · Noon' },
    title: { id: 'Antara Jam Tidur dan Target', en: 'Sleep Versus Targets' },
    atmosphere: 'sage',
    speaker: { npcId: 'ibu', expression: 'happy' },
    paragraphs: [
      {
        id: 'Setelah satu semester berkejaran dengan transkripsi malam, kamu mulai paham harga satu jam istirahat yang utuh.',
        en: 'After a semester racing midnight transcripts, you finally understand the real price of an unbroken night’s sleep.',
      },
    ],
    choices: [
      {
        id: 'drop_to_parttime',
        label: { id: 'Kurangi jam malam jadi paruh waktu — jaga kesehatan sebelum ujian', en: 'Trim night shifts to part-time — protect your health before finals' },
        impactHints: ['vitality', 'clarity'],
        baseCommunityShare: 0.66,
        outcome: {
          narrative: {
            id: 'Untuk pertama kalinya dalam berbulan-bulan, kamu bangun sebelum alarm berbunyi.',
            en: 'For the first time in months, you wake calmly ahead of your alarm.',
          },
          statDeltas: { vitality: 8, clarity: 5, fortune: -2 },
          nextNodeId: 'c1_08_semester_storm',
        },
      },
      {
        id: 'keep_grinding_savings',
        label: { id: 'Tahan satu semester lagi demi melunasi laptop kerja baru', en: 'Push one more term to buy a reliable work laptop cash' },
        impactHints: ['fortune', 'vitality'],
        baseCommunityShare: 0.34,
        outcome: {
          narrative: {
            id: 'Laptop baru mendarat di mejamu tanpa cicilan sepeser pun—dengan harga punggung yang sering kaku.',
            en: 'A crisp new laptop lands on your desk paid in cash—paired with stiff shoulders.',
          },
          statDeltas: { fortune: 9, vitality: -5 },
          nextNodeId: 'c1_08_semester_storm',
        },
      },
    ],
  },

  c1_07_zine_launch: {
    id: 'c1_07_zine_launch',
    act: 1,
    chapter: { id: 'Babak I · Meja Redaksi', en: 'Chapter I · Small Press' },
    age: 19,
    year: 2014,
    location: { id: 'Kedai Kopi Cikini · Sore', en: 'Cikini Café · Afternoon' },
    title: { id: 'Catatan Pinggir Sinta Dewi', en: 'Sinta Dewi’s Margin Note' },
    atmosphere: 'sage',
    speaker: { npcId: 'sinta', expression: 'happy' },
    paragraphs: [
      {
        id: 'Sinta membolak-balik zine kalian dan tertawa pelan. "Kalau suatu hari kamu menemukan angka yang nggak masuk akal di tempat kerjamu nanti, ingat nomor ini."',
        en: 'Sinta flips through your zine and smiles. "If you ever run into numbers that don’t add up at a future office, keep my number."',
      },
    ],
    choices: [
      {
        id: 'save_sinta_number',
        label: { id: 'Simpan kontaknya dan tukar daftar buku bacaan favorit', en: 'Save her number and trade favorite investigative reads' },
        impactHints: ['clarity', 'bond'],
        baseCommunityShare: 0.74,
        outcome: {
          narrative: {
            id: 'Pertemuan singkat itu menanam sekutu yang suatu hari akan muncul tepat ketika kamu membutuhkannya.',
            en: 'That short coffee plants an ally who will answer years later when stakes turn real.',
          },
          statDeltas: { clarity: 7, bond: 6 },
          npcAffinityDeltas: { sinta: 12 },
          flagMutations: [{ key: 'sinta_early_ally', value: true }],
          nextNodeId: 'c1_08_semester_storm',
        },
      },
      {
        id: 'pitch_freelance_piece',
        label: { id: 'Langsung tawarkan satu tulisan berbayar untuk rubrik minggu depan', en: 'Pitch a paid weekend essay on the spot' },
        impactHints: ['fortune', 'clarity'],
        baseCommunityShare: 0.26,
        outcome: {
          narrative: {
            id: 'Sinta mengangguk cepat. Honor pertamamu dari tulisan cetak masuk dua minggu kemudian.',
            en: 'Sinta nods immediately. Your first print-column paycheck clears two weeks later.',
          },
          statDeltas: { fortune: 8, clarity: 5 },
          npcAffinityDeltas: { sinta: 8 },
          nextNodeId: 'c1_08_semester_storm',
        },
      },
    ],
  },

  c1_08_semester_storm: {
    id: 'c1_08_semester_storm',
    act: 1,
    chapter: { id: 'Babak I · Rival Jujur', en: 'Chapter I · Candid Rival' },
    age: 19,
    year: 2014,
    location: { id: 'Koridor Fakultas · Hujan', en: 'Faculty Hallway · Rain' },
    title: { id: 'Kritik Tajam dari Tari Wijayanti', en: 'Sharp Feedback from Tari' },
    atmosphere: 'crimson',
    speaker: { npcId: 'tari', expression: 'smirk' },
    paragraphs: [
      {
        id: 'Di luar ruang seminar, Tari Wijayanti—mahasiswi tercepat dan paling blak-blakan di angkatan—menunjuk celah besar di argumen akhirmu di depan seluruh kelas.',
        en: 'Outside the seminar hall, Tari Wijayanti—the sharpest, bluntest voice in your cohort—points straight at a real flaw in your closing argument.',
      },
      {
        id: '"Niatmu bagus," katanya lugas sambil merapikan kacamata, "tapi tanpa angka cadangan, rencanamu runtuh di bulan keempat."',
        en: '"Good heart," she says adjusting her frames, "but without a cash buffer your plan collapses in month four."',
      },
    ],
    choices: [
      {
        id: 'thank_tari_revise',
        label: { id: 'Ajak ia duduk sepuluh menit membongkar celah itu bareng', en: 'Invite her for ten minutes of coffee to tear the flaw apart together' },
        subtext: { id: 'Menelan ego sebentar untuk mendapatkan lawan diskusi setara.', en: 'Swallow pride once, gain an equal sparring partner.' },
        impactHints: ['clarity', 'bond'],
        baseCommunityShare: 0.56,
        outcome: {
          narrative: {
            id: 'Tari sempat terkejut lalu tersenyum tipis. Sepuluh menit berubah menjadi satu jam—kalian jadi rival yang saling menghormati.',
            en: 'Tari blinks in genuine surprise, then grins. Ten minutes turns into an hour—earning a sharp lifelong rival-ally.',
          },
          statDeltas: { clarity: 8, bond: 6 },
          npcAffinityDeltas: { tari: 14 },
          npcReaction: { npcId: 'tari', expression: 'happy' },
          flagMutations: [{ key: 'tari_respected', value: true }],
          nextNodeId: 'c1_09_lebaran_return',
        },
      },
      {
        id: 'overthinker_counter',
        label: { id: '[Overthinker] Tunjukkan tiga skenario cadangan di halaman lampiranmu', en: '[Overthinker] Flip to your three contingency models in the appendix' },
        condition: { requiredTrait: 'overthinker' },
        unlockBadge: { id: 'Overthinker', en: 'Overthinker' },
        badgeTone: 'lilac',
        impactHints: ['clarity', 'fortune'],
        baseCommunityShare: 0.24,
        outcome: {
          narrative: {
            id: 'Tari membaca lampiranmu dengan mata membesar sedikit. "Oke—aku tarik ucapanku. Kapan-kapan kita satu tim."',
            en: 'Tari scans your appendix, brows rising. "Alright—I take it back. Next brief, we pair up."',
          },
          statDeltas: { clarity: 10, fortune: 5 },
          npcAffinityDeltas: { tari: 16 },
          npcReaction: { npcId: 'tari', expression: 'shocked' },
          flagMutations: [{ key: 'tari_respected', value: true }],
          nextNodeId: 'c1_09_lebaran_return',
        },
      },
      {
        id: 'defend_human_angle',
        label: { id: 'Pertahankan posisimu: tidak semua hal bisa direduksi jadi tabel Excel', en: 'Stand your ground: not every human decision fits a spreadsheet' },
        subtext: { id: 'Tegas pada prinsip, walau atmosfer menjadi sedikit dingin.', en: 'Firm on values, leaves the hallway brisk.' },
        impactHints: ['vitality', 'bond'],
        baseCommunityShare: 0.2,
        outcome: {
          narrative: {
            id: 'Tari mengangkat bahu. "Kita lihat lima tahun lagi siapa yang masih bertahan."',
            en: 'Tari shrugs lightly. "Let’s check back in five years."',
          },
          statDeltas: { vitality: 5, clarity: 3, bond: -2 },
          npcAffinityDeltas: { tari: -4 },
          npcReaction: { npcId: 'tari', expression: 'smirk' },
          nextNodeId: 'c1_09_lebaran_return',
        },
      },
    ],
  },

  c1_09_lebaran_return: {
    id: 'c1_09_lebaran_return',
    act: 1,
    chapter: { id: 'Babak I · Pulang Pertama', en: 'Chapter I · First Return' },
    age: 20,
    year: 2015,
    location: { id: 'Ruang Tamu Keluarga · Lebaran', en: 'Family Parlor · Eid Morning' },
    title: { id: 'Toples Nastar dan Pertanyaan yang Sama', en: 'Pineapple Tarts and Familiar Questions' },
    atmosphere: 'amber',
    speaker: { npcId: 'ibu', expression: 'happy' },
    paragraphs: [
      {
        id: 'Lebaran pertama setelah kamu mulai hidup dengan jammu sendiri. Aroma opor dan cengkih memenuhi ruang tamu. Tante Rini memotong obrolan cuaca: "Jadi nanti lulus langsung masuk bank besar, ya?"',
        en: 'Your first holiday home living by your own clock. Cloves and coconut broth fill the parlor. Aunt Rini pivots smoothly: "So straight into banking after graduation?"',
      },
      {
        id: 'Ibu menyodorkan piring ketupat tanpa mendesak; Ayah tetap mengaduk tehnya pelan, menunggumu menjawab dengan caramu sendiri.',
        en: 'Your mother passes the rice cakes without nudging; your father stirs his tea, letting you speak for yourself.',
      },
    ],
    callbacks: [
      {
        id: 'cb_c1_mom_passbook',
        condition: { requiredFlags: { took_mom_money: true } },
        callbackLabel: { id: 'Buku Tabungan Hijau', en: 'Green Passbook' },
        text: {
          id: 'Kamu teringat angka kecil yang kamu tulis di halaman belakang catatanmu sebelum berangkat dulu.',
          en: 'You recall the neat figure written on the back page of your notebook before boarding.',
        },
      },
    ],
    choices: [
      {
        id: 'lebaran_honest',
        label: { id: 'Jawab jujur dan santai — jalanmu mungkin berbeda dari yang dibayangkan', en: 'Answer honestly and lightly — your road looks different' },
        subtext: { id: 'Hening dua detik, tapi kamu tidak pulang mengenakan topeng.', en: 'Two seconds of silence, zero borrowed mask.' },
        impactHints: ['clarity', 'bond'],
        baseCommunityShare: 0.52,
        outcome: {
          narrative: {
            id: 'Malamnya di dapur, Ibu berbisik sambil mencuci piring, "Nggak apa-apa. Yang penting kamu bisa tidur tenang."',
            en: 'Later by the sink, your mother says softly, "It’s alright. What matters is sleeping clear."',
          },
          statDeltas: { clarity: 7, bond: 6 },
          npcAffinityDeltas: { ibu: 8, ayah: 6 },
          npcReaction: { npcId: 'ibu', expression: 'happy' },
          flagMutations: [{ key: 'honesty_score', increment: 1 }, { key: 'family_expectation_handled', value: true }],
          grantKeepsakeId: 'quiet_table',
          nextNodeId: 'c2_01_kos_offers',
        },
      },
      {
        id: 'lebaran_warm_deflect',
        label: { id: 'Tersenyum: "Doakan saja yang terbaik, Tante" — jaga ruang tetap hangat', en: 'Smile warmly: "Keep me in your prayers, Auntie" — keep the peace' },
        subtext: { id: 'Damai di permukaan, meski ekspektasi tetap menggantung tipis.', en: 'Warm surface, unspoken expectations left hanging.' },
        impactHints: ['bond', 'vitality'],
        baseCommunityShare: 0.48,
        outcome: {
          narrative: {
            id: 'Obrolan mengalir lagi tanpa gesekan. Kamu membantu membereskan gelas sirup ke dapur.',
            en: 'The table rolls on smoothly as you carry syrup glasses back to the kitchen.',
          },
          statDeltas: { bond: 5, vitality: 4, clarity: -2 },
          npcAffinityDeltas: { ibu: 4 },
          nextNodeId: 'c2_01_kos_offers',
        },
      },
    ],
  },
};
