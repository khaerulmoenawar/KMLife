import { LocalizedText } from '@/types/story';

export interface QuizQuestion {
  id: string;
  sender?: string; // used by Family Group Chat Hoax Checker
  prompt: LocalizedText;
  options: [LocalizedText, LocalizedText, LocalizedText, LocalizedText];
  correctIndex: number;
  explanation: LocalizedText;
}

export const TRIVIA_17AN_QUESTIONS: QuizQuestion[] = [
  {
    id: 't17_1',
    prompt: { id: 'Di jalan mana naskah Proklamasi Kemerdekaan RI 17 Agustus 1945 dibacakan?', en: 'On which Jakarta street was Indonesia’s 1945 Proclamation read?' },
    options: [
      { id: 'Jl. Pegangsaan Timur No. 56', en: 'Jl. Pegangsaan Timur No. 56' },
      { id: 'Jl. Medan Merdeka Barat No. 1', en: 'Jl. Medan Merdeka Barat No. 1' },
      { id: 'Jl. Diponegoro No. 17', en: 'Jl. Diponegoro No. 17' },
      { id: 'Jl. Thamrin No. 45', en: 'Jl. Thamrin No. 45' },
    ],
    correctIndex: 0,
    explanation: { id: 'Dibacakan di halaman rumah Bung Karno, Jl. Pegangsaan Timur No. 56.', en: 'It was read at Sukarno’s residence at Jl. Pegangsaan Timur No. 56.' },
  },
  {
    id: 't17_2',
    prompt: { id: 'Siapa tokoh yang mengetik naskah Proklamasi dengan rapi sebelum ditandatangani?', en: 'Who typed the final Indonesian Proclamation text before it was signed?' },
    options: [
      { id: 'Ahmad Soebardjo', en: 'Ahmad Soebardjo' },
      { id: 'Sayuti Melik', en: 'Sayuti Melik' },
      { id: 'Wikana', en: 'Wikana' },
      { id: 'Latief Hendraningrat', en: 'Latief Hendraningrat' },
    ],
    correctIndex: 1,
    explanation: { id: 'Sayuti Melik mengetik naskah dengan beberapa penyempurnaan redaksi.', en: 'Sayuti Melik typed the final manuscript on a borrowed typewriter.' },
  },
  {
    id: 't17_3',
    prompt: { id: 'Siapa pencipta lagu kebangsaan Indonesia Raya?', en: 'Who composed the Indonesian national anthem “Indonesia Raya”?' },
    options: [
      { id: 'Ismail Marzuki', en: 'Ismail Marzuki' },
      { id: 'Kusbini', en: 'Kusbini' },
      { id: 'W.R. Supratman', en: 'W.R. Supratman' },
      { id: 'Ibu Sud', en: 'Ibu Sud' },
    ],
    correctIndex: 2,
    explanation: { id: 'W.R. Supratman memperdengarkannya pertama kali pada Sumpah Pemuda 1928.', en: 'W.R. Supratman first performed it on violin at the 1928 Youth Pledge.' },
  },
  {
    id: 't17_4',
    prompt: { id: 'Tanggal berapakah Hari Sumpah Pemuda diperingati setiap tahun?', en: 'On which date is Indonesia’s Youth Pledge Day observed?' },
    options: [
      { id: '20 Mei', en: 'May 20' },
      { id: '1 Juni', en: 'June 1' },
      { id: '28 Oktober', en: 'October 28' },
      { id: '10 November', en: 'November 10' },
    ],
    correctIndex: 2,
    explanation: { id: 'Sumpah Pemuda diikrarkan pada 28 Oktober 1928 di Batavia.', en: 'The Youth Pledge was declared on October 28, 1928.' },
  },
];

export const TKA_EXAM_QUESTIONS: QuizQuestion[] = [
  {
    id: 'tka_1',
    prompt: { id: 'Jika 3x - 7 = 20, berapakah nilai dari 2x + 5?', en: 'If 3x - 7 = 20, what is the value of 2x + 5?' },
    options: [
      { id: '19', en: '19' },
      { id: '23', en: '23' },
      { id: '25', en: '25' },
      { id: '27', en: '27' },
    ],
    correctIndex: 1,
    explanation: { id: '3x = 27 maka x = 9, sehingga 2(9) + 5 = 23.', en: '3x = 27 gives x = 9, so 2(9) + 5 = 23.' },
  },
  {
    id: 'tka_2',
    prompt: { id: 'Sebuah kereta melaju 72 km/jam selama 2 jam 30 menit. Berapa jarak yang ditempuh?', en: 'A train travels at 72 km/h for 2 hours 30 minutes. What distance does it cover?' },
    options: [
      { id: '144 km', en: '144 km' },
      { id: '162 km', en: '162 km' },
      { id: '180 km', en: '180 km' },
      { id: '196 km', en: '196 km' },
    ],
    correctIndex: 2,
    explanation: { id: '72 × 2,5 jam = 180 km.', en: '72 × 2.5 hours = 180 km.' },
  },
  {
    id: 'tka_3',
    prompt: { id: 'Kalimat manakah yang menggunakan ejaan baku bahasa Indonesia?', en: 'Which sentence uses standard Indonesian spelling correctly?' },
    options: [
      { id: 'Dia membeli obat di apotik dekat rumah.', en: 'Dia membeli obat di apotik dekat rumah.' },
      { id: 'Jadwal praktek dokter dimulai pukul lima.', en: 'Jadwal praktek dokter dimulai pukul lima.' },
      { id: 'Kita harus mengantisipasi risiko sejak awal.', en: 'Kita harus mengantisipasi risiko sejak awal.' },
      { id: 'Analisa data itu sudah diselesaikan kemarin.', en: 'Analisa data itu sudah diselesaikan kemarin.' },
    ],
    correctIndex: 2,
    explanation: { id: 'Kata baku adalah "risiko", sedangkan yang tepat lainnya: apotek, praktik, analisis.', en: '"Risiko" is standard; the others should be apotek, praktik, and analisis.' },
  },
  {
    id: 'tka_4',
    prompt: { id: 'Organel sel yang berperan utama dalam menghasilkan energi (ATP) adalah…', en: 'Which cell organelle is primarily responsible for producing cellular energy (ATP)?' },
    options: [
      { id: 'Ribosom', en: 'Ribosome' },
      { id: 'Mitokondria', en: 'Mitochondria' },
      { id: 'Lisosom', en: 'Lysosome' },
      { id: 'Vakuola', en: 'Vacuole' },
    ],
    correctIndex: 1,
    explanation: { id: 'Mitokondria menjalankan respirasi seluler untuk menghasilkan ATP.', en: 'Mitochondria run cellular respiration to generate ATP.' },
  },
  {
    id: 'tka_5',
    prompt: { id: 'Lanjutkan pola deret angka berikut: 3, 6, 12, 24, 48, …', en: 'Continue the sequence: 3, 6, 12, 24, 48, …' },
    options: [
      { id: '72', en: '72' },
      { id: '84', en: '84' },
      { id: '96', en: '96' },
      { id: '108', en: '108' },
    ],
    correctIndex: 2,
    explanation: { id: 'Setiap suku dikali dua: 48 × 2 = 96.', en: 'Each term doubles: 48 × 2 = 96.' },
  },
];

