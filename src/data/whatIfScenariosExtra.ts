import { Scenario } from '@/types/story';

export const WHATIF_CAFE_LEASE: Scenario = {
  id: 'whatif-cafe-lease',
  mode: 'whatif',
  title: { id: 'Kontrak Kafe Terakhir', en: 'The Last Café Lease' },
  subtitle: {
    id: 'Kemang · Sewa Naik 2x · 48 Jam Menentukan Nasib 6 Barista',
    en: 'Kemang · Rent Doubled · 48 Hours for 6 Baristas',
  },
  tagline: {
    id: 'Kedai kopi kecil yang kamu bangun dari nol mendadak ditawar jaringan besar tepat saat pemilik gedung menaikkan sewa dua kali lipat.',
    en: 'The neighborhood coffee shop you built from scratch receives a franchise buyout the exact week your landlord doubles the rent.',
  },
  durationLabel: { id: '5 Menit · 3 Akhir', en: '5 Min · 3 Endings' },
  twistLabel: {
    id: 'Aturan Khusus: Keputusan Bisnis, Loyalitas Tim & Cek Negosiasi',
    en: 'Twist: Team Loyalty vs. Franchise Capital',
  },
  atmosphere: 'amber',
  initialStats: { vitality: 54, clarity: 60, bond: 64, fortune: 46 },
  startNodeId: 'cf_01_notice',
  keepsakes: {
    cf_roast_log: {
      id: 'cf_roast_log',
      category: 'keepsake',
      name: { id: 'Buku Sangrai Tahun Pertama', en: 'Year-One Roast Ledger' },
      description: {
        id: 'Catatan suhu dan racikan kopi susu yang dulu bikin antrean pertama di depan ruko.',
        en: 'Temperature logs and house espresso recipes that drew your very first morning line.',
      },
      originTag: { id: 'Kedai Senja · Kemang', en: 'Senja Coffee · Kemang' },
      icon: 'coffee',
    },
  },
  nodes: {
    cf_01_notice: {
      id: 'cf_01_notice',
      act: 1,
      chapter: { id: 'Hari 1 · Surat Perpanjangan', en: 'Day 1 · Lease Notice' },
      location: { id: 'Meja Bar · Pukul 06.45', en: 'Espresso Bar · 06:45' },
      title: { id: 'Dua Amplop di Atas Mesin Espresso', en: 'Two Envelopes on the Espresso Bar' },
      atmosphere: 'amber',
      allowGhostEcho: true,
      paragraphs: [
        {
          id: 'Pagi sebelum pintu dibuka, dua amplop tergeletak di samping gelas keramik. Pertama: surat kenaikan sewa dari pemilik gedung sebesar 95% mulai bulan depan. Kedua: penawaran akuisisi merek dari grup kafe nasional yang berjanji menampung seluruh kru—dengan syarat resep dan nama kedai berubah total.',
          en: 'Before unlocking the door, two envelopes sit beside the espresso cups. First: a 95% rent hike starting next month. Second: a national chain buyout promising to absorb your six baristas—provided the house name and recipes become corporate property.',
        },
      ],
      choices: [
        {
          id: 'pitch_crowd_membership',
          label: { id: 'Kumpulkan pelanggan tetap dan tawarkan kartu keanggotaan prabayar setahun untuk pindah ke ruko gang', en: 'Rally regulars around prepaid annual cards to fund a move to a quieter alley shop' },
          subtext: { id: 'Berisiko kalau pelanggan enggan pindah alamat, tapi kedai tetap utuh milik kalian.', en: 'Risky if regulars drift, yet the shop stays 100% yours.' },
          impactHints: ['bond', 'fortune'],
          isPivotal: true,
          baseCommunityShare: 0.48,
          riskCheck: {
            stat: 'bond',
            baseChance: 0.56,
            statWeight: 0.006,
            successLabel: { id: '140 pelanggan setia langsung ikut patungan', en: '140 regulars back the move on day one' },
            failureLabel: { id: 'Dana terkumpul baru setengah dari sewa baru', en: 'Only half the moving deposit raised' },
            onSuccess: {
              narrative: {
                id: 'Dalam dua puluh empat jam, toples kaca di kasir dan tautan prabayar memenuhi target pindah ruko—lengkap dengan daftar nama pelanggan yang ikut mengecat dinding.',
                en: 'Within 24 hours, prepaid cards clear the entire moving deposit—with twenty regulars volunteering to paint the new walls.',
              },
              statDeltas: { bond: 14, fortune: 10 },
              grantKeepsakeId: 'cf_roast_log',
              nextNodeId: 'cf_02_barista_table',
            },
            onFailure: {
              narrative: {
                id: 'Dukungan hangat mengalir, tapi secara angka kalian masih kurang separuh uang muka. Kamu harus mencari rencana tambahan malam ini.',
                en: 'Warm words pour in, yet the ledger sits halfway short of the deposit. Tonight demands a sharper move.',
              },
              statDeltas: { bond: 8, fortune: -4, clarity: 4 },
              grantKeepsakeId: 'cf_roast_log',
              nextNodeId: 'cf_02_barista_table',
            },
          },
        },
        {
          id: 'negotiate_franchise_terms',
          label: { id: 'Buka meja negosiasi dengan grup kafe — minta 20% saham bagi kru dan kendali mutu sangrai', en: 'Sit with the chain buyers — demand 20% crew equity and roasting control' },
          subtext: { id: 'Mencoba menyelamatkan gaji kru tanpa menyerahkan seluruh jiwa kedai.', en: 'Protects crew paychecks while fighting to keep the craft alive.' },
          impactHints: ['fortune', 'clarity'],
          isPivotal: true,
          baseCommunityShare: 0.52,
          outcome: {
            narrative: {
              id: 'Perwakilan grup terkejut melihat kamu datang membawa daftar nama enam barista lengkap dengan klausul kontrak tetap mereka.',
              en: 'The buyers blink as you slide across six baristas’ permanent-contract terms before touching the valuation page.',
            },
            statDeltas: { clarity: 6, fortune: 8 },
            flagMutations: [{ key: 'cf_negotiated_chain', value: true }],
            grantKeepsakeId: 'cf_roast_log',
            nextNodeId: 'cf_02_barista_table',
          },
        },
      ],
    },
    cf_02_barista_table: {
      id: 'cf_02_barista_table',
      act: 2,
      chapter: { id: 'Hari 2 · Rapat Kru', en: 'Day 2 · Crew Table' },
      location: { id: 'Kedai Senja · 22.10', en: 'Senja Coffee · 22:10' },
      title: { id: 'Suara Enam Apron Hijau', en: 'Six Green Aprons' },
      atmosphere: 'sage',
      paragraphs: [
        {
          id: 'Pintu ditutup. Enam baristamu duduk melingkar di meja kayu panjang. Dua dari mereka baru saja punya anak kecil dan butuh kepastian gaji; empat lainnya berkata mereka mau ikut pindah ke gang sempit asalkan ruang hangat ini tidak berubah jadi gerai seragam.',
          en: 'Doors locked, your six baristas gather around the long timber table. Two have young kids and quietly need steady payroll; four say they’ll follow you down a narrower alley if it keeps the soul intact.',
        },
      ],
      choices: [
        {
          id: 'move_alley_coop',
          label: { id: 'Pindah ke ruko gang lebih murah dan ubah kedai jadi koperasi bagi hasil kru', en: 'Relocate to the quiet alley shop and convert into a crew profit-sharing co-op' },
          subtext: { id: 'Skala lebih kecil, margin bersih lebih sehat, setiap barista jadi pemilik bersama.', en: 'Smaller footprint, healthier margins, every barista holds a real stake.' },
          impactHints: ['bond', 'clarity'],
          isPivotal: true,
          baseCommunityShare: 0.44,
          outcome: {
            narrative: {
              id: 'Keenamnya menandatangani papan kayu nama kedai baru di bawah lampu kuning.',
              en: 'All six sign the back of the wooden storefront sign beneath warm bulbs.',
            },
            statDeltas: { bond: 14, vitality: 6, fortune: 2 },
            nextNodeId: 'ending:cf_end_alley_coop',
          },
        },
        {
          id: 'close_hybrid_deal',
          label: { id: 'Tutup kesepakatan lisensi dengan grup besar — gaji kru naik dan kamu bangun roastery independen', en: 'Close the brand licensing deal — crew gets security while you launch an independent roastery' },
          subtext: { id: 'Melepas ruko Kemang agar tak seorang pun kehilangan dapur mereka.', en: 'Lets the corner shop go so every household stays safe.' },
          impactHints: ['fortune', 'vitality'],
          isPivotal: true,
          baseCommunityShare: 0.34,
          outcome: {
            narrative: {
              id: 'Hari terakhir di Kemang ditutup dengan ratusan cangkir gratis dan pelukan tulus tanpa utang.',
              en: 'Closing day in Kemang pours free cups for regulars and leaves zero unpaid debts.',
            },
            statDeltas: { fortune: 18, clarity: 6 },
            nextNodeId: 'ending:cf_end_roastery',
          },
        },
        {
          id: 'split_two_paths',
          label: { id: 'Rekomendasikan dua kru senior ke grup besar dengan paket terbaik, lalu buka kedai mini berlima di gang', en: 'Place the two parents into high-pay roles with your blessing, and reopen lean in the alley' },
          subtext: { id: 'Tidak memaksa semua orang memilih mimpi yang sama.', en: 'Refuses to force six lives into one single dream.' },
          impactHints: ['clarity', 'bond', 'fortune'],
          isPivotal: true,
          baseCommunityShare: 0.22,
          outcome: {
            narrative: {
              id: 'Tidak ada yang merasa ditinggalkan—setiap orang melangkah ke meja yang sesuai musim hidupnya.',
              en: 'Nobody leaves feeling betrayed—every person lands where their season needs them.',
            },
            statDeltas: { clarity: 12, bond: 10, fortune: 6 },
            nextNodeId: 'ending:cf_end_graceful_split',
          },
        },
      ],
    },
  },
  endings: {
    cf_end_alley_coop: {
      id: 'cf_end_alley_coop',
      code: 'CAF-01',
      title: { id: 'Kedai Gang yang Dimiliki Bersama', en: 'The Co-Op in the Quiet Alley' },
      archetype: { id: 'Penjaga Dapur Kolektif', en: 'Steward of Shared Tables' },
      archetypeSubtitle: {
        id: 'Lebih kecil dari jalan utama, tapi setiap cangkir diseduh oleh orang-orang yang ikut memiliki atapnya.',
        en: 'Tucked off the main road, yet every cup is poured by co-owners of the roof.',
      },
      atmosphere: 'sage',
      quote: {
        id: 'Kedai terbaik tidak butuh papan neon terbesar—cukup aroma kopi yang diingat kakimu saat hujan.',
        en: 'The best café doesn’t need the loudest neon—just a scent your feet remember in the rain.',
      },
      epilogue: [
        {
          id: 'Enam bulan di ruko gang baru, antrean pagi kembali memanjang dan seluruh kru membawa pulang bagi hasil kuartal pertama dengan mata berbinar.',
          en: 'Six months down the alley, morning lines wrap the tree outside and every barista takes home their first co-op dividend.',
        },
      ],
      rarityFallback: 41.2,
      priority: 1,
      unlockHint: {
        id: 'Pindah ke ruko gang dan ubah kedai menjadi koperasi bagi hasil kru.',
        en: 'Relocate off the main avenue and build a barista co-op.',
      },
    },
    cf_end_roastery: {
      id: 'cf_end_roastery',
      code: 'CAF-02',
      title: { id: 'Ruang Sangrai di Belakang Layar', en: 'Roastery Behind the Curtain' },
      archetype: { id: 'Peracik yang Strategis', en: 'Strategic Craftsperson' },
      archetypeSubtitle: {
        id: 'Kamu memilih melepas etalase mahal demi melindungi tim dan memperdalam keahlian bijimu.',
        en: 'You traded prime storefront rent for team stability and deeper craft.',
      },
      atmosphere: 'amber',
      quote: {
        id: 'Kadang melepaskan papan nama adalah cara menyelamatkan rasa di dalam cangkir.',
        en: 'Sometimes letting go of the awning saves what actually lives in the cup.',
      },
      epilogue: [
        {
          id: 'Mesin sangrai barumu kini memasok sebelas kedai independen di tiga kota—sementara kru lamamu melesat menjadi kepala pelatihan di tempat baru mereka.',
          en: 'Your new roaster supplies eleven indie shops across three cities while your former crew leads training programs.',
        },
      ],
      rarityFallback: 34.8,
      priority: 2,
      unlockHint: {
        id: 'Tutup kesepakatan lisensi dengan perlindungan penuh bagi tim lalu dirikan roastery.',
        en: 'Close the brand deal with crew safeguards and open an independent roastery.',
      },
    },
    cf_end_graceful_split: {
      id: 'cf_end_graceful_split',
      code: 'CAF-03',
      title: { id: 'Dua Arah, Satu Resep', en: 'Two Roads, One House Blend' },
      archetype: { id: 'Pemimpin Tanpa Paksaan', en: 'Leader Without Possessiveness' },
      archetypeSubtitle: {
        id: 'Kamu memberi setiap orang ruang untuk memilih stabilitas atau petualangan tanpa rasa bersalah.',
        en: 'You let every teammate choose security or adventure without guilt.',
      },
      atmosphere: 'indigo',
      quote: {
        id: 'Loyalitas sejati bukan menahan orang tetap di ruangan yang sama, melainkan ikut berbahagia saat mereka tumbuh.',
        en: 'True loyalty never traps everyone in one room—it cheers when each person lands well.',
      },
      epilogue: [
        {
          id: 'Setiap Minggu sore, dua mantan baristamu tetap mampir ke kedai gang baru membawa anak-anak mereka untuk segelas cokelat hangat.',
          en: 'Every Sunday afternoon both former baristas still drop by the alley shop with their kids for warm cocoa.',
        },
      ],
      rarityFallback: 24.0,
      priority: 3,
      unlockHint: {
        id: 'Bantu sebagian kru masuk ke jalur stabil dan lanjutkan kedai mini bagi yang memilih bertahan.',
        en: 'Place the parents into secure roles while reopening small with the remaining crew.',
      },
    },
  },
};

