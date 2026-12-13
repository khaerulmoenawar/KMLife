import {
  Atmosphere,
  BadgeTone,
  LocalizedText,
  NpcExpression,
  RandomInterlude,
  StatDeltas,
  StatKey,
  TraitId,
} from '@/types/story';

interface EncounterSeed {
  id: string;
  act: number;
  minTurn: number;
  maxTurn: number;
  atmosphere: Atmosphere;
  location: LocalizedText;
  title: LocalizedText;
  prompt: LocalizedText;
  speaker?: { npcId: string; expression: NpcExpression };
  choices: Array<{
    id: string;
    label: LocalizedText;
    subtext?: LocalizedText;
    impactHints?: StatKey[];
    requiredTrait?: TraitId;
    badgeTone?: BadgeTone;
    outcomeText: LocalizedText;
    statDeltas?: StatDeltas;
    npcAffinityDeltas?: Record<string, number>;
    reaction?: { npcId: string; expression: NpcExpression };
  }>;
}

function makeEncounter(seed: EncounterSeed): RandomInterlude {
  return {
    id: seed.id,
    minTurn: seed.minTurn,
    maxTurn: seed.maxTurn,
    triggerAct: seed.act,
    node: {
      id: seed.id,
      act: seed.act,
      chapter: { id: 'Selingan Hidup', en: 'Slice of Life' },
      location: seed.location,
      title: seed.title,
      atmosphere: seed.atmosphere,
      speaker: seed.speaker,
      paragraphs: [seed.prompt],
      choices: seed.choices.map((c) => ({
        id: c.id,
        label: c.label,
        subtext: c.subtext,
        impactHints: c.impactHints,
        badgeTone: c.badgeTone,
        condition: c.requiredTrait ? { requiredTrait: c.requiredTrait } : undefined,
        unlockBadge: c.requiredTrait
          ? { id: `Sifat · ${c.requiredTrait.replace('_', ' ')}`, en: `Trait · ${c.requiredTrait.replace('_', ' ')}` }
          : undefined,
        outcome: {
          narrative: c.outcomeText,
          statDeltas: c.statDeltas,
          npcAffinityDeltas: c.npcAffinityDeltas,
          npcReaction: c.reaction,
          nextNodeId: '__RETURN__',
        },
      })),
    },
  };
}

/**
 * 42 Grounded Indonesian & Contemporary Slice-of-Life Encounters
 * distributed smoothly across Acts 1–5 (turns 2–30).
 */