export const SIM_THEORY_QUESTIONS: QuizQuestion[] = [
  {
    id: 'sim_1',
    prompt: { id: 'Rambu lingkaran biru dengan panah putih lurus ke atas berarti…', en: 'A blue circular road sign with a white straight-up arrow means…' },
    options: [
      { id: 'Dilarang lurus', en: 'No straight ahead' },
      { id: 'Wajib mengikuti arah lurus', en: 'Mandatory straight ahead only' },
      { id: 'Jalan dua arah di depan', en: 'Two-way traffic ahead' },
      { id: 'Boleh putar balik', en: 'U-turn permitted' },
    ],
    correctIndex: 1,
    explanation: { id: 'Rambu berwarna dasar biru adalah rambu perintah wajib.', en: 'Blue circular signs indicate mandatory directions.' },
  },
  {
    id: 'sim_2',
    prompt: { id: 'Saat melihat garis marka jalan putih utuh (tidak terputus) di tengah jalan, pengendara…', en: 'When you see a solid continuous white center line on the road, you must…' },
    options: [
      { id: 'Boleh mendahului jika jalan sepi', en: 'Overtake if the lane looks clear' },
      { id: 'Dilarang melintasi garis untuk mendahului', en: 'Never cross the line to overtake' },
      { id: 'Harus berhenti penuh', en: 'Come to a full stop' },
      { id: 'Wajib menyalakan lampu hazard', en: 'Turn on hazard lights' },
    ],
    correctIndex: 1,
    explanation: { id: 'Garis putih utuh melarang kendaraan melintasi lajur berlawanan.', en: 'A solid continuous line prohibits crossing to overtake.' },
  },
  {
    id: 'sim_3',
    prompt: { id: 'Kapan lampu hazard (sein ganda) sebenarnya boleh dinyalakan di jalan raya?', en: 'When should hazard lights actually be turned on while driving?' },
    options: [
      { id: 'Saat hujan deras di jalan tol', en: 'While cruising in heavy rain on a highway' },
      { id: 'Saat ingin jalan lurus di perempatan', en: 'When going straight through an intersection' },
      { id: 'Saat kendaraan darurat / mogok berhenti di bahu jalan', en: 'When stopped in an emergency or breakdown' },
      { id: 'Saat konvoi bersama rombongan', en: 'When driving in a group convoy' },
    ],
    correctIndex: 2,
    explanation: { id: 'Lampu hazard hanya untuk kondisi darurat/berhenti, bukan saat berjalan di hujan.', en: 'Hazard lights are strictly for emergencies/stopped vehicles, not moving in rain.' },
  },
  {
    id: 'sim_4',
    prompt: { id: 'Di persimpangan tanpa lampu lalu lintas, siapa yang berhak didahulukan?', en: 'At an unsignalized intersection, which vehicle has top right-of-way?' },
    options: [
      { id: 'Kendaraan paling besar', en: 'The largest vehicle' },
      { id: 'Kendaraan darurat (pemadam / ambulans) & pejalan kaki di zebra cross', en: 'Emergency vehicles (fire/ambulance) & pedestrians on crosswalks' },
      { id: 'Kendaraan yang membunyikan klakson duluan', en: 'Whoever honks first' },
      { id: 'Kendaraan yang melaju paling cepat', en: 'The fastest approaching car' },
    ],
    correctIndex: 1,
    explanation: { id: 'UU LLAJ memprioritaskan pemadam kebakaran, ambulans, dan keselamatan pejalan kaki.', en: 'Traffic law prioritizes fire trucks, ambulances, and pedestrians.' },
  },
  {
    id: 'sim_5',
    prompt: { id: 'Berapa jarak aman minimal ideal mengikuti kendaraan di depan dalam kondisi normal?', en: 'What is the safest standard following-distance rule in normal conditions?' },
    options: [
      { id: 'Menempel 1 meter agar tidak disalip', en: 'Tailgate within 1 meter so nobody cuts in' },
      { id: 'Aturan minimal 3 detik jarak reaksi', en: 'At least the 3-second reaction rule' },
      { id: 'Setengah panjang mobil', en: 'Half a car length' },
      { id: 'Tidak perlu jarak di dalam kota', en: 'No distance needed inside the city' },
    ],
    correctIndex: 1,
    explanation: { id: 'Aturan 3 detik memberi ruang reaksi aman saat pengereman mendadak.', en: 'The 3-second gap gives safe braking distance during sudden stops.' },
  },
];

export const THESIS_DEFENSE_QUESTIONS: QuizQuestion[] = [
  {
    id: 'th_1',
    prompt: { id: 'Penguji 1: "Mengapa sampel penelitianmu menggunakan metode ini dan bukan survei acak penuh?"', en: 'Examiner 1: "Why did you choose this sampling design instead of full random polling?"' },
    options: [
      { id: 'Karena lebih cepat dikerjakan semalam sebelum tenggat.', en: 'Because it was faster the night before the deadline.' },
      { id: 'Untuk menjaga fokus populasi target sesuai batasan masalah bab satu.', en: 'To keep focus strictly on the target population defined in Chapter 1.' },
      { id: 'Saya hanya mengikuti format skripsi kakak tingkat.', en: 'I simply copied an older senior’s template.' },
      { id: 'Sebenarnya sama saja, tidak ada bedanya.', en: 'Honestly there is no difference at all.' },
    ],
    correctIndex: 1,
    explanation: { id: 'Menautkan metode ke rumusan & batasan masalah menunjukkan penguasaan metodologi.', en: 'Connecting methodology to scope & research questions proves rigor.' },
  },
  {
    id: 'th_2',
    prompt: { id: 'Penguji 2: "Di Bab 4 ada satu data anomali yang menyimpang jauh. Apa penjelasanmu?"', en: 'Examiner 2: "Chapter 4 shows a sharp outlier. How do you account for it?"' },
    options: [
      { id: 'Akan saya hapus saja nanti supaya grafiknya mulus.', en: 'I will delete that point later so the chart looks smooth.' },
      { id: 'Anomali itu mencerminkan kasus ekstrem lapangan dan sudah dibahas di keterbatasan riset.', en: 'It reflects a real field edge case and is documented under study limitations.' },
      { id: 'Mungkin Excel-nya salah hitung, Pak.', en: 'Excel probably miscalculated it, Sir.' },
      { id: 'Saya belum sempat membaca tabel itu.', en: 'I haven’t read that table yet.' },
    ],
    correctIndex: 1,
    explanation: { id: 'Integritas riset berarti menjelaskan anomali secara transparan, bukan menghapusnya.', en: 'Academic integrity requires explaining outliers honestly, never deleting them.' },
  },
  {
    id: 'th_3',
    prompt: { id: 'Ketua Sidang: "Apa kontribusi paling praktis dari skripsimu jika diterapkan tahun depan?"', en: 'Chair: "What is the most practical takeaway if applied next year?"' },
    options: [
      { id: 'Minimal bisa menjadi syarat kelulusan saya semester ini.', en: 'At minimum it lets me graduate this semester.' },
      { id: 'Memberi kerangka evaluasi terukur yang bisa langsung diuji coba di skala kecil.', en: 'Provides a measurable evaluation framework ready for a small pilot.' },
      { id: 'Mengubah seluruh sistem nasional dalam sebulan.', en: 'Overhauls the entire national system in one month.' },
      { id: 'Belum terpikir, fokus saya hanya teori.', en: 'No idea—it is purely theoretical.' },
    ],
    correctIndex: 1,
    explanation: { id: 'Rekomendasi realistis dan terukur selalu memikat dewan penguji.', en: 'Grounded, testable recommendations impress any thesis panel.' },
  },
];

