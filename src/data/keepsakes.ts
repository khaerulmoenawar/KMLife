import { Keepsake } from '@/types/story';

export const MAIN_KEEPSAKES: Record<string, Keepsake> = {
  seiko_watch: {
    id: 'seiko_watch',
    category: 'keepsake',
    name: { id: 'Jam Seiko Retak', en: 'Cracked Seiko Watch' },
    description: {
      id: 'Arloji mekanik tua milik Ayah. Kacanya retak tipis di angka empat, tapi jarum detiknya masih bangun bila digoyangkan.',
      en: 'Your father’s old mechanical watch. A hairline crack crosses the four, yet the second hand still wakes when tilted.',
    },
    originTag: { id: 'Babak I · Rumah Lama', en: 'Act I · Old House' },
    icon: 'watch',
    secretHint: {
      id: 'Membuka jalan rahasia saat gema masa lalu kembali di Babak III–V.',
      en: 'Unlocks secret paths when old echoes return in Acts III–V.',
    },
  },
  argo_ticket: {
    id: 'argo_ticket',
    category: 'keepsake',
    name: { id: 'Potongan Tiket Argo Lawu', en: 'Argo Lawu Ticket Stub' },
    description: {
      id: 'Kertas termal yang tintanya memudar di lipatan dompet. Perjalanan malam pertamamu meninggalkan kota asal.',
      en: 'Thermal paper fading along your wallet crease. Your first overnight train out of the city that raised you.',
    },
    originTag: { id: 'Babak I · Stasiun Tugu', en: 'Act I · Tugu Station' },
    icon: 'train',
  },
  kos_key: {
    id: 'kos_key',
    category: 'keepsake',
    name: { id: 'Kunci Kuningan Kamar 4', en: 'Room #4 Brass Key' },
    description: {
      id: 'Sedikit bengkok di bagian gigi—harus diputar dua kali ke kiri sambil mendorong pintu kayu yang lembap.',
      en: 'Slightly bent at the teeth; turn twice left while nudging the damp-swollen timber door.',
    },
    originTag: { id: 'Babak II · Tebet', en: 'Act II · Tebet' },
    icon: 'key',
  },
  unstamped_letter: {
    id: 'unstamped_letter',
    category: 'keepsake',
    name: { id: 'Surat Tanpa Prangko', en: 'Unstamped Letter' },
    description: {
      id: 'Dua lembar kertas bergaris dalam amplop cokelat. Kalimat terakhirnya ditulis ulang tiga kali.',
      en: 'Two lined sheets inside a brown envelope. The closing line was rewritten three times.',
    },
    originTag: { id: 'Babak I · Peron 2', en: 'Act I · Platform 2' },
    icon: 'mail',
    secretHint: {
      id: 'Membuka pengakuan khusus saat bertemu Nadia lagi bertahun-tahun kemudian.',
      en: 'Unlocks a secret confession when reuniting with Nadia years later.',
    },
  },
  cassette_rain: {
    id: 'cassette_rain',
    category: 'keepsake',
    name: { id: 'Kaset Pita Hujan C-60', en: 'C-60 Rain Cassette' },
    description: {
      id: 'Rekaman hujan sore di teras bengkel dan petikan gitar tua dari ruang musik Pak Harun.',
      en: 'Afternoon monsoon rain taped from the porch over a warm nylon-string guitar from Pak Harun.',
    },
    originTag: { id: 'Babak I · Yogyakarta', en: 'Act I · Yogyakarta' },
    icon: 'disc',
    secretHint: {
      id: 'Kunci untuk membuka ruang kreatif dan Akhir Rahasia Arsip Hujan.',
      en: 'Key to opening craft paths and the Secret Rain Archive ending.',
    },
  },
  passbook_old: {
    id: 'passbook_old',
    category: 'keepsake',
    name: { id: 'Buku Tabungan Hijau', en: 'Green Savings Passbook' },
    description: {
      id: 'Baris angka dot-matrix ungu pucat yang dicicil Ibu diam-diam selama sebelas tahun.',
      en: 'Pale violet dot-matrix rows your mother saved quietly over eleven years.',
    },
    originTag: { id: 'Babak I · Meja Makan', en: 'Act I · Dinner Table' },
    icon: 'book',
  },
  unspoken_debt: {
    id: 'unspoken_debt',
    category: 'scar',
    name: { id: 'Cicilan Tak Terucap', en: 'The Unspoken Balance' },
    description: {
      id: 'Refleks membalik layar ponsel setiap kali jam menunjukkan pukul 08.01 pagi.',
      en: 'The reflex of flipping your phone face-down whenever 08:01 AM hits.',
    },
    originTag: { id: 'Babak II · Musim Sempit', en: 'Act II · Thin Season' },
    icon: 'receipt',
  },
  tugu_promise: {
    id: 'tugu_promise',
    category: 'scar',
    name: { id: 'Janji di Peron 2', en: 'Platform 2 Promise' },
    description: {
      id: 'Kalimat yang diucapkan sambil melawan suara peluit kereta malam.',
      en: 'Words spoken over a departing train whistle.',
    },
    originTag: { id: 'Babak I · Stasiun Tugu', en: 'Act I · Tugu Station' },
    icon: 'heart-crack',
  },
  waitlist_name: {
    id: 'waitlist_name',
    category: 'scar',
    name: { id: 'Nama di Daftar Tunggu', en: 'Name on the Waitlist' },
    description: {
      id: 'Dua baris di bawah garis kelulusan—cukup tajam untuk terus disimpan di samping meja.',
      en: 'Two rows below the cutoff—just sharp enough to pin beside your desk.',
    },
    originTag: { id: 'Babak I · Pengumuman', en: 'Act I · Shortlist' },
    icon: 'feather',
  },
  quiet_burnout: {
    id: 'quiet_burnout',
    category: 'scar',
    name: { id: 'Kelelahan yang Rapi', en: 'Polite Exhaustion' },
    description: {
      id: 'Kemampuan tersenyum di rapat pagi meski kepalamu berdengung sejak Selasa.',
      en: 'Smiling cleanly through morning meetings while running on four hours of sleep.',
    },
    originTag: { id: 'Babak II · Lembur', en: 'Act II · Late Shifts' },
    icon: 'flame',
  },
  jogja_rain: {
    id: 'jogja_rain',
    category: 'memory',
    name: { id: 'Hujan Pertama di Prawirotaman', en: 'First Rain in Prawirotaman' },
    description: {
      id: 'Bau aspal hangat, dua gelas teh tawar, dan percakapan yang tidak melirik jam.',
      en: 'Warm asphalt steam, two glasses of plain tea, and a talk that ignores the clock.',
    },
    originTag: { id: 'Babak I · Yogyakarta', en: 'Act I · Yogyakarta' },
    icon: 'cloud-rain',
  },
  midnight_krl: {
    id: 'midnight_krl',
    category: 'memory',
    name: { id: 'Lampu Kota dari KRL Terakhir', en: 'Lights from the Last Train' },
    description: {
      id: 'Gerbong hampir kosong pukul sebelas lewat dua puluh dengan lampu jalan meluncur pelan.',
      en: 'A nearly empty 11:20 PM train car with city streetlamps drifting past.',
    },
    originTag: { id: 'Babak II · Jalur Komuter', en: 'Act II · Commuter Line' },
    icon: 'compass',
  },
  quiet_table: {
    id: 'quiet_table',
    category: 'memory',
    name: { id: 'Meja Makan yang Sunyi', en: 'The Quiet Dinner Table' },
    description: {
      id: 'Sore hari ketika tidak ada yang bertanya soal gaji atau target.',
      en: 'An evening when nobody asks about salaries or milestones.',
    },
    originTag: { id: 'Babak I–III · Rumah', en: 'Act I–III · Home' },
    icon: 'coffee',
  },
  morning_no_alarm: {
    id: 'morning_no_alarm',
    category: 'memory',
    name: { id: 'Pagi Tanpa Alarm', en: 'Morning Without an Alarm' },
    description: {
      id: 'Bangun pukul enam lewat sedikit karena cahaya matahari mengenai tembok.',
      en: 'Waking just past six to daylight rather than a sharp ringtone.',
    },
    originTag: { id: 'Babak II–III · Jeda', en: 'Act II–III · Pause' },
    icon: 'shield',
  },
  last_handshake: {
    id: 'last_handshake',
    category: 'memory',
    name: { id: 'Jabat Tangan di Lobi Kaca', en: 'Handshake in the Glass Lobby' },
    description: {
      id: 'Telapak dingin AC sentral dan kesadaran bahwa naik lantai selalu mengubah pemandangan.',
      en: 'AC-chilled palms and knowing every floor climbed changes who stays downstairs.',
    },
    originTag: { id: 'Babak III · SCBD', en: 'Act III · SCBD' },
    icon: 'camera',
  },
  mother_recipe: {
    id: 'mother_recipe',
    category: 'memory',
    name: { id: 'Catatan Kuah Soto Ibu', en: 'Mother’s Broth Notebook' },
    description: {
      id: 'Buku tulis cokelat: "jahe dimemarkan, jangan diiris, api kecil sampai harum."',
      en: 'A brown notebook: "bruise the ginger, never slice it; simmer low until fragrant."',
    },
    originTag: { id: 'Babak III · Bangsal Anggrek', en: 'Act III · Orchid Ward' },
    icon: 'ticket',
  },

  // --- Side Mission Reward Keepsakes (Unlock Secret Rescues & Endings in Ch 4-5!) ---
  quest_audit_drive: {
    id: 'quest_audit_drive',
    category: 'keepsake',
    name: { id: 'Diska Lepas Audit Merah', en: 'Red Audit Flash Drive' },
    description: {
      id: 'Salinan terenkripsi arsip biaya tersembunyi yang kamu amankan bersama Sinta & Tari.',
      en: 'An encrypted copy of hidden fee records secured alongside Sinta and Tari.',
    },
    originTag: { id: 'Misi Karier · Lantai 34', en: 'Career Quest · Floor 34' },
    icon: 'shield',
    secretHint: {
      id: 'Membuka opsi penyelamatan besar saat krisis Babak IV–V.',
      en: 'Unlocks a major whistleblower rescue in Chapters 4–5.',
    },
  },
  quest_zine_issue01: {
    id: 'quest_zine_issue01',
    category: 'keepsake',
    name: { id: 'Zine Edisi 01 Bertanda Tangan', en: 'Signed Zine Issue #01' },
    description: {
      id: 'Cetakan risograf 50 eksemplar hasil begadang bersama Nadia dan Raka.',
      en: 'A 50-copy risograph print run finished overnight with Nadia and Raka.',
    },
    originTag: { id: 'Misi Sosial · Pasar Malam', en: 'Social Quest · Night Market' },
    icon: 'book',
    secretHint: {
      id: 'Memperkuat jalur kreatif & pameran bersama di Babak IV–V.',
      en: 'Boosts creative gallery & studio milestones in Chapters 4–5.',
    },
  },
  quest_shop_deed_copy: {
    id: 'quest_shop_deed_copy',
    category: 'keepsake',
    name: { id: 'Cetak Biru Renovasi Bengkel', en: 'Workshop Renovation Blueprint' },
    description: {
      id: 'Gambar tangan tata ruang bengkel baru hasil diskusi panjang bersama Ayah dan Ibu.',
      en: 'Hand-drawn studio floorplan sketched with your father and mother.',
    },
    originTag: { id: 'Misi Keluarga · Rumah Lama', en: 'Family Quest · Old House' },
    icon: 'award',
    secretHint: {
      id: 'Membuka jalur penyelamatan rumah & Akhir Cahaya Sudut Jalan.',
      en: 'Unlocks the homestead rescue & Corner Beacon secret ending.',
    },
  },
  quest_station_locker_key: {
    id: 'quest_station_locker_key',
    category: 'keepsake',
    name: { id: 'Kunci Loker #19 Stasiun Tugu', en: 'Tugu Locker #19 Key' },
    description: {
      id: 'Kunci kuningan bernomor 19 berisi gulungan film dan catatan lama tahun 1998.',
      en: 'Brass key #19 holding a roll of 1998 film and handwritten notes.',
    },
    originTag: { id: 'Misi Misteri · Loker 19', en: 'Mystery Quest · Locker 19' },
    icon: 'key',
    secretHint: {
      id: 'Membuka pengungkapan tersembunyi di Babak V.',
      en: 'Unlocks a hidden archival revelation in Chapter 5.',
    },
  },
  quest_studio_charter: {
    id: 'quest_studio_charter',
    category: 'keepsake',
    name: { id: 'Piagam Koperasi Desain', en: 'Design Co-Op Charter' },
    description: {
      id: 'Perjanjian kerja adil yang kamu dan Raka tanda tangani bersama empat desainer muda.',
      en: 'A fair-pay co-op charter signed by you, Raka, and four young designers.',
    },
    originTag: { id: 'Misi Karier · Studio', en: 'Career Quest · Studio' },
    icon: 'briefcase',
  },
  quest_harun_vinyl: {
    id: 'quest_harun_vinyl',
    category: 'keepsake',
    name: { id: 'Piringan Hitam Hujan 1998', en: '1998 Rain Vinyl Pressing' },
    description: {
      id: 'Rekaman akustik malam konser kecil di gang Pak Harun yang dicetak terbatas.',
      en: 'Limited pressing from Pak Harun’s alley acoustic evening.',
    },
    originTag: { id: 'Misi Sosial · Gang Lama', en: 'Social Quest · Old Alley' },
    icon: 'music',
  },
  quest_press_card: {
    id: 'quest_press_card',
    category: 'keepsake',
    name: { id: 'Catatan Liputan Sinta', en: 'Sinta’s Reporting Notebook' },
    description: {
      id: 'Buku catatan bersampul hitam penuh garis bawah merah tentang keadilan kota.',
      en: 'A black reporter’s notebook full of red-underlined civic research.',
    },
    originTag: { id: 'Misi Misteri · Redaksi', en: 'Mystery Quest · Newsroom' },
    icon: 'star',
  },
  quest_family_album: {
    id: 'quest_family_album',
    category: 'memory',
    name: { id: 'Album Foto Beranda 2002–2026', en: 'Porch Photo Album 2002–2026' },
    description: {
      id: 'Selusin foto Lebaran yang akhirnya disusun rapi bersama Ibu dalam satu malam hujan.',
      en: 'A dozen holiday photos finally arranged chronologically with your mother.',
    },
    originTag: { id: 'Misi Keluarga · Ruang Tamu', en: 'Family Quest · Parlor' },
    icon: 'camera',
  },
};
