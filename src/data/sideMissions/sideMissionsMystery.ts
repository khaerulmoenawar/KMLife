import { SideMission } from '@/types/story';

/**
 * 7 Multi-Step Mystery & Urban Secret Side Missions (3 steps each).
 * Rewards include Tugu Locker #19 Key (unlocks Ch 5 archival revelation) & Sinta's Reporting Notebook.
 */
export const MYSTERY_SIDE_MISSIONS: SideMission[] = [
  {
    id: 'sm_mystery_locker_19',
    category: 'mystery',
    title: { id: 'Rahasia Loker #19 Stasiun Tugu', en: 'Tugu Station Locker #19' },
    summary: {
      id: 'Di selipan sampul kaset lama Pak Harun terjatuh karcis penitipan bernomor 19 bertanggal Mei 1998. Telusuri jejaknya bersama Nadia.',
      en: 'A May 1998 storage ticket numbered #19 slips out of Pak Harun’s cassette case. Trace its story with Nadia.',
    },
    giverNpcId: 'harun',
    unlockAct: 2,
    deadlineTurns: 12,
    rewardKeepsakeId: 'quest_station_locker_key',
    rewardStatDeltas: { clarity: 7, bond: 4 },
    rewardAffinityDelta: 12,
    completionFlag: 'quest_locker_19_done',
    mainStoryPayoffHint: {
      id: 'Menghasilkan Kunci Loker #19 — membuka pengungkapan arsip tersembunyi di Babak V.',
      en: 'Rewards Tugu Locker #19 Key — unlocks a hidden archival revelation in Chapter V.',
    },
    steps: [
      {
        id: 'sm_my1_s1',
        title: { id: 'Langkah 1 · Karcis Kertas Kuning', en: 'Step 1 · Yellow Storage Ticket' },
        location: { id: 'Ruang Musik Pak Harun', en: 'Pak Harun’s Music Room' },
        prompt: {
          id: 'Pak Harun memandangi potongan kertas 1998 itu agak kaget: "Astaga... itu titipan sahabatku sebelum ia pindah ke luar negeri. Aku kira lokernya sudah dibongkar puluhan tahun lalu."',
          en: 'Pak Harun stares at the 1998 stub in quiet surprise: "Goodness… a close friend left that before moving abroad. I assumed those lockers were dismantled decades ago."',
        },
        speakerExpression: 'shocked',
        choices: [
          {
            id: 'check_station_archive_desk',
            label: { id: 'Datangi kantor arsip barang tak bertuan di sisi utara Stasiun Tugu', en: 'Visit the unclaimed-property archive desk on Tugu Station’s north wing' },
            outcomeText: {
              id: 'Petugas senior mengenali nomor serinya—kotak besi lama itu ternyata dipindahkan utuh ke gudang inventaris!',
              en: 'A veteran clerk recognizes the serial stamp—the old tin box was moved intact into long-term inventory!',
            },
            statDeltas: { clarity: 5 },
            npcAffinityDeltas: { harun: 5, nadia: 4 },
            reactionExpression: 'happy',
          },
          {
            id: 'inspect_back_of_ticket',
            label: { id: 'Periksa catatan pensil samar di balik karcis di bawah lampu meja', en: 'Inspect faint pencil notes on the ticket’s back under a warm desk lamp' },
            requiredTrait: 'observant',
            badgeTone: 'cobalt',
            outcomeText: {
              id: 'Terbaca tiga kata kecil: "Untuk anak bengkel." Ternyata nama Ayahmu juga ada di cerita 1998 ini!',
              en: 'Three faint words emerge: "For the workshop kid." Your own father is part of this 1998 thread!',
            },
            statDeltas: { clarity: 6, bond: 3 },
            npcAffinityDeltas: { harun: 6, ayah: 4 },
            reactionExpression: 'shocked',
          },
        ],
      },
      {
        id: 'sm_my1_s2',
        title: { id: 'Langkah 2 · Gudang Inventaris Tua', en: 'Step 2 · The Old Inventory Vault' },
        location: { id: 'Sayap Utara Stasiun Tugu', en: 'Tugu Station North Wing' },
        prompt: {
          id: 'Di rak paling atas berdebu, kotak kaleng bertuliskan #19 masih terkunci rapi. Petugas meminta surat kuasa bermaterai atau bukti hubungan keluarga.',
          en: 'High on a dusty rack sits tin box #19, still locked. The clerk requests formal authorization or proof of connection.',
        },
        speakerExpression: 'worried',
        choices: [
          {
            id: 'bring_harun_in_person',
            label: { id: 'Jemput Pak Harun langsung membawa KTP dan foto grup musik 1998', en: 'Bring Pak Harun in person with his ID and a 1998 band photograph' },
            outcomeText: {
              id: 'Melihat foto hitam-putih itu, petugas tersenyum hangat dan menyerahkan kunci kuningan #19 dengan berita acara resmi.',
              en: 'Seeing the black-and-white photo, the clerk smiles and signs over brass key #19 officially.',
            },
            statDeltas: { bond: 5, clarity: 4 },
            npcAffinityDeltas: { harun: 7 },
            reactionExpression: 'happy',
          },
          {
            id: 'ask_sinta_press_intro',
            label: { id: 'Minta bantuan surat pengantar arsip sejarah kota dari Sinta Dewi', en: 'Request a city-heritage archive letter from Sinta Dewi' },
            outcomeText: {
              id: 'Pintu arsip terbuka mulus dalam sehari, lengkap dengan izin menyalin gulungan filmnya.',
              en: 'The archive clears in a single day, with permission to scan the preserved film roll.',
            },
            statDeltas: { clarity: 6 },
            npcAffinityDeltas: { sinta: 5, harun: 4 },
            reactionExpression: 'smirk',
          },
        ],
      },
      {
        id: 'sm_my1_s3',
        title: { id: 'Langkah 3 · Gulungan Film Mei 1998', en: 'Step 3 · May 1998 Film Roll' },
        location: { id: 'Meja Cahaya · Malam', en: 'Light Table · Night' },
        prompt: {
          id: 'Di dalam kotak kaleng ada satu gulungan film 35mm, kunci kuningan #19, dan surat singkat tentang sekelompok anak muda yang menjaga toko dan warga saat malam genting 1998.',
          en: 'Inside lie an unprinted 35mm roll, brass key #19, and a brief note describing neighbors protecting alley shops through tense nights in 1998.',
        },
        speakerExpression: 'happy',
        choices: [
          {
            id: 'develop_film_safely',
            label: { id: 'Cuci gulungan filmnya di lab analog dan simpan kunci kuningan #19', en: 'Develop the roll at an analog lab and keep brass key #19 safe' },
            outcomeText: {
              id: 'Foto hitam-putih wajah muda Ayah dan Pak Harun berdiri di depan bengkel muncul perlahan di cairan pengembang.',
              en: 'Young silhouettes of your father and Pak Harun standing outside the workshop bloom slowly in the developer tray.',
            },
            statDeltas: { clarity: 6, bond: 6 },
            npcAffinityDeltas: { harun: 6, ayah: 6 },
            flagMutations: [{ key: 'saw_1998_workshop_photo', value: true }],
            reactionExpression: 'happy',
          },
          {
            id: 'share_with_nadia_archive',
            label: { id: 'Ajak Nadia mendokumentasikan kisah 1998 ini sebelum generasi mereka hilang', en: 'Partner with Nadia to record this 1998 neighborhood history while witnesses are here' },
            outcomeText: {
              id: 'Kunci kuningan #19 kini terasa lebih berat—bukan besi biasa, melainkan pintu masuk ke satu generasi.',
              en: 'Key #19 feels heavier now—not mere brass, but a doorway into an entire generation.',
            },
            statDeltas: { clarity: 7, bond: 5 },
            npcAffinityDeltas: { nadia: 6, harun: 5 },
            reactionExpression: 'happy',
          },
        ],
      },
    ],
  },

  {
    id: 'sm_mystery_sinta_notebook',
    category: 'mystery',
    title: { id: 'Jejak Lampu Jalan Padam', en: 'The Unlit Streetlamps' },
    summary: {
      id: 'Sinta menyelidiki proyek pengadaan lampu jalan kota yang separuh tiangnya tidak pernah menyala. Bantu verifikasi lapangan malam hari.',
      en: 'Sinta investigates a city streetlamp contract where half the poles never lit up. Help run night field checks.',
    },
    giverNpcId: 'sinta',
    unlockAct: 2,
    deadlineTurns: 11,
    rewardKeepsakeId: 'quest_press_card',
    rewardStatDeltas: { clarity: 7, bond: 4 },
    rewardAffinityDelta: 12,
    completionFlag: 'quest_press_notebook_done',
    mainStoryPayoffHint: {
      id: 'Menghasilkan Catatan Liputan Sinta — memperkuat jalur transparansi & liputan investigasi di Babak IV–V.',
      en: 'Rewards Sinta’s Reporting Notebook — empowers investigative & reform paths in Chapters IV–V.',
    },
    steps: [
      {
        id: 'sm_my2_s1',
        title: { id: 'Langkah 1 · Peta Titik Gelap', en: 'Step 1 · Mapping Dark Corners' },
        location: { id: 'Persimpangan Manggarai · 21.00', en: 'Manggarai Crossing · 21:00' },
        prompt: {
          id: 'Sinta memotret tiang lampu baru yang kabelnya cuma digulung isolasi hitam. "Di dokumen serah terima, 400 titik ini ditulis menyala 100%."',
          en: 'Sinta photographs a shiny lamp pole with loose wires taped shut. "The handover sheet claims all 400 poles are live."',
        },
        speakerExpression: 'angry',
        choices: [
          {
            id: 'log_gps_coordinates',
            label: { id: 'Catat 18 koordinat tiang mati secara sistematis lengkap dengan foto tanggal', en: 'Log 18 unlit poles systematically with GPS tags and timestamped shots' },
            outcomeText: {
              id: 'Sinta tersenyum tajam: "Data sebersih ini mustahil dibantah pakai alasan teknis."',
              en: 'Sinta gives a sharp nod: "Data this clean can’t be brushed off as a typo."',
            },
            statDeltas: { clarity: 5, vitality: -2 },
            npcAffinityDeltas: { sinta: 6 },
            reactionExpression: 'smirk',
          },
          {
            id: 'talk_to_night_vendors',
            label: { id: 'Wawancarai pedagang malam yang tahu persis kapan kontraktor berhenti datang', en: 'Interview night stall owners who watched the contractor vanish' },
            outcomeText: {
              id: 'Dua pedagang menyebut nama subkontraktor yang sama—kepingan terakhir yang Sinta cari.',
              en: 'Two stallholders name the exact subcontractor—the missing link Sinta needed.',
            },
            statDeltas: { bond: 4, clarity: 4 },
            npcAffinityDeltas: { sinta: 6 },
            reactionExpression: 'happy',
          },
        ],
      },
      {
        id: 'sm_my2_s2',
        title: { id: 'Langkah 2 · Telepon Peringatan', en: 'Step 2 · A Warning Call' },
        location: { id: 'Redaksi Kecil · Sore', en: 'Small Newsroom · Afternoon' },
        prompt: {
          id: 'Sehari sebelum terbit, nomor tak dikenal mengirim pesan sopan tapi dingin meminta liputan ditunda "demi menjaga iklim kerja sama."',
          en: 'The evening before print, an unknown number texts a polite chill asking to delay publication "for constructive harmony."',
        },
        speakerExpression: 'worried',
        choices: [
          {
            id: 'double_verify_before_print',
            label: { id: 'Periksa ulang seluruh dokumen tender bersama Tari agar tak ada celah gugatan', en: 'Triple-check every tender line with Tari so no defamation angle exists' },
            outcomeText: {
              id: 'Setiap angka cocok hingga koma terakhir. Liputan meluncur tanpa bisa disentuh.',
              en: 'Every decimal checks out. The story runs bulletproof.',
            },
            statDeltas: { clarity: 6 },
            npcAffinityDeltas: { sinta: 6, tari: 4 },
            reactionExpression: 'happy',
          },
          {
            id: 'co_publish_community_map',
            label: { id: 'Rilis peta interaktif warga agar publik bisa ikut menandai lampu mati', en: 'Publish an open citizen map so residents can pin dark poles too' },
            outcomeText: {
              id: 'Dalam dua puluh empat jam, tiga ratus warga ikut melapor. Cerita terlalu besar untuk diredam.',
              en: 'Within 24 hours, three hundred residents add pins. Far too wide to quiet down.',
            },
            statDeltas: { bond: 5, clarity: 5 },
            npcAffinityDeltas: { sinta: 7 },
            reactionExpression: 'happy',
          },
        ],
      },
      {
        id: 'sm_my2_s3',
        title: { id: 'Langkah 3 · Jalan yang Akhirnya Terang', en: 'Step 3 · Lights Coming On' },
        location: { id: 'Trotoar Manggarai · Malam', en: 'Manggarai Walk · Night' },
        prompt: {
          id: 'Dua minggu kemudian, teknisi kota akhirnya menyambungkan seluruh jalur lampu yang mati. Sinta menyerahkan buku catatan hitam berstiker merahnya kepadamu.',
          en: 'Two weeks later, city crews finally wire the dark stretch live. Sinta hands you her spare red-tabbed reporting notebook.',
        },
        speakerExpression: 'happy',
        choices: [
          {
            id: 'walk_the_lit_street',
            label: { id: 'Susuri trotoar yang kini terang sambil menyantap sate padang', en: 'Walk the newly lit stretch over late-night satay' },
            outcomeText: {
              id: 'Dua pelajar pulang les melintas santai di bawah cahaya putih hangat. Pekerjaan malam itu nyata.',
              en: 'Two students walk home easily beneath warm white bulbs. That work meant something.',
            },
            statDeltas: { clarity: 4, vitality: 4, bond: 4 },
            npcAffinityDeltas: { sinta: 6 },
            reactionExpression: 'happy',
          },
          {
            id: 'keep_notebook_for_bigger_case',
            label: { id: 'Simpan buku catatannya rapat — kamu merasa kasus lebih besar sedang menunggu', en: 'Pocket the notebook — you sense a larger story waiting ahead' },
            outcomeText: {
              id: 'Sinta mengangguk kecil. "Kalau meja besar itu mulai aneh, kamu tahu harus menelepon siapa."',
              en: 'Sinta nods once. "If the bigger tower gets strange, you know my line."',
            },
            statDeltas: { clarity: 6 },
            npcAffinityDeltas: { sinta: 7 },
            reactionExpression: 'smirk',
          },
        ],
      },
    ],
  },

  {
    id: 'sm_mystery_wrong_parcel',
    category: 'mystery',
    title: { id: 'Paket Tanpa Nama Pengirim', en: 'The Unlabeled Parcel' },
    summary: {
      id: 'Sebuah kotak kardus tua tersasar ke kamar kosmu bertuliskan nama penghuni kamar 4 sepuluh tahun lalu—beserta buku harian berhuruf rapi.',
      en: 'A battered parcel arrives at Room #4 addressed to the tenant from ten years ago—containing a neat cloth diary.',
    },
    giverNpcId: 'nadia',
    unlockAct: 1,
    deadlineTurns: 10,
    rewardStatDeltas: { clarity: 5, bond: 5 },
    rewardAffinityDelta: 9,
    completionFlag: 'quest_room4_parcel_done',
    mainStoryPayoffHint: {
      id: 'Menyingkap jejak penghuni lama Kamar 4 dan memberi perspektif tenang tentang merantau.',
      en: 'Uncovers the former Room #4 tenant’s trail and deepens your sense of belonging.',
    },
    steps: [
      {
        id: 'sm_my3_s1',
        title: { id: 'Langkah 1 · Nama di Halaman Pertama', en: 'Step 1 · Name on Page One' },
        location: { id: 'Kamar Kos #4 · Sore', en: 'Room #4 · Afternoon' },
        prompt: {
          id: 'Di dalam kotak ada kompas kecil, buku sketsa stasiun, dan catatan berbunyi: "Kalau aku berhasil pindah ke Semarang, kirim kotak ini ke alamat baru."',
          en: 'Inside sit a pocket compass, station sketches, and a flyleaf note: "If I make it to Semarang, forward this box."',
        },
        speakerExpression: 'happy',
        choices: [
          {
            id: 'ask_ibu_kos',
            label: { id: 'Tanya Ibu Kos apakah ia masih menyimpan buku tamu penghuni 2014', en: 'Ask the landlady if she kept the 2014 tenant ledger' },
            outcomeText: {
              id: 'Ibu Kos tertawa mengenang penghuni lama itu—seorang arsitek muda yang selalu memasak mi jam satu malam.',
              en: 'The landlady lights up remembering him—a young architect who cooked noodles at 1 AM.',
            },
            statDeltas: { clarity: 4, bond: 3 },
            npcAffinityDeltas: { nadia: 4 },
            reactionExpression: 'happy',
          },
          {
            id: 'match_sketches_online',
            label: { id: 'Cari gaya sketsa stasiun itu bersama Nadia di arsip komunitas sketsa kota', en: 'Trace his station-sketch style with Nadia in urban-sketcher archives' },
            outcomeText: {
              id: 'Nadia menemukan akun lamanya dalam lima belas menit—ia ternyata sekarang mengelola studio kecil di Kota Lama Semarang!',
              en: 'Nadia spots his signature line in fifteen minutes—he runs a tiny restoration studio in Semarang’s Old Town!',
            },
            statDeltas: { clarity: 5, bond: 4 },
            npcAffinityDeltas: { nadia: 6 },
            reactionExpression: 'happy',
          },
        ],
      },
      {
        id: 'sm_my3_s2',
        title: { id: 'Langkah 2 · Menulis Balasan', en: 'Step 2 · Sending Word' },
        location: { id: 'Kantor Pos · Siang', en: 'Post Office · Midday' },
        prompt: {
          id: 'Penghuni lama itu membalas pesanmu dengan haru—ia mengira buku sketsanya hilang waktu pindahan mendadak sepuluh tahun lalu.',
          en: 'The former tenant replies with genuine surprise—he thought the sketchbook vanished in a rushed move ten years ago.',
        },
        speakerExpression: 'happy',
        choices: [
          {
            id: 'mail_box_with_note',
            label: { id: 'Kirim paket utuh beserta catatan pendek tentang kondisi Kamar 4 sekarang', en: 'Mail the whole box plus a note updating him on Room #4 today' },
            outcomeText: {
              id: 'Kamu menulis bahwa kunci pintu masih harus diputar dua kali ke kiri. Nadia ikut tersenyum.',
              en: 'You mention the brass key still needs two left turns. Nadia smiles reading over your shoulder.',
            },
            statDeltas: { bond: 5, fortune: -1 },
            npcAffinityDeltas: { nadia: 5 },
            reactionExpression: 'happy',
          },
          {
            id: 'copy_favorite_sketch',
            label: { id: 'Minta izin memotret satu sketsa Stasiun Tebet sebelum mengirim kotaknya', en: 'Ask permission to photograph one Tebet Station sketch before shipping' },
            outcomeText: {
              id: 'Ia bukan cuma mengizinkan—ia menghadiahkan kompas kecilnya untuk penghuni baru Kamar 4.',
              en: 'Not only does he agree—he gifts the pocket compass to Room #4’s current tenant.',
            },
            statDeltas: { clarity: 4, bond: 4 },
            npcAffinityDeltas: { nadia: 4 },
            reactionExpression: 'happy',
          },
        ],
      },
      {
        id: 'sm_my3_s3',
        title: { id: 'Langkah 3 · Kartu Pos dari Semarang', en: 'Step 3 · Postcard from Semarang' },
        location: { id: 'Pintu Kamar #4 · Seminggu Kemudian', en: 'Room #4 Door · One Week Later' },
        prompt: {
          id: 'Sepucuk kartu pos bergambar Lawang Sewu diselipkan di bawah pintumu: "Kamar 4 selalu jadi ruang tunggu sebelum orang menemukan rumahnya."',
          en: 'A postcard of Semarang’s Lawang Sewu slides under your door: "Room #4 was always a waiting room before people found their real door."',
        },
        speakerExpression: 'happy',
        choices: [
          {
            id: 'pin_above_desk',
            label: { id: 'Tempel kartu pos itu di dinding tepat di atas meja belajarmu', en: 'Pin the postcard directly above your desk' },
            outcomeText: {
              id: 'Kamar sempit ini mendadak terasa seperti bagian dari rantai panjang orang-orang yang berhasil lewat.',
              en: 'The narrow room suddenly feels part of a long relay of people who made it through.',
            },
            statDeltas: { vitality: 4, clarity: 4 },
            npcAffinityDeltas: { nadia: 4 },
            reactionExpression: 'happy',
          },
          {
            id: 'leave_note_for_next_tenant',
            label: { id: 'Selipkan kartu baru di belakang cermin lemari untuk penghuni sepuluh tahun lagi', en: 'Tuck a fresh note behind the closet mirror for whoever rents #4 ten years from now' },
            outcomeText: {
              id: 'Nadia menuliskan satu baris penutup di bawah namamu. Estafet kecil berlanjut.',
              en: 'Nadia adds a closing line below your name. The quiet relay continues.',
            },
            statDeltas: { bond: 5, clarity: 4 },
            npcAffinityDeltas: { nadia: 6 },
            reactionExpression: 'happy',
          },
        ],
      },
    ],
  },

  {
    id: 'sm_mystery_ghost_payroll',
    category: 'mystery',
    title: { id: 'Nama di Daftar Hadir Lantai 30', en: 'The Ghost Name on Floor 30' },
    summary: {
      id: 'Tari menemukan satu nama konsultan fiktif yang terus menerima transfer bulanan di divisi vendor. Selidiki diam-diam tanpa memicu kepanikan.',
      en: 'Tari flags a phantom consultant collecting monthly retainers in the vendor sheet. Investigate discreetly.',
    },
    giverNpcId: 'tari',
    unlockAct: 3,
    deadlineTurns: 10,
    rewardStatDeltas: { clarity: 6, fortune: 4 },
    rewardAffinityDelta: 10,
    completionFlag: 'quest_ghost_vendor_done',
    mainStoryPayoffHint: {
      id: 'Menajamkan intuisi investigasimu menghadapi manuver korporat di Babak IV.',
      en: 'Sharpens your radar for corporate maneuvering in Chapter IV.',
    },
    steps: [
      {
        id: 'sm_my4_s1',
        title: { id: 'Langkah 1 · Alamat Ruko Kosong', en: 'Step 1 · Empty Shophouse Address' },
        location: { id: 'Kemayoran · Siang', en: 'Kemayoran · Midday' },
        prompt: {
          id: 'Alamat resmi konsultan "PT Sinar Lintas" ternyata cuma ruko terkunci dengan kotak surat penuh tagihan listrik.',
          en: 'The official address for "PT Sinar Lintas" turns out to be a padlocked shophouse stuffed with unread utility bills.',
        },
        speakerExpression: 'shocked',
        choices: [
          {
            id: 'check_public_registry',
            label: { id: 'Cocokkan nama komisarisnya di direktori publik badan usaha', en: 'Cross-check the director listing in the public corporate registry' },
            outcomeText: {
              id: 'Nama yang muncul ternyata kerabat dekat salah satu manajer pengadaan lama—bukan Pak Bima.',
              en: 'The name links to a senior procurement manager’s relative—not Pak Bima.',
            },
            statDeltas: { clarity: 5 },
            npcAffinityDeltas: { tari: 5 },
            reactionExpression: 'smirk',
          },
          {
            id: 'photograph_and_retreat',
            label: { id: 'Ambil dua foto rapi tanpa bertanya ke sekitar agar jejakmu bersih', en: 'Take two clean timestamps and leave without drawing local attention' },
            requiredTrait: 'overthinker',
            badgeTone: 'lilac',
            outcomeText: {
              id: 'Langkah hati-hati membuat tak ada satu pun pihak yang tahu pemeriksaan ini sedang berjalan.',
              en: 'Careful footing keeps the entire inquiry off everyone’s radar.',
            },
            statDeltas: { clarity: 6 },
            npcAffinityDeltas: { tari: 6 },
            reactionExpression: 'happy',
          },
        ],
      },
      {
        id: 'sm_my4_s2',
        title: { id: 'Langkah 2 · Menentukan Siapa yang Diberi Tahu', en: 'Step 2 · Who Gets the File' },
        location: { id: 'Tangga Darurat Lantai 31', en: 'Floor 31 Stairwell' },
        prompt: {
          id: 'Tari menatapmu tajam: "Kita serahkan langsung ke komite audit internal, atau beri tahu Pak Bima dulu?"',
          en: 'Tari locks eyes: "Straight to the independent audit committee, or brief Pak Bima first?"',
        },
        speakerExpression: 'neutral',
        choices: [
          {
            id: 'submit_audit_committee',
            label: { id: 'Kirim lewat jalur komite audit independen dengan bukti lengkap', en: 'File directly through the independent audit channel with full proof' },
            outcomeText: {
              id: 'Pembekuan rekening vendor terjadi dalam 48 jam. Nama kalian tetap terlindungi sebagai pelapor anonim.',
              en: 'The vendor payout freezes inside 48 hours, with your names kept confidential.',
            },
            statDeltas: { clarity: 6, vitality: 2 },
            npcAffinityDeltas: { tari: 6 },
            reactionExpression: 'happy',
          },
          {
            id: 'brief_bima_transparently',
            label: { id: 'Beri tahu Pak Bima langsung sambil menunjukkan bukti bahwa komite sudah menerima salinan', en: 'Brief Pak Bima openly while noting the audit desk already holds a copy' },
            outcomeText: {
              id: 'Pak Bima justru berterima kasih karena reputasi divisinya diselamatkan sebelum skandal membesar.',
              en: 'Pak Bima quietly thanks you for stopping the leak before it blew up the division.',
            },
            statDeltas: { fortune: 5, clarity: 4 },
            npcAffinityDeltas: { bima: 6, tari: 3 },
            reactionExpression: 'smirk',
          },
        ],
      },
      {
        id: 'sm_my4_s3',
        title: { id: 'Langkah 3 · Anggaran yang Kembali', en: 'Step 3 · Reclaimed Budget' },
        location: { id: 'Kantin Lantai 10', en: 'Floor 10 Cafeteria' },
        prompt: {
          id: 'Dana yang bocor selama setahun berhasil diselamatkan dan dialihkan kembali ke anggaran pelatihan tim.',
          en: 'A full year of leaked budget returns intact and gets redirected into team training stipends.',
        },
        speakerExpression: 'happy',
        choices: [
          {
            id: 'request_team_tools',
            label: { id: 'Usulkan dana itu dipakai memperbarui perangkat kerja staf operasional', en: 'Propose spending the recovered funds upgrading ops-team hardware' },
            outcomeText: {
              id: 'Tidak ada yang tahu itu berkat kalian—dan justru itu yang paling memuaskan.',
              en: 'Nobody knows it came from you two—which makes it twice as satisfying.',
            },
            statDeltas: { bond: 5, clarity: 4 },
            npcAffinityDeltas: { tari: 6 },
            reactionExpression: 'happy',
          },
          {
            id: 'claim_training_grant',
            label: { id: 'Gunakan jatah pelatihan itu untuk kursus analisis independen', en: 'Use the reopened stipend for an independent analytics certification' },
            outcomeText: {
              id: 'Keahlian baru yang tetap ikut bersamamu bahkan jika suatu hari kamu keluar dari gedung ini.',
              en: 'A portable skill that stays yours even if you leave this tower someday.',
            },
            statDeltas: { clarity: 5, fortune: 5 },
            npcAffinityDeltas: { tari: 4 },
            reactionExpression: 'smirk',
          },
        ],
      },
    ],
  },

  {
    id: 'sm_mystery_midnight_radio',
    category: 'mystery',
    title: { id: 'Siaran Tengah Malam 107.9 FM', en: 'Midnight Broadcast 107.9 FM' },
    summary: {
      id: 'Setiap Jumat pukul 00.15 muncul siaran radio komunitas misterius yang memutar rekaman suara kota-kota Indonesia. Pak Harun yakin ia kenal penyiarnya.',
      en: 'Every Friday at 00:15 a pirate micro-radio broadcasts field recordings of Indonesian streets. Pak Harun swears he knows the host.',
    },
    giverNpcId: 'harun',
    unlockAct: 3,
    deadlineTurns: 10,
    rewardStatDeltas: { clarity: 5, vitality: 5, bond: 4 },
    rewardAffinityDelta: 10,
    completionFlag: 'quest_midnight_radio_done',
    mainStoryPayoffHint: {
      id: 'Memulihkan Kejernihan dan menghubungkanmu dengan komunitas arsip suara kota.',
      en: 'Restores Clarity and connects you to the city’s quiet sound-archive circle.',
    },
    steps: [
      {
        id: 'sm_my5_s1',
        title: { id: 'Langkah 1 · Mengikuti Sinyal', en: 'Step 1 · Following the Signal' },
        location: { id: 'Kawasan Kotabaru · 00.20', en: 'Kotabaru Quarter · 00:20' },
        prompt: {
          id: 'Dari radio saku, sinyal paling jernih muncul di dekat deretan ruko buku bekas. Suara penyiarnya membacakan catatan cuaca tanpa nama.',
          en: 'On a pocket receiver, the signal peaks beside a row of secondhand bookshops. The host reads calm midnight weather logs anonymously.',
        },
        speakerExpression: 'happy',
        choices: [
          {
            id: 'follow_antennas',
            label: { id: 'Perhatikan atap loteng yang masih menyala lampu kuning dan antena kawat', en: 'Spot the upper attic window glowing warm behind a handmade wire antenna' },
            outcomeText: {
              id: 'Kamu menemukan tangga kayu sempit di atas toko reparasi radio tua.',
              en: 'You find a narrow timber stair tucked above an old radio repair bench.',
            },
            statDeltas: { clarity: 5 },
            npcAffinityDeltas: { harun: 5 },
            reactionExpression: 'happy',
          },
          {
            id: 'send_song_request_note',
            label: { id: 'Selipkan kaset salinan hujan di kotak surat bertanda "107.9"', en: 'Slip a rain-tape dub into the mailbox marked "107.9"' },
            outcomeText: {
              id: 'Sepuluh menit kemudian, suara hujan beranda rumahmu mengudara pelan menembus malam kota.',
              en: 'Ten minutes later, your own porch rain drifts softly over the city airwaves.',
            },
            statDeltas: { bond: 5, vitality: 4 },
            npcAffinityDeltas: { harun: 6 },
            reactionExpression: 'happy',
          },
        ],
      },
      {
        id: 'sm_my5_s2',
        title: { id: 'Langkah 2 · Ruang Siaran Loteng', en: 'Step 2 · The Attic Booth' },
        location: { id: 'Loteng Toko Radio · 01.00', en: 'Radio Shop Attic · 01:00' },
        prompt: {
          id: 'Penyiarnya ternyata Mbak Laila, mantan murid Pak Harun yang bekerja shift malam dan menyiarkan suara tenang bagi pekerja begadang dan satpam komplek.',
          en: 'The host turns out to be Laila, an old student of Pak Harun working night shifts who broadcasts calm soundscapes for overnight guards and insomniacs.',
        },
        speakerExpression: 'happy',
        choices: [
          {
            id: 'record_live_duet',
            label: { id: 'Ajak Pak Harun memetik satu lagu akustik langsung di udara', en: 'Invite Pak Harun to play one live acoustic track on air' },
            outcomeText: {
              id: 'Lima menit kemudian pesan pendengar berdatangan—dari tukang roti sampai perawat jaga malam.',
              en: 'Five minutes later listener texts pour in—from night bakers to ward nurses.',
            },
            statDeltas: { bond: 6, vitality: 4 },
            npcAffinityDeltas: { harun: 7 },
            reactionExpression: 'happy',
          },
          {
            id: 'help_stream_online',
            label: { id: 'Bantu pasang siaran web sederhana agar tidak hilang saat pemancar FM tua rusak', en: 'Set up a tiny web-stream mirror so the archive survives old FM gear' },
            outcomeText: {
              id: 'Siaran kecil itu kini bisa didengar anak rantau dari kota mana pun.',
              en: 'The midnight broadcast can now reach homesick listeners in any city.',
            },
            statDeltas: { clarity: 5, bond: 4 },
            npcAffinityDeltas: { harun: 5, raka: 3 },
            reactionExpression: 'happy',
          },
        ],
      },
      {
        id: 'sm_my5_s3',
        title: { id: 'Langkah 3 · Tanda Terima Kasih di Udara', en: 'Step 3 · Sign-Off at 2 AM' },
        location: { id: 'Jalan Pulang · 02.05', en: 'Walk Home · 02:05' },
        prompt: {
          id: 'Sebelum menutup siaran pukul dua, suara Mbak Laila menyebut salam hangat untuk "dua pendengar di beranda hujan."',
          en: 'Closing out at two, Laila sends a quiet sign-off to "two listeners from the rainy porch."',
        },
        speakerExpression: 'happy',
        choices: [
          {
            id: 'keep_frequency_secret',
            label: { id: 'Biarkan frekuensinya tetap jadi rahasia kecil bagi yang mau mendengarkan pelan', en: 'Keep the frequency a quiet gift for anyone willing to tune in slowly' },
            outcomeText: {
              id: 'Beberapa hal paling indah justru saat tidak dikejar algoritma.',
              en: 'Some of the best corners of a city stay bright because algorithms never find them.',
            },
            statDeltas: { vitality: 5, clarity: 4 },
            npcAffinityDeltas: { harun: 5 },
            reactionExpression: 'happy',
          },
          {
            id: 'contribute_monthly_sound',
            label: { id: 'Berjanji mengirim satu rekaman suara kota baru setiap bulan', en: 'Promise to mail one new city sound-postcard every month' },
            outcomeText: {
              id: 'Kamu mulai mendengarkan langkah kota dengan telinga yang jauh lebih peka.',
              en: 'You start listening to the city around you with far sharper ears.',
            },
            statDeltas: { clarity: 6, bond: 4 },
            npcAffinityDeltas: { harun: 6, nadia: 3 },
            reactionExpression: 'happy',
          },
        ],
      },
    ],
  },

  {
    id: 'sm_mystery_missing_letter',
    category: 'mystery',
    title: { id: 'Amplop di Balik Laci Meja Tua', en: 'Envelope Behind the Old Drawer' },
    summary: {
      id: 'Saat merapikan bengkel, kamu menemukan surat belum terkirim dari tahun 2006 yang menyingkap mengapa Ayah pernah menolak tawaran kerja di Jakarta.',
      en: 'While tidying the workshop, you find an unsent 2006 letter revealing why your father once turned down a Jakarta offer.',
    },
    giverNpcId: 'ayah',
    unlockAct: 3,
    deadlineTurns: 10,
    rewardStatDeltas: { clarity: 6, bond: 6 },
    rewardAffinityDelta: 11,
    completionFlag: 'quest_2006_letter_done',
    mainStoryPayoffHint: {
      id: 'Membuka pemahaman utuh tentang pilihan hidup Ayah sebelum Babak IV–V.',
      en: 'Unlocks deep understanding of your father’s choices before Chapters IV–V.',
    },
    steps: [
      {
        id: 'sm_my6_s1',
        title: { id: 'Langkah 1 · Kertas Berlipat Tiga', en: 'Step 1 · Folded Letter' },
        location: { id: 'Meja Kerja Bengkel', en: 'Workshop Workbench' },
        prompt: {
          id: 'Surat berkop perusahaan teknik Jakarta tahun 2006 menawarkan gaji besar kepada Ayah—lengkap dengan surat balasan tulisan tangannya yang tidak pernah dikirim.',
          en: 'A 2006 Jakarta engineering offer promises a handsome salary—paired with your father’s handwritten refusal he never mailed.',
        },
        speakerExpression: 'neutral',
        choices: [
          {
            id: 'read_with_respect',
            label: { id: 'Baca pelan lalu kembalikan ke tempatnya sebelum bertanya langsung ke Ayah', en: 'Read gently, place it back, and ask your father directly over tea' },
            outcomeText: {
              id: 'Ayah terdiam lama lalu tertawa kecil: "Waktu itu kamu baru masuk SD dan susah tidur kalau lampu mati."',
              en: 'Your father pauses, then gives a soft laugh: "You’d just started primary school and hated dark storms."',
            },
            statDeltas: { bond: 6, clarity: 4 },
            npcAffinityDeltas: { ayah: 7 },
            reactionExpression: 'happy',
          },
          {
            id: 'show_ibu_first',
            label: { id: 'Tunjukkan dulu kepada Ibu — tanyakan apakah ia tahu soal surat ini', en: 'Show your mother first — ask if she ever knew about the offer' },
            outcomeText: {
              id: 'Ibu tersenyum tipis. "Ibu tahu. Dan Ayahmu tidak pernah mengungkitnya sekali pun."',
              en: 'Your mother smiles softly. "I knew. And he never held it over either of us once."',
            },
            statDeltas: { bond: 5, clarity: 5 },
            npcAffinityDeltas: { ibu: 5, ayah: 5 },
            reactionExpression: 'happy',
          },
        ],
      },
      {
        id: 'sm_my6_s2',
        title: { id: 'Langkah 2 · Menimbang Ulang Ambisi', en: 'Step 2 · Weighing Ambition' },
        location: { id: 'Beranda · Malam Cerah', en: 'Front Porch · Clear Night' },
        prompt: {
          id: 'Ayah menuangkan teh kedua: "Ayah nggak cerita supaya kamu nggak merasa punya utang. Hidupmu bukan buat menebus pilihan Ayah."',
          en: 'Your father pours a second cup: "I kept quiet so you’d never feel indebted. Your life isn’t here to pay back my choices."',
        },
        speakerExpression: 'happy',
        choices: [
          {
            id: 'thank_him_plainly',
            label: { id: 'Ucapkan terima kasih dengan lugas — pertama kali sejak dewasa', en: 'Say thank you plainly — the first time as an adult' },
            outcomeText: {
              id: 'Ayah mengangguk sekali sambil menatap halaman depan. Satu tembok diam dua puluh tahun runtuh halus.',
              en: 'Your father nods once into the dark yard. Twenty years of polite silence gently dissolve.',
            },
            statDeltas: { bond: 7, vitality: 4 },
            npcAffinityDeltas: { ayah: 7 },
            reactionExpression: 'happy',
          },
          {
            id: 'ask_if_he_regrets',
            label: { id: 'Tanya jujur: "Pernah menyesal nggak, Yah?"', en: 'Ask honestly: "Did you ever regret staying, Dad?"' },
            outcomeText: {
              id: '"Kadang-kadang, kalau hujan deras," jawabnya jujur. "Tapi nggak pernah lebih dari lima menit."',
              en: '"Sometimes during heavy rain," he admits. "Never for longer than five minutes."',
            },
            statDeltas: { clarity: 7, bond: 4 },
            npcAffinityDeltas: { ayah: 6 },
            reactionExpression: 'smirk',
          },
        ],
      },
      {
        id: 'sm_my6_s3',
        title: { id: 'Langkah 3 · Bebas dari Utang Tak Terucap', en: 'Step 3 · Free of Unspoken Debt' },
        location: { id: 'Gerbang Pagi', en: 'Morning Gate' },
        prompt: {
          id: 'Surat 2006 itu disimpan rapi bersama arsip keluarga. Kamu melangkah keluar pagar dengan bahu yang jauh lebih ringan.',
          en: 'The 2006 letter rests neatly in the family folder. You step past the gate with noticeably lighter shoulders.',
        },
        speakerExpression: 'happy',
        choices: [
          {
            id: 'carry_lesson_forward',
            label: { id: 'Ingat kalimatnya setiap kali kamu menimbang pindah kota atau bertahan', en: 'Carry his words whenever you weigh leaving versus staying' },
            outcomeText: {
              id: 'Kamu sadar: keputusan besar jarang bebas dari rindu—yang penting kita memilihnya dengan mata terbuka.',
              en: 'Big choices are rarely free of longing—what matters is making them wide awake.',
            },
            statDeltas: { clarity: 6, vitality: 3 },
            npcAffinityDeltas: { ayah: 5 },
            reactionExpression: 'happy',
          },
          {
            id: 'promise_to_visit_unannounced',
            label: { id: 'Berjanji pulang lebih sering tanpa menunggu alasan besar', en: 'Promise to visit more often without waiting for major milestones' },
            outcomeText: {
              id: 'Ayah tersenyum kecil: "Kopi tubruk selalu ada di rak atas."',
              en: 'Your father grins faintly: "Dark roast is always on the top shelf."',
            },
            statDeltas: { bond: 6, vitality: 4 },
            npcAffinityDeltas: { ayah: 6, ibu: 4 },
            reactionExpression: 'happy',
          },
        ],
      },
    ],
  },

  {
    id: 'sm_mystery_hidden_ledger',
    category: 'mystery',
    title: { id: 'Arsip Hujan Kota 2031', en: 'The 2031 Urban Water Map' },
    summary: {
      id: 'Sinta menemukan data sensor banjir wilayah timur yang sengaja disembunyikan dari peta perumahan baru. Bantu mempublikasikannya sebelum musim hujan puncak.',
      en: 'Sinta uncovers east-side flood sensor logs omitted from glossy housing brochures. Help publish them before peak monsoon.',
    },
    giverNpcId: 'sinta',
    unlockAct: 4,
    deadlineTurns: 9,
    rewardStatDeltas: { clarity: 7, bond: 5 },
    rewardAffinityDelta: 11,
    completionFlag: 'quest_flood_map_done',
    mainStoryPayoffHint: {
      id: 'Menguatkan warisan integritas publik menjelang akhir hidup di Babak V.',
      en: 'Cements your public-integrity legacy entering Chapter V’s ending.',
    },
    steps: [
      {
        id: 'sm_my7_s1',
        title: { id: 'Langkah 1 · Membaca Peta Elevasi', en: 'Step 1 · Reading Elevation Lines' },
        location: { id: 'Meja Redaksi Sinta · Malam', en: 'Sinta’s Desk · Night' },
        prompt: {
          id: 'Peta merah menandai tiga blok perumahan murah yang berdiri tepat di cekungan resapan air. Pembeli rumah pertama hampir semua keluarga muda.',
          en: 'Crimson contours mark three starter-home blocks built right inside a retention basin. Almost every buyer is a young first-time family.',
        },
        speakerExpression: 'worried',
        choices: [
          {
            id: 'build_clean_visual_map',
            label: { id: 'Bantu ubah tabel angka rumit jadi peta visual sederhana yang bisa dibaca di ponsel', en: 'Turn the raw CSV logs into a clear mobile map any family can read' },
            outcomeText: {
              id: 'Dalam empat jam, data mentah berubah jadi peta jernih yang langsung dipahami dalam lima detik.',
              en: 'In four hours, dense hydro-logs become a crystal-clear map readable in five seconds.',
            },
            statDeltas: { clarity: 6, bond: 3 },
            npcAffinityDeltas: { sinta: 6, raka: 3 },
            reactionExpression: 'happy',
          },
          {
            id: 'verify_with_hydrologist',
            label: { id: 'Hubungi dosen hidrologi independen untuk validasi ilmiah sebelum rilis', en: 'Verify the contours with an independent university hydrologist first' },
            outcomeText: {
              id: 'Dua profesor menandatangani catatan verifikasi—kredibilitas laporan melesat naik.',
              en: 'Two professors sign the peer note—the report’s credibility becomes unshakeable.',
            },
            statDeltas: { clarity: 7 },
            npcAffinityDeltas: { sinta: 6 },
            reactionExpression: 'smirk',
          },
        ],
      },
      {
        id: 'sm_my7_s2',
        title: { id: 'Langkah 2 · Menjawab Somasi Halus', en: 'Step 2 · Facing Legal Pushback' },
        location: { id: 'Kedai Kopi · Pagi', en: 'Coffee Bar · Morning' },
        prompt: {
          id: 'Pengacara pengembang mengirim surat keberatan tiga halaman. Sinta tetap tenang: "Kita pakai data publik BMKG dan sensor daerah. Berani berdiri bersama?"',
          en: 'The developer’s counsel sends a three-page objection letter. Sinta stays calm: "Every byte is public hydrology data. Stand beside it?"',
        },
        speakerExpression: 'neutral',
        choices: [
          {
            id: 'publish_open_methodology',
            label: { id: 'Terbitkan seluruh metode dan data sumber secara terbuka agar publik bisa menguji sendiri', en: 'Open-source the entire methodology and raw tables so anyone can audit it' },
            outcomeText: {
              id: 'Surat keberatan langsung layu ketika data sumbernya justru milik publik sendiri.',
              en: 'The legal bluff folds the moment every underlying public dataset sits in daylight.',
            },
            statDeltas: { clarity: 6, bond: 4 },
            npcAffinityDeltas: { sinta: 7 },
            reactionExpression: 'happy',
          },
          {
            id: 'hold_townhall_for_buyers',
            label: { id: 'Undang calon pembeli untuk sesi tanya jawab terbuka bersama ahli tata air', en: 'Host an open Q&A for prospective buyers with water-planning experts' },
            outcomeText: {
              id: 'Pengembang akhirnya setuju membangun sumur resapan dan pompa permanen sebelum serah terima.',
              en: 'The developer finally commits to permanent drainage basins before handover.',
            },
            statDeltas: { bond: 7, clarity: 4 },
            npcAffinityDeltas: { sinta: 6 },
            reactionExpression: 'happy',
          },
        ],
      },
      {
        id: 'sm_my7_s3',
        title: { id: 'Langkah 3 · Hujan Pertama yang Aman', en: 'Step 3 · First Safe Monsoon' },
        location: { id: 'Teras Redaksi · Hujan', en: 'Newsroom Balcony · Rain' },
        prompt: {
          id: 'Saat hujan deras pertama turun bulan berikutnya, saluran resapan baru mengalir lancar. Satu pesan terima kasih masuk dari seorang ibu muda.',
          en: 'When the first heavy monsoon hits next month, the new retention channels drain cleanly. A young mother texts a photo of a dry porch.',
        },
        speakerExpression: 'happy',
        choices: [
          {
            id: 'toast_quiet_work',
            label: { id: 'Angkat cangkir teh hangat bersama Sinta — kerja sunyi yang menyelamatkan rumah orang', en: 'Raise warm tea with Sinta — quiet work that kept real homes dry' },
            outcomeText: {
              id: 'Tidak perlu panggung besar untuk mengubah nasib ratusan keluarga.',
              en: 'No grand stage needed to protect a hundred living rooms.',
            },
            statDeltas: { vitality: 5, bond: 5, clarity: 4 },
            npcAffinityDeltas: { sinta: 6 },
            reactionExpression: 'happy',
          },
          {
            id: 'archive_tool_for_other_cities',
            label: { id: 'Bagikan kode peta resapan itu untuk jurnalis warga di kota lain', en: 'Share the open flood-map toolkit with citizen reporters in other cities' },
            outcomeText: {
              id: 'Tiga kota lain memakai alat yang sama sebelum akhir tahun.',
              en: 'Three other cities launch matching public maps before year’s end.',
            },
            statDeltas: { clarity: 6, bond: 5 },
            npcAffinityDeltas: { sinta: 7, raka: 3 },
            reactionExpression: 'happy',
          },
        ],
      },
    ],
  },
];