export const PSYCHOTEST_QUESTIONS: QuizQuestion[] = [
  {
    id: 'psy_1',
    prompt: { id: 'Rekan satu tim terlambat mengirim bagian laporannya dua jam sebelum rapat klien. Langkah pertamamu?', en: 'A teammate is late sending their slides two hours before a client pitch. First move?' },
    options: [
      { id: 'Langsung tulis email keluhan dan CC seluruh direksi.', en: 'Fire off a complaint email CC-ing upper management.' },
      { id: 'Hubungi cepat untuk cek hambatan, bantu bagian kritis, lalu evaluasi setelah rapat.', en: 'Check in immediately, unblock the critical slide, then debrief calmly after.' },
      { id: 'Biarkan kosong agar klien tahu siapa yang salah.', en: 'Leave their section blank so everyone sees who failed.' },
      { id: 'Batalkan rapat sepihak tanpa memberi tahu manajer.', en: 'Cancel the meeting unilaterally.' },
    ],
    correctIndex: 1,
    explanation: { id: 'Kolaborasi solutif di bawah tekanan adalah indikator kuat kematangan kerja.', en: 'Solution-focused teamwork under pressure scores highest in recruitment.' },
  },
  {
    id: 'psy_2',
    prompt: { id: 'Deret logika: A, C, F, J, O, … huruf berikutnya adalah?', en: 'Logic sequence: A, C, F, J, O, … what comes next?' },
    options: [
      { id: 'S', en: 'S' },
      { id: 'T', en: 'T' },
      { id: 'U', en: 'U' },
      { id: 'V', en: 'V' },
    ],
    correctIndex: 2,
    explanation: { id: 'Loncatan huruf bertambah +2, +3, +4, +5, lalu +6: O(15) + 6 = U(21).', en: 'Gaps grow by +2, +3, +4, +5, then +6: O(15) + 6 = U(21).' },
  },
  {
    id: 'psy_3',
    prompt: { id: 'Kamu menerima dua tugas mendesak bersamaan dari dua atasan berbeda. Bagaimana sikapmu?', en: 'Two different managers hand you urgent tasks at the same time. How do you handle it?' },
    options: [
      { id: 'Iya-kan keduanya diam-diam lalu lembur sampai sakit.', en: 'Say yes silently to both and burn out overnight.' },
      { id: 'Sampaikan estimasi waktu secara transparan dan minta penyelarasan prioritas.', en: 'Share realistic timelines transparently and align priorities together.' },
      { id: 'Kerjakan yang lebih kamu sukai saja.', en: 'Only do whichever one looks more fun.' },
      { id: 'Abaikan salah satunya sampai ditagih minggu depan.', en: 'Ignore one until someone chases next week.' },
    ],
    correctIndex: 1,
    explanation: { id: 'Komunikasi ekspektasi sejak awal mencegah miskomunikasi fatal.', en: 'Proactive priority alignment signals strong ownership.' },
  },
];

export const FINANCIAL_QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'fin_1',
    prompt: { id: 'Akun media sosial menjanjikan "titip dana cuan pasti 25% per bulan tanpa risiko". Apa tindakan paling tepat?', en: 'An online group promises "guaranteed 25% monthly returns with zero risk". Smartest move?' },
    options: [
      { id: 'Coba masuk sedikit dulu mumpung masih awal.', en: 'Try a small amount early before it closes.' },
      { id: 'Tolak tegas — imbal hasil tetap setinggi itu tanpa risiko adalah ciri skema ponzi.', en: 'Refuse immediately — high fixed risk-free returns are a classic Ponzi red flag.' },
      { id: 'Pinjam paylater agar modal lebih besar.', en: 'Use paylater credit to scale faster.' },
      { id: 'Bagikan ke grup keluarga agar ikut untung.', en: 'Forward it to the family group chat.' },
    ],
    correctIndex: 1,
    explanation: { id: 'Prinsip 2L OJK: Legal dan Logis. Tidak ada investasi legal yang menjamin 25%/bulan bebas risiko.', en: 'No legitimate investment guarantees 25% monthly risk-free returns.' },
  },
  {
    id: 'fin_2',
    prompt: { id: 'Berapa ukuran dana darurat sehat yang dianjurkan bagi pekerja lajang?', en: 'What is the recommended healthy emergency fund size for a single earner?' },
    options: [
      { id: 'Cukup Rp 500 ribu di dompet digital', en: 'Just Rp 500k in an e-wallet' },
      { id: '3 hingga 6 kali pengeluaran rutin bulanan di instrumen likuid', en: '3 to 6 months of essential expenses in liquid savings' },
      { id: 'Semua uang ditaruh di koin kripto spekulatif', en: '100% parked in volatile meme coins' },
      { id: 'Limit kartu kredit dianggap dana darurat', en: 'Counting a credit card limit as emergency cash' },
    ],
    correctIndex: 1,
    explanation: { id: 'Dana darurat 3–6× pengeluaran di tabungan/RDPU mencegah terjerat utang darurat.', en: '3–6× monthly expenses in cash/RDPU shields you from predatory debt.' },
  },
  {
    id: 'fin_3',
    prompt: { id: 'Batas rasio cicilan utang sehat (KPR/kendaraan/kartu) dibanding penghasilan bulanan maksimal adalah…', en: 'What is the recommended maximum healthy debt-service ratio against monthly income?' },
    options: [
      { id: 'Maksimal 30% dari penghasilan bulanan', en: 'Maximum 30% of monthly income' },
      { id: '65% selama masih bisa makan', en: '65% as long as you can buy groceries' },
      { id: '80% kalau ada paylater cadangan', en: '80% if you keep backup paylater accounts' },
      { id: 'Tidak ada batas selama gaji naik tiap tahun', en: 'No limit as long as salary grows' },
    ],
    correctIndex: 0,
    explanation: { id: 'Menjaga total cicilan di bawah 30% membuat arus kas aman saat terjadi guncangan.', en: 'Keeping total debt payments under 30% protects cashflow during shocks.' },
  },
];

