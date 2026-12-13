import { Scenario } from '@/types/story';

export const WHATIF_GAMBIR: Scenario = {
  id: 'whatif-gambir',
  mode: 'whatif',
  title: { id: 'Kereta Terakhir dari Gambir', en: 'Last Train from Gambir' },
  subtitle: {
    id: '23.42 · Baterai 4% · Presentasi penentu pukul 07.00',
    en: '23:42 · 4% Battery · Career-defining pitch at 07:00',
  },
  tagline: {
    id: 'Seseorang yang pernah jadi rumahmu berangkat ke luar negeri malam ini. Taksi macet di Thamrin, dan waktu tidak berhenti menunggu.',
    en: 'Someone who used to be your home leaves the country tonight. Traffic stalls on Thamrin, and the clock keeps ticking.',
  },
  durationLabel: { id: '5 Menit · 3 Akhir', en: '5 Min · 3 Endings' },
  twistLabel: {
    id: 'Aturan Khusus: Keputusan Berwaktu & Sinyal Sekarat',
    en: 'Twist: Timed Panic Choices & Dying Battery',
  },
  atmosphere: 'crimson',
  initialStats: { vitality: 48, clarity: 58, bond: 54, fortune: 60 },
  startNodeId: 'gb_01_thamrin',
  keepsakes: {
    gb_ticket_stub: {
      id: 'gb_ticket_stub',
      category: 'keepsake',
      name: { id: 'Karcis Parkir Gambir', en: 'Gambir Parking Stub' },
      description: {
        id: 'Dicap pukul 23.49. Kertas tipis yang masih bau tinta panas.',
        en: 'Stamped 23:49. Thin thermal slip still smelling of warm ink.',
      },
      originTag: { id: 'Stasiun Gambir · 23.49', en: 'Gambir Station · 23:49' },
      icon: 'ticket',
    },
    gb_voicenote: {
      id: 'gb_voicenote',
      category: 'memory',
      name: { id: 'Pesan Suara 14 Detik', en: '14-Second Voice Note' },
      description: {
        id: 'Rekaman terakhir sebelum layar ponselmu mati gelap.',
        en: 'The last recording sent before your screen went black.',
      },
      originTag: { id: 'Bundaran HI · 23.44', en: 'HI Roundabout · 23:44' },
      icon: 'mail',
    },
  },
  nodes: {
    gb_01_thamrin: {
      id: 'gb_01_thamrin',
      act: 1,
      chapter: { id: '23.42 · Jalan Thamrin', en: '23:42 · Thamrin Ave' },
      location: { id: 'Taksi Terjebak Hujan', en: 'Rain-Stalled Taxi' },
      title: { id: 'Empat Persen dan Lampu Rem Merah', en: 'Four Percent and Red Brake Lights' },
      atmosphere: 'crimson',
      timerSeconds: 18,
      allowGhostEcho: true,
      paragraphs: [
        {
          id: 'Ponselmu menampilkan angka 4%. Pesan dari Tari masuk lima menit lalu: "Kereta bandara terakhir berangkat 00.05 dari Gambir. Kalau kamu masih di jalan, nggak apa-apa—jangan paksa."',
          en: 'Your battery reads 4%. Tari’s message came five minutes ago: "Last airport rail leaves Gambir at 00:05. If you’re stuck, don’t force it."',
        },
        {
          id: 'Di depan, galian jalan menyumbat dua lajur Thamrin. Sopir taksi menoleh lewat spion: "Masih lima belas menit kalau lewat sini, Mas." Sementara di tasmu, slide presentasi direksi jam tujuh pagi masih kurang satu bagian kunci.',
          en: 'Ahead, roadwork bottlenecks two lanes. The cab driver glances in the mirror: "Fifteen minutes easy through this." Inside your bag, tomorrow’s 7 AM board deck is still missing its closing section.',
        },
      ],
      timeoutOutcome: {
        narrative: {
          id: 'Kamu terlalu lama menatap peta merah di layar sampai angkanya turun ke 2%. Taksi merayap tiga meter.',
          en: 'You stare at the red traffic overlay until the battery drops to 2%. The cab crawls three meters.',
        },
        statDeltas: { clarity: -6, bond: -5, vitality: -4 },
        flagMutations: [{ key: 'gb_late', value: true }],
        nextNodeId: 'gb_02_overpass',
      },
      choices: [
        {
          id: 'run_in_rain',
          label: { id: 'Bayar lebih, turun dari taksi, dan lari menembus gerimis menuju Gambir', en: 'Pay extra, step out into the rain, and sprint toward Gambir' },
          subtext: { id: 'Kemeja besok basah kuyup, tapi kakimu lebih cepat dari macet.', en: 'Soaks tomorrow’s shirt, outruns gridlock.' },
          impactHints: ['bond', 'vitality'],
          isPivotal: true,
          baseCommunityShare: 0.54,
          outcome: {
            narrative: {
              id: 'Sepatu kulitmu menghantam genangan trotoar. Napasmu memburu, tapi gedung stasiun akhirnya tampak di ujung taman Monas.',
              en: 'Leather shoes strike curb puddles. Your lungs burn, yet the station canopy finally breaks through the mist past Monas.',
            },
            statDeltas: { bond: 10, vitality: -10, clarity: 4 },
            flagMutations: [{ key: 'gb_ran', value: true }],
            grantKeepsakeId: 'gb_ticket_stub',
            nextNodeId: 'gb_02_gate',
          },
        },
        {
          id: 'send_honest_voice',
          label: { id: 'Pakai 4% terakhir mengirim pesan suara paling jujur — lalu putar balik siapkan presentasi', en: 'Spend the last 4% on one unguarded voice note — then turn back for the 7 AM deck' },
          subtext: { id: 'Kamu tidak hadir di peron, tapi suaramu sampai tanpa topeng.', en: 'Absent on the platform, honest in her ear.' },
          impactHints: ['clarity', 'fortune', 'bond'],
          isPivotal: true,
          baseCommunityShare: 0.28,
          outcome: {
            narrative: {
              id: 'Empat belas detik suara yang agak pecah oleh bunyi wiper taksi. Dua detik setelah tanda centang biru muncul, layar ponselmu padam total.',
              en: 'Fourteen seconds framed by windshield wipers. Two seconds after the blue checkmarks appear, your screen goes black.',
            },
            statDeltas: { clarity: 8, fortune: 8, bond: -4 },
            flagMutations: [{ key: 'gb_voicenote_sent', value: true }],
            grantKeepsakeId: 'gb_voicenote',
            nextNodeId: 'gb_02_overpass',
          },
        },
        {
          id: 'bribe_shortcut',
          label: { id: 'Minta sopir memutar lewat jalan belakang Gondangdia — pertaruhkan waktu', en: 'Ask the driver to cut through Gondangdia backstreets — gamble on clearance' },
          subtext: { id: 'Tetap kering jika lancar; terjebak total jika gang ditutup portal malam.', en: 'Dry if clear; dead-ended if the midnight barrier is down.' },
          impactHints: ['fortune', 'clarity'],
          isPivotal: true,
          baseCommunityShare: 0.18,
          riskCheck: {
            stat: 'clarity',
            baseChance: 0.56,
            statWeight: 0.005,
            successLabel: { id: 'Gang tembus tepat di sisi selatan', en: 'Backstreet opens clean at the south gate' },
            failureLabel: { id: 'Portal kampung sudah dikunci', en: 'Alley gate locked for the night' },
            onSuccess: {
              narrative: {
                id: 'Sopir menyalip halus di gang sempit dan menurunkanmu di pintu selatan pukul 23.54—sepatumu masih kering.',
                en: 'The cab threads the narrow lane and drops you at the south entrance at 23:54—shoes still dry.',
              },
              statDeltas: { bond: 8, clarity: 6, fortune: -4 },
              grantKeepsakeId: 'gb_ticket_stub',
              nextNodeId: 'gb_02_gate',
            },
            onFailure: {
              narrative: {
                id: 'Portal besi tertutup rapat. Kalian mundur pelan di gang sempit, kehilangan delapan menit berharga.',
                en: 'Iron bars block the lane. Reversing out costs eight irreplaceable minutes.',
              },
              statDeltas: { bond: -6, vitality: -4, clarity: -3 },
              flagMutations: [{ key: 'gb_late', value: true }],
              nextNodeId: 'gb_02_overpass',
            },
          },
        },
      ],
    },

    gb_02_gate: {
      id: 'gb_02_gate',
      act: 2,
      chapter: { id: '23.56 · Pintu Selatan', en: '23:56 · South Gate' },
      location: { id: 'Hall Keberangkatan Gambir', en: 'Gambir Concourse' },
      title: { id: 'Batas Tiket Masuk', en: 'The Boarding Barrier' },
      atmosphere: 'amber',
      paragraphs: [
        {
          id: 'Papan LED di atas kepalamu berkedip: 00.05 — BOARDING. Dari kejauhan di eskalator atas, kamu melihat punggung jaket krem Tari berjalan pelan membawa koper abu-abu.',
          en: 'The overhead LED blinks: 00:05 — BOARDING. Beyond the glass partition, you spot Tari’s cream jacket stepping slowly onto the upper escalator with a grey suitcase.',
        },
        {
          id: 'Petugas gerbang menahanmu sopan: "Hanya penumpang bertiket yang boleh naik ke peron, Mas."',
          en: 'The gate attendant holds up a polite palm: "Ticketed passengers only beyond this line."',
        },
      ],
      choices: [
        {
          id: 'buy_cheapest_ticket',
          label: { id: 'Beli tiket kereta termurah di mesin cetak kilat demi menembus gerbang', en: 'Buy the cheapest instant ticket at the kiosk just to cross the barrier' },
          subtext: { id: 'Konyol secara finansial, tapi memberimu empat menit tatap muka.', en: 'Foolish on paper, buys four face-to-face minutes.' },
          impactHints: ['fortune', 'bond'],
          baseCommunityShare: 0.68,
          outcome: {
            narrative: {
              id: 'Kertas tiket keluar masih hangat. Kamu memindai barcode dan berlari dua anak tangga sekaligus ke peron atas.',
              en: 'The stub prints warm. You scan the barcode and take the stairs two at a time.',
            },
            statDeltas: { fortune: -8, bond: 10 },
            nextNodeId: 'gb_03_platform',
          },
        },
        {
          id: 'call_across_glass',
          label: { id: 'Ketuk kaca pembatas dan panggil namanya dari bawah', en: 'Knock on the glass wall and call her name from the concourse' },
          subtext: { id: 'Tanpa menyentuh, tanpa melewati batas yang memang sudah terpasang di antara kalian.', en: 'No crossing the line already drawn between you.' },
          impactHints: ['clarity', 'bond'],
          baseCommunityShare: 0.32,
          outcome: {
            narrative: {
              id: 'Tari menoleh di tengah eskalator. Ia berhenti melangkah, menatapmu lima detik lewat kaca berembun, lalu melangkah turun kembali ke lantai bawah.',
              en: 'Tari turns halfway up the escalator. She freezes for five seconds behind fogged glass, then steps back down toward the barrier.',
            },
            statDeltas: { clarity: 7, bond: 6 },
            nextNodeId: 'gb_03_platform',
          },
        },
      ],
    },

    gb_02_overpass: {
      id: 'gb_02_overpass',
      act: 2,
      chapter: { id: '00.04 · Jembatan Penyeberangan', en: '00:04 · Footbridge' },
      location: { id: 'Dekat Medan Merdeka', en: 'Near Merdeka Square' },
      title: { id: 'Lampu Gerbong yang Menjauh', en: 'Taillights Pulling Away' },
      atmosphere: 'indigo',
      paragraphs: [
        {
          id: 'Dari jembatan penyeberangan yang basah, kamu melihat rangkaian kereta bandara bergerak pelan keluar dari atap Gambir, lampunya meluncur seperti garis perak menembus hujan.',
          en: 'From the wet pedestrian bridge, you watch the airport train glide slowly out from under Gambir’s canopy, a silver streak threading the rain.',
        },
        {
          id: 'Sekarang tinggal kamu, jam tangan yang menunjukkan lewat tengah malam, dan pertanyaan apakah malam ini berakhir sebagai penyesalan atau batas yang bersih.',
          en: 'Now it is only you, a watch ticking past midnight, and the question of whether tonight ends as regret or clean closure.',
        },
      ],
      choices: [
        {
          id: 'chase_airport_dawn',
          label: { id: 'Cari charger di minimarket 24 jam — kejar penerbangan paginya ke Soekarno-Hatta', en: 'Buy a charger at a 24-hour mart — chase her morning departure at the airport' },
          subtext: { id: 'Kamu hampir pasti meledakkan presentasi jam tujuh pagi.', en: 'Almost certainly blows up your 7 AM board pitch.' },
          impactHints: ['bond', 'fortune', 'vitality'],
          isPivotal: true,
          baseCommunityShare: 0.41,
          outcome: {
            narrative: {
              id: 'Kamu mengirim pesan izin darurat ke manajermu lalu duduk di bus bandara pukul satu dini hari dengan baju masih lembap.',
              en: 'You text an emergency deferral to your manager and board the 1 AM airport shuttle in damp clothes.',
            },
            statDeltas: { bond: 14, fortune: -16, vitality: -10 },
            flagMutations: [{ key: 'gb_chased_airport', value: true }],
            nextNodeId: 'gb_03_platform',
          },
        },
        {
          id: 'go_home_write_deck',
          label: { id: 'Pulang, ganti baju kering, dan selesaikan presentasi jam tujuh dengan kepala jernih', en: 'Go home, put on dry clothes, and finish the 7 AM pitch with a clear head' },
          subtext: { id: 'Beberapa pintu memang tidak dibuat untuk ditahan dengan bahu.', en: 'Some doors aren’t built to be pried open with a shoulder.' },
          impactHints: ['fortune', 'clarity'],
          isPivotal: true,
          baseCommunityShare: 0.59,
          outcome: {
            narrative: {
              id: 'Pukul tiga pagi kamu menutup laptop dengan slide terakhir selesai rapi. Di luar, hujan akhirnya reda.',
              en: 'At 3 AM you close the laptop with the final slide finished cleanly. Outside, the rain finally lets up.',
            },
            statDeltas: { fortune: 14, clarity: 10, bond: -8 },
            flagMutations: [{ key: 'gb_chose_morning', value: true }],
            nextNodeId: 'gb_04_dawn_call',
          },
        },
      ],
    },

    gb_03_platform: {
      id: 'gb_03_platform',
      act: 3,
      chapter: { id: 'Tengah Malam · Tatap Muka', en: 'Midnight · Face to Face' },
      location: { id: 'Peron / Terminal Keberangkatan', en: 'Platform / Departure Hall' },
      title: { id: 'Tiga Menit Sebelum Pintu Tertutup', en: 'Three Minutes Before Final Call' },
      atmosphere: 'amber',
      timerSeconds: 18,
      allowGhostEcho: true,
      paragraphs: [
        {
          id: 'Akhirnya kalian berdiri berhadapan. Tari memegang paspor hijau di tangan kiri, matanya agak merah tapi tenang. "Kamu beneran datang," katanya pelan, hampir seperti tidak percaya.',
          en: 'Finally you stand face to face. Tari holds her passport in her left hand, eyes slightly red yet calm. "You actually made it," she says softly.',
        },
        {
          id: 'Pengeras suara mengumumkan panggilan terakhir. Tidak ada waktu untuk mengulang tiga tahun sejarah kalian—hanya satu kalimat yang benar-benar kamu maksud.',
          en: 'The PA announces final boarding. No time to relitigate three years of history—only one sentence you truly mean.',
        },
      ],
      timeoutOutcome: {
        narrative: {
          id: 'Kalian hanya berpelukan erat lima detik sampai suara pengumuman memisahkan bahu kalian. Kadang tidak mengucapkan apa-apa justru paling jujur.',
          en: 'You simply hold each other for five silent seconds until the chime parts your shoulders. Sometimes saying nothing is the truest line.',
        },
        statDeltas: { bond: 6, clarity: 4 },
        nextNodeId: 'ending:gb_end_clean_goodbye',
      },
      choices: [
        {
          id: 'ask_her_keep_seat',
          label: { id: '"Jangan tutup pintu dulu. Enam bulan lagi aku menyusul—tunggu satu kursi buatku."', en: '"Don’t close the door yet. Six months from now I’ll follow—keep a chair open."' },
          subtext: { id: 'Janji besar di tengah malam; bisa jadi awal baru atau beban baru.', en: 'A midnight wager; either a bridge or a weight.' },
          impactHints: ['bond', 'fortune'],
          isPivotal: true,
          baseCommunityShare: 0.49,
          outcome: {
            narrative: {
              id: 'Tari menatapmu lama, lalu melepas syal tipisnya dan menaruhnya di tanganmu. "Bawa ini saat kamu datang nanti."',
              en: 'Tari searches your face, then slips her thin scarf into your hand. "Bring this back when you land."',
            },
            statDeltas: { bond: 14, clarity: 4 },
            nextNodeId: 'ending:gb_end_bridge',
          },
        },
        {
          id: 'wish_her_well_clean',
          label: { id: '"Aku datang cuma biar kita nggak selesai lewat chat. Terbanglah dengan ringan."', en: '"I came so we wouldn’t end over text. Fly light."' },
          subtext: { id: 'Melepas dengan utuh tanpa menyisakan utang emosi.', en: 'Releasing cleanly with zero emotional debt.' },
          impactHints: ['clarity', 'bond'],
          isPivotal: true,
          baseCommunityShare: 0.51,
          outcome: {
            narrative: {
              id: 'Air mata jatuh satu kali di pipinya, lalu ia tersenyum benar-benar lega. "Terima kasih sudah datang sampai sini."',
              en: 'A single tear traces her cheek before genuine relief softens her mouth. "Thank you for making it here."',
            },
            statDeltas: { clarity: 12, bond: 8 },
            nextNodeId: 'ending:gb_end_clean_goodbye',
          },
        },
      ],
    },

    gb_04_dawn_call: {
      id: 'gb_04_dawn_call',
      act: 3,
      chapter: { id: '07.45 · Ruang Direksi', en: '07:45 · Boardroom' },
      location: { id: 'Lantai 28 · Pagi Cerah', en: 'Floor 28 · Bright Morning' },
      title: { id: 'Tepuk Tangan dan Pesan dari Awan', en: 'Applause and a Message From Altitude' },
      atmosphere: 'indigo',
      paragraphs: [
        {
          id: 'Presentasimu disetujui tanpa revisi. Saat kamu keluar ruang rapat dan menyalakan ponsel yang baru terisi penuh, satu pesan terakhir masuk dari Wi-Fi pesawat sebelum lepas landas: "Aku dengar pesanmu. Sukses pagi ini, ya."',
          en: 'Your pitch passes without a single revision. Stepping into the hall and powering on your charged phone, one last message lands from boarding: "I heard you. Good luck this morning."',
        },
      ],
      choices: [
        {
          id: 'accept_morning_path',
          label: { id: 'Simpan pesan itu — melangkah penuh ke babak yang kamu pilih', en: 'Keep the message — step fully into the chapter you chose' },
          baseCommunityShare: 1.0,
          outcome: {
            narrative: {
              id: 'Cahaya pagi Jakarta memantul terang di kaca lobi. Kamu tahu persis apa yang kamu menangkan—dan apa yang kamu bayar untuk itu.',
              en: 'Morning glare flashes off the lobby glass. You know exactly what you won—and what you paid for it.',
            },
            statDeltas: { fortune: 8, clarity: 6 },
            nextNodeId: 'ending:gb_end_sunrise_pitch',
          },
        },
      ],
    },
  },
  endings: {
    gb_end_bridge: {
      id: 'gb_end_bridge',
      code: 'GMB-01',
      title: { id: 'Satu Kursi yang Disisakan', en: 'One Chair Left Open' },
      archetype: { id: 'Pemburu Waktu yang Berani', en: 'Chaser Against the Clock' },
      archetypeSubtitle: {
        id: 'Kamu memilih menerobos macet dan jadwal demi tidak meninggalkan pertanyaan seumur hidup.',
        en: 'You broke ranks with neat schedules rather than leave a lifelong question unasked.',
      },
      atmosphere: 'amber',
      quote: {
        id: 'Presentasi bisa dijadwal ulang; kereta terakhir hanya berangkat sekali.',
        en: 'Decks can be rescheduled; the last train only pulls out once.',
      },
      epilogue: [
        {
          id: 'Enam bulan kemudian, paspormu akhirnya mendapat cap yang sama. Kamu mungkin kehilangan satu promosi cepat, tapi tidak kehilangan alasan mengapa kamu bangun pagi.',
          en: 'Six months later, your passport earns the matching stamp. You missed one fast-track title, not the reason mornings feel warm.',
        },
      ],
      rarityFallback: 31.4,
      priority: 1,
      unlockHint: {
        id: 'Capai peron sebelum gerbang tutup dan minta satu kursi disisakan.',
        en: 'Reach Tari before boarding closes and ask to meet again in six months.',
      },
    },
    gb_end_clean_goodbye: {
      id: 'gb_end_clean_goodbye',
      code: 'GMB-02',
      title: { id: 'Perpisahan yang Selesai Baik-Baik', en: 'A Cleanly Finished Goodbye' },
      archetype: { id: 'Penutup Bab yang Dewasa', en: 'Keeper of Clean Closures' },
      archetypeSubtitle: {
        id: 'Kamu tahu bahwa mencintai seseorang kadang berarti hadir untuk melepaskannya tanpa beban.',
        en: 'You understood that caring sometimes means showing up simply to let go cleanly.',
      },
      atmosphere: 'sage',
      quote: {
        id: 'Tidak semua cerita yang berakhir itu gagal; sebagian memang tuntas di stasiun.',
        en: 'Not every story that ends has failed; some simply finish at the station.',
      },
      epilogue: [
        {
          id: 'Kamu pulang dengan kemeja agak lembap tapi hati yang jernih. Pukul tujuh pagi kamu tetap berdiri di ruang rapat—lelah, jujur, dan tak lagi menoleh ke belakang dengan rasa bersalah.',
          en: 'You walk home in damp cuffs and a remarkably clear chest. At seven you still take the floor—tired, whole, and free of lingering ghosts.',
        },
      ],
      rarityFallback: 42.1,
      priority: 2,
      unlockHint: {
        id: 'Temui Tari secara langsung dan lepaskan ia pergi tanpa ikatan.',
        en: 'Meet Tari face to face and wish her a light departure.',
      },
    },
    gb_end_sunrise_pitch: {
      id: 'gb_end_sunrise_pitch',
      code: 'GMB-03',
      title: { id: 'Lantai Dua Puluh Delapan', en: 'Floor Twenty-Eight at Sunrise' },
      archetype: { id: 'Penjaga Ambisi Dingin', en: 'Steward of the Climb' },
      archetypeSubtitle: {
        id: 'Kamu memilih kepastian yang ada di tangan daripada mengejar bayangan di hujan malam.',
        en: 'You held onto the concrete future in your hands rather than chase midnight silhouettes.',
      },
      atmosphere: 'indigo',
      quote: {
        id: 'Setiap kemenangan pagi hari punya satu malam yang tidak kita hadiri.',
        en: 'Every bright morning victory holds one midnight we chose not to attend.',
      },
      epilogue: [
        {
          id: 'Kontrak besar itu mengubah lintas kariermu. Setiap kali hujan turun di Jalan Thamrin lewat pukul sebelas malam, kamu masih sesekali ingat angka 4% di pojok layar ponselmu.',
          en: 'The deal reshapes your career. Whenever rain hits Thamrin past eleven at night, you still glance at the battery icon at the top of your screen.',
        },
      ],
      rarityFallback: 26.5,
      priority: 3,
      unlockHint: {
        id: 'Pilih pulang menyelesaikan presentasi jam tujuh pagi.',
        en: 'Turn back from gridlock and prioritize the 7 AM presentation.',
      },
    },
  },
};

