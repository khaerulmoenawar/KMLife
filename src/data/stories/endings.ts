import { EndingDefinition } from '@/types/story';

/**
 * 16 Nuanced Main Story Endings (including 4 Hidden Secret Endings unlocked
 * via Side Mission payoffs, Keepsakes, and deep hidden flags).
 */
export const MAIN_ENDINGS: Record<string, EndingDefinition> = {
  // === 4 HIDDEN SECRET ENDINGS ===
  end_secret_rain_archivist: {
    id: 'end_secret_rain_archivist',
    code: 'END-01 · SECRET',
    isSecret: true,
    title: { id: 'Penjaga Kaset Hujan 1998', en: 'Keeper of the 1998 Rain Archive' },
    archetype: { id: 'Pengarsip Waktu Kecil', en: 'Archivist of Small Hours' },
    archetypeSubtitle: {
      id: 'Kamu membawa benda-benda kecil melintasi dua generasi tanpa membiarkan kota menumpulkan pendengaranmu.',
      en: 'You carried small artifacts across two generations without letting the city dull your ear.',
    },
    atmosphere: 'amber',
    quote: {
      id: 'Tidak semua yang berharga tumbuh nyaring; sebagian cukup dijaga agar tidak hilang.',
      en: 'Not everything worth keeping grows loud; some things simply ask not to be misplaced.',
    },
    epilogue: [
      {
        id: 'Di usia tiga puluh enam, mejamu menghadap jendela yang selalu menangkap hujan sore lebih dulu. Jam Seiko Ayah berdetak di samping pita rekaman 1998 yang berhasil kamu satukan kembali bersama Pak Harun.',
        en: 'At thirty-six, your desk faces a window that catches late rain first. Your father’s Seiko ticks beside the 1998 master tape you reunited with Pak Harun.',
      },
      {
        id: 'Orang-orang mampir ke ruangmu bukan karena namamu paling keras di berita, melainkan karena kamu masih mengingat hal-hal hangat yang mereka jatuhkan saat terlalu sibuk berlari.',
        en: 'People visit your room not because your title shouts loudest, but because you guarded the warm things they dropped while sprinting.',
      },
    ],
    rarityFallback: 2.4,
    priority: 1,
    condition: {
      requiredKeepsakes: ['seiko_watch', 'cassette_rain'],
      minStat: { clarity: 66, bond: 62 },
    },
    unlockHint: {
      id: 'Simpan Jam Seiko Ayah & Kaset Hujan sekaligus, dengan Kejernihan ≥ 66 dan Kedekatan ≥ 62.',
      en: 'Carry both the Cracked Seiko Watch and Rain Cassette with Clarity ≥ 66 and Bonds ≥ 62.',
    },
  },

  end_secret_civic_reformer: {
    id: 'end_secret_civic_reformer',
    code: 'END-02 · SECRET',
    isSecret: true,
    title: { id: 'Arsitek Aturan yang Jujur', en: 'Architect of Honest Rules' },
    archetype: { id: 'Pembenah Sistem Sunyi', en: 'Quiet System Reformer' },
    archetypeSubtitle: {
      id: 'Bukti yang kamu kumpulkan lewat misi sampingan menghentikan mesin biaya gelap dan menulis ulang aturan nasional.',
      en: 'Evidence gathered through your side missions halted predatory fine print and rewrote public standards.',
    },
    atmosphere: 'sage',
    quote: {
      id: 'Satu baris aturan yang jujur bisa menyelamatkan tidur jutaan orang yang tak pernah mengenal namamu.',
      en: 'One honest line of policy protects the sleep of millions who never learn your name.',
    },
    epilogue: [
      {
        id: 'Bersama Sinta Dewi dan Tari, laporanmu dari Diska Audit Merah menjadi fondasi regulasi keuangan mikro transparan. Kontrak-kontrak yang dulu menyembunyikan jebakan kini wajib ditulis dalam bahasa terang.',
        en: 'Alongside Sinta Dewi and Tari, your Red Audit Drive became the backbone of transparent lending law. Contracts that once hid traps now speak plain human language.',
      },
    ],
    rarityFallback: 3.1,
    priority: 2,
    condition: {
      requiredFlags: { civic_reform_hero: true },
      minStat: { clarity: 70 },
    },
    unlockHint: {
      id: 'Selesaikan Misi Karier/Misteri hingga meraih Diska Audit Merah dan gunakan di sidang Babak IV.',
      en: 'Earn the Red Audit Flash Drive from Side Missions and deploy it during the Chapter IV hearing.',
    },
  },

  end_secret_braga_beacon: {
    id: 'end_secret_braga_beacon',
    code: 'END-03 · SECRET',
    isSecret: true,
    title: { id: 'Cahaya Sudut Jalan', en: 'Lantern at the Alley Corner' },
    archetype: { id: 'Penyalakan Ruang Bersama', en: 'Builder of Shared Light' },
    archetypeSubtitle: {
      id: 'Saat seluruh kota padam, bekas bengkel yang kamu selamatkan lewat misi keluarga menjadi lentera bagi seluruh gang.',
      en: 'When the city went dark, the workshop you rebuilt through family quests lit the entire neighborhood.',
    },
    atmosphere: 'amber',
    quote: {
      id: 'Sebuah kota tidak mati selama masih ada satu sudut pintu yang membuka diri tanpa menagih tiket masuk.',
      en: 'A city stays alive as long as one corner door stays open without charging cover.',
    },
    epilogue: [
      {
        id: 'Dengan cetak biru renovasi dan kerja sabar bertahun-tahun, bangunan bercat hijau pudar itu kini jadi ruang baca, panggung akustik kecil, dan tempat warga berkumpul setiap akhir pekan.',
        en: 'Guided by your family blueprint, the old green-painted shop thrives as a reading corner, small acoustic parlor, and neighborhood anchor.',
      },
    ],
    rarityFallback: 3.6,
    priority: 3,
    condition: {
      requiredFlags: { braga_beacon_lit: true },
      minStat: { bond: 68 },
    },
    unlockHint: {
      id: 'Selesaikan Misi Keluarga untuk Cetak Biru Renovasi dan nyalakan pos warga saat malam padam Babak IV.',
      en: 'Earn the Workshop Renovation Blueprint from Family Quests and open the corner during Chapter IV’s blackout.',
    },
  },

  end_secret_two_timezones: {
    id: 'end_secret_two_timezones',
    code: 'END-04 · SECRET',
    isSecret: true,
    title: { id: 'Dua Zona Waktu, Satu Meja', en: 'Two Time Zones, One Table' },
    archetype: { id: 'Penjaga Jembatan Jarak', en: 'Keeper of Bright Bridges' },
    archetypeSubtitle: {
      id: 'Dari surat tanpa prangko di Stasiun Tugu hingga rumah yang menjembatani dua kota tanpa pernah merasa terbelah.',
      en: 'From an unstamped letter at Tugu Station to a shared life spanning two cities without feeling split.',
    },
    atmosphere: 'indigo',
    quote: {
      id: 'Jarak ternyata bukan lawan kedekatan—yang memisahkan orang hanyalah berhenti mendengarkan.',
      en: 'Distance was never intimacy’s enemy—only stopping the habit of listening.',
    },
    epilogue: [
      {
        id: 'Kamu dan Nadia menyimpan dua jam dinding bersebelahan di dapur: WIB dan Melbourne. Setiap tiga bulan, satu minggu penuh tanpa laptop menjadi kompas yang menjaga kalian selalu pulang utuh.',
        en: 'Two clocks hang side by side in your kitchen: Jakarta and Melbourne. Every quarter, one screen-free week keeps both horizons unmistakably yours.',
      },
    ],
    rarityFallback: 4.1,
    priority: 4,
    condition: {
      requiredFlags: { two_timezones_pact: true },
      minStat: { bond: 72 },
    },
    unlockHint: {
      id: 'Jaga ikatan Nadia hingga Babak IV, pilih keputusan bersama, dan kunci ritual lintas dua kota.',
      en: 'Keep Nadia’s bond strong into Chapter IV, choose the shared horizon, and build your cross-city pact.',
    },
  },

  // === 12 CORE NUANCED ENDINGS ===
  end_shared_harbor: {
    id: 'end_shared_harbor',
    code: 'END-05',
    title: { id: 'Dua Cangkir di Meja yang Sama', en: 'Two Mugs on the Same Table' },
    archetype: { id: 'Penjaga Janji Pelan', en: 'Keeper of Patient Promises' },
    archetypeSubtitle: {
      id: 'Bukan karena waktunya kebetulan pas, melainkan karena kalian berdua rela menyamakan langkah.',
      en: 'Not because timing came easy, but because both of you chose to match stride.',
    },
    atmosphere: 'amber',
    quote: {
      id: 'Pulang ternyata bukan alamat di KTP, melainkan suara ketel yang diseduh untuk dua orang.',
      en: 'Home turned out not to be a postal code, but a kettle boiled for two.',
    },
    epilogue: [
      {
        id: 'Setiap Minggu pagi, Nadia menyusun bunga liar di gelas bekas selai sementara kamu memanaskan kuah soto hangat. Tiket-tiket lama kini tidur rapi di map biru rak atas.',
        en: 'Every Sunday morning Nadia arranges wildflowers in a jam jar while you warm yesterday’s broth. Old train stubs sleep neatly in a blue folder upstairs.',
      },
    ],
    rarityFallback: 6.4,
    priority: 5,
    condition: {
      requiredFlags: { joint_horizon: true },
      minStat: { bond: 64 },
    },
    unlockHint: {
      id: 'Pertahankan kedekatan tinggi bersama Nadia dan pilih melangkah bersama di Babak IV–V.',
      en: 'Sustain high Bonds with Nadia and choose a shared future in Chapters IV–V.',
    },
  },

  end_studio_patron: {
    id: 'end_studio_patron',
    code: 'END-06',
    title: { id: 'Penerbit Halaman Jujur', en: 'Publisher of Honest Pages' },
    archetype: { id: 'Pendiri Ruang Merdeka', en: 'Independent Studio Founder' },
    archetypeSubtitle: {
      id: 'Dari cat tembok sisa di garasi Kemang hingga koperasi kreatif yang memberi rumah bagi generasi baru.',
      en: 'From leftover garage primer to an independent co-op sheltering a new generation of makers.',
    },
    atmosphere: 'amber',
    quote: {
      id: 'Karya terbaik lahir di meja yang tidak terburu-buru menjual namanya sendiri.',
      en: 'Honest work grows at tables that refuse to auction their own name.',
    },
    epilogue: [
      {
        id: 'Studio yang kamu bangun bersama Raka dan Tari kini jadi tempat puluhan ilustrator, penulis, dan desainer belajar menagih harga adil tanpa kehilangan hangatnya berkarya.',
        en: 'The studio built with Raka and Tari now teaches young designers and writers to charge fairly without losing their warmth.',
      },
    ],
    rarityFallback: 6.8,
    priority: 6,
    condition: {
      requiredFlags: { studio_patron_arc: true },
      minStat: { clarity: 60 },
    },
    unlockHint: {
      id: 'Pilih membangun koperasi independen bersama Raka dan Tari di Babak V.',
      en: 'Co-lead the independent studio co-op with Raka and Tari in Chapter V.',
    },
  },

  end_investigative_voice: {
    id: 'end_investigative_voice',
    code: 'END-07',
    title: { id: 'Suara di Balik Kaca', en: 'Voice Behind the Glass' },
    archetype: { id: 'Saksi yang Terang', en: 'Clear-Eyed Witness' },
    archetypeSubtitle: {
      id: 'Kamu memilih menerangi angka-angka gelap yang orang lain harapkan tetap terlipat di lampiran belakang.',
      en: 'You lit up the hidden figures powerful rooms hoped would stay folded in the back appendix.',
    },
    atmosphere: 'indigo',
    quote: {
      id: 'Keberanian jarang berteriak—lebih sering ia duduk rapi memeriksa lampiran sembilan.',
      en: 'Courage rarely shouts—more often it sits calmly verifying page nine.',
    },
    epilogue: [
      {
        id: 'Kolom dan laporan transparansimu bersama Sinta Dewi menjadi bacaan wajib setiap tahun. Tidak semua orang menyukai namamu—dan justru itu tanda kamu melakukan sesuatu yang nyata.',
        en: 'Your annual transparency reports with Sinta Dewi become essential reading. Not every boardroom welcomes your name—and that tells you the work counts.',
      },
    ],
    rarityFallback: 5.9,
    priority: 7,
    condition: {
      requiredFlags: { investigative_legacy: true },
    },
    unlockHint: {
      id: 'Bangun koalisi transparansi publik bersama Sinta Dewi di Babak V.',
      en: 'Launch the public transparency initiative with Sinta Dewi in Chapter V.',
    },
  },

  end_glass_summit: {
    id: 'end_glass_summit',
    code: 'END-08',
    title: { id: 'Menara Tanpa Jendela Terbuka', en: 'The Tower With Sealed Windows' },
    archetype: { id: 'Penakluk Lantai Atas', en: 'Climber of the High Glass' },
    archetypeSubtitle: {
      id: 'Kamu memenangkan hampir seluruh papan skor yang terlihat, dan menerima sunyi yang datang sepaket dengannya.',
      en: 'You conquered every visible scoreboard and accepted the stillness bundled with the view.',
    },
    atmosphere: 'obsidian',
    quote: {
      id: 'Dari lantai empat puluh, hujan tidak pernah terdengar—hanya tampak seperti garis perak di kaca.',
      en: 'From floor forty, rain makes no sound—only pale lines across sealed glass.',
    },
    epilogue: [
      {
        id: 'Tanggal tua sudah lama lenyap dari hidupmu. Rekeningmu aman untuk tiga dekade, jasmu tepat di bahu, dan ruangan langsung hening saat kamu masuk—sambil kamu tetap jujur pada harga yang dibayar.',
        en: 'End-of-month worry vanished years ago. Your accounts are fortified for decades, your tailoring exact, and you stay honest about the altitude’s price.',
      },
    ],
    rarityFallback: 7.2,
    priority: 8,
    condition: {
      minStat: { fortune: 76 },
      maxStat: { bond: 54 },
    },
    unlockHint: {
      id: 'Dorong Kemandirian finansial ≥ 76 sementara Kedekatan ≤ 54.',
      en: 'Push Fortune to 76+ while keeping Bonds at 54 or below.',
    },
  },

  end_quiet_architect: {
    id: 'end_quiet_architect',
    code: 'END-09',
    title: { id: 'Arsitek Ruang Kecil', en: 'The Quiet Architect' },
    archetype: { id: 'Perancang yang Tak Dibeli', en: 'The Unbought Architect' },
    archetypeSubtitle: {
      id: 'Kamu membangun kemandirian finansial tanpa menggadaikan integritas, satu batas bersih dalam satu waktu.',
      en: 'You built material freedom without pawning your name, one crisp boundary at a time.',
    },
    atmosphere: 'indigo',
    quote: {
      id: 'Kebebasan terbesar ternyata sederhana: mampu berkata tidak tanpa takut lapar esok pagi.',
      en: 'Truest freedom turned out to be plain: saying no without fearing tomorrow’s rent.',
    },
    epilogue: [
      {
        id: 'Praktik kecilmu tak pernah masuk majalah bisnis, tapi klien datang karena percaya pada ketajaman dan kejujuranmu. Kamu tidur tujuh jam utuh setiap malam.',
        en: 'Your independent practice skips glossy covers while attracting clients who trust straight numbers. Seven clean hours of sleep every night.',
      },
    ],
    rarityFallback: 7.6,
    priority: 9,
    condition: {
      minStat: { clarity: 72, fortune: 58 },
      minFlagNumber: { key: 'honesty_score', gte: 2 },
    },
    unlockHint: {
      id: 'Jaga skor kejujuran tinggi dengan Kejernihan ≥ 72 dan Kemandirian ≥ 58.',
      en: 'Hold ethical choices across chapters with Clarity ≥ 72 and Fortune ≥ 58.',
    },
  },

  end_hearth_keeper: {
    id: 'end_hearth_keeper',
    code: 'END-10',
    title: { id: 'Api Kecil di Beranda Lama', en: 'Small Fire on the Old Porch' },
    archetype: { id: 'Penjaga Akar Rumah', en: 'Tender of the Old Porch' },
    archetypeSubtitle: {
      id: 'Saat seluruh sudut jalan berganti rupa, kamu menjaga satu rumah tetap berdetak hangat.',
      en: 'While the street remade itself around you, you kept one porch breathing warmth.',
    },
    atmosphere: 'amber',
    quote: {
      id: 'Sebuah tempat tetap hidup selama ada yang menyalakan lampunya sebelum magrib.',
      en: 'A house stays alive as long as someone switches on its porch bulb before dusk.',
    },
    epilogue: [
      {
        id: 'Meja jati Ayah masih berdiri kokoh di tengah ruangan. Kamu mungkin bukan yang paling kaya di angkatan, tapi setiap hujan turun ruanganmu selalu penuh orang yang tahu jalan pulang.',
        en: 'Your father’s teak bench still anchors the floor. Whenever late rain hits the gutter, your room fills with people who know the way back.',
      },
    ],
    rarityFallback: 8.1,
    priority: 10,
    condition: {
      requiredFlags: { kept_homestead: true },
      minStat: { bond: 62 },
    },
    unlockHint: {
      id: 'Pertahankan & renovasi bengkel lama di Babak III dengan Kedekatan ≥ 62.',
      en: 'Rebuild the family workshop in Chapter III with Bonds ≥ 62.',
    },
  },

  end_mentor_circle: {
    id: 'end_mentor_circle',
    code: 'END-11',
    title: { id: 'Lingkaran Sabtu Pagi', en: 'The Saturday Morning Table' },
    archetype: { id: 'Pemandu Generasi Baru', en: 'Compass for Newcomers' },
    archetypeSubtitle: {
      id: 'Semua luka awal dua puluhanmu berubah menjadi peta yang menyelamatkan langkah orang-orang setelahmu.',
      en: 'Every bruise of your early twenties turned into a map sparing the next wave of newcomers.',
    },
    atmosphere: 'sage',
    quote: {
      id: 'Pelajaran paling mahal menjadi murah saat kamu rela membagikannya di meja kopi.',
      en: 'Expensive lessons turn priceless the moment you share them over morning coffee.',
    },
    epilogue: [
      {
        id: 'Setiap Sabtu pagi pertama, kursi kafe penuh wajah-wajah baru yang belajar membaca kontrak, menjaga kesehatan, dan berjalan dengan tegak di kota besar.',
        en: 'Every first Saturday, the café table fills with twenty-somethings learning fair contracts, clean boundaries, and steady footing.',
      },
    ],
    rarityFallback: 6.9,
    priority: 11,
    condition: {
      requiredFlags: { became_mentor: true },
    },
    unlockHint: {
      id: 'Tanam akar di Indonesia dan buka lingkaran mentoring Sabtu pagi di Babak IV.',
      en: 'Plant roots at home and start the Saturday mentoring circle in Chapter IV.',
    },
  },

  end_distant_lantern: {
    id: 'end_distant_lantern',
    code: 'END-12',
    title: { id: 'Lampu Kota di Negeri Orang', en: 'Lantern in a Borrowed City' },
    archetype: { id: 'Perantau Dua Bahasa', en: 'Traveler of Two Tongues' },
    archetypeSubtitle: {
      id: 'Kamu membangun hidup yang rapi jauh dari tanah asal sambil menyimpan rindu yang tenang di saku mantel.',
      en: 'You built a crisp life abroad while keeping a calm fondness neatly folded in your coat.',
    },
    atmosphere: 'indigo',
    quote: {
      id: 'Ada bagian dirimu yang selalu menyetel dua zona waktu sekaligus.',
      en: 'Some part of you will always keep two clocks running side by side.',
    },
    epilogue: [
      {
        id: 'Keretamu meluncur senyap di atas jembatan kaca, kirimanmu menjaga rumah orang tua lapang, dan setiap kali mendarat setahun sekali di Yogyakarta, bau aspal basah langsung membuatmu tersenyum.',
        en: 'Your train glides silently over glass spans, transfers keep your parents’ home easy, and once a year wet Yogyakarta asphalt greets you at the gate.',
      },
    ],
    rarityFallback: 8.8,
    priority: 12,
    condition: {
      requiredFlags: { moved_abroad: true },
      minStat: { fortune: 58 },
    },
    unlockHint: {
      id: 'Terima tawaran pindah ke luar negeri di Babak IV dengan Kemandirian ≥ 58.',
      en: 'Accept the overseas offer in Chapter IV with Fortune ≥ 58.',
    },
  },

  end_hollow_sprint: {
    id: 'end_hollow_sprint',
    code: 'END-13',
    title: { id: 'Kelelahan yang Tak Sempat Dinamai', en: 'Exhaustion Without a Name' },
    archetype: { id: 'Pelari yang Belajar Berhenti', en: 'Runner Learning to Rest' },
    archetypeSubtitle: {
      id: 'Kamu terlalu pandai berjalan dengan empat jam tidur sampai tubuhmu sendiri menarik rem tangan.',
      en: 'You got too skilled at running on four hours of sleep until your body pulled the brake itself.',
    },
    atmosphere: 'crimson',
    quote: {
      id: 'Tubuh tak pernah lupa nota lembur yang kamu kira lunas oleh kopi.',
      en: 'The body never loses overtime receipts you thought espresso paid off.',
    },
    epilogue: [
      {
        id: 'Enam bulan pemulihan memaksamu belajar duduk tenang tanpa rasa bersalah. Kamu melambat—dan akhirnya kembali mendengar detak napasmu sendiri.',
        en: 'Six months of recovery teach you to sit still without guilt. Slower now—and finally hearing your own breathing again.',
      },
    ],
    rarityFallback: 4.9,
    priority: 13,
    condition: {
      maxStat: { vitality: 30 },
    },
    unlockHint: {
      id: 'Terjadi jika Ketahanan turun ke 30 atau kurang di akhir perjalanan.',
      en: 'Triggered when Vitality drops to 30 or below at the finale.',
    },
  },

  end_unsettled_ledger: {
    id: 'end_unsettled_ledger',
    code: 'END-14',
    title: { id: 'Catatan di Bawah Bantal', en: 'The Ledger Under the Pillow' },
    archetype: { id: 'Penyintas Musim Sempit', en: 'Survivor of Thin Seasons' },
    archetypeSubtitle: {
      id: 'Gema keputusan finansial masa muda bertahan lama, tapi kamu masih berdiri menulis ulang halamanmu dengan jujur.',
      en: 'Early financial bruises echoed long, yet you are still standing to rebuild from honest ground.',
    },
    atmosphere: 'crimson',
    quote: {
      id: 'Jatuh di hari pertama memang perih; tetap berdiri di hari keseratus adalah cerita lain.',
      en: 'Stumbling stings on day one; still standing on day one hundred is another story.',
    },
    epilogue: [
      {
        id: 'Tabunganmu lebih tipis dari rencana awal, namun kamu akhirnya belajar meminta tolong tanpa malu dan menata ulang hidup dari lantai dasar tanpa lagi menyembunyikan angka.',
        en: 'Your balance sits thinner than planned, yet you learned to ask for help without shame and rebuild honestly from the floor up.',
      },
    ],
    rarityFallback: 5.1,
    priority: 14,
    condition: {
      maxStat: { fortune: 28 },
    },
    unlockHint: {
      id: 'Terjadi jika Kemandirian finansial merosot hingga 28 atau lebih rendah.',
      en: 'Triggered when Fortune falls to 28 or below by the finale.',
    },
  },

  end_returned_wanderer: {
    id: 'end_returned_wanderer',
    code: 'END-15',
    title: { id: 'Pengelana yang Tahu Jalan Pulang', en: 'The Wanderer Who Kept the Key' },
    archetype: { id: 'Pejalan yang Utuh', en: 'The Grounded Traveler' },
    archetypeSubtitle: {
      id: 'Kamu pergi cukup jauh untuk mengenal dunia, dan pulang cukup hangat untuk merawat rumah.',
      en: 'You traveled far enough to test yourself, and returned warm enough to tend what lasted.',
    },
    atmosphere: 'sage',
    quote: {
      id: 'Tidak ada jalan yang benar-benar memutar jika mengantarmu pulang dengan kaki lebih kuat.',
      en: 'No road is truly a detour if it brings you back on steadier feet.',
    },
    epilogue: [
      {
        id: 'Di usia tiga puluh enam, kota besar dan kota kecil sama-sama meninggalkan sidik jari di caramu berbicara. Akhir pekanmu penuh tawa meja makan dan langkah yang seirama dengan napasmu.',
        en: 'At thirty-six, both big cities and hometowns left gentle fingerprints on your stride. Weekends hold warm tables and unhurried mornings.',
      },
    ],
    rarityFallback: 9.8,
    priority: 15,
    condition: {
      minStat: { bond: 58, vitality: 54 },
    },
    unlockHint: {
      id: 'Capai akhir perjalanan dengan Kedekatan ≥ 58 dan Ketahanan ≥ 54.',
      en: 'Reach the finale with Bonds ≥ 58 and Vitality ≥ 54.',
    },
  },

  end_ordinary_grace: {
    id: 'end_ordinary_grace',
    code: 'END-16',
    title: { id: 'Hari Biasa yang Cukup', en: 'An Ordinary Day That Was Enough' },
    archetype: { id: 'Saksi Hari-Hari Tenang', en: 'Witness of Quiet Days' },
    archetypeSubtitle: {
      id: 'Hidupmu bukan legenda megah atau tragedi—melainkan sesuatu yang jauh lebih sulit dirawat: hari biasa yang layak dijalani.',
      en: 'Neither grand legend nor tragedy—something harder to sustain: an ordinary day worth living.',
    },
    atmosphere: 'sage',
    quote: {
      id: 'Ternyata yang paling lama kita cari sejak tujuh belas hanyalah pagi yang tidak ingin kita hindari.',
      en: 'What we looked for since seventeen turned out to be a morning we no longer wish to escape.',
    },
    epilogue: [
      {
        id: 'Kamu memiliki pekerjaan masuk akal, tiga orang yang mengangkat telepon saat hujan deras, dan kasur yang selalu terasa pas. "Cukup" ternyata kata yang paling manis saat akhirnya benar-benar dipahami.',
        en: 'Sensible work, three people who answer in a storm, and a calm bed. "Enough" turned out to be the sweetest word to finally own.',
      },
    ],
    rarityFallback: 10.3,
    priority: 16,
    unlockHint: {
      id: 'Terbuka saat keempat sisi hidupmu berakhir dalam keseimbangan tenang.',
      en: 'Unlocked when all four threads settle into quiet balance.',
    },
  },
};