export const HOAX_CHECKER_QUESTIONS: QuizQuestion[] = [
  {
    id: 'hx_1',
    sender: 'Om Bambang (Forwarded many times)',
    prompt: {
      id: '"BREAKING!! Banjir setinggi atap melanda pusat kota pagi ini! [Foto buram 2013 tanpa tanggal] Tolong sebarkan sekarang ke semua grup!"',
      en: '"BREAKING!! Roof-high flood hits downtown this morning! [Blurry 2013 photo, no date] Forward to every group NOW!"',
    },
    options: [
      { id: 'Langsung teruskan ke grup kantor supaya semua waspada', en: 'Forward immediately to the office group' },
      { id: 'Cek tanggal, sumber resmi BMKG/BPBD, dan tahan jari untuk tidak meneruskan', en: 'Verify date & official agency feeds first; do not forward' },
      { id: 'Balas "Amin" lalu bagikan ke status', en: 'Reply "Amen" and repost to Status' },
      { id: 'Beli perahu karet online detik ini juga', en: 'Panic-buy an inflatable raft immediately' },
    ],
    correctIndex: 1,
    explanation: { id: 'Foto bencana lama tanpa tanggal dan seruan panik adalah ciri khas misinformasi daur ulang.', en: 'Recycled disaster photos with urgent "forward now" language are classic hoaxes.' },
  },
  {
    id: 'hx_2',
    sender: 'Nomor Tidak Dikenal · Kurir Paket',
    prompt: {
      id: '"Paket Anda tertahan di bea cukai. Unduh file `Resi_Resmi_Paket.apk` dan masukkan PIN m-Banking untuk biaya Rp 15.000."',
      en: '"Your parcel is held at customs. Install `Parcel_Receipt.apk` and enter your mobile banking PIN to pay Rp 15,000."',
    },
    options: [
      { id: 'Unduh APK-nya, cuma Rp 15.000 kok', en: 'Install the APK—it is only Rp 15,000' },
      { id: 'Blokir nomor & peringatkan keluarga: file .apk dari chat adalah malware pencuri OTP!', en: 'Block & warn family: random .apk files in chat are OTP-stealing malware!' },
      { id: 'Kirim foto KTP supaya kurir percaya', en: 'Send a photo of your ID card to verify' },
      { id: 'Klik dulu lalu hapus setelah dibuka', en: 'Open it briefly then delete it' },
    ],
    correctIndex: 1,
    explanation: { id: 'Modus sniffing file .apk mencuri SMS OTP dan menguras rekening dalam hitungan menit.', en: 'Malicious .apk files hijack SMS OTPs and drain bank accounts in minutes.' },
  },
  {
    id: 'hx_3',
    sender: 'Tante Rini · Grup Keluarga Besar',
    prompt: {
      id: '"Katanya dokter senior di voice note ini, minum air garam mendidih tiap pagi menyembuhkan semua penyakit ginjal. Nggak perlu obat lagi!"',
      en: '"A voice note says drinking boiling salt water every morning cures all kidney disease—stop taking prescriptions!"',
    },
    options: [
      { id: 'Sampaikan dengan sopan agar cek sumber dokter asli & jangan hentikan obat medis', en: 'Reply gently advising to consult a real doctor and never stop medication' },
      { id: 'Ikut mencoba resep itu besok pagi', en: 'Try the salt-water recipe tomorrow morning' },
      { id: 'Kirim ulang voice note-nya ke grup RT', en: 'Forward the voice note to the neighborhood group' },
      { id: 'Berdebat kasar hingga keluar dari grup keluarga', en: 'Start a heated argument and rage-quit the group' },
    ],
    correctIndex: 0,
    explanation: { id: 'Koreksi yang hangat namun tegas menyelamatkan kerabat dari hoaks kesehatan berbahaya.', en: 'Calm, respectful fact-checking protects loved ones from dangerous health hoaxes.' },
  },
];

export const LPDP_INTERVIEW_QUESTIONS: QuizQuestion[] = [
  {
    id: 'lpdp_1',
    prompt: { id: 'Panelis 1: "Mengapa kamu harus kuliah di kampus tujuan ini, bukan belajar mandiri di Indonesia?"', en: 'Panelist 1: "Why must you study at this specific overseas university instead of learning locally?"' },
    options: [
      { id: 'Karena saya ingin merasakan salju dan jalan-jalan ke Eropa.', en: 'Because I want to see snow and tour Europe.' },
      { id: 'Laboratorium riset dan kurikulum spesifik di sana mengisi celah keahlian yang belum tersedia di sini.', en: 'Its specialized lab and curriculum directly fill a technical gap missing at home.' },
      { id: 'Semua teman kantor saya mendaftar, jadi saya ikut.', en: 'All my coworkers applied so I joined too.' },
      { id: 'Gelar luar negeri lebih keren di bio media sosial.', en: 'An overseas degree looks cooler in my bio.' },
    ],
    correctIndex: 1,
    explanation: { id: 'Kesesuaian riset dan celah kompetensi nasional adalah poin utama seleksi beasiswa.', en: 'Specific academic fit tied to domestic impact is the heart of fellowship review.' },
  },
  {
    id: 'lpdp_2',
    prompt: { id: 'Panelis 2: "Apa rencana kontribusi nyatamu dalam 3 tahun pertama setelah pulang ke Indonesia?"', en: 'Panelist 2: "What is your concrete contribution plan within 3 years of returning home?"' },
    options: [
      { id: 'Membangun standar pelatihan lokal dan menerapkan sistem terukur bersama instansi/industri.', en: 'Build local training standards and deploy measurable systems with local institutions.' },
      { id: 'Lihat nanti saja sesuai lowongan yang gajinya paling besar.', en: 'Wait and see whichever job pays the highest.' },
      { id: 'Saya berencana menetap permanen di luar negeri.', en: 'I plan to stay abroad permanently.' },
      { id: 'Saya ingin membuat pidato inspiratif keliling kampus.', en: 'Tour campuses giving motivational speeches.' },
    ],
    correctIndex: 0,
    explanation: { id: 'Rencana pulang yang spesifik, terukur, dan relevan menjadi pembeda awardee.', en: 'Concrete, measurable return plans separate strong awardees from vague ones.' },
  },
  {
    id: 'lpdp_3',
    prompt: { id: 'Panelis 3: "Ceritakan satu kegagalan terbesar yang pernah kamu alami dan apa yang berubah setelahnya."', en: 'Panelist 3: "Tell us about a real failure and what concretely changed afterward."' },
    options: [
      { id: 'Saya tidak pernah gagal; kelemahan saya cuma terlalu perfeksionis.', en: 'I have never failed; my only weakness is being too perfectionist.' },
      { id: 'Proyek pertama saya meleset karena kurang validasi lapangan; sejak itu saya selalu mulai dari riset pengguna.', en: 'My first project missed because I skipped field validation; now I prototype with users first.' },
      { id: 'Kegagalan saya selalu karena rekan tim yang tidak kompak.', en: 'Every failure was my teammates’ fault.' },
      { id: 'Lebih baik kita bahas prestasi saya saja, Pak.', en: 'Let’s just focus on my awards instead.' },
    ],
    correctIndex: 1,
    explanation: { id: 'Refleksi jujur atas kegagalan menunjukkan kedewasaan dan ketangguhan studi.', en: 'Honest self-reflection demonstrates maturity and academic resilience.' },
  },
];

