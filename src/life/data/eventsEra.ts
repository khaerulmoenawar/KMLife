import { LifeEventModalData, LifeState } from '../types';
import { getCityById } from './worldData';
import { getEraForYear } from '../format';

export interface EraEventCandidate {
  id: string;
  minAge: number;
  maxAge: number;
  eras?: string[]; // omit = any era
  predicate?: (state: LifeState) => boolean;
  build: (state: LifeState) => LifeEventModalData;
}

/**
 * 48 handcrafted era-authentic & life-stage events across:
 * - Toddler (1-5)
 * - Elementary & Middle School (6-14)
 * - 2000s / 2010s / 2020s / 2030s-2050s Indonesian cultural moments
 * Strictly enforces live NPCs, job state, property ownership, and real-world age bounds.
 */
export const ERA_AND_STAGE_EVENTS: EraEventCandidate[] = [
  // =========================================================================
  // TODDLER & EARLY CHILDHOOD (AGES 1-5) — 8 EVENTS
  // =========================================================================
  {
    id: 'era_tod_steps',
    minAge: 1,
    maxAge: 2,
    build: () => ({
      id: 'era_tod_steps',
      cardKind: 'CATATAN RUMAH',
      tagLabel: { id: 'TUMBUH KEMBANG', en: 'FIRST MILESTONE' },
      title: { id: 'Langkah Pertama di Ruang Tengah', en: 'First Steps Across the Living Room' },
      body: {
        id: 'Ibu merentangkan tangan di ujung karpet ruang tamu sambil memegang mainan kayu berbunyi. Kamu goyah sebentar di pinggir sofa.',
        en: 'Mom stretches her arms across the rug holding a wooden rattle. You wobble at the edge of the sofa.',
      },
      choices: [
        {
          id: 'tod_walk_bold',
          label: { id: 'Langsung melangkah cepat meski terjatuh duduk', en: 'Take bold steps even if you tumble' },
          effects: {
            primary: { health: 4, happiness: 5 },
            secondary: { leadership: 3 },
            outcomeText: { id: 'Tawa seisi rumah pecah saat kamu bangkit lagi dan berhasil memeluk lutut Ibu.', en: 'Laughter fills the room as you bounce back up into Mom’s arms.' },
          },
        },
        {
          id: 'tod_walk_careful',
          label: { id: 'Merambat pelan menyusuri pinggiran meja dulu', en: 'Hold the coffee table and test each step slowly' },
          effects: {
            primary: { smarts: 4, happiness: 3 },
            secondary: { discipline: 3 },
            outcomeText: { id: 'Pelan tapi pasti—kamu sampai tanpa sekali pun terjatuh.', en: 'Slow and steady—you cross the rug without a single fall.' },
          },
        },
      ],
    }),
  },
  {
    id: 'era_tod_blackout',
    minAge: 2,
    maxAge: 5,
    build: () => ({
      id: 'era_tod_blackout',
      cardKind: 'CATATAN RUMAH',
      tagLabel: { id: 'MALAM HUJAN', en: 'RAINY NIGHT' },
      title: { id: 'Mati Lampu Saat Hujan Deras', en: 'Power Outage in a Downpour' },
      body: {
        id: 'Listrik mendadak padam di seluruh gang. Cahaya lilin menari di dinding, sementara bayangan tangan berubah menjadi burung dan kelinci.',
        en: 'The whole street goes dark. Candlelight flickers on the wall as shadow puppets turn into birds and rabbits.',
      },
      choices: [
        {
          id: 'tod_shadow_play',
          label: { id: 'Ikut menebak bayangan tangan & membuat cerita', en: 'Guess the shadow puppets and invent stories' },
          effects: {
            primary: { smarts: 5, happiness: 6 },
            bondDeltaRole: { role: 'parent', delta: 5 },
            outcomeText: { id: 'Malam gelap berubah jadi kenangan terhangat di masa kecilmu.', en: 'A dark outage turns into one of your warmest early memories.' },
          },
        },
        {
          id: 'tod_nap_calm',
          label: { id: 'Meringkuk tenang mendengarkan suara hujan di atap', en: 'Curl up calmly listening to rain on the roof' },
          effects: {
            primary: { health: 4, stress: -4, happiness: 4 },
            outcomeText: { id: 'Kamu tertidur pulas ditemani irama hujan yang menenangkan.', en: 'You drift off easily to the rhythm of rain on tin.' },
          },
        },
      ],
    }),
  },
  {
    id: 'era_tod_posyandu',
    minAge: 2,
    maxAge: 4,
    build: () => ({
      id: 'era_tod_posyandu',
      cardKind: 'KARTU SEHAT',
      tagLabel: { id: 'POSYANDU', en: 'PEDIATRIC CHECK' },
      title: { id: 'Jadwal Imunisasi & Vitamin Posyandu', en: 'Immunization & Growth Check' },
      body: {
        id: 'Di balai RW, perawat tersenyum ramah menyiapkan tetes vitamin dan jarum imunisasi kecil. Di meja sebelah ada semangkuk bubur kacang hijau hangat.',
        en: 'At the neighborhood clinic, the nurse smiles with vitamin drops and a quick booster shot. Warm mung bean porridge waits on the next table.',
      },
      choices: [
        {
          id: 'tod_brave_shot',
          label: { id: 'Tutup mata sebentar lalu habiskan bubur kacang hijau', en: 'Squeeze eyes shut, then enjoy the warm porridge' },
          effects: {
            primary: { health: 8, happiness: 4 },
            secondary: { discipline: 3 },
            outcomeText: { id: 'Cuma terasa seperti gigitan semut—daya tahan tubuhmu makin kuat.', en: 'Just a quick pinch—your early immunity grows rock-solid.' },
          },
        },
        {
          id: 'tod_hug_parent',
          label: { id: 'Peluk erat bahu orang tua sampai selesai', en: 'Hug your parent tightly until it is over' },
          effects: {
            primary: { health: 6, happiness: 3 },
            bondDeltaRole: { role: 'parent', delta: 5 },
            outcomeText: { id: 'Air mata cepat kering begitu hadiah stiker bintang ditempel di bajumu.', en: 'Tears dry fast the second you earn a gold star sticker.' },
          },
        },
      ],
    }),
  },
  {
    id: 'era_tod_tk_draw',
    minAge: 4,
    maxAge: 5,
    build: () => ({
      id: 'era_tod_tk_draw',
      cardKind: 'CATATAN RUMAH',
      tagLabel: { id: 'LOMBA MEWARNAI TK', en: 'KINDERGARTEN ART' },
      title: { id: 'Lomba Menggambar Gunung & Sawah', en: 'Kindergarten Drawing Contest' },
      body: {
        id: 'Semua teman menggambar dua gunung kembar dengan matahari di tengah. Krayon warna ungunya patah, tapi kertasmu masih putih bersih.',
        en: 'Every classmate draws twin mountains with a rising sun. Your purple crayon snaps, yet your page is wide open.',
      },
      choices: [
        {
          id: 'tod_draw_wild',
          label: { id: 'Gambar kota roket warna-warni keluar garis', en: 'Draw a wild colorful rocket city outside the lines' },
          effects: {
            primary: { smarts: 6, happiness: 7 },
            secondary: { charm: 4 },
            outcomeText: { id: 'Guru TK memajang gambarmu di papan depan kelas sepanjang bulan.', en: 'Your teacher pins your rocket city to the front board all month.' },
          },
        },
        {
          id: 'tod_draw_neat',
          label: { id: 'Warnai rapi setapak demi setapak sampai penuh', en: 'Color neatly inside every single line' },
          effects: {
            primary: { smarts: 4, happiness: 5 },
            secondary: { discipline: 5 },
            skillXp: { craft: 25 },
            outcomeText: { id: 'Kamu membawa pulang piala kecil Juara Harapan dan senyum bangga.', en: 'You bring home a tiny runner-up trophy and a wide grin.' },
          },
        },
      ],
    }),
  },
  {
    id: 'era_tod_tricycle',
    minAge: 3,
    maxAge: 5,
    build: () => ({
      id: 'era_tod_tricycle',
      cardKind: 'CATATAN RUMAH',
      tagLabel: { id: 'SORE DI GANG', en: 'AFTERNOON PLAY' },
      title: { id: 'Belajar Mengayuh Sepeda Roda Tiga', en: 'Learning the Tricycle' },
      body: {
        id: 'Sepeda roda tiga bekas sepupu akhirnya diwariskan kepadamu. Rantainya berdecit sedikit, tapi belnya nyaring sekali.',
        en: 'Your cousin’s hand-me-down tricycle is finally yours. The chain squeaks slightly, and the brass bell rings loud.',
      },
      choices: [
        {
          id: 'tod_bike_loop',
          label: { id: 'Kayuh keliling teras sambil bunyikan bel terus-terusan', en: 'Pedal laps around the porch ringing the bell nonstop' },
          effects: {
            primary: { health: 6, happiness: 7 },
            outcomeText: { id: 'Kaki makin kuat dan semua tetangga melambaikan tangan.', en: 'Your legs grow stronger and every neighbor waves back.' },
          },
        },
        {
          id: 'tod_bike_share',
          label: { id: 'Gantian main dengan anak tetangga sebelah rumah', en: 'Take turns riding with the neighbor kid next door' },
          effects: {
            primary: { happiness: 6 },
            secondary: { network: 5, charm: 4 },
            outcomeText: { id: 'Kamu mendapat teman bermain pertama yang kelak satu SD denganmu.', en: 'You make your first neighborhood buddy before elementary school.' },
          },
        },
      ],
    }),
  },
  {
    id: 'era_tod_veggies',
    minAge: 2,
    maxAge: 5,
    build: () => ({
      id: 'era_tod_veggies',
      cardKind: 'CATATAN RUMAH',
      tagLabel: { id: 'MEJA MAKAN', en: 'DINNER TABLE' },
      title: { id: 'Sayur Bayam & Telur Dadar', en: 'Spinach Soup & Crispy Omelette' },
      body: {
        id: 'Semangkuk sayur bayam bening mengepul di depanmu. Kamu sebenarnya hanya mengincar telur dadar garing di sebelahnya.',
        en: 'A bowl of clear spinach soup steams in front of you. You are really eyeing the crispy omelette next to it.',
      },
      choices: [
        {
          id: 'tod_eat_all',
          label: { id: 'Habiskan sayur dulu biar cepat tinggi', en: 'Finish the greens first to grow strong' },
          effects: {
            primary: { health: 6, happiness: 2 },
            secondary: { discipline: 4 },
            outcomeText: { id: 'Piring bersih licin—hadiahnya potongan pepaya dingin dari kulkas.', en: 'Clean plate—rewarded with chilled papaya slices.' },
          },
        },
        {
          id: 'tod_negotiate_egg',
          label: { id: 'Tawar setengah mangkuk sayur dengan dua sendok telur', en: 'Bargain half the spinach for extra omelette' },
          effects: {
            primary: { health: 3, happiness: 6 },
            skillXp: { negotiation: 20 },
            outcomeText: { id: 'Bakat negosiasimu ternyata sudah terlihat bahkan sebelum masuk SD.', en: 'Your negotiation instincts show up long before elementary school.' },
          },
        },
      ],
    }),
  },

  // =========================================================================
  // ELEMENTARY & MIDDLE SCHOOL (AGES 6-14) — 10 EVENTS
  // =========================================================================
  {
    id: 'era_kid_warnet',
    minAge: 9,
    maxAge: 14,
    eras: ['era_2000s', 'era_2010s'],
    build: () => ({
      id: 'era_kid_warnet',
      cardKind: 'PESAN MASUK',
      tagLabel: { id: 'ERA WARNET', en: 'CYBERCAFÉ ERA' },
      title: { id: 'Billing Warnet Tersisa 5 Menit!', en: '5 Minutes Left on the Cybercafé Timer!' },
      body: {
        id: 'Komputer bilik nomor 7 berbunyi nyaring: "Waktu Anda tinggal lima menit." Teman sekelas mengajak patungan paket 2 jam lagi, padahal uang jajanmu pas-pasan.',
        en: 'Booth #7 chimes loudly: "Five minutes remaining." Classmates want to pool money for two more hours, using up your whole weekly allowance.',
      },
      choices: [
        {
          id: 'warnet_stop',
          label: { id: 'Matikan PC tepat waktu & simpan sisa uang di celengan', en: 'Log off on time and save your allowance' },
          effects: {
            primary: { smarts: 3 },
            secondary: { discipline: 6 },
            cashDelta: 50_000,
            outcomeText: { id: 'Kamu pulang sebelum magrib dan celenganmu makin berat.', en: 'You make it home before dusk with a heavier piggy bank.' },
          },
        },
        {
          id: 'warnet_extend',
          label: { id: 'Tambah 1 jam untuk tuntaskan mabar & cetak kliping tugas', en: 'Add 1 hour for one final match and print homework' },
          costCash: 15_000,
          effects: {
            primary: { happiness: 8, smarts: 2 },
            secondary: { network: 5 },
            outcomeText: { id: 'Tim kalian menang tipis dan tugas klipingmu ikut beres di printer kasir.', en: 'Your squad pulls off a clutch win and prints the school project too.' },
          },
        },
      ],
    }),
  },
  {
    id: 'era_kid_pramuka',
    minAge: 8,
    maxAge: 14,
    build: () => ({
      id: 'era_kid_pramuka',
      cardKind: 'CATATAN RUMAH',
      tagLabel: { id: 'PERSAMI SEKOLAH', en: 'SCHOOL CAMP' },
      title: { id: 'Hujan Deras Saat Kemah Pramuka', en: 'Downpour During School Scout Camp' },
      body: {
        id: 'Tenda regu sebelah mulai tergenang air hujan di malam api unggun. Regumu masih kering, tapi agak sempit jika berbagi.',
        en: 'The neighboring squad’s tent floods before campfire night. Your tent is dry, though already snug.',
      },
      choices: [
        {
          id: 'camp_share',
          label: { id: 'Ajak mereka berteduh bareng & gali parit kecil sekeliling tenda', en: 'Invite them in and dig a drainage trench together' },
          effects: {
            primary: { happiness: 6, health: -2 },
            secondary: { leadership: 7, network: 6 },
            skillXp: { leadership: 35 },
            outcomeText: { id: 'Malam itu penuh cerita horor dan tawa—kamu dipercaya jadi pemimpin regu.', en: 'That cramped rainy night earns you lifelong respect as squad leader.' },
          },
        },
        {
          id: 'camp_dry',
          label: { id: 'Pinjamkan jas hujan cadangan & jaga perlengkapan regumu tetap kering', en: 'Lend spare raincoats and keep your own gear dry' },
          effects: {
            primary: { health: 4, smarts: 3 },
            secondary: { discipline: 4 },
            outcomeText: { id: 'Pagi harinya regumu paling bugar untuk lomba tali-temali.', en: 'By sunrise your team is rested and sweeps the knot-tying drill.' },
          },
        },
      ],
    }),
  },
  {
    id: 'era_kid_treasurer',
    minAge: 10,
    maxAge: 14,
    build: () => ({
      id: 'era_kid_treasurer',
      cardKind: 'PERSIMPANGAN',
      tagLabel: { id: 'KAS KELAS', en: 'CLASS TREASURER' },
      title: { id: 'Uang Kas Kelas Lebih Rp 45.000', en: 'Rp 45,000 Surplus in the Class Kitty' },
      body: {
        id: 'Sebagai bendahara kelas, kamu baru sadar catatan iuran lebih Rp 45.000 karena ada dua teman lupa dicatat. Tak ada satu pun yang menanyakan.',
        en: 'As class treasurer, you spot Rp 45,000 extra because two classmates forgot to sign the ledger. Nobody noticed.',
      },
      choices: [
        {
          id: 'kas_report',
          label: { id: 'Umumkan transparan di papan tulis & kembalikan atau masukkan kas', en: 'Post the exact surplus transparently for the whole class' },
          effects: {
            primary: { happiness: 6 },
            secondary: { leadership: 6, network: 5 },
            setFlag: { honest_treasurer: true },
            outcomeText: { id: 'Wali kelas memuji integritasmu di depan semua murid.', en: 'Your homeroom teacher commends your honesty in front of everyone.' },
          },
        },
        {
          id: 'kas_snacks',
          label: { id: 'Belikan es teh & gorengan untuk satu kelas sepulang ujian', en: 'Treat the class to iced tea and snacks after exams' },
          effects: {
            primary: { happiness: 8 },
            secondary: { charm: 6, network: 6 },
            outcomeText: { id: 'Satu kelas bersorak—tapi kamu belajar pentingnya mencatat uang dengan rapi.', en: 'The whole class cheers, and you learn to keep tighter books.' },
          },
        },
      ],
    }),
  },
  {
    id: 'era_kid_olympiad',
    minAge: 9,
    maxAge: 14,
    build: () => ({
      id: 'era_kid_olympiad',
      cardKind: 'PESAN MASUK',
      tagLabel: { id: 'OLIMPIADE SAINS', en: 'SCIENCE OLYMPIAD' },
      title: { id: 'Dipilih Mewakili Sekolah di Olimpiade Kota', en: 'Picked for the City Science Olympiad' },
      body: {
        id: 'Guru matematika menawari tempat di tim olimpiade kota. Artinya tiga pekan ke depan waktu bermain sore akan terpotong latihan soal.',
        en: 'Your math teacher offers you a slot on the city Olympiad team. Three weeks of afternoon play will become problem drills.',
      },
      choices: [
        {
          id: 'olymp_join',
          label: { id: 'Ambil tantangan & latihan tiap sore di perpustakaan', en: 'Accept and drill problems every afternoon' },
          effects: {
            primary: { smarts: 9, stress: 5 },
            secondary: { intellect: 8, discipline: 6 },
            setFlag: { youth_olympiad: true },
            outcomeText: { id: 'Piagam perunggu kota menjadi bukti bahwa kerja tekun selalu meninggalkan jejak.', en: 'A city bronze certificate proves quiet effort leaves a mark.' },
          },
        },
        {
          id: 'olymp_balance',
          label: { id: 'Ikut sebagai cadangan sambil tetap jaga jam main & istirahat', en: 'Join as alternate while keeping afternoons balanced' },
          effects: {
            primary: { smarts: 4, happiness: 6, health: 3 },
            outcomeText: { id: 'Kamu tetap belajar banyak tanpa kehilangan masa kecil yang ceria.', en: 'You pick up new tricks without burning out your childhood.' },
          },
        },
      ],
    }),
  },
  {
    id: 'era_kid_bully_stand',
    minAge: 8,
    maxAge: 14,
    build: () => ({
      id: 'era_kid_bully_stand',
      cardKind: 'PERSIMPANGAN',
      tagLabel: { id: 'HALAMAN SEKOLAH', en: 'SCHOOLYARD' },
      title: { id: 'Teman Pendiam Disembunyikan Tasnya', en: 'Quiet Classmate’s Backpack Is Hidden' },
      body: {
        id: 'Sepulang sekolah, tiga anak paling ramai menyembunyikan tas milik teman sekelasmu yang paling pendiam di atas loker belakang.',
        en: 'After the bell, three loud kids hide your quietest classmate’s backpack behind the back lockers.',
      },
      choices: [
        {
          id: 'stand_up',
          label: { id: 'Ambilkan tasnya terang-terangan & temani pulang sampai gerbang', en: 'Retrieve the bag openly and walk them to the gate' },
          effects: {
            primary: { happiness: 7, stress: 2 },
            secondary: { leadership: 8, charm: 5 },
            setFlag: { stood_up_kid: true },
            outcomeText: { id: 'Mereka mundur tanpa ribut. Temanmu menatapmu dengan lega yang tak pernah lupa.', en: 'They back down quietly. Your classmate never forgets that afternoon.' },
          },
        },
        {
          id: 'tell_teacher',
          label: { id: 'Lapor diam-diam ke guru piket biar ditangani tanpa bentrok', en: 'Alert the duty teacher quietly so it ends without a fight' },
          effects: {
            primary: { smarts: 4, happiness: 4 },
            secondary: { discipline: 5 },
            outcomeText: { id: 'Guru piket langsung turun tangan dan tas kembali utuh dalam lima menit.', en: 'The duty teacher steps in and the bag is back within five minutes.' },
          },
        },
      ],
    }),
  },
  {
    id: 'era_kid_layangan',
    minAge: 7,
    maxAge: 13,
    build: () => ({
      id: 'era_kid_layangan',
      cardKind: 'CATATAN RUMAH',
      tagLabel: { id: 'ANGIN KEMARAU', en: 'DRY SEASON WIND' },
      title: { id: 'Musim Layangan & Gelasan Sore', en: 'Dry-Season Kite Battles' },
      body: {
        id: 'Langit jam empat sore penuh layangan warna-warni. Satu layangan besar putus dan melayang pelan menuju lapangan kosong.',
        en: 'The 4 PM sky fills with paper kites. A big diamond kite snaps loose and drifts toward the empty field.',
      },
      choices: [
        {
          id: 'kite_chase',
          label: { id: 'Kejar bareng rombongan bocah gang sambil jaga jalan', en: 'Sprint across the field with the neighborhood crew' },
          effects: {
            primary: { health: 6, happiness: 8 },
            secondary: { network: 4 },
            outcomeText: { id: 'Keringat bercucuran, sandal nyaris copot, tapi layangan itu mendarat tepat di tanganmu.', en: 'Sweat pouring, sandals flapping—the kite lands straight in your palms.' },
          },
        },
        {
          id: 'kite_craft',
          label: { id: 'Rakit rangka bambu sendiri di teras biar terbang paling stabil', en: 'Carve your own bamboo frame on the porch for steady flight' },
          effects: {
            primary: { smarts: 4, happiness: 6 },
            skillXp: { craft: 35 },
            outcomeText: { id: 'Layangan buatan tanganmu bertahan paling tinggi sampai matahari terbenam.', en: 'Your handmade kite outflies every store-bought one until sunset.' },
          },
        },
      ],
    }),
  },
  {
    id: 'era_kid_english_comic',
    minAge: 8,
    maxAge: 14,
    build: () => ({
      id: 'era_kid_english_comic',
      cardKind: 'CATATAN RUMAH',
      tagLabel: { id: 'BUKU & GIM', en: 'BOOKS & GAMES' },
      title: { id: 'Kamus Saku & Gim Berbahasa Inggris', en: 'Pocket Dictionary & English RPGs' },
      body: {
        id: 'Kamu menemukan gim petualangan seru dan buku cerita bekas yang semuanya berbahasa Inggris tanpa terjemahan.',
        en: 'You stumble on a gripping adventure game and secondhand novel—entirely in English with no translation.',
      },
      choices: [
        {
          id: 'kid_eng_grind',
          label: { id: 'Main sambil buka kamus saku tiap menemukan kata baru', en: 'Play with a pocket dictionary open beside you' },
          effects: {
            primary: { smarts: 5, happiness: 5 },
            secondary: { english: 10 },
            outcomeText: { id: 'Tanpa terasa, kosakata Inggrismu melesat jauh di atas teman seangkatan.', en: 'Without realizing it, your English leaps ahead of your entire grade.' },
          },
        },
        {
          id: 'kid_eng_guess',
          label: { id: 'Tebak dari gambar & nikmati petualangannya saja', en: 'Guess from the artwork and enjoy the ride' },
          effects: {
            primary: { happiness: 7 },
            secondary: { english: 4 },
            outcomeText: { id: 'Meski kadang salah pencet tombol, petualangan itu bikin imajinasimu liar.', en: 'Even with a few wrong dialogue picks, the world fires up your imagination.' },
          },
        },
      ],
    }),
  },

  // =========================================================================
  // ERA 2000s / 2010s TEEN & ADULT CULTURAL MOMENTS (AGES 15-48)
  // =========================================================================
  {
    id: 'era_2000s_sms_rbt',
    minAge: 15,
    maxAge: 28,
    eras: ['era_2000s'],
    build: () => ({
      id: 'era_2000s_sms_rbt',
      cardKind: 'PESAN MASUK',
      tagLabel: { id: 'ERA 2000-AN · PULSA', en: '2000s · PREPAID SMS' },
      title: { id: 'Pulsa Terpotong Nada Sambung & SMS Tengah Malam', en: 'Ringback Tones & Midnight SMS Bills' },
      body: {
        id: 'Ponsel layar monokrommu bergetar tiap lima menit. Tarif SMS murah tengah malam bikin obrolan tak kunjung selesai sampai pukul dua pagi.',
        en: 'Your monochrome phone buzzes every five minutes. Cheap midnight SMS promos keep conversations going past 2 AM.',
      },
      choices: [
        {
          id: 'sms_sleep',
          label: { id: 'Tutup obrolan jam 10 malam & hemat pulsa untuk buku', en: 'Wrap up by 10 PM and save credit for books' },
          effects: {
            primary: { health: 4, smarts: 3 },
            secondary: { discipline: 5 },
            outcomeText: { id: 'Besok pagi kamu satu-satunya yang tidak mengantuk di kelas/kantor.', en: 'Next morning you are the only one wide awake.' },
          },
        },
        {
          id: 'sms_chat',
          label: { id: 'Lanjut saling balas pesan sampai ngantuk bersama', en: 'Keep texting until you both fall asleep' },
          effects: {
            primary: { happiness: 8, health: -2 },
            secondary: { charm: 5, network: 4 },
            outcomeText: { id: 'Jempol pegal mengetik tombol T9, tapi senyummu bertahan sampai besok.', en: 'Thumbs sore from T9 keypads, smile lasting all week.' },
          },
        },
      ],
    }),
  },
  {
    id: 'era_2010s_ojol_boom',
    minAge: 18,
    maxAge: 45,
    eras: ['era_2010s'],
    build: (state) => ({
      id: 'era_2010s_ojol_boom',
      cardKind: 'PESAN MASUK',
      tagLabel: { id: 'ERA 2010-AN · EKONOMI DIGITAL', en: '2010s · RIDE-HAILING BOOM' },
      title: { id: `Jaket Hijau & Promo Ongkir di ${getCityById(state.cityId).name}`, en: `App Couriers & Flash Promos in ${getCityById(state.cityId).name}` },
      body: {
        id: 'Aplikasi pesan-antar dan ojek daring mendadak mengubah ritme kota. Teman-teman mulai memesan kopi setiap siang karena diskon 50%.',
        en: 'Delivery apps and green-jacket riders transform daily city rhythm. Everyone orders iced coffee daily thanks to 50% promo codes.',
      },
      choices: [
        {
          id: 'ojol_cook',
          label: { id: 'Manfaatkan aplikasi buat jualan kecil alih-alih jajan terus', en: 'Use the delivery boom to sell snacks instead of overspending' },
          effects: {
            cashDelta: 2_400_000,
            skillXp: { business: 40 },
            secondary: { discipline: 5 },
            outcomeText: { id: 'Di saat orang lain konsumtif, kamu justru mencicipi manisnya omzet daring.', en: 'While everyone burns promos, you catch the seller tailwind.' },
          },
        },
        {
          id: 'ojol_comfort',
          label: { id: 'Nikmati kepraktisan biar hemat waktu perjalanan (Rp 600rb)', en: 'Pay for convenience and reclaim commute hours (Rp 600k)' },
          costCash: 600_000,
          effects: {
            primary: { stress: -7, happiness: 6 },
            outcomeText: { id: 'Waktu dua jam di jalan kini berubah jadi jam istirahat yang waras.', en: 'Two hours of gridlock turn back into restful evenings.' },
          },
        },
      ],
    }),
  },
  {
    id: 'era_2010s_kopisusu',
    minAge: 18,
    maxAge: 42,
    eras: ['era_2010s', 'era_2020s'],
    build: () => ({
      id: 'era_2010s_kopisusu',
      cardKind: 'NOTA DANA',
      tagLabel: { id: 'GAYA HIDUP KOTA', en: 'URBAN HABIT' },
      title: { id: 'Audit Kecil: Kopi Susu & Langganan Streaming', en: 'Quiet Leak: Daily Iced Coffee & Subscriptions' },
      body: {
        id: 'Saat mengecek mutasi rekening tiga bulan terakhir, pengeluaran kecil Rp 25–45 ribu tiap hari ternyata menumpuk jadi jutaan rupiah.',
        en: 'Reviewing three months of bank statements reveals Rp 25k–45k daily treats quietly adding up to millions.',
      },
      choices: [
        {
          id: 'coffee_brew',
          label: { id: 'Beli alat seduh rumah Rp 450rb & potong pengeluaran bocor', en: 'Buy a Rp 450k home brewer and plug the leak' },
          costCash: 450_000,
          effects: {
            cashDelta: 3_600_000,
            secondary: { discipline: 7 },
            skillXp: { cooking: 25 },
            outcomeText: { id: 'Dalam setahun, tabunganmu bertambah Rp 3,6 jt hanya dari kebiasaan kecil yang dirapikan.', en: 'Over a year, trimming tiny leaks adds Rp 3.6M back to savings.' },
          },
        },
        {
          id: 'coffee_social',
          label: { id: 'Tetap nongkrong kedai kopi dua kali seminggu demi relasi', en: 'Keep twice-weekly café chats for creative networking' },
          costCash: 900_000,
          effects: {
            primary: { happiness: 6, stress: -4 },
            secondary: { network: 6, charm: 3 },
            outcomeText: { id: 'Obrolan santai di meja sudut justru membuahkan kenalan profesional baru.', en: 'Unplanned café tables spark surprisingly valuable connections.' },
          },
        },
      ],
    }),
  },
  {
    id: 'era_2010s_mlm_friend',
    minAge: 19,
    maxAge: 40,
    build: () => ({
      id: 'era_2010s_mlm_friend',
      cardKind: 'PESAN MASUK',
      tagLabel: { id: 'UNDANGAN NGOPI', en: 'COFFEE INVITE' },
      title: { id: '"Bro, Mau Ngajak Diskusi Bisnis Passive Income!"', en: '"Hey! Let’s Grab Coffee About Passive Income!"' },
      body: {
        id: 'Teman lama yang tiga tahun tak pernah menyapa tiba-tiba mengajak bertemu di kafe mal—ternyata membawa map presentasi skema rekrutmen berjenjang.',
        en: 'An old acquaintance silent for three years invites you to a mall café—and pulls out a binder pitching a pyramid recruitment scheme.',
      },
      choices: [
        {
          id: 'mlm_polite_no',
          label: { id: 'Tolak tegas namun sopan, bayar kopi sendiri & pulang', en: 'Decline firmly yet kindly, pay your own coffee, and leave' },
          costCash: 60_000,
          effects: {
            primary: { smarts: 4 },
            secondary: { discipline: 5 },
            skillXp: { negotiation: 25 },
            outcomeText: { id: 'Dompet selamat, martabat utuh, dan tidak ada permusuhan.', en: 'Wallet intact, dignity intact, zero awkward drama.' },
          },
        },
        {
          id: 'mlm_silver',
          label: { id: '[Lidah Perak] Balik arah obrolan jadi silaturahmi tulus tanpa beli paket', en: '[Silver-Tongued] Pivot smoothly into genuine catch-up without buying in' },
          requiredTrait: 'silver_tongued',
          effects: {
            primary: { happiness: 5, smarts: 4 },
            secondary: { charm: 8, network: 6 },
            outcomeText: { id: 'Dalam sepuluh menit map presentasi ditutup, dan kalian justru tertawa mengenang masa sekolah.', en: 'Within ten minutes the binder closes and you end up genuinely catching up.' },
          },
        },
        {
          id: 'mlm_buy_starter',
          label: { id: 'Tidak enak menolak — beli paket starter Rp 2,5 jt saja', en: 'Too awkward to say no — buy the Rp 2.5M starter kit' },
          costCash: 2_500_000,
          effects: {
            primary: { stress: 6, happiness: -5 },
            outcomeText: { id: 'Kardus produk menumpuk di pojok kamar sebagai pengingat mahal untuk berani berkata tidak.', en: 'Unsold boxes sit in your corner—an expensive lesson in saying no.' },
          },
        },
      ],
    }),
  },
  {
    id: 'era_city_flood',
    minAge: 16,
    maxAge: 65,
    build: (state) => ({
      id: 'era_city_flood',
      cardKind: 'CATATAN RUMAH',
      tagLabel: { id: `CUACA EKSTREM · ${getCityById(state.cityId).name.toUpperCase()}`, en: `STORM SEASON · ${getCityById(state.cityId).name.toUpperCase()}` },
      title: { id: 'Hujan 12 Jam & Genangan Masuk Teras', en: '12-Hour Storm & Floodwater at the Porch' },
      body: {
        id: 'Air selokan meluap setinggi mata kaki saat fajar. Warga RT mulai bergotong royong menaikkan perabot dan membuka dapur umum.',
        en: 'Drainage overflows ankle-deep by dawn. Neighbors rally to lift furniture and set up a shared kitchen.',
      },
      choices: [
        {
          id: 'flood_help',
          label: { id: 'Turun bantu dapur umum & evakuasi warga lansia', en: 'Join the neighborhood relief effort & help seniors' },
          effects: {
            primary: { health: -3, happiness: 8 },
            secondary: { leadership: 7, network: 7 },
            outcomeText: { id: 'Badan pegal, tapi rasa kebersamaan di lingkunganmu terasa sangat nyata.', en: 'Sore shoulders, yet your neighborhood feels closer than ever.' },
          },
        },
        {
          id: 'flood_protect',
          label: { id: 'Amankan dokumen penting & perbaiki tanggul rumah sendiri', en: 'Waterproof family documents and sandbag your own home' },
          effects: {
            primary: { stress: -2, smarts: 3 },
            secondary: { discipline: 5 },
            outcomeText: { id: 'Semua ijazah, akta, dan elektronik selamat tanpa kerusakan sepeser pun.', en: 'Every deed, certificate, and laptop stays dry and unharmed.' },
          },
        },
      ],
    }),
  },

  // =========================================================================
  // ERA 2020s MODERN INDONESIA (WFH, AI, TECH WINTER, CFD, PAYLATER)
  // =========================================================================
  {
    id: 'era_2020s_wfh_zoom',
    minAge: 18,
    maxAge: 55,
    eras: ['era_2020s', 'era_2030s'],
    predicate: (s) => Boolean(s.job),
    build: (state) => ({
      id: 'era_2020s_wfh_zoom',
      cardKind: 'MEMO KANTOR',
      tagLabel: { id: 'KERJA HIBRIDA', en: 'HYBRID WORK' },
      title: { id: 'Rapat Direksi Daring & Koneksi Terputus', en: 'Executive Video Call & Wi-Fi Drop' },
      body: {
        id: `Tiga menit sebelum giliranmu memaparkan laporan di ${state.job?.organization ?? 'kantor'}, modem rumah berkedip merah dan suara tukang tahu bulat melintas di depan pagar.`,
        en: `Three minutes before your turn to present at ${state.job?.organization ?? 'work'}, the home router blinks red right as a loudspeaker street vendor rolls past.`,
      },
      choices: [
        {
          id: 'wfh_tether',
          label: { id: 'Langsung tethering ponsel, kirim slide PDF cadangan & presentasi tenang', en: 'Switch to phone hotspot, share backup PDF, and present calmly' },
          effects: {
            primary: { stress: 3, smarts: 4 },
            secondary: { leadership: 6, discipline: 5 },
            cashDelta: 2_500_000,
            outcomeText: { id: 'Ketenanganmu di tengah gangguan teknis justru menuai pujian atasan dan bonus kinerja.', en: 'Staying composed under chaos wins executive praise and a spot bonus.' },
          },
        },
        {
          id: 'wfh_calm_trait',
          label: { id: '[Tenang di Krisis] Pimpin rapat audio-only yang ringkas 7 menit', en: '[Calm Under Fire] Lead a razor-sharp 7-minute audio briefing' },
          requiredTrait: 'calm_under_fire',
          effects: {
            primary: { happiness: 6, stress: -3 },
            secondary: { leadership: 9, charm: 5 },
            cashDelta: 4_000_000,
            outcomeText: { id: 'Direksi menyebut presentasimu yang paling jernih sepanjang kuartal.', en: 'Directors call it the sharpest briefing of the quarter.' },
          },
        },
        {
          id: 'wfh_reschedule',
          label: { id: 'Minta izin tunda 15 menit sambil lari ke kafe terdekat', en: 'Ask for 15 minutes and dash to the nearest café Wi-Fi' },
          costCash: 85_000,
          effects: {
            primary: { stress: 5 },
            outcomeText: { id: 'Presentasi tetap berjalan lancar meski napasmu sedikit memburu.', en: 'You pull it off cleanly, slightly out of breath.' },
          },
        },
      ],
    }),
  },
  {
    id: 'era_2020s_ai_wave',
    minAge: 18,
    maxAge: 56,
    eras: ['era_2020s', 'era_2030s'],
    predicate: (s) => Boolean(s.job),
    build: () => ({
      id: 'era_2020s_ai_wave',
      cardKind: 'MEMO KANTOR',
      tagLabel: { id: 'GELOMBANG AI', en: 'AI SHIFT' },
      title: { id: 'Otomatisasi AI Masuk ke Divisimu', en: 'AI Automation Lands in Your Department' },
      body: {
        id: 'Manajemen memperkenalkan alat AI yang memangkas waktu kerja laporan dari dua hari jadi dua jam. Sebagian rekan panik, sebagian lain apatis.',
        en: 'Leadership rolls out AI tools cutting two-day reports down to two hours. Half the team panics; the other half ignores it.',
      },
      choices: [
        {
          id: 'ai_master',
          label: { id: 'Ambil kursus otomasi Rp 1,8 jt & jadi mentor AI bagi tim', en: 'Invest Rp 1.8M to master workflows and mentor the team' },
          costCash: 1_800_000,
          effects: {
            primary: { smarts: 8, stress: 3 },
            secondary: { intellect: 8, leadership: 7 },
            skillXp: { craft: 55 },
            setFlag: { ai_adapter: true },
            outcomeText: { id: 'Alih-alih tergeser, kamu justru jadi orang pertama yang dicari saat merancang sistem baru.', en: 'Instead of being replaced, you become the go-to architect of new workflows.' },
          },
        },
        {
          id: 'ai_human_edge',
          label: { id: 'Fokus perkuat hubungan klien & penilaian empatik yang tak terganti mesin', en: 'Double down on client trust and human judgment' },
          effects: {
            primary: { happiness: 5 },
            secondary: { charm: 7, network: 7 },
            skillXp: { negotiation: 45 },
            outcomeText: { id: 'Klien besar tetap meminta namamu secara langsung di setiap rapat strategis.', en: 'Key clients keep asking for you personally in strategic negotiations.' },
          },
        },
      ],
    }),
  },
  {
    id: 'era_2020s_tech_winter',
    minAge: 21,
    maxAge: 52,
    eras: ['era_2020s'],
    predicate: (s) => Boolean(s.job && !s.job.isPns && !s.job.isMinister),
    build: (state) => ({
      id: 'era_2020s_tech_winter',
      cardKind: 'MEMO KANTOR',
      tagLabel: { id: 'EFISIENSI KANTOR', en: 'COST RESTRUCTURING' },
      title: { id: 'Isu Efisiensi & Restrukturisasi Divisi', en: 'Restructuring & Layoff Whispers' },
      body: {
        id: `Di ${state.job?.organization ?? 'kantor'}, rapat mendadak ruang kaca makin sering terjadi. Rumor pemangkasan 15% karyawan mulai beredar di grup internal.`,
        en: `Closed-door HR meetings multiply at ${state.job?.organization ?? 'the office'}. Rumors of a 15% headcount cut ripple through group chats.`,
      },
      choices: [
        {
          id: 'winter_prove',
          label: { id: 'Rapikan dokumentasi dampak kerjamu & siapkan dana darurat', en: 'Document measurable impact and shore up your emergency fund' },
          effects: {
            primary: { stress: 4, smarts: 4 },
            secondary: { discipline: 7, leadership: 4 },
            outcomeText: { id: 'Namamu masuk daftar talenta inti yang dipertahankan manajemen.', en: 'Your clear track record puts you squarely on the retention list.' },
          },
        },
        {
          id: 'winter_network',
          label: { id: 'Perbarui CV, hubungi 5 relasi industri & buka opsi cadangan', en: 'Refresh your portfolio and quietly sound out 5 industry contacts' },
          effects: {
            primary: { stress: -2 },
            secondary: { network: 8 },
            cashDelta: 1_500_000,
            outcomeText: { id: 'Kamu menemukan ketenangan baru: nilai dirimu tidak hanya bergantung pada satu kantor.', en: 'You realize your value extends far beyond one employer.' },
          },
        },
      ],
    }),
  },
  {
    id: 'era_2020s_crypto_fomo',
    minAge: 18,
    maxAge: 50,
    eras: ['era_2020s', 'era_2030s'],
    build: () => ({
      id: 'era_2020s_crypto_fomo',
      cardKind: 'NOTA DANA',
      tagLabel: { id: 'FOMO PASAR', en: 'MARKET HYPE' },
      title: { id: 'Grup Tongkrongan Ramai Koin Meme +400%', en: 'Group Chat Goes Wild Over a +400% Meme Coin' },
      body: {
        id: 'Tiga teman mengunggah tangkapan layar cuan harian dan mengajakmu ikut masuk malam ini sebelum "terbang ke bulan".',
        en: 'Three friends drop green daily-profit screenshots urging you to jump in tonight before it "moons".',
      },
      choices: [
        {
          id: 'fomo_skip',
          label: { id: 'Tetap disiplin pada portofolio terukur & matikan notifikasi', en: 'Stick to your long-term plan and mute the hype' },
          effects: {
            primary: { stress: -5, smarts: 5 },
            secondary: { discipline: 8 },
            outcomeText: { id: 'Dua minggu kemudian koin itu anjlok 82%. Tidurmu tetap nyenyak.', en: 'Two weeks later the token craters 82%. You sleep soundly.' },
          },
        },
        {
          id: 'fomo_small_bet',
          label: { id: 'Uji nyali pakai uang dingin Rp 2 jt saja (siap untung atau hangus)', en: 'Risk only Rp 2M of cold play money' },
          costCash: 2_000_000,
          effects: {
            cashDelta: 3_400_000,
            primary: { stress: 6, happiness: 4 },
            outcomeText: { id: 'Kamu berhasil keluar cepat sebelum koreksi dan mengantongi untung tipis Rp 1,4 jt.', en: 'You exit right before the dump and pocket a lucky Rp 1.4M profit.' },
          },
        },
        {
          id: 'fomo_overthinker',
          label: { id: '[Overthinker] Cek audit smart contract & peringatkan teman sebelum rug-pull', en: '[Overthinker] Audit the contract and warn friends before the rug-pull' },
          requiredTrait: 'overthinker',
          effects: {
            primary: { smarts: 6, happiness: 6 },
            secondary: { intellect: 7, network: 8 },
            outcomeText: { id: 'Temuanmu soal dompet dev menyelamatkan tabungan dua sahabatmu.', en: 'Spotting the unlocked dev wallet saves two friends from losing their savings.' },
          },
        },
      ],
    }),
  },
  {
    id: 'era_2020s_cfd_run',
    minAge: 16,
    maxAge: 62,
    build: () => ({
      id: 'era_2020s_cfd_run',
      cardKind: 'KARTU SEHAT',
      tagLabel: { id: 'MINGGU PAGI · CFD', en: 'CAR-FREE DAY' },
      title: { id: 'Undangan Lari 10K & Sarapan Bubur Ayam', en: 'Sunday 10K Run & Street Porridge' },
      body: {
        id: 'Udara jam enam pagi masih sejuk. Komunitas lari mengajakmu mencoba rute 10K pertama, dilanjutkan sarapan hangat bersama.',
        en: 'The 6 AM air is crisp. A neighborhood running crew invites you to try your first 10K, followed by hot chicken porridge.',
      },
      choices: [
        {
          id: 'cfd_go',
          label: { id: 'Ikat tali sepatu & tuntaskan 10K dengan ritme sendiri', en: 'Lace up and finish 10K at your own steady pace' },
          effects: {
            primary: { health: 9, stress: -8, happiness: 8 },
            secondary: { network: 5, discipline: 5 },
            outcomeText: { id: 'Garis finis membuatmu sadar tubuh ini sanggup melangkah jauh lebih kuat dari dugaanmu.', en: 'Crossing the finish proves your body is far stronger than you assumed.' },
          },
        },
        {
          id: 'cfd_walk',
          label: { id: 'Jalan santai 5K saja sambil ngobrol & nikmati pagi', en: 'Take a relaxed 5K walk and savor the morning' },
          effects: {
            primary: { health: 5, stress: -7, happiness: 7 },
            outcomeText: { id: 'Tanpa ngejar catatan waktu, Minggu pagimu terasa segar luar biasa.', en: 'No stopwatch pressure—just a genuinely refreshing Sunday.' },
          },
        },
      ],
    }),
  },
  {
    id: 'era_2020s_tax_spt',
    minAge: 21,
    maxAge: 60,
    predicate: (s) => Boolean(s.job || s.businesses.length > 0),
    build: () => ({
      id: 'era_2020s_tax_spt',
      cardKind: 'NOTA DANA',
      tagLabel: { id: 'AKHIR MARET · SPT', en: 'TAX SEASON' },
      title: { id: 'Tenggat Lapor SPT Tahunan Tinggal 48 Jam', en: 'Annual Tax Filing Due in 48 Hours' },
      body: {
        id: 'Bukti potong pajak, daftar aset, dan rekening investasi harus diselaraskan sebelum sistem daring penuh sesak di malam terakhir.',
        en: 'Withholding slips, asset listings, and investment accounts need reconciling before the online portal jams on deadline night.',
      },
      choices: [
        {
          id: 'spt_clean',
          label: { id: 'Rapikan sendiri malam ini dengan spreadsheet rapi', en: 'Reconcile everything tonight in a clean spreadsheet' },
          effects: {
            primary: { smarts: 4, stress: 2 },
            secondary: { discipline: 6 },
            outcomeText: { id: 'Bukti Penerimaan Elektronik masuk kotak masuk—sekalian bikin arus kasmu makin transparan.', en: 'Filing receipt lands in your inbox—and gives you crystal clarity on your net worth.' },
          },
        },
        {
          id: 'spt_consultant',
          label: { id: 'Pakai jasa konsultan pajak terdaftar (Rp 1,2 jt)', en: 'Hire a licensed tax advisor (Rp 1.2M)' },
          costCash: 1_200_000,
          effects: {
            primary: { stress: -5 },
            secondary: { intellect: 3 },
            outcomeText: { id: 'Semua pelaporan beres tanpa pusing dan kamu mendapat tips optimasi legal.', en: 'Filed cleanly with zero headache plus legal deduction tips.' },
          },
        },
      ],
    }),
  },

  // =========================================================================
  // ERA 2030s-2050s FUTURE NUSANTARA (AGES 18-80)
  // =========================================================================
  {
    id: 'era_2030s_solar_heat',
    minAge: 25,
    maxAge: 75,
    eras: ['era_2030s', 'era_2045', 'era_2050s'],
    predicate: (s) => s.properties.length > 0,
    build: () => ({
      id: 'era_2030s_solar_heat',
      cardKind: 'CATATAN RUMAH',
      tagLabel: { id: 'ERA 2030-AN+ · ENERGI SURYA', en: '2030s+ · SOLAR HOME' },
      title: { id: 'Gelombang Panas Kota & Insentif Panel Surya Atap', en: 'Urban Heatwave & Rooftop Solar Incentive' },
      body: {
        id: 'Suhu siang tembus 37°C dan tagihan listrik AC melonjak tajam. Pemerintah membuka subsidi pemasangan panel surya rumah tangga.',
        en: 'Midday heat hits 37°C and cooling bills spike. A new municipal rebate opens for rooftop solar panels.',
      },
      choices: [
        {
          id: 'solar_install',
          label: { id: 'Pasang panel surya atap (Rp 18 jt — hemat tagihan jangka panjang)', en: 'Install rooftop solar (Rp 18M — long-term energy savings)' },
          costCash: 18_000_000,
          effects: {
            primary: { happiness: 7, health: 4 },
            secondary: { intellect: 4 },
            setFlag: { has_solar_home: true },
            outcomeText: { id: 'Tagihan listrik turun hampir 60% dan rumahmu jadi percontohan hemat energi di kompleks.', en: 'Power bills drop nearly 60% and your home becomes a neighborhood model.' },
          },
        },
        {
          id: 'solar_trees',
          label: { id: 'Tanam pohon peneduh & pasang insulasi atap hemat (Rp 3 jt)', en: 'Plant shade trees & install passive roof insulation (Rp 3M)' },
          costCash: 3_000_000,
          effects: {
            primary: { health: 5, happiness: 6 },
            outcomeText: { id: 'Halaman terasa jauh lebih adem dan burung pagi kembali singgah.', en: 'The yard drops several degrees cooler and morning birds return.' },
          },
        },
      ],
    }),
  },
  {
    id: 'era_2030s_rail_corridor',
    minAge: 20,
    maxAge: 70,
    eras: ['era_2030s', 'era_2045', 'era_2050s'],
    build: (state) => ({
      id: 'era_2030s_rail_corridor',
      cardKind: 'PESAN MASUK',
      tagLabel: { id: 'ERA KERETA CEPAT', en: 'HIGH-SPEED CORRIDOR' },
      title: { id: `Koridor Kereta Cepat Buka Peluang di ${getCityById(state.cityId).name}`, en: `High-Speed Rail Opens New Links to ${getCityById(state.cityId).name}` },
      body: {
        id: 'Jalur kereta cepat antarkota kini memangkas perjalanan lintas pulau menjadi hitungan jam. Banyak profesional mulai bekerja lintas kota tanpa pindah rumah.',
        en: 'Intercity high-speed rail trims cross-province trips to under two hours, sparking cross-city collaborations.',
      },
      choices: [
        {
          id: 'rail_expand',
          label: { id: 'Ambil proyek lintas kota untuk perluas pasar & jaringan', en: 'Take on cross-city projects to expand your reach' },
          effects: {
            cashDelta: 6_500_000,
            primary: { stress: 4 },
            secondary: { network: 9, leadership: 4 },
            outcomeText: { id: 'Pagi rapat di ibu kota, malam sudah kembali makan malam bersama keluarga.', en: 'Morning pitch in the capital, back home by dinner.' },
          },
        },
        {
          id: 'rail_slow',
          label: { id: 'Gunakan akhir pekan untuk mengunjungi kerabat di kota tetangga', en: 'Use the fast line for relaxed weekend family visits' },
          costCash: 1_200_000,
          effects: {
            primary: { happiness: 9, stress: -7 },
            bondDeltaAll: 5,
            outcomeText: { id: 'Jarak tak lagi jadi alasan untuk melewatkan makan siang bersama orang tersayang.', en: 'Distance stops being an excuse to miss family lunches.' },
          },
        },
      ],
    }),
  },
  {
    id: 'era_senior_memoir',
    minAge: 62,
    maxAge: 85,
    build: (state) => ({
      id: 'era_senior_memoir',
      cardKind: 'CATATAN RUMAH',
      tagLabel: { id: 'MASA PURNABAKTI', en: 'GOLDEN YEARS' },
      title: { id: 'Menulis Buku Kenangan Keluarga', en: 'Writing a Family Memoir' },
      body: {
        id: `Di meja teras ${getCityById(state.cityId).name}, tumpukan foto lama dan catatan hidupmu sejak tahun ${state.birthYear} menanti dirangkai menjadi warisan cerita.`,
        en: `On your porch table in ${getCityById(state.cityId).name}, decades of photos and notes since ${state.birthYear} wait to be bound into a family heirloom.`,
      },
      choices: [
        {
          id: 'memoir_write',
          label: { id: 'Tulis jujur termasuk kegagalan & pelajaran terbesarmu', en: 'Write honestly—including the detours and hard lessons' },
          effects: {
            primary: { happiness: 11, stress: -8, smarts: 4 },
            bondDeltaAll: 8,
            setFlag: { wrote_memoir: true },
            keepsake: {
              kind: 'polaroid',
              title: { id: 'Memoar Keluarga', en: 'Family Memoir' },
              subtitle: { id: `Kisah ${state.name}`, en: `Story of ${state.name}` },
              stampText: 'WARISAN',
              detailLines: [
                { id: 'Ditulis di teras sore sebagai pengingat bagi generasi penerus.', en: 'Written on a quiet porch for the next generation.' },
              ],
            },
            outcomeText: { id: 'Halaman demi halaman membawa damai—semua luka lama kini punya tempatnya.', en: 'Page by page brings quiet peace—even the old scars make sense now.' },
          },
        },
        {
          id: 'memoir_audio',
          label: { id: 'Rekam obrolan suara santai bareng keluarga sambil minum teh', en: 'Record warm voice stories over afternoon tea' },
          effects: {
            primary: { happiness: 10, health: 3 },
            bondDeltaAll: 10,
            outcomeText: { id: 'Tawa yang terekam sore itu menjadi harta paling mahal yang mereka simpan.', en: 'The laughter captured that afternoon becomes their most treasured keepsake.' },
          },
        },
      ],
    }),
  },
  {
    id: 'era_senior_community',
    minAge: 58,
    maxAge: 82,
    build: () => ({
      id: 'era_senior_community',
      cardKind: 'PESAN MASUK',
      tagLabel: { id: 'KOMUNITAS LANSIA AKTIF', en: 'ACTIVE SENIOR GUILD' },
      title: { id: 'Diajak Mengajar Kelas Gratis di Taman Baca', en: 'Invited to Mentor at a Community Reading Park' },
      body: {
        id: 'Anak-anak sekitar kompleks sering berkumpul di taman baca RT. Pengurus mengajakmu berbagi pengalaman hidup dan bercerita tiap Sabtu pagi.',
        en: 'Local kids gather at the neighborhood reading park. Organizers invite you to share stories and mentor on Saturday mornings.',
      },
      choices: [
        {
          id: 'senior_mentor',
          label: { id: 'Terima dengan senang hati & sumbang rak buku kecil (Rp 1,5 jt)', en: 'Accept gladly and donate a small bookshelf (Rp 1.5M)' },
          costCash: 1_500_000,
          effects: {
            primary: { happiness: 12, health: 4, stress: -8 },
            secondary: { leadership: 6, network: 6 },
            outcomeText: { id: 'Sabtu pagimu kembali punya tujuan yang menyalakan semangat muda.', en: 'Saturday mornings light up with fresh purpose.' },
          },
        },
        {
          id: 'senior_visit',
          label: { id: 'Hadir sesekali sebagai pendongeng tamu tanpa biaya', en: 'Drop by occasionally as a guest storyteller' },
          effects: {
            primary: { happiness: 8, stress: -5 },
            outcomeText: { id: 'Mata berbinar anak-anak membuatmu merasa usia hanyalah angka.', en: 'Wide-eyed kids remind you that age is only a number.' },
          },
        },
      ],
    }),
  },
  {
    id: 'era_adult_neighbor_arisan',
    minAge: 23,
    maxAge: 68,
    build: () => ({
      id: 'era_adult_neighbor_arisan',
      cardKind: 'CATATAN RUMAH',
      tagLabel: { id: 'WARGA RT', en: 'NEIGHBORHOOD' },
      title: { id: 'Undangan Kerja Bakti & Arisan Bulanan RT', en: 'Neighborhood Cleanup & Monthly Gathering' },
      body: {
        id: 'Minggu pagi grup RT ramai mengingatkan kerja bakti selokan dan arisan sederhana Rp 300rb. Jadwalmu sebenarnya padat.',
        en: 'The neighborhood chat buzzes about Sunday drainage cleanup and a modest Rp 300k community pool. Your week was exhausting.',
      },
      choices: [
        {
          id: 'rt_join',
          label: { id: 'Hadir bawa gorengan hangat & kenalan dengan tetangga baru (Rp 300rb)', en: 'Show up with warm snacks and meet the neighbors (Rp 300k)' },
          costCash: 300_000,
          effects: {
            primary: { happiness: 6, health: 3 },
            secondary: { network: 8, charm: 4 },
            outcomeText: { id: 'Saat kelak butuh bantuan darurat, tetangga sebelah adalah keluarga terdekat.', en: 'In an emergency, trusted neighbors are worth more than gold.' },
          },
        },
        {
          id: 'rt_donate',
          label: { id: 'Titip iuran konsumsi Rp 250rb & gunakan Minggu untuk pulihkan tenaga', en: 'Chip in Rp 250k for snacks and rest up at home' },
          costCash: 250_000,
          effects: {
            primary: { stress: -6, health: 4 },
            outcomeText: { id: 'Warga tetap menghargai partisipasimu dan kamu mendapat tidur siang yang berkualitas.', en: 'Neighbors appreciate the gesture and you get real rest.' },
          },
        },
      ],
    }),
  },
  {
    id: 'era_adult_hobby_sideproject',
    minAge: 20,
    maxAge: 52,
    build: () => ({
      id: 'era_adult_hobby_sideproject',
      cardKind: 'PERSIMPANGAN',
      tagLabel: { id: 'PROYEK AKHIR PEKAN', en: 'WEEKEND SPARK' },
      title: { id: 'Ide Kecil yang Mulai Dilirik Orang Asing', en: 'A Weekend Project Catches Real Interest' },
      body: {
        id: 'Karya kecil yang kamu buat di waktu luang—entah templat, resep, atau tulisan—mendadak dibagikan ratusan orang dan ada yang ingin membelinya.',
        en: 'Something you built purely for fun on weekends—a template, recipe, or essay—gets shared widely and strangers offer to pay for it.',
      },
      choices: [
        {
          id: 'sp_monetize',
          label: { id: 'Kemas jadi produk digital berbayar & luncurkan akhir pekan ini', en: 'Package it cleanly and launch a paid mini-product' },
          effects: {
            cashDelta: 4_800_000,
            primary: { happiness: 8, stress: 3 },
            skillXp: { business: 45, craft: 30 },
            outcomeText: { id: 'Notifikasi pembayaran pertama dari orang asing rasanya tak terlupakan.', en: 'Your first payment ping from a total stranger hits like magic.' },
          },
        },
        {
          id: 'sp_opensource',
          label: { id: 'Bagikan gratis untuk komunitas demi bangun reputasi jangka panjang', en: 'Release it free for the community to build long-term reputation' },
          effects: {
            primary: { happiness: 7 },
            secondary: { network: 10, charm: 6 },
            outcomeText: { id: 'Namamu mulai dikenal hangat di komunitas dan membuka undangan berbicara.', en: 'Your name earns warm community trust and speaking invites.' },
          },
        },
      ],
    }),
  },
  {
    id: 'era_adult_mentor_junior',
    minAge: 28,
    maxAge: 60,
    predicate: (s) => Boolean(s.job),
    build: () => ({
      id: 'era_adult_mentor_junior',
      cardKind: 'MEMO KANTOR',
      tagLabel: { id: 'REGENERASI', en: 'MENTORSHIP' },
      title: { id: 'Anak Magang Cemerlang Tapi Kurang Percaya Diri', en: 'Bright Intern Struggling With Imposter Syndrome' },
      body: {
        id: 'Seorang anak magang di timmu punya analisis tajam, tetapi selalu diam di rapat karena takut salah bicara di depan senior.',
        en: 'An intern on your team has sharp instincts yet stays silent in meetings out of fear of speaking up.',
      },
      choices: [
        {
          id: 'mentor_coach',
          label: { id: 'Luangkan 30 menit tiap Jumat untuk melatih presentasinya', en: 'Spend 30 minutes every Friday coaching their pitch' },
          effects: {
            primary: { happiness: 8, stress: 2 },
            secondary: { leadership: 9, network: 6 },
            skillXp: { leadership: 50 },
            setFlag: { mentored_intern: true },
            outcomeText: { id: 'Di akhir masa magang, presentasinya memukau direksi—dan kamu punya sekutu setia di industri.', en: 'Their final presentation stuns leadership—and earns you a loyal industry ally.' },
          },
        },
        {
          id: 'mentor_written',
          label: { id: 'Beri panggung lewat laporan tertulis yang mencantumkan namanya jelas', en: 'Credit their name prominently on the written executive memo' },
          effects: {
            primary: { happiness: 5 },
            secondary: { leadership: 5 },
            outcomeText: { id: 'Pengakuan yang adil langsung menumbuhkan keberaniannya perlahan.', en: 'Fair credit quietly builds their confidence.' },
          },
        },
      ],
    }),
  },
  {
    id: 'era_adult_sleep_crisis',
    minAge: 22,
    maxAge: 55,
    predicate: (s) => s.primary.stress >= 45 || s.burnoutRisk >= 45,
    build: () => ({
      id: 'era_adult_sleep_crisis',
      cardKind: 'KARTU SEHAT',
      tagLabel: { id: 'SINYAL KELELAHAN', en: 'BURNOUT WARNING' },
      title: { id: 'Jam Tiga Pagi, Mata Masih Menatap Langit-Langit', en: '3 AM Staring at the Ceiling' },
      body: {
        id: 'Sudah sepekan dadamu terasa berat setiap malam Minggu dan alarm pagi seperti musuh besar. Tubuhmu sedang memohon jeda.',
        en: 'For a week your chest tightens every Sunday evening and the morning alarm feels hostile. Your body is asking for a reset.',
      },
      choices: [
        {
          id: 'burnout_leave',
          label: { id: 'Ambil cuti 3 hari, matikan notifikasi kerja & konseling (Rp 800rb)', en: 'Take 3 days off, mute work, and book therapy (Rp 800k)' },
          costCash: 800_000,
          effects: {
            primary: { stress: -20, health: 9, happiness: 9 },
            outcomeText: { id: 'Menjauh sebentar ternyata mengembalikan warna dunia yang sempat abu-abu.', en: 'Stepping back brings color back to a world that had gone gray.' },
          },
        },
        {
          id: 'burnout_walk',
          label: { id: 'Atur ulang jam tidur, kurangi kafein & jalan kaki sore rutin', en: 'Reset bedtime, cut late caffeine, and walk every evening' },
          effects: {
            primary: { stress: -12, health: 6, happiness: 5 },
            secondary: { discipline: 5 },
            outcomeText: { id: 'Perubahan kecil yang konsisten perlahan menurunkan detak cemasmu.', en: 'Small steady habits slowly dial down the anxious hum.' },
          },
        },
      ],
    }),
  },
  {
    id: 'era_teen_band_fest',
    minAge: 15,
    maxAge: 18,
    build: () => ({
      id: 'era_teen_band_fest',
      cardKind: 'PESAN MASUK',
      tagLabel: { id: 'PENSI SMA', en: 'HIGH SCHOOL FEST' },
      title: { id: 'Panitia Pensi SMA Kekurangan Dana Sponsor', en: 'High School Arts Fest Short on Sponsors' },
      body: {
        id: 'Tiga minggu menuju pentas seni tahunan, dua sponsor lokal mundur mendadak. Panitia kebingungan antara mengecilkan panggung atau turun jualan.',
        en: 'Three weeks before the annual school arts festival, two local sponsors pull out. The committee debates scaling down or fundraising hard.',
      },
      choices: [
        {
          id: 'pensi_pitch',
          label: { id: 'Turun langsung melobi kedai & UMKM sekitar sekolah', en: 'Pitch local cafés and neighborhood shops yourself' },
          effects: {
            primary: { happiness: 7, stress: 3 },
            secondary: { network: 8, charm: 6, leadership: 6 },
            skillXp: { negotiation: 45, business: 30 },
            outcomeText: { id: 'Tiga UMKM setuju jadi sponsor—pensi sukses besar dan namamu dikenal satu sekolah.', en: 'Three local shops sign on—the festival sells out and your pitch skills shine.' },
          },
        },
        {
          id: 'pensi_lean',
          label: { id: 'Rancang panggung akustik intim yang hemat biaya tapi berkesan', en: 'Redesign an intimate acoustic stage within budget' },
          effects: {
            primary: { smarts: 5, happiness: 6 },
            secondary: { discipline: 5 },
            skillXp: { craft: 35 },
            outcomeText: { id: 'Tanpa utang panitia sepeser pun, malam akustik itu jadi pensi paling hangat.', en: 'Zero deficit, and everyone calls it the warmest show in years.' },
          },
        },
      ],
    }),
  },
  {
    id: 'era_uni_kos_cooking',
    minAge: 18,
    maxAge: 23,
    build: () => ({
      id: 'era_uni_kos_cooking',
      cardKind: 'CATATAN RUMAH',
      tagLabel: { id: 'TANGGAL TUA', en: 'END OF MONTH' },
      title: { id: 'Tanggal 26 & Rice Cooker Serbaguna', en: 'The 26th of the Month & One Rice Cooker' },
      body: {
        id: 'Sisa uang bulanan menipis sebelum kiriman atau gaji berikutnya turun. Satu rice cooker kecil jadi satu-satunya harapan di kamar.',
        en: 'Monthly cash runs thin before the next payday. One small rice cooker stands between you and survival.',
      },
      choices: [
        {
          id: 'kos_cook',
          label: { id: 'Belanja sayur pasar pagi & masak sup hangat bareng teman sebelah', en: 'Hit the morning market and cook soup with hallmates' },
          costCash: 75_000,
          effects: {
            primary: { health: 6, happiness: 7 },
            skillXp: { cooking: 40 },
            secondary: { network: 4 },
            outcomeText: { id: 'Makan rame-rame di atas koran bekas ternyata jauh lebih nikmat dari restoran mahal.', en: 'Sharing hot soup on the floor beats any pricey restaurant.' },
          },
        },
        {
          id: 'kos_instant',
          label: { id: 'Bertahan dengan mi instan & telur rebus biar hemat maksimal', en: 'Survive on instant noodles and boiled eggs to save cash' },
          effects: {
            primary: { health: -4, happiness: 2 },
            secondary: { discipline: 4 },
            outcomeText: { id: 'Dompet aman sampai tanggal satu, meski perut sedikit protes.', en: 'Budget survives till the first, though your stomach complains.' },
          },
        },
      ],
    }),
  },
  {
    id: 'era_adult_volunteer_blood',
    minAge: 18,
    maxAge: 60,
    predicate: (s) => s.primary.health >= 55,
    build: () => ({
      id: 'era_adult_volunteer_blood',
      cardKind: 'KARTU SEHAT',
      tagLabel: { id: 'DONOR DARAH', en: 'BLOOD DRIVE' },
      title: { id: 'Mobil Donor Darah PMI di Depan Gedung', en: 'Red Cross Blood Drive Outside' },
      body: {
        id: 'Stok golongan darahmu sedang menipis minggu ini. Antreannya cuma dua puluh menit dan tersedia susu cokelat serta cek tensi gratis.',
        en: 'Your blood type is running low this week. The line is twenty minutes with free blood-pressure screening and chocolate milk.',
      },
      choices: [
        {
          id: 'donor_yes',
          label: { id: 'Ikut donor darah & cek kesehatan rutin', en: 'Donate blood and get a quick health check' },
          effects: {
            primary: { health: 6, happiness: 9, stress: -5 },
            outcomeText: { id: 'Satu kantong darahmu hari ini mungkin menyelamatkan seseorang yang tak pernah kamu kenal.', en: 'One pint today quietly saves a stranger you will never meet.' },
          },
        },
        {
          id: 'donor_share',
          label: { id: 'Bagikan infonya ke grup teman karena jadwalmu sedang padat', en: 'Share the blood-drive alert to your group chats' },
          effects: {
            primary: { happiness: 4 },
            secondary: { network: 3 },
            outcomeText: { id: 'Dua temanmu langsung datang mengisi formulir sore itu juga.', en: 'Two friends drop by to donate that same afternoon.' },
          },
        },
      ],
    }),
  },
];

export function pickEraEventForYear(state: LifeState, rand: () => number): LifeEventModalData | null {
  const era = getEraForYear(state.currentYear).id;
  const seen = new Set(state.seenEventIds ?? []);
  const eligible = ERA_AND_STAGE_EVENTS.filter((e) => {
    if (seen.has(e.id)) return false;
    if (state.age < e.minAge || state.age > e.maxAge) return false;
    if (e.eras && !e.eras.includes(era)) return false;
    if (e.predicate && !e.predicate(state)) return false;
    return true;
  });
  if (eligible.length === 0) return null;
  const picked = eligible[Math.floor(rand() * eligible.length)];
  return picked.build(state);
}
