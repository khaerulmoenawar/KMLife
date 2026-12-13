import { SideMission } from '@/types/story';

/**
 * 7 Multi-Step Social & Community Side Missions (3 steps each).
 * Rewards include Signed Zine Issue #01 & 1998 Rain Vinyl Pressing.
 */
export const SOCIAL_SIDE_MISSIONS: SideMission[] = [
  {
    id: 'sm_social_zine_night',
    category: 'social',
    title: { id: 'Cetakan Risograf Edisi 01', en: 'Risograph Issue #01' },
    summary: {
      id: 'Nadia ingin menerbitkan zine 50 eksemplar berisi cerita warga gang sebelum pasar buku akhir pekan.',
      en: 'Nadia wants to print 50 risograph copies of neighborhood essays before Sunday’s indie book fair.',
    },
    giverNpcId: 'nadia',
    unlockAct: 1,
    deadlineTurns: 11,
    rewardKeepsakeId: 'quest_zine_issue01',
    rewardStatDeltas: { bond: 6, clarity: 4 },
    rewardAffinityDelta: 12,
    completionFlag: 'quest_zine_issue01_done',
    mainStoryPayoffHint: {
      id: 'Menghasilkan Zine Edisi 01 — memperdalam ikatan Nadia & membuka dialog kreatif di Babak IV–V.',
      en: 'Rewards Signed Zine Issue #01 — deepens Nadia’s bond & unlocks creative echoes in Chapters IV–V.',
    },
    steps: [
      {
        id: 'sm_so1_s1',
        title: { id: 'Langkah 1 · Mengumpulkan Suara', en: 'Step 1 · Gathering Voices' },
        location: { id: 'Kedai Buku · Prawirotaman', en: 'Book Corner · Prawirotaman' },
        prompt: {
          id: 'Nadia menggelar kertas layout di lantai. "Kita kurang satu esai pendek tentang kota saat subuh. Mau bantu mewawancarai tukang roti keliling atau kamu tulis sendiri?"',
          en: 'Nadia spreads layout sheets across the floor. "We’re one short essay shy on the city at dawn. Interview the morning baker, or write it yourself?"',
        },
        speakerExpression: 'happy',
        choices: [
          {
            id: 'interview_baker',
            label: { id: 'Bangun pukul empat pagi mengikuti rute sepeda Pak Slamet si penjual roti', en: 'Wake at 4 AM to walk the route with Pak Slamet the bread seller' },
            outcomeText: {
              id: 'Kamu pulang dengan bau roti hangat dan tiga halaman kutipan jujur yang membuat Nadia tersenyum lebar.',
              en: 'You return smelling of warm yeast with three pages of unguarded quotes that light up Nadia’s face.',
            },
            statDeltas: { bond: 5, vitality: -2, clarity: 3 },
            npcAffinityDeltas: { nadia: 6 },
            reactionExpression: 'happy',
          },
          {
            id: 'write_personal_piece',
            label: { id: 'Tulis esai singkat tentang jendela kereta malam pertamamu', en: 'Write a sharp personal piece about your first overnight train window' },
            requiredOrigin: 'creative',
            badgeTone: 'lilac',
            outcomeText: {
              id: 'Nadia membacanya dua kali tanpa menyela. "Ini halaman pembuka kita."',
              en: 'Nadia reads it twice without interrupting. "This opens the issue."',
            },
            statDeltas: { clarity: 6, bond: 4 },
            npcAffinityDeltas: { nadia: 7 },
            reactionExpression: 'happy',
          },
        ],
      },
      {
        id: 'sm_so1_s2',
        title: { id: 'Langkah 2 · Tinta Koral dan Biru', en: 'Step 2 · Coral & Cobalt Ink' },
        location: { id: 'Ruang Cetak Risograf', en: 'Risograph Print Studio' },
        prompt: {
          id: 'Drum tinta koral miring dua milimeter sehingga bayangan gambar sedikit bergeser. Nadia ragu apakah harus mencetak ulang semua.',
          en: 'The coral drum slips two millimeters off-register. Nadia hesitates over reprinting the whole stack.',
        },
        speakerExpression: 'worried',
        choices: [
          {
            id: 'keep_imperfect_charm',
            label: { id: 'Biarkan geseran tipisnya — justru terasa hidup buatan tangan', en: 'Keep the slight misregistration — it proves human hands printed it' },
            outcomeText: {
              id: 'Nadia tertawa pelan dan menomori setiap eksemplar dengan pensil 2B.',
              en: 'Nadia laughs softly and numbers each copy by hand in 2B pencil.',
            },
            statDeltas: { clarity: 3, bond: 4, fortune: 2 },
            npcAffinityDeltas: { nadia: 5 },
            reactionExpression: 'happy',
          },
          {
            id: 'fix_drum_reprint',
            label: { id: 'Bantu kalibrasi drum sampai presisi lalu jilid jahit benang bersama', en: 'Realign the drum cleanly and saddle-stitch the stack together' },
            outcomeText: {
              id: 'Jari kalian sedikit berbekas tinta biru, tapi tumpukan 50 zine berdiri rapi sempurna.',
              en: 'Your fingers wear cobalt smudges, yet all fifty copies stand crisp and clean.',
            },
            statDeltas: { clarity: 5, vitality: -2 },
            npcAffinityDeltas: { nadia: 5, raka: 3 },
            reactionExpression: 'smirk',
          },
        ],
      },
      {
        id: 'sm_so1_s3',
        title: { id: 'Langkah 3 · Meja Pasar Buku', en: 'Step 3 · Book Fair Table' },
        location: { id: 'Halaman Galeri · Minggu', en: 'Gallery Courtyard · Sunday' },
        prompt: {
          id: 'Menjelang sore, 49 eksemplar ludes terjual. Nadia menyodorkan eksemplar nomor 01 yang sudah ditandatangani kalian bertiga bersama Raka.',
          en: 'By late afternoon, 49 copies sell out. Nadia slides copy #01 across the cloth, signed by you, her, and Raka.',
        },
        speakerExpression: 'happy',
        choices: [
          {
            id: 'keep_issue01_safe',
            label: { id: 'Simpan baik-baik dan traktir mereka es kopi sore dari hasil jualan', en: 'Keep copy #01 safe and buy iced coffee from the sales tin' },
            outcomeText: {
              id: 'Kertas hangat berbau tinta kedelai itu resmi jadi penanda masa muda kalian.',
              en: 'The soy-ink booklet officially anchors a bright page of your twenties.',
            },
            statDeltas: { bond: 6, vitality: 3 },
            npcAffinityDeltas: { nadia: 6, raka: 4 },
            reactionExpression: 'happy',
          },
          {
            id: 'donate_profit_to_library',
            label: { id: 'Sumbangkan keuntungan bersihnya untuk rak buku anak di gang sebelah', en: 'Donate the net proceeds to the neighborhood children’s reading shelf' },
            outcomeText: {
              id: 'Nadia menatapmu hangat. "Tentu saja kamu memilih itu."',
              en: 'Nadia looks at you warmly. "Of course that’s your pick."',
            },
            statDeltas: { bond: 7, clarity: 3 },
            npcAffinityDeltas: { nadia: 7, harun: 4 },
            reactionExpression: 'happy',
          },
        ],
      },
    ],
  },

  {
    id: 'sm_social_harun_concert',
    category: 'social',
    title: { id: 'Konser Gang Pak Harun', en: 'Pak Harun’s Alley Concert' },
    summary: {
      id: 'Pak Harun berencana pensiun dari mengajar gitar. Bantu merancang malam musik akustik kecil dan merekamnya ke piringan terbatas.',
      en: 'Pak Harun is retiring from teaching guitar. Organize a warm alley acoustic night and press a limited vinyl keepsake.',
    },
    giverNpcId: 'harun',
    unlockAct: 2,
    deadlineTurns: 12,
    rewardKeepsakeId: 'quest_harun_vinyl',
    rewardStatDeltas: { vitality: 6, bond: 6 },
    rewardAffinityDelta: 12,
    completionFlag: 'quest_harun_vinyl_done',
    mainStoryPayoffHint: {
      id: 'Memberikan Piringan Hitam Hujan 1998 — memperkuat jalur seni dan arsip di Babak V.',
      en: 'Rewards the 1998 Rain Vinyl Pressing — enriches artistic & archival moments in Chapter V.',
    },
    steps: [
      {
        id: 'sm_so2_s1',
        title: { id: 'Langkah 1 · Mengundang Murid Lama', en: 'Step 1 · Reaching Former Students' },
        location: { id: 'Teras Pak Harun · Sore', en: 'Pak Harun’s Porch · Late Afternoon' },
        prompt: {
          id: 'Pak Harun membuka buku absen murid sejak 1998. "Banyak nomor telepon rumah yang sudah ganti. Mungkin cukup kita berlima saja."',
          en: 'Pak Harun opens an attendance ledger from 1998. "Half these landlines are disconnected. Five of us is plenty."',
        },
        speakerExpression: 'sad',
        choices: [
          {
            id: 'track_alumni_online',
            label: { id: 'Telusuri jejak 12 murid lamanya dan kirim undangan gambar tangan digital', en: 'Track down a dozen former students and send hand-drawn invites' },
            outcomeText: {
              id: 'Sembilan orang langsung membalas—sebagian masih menyimpan partitur tulisan tangan Pak Harun.',
              en: 'Nine reply within the hour—several still keep Pak Harun’s handwritten chord sheets.',
            },
            statDeltas: { bond: 5, clarity: 2 },
            npcAffinityDeltas: { harun: 6 },
            reactionExpression: 'happy',
          },
          {
            id: 'keep_intimate_alley',
            label: { id: 'Ajak tetangga gang dan buat panggung lampu kuning di bawah pohon mangga', en: 'Invite the whole alley and string warm bulbs under the mango tree' },
            outcomeText: {
              id: 'Ibu-ibu gang langsung menyumbang teh poci dan pisang goreng hangat.',
              en: 'Neighbors immediately volunteer clay-pot tea and fried bananas.',
            },
            statDeltas: { bond: 6, vitality: 3 },
            npcAffinityDeltas: { harun: 5, ibu: 3 },
            reactionExpression: 'happy',
          },
        ],
      },
      {
        id: 'sm_so2_s2',
        title: { id: 'Langkah 2 · Menangkap Suara Hujan', en: 'Step 2 · Capturing the Room' },
        location: { id: 'Gang Sebelah · Malam', en: 'Side Alley · Evening' },
        prompt: {
          id: 'Tepat sebelum lagu penutup, gerimis tipis turun di atap seng. Alat perekam analog menangkap perpaduan petikan gitar dan hujan.',
          en: 'Right before the closing piece, light rain drums the tin awning. The analog recorder catches nylon strings and drizzle together.',
        },
        speakerExpression: 'happy',
        choices: [
          {
            id: 'keep_rain_in_mix',
            label: { id: 'Biarkan suara hujan masuk utuh ke rekaman tanpa filter studio', en: 'Leave the rain unedited in the master mix' },
            outcomeText: {
              id: 'Pak Harun memejamkan mata sejenak mendengar putaran ulangnya. "Persis seperti tahun sembilan delapan."',
              en: 'Pak Harun listens back with quiet awe. "Just like ninety-eight."',
            },
            statDeltas: { clarity: 5, vitality: 4 },
            npcAffinityDeltas: { harun: 6 },
            reactionExpression: 'happy',
          },
          {
            id: 'record_spoken_stories',
            label: { id: 'Minta Pak Harun menyelipkan cerita singkat di sela tiap lagu', en: 'Ask Pak Harun to speak brief introductions between tracks' },
            outcomeText: {
              id: 'Suaranya yang agak parau kini abadi menemani setiap akor.',
              en: 'His gentle, weathered voice now stays stitched to every chord.',
            },
            statDeltas: { bond: 5, clarity: 3 },
            npcAffinityDeltas: { harun: 6 },
            reactionExpression: 'happy',
          },
        ],
      },
      {
        id: 'sm_so2_s3',
        title: { id: 'Langkah 3 · Piringan Hitam Pertama', en: 'Step 3 · First Pressing' },
        location: { id: 'Ruang Tamu Pak Harun', en: 'Pak Harun’s Parlor' },
        prompt: {
          id: 'Dua minggu kemudian, sepuluh keping piringan hitam cetakan lokal tiba. Pak Harun menyerahkan keping pertama dengan sampul gambar tangan.',
          en: 'Two weeks later, ten locally lathe-cut vinyl records arrive. Pak Harun hands you copy #1 in a hand-inked sleeve.',
        },
        speakerExpression: 'happy',
        choices: [
          {
            id: 'play_together_now',
            label: { id: 'Putar langsung di pemutar piringan tua sambil minum teh melati', en: 'Spin it right now on his old turntable over jasmine tea' },
            outcomeText: {
              id: 'Desis lembut jarum menyapa ruang tamu yang hangat. Rasanya sore hari tidak perlu terburu-buru.',
              en: 'Soft vinyl crackle fills the parlor. For once, the afternoon feels in no hurry.',
            },
            statDeltas: { vitality: 6, bond: 5 },
            npcAffinityDeltas: { harun: 6 },
            reactionExpression: 'happy',
          },
          {
            id: 'archive_digital_copy',
            label: { id: 'Simpan piringannya dan unggah salinan lossless gratis untuk semua murid', en: 'Treasure the vinyl and share free lossless audio with every student' },
            outcomeText: {
              id: 'Malam itu belasan mantan murid dari luar kota ikut memutar lagu yang sama serentak.',
              en: 'That night, alumni across four cities listen to the same alley rain together.',
            },
            statDeltas: { bond: 6, clarity: 4 },
            npcAffinityDeltas: { harun: 6, nadia: 3 },
            reactionExpression: 'happy',
          },
        ],
      },
    ],
  },

  {
    id: 'sm_social_raka_burnout',
    category: 'social',
    title: { id: 'Lampu Studio Jam Tiga Pagi', en: 'Studio Lights at 3 AM' },
    summary: {
      id: 'Raka tiga minggu tidak tidur teratur mengejar empat klien sekaligus. Ajak ia berhenti sejenak sebelum tubuhnya tumbang.',
      en: 'Raka hasn’t slept properly in three weeks chasing four overlapping clients. Pull him back before he crashes.',
    },
    giverNpcId: 'raka',
    unlockAct: 2,
    deadlineTurns: 10,
    rewardStatDeltas: { bond: 7, vitality: 5 },
    rewardAffinityDelta: 10,
    completionFlag: 'quest_raka_rest_done',
    mainStoryPayoffHint: {
      id: 'Menjaga kesehatan Raka agar tetap hadir penuh sebagai sekutu di Babak IV–V.',
      en: 'Keeps Raka grounded and healthy as a rock-solid ally in Chapters IV–V.',
    },
    steps: [
      {
        id: 'sm_so3_s1',
        title: { id: 'Langkah 1 · Tiga Gelas Kopi Dingin', en: 'Step 1 · Three Cold Coffees' },
        location: { id: 'Studio Kemang · 23.30', en: 'Kemang Studio · 23:30' },
        prompt: {
          id: 'Raka masih memelototi layar dengan mata merah. "Bentar lagi kelar kok, kalau aku tolak satu klien, bulan depan sewa tempat mepet."',
          en: 'Raka squints at his monitor, eyes bloodshot. "Almost done—if I drop one client, next month’s rent gets tight."',
        },
        speakerExpression: 'worried',
        choices: [
          {
            id: 'take_one_layout',
            label: { id: 'Ambil alih satu berkas revisi malam ini dan suruh ia tidur lima jam', en: 'Take over one revision file tonight and send him to sleep for five hours' },
            outcomeText: {
              id: 'Ia sempat menolak, lalu kalah oleh kantuk sendiri dan tertidur di sofa dalam tiga menit.',
              en: 'He protests once, then loses to exhaustion and falls asleep on the couch in three minutes.',
            },
            statDeltas: { bond: 6, vitality: -3 },
            npcAffinityDeltas: { raka: 7 },
            reactionExpression: 'happy',
          },
          {
            id: 'negotiate_deadline_extension',
            label: { id: 'Bantu tulis email perpanjangan tenggat 48 jam yang tenang ke klien', en: 'Draft a calm 48-hour deadline extension email to the client together' },
            requiredTrait: 'calm_under_fire',
            badgeTone: 'mint',
            outcomeText: {
              id: 'Pagi harinya klien membalas santai: "Aman, kirim Kamis siang ya." Kepanikan ternyata cuma di kepala.',
              en: 'Morning brings a relaxed reply: "No problem, Thursday noon works." Half the panic lived only in their heads.',
            },
            statDeltas: { clarity: 5, bond: 5, vitality: 2 },
            npcAffinityDeltas: { raka: 6 },
            reactionExpression: 'happy',
          },
        ],
      },
      {
        id: 'sm_so3_s2',
        title: { id: 'Langkah 2 · Lari Pagi Tanpa Ponsel', en: 'Step 2 · Phone-Free Morning Walk' },
        location: { id: 'Taman Kota · 06.30', en: 'City Park · 06:30' },
        prompt: {
          id: 'Kamu menyeret Raka jalan pagi keliling taman dengan ponsel ditinggal di tas. Setelah dua putaran, wajahnya mulai kembali berwarna.',
          en: 'You drag Raka out for a park loop with phones buried in backpacks. By lap two, color returns to his face.',
        },
        speakerExpression: 'neutral',
        choices: [
          {
            id: 'listen_to_real_fear',
            label: { id: 'Tanya jujur apa yang paling ia takutkan kalau studio jalan pelan', en: 'Ask gently what he actually fears if the studio slows down' },
            outcomeText: {
              id: 'Raka akhirnya mengaku ia takut mengecewakan orang tuanya yang mengira kerja kreatif itu main-main.',
              en: 'Raka finally admits he fears proving his parents right about creative work being fragile.',
            },
            statDeltas: { bond: 6, clarity: 3 },
            npcAffinityDeltas: { raka: 6 },
            reactionExpression: 'sad',
          },
          {
            id: 'set_sunday_shutdown',
            label: { id: 'Buat perjanjian keras: hari Minggu tidak ada satu pun pesan kerja', en: 'Make a pact: zero work messages on Sundays, no exceptions' },
            outcomeText: {
              id: 'Kalian bersalaman di depan tukang bubur ayam. Aturan kecil yang menyelamatkan akal sehat.',
              en: 'You shake on it beside the porridge cart. A small rule that saves real sanity.',
            },
            statDeltas: { vitality: 6, bond: 4 },
            npcAffinityDeltas: { raka: 5 },
            reactionExpression: 'happy',
          },
        ],
      },
      {
        id: 'sm_so3_s3',
        title: { id: 'Langkah 3 · Napas Panjang', en: 'Step 3 · Room to Breathe' },
        location: { id: 'Studio Kemang · Minggu Sore', en: 'Kemang Studio · Sunday Evening' },
        prompt: {
          id: 'Seminggu kemudian, Raka memasang jam dinding besar di studio dan menaruh tanaman sirih gading di dekat jendela.',
          en: 'A week later, Raka hangs a wide wall clock and places a trailing pothos on the windowsill.',
        },
        speakerExpression: 'happy',
        choices: [
          {
            id: 'cook_simple_dinner',
            label: { id: 'Masak mi goreng ramai-ramai merayakan pulang tepat waktu', en: 'Cook noodles together to celebrate clocking out on time' },
            outcomeText: {
              id: 'Tertawa tanpa mengecek notifikasi terasa seperti kemewahan yang sempat lupa kalian miliki.',
              en: 'Laughing without checking notifications feels like a forgotten luxury.',
            },
            statDeltas: { vitality: 5, bond: 5 },
            npcAffinityDeltas: { raka: 6 },
            reactionExpression: 'happy',
          },
          {
            id: 'review_workload_board',
            label: { id: 'Bantu pasang batas maksimal tiga klien aktif per bulan di papan', en: 'Write a hard cap of three active clients per month on the board' },
            outcomeText: {
              id: 'Batas yang terlihat lebih mudah ditaati daripada niat baik semata.',
              en: 'Visible limits hold up better than willpower.',
            },
            statDeltas: { clarity: 5, fortune: 3 },
            npcAffinityDeltas: { raka: 5 },
            reactionExpression: 'smirk',
          },
        ],
      },
    ],
  },

  {
    id: 'sm_social_nadia_gallery',
    category: 'social',
    title: { id: 'Pameran Foto Hujan Kota', en: 'Rain-City Photo Show' },
    summary: {
      id: 'Ruang pameran Nadia batal mendadak tiga hari sebelum pembukaan. Cari tempat pengganti yang hangat di seluruh kota.',
      en: 'Nadia’s gallery space cancels three days before opening night. Help find a warm replacement venue across town.',
    },
    giverNpcId: 'nadia',
    unlockAct: 3,
    deadlineTurns: 10,
    rewardStatDeltas: { bond: 7, clarity: 5 },
    rewardAffinityDelta: 11,
    completionFlag: 'quest_nadia_gallery_done',
    mainStoryPayoffHint: {
      id: 'Menguatkan ikatan Nadia menuju percakapan masa depan di Babak IV.',
      en: 'Strengthens Nadia’s bond ahead of your pivotal Chapter IV decision.',
    },
    steps: [
      {
        id: 'sm_so4_s1',
        title: { id: 'Langkah 1 · Tiga Hari Menuju Pembukaan', en: 'Step 1 · Three Days Out' },
        location: { id: 'Teras Kedai Kopi · Hujan', en: 'Coffee Porch · Rain' },
        prompt: {
          id: 'Dua puluh bingkai foto sudah selesai dicetak, tapi pengelola gedung lama menarik izin demi acara korporat.',
          en: 'Twenty framed prints are already back from the framer, yet the old venue pulled the booking for a corporate gala.',
        },
        speakerExpression: 'angry',
        choices: [
          {
            id: 'pitch_old_station_hall',
            label: { id: 'Ajukan izin pakai ruang tunggu tua kafe dekat stasiun', en: 'Pitch the unused vintage lounge above the station café' },
            outcomeText: {
              id: 'Pemilik kafe justru antusias asal pengunjung boleh memesan kopi sambil berkeliling.',
              en: 'The café owner agrees on the spot—guests can sip espresso while walking the prints.',
            },
            statDeltas: { clarity: 4, bond: 4 },
            npcAffinityDeltas: { nadia: 6 },
            reactionExpression: 'happy',
          },
          {
            id: 'borrow_raka_garage',
            label: { id: 'Ubah garasi studio Raka jadi galeri dadakan berlampu hangat', en: 'Transform Raka’s studio garage into a warm pop-up gallery' },
            outcomeText: {
              id: 'Raka langsung mengosongkan dua meja besar. "Pameran di garasi justru makin ikonik!"',
              en: 'Raka clears two tables immediately. "A garage opening has twice the soul!"',
            },
            statDeltas: { bond: 5, fortune: 2 },
            npcAffinityDeltas: { nadia: 5, raka: 5 },
            reactionExpression: 'happy',
          },
        ],
      },
      {
        id: 'sm_so4_s2',
        title: { id: 'Langkah 2 · Menimbang Dinding', en: 'Step 2 · Hanging the Prints' },
        location: { id: 'Ruang Pameran · Malam H-1', en: 'Pop-Up Venue · Eve of Opening' },
        prompt: {
          id: 'Nadia memasang foto terakhir—siluet peron kereta yang sangat mirip Stasiun Tugu tahun-tahun lalu. Ia menoleh pelan.',
          en: 'Nadia hangs the final frame—a misty station platform unmistakably echoing Tugu years ago. She glances back.',
        },
        speakerExpression: 'neutral',
        choices: [
          {
            id: 'write_honest_caption',
            label: { id: 'Bantu menulis keterangan dinding pendek tanpa bahasa kuratorial rumit', en: 'Write plain, human wall captions free of gallery jargon' },
            outcomeText: {
              id: 'Setiap pengunjung nanti akan berhenti lebih lama di depan kalimat yang terasa dekat.',
              en: 'Every visitor tomorrow will linger longer over honest sentences.',
            },
            statDeltas: { clarity: 5, bond: 4 },
            npcAffinityDeltas: { nadia: 6 },
            reactionExpression: 'happy',
          },
          {
            id: 'stand_beside_frame',
            label: { id: 'Akui pelan bahwa kamu masih ingat persis malam di foto itu', en: 'Admit quietly that you remember every detail of the night in that frame' },
            outcomeText: {
              id: 'Nadia tersenyum lembut sambil meluruskan sudut bingkai. "Syukurlah bukan cuma aku yang ingat."',
              en: 'Nadia softens as she levels the frame. "Good—I’m glad it wasn’t only me."',
            },
            statDeltas: { bond: 7 },
            npcAffinityDeltas: { nadia: 8 },
            reactionExpression: 'happy',
          },
        ],
      },
      {
        id: 'sm_so4_s3',
        title: { id: 'Langkah 3 · Malam Pembukaan', en: 'Step 3 · Opening Night' },
        location: { id: 'Ruang Pameran · 19.30', en: 'Pop-Up Gallery · 19:30' },
        prompt: {
          id: 'Ruangan penuh tawa hangat dan percakapan tulus. Dua bingkai langsung terjual ke kolektor lokal.',
          en: 'The room fills with warm conversation. Two prints sell to local collectors before nine.',
        },
        speakerExpression: 'happy',
        choices: [
          {
            id: 'introduce_sinta_and_nadia',
            label: { id: 'Kenalkan Nadia ke Sinta Dewi untuk liputan budaya kota', en: 'Introduce Nadia to Sinta Dewi for a city-culture feature' },
            outcomeText: {
              id: 'Keduanya langsung akrab membicarakan arsip visual kota. Jaringan baik saling menemukan.',
              en: 'They click immediately over urban visual archives. Good people find each other.',
            },
            statDeltas: { bond: 5, clarity: 3 },
            npcAffinityDeltas: { nadia: 5, sinta: 5 },
            reactionExpression: 'happy',
          },
          {
            id: 'stay_until_cleanup',
            label: { id: 'Tinggal paling akhir membantu merapikan gelas dan mematikan lampu', en: 'Stay until the last glass is rinsed and the lights switch off' },
            outcomeText: {
              id: 'Di trotoar yang sepi, Nadia menyandarkan kepalanya sebentar di bahumu.',
              en: 'Out on the quiet curb, Nadia rests her head briefly against your shoulder.',
            },
            statDeltas: { bond: 7, vitality: 2 },
            npcAffinityDeltas: { nadia: 7 },
            reactionExpression: 'happy',
          },
        ],
      },
    ],
  },

  {
    id: 'sm_social_reunion_table',
    category: 'social',
    title: { id: 'Meja Reuni Lima Tahun', en: 'The Five-Year Reunion Table' },
    summary: {
      id: 'Undangan reuni kuliah berubah jadi ajang pamer jabatan di grup chat. Raka mengajakmu membuat pertemuan tandingan yang jujur.',
      en: 'Your college reunion chat turns into a resume contest. Raka suggests a low-key side dinner for honest catching up.',
    },
    giverNpcId: 'raka',
    unlockAct: 2,
    deadlineTurns: 10,
    rewardStatDeltas: { bond: 6, vitality: 4, clarity: 3 },
    rewardAffinityDelta: 9,
    completionFlag: 'quest_honest_reunion_done',
    mainStoryPayoffHint: {
      id: 'Memulihkan Kejernihan & menjaga persahabatan lama tetap membumi.',
      en: 'Restores Clarity and keeps old friendships grounded.',
    },
    steps: [
      {
        id: 'sm_so5_s1',
        title: { id: 'Langkah 1 · Daftar Undangan', en: 'Step 1 · Guest List' },
        location: { id: 'Warung Sate · Malam', en: 'Satay Stall · Night' },
        prompt: {
          id: 'Raka menyodorkan layar ponsel: "Banyak teman kita yang malu datang ke hotel mewah itu karena lagi cari kerja. Kita bikin meja angkringan aja?"',
          en: 'Raka tilts his screen: "Half our friends are skipping the hotel ballroom because they’re between jobs. Street-stall table instead?"',
        },
        speakerExpression: 'smirk',
        choices: [
          {
            id: 'host_street_table',
            label: { id: 'Undang semua yang butuh obrolan tanpa dress code dan tanpa pamer kartu nama', en: 'Invite everyone who wants zero dress code and zero business cards' },
            outcomeText: {
              id: 'Sebelas teman langsung konfirmasi dalam sepuluh menit—termasuk yang dua tahun menghilang dari grup.',
              en: 'Eleven friends RSVP in ten minutes—including two who had been silent for years.',
            },
            statDeltas: { bond: 5, vitality: 2 },
            npcAffinityDeltas: { raka: 5 },
            reactionExpression: 'happy',
          },
          {
            id: 'go_to_both',
            label: { id: 'Datang sebentar ke acara resmi lalu ajak yang jenuh pindah ke warung', en: 'Drop briefly by the hotel hall, then rescue anyone bored to the street stall' },
            outcomeText: {
              id: 'Misi penyelamatan sukses besar: tujuh orang ikut menyelinap keluar sambil tertawa.',
              en: 'Rescue mission succeeds: seven classmates happily sneak out into the warm night air.',
            },
            statDeltas: { bond: 5, fortune: 2 },
            npcAffinityDeltas: { raka: 4, tari: 3 },
            reactionExpression: 'smirk',
          },
        ],
      },
      {
        id: 'sm_so5_s2',
        title: { id: 'Langkah 2 · Cerita Tanpa Filter', en: 'Step 2 · Unfiltered Check-In' },
        location: { id: 'Angkringan Pinggir Rel', en: 'Trackside Tea Stall' },
        prompt: {
          id: 'Salah satu teman lama akhirnya mengaku ia baru kena PHK bulan lalu dan malu memberi tahu orang tuanya.',
          en: 'An old classmate admits he was laid off last month and hasn’t dared tell his parents yet.',
        },
        speakerExpression: 'sad',
        choices: [
          {
            id: 'connect_job_leads',
            label: { id: 'Langsung buka daftar kontak dan sambungkan ia ke dua manajer yang kamu percaya', en: 'Open your contacts and introduce him to two hiring leads you trust' },
            outcomeText: {
              id: 'Bukan janji kosong—dua hari kemudian ia sudah mendapat jadwal wawancara pertama.',
              en: 'Not empty sympathy—two days later he lands his first real interview.',
            },
            statDeltas: { bond: 6, clarity: 3 },
            npcAffinityDeltas: { raka: 5 },
            reactionExpression: 'happy',
          },
          {
            id: 'normalize_detours',
            label: { id: 'Bagikan ceritamu sendiri tentang jalan memutar agar ia tak merasa sendirian', en: 'Share your own detours openly so the shame breaks at the table' },
            outcomeText: {
              id: 'Satu per satu di meja ikut jujur tentang hal-hal yang belum selesai. Malam jadi jauh lebih ringan.',
              en: 'One by one the table drops its armor. The night turns genuinely light.',
            },
            statDeltas: { bond: 6, vitality: 4 },
            npcAffinityDeltas: { raka: 5, nadia: 3 },
            reactionExpression: 'happy',
          },
        ],
      },
      {
        id: 'sm_so5_s3',
        title: { id: 'Langkah 3 · Pulang Lewat Tengah Malam', en: 'Step 3 · Heading Home' },
        location: { id: 'Trotoar · 23.40', en: 'Sidewalk · 23:40' },
        prompt: {
          id: 'Tagihan patungan dibagi rata dan masih ada sisa kecil untuk pengamen gitar yang ramah.',
          en: 'The bill splits effortlessly, with extra left for the gentle street guitarist.',
        },
        speakerExpression: 'happy',
        choices: [
          {
            id: 'promise_annual_bench',
            label: { id: 'Sepakati bangku kayu ini jadi titik temu setiap Desember', en: 'Claim this wooden bench as your standing December meetup' },
            outcomeText: {
              id: 'Kamu pulang dengan kantong ringan tapi dada hangat penuh rasa memiliki.',
              en: 'You walk home light-pocketed and unmistakably rich in real company.',
            },
            statDeltas: { vitality: 4, bond: 5 },
            npcAffinityDeltas: { raka: 5 },
            reactionExpression: 'happy',
          },
          {
            id: 'walk_friend_to_station',
            label: { id: 'Antar temanmu yang paling jauh sampai gerbang stasiun KRL terakhir', en: 'Walk your farthest friend all the way to the last commuter gate' },
            outcomeText: {
              id: 'Sepuluh menit jalan kaki yang membuat seseorang merasa benar-benar dilihat.',
              en: 'Ten quiet minutes of walking that let someone feel genuinely seen.',
            },
            statDeltas: { bond: 6, clarity: 2 },
            npcAffinityDeltas: { raka: 4 },
            reactionExpression: 'happy',
          },
        ],
      },
    ],
  },

  {
    id: 'sm_social_tari_truce',
    category: 'social',
    title: { id: 'Gencatan Senjata di Lantai 12', en: 'Truce on Floor Twelve' },
    summary: {
      id: 'Rivalitas sehatmu dengan Tari makin tajam setelah proyek bentrok. Selesaikan salah paham di luar jam kantor.',
      en: 'Your sharp rivalry with Tari heats up after overlapping briefs. Clear the air off the clock.',
    },
    giverNpcId: 'tari',
    unlockAct: 2,
    deadlineTurns: 10,
    rewardStatDeltas: { bond: 6, clarity: 5 },
    rewardAffinityDelta: 12,
    completionFlag: 'quest_tari_truce_done',
    mainStoryPayoffHint: {
      id: 'Mengubah Tari dari rival tajam menjadi sekutu kunci di Babak III–V.',
      en: 'Turns Tari from sharp rival into a steadfast ally across Chapters III–V.',
    },
    steps: [
      {
        id: 'sm_so6_s1',
        title: { id: 'Langkah 1 · Dua Cangkir Kopi Hitam', en: 'Step 1 · Two Black Coffees' },
        location: { id: 'Kedai Kopi Sudirman · 18.20', en: 'Sudirman Coffee Bar · 18:20' },
        prompt: {
          id: 'Tari duduk tegak: "Kalau kamu mau minta aku melunakkan kritik soal jadwal proyekmu, jawabannya tidak."',
          en: 'Tari sits upright: "If you’re here to ask me to soften my timeline critique, save your breath."',
        },
        speakerExpression: 'angry',
        choices: [
          {
            id: 'admit_she_was_right',
            label: { id: 'Akui langsung bahwa dua catatan teknisnya kemarin memang menyelamatkan tim', en: 'Admit straight away that two of her technical catches saved the sprint' },
            outcomeText: {
              id: 'Tari tampak sedikit terkejut, lalu bahunya mengendur. "Oke. Jarang ada yang mau bilang itu duluan."',
              en: 'Tari blinks in brief surprise, then relaxes. "Alright. Rare to hear someone say that first."',
            },
            statDeltas: { clarity: 5, bond: 4 },
            npcAffinityDeltas: { tari: 7 },
            reactionExpression: 'happy',
          },
          {
            id: 'propose_shared_standard',
            label: { id: 'Tantang balik secara adil: ayo tulis standar review bersama biar bukan perang ego', en: 'Counter fairly: co-write one shared review standard instead of trading jabs' },
            requiredTrait: 'stubborn',
            badgeTone: 'coral',
            outcomeText: {
              id: 'Sudut bibir Tari terangkat tipis. "Nah, ini baru omongan orang dewasa."',
              en: 'A small smirk breaks across Tari’s face. "Now we’re talking."',
            },
            statDeltas: { clarity: 4, fortune: 2 },
            npcAffinityDeltas: { tari: 6 },
            reactionExpression: 'smirk',
          },
        ],
      },
      {
        id: 'sm_so6_s2',
        title: { id: 'Langkah 2 · Cerita di Balik Ketegasan', en: 'Step 2 · Behind the Armor' },
        location: { id: 'Trotoar Menuju Halte', en: 'Walk to the Bus Stop' },
        prompt: {
          id: 'Sambil menunggu hujan reda di bawah kanopi, Tari bercerita ia pernah disalahkan atas proyek gagal yang bukan ulahnya di kantor lama.',
          en: 'Waiting out a squall beneath an awning, Tari mentions taking the fall for a sloppy launch at her previous firm.',
        },
        speakerExpression: 'sad',
        choices: [
          {
            id: 'promise_no_backstab',
            label: { id: 'Berjanji: kritik keras di ruang rapat boleh, tapi di depan direksi kita saling jaga', en: 'Promise: debate hard behind closed doors, back each other in front of leadership' },
            outcomeText: {
              id: 'Tari mengangguk mantap. Satu aliansi langka di gedung kaca resmi terbentuk.',
              en: 'Tari nods decisively. A rare, clean alliance inside a glass tower takes root.',
            },
            statDeltas: { bond: 6, clarity: 3 },
            npcAffinityDeltas: { tari: 7 },
            reactionExpression: 'happy',
          },
          {
            id: 'share_lunch_spot',
            label: { id: 'Tunjukkan warung soto tenang tempat kamu bersembunyi setiap kantor bising', en: 'Show her the quiet soup stall where you escape noisy afternoons' },
            outcomeText: {
              id: 'Esok siangnya ia sudah duduk lebih dulu memesan dua mangkuk panas.',
              en: 'The next noon she beats you there with two steaming bowls waiting.',
            },
            statDeltas: { vitality: 4, bond: 5 },
            npcAffinityDeltas: { tari: 6 },
            reactionExpression: 'happy',
          },
        ],
      },
      {
        id: 'sm_so6_s3',
        title: { id: 'Langkah 3 · Tembok Belakang yang Aman', en: 'Step 3 · Someone at Your Back' },
        location: { id: 'Ruang Proyek · Pagi', en: 'Project Room · Morning' },
        prompt: {
          id: 'Saat manajer lintas divisi mencoba melempar tenggat tak masuk akal ke mejamu, Tari langsung angkat suara membelamu dengan data.',
          en: 'When another division tries dumping an impossible deadline on your desk, Tari immediately steps in with crisp numbers.',
        },
        speakerExpression: 'smirk',
        choices: [
          {
            id: 'toast_with_coffee',
            label: { id: 'Taruh segelas kopi tubruk di mejanya dengan catatan: "Satu kosong buat kamu"', en: 'Leave a hot coffee on her desk with a note: "I owe you one"' },
            outcomeText: {
              id: 'Tari tertawa pelan di balik kacamatanya. Ruang kerja tidak lagi terasa sedingin dulu.',
              en: 'Tari lets out a rare laugh behind her glasses. The office feels noticeably warmer.',
            },
            statDeltas: { bond: 5, vitality: 3 },
            npcAffinityDeltas: { tari: 6 },
            reactionExpression: 'happy',
          },
          {
            id: 'co_lead_next_audit',
            label: { id: 'Ajak ia memimpin tinjauan kuartal depan berdua secara setara', en: 'Invite her to co-lead next quarter’s review as equal partners' },
            outcomeText: {
              id: 'Dua kepala tajam tanpa ego ternyata menghasilkan kerja terbaik sepanjang tahun.',
              en: 'Two sharp minds without ego deliver the cleanest work of the year.',
            },
            statDeltas: { clarity: 6, fortune: 4 },
            npcAffinityDeltas: { tari: 6 },
            reactionExpression: 'happy',
          },
        ],
      },
    ],
  },

  {
    id: 'sm_social_alley_garden',
    category: 'social',
    title: { id: 'Kebun Pojok Gang', en: 'The Corner Pocket Garden' },
    summary: {
      id: 'Pak Harun mengajak warga mengubah sudut lahan kosong penuh sampah jadi kebun rempah dan bangku baca sore.',
      en: 'Pak Harun rallies neighbors to reclaim an overgrown litter lot into a small herb garden and reading bench.',
    },
    giverNpcId: 'harun',
    unlockAct: 4,
    deadlineTurns: 9,
    rewardStatDeltas: { vitality: 7, bond: 6 },
    rewardAffinityDelta: 10,
    completionFlag: 'quest_alley_garden_done',
    mainStoryPayoffHint: {
      id: 'Memulihkan Vitalitas dan Kedekatan menjelang babak penentuan usia 33–35.',
      en: 'Restores Vitality and Bonds right before your decisive final chapter.',
    },
    steps: [
      {
        id: 'sm_so7_s1',
        title: { id: 'Langkah 1 · Membersihkan Sudut Lama', en: 'Step 1 · Clearing the Corner' },
        location: { id: 'Ujung Gang · Minggu Pagi', en: 'Alley End · Sunday Morning' },
        prompt: {
          id: 'Pagi cerah dengan bau tanah basah. Hanya empat orang yang datang lebih awal membawa cangkul dan sarung tangan.',
          en: 'Bright morning, damp earth. Only four neighbors show up early with trowels and gloves.',
        },
        speakerExpression: 'happy',
        choices: [
          {
            id: 'clear_and_brew_tea',
            label: { id: 'Angkut karung pertama dan siapkan teko teh dingin di pinggir jalan', en: 'Haul the first sacks and set out a pitcher of iced tea by the curb' },
            outcomeText: {
              id: 'Melihat ada yang bergerak duluan, enam tetangga lain akhirnya keluar membawa sapu.',
              en: 'Seeing real movement, six more neighbors step outside with brooms.',
            },
            statDeltas: { vitality: 3, bond: 5 },
            npcAffinityDeltas: { harun: 5, ibu: 3 },
            reactionExpression: 'happy',
          },
          {
            id: 'sketch_bench_plan',
            label: { id: 'Ukur lahan dan rancang tempat duduk dari kayu palet bekas bengkel Ayah', en: 'Measure the plot and sketch benches from scrap workshop pallets' },
            outcomeText: {
              id: 'Ayah ikut turun tangan memotong kayu rapi sebelum tengah hari.',
              en: 'Your father steps in with his hand saw before noon.',
            },
            statDeltas: { clarity: 4, bond: 5 },
            npcAffinityDeltas: { harun: 5, ayah: 5 },
            reactionExpression: 'happy',
          },
        ],
      },
      {
        id: 'sm_so7_s2',
        title: { id: 'Langkah 2 · Bibit Pertama', en: 'Step 2 · First Seedlings' },
        location: { id: 'Kebun Pojok · Sore', en: 'Pocket Garden · Afternoon' },
        prompt: {
          id: 'Anak-anak gang ikut membantu menanam kemangi, serai, dan bunga kertas. Tanganmu penuh tanah hitam.',
          en: 'Alley kids help tuck basil, lemongrass, and bougainvillea into the beds. Your palms are dark with soil.',
        },
        speakerExpression: 'happy',
        choices: [
          {
            id: 'label_plants_with_kids',
            label: { id: 'Buat papan nama kayu warna-warni bersama anak-anak gang', en: 'Paint wooden plant tags together with the neighborhood kids' },
            outcomeText: {
              id: 'Mereka berjanji menyiram tanaman yang ada nama mereka setiap sore.',
              en: 'They swear to water whichever plant carries their name every afternoon.',
            },
            statDeltas: { vitality: 4, bond: 5 },
            npcAffinityDeltas: { harun: 5 },
            reactionExpression: 'happy',
          },
          {
            id: 'build_mini_book_box',
            label: { id: 'Pasang kotak tukar buku tahan hujan di samping bangku', en: 'Mount a weatherproof neighborhood book-swap box beside the bench' },
            outcomeText: {
              id: 'Nadia langsung mengisi rak pertamanya dengan tiga novel dan satu zine lama.',
              en: 'Nadia fills the top shelf immediately with three novels and an early zine.',
            },
            statDeltas: { clarity: 4, bond: 5 },
            npcAffinityDeltas: { harun: 5, nadia: 4 },
            reactionExpression: 'happy',
          },
        ],
      },
      {
        id: 'sm_so7_s3',
        title: { id: 'Langkah 3 · Sore yang Hijau', en: 'Step 3 · Green Late Afternoon' },
        location: { id: 'Bangku Kebun · 17.15', en: 'Garden Bench · 17:15' },
        prompt: {
          id: 'Dua minggu kemudian, kemangi mulai rimbun dan Pak Harun duduk memetik gitar pelan ditemani dua kucing gang.',
          en: 'Two weeks later, the basil thrives and Pak Harun plays soft chords beside two sleepy alley cats.',
        },
        speakerExpression: 'happy',
        choices: [
          {
            id: 'sit_and_breathe',
            label: { id: 'Duduk sepuluh menit tanpa ponsel, menikmati angin sore yang baru', en: 'Sit ten unhurried minutes without your phone, breathing in the breeze' },
            outcomeText: {
              id: 'Detak kepalamu melambat ke tempo yang sehat. Kota ini masih punya sudut yang lembut.',
              en: 'Your pulse slows to a kinder rhythm. The city still holds gentle corners.',
            },
            statDeltas: { vitality: 6, clarity: 4 },
            npcAffinityDeltas: { harun: 6 },
            reactionExpression: 'happy',
          },
          {
            id: 'snap_memory_photo',
            label: { id: 'Abadikan foto warga di bangku baru lalu cetak untuk tiap rumah', en: 'Take a neighborhood portrait on the new bench and print copies for each door' },
            outcomeText: {
              id: 'Foto kecil itu kini menempel di banyak kulkas sepanjang gang.',
              en: 'The small print ends up taped to refrigerators all down the alley.',
            },
            statDeltas: { bond: 6, vitality: 3 },
            npcAffinityDeltas: { harun: 5, ibu: 4 },
            reactionExpression: 'happy',
          },
        ],
      },
    ],
  },
];