const ENCOUNTER_SEEDS: EncounterSeed[] = [
  // === ACT 1 ENCOUNTERS (1–8) ===
  {
    id: 'enc_01_ojol_rain',
    act: 1,
    minTurn: 2,
    maxTurn: 9,
    atmosphere: 'amber',
    location: { id: 'Tepi Jalan Kaliurang', en: 'Kaliurang Road Edge' },
    title: { id: 'Jas Hujan Dua Warna', en: 'Spare Rain Poncho' },
    prompt: {
      id: 'Hujan sore turun mendadak sebelum belokan kos. Seorang pengemudi ojek menepi tanpa jas hujan sambil menutupi tas makanannya dengan kardus tipis.',
      en: 'Afternoon rain hits abruptly before your boarding-house corner. A delivery rider pulls under an awning without a poncho, shielding a customer’s box with cardboard.',
    },
    choices: [
      {
        id: 'lend_poncho',
        label: { id: 'Berikan jas hujan cadangan di jok motormu', en: 'Hand over the spare poncho from under your seat' },
        impactHints: ['bond', 'vitality'],
        outcomeText: {
          id: 'Ia mengangguk tulus lalu mengulurkan sebungkus kacang rebus hangat dari saku jaketnya.',
          en: 'He nods warmly and presses a small paper bag of warm boiled peanuts into your hand.',
        },
        statDeltas: { bond: 4, vitality: 2 },
      },
      {
        id: 'share_awning_coffee',
        label: { id: 'Ajak berteduh bareng sambil pesan dua gelas teh jahe di warung sebelah', en: 'Wait out the squall together over two glasses of hot ginger tea' },
        impactHints: ['vitality', 'fortune'],
        outcomeText: {
          id: 'Lima belas menit obrolan ringan soal rute kota membuat hujan terasa jauh lebih singkat.',
          en: 'Fifteen minutes trading shortcut tips makes the downpour fly past.',
        },
        statDeltas: { vitality: 4, bond: 3, fortune: -1 },
      },
    ],
  },
  {
    id: 'enc_02_warmindo_chalk',
    act: 1,
    minTurn: 2,
    maxTurn: 10,
    atmosphere: 'amber',
    location: { id: 'Warmindo Sudut Gang', en: 'Corner Noodle Stall' },
    title: { id: 'Sisa Kembalian Dua Ribu', en: 'Two Thousand Rupiah Short' },
    prompt: {
      id: 'Seorang mahasiswa semester satu di sebelahmu merogoh saku celana berkali-kali—uangnya kurang tiga ribu rupiah untuk membayar mi rebus dan telur.',
      en: 'A freshman on the next stool checks every pocket—three thousand rupiah short for noodles and a boiled egg.',
    },
    choices: [
      {
        id: 'cover_silently',
        label: { id: 'Bayarkan diam-diam sekalian tagihanmu ke penjaga warung', en: 'Slip the difference quietly into your own bill at the counter' },
        impactHints: ['bond', 'fortune'],
        outcomeText: {
          id: 'Penjaga warung hanya mengedip kecil. Kamu keluar malam tanpa bikin anak itu malu.',
          en: 'The stall owner gives a discreet nod. You step outside without embarrassing the kid.',
        },
        statDeltas: { bond: 4, clarity: 2, fortune: -1 },
      },
      {
        id: 'sit_and_swap_notes',
        label: { id: 'Tanggung makan malamnya dan tanyakan kabar kuliah perdananya', en: 'Cover dinner openly and ask how his first semester is going' },
        impactHints: ['bond', 'vitality'],
        outcomeText: {
          id: 'Ia tertawa lega dan bercerita tentang kampungnya di Sumatra. Kamu pulang dengan langkah ringan.',
          en: 'Relief softens his grin as he talks about his hometown. You walk back lighter.',
        },
        statDeltas: { bond: 5, vitality: 2, fortune: -2 },
      },
    ],
  },
  {
    id: 'enc_03_library_note',
    act: 1,
    minTurn: 2,
    maxTurn: 10,
    atmosphere: 'indigo',
    location: { id: 'Perpustakaan Daerah', en: 'City Library' },
    title: { id: 'Catatan Pensil di Halaman 88', en: 'Pencil Margin on Page 88' },
    prompt: {
      id: 'Saat membuka buku pinjaman tua, kamu menemukan catatan pensil tipis dari pembaca tahun 2009: "Jika kamu membaca ini sambil cemas soal masa depan, ambil napas—semuanya tidak harus selesai malam ini."',
      en: 'Inside a worn library book, a 2009 pencil margin reads: "If you are reading this anxious about the future, breathe—nothing has to be solved tonight."',
    },
    choices: [
      {
        id: 'add_your_year_note',
        label: { id: 'Tambahkan satu kalimat pendek bertanggal hari ini untuk pembaca berikutnya', en: 'Write one calm line dated today for whoever borrows it next' },
        impactHints: ['clarity', 'bond'],
        outcomeText: {
          id: 'Garis grafit tipis menyambung percakapan lintas dekade yang hening.',
          en: 'A light graphite line continues a quiet conversation across decades.',
        },
        statDeltas: { clarity: 4, bond: 2 },
      },
      {
        id: 'copy_into_pocketbook',
        label: { id: 'Salin kalimatnya ke halaman belakang buku catatan pribadimu', en: 'Copy the line into the back page of your pocket notebook' },
        impactHints: ['clarity', 'vitality'],
        outcomeText: {
          id: 'Bahumu turun satu inci. Malam ini kamu tidak perlu tergesa-gesa.',
          en: 'Your shoulders drop an inch. Tonight requires no panic.',
        },
        statDeltas: { clarity: 4, vitality: 3 },
      },
    ],
  },
  {
    id: 'enc_04_nadia_tea',
    act: 1,
    minTurn: 2,
    maxTurn: 10,
    atmosphere: 'amber',
    location: { id: 'Trotoar Malioboro · Pagi', en: 'Malioboro Walk · Morning' },
    title: { id: 'Kertas Sketsa Nadia Terbang', en: 'Nadia’s Loose Sketch' },
    speaker: { npcId: 'nadia', expression: 'shocked' },
    prompt: {
      id: 'Angin pagi menerbangkan dua lembar sketsa tinta Nadia ke arah selokan pinggir jalan. Ia berlari kecil sambil tertawa panik.',
      en: 'A morning gust sends two of Nadia’s ink sketches tumbling toward the curb gutter. She jogs after them laughing in panic.',
    },
    choices: [
      {
        id: 'catch_before_puddle',
        label: { id: 'Lompat cepat menahan lembarnya dengan sepatu sebelum menyentuh genangan', en: 'Step quickly to catch the sheet before it hits the puddle' },
        impactHints: ['bond', 'vitality'],
        outcomeText: {
          id: 'Ujung kertasnya cuma basah seujung kuku. Nadia menghadiahkan satu es teh manis sebagai upah penyelamat.',
          en: 'Only the corner gets damp. Nadia pays your rescue fee in iced sweet tea.',
        },
        statDeltas: { bond: 5, vitality: 2 },
        npcAffinityDeltas: { nadia: 5 },
        reaction: { npcId: 'nadia', expression: 'happy' },
      },
      {
        id: 'sketch_together_bench',
        label: { id: 'Keringkan di bangku taman lalu bantu merapikan map kanvasnya', en: 'Dry it on a sunlit bench and help clip her canvas folder cleanly' },
        impactHints: ['bond', 'clarity'],
        outcomeText: {
          id: 'Dua puluh menit duduk mengamati orang lewat memberi kalian ide proyek kecil bersama.',
          en: 'Twenty quiet minutes watching passersby spark a fresh idea between you.',
        },
        statDeltas: { clarity: 3, bond: 4 },
        npcAffinityDeltas: { nadia: 4 },
        reaction: { npcId: 'nadia', expression: 'happy' },
      },
    ],
  },
  {
    id: 'enc_05_night_bus_window',
    act: 1,
    minTurn: 3,
    maxTurn: 11,
    atmosphere: 'indigo',
    location: { id: 'Bus Trans · Kursi Belakang', en: 'Evening Bus · Back Seat' },
    title: { id: 'Lagu Lama di Speaker Bus', en: 'An Old Song on the Bus Radio' },
    prompt: {
      id: 'Sopir memutar kaset pop lama dari tahun 90-an sementara hujan menggambar garis di jendela. Seluruh penumpang tampak ikut melambat.',
      en: 'The driver plays a warm nineties tape while drizzle streaks the window glass. Even rush-hour commuters soften.',
    },
    choices: [
      {
        id: 'put_phone_away',
        label: { id: 'Masukkan ponsel ke tas dan nikmati lampu kota sampai halte tujuan', en: 'Tuck your phone away and watch city headlights drift past' },
        impactHints: ['vitality', 'clarity'],
        outcomeText: {
          id: 'Tanpa menggulir layar selama setengah jam, kepalamu terasa lapang sekali.',
          en: 'Half an hour without a single scroll leaves your mind strikingly quiet.',
        },
        statDeltas: { vitality: 5, clarity: 3 },
      },
      {
        id: 'give_seat_elder',
        label: { id: 'Berikan kursimu kepada ibu pembawa tas belanja berat dan berdiri dekat pintu', en: 'Offer your seat to a mother juggling heavy market bags' },
        impactHints: ['bond', 'vitality'],
        outcomeText: {
          id: 'Ia menyelipkan dua buah jeruk manis ke telapakmu sebelum turun di halte berikutnya.',
          en: 'She presses two bright tangerines into your palm before her stop.',
        },
        statDeltas: { bond: 5, vitality: 1 },
      },
    ],
  },
  {
    id: 'enc_06_stray_cat_porch',
    act: 1,
    minTurn: 2,
    maxTurn: 11,
    atmosphere: 'sage',
    location: { id: 'Gang Kos · Pukul 07.10', en: 'Boarding Alley · 07:10' },
    title: { id: 'Kucing Belang di Depan Pintu', en: 'The Calico on the Doorstep' },
    prompt: {
      id: 'Seekor kucing belang duduk rapi di atas keset kamarmu, menatap tanpa mengedip seolah kamulah yang menumpang di wilayahnya.',
      en: 'A calico sits squarely on your doormat, staring with calm authority as though you rent the hallway from her.',
    },
    choices: [
      {
        id: 'buy_sachet_food',
        label: { id: 'Mampir sebentar ke warung depan membeli sebungkus makanan kucing', en: 'Duck to the corner shop for a small pouch of cat food' },
        impactHints: ['vitality', 'bond'],
        outcomeText: {
          id: 'Mulai hari ini, setiap kali kamu pulang malam ada sambutan ekor tegak di ujung gang.',
          en: 'From today on, a tall tail greets you at the alley entrance every evening.',
        },
        statDeltas: { vitality: 4, bond: 3, fortune: -1 },
      },
      {
        id: 'sketch_and_smile',
        label: { id: 'Elus kepalanya tiga detik lalu berangkat lebih awal biar tak telat', en: 'Give her three quick chin scratches and catch the earlier bus' },
        impactHints: ['clarity', 'vitality'],
        outcomeText: {
          id: 'Kamu sampai lima belas menit lebih awal dengan suasana hati paling tenang pekan ini.',
          en: 'You arrive fifteen minutes early in the calmest mood all week.',
        },
        statDeltas: { clarity: 3, vitality: 3 },
      },
    ],
  },
  {
    id: 'enc_07_harun_tuning',
    act: 1,
    minTurn: 3,
    maxTurn: 11,
    atmosphere: 'amber',
    location: { id: 'Teras Pak Harun', en: 'Pak Harun’s Porch' },
    title: { id: 'Senar Gitar Putus', en: 'Snapped Guitar String' },
    speaker: { npcId: 'harun', expression: 'worried' },
    prompt: {
      id: 'Senar ketiga gitar klasik Pak Harun putus tepat saat ia menyetem di teras. Toko musik paling dekat sudah hampir tutup.',
      en: 'Pak Harun’s third nylon string snaps mid-tuning on his porch. The nearest music shop closes in twenty minutes.',
    },
    choices: [
      {
        id: 'dash_to_music_shop',
        label: { id: 'Pinjam motor dan kebut ke toko musik sebelum rolling door turun', en: 'Zip over to the music shop before the shutter drops' },
        impactHints: ['bond', 'fortune'],
        outcomeText: {
          id: 'Kamu kembali tepat waktu membawa satu set senar baru. Pak Harun memainkan satu lagu khusus untukmu.',
          en: 'You return with a fresh set just in time. Pak Harun plays a warm tune on the porch.',
        },
        statDeltas: { bond: 5, vitality: 2, fortune: -2 },
        npcAffinityDeltas: { harun: 6 },
        reaction: { npcId: 'harun', expression: 'happy' },
      },
      {
        id: 'help_clean_cassettes',
        label: { id: 'Bantu membersihkan tumpukan kaset lamanya sore ini, beli senarnya besok', en: 'Help clean his cassette shelf today and pick up strings tomorrow morning' },
        impactHints: ['clarity', 'bond'],
        outcomeText: {
          id: 'Di sela label tua, kamu belajar banyak cerita musik lokal era 80-an.',
          en: 'Between yellowed cassette labels, you absorb an evening of local music history.',
        },
        statDeltas: { clarity: 4, bond: 4 },
        npcAffinityDeltas: { harun: 5 },
        reaction: { npcId: 'harun', expression: 'happy' },
      },
    ],
  },
  {
    id: 'enc_08_wrong_transfer',
    act: 1,
    minTurn: 3,
    maxTurn: 12,
    atmosphere: 'obsidian',
    location: { id: 'Layar Ponsel · Malam', en: 'Phone Screen · Night' },
    title: { id: 'Transfer Nyasar Rp 450.000', en: 'Misdirected Rp 450,000 Transfer' },
    prompt: {
      id: 'Notifikasi bank berbunyi: masuk Rp 450.000 dari nama asing dengan berita "bayar jahit kebaya." Sepuluh menit kemudian pesan panik masuk dari seorang penjahit rumahan.',
      en: 'A bank alert pops: Rp 450,000 from a stranger labeled "kebaya sewing." Ten minutes later an anxious text arrives from a home seamstress.',
    },
    choices: [
      {
        id: 'return_after_verify',
        label: { id: 'Minta bukti mutasi resmi lalu kembalikan utuh ke rekening pengirim asli', en: 'Verify the receipt carefully, then return every rupiah to the original account' },
        impactHints: ['clarity', 'bond'],
        outcomeText: {
          id: 'Ia mengirim ucapan terima kasih panjang penuh doa baik. Tidurmu malam ini benar-benar bersih.',
          en: 'She sends back a heartfelt note of relief. Your conscience sleeps light.',
        },
        statDeltas: { clarity: 5, bond: 4 },
      },
      {
        id: 'verify_via_bank_cs',
        label: { id: 'Hubungi layanan resmi bank agar pengembalian aman dari modus penipuan', en: 'Route the reversal through official bank support to avoid phishing scams' },
        requiredTrait: 'pragmatic',
        badgeTone: 'mint',
        outcomeText: {
          id: 'Aman secara prosedur dan uang kembali tepat sasaran. Kamu tersenyum puas dengan ketenanganmu.',
          en: 'Zero scam risk and every rupiah lands safely back home.',
        },
        statDeltas: { clarity: 6, fortune: 2 },
      },
    ],
  },

  // === ACT 2 ENCOUNTERS (9–17) ===
  {
    id: 'enc_09_krl_rush',
    act: 2,
    minTurn: 5,
    maxTurn: 16,
    atmosphere: 'crimson',
    location: { id: 'Stasiun Manggarai · 08.05', en: 'Manggarai Station · 08:05' },
    title: { id: 'Tali Sepatu di Tangga Transit', en: 'Untied Lace on the Transit Stairs' },
    prompt: {
      id: 'Peron penuh lautan manusia menuju Sudirman. Di depanmu, map dokumen seorang pekerja terjatuh dan isinya berhamburan di anak tangga.',
      en: 'Rush-hour crowds surge toward Sudirman. Ahead, a commuter’s folder bursts open across the stairwell.',
    },
    choices: [
      {
        id: 'stop_help_gather',
        label: { id: 'Berhenti membantu mengumpulkan kertasnya meski kereta pertamamu lewat', en: 'Stop to gather every sheet even if your first train pulls away' },
        impactHints: ['bond', 'vitality'],
        outcomeText: {
          id: 'Kereta berikutnya ternyata jauh lebih lengang—dan kamu dapat ucapan terima kasih yang tulus.',
          en: 'The next train turns out half-empty—and you start the morning with real grace.',
        },
        statDeltas: { bond: 5, vitality: 3 },
      },
      {
        id: 'grab_nearest_pages',
        label: { id: 'Sambar tiga lembar terdekat yang hampir terinjak lalu serahkan sambil melangkah', en: 'Snatch the three nearest sheets before shoes hit them and hand them over in stride' },
        impactHints: ['clarity', 'fortune'],
        outcomeText: {
          id: 'Cepat, cekatan, dan kamu masih sempat masuk sebelum pintu kereta menutup.',
          en: 'Swift, helpful, and you still slip through before the chime closes the doors.',
        },
        statDeltas: { clarity: 3, fortune: 2, bond: 2 },
      },
    ],
  },
  {
    id: 'enc_10_raka_midnight_noodle',
    act: 2,
    minTurn: 6,
    maxTurn: 16,
    atmosphere: 'amber',
    location: { id: 'Balkon Kos · 23.15', en: 'Boarding Balcony · 23:15' },
    title: { id: 'Ketukan Pintu Membawa Martabak', en: 'Late Knock With Sweet Martabak' },
    speaker: { npcId: 'raka', expression: 'happy' },
    prompt: {
      id: 'Raka muncul mendadak di depan pintu kamarmu membawa sekotak martabak cokelat kacang. "Klien barusan bayar! Ayo makan sebelum dingin."',
      en: 'Raka appears at your door holding a warm box of chocolate-peanut martabak. "Client paid! Eat before it cools."',
    },
    choices: [
      {
        id: 'brew_tea_and_talk',
        label: { id: 'Seduh dua gelas teh tawar dan mengobrol di balkon sampai tengah malam', en: 'Brew plain tea and catch up on the balcony past midnight' },
        impactHints: ['bond', 'vitality'],
        outcomeText: {
          id: 'Tawa ringan di bawah lampu jalan meruntuhkan penat seluruh minggu.',
          en: 'Easy laughter under streetlamps dissolves an entire week’s fatigue.',
        },
        statDeltas: { bond: 6, vitality: 4 },
        npcAffinityDeltas: { raka: 6 },
        reaction: { npcId: 'raka', expression: 'happy' },
      },
      {
        id: 'sketch_next_pitch',
        label: { id: 'Makan sambil mencoret-coret ide proyek sampingan bulan depan di kertas bungkus', en: 'Eat while sketching next month’s side-project idea right on the paper wrap' },
        impactHints: ['fortune', 'clarity'],
        outcomeText: {
          id: 'Dari noda mentega lahir satu konsep layanan kecil yang langsung bikin Raka semangat.',
          en: 'Through butter stains emerges a crisp mini-offer that lights up Raka’s eyes.',
        },
        statDeltas: { fortune: 4, clarity: 4, bond: 3 },
        npcAffinityDeltas: { raka: 5 },
        reaction: { npcId: 'raka', expression: 'smirk' },
      },
    ],
  },
  {
    id: 'enc_11_ac_drip',
    act: 2,
    minTurn: 6,
    maxTurn: 17,
    atmosphere: 'obsidian',
    location: { id: 'Kamar Kos #4 · 02.00', en: 'Room #4 · 02:00' },
    title: { id: 'Tetesan AC Tengah Malam', en: 'Midnight AC Drip' },
    prompt: {
      id: 'Pukul dua pagi, saluran AC kamar mulai menetes pelan tepat ke atas meja kerja—hanya lima sentimeter dari colokan laptop.',
      en: 'At 2 AM, the wall AC begins dripping steadily onto your desk—five centimeters from the power strip.',
    },
    choices: [
      {
        id: 'fix_drain_pipe',
        label: { id: 'Matikan sakelar, bersihkan selang pembuangan sendiri pakai sikat kecil', en: 'Flip the breaker and clear the clogged drain hose yourself' },
        impactHints: ['clarity', 'fortune'],
        outcomeText: {
          id: 'Tanganmu basah, tapi tetesan berhenti total dan kamu hemat ongkos tukang servis.',
          en: 'Wet sleeves, zero drips, and you save a technician call-out fee.',
        },
        statDeltas: { clarity: 4, fortune: 3, vitality: -1 },
      },
      {
        id: 'bucket_and_sleep',
        label: { id: 'Pindahkan laptop, taruh ember beralas handuk agar tidak berisik, tidur lagi', en: 'Move the laptop, line a bucket with a towel to mute drips, and go back to sleep' },
        impactHints: ['vitality'],
        outcomeText: {
          id: 'Kadang kebijaksanaan terbaik jam dua pagi adalah melindungi jam tidurmu sendiri.',
          en: 'Sometimes the wisest 2 AM engineering is protecting your sleep.',
        },
        statDeltas: { vitality: 5, fortune: -2 },
      },
    ],
  },
  {
    id: 'enc_12_office_pantry_gossip',
    act: 2,
    minTurn: 7,
    maxTurn: 18,
    atmosphere: 'indigo',
    location: { id: 'Pantry Lantai 14', en: 'Floor 14 Pantry' },
    title: { id: 'Bisik-Bisik Dekat Mesin Kopi', en: 'Whispers by the Espresso Machine' },
    prompt: {
      id: 'Dua rekan dari divisi lain sedang membicarakan rumor perampingan tim kuartal depan tepat saat kamu mengambil air hangat.',
      en: 'Two colleagues from another wing trade rumors about next quarter’s team restructuring while you fill your mug.',
    },
    choices: [
      {
        id: 'stay_neutral_listen',
        label: { id: 'Tersenyum sopan tanpa ikut menyebarkan spekulasi — catat saja hal yang relevan', en: 'Smile politely without feeding rumors — file away only concrete signals' },
        impactHints: ['clarity'],
        outcomeText: {
          id: 'Kamu menjaga nama baik sekaligus menyiapkan dana cadangan lebih awal.',
          en: 'You keep your name clean while quietly padding your emergency savings.',
        },
        statDeltas: { clarity: 5, fortune: 2 },
      },
      {
        id: 'check_with_tari',
        label: { id: 'Ajak Tari minum kopi sebentar untuk memverifikasi fakta tanpa drama', en: 'Grab a quiet coffee with Tari to separate facts from pantry panic' },
        impactHints: ['clarity', 'bond'],
        outcomeText: {
          id: 'Tari menjelaskan proyek mana yang benar-benar aman. Kepanikan kosong sirna dalam lima menit.',
          en: 'Tari clarifies which teams are solid. Empty rumor evaporates in five minutes.',
        },
        statDeltas: { clarity: 4, bond: 3 },
        npcAffinityDeltas: { tari: 4 },
      },
    ],
  },
  {
    id: 'enc_13_free_concert_park',
    act: 2,
    minTurn: 6,
    maxTurn: 17,
    atmosphere: 'sage',
    location: { id: 'Taman Suropati · Minggu Sore', en: 'Suropati Park · Sunday Dusk' },
    title: { id: 'Kuarter Biola di Bawah Pohon', en: 'String Quartet Under the Trees' },
    prompt: {
      id: 'Di sudut taman, sekelompok mahasiswa musik memainkan karya gesek hangat gratis di atas tikar rumput.',
      en: 'Under spreading banyan branches, music students play a warm string quartet on woven mats.',
    },
    choices: [
      {
        id: 'stay_full_set',
        label: { id: 'Duduk bersila sampai lagu penutup dan masukkan apresiasi ke kotak biola', en: 'Sit cross-legged until the final bow and drop a tip in the violin case' },
        impactHints: ['vitality', 'bond'],
        outcomeText: {
          id: 'Angin sore dan gesekan cello mengingatkanmu bahwa kota tidak selalu berbunyi klakson.',
          en: 'Breeze and cello notes remind you the city isn’t only horns and sirens.',
        },
        statDeltas: { vitality: 6, bond: 2, fortune: -1 },
      },
      {
        id: 'send_clip_to_ibu',
        label: { id: 'Rekam 20 detik lagunya dan kirim ke Ibu di rumah', en: 'Send a 20-second clip to your mother back home' },
        impactHints: ['bond', 'vitality'],
        outcomeText: {
          id: 'Ibu langsung membalas dengan pesan suara ceria bercerita soal kebun melatinya.',
          en: 'Your mother replies immediately with a cheerful voice note from the front yard.',
        },
        statDeltas: { bond: 5, vitality: 3 },
        npcAffinityDeltas: { ibu: 5 },
      },
    ],
  },
  {
    id: 'enc_14_laundry_swap',
    act: 2,
    minTurn: 7,
    maxTurn: 18,
    atmosphere: 'amber',
    location: { id: 'Kios Laundry Gang', en: 'Alley Laundry Shop' },
    title: { id: 'Kemeja Putih Tertukar', en: 'The Swapped White Shirt' },
    prompt: {
      id: 'Satu jam sebelum wawancara internal, plastik laundry-mu ternyata berisi kemeja ukuran XL milik tetangga sebelah.',
      en: 'One hour before an internal panel, your laundry bag holds your neighbor’s XL shirt instead of yours.',
    },
    choices: [
      {
        id: 'knock_neighbor_door',
        label: { id: 'Ketuk kamar sebelah sambil tertawa — tukar balik sebelum sama-sama telat', en: 'Knock next door laughing — swap back before either of you runs late' },
        impactHints: ['bond', 'clarity'],
        outcomeText: {
          id: 'Ternyata tetanggamu juga sedang panik mencari kemejanya. Dari kejadian konyol itu kalian jadi saling kenal.',
          en: 'He was scrambling for his shirt too. A silly morning mishap turns into a friendly neighbor.',
        },
        statDeltas: { bond: 4, clarity: 3 },
      },
      {
        id: 'improvise_clean_jacket',
        label: { id: 'Pakai kaus polos rapi di balik jaket terbaikmu dan jalan dengan percaya diri', en: 'Layer a crisp tee under your cleanest jacket and own the room' },
        impactHints: ['vitality', 'clarity'],
        outcomeText: {
          id: 'Tidak ada satu pun yang menanyakan kerah kemeja—sikap tenangmu jauh lebih menonjol.',
          en: 'Nobody notices the collar—your calm poise fills the room.',
        },
        statDeltas: { clarity: 4, vitality: 2 },
      },
    ],
  },
  {
    id: 'enc_15_bima_elevator',
    act: 2,
    minTurn: 8,
    maxTurn: 19,
    atmosphere: 'indigo',
    location: { id: 'Lift Menara SCBD · 19.50', en: 'SCBD Tower Lift · 19:50' },
    title: { id: 'Tiga Puluh Detik Bersama Pak Bima', en: 'Thirty Seconds With Pak Bima' },
    speaker: { npcId: 'bima', expression: 'neutral' },
    prompt: {
      id: 'Hanya kamu dan Pak Bima di lift yang turun dari lantai 34. Ia menoleh santai: "Proyek minggu ini berjalan rapi—menurutmu bagian mana yang paling bikin lambat?"',
      en: 'Just you and Pak Bima riding down from Floor 34. He asks casually: "Clean sprint this week—what’s our biggest hidden bottleneck?"',
    },
    choices: [
      {
        id: 'give_crisp_fix',
        label: { id: 'Sebutkan satu hambatan konkret beserta usulan solusi singkat', en: 'Name one real bottleneck paired with a crisp fix' },
        impactHints: ['fortune', 'clarity'],
        outcomeText: {
          id: 'Pak Bima mengangguk sebelum pintu lobi terbuka. "Kirim ringkasannya dua paragraf besok pagi."',
          en: 'Pak Bima nods as the lobby chimes. "Send me two paragraphs tomorrow morning."',
        },
        statDeltas: { fortune: 5, clarity: 3 },
        npcAffinityDeltas: { bima: 5 },
        reaction: { npcId: 'bima', expression: 'smirk' },
      },
      {
        id: 'praise_ops_team',
        label: { id: 'Puji kerja tim operasional yang menambal celah jadwal di belakang layar', en: 'Credit the ops crew who quietly saved the schedule behind the scenes' },
        impactHints: ['bond', 'clarity'],
        outcomeText: {
          id: 'Ia melirikmu agak terkejut lalu tersenyum tipis. "Jarang yang di lift sini menyebut nama tim lain."',
          en: 'He glances over with faint surprise, then nods. "Rare to hear someone credit another wing in this lift."',
        },
        statDeltas: { bond: 5, clarity: 3 },
        npcAffinityDeltas: { bima: 4 },
        reaction: { npcId: 'bima', expression: 'happy' },
      },
    ],
  },
  {
    id: 'enc_16_book_flea_market',
    act: 2,
    minTurn: 7,
    maxTurn: 19,
    atmosphere: 'amber',
    location: { id: 'Pasar Buku Bekas Kwitang', en: 'Kwitang Secondhand Books' },
    title: { id: 'Rak Buku Rp 15.000', en: 'The Rp 15,000 Bin' },
    prompt: {
      id: 'Di tumpukan buku bekas pinggir jalan, kamu menemukan novel sastra yang sudah lama dicari Nadia dalam kondisi sampul utuh.',
      en: 'In a sidewalk bargain bin, you spot an out-of-print novel Nadia has hunted for months—cover intact.',
    },
    choices: [
      {
        id: 'gift_to_nadia',
        label: { id: 'Beli dan kirimkan ke Nadia dengan pita kertas cokelat sederhana', en: 'Buy it and wrap it for Nadia in brown kraft paper' },
        impactHints: ['bond', 'fortune'],
        outcomeText: {
          id: 'Besoknya Nadia menelepon penuh semangat hanya untuk membacakan paragraf pembukanya.',
          en: 'Next day Nadia calls just to read the opening paragraph aloud.',
        },
        statDeltas: { bond: 6, fortune: -1 },
        npcAffinityDeltas: { nadia: 6 },
      },
      {
        id: 'read_first_then_lend',
        label: { id: 'Baca dulu akhir pekan ini baru pinjamkan agar kalian punya bahan obrolan', en: 'Read it this weekend first, then pass it along so you can compare notes' },
        impactHints: ['clarity', 'bond'],
        outcomeText: {
          id: 'Halaman-halaman kuning itu memberimu sore tenang sekaligus janji kopi minggu depan.',
          en: 'Yellowed pages give you a calm weekend plus next week’s coffee conversation.',
        },
        statDeltas: { clarity: 4, bond: 4, fortune: -1 },
        npcAffinityDeltas: { nadia: 4 },
      },
    ],
  },
  {
    id: 'enc_17_dentist_check',
    act: 2,
    minTurn: 8,
    maxTurn: 19,
    atmosphere: 'sage',
    location: { id: 'Klinik Gigi · Sabtu Pagi', en: 'Dental Clinic · Saturday' },
    title: { id: 'Pengingat Kontrol Gigi', en: 'The Overdue Dental Check' },
    prompt: {
      id: 'Sudah dua tahun kamu menunda membersihkan karang gigi. Sabtu ini jadwal kosong, tapi saldo akhir bulan sedang tipis.',
      en: 'You’ve put off a dental checkup for two years. Saturday is open, though end-of-month cash is lean.',
    },
    choices: [
      {
        id: 'go_now_prevent',
        label: { id: 'Datang sekarang — mencegah selalu lebih murah daripada menambal parah', en: 'Go today — prevention is always cheaper than emergency work' },
        impactHints: ['vitality', 'fortune'],
        outcomeText: {
          id: 'Dokter menemukan satu lubang kecil yang langsung dibereskan sebelum sempat nyeri.',
          en: 'The dentist catches a tiny cavity early and seals it cleanly.',
        },
        statDeltas: { vitality: 6, clarity: 2, fortune: -3 },
      },
      {
        id: 'book_clinic_bpjs',
        label: { id: 'Daftar lewat fasilitas kesehatan terdaftar biar hemat dan tetap terawat', en: 'Book through your public health clinic so both your teeth and wallet stay safe' },
        requiredTrait: 'pragmatic',
        badgeTone: 'mint',
        outcomeText: {
          id: 'Antre sedikit lebih pagi, tapi pulang bersih tanpa menggerus tabungan.',
          en: 'Earlier queue, spotless teeth, untouched savings.',
        },
        statDeltas: { vitality: 6, fortune: 2, clarity: 2 },
      },
    ],
  },

  // === ACT 3 ENCOUNTERS (18–26) ===
  {
    id: 'enc_18_wedding_invite_wave',
    act: 3,
    minTurn: 11,
    maxTurn: 23,
    atmosphere: 'amber',
    location: { id: 'Meja Kerja · Akhir Pekan', en: 'Desk · Weekend' },
    title: { id: 'Tiga Undangan dalam Satu Bulan', en: 'Three Weddings in One Month' },
    prompt: {
      id: 'Tiga undangan pernikahan teman kuliah masuk dalam minggu yang sama—masing-masing datang bersama pertanyaan klasik di meja prasmanan: "Kapan nyusul?"',
      en: 'Three college wedding invites land in the same week—each bundled with the inevitable buffet question: "When’s your turn?"',
    },
    choices: [
      {
        id: 'attend_with_warmth',
        label: { id: 'Hadiri yang paling dekat dengan tulus, kirim doa dan bingkisan hangat untuk sisanya', en: 'Attend your closest friend’s warmly; send genuine gifts and notes to the others' },
        impactHints: ['bond', 'vitality'],
        outcomeText: {
          id: 'Kamu merayakan kebahagiaan teman tanpa membandingkan garis waktumu dengan siapa pun.',
          en: 'You celebrate friends cleanly without measuring your own timeline against theirs.',
        },
        statDeltas: { bond: 5, clarity: 4, fortune: -3 },
      },
      {
        id: 'laugh_off_pressure',
        label: { id: 'Jawab pertanyaan meja prasmanan dengan canda santai lalu nikmati kambing guling', en: 'Deflect the buffet interrogation with an easy grin and enjoy dinner' },
        impactHints: ['vitality', 'clarity'],
        outcomeText: {
          id: 'Rasa canggung langsung cair saat kamu tidak ikut panik dengan standar orang lain.',
          en: 'Awkwardness melts the moment you refuse to borrow other people’s deadlines.',
        },
        statDeltas: { vitality: 4, clarity: 4, bond: 2 },
      },
    ],
  },
  {
    id: 'enc_19_sinta_rain_coffee',
    act: 3,
    minTurn: 12,
    maxTurn: 24,
    atmosphere: 'indigo',
    location: { id: 'Kedai Kopi Cikini · 20.30', en: 'Cikini Coffee Bar · 20:30' },
    title: { id: 'Tukar Cerita dengan Sinta', en: 'Late Coffee With Sinta' },
    speaker: { npcId: 'sinta', expression: 'neutral' },
    prompt: {
      id: 'Kamu berpapasan dengan Sinta Dewi yang sedang mengetik tenggat artikel. Ia mendongak: "Menurutmu generasi kita lebih takut gagal, atau lebih takut terlihat biasa saja?"',
      en: 'You run into Sinta Dewi typing against deadline. She looks up: "Is our generation more afraid of failing, or of looking ordinary?"',
    },
    choices: [
      {
        id: 'answer_ordinary_honest',
        label: { id: '"Lebih takut biasa saja—padahal hidup tenang yang utuh itu jarang."', en: '"Looking ordinary—even though a whole, calm life is the rarest thing."' },
        impactHints: ['clarity', 'bond'],
        outcomeText: {
          id: 'Sinta langsung mencatat kalimatmu di pinggir buku hitamnya sambil tersenyum.',
          en: 'Sinta jots your line into her black margin with an appreciative nod.',
        },
        statDeltas: { clarity: 5, bond: 4 },
        npcAffinityDeltas: { sinta: 6 },
        reaction: { npcId: 'sinta', expression: 'happy' },
      },
      {
        id: 'ask_her_angle',
        label: { id: 'Balik bertanya apa cerita paling berharap yang pernah ia liput tahun ini', en: 'Ask her what the most hopeful story she reported all year was' },
        impactHints: ['vitality', 'bond'],
        outcomeText: {
          id: 'Ia bercerita tentang guru perpustakaan keliling di pesisir. Kamu pulang dengan kepala terang.',
          en: 'She tells you about a coastal mobile-library teacher. You walk home brighter.',
        },
        statDeltas: { vitality: 4, bond: 5 },
        npcAffinityDeltas: { sinta: 5 },
        reaction: { npcId: 'sinta', expression: 'happy' },
      },
    ],
  },
  {
    id: 'enc_20_broken_umbrella',
    act: 3,
    minTurn: 11,
    maxTurn: 23,
    atmosphere: 'sage',
    location: { id: 'Halte Sudirman · Hujan', en: 'Sudirman Stop · Rain' },
    title: { id: 'Payung Terbalik Angin', en: 'Inside-Out Umbrella' },
    prompt: {
      id: 'Angin sore membalikkan payung lipatmu tepat di penyeberangan. Seorang ibu penjual kue menawari koran bekas dan tawa hangat dari bawah tenda.',
      en: 'A crosswind flips your umbrella inside out mid-crosswalk. A pastry seller laughs kindly and waves you under her tarp.',
    },
    choices: [
      {
        id: 'buy_pastry_box',
        label: { id: 'Beli sekotak kue pancong hangat dan tunggu angin reda sepuluh menit', en: 'Buy a warm box of coconut cakes and wait ten minutes under the tarp' },
        impactHints: ['vitality', 'bond'],
        outcomeText: {
          id: 'Kue hangat di tengah gerimis terasa seperti hadiah kecil yang tidak masuk kalender.',
          en: 'Warm cakes in a downpour feel like an unscheduled holiday.',
        },
        statDeltas: { vitality: 5, bond: 3, fortune: -1 },
      },
      {
        id: 'fix_rib_patiently',
        label: { id: 'Tekuk balik rangka besinya pelan sampai mengunci lagi lalu lanjut jalan', en: 'Bend the ribs back patiently until they click and keep walking' },
        impactHints: ['clarity', 'vitality'],
        outcomeText: {
          id: 'Sedikit miring, tapi tetap melindungimu sampai stasiun.',
          en: 'Slightly crooked, still keeps the rain off all the way to the gate.',
        },
        statDeltas: { clarity: 4, vitality: 2 },
      },
    ],
  },
  {
    id: 'enc_21_old_friend_loan',
    act: 3,
    minTurn: 12,
    maxTurn: 24,
    atmosphere: 'crimson',
    location: { id: 'Chat Masuk · 22.40', en: 'Incoming Chat · 22:40' },
    title: { id: 'Pesan Tengah Malam dari Teman Lama', en: 'Late Text From an Old Acquaintance' },
    prompt: {
      id: 'Seorang kenalan SMA yang lima tahun tak pernah menyapa mendadak mengirim pesan meminta pinjaman Rp 3 juta untuk "modal mendesak hari ini."',
      en: 'A high-school acquaintance silent for five years texts out of the blue asking to borrow Rp 3 million for an "urgent opportunity tonight."',
    },
    choices: [
      {
        id: 'decline_cleanly',
        label: { id: 'Tolak sopan namun tegas — tidak meminjamkan uang yang tak siap diikhlaskan', en: 'Decline politely and firmly — never lend money you cannot afford to lose' },
        impactHints: ['fortune', 'clarity'],
        outcomeText: {
          id: 'Pesanmu hanya dibaca tanpa balasan. Seminggu kemudian grup alumni mengabarkan akunnya sempat dipakai skema utang.',
          en: 'Left on read. A week later the alumni chat warns he’d been cycling loans everywhere.',
        },
        statDeltas: { fortune: 4, clarity: 5 },
      },
      {
        id: 'offer_small_gift_cap',
        label: { id: 'Katakan tidak bisa meminjami sebesar itu, tapi tawarkan bantuan kecil jika benar untuk makan', en: 'Say no to the big sum, offering a modest meal-sized gift only if it’s an emergency' },
        impactHints: ['bond', 'clarity'],
        outcomeText: {
          id: 'Batas yang jujur menyaring mana kebutuhan sungguhan dan mana yang sekadar memanfaatkan.',
          en: 'An honest cap separates genuine distress from opportunism.',
        },
        statDeltas: { clarity: 4, bond: 2, fortune: -1 },
      },
    ],
  },
  {
    id: 'enc_22_tari_run_club',
    act: 3,
    minTurn: 12,
    maxTurn: 25,
    atmosphere: 'sage',
    location: { id: 'Gelora Bung Karno · 06.00', en: 'GBK Track · 06:00' },
    title: { id: 'Putaran Pagi Tanpa Obrolan Kantor', en: 'Morning Laps With Zero Shop Talk' },
    speaker: { npcId: 'tari', expression: 'happy' },
    prompt: {
      id: 'Kamu berpapasan dengan Tari sedang pemanasan di lintasan lari pagi. Ia menyengir: "Aturan main: siapa yang sebut kata KPI duluan, bayar bubur."',
      en: 'You bump into Tari stretching on the stadium ring road. She grins: "First person to say KPI buys breakfast."',
    },
    choices: [
      {
        id: 'accept_challenge_5k',
        label: { id: 'Terima tantangannya — lari lima kilometer penuh dengan tempo santai', en: 'Take the bet — run an easy 5K loop together' },
        impactHints: ['vitality', 'bond'],
        outcomeText: {
          id: 'Lima kilometer tuntas tanpa satu pun kalimat soal kantor. Tari yang membayar bubur karena keceplosan di akhir.',
          en: 'Five kilometers cleared without a word of work. Tari slips up at the finish and buys porridge.',
        },
        statDeltas: { vitality: 7, bond: 4 },
        npcAffinityDeltas: { tari: 6 },
        reaction: { npcId: 'tari', expression: 'smirk' },
      },
      {
        id: 'walk_and_stretch',
        label: { id: 'Jalan cepat dua putaran sambil mendengarkan keluh kesah jujurnya soal Jakarta', en: 'Brisk-walk two laps trading honest stories about surviving Jakarta' },
        impactHints: ['vitality', 'clarity'],
        outcomeText: {
          id: 'Keringat pagi dan matahari rendah meluruskan punggung yang kaku seminggu.',
          en: 'Morning sweat and low sunlight unknot a full week of desk tension.',
        },
        statDeltas: { vitality: 6, clarity: 3, bond: 3 },
        npcAffinityDeltas: { tari: 5 },
        reaction: { npcId: 'tari', expression: 'happy' },
      },
    ],
  },
  {
    id: 'enc_23_blackout_balcony',
    act: 3,
    minTurn: 13,
    maxTurn: 25,
    atmosphere: 'obsidian',
    location: { id: 'Koridor Apartemen/Kos · 21.00', en: 'Hallway Balcony · 21:00' },
    title: { id: 'Satu Jam Tanpa Listrik', en: 'One Hour Without Power' },
    prompt: {
      id: 'Trafo ujung jalan meletup halus dan seluruh blok gelap. Tanpa Wi-Fi dan pendingin ruangan, penghuni satu per satu keluar membawa kursi lipat ke teras.',
      en: 'A street transformer pops and the block goes dark. Without Wi-Fi or AC, neighbors drift onto the landing with folding stools.',
    },
    choices: [
      {
        id: 'share_powerbank_tea',
        label: { id: 'Bawa keluar lentera isi ulang dan termos air panas untuk tetangga sebelah', en: 'Bring out your rechargeable lantern and hot-water flask for the hall' },
        impactHints: ['bond', 'vitality'],
        outcomeText: {
          id: 'Untuk pertama kalinya dalam setahun, kamu tahu nama empat orang yang tinggal di balik tembok kamarmu.',
          en: 'For the first time in a year, you learn the names behind four doors on your floor.',
        },
        statDeltas: { bond: 6, vitality: 3 },
      },
      {
        id: 'stargaze_roof',
        label: { id: 'Naik ke jemuran atap menatap langit yang mendadak lebih gelap dari biasa', en: 'Step up to the drying roof to watch a rarer, darker night sky' },
        impactHints: ['clarity', 'vitality'],
        outcomeText: {
          id: 'Di kota seterang ini, satu jam sunyi terasa seperti pintu rahasia.',
          en: 'In a city this bright, one unplugged hour feels like a hidden doorway.',
        },
        statDeltas: { clarity: 5, vitality: 4 },
      },
    ],
  },
  {
    id: 'enc_24_ayah_voice_note',
    act: 3,
    minTurn: 13,
    maxTurn: 25,
    atmosphere: 'amber',
    location: { id: 'Ponsel · Sore Hari', en: 'Phone · Late Afternoon' },
    title: { id: 'Pesan Suara 40 Detik dari Ayah', en: '40-Second Voice Note From Dad' },
    speaker: { npcId: 'ayah', expression: 'happy' },
    prompt: {
      id: 'Ayah jarang mengirim pesan suara—tapi sore ini ia merekam suara hujan di atap bengkel sambil berkata pendek: "Jangan lupa makan sebelum pulang, Nak."',
      en: 'Your father almost never sends voice notes—yet today he records workshop rain drumming the tin roof: "Don’t skip dinner before heading home, kid."',
    },
    choices: [
      {
        id: 'call_back_five_mins',
        label: { id: 'Langsung telepon balik lima menit sambil berjalan ke stasiun', en: 'Call him right back for five unhurried minutes walking to the station' },
        impactHints: ['bond', 'vitality'],
        outcomeText: {
          id: 'Lima menit obrolan soal cuaca dan rem sepeda tua membuat dadamu terasa penuh.',
          en: 'Five minutes about weather and old bicycle brakes fills your chest.',
        },
        statDeltas: { bond: 6, vitality: 4 },
        npcAffinityDeltas: { ayah: 6 },
        reaction: { npcId: 'ayah', expression: 'happy' },
      },
      {
        id: 'save_and_reply_photo',
        label: { id: 'Simpan pesannya di favorit dan kirim foto piring makan malammu yang hangat', en: 'Star the recording and text back a photo of your hot dinner plate' },
        impactHints: ['bond', 'vitality'],
        outcomeText: {
          id: 'Ayah cuma membalas dengan satu jempol—tanda ia benar-benar lega.',
          en: 'He sends back a single thumbs-up—his universal stamp of relief.',
        },
        statDeltas: { vitality: 4, bond: 5 },
        npcAffinityDeltas: { ayah: 5, ibu: 3 },
        reaction: { npcId: 'ayah', expression: 'happy' },
      },
    ],
  },
  {
    id: 'enc_25_freelance_shortcut',
    act: 3,
    minTurn: 14,
    maxTurn: 26,
    atmosphere: 'crimson',
    location: { id: 'Kotak Masuk Email', en: 'Email Inbox' },
    title: { id: 'Tawaran Proyek Kilat Berbayar Besar', en: 'Lucrative Grey-Area Rush Gig' },
    prompt: {
      id: 'Sebuah agensi menawarkan bayaran setara dua bulan sewa untuk membuat kampanye promo produk pinjaman cepat dengan syarat kecil yang sangat kabur.',
      en: 'An agency offers two months’ rent for a rush campaign promoting a predatory payday app with buried fine print.',
    },
    choices: [
      {
        id: 'refuse_cleanly',
        label: { id: 'Tolak tanpa menawar — tidur nyenyak lebih mahal dari bonus akhir pekan', en: 'Decline outright — clean sleep is worth more than a rush check' },
        impactHints: ['clarity', 'vitality'],
        outcomeText: {
          id: 'Kamu menutup tab email dengan bahu tegak. Tidak semua amplop tebal pantas dibuka.',
          en: 'You close the tab with an easy chest. Not every thick envelope deserves opening.',
        },
        statDeltas: { clarity: 6, vitality: 3 },
      },
      {
        id: 'counter_transparent_terms',
        label: { id: 'Ajukan syarat keras: mau kerjakan hanya jika simulasi bunga ditulis terang di halaman depan', en: 'Counter: accept only if full interest rates appear clearly on screen one' },
        impactHints: ['clarity', 'fortune'],
        outcomeText: {
          id: 'Mereka tidak membalas—tapi kamu jadi semakin tajam membedakan klien jujur dan bukan.',
          en: 'They ghost instantly—confirming every instinct you had.',
        },
        statDeltas: { clarity: 5, bond: 2 },
      },
    ],
  },
  {
    id: 'enc_26_street_musician_song',
    act: 3,
    minTurn: 13,
    maxTurn: 25,
    atmosphere: 'amber',
    location: { id: 'Terowongan Kendal · Malam', en: 'Kendal Underpass · Night' },
    title: { id: 'Melodi Akordeon di Terowongan', en: 'Accordion Echo in the Underpass' },
    prompt: {
      id: 'Sepulang kerja larut, seorang musisi jalanan memainkan melodi lembut yang memantul hangat di dinding terowongan pejalan kaki.',
      en: 'Heading home late, a busker’s warm accordion echoes softly down the pedestrian tunnel.',
    },
    choices: [
      {
        id: 'pause_listen_tip',
        label: { id: 'Berhenti dua menit mendengarkan sampai selesai lalu beri apresiasi layak', en: 'Pause two full minutes until the melody finishes and leave a generous note' },
        impactHints: ['vitality', 'bond'],
        outcomeText: {
          id: 'Ia mengangguk hormat—jarang ada orang di jam sibuk yang benar-benar berhenti mendengarkan.',
          en: 'He nods warmly—few rush-hour commuters ever truly stop to listen.',
        },
        statDeltas: { vitality: 5, bond: 3, fortune: -1 },
      },
      {
        id: 'hum_all_way_home',
        label: { id: 'Bawa melodi itu pelan di kepala sepanjang perjalanan pulang', en: 'Carry the quiet cadence home in your head' },
        impactHints: ['clarity', 'vitality'],
        outcomeText: {
          id: 'Langkahmu terasa lebih teratur dan rileks hingga pintu kamar.',
          en: 'Your stride loosens all the way to your front door.',
        },
        statDeltas: { vitality: 4, clarity: 3 },
      },
    ],
  },

  // === ACT 4 ENCOUNTERS (27–34) ===
  {
    id: 'enc_27_junior_asks_advice',
    act: 4,
    minTurn: 16,
    maxTurn: 28,
    atmosphere: 'sage',
    location: { id: 'Kedai Kopi Dekat Kantor', en: 'Office Corner Café' },
    title: { id: 'Wajah yang Mirip Dirimu 10 Tahun Lalu', en: 'A Face Like Yours Ten Years Ago' },
    prompt: {
      id: 'Seorang anak baru berusia 21 tahun duduk canggung di depanmu: "Kak, jujur aja... apakah semua orang di usia 30 akhirnya paham mau ke mana?"',
      en: 'A 21-year-old newcomer sits across from you: "Honestly… does anyone actually figure everything out by thirty?"',
    },
    choices: [
      {
        id: 'tell_gentle_truth',
        label: { id: '"Belum semua terjawab—tapi kamu jadi jauh lebih tahu mana yang tidak perlu kamu kejar."', en: '"Not all of it—but you get much clearer about what isn’t worth chasing."' },
        impactHints: ['clarity', 'bond'],
        outcomeText: {
          id: 'Ia mengembuskan napas lega dan tersenyum tulus. Kamu sadar betapa jauh dirimu sudah berjalan.',
          en: 'Visible relief crosses his face. Saying it aloud shows you how far you’ve come.',
        },
        statDeltas: { clarity: 6, bond: 4 },
      },
      {
        id: 'buy_coffee_listen',
        label: { id: 'Traktir kopinya dan dengarkan rencananya selama dua puluh menit tanpa menyela', en: 'Buy his coffee and listen to his plans for twenty unhurried minutes' },
        impactHints: ['bond', 'vitality'],
        outcomeText: {
          id: 'Ternyata menjadi telinga yang tenang adalah hadiah paling langka di kota besar.',
          en: 'Being an unhurried listener turns out to be the rarest gift in a loud city.',
        },
        statDeltas: { bond: 6, vitality: 3, fortune: -1 },
      },
    ],
  },
  {
    id: 'enc_28_knee_pain_stairs',
    act: 4,
    minTurn: 16,
    maxTurn: 28,
    atmosphere: 'obsidian',
    location: { id: 'Tangga Stasiun · Pagi', en: 'Station Stairs · Morning' },
    title: { id: 'Tanda Usia Tiga Puluh', en: 'Thirty’s Quiet Reminder' },
    prompt: {
      id: 'Saat berlari menaiki tangga stasiun seperti dulu di usia dua puluh, lutut kananmu memberi sinyal protes tajam. Tubuhmu akhirnya menagih perhatian.',
      en: 'Taking the station stairs two at a time like you did at twenty, your right knee protests sharply. Your body finally sends a memo.',
    },
    choices: [
      {
        id: 'start_stretch_routine',
        label: { id: 'Mulai rutin peregangan 15 menit setiap pagi dan ganti sepatu yang lebih ramah', en: 'Commit to 15-minute morning mobility work and supportive shoes' },
        impactHints: ['vitality', 'fortune'],
        outcomeText: {
          id: 'Dua minggu kemudian, punggung dan lututmu terasa jauh lebih ringan.',
          en: 'Two weeks later, both your knees and lower back feel ten years lighter.',
        },
        statDeltas: { vitality: 7, clarity: 2, fortune: -2 },
      },
      {
        id: 'slow_down_commute',
        label: { id: 'Berangkat sepuluh menit lebih awal agar tak pernah lagi berlari mengejar pintu', en: 'Leave ten minutes earlier so you never sprint for closing doors again' },
        impactHints: ['vitality', 'clarity'],
        outcomeText: {
          id: 'Sepuluh menit tambahan di pagi hari mengubah ritme seluruh harimu.',
          en: 'Ten extra minutes every morning transforms the pace of your entire day.',
        },
        statDeltas: { vitality: 6, clarity: 4 },
      },
    ],
  },
  {
    id: 'enc_29_nadia_old_playlist',
    act: 4,
    minTurn: 17,
    maxTurn: 29,
    atmosphere: 'amber',
    location: { id: 'Kereta Sore · Hujan', en: 'Evening Train · Rain' },
    title: { id: 'Daftar Putar Tahun 2018', en: 'The 2018 Playlist' },
    speaker: { npcId: 'nadia', expression: 'happy' },
    prompt: {
      id: 'Nadia mengirim tautan daftar putar kolaborasi lama kalian yang sempat terlupakan enam tahun. Lagu pembukanya masih sama persis.',
      en: 'Nadia sends a link to the shared playlist you two abandoned six years ago. Track one hasn’t moved.',
    },
    choices: [
      {
        id: 'add_three_new_tracks',
        label: { id: 'Tambahkan tiga lagu baru yang menggambarkan hidupmu hari ini', en: 'Add three fresh tracks that capture who you are today' },
        impactHints: ['bond', 'vitality'],
        outcomeText: {
          id: 'Lima menit kemudian ikon mendengar milik Nadia menyala di lagu barumu.',
          en: 'Five minutes later Nadia’s listening indicator lights up on your new track.',
        },
        statDeltas: { bond: 6, vitality: 3 },
        npcAffinityDeltas: { nadia: 6 },
        reaction: { npcId: 'nadia', expression: 'happy' },
      },
      {
        id: 'listen_full_nostalgia',
        label: { id: 'Dengarkan urutan lamanya sampai stasiun tujuan tanpa melompati satu lagu', en: 'Play the original sequence straight through to your stop without skipping' },
        impactHints: ['clarity', 'bond'],
        outcomeText: {
          id: 'Kamu tersenyum melihat betapa banyak rasa sakit masa lalu yang kini berubah jadi kenangan hangat.',
          en: 'You realize how many sharp old moments have softened into warm memory.',
        },
        statDeltas: { clarity: 5, bond: 4 },
        npcAffinityDeltas: { nadia: 4 },
        reaction: { npcId: 'nadia', expression: 'happy' },
      },
    ],
  },
  {
    id: 'enc_30_tax_season_calm',
    act: 4,
    minTurn: 17,
    maxTurn: 29,
    atmosphere: 'indigo',
    location: { id: 'Meja Kerja · Maret', en: 'Desk · March' },
    title: { id: 'Malam Pelaporan Tahunan', en: 'Annual Tax & Ledger Night' },
    prompt: {
      id: 'Tumpukan bukti potong, catatan investasi kecil, dan laporan keuangan setahun tergelar di meja. Melihat seluruh angka hidupmu setahun terakhir terasa menenangkan sekaligus jujur.',
      en: 'Receipts, small savings ledgers, and tax slips cover your desk. Facing a full year of real numbers feels stark yet grounding.',
    },
    choices: [
      {
        id: 'trim_unused_subs',
        label: { id: 'Pangkas langganan tak terpakai dan otomatisasi tabungan jangka panjang', en: 'Cut silent subscriptions and automate a clean long-term savings transfer' },
        impactHints: ['fortune', 'clarity'],
        outcomeText: {
          id: 'Penghematan kecil yang terkumpul tiap bulan langsung terasa memberi ruang napas.',
          en: 'Quiet monthly leaks plugged—instant breathing room.',
        },
        statDeltas: { fortune: 6, clarity: 4 },
      },
      {
        id: 'allocate_joy_budget',
        label: { id: 'Sisihkan pos khusus untuk buku, perjalanan pulang, dan makan enak tanpa rasa bersalah', en: 'Carve out a guilt-free line for books, train rides home, and shared meals' },
        impactHints: ['vitality', 'bond'],
        outcomeText: {
          id: 'Uang kembali berfungsi sebagai alat hidup, bukan sekadar angka yang bikin tegang.',
          en: 'Money turns back into a living tool instead of a quiet source of dread.',
        },
        statDeltas: { vitality: 5, bond: 3, fortune: 2 },
      },
    ],
  },
  {
    id: 'enc_31_ibu_parcel_sambal',
    act: 4,
    minTurn: 17,
    maxTurn: 29,
    atmosphere: 'amber',
    location: { id: 'Lobi Kos/Apartemen · Siang', en: 'Lobby Desk · Midday' },
    title: { id: 'Kardus Lakban Cokelat dari Rumah', en: 'Brown-Taped Box From Home' },
    speaker: { npcId: 'ibu', expression: 'happy' },
    prompt: {
      id: 'Kurir mengantar kardus dibungkus rapi berlapis plastik bubble: dua toples kering tempe buatan Ibu, sambal roa, dan secarik kertas kecil: "Biar nggak makan mi terus."',
      en: 'A courier drops off a meticulously bubble-wrapped box: two jars of your mother’s crisp tempe, homemade chili paste, and a note: "So you eat real food."',
    },
    choices: [
      {
        id: 'cook_rice_share_friends',
        label: { id: 'Masak nasi hangat dan ajak Raka serta Nadia makan malam bersama dari kiriman Ibu', en: 'Steam fresh rice and invite Raka and Nadia over for dinner from home' },
        impactHints: ['bond', 'vitality'],
        outcomeText: {
          id: 'Satu toples ludes dalam semalam disertai foto meja makan yang langsung membuat Ibu tertawa bangga.',
          en: 'One jar vanishes in an hour, and the table photo delights your mother.',
        },
        statDeltas: { bond: 7, vitality: 5 },
        npcAffinityDeltas: { ibu: 6, raka: 4, nadia: 4 },
        reaction: { npcId: 'ibu', expression: 'happy' },
      },
      {
        id: 'send_fruit_basket_back',
        label: { id: 'Nikmati sepiring besar lalu pesan buah segar untuk diantar balik ke rumah orang tua', en: 'Enjoy a huge plate and order fresh orchard fruit delivered back home' },
        impactHints: ['bond', 'vitality'],
        outcomeText: {
          id: 'Dua kota yang jauh terasa sedekat seberang jalan.',
          en: 'Two distant cities feel as close as across the street.',
        },
        statDeltas: { vitality: 5, bond: 6, fortune: -2 },
        npcAffinityDeltas: { ibu: 6, ayah: 4 },
        reaction: { npcId: 'ibu', expression: 'happy' },
      },
    ],
  },
  {
    id: 'enc_32_bima_book_rec',
    act: 4,
    minTurn: 18,
    maxTurn: 29,
    atmosphere: 'indigo',
    location: { id: 'Lobi Gedung · Sore', en: 'Tower Lobby · Late Afternoon' },
    title: { id: 'Buku Bersampul Kertas dari Pak Bima', en: 'A Paperback From Pak Bima' },
    speaker: { npcId: 'bima', expression: 'neutral' },
    prompt: {
      id: 'Pak Bima menyerahkan buku biografi arsitek kota yang sudah banyak lipatan sudut: "Baca bab empat kalau kamu lagi capek melihat angka saja."',
      en: 'Pak Bima hands you a dog-eared urban architect’s memoir: "Read chapter four when spreadsheets get loud."',
    },
    choices: [
      {
        id: 'read_and_discuss',
        label: { id: 'Baca akhir pekan ini lalu kembalikan disertai dua catatan pemikiranmu', en: 'Read it this weekend and return it with two thoughtful margin notes' },
        impactHints: ['clarity', 'fortune'],
        outcomeText: {
          id: 'Untuk pertama kalinya kalian berbicara sebagai dua manusia setara, bukan atasan dan bawahan.',
          en: 'For the first time you speak as two equals rather than ranks on an org chart.',
        },
        statDeltas: { clarity: 6, fortune: 3 },
        npcAffinityDeltas: { bima: 6 },
        reaction: { npcId: 'bima', expression: 'happy' },
      },
      {
        id: 'share_passage_with_team',
        label: { id: 'Kutip satu paragraf tentang kualitas kerja di rapat pembukaan Senin', en: 'Share one paragraph on lasting craft at Monday’s team kickoff' },
        impactHints: ['clarity', 'bond'],
        outcomeText: {
          id: 'Rapat pagi berjalan lebih jernih dan tidak terburu-buru.',
          en: 'Monday’s kickoff slows into sharper, calmer focus.',
        },
        statDeltas: { clarity: 5, bond: 4 },
        npcAffinityDeltas: { bima: 4 },
        reaction: { npcId: 'bima', expression: 'smirk' },
      },
    ],
  },
  {
    id: 'enc_33_sunset_ferry',
    act: 4,
    minTurn: 18,
    maxTurn: 30,
    atmosphere: 'amber',
    location: { id: 'Dermaga Kecil · Libur Panjang', en: 'Small Pier · Long Weekend' },
    title: { id: 'Satu Hari Melihat Laut', en: 'One Day by the Water' },
    prompt: {
      id: 'Cuti dua hari akhirnya kamu ambil penuh tanpa membawa laptop. Angin asin dan bunyi air memukul tiang dermaga meredakan dengung pikiran.',
      en: 'You finally take two full days off with the laptop left home. Salt breeze and gentle harbor waves quiet the static.',
    },
    choices: [
      {
        id: 'swim_early_morning',
        label: { id: 'Berenang pagi sebelum pantai ramai lalu sarapan ikan bakar segar', en: 'Swim early before crowds arrive and eat fresh grilled fish on the pier' },
        impactHints: ['vitality'],
        outcomeText: {
          id: 'Kamu kembali ke kota dengan warna kulit hangat dan energi baru untuk satu babak besar lagi.',
          en: 'You return sun-warmed with genuine stamina for the chapter ahead.',
        },
        statDeltas: { vitality: 8, clarity: 3, fortune: -2 },
      },
      {
        id: 'write_five_year_letter',
        label: { id: 'Tulis surat jujur satu halaman tentang hal-hal yang ingin kamu jaga di usia 35', en: 'Write one honest page about what you refuse to lose by thirty-five' },
        impactHints: ['clarity', 'vitality'],
        outcomeText: {
          id: 'Garis kompas pribadimu kini tertulis terang tanpa keraguan.',
          en: 'Your personal compass sits on paper in clear ink.',
        },
        statDeltas: { clarity: 7, vitality: 4 },
      },
    ],
  },
  {
    id: 'enc_34_power_of_no',
    act: 4,
    minTurn: 19,
    maxTurn: 30,
    atmosphere: 'sage',
    location: { id: 'Kalender Minggu Ini', en: 'Weekly Calendar' },
    title: { id: 'Tiga Undangan Panel dalam Seminggu', en: 'Three Panels in One Week' },
    prompt: {
      id: 'Namamu mulai sering dicari—tiga undangan pembicara dan konsultasi masuk bersamaan di minggu yang sudah padat.',
      en: 'Your name starts carrying weight—three panel invites and advisory calls land in an already packed week.',
    },
    choices: [
      {
        id: 'pick_one_pass_two',
        label: { id: 'Ambil satu yang paling bermakna, rekomendasikan Raka atau Tari untuk dua lainnya', en: 'Take the single most meaningful one and refer Raka or Tari for the other two' },
        impactHints: ['bond', 'vitality', 'clarity'],
        outcomeText: {
          id: 'Energimu tetap utuh dan dua sahabatmu mendapat panggung yang layak mereka terima.',
          en: 'Your energy holds steady while two close allies gain well-earned spotlights.',
        },
        statDeltas: { vitality: 5, bond: 6, clarity: 4 },
        npcAffinityDeltas: { raka: 5, tari: 5 },
      },
      {
        id: 'charge_fair_fee',
        label: { id: 'Ambil dua yang berbayar profesional dan lindungi malam minggumu sepenuhnya', en: 'Accept the two fairly compensated talks and guard your weekend firmly' },
        impactHints: ['fortune', 'clarity'],
        outcomeText: {
          id: 'Penghasilan tambahan masuk tanpa mencuri istirahatmu.',
          en: 'Solid income without stealing your weekend peace.',
        },
        statDeltas: { fortune: 6, clarity: 3, vitality: 2 },
      },
    ],
  },

  // === ACT 5 ENCOUNTERS (35–42) ===
  {
    id: 'enc_35_old_school_bench',
    act: 5,
    minTurn: 21,
    maxTurn: 34,
    atmosphere: 'amber',
    location: { id: 'Jalan Depan SMA Lama', en: 'Road Past Your Old High School' },
    title: { id: 'Pohon Kamboja yang Makin Tinggi', en: 'The Taller Frangipani Tree' },
    prompt: {
      id: 'Kebetulan melintas di depan sekolah lamamu saat jam pulang. Seragam putih abu-abu tertawa membeli es kelapa—persis seperti dirimu dulu.',
      en: 'Passing your old high school at dismissal, students laugh over iced coconut at the exact cart you frequented.',
    },
    choices: [
      {
        id: 'buy_coconut_remember',
        label: { id: 'Beli satu gelas es kelapa di gerobak yang sama dan tersenyum pada masa lalu', en: 'Order one iced coconut from the same cart and smile at who you were' },
        impactHints: ['vitality', 'clarity'],
        outcomeText: {
          id: 'Rasanya masih sama manisnya—hanya saja kali ini kamu tidak lagi takut pada hari esok.',
          en: 'Tastes just as bright—except today tomorrow no longer intimidates you.',
        },
        statDeltas: { vitality: 5, clarity: 5 },
      },
      {
        id: 'tip_vendor_extra',
        label: { id: 'Traktir lima pelajar yang sedang antre di belakangmu lalu melangkah pergi', en: 'Pay for the five students queued behind you and walk away quietly' },
        impactHints: ['bond', 'vitality'],
        outcomeText: {
          id: 'Sorak kecil mereka di belakang punggungmu terasa hangat sepanjang jalan.',
          en: 'Their surprised cheer behind you warms the whole walk.',
        },
        statDeltas: { bond: 6, vitality: 4, fortune: -1 },
      },
    ],
  },
  {
    id: 'enc_36_harun_new_student',
    act: 5,
    minTurn: 21,
    maxTurn: 34,
    atmosphere: 'sage',
    location: { id: 'Teras Pak Harun · Sore', en: 'Pak Harun’s Porch · Afternoon' },
    title: { id: 'Gitar Tua yang Diteruskan', en: 'Passing Down the Nylon Guitar' },
    speaker: { npcId: 'harun', expression: 'happy' },
    prompt: {
      id: 'Seorang gadis cilik tetangga sebelah sedang belajar kunci C dengan jari mungil di teras Pak Harun. Pak Harun mengedip kepadamu.',
      en: 'A young neighbor girl concentrates on a C chord on Pak Harun’s porch. Pak Harun glances your way with bright eyes.',
    },
    choices: [
      {
        id: 'sit_clap_rhythm',
        label: { id: 'Duduk ikut bertepuk pelan menjaga tempo sampai satu lagu anak selesai', en: 'Sit and clap a gentle rhythm until she clears her first full tune' },
        impactHints: ['bond', 'vitality'],
        outcomeText: {
          id: 'Senyum bangganya saat akor terakhir berbunyi bersih menghapus segala lelah bulan ini.',
          en: 'Her proud grin on the final clean chord sweeps away a month of fatigue.',
        },
        statDeltas: { vitality: 6, bond: 5 },
        npcAffinityDeltas: { harun: 6 },
        reaction: { npcId: 'harun', expression: 'happy' },
      },
      {
        id: 'buy_tuner_gift',
        label: { id: 'Hadiahkan klip penyetem kecil untuk gitar latihan gadis cilik itu', en: 'Gift a clip-on tuner for her practice guitar' },
        impactHints: ['bond', 'clarity'],
        outcomeText: {
          id: 'Pak Harun tertawa hangat: "Estafet nada ini aman dua puluh tahun lagi."',
          en: 'Pak Harun chuckles: "This alley’s music is safe for another twenty years."',
        },
        statDeltas: { bond: 6, clarity: 3, fortune: -1 },
        npcAffinityDeltas: { harun: 6 },
        reaction: { npcId: 'harun', expression: 'happy' },
      },
    ],
  },
  {
    id: 'enc_37_raka_wedding_speech',
    act: 5,
    minTurn: 22,
    maxTurn: 35,
    atmosphere: 'amber',
    location: { id: 'Taman Resepsi Sederhana', en: 'Garden Reception' },
    title: { id: 'Mikrofon di Meja Sahabat', en: 'A Toast for Raka' },
    speaker: { npcId: 'raka', expression: 'happy' },
    prompt: {
      id: 'Raka tiba-tiba menyodorkan mikrofon kecil di acara syukuran keluarganya: "Ayo dong, satu menit dari orang yang ikut mengecat garasi jam dua pagi!"',
      en: 'Raka suddenly hands you the microphone at his family celebration: "One minute from the person who painted a garage with me at 2 AM!"',
    },
    choices: [
      {
        id: 'tell_paint_story',
        label: { id: 'Ceritakan kisah lucu cat tumpah dan betapa setianya Raka pada orang-orangnya', en: 'Tell the spilled-paint story and how fiercely Raka shows up for his people' },
        impactHints: ['bond', 'vitality'],
        outcomeText: {
          id: 'Tawa dan tepuk tangan memenuhi kebun. Raka mengusap matanya cepat sambil pura-pura merapikan kacamata.',
          en: 'Laughter and applause fill the garden while Raka wipes his eye pretending to adjust his collar.',
        },
        statDeltas: { bond: 7, vitality: 5 },
        npcAffinityDeltas: { raka: 7 },
        reaction: { npcId: 'raka', expression: 'happy' },
      },
      {
        id: 'keep_it_short_warm',
        label: { id: 'Angkat gelas dengan dua kalimat jujur yang langsung mengena', en: 'Raise a glass with two crisp, heartfelt lines' },
        impactHints: ['clarity', 'bond'],
        outcomeText: {
          id: 'Singkat, hangat, dan tidak satu pun terasa dibuat-buat.',
          en: 'Brief, warm, and unmistakably real.',
        },
        statDeltas: { clarity: 4, bond: 6 },
        npcAffinityDeltas: { raka: 6 },
        reaction: { npcId: 'raka', expression: 'happy' },
      },
    ],
  },
  {
    id: 'enc_38_clean_desk_day',
    act: 5,
    minTurn: 22,
    maxTurn: 35,
    atmosphere: 'sage',
    location: { id: 'Ruang Kerja · Minggu Pagi', en: 'Home Desk · Sunday Morning' },
    title: { id: 'Merapikan Tumpukan Sepuluh Tahun', en: 'Sorting Ten Years of Papers' },
    prompt: {
      id: 'Kamu membuka laci paling bawah yang penuh kartu nama lama, tiket kereta, dan kwitansi bertahun-tahun lalu. Saatnya memilih mana yang ikut melangkah ke dekade berikutnya.',
      en: 'You open the bottom drawer stuffed with old business cards, train stubs, and faded receipts. Time to decide what travels into the next decade.',
    },
    choices: [
      {
        id: 'keep_only_true_ones',
        label: { id: 'Simpan lima benda paling bermakna, daur ulang seluruh kertas lama sisanya', en: 'Keep the five truest artifacts and recycle the rest cleanly' },
        impactHints: ['clarity', 'vitality'],
        outcomeText: {
          id: 'Laci yang lapang membuat seluruh ruangan terasa lebih ringan.',
          en: 'An uncluttered drawer makes the entire room feel lighter.',
        },
        statDeltas: { clarity: 6, vitality: 4 },
      },
      {
        id: 'text_three_old_names',
        label: { id: 'Kirim sapaan singkat ke tiga orang baik yang kartunya kamu temukan di sana', en: 'Text a warm hello to three kind people whose cards you find inside' },
        impactHints: ['bond', 'clarity'],
        outcomeText: {
          id: 'Ketiganya langsung membalas hangat—benang lama tidak pernah benar-benar putus.',
          en: 'All three write back warmly—good threads rarely break.',
        },
        statDeltas: { bond: 7, clarity: 3 },
      },
    ],
  },
  {
    id: 'enc_39_sinta_panel_book',
    act: 5,
    minTurn: 23,
    maxTurn: 36,
    atmosphere: 'indigo',
    location: { id: 'Peluncuran Buku · Sore', en: 'Book Launch · Evening' },
    title: { id: 'Ucapan Terima Kasih di Halaman Belakang', en: 'A Line in the Acknowledgments' },
    speaker: { npcId: 'sinta', expression: 'happy' },
    prompt: {
      id: 'Sinta Dewi menerbitkan buku antologi liputan kota pertamanya. Saat kamu membuka halaman ucapan terima kasih, inisialmu tercantum di sana.',
      en: 'Sinta Dewi launches her first anthology of city reporting. Turning to the acknowledgments, you spot your name tucked cleanly in the list.',
    },
    choices: [
      {
        id: 'buy_five_copies',
        label: { id: 'Beli lima eksemplar untuk dibagikan ke perpustakaan gang dan teman-teman', en: 'Buy five copies for the alley book-box and close friends' },
        impactHints: ['bond', 'clarity'],
        outcomeText: {
          id: 'Sinta menandatangani tiap sampul dengan tawa hangat. Kerja sunyi akhirnya jadi arsip nyata.',
          en: 'Sinta signs each copy with a bright grin. Quiet work finally lives in print.',
        },
        statDeltas: { bond: 6, clarity: 4, fortune: -2 },
        npcAffinityDeltas: { sinta: 7 },
        reaction: { npcId: 'sinta', expression: 'happy' },
      },
      {
        id: 'ask_her_next_chapter',
        label: { id: 'Ajak makan bakmi setelah acara untuk mendengar ide buku keduanya', en: 'Take her for late noodles after the signing to hear about book two' },
        impactHints: ['clarity', 'bond'],
        outcomeText: {
          id: 'Percakapan malam itu penuh rasa ingin tahu yang masih sama segarnya dengan sepuluh tahun lalu.',
          en: 'The conversation brims with the same curiosity you had ten years ago.',
        },
        statDeltas: { clarity: 5, bond: 5 },
        npcAffinityDeltas: { sinta: 6 },
        reaction: { npcId: 'sinta', expression: 'happy' },
      },
    ],
  },
  {
    id: 'enc_40_bakery_dawn',
    act: 5,
    minTurn: 22,
    maxTurn: 36,
    atmosphere: 'amber',
    location: { id: 'Toko Roti Tua · 06.10', en: 'Old Bakery · 06:10' },
    title: { id: 'Roti Sisir Keluar dari Oven', en: 'Fresh Loaves Straight From the Oven' },
    prompt: {
      id: 'Bangun tanpa alarm di hari Minggu, kamu berjalan kaki ke toko roti tua sebelum jalanan ramai. Loyang pertama baru saja keluar mengepul.',
      en: 'Waking without an alarm on Sunday, you stroll to the old bakery before traffic rises. The first tray glides out steaming.',
    },
    choices: [
      {
        id: 'bring_home_warm',
        label: { id: 'Bawa dua bungkus hangat dan nikmati pelan sambil membaca koran pagi', en: 'Carry two warm loaves home and eat slowly with morning sunlight' },
        impactHints: ['vitality', 'clarity'],
        outcomeText: {
          id: 'Pagi yang pelan ini terasa seperti definisi paling sederhana dari kekayaan.',
          en: 'This unhurried morning feels like the truest definition of wealth.',
        },
        statDeltas: { vitality: 7, clarity: 4 },
      },
      {
        id: 'drop_loaf_neighbor',
        label: { id: 'Gantungkan sebungkus roti hangat di gagang pintu tetangga lansia', en: 'Leave a warm loaf on your elderly neighbor’s door handle' },
        impactHints: ['bond', 'vitality'],
        outcomeText: {
          id: 'Sorenya kamu menerima balasan sepiring kolak pisang hangat. Lingkungan terasa hidup.',
          en: 'That evening a warm bowl of sweet banana soup lands at your door.',
        },
        statDeltas: { bond: 6, vitality: 5 },
      },
    ],
  },
  {
    id: 'enc_41_rain_window_reflection',
    act: 5,
    minTurn: 23,
    maxTurn: 36,
    atmosphere: 'indigo',
    location: { id: 'Jendela Sore · Hujan', en: 'Afternoon Window · Rain' },
    title: { id: 'Bayangan di Kaca Hujan', en: 'Reflection in the Rainy Pane' },
    prompt: {
      id: 'Hujan sore turun tenang di luar kaca. Kamu memperhatikan bayangan wajahmu sendiri—beberapa garis halus di sudut mata, tapi tatapannya jauh lebih tenang daripada dulu.',
      en: 'Afternoon rain settles steadily outside. Catching your reflection in the glass—a few soft lines beside the eyes, yet a far steadier gaze than ten years back.',
    },
    choices: [
      {
        id: 'forgive_younger_self',
        label: { id: 'Maafkan semua kebimbangan dirimu di usia 17–25 yang waktu itu belum tahu banyak', en: 'Forgive every detour your younger self took when you were still learning' },
        impactHints: ['clarity', 'vitality'],
        outcomeText: {
          id: 'Setiap kesalahan kecil dulu ternyata yang mengajarimu memilih dengan jernih hari ini.',
          en: 'Every earlier misstep turned out to be the classroom that taught you today’s clarity.',
        },
        statDeltas: { clarity: 7, vitality: 5 },
      },
      {
        id: 'write_gratitude_list',
        label: { id: 'Sebut dalam hati lima nama yang pernah menolongmu melewati musim sempit', en: 'Name five people quietly who carried you through lean seasons' },
        impactHints: ['bond', 'clarity'],
        outcomeText: {
          id: 'Tidak seorang pun sampai sejauh ini benar-benar sendirian.',
          en: 'Nobody walks this far completely alone.',
        },
        statDeltas: { bond: 6, clarity: 5 },
      },
    ],
  },
  {
    id: 'enc_42_morning_train_whistle',
    act: 5,
    minTurn: 24,
    maxTurn: 36,
    atmosphere: 'amber',
    location: { id: 'Jembatan Penyeberangan · Pagi', en: 'Footbridge · Bright Morning' },
    title: { id: 'Peluit Kereta dari Kejauhan', en: 'Distant Morning Train Whistle' },
    prompt: {
      id: 'Dari atas jembatan penyeberangan yang bermandikan matahari pagi, kamu melihat kereta jarak jauh melintas ke arah timur. Dulu suara itu terasa seperti perpisahan; kini terasa seperti kemungkinan.',
      en: 'From a sunlit footbridge, an intercity train glides east. Once that whistle meant farewell; today it sounds like open horizon.',
    },
    choices: [
      {
        id: 'step_forward_light',
        label: { id: 'Tarik napas hangat dan lanjutkan langkah menuju babak akhir ceritamu', en: 'Breathe in the bright air and step firmly into your final stretch' },
        impactHints: ['vitality', 'clarity'],
        outcomeText: {
          id: 'Langkahmu mantap, utuh, dan sepenuhnya milikmu sendiri.',
          en: 'Your stride is steady, grounded, and unmistakably your own.',
        },
        statDeltas: { vitality: 6, clarity: 6 },
      },
      {
        id: 'wave_to_passengers',
        label: { id: 'Lambaikan tangan kecil pada gerbong yang melaju menuju kota-kota lain', en: 'Send a small wave toward the coaches rolling toward distant cities' },
        impactHints: ['bond', 'vitality'],
        outcomeText: {
          id: 'Di salah satu jendela, seorang anak kecil membalas lambaianmu dengan semangat.',
          en: 'From one bright window, a child waves back enthusiastically.',
        },
        statDeltas: { bond: 6, vitality: 5 },
      },
    ],
  },
];

export const RANDOM_ENCOUNTERS: RandomInterlude[] = ENCOUNTER_SEEDS.map(makeEncounter);