export const WHATIF_2036_LETTER: Scenario = {
  id: 'whatif-2036-letter',
  mode: 'whatif',
  title: { id: 'Surat dari Tahun 2036', en: 'Letter From 2036' },
  subtitle: {
    id: '2026 · Email Terjadwal Misterius · Tiga Peringatan Nyata',
    en: '2026 · Scheduled Future Email · Three Real Warnings',
  },
  tagline: {
    id: 'Sebuah surat digital bertanda tangan dirimu sendiri dari sepuluh tahun depan masuk ke kotak masukmu—memperingatkan satu keputusan yang akan kamu buat malam ini.',
    en: 'An email signed by your own hand arrives ten years early—warning against a decision waiting on your desk tonight.',
  },
  durationLabel: { id: '5 Menit · 3 Akhir', en: '5 Min · 3 Endings' },
  twistLabel: {
    id: 'Aturan Khusus: Paradoks Pilihan & Uji Intuisi Berwaktu',
    en: 'Twist: Temporal Paradox & Timed Intuition',
  },
  atmosphere: 'indigo',
  initialStats: { vitality: 58, clarity: 62, bond: 56, fortune: 56 },
  startNodeId: 'lt_01_inbox',
  keepsakes: {
    lt_time_hash: {
      id: 'lt_time_hash',
      category: 'memory',
      name: { id: 'Cap Waktu 2036-12-13', en: 'Timestamp 2036-12-13' },
      description: {
        id: 'Baris teks kecil yang menyebut kebiasaan rahasia yang cuma kamu sendiri tahu.',
        en: 'A single footer note mentioning a private habit nobody else alive knows.',
      },
      originTag: { id: 'Kotak Masuk · 23.10', en: 'Inbox · 23:10' },
      icon: 'mail',
    },
  },
  nodes: {
    lt_01_inbox: {
      id: 'lt_01_inbox',
      act: 1,
      chapter: { id: 'Pukul 23.10 · Kotak Masuk', en: '23:10 · Inbox' },
      location: { id: 'Meja Belajar · Hujan Ringan', en: 'Study Desk · Soft Rain' },
      title: { id: 'Peringatan yang Hanya Kamu Tahu Sandinya', en: 'A Warning Signed With Your Secret Habit' },
      atmosphere: 'indigo',
      allowGhostEcho: true,
      paragraphs: [
        {
          id: 'Subjeknya singkat: "JANGAN TANDA TANGANI KONTRAK BESOK." Isinya menyebut bekas luka kecil di ibu jari kirimu dan tanggal kamu menangis di belakang kampus—hal yang tak pernah kamu tulis di mana pun.',
          en: 'The subject line reads: "DO NOT SIGN TOMORROW." Inside it names the tiny scar on your left thumb and the afternoon you cried behind campus—details you never typed anywhere.',
        },
        {
          id: 'Di sebelah laptop, kontrak pindah kerja bergaji dua kali lipat ke luar negeri menunggu tanda tangan besok pukul sembilan. Surat itu mengeklaim bahwa mengambilnya akan membuatmu kehilangan dua tahun terakhir bersama orang paling kamu sayangi.',
          en: 'Beside your laptop sits an overseas offer doubling your pay, due at 9 AM. The letter claims signing it costs you the last two bright years with the person you love most.',
        },
      ],
      choices: [
        {
          id: 'trust_future_self',
          label: { id: 'Percayai peringatan itu — tahan pena dan periksa kabar rumah sekarang juga', en: 'Trust the warning — set the pen down and check on home right now' },
          subtext: { id: 'Melepaskan lompatan karier terbesar demi menuruti suara misterius.', en: 'Passes up the biggest jump of your career on an uncanny warning.' },
          impactHints: ['bond', 'fortune'],
          isPivotal: true,
          baseCommunityShare: 0.46,
          outcome: {
            narrative: {
              id: 'Saat kamu menelepon rumah, suara Ibu terdengar lega: ternyata Ayah baru saja menunda cerita soal jadwal pemeriksaan jantung minggu depan.',
              en: 'When you call home, your mother exhales in relief: your father had been hiding next week’s cardiology appointment so you wouldn’t worry.',
            },
            statDeltas: { bond: 14, clarity: 6, fortune: -8 },
            grantKeepsakeId: 'lt_time_hash',
            nextNodeId: 'lt_02_paradox',
          },
        },
        {
          id: 'rewrite_the_terms',
          label: { id: 'Jangan menolak buta atau menerima buta — negosiasikan kerja jarak jauh hibrida selama setahun pertama', en: 'Refuse the binary — counter-propose a hybrid remote first year so you keep both' },
          subtext: { id: 'Menantang nasib bahwa hidup hanya punya dua tombol.', en: 'Challenges the future’s claim that only two doors exist.' },
          impactHints: ['clarity', 'fortune', 'bond'],
          isPivotal: true,
          baseCommunityShare: 0.54,
          outcome: {
            narrative: {
              id: 'Kamu menulis balasan panjang pukul setengah satu malam. Kalau masa depan bisa mengirim pesan, berarti masa depan juga bisa diubah.',
              en: 'You draft a crisp counter-proposal at 12:30 AM. If the future can send warnings, it can be rewritten.',
            },
            statDeltas: { clarity: 10, fortune: 4, bond: 6 },
            flagMutations: [{ key: 'lt_rewrote_future', value: true }],
            grantKeepsakeId: 'lt_time_hash',
            nextNodeId: 'lt_02_paradox',
          },
        },
      ],
    },
    lt_02_paradox: {
      id: 'lt_02_paradox',
      act: 2,
      chapter: { id: 'Pukul 08.55 · Lima Menit Menuju Keputusan', en: '08:55 · Five Minutes Left' },
      location: { id: 'Ruang Kerja · Cahaya Pagi', en: 'Morning Desk' },
      title: { id: 'Balasan Sebelum Surat Hilang', en: 'Before the Message Fades' },
      atmosphere: 'amber',
      timerSeconds: 18,
      paragraphs: [
        {
          id: 'Email dari 2036 itu mendadak berkedip dan seluruh teksnya mulai kosong baris demi baris seiring keputusanmu mengubah alur waktu. Hanya kotak "Balas" yang masih aktif beberapa detik.',
          en: 'The 2036 email flickers, lines dissolving one by one as your choices shift the timeline. Only a reply box blinks open for a few seconds.',
        },
      ],
      timeoutOutcome: {
        narrative: {
          id: 'Layarnya kembali bersih. Kamu menutup laptop sambil tersenyum tenang—biar 2036 menemukan kejutannya sendiri.',
          en: 'The screen clears to white. You close the lid calmly—let 2036 discover its own surprise.',
        },
        statDeltas: { clarity: 8, vitality: 6 },
        nextNodeId: 'ending:lt_end_present_anchor',
      },
      choices: [
        {
          id: 'choose_third_door',
          label: { id: 'Kirim balasan: "Aku tidak takut lagi—kita bangun jalur ketiga yang jauh lebih hangat."', en: 'Hit send: "Not afraid anymore—we’re building the third road."' },
          impactHints: ['clarity', 'fortune', 'bond'],
          isPivotal: true,
          baseCommunityShare: 0.52,
          outcome: {
            narrative: {
              id: 'Pukul sembilan lewat dua, perusahaan luar negeri menyetujui kontrak hibrida 6 bulan di rumah dan 6 bulan lintas kota.',
              en: 'At 9:02 AM, the overseas team approves your hybrid split—six months beside home, six months abroad.',
            },
            statDeltas: { clarity: 12, fortune: 10, bond: 8 },
            nextNodeId: 'ending:lt_end_rewritten',
          },
        },
        {
          id: 'stay_close_home',
          label: { id: 'Kirim balasan: "Terima kasih sudah mengingatkan. Aku pulang minggu ini."', en: 'Hit send: "Thank you for the reminder. I’m coming home this week."' },
          impactHints: ['bond', 'vitality'],
          isPivotal: true,
          baseCommunityShare: 0.48,
          outcome: {
            narrative: {
              id: 'Kamu menolak kontrak luar negeri dengan sopan dan memesan tiket kereta pagi menuju rumah.',
              en: 'You politely decline the overseas transfer and book the morning train home.',
            },
            statDeltas: { bond: 16, vitality: 10 },
            nextNodeId: 'ending:lt_end_home_kept',
          },
        },
      ],
    },
  },
  endings: {
    lt_end_rewritten: {
      id: 'lt_end_rewritten',
      code: 'FUT-01',
      title: { id: 'Garis Waktu yang Ditulis Ulang', en: 'The Rewritten Decade' },
      archetype: { id: 'Pembelok Paradoks', en: 'Author of the Third Door' },
      archetypeSubtitle: {
        id: 'Kamu menolak tunduk pada ketakutan masa depan maupun kepanikan hari ini.',
        en: 'You refused both the future’s fear and the present’s false binary.',
      },
      atmosphere: 'amber',
      quote: {
        id: 'Masa depan bukan ramalan yang harus ditaati—ia cuma draf pertama yang masih boleh disunting.',
        en: 'The future isn’t an order to obey—just a first draft waiting for edits.',
      },
      epilogue: [
        {
          id: 'Pada 13 Desember 2036, kamu duduk di beranda sehat bersama keluargamu dan sadar kamu tidak perlu mengirim surat peringatan apa pun ke masa lalu.',
          en: 'On December 13, 2036, you sit peacefully beside your family realizing you never need to mail a warning backward.',
        },
      ],
      rarityFallback: 44.5,
      priority: 1,
      unlockHint: {
        id: 'Bangun jalur ketiga hibrida dan balas surat 2036 sebelum menghilang.',
        en: 'Negotiate the hybrid third path and reply before the message fades.',
      },
    },
    lt_end_home_kept: {
      id: 'lt_end_home_kept',
      code: 'FUT-02',
      title: { id: 'Dua Tahun yang Tidak Terlewat', en: 'Two Years Never Missed' },
      archetype: { id: 'Penjaga Musim yang Tersisa', en: 'Guardian of Shared Seasons' },
      archetypeSubtitle: {
        id: 'Kamu memilih waktu bersama orang tersayang di atas segala angka kontrak.',
        en: 'You prized living mornings with family above every contract digit.',
      },
      atmosphere: 'sage',
      quote: {
        id: 'Peluang kerja datang bergelombang; sore-sore hangat di ruang makan tidak pernah dicetak ulang.',
        en: 'Career offers arrive in waves; warm afternoons at the family table never reprint.',
      },
      epilogue: [
        {
          id: 'Pemeriksaan Ayah ditangani cepat sejak dini. Sepuluh tahun kemudian, kamu melihat foto-foto liburan keluarga yang tidak akan pernah ada andai malam itu kamu tidak membaca kotak masukmu.',
          en: 'Caught early, your father recovers fully. Ten years later, whole shelves of family photos exist because you listened.',
        },
      ],
      rarityFallback: 36.2,
      priority: 2,
      unlockHint: {
        id: 'Pilih pulang ke rumah dan utamakan waktu bersama keluarga.',
        en: 'Decline the transfer and head home to protect those years.',
      },
    },
    lt_end_present_anchor: {
      id: 'lt_end_present_anchor',
      code: 'FUT-03',
      title: { id: 'Menjalani Hari Tanpa Bocoran', en: 'Living Without Spoilers' },
      archetype: { id: 'Penghuni Hari Ini', en: 'Citizen of Today' },
      archetypeSubtitle: {
        id: 'Kamu membiarkan surat dari masa depan menghilang dan memilih melangkah dengan kejujuran detik ini.',
        en: 'You let the future’s message vanish and stepped forward on today’s honest footing.',
      },
      atmosphere: 'indigo',
      quote: {
        id: 'Hidup terasa nyata justru karena kita berani memilih tanpa membaca halaman terakhirnya lebih dulu.',
        en: 'Life feels real precisely because we dare to choose without peeking at the final page.',
      },
      epilogue: [
        {
          id: 'Kamu tidak pernah tahu pasti apakah email itu mimpi larut malam atau gema sungguhan—yang jelas sejak pagi itu kamu tak pernah lagi menunda menelepon rumah.',
          en: 'You never confirm whether the email was exhaustion or miracle—only that from that morning on, you never postpone calling home.',
        },
      ],
      rarityFallback: 19.3,
      priority: 3,
      unlockHint: {
        id: 'Biarkan waktu penghitung habis di layar balasan 2036.',
        en: 'Let the timer expire quietly on the 2036 reply screen.',
      },
    },
  },
};