export const WHATIF_BOOKSHOP: Scenario = {
  id: 'whatif-bookshop',
  mode: 'whatif',
  title: { id: 'Warisan Toko Buku 1978', en: 'The 1978 Bookshop' },
  subtitle: {
    id: 'Bandung · Tawaran pengembang Rp 2,4 Miliar · 72 Jam',
    en: 'Bandung · Rp 2.4B Buyout Offer · 72 Hours',
  },
  tagline: {
    id: 'Kakek mewariskan toko buku tua yang merugi dan sebuah amplop penawaran hotel butik. Negosiasi dan risiko menentukan nasib rak kayu jati ini.',
    en: 'Your grandfather leaves a bleeding 1978 bookshop alongside a boutique-hotel buyout offer. Every negotiation carries real odds.',
  },
  durationLabel: { id: '6 Menit · 3 Akhir', en: '6 Min · 3 Endings' },
  twistLabel: {
    id: 'Aturan Khusus: Negosiasi Berbasis Probabilitas',
    en: 'Twist: High-Stakes Probability Negotiations',
  },
  atmosphere: 'amber',
  initialStats: { vitality: 55, clarity: 60, bond: 58, fortune: 42 },
  startNodeId: 'bk_01_inventory',
  keepsakes: {
    bk_ledger: {
      id: 'bk_ledger',
      category: 'keepsake',
      name: { id: 'Buku Tamu 1978', en: '1978 Guestbook' },
      description: {
        id: 'Berisi tanda tangan penyair, mahasiswa, dan warga Braga selama hampir lima puluh tahun.',
        en: 'Signed by poets, students, and Braga neighbors across nearly five decades.',
      },
      originTag: { id: 'Jalan Braga · Bandung', en: 'Braga Street · Bandung' },
      icon: 'book',
    },
  },
  nodes: {
    bk_01_inventory: {
      id: 'bk_01_inventory',
      act: 1,
      chapter: { id: 'Hari 1 · Rak Berdebu', en: 'Day 1 · Dusty Shelves' },
      location: { id: 'Toko Buku Pelita · Bandung', en: 'Pelita Bookshop · Bandung' },
      title: { id: 'Tunggakan Pajak dan Amplop Krim', en: 'Back Taxes and a Cream Envelope' },
      atmosphere: 'amber',
      allowGhostEcho: true,
      paragraphs: [
        {
          id: 'Lonceng kuningan berdenting saat kamu mendorong pintu kayu toko mendiang Kakek. Bau kertas lama menyergap lembut—diikuti kenyataan dingin di meja kasir: tunggakan pajak bangunan tiga tahun dan atap belakang yang bocor.',
          en: 'The brass bell rings as you push open your late grandfather’s timber door. Warm paper dust greets you—followed by cold math on the counter: three years of back property taxes and a leaking rear roof.',
        },
        {
          id: 'Pengembang hotel dari Jakarta memberi batas tujuh puluh dua jam untuk penawaran tunai Rp 2,4 miliar. Di sisi lain, dua karyawan tua Kakek menatapmu tanpa berani bertanya apakah bulan depan mereka masih bekerja.',
          en: 'A Jakarta boutique-hotel developer gives you seventy-two hours on a Rp 2.4 billion cash buyout. Across the aisle, two aging clerks dust shelves without daring to ask if they have jobs next month.',
        },
      ],
      choices: [
        {
          id: 'audit_rare_books',
          label: { id: 'Periksa gudang belakang — cari cetakan pertama langka yang bisa menutupi utang pajak', en: 'Search the backroom archives — appraise rare first editions to clear the tax lien' },
          subtext: { id: 'Taruhan ketelitian: kalau ada edisi kolektor, kamu punya posisi tawar nyata.', en: 'A clarity wager: find true collector prints and you gain real leverage.' },
          impactHints: ['clarity', 'fortune'],
          isPivotal: true,
          baseCommunityShare: 0.56,
          riskCheck: {
            stat: 'clarity',
            baseChance: 0.62,
            statWeight: 0.006,
            successLabel: { id: 'Ditemukan 14 jilid langka era 1950–60an', en: 'Found 14 rare 1950s–60s editions' },
            failureLabel: { id: 'Sebagian besar rusak dimakan rayap', en: 'Mostly termite-damaged' },
            onSuccess: {
              narrative: {
                id: 'Di dalam peti besi tua di bawah tangga, kamu menemukan koleksi terbitan sastra awal kemerdekaan terbungkus kertas minyak utuh. Nilainya cukup menutup seluruh pajak dan renovasi atap.',
                en: 'Inside a tin trunk beneath the stairs lie intact early-independence literary editions wrapped in oil paper—enough to clear every back tax and repair the roof.',
              },
              statDeltas: { fortune: 18, clarity: 8 },
              flagMutations: [{ key: 'bk_found_archive', value: true }],
              grantKeepsakeId: 'bk_ledger',
              nextNodeId: 'bk_02_meeting',
            },
            onFailure: {
              narrative: {
                id: 'Rayap lebih cepat darimu. Yang selamat hanya buku tamu tahun 1978 berisi puluhan nama yang pernah duduk di bangku kayu ini.',
                en: 'Termites beat you to it. Only the 1978 guestbook survives intact, crowded with five decades of handwritten notes.',
              },
              statDeltas: { fortune: -4, bond: 6, clarity: 4 },
              grantKeepsakeId: 'bk_ledger',
              nextNodeId: 'bk_02_meeting',
            },
          },
        },
        {
          id: 'call_community_coop',
          label: { id: 'Kumpulkan pelanggan setia malam ini — tawarkan skema koperasi pembaca', en: 'Gather loyal readers tonight — pitch a reader-owned cooperative' },
          subtext: { id: 'Mengubah warisan keluarga menjadi milik bersama.', en: 'Turns a family burden into a shared civic room.' },
          impactHints: ['bond', 'fortune'],
          isPivotal: true,
          baseCommunityShare: 0.44,
          outcome: {
            narrative: {
              id: 'Dua puluh tiga orang duduk di lantai toko sambil minum bajigur hangat. Belum cukup menandingi uang pengembang, tapi ruangan ini mendadak terasa bernapas lagi.',
              en: 'Twenty-three people sit cross-legged between aisles drinking warm spiced coconut milk. Not hotel money, yet the room suddenly breathes again.',
            },
            statDeltas: { bond: 14, fortune: 6 },
            flagMutations: [{ key: 'bk_coop_formed', value: true }],
            grantKeepsakeId: 'bk_ledger',
            nextNodeId: 'bk_02_meeting',
          },
        },
      ],
    },

    bk_02_meeting: {
      id: 'bk_02_meeting',
      act: 2,
      chapter: { id: 'Hari 2 · Meja Kopi', en: 'Day 2 · The Negotiation' },
      location: { id: 'Braga · Sore Mendung', en: 'Braga · Overcast Afternoon' },
      title: { id: 'Tawaran Kedua dari Jakarta', en: 'The Counter-Offer' },
      atmosphere: 'indigo',
      paragraphs: [
        {
          id: 'Perwakilan pengembang, Ibu Mira, datang membawa maket arsitektur yang mengilap. Ia menawarkan dua pilihan baru: jual penuh hari ini dengan tambahan bonus pesangon besar bagi kedua karyawan Kakek, atau skema kerja sama di mana lantai dasar tetap jadi toko buku mungil di dalam lobi hotel mereka.',
          en: 'The developer’s lead, Ibu Mira, arrives with a sleek architectural model. She puts two new structures on the table: full sale today with generous severance for both old clerks, or a hybrid lease where the ground floor remains a small curated bookshop inside their hotel lobby.',
        },
      ],
      choices: [
        {
          id: 'negotiate_hybrid_clause',
          label: { id: 'Tawar skema lantai dasar — syaratkan hak kelola penuh 20 tahun dan kontrak tetap karyawan', en: 'Negotiate the ground-floor hybrid — demand a 20-year covenant and permanent clerk contracts' },
          subtext: { id: 'Jika berhasil, toko tetap hidup dengan modal besar; jika gagal, mereka menarik semua tawaran.', en: 'Win and the shop lives backed by hotel traffic; lose and they walk.' },
          impactHints: ['clarity', 'fortune', 'bond'],
          isPivotal: true,
          baseCommunityShare: 0.51,
          riskCheck: {
            stat: 'clarity',
            baseChance: 0.55,
            statWeight: 0.006,
            bonusKeepsakeId: 'bk_ledger',
            bonusKeepsakeAmount: 0.16,
            successLabel: { id: 'Klausul 20 tahun disetujui direksi', en: '20-year covenant approved' },
            failureLabel: { id: 'Direksi menolak batas kendali', en: 'Board rejects the covenant' },
            onSuccess: {
              narrative: {
                id: 'Kamu membuka buku tamu 1978 di hadapannya—menunjukkan bahwa jiwa jalan ini adalah alasan hotel mereka ingin berdiri di sini. Sore berikutnya kontrak perjanjian 20 tahun ditandatangani.',
                en: 'You open the 1978 guestbook before her—proving this room’s history is the very reason guests want this street. The next evening, the 20-year covenant is signed.',
              },
              statDeltas: { fortune: 14, bond: 10, clarity: 10 },
              nextNodeId: 'ending:bk_end_hybrid',
            },
            onFailure: {
              narrative: {
                id: 'Ibu Mira menutup mapnya dengan sopan. "Kami butuh kendali penuh atas properti." Kamu berdiri sendirian di pintu kaca, kembali ke hitungan dasar.',
                en: 'Ibu Mira closes her folio politely. "We require full property control." You stand alone behind the glass, back to square one.',
              },
              statDeltas: { fortune: -6, clarity: 6 },
              nextNodeId: 'bk_03_final_stand',
            },
          },
        },
        {
          id: 'sell_with_dignity',
          label: { id: 'Terima penjualan penuh dengan syarat pesangon besar dan arsip dipindah ke perpustakaan kota', en: 'Accept full sale with ironclad clerk pensions and donate the archive to the city library' },
          subtext: { id: 'Menutup babak 1978 dengan terhormat tanpa membuat siapa pun terlantar.', en: 'Closes 1978 cleanly without leaving anyone stranded.' },
          impactHints: ['fortune', 'vitality', 'bond'],
          isPivotal: true,
          baseCommunityShare: 0.25,
          outcome: {
            narrative: {
              id: 'Kedua karyawan Kakek pulang dengan dana pensiun yang cukup membeli rumah kecil di Lembang. Di hari terakhir, kamu mengunci pintu kayu untuk terakhir kalinya.',
              en: 'Both aging clerks retire comfortably to Lembang. On the final evening, you turn the timber lock one last time.',
            },
            statDeltas: { fortune: 24, vitality: 8, bond: -4 },
            nextNodeId: 'ending:bk_end_sold',
          },
        },
        {
          id: 'reject_outright',
          label: { id: 'Tolak seluruh tawaran pengembang — pertahankan bangunan asli seutuhnya', en: 'Reject the buyout outright — defend the original timber walls' },
          subtext: { id: 'Jalan paling berat secara finansial, tapi tak satu pun rak berubah jadi lobi hotel.', en: 'Steepest financial climb, not a single shelf traded away.' },
          impactHints: ['bond', 'fortune'],
          isPivotal: true,
          baseCommunityShare: 0.24,
          outcome: {
            narrative: {
              id: 'Ibu Mira mengangguk hormat lalu pergi. Malam ini atap belakang masih perlu ditambal dan kasir masih butuh rencana nyata.',
              en: 'Ibu Mira nods respectfully and leaves. Tonight the rear roof still needs patching and the register still needs a real plan.',
            },
            statDeltas: { bond: 10, fortune: -6 },
            nextNodeId: 'bk_03_final_stand',
          },
        },
      ],
    },

    bk_03_final_stand: {
      id: 'bk_03_final_stand',
      act: 3,
      chapter: { id: 'Hari 3 · Tanda Buka', en: 'Day 3 · Open Sign' },
      location: { id: 'Toko Buku Pelita · Pagi', en: 'Pelita Bookshop · Morning' },
      title: { id: 'Menyalakan Lampu Kuning Lagi', en: 'Switching On the Warm Bulbs Again' },
      atmosphere: 'amber',
      paragraphs: [
        {
          id: 'Tujuh puluh dua jam berakhir. Kamu menyapu lantai ubin tua dan menata ulang jendela depan dengan meja baca kecil dan kopi tubruk gratis bagi siapa pun yang membaca lebih dari satu jam.',
          en: 'Seventy-two hours expire. You sweep the patterned floor tiles and reset the front window with a reading table and hot brewed coffee for anyone who stays an hour.',
        },
      ],
      choices: [
        {
          id: 'flip_open_sign',
          label: { id: 'Balik papan kayu ke sisi "BUKA" — bangun ulang Pelita dengan cara baru', en: 'Flip the wooden sign to "OPEN" — rebuild Pelita on new terms' },
          baseCommunityShare: 1.0,
          outcome: {
            narrative: {
              id: 'Lonceng kuningan berdenting menyambut pengunjung pertama pukul sembilan tepat.',
              en: 'The brass bell chimes for the first reader at nine sharp.',
            },
            statDeltas: { bond: 10, clarity: 6 },
            nextNodeId: 'ending:bk_end_independent',
          },
        },
      ],
    },
  },
  endings: {
    bk_end_hybrid: {
      id: 'bk_end_hybrid',
      code: 'BK-01',
      title: { id: 'Rak Jati di Tengah Kota Baru', en: 'Teak Shelves in a New City' },
      archetype: { id: 'Negosiator yang Berakar', en: 'Rooted Negotiator' },
      archetypeSubtitle: {
        id: 'Kamu menemukan cara menjembatani masa lalu dan modal baru tanpa kehilangan jiwa ruangan.',
        en: 'You bridged heritage and new capital without selling the soul of the room.',
      },
      atmosphere: 'amber',
      quote: {
        id: 'Bertahan tidak selalu berarti menolak berubah; kadang berarti menulis sendiri syarat perubahannya.',
        en: 'Survival doesn’t always mean refusing change—sometimes it means writing the contract.',
      },
      epilogue: [
        {
          id: 'Toko Buku Pelita kini ramai setiap akhir pekan—dilindungi klausul dua puluh tahun, atapnya tak lagi bocor, dan buku tamu 1978 terus bertambah halaman baru.',
          en: 'Pelita Bookshop hums every weekend—protected by a twenty-year covenant, dry overhead, with new signatures filling the 1978 guestbook.',
        },
      ],
      rarityFallback: 34.8,
      priority: 1,
      unlockHint: {
        id: 'Menangkan negosiasi klausul 20 tahun dengan bantuan Buku Tamu 1978.',
        en: 'Win the 20-year ground-floor covenant negotiation.',
      },
    },
    bk_end_independent: {
      id: 'bk_end_independent',
      code: 'BK-02',
      title: { id: 'Pelita yang Tak Padam', en: 'The Unbought Bookshop' },
      archetype: { id: 'Penjaga Api Kecil', en: 'Keeper of Small Fires' },
      archetypeSubtitle: {
        id: 'Margin tipis, atap tambalan, tapi seluruh temboknya tetap milik pembaca dan kenangan.',
        en: 'Thin margins, patched tiles, and every brick still belongs to readers.',
      },
      atmosphere: 'sage',
      quote: {
        id: 'Sebuah kota menjadi miskin saat tak ada lagi tempat duduk yang tidak menagih sewa per jam.',
        en: 'A city grows poor the day it loses every chair that doesn’t bill by the hour.',
      },
      epilogue: [
        {
          id: 'Pelita tidak menjadi kaya, tapi menjadi ruang paling hangat di Jalan Braga—hidup dari pembaca setia, klub buku Jumat malam, dan orang-orang yang menolak kota tanpa jeda.',
          en: 'Pelita never turns wealthy, yet becomes the warmest room on Braga—sustained by loyal readers, Friday salons, and neighbors who refuse a breathless city.',
        },
      ],
      rarityFallback: 39.2,
      priority: 2,
      unlockHint: {
        id: 'Tolak pengembang atau lanjutkan mandiri setelah negosiasi buntu.',
        en: 'Keep Pelita independent and reopen on your own terms.',
      },
    },
    bk_end_sold: {
      id: 'bk_end_sold',
      code: 'BK-03',
      title: { id: 'Halaman Terakhir yang Rapi', en: 'A Clean Final Chapter' },
      archetype: { id: 'Pengurus Warisan yang Realistis', en: 'Pragmatic Steward' },
      archetypeSubtitle: {
        id: 'Kamu memilih kesejahteraan orang-orang yang masih hidup daripada memaksa dinding tua menanggung utang.',
        en: 'You chose the dignity of living people over forcing old plaster to carry endless debt.',
      },
      atmosphere: 'indigo',
      quote: {
        id: 'Kakek mencintai buku, tapi ia lebih mencintai orang-orang yang menjaga tokonya.',
        en: 'Grandfather loved books, yet he loved the people behind the counter more.',
      },
      epilogue: [
        {
          id: 'Koleksi langka Kakek kini dapat dibaca gratis di ruang arsip perpustakaan kota, sementara kedua karyawan lamanya menikmati pensiun tenang tanpa cemas.',
          en: 'Your grandfather’s rare editions now sit open to the public in the city archive, while both clerks rest easy in retirement.',
        },
      ],
      rarityFallback: 26.0,
      priority: 3,
      unlockHint: {
        id: 'Lepas properti dengan syarat pensiun penuh bagi karyawan dan donasi arsip.',
        en: 'Close the full sale with ironclad clerk pensions and a public archive donation.',
      },
    },
  },
};

