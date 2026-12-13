import { StoryNode } from '@/types/story';

/**
 * Chapter 2 — Babak II: Kota Besar & Langkah Pertama (21 Handcrafted Bilingual Nodes, Ages 20–23)
 */
export const CHAPTER2_NODES: Record<string, StoryNode> = {
  c2_01_kos_offers: {
    id: 'c2_01_kos_offers',
    act: 2,
    chapter: { id: 'Babak II · Kamar 3×3', en: 'Chapter II · Room 3×3' },
    age: 21,
    year: 2016,
    location: { id: 'Tebet · Jakarta Selatan', en: 'Tebet · South Jakarta' },
    title: { id: 'Kunci Bengkok dan Tiga Pintu', en: 'A Bent Key and Three Doors' },
    atmosphere: 'indigo',
    speaker: { npcId: 'raka', expression: 'happy' },
    allowGhostEcho: true,
    paragraphs: [
      {
        id: 'Toga masih tergantung di balik pintu kamar kos 3×3 yang temboknya sedikit lembap saat hujan. Minggu yang sama, pintu-pintu hidupmu terbuka bersamaan.',
        en: 'Your graduation gown hangs behind the door of a 3×3 boarding room whose plaster sweats during monsoon. The same week, three doors swing open.',
      },
      {
        id: 'Surat penawaran analis junior dari menara kaca SCBD datang pagi ini. Di atas meja lipatmu, Raka menaruh kunci garasi kontrakan Kemang—mengajak membangun studio independen berdua.',
        en: 'A junior analyst offer from an SCBD glass tower lands this morning. On your folding desk, Raka sets down the key to a rented Kemang pavilion to build a studio together.',
      },
    ],
    callbacks: [
      {
        id: 'cb_c2_bima_ref',
        condition: { requiredFlags: { mentor_bima: true } },
        callbackLabel: { id: 'Jejak Magang Babak I', en: 'Chapter I Internship' },
        text: {
          id: 'Tanda tangan Pak Bima tertera sebagai perekomendasi di bawah surat SCBD—pintu itu terbuka jauh lebih lebar berkat magangmu dulu.',
          en: 'Pak Bima’s endorsement sits beneath the SCBD offer—that door swung wide thanks to your summer stint.',
        },
      },
    ],
    choices: [
      {
        id: 'path_scbd',
        label: { id: 'Masuk menara kaca SCBD — bangun pijakan finansial dulu', en: 'Enter the SCBD glass tower — build financial footing first' },
        subtext: { id: 'Gaji rapi dan asuransi lengkap, dengan jam pulang tak menentu.', en: 'Steady pay and benefits, unpredictable nights.' },
        impactHints: ['fortune', 'vitality'],
        isPivotal: true,
        baseCommunityShare: 0.45,
        outcome: {
          narrative: {
            id: 'Kamu menerima kunci kamar kos dekat stasiun dan menyetrika kemeja abu-abu. Pagi pertamamu, eskalator Sudirman bergerak seperti arus yang tak menunggu siapa pun.',
            en: 'You pocket the brass room key and press a grey shirt. On day one, Sudirman’s escalator moves like a river that waits for no one.',
          },
          statDeltas: { fortune: 12, vitality: -5, clarity: 2 },
          npcAffinityDeltas: { bima: 8, raka: -3 },
          npcReaction: { npcId: 'raka', expression: 'sad' },
          flagMutations: [{ key: 'path_corporate', value: true }],
          grantKeepsakeId: 'kos_key',
          nextNodeId: 'c2_02_scbd_day1',
        },
      },
      {
        id: 'path_studio_raka',
        label: { id: 'Dirikan studio kecil bersama Raka — pertaruhkan tahun-tahun awalmu', en: 'Co-found the small studio with Raka — wager your early twenties' },
        subtext: { id: 'Penghasilan naik-turun, tapi setiap karya membawa namamu sendiri.', en: 'Volatile income, yet every work carries your name.' },
        impactHints: ['bond', 'clarity', 'fortune'],
        isPivotal: true,
        baseCommunityShare: 0.35,
        outcome: {
          narrative: {
            id: 'Kalian mengecat dinding garasi pakai cat putih sisa dan merayakan malam pertama tanpa klien dengan nasi goreng gerobak.',
            en: 'You whitewash the garage walls with leftover primer and celebrate night one over cart-fried rice.',
          },
          statDeltas: { bond: 10, clarity: 7, fortune: -7 },
          npcAffinityDeltas: { raka: 14 },
          npcReaction: { npcId: 'raka', expression: 'happy' },
          flagMutations: [{ key: 'path_studio', value: true }],
          grantKeepsakeId: 'kos_key',
          nextNodeId: 'c2_02_garage_day1',
        },
      },
      {
        id: 'path_cikini_archive',
        label: { id: 'Ambil residensi riset & kolaborasi redaksi bersama Sinta Dewi', en: 'Take a modest research residency alongside Sinta Dewi' },
        subtext: { id: 'Gaji pas-pasan, tapi ruang pikirmu tetap merdeka.', en: 'Modest stipend, unowned evenings.' },
        impactHints: ['clarity', 'vitality', 'fortune'],
        isPivotal: true,
        baseCommunityShare: 0.2,
        outcome: {
          narrative: {
            id: 'Ruang arsip Cikini berbau kertas tua dan kopi hangat. Pukul enam sore kamu masih bisa mendengar hujan tanpa bunyi notifikasi kantor.',
            en: 'The Cikini archive smells of old newsprint and dark coffee. At six you still hear rain without Slack pinging.',
          },
          statDeltas: { clarity: 11, vitality: 7, fortune: -6 },
          npcAffinityDeltas: { sinta: 12 },
          flagMutations: [{ key: 'path_craft', value: true }],
          grantKeepsakeId: 'kos_key',
          nextNodeId: 'c2_02_archive_day1',
        },
      },
    ],
  },

  c2_02_scbd_day1: {
    id: 'c2_02_scbd_day1',
    act: 2,
    chapter: { id: 'Babak II · Lantai 34', en: 'Chapter II · Floor 34' },
    age: 21,
    year: 2016,
    location: { id: 'Menara SCBD · Pukul 21.35', en: 'SCBD Tower · 21:35' },
    title: { id: 'Slide Keempat Puluh Dua', en: 'Slide Forty-Two' },
    atmosphere: 'indigo',
    speaker: { npcId: 'bima', expression: 'smirk' },
    paragraphs: [
      {
        id: 'Lampu kota di bawah jendela lantai 34 tampak seperti papan sirkuit menyala hangat. Pak Bima memuji analisismu—lalu bertanya dengan senyum rapi apakah kamu bisa lembur sampai pukul dua pagi demi tim Singapura.',
        en: 'Traffic thirty-four floors below glows like a circuit board. Pak Bima praises your numbers—then asks smoothly if you can stay until 2 AM for Singapore’s morning deck.',
      },
    ],
    choices: [
      {
        id: 'stay_till_2am',
        label: { id: 'Tinggal sampai pukul dua — tunjukkan kamu bisa diandalkan', en: 'Stay until 2 AM — prove you can carry the load' },
        impactHints: ['fortune', 'vitality'],
        baseCommunityShare: 0.52,
        outcome: {
          narrative: {
            id: 'Esok paginya namamu masuk email pujian divisi—dan Selasa berikutnya permintaan yang sama datang lagi.',
            en: 'Next morning your name headlines the praise thread—and the same ask returns next Tuesday.',
          },
          statDeltas: { fortune: 9, vitality: -10, bond: -3 },
          npcAffinityDeltas: { bima: 10 },
          npcReaction: { npcId: 'bima', expression: 'happy' },
          flagMutations: [{ key: 'overworked', value: true }, { key: 'corporate_rep', increment: 2 }],
          grantKeepsakeId: 'quiet_burnout',
          nextNodeId: 'c2_03_scbd_midnight',
        },
      },
      {
        id: 'boundary_with_tari',
        label: { id: 'Kirim bagian inti pukul 22.30 dan bagi pekerjaan dengan Tari', en: 'Ship core fixes by 22:30 and split the rest cleanly with Tari' },
        impactHints: ['vitality', 'clarity'],
        baseCommunityShare: 0.48,
        outcome: {
          narrative: {
            id: 'Di gerbong KRL terakhir yang dingin, kamu menyandarkan dahi ke kaca. Pak Bima sempat kaku keesokan paginya, tapi Tari mengacungkan jempol tipis.',
            en: 'On the cold last commuter train you rest your forehead against the pane. Pak Bima is brisk next morning, while Tari gives a subtle nod.',
          },
          statDeltas: { vitality: 6, clarity: 7, fortune: -2 },
          npcAffinityDeltas: { bima: -4, tari: 10 },
          npcReaction: { npcId: 'bima', expression: 'neutral' },
          flagMutations: [{ key: 'boundary_setter', value: true }],
          grantKeepsakeId: 'midnight_krl',
          nextNodeId: 'c2_03_scbd_tari',
        },
      },
    ],
  },

  c2_02_garage_day1: {
    id: 'c2_02_garage_day1',
    act: 2,
    chapter: { id: 'Babak II · Garasi Kemang', en: 'Chapter II · Kemang Garage' },
    age: 21,
    year: 2016,
    location: { id: 'Kemang · Studio Kecil', en: 'Kemang · Small Studio' },
    title: { id: 'Bulan Keempat dan Tagihan Listrik', en: 'Month Four and the Power Bill' },
    atmosphere: 'amber',
    speaker: { npcId: 'raka', expression: 'worried' },
    paragraphs: [
      {
        id: 'Klien jaringan kafe besar akhirnya membalas proposal kalian. Mereka suka portofolionya, tapi menawar potongan 40% dengan janji "proyek besar kuartal depan."',
        en: 'A café chain finally answers your pitch. They love the deck, yet demand a 40% cut with a verbal promise of "a bigger retainer next quarter."',
      },
    ],
    choices: [
      {
        id: 'negotiate_full_rate',
        label: { id: 'Pertahankan harga asli dengan rincian kerja transparan', en: 'Hold the full rate with an itemized scope breakdown' },
        impactHints: ['fortune', 'clarity'],
        baseCommunityShare: 0.58,
        outcome: {
          narrative: {
            id: 'Kamu menyusun rincian jam kerja dan mengirim balasan paling tenang yang pernah kamu tulis.',
            en: 'You itemize every hour and send the calmest reply you’ve ever drafted.',
          },
          statDeltas: { clarity: 4 },
          nextNodeId: 'c2_03_garage_client',
        },
      },
      {
        id: 'co_pitch_tari_network',
        label: { id: 'Minta bantuan Tari menilai kontrak agar tak ada jebakan revisi tak terbatas', en: 'Ask Tari to redline the contract against endless unpaid revisions' },
        impactHints: ['clarity', 'bond'],
        baseCommunityShare: 0.42,
        outcome: {
          narrative: {
            id: 'Tari mencoret tiga pasal berbahaya hanya dalam lima menit sambil tertawa kecil.',
            en: 'Tari strikes three predatory clauses in five minutes flat.',
          },
          statDeltas: { clarity: 6, bond: 4 },
          npcAffinityDeltas: { tari: 8, raka: 5 },
          nextNodeId: 'c2_03_garage_pitch',
        },
      },
    ],
  },

  c2_02_archive_day1: {
    id: 'c2_02_archive_day1',
    act: 2,
    chapter: { id: 'Babak II · Ruang Arsip', en: 'Chapter II · The Archive' },
    age: 21,
    year: 2016,
    location: { id: 'Cikini · Perpustakaan Tua', en: 'Cikini · Old Library' },
    title: { id: 'Nama Asli di Bawah Judul', en: 'Your Name Under the Headline' },
    atmosphere: 'sage',
    speaker: { npcId: 'sinta', expression: 'neutral' },
    paragraphs: [
      {
        id: 'Esaimu tentang kredit mikro predator dan penggusuran gang siap naik cetak. Sinta menawarimu pilihan terakhir sebelum deadline: terbit dengan nama asli atau nama pena.',
        en: 'Your essay on predatory micro-loans and alley evictions goes to press tonight. Sinta offers one final check: your real byline or a pseudonym.',
      },
    ],
    choices: [
      {
        id: 'use_real_byline',
        label: { id: 'Pakai nama asli — tanggung jawab penuh atas tiap angka', en: 'Use your real name — stand behind every figure' },
        impactHints: ['clarity', 'bond', 'fortune'],
        baseCommunityShare: 0.58,
        outcome: {
          narrative: {
            id: 'Sinta tersenyum bangga. Tulisan itu membuka banyak simpati pembaca, meski satu tawaran proyek korporat diam-diam menghilang.',
            en: 'Sinta smiles warmly. Readers write in by the dozen, while one corporate retainer quietly ghosts.',
          },
          statDeltas: { clarity: 9, bond: 6, fortune: -5 },
          npcAffinityDeltas: { sinta: 12 },
          npcReaction: { npcId: 'sinta', expression: 'happy' },
          flagMutations: [{ key: 'bold_voice', value: true }, { key: 'honesty_score', increment: 1 }],
          nextNodeId: 'c2_03_archive_byline',
        },
      },
      {
        id: 'trace_source_harun',
        label: { id: 'Pakai nama pena dan gali arsip suara kota bersama Pak Harun', en: 'Use a pen name and chase an urban sound archive with Pak Harun' },
        impactHints: ['vitality', 'bond'],
        baseCommunityShare: 0.42,
        outcome: {
          narrative: {
            id: 'Tulisannya tetap ramai dikutip tanpa memasang sasaran di punggungmu.',
            en: 'The reporting travels far without painting a bullseye on your back.',
          },
          statDeltas: { vitality: 6, clarity: 4, fortune: 3 },
          npcAffinityDeltas: { harun: 8 },
          flagMutations: [{ key: 'cautious_voice', value: true }],
          nextNodeId: 'c2_03_archive_source',
        },
      },
    ],
  },

  c2_03_scbd_midnight: {
    id: 'c2_03_scbd_midnight',
    act: 2,
    chapter: { id: 'Babak II · Lobi Kosong', en: 'Chapter II · Empty Lobby' },
    age: 22,
    year: 2017,
    location: { id: 'SCBD · Pukul 01.10', en: 'SCBD · 01:10 AM' },
    title: { id: 'Harga Lembur Ketiga', en: 'Price of the Third Late Night' },
    atmosphere: 'crimson',
    speaker: { npcId: 'bima', expression: 'happy' },
    paragraphs: [
      {
        id: 'Bonus tengah tahunmu cair lebih tinggi dari rekan seangkatan. Di saat yang sama, kamu melewatkan telepon ulang tahun Ibu dan makan malam terakhir dengan Raka.',
        en: 'Your mid-year bonus tops your cohort. The same week, you miss your mother’s birthday call and bail on dinner with Raka.',
      },
    ],
    choices: [
      {
        id: 'book_weekend_visit',
        label: { id: 'Gunakan sebagian bonus untuk pulang cepat akhir pekan ini', en: 'Spend part of the bonus on an unannounced weekend train home' },
        impactHints: ['bond', 'vitality', 'fortune'],
        baseCommunityShare: 0.64,
        outcome: {
          narrative: {
            id: 'Ibu terkejut melihatmu berdiri di teras membawa martabak hangat. Rasa lelah di bahumu meluruh separuh.',
            en: 'Your mother lights up seeing you on the porch with warm martabak. Half your exhaustion melts on contact.',
          },
          statDeltas: { bond: 9, vitality: 5, fortune: -4 },
          npcAffinityDeltas: { ibu: 10, ayah: 6 },
          nextNodeId: 'c2_04_thin_week',
        },
      },
      {
        id: 'double_down_momentum',
        label: { id: 'Fokus penuh ke promosi tahun pertama — pulang saat Lebaran nanti saja', en: 'Stay locked on your first-year promotion — visit on the next holiday' },
        impactHints: ['fortune', 'vitality'],
        baseCommunityShare: 0.36,
        outcome: {
          narrative: {
            id: 'Pak Bima mulai mengajakmu ikut rapat klien langsung. Daftar pesan tak terbaca di ponselmu kian panjang.',
            en: 'Pak Bima pulls you into direct client pitches. Unread family messages quietly stack up.',
          },
          statDeltas: { fortune: 9, vitality: -6, bond: -5 },
          npcAffinityDeltas: { bima: 8, ibu: -4 },
          nextNodeId: 'c2_04_thin_week',
        },
      },
    ],
  },

  c2_03_scbd_tari: {
    id: 'c2_03_scbd_tari',
    act: 2,
    chapter: { id: 'Babak II · Kopi Pantry', en: 'Chapter II · Pantry Coffee' },
    age: 22,
    year: 2017,
    location: { id: 'Pantry Lantai 34 · Pagi', en: 'Floor 34 Pantry · Morning' },
    title: { id: 'Peringatan Kecil dari Tari', en: 'A Quiet Heads-Up from Tari' },
    atmosphere: 'indigo',
    speaker: { npcId: 'tari', expression: 'worried' },
    paragraphs: [
      {
        id: 'Sambil menunggu kopi menetes, Tari merendahkan suara. "Hati-hati dengan produk cicilan baru kuartal depan. Angka penaltinya lagi digeser ke lampiran belakang."',
        en: 'Over the drip machine, Tari lowers her voice. "Watch next quarter’s lending product. Someone is burying fee penalties in the back appendix."',
      },
    ],
    choices: [
      {
        id: 'log_tari_warning',
        label: { id: 'Catat detailnya diam-diam — kamu mau siap sebelum hari tanda tangan tiba', en: 'Log the warning quietly — stay prepared before sign-off day' },
        impactHints: ['clarity'],
        baseCommunityShare: 0.72,
        outcome: {
          narrative: {
            id: 'Tari mengangguk puas. Catatan kecil itu akan menyelamatkanmu bertahun-tahun kemudian.',
            en: 'Tari nods once. That quiet note will matter deeply years from now.',
          },
          statDeltas: { clarity: 8 },
          npcAffinityDeltas: { tari: 8 },
          flagMutations: [{ key: 'early_audit_clue', value: true }],
          nextNodeId: 'c2_04_thin_week',
        },
      },
      {
        id: 'stay_out_office_politics',
        label: { id: 'Fokus kerjakan bagianmu sendiri — terlalu dini ikut arus politik kantor', en: 'Stick to your own lane — too early to wade into floor politics' },
        impactHints: ['vitality', 'fortune'],
        baseCommunityShare: 0.28,
        outcome: {
          narrative: {
            id: 'Tari mengangkat bahu. "Terserah. Tapi jangan kaget nanti."',
            en: 'Tari shrugs. "Your call. Just don’t act surprised later."',
          },
          statDeltas: { vitality: 4, fortune: 3 },
          nextNodeId: 'c2_04_thin_week',
        },
      },
    ],
  },

  c2_03_garage_client: {
    id: 'c2_03_garage_client',
    act: 2,
    chapter: { id: 'Babak II · Meja Tawar', en: 'Chapter II · The Bargain' },
    age: 22,
    year: 2017,
    location: { id: 'Studio Kemang · Siang', en: 'Kemang Studio · Noon' },
    title: { id: 'Menunggu Balasan Kontrak', en: 'Waiting on the Counter-Sign' },
    atmosphere: 'amber',
    speaker: { npcId: 'raka', expression: 'worried' },
    paragraphs: [
      {
        id: 'Dua hari hening sejak kamu menolak potongan 40%. Klien menelepon siang ini meminta keputusan final harga.',
        en: 'Two silent days since you refused the 40% cut. The client calls at noon for a final answer.',
      },
    ],
    choices: [
      {
        id: 'risk_hold_rate',
        label: { id: 'Pertahankan tarif penuh tanpa berkedip', en: 'Hold full rate without blinking' },
        impactHints: ['fortune', 'clarity'],
        baseCommunityShare: 0.62,
        riskCheck: {
          stat: 'clarity',
          baseChance: 0.58,
          statWeight: 0.006,
          bonusTraitId: 'risk_taker',
          bonusTraitAmount: 0.14,
          successLabel: { id: 'Klien menandatangani tarif penuh', en: 'Client signs full rate' },
          failureLabel: { id: 'Klien mundur ke vendor murah', en: 'Client walks away' },
          onSuccess: {
            narrative: {
              id: 'Tiga jam kemudian kontrak masuk tanpa potongan. Raka melompat kecil sampai kucing teras berlari kabur.',
              en: 'Three hours later the full-rate PDF lands. Raka cheers loud enough to scatter the porch cat.',
            },
            statDeltas: { fortune: 13, clarity: 7, bond: 6 },
            npcAffinityDeltas: { raka: 10 },
            npcReaction: { npcId: 'raka', expression: 'happy' },
            flagMutations: [{ key: 'studio_respected', value: true }],
            nextNodeId: 'c2_04_thin_week',
          },
          onFailure: {
            narrative: {
              id: 'Mereka mundur dengan alasan anggaran. Kalian makan nasi telur dua minggu penuh, tapi martabat studio tetap utuh.',
              en: 'They decline citing budgets. Egg-and-rice for two weeks, dignity intact.',
            },
            statDeltas: { fortune: -7, clarity: 6, vitality: -3 },
            npcReaction: { npcId: 'raka', expression: 'sad' },
            flagMutations: [{ key: 'studio_dry_spell', value: true }],
            nextNodeId: 'c2_04_thin_week',
          },
        },
      },
      {
        id: 'meet_in_middle',
        label: { id: 'Tawarkan diskon kecil 15% dengan pangkas ruang lingkup sepadan', en: 'Offer 15% off by trimming scope cleanly in proportion' },
        impactHints: ['fortune', 'bond'],
        baseCommunityShare: 0.38,
        outcome: {
          narrative: {
            id: 'Kesepakatan tercapai dalam sepuluh menit. Listrik lunas dan kalian tetap tidak merugi.',
            en: 'Deal closes in ten minutes. Rent clears without underpricing your hours.',
          },
          statDeltas: { fortune: 7, clarity: 5 },
          npcAffinityDeltas: { raka: 6 },
          npcReaction: { npcId: 'raka', expression: 'happy' },
          nextNodeId: 'c2_04_thin_week',
        },
      },
    ],
  },

  c2_03_garage_pitch: {
    id: 'c2_03_garage_pitch',
    act: 2,
    chapter: { id: 'Babak II · Klausul Bersih', en: 'Chapter II · Clean Clauses' },
    age: 22,
    year: 2017,
    location: { id: 'Kemang · Sore', en: 'Kemang · Afternoon' },
    title: { id: 'Aturan Main Studio Kecil', en: 'House Rules for a Small Studio' },
    atmosphere: 'sage',
    speaker: { npcId: 'tari', expression: 'happy' },
    paragraphs: [
      {
        id: 'Dengan kontrak hasil suntingan Tari, klien menghormati batas dua kali revisi. Raka mengusulkan merayakan sekaligus merancang kontrak standar untuk semua klien berikutnya.',
        en: 'With Tari’s clean redlines, the client respects a two-revision cap. Raka wants to turn it into your studio’s permanent charter.',
      },
    ],
    choices: [
      {
        id: 'formalize_charter',
        label: { id: 'Tulis kontrak standar studio dan undang Tari jadi penasihat paruh waktu', en: 'Codify the charter and invite Tari as an informal advisor' },
        impactHints: ['clarity', 'fortune', 'bond'],
        baseCommunityShare: 0.65,
        outcome: {
          narrative: {
            id: 'Trio tak terduga kalian makin solid. Dari garasi kecil itu mulai lahir karya-karya yang tidak terburu-buru.',
            en: 'Your unlikely trio clicks cleanly, turning the tiny garage into a disciplined little house.',
          },
          statDeltas: { fortune: 8, clarity: 6, bond: 6 },
          npcAffinityDeltas: { raka: 8, tari: 10 },
          flagMutations: [{ key: 'studio_respected', value: true }],
          nextNodeId: 'c2_04_thin_week',
        },
      },
      {
        id: 'keep_agile_simple',
        label: { id: 'Tetap lincah dan ringkas — jangan sampai kebanyakan administrasi', en: 'Keep things light and nimble — don’t drown in paperwork' },
        impactHints: ['vitality', 'bond'],
        baseCommunityShare: 0.35,
        outcome: {
          narrative: {
            id: 'Kalian menutup sore dengan kopi susu dan rencana pameran kecil akhir tahun.',
            en: 'You wrap the dusk over iced coffee planning a small year-end showcase.',
          },
          statDeltas: { vitality: 6, bond: 5 },
          nextNodeId: 'c2_04_thin_week',
        },
      },
    ],
  },

  c2_03_archive_byline: {
    id: 'c2_03_archive_byline',
    act: 2,
    chapter: { id: 'Babak II · Surat Pembaca', en: 'Chapter II · Reader Mail' },
    age: 22,
    year: 2017,
    location: { id: 'Kantor Redaksi Kecil · Cikini', en: 'Small Newsroom · Cikini' },
    title: { id: 'Amplop dari Semarang', en: 'An Envelope from Semarang' },
    atmosphere: 'sage',
    speaker: { npcId: 'sinta', expression: 'happy' },
    paragraphs: [
      {
        id: 'Seorang guru honorer di Semarang menulis surat panjang berterima kasih karena laporanmu membuka mata soal biaya terselubung pinjaman cepat.',
        en: 'A contract teacher in Semarang writes a heartfelt letter thanking you for exposing hidden fast-loan fees.',
      },
    ],
    choices: [
      {
        id: 'reply_and_continue_beat',
        label: { id: 'Balas suratnya dan buka liputan lanjutan bersama Sinta', en: 'Write back and open a follow-up beat with Sinta' },
        impactHints: ['clarity', 'bond'],
        baseCommunityShare: 0.7,
        outcome: {
          narrative: {
            id: 'Kamu menemukan suara yang ternyata lebih besar daripada meja kerjamu.',
            en: 'You find a voice larger than any single desk.',
          },
          statDeltas: { clarity: 8, bond: 7 },
          npcAffinityDeltas: { sinta: 10 },
          flagMutations: [{ key: 'honesty_score', increment: 1 }],
          nextNodeId: 'c2_04_thin_week',
        },
      },
      {
        id: 'keep_letter_quietly',
        label: { id: 'Simpan surat itu di laci dan cari proyek sampingan untuk menambal biaya kos', en: 'Tuck the letter away and pick up side design work to pay rent' },
        impactHints: ['fortune', 'vitality'],
        baseCommunityShare: 0.3,
        outcome: {
          narrative: {
            id: 'Idealisme butuh beras di dapur—kamu menyeimbangkan keduanya dengan kepala dingin.',
            en: 'Idealism still needs rice in the pot—you balance both steadily.',
          },
          statDeltas: { fortune: 7, vitality: 3 },
          nextNodeId: 'c2_04_thin_week',
        },
      },
    ],
  },

  c2_03_archive_source: {
    id: 'c2_03_archive_source',
    act: 2,
    chapter: { id: 'Babak II · Pita Kota', en: 'Chapter II · City Tapes' },
    age: 22,
    year: 2017,
    location: { id: 'Ruang Dengar · Cikini', en: 'Listening Room · Cikini' },
    title: { id: 'Rekaman Gang yang Sudah Jadi Mal', en: 'Recordings of a Vanished Alley' },
    atmosphere: 'amber',
    speaker: { npcId: 'harun', expression: 'neutral' },
    paragraphs: [
      {
        id: 'Pak Harun mengirim paket berisi tiga kaset lama dari tahun 1990-an untuk proyek arsip suaramu, lengkap dengan catatan tangan tentang siapa saja yang dulu tinggal di jalan rumahmu.',
        en: 'Pak Harun mails three 1990s cassettes for your sound archive, complete with handwritten notes on old neighbors.',
      },
    ],
    choices: [
      {
        id: 'exhibit_sound_map',
        label: { id: 'Susun peta suara mini untuk pameran komunitas bulan depan', en: 'Curate a neighborhood sound-map exhibit next month' },
        impactHints: ['bond', 'clarity'],
        baseCommunityShare: 0.65,
        outcome: {
          narrative: {
            id: 'Tiga puluh orang datang memasang headphone dan tersenyum mendengar suara tukang roti tahun 1997.',
            en: 'Thirty visitors slip on headphones and smile at the bell of a 1997 bread cart.',
          },
          statDeltas: { bond: 8, clarity: 6 },
          npcAffinityDeltas: { harun: 10, nadia: 6 },
          nextNodeId: 'c2_04_thin_week',
        },
      },
      {
        id: 'archive_quietly',
        label: { id: 'Digitalkan rapi di awan dan kirim salinannya kembali ke Pak Harun', en: 'Digitize cleanly and mail back a crisp backup copy' },
        impactHints: ['vitality', 'clarity'],
        baseCommunityShare: 0.35,
        outcome: {
          narrative: {
            id: 'Pak Harun menelepon malam itu dengan suara bergetar senang.',
            en: 'Pak Harun calls that evening beaming with relief.',
          },
          statDeltas: { clarity: 6, vitality: 4, bond: 4 },
          npcAffinityDeltas: { harun: 8 },
          nextNodeId: 'c2_04_thin_week',
        },
      },
    ],
  },

  c2_04_thin_week: {
    id: 'c2_04_thin_week',
    act: 2,
    chapter: { id: 'Babak II · Tanggal Tua', en: 'Chapter II · Thin Week' },
    age: 22,
    year: 2017,
    location: { id: 'Kamar Kos · Tanggal 24', en: 'Boarding Room · The 24th' },
    title: { id: 'Lima Menit Cair', en: 'Approved in Five Minutes' },
    atmosphere: 'crimson',
    speaker: { npcId: 'ibu', expression: 'worried' },
    allowGhostEcho: true,
    paragraphs: [
      {
        id: 'Minggu yang sama ketika uang semester adikmu jatuh tempo, layar laptop kerjamu mati total dan teknisi minta dua juta delapan ratus ribu.',
        en: 'The same week your younger sibling’s tuition comes due, your work laptop dies and the repair shop quotes 2.8 million rupiah.',
      },
      {
        id: 'Di ponselmu, iklan pinjaman daring menawarkan cair lima menit—bunga 0,4% per hari, tanpa perlu ada keluarga yang tahu. Di sebelah, ruang obrolan Om Hendra terbuka; ia cepat menolong tapi gemar mengungkit jasa saat Lebaran.',
        en: 'On screen, an instant online loan offers five-minute cash at 0.4% daily interest—no relatives told. Beside it sits Uncle Hendra’s chat; fast to wire, fond of reminding everyone at holiday dinners.',
      },
    ],
    choices: [
      {
        id: 'click_pinjol',
        label: { id: 'Klik pinjaman daring — selesaikan malam ini tanpa merepotkan keluarga', en: 'Tap the instant loan — solve tonight without asking family' },
        subtext: { id: 'Harga diri utuh malam ini, bunga berjalan tiap matahari terbit.', en: 'Pride intact tonight, interest compounding every sunrise.' },
        impactHints: ['fortune', 'vitality', 'clarity'],
        isPivotal: true,
        baseCommunityShare: 0.22,
        outcome: {
          narrative: {
            id: 'Uang masuk dalam empat menit setelah verifikasi KTP. Laptop menyala, kuliah aman—dan sebuah jam hitung mundur mulai berdetak di saku.',
            en: 'Cash lands in four minutes. Laptop boots, tuition clears—and a quiet meter begins ticking in your pocket.',
          },
          statDeltas: { fortune: -6, vitality: -8, clarity: -6 },
          flagMutations: [{ key: 'took_pinjol', value: true }],
          grantKeepsakeId: 'unspoken_debt',
          nextNodeId: 'c2_05_debt_0801',
        },
      },
      {
        id: 'ask_uncle_written',
        label: { id: 'Telan gengsi dan pinjam ke Om Hendra dengan jadwal cicilan tertulis', en: 'Swallow pride and ask Uncle Hendra with a written schedule' },
        subtext: { id: 'Canggung sebentar, bebas dari jerat bunga harian.', en: 'Awkward tonight, free from compounding traps.' },
        impactHints: ['bond', 'fortune', 'clarity'],
        isPivotal: true,
        baseCommunityShare: 0.48,
        outcome: {
          narrative: {
            id: 'Sepuluh menit kemudian transfer masuk dengan balasan singkat: "Oke. Nanti kalau sudah longgar."',
            en: 'Ten minutes later the wire lands with a terse note: "Done. Pay back when you breathe easier."',
          },
          statDeltas: { fortune: 4, clarity: 6, bond: -2 },
          npcAffinityDeltas: { ibu: 4 },
          flagMutations: [{ key: 'borrowed_family', value: true }, { key: 'refused_pinjol', value: true }],
          nextNodeId: 'c2_05_uncle_grace',
        },
      },
      {
        id: 'drain_stay_debt_free',
        label: { id: 'Kuras semua tabungan dan jual barang sekunder — jangan pernah berutang', en: 'Drain every spare rupiah and sell backup gear — zero debt' },
        subtext: { id: 'Dua minggu nasi dan tempe, tapi tidur bersih tanpa pengingat tagihan.', en: 'Rice and tempe for two weeks, zero 8 AM reminders.' },
        condition: { minStat: { fortune: 42 } },
        unlockBadge: { id: 'Cadangan Cukup', en: 'Sufficient Cushion' },
        badgeTone: 'mint',
        impactHints: ['clarity', 'vitality', 'fortune'],
        isPivotal: true,
        baseCommunityShare: 0.3,
        outcome: {
          narrative: {
            id: 'Saldo tersisa delapan puluh tujuh ribu rupiah. Perutmu agak lapar, tapi kepalamu jernih sekali menatap plafon.',
            en: 'Balance down to 87,000 rupiah. Slightly hungry, remarkably clear-headed.',
          },
          statDeltas: { fortune: -9, clarity: 10, vitality: 4 },
          flagMutations: [{ key: 'stayed_debt_free', value: true }, { key: 'refused_pinjol', value: true }],
          grantKeepsakeId: 'morning_no_alarm',
          nextNodeId: 'c2_05_clean_slate',
        },
      },
    ],
  },

  c2_05_debt_0801: {
    id: 'c2_05_debt_0801',
    act: 2,
    chapter: { id: 'Babak II · Pukul 08.01', en: 'Chapter II · 08:01 AM' },
    age: 23,
    year: 2018,
    location: { id: 'Halte TransJakarta · Pagi', en: 'Bus Stop · Morning' },
    title: { id: 'Notifikasi Setiap Pagi', en: 'Alerts Every Sunrise' },
    atmosphere: 'crimson',
    speaker: { npcId: 'tari', expression: 'worried' },
    paragraphs: [
      {
        id: 'Bunga harian tidak terdengar menakutkan di iklan sampai minggu keenam. Tari melihat tanganmu agak dingin saat ponsel bergetar pukul 08.01.',
        en: 'Daily interest sounds small in an ad until week six. Tari notices you flip your phone face-down at 8:01 AM sharp.',
      },
    ],
    choices: [
      {
        id: 'tell_tari_build_plan',
        label: { id: 'Akui ke Tari dan minta bantu susun rencana pelunasan cepat', en: 'Confide in Tari and draft an aggressive payoff schedule' },
        impactHints: ['clarity', 'bond'],
        baseCommunityShare: 0.6,
        outcome: {
          narrative: {
            id: 'Tari tidak menghakimi sedikit pun—ia langsung mencoret pos pengeluaran dan meminjamkan referensi proyek akhir pekan.',
            en: 'Tari passes zero judgment—she sketches a payoff ladder and refers a weekend contract.',
          },
          statDeltas: { clarity: 7, bond: 6 },
          npcAffinityDeltas: { tari: 10 },
          nextNodeId: 'c2_06_debt_choice',
        },
      },
      {
        id: 'hide_debt_quietly',
        label: { id: 'Simpan sendiri — kamu yang memulai, kamu yang menutupnya', en: 'Keep it private — you opened it, you’ll close it' },
        impactHints: ['vitality', 'clarity'],
        baseCommunityShare: 0.4,
        outcome: {
          narrative: {
            id: 'Kamu tersenyum datar dan mengganti topik ke jadwal rapat pagi.',
            en: 'You offer a flat smile and steer the chat back to morning deadlines.',
          },
          statDeltas: { vitality: -3, clarity: 2 },
          nextNodeId: 'c2_06_debt_choice',
        },
      },
    ],
  },

  c2_05_uncle_grace: {
    id: 'c2_05_uncle_grace',
    act: 2,
    chapter: { id: 'Babak II · Utang Budi', en: 'Chapter II · Borrowed Grace' },
    age: 23,
    year: 2018,
    location: { id: 'Rumah Om Hendra · Minggu', en: 'Uncle Hendra’s House · Sunday' },
    title: { id: 'Menutup Cicilan Sebelum Diminta', en: 'Closing the Ledger Early' },
    atmosphere: 'amber',
    speaker: { npcId: 'ibu', expression: 'happy' },
    paragraphs: [
      {
        id: 'Enam bulan menyisihkan gaji, amplop pelunasan terakhir akhirnya siap. Om Hendra menyinggung toko bahan bangunannya yang butuh bantuan katalog online.',
        en: 'Six disciplined months later, the final payment clears. Uncle Hendra mentions his hardware shop needs an online catalog.',
      },
    ],
    choices: [
      {
        id: 'help_catalog_weekend',
        label: { id: 'Luangkan dua akhir pekan bantu rapikan sistem tokonya', en: 'Spend two weekends modernizing his store catalog' },
        impactHints: ['bond', 'fortune', 'vitality'],
        baseCommunityShare: 0.56,
        outcome: {
          narrative: {
            id: 'Pesanan tokonya naik dua kali lipat. Ia memaksa memberi komisi kecil—dan tidak pernah mengungkit pinjaman lama lagi.',
            en: 'His orders double. He insists on a thank-you commission and treats you as an equal.',
          },
          statDeltas: { bond: 9, fortune: 7, vitality: -3 },
          flagMutations: [{ key: 'uncle_ally', value: true }],
          nextNodeId: 'c2_06_uncle_repay',
        },
      },
      {
        id: 'close_cleanly_equal',
        label: { id: 'Lunasi tuntas dengan terima kasih — jaga jarak tetap sehat', en: 'Settle in full with gratitude — keep clean boundaries' },
        impactHints: ['clarity', 'bond'],
        baseCommunityShare: 0.44,
        outcome: {
          narrative: {
            id: 'Om Hendra menepuk pundakmu. "Kamu tahu cara menepati omongan."',
            en: 'Uncle Hendra nods with respect. "You keep your word."',
          },
          statDeltas: { clarity: 7, bond: 5 },
          flagMutations: [{ key: 'uncle_respected', value: true }],
          nextNodeId: 'c2_06_uncle_repay',
        },
      },
    ],
  },

  c2_05_clean_slate: {
    id: 'c2_05_clean_slate',
    act: 2,
    chapter: { id: 'Babak II · Nol Utang', en: 'Chapter II · Clean Slate' },
    age: 23,
    year: 2018,
    location: { id: 'Teras Kos · Pukul 06.15', en: 'Porch · 06:15' },
    title: { id: 'Mengetahui Angka Cukup', en: 'Knowing Your Number for Enough' },
    atmosphere: 'sage',
    speaker: { npcId: 'raka', expression: 'happy' },
    paragraphs: [
      {
        id: 'Dua minggu hidup hemat ekstrem terlewati. Saat gaji berikutnya masuk, kamu tidak tergoda belanja balas dendam.',
        en: 'The two lean weeks pass cleanly. When payday arrives, you feel zero pull to revenge-spend.',
      },
    ],
    choices: [
      {
        id: 'automate_index_savings',
        label: { id: 'Otomatiskan tabungan & dana darurat setiap tanggal dua', en: 'Automate emergency and index transfers every second of the month' },
        impactHints: ['fortune', 'clarity'],
        baseCommunityShare: 0.54,
        outcome: {
          narrative: {
            id: 'Pelan-pelan, kecemasan tanggal tua menghilang dari kamus hidupmu.',
            en: 'Quietly, end-of-month dread exits your vocabulary.',
          },
          statDeltas: { fortune: 10, clarity: 5 },
          flagMutations: [{ key: 'financial_discipline', value: true }],
          nextNodeId: 'c2_06_enough_line',
        },
      },
      {
        id: 'minimalist_rule',
        label: { id: 'Catat garis batas kebutuhan dasarmu agar tak pernah mudah dibeli panik', en: 'Underline your true baseline cost so panic never bargains with your dignity' },
        impactHints: ['clarity', 'vitality'],
        baseCommunityShare: 0.46,
        outcome: {
          narrative: {
            id: 'Selama biaya hidupmu di bawah garis itu, tidak ada tawaran buruk yang bisa menguncimu.',
            en: 'As long as life sits beneath that line, no hollow offer can trap you.',
          },
          statDeltas: { clarity: 9, vitality: 6 },
          flagMutations: [{ key: 'grounded_living', value: true }],
          nextNodeId: 'c2_06_enough_line',
        },
      },
    ],
  },

  c2_06_debt_choice: {
    id: 'c2_06_debt_choice',
    act: 2,
    chapter: { id: 'Babak II · Memutus Rantai', en: 'Chapter II · Breaking the Chain' },
    age: 23,
    year: 2018,
    location: { id: 'Kamar Kos · Malam', en: 'Boarding Room · Night' },
    title: { id: 'Empat Bulan Keras atau Perpanjangan', en: 'Four Brutal Months or One Rollover' },
    atmosphere: 'crimson',
    speaker: { npcId: 'raka', expression: 'worried' },
    paragraphs: [
      {
        id: 'Kamu dihadapkan pada hitung-hitungan terakhir atas utang daring itu: korbankan seluruh akhir pekan selama empat bulan untuk melunasinya sampai nol, atau perpanjang sekali lagi.',
        en: 'Final math on the online loan: sacrifice every weekend for four months to kill it to zero, or roll the term over once more.',
      },
    ],
    choices: [
      {
        id: 'crush_debt_zero',
        label: { id: 'Korbankan semua akhir pekan — lunasi tuntas sampai nol', en: 'Trade every weekend — wipe the principal to zero' },
        impactHints: ['vitality', 'clarity', 'fortune'],
        baseCommunityShare: 0.7,
        outcome: {
          narrative: {
            id: 'Berat badanmu turun empat kilo, tapi malam aplikasi itu menampilkan "LUNAS", kamu menghapusnya dan menarik napas panjang di lantai kamar.',
            en: 'You drop four kilos, and the night the screen reads "SETTLED", you uninstall it and sit quietly on the cool tile.',
          },
          statDeltas: { vitality: -8, clarity: 10, fortune: 8 },
          flagMutations: [{ key: 'paid_off_pinjol', value: true }],
          nextNodeId: 'c2_07_menteng_rain',
        },
      },
      {
        id: 'roll_term_again',
        label: { id: 'Perpanjang sekali lagi demi menjaga performa kerja utamamu', en: 'Roll over once more to keep your weekday energy intact' },
        impactHints: ['fortune', 'clarity'],
        baseCommunityShare: 0.3,
        outcome: {
          narrative: {
            id: 'Lega seminggu ini—tapi bayangan cicilan itu akan mengejarmu hingga akhir dua puluhan.',
            en: 'Relief for one week—while the shadow stretches into your late twenties.',
          },
          statDeltas: { fortune: -11, clarity: -6, vitality: -4 },
          flagMutations: [{ key: 'debt_spiraled', value: true }],
          nextNodeId: 'c2_07_menteng_rain',
        },
      },
    ],
  },

  c2_06_uncle_repay: {
    id: 'c2_06_uncle_repay',
    act: 2,
    chapter: { id: 'Babak II · Berita Rumah', en: 'Chapter II · Word From Home' },
    age: 23,
    year: 2018,
    location: { id: 'Teras Rumah · Sore', en: 'Porch · Late Afternoon' },
    title: { id: 'Kabar Adik Lulus Semester', en: 'Your Sibling’s Semester Clears' },
    atmosphere: 'amber',
    speaker: { npcId: 'ayah', expression: 'happy' },
    paragraphs: [
      {
        id: 'Ayah mengirim foto kartu hasil studi adikmu yang nilainya bersih semua. Untuk pertama kalinya kamu merasa benar-benar bisa menopang orang lain tanpa hancur sendiri.',
        en: 'Your father sends a photo of your sibling’s clean semester grades. For the first time, supporting someone else doesn’t break your own footing.',
      },
    ],
    choices: [
      {
        id: 'treat_family_dinner',
        label: { id: 'Traktir makan malam keluarga sederhana dan simpan sisanya', en: 'Host a simple family dinner and tuck the rest away' },
        impactHints: ['bond', 'vitality'],
        baseCommunityShare: 0.72,
        outcome: {
          narrative: {
            id: 'Sate kambing dan teh hangat di meja plastik terasa lebih mewah dari restoran lantai atas mana pun.',
            en: 'Street satay and hot tea at the porch table beat any fortieth-floor dining room.',
          },
          statDeltas: { bond: 7, vitality: 5, fortune: -2 },
          npcAffinityDeltas: { ayah: 6, ibu: 6 },
          nextNodeId: 'c2_07_menteng_rain',
        },
      },
      {
        id: 'save_all_surplus',
        label: { id: 'Simpan penuh ke tabungan rumah depan', en: 'Save every rupiah toward your future independence' },
        impactHints: ['fortune', 'clarity'],
        baseCommunityShare: 0.28,
        outcome: {
          narrative: {
            id: 'Angka tabunganmu naik stabil, membawa rasa aman yang tenang.',
            en: 'Your reserve ticks upward steadily.',
          },
          statDeltas: { fortune: 6, clarity: 4 },
          nextNodeId: 'c2_07_menteng_rain',
        },
      },
    ],
  },

  c2_06_enough_line: {
    id: 'c2_06_enough_line',
    act: 2,
    chapter: { id: 'Babak II · Pesan Tak Terduga', en: 'Chapter II · Unexpected Text' },
    age: 23,
    year: 2018,
    location: { id: 'Kedai Buku Menteng', en: 'Menteng Bookshop' },
    title: { id: 'Kabar dari Nama Lama', en: 'A Ping From an Old Name' },
    atmosphere: 'sage',
    speaker: { npcId: 'nadia', expression: 'happy' },
    paragraphs: [
      {
        id: 'Sebuah pesan singkat muncul di ponselmu setelah lama tak bertatap muka: "Lagi di Jakarta minggu ini. Kopi di Menteng besok sore?" — Nadia.',
        en: 'A brief text pops up after long months apart: "In Jakarta this week. Coffee in Menteng tomorrow?" — Nadia.',
      },
    ],
    choices: [
      {
        id: 'say_yes_warmly',
        label: { id: 'Kosongkan sore besok dan balas cepat tanpa pura-pura sibuk', en: 'Clear tomorrow afternoon and reply without pretending to be busy' },
        impactHints: ['bond', 'vitality'],
        baseCommunityShare: 0.76,
        outcome: {
          narrative: {
            id: 'Tanda titik tiga langsung muncul—dan senyum kecil ikut mampir ke wajahmu.',
            en: 'Typing dots appear immediately, and an easy smile finds your mouth.',
          },
          statDeltas: { bond: 6, vitality: 4 },
          npcAffinityDeltas: { nadia: 6 },
          nextNodeId: 'c2_07_menteng_rain',
        },
      },
      {
        id: 'go_with_steady_guard',
        label: { id: 'Setuju bertemu sebentar di sela jadwal kerja', en: 'Agree to a brief coffee between afternoon meetings' },
        impactHints: ['clarity'],
        baseCommunityShare: 0.24,
        outcome: {
          narrative: {
            id: 'Kamu datang tepat waktu dengan pikiran tenang dan tanpa ekspektasi berlebih.',
            en: 'You arrive on the dot—steady and unhurried.',
          },
          statDeltas: { clarity: 5 },
          nextNodeId: 'c2_07_menteng_rain',
        },
      },
    ],
  },

  c2_07_menteng_rain: {
    id: 'c2_07_menteng_rain',
    act: 2,
    chapter: { id: 'Babak II · Kopi Sore Menteng', en: 'Chapter II · Menteng Rain' },
    age: 24,
    year: 2019,
    location: { id: 'Kedai Kopi Menteng · Hujan', en: 'Menteng Café · Rain' },
    title: { id: 'Payung Lipat dan Tiket Melbourne', en: 'Folding Umbrella and Melbourne' },
    atmosphere: 'amber',
    speaker: { npcId: 'nadia', expression: 'happy' },
    allowGhostEcho: true,
    paragraphs: [
      {
        id: 'Pintu berlonceng kayu terbuka; Nadia masuk sambil mengibaskan payung lipat biru. Enam tahun mengubah potongan rambutnya, bukan caranya tertawa.',
        en: 'The wooden door chimes; Nadia walks in shaking a blue folding umbrella. Six years changed her haircut, not her laugh.',
      },
      {
        id: 'Di cangkir kedua, ia menggeser map tipis: residensi kuratorial dua tahun di Melbourne musim semi depan. "Sudah sejauh ini," katanya pelan, "aku masih penasaran apakah kamu pernah membayangkan pergi bareng—atau rumahmu selalu di sini."',
        en: 'Over second cups she slides a slim folder across: a two-year curatorial residency in Melbourne next spring. "All these years on," she asks softly, "do you ever picture building a life alongside mine—or do your roots stay here?"',
      },
    ],
    callbacks: [
      {
        id: 'cb_c2_promised',
        condition: { requiredFlags: { promised_nadia: true } },
        callbackLabel: { id: 'Gema Stasiun Tugu (6 Tahun Lalu)', en: 'Tugu Station Echo (6 Years Ago)' },
        text: {
          id: 'Ia mengetuk tepi cangkir. "Kita lumayan setia lho—enam tahun masih ingat janji Peron 2."',
          en: 'She taps the saucer. "We held up well—six years still remembering Platform 2."',
        },
      },
      {
        id: 'cb_c2_froze',
        condition: { requiredFlags: { froze_at_station: true } },
        callbackLabel: { id: 'Gema Stasiun Tugu (6 Tahun Lalu)', en: 'Tugu Station Echo (6 Years Ago)' },
        text: {
          id: '"Dulu pintu kereta keburu nutup sebelum kamu sempat ngomong," katanya setengah bercanda. "Sekarang nggak ada peluit."',
          en: '"Last time the train doors cut you off," she teases gently. "No whistle today."',
        },
      },
    ],
    choices: [
      {
        id: 'try_with_nadia',
        label: { id: '"Kalau ada cara kita jalan bareng—bahkan lintas jarak—aku mau coba sungguh-sungguh."', en: '"If there’s a way to build this together—even across oceans—I want to try."' },
        subtext: { id: 'Membuka kemungkinan besar bersama risiko patah yang nyata.', en: 'Opens a shared future alongside real vulnerability.' },
        impactHints: ['bond', 'clarity'],
        isPivotal: true,
        baseCommunityShare: 0.44,
        outcome: {
          narrative: {
            id: 'Nadia meraih jemarimu di dekat sendok kopi. Tak ada janji muluk kali ini—hanya kesepakatan jujur untuk mencoba.',
            en: 'Nadia rests her hand over yours beside the spoons. No grand vows—just a clear decision to try.',
          },
          statDeltas: { bond: 12, vitality: 4, clarity: 2 },
          npcAffinityDeltas: { nadia: 16 },
          npcReaction: { npcId: 'nadia', expression: 'happy' },
          flagMutations: [{ key: 'chose_nadia', value: true }, { key: 'nadia_bond', increment: 2 }],
          nextNodeId: 'c2_08_after_menteng',
        },
      },
      {
        id: 'release_nadia_kindly',
        label: { id: '"Pergilah, Nad. Aku masih punya urusan yang belum tuntas di sini."', en: '"Go, Nad. I still have unfinished ground here—don’t wait on my pace."' },
        subtext: { id: 'Melepas orang yang tepat di jam yang belum sejajar.', en: 'Releasing the right person at an unaligned hour.' },
        impactHints: ['clarity', 'bond', 'fortune'],
        isPivotal: true,
        baseCommunityShare: 0.32,
        outcome: {
          narrative: {
            id: 'Nadia tersenyum tipis—tenang seperti menutup jendela sebelum hujan. Kalian berpisah di bawah kanopi tanpa menoleh dua kali.',
            en: 'Nadia offers a quiet smile and parts beneath the awning without looking back twice.',
          },
          statDeltas: { clarity: 8, fortune: 4, bond: -7 },
          npcAffinityDeltas: { nadia: -6 },
          npcReaction: { npcId: 'nadia', expression: 'sad' },
          flagMutations: [{ key: 'let_nadia_go', value: true }],
          nextNodeId: 'c2_08_after_menteng',
        },
      },
      {
        id: 'show_unstamped_letter',
        label: { id: 'Letakkan Surat Tanpa Prangko dari Stasiun Tugu di atas piring kecil', en: 'Lay the Unstamped Letter from Tugu Station on the saucer' },
        subtext: { id: 'Terbuka karena kamu menyimpan salinan surat enam tahun lalu.', en: 'Unlocked by carrying your six-year-old draft.' },
        condition: { requiredKeepsakes: ['unstamped_letter'] },
        unlockBadge: { id: 'Surat Tanpa Prangko', en: 'Unstamped Letter' },
        badgeTone: 'coral',
        impactHints: ['bond', 'clarity'],
        isPivotal: true,
        baseCommunityShare: 0.24,
        outcome: {
          narrative: {
            id: 'Nadia membacanya pelan. "Kamu simpan ini enam tahun?" Suaranya bergetar hangat. "Kali ini kita pakai prangko beneran."',
            en: 'Nadia traces the faded pencil edits. "Six years?" Her voice catches warmly. "This time we use real stamps."',
          },
          statDeltas: { bond: 16, clarity: 6, vitality: 4 },
          npcAffinityDeltas: { nadia: 22 },
          npcReaction: { npcId: 'nadia', expression: 'happy' },
          flagMutations: [{ key: 'revealed_letter', value: true }, { key: 'chose_nadia', value: true }, { key: 'nadia_bond', increment: 3 }],
          nextNodeId: 'c2_08_after_menteng',
        },
      },
    ],
  },

  c2_08_after_menteng: {
    id: 'c2_08_after_menteng',
    act: 2,
    chapter: { id: 'Babak II · Usai Hujan', en: 'Chapter II · After the Rain' },
    age: 24,
    year: 2019,
    location: { id: 'Trotoar Menteng · Pukul 20.40', en: 'Menteng Sidewalk · 20:40' },
    title: { id: 'Jalan Pulang yang Lebih Panjang', en: 'The Longer Way Home' },
    atmosphere: 'indigo',
    speaker: { npcId: 'nadia', expression: 'neutral' },
    paragraphs: [
      {
        id: 'Hujan tinggal gerimis tipis. Kamu memutuskan apakah langsung pulang naik KRL terakhir atau mampir ke kantor menyelesaikan tumpukan tinjauan kerja sebelum besok.',
        en: 'Rain eases to mist. You decide whether to catch the last commuter train home or swing by the desk to clear tomorrow’s stack.',
      },
    ],
    choices: [
      {
        id: 'catch_last_krl',
        label: { id: 'Naik KRL terakhir — biarkan malam ini meresap tanpa layar laptop', en: 'Catch the last commuter train — let tonight settle without screens' },
        impactHints: ['vitality', 'bond'],
        baseCommunityShare: 0.62,
        outcome: {
          narrative: {
            id: 'Kamu melangkah ke stasiun Cikini sambil menghirup bau tanah basah.',
            en: 'You walk toward Cikini station breathing wet asphalt air.',
          },
          statDeltas: { vitality: 5 },
          nextNodeId: 'c2_09_last_krl',
        },
      },
      {
        id: 'stop_by_office_late',
        label: { id: 'Mampir kantor sebentar — ada berkas kontrak besar yang diminta besok pagi', en: 'Swing by the office — a major contract file sits due at 9 AM' },
        impactHints: ['fortune', 'clarity'],
        baseCommunityShare: 0.38,
        outcome: {
          narrative: {
            id: 'Lampu lantai kerja masih menyala redup; hanya Tari yang masih duduk di sudut ruangan.',
            en: 'Floor lamps glow dim; only Tari remains at the corner desk.',
          },
          statDeltas: { fortune: 5, vitality: -3 },
          nextNodeId: 'c2_09_late_pantry',
        },
      },
    ],
  },

  c2_09_last_krl: {
    id: 'c2_09_last_krl',
    act: 2,
    chapter: { id: 'Babak II · KRL Terakhir', en: 'Chapter II · The Last Train' },
    age: 25,
    year: 2020,
    location: { id: 'Jalur Bogor · Pukul 23.18', en: 'Bogor Line · 23:18' },
    title: { id: 'Berhenti di Antara Dua Stasiun', en: 'Stalled Between Stations' },
    atmosphere: 'indigo',
    speaker: { npcId: 'ayah', expression: 'neutral', caption: { id: 'Mengingatkanmu pada rumah.', en: 'Reminds you of home.' } },
    paragraphs: [
      {
        id: 'Kereta tertahan gangguan sinyal badai. Di sebelahmu, seorang bapak berjaket kusam tertidur memeluk tas perkakas—persis cara Ayahmu duduk setiap pulang servis. Ponselnya meluncur jatuh ke lantai.',
        en: 'Storm signals halt the train. Beside you, an older craftsman nods off clutching a canvas tool bag—just like your father. His phone slips to the wet floor.',
      },
    ],
    choices: [
      {
        id: 'help_craftsman_call_dad',
        label: { id: 'Ambilkan ponselnya, tawarkan air mineral, lalu telepon Ayah begitu sampai kos', en: 'Return his phone, offer water, and call your father the moment you get home' },
        impactHints: ['bond', 'vitality'],
        baseCommunityShare: 0.72,
        outcome: {
          narrative: {
            id: 'Kalian mengobrol dua puluh menit soal biaya sekolah dan kesehatan. Sesampainya di kamar, kamu menelepon Ayah walau sudah hampir tengah malam.',
            en: 'You talk twenty minutes about school fees and aging knees. Reaching your room, you call your father even near midnight.',
          },
          statDeltas: { bond: 8, vitality: 5, clarity: 4 },
          npcAffinityDeltas: { ayah: 10 },
          flagMutations: [{ key: 'called_father_early', value: true }],
          grantKeepsakeId: 'midnight_krl',
          nextNodeId: 'c3_01_appendix_c',
        },
      },
      {
        id: 'place_phone_gently',
        label: { id: 'Letakkan ponselnya pelan di samping tasnya tanpa membangunkan tidurnya', en: 'Set the phone gently beside his bag without waking him' },
        impactHints: ['clarity', 'vitality'],
        baseCommunityShare: 0.28,
        outcome: {
          narrative: {
            id: 'Kadang tidur lima belas menit lebih berharga dari basa-basi.',
            en: 'Sometimes fifteen unbroken minutes of rest matter more than conversation.',
          },
          statDeltas: { clarity: 6, vitality: 4 },
          nextNodeId: 'c3_01_appendix_c',
        },
      },
    ],
  },

  c2_09_late_pantry: {
    id: 'c2_09_late_pantry',
    act: 2,
    chapter: { id: 'Babak II · Berkas Tengah Malam', en: 'Chapter II · Midnight Draft' },
    age: 25,
    year: 2020,
    location: { id: 'Ruang Kerja · Pukul 22.50', en: 'Office Floor · 22:50' },
    title: { id: 'Halaman Lampiran yang Dilipat', en: 'The Folded Appendix' },
    atmosphere: 'crimson',
    speaker: { npcId: 'tari', expression: 'worried' },
    paragraphs: [
      {
        id: 'Tari menunjuk baris kecil di draf kontrak proyek tahun depan. "Ini bakal mendarat di mejamu untuk tanda tangan. Pikirkan sekarang, bukan pas semua mata melihat."',
        en: 'Tari taps a footnote in next year’s draft contract. "This is landing on your desk for sign-off. Decide where your line sits before the room watches."',
      },
    ],
    choices: [
      {
        id: 'photograph_draft_clause',
        label: { id: 'Catat pasal janggal itu rapi — terima kasih atas peringatannya', en: 'Log the clause cleanly — thank her for the heads-up' },
        impactHints: ['clarity', 'bond'],
        baseCommunityShare: 0.74,
        outcome: {
          narrative: {
            id: 'Tari menutup laptopnya dan kalian pulang bareng menyusuri trotoar Sudirman yang lengang.',
            en: 'Tari closes her laptop and you walk down quiet Sudirman sidewalks side by side.',
          },
          statDeltas: { clarity: 8, bond: 5 },
          npcAffinityDeltas: { tari: 10 },
          flagMutations: [{ key: 'early_audit_clue', value: true }],
          nextNodeId: 'c3_01_appendix_c',
        },
      },
      {
        id: 'dismiss_draft_wait',
        label: { id: 'Tunggu versi final minggu depan — mungkin legal akan merapikannya sendiri', en: 'Wait for legal’s final pass next week' },
        impactHints: ['fortune'],
        baseCommunityShare: 0.26,
        outcome: {
          narrative: {
            id: 'Sayangnya, minggu depan pasalnya justru dibungkus dengan bahasa yang lebih halus.',
            en: 'Unfortunately, by next week the wording only gets smoother.',
          },
          statDeltas: { fortune: 4, clarity: -2 },
          nextNodeId: 'c3_01_appendix_c',
        },
      },
    ],
  },
};