export const WHATIF_SCHOLARSHIP_EVE: Scenario = {
  id: 'whatif-scholarship-eve',
  mode: 'whatif',
  title: { id: 'Malam Pengumuman Beasiswa', en: 'Scholarship Eve' },
  subtitle: {
    id: '23.58 · Satu Kursi Tersisa · Sahabat Terbaikmu di Nomor Urut Sama',
    en: '23:58 · One Final Slot · Your Closest Friend on the Same Shortlist',
  },
  tagline: {
    id: 'Dua jam sebelum wawancara terakhir beasiswa luar negeri, sahabatmu lupa membawa berkas riset utamanya yang tertinggal di kamar kosmu.',
    en: 'Two hours before the final overseas scholarship panel, your closest rival—and best friend—forgets his research portfolio on your desk.',
  },
  durationLabel: { id: '5 Menit · 3 Akhir', en: '5 Min · 3 Endings' },
  twistLabel: {
    id: 'Aturan Khusus: Ujian Integritas Murni & Pilihan Tanpa Penonton',
    en: 'Twist: Pure Integrity Test When Nobody Watches',
  },
  atmosphere: 'sage',
  initialStats: { vitality: 56, clarity: 64, bond: 64, fortune: 48 },
  startNodeId: 'sc_01_binder',
  keepsakes: {
    sc_badge_pass: {
      id: 'sc_badge_pass',
      category: 'keepsake',
      name: { id: 'Kartu Peserta #014', en: 'Finalist Pass #014' },
      description: {
        id: 'Lanyard biru pudar yang mengajarkan bahwa menang tidak boleh mengorbankan siapa dirimu.',
        en: 'A pale-blue lanyard reminding you a win only counts if you recognize yourself afterward.',
      },
      originTag: { id: 'Gedung Seleksi · Pagi', en: 'Selection Hall · Morning' },
      icon: 'award',
    },
  },
  nodes: {
    sc_01_binder: {
      id: 'sc_01_binder',
      act: 1,
      chapter: { id: '06.40 · Pagi Wawancara', en: '06:40 · Panel Morning' },
      location: { id: 'Meja Belajar · Hujan Pagi', en: 'Desk · Morning Drizzle' },
      title: { id: 'Map Hitam Tertinggal di Kursi', en: 'The Black Folio Left Behind' },
      atmosphere: 'sage',
      allowGhostEcho: true,
      paragraphs: [
        {
          id: 'Semalam kamu dan sahabatmu, Dimas, berlatih wawancara sampai pukul satu pagi. Hanya ada satu kursi beasiswa tersisa di bidang kalian, dan kalian berdua dua kandidat terkuat.',
          en: 'Last night you and your closest friend, Dimas, practiced interview questions until 1 AM. One scholarship seat remains in your track, and you two are the top finalists.',
        },
        {
          id: 'Pukul 06.40, tepat saat kamu hendak berangkat, kamu melihat map hitam berisi cetak riset asli Dimas tertinggal di bawah bantal kursimu. Wawancaranya pukul delapan tepat; milikmu pukul delapan tiga puluh. Jika kamu memutar mengantarnya lewat macet pagi, kamu berisiko tiba terlambat di ruang panelmu sendiri.',
          en: 'At 06:40, locking up, you spot Dimas’s black research binder slipped behind your chair cushion. His interview is at 8:00 sharp; yours is 8:30. Detouring across morning gridlock risks arriving late to your own panel.',
        },
      ],
      choices: [
        {
          id: 'ride_to_deliver_binder',
          label: { id: 'Naik ojek tercepat menerobos hujan demi menyerahkan mapnya sebelum jam delapan', en: 'Take a motorbike across morning rain to hand-deliver his binder before 8:00' },
          subtext: { id: 'Kamu tiba dengan napas tersengal—tapi pertarungan tetap adil seratus persen.', en: 'You arrive breathless—yet the contest stays 100% fair.' },
          impactHints: ['bond', 'clarity', 'vitality'],
          isPivotal: true,
          baseCommunityShare: 0.62,
          outcome: {
            narrative: {
              id: 'Pukul 07.52 kamu menyerahkan map hitam itu di lobi gedung seleksi. Mata Dimas membesar hampir tak percaya: "Kamu gila—makasih banyak!"',
              en: 'At 07:52 you hand him the binder in the lobby. Dimas stares in disbelief: "You’re unreal—thank you!"',
            },
            statDeltas: { bond: 14, clarity: 8, vitality: -6 },
            grantKeepsakeId: 'sc_badge_pass',
            nextNodeId: 'sc_02_panel_room',
          },
        },
        {
          id: 'scan_and_send_fast',
          label: { id: 'Foto seluruh halamannya jadi PDF rapi, kirim ke email panitia atas izinnya, lalu bawa fisiknya ke lobi', en: 'Scan every page into a crisp PDF for the panel desk now, then bring the binder straight after' },
          subtext: { id: 'Tenang, cerdas, menjaga jadwalmu sendiri tanpa membiarkannya jatuh.', en: 'Composed, fast, protects your slot while saving his.' },
          impactHints: ['clarity', 'bond'],
          isPivotal: true,
          baseCommunityShare: 0.38,
          outcome: {
            narrative: {
              id: 'Dalam tujuh menit PDF jernih sudah masuk layar panelis. Kamu melangkah menuju gedung seleksi dengan kepala dingin dan baju tetap kering.',
              en: 'Seven minutes later a clean PDF lands on the judges’ tablets. You reach the venue calm and dry.',
            },
            statDeltas: { clarity: 12, bond: 8, vitality: 2 },
            flagMutations: [{ key: 'sc_smart_assist', value: true }],
            grantKeepsakeId: 'sc_badge_pass',
            nextNodeId: 'sc_02_panel_room',
          },
        },
      ],
    },
    sc_02_panel_room: {
      id: 'sc_02_panel_room',
      act: 2,
      chapter: { id: '08.30 · Ruang Panel', en: '08:30 · The Panel' },
      location: { id: 'Ruang Sidang 3 · Lantai 2', en: 'Panel Room 3 · Floor 2' },
      title: { id: 'Pertanyaan Terakhir Ketua Penguji', en: 'The Chair’s Closing Question' },
      atmosphere: 'amber',
      paragraphs: [
        {
          id: 'Ketua penguji tersenyum halus di akhir sesi: "Riset Anda dan kandidat sebelumnya saling melengkapi dengan sangat kuat. Jika hanya satu yang berangkat tahun ini, mengapa harus Anda?"',
          en: 'The panel chair smiles lightly at the end: "Your work and the previous finalist’s complement each other remarkably. If only one seat exists this year, why should it be yours?"',
        },
      ],
      choices: [
        {
          id: 'pitch_solo_strength',
          label: { id: 'Jelaskan tenang keunggulan metodologi lapanganmu tanpa sedikit pun mengecilkan Dimas', en: 'Articulate your field methodology’s unique edge without diminishing Dimas once' },
          impactHints: ['clarity', 'fortune'],
          isPivotal: true,
          baseCommunityShare: 0.45,
          outcome: {
            narrative: {
              id: 'Dua penguji saling bertukar pandang penuh respek. Kamu berjuang penuh untuk mimpimu dengan cara yang paling bersih.',
              en: 'Two panelists exchange a respectful nod. You fought wholeheartedly without a speck of dirt.',
            },
            statDeltas: { clarity: 10, fortune: 12 },
            nextNodeId: 'ending:sc_end_clean_win',
          },
        },
        {
          id: 'propose_joint_fellowship',
          label: { id: 'Usulkan skema riset kolaboratif lintas kampus agar dua penelitian bisa berjalan bersama', en: 'Pitch a joint cross-campus fellowship so both studies amplify each other' },
          impactHints: ['bond', 'clarity', 'fortune'],
          isPivotal: true,
          baseCommunityShare: 0.55,
          riskCheck: {
            stat: 'clarity',
            baseChance: 0.58,
            statWeight: 0.006,
            successLabel: { id: 'Komite membuka kursi kemitraan khusus!', en: 'Committee opens a rare joint seat!' },
            failureLabel: { id: 'Kuota tetap satu kursi — tapi kamu mendapat surat rekomendasi emas', en: 'Only one seat remains — yet a fellowship grant opens' },
            onSuccess: {
              narrative: {
                id: 'Dua minggu kemudian dua amplop penerimaan tiba di hari yang sama—komite membuka skema riset bersama pertama dalam sejarah program itu.',
                en: 'Two weeks later two acceptance letters arrive on the same afternoon—the program’s first joint research cohort.',
              },
              statDeltas: { bond: 14, fortune: 12, clarity: 10 },
              nextNodeId: 'ending:sc_end_two_tickets',
            },
            onFailure: {
              narrative: {
                id: 'Dimas menerima kursi utama tahun ini, sementara ketua penguji menghubungkanmu langsung ke profesor mitra di kampus tujuan untuk hibah semester depan.',
                en: 'Dimas takes this year’s chair while the committee chair personally introduces you to a partner lab for spring funding.',
              },
              statDeltas: { bond: 12, clarity: 10, fortune: 6 },
              nextNodeId: 'ending:sc_end_spring_fellow',
            },
          },
        },
      ],
    },
  },
  endings: {
    sc_end_two_tickets: {
      id: 'sc_end_two_tickets',
      code: 'SCH-01',
      title: { id: 'Dua Boarding Pass di Gerbang yang Sama', en: 'Two Boarding Passes at the Same Gate' },
      archetype: { id: 'Pemenang Tanpa Menjatuhkan', en: 'Builder of Bigger Tables' },
      archetypeSubtitle: {
        id: 'Kamu membuktikan ruangan bisa diperluas ketika kita menolak mengubah sahabat jadi musuh.',
        en: 'You proved tables grow wider when we refuse to turn friends into stepping stones.',
      },
      atmosphere: 'amber',
      quote: {
        id: 'Kemenangan terbaik adalah yang tidak membuatmu malu menatap cermin keesokan pagi.',
        en: 'The finest victory is one that lets you meet your own eyes in the morning mirror.',
      },
      epilogue: [
        {
          id: 'Musim gugur itu kamu dan Dimas duduk berdampingan di jendela pesawat dengan dua map riset yang sama-sama utuh.',
          en: 'That autumn you and Dimas sit side by side by the aircraft window with both research binders intact.',
        },
      ],
      rarityFallback: 34.4,
      priority: 1,
      unlockHint: {
        id: 'Usulkan skema kolaboratif dan menangkan cek Kejernihan di depan panel.',
        en: 'Pitch the joint fellowship and pass the Clarity check before the panel.',
      },
    },
    sc_end_clean_win: {
      id: 'sc_end_clean_win',
      code: 'SCH-02',
      title: { id: 'Kemenangan yang Bersih', en: 'An Unblemished Win' },
      archetype: { id: 'Pesaing yang Terhormat', en: 'Honorable Contender' },
      archetypeSubtitle: {
        id: 'Kamu bertarung habis-habisan setelah memastikan lawan terbaikmu berdiri di garis start yang setara.',
        en: 'You gave your absolute best only after making sure your friend started on level ground.',
      },
      atmosphere: 'sage',
      quote: {
        id: 'Kita hanya benar-benar menang jika kita siap mengalahkan versi terbaik dari lawan kita.',
        en: 'A win only counts when you face the best version of the person beside you.',
      },
      epilogue: [
        {
          id: 'Dimas menjadi orang pertama yang memelukmu saat pengumuman keluar—dan enam bulan kemudian ia menyusul lewat jalur beasiswa kedua.',
          en: 'Dimas is the first to hug you when results drop—and joins you six months later on the spring cycle.',
        },
      ],
      rarityFallback: 41.8,
      priority: 2,
      unlockHint: {
        id: 'Bantu Dimas tepat waktu lalu presentasikan kekuatan risetmu sendiri dengan lugas.',
        en: 'Deliver the binder cleanly, then present your own solo research edge.',
      },
    },
    sc_end_spring_fellow: {
      id: 'sc_end_spring_fellow',
      code: 'SCH-03',
      title: { id: 'Pintu Musim Semi', en: 'The Spring Semester Door' },
      archetype: { id: 'Penjaga Integritas Panjang', en: 'Player of the Long Game' },
      archetypeSubtitle: {
        id: 'Tidak berangkat di gelombang pertama, tapi reputasi kejujuranmu membuka pintu yang lebih dalam.',
        en: 'Not on the first flight, yet your quiet integrity opens a deeper fellowship a term later.',
      },
      atmosphere: 'indigo',
      quote: {
        id: 'Terlambat satu musim bukan kalah—apalagi ketika kamu berangkat dengan hati yang utuh.',
        en: 'Arriving one season later isn’t losing—especially when you board with your conscience whole.',
      },
      epilogue: [
        {
          id: 'Saat kamu mendarat di musim semi, Dimas sudah menyiapkan kunci kamar dan daftar warung rempah terdekat di gerbang kedatangan.',
          en: 'When your spring flight lands, Dimas is waiting at arrivals with a spare key and a map of warm soup shops.',
        },
      ],
      rarityFallback: 23.8,
      priority: 3,
      unlockHint: {
        id: 'Dapatkan surat rekomendasi profesor mitra saat kuota satu kursi penuh.',
        en: 'Earn the committee chair’s spring lab grant introduction.',
      },
    },
  },
};