export const WHATIF_ALGORITHM: Scenario = {
  id: 'whatif-algorithm',
  mode: 'whatif',
  title: { id: 'Algoritma Kejujuran', en: 'The Honesty Algorithm' },
  subtitle: {
    id: 'Jakarta · 48 Jam Sebelum Rilis · Kredit Mikro',
    en: 'Jakarta · 48 Hours to Launch · Micro-Lending',
  },
  tagline: {
    id: 'Sebagai engineer muda di startup fintech, kamu menemukan baris kode yang diam-diam mematok bunga lebih tinggi pada peminjam paling rentan.',
    en: 'As a junior engineer at a Jakarta fintech, you spot a silent weight in the scoring model that hikes rates on the most desperate borrowers.',
  },
  durationLabel: { id: '5 Menit · 3 Akhir', en: '5 Min · 3 Endings' },
  twistLabel: {
    id: 'Aturan Khusus: Tekanan Whistleblower & Jejak Integritas',
    en: 'Twist: Whistleblower Tension & Hidden Integrity Flags',
  },
  atmosphere: 'indigo',
  initialStats: { vitality: 56, clarity: 66, bond: 50, fortune: 58 },
  startNodeId: 'al_01_diff',
  keepsakes: {
    al_commit_log: {
      id: 'al_commit_log',
      category: 'keepsake',
      name: { id: 'Salinan Log Commit #884', en: 'Commit #884 Diff Printout' },
      description: {
        id: 'Bukti baris kode pembobotan yang tidak pernah masuk dokumentasi publik.',
        en: 'Proof of the silent scoring weights omitted from public compliance docs.',
      },
      originTag: { id: 'Repositori Produksi · 22.14', en: 'Production Repo · 22:14' },
      icon: 'shield',
    },
  },
  nodes: {
    al_01_diff: {
      id: 'al_01_diff',
      act: 1,
      chapter: { id: 'H-2 · Pukul 22.14', en: 'T-48h · 22:14' },
      location: { id: 'Kantor Fintech · Mega Kuningan', en: 'Fintech Office · Mega Kuningan' },
      title: { id: 'Tiga Baris di File Scoring', en: 'Three Lines in scoring.py' },
      atmosphere: 'indigo',
      allowGhostEcho: true,
      paragraphs: [
        {
          id: 'Kantor tinggal tiga orang. Saat mengecek perubahan terakhir sebelum peluncuran nasional lusa, matamu berhenti di tiga baris fungsi baru: peminjam dengan saldo di bawah lima ratus ribu dan jam pengajuan lewat tengah malam otomatis masuk kategori "urgensi tinggi"—dengan biaya layanan tambahan 9%.',
          en: 'Only three desks remain lit. Reviewing the release diff for Thursday’s national launch, your cursor freezes on three new lines: applicants with low balances applying past midnight are tagged "high urgency"—adding a silent 9% fee.',
        },
        {
          id: 'Di Slack, CTO-mu sedang merayakan target pendanaan Seri B yang bergantung pada angka margin peluncuran minggu ini. Di sebelah meja, kontrak vesting saham pertamamu baru jatuh tempo bulan depan.',
          en: 'On Slack, your CTO is celebrating a Series B tranche tied directly to this release’s margin targets. On your desk sits your first equity vesting cliff—thirty days away.',
        },
      ],
      choices: [
        {
          id: 'confront_cto_internal',
          label: { id: 'Simpan log commit dan minta pertemuan empat mata dengan CTO besok pagi', en: 'Archive the commit log and request a private meeting with the CTO at 9 AM' },
          subtext: { id: 'Memberi ruang perbaikan internal dulu, walau sekarang ia tahu kamu melihatnya.', en: 'Gives leadership a chance to fix it quietly—while putting you on their radar.' },
          impactHints: ['clarity', 'fortune'],
          isPivotal: true,
          baseCommunityShare: 0.56,
          outcome: {
            narrative: {
              id: 'Kamu mengunduh bukti diff ke diska lepas sebelum mengunci layar. Malam itu kamu hanya tidur tiga jam.',
              en: 'You copy the signed diff to an offline drive before locking your screen. You sleep three hours.',
            },
            statDeltas: { clarity: 8, vitality: -5 },
            flagMutations: [{ key: 'al_spoke_up', value: true }],
            grantKeepsakeId: 'al_commit_log',
            nextNodeId: 'al_02_pressure',
          },
        },
        {
          id: 'patch_quietly_push',
          label: { id: 'Hapus tiga baris itu di cabang rilis sebagai "perbaikan bug" tanpa gaduh', en: 'Strip those three lines in a quiet release patch labeled "edge-case fix"' },
          subtext: { id: 'Berisiko tinggi kalau terdeteksi tim produk sebelum rilis.', en: 'High-wire gamble if product catches the diff before deploy.' },
          impactHints: ['clarity', 'fortune', 'vitality'],
          isPivotal: true,
          baseCommunityShare: 0.28,
          riskCheck: {
            stat: 'clarity',
            baseChance: 0.52,
            statWeight: 0.005,
            successLabel: { id: 'Patch lolos sampai produksi', en: 'Clean patch ships to production' },
            failureLabel: { id: 'Product Lead membatalkan commit-mu', en: 'Product Lead reverts your commit' },
            onSuccess: {
              narrative: {
                id: 'Peluncuran berjalan tanpa klausul gelap itu. Baru dua minggu kemudian tim produk menyadarinya—saat angka kepuasan pengguna justru melonjak.',
                en: 'Launch goes live clean. Product only notices two weeks later—when borrower repayment rates outperform forecasts.',
              },
              statDeltas: { clarity: 10, bond: 8, fortune: 4 },
              flagMutations: [{ key: 'al_silent_win', value: true }],
              grantKeepsakeId: 'al_commit_log',
              nextNodeId: 'al_02_pressure',
            },
            onFailure: {
              narrative: {
                id: 'Pukul delapan pagi notifikasi "Revert" masuk disertai undangan rapat darurat dengan CTO dan HR.',
                en: 'At 8 AM a revert notification pings, followed by a calendar invite from the CTO and HR.',
              },
              statDeltas: { fortune: -10, vitality: -6, clarity: 6 },
              flagMutations: [{ key: 'al_caught_patch', value: true }],
              grantKeepsakeId: 'al_commit_log',
              nextNodeId: 'al_02_pressure',
            },
          },
        },
        {
          id: 'stay_silent_vest',
          label: { id: 'Tutup tab diff — tunggu vesting bulan depan dulu sebelum mencari kantor lain', en: 'Close the diff — wait thirty days for vesting, then quietly look elsewhere' },
          subtext: { id: 'Rasional secara ekonomi, tapi puluhan ribu peminjam menanggungnya mulai lusa.', en: 'Financially neat; tens of thousands of borrowers absorb it Thursday.' },
          impactHints: ['fortune', 'clarity'],
          isPivotal: true,
          baseCommunityShare: 0.16,
          outcome: {
            narrative: {
              id: 'Kamu menekan tombol "Approve" pada pull request itu dengan jari yang terasa dingin. Slack langsung penuh emoji roket.',
              en: 'You click "Approve" with cold fingertips. Slack fills immediately with rocket emojis.',
            },
            statDeltas: { fortune: 14, clarity: -14, bond: -6 },
            flagMutations: [{ key: 'al_approved_dark', value: true }],
            nextNodeId: 'al_02_pressure',
          },
        },
      ],
    },

    al_02_pressure: {
      id: 'al_02_pressure',
      act: 2,
      chapter: { id: 'H-1 · Ruang Kaca', en: 'T-24h · Glass Room' },
      location: { id: 'Ruang Rapat Kecil · Pukul 14.00', en: 'Small Meeting Room · 14:00' },
      title: { id: 'Tawaran Kenaikan Pangkat dan NDA Baru', en: 'A Promotion and a Fresh NDA' },
      atmosphere: 'crimson',
      timerSeconds: 20,
      paragraphs: [
        {
          id: 'Keesokan siangnya, CTO mengajakmu bicara berdua. Ia tidak marah—justru terlalu tenang. "Pasar kredit mikro itu keras. Kalau kita tidak jaga margin kuartal ini, 80 karyawan di lantai ini bisa di-PHK."',
          en: 'Next afternoon, the CTO pulls you into a corner room. He isn’t angry—almost too calm. "Micro-lending margins are brutal. Miss this quarter and eighty people on this floor lose their jobs."',
        },
        {
          id: 'Ia menaruh lembar NDA tambahan dan promosi Senior Engineer di depanmu. Dua jam lagi jurnalis investigasi teknologi yang pernah mewawancaraimu di kampus menelepon menanyakan isu di industri fintech.',
          en: 'He slides across a revised NDA alongside a Senior Engineer promotion. In two hours, a tech journalist from your college paper is calling about industry fee practices.',
        },
      ],
      timeoutOutcome: {
        narrative: {
          id: 'Kamu tak menandatangani apa pun dan tak mengangkat telepon jurnalis. Keesokan harinya kamu meletakkan surat pengunduran diri di meja HR tanpa bicara lagi.',
          en: 'You sign nothing and let the reporter’s call ring out. Next morning you lay a plain resignation letter on HR’s desk.',
        },
        statDeltas: { clarity: 4, fortune: -8 },
        nextNodeId: 'ending:al_end_quiet_walk',
      },
      choices: [
        {
          id: 'leak_evidence_regulator',
          label: { id: 'Tolak NDA — kirim salinan log commit secara anonim ke regulator & jurnalis', en: 'Refuse the NDA — send the commit diff to regulators and the reporter' },
          subtext: { id: 'Kariermu di industri ini akan penuh badai, tapi praktik itu berhenti sebelum meluas.', en: 'Ignites a career storm, halts the dark pattern before launch.' },
          impactHints: ['clarity', 'fortune', 'bond'],
          isPivotal: true,
          baseCommunityShare: 0.48,
          outcome: {
            narrative: {
              id: 'Dua belas jam kemudian peluncuran dibekukan untuk audit. Ponselmu tidak berhenti bergetar, tapi punggungmu akhirnya lurus lagi.',
              en: 'Twelve hours later the launch freezes pending audit. Your phone won’t stop vibrating, yet your spine finally straightens.',
            },
            statDeltas: { clarity: 16, bond: 10, fortune: -18 },
            nextNodeId: 'ending:al_end_whistleblower',
          },
        },
        {
          id: 'resign_cleanly',
          label: { id: 'Tolak promosi, mengundurkan diri hari ini, tanpa membocorkan kode internal', en: 'Decline the promotion and resign cleanly today without leaking internal code' },
          subtext: { id: 'Tanganmu bersih secara hukum dan moral pribadi, meski sistem itu masih berjalan.', en: 'Clean hands legally and personally, even if the engine keeps spinning.' },
          impactHints: ['vitality', 'clarity'],
          isPivotal: true,
          baseCommunityShare: 0.34,
          outcome: {
            narrative: {
              id: 'Kamu mengembalikan laptop kantor pukul lima sore dan berjalan kaki sampai stasiun MRT sambil menghirup udara hujan.',
              en: 'You hand back your company laptop at five and walk to the MRT breathing damp street air.',
            },
            statDeltas: { clarity: 8, vitality: 6, fortune: -8 },
            nextNodeId: 'ending:al_end_quiet_walk',
          },
        },
        {
          id: 'sign_stay_inside',
          label: { id: 'Tanda tangani promosi — selamatkan 80 rekan kerja dan ubah arsitektur dari dalam', en: 'Sign and stay — protect eighty coworkers’ paychecks and fight from inside' },
          subtext: { id: 'Kompromi paling manusiawi sekaligus paling mudah melunturkan batasmu sendiri.', en: 'The most human compromise—and the easiest slope to lose track of.' },
          impactHints: ['fortune', 'clarity'],
          isPivotal: true,
          baseCommunityShare: 0.18,
          outcome: {
            narrative: {
              id: 'Pendanaan Seri B ditutup mulus. Enam bulan kemudian kamu berhasil menurunkan biaya tambahan itu dari 9% ke 4%—tapi tidak pernah benar-benar ke nol.',
              en: 'Series B closes smoothly. Six months later you manage to whittle the hidden fee from 9% down to 4%—never quite to zero.',
            },
            statDeltas: { fortune: 16, clarity: -8, bond: 2 },
            nextNodeId: 'ending:al_end_insider',
          },
        },
      ],
    },
  },
  endings: {
    al_end_whistleblower: {
      id: 'al_end_whistleblower',
      code: 'ALG-01',
      title: { id: 'Pemutus Sirkuit', en: 'The Circuit Breaker' },
      archetype: { id: 'Saksi yang Tidak Menoleh', en: 'The Unblinking Witness' },
      archetypeSubtitle: {
        id: 'Kamu memilih menghentikan luka pada orang asing dengan harga kenyamananmu sendiri.',
        en: 'You stopped harm to strangers at the direct price of your own comfort.',
      },
      atmosphere: 'sage',
      quote: {
        id: 'Kode tidak punya nurani; hanya orang yang menekan tombol deploy yang punya.',
        en: 'Code has no conscience; only the hand hovering over deploy does.',
      },
      epilogue: [
        {
          id: 'Enam bulan kamu kesulitan mendapat panggilan kerja dari perusahaan besar—sampai sebuah organisasi layanan publik digital mengundangmu membangun sistem keuangan yang transparan sejak baris pertama.',
          en: 'For six months big firms dodge your resume—until a civic digital initiative invites you to architect transparent public lending from line one.',
        },
      ],
      rarityFallback: 41.6,
      priority: 1,
      unlockHint: {
        id: 'Tolak NDA dan serahkan bukti ke regulator sebelum rilis.',
        en: 'Refuse the NDA and disclose the commit diff before launch.',
      },
    },
    al_end_quiet_walk: {
      id: 'al_end_quiet_walk',
      code: 'ALG-02',
      title: { id: 'Keluar Tanpa Tepuk Tangan', en: 'Walking Out Without Applause' },
      archetype: { id: 'Penjaga Batas Pribadi', en: 'Keeper of Quiet Lines' },
      archetypeSubtitle: {
        id: 'Kamu menolak ikut menandatangani sesuatu yang salah, tanpa menjadikan dirimu martir.',
        en: 'You refused to co-sign a quiet wrong without turning yourself into a headline.',
      },
      atmosphere: 'indigo',
      quote: {
        id: 'Terkadang integritas bentuknya tidak heroik—cuma mengembalikan kartu akses di sore biasa.',
        en: 'Integrity rarely looks heroic—sometimes it is just handing back a keycard on a Tuesday.',
      },
      epilogue: [
        {
          id: 'Kamu pindah ke tim kecil dengan gaji sedikit lebih rendah dan tidur malam yang jauh lebih dalam. Sesekali kamu masih membaca berita tentang bekas kantormu dari jauh.',
          en: 'You join a smaller studio for slightly less pay and far deeper sleep, reading news of your old company from across town.',
        },
      ],
      rarityFallback: 35.1,
      priority: 2,
      unlockHint: {
        id: 'Mengundurkan diri dengan bersih tanpa menandatangani NDA baru.',
        en: 'Resign cleanly without taking the hush promotion.',
      },
    },
    al_end_insider: {
      id: 'al_end_insider',
      code: 'ALG-03',
      title: { id: 'Empat Persen Sisa', en: 'Four Percent Remaining' },
      archetype: { id: 'Pragmatis di Dalam Mesin', en: 'Pragmatist Inside the Machine' },
      archetypeSubtitle: {
        id: 'Kamu memilih menyelamatkan yang dekat sambil menerima kompromi yang tidak pernah benar-benar bersih.',
        en: 'You protected the team in front of you while living with a compromise that never quite washes clean.',
      },
      atmosphere: 'crimson',
      quote: {
        id: 'Mengubah sistem dari dalam selalu meninggalkan sedikit minyak mesin di ujung jarimu.',
        en: 'Reforming a machine from inside always leaves grease beneath your fingernails.',
      },
      epilogue: [
        {
          id: 'Delapan puluh orang tetap menerima gaji tepat waktu, sahammu cair, dan kamu berhasil memotong separuh biaya gelap itu—sambil terus bertanya apakah separuh cukup.',
          en: 'Eighty people keep their paychecks, your equity vests, and you cut the hidden fee in half—forever wondering if half was enough.',
        },
      ],
      rarityFallback: 23.3,
      priority: 3,
      unlockHint: {
        id: 'Terima promosi dan bertahan untuk bernegosiasi dari dalam.',
        en: 'Accept the promotion to protect coworkers and push from inside.',
      },
    },
  },
};

import {
  WHATIF_CAFE_LEASE,
  WHATIF_2036_LETTER,
  WHATIF_SCHOLARSHIP_EVE,
} from './whatIfScenariosExtra';

export const WHATIF_SCENARIOS: Scenario[] = [
  WHATIF_GAMBIR,
  WHATIF_BOOKSHOP,
  WHATIF_ALGORITHM,
  WHATIF_CAFE_LEASE,
  WHATIF_2036_LETTER,
  WHATIF_SCHOLARSHIP_EVE,
];

export {
  WHATIF_CAFE_LEASE,
  WHATIF_2036_LETTER,
  WHATIF_SCHOLARSHIP_EVE,
};
