import {
  Atmosphere,
  EndingDefinition,
  LocalizedText,
  Scenario,
  StatDeltas,
  StatKey,
  StoryNode,
} from '@/types/story';
import { getTodayDateSeed, seededShuffle } from '@/engine/prng';

interface DailyCardBlueprint {
  id: string;
  location: LocalizedText;
  title: LocalizedText;
  atmosphere: Atmosphere;
  prompt: LocalizedText;
  timed?: boolean;
  optionA: {
    id: string;
    label: LocalizedText;
    subtext: LocalizedText;
    impactHints: StatKey[];
    baseShare: number;
    outcomeText: LocalizedText;
    deltas: StatDeltas;
  };
  optionB: {
    id: string;
    label: LocalizedText;
    subtext: LocalizedText;
    impactHints: StatKey[];
    baseShare: number;
    outcomeText: LocalizedText;
    deltas: StatDeltas;
  };
}

const DAILY_POOL: DailyCardBlueprint[] = [
  {
    id: 'dl_cv_friend',
    location: { id: 'Kedai Kopi · Selasa Pagi', en: 'Coffee Shop · Tuesday Morning' },
    title: { id: 'CV yang Sedikit Dipoles', en: 'The Polished Resume' },
    atmosphere: 'indigo',
    prompt: {
      id: 'Sahabatmu sejak kuliah memintamu menjadi referensi kerja di perusahaan impiannya—tapi ia baru mengakui bahwa ia mencantumkan peran proyek yang sebenarnya kamu kerjakan, bukan dia. Ia sudah enam bulan menganggur dan istrinya baru melahirkan.',
      en: 'Your closest college friend asks you to be his job reference—then admits he listed a project you actually led under his name. He has been unemployed six months with a newborn at home.',
    },
    optionA: {
      id: 'cover_for_friend',
      label: { id: 'Dukung ceritanya dengan hati-hati saat HR menelepon', en: 'Back his framing carefully when HR calls' },
      subtext: { id: 'Menyelamatkan dapurnya bulan ini, meski mempertaruhkan reputasi namamu.', en: 'Saves his household this month at the cost of your own word.' },
      impactHints: ['bond', 'clarity'],
      baseShare: 0.44,
      outcomeText: {
        id: 'Ia mendapat pekerjaan itu dan langsung mengirim pesan penuh haru. Kamu menutup telepon HR dengan rasa hangat bercampur sedikit asing pada suaramu sendiri.',
        en: 'He lands the offer and sends a tearful message. You hang up with HR feeling warm and faintly unfamiliar with your own voice.',
      },
      deltas: { bond: 14, clarity: -10 },
    },
    optionB: {
      id: 'refuse_honestly',
      label: { id: 'Tolak berbohong, tapi bantu ia merombak CV asli dan kenalkan ke kontak lain', en: 'Refuse to falsify, yet help rewrite his real CV and intro two other managers' },
      subtext: { id: 'Lebih lama, kemungkinan membuatnya tersinggung malam ini.', en: 'Slower, likely bruises your friendship tonight.' },
      impactHints: ['clarity', 'bond'],
      baseShare: 0.56,
      outcomeText: {
        id: 'Ia diam dua hari sebelum akhirnya menelepon balik dan bilang terima kasih sudah tidak membiarkannya masuk kantor baru dengan ketakutan ketahuan.',
        en: 'He goes quiet for two days before calling back to thank you for not letting him start a job terrified of exposure.',
      },
      deltas: { clarity: 12, bond: -4, vitality: 4 },
    },
  },
  {
    id: 'dl_wedding_envelope',
    location: { id: 'Lobi Hotel · Minggu Siang', en: 'Hotel Lobby · Sunday Noon' },
    title: { id: 'Mantan yang Mengundang Sendiri', en: 'The Unfinished Invitation' },
    atmosphere: 'amber',
    prompt: {
      id: 'Seseorang yang pernah hampir kamu nikahi tiga tahun lalu mengirim undangan resmi dengan catatan tangan: "Nggak harus datang, tapi kalau sempat aku senang melihatmu baik-baik saja." Kamu sedang bebas hari Minggu ini.',
      en: 'Someone you nearly married three years ago sends a formal wedding card with a handwritten note: "No pressure, though I’d be glad to see you well." Your Sunday is completely open.',
    },
    optionA: {
      id: 'attend_briefly',
      label: { id: 'Datang sebentar, bersalaman dengan tenang, lalu pulang sebelum makan siang habis', en: 'Attend briefly, shake hands warmly, and leave before lunch ends' },
      subtext: { id: 'Menutup cerita dengan terang-terangan di siang hari.', en: 'Closes the chapter cleanly in broad daylight.' },
      impactHints: ['clarity', 'vitality'],
      baseShare: 0.52,
      outcomeText: {
        id: 'Jabat tangannya hangat dan singkat. Di halaman parkir kamu baru sadar dadamu tidak sesak sama sekali—ternyata luka lama memang bisa benar-benar selesai.',
        en: 'The handshake is brief and warm. Reaching the parking lot, you notice your chest isn’t tight at all—old chapters really can finish.',
      },
      deltas: { clarity: 11, bond: 6, vitality: -3 },
    },
    optionB: {
      id: 'send_flowers_stay_home',
      label: { id: 'Kirim bunga dan pesan tulus dari rumah — jaga ketenangan hari Minggumu', en: 'Send flowers and a warm note from home — protect your quiet Sunday' },
      subtext: { id: 'Tidak perlu membuktikan ketangguhan di depan dua ratus tamu.', en: 'No need to perform composure in front of two hundred guests.' },
      impactHints: ['vitality', 'fortune'],
      baseShare: 0.48,
      outcomeText: {
        id: 'Kamu menghabiskan Minggu sore merapikan rak buku dan menyeduh kopi tubruk. Kadang menjaga diri sendiri jauh lebih dewasa daripada memaksa hadir.',
        en: 'You spend Sunday afternoon sorting bookshelves with hot coffee. Sometimes guarding your peace is braver than showing up.',
      },
      deltas: { vitality: 10, clarity: 6, fortune: -4 },
    },
  },
  {
    id: 'dl_mistaken_transfer',
    location: { id: 'Layar M-Banking · Pukul 21.05', en: 'Banking App · 21:05' },
    title: { id: 'Salah Transfer Sembilan Juta', en: 'Nine Million by Mistake' },
    atmosphere: 'crimson',
    timed: true,
    prompt: {
      id: 'Saldo rekeningmu mendadak bertambah Rp 9.000.000 dari nama asing. Sepuluh menit kemudian nomor tak dikenal menelepon tergesa-gesa—mengaku salah kirim uang operasi ibunya dan memintamu transfer balik ke nomor rekening berbeda malam ini juga.',
      en: 'Your balance suddenly jumps by Rp 9,000,000 from an unfamiliar name. Ten minutes later an unknown caller pleads—claiming it was surgery money and asking you to wire it back to a different account tonight.',
    },
    optionA: {
      id: 'return_via_bank_only',
      label: { id: 'Tolak transfer ke rekening beda — lapor resmi ke bank agar dikembalikan ke pengirim asli', en: 'Refuse a third-party transfer — file an official bank reversal to the origin account' },
      subtext: { id: 'Melindungimu dari jebakan penipuan segitiga, meski jika itu benar darurat butuh 1–2 hari kerja.', en: 'Protects against mule scams, though a real emergency waits 1–2 business days.' },
      impactHints: ['clarity', 'fortune'],
      baseShare: 0.74,
      outcomeText: {
        id: 'Keesokan harinya petugas bank mengonfirmasi pola transaksi itu memang jaringan penipuan rekening penampung. Kepala dinginmu menyelamatkan rekeningmu dari pemblokiran.',
        en: 'Next morning the bank flags the pattern as a known mule-account scam. Staying calm saved you from a frozen account and legal mess.',
      },
      deltas: { clarity: 14, fortune: 8 },
    },
    optionB: {
      id: 'transfer_immediately',
      label: { id: 'Langsung transfer balik malam ini karena tak tega mendengar suaranya panik', en: 'Wire it back immediately because the panic in their voice sounds too real' },
      subtext: { id: 'Empati cepat, tapi rawan disalahgunakan bila pengirimnya bukan pemilik sah.', en: 'Fast empathy, exposed to triangle-fraud liability.' },
      impactHints: ['bond', 'fortune'],
      baseShare: 0.26,
      outcomeText: {
        id: 'Dua hari kemudian rekeningmu sempat dibekukan sementara oleh bank untuk verifikasi laporan pihak ketiga. Niat baikmu akhirnya terbukti, tapi menguras tiga hari cuti mengurus berkas.',
        en: 'Two days later your account freezes briefly for third-party verification. Your good faith clears eventually, costing three days of paperwork.',
      },
      deltas: { bond: 6, fortune: -12, vitality: -6 },
    },
  },
  {
    id: 'dl_quiet_promotion',
    location: { id: 'Pantry Kantor · Jumat Sore', en: 'Office Pantry · Friday Dusk' },
    title: { id: 'Kredit Ide yang Salah Alamat', en: 'Misplaced Credit' },
    atmosphere: 'indigo',
    prompt: {
      id: 'Di rapat besar tadi, manajermu memuji ide fitur yang sebenarnya dirancang junior baru di sebelahmu—tapi mengira itu pekerjaanmu dan langsung menjanjikan bonus kuartal. Junior itu hanya menunduk memandang gelasnya.',
      en: 'In the all-hands, your VP praised a feature designed by the quiet junior beside you—mistaking it as yours and promising a quarterly bonus. The junior stares down at their mug.',
    },
    optionA: {
      id: 'correct_publicly',
      label: { id: 'Kirim email klarifikasi di grup tim sore ini menyebut kontribusi penuh juniormu', en: 'Reply-all cleanly this afternoon crediting the junior’s work in full' },
      subtext: { id: 'Bonusmu mungkin terbagi, tapi tim tahu kamu bukan pencuri panggung.', en: 'Splits the bonus, earns lasting trust across the floor.' },
      impactHints: ['bond', 'clarity', 'fortune'],
      baseShare: 0.69,
      outcomeText: {
        id: 'Juniormu menghentikanmu di depan lift dengan mata berkaca tipis. Atasanmu justru mencatat integritasmu di evaluasi kepemimpinan akhir tahun.',
        en: 'The junior catches you by the elevator with quiet gratitude. Your director unexpectedly notes your integrity in year-end leadership reviews.',
      },
      deltas: { bond: 14, clarity: 10, fortune: -4 },
    },
    optionB: {
      id: 'split_privately',
      label: { id: 'Ambil pujian di atas, lalu traktir dan bantu promosikan ia diam-diam bulan depan', en: 'Let the praise sit, then privately advocate for their raise next cycle' },
      subtext: { id: 'Menghindari membuat atasan malu di depan umum, tapi meninggalkan ganjalan tipis.', en: 'Avoids embarrassing your VP publicly while leaving a subtle bruise.' },
      impactHints: ['fortune', 'bond'],
      baseShare: 0.31,
      outcomeText: {
        id: 'Bonus masuk utuh ke rekeningmu, tapi sejak minggu itu juniormu selalu menyimpan draf awalnya dalam dokumen pribadi sebelum dibagikan kepadamu.',
        en: 'The full bonus clears, yet from that week on the junior keeps drafts locked until final review.',
      },
      deltas: { fortune: 12, bond: -9, clarity: -4 },
    },
  },
  {
    id: 'dl_parent_scooter',
    location: { id: 'Teras Rumah · Libur Panjang', en: 'Porch · Long Weekend' },
    title: { id: 'Kunci Motor Ayah', en: 'Your Father’s Scooter Keys' },
    atmosphere: 'amber',
    prompt: {
      id: 'Ayahmu yang berusia tujuh puluh satu baru saja menyerempet pot bunga di ujung gang karena refleks matanya melambat. Ia masih bersikeras menyetir sendiri ke pasar tiap pagi—"Kalau nggak boleh bawa motor, Ayah ngapain lagi di rumah?"',
      en: 'Your seventy-one-year-old father just clipped a planter at the alley corner as his eyesight slows. He insists on riding to the morning market alone—"If I can’t ride, what’s left for me to do?"',
    },
    optionA: {
      id: 'gentle_boundary_driver',
      label: { id: 'Bicara jujur soal keselamatan, lalu langganan ojek tetap langganan yang dikenal beliau', en: 'Speak plainly about safety, and set up a regular neighborhood driver he trusts' },
      subtext: { id: 'Ayah pasti marah minggu pertama, tapi keselamatannya terjaga.', en: 'He will bristle the first week, yet stay safe.' },
      impactHints: ['clarity', 'fortune', 'bond'],
      baseShare: 0.63,
      outcomeText: {
        id: 'Ia sempat mendiamkanmu dua hari. Pekan kedua, ia sudah akrab mengobrol soal harga cabai dengan Pak Budi si sopir langganan setiap pagi.',
        en: 'He gives you the silent treatment for two days. By week two he’s debating market prices with Pak Budi every morning.',
      },
      deltas: { clarity: 10, vitality: 8, fortune: -6, bond: 4 },
    },
    optionB: {
      id: 'compromise_short_route',
      label: { id: 'Biarkan ia tetap bawa motor hanya di jalan gang kecil dengan spion & lampu baru', en: 'Upgrade mirrors and brakes, agreeing he keeps short alley-only mornings' },
      subtext: { id: 'Menjaga harga dirinya tetap utuh, meski rasa cemasmu tetap tinggal.', en: 'Preserves his autonomy while keeping a knot in your stomach.' },
      impactHints: ['bond', 'vitality'],
      baseShare: 0.37,
      outcomeText: {
        id: 'Senyum lega di wajahnya terasa sepadan sore itu—meski tiap kali telepon berbunyi sebelum jam delapan pagi, jantungmu melompat kecil.',
        en: 'The quiet relief on his face feels right that evening—even if every pre-8 AM phone ring still makes your pulse skip.',
      },
      deltas: { bond: 12, vitality: -6 },
    },
  },
  {
    id: 'dl_dream_offer_burnout',
    location: { id: 'Kamar · Pukul 23.00', en: 'Bedroom · 23:00' },
    title: { id: 'Tawaran Gaji Dua Kali Lipat', en: 'Double the Salary' },
    atmosphere: 'crimson',
    timed: true,
    prompt: {
      id: 'Perekrut memberi batas waktu malam ini: gaji naik 95% di perusahaan baru, tapi dua kenalan yang kerja di sana membisikkan bahwa budaya timnya membuat hampir semua orang tumbang dalam delapan bulan.',
      en: 'A recruiter gives you until midnight: a 95% raise, though two insiders whisper the team burns through nearly everyone within eight months.',
    },
    optionA: {
      id: 'take_double_sprint',
      label: { id: 'Ambil untuk satu tahun — pasang target tabungan ketat lalu keluar', en: 'Take it for one disciplined year — hit your savings mark and walk' },
      subtext: { id: 'Terdengar strategis di atas kertas; jarang semudah itu saat sudah di dalam.', en: 'Clean on paper; harder to exit once lifestyle adjusts.' },
      impactHints: ['fortune', 'vitality'],
      baseShare: 0.47,
      outcomeText: {
        id: 'Tabunganmu melonjak cepat dalam enam bulan. Kamu mencatat tanggal keluar di kalender dinding agar tidak lupa mengapa kamu masuk.',
        en: 'Your balance leaps in six months. You circle your exit date in red ink so you don’t forget why you signed.',
      },
      deltas: { fortune: 16, vitality: -12 },
    },
    optionB: {
      id: 'decline_keep_sanity',
      label: { id: 'Tolak baik-baik — tidak semua uang sebanding dengan tidur yang hilang', en: 'Decline politely — not every raise is worth losing your mornings' },
      subtext: { id: 'Kamu menutup laptop pukul enam sore dengan utuh.', en: 'Keeps your six o’clock evenings intact.' },
      impactHints: ['vitality', 'clarity'],
      baseShare: 0.53,
      outcomeText: {
        id: 'Ada sedikit rasa sayang melihat angka itu berlalu, sebelum kamu bangun esok pagi dengan bahu ringan dan tahu kamu memilih dengan sadar.',
        en: 'A brief pang watching that number walk away, followed by waking up clear-headed and unowned.',
      },
      deltas: { vitality: 12, clarity: 9, fortune: -3 },
    },
  },
  {
    id: 'dl_stranger_notebook',
    location: { id: 'Kereta Eksekutif · Senja', en: 'Intercity Train · Dusk' },
    title: { id: 'Buku Catatan di Kantong Kursi', en: 'Notebook in the Seat Pocket' },
    atmosphere: 'sage',
    prompt: {
      id: 'Di kantong kursi kereta, tertinggal buku catatan kulit kecil tanpa nomor telepon—hanya alamat pos di Solo di halaman depan dan puluhan sketsa cat air yang digambar dengan sabar.',
      en: 'In the train seat pocket sits a small leather sketchbook with no phone number—only a Solo postal address inside the cover and dozens of patient watercolor studies.',
    },
    optionA: {
      id: 'mail_it_back',
      label: { id: 'Bungkus rapi dan kirim lewat pos tercatat ke Solo esok pagi', en: 'Wrap it carefully and send it by registered mail to Solo tomorrow' },
      subtext: { id: 'Sedikit repot ke kantor pos, tapi sketsa berbulan-bulan tidak hilang sia-sia.', en: 'One errand to the post office saves months of quiet work.' },
      impactHints: ['bond', 'fortune'],
      baseShare: 0.81,
      outcomeText: {
        id: 'Tiga minggu kemudian sebuah kartu pos bergambar cat air pohon beringin tiba di alamat pengirimmu dengan tulisan pendek: "Terima kasih, ini separuh ingatanku."',
        en: 'Three weeks later a hand-painted banyan postcard arrives at your return address: "Thank you—that was half my memory."',
      },
      deltas: { bond: 10, clarity: 6, fortune: -3 },
    },
    optionB: {
      id: 'hand_to_conductor',
      label: { id: 'Serahkan ke kondektur kereta sebelum turun di stasiunmu', en: 'Hand it to the conductor before stepping off at your stop' },
      subtext: { id: 'Prosedur standar agar pemiliknya bisa melacak langsung lewat KAI.', en: 'Standard railway lost-and-found so the owner can claim it.' },
      impactHints: ['clarity', 'vitality'],
      baseShare: 0.19,
      outcomeText: {
        id: 'Kondektur mencatat nomor kursi di formulir barang tertinggal. Kamu melangkah keluar stasiun tepat waktu.',
        en: 'The conductor logs the seat number on a carbon slip. You step into the evening right on schedule.',
      },
      deltas: { clarity: 5, vitality: 4 },
    },
  },
  {
    id: 'dl_family_business_debt',
    location: { id: 'Pesan Grup Keluarga · Malam', en: 'Family Chat · Night' },
    title: { id: 'Patungan Usaha Sepupu', en: 'Your Cousin’s Coffee Cart' },
    atmosphere: 'amber',
    prompt: {
      id: 'Sepupumu mengajakmu menaruh Rp 15 juta untuk modal kedai kopi kecilnya. Rencana bisnisnya masih kasar, tapi ia pernah menampungmu sebulan gratis saat kamu pertama kali cari kerja di Jakarta dulu.',
      en: 'Your cousin asks for Rp 15 million to back his small coffee stall. His spreadsheets are thin, yet he let you sleep on his couch rent-free for a month when you first arrived in Jakarta.',
    },
    optionA: {
      id: 'give_smaller_gift',
      label: { id: 'Beri Rp 5 juta sebagai hibah tulus tanpa harap balik — tolak jadi investor penuh', en: 'Give Rp 5 million as a no-strings gift — decline the full investor stake' },
      subtext: { id: 'Menghormati utang budi tanpa merusak silaturahmi kalau usahanya tersendat.', en: 'Honors past kindness without poisoning family ties if the stall struggles.' },
      impactHints: ['clarity', 'bond', 'fortune'],
      baseShare: 0.61,
      outcomeText: {
        id: 'Ia sempat kecewa sebentar, lalu tersenyum lega karena tidak merasa tercekik target keuntungan bulanan darimu.',
        en: 'Disappointed for a beat, then visibly relieved not to owe you monthly profit reports.',
      },
      deltas: { clarity: 10, bond: 8, fortune: -6 },
    },
    optionB: {
      id: 'invest_full_amount',
      label: { id: 'Taruh penuh Rp 15 juta — balas kebaikannya dengan kepercayaan penuh', en: 'Back the full Rp 15 million — repay old kindness with real faith' },
      subtext: { id: 'Tabungan menipis tajam; kalau ramai kalian tumbuh bareng, kalau sepi sulit dibahas saat Lebaran.', en: 'Deep savings dent; hard to bring up at holiday dinners if it stalls.' },
      impactHints: ['bond', 'fortune'],
      baseShare: 0.39,
      outcomeText: {
        id: 'Enam bulan pertama pasang-surut, tapi melihat semangatnya membuka gerobak setiap subuh membuatmu tidak menyesal pernah percaya padanya.',
        en: 'The first six months wobble, yet watching him open the cart every dawn keeps regret away.',
      },
      deltas: { bond: 14, fortune: -13 },
    },
  },
  {
    id: 'dl_midnight_truth',
    location: { id: 'Balkon Apartemen · 00.30', en: 'Balcony · 00:30' },
    title: { id: 'Rahasia Rekan Serumah', en: 'A Roommate’s Secret' },
    atmosphere: 'indigo',
    prompt: {
      id: 'Kamu tanpa sengaja melihat rekan satu tim yang sangat dekat denganmu sedang bersiap pindah ke kompetitor minggu depan—dan mengunduh daftar klien perusahaan. Kamu punya dua jam sebelum rapat serah terima.',
      en: 'You accidentally catch a close teammate preparing to jump to a competitor next week—while exporting the company client list. Two hours remain before handover.',
    },
    optionA: {
      id: 'warn_privately_first',
      label: { id: 'Tarik ia bicara empat mata: hapus file itu sekarang, atau kamu terpaksa melapor', en: 'Pull them aside privately: delete the export now, or you have to report it' },
      subtext: { id: 'Memberi jalan keluar bermartabat sebelum ia merusak hidupnya sendiri.', en: 'Offers a dignified off-ramp before they ruin their career.' },
      impactHints: ['clarity', 'bond'],
      baseShare: 0.67,
      outcomeText: {
        id: 'Wajahnya pucat, lalu ia menghapus berkas itu di depan matamu. Kalian tidak lagi sedekat dulu, tapi ia meninggalkan kantor tanpa catatan hukum.',
        en: 'They pale, then wipe the folder in front of you. You never stay quite as close, yet they leave with a clean record.',
      },
      deltas: { clarity: 13, bond: 4 },
    },
    optionB: {
      id: 'report_immediately',
      label: { id: 'Laporkan langsung ke keamanan data sesuai kontrak kerja', en: 'Report directly to security per your employment contract' },
      subtext: { id: 'Tepat secara aturan, tapi memutus pertemanan dua tahun dalam satu klik.', en: 'By the book; ends a two-year friendship in one ticket.' },
      impactHints: ['fortune', 'clarity', 'bond'],
      baseShare: 0.33,
      outcomeText: {
        id: 'Perusahaan mengamankan aksesnya dalam dua puluh menit. Meja di sebelahmu kosong sepanjang bulan dengan keheningan yang agak berat.',
        en: 'Security revokes their badge in twenty minutes. The desk beside yours sits conspicuously quiet all month.',
      },
      deltas: { fortune: 8, clarity: 6, bond: -12 },
    },
  },
  {
    id: 'dl_quiet_sabbatical',
    location: { id: 'Jendela Pagi · Awal Bulan', en: 'Morning Window · First of the Month' },
    title: { id: 'Cuti Tanpa Gaji Tiga Bulan', en: 'Three Months Unpaid' },
    atmosphere: 'sage',
    prompt: {
      id: 'Kantor menawarkan program cuti panjang tiga bulan tanpa gaji—kursimu tetap aman saat kembali, tapi tabunganmu bakal menyusut sepertiga. Kamu belum pernah benar-benar berhenti lebih dari lima hari selama enam tahun.',
      en: 'Work offers a rare three-month unpaid sabbatical—your chair stays safe, yet savings drop by a third. You haven’t stopped for more than five straight days in six years.',
    },
    optionA: {
      id: 'take_three_months',
      label: { id: 'Ambil tiga bulan itu — uang bisa dicari ulang, usia kepala tiga tidak', en: 'Take the three months — money returns, your early thirties don’t' },
      subtext: { id: 'Membuat grafik tabungan turun sebentar demi menyambung napas sepuluh tahun.', en: 'Dips the savings curve to buy back a decade of energy.' },
      impactHints: ['vitality', 'fortune'],
      baseShare: 0.58,
      outcomeText: {
        id: 'Bulan pertama kamu bingung mau ngapain; bulan ketiga kamu akhirnya ingat lagi rasa ingin tahu yang dulu hilang di tumpukan email.',
        en: 'Month one feels disorienting; by month three you remember what curiosity felt like before inbox zero.',
      },
      deltas: { vitality: 16, clarity: 8, fortune: -11 },
    },
    optionB: {
      id: 'keep_working_compound',
      label: { id: 'Tetap kerja — manfaatkan momentum untuk menyelesaikan target dana daruratmu', en: 'Stay on deck — finish locking your long-term financial base first' },
      subtext: { id: 'Aman di angka, berat di bahu.', en: 'Solid on paper, heavier on the shoulders.' },
      impactHints: ['fortune', 'vitality'],
      baseShare: 0.42,
      outcomeText: {
        id: 'Target tabunganmu tercapai dua bulan lebih cepat, walau setiap Senin pagi kini butuh dua gelas kopi untuk mulai bergerak.',
        en: 'You hit your savings goal two months early, though Mondays now require a second cup to clear the fog.',
      },
      deltas: { fortune: 13, vitality: -9 },
    },
  },
];