export const CHILD_MATH_QUESTIONS: QuizQuestion[] = [
  {
    id: 'cm_1',
    prompt: { id: 'Anakmu bingung PR pecahan: "Pa/Ma, 3/4 + 1/2 hasilnya berapa ya?"', en: 'Your child asks on fraction homework: "What is 3/4 + 1/2?"' },
    options: [
      { id: '4/6', en: '4/6' },
      { id: '5/4 (atau 1¼)', en: '5/4 (or 1¼)' },
      { id: '4/4 (atau 1)', en: '4/4 (or 1)' },
      { id: '3/6', en: '3/6' },
    ],
    correctIndex: 1,
    explanation: { id: 'Samakan penyebut: 3/4 + 2/4 = 5/4 = 1¼.', en: 'Common denominator: 3/4 + 2/4 = 5/4 = 1¼.' },
  },
  {
    id: 'cm_2',
    prompt: { id: 'Soal cerita: "Taman persegi panjang punya panjang 12 m dan lebar 8 m. Berapa kelilingnya?"', en: 'Word problem: "A rectangular yard is 12 m long and 8 m wide. What is its perimeter?"' },
    options: [
      { id: '20 meter', en: '20 meters' },
      { id: '40 meter', en: '40 meters' },
      { id: '96 meter', en: '96 meters' },
      { id: '48 meter', en: '48 meters' },
    ],
    correctIndex: 1,
    explanation: { id: 'Keliling = 2 × (12 + 8) = 40 meter (96 m² adalah luasnya).', en: 'Perimeter = 2 × (12 + 8) = 40 m (96 m² is the area).' },
  },
  {
    id: 'cm_3',
    prompt: { id: '"Sebuah buku Rp 80.000 sedang diskon 25%. Berapa uang yang harus dibayar?"', en: '"An Rp 80,000 book is 25% off. How much do we pay?"' },
    options: [
      { id: 'Rp 55.000', en: 'Rp 55,000' },
      { id: 'Rp 60.000', en: 'Rp 60,000' },
      { id: 'Rp 65.000', en: 'Rp 65,000' },
      { id: 'Rp 70.000', en: 'Rp 70,000' },
    ],
    correctIndex: 1,
    explanation: { id: 'Diskon 25% × 80.000 = 20.000, jadi bayar Rp 60.000.', en: '25% of 80,000 is 20,000, leaving Rp 60,000.' },
  },
];

