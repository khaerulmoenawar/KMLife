import { SideMission } from '@/types/story';

/**
 * 7 Multi-Step Family & Roots Side Missions (3 steps each).
 * Includes key Chapter 4–5 payoff: Workshop Renovation Blueprint (unlocks Corner Beacon Secret Ending) & Porch Photo Album.
 */
export const FAMILY_SIDE_MISSIONS: SideMission[] = [
  {
    id: 'sm_family_workshop_blueprint',
    category: 'family',
    title: { id: 'Cetak Biru Bengkel Baru', en: 'Blueprint for the Old Workshop' },
    summary: {
      id: 'Atap bengkel Ayah makin rapuh dan pembeli tanah mulai sering lewat. Rancang pembaruan bengkel menjadi ruang perbaikan & komunitas bersama Ayah dan Ibu.',
      en: 'Your father’s workshop roof is failing and land brokers keep circling. Redesign the shop with both parents so it survives on new footing.',
    },
    giverNpcId: 'ayah',
    unlockAct: 2,
    deadlineTurns: 12,
    rewardKeepsakeId: 'quest_shop_deed_copy',
    rewardStatDeltas: { bond: 7, clarity: 4 },
    rewardAffinityDelta: 12,
    completionFlag: 'quest_workshop_blueprint_done',
    mainStoryPayoffHint: {
      id: 'Menghasilkan Cetak Biru Renovasi Bengkel — membuka penyelamatan rumah & Akhir Rahasia Cahaya Sudut Jalan di Babak IV–V.',
      en: 'Rewards the Workshop Renovation Blueprint — unlocks the homestead rescue & Corner Beacon Secret Ending.',
    },
    steps: [
      {
        id: 'sm_fa1_s1',
        title: { id: 'Langkah 1 · Mengukur Ulang Lantai', en: 'Step 1 · Measuring the Floor' },
        location: { id: 'Bengkel Lama · Pagi', en: 'Old Workshop · Morning' },
        prompt: {
          id: 'Ayah berdiri memegang meteran besi tua yang cat kuningnya terkelupas. "Kalau kamu cuma betulkan genteng, tiga tahun lagi tetap sepi, Nak. Anak sekarang beli baru daripada servis."',
          en: 'Your father holds a chipped yellow tape measure. "Patching tiles won’t save it, kid. People replace things now instead of repairing them."',
        },
        speakerExpression: 'worried',
        choices: [
          {
            id: 'split_repair_and_coffee',
            label: { id: 'Bagi ruang jadi dua: bengkel reparasi elektronik vintage + sudut baca & kopi hangat', en: 'Split the floor: vintage electronics repair bay + warm neighborhood reading bar' },
            outcomeText: {
              id: 'Mata Ayah menyala pelan. "Jadi orang yang nunggu radio dibetulkan bisa duduk baca sambil minum teh?"',
              en: 'A quiet spark crosses your father’s eyes. "So folks waiting on a radio repair can sip tea and read?"',
            },
            statDeltas: { clarity: 5, bond: 4 },
            npcAffinityDeltas: { ayah: 6, ibu: 4 },
            reactionExpression: 'happy',
          },
          {
            id: 'add_weekend_repair_class',
            label: { id: 'Tambahkan meja kelas reparasi akhir pekan agar keterampilan Ayah diteruskan', en: 'Add a weekend repair-clinic bench so your father’s craft gets passed on' },
            outcomeText: {
              id: 'Ayah terdiam sejenak lalu tersenyum lebar. "Itu baru bikin tangan tua ini masih berguna."',
              en: 'Your father goes quiet, then grins broadly. "Now that makes these old hands worth keeping busy."',
            },
            statDeltas: { bond: 6, clarity: 3 },
            npcAffinityDeltas: { ayah: 7 },
            reactionExpression: 'happy',
          },
        ],
      },
      {
        id: 'sm_fa1_s2',
        title: { id: 'Langkah 2 · Menata Surat Tanah', en: 'Step 2 · Clearing the Paperwork' },
        location: { id: 'Meja Makan · Sore', en: 'Dining Table · Afternoon' },
        prompt: {
          id: 'Ibu mengeluarkan map plastik biru berisi sertifikat dan tunggakan retribusi lama. "Ibu nggak mau kamu ikut menanggung utang kalau terlalu berat."',
          en: 'Your mother brings out a blue folder with the property deed and old municipal dues. "I don’t want you carrying our weight if it’s too heavy."',
        },
        speakerExpression: 'sad',
        choices: [
          {
            id: 'clear_dues_transparently',
            label: { id: 'Hitung terbuka bersama dan susun cicilan pajak resmi ke kelurahan', en: 'Lay out every number honestly and set up an official municipal payment plan' },
            outcomeText: {
              id: 'Begitu seluruh angka terlihat di atas meja, rasa cemas yang dipendam bertahun-tahun mengecil separuh.',
              en: 'Once every figure sits in daylight on the table, years of quiet dread shrink in half.',
            },
            statDeltas: { clarity: 5, fortune: -3, bond: 5 },
            npcAffinityDeltas: { ibu: 6, ayah: 5 },
            reactionExpression: 'happy',
          },
          {
            id: 'check_heritage_grant',
            label: { id: 'Ajukan skema keringanan pajak bangunan lama bersama Raka', en: 'Apply for the heritage storefront tax relief with Raka’s drawings' },
            requiredOrigin: 'eldest',
            badgeTone: 'marigold',
            outcomeText: {
              id: 'Petugas dinas terkesan dengan sketsa revitalisasinya—kalian mendapat potongan retribusi 40%.',
              en: 'The city clerk loves the restoration sketches—your shop qualifies for a 40% fee reduction.',
            },
            statDeltas: { fortune: 4, clarity: 5, bond: 4 },
            npcAffinityDeltas: { ayah: 6, ibu: 6 },
            reactionExpression: 'happy',
          },
        ],
      },
      {
        id: 'sm_fa1_s3',
        title: { id: 'Langkah 3 · Menggambar Garis Terakhir', en: 'Step 3 · Final Blueprint Lines' },
        location: { id: 'Beranda Rumah · Malam', en: 'Front Porch · Night' },
        prompt: {
          id: 'Gulungan kertas kalkir biru muda selesai digambar tangan—lengkap dengan jalur listrik cadangan dan lampu sudut jalan. Ayah menuliskan inisialnya di pojok bawah.',
          en: 'The pale-blue blueprint roll is finished by hand—complete with backup wiring and a corner lantern. Your father signs his initials in the corner.',
        },
        speakerExpression: 'happy',
        choices: [
          {
            id: 'seal_blueprint_tube',
            label: { id: 'Simpan cetak biru di tabung rapat — janji menyalakan sudut ini suatu hari', en: 'Roll the blueprint into a safe tube — a promise to light this corner one day' },
            outcomeText: {
              id: 'Ayah menepuk pundakmu sekali. "Sekarang rumah ini punya masa depan, bukan cuma kenangan."',
              en: 'Your father pats your shoulder once. "Now this house has a future, not just memories."',
            },
            statDeltas: { bond: 6, clarity: 4 },
            npcAffinityDeltas: { ayah: 7, ibu: 5 },
            reactionExpression: 'happy',
          },
          {
            id: 'install_solar_lamp_now',
            label: { id: 'Pasang dulu satu lampu tenaga surya di sudut gerbang malam ini juga', en: 'Mount the first solar lantern at the corner gate tonight' },
            outcomeText: {
              id: 'Cahaya kuning hangat langsung menerangi belokan gang yang selama ini gelap.',
              en: 'Warm amber light immediately brightens the dark alley bend.',
            },
            statDeltas: { bond: 5, vitality: 4, fortune: -2 },
            npcAffinityDeltas: { ayah: 6, harun: 4 },
            reactionExpression: 'happy',
          },
        ],
      },
    ],
  },

  {
    id: 'sm_family_photo_album',
    category: 'family',
    title: { id: 'Kotak Sepatu Foto Lama', en: 'The Shoebox of Photographs' },
    summary: {
      id: 'Ibu menemukan kotak sepatu penuh klise dan foto Lebaran 2002–2026 yang hampir pudar dimakan lembap. Susun bersama sebelum terlambat.',
      en: 'Your mother finds a damp shoebox of 2002–2026 holiday photos beginning to fade. Sort and preserve them together.',
    },
    giverNpcId: 'ibu',
    unlockAct: 1,
    deadlineTurns: 11,
    rewardKeepsakeId: 'quest_family_album',
    rewardStatDeltas: { bond: 7, vitality: 4 },
    rewardAffinityDelta: 12,
    completionFlag: 'quest_family_album_done',
    mainStoryPayoffHint: {
      id: 'Memberikan Album Foto Beranda — menghadirkan kehangatan saat krisis keluarga Babak III–V.',
      en: 'Rewards the Porch Photo Album — brings quiet warmth to family moments in Chapters III–V.',
    },
    steps: [
      {
        id: 'sm_fa2_s1',
        title: { id: 'Langkah 1 · Mengeringkan Kenangan', en: 'Step 1 · Drying the Prints' },
        location: { id: 'Ruang Tamu · Hujan Sore', en: 'Living Room · Afternoon Rain' },
        prompt: {
          id: 'Dua foto saling menempel di sudutnya. Ibu tertawa kecil melihat foto masa kecilmu yang menangis memegang layangan robek.',
          en: 'Two prints stick at the corners. Your mother laughs softly at a photo of eight-year-old you frowning over a torn kite.',
        },
        speakerExpression: 'happy',
        choices: [
          {
            id: 'ask_ibu_story_behind_photo',
            label: { id: 'Minta Ibu cerita tentang fotonya sendiri waktu masih seusiamu', en: 'Ask your mother about the photo of herself at your age' },
            outcomeText: {
              id: 'Untuk pertama kalinya kamu mendengar tentang impian Ibu menjadi penjahit kebaya sebelum pindah kota.',
              en: 'For the first time you hear about her own dream of running a tailor studio before moving towns.',
            },
            statDeltas: { bond: 6, clarity: 3 },
            npcAffinityDeltas: { ibu: 7 },
            reactionExpression: 'happy',
          },
          {
            id: 'scan_every_print_digitally',
            label: { id: 'Pindai satu per satu dengan cahaya jendela agar cadangannya tak pernah rusak', en: 'Digitize every print cleanly in natural window light as permanent backup' },
            outcomeText: {
              id: 'Empat puluh dua foto tersimpan tajam di awan dan folder lokal.',
              en: 'Forty-two family prints sit safely backed up in full clarity.',
            },
            statDeltas: { clarity: 4, bond: 4 },
            npcAffinityDeltas: { ibu: 5 },
            reactionExpression: 'happy',
          },
        ],
      },
      {
        id: 'sm_fa2_s2',
        title: { id: 'Langkah 2 · Menulis Tanggal di Balik Foto', en: 'Step 2 · Captions on the Back' },
        location: { id: 'Meja Makan · Malam', en: 'Dinner Table · Night' },
        prompt: {
          id: 'Ayah ikut duduk diam-diam sambil mengupas jeruk, lalu menyebut tahun persis foto perahu di pantai Parangtritis.',
          en: 'Your father drifts over peeling an orange, naming the exact year of a faded Parangtritis beach snapshot.',
        },
        speakerExpression: 'happy',
        choices: [
          {
            id: 'hand_pen_to_both',
            label: { id: 'Minta Ayah dan Ibu menulis sendiri satu kalimat di bawah tiap halaman', en: 'Ask both parents to write one line in their own handwriting under each page' },
            outcomeText: {
              id: 'Tulisan tegak Ayah dan huruf miring Ibu bersanding di kertas krem—sesuatu yang tak tergantikan.',
              en: 'Your father’s block letters beside your mother’s neat cursive—irreplaceable.',
            },
            statDeltas: { bond: 7, vitality: 3 },
            npcAffinityDeltas: { ibu: 6, ayah: 6 },
            reactionExpression: 'happy',
          },
          {
            id: 'leave_blank_pages_ahead',
            label: { id: 'Sisakan separuh album kosong di belakang untuk tahun-tahun yang akan datang', en: 'Leave the back half empty on purpose for years still ahead' },
            outcomeText: {
              id: 'Ibu mengusap sampul kainnya pelan. "Biar nanti kita isi lagi waktu kamu pulang."',
              en: 'Your mother smooths the linen cover. "We’ll fill these next time you’re home."',
            },
            statDeltas: { bond: 5, clarity: 4 },
            npcAffinityDeltas: { ibu: 6 },
            reactionExpression: 'happy',
          },
        ],
      },
      {
        id: 'sm_fa2_s3',
        title: { id: 'Langkah 3 · Foto Baru di Beranda', en: 'Step 3 · One New Frame' },
        location: { id: 'Beranda Rumah · Pagi', en: 'Front Porch · Morning' },
        prompt: {
          id: 'Sebelum berangkat lagi, kamu menyetel timer kamera di atas kursi kayu untuk foto bertiga terbaru.',
          en: 'Before leaving town again, you prop the camera on a wooden stool on a ten-second timer for a new portrait.',
        },
        speakerExpression: 'happy',
        choices: [
          {
            id: 'print_two_copies',
            label: { id: 'Cetak dua lembar: satu di album rumah, satu kamu bawa di tas', en: 'Print two copies: one for the home album, one tucked in your bag' },
            outcomeText: {
              id: 'Lampu senyum pagi itu ikut menemanimu setiap kali kamar kos terasa terlalu sunyi.',
              en: 'That morning smile travels with you whenever city rooms grow too quiet.',
            },
            statDeltas: { vitality: 5, bond: 6 },
            npcAffinityDeltas: { ibu: 6, ayah: 5 },
            reactionExpression: 'happy',
          },
          {
            id: 'gift_frame_to_ibu',
            label: { id: 'Bingkai langsung di dekat meja jahit Ibu sebelum kereta berangkat', en: 'Hang it framed beside your mother’s sewing corner before your train leaves' },
            outcomeText: {
              id: 'Ibu tidak menangis kali ini—ia hanya melambai hangat dari pagar.',
              en: 'Your mother doesn’t cry this time—just waves steadily from the gate.',
            },
            statDeltas: { bond: 7, clarity: 2 },
            npcAffinityDeltas: { ibu: 7 },
            reactionExpression: 'happy',
          },
        ],
      },
    ],
  },

  {
    id: 'sm_family_seiko_repair',
    category: 'family',
    title: { id: 'Pegas Kecil di Dalam Seiko', en: 'The Seiko’s Mainspring' },
    summary: {
      id: 'Jam tangan tua Ayah makin sering berhenti di angka empat. Bantu mencari tukang arloji veteran di Pasar Baru yang masih punya suku cadang asli.',
      en: 'Your father’s old mechanical watch keeps stopping at four. Track down a veteran Pasar Baru watchmaker who still stocks vintage springs.',
    },
    giverNpcId: 'ayah',
    unlockAct: 1,
    deadlineTurns: 10,
    rewardStatDeltas: { clarity: 5, bond: 5 },
    rewardAffinityDelta: 10,
    completionFlag: 'quest_seiko_serviced_done',
    mainStoryPayoffHint: {
      id: 'Merawat arloji mekanik dan mempererat hubungan diam-diam dengan Ayah.',
      en: 'Restores the mechanical timepiece and deepens your quiet bond with your father.',
    },
    steps: [
      {
        id: 'sm_fa3_s1',
        title: { id: 'Langkah 1 · Kios Arloji Lorong Tengah', en: 'Step 1 · Center-Alley Watch Stall' },
        location: { id: 'Pasar Baru · Siang', en: 'Pasar Baru · Midday' },
        prompt: {
          id: 'Tukang arloji berkaca pembesar memeriksa mesin Seiko itu: "Mesin 1984 ini bagus sekali. Mau ganti mesin baterai murah biar cepat, atau tunggu tiga hari cari pegas aslinya?"',
          en: 'The watchmaker peers through his loupe: "Fine 1984 caliber. Want a quick quartz swap, or wait three days while I source an original spring?"',
        },
        speakerExpression: 'neutral',
        choices: [
          {
            id: 'wait_original_spring',
            label: { id: 'Tunggu tiga hari demi pegas mekanik asli — detaknya tidak boleh hilang', en: 'Wait three days for an original mechanical spring — keep its true tick' },
            outcomeText: {
              id: 'Tukang arloji tersenyum puas. "Bagus. Barang yang punya jiwa jangan dimatikan."',
              en: 'The old watchmaker smiles warmly. "Good. Never silence a real movement."',
            },
            statDeltas: { clarity: 4, fortune: -3 },
            npcAffinityDeltas: { ayah: 6 },
            reactionExpression: 'happy',
          },
          {
            id: 'learn_how_to_wind',
            label: { id: 'Minta ia menunjukkan cara merawat dan membersihkan kaca retaknya', en: 'Ask him to teach you how to service and seal the hairline crystal' },
            outcomeText: {
              id: 'Retak halus di angka empat tetap dibiarkan sebagai penanda, tapi mesinnya kini kedap debu.',
              en: 'The hairline crack stays as history, while the movement is sealed clean.',
            },
            statDeltas: { clarity: 5, bond: 3 },
            npcAffinityDeltas: { ayah: 5 },
            reactionExpression: 'happy',
          },
        ],
      },
      {
        id: 'sm_fa3_s2',
        title: { id: 'Langkah 2 · Menemukan Tanggal Ukiran', en: 'Step 2 · Hidden Engraving' },
        location: { id: 'Kios Arloji · Hari Ketiga', en: 'Watch Stall · Day Three' },
        prompt: {
          id: 'Saat tutup belakang dibuka untuk dibersihkan, terlihat goresan halus tanggal kelahiranmu di sisi dalam baja.',
          en: 'With the caseback opened for cleaning, a tiny hand-scratched date appears inside the steel: your birthday.',
        },
        speakerExpression: 'happy',
        choices: [
          {
            id: 'call_ayah_right_away',
            label: { id: 'Telepon Ayah saat itu juga tanpa menunggu akhir pekan', en: 'Call your father right then instead of waiting for Sunday' },
            outcomeText: {
              id: 'Ayah cuma berdehem canggung di ujung telepon, tapi nada suaranya jauh lebih hangat dari biasa.',
              en: 'Your father clears his throat awkwardly, yet his voice carries unmistakable warmth.',
            },
            statDeltas: { bond: 6, vitality: 3 },
            npcAffinityDeltas: { ayah: 7 },
            reactionExpression: 'happy',
          },
          {
            id: 'keep_quiet_gratitude',
            label: { id: 'Tutup kembali arlojinya rapat — simpan rahasia kecil itu di pergelangan', en: 'Close the steel back cleanly — carry the quiet secret on your wrist' },
            outcomeText: {
              id: 'Beberapa kasih sayang memang tidak minta diumumkan.',
              en: 'Some kinds of care never ask to be announced.',
            },
            statDeltas: { clarity: 6, bond: 3 },
            npcAffinityDeltas: { ayah: 5 },
            reactionExpression: 'neutral',
          },
        ],
      },
      {
        id: 'sm_fa3_s3',
        title: { id: 'Langkah 3 · Detak yang Kembali', en: 'Step 3 · Steady Tick Restored' },
        location: { id: 'Teras Stasiun · Sore', en: 'Station Porch · Evening' },
        prompt: {
          id: 'Jarum detik meluncur halus melewati angka empat tanpa tersendat. Waktu terasa sedikit lebih bersahabat.',
          en: 'The second hand glides cleanly past the four without catching. Time feels briefly on your side.',
        },
        speakerExpression: 'happy',
        choices: [
          {
            id: 'wear_every_pivotal_day',
            label: { id: 'Pasang di pergelangan kiri untuk setiap hari penting yang menanti', en: 'Fasten it to your left wrist for every turning point ahead' },
            outcomeText: {
              id: 'Berat bajanya mengingatkanmu dari mana kakimu mulai melangkah.',
              en: 'Its cool steel weight reminds you where your stride began.',
            },
            statDeltas: { clarity: 4, bond: 4 },
            npcAffinityDeltas: { ayah: 5 },
            reactionExpression: 'happy',
          },
          {
            id: 'replace_leather_strap',
            label: { id: 'Ganti tali kulitnya dengan cokelat tua buatan pengrajin lokal', en: 'Fit a dark-brown strap stitched by a local leatherworker' },
            outcomeText: {
              id: 'Lama dan baru berpadu rapi tanpa saling menghapus.',
              en: 'Old steel and fresh leather settle neatly together.',
            },
            statDeltas: { vitality: 3, fortune: -2, bond: 4 },
            npcAffinityDeltas: { ayah: 5 },
            reactionExpression: 'happy',
          },
        ],
      },
    ],
  },

  {
    id: 'sm_family_ibu_checkup',
    category: 'family',
    title: { id: 'Jadwal Kontrol yang Ditunda', en: 'The Postponed Checkup' },
    summary: {
      id: 'Ibu selalu bilang "cuma masuk angin" tiap lutut dan tensinya naik. Bujuk ia menjalani pemeriksaan lengkap tanpa membuatnya merasa merepotkan.',
      en: 'Your mother keeps brushing off dizziness as a mild chill. Gently walk her through a full clinic checkup without making her feel like a burden.',
    },
    giverNpcId: 'ibu',
    unlockAct: 3,
    deadlineTurns: 10,
    rewardStatDeltas: { bond: 7, vitality: 5 },
    rewardAffinityDelta: 11,
    completionFlag: 'quest_ibu_checkup_done',
    mainStoryPayoffHint: {
      id: 'Menjaga kondisi Ibu tetap stabil dan menguatkan dukungan keluarga.',
      en: 'Protects your mother’s health early and strengthens family resilience.',
    },
    steps: [
      {
        id: 'sm_fa4_s1',
        title: { id: 'Langkah 1 · Membujuk Tanpa Menggurui', en: 'Step 1 · Persuading Gently' },
        location: { id: 'Dapur Rumah · Pagi', en: 'Home Kitchen · Morning' },
        prompt: {
          id: 'Ibu memotong wortel sambil berkata ringan: "Nanti aja habis musim hujan, antreannya panjang kalau Senin."',
          en: 'Your mother slices carrots lightly: "After rainy season, dear—Monday clinic queues take forever."',
        },
        speakerExpression: 'worried',
        choices: [
          {
            id: 'book_together_checkup',
            label: { id: 'Daftar pemeriksaan berdua: "Aku juga butuh cek darah, temani ya Bu"', en: 'Book a double slot: "I need bloodwork too—keep me company, Mom"' },
            requiredTrait: 'empathetic',
            badgeTone: 'coral',
            outcomeText: {
              id: 'Trik lembut itu langsung berhasil. Ibu tersenyum: "Ya sudah, kamu jangan telat sarapan."',
              en: 'The gentle framing works immediately. She smiles: "Fine—don’t skip breakfast first."',
            },
            statDeltas: { bond: 6, vitality: 3 },
            npcAffinityDeltas: { ibu: 7 },
            reactionExpression: 'happy',
          },
          {
            id: 'handle_queue_early',
            label: { id: 'Datang subuh mengambil nomor antrean dulu baru jemput Ibu pukul delapan', en: 'Pull the queue number at dawn first, then pick her up at eight' },
            outcomeText: {
              id: 'Ibu tidak lagi punya alasan soal antrean panjang dan langsung bersiap dengan kerudung hijau.',
              en: 'With the queue handled, she smiles in defeat and grabs her green headscarf.',
            },
            statDeltas: { bond: 5, vitality: -2, clarity: 3 },
            npcAffinityDeltas: { ibu: 6 },
            reactionExpression: 'happy',
          },
        ],
      },
      {
        id: 'sm_fa4_s2',
        title: { id: 'Langkah 2 · Ruang Dokter', en: 'Step 2 · The Consultation' },
        location: { id: 'Poli Penyakit Dalam', en: 'Internal Medicine Clinic' },
        prompt: {
          id: 'Dokter memberi kabar melegakan: tidak ada yang gawat, tapi tensi dan gula butuh pola makan lebih ringan dan jalan pagi rutin.',
          en: 'The doctor brings welcome news: nothing acute, yet blood pressure and sugar call for lighter meals and morning walks.',
        },
        speakerExpression: 'neutral',
        choices: [
          {
            id: 'ask_clear_questions',
            label: { id: 'Catat jadwal obat dengan tulisan besar dan buat pengingat sederhana di kulkas', en: 'Write down every dosage in clear print and pin a simple chart on the fridge' },
            outcomeText: {
              id: 'Ibu tertawa melihat tabel rapi buatanmu. "Kayak jadwal sekolah dulu."',
              en: 'Your mother laughs at your neat schedule. "Just like your old school timetable."',
            },
            statDeltas: { clarity: 5, bond: 4 },
            npcAffinityDeltas: { ibu: 5 },
            reactionExpression: 'happy',
          },
          {
            id: 'rework_soto_recipe',
            label: { id: 'Ajak Ibu bereksperimen versi kuah soto rendah garam yang tetap gurih', en: 'Experiment together on a lower-sodium version of her broth that stays rich' },
            outcomeText: {
              id: 'Dengan tambahan serai dan jahe lebih banyak, semangkuk pertama tetap habis tak bersisa.',
              en: 'Extra ginger and lemongrass keep the first bowl every bit as fragrant.',
            },
            statDeltas: { vitality: 5, bond: 5 },
            npcAffinityDeltas: { ibu: 6, ayah: 3 },
            reactionExpression: 'happy',
          },
        ],
      },
      {
        id: 'sm_fa4_s3',
        title: { id: 'Langkah 3 · Jalan Pagi Pertama', en: 'Step 3 · First Morning Stroll' },
        location: { id: 'Alun-Alun · 06.15', en: 'Town Square · 06:15' },
        prompt: {
          id: 'Pagi berikutnya kamu, Ibu, dan Ayah berjalan pelan dua putaran sebelum pasar ramai.',
          en: 'Next morning you, Mom, and Dad walk two easy laps before the market heats up.',
        },
        speakerExpression: 'happy',
        choices: [
          {
            id: 'buy_matching_shoes',
            label: { id: 'Belikan sepatu jalan yang empuk untuk Ibu dan Ayah', en: 'Pick up soft walking shoes for both parents' },
            outcomeText: {
              id: 'Uang terasa paling bermakna ketika menjadi langkah yang lebih nyaman bagi orang rumah.',
              en: 'Money feels most meaningful when it turns into easier steps for your parents.',
            },
            statDeltas: { bond: 7, fortune: -4, vitality: 4 },
            npcAffinityDeltas: { ibu: 6, ayah: 6 },
            reactionExpression: 'happy',
          },
          {
            id: 'set_weekly_video_walk',
            label: { id: 'Jadwalkan telepon video singkat tiap Minggu pagi sambil sama-sama jalan kaki', en: 'Start a Sunday-morning video walk ritual from separate cities' },
            outcomeText: {
              id: 'Dua kota berbeda, satu jam yang sama, napas pagi yang saling menyapa.',
              en: 'Two different cities, one shared hour, morning light in both frames.',
            },
            statDeltas: { bond: 6, vitality: 5 },
            npcAffinityDeltas: { ibu: 6, ayah: 4 },
            reactionExpression: 'happy',
          },
        ],
      },
    ],
  },

  {
    id: 'sm_family_cousin_tuition',
    category: 'family',
    title: { id: 'Amplop Kuliah Adik Sepupu', en: 'The Cousin’s Semester Bill' },
    summary: {
      id: 'Pamanmu menelepon dengan suara sungkan: anak bungsunya terancam cuti kuliah karena biaya semester. Pilih batas tolong yang jujur.',
      en: 'Your uncle calls hesitantly: his youngest faces a semester freeze over tuition. Decide how to help without emptying your own floor.',
    },
    giverNpcId: 'ibu',
    unlockAct: 2,
    deadlineTurns: 10,
    rewardStatDeltas: { clarity: 5, bond: 4 },
    rewardAffinityDelta: 9,
    completionFlag: 'quest_cousin_tuition_done',
    mainStoryPayoffHint: {
      id: 'Melatih batas finansial keluarga yang sehat antara empati dan kelangsungan hidup sendiri.',
      en: 'Builds healthy family financial boundaries between care and self-preservation.',
    },
    steps: [
      {
        id: 'sm_fa5_s1',
        title: { id: 'Langkah 1 · Menghitung Kemampuan Nyata', en: 'Step 1 · Honest Math' },
        location: { id: 'Kamar Kos · Malam', en: 'Boarding Room · Night' },
        prompt: {
          id: 'Ibu berpesan pelan di telepon: "Jangan paksakan semua sendirian, Nak. Cek dulu tabunganmu sendiri."',
          en: 'Your mother speaks softly on the line: "Don’t carry the whole sum alone. Check your own savings first."',
        },
        speakerExpression: 'worried',
        choices: [
          {
            id: 'fund_partial_and_scholarship',
            label: { id: 'Bantu separuh biaya dan temani sepupumu melamar keringanan UKT kampus', en: 'Cover half the bill and help your cousin file for campus tuition relief' },
            outcomeText: {
              id: 'Ternyata kampus punya skema cicilan resmi yang belum pernah mereka ajukan. Separuh beban langsung luruh.',
              en: 'The university has an official installment tier they never knew existed. Half the gap vanishes.',
            },
            statDeltas: { clarity: 5, bond: 5, fortune: -4 },
            npcAffinityDeltas: { ibu: 6 },
            reactionExpression: 'happy',
          },
          {
            id: 'organize_family_pool',
            label: { id: 'Ajak tiga saudara lain patungan bersama secara transparan', en: 'Coordinate a transparent family pool across three relatives' },
            outcomeText: {
              id: 'Tidak ada satu pun yang kewalahan, dan semua merasa ikut menjaga pendidikan adik terkecil.',
              en: 'Nobody breaks their own budget, and the whole family shares the lift.',
            },
            statDeltas: { bond: 6, fortune: -2, clarity: 3 },
            npcAffinityDeltas: { ibu: 5, ayah: 4 },
            reactionExpression: 'happy',
          },
        ],
      },
      {
        id: 'sm_fa5_s2',
        title: { id: 'Langkah 2 · Obrolan Dua Saudara', en: 'Step 2 · Older-Sibling Talk' },
        location: { id: 'Kedai Es Teh Dekat Kampus', en: 'Campus Iced-Tea Stall' },
        prompt: {
          id: 'Sepupumu menunduk malu: "Aku kepikiran berhenti aja biar nggak nyusahin semua orang."',
          en: 'Your cousin stares at the table: "Maybe I should drop out so nobody has to scramble for me."',
        },
        speakerExpression: 'sad',
        choices: [
          {
            id: 'help_find_parttime',
            label: { id: 'Bantu hubungkan ke kerja paruh waktu asisten lab yang tidak merusak jadwal kuliah', en: 'Connect him with a campus lab assistant job that respects class hours' },
            outcomeText: {
              id: 'Wajahnya kembali tegak—bukan cuma dibantu, ia merasa dipercaya berdiri di kakinya sendiri.',
              en: 'His posture lifts—not merely rescued, trusted to stand on his own feet.',
            },
            statDeltas: { bond: 5, clarity: 4 },
            npcAffinityDeltas: { ibu: 5 },
            reactionExpression: 'happy',
          },
          {
            id: 'tell_him_keep_going',
            label: { id: 'Katakan tegas: "Tugasmu cuma lulus baik-baik, nanti giliranmu bantu orang lain"', en: 'Tell him plainly: "Your job is to finish well—pass it forward when it’s your turn"' },
            outcomeText: {
              id: 'Ia mengangguk mantap dan mencatat daftar mata kuliah semester depan dengan semangat baru.',
              en: 'He nods firmly and maps out next semester’s classes with fresh resolve.',
            },
            statDeltas: { bond: 6, vitality: 2 },
            npcAffinityDeltas: { ibu: 5 },
            reactionExpression: 'happy',
          },
        ],
      },
      {
        id: 'sm_fa5_s3',
        title: { id: 'Langkah 3 · Kartu Ujian Lunas', en: 'Step 3 · Cleared Exam Card' },
        location: { id: 'Pesan Masuk · Sore', en: 'Incoming Message · Afternoon' },
        prompt: {
          id: 'Foto kartu ujian berstempel lunas masuk ke ponselmu disertai foto sekotak martabak yang ia belikan buat Ibu di rumah.',
          en: 'A photo of his stamped exam card arrives alongside a box of sweet martabak he brought over to your parents.',
        },
        speakerExpression: 'happy',
        choices: [
          {
            id: 'celebrate_quietly',
            label: { id: 'Balas singkat dengan bangga dan simpan bukti bahwa batas yang jelas tetap hangat', en: 'Reply warmly—proof that clear boundaries and generosity fit together' },
            outcomeText: {
              id: 'Kamu membantu tanpa merusak dirimu sendiri. Pelajaran penting tentang menjadi dewasa.',
              en: 'You helped without breaking your own floor. A quiet graduation into adulthood.',
            },
            statDeltas: { clarity: 4, bond: 5 },
            npcAffinityDeltas: { ibu: 5 },
            reactionExpression: 'happy',
          },
          {
            id: 'gift_old_textbooks',
            label: { id: 'Kirim paket buku catatan kuliah lamamu yang masih lengkap', en: 'Mail him a box of your annotated college notebooks' },
            outcomeText: {
              id: 'Catatan pinggir masa kuliahmu akhirnya menemukan pembaca kedua.',
              en: 'Your margin notes finally find a second reader.',
            },
            statDeltas: { bond: 6, clarity: 2 },
            npcAffinityDeltas: { ibu: 4, ayah: 3 },
            reactionExpression: 'happy',
          },
        ],
      },
    ],
  },

  {
    id: 'sm_family_lebaran_train',
    category: 'family',
    title: { id: 'Perburuan Tiket Mudik', en: 'The Mudik Ticket Scramble' },
    summary: {
      id: 'Tiket kereta Lebaran habis dalam dua menit. Cari cara pulang tepat waktu tanpa mengorbankan kesehatan di jalan.',
      en: 'Holiday train seats sell out in two minutes. Find a way home for Eid Eve without wrecking yourself on the highway.',
    },
    giverNpcId: 'ayah',
    unlockAct: 3,
    deadlineTurns: 9,
    rewardStatDeltas: { bond: 6, vitality: 5 },
    rewardAffinityDelta: 10,
    completionFlag: 'quest_mudik_home_done',
    mainStoryPayoffHint: {
      id: 'Membawa pulang kehangatan keluarga dan memulihkan tenaga di tengah Babak III.',
      en: 'Brings home family warmth and restores energy mid-Chapter III.',
    },
    steps: [
      {
        id: 'sm_fa6_s1',
        title: { id: 'Langkah 1 · Layar Penuh Merah', en: 'Step 1 · Sold-Out Screen' },
        location: { id: 'Kamar Kos · 00.04', en: 'Boarding Room · 00:04' },
        prompt: {
          id: 'Semua kursi kereta eksekutif dan ekonomi sudah bertuliskan HABIS. Ayah mengirim pesan: "Kalau capek, pulang habis Lebaran saja nggak apa-apa."',
          en: 'Every direct train reads SOLD OUT. Your father texts: "If it’s too exhausting, come after the rush—no pressure."',
        },
        speakerExpression: 'neutral',
        choices: [
          {
            id: 'chain_regional_trains',
            label: { id: 'Rangkai dua kereta lokal estafet lewat Cirebon dan Purwokerto', en: 'Stitch two regional trains together via Cirebon and Purwokerto' },
            requiredTrait: 'observant',
            badgeTone: 'cobalt',
            outcomeText: {
              id: 'Rute memutar dua jam lebih lama, tapi kamu dapat kursi dekat jendela di harga normal!',
              en: 'Two hours longer, yet you score a clean window seat at standard fare.',
            },
            statDeltas: { clarity: 4, fortune: 3 },
            npcAffinityDeltas: { ayah: 5 },
            reactionExpression: 'happy',
          },
          {
            id: 'carpool_with_raka',
            label: { id: 'Berangkat dini hari bareng mobil keluarga Raka yang satu arah', en: 'Carpool before dawn with Raka’s family heading down the same highway' },
            outcomeText: {
              id: 'Bagasi penuh kue kering dan lagu 90-an sepanjang tol Trans-Jawa.',
              en: 'A trunk full of cookies and nineties road songs all down the Java tollway.',
            },
            statDeltas: { bond: 5, vitality: 2 },
            npcAffinityDeltas: { raka: 5, ayah: 4 },
            reactionExpression: 'happy',
          },
        ],
      },
      {
        id: 'sm_fa6_s2',
        title: { id: 'Langkah 2 · Oleh-Oleh Tanpa Berlebihan', en: 'Step 2 · Thoughtful Gifts' },
        location: { id: 'Stasiun Transit · Sore', en: 'Transit Station · Late Afternoon' },
        prompt: {
          id: 'Di peron transit, kios oleh-oleh ramai pembeli yang menenteng kardus besar.',
          en: 'At the transit platform, gift stalls bustle with travelers hauling towering boxes.',
        },
        speakerExpression: 'happy',
        choices: [
          {
            id: 'buy_ayah_coffee_beans',
            label: { id: 'Beli sebungkus kopi tubruk sangrai baru dan teh melati kesukaan Ibu', en: 'Pick up fresh-roasted dark coffee for Dad and jasmine tea for Mom' },
            outcomeText: {
              id: 'Ringan ditenteng dan pasti langsung diseduh malam takbiran.',
              en: 'Light to carry and guaranteed to hit the kettle by dusk.',
            },
            statDeltas: { bond: 5, fortune: -2 },
            npcAffinityDeltas: { ayah: 5, ibu: 5 },
            reactionExpression: 'happy',
          },
          {
            id: 'write_homecoming_note',
            label: { id: 'Bawa kue sederhana dan tulis kartu terima kasih kecil untuk ditaruh di meja', en: 'Bring simple bakery treats plus a handwritten thank-you card' },
            outcomeText: {
              id: 'Hal kecil yang bakal disimpan Ibu di laci lemari bertahun-tahun.',
              en: 'The small card your mother will tuck inside her dresser for years.',
            },
            statDeltas: { bond: 6, clarity: 2 },
            npcAffinityDeltas: { ibu: 6 },
            reactionExpression: 'happy',
          },
        ],
      },
      {
        id: 'sm_fa6_s3',
        title: { id: 'Langkah 3 · Bau Opor dari Pagar', en: 'Step 3 · Spices From the Gate' },
        location: { id: 'Pagar Rumah · 19.30', en: 'Home Gate · 19:30' },
        prompt: {
          id: 'Ayah sudah menyalakan lampu teras dan keluar menyambut ranselmu sebelum kamu sempat mengetuk.',
          en: 'Your father already switched on the porch light and steps out to take your bag before you can knock.',
        },
        speakerExpression: 'happy',
        choices: [
          {
            id: 'help_stir_kitchen',
            label: { id: 'Langsung cuci tangan dan bantu Ibu menata ketupat di dapur', en: 'Wash up and jump straight into the kitchen to arrange the ketupat' },
            outcomeText: {
              id: 'Lelah perjalanan langsung luntur oleh uap santan hangat dan suara takbir dari surau.',
              en: 'Travel fatigue melts in warm coconut steam and evening chants from the lane.',
            },
            statDeltas: { vitality: 6, bond: 6 },
            npcAffinityDeltas: { ibu: 6, ayah: 5 },
            reactionExpression: 'happy',
          },
          {
            id: 'sit_with_ayah_porch',
            label: { id: 'Duduk dulu di beranda menemani Ayah menyeduh kopi baru yang kamu bawa', en: 'Sit on the porch brewing the fresh coffee with your father first' },
            outcomeText: {
              id: 'Kalian mengobrol pelan sampai jam sebelas tanpa sekalipun membahas pekerjaan.',
              en: 'You talk easily until eleven without mentioning work once.',
            },
            statDeltas: { vitality: 5, bond: 6, clarity: 3 },
            npcAffinityDeltas: { ayah: 7 },
            reactionExpression: 'happy',
          },
        ],
      },
    ],
  },

  {
    id: 'sm_family_soto_legacy',
    category: 'family',
    title: { id: 'Menulis Ulang Buku Resep Ibu', en: 'Transcribing Mother’s Kitchen Book' },
    summary: {
      id: 'Halaman buku resep Ibu sudah sobek di bagian kuah soto dan sambal kacang. Susun ulang jadi buku dapur rapi bersama Ibu sebelum resepnya hilang.',
      en: 'Pages in your mother’s kitchen notebook are coming loose. Cook and transcribe her recipes together before the ink fades.',
    },
    giverNpcId: 'ibu',
    unlockAct: 4,
    deadlineTurns: 9,
    rewardStatDeltas: { vitality: 6, bond: 7, clarity: 3 },
    rewardAffinityDelta: 11,
    completionFlag: 'quest_recipe_book_done',
    mainStoryPayoffHint: {
      id: 'Memulihkan kehangatan rumah dan menyempurnakan kenangan Babak V.',
      en: 'Restores grounded warmth heading into Chapter V’s finale.',
    },
    steps: [
      {
        id: 'sm_fa7_s1',
        title: { id: 'Langkah 1 · Takaran "Secukupnya"', en: 'Step 1 · Translating "By Feel"' },
        location: { id: 'Dapur Rumah · Pagi', en: 'Home Kitchen · Morning' },
        prompt: {
          id: 'Ibu tertawa setiap kali kamu membawa timbangan digital: "Ibu nggak pernah nimbang ketumbar, Nak—cukup sejumput rasa."',
          en: 'Your mother laughs every time you reach for the kitchen scale: "I never weigh coriander—just a pinch until it smells right."',
        },
        speakerExpression: 'happy',
        choices: [
          {
            id: 'measure_her_hand',
            label: { id: 'Timbang diam-diam takaran tangan Ibu lalu tulis dua versi: gram dan "sejumput Ibu"', en: 'Weigh her pinch gently and write both grams and "Mom’s pinch" in the margins' },
            outcomeText: {
              id: 'Tujuh resep utama akhirnya punya takaran yang bisa diulang siapa pun tanpa kehilangan aromanya.',
              en: 'Seven signature dishes finally hold repeatable notes without losing their soul.',
            },
            statDeltas: { clarity: 4, bond: 5 },
            npcAffinityDeltas: { ibu: 6 },
            reactionExpression: 'happy',
          },
          {
            id: 'record_cooking_audio',
            label: { id: 'Rekam suara tawa dan petunjuk Ibu sambil menumis bumbu di wajan', en: 'Record her voice and sizzling pans while she talks through the spices' },
            outcomeText: {
              id: 'Suara cobek dan candanya tersimpan jernih—lebih hidup daripada teks semata.',
              en: 'Mortar-and-pestle rhythms and laughter stay vivid forever.',
            },
            statDeltas: { bond: 6, vitality: 3 },
            npcAffinityDeltas: { ibu: 6 },
            reactionExpression: 'happy',
          },
        ],
      },
      {
        id: 'sm_fa7_s2',
        title: { id: 'Langkah 2 · Ujian Masak Sendiri', en: 'Step 2 · Cooking Solo' },
        location: { id: 'Dapur · Siang', en: 'Kitchen · Midday' },
        prompt: {
          id: 'Ibu duduk di kursi lipat mengawasi kamu memasak sepanci kuah soto dari awal sampai matang.',
          en: 'Your mother sits on a folding stool watching you build a full pot of soto broth from scratch.',
        },
        speakerExpression: 'smirk',
        choices: [
          {
            id: 'simmer_slow_ginger',
            label: { id: 'Memarkan jahe pelan dan tahan api kecil sesuai catatan lama', en: 'Bruise the ginger gently and hold a patient low simmer' },
            outcomeText: {
              id: 'Saat Ibu mencicipi sesendok, ia mengangguk bangga: "Sudah lulus. Kamu nggak bakal kelaparan di kota mana pun."',
              en: 'One spoonful in, she nods proudly: "Graduated. You’ll never go hungry in any city."',
            },
            statDeltas: { vitality: 5, bond: 5 },
            npcAffinityDeltas: { ibu: 6, ayah: 3 },
            reactionExpression: 'happy',
          },
          {
            id: 'add_personal_twist',
            label: { id: 'Tambahkan sedikit perasan jeruk nipis segar dan daun bawang ekstra', en: 'Brighten the bowl with fresh lime zest and extra scallions' },
            outcomeText: {
              id: 'Ayah menambah nasi dua kali. Resep lama resmi punya satu garis baru darimu.',
              en: 'Your father goes back for seconds. The old recipe gains a line of yours.',
            },
            statDeltas: { vitality: 4, clarity: 3, bond: 5 },
            npcAffinityDeltas: { ibu: 5, ayah: 5 },
            reactionExpression: 'happy',
          },
        ],
      },
      {
        id: 'sm_fa7_s3',
        title: { id: 'Langkah 3 · Buku Jilid Kain', en: 'Step 3 · Cloth-Bound Kitchen Book' },
        location: { id: 'Meja Makan · Sore', en: 'Dining Table · Afternoon' },
        prompt: {
          id: 'Kamu menjilid dua salinan buku resep dengan sampul kain hijau lembut: satu di dapur rumah, satu di rakmu sendiri.',
          en: 'You bind two cloth-covered copies in soft sage linen: one for home, one for your own shelf.',
        },
        speakerExpression: 'happy',
        choices: [
          {
            id: 'dedicate_first_page',
            label: { id: 'Tulis di halaman pertama: "Untuk rumah yang selalu wangi jahe sore hari"', en: 'Inscribe page one: "For the kitchen that always smells of warm ginger at dusk"' },
            outcomeText: {
              id: 'Ibu memelukmu lama tanpa suara. Ada hal-hal yang sekarang sudah aman dari lupa.',
              en: 'Your mother holds you quietly. Some precious things are now safe from forgetting.',
            },
            statDeltas: { bond: 7, vitality: 4 },
            npcAffinityDeltas: { ibu: 7 },
            reactionExpression: 'happy',
          },
          {
            id: 'invite_neighbors_dinner',
            label: { id: 'Undang Pak Harun dan tetangga gang makan bersama merayakan buku selesai', en: 'Invite Pak Harun and alley neighbors over to celebrate the finished book' },
            outcomeText: {
              id: 'Beranda penuh piring hangat dan suara sendok beradu hingga malam.',
              en: 'The porch fills with steaming bowls and easy neighborhood chatter.',
            },
            statDeltas: { bond: 7, vitality: 4 },
            npcAffinityDeltas: { ibu: 6, ayah: 5, harun: 5 },
            reactionExpression: 'happy',
          },
        ],
      },
    ],
  },
];