const DAILY_ENDINGS: Record<string, EndingDefinition> = {
  daily_compass: {
    id: 'daily_compass',
    code: 'DAILY-01',
    title: { id: 'Kompas yang Tenang', en: 'The Steady Compass' },
    archetype: { id: 'Penimbang Jernih', en: 'Clear-Eyed Arbiter' },
    archetypeSubtitle: {
      id: 'Kamu menghadapi lima dilema hari ini tanpa goyah oleh kepanikan sesaat.',
      en: 'You walked through today’s five crossroads without yielding to short-term panic.',
    },
    atmosphere: 'indigo',
    quote: {
      id: 'Kejernihan bukan tidak pernah ragu, melainkan tetap memilih dengan sadar di tengah ragu.',
      en: 'Clarity isn’t the absence of doubt—it is choosing steadily inside it.',
    },
    epilogue: [
      {
        id: 'Di antara ribuan pemain yang membuka tantangan tanggal ini, polamu menunjukkan ketenangan membaca konsekuensi jangka panjang.',
        en: 'Among players tackling today’s seeded sequence, your choices favored long-horizon judgment over quick exits.',
      },
    ],
    rarityFallback: 24.5,
    priority: 1,
    condition: { minStat: { clarity: 68 } },
    unlockHint: {
      id: 'Capai Kejernihan ≥ 68 dalam lima dilema harian.',
      en: 'Reach Clarity ≥ 68 across the five daily dilemmas.',
    },
  },
  daily_heart: {
    id: 'daily_heart',
    code: 'DAILY-02',
    title: { id: 'Tangan yang Terulur', en: 'The Open Hand' },
    archetype: { id: 'Penjaga Manusia', en: 'Keeper of People' },
    archetypeSubtitle: {
      id: 'Ketika angka dan manusia berbenturan hari ini, kamu hampir selalu memihak wajah yang ada di depanmu.',
      en: 'Whenever spreadsheets collided with people today, you leaned toward the human standing in front of you.',
    },
    atmosphere: 'amber',
    quote: {
      id: 'Aturan mudah ditulis di kertas; manusia jauh lebih rumit—dan jauh lebih berharga.',
      en: 'Rules fit neatly on paper; people are messier—and worth more.',
    },
    epilogue: [
      {
        id: 'Pilihanmu hari ini tidak selalu paling rapi di atas kertas, tapi meninggalkan kehangatan di setiap ruangan yang kamu lewati.',
        en: 'Your path today wasn’t always tidy on paper, yet it left every room slightly warmer.',
      },
    ],
    rarityFallback: 29.2,
    priority: 2,
    condition: { minStat: { bond: 68 } },
    unlockHint: {
      id: 'Capai Kedekatan ≥ 68 dalam lima dilema harian.',
      en: 'Reach Bonds ≥ 68 across the five daily dilemmas.',
    },
  },
  daily_pragmatist: {
    id: 'daily_pragmatist',
    code: 'DAILY-03',
    title: { id: 'Kalkulator Dingin', en: 'The Quiet Strategist' },
    archetype: { id: 'Penjaga Benteng', en: 'Guardian of Margins' },
    archetypeSubtitle: {
      id: 'Kamu menjaga posisi dan sumber dayamu tetap utuh di bawah tekanan hari ini.',
      en: 'You protected your footing and resources under every pressure today threw at you.',
    },
    atmosphere: 'obsidian',
    quote: {
      id: 'Bertahan hidup bukan sikap egois; itu syarat agar esok masih sanggup menolong.',
      en: 'Protecting your margin isn’t cruelty; it’s how you stay standing tomorrow.',
    },
    epilogue: [
      {
        id: 'Kamu keluar dari lima persimpangan hari ini dengan posisi paling kuat—tahu persis batas mana yang tidak boleh ditembus.',
        en: 'You step out of today’s five crossroads on solid footing, fully aware of every trade-off.',
      },
    ],
    rarityFallback: 21.8,
    priority: 3,
    condition: { minStat: { fortune: 66 } },
    unlockHint: {
      id: 'Capai Kemandirian ≥ 66 dalam lima dilema harian.',
      en: 'Reach Fortune ≥ 66 across the five daily dilemmas.',
    },
  },
  daily_balanced: {
    id: 'daily_balanced',
    code: 'DAILY-04',
    title: { id: 'Langkah yang Seimbang', en: 'Level Footing' },
    archetype: { id: 'Pejalan Harian', en: 'Everyday Walker' },
    archetypeSubtitle: {
      id: 'Tidak ekstrem ke satu sisi—kamu menimbang tiap situasi hari ini sesuai konteksnya.',
      en: 'Never dogmatic—you read each of today’s five dilemmas on its own terms.',
    },
    atmosphere: 'sage',
    quote: {
      id: 'Hidup jarang menuntut pahlawan; lebih sering menuntut orang yang mau berpikir dua detik lebih lama.',
      en: 'Life rarely asks for heroes—usually just someone willing to pause two seconds longer.',
    },
    epilogue: [
      {
        id: 'Lima dilema harian selesai. Kembali besok untuk urutan persimpangan baru yang disinkronkan dengan tanggal.',
        en: 'Five daily dilemmas complete. Return tomorrow for a fresh date-seeded sequence.',
      },
    ],
    rarityFallback: 24.5,
    priority: 4,
    unlockHint: {
      id: 'Selesaikan lima dilema harian dengan profil seimbang.',
      en: 'Finish the five daily dilemmas in quiet balance.',
    },
  },
};