export const PRO_CERT_BANKS: Record<'toefl' | 'brevet_tax' | 'cloud_cert' | 'project_mgmt', QuizQuestion[]> = {
  toefl: [
    {
      id: 'toefl_1',
      prompt: { id: 'Choose the grammatically correct completion: "Not only ____ the deadline, but she also reduced costs by 15%."', en: 'Choose the grammatically correct completion: "Not only ____ the deadline, but she also reduced costs by 15%."' },
      options: [
        { id: 'she met', en: 'she met' },
        { id: 'did she meet', en: 'did she meet' },
        { id: 'she did meet', en: 'she did meet' },
        { id: 'was she meet', en: 'was she meet' },
      ],
      correctIndex: 1,
      explanation: { id: 'Inversi wajib setelah "Not only" di awal kalimat: "did she meet".', en: 'Negative adverbial inversion requires "did she meet".' },
    },
    {
      id: 'toefl_2',
      prompt: { id: 'Which word is closest in meaning to "mitigate" in "steps to mitigate supply risks"?', en: 'Which word is closest in meaning to "mitigate" in "steps to mitigate supply risks"?' },
      options: [
        { id: 'Worsen', en: 'Worsen' },
        { id: 'Alleviate', en: 'Alleviate' },
        { id: 'Postpone', en: 'Postpone' },
        { id: 'Celebrate', en: 'Celebrate' },
      ],
      correctIndex: 1,
      explanation: { id: '"Mitigate" berarti mengurangi dampak atau meringankan ("alleviate").', en: '"Mitigate" means to lessen severity, matching "alleviate".' },
    },
    {
      id: 'toefl_3',
      prompt: { id: 'Select the correct form: "Had the team tested the backup earlier, the outage ____ avoided."', en: 'Select the correct form: "Had the team tested the backup earlier, the outage ____ avoided."' },
      options: [
        { id: 'will be', en: 'will be' },
        { id: 'would have been', en: 'would have been' },
        { id: 'would be', en: 'would be' },
        { id: 'had been', en: 'had been' },
      ],
      correctIndex: 1,
      explanation: { id: 'Third conditional inversi berpasangan dengan "would have been".', en: 'Inverted third conditional pairs with "would have been".' },
    },
    {
      id: 'toefl_4',
      prompt: { id: 'Identify the concise professional phrasing for a formal report:', en: 'Identify the concise professional phrasing for a formal report:' },
      options: [
        { id: 'Due to the fact that sales dropped down low', en: 'Due to the fact that sales dropped down low' },
        { id: 'Because sales declined sharply', en: 'Because sales declined sharply' },
        { id: 'On account of sales falling downwards', en: 'On account of sales falling downwards' },
        { id: 'Since sales got dropped', en: 'Since sales got dropped' },
      ],
      correctIndex: 1,
      explanation: { id: '"Because sales declined sharply" lugas tanpa redundansi.', en: '"Because sales declined sharply" avoids redundancy.' },
    },
  ],
  brevet_tax: [
    {
      id: 'tax_1',
      prompt: { id: 'Apa fungsi utama PTKP (Penghasilan Tidak Kena Pajak) dalam perhitungan PPh 21?', en: 'What is the role of PTKP (Non-Taxable Income Threshold) in Indonesian PPh 21?' },
      options: [
        { id: 'Menambah pajak karyawan menikah', en: 'Adds extra surcharge for married employees' },
        { id: 'Mengurangi penghasilan neto sebelum dikenakan tarif progresif PPh 21', en: 'Deducts from net annual income before progressive tax brackets apply' },
        { id: 'Menggantikan iuran BPJS Ketenagakerjaan', en: 'Replaces mandatory social security deductions' },
        { id: 'Hanya berlaku untuk perusahaan asing', en: 'Only applies to foreign companies' },
      ],
      correctIndex: 1,
      explanation: { id: 'PTKP adalah batas penghasilan bebas pajak sesuai status tanggungan wajib pajak.', en: 'PTKP lowers taxable income based on marital & dependent status.' },
    },
    {
      id: 'tax_2',
      prompt: { id: 'Kapan batas akhir pelaporan SPT Tahunan PPh Orang Pribadi di Indonesia?', en: 'What is the annual filing deadline for Indonesian Individual Income Tax (SPT OP)?' },
      options: [
        { id: '31 Januari', en: 'January 31' },
        { id: '31 Maret', en: 'March 31' },
        { id: '30 April', en: 'April 30' },
        { id: '31 Desember', en: 'December 31' },
      ],
      correctIndex: 1,
      explanation: { id: 'SPT Tahunan Orang Pribadi maksimal 31 Maret; Badan maksimal 30 April.', en: 'Individual returns are due March 31 (Corporate: April 30).' },
    },
    {
      id: 'tax_3',
      prompt: { id: 'Dalam PPN, selisih antara Pajak Keluaran yang lebih besar dari Pajak Masukan disebut…', en: 'In VAT (PPN), when Output VAT exceeds Input VAT, the balance is…' },
      options: [
        { id: 'PPN Kurang Bayar yang wajib disetor ke kas negara', en: 'VAT Payable owed to the state treasury' },
        { id: 'PPN Lebih Bayar', en: 'VAT Overpayment' },
        { id: 'PPh Final UMKM', en: 'MSME Final Tax' },
        { id: 'Dividen bebas pajak', en: 'Tax-free dividend' },
      ],
      correctIndex: 0,
      explanation: { id: 'Pajak Keluaran > Pajak Masukan menghasilkan status Kurang Bayar untuk disetorkan.', en: 'Output VAT minus Input VAT yields net VAT payable.' },
    },
    {
      id: 'tax_4',
      prompt: { id: 'Tarif PPh Final UMKM (PP 55/2022) untuk omzet bruto di bawah batas tertentu adalah…', en: 'What is Indonesia’s special MSME Final Tax rate on gross turnover?' },
      options: [
        { id: '0,5% dari peredaran bruto', en: '0.5% of gross revenue' },
        { id: '15% dari omzet kotor', en: '15% of gross revenue' },
        { id: '22% tanpa pengecualian', en: '22% flat with no exemptions' },
        { id: '11% setiap minggu', en: '11% billed weekly' },
      ],
      correctIndex: 0,
      explanation: { id: 'UMKM memenuhi syarat dikenakan PPh Final 0,5% (bahkan omzet s.d. Rp 500 jt/th OP bebas pajak).', en: 'Eligible MSMEs pay 0.5% final tax (with first Rp 500M exempt for individuals).' },
    },
  ],
  cloud_cert: [
    {
      id: 'cld_1',
      prompt: { id: 'Apa perbedaan utama IaaS dan SaaS dalam komputasi awan?', en: 'What is the core difference between IaaS and SaaS in cloud computing?' },
      options: [
        { id: 'IaaS menyediakan infrastruktur virtual (VM/jaringan); SaaS menyediakan aplikasi siap pakai', en: 'IaaS provides virtual infra (VMs/network); SaaS delivers ready-to-use apps' },
        { id: 'SaaS mewajibkan beli server fisik sendiri', en: 'SaaS requires buying physical servers' },
        { id: 'IaaS tidak memiliki akses internet', en: 'IaaS has no internet connectivity' },
        { id: 'Keduanya identik hanya beda merek', en: 'They are identical except branding' },
      ],
      correctIndex: 0,
      explanation: { id: 'IaaS memberi kendali OS/server, sedangkan SaaS langsung dipakai pengguna akhir.', en: 'IaaS gives infra control while SaaS is fully managed software.' },
    },
    {
      id: 'cld_2',
      prompt: { id: 'Prinsip keamanan "Least Privilege" pada IAM berarti…', en: 'The IAM "Principle of Least Privilege" means…' },
      options: [
        { id: 'Semua developer diberi akses Admin penuh agar cepat', en: 'Give every developer full Admin access for speed' },
        { id: 'Setiap akun hanya diberi izin seminimal mungkin yang dibutuhkan tugasnya', en: 'Grant each identity only the minimum permissions required for its task' },
        { id: 'Menonaktifkan password pada server internal', en: 'Disable passwords inside internal VPCs' },
        { id: 'Membagikan satu kunci root untuk seluruh tim', en: 'Share one root key across the team' },
      ],
      correctIndex: 1,
      explanation: { id: 'Least privilege membatasi dampak jika kredensial suatu layanan bocor.', en: 'Minimizing permissions contains blast radius if a credential leaks.' },
    },
    {
      id: 'cld_3',
      prompt: { id: 'Strategi Disaster Recovery dengan RPO mendekati nol membutuhkan…', en: 'A Disaster Recovery plan targeting near-zero RPO (data loss) requires…' },
      options: [
        { id: 'Backup manual sebulan sekali ke flashdisk', en: 'Monthly manual USB backups' },
        { id: 'Replikasi basis data lintas zona/wilayah secara berkelanjutan', en: 'Continuous cross-zone / cross-region database replication' },
        { id: 'Menghapus log server setiap malam', en: 'Purging logs nightly' },
        { id: 'Menjalankan seluruh layanan di satu mesin saja', en: 'Running everything on a single instance' },
      ],
      correctIndex: 1,
      explanation: { id: 'Replikasi berkelanjutan multi-AZ menjaga kehilangan data mendekati nol saat gangguan.', en: 'Continuous multi-AZ replication minimizes data loss during outages.' },
    },
    {
      id: 'cld_4',
      prompt: { id: 'Mengapa aplikasi modern dikemas menggunakan kontainer (Docker/OCI)?', en: 'Why are modern services packaged inside containers (Docker/OCI)?' },
      options: [
        { id: 'Agar lingkungan jalan konsisten dari laptop hingga produksi dan cepat di-scale', en: 'Consistent runtime from laptop to production plus fast scaling' },
        { id: 'Supaya kode tidak perlu diuji lagi', en: 'So code no longer needs testing' },
        { id: 'Agar ukuran berkas jauh lebih besar dari VM penuh', en: 'To make images heavier than full VMs' },
        { id: 'Untuk menggantikan kebutuhan basis data', en: 'To replace databases completely' },
      ],
      correctIndex: 0,
      explanation: { id: 'Kontainer mengisolasi dependensi dengan overhead jauh lebih ringan dari VM tradisional.', en: 'Containers ensure portable dependencies with far less overhead than VMs.' },
    },
  ],
  project_mgmt: [
    {
      id: 'pm_1',
      prompt: { id: 'Dalam manajemen proyek, apa yang dimaksud "Scope Creep"?', en: 'In project management, what is "Scope Creep"?' },
      options: [
        { id: 'Pengurangan biaya proyek secara resmi', en: 'Formal project cost savings' },
        { id: 'Penambahan fitur/tuntutan terus-menerus tanpa penyesuaian waktu atau anggaran', en: 'Uncontrolled feature additions without adjusting timeline or budget' },
        { id: 'Rapat retrospektif mingguan tim', en: 'Weekly team retrospective meetings' },
        { id: 'Pencapaian tenggat lebih cepat dari rencana', en: 'Finishing ahead of schedule' },
      ],
      correctIndex: 1,
      explanation: { id: 'Scope creep diam-diam merusak jadwal dan kualitas jika tidak dikontrol lewat change request.', en: 'Unchecked scope creep derails deadlines unless governed by change control.' },
    },
    {
      id: 'pm_2',
      prompt: { id: 'Apa fungsi "Critical Path" (Jalur Kritis) dalam jadwal proyek?', en: 'What does the "Critical Path" tell a project manager?' },
      options: [
        { id: 'Urutan tugas terpanjang yang keterlambatannya langsung menunda tanggal selesai proyek', en: 'The longest dependent task chain where any slip delays final delivery' },
        { id: 'Daftar tugas paling mudah dikerjakan', en: 'The list of easiest tasks' },
        { id: 'Anggaran makan siang tim proyek', en: 'Team catering budget' },
        { id: 'Rencana pemasaran setelah rilis', en: 'Post-launch marketing plan' },
      ],
      correctIndex: 0,
      explanation: { id: 'Tugas di jalur kritis memiliki float nol sehingga wajib dipantau paling ketat.', en: 'Critical-path tasks have zero slack and govern total duration.' },
    },
    {
      id: 'pm_3',
      prompt: { id: 'Kapan metode Agile (sprint iteratif) lebih unggul daripada Waterfall kaku?', en: 'When does iterative Agile outperform rigid Waterfall delivery?' },
      options: [
        { id: 'Saat kebutuhan pengguna berkembang cepat dan butuh umpan balik rutin', en: 'When user requirements evolve rapidly and need frequent feedback loops' },
        { id: 'Saat tim tidak mau berbicara dengan klien sampai akhir tahun', en: 'When the team wants zero client contact until year-end' },
        { id: 'Saat semua spesifikasi sudah pasti 100% dan tidak boleh berubah', en: 'When specs are 100% frozen with zero uncertainty' },
        { id: 'Saat proyek tidak memiliki target waktu', en: 'When there are no delivery targets' },
      ],
      correctIndex: 0,
      explanation: { id: 'Sprint pendek mempercepat validasi dan menekan risiko membangun produk keliru.', en: 'Short sprints accelerate learning and reduce wasted build risk.' },
    },
    {
      id: 'pm_4',
      prompt: { id: 'Jika satu vendor inti berisiko telat 2 minggu, langkah mitigasi proaktif terbaik adalah…', en: 'If a key vendor may slip by 2 weeks, the strongest proactive mitigation is…' },
      options: [
        { id: 'Tunggu sampai hari-H baru memberi tahu pemangku kepentingan', en: 'Wait until launch day before informing stakeholders' },
        { id: 'Aktifkan rencana kontinjensi (vendor cadangan / paralelkan tugas) & laporkan opsi ke sponsor', en: 'Trigger contingency options (backup vendor / parallel work) & brief sponsors early' },
        { id: 'Paksa tim lain lembur tanpa alasan jelas', en: 'Force unrelated teams into overtime' },
        { id: 'Hapus tahapan pengujian kualitas (QA)', en: 'Skip QA testing entirely' },
      ],
      correctIndex: 1,
      explanation: { id: 'Manajemen risiko dini memberi ruang manuver sebelum keterlambatan menjadi krisis.', en: 'Early risk communication and contingency plans prevent launch crises.' },
    },
  ],
};

// SEV-1 Debug & Deploy Scenarios (Game #13)
export interface DebugNodeTelemetry {
  id: string;
  service: string;
  cpuPct: number;
  latencyMs: number;
  logLine: string;
  isFaulty: boolean;
}

export interface DebugRound {
  incidentTitle: LocalizedText;
  hint: LocalizedText;
  nodes: DebugNodeTelemetry[];
}

export const DEBUG_DEPLOY_ROUNDS: DebugRound[] = [
  {
    incidentTitle: { id: 'Ronde 1 · Query Lemot Pas Gajian (Checkout 504)', en: 'Round 1 · Payday Slow Query (Checkout 504)' },
    hint: { id: 'CPU tinggi bisa normal saat promo — cari log ERROR / pool exhausted yang asli!', en: 'High CPU can be healthy traffic — spot the genuine ERROR / lock log!' },
    nodes: [
      { id: 'n1', service: 'api-gateway-01', cpuPct: 86, latencyMs: 42, logLine: 'INFO 200 OK burst traffic handled', isFaulty: false },
      { id: 'n2', service: 'auth-token-svc', cpuPct: 74, latencyMs: 28, logLine: 'INFO JWT verify cache hit 99.4%', isFaulty: false },
      { id: 'n3', service: 'ledger-db-02', cpuPct: 68, latencyMs: 4820, logLine: 'ERR connection pool exhausted (max=100)', isFaulty: true },
      { id: 'n4', service: 'cdn-edge-jkt', cpuPct: 91, latencyMs: 14, logLine: 'INFO static assets HIT ratio 98%', isFaulty: false },
      { id: 'n5', service: 'notif-worker', cpuPct: 61, latencyMs: 55, logLine: 'INFO 1,240 push jobs drained cleanly', isFaulty: false },
      { id: 'n6', service: 'search-index', cpuPct: 79, latencyMs: 36, logLine: 'INFO replica sync healthy', isFaulty: false },
    ],
  },
  {
    incidentTitle: { id: 'Ronde 2 · Webhook Pembayaran Gagal Massal', en: 'Round 2 · Payment Webhook Failures' },
    hint: { id: 'Cari layanan dengan TLS/Signature failure atau timeout nyata.', en: 'Find the node throwing real signature/timeout failures.' },
    nodes: [
      { id: 'n1', service: 'cart-cache-01', cpuPct: 88, latencyMs: 11, logLine: 'INFO redis evictions nominal', isFaulty: false },
      { id: 'n2', service: 'pay-webhook-03', cpuPct: 44, latencyMs: 3900, logLine: 'ERR HMAC secret mismatch · 502 retry storm', isFaulty: true },
      { id: 'n3', service: 'promo-engine', cpuPct: 92, latencyMs: 48, logLine: 'INFO flash voucher quota OK', isFaulty: false },
      { id: 'n4', service: 'web-ssr-02', cpuPct: 81, latencyMs: 63, logLine: 'INFO hydration latency within SLA', isFaulty: false },
      { id: 'n5', service: 'analytics-pipe', cpuPct: 70, latencyMs: 24, logLine: 'INFO batch flush 10k events ok', isFaulty: false },
      { id: 'n6', service: 'media-thumb', cpuPct: 64, latencyMs: 31, logLine: 'INFO webp encode queue clear', isFaulty: false },
    ],
  },
  {
    incidentTitle: { id: 'Ronde 3 · Memori Bocor Saat Deploy Canary', en: 'Round 3 · Canary Release Memory Leak' },
    hint: { id: 'Waspadai OOMKilled / heap overflow di antara node yang hanya sibuk biasa.', en: 'Look for OOMKilled / heap overflow among normal busy nodes.' },
    nodes: [
      { id: 'n1', service: 'order-api-01', cpuPct: 84, latencyMs: 39, logLine: 'INFO 201 Created p95=45ms', isFaulty: false },
      { id: 'n2', service: 'shipping-rate', cpuPct: 77, latencyMs: 52, logLine: 'INFO courier API 200 OK', isFaulty: false },
      { id: 'n3', service: 'email-relay', cpuPct: 58, latencyMs: 41, logLine: 'INFO SMTP throughput nominal', isFaulty: false },
      { id: 'n4', service: 'invoice-pdf-04', cpuPct: 95, latencyMs: 6100, logLine: 'FATAL OOMKilled heap 4096MB crashloop', isFaulty: true },
      { id: 'n5', service: 'session-store', cpuPct: 89, latencyMs: 9, logLine: 'INFO cluster quorum 3/3 active', isFaulty: false },
      { id: 'n6', service: 'metrics-agent', cpuPct: 42, latencyMs: 18, logLine: 'INFO scrape interval 15s ok', isFaulty: false },
    ],
  },
];