/**
 * Deterministically builds a 5-turn Daily Seeded Dilemma scenario keyed to YYYY-MM-DD.
 * Every player worldwide gets the exact same 5 dilemmas in the same order on that date.
 */
export function buildDailyScenario(dateSeed: string = getTodayDateSeed()): Scenario {
  const picked = seededShuffle(DAILY_POOL, `daily-gauntlet::${dateSeed}`).slice(0, 5);
  const nodes: Record<string, StoryNode> = {};

  picked.forEach((bp, idx) => {
    const nodeId = `daily_${idx + 1}_${bp.id}`;
    const nextNodeId =
      idx === picked.length - 1
        ? 'RESOLVE_ENDING'
        : `daily_${idx + 2}_${picked[idx + 1].id}`;

    nodes[nodeId] = {
      id: nodeId,
      act: idx + 1,
      chapter: {
        id: `Dilema ${idx + 1} / ${picked.length} · ${dateSeed}`,
        en: `Dilemma ${idx + 1} / ${picked.length} · ${dateSeed}`,
      },
      location: bp.location,
      title: bp.title,
      atmosphere: bp.atmosphere,
      paragraphs: [bp.prompt],
      allowGhostEcho: idx === 0 || idx === 4,
      ...(bp.timed
        ? {
            timerSeconds: 18,
            timeoutOutcome: {
              narrative: {
                id: 'Waktu habis sebelum kamu menekan pilihan. Keraguan membuat situasi berjalan sendiri tanpa kendalimu.',
                en: 'The clock expires before you decide. Indecision hands the outcome to circumstance.',
              },
              statDeltas: { clarity: -6, vitality: -4 },
              nextNodeId,
            },
          }
        : {}),
      choices: [
        {
          id: bp.optionA.id,
          label: bp.optionA.label,
          subtext: bp.optionA.subtext,
          impactHints: bp.optionA.impactHints,
          isPivotal: true,
          baseCommunityShare: bp.optionA.baseShare,
          outcome: {
            narrative: bp.optionA.outcomeText,
            statDeltas: bp.optionA.deltas,
            nextNodeId,
          },
        },
        {
          id: bp.optionB.id,
          label: bp.optionB.label,
          subtext: bp.optionB.subtext,
          impactHints: bp.optionB.impactHints,
          isPivotal: true,
          baseCommunityShare: bp.optionB.baseShare,
          outcome: {
            narrative: bp.optionB.outcomeText,
            statDeltas: bp.optionB.deltas,
            nextNodeId,
          },
        },
      ],
    };
  });

  return {
    id: `daily-${dateSeed}`,
    mode: 'daily',
    title: {
      id: `Dilema Harian · ${dateSeed}`,
      en: `Daily Dilemma · ${dateSeed}`,
    },
    subtitle: {
      id: '5 persimpangan serentak untuk seluruh pemain hari ini',
      en: '5 shared dilemmas synchronized to today’s date worldwide',
    },
    tagline: {
      id: 'Satu urutan yang sama untuk semua orang hari ini. Bandingkan persentase pilihanmu dengan pemain lain dan tantang temanmu.',
      en: 'One identical sequence for everyone today. See live community percentages on every choice and challenge a friend.',
    },
    durationLabel: { id: '3 Menit · 5 Dilema', en: '3 Min · 5 Dilemmas' },
    twistLabel: {
      id: `Seed Deterministik: ${dateSeed}`,
      en: `Deterministic Seed: ${dateSeed}`,
    },
    atmosphere: 'indigo',
    initialStats: { vitality: 50, clarity: 50, bond: 50, fortune: 50 },
    startNodeId: `daily_1_${picked[0].id}`,
    nodes,
    endings: DAILY_ENDINGS,
  };
}