// Harbolnas 11.11 Order Packing Triage (Game #15)
export interface PackingCardOption {
  id: string;
  orderCode: string;
  item: LocalizedText;
  deadlineLabel: LocalizedText;
  courier: string;
  fragile?: boolean;
  isCorrect: boolean;
}

export interface PackingRound {
  ruleBanner: LocalizedText;
  options: [PackingCardOption, PackingCardOption, PackingCardOption];
}

export const ORDER_PACKING_ROUNDS: PackingRound[] = [
  {
    ruleBanner: {
      id: 'ATURAN: Dahulukan kurir INSTANT yang tenggatnya paling dekat (di bawah 30 menit)!',
      en: 'RULE: Prioritize INSTANT courier orders with the tightest deadline (< 30 min)!',
    },
    options: [
      { id: 'p1_a', orderCode: '#11-084', item: { id: '2x Kaos Katun', en: '2x Cotton Tees' }, deadlineLabel: { id: 'Batas 4 jam lagi', en: 'Due in 4 hrs' }, courier: 'REGULER', isCorrect: false },
      { id: 'p1_b', orderCode: '#11-091', item: { id: 'Kopi Susu 1L', en: '1L Iced Latte' }, deadlineLabel: { id: 'Batas 18 menit!', en: 'Due in 18 min!' }, courier: 'INSTANT', isCorrect: true },
      { id: 'p1_c', orderCode: '#11-077', item: { id: '1x Lampu Meja', en: '1x Desk Lamp' }, deadlineLabel: { id: 'Batas 2 jam lagi', en: 'Due in 2 hrs' }, courier: 'SAMEDAY', fragile: true, isCorrect: false },
    ],
  },
  {
    ruleBanner: {
      id: 'ATURAN: Jika tenggat sama, pilih barang PECAH BELAH (Fragile) dulu untuk lapis bubble-wrap ekstra!',
      en: 'RULE: On tied deadlines, pack FRAGILE items first so bubble-wrap buffer is secured!',
    },
    options: [
      { id: 'p2_a', orderCode: '#11-112', item: { id: 'Bantal Tidur', en: 'Memory Pillow' }, deadlineLabel: { id: 'Batas 1 jam', en: 'Due in 1 hr' }, courier: 'SAMEDAY', isCorrect: false },
      { id: 'p2_b', orderCode: '#11-115', item: { id: 'Cangkir Keramik Set', en: 'Ceramic Mug Set' }, deadlineLabel: { id: 'Batas 1 jam', en: 'Due in 1 hr' }, courier: 'SAMEDAY', fragile: true, isCorrect: true },
      { id: 'p2_c', orderCode: '#11-119', item: { id: 'Kabel USB-C 3x', en: '3x USB-C Cables' }, deadlineLabel: { id: 'Batas 3 jam', en: 'Due in 3 hrs' }, courier: 'REGULER', isCorrect: false },
    ],
  },
  {
    ruleBanner: {
      id: 'ATURAN FIFO: Semua reguler non-fragile — kirim nomor pesanan PALING AWAL masuk antrean!',
      en: 'FIFO RULE: All standard non-fragile — dispatch the EARLIEST order number in queue!',
    },
    options: [
      { id: 'p3_a', orderCode: '#11-204', item: { id: 'Buku Catatan Kulit', en: 'Leather Notebook' }, deadlineLabel: { id: 'Masuk 09.12', en: 'Queued 09:12' }, courier: 'REGULER', isCorrect: false },
      { id: 'p3_b', orderCode: '#11-189', item: { id: 'Tumbler Stainless', en: 'Steel Tumbler' }, deadlineLabel: { id: 'Masuk 08.40', en: 'Queued 08:40' }, courier: 'REGULER', isCorrect: true },
      { id: 'p3_c', orderCode: '#11-215', item: { id: 'Tas Kanvas', en: 'Canvas Tote' }, deadlineLabel: { id: 'Masuk 09.25', en: 'Queued 09:25' }, courier: 'REGULER', isCorrect: false },
    ],
  },
];
