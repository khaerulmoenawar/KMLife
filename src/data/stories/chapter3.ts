import { StoryNode } from '@/types/story';

/**
 * Chapter 3 — Babak III: Persimpangan Sunyi (21 Handcrafted Bilingual Nodes, Ages 25–28)
 */
export const CHAPTER3_NODES: Record<string, StoryNode> = {
  c3_01_appendix_c: {
    id: 'c3_01_appendix_c',
    act: 3,
    chapter: { id: 'Babak III · Meja Rapat', en: 'Chapter III · The Boardroom' },
    age: 26,
    year: 2021,
    location: { id: 'Ruang Rapat Kaca · Pukul 17.15', en: 'Glass Boardroom · 17:15' },
    title: { id: 'Tanda Tangan di Halaman Lampiran', en: 'Initials on Appendix C' },
    atmosphere: 'crimson',
    speaker: { npcId: 'bima', expression: 'smirk' },
    allowGhostEcho: true,
    paragraphs: [
      {
        id: 'Kini parafmu duduk di lembar persetujuan proyek bernilai miliaran. Di halaman lampiran sembilan, risiko biaya bagi pembeli kecil di daerah dibulatkan terlalu manis.',
        en: 'Your initials now govern multi-billion sign-offs. On appendix page nine, fee exposure for small regional buyers is rounded suspiciously smooth.',
      },
      {
        id: 'Pak Bima mengetuk pulpennya sekali. "Satu paraf lagi, lalu promosi manajermu kita umumkan Senin pagi."',
        en: 'Pak Bima taps his pen once. "One initial, and your director-track promotion goes out Monday."',
      },
    ],
    callbacks: [
      {
        id: 'cb_c3_pinjol',
        condition: { requiredFlags: { took_pinjol: true } },
        callbackLabel: { id: 'Gema Tahun 2017', en: 'Echo from 2017' },
        text: {
          id: 'Kamu membaca denda kecil di halaman sembilan dan langsung mengenali rasa dingin notifikasi pukul 08.01 dulu.',
          en: 'Reading the fine-print fee on page nine, you instantly feel the chill of those old 8:01 AM alerts.',
        },
      },
    ],
    choices: [
      {
        id: 'sign_appendix_c',
        label: { id: 'Bubuhkan paraf — amankan promosi selagi tangga terbuka', en: 'Initial the page — lock the promotion while the ladder is down' },
        subtext: { id: 'Kenyamanan finansial instan, retakan sunyi di dalam.', en: 'Immediate climb, quiet internal fracture.' },
        impactHints: ['fortune', 'clarity', 'bond'],
        isPivotal: true,
        baseCommunityShare: 0.24,
        outcome: {
          narrative: {
            id: 'Tinta biru mengering dalam tiga detik. Senin pagi namamu naik di pengumuman resmi lengkap dengan akses lift eksekutif.',
            en: 'Blue ink dries in three seconds. Monday brings a corner desk and executive badge.',
          },
          statDeltas: { fortune: 16, clarity: -11, bond: -5 },
          npcAffinityDeltas: { bima: 12, tari: -10, sinta: -8 },
          npcReaction: { npcId: 'bima', expression: 'happy' },
          flagMutations: [{ key: 'compromised_ethics', value: true }],
          nextNodeId: 'c3_02_golden_cage',
        },
      },
      {
        id: 'refuse_record_memo',
        label: { id: 'Tolak menandatangani — catat seluruh celah itu tertulis di email resmi', en: 'Refuse to sign — put every flaw on written record' },
        subtext: { id: 'Kamu hampir pasti kehilangan kursi ini, tapi tidak namamu sendiri.', en: 'Likely costs the chair, preserves your name.' },
        impactHints: ['clarity', 'fortune', 'bond'],
        isPivotal: true,
        baseCommunityShare: 0.38,
        outcome: {
          narrative: {
            id: 'Ruangan turun tiga derajat. Kamu menutup map, menyalin catatan ke kepatuhan, dan mulai mengemasi mug keramikmu.',
            en: 'The room cools three degrees. You close the binder, copy compliance, and pack your mug.',
          },
          statDeltas: { clarity: 13, fortune: -10, bond: 6 },
          npcAffinityDeltas: { bima: -14, sinta: 14, tari: 10 },
          npcReaction: { npcId: 'bima', expression: 'angry' },
          flagMutations: [{ key: 'whistle_stance', value: true }, { key: 'honesty_score', increment: 2 }],
          nextNodeId: 'c3_02_quiet_exit',
        },
      },
      {
        id: 'midnight_rewrite',
        label: { id: 'Ajukan revisi klausul semalam — cari jalan tengah tanpa membakar jembatan', en: 'Draft a midnight rewrite — strip the trap without blowing the deal' },
        subtext: { id: 'Tali tipis yang menuntut ketelitian tinggi.', en: 'A narrow wire requiring sharp execution.' },
        impactHints: ['clarity', 'vitality', 'fortune'],
        isPivotal: true,
        baseCommunityShare: 0.38,
        outcome: {
          narrative: {
            id: 'Kamu meminta waktu sampai pukul delapan pagi dan langsung membuka lembar hitungan bersama Tari.',
            en: 'You buy until 8 AM and immediately open the fee model alongside Tari.',
          },
          statDeltas: { vitality: -4, clarity: 4 },
          nextNodeId: 'c3_02_middle_wire',
        },
      },
    ],
  },

  c3_02_golden_cage: {
    id: 'c3_02_golden_cage',
    act: 3,
    chapter: { id: 'Babak III · Lobi Kaca', en: 'Chapter III · Glass Lobby' },
    age: 26,
    year: 2021,
    location: { id: 'Apartemen Studio · Kuningan', en: 'Studio Flat · Kuningan' },
    title: { id: 'Pantulan di Pintu Lift Baja', en: 'Reflection in Brushed Steel' },
    atmosphere: 'obsidian',
    speaker: { npcId: 'bima', expression: 'smirk' },
    paragraphs: [
      {
        id: 'Apartemen barumu tenang dan wangi kayu cedar. Di grup kuliah, teman-teman mulai menyebut namamu dengan nada setengah kagum, setengah berjarak.',
        en: 'Your new flat smells of cedar with high views over the toll road. Old friends mention your title with half-admiration, half-distance.',
      },
    ],
    choices: [
      {
        id: 'aim_director_32',
        label: { id: 'Kejar kursi direktur sebelum tiga puluh dua — jadikan rekening perisai', en: 'Push for partner before thirty-two — build permanent armor' },
        impactHints: ['fortune', 'bond', 'vitality'],
        baseCommunityShare: 0.45,
        outcome: {
          narrative: {
            id: 'Jabat tanganmu di lobi kaca kian tegas, sementara daftar orang yang menelepon tanpa urusan kerja kian pendek.',
            en: 'Your lobby handshake firms up while the list of friends calling without an agenda shrinks.',
          },
          statDeltas: { fortune: 12, bond: -8, vitality: -5 },
          npcAffinityDeltas: { bima: 10 },
          flagMutations: [{ key: 'chased_summit', value: true }],
          grantKeepsakeId: 'last_handshake',
          nextNodeId: 'c3_03_elevator_steel',
        },
      },
      {
        id: 'shield_juniors_quiet',
        label: { id: 'Pakai posisimu melindungi staf junior dari lembur tak masuk akal', en: 'Spend your new capital shielding junior hires from toxic hours' },
        impactHints: ['bond', 'clarity', 'fortune'],
        baseCommunityShare: 0.55,
        outcome: {
          narrative: {
            id: 'Kamu memangkas rapat Jumat malam yang tak perlu. Dua analis muda menaruh martabak hangat di mejamu suatu sore.',
            en: 'You kill pointless Friday meetings. Two juniors drop warm martabak on your desk.',
          },
          statDeltas: { bond: 8, clarity: 7, fortune: -3 },
          npcAffinityDeltas: { tari: 8 },
          flagMutations: [{ key: 'quiet_protector', value: true }],
          nextNodeId: 'c3_03_shield_juniors',
        },
      },
    ],
  },

  c3_02_quiet_exit: {
    id: 'c3_02_quiet_exit',
    act: 3,
    chapter: { id: 'Babak III · Kartu Nonaktif', en: 'Chapter III · Deactivated Badge' },
    age: 26,
    year: 2021,
    location: { id: 'Trotoar Sudirman · Rabu Sore', en: 'Sudirman Sidewalk · Wednesday' },
    title: { id: 'Pukul Lima Tanpa Kalender', en: 'Five O’Clock With a Blank Week' },
    atmosphere: 'sage',
    speaker: { npcId: 'sinta', expression: 'happy' },
    paragraphs: [
      {
        id: 'Kartu aksesmu mati pukul lima di hari Rabu. Dua rekan mengirim pesan pribadi: "Makasih sudah bicara." Sinta Dewi menjemputmu di lobi membawa dua es teh.',
        en: 'Your badge deactivates at five on Wednesday. Two coworkers text private thanks. Sinta meets you downstairs with two iced teas.',
      },
    ],
    choices: [
      {
        id: 'take_coastal_pause',
        label: { id: 'Ambil jeda dua minggu di pesisir selatan — pulihkan napas dulu', en: 'Take two quiet weeks by the southern coast — recover first' },
        impactHints: ['vitality', 'clarity', 'fortune'],
        baseCommunityShare: 0.52,
        outcome: {
          narrative: {
            id: 'Pagi ketiga di dekat laut, kamu bangun pukul enam lewat sedikit karena cahaya matahari—tanpa alarm.',
            en: 'Morning three by the sea, you wake past six to daylight alone.',
          },
          statDeltas: { vitality: 12, clarity: 7, fortune: -5 },
          flagMutations: [{ key: 'healed_breather', value: true }],
          grantKeepsakeId: 'morning_no_alarm',
          nextNodeId: 'c3_03_coastal_pause',
        },
      },
      {
        id: 'open_solo_practice',
        label: { id: 'Langsung buka konsultasi mandiri Senin depan bersama Raka', en: 'Launch independent consulting Monday alongside Raka' },
        impactHints: ['fortune', 'clarity'],
        baseCommunityShare: 0.48,
        outcome: {
          narrative: {
            id: 'Satu klien lama langsung membalas pekan kedua—buktimu bahwa keahlian tidak ikut mati bersama kartu akses.',
            en: 'A former contact signs in week two—proof your craft didn’t deactivate with your lanyard.',
          },
          statDeltas: { fortune: 9, clarity: 5, vitality: -3 },
          npcAffinityDeltas: { raka: 8 },
          flagMutations: [{ key: 'solo_consultant', value: true }],
          nextNodeId: 'c3_03_solo_practice',
        },
      },
    ],
  },

  c3_02_middle_wire: {
    id: 'c3_02_middle_wire',
    act: 3,
    chapter: { id: 'Babak III · Tali Tipis', en: 'Chapter III · The Narrow Wire' },
    age: 26,
    year: 2021,
    location: { id: 'Meja Kerja · Pukul 03.40', en: 'Desk · 03:40 AM' },
    title: { id: 'Menyusun Ulang Skema Biaya', en: 'Rebuilding the Fee Model' },
    atmosphere: 'indigo',
    speaker: { npcId: 'tari', expression: 'neutral' },
    paragraphs: [
      {
        id: 'Tiga cangkir kopi kosong di sebelah keyboard. Kamu dan Tari akhirnya punya versi revisi yang tetap sehat secara margin tanpa menipu pembeli kecil.',
        en: 'Three empty mugs beside the keyboard. You and Tari have a clean rewrite that preserves margin without hiding traps.',
      },
    ],
    choices: [
      {
        id: 'present_rewrite_check',
        label: { id: 'Ajukan revisi langsung di depan klien dan Pak Bima pagi ini', en: 'Present the clean rewrite live to both client and Pak Bima' },
        impactHints: ['clarity', 'fortune'],
        baseCommunityShare: 0.65,
        riskCheck: {
          stat: 'clarity',
          baseChance: 0.58,
          statWeight: 0.006,
          bonusKeepsakeId: 'passbook_old',
          bonusKeepsakeAmount: 0.14,
          bonusTraitId: 'pragmatic',
          bonusTraitAmount: 0.12,
          successLabel: { id: 'Klien memuji transparansi revisimu', en: 'Client applauds the transparent model' },
          failureLabel: { id: 'Revisi dipotong separuh di belakangmu', en: 'Safeguards quietly stripped later' },
          onSuccess: {
            narrative: {
              id: 'Klien justru berterima kasih atas rincian jujur itu—dan Pak Bima mengangguk dingin tanpa bisa membantah.',
              en: 'The client thanks you for the clarity—leaving Pak Bima no room to object.',
            },
            statDeltas: { clarity: 10, fortune: 9, vitality: -4 },
            npcAffinityDeltas: { tari: 12 },
            npcReaction: { npcId: 'tari', expression: 'happy' },
            flagMutations: [{ key: 'diplomat_win', value: true }, { key: 'honesty_score', increment: 1 }],
            nextNodeId: 'c3_03_committee_seat',
          },
          onFailure: {
            narrative: {
              id: 'Versi final yang keluar esok hari menghapus separuh pengamanmu sambil tetap memasang namamu di sampul.',
              en: 'Tomorrow’s final PDF strips half your safeguards while keeping your name on the cover.',
            },
            statDeltas: { fortune: 4, clarity: -5, vitality: -6 },
            npcReaction: { npcId: 'tari', expression: 'angry' },
            flagMutations: [{ key: 'caught_in_middle', value: true }],
            nextNodeId: 'c3_03_runway_plan',
          },
        },
      },
      {
        id: 'build_quiet_exit_plan',
        label: { id: 'Kirim catatan keberatan internal sambil siapkan landasan keluar enam bulan', en: 'Log your objection internally and build a six-month exit runway' },
        impactHints: ['fortune', 'clarity'],
        baseCommunityShare: 0.35,
        outcome: {
          narrative: {
            id: 'Kamu memilih langkah sabar—rapi di siang hari, membangun pintu keluar sendiri di malam hari.',
            en: 'Measured patience—clean work by day, laying planks for your exit by night.',
          },
          statDeltas: { fortune: 7, clarity: 7 },
          flagMutations: [{ key: 'planned_runway', value: true }],
          nextNodeId: 'c3_03_runway_plan',
        },
      },
    ],
  },

  c3_03_elevator_steel: {
    id: 'c3_03_elevator_steel',
    act: 3,
    chapter: { id: 'Babak III · Jarak Baru', en: 'Chapter III · New Distance' },
    age: 26,
    year: 2021,
    location: { id: 'Lobi Menara · Malam', en: 'Tower Lobby · Night' },
    title: { id: 'Percakapan Singkat di Pintu Kaca', en: 'Brief Words by the Revolving Door' },
    atmosphere: 'obsidian',
    speaker: { npcId: 'tari', expression: 'sad' },
    paragraphs: [
      {
        id: 'Tari berpapasan denganmu sambil membawa kardus kecil miliknya—ia memilih mundur minggu ini. "Jangan lupa orang yang dulu duduk di sampingmu di koridor kampus, ya."',
        en: 'Tari passes you carrying a small desk box—she resigned this week. "Try not to forget the person who used to sit beside you in that hallway."',
      },
    ],
    choices: [
      {
        id: 'keep_tari_door_open',
        label: { id: '"Aku tetap di sini kalau kamu butuh referensi atau sekutu dari dalam."', en: '"I’m still here if you ever need an ally inside."' },
        impactHints: ['bond', 'clarity'],
        baseCommunityShare: 0.68,
        outcome: {
          narrative: {
            id: 'Tari mengangguk pelan. Pintu kaca berputar memisahkan kalian berdua.',
            en: 'Tari nods once as the revolving door turns between you.',
          },
          statDeltas: { bond: 5, clarity: 4 },
          npcAffinityDeltas: { tari: 8 },
          nextNodeId: 'c3_04_er_call',
        },
      },
      {
        id: 'nod_and_board_car',
        label: { id: 'Anggukkan kepala sopan dan masuk ke mobil jemputan', en: 'Offer a polite nod and step into your waiting car' },
        impactHints: ['fortune'],
        baseCommunityShare: 0.32,
        outcome: {
          narrative: {
            id: 'Di dalam kabin yang senyap, kamu menatap layar ponsel tanpa membuka apa pun.',
            en: 'Inside the quiet backseat, you stare at your locked screen.',
          },
          statDeltas: { fortune: 4, bond: -4 },
          nextNodeId: 'c3_04_er_call',
        },
      },
    ],
  },

  c3_03_shield_juniors: {
    id: 'c3_03_shield_juniors',
    act: 3,
    chapter: { id: 'Babak III · Meja Tim', en: 'Chapter III · Team Table' },
    age: 26,
    year: 2021,
    location: { id: 'Warung Kopi Dekat Kantor', en: 'Corner Coffee Spot' },
    title: { id: 'Batas yang Menular', en: 'Boundaries That Travel' },
    atmosphere: 'sage',
    speaker: { npcId: 'raka', expression: 'happy' },
    paragraphs: [
      {
        id: 'Raka tertawa mendengar ceritamu soal memotong rapat Jumat malam. "Ternyata kamu nggak berubah jadi robot korporat juga."',
        en: 'Raka laughs hearing you canceled Friday night decks. "Guess the glass tower didn’t eat you after all."',
      },
    ],
    choices: [
      {
        id: 'refer_raka_vendor',
        label: { id: 'Buka pintu proyek desain perusahaan untuk studio kecil Raka', en: 'Open a fair corporate design contract for Raka’s studio' },
        impactHints: ['bond', 'fortune'],
        baseCommunityShare: 0.74,
        outcome: {
          narrative: {
            id: 'Satu kontrak bersih membuat studio Raka mampu menggaji dua desainer muda penuh waktu.',
            en: 'One clean contract lets Raka’s studio hire two junior designers full-time.',
          },
          statDeltas: { bond: 8, clarity: 4 },
          npcAffinityDeltas: { raka: 14 },
          nextNodeId: 'c3_04_er_call',
        },
      },
      {
        id: 'keep_worlds_separate',
        label: { id: 'Jaga pertemanan tetap bersih dari urusan vendor kantor', en: 'Keep friendship cleanly separate from office procurement' },
        impactHints: ['clarity'],
        baseCommunityShare: 0.26,
        outcome: {
          narrative: {
            id: 'Raka paham sepenuhnya—kalian menghabiskan malam hanya sebagai dua sahabat.',
            en: 'Raka gets it completely—you spend the evening simply as friends.',
          },
          statDeltas: { clarity: 6, vitality: 4 },
          nextNodeId: 'c3_04_er_call',
        },
      },
    ],
  },

  c3_03_coastal_pause: {
    id: 'c3_03_coastal_pause',
    act: 3,
    chapter: { id: 'Babak III · Angin Selatan', en: 'Chapter III · South Wind' },
    age: 26,
    year: 2021,
    location: { id: 'Penginapan Pesisir · Pagi', en: 'Coastal Inn · Morning' },
    title: { id: 'Kartu Pos dari Melbourne', en: 'Postcard from Melbourne' },
    atmosphere: 'sage',
    speaker: { npcId: 'nadia', expression: 'happy' },
    paragraphs: [
      {
        id: 'Sebelum berangkat ke pesisir, satu kartu pos dari Nadia mampir di kotak suratmu—foto tram kuning dan tulisan miring: "Semoga kamu tidak lupa berhenti sebentar."',
        en: 'Before leaving for the coast, a postcard from Nadia reached your mailbox—a yellow tram and slanted ink: "Hope you remember to pause."',
      },
    ],
    choices: [
      {
        id: 'send_beach_photo',
        label: { id: 'Kirim foto kopi pagimu di pinggir pantai kepadanya', en: 'Send her a photo of your morning coffee facing the tide' },
        impactHints: ['bond', 'vitality'],
        baseCommunityShare: 0.72,
        outcome: {
          narrative: {
            id: 'Balasannya datang lima menit kemudian dengan ucapan lega yang hangat.',
            en: 'Her reply lands five minutes later, unmistakably warm.',
          },
          statDeltas: { bond: 7, vitality: 5 },
          npcAffinityDeltas: { nadia: 8 },
          nextNodeId: 'c3_04_er_call',
        },
      },
      {
        id: 'stay_offline_week',
        label: { id: 'Tetap matikan sinyal tiga hari penuh sampai kepalamu benar-benar sunyi', en: 'Stay offline three full days until the static fades' },
        impactHints: ['vitality', 'clarity'],
        baseCommunityShare: 0.28,
        outcome: {
          narrative: {
            id: 'Tiga hari tanpa satu pun dering terasa seperti mendapatkan kembali tahun yang hilang.',
            en: 'Three ring-free days feel like winning back a lost year.',
          },
          statDeltas: { vitality: 9, clarity: 5 },
          nextNodeId: 'c3_04_er_call',
        },
      },
    ],
  },

  c3_03_solo_practice: {
    id: 'c3_03_solo_practice',
    act: 3,
    chapter: { id: 'Babak III · Meja Sendiri', en: 'Chapter III · Own Desk' },
    age: 26,
    year: 2021,
    location: { id: 'Ruang Kerja Bersama · Kemang', en: 'Shared Loft · Kemang' },
    title: { id: 'Faktur Pertama Atas Nama Sendiri', en: 'First Invoice in Your Own Name' },
    atmosphere: 'amber',
    speaker: { npcId: 'raka', expression: 'happy' },
    paragraphs: [
      {
        id: 'Faktur pertama konsultasimu terbayar lunas tanpa potongan. Tidak sebesar gaji lantai 34, tapi setiap rupiahnya bersih.',
        en: 'Your first solo invoice clears in full. Smaller than Floor 34, completely uncompromised.',
      },
    ],
    choices: [
      {
        id: 'reinvest_tools',
        label: { id: 'Sisihkan untuk dana kerja sama studio bersama Raka', en: 'Pool a slice into joint studio space with Raka' },
        impactHints: ['bond', 'fortune'],
        baseCommunityShare: 0.58,
        outcome: {
          narrative: {
            id: 'Kalian menambah satu meja kayu panjang lagi di sudut jendela.',
            en: 'You add a second long timber desk beside the sunlit window.',
          },
          statDeltas: { bond: 6, fortune: 5 },
          npcAffinityDeltas: { raka: 8 },
          nextNodeId: 'c3_04_er_call',
        },
      },
      {
        id: 'build_tax_buffer',
        label: { id: 'Bangun cadangan pajak & kesehatan pekerja lepas sejak awal', en: 'Set aside independent healthcare & tax cushions right away' },
        impactHints: ['fortune', 'clarity'],
        baseCommunityShare: 0.42,
        outcome: {
          narrative: {
            id: 'Ketenangan pekerja mandiri ternyata berawal dari amplop pajak yang rapi.',
            en: 'Freelance peace begins with an orderly reserve.',
          },
          statDeltas: { fortune: 7, clarity: 6 },
          nextNodeId: 'c3_04_er_call',
        },
      },
    ],
  },

  c3_03_runway_plan: {
    id: 'c3_03_runway_plan',
    act: 3,
    chapter: { id: 'Babak III · Landasan', en: 'Chapter III · Quiet Runway' },
    age: 26,
    year: 2021,
    location: { id: 'Kafe Dekat Stasiun · Malam', en: 'Station Café · Night' },
    title: { id: 'Menyimpan Bukti dan Menjaga Napas', en: 'Keeping Records and Steady Breath' },
    atmosphere: 'indigo',
    speaker: { npcId: 'sinta', expression: 'neutral' },
    paragraphs: [
      {
        id: 'Sinta Dewi mampir mengobrol sebentar. "Kalau suatu hari mereka mengulang trik Lampiran C dengan skala lebih besar, kamu mau berdiri di sisi mana?"',
        en: 'Sinta stops by over tea. "If they pull an even bigger Appendix C next year, where will you stand?"',
      },
    ],
    choices: [
      {
        id: 'keep_clean_archive',
        label: { id: 'Pastikan kamu punya arsip rapi dan kemandirian untuk berkata jujur', en: 'Keep clean notes and enough savings to tell the truth' },
        impactHints: ['clarity', 'fortune'],
        baseCommunityShare: 0.72,
        outcome: {
          narrative: {
            id: 'Sinta mengangguk hormat. "Kemandirian adalah syarat keberanian yang paling sering dilupakan."',
            en: 'Sinta nods approvingly. "Runway is the quiet engine of courage."',
          },
          statDeltas: { clarity: 7, fortune: 4 },
          npcAffinityDeltas: { sinta: 8 },
          nextNodeId: 'c3_04_er_call',
        },
      },
      {
        id: 'promise_tip_if_needed',
        label: { id: 'Berjanji mengabarinya jika melihat pelanggaran nyata lagi', en: 'Promise to call her if real harm surfaces again' },
        impactHints: ['bond', 'clarity'],
        baseCommunityShare: 0.28,
        outcome: {
          narrative: {
            id: 'Sebuah janji tenang di atas meja kayu.',
            en: 'A quiet pact sealed over cooling tea.',
          },
          statDeltas: { bond: 5, clarity: 5 },
          npcAffinityDeltas: { sinta: 10 },
          flagMutations: [{ key: 'sinta_pact', value: true }],
          nextNodeId: 'c3_04_er_call',
        },
      },
    ],
  },

  c3_03_committee_seat: {
    id: 'c3_03_committee_seat',
    act: 3,
    chapter: { id: 'Babak III · Komite Produk', en: 'Chapter III · Product Committee' },
    age: 26,
    year: 2021,
    location: { id: 'Lantai 30 · Siang', en: 'Floor 30 · Noon' },
    title: { id: 'Suara di Dalam Ruang Keputusan', en: 'A Seat Inside the Room' },
    atmosphere: 'sage',
    speaker: { npcId: 'tari', expression: 'happy' },
    paragraphs: [
      {
        id: 'Kamu mendapat kursi di komite mutu produk. Dua kebijakan merugikan batal meluncur semester ini karena catatan kritis darimu dan Tari.',
        en: 'You win a seat on the product standards committee. Two predatory fees die in draft thanks to your notes alongside Tari.',
      },
    ],
    choices: [
      {
        id: 'mentor_new_analysts',
        label: { id: 'Susun panduan transparansi resmi untuk semua analis baru', en: 'Publish an internal transparency checklist for new analysts' },
        impactHints: ['clarity', 'bond'],
        baseCommunityShare: 0.65,
        outcome: {
          narrative: {
            id: 'Panduan satu halamanmu dipakai lintas divisi—perubahan pelan yang nyata.',
            en: 'Your one-page checklist spreads across teams—quiet, tangible reform.',
          },
          statDeltas: { clarity: 8, bond: 6 },
          npcAffinityDeltas: { tari: 8 },
          flagMutations: [{ key: 'honesty_score', increment: 1 }],
          nextNodeId: 'c3_04_er_call',
        },
      },
      {
        id: 'protect_personal_hours',
        label: { id: 'Gunakan kepercayaan barumu untuk menuntut jam kerja yang sehat', en: 'Use your new trust to establish humane team hours' },
        impactHints: ['vitality', 'fortune'],
        baseCommunityShare: 0.35,
        outcome: {
          narrative: {
            id: 'Timmu pulang pukul enam sore tanpa rasa bersalah.',
            en: 'Your team leaves at six without guilt.',
          },
          statDeltas: { vitality: 8, fortune: 4 },
          nextNodeId: 'c3_04_er_call',
        },
      },
    ],
  },

  c3_04_er_call: {
    id: 'c3_04_er_call',
    act: 3,
    chapter: { id: 'Babak III · Pukul 02.14', en: 'Chapter III · 02:14 AM' },
    age: 27,
    year: 2022,
    location: { id: 'Kamar Tidur · Dini Hari', en: 'Bedroom · Before Dawn' },
    title: { id: 'Dering dari Nomor Ibu', en: 'Mother’s Name on the Screen' },
    atmosphere: 'crimson',
    timerSeconds: 18,
    speaker: { npcId: 'ibu', expression: 'shocked' },
    allowGhostEcho: true,
    paragraphs: [
      {
        id: 'Ponselmu bergetar keras pukul 02.14 dini hari. Satu nama di layar: Ibu. Tidak ada ibu yang menelepon jam dua pagi membawa kabar biasa.',
        en: 'Your phone buzzes hard at 02:14 AM. One name on screen: Mother. No mother calls at two in the morning with ordinary news.',
      },
      {
        id: 'Ayah jatuh saat menurunkan rolling door bengkel dan dilarikan ke IGD Sardjito. Pesawat pertama berangkat 05.40—sementara pukul 09.00 adalah presentasi terbesar tahunmu.',
        en: 'Your father collapsed closing the workshop shutter and is in the Sardjito ER. First flight leaves at 05:40—while 09:00 holds your defining pitch of the year.',
      },
    ],
    timeoutOutcome: {
      narrative: {
        id: 'Kamu terpaku di layar pemesanan sampai kursi 05.40 habis. Kamu naik kereta siang membawa rasa bersalah sepanjang perjalanan.',
        en: 'You freeze on the booking screen until 05:40 sells out, catching the midday train with three silent hours weighing beside you.',
      },
      statDeltas: { bond: -10, clarity: -6, vitality: -5 },
      npcAffinityDeltas: { ibu: -6, ayah: -4 },
      flagMutations: [{ key: 'hesitated_at_er', value: true }],
      nextNodeId: 'c3_05_orchid_ward',
    },
    choices: [
      {
        id: 'fly_0540_now',
        label: { id: 'Pesan tiket 05.40 sekarang — kirim pesan serah terima tiga baris ke kantor', en: 'Book the 05:40 flight now — send a three-line handover to work' },
        subtext: { id: 'Karier bisa menerima goresan; malam seperti ini tak punya siaran ulang.', en: 'Careers absorb bruises; nights like this never replay.' },
        impactHints: ['bond', 'fortune', 'clarity'],
        isPivotal: true,
        baseCommunityShare: 0.64,
        outcome: {
          narrative: {
            id: 'Kamu tiba di bandara di bawah langit gelap pekat. Di gerbang 4, rekanmu membalas: "Prioritaskan keluarga. Materi aman di sini."',
            en: 'You reach the terminal under black sky. At Gate 4 a message lands: "Family first. We’ve got the deck."',
          },
          statDeltas: { bond: 14, clarity: 6, fortune: -7 },
          npcAffinityDeltas: { ibu: 12, ayah: 12 },
          npcReaction: { npcId: 'ibu', expression: 'happy' },
          flagMutations: [{ key: 'flew_home_immediately', value: true }, { key: 'family_priority', increment: 2 }],
          nextNodeId: 'c3_05_orchid_ward',
        },
      },
      {
        id: 'wire_then_midday',
        label: { id: 'Transfer biaya rumah sakit sekarang, selesaikan rapat jam sembilan, lalu naik kereta siang', en: 'Wire hospital funds now, finish the 09:00 pitch, take the midday train' },
        subtext: { id: 'Menutup biaya dengan aman, walau Ibu menunggu sendiri sepanjang pagi.', en: 'Covers every bill, leaving your mother alone through the morning.' },
        impactHints: ['fortune', 'bond', 'vitality'],
        isPivotal: true,
        baseCommunityShare: 0.2,
        outcome: {
          narrative: {
            id: 'Presentasi berjalan mulus dengan suara datar. Baru melewati Cirebon tanganmu gemetar memegang gelas teh panas.',
            en: 'The pitch lands cleanly in an eerily calm voice. Past Cirebon your fingers finally tremble around your tea.',
          },
          statDeltas: { fortune: 6, bond: -8, vitality: -6 },
          npcAffinityDeltas: { ibu: -4 },
          flagMutations: [{ key: 'delayed_homecoming', value: true }],
          nextNodeId: 'c3_05_orchid_ward',
        },
      },
      {
        id: 'drive_toll_night',
        label: { id: 'Serahkan slide ke rekan dan pacu mobil lewat tol Trans-Jawa malam ini juga', en: 'Hand off the deck and drive straight down the toll road tonight' },
        subtext: { id: 'Tiba lebih awal tanpa menunggu bandara, menguras tenaga penuh.', en: 'Arrives before midday at steep physical toll.' },
        impactHints: ['bond', 'vitality'],
        isPivotal: true,
        baseCommunityShare: 0.16,
        outcome: {
          narrative: {
            id: 'Enam setengah jam lampu truk dan kopi dingin. Saat kamu muncul di koridor IGD, Ibu langsung memeluk pundakmu.',
            en: 'Six and a half hours of taillights and cold coffee. When you appear in the ward hall, your mother holds your shoulders without a word.',
          },
          statDeltas: { bond: 13, vitality: -11, fortune: -4 },
          npcAffinityDeltas: { ibu: 12, ayah: 10 },
          flagMutations: [{ key: 'drove_through_night', value: true }, { key: 'family_priority', increment: 2 }],
          nextNodeId: 'c3_05_orchid_ward',
        },
      },
    ],
  },

  c3_05_orchid_ward: {
    id: 'c3_05_orchid_ward',
    act: 3,
    chapter: { id: 'Babak III · Bangsal Anggrek', en: 'Chapter III · Orchid Ward' },
    age: 27,
    year: 2022,
    location: { id: 'RSUP Dr. Sardjito · Yogyakarta', en: 'Sardjito Hospital · Yogyakarta' },
    title: { id: 'Termos Jahe dan Dua Bantal', en: 'Ginger Tea and Two Pillows' },
    atmosphere: 'amber',
    speaker: { npcId: 'ayah', expression: 'happy' },
    paragraphs: [
      {
        id: 'Ayah melewati masa kritis. Ia bersandar dua bantal, lengannya tampak jauh lebih kurus di balik selang infus. Di meja nakas berdiri termos teh jahe dan buku catatan kuah soto Ibu.',
        en: 'Your father is past danger, propped on two pillows, forearms startlingly thin beside the IV. On the stand sit ginger tea and your mother’s brown broth notebook.',
      },
    ],
    callbacks: [
      {
        id: 'cb_c3_watch_10yr',
        condition: { requiredKeepsakes: ['seiko_watch'] },
        callbackLabel: { id: 'Gema 10 Tahun Lalu (Umur 17)', en: '10-Year Echo (Age 17)' },
        text: {
          id: 'Tatapan Ayah jatuh ke pergelangan kirimu—ke jam Seiko retak yang masih melingkar di sana sepuluh tahun kemudian. Sudut bibirnya naik pelan. "Masih jalan ternyata."',
          en: 'Your father’s gaze lands on your left wrist—the cracked Seiko still keeping time ten years on. One corner of his mouth lifts. "Still ticking."',
        },
      },
    ],
    choices: [
      {
        id: 'sit_till_dawn_ward',
        label: { id: 'Duduk menemani sampai subuh mengobrol hal-hal kecil', en: 'Sit beside his bed until dawn talking about small things' },
        impactHints: ['bond', 'vitality'],
        baseCommunityShare: 0.58,
        outcome: {
          narrative: {
            id: 'Pukul empat pagi Ayah berbisik, "Kalau bengkel harus tutup, jangan sedih. Itu cuma tembok." Ibu menyerahkan buku catatan cokelatnya ke tanganmu.',
            en: 'At four AM he murmurs, "If the shop has to close, don’t grieve it. Only bricks." Your mother places her brown recipe book in your palm.',
          },
          statDeltas: { bond: 11, clarity: 5, vitality: -2 },
          npcAffinityDeltas: { ayah: 12, ibu: 10 },
          flagMutations: [{ key: 'present_at_ward', value: true }],
          grantKeepsakeId: 'mother_recipe',
          nextNodeId: 'c3_06_backroom_box',
        },
      },
      {
        id: 'clear_bills_quietly',
        label: { id: 'Urus seluruh kasir dan jadwal obat diam-diam agar mereka tenang', en: 'Settle every hospital invoice and medication schedule quietly' },
        impactHints: ['fortune', 'bond', 'clarity'],
        baseCommunityShare: 0.42,
        outcome: {
          narrative: {
            id: 'Kamu menyimpan kuitansi lunas di saku jaket agar Ibu tak melihat angkanya. Malamnya kalian makan bubur hangat dalam lega.',
            en: 'You pocket the paid receipt so your mother never sees the total. That night the three of you share warm rice porridge.',
          },
          statDeltas: { fortune: -8, bond: 9, clarity: 6 },
          npcAffinityDeltas: { ayah: 8, ibu: 10 },
          flagMutations: [{ key: 'practical_care', value: true }],
          grantKeepsakeId: 'quiet_table',
          nextNodeId: 'c3_06_backroom_box',
        },
      },
    ],
  },

  c3_06_backroom_box: {
    id: 'c3_06_backroom_box',
    act: 3,
    chapter: { id: 'Babak III · Gudang Bengkel', en: 'Chapter III · Workshop Backroom' },
    age: 27,
    year: 2022,
    location: { id: 'Bengkel Lama · Sore', en: 'Old Workshop · Dusk' },
    title: { id: 'Kardus Rapor dan Amplop Baru', en: 'Report Cards and a Tripled Offer' },
    atmosphere: 'amber',
    speaker: { npcId: 'ibu', expression: 'neutral' },
    paragraphs: [
      {
        id: 'Di rak paling atas gudang belakang, kardus sepatu tua menyimpan seluruh rapor SD–SMA milikmu beserta kliping koran kecil. Di bawah pintu depan terselip amplop pengembang kawasan dengan harga tiga kali lipat dari sepuluh tahun silam.',
        en: 'On the top backroom shelf sits a shoebox holding every report card you ever earned. Beneath the front shutter lies a fresh developer offer—triple what they quoted ten years ago.',
      },
    ],
    choices: [
      {
        id: 'open_family_talk',
        label: { id: 'Bawa kardus itu pulang dan ajak Ayah-Ibu bicara terbuka Minggu ini', en: 'Carry the shoebox home and set an open family table Sunday' },
        impactHints: ['bond', 'clarity'],
        baseCommunityShare: 0.62,
        outcome: {
          narrative: {
            id: 'Jalan di depan kini penuh kedai kopi modern—hanya bengkel ini yang masih bercat hijau pudar.',
            en: 'Modern coffee bars now flank both sides—only this shop still wears faded green paint.',
          },
          statDeltas: { bond: 5, clarity: 6 },
          nextNodeId: 'c3_07_porch_council',
        },
      },
      {
        id: 'model_valuation_first',
        label: { id: 'Hitung NJOP, biaya renovasi, dan proyeksi sewa sebelum duduk berunding', en: 'Run land math, renovation costs, and lease yields before talking' },
        impactHints: ['fortune', 'clarity'],
        baseCommunityShare: 0.38,
        outcome: {
          narrative: {
            id: 'Ketika kalian duduk bersama Minggu pagi, setiap pilihan datang lengkap dengan angka nyatanya.',
            en: 'By Sunday morning, every choice rests on real numbers.',
          },
          statDeltas: { fortune: 6, clarity: 8 },
          nextNodeId: 'c3_07_porch_council',
        },
      },
    ],
  },

  c3_07_porch_council: {
    id: 'c3_07_porch_council',
    act: 3,
    chapter: { id: 'Babak III · Beranda yang Sama', en: 'Chapter III · The Same Porch' },
    age: 28,
    year: 2023,
    location: { id: 'Beranda Rumah Lama · Minggu', en: 'Old Porch · Sunday' },
    title: { id: 'Nasib Bangunan Bercat Hijau Pudar', en: 'What Becomes of the Green Shop' },
    atmosphere: 'amber',
    speaker: { npcId: 'ayah', expression: 'neutral' },
    allowGhostEcho: true,
    paragraphs: [
      {
        id: 'Sebelas tahun setelah malam dua amplop itu, kalian kembali mengelilingi meja makan yang sama. Dokter melarang Ayah mengangkat barang berat lagi.',
        en: 'Eleven years after the night of two envelopes, you gather at the same table. The doctor forbade heavy lifting for good.',
      },
    ],
    choices: [
      {
        id: 'sell_for_retirement',
        label: { id: 'Lepas ke pengembang — belikan rumah tenang berhalaman di Sleman', en: 'Sell to the developer — buy your parents a quiet yard in Sleman' },
        subtext: { id: 'Mengakhiri cemas finansial mereka selamanya, melepas sudut jalan ini.', en: 'Ends financial worry forever while closing this corner.' },
        impactHints: ['fortune', 'vitality', 'bond'],
        isPivotal: true,
        baseCommunityShare: 0.33,
        outcome: {
          narrative: {
            id: 'Ayah menatap bingkai jendela cukup lama lalu mengangguk. "Asal Ibumu punya kebun kecil buat cabai."',
            en: 'Your father gazes at the window frame once and nods. "As long as your mother gets soil for chili plants."',
          },
          statDeltas: { fortune: 20, vitality: 6, bond: -5 },
          npcAffinityDeltas: { ibu: 6 },
          flagMutations: [{ key: 'sold_homestead', value: true }],
          nextNodeId: 'c3_08_sale_notary',
        },
      },
      {
        id: 'rebuild_as_space',
        label: { id: 'Pertahankan rumah — ubah bengkel jadi ruang kerja & arsip komunitas', en: 'Keep the building — rebuild the shop into a studio and archive' },
        subtext: { id: 'Menguras tabungan dan menuntut kehadiran, memberi dinding lama napas baru.', en: 'Drains savings, gives old bricks a second life.' },
        impactHints: ['bond', 'clarity', 'fortune'],
        isPivotal: true,
        baseCommunityShare: 0.35,
        outcome: {
          narrative: {
            id: 'Meja jati panjang Ayah tetap berdiri di tengah ruangan. Bau serbuk kayu dan cat kapur menggantikan bau solder.',
            en: 'Your father’s teak bench stays right in the center. Sawdust and lime paint replace solder smoke.',
          },
          statDeltas: { bond: 14, clarity: 8, fortune: -12 },
          npcAffinityDeltas: { ayah: 12, harun: 10 },
          npcReaction: { npcId: 'ayah', expression: 'happy' },
          flagMutations: [{ key: 'kept_homestead', value: true }],
          nextNodeId: 'c3_08_rebuild_dust',
        },
      },
      {
        id: 'lease_five_years',
        label: { id: 'Sewakan bagian depan lima tahun — jaga surat tanah dan arus kas tetap', en: 'Lease the frontage five years — keep the deed and steady rent' },
        subtext: { id: 'Bukan menyerah, bukan nekat—membeli waktu sebelum keputusan final.', en: 'Steady middle ground buying five calm years.' },
        impactHints: ['clarity', 'fortune'],
        isPivotal: true,
        baseCommunityShare: 0.32,
        outcome: {
          narrative: {
            id: 'Papan nama lama dibungkus koran rapi di loteng atas. Setiap awal bulan uang sewa masuk langsung ke rekening Ibu.',
            en: 'The old sign wraps neatly in newsprint upstairs while monthly rent lands cleanly in your mother’s account.',
          },
          statDeltas: { clarity: 9, fortune: 9, bond: 3 },
          flagMutations: [{ key: 'leased_homestead', value: true }],
          nextNodeId: 'c3_08_lease_sign',
        },
      },
    ],
  },

  c3_08_sale_notary: {
    id: 'c3_08_sale_notary',
    act: 3,
    chapter: { id: 'Babak III · Cap Notaris', en: 'Chapter III · Notary Stamp' },
    age: 28,
    year: 2023,
    location: { id: 'Kantor Notaris · Pagi', en: 'Notary Office · Morning' },
    title: { id: 'Tiga Rangkap Tinta Biru', en: 'Three Blue-Stamped Copies' },
    atmosphere: 'sage',
    speaker: { npcId: 'ibu', expression: 'neutral' },
    paragraphs: [
      {
        id: 'Akta selesai ditandatangani. Bagian hasil penjualan yang disisihkan orang tuamu untukmu kini duduk utuh di rekening.',
        en: 'Notarized copies dry cleanly. The share your parents insisted you keep rests untouched in your account.',
      },
    ],
    choices: [
      {
        id: 'lock_health_trust',
        label: { id: 'Kunci bagianmu ke dana kesehatan jangka panjang Ayah dan Ibu', en: 'Lock your share into a dedicated healthcare reserve for your parents' },
        impactHints: ['bond', 'vitality', 'fortune'],
        baseCommunityShare: 0.56,
        outcome: {
          narrative: {
            id: 'Ketenangan sepuluh tahun ke depan ternyata bentuknya jauh lebih sederhana dari dugaanmu di usia tujuh belas.',
            en: 'Peace for the next decade looks far simpler than it did at seventeen.',
          },
          statDeltas: { bond: 10, vitality: 7, fortune: -5 },
          npcAffinityDeltas: { ibu: 10, ayah: 8 },
          flagMutations: [{ key: 'secured_parents', value: true }],
          nextNodeId: 'c3_09_sleman_mango',
        },
      },
      {
        id: 'seed_own_venture',
        label: { id: 'Jadikan modal membangun usaha independen bebas utang bank', en: 'Use it as debt-free seed capital for your own independent studio' },
        impactHints: ['fortune', 'clarity'],
        baseCommunityShare: 0.44,
        outcome: {
          narrative: {
            id: 'Untuk pertama kalinya, kunci ruang kerja dua lantai itu sepenuhnya milikmu.',
            en: 'For the first time, the front key belongs entirely to you.',
          },
          statDeltas: { fortune: 10, clarity: 7, vitality: -3 },
          flagMutations: [{ key: 'seeded_venture', value: true }],
          nextNodeId: 'c3_09_sleman_mango',
        },
      },
    ],
  },

  c3_08_rebuild_dust: {
    id: 'c3_08_rebuild_dust',
    act: 3,
    chapter: { id: 'Babak III · Dinding Kapur', en: 'Chapter III · Lime Walls' },
    age: 28,
    year: 2023,
    location: { id: 'Ruang Baru di Bengkel Lama', en: 'Renovated Shop Space' },
    title: { id: 'Malam Pembukaan yang Sederhana', en: 'A Modest Opening Night' },
    atmosphere: 'amber',
    speaker: { npcId: 'harun', expression: 'happy' },
    paragraphs: [
      {
        id: 'Lampu kuning hangat menggantung di atas meja jati Ayah. Pak Harun ikut membantu menyusun kursi lipat untuk malam pembukaan warga sekitar.',
        en: 'Warm bulbs hang over your father’s teak bench. Pak Harun arranges folding chairs for the neighborhood opening.',
      },
    ],
    choices: [
      {
        id: 'host_open_listening',
        label: { id: 'Buka malam pemutaran suara & diskusi terbuka untuk warga sekitar', en: 'Host an open listening evening and neighborhood showcase' },
        impactHints: ['bond', 'fortune'],
        baseCommunityShare: 0.62,
        riskCheck: {
          stat: 'bond',
          baseChance: 0.58,
          statWeight: 0.005,
          bonusKeepsakeId: 'cassette_rain',
          bonusKeepsakeAmount: 0.22,
          successLabel: { id: 'Ruangan penuh hangat sampai ke teras', en: 'Room fills warmly onto the porch' },
          failureLabel: { id: 'Hanya segelintir yang menerobos hujan', en: 'Only a handful brave the rain' },
          onSuccess: {
            narrative: {
              id: 'Empat puluh orang duduk lesehan saat pita hujan diputar pelan. Ayah berdiri di ambang pintu dengan mata berbinar tenang.',
              en: 'Forty neighbors crowd woven mats as the rain tape hums softly. Your father watches from the doorway with quiet pride.',
            },
            statDeltas: { bond: 12, fortune: 10, clarity: 6 },
            npcAffinityDeltas: { harun: 12, ayah: 10 },
            npcReaction: { npcId: 'harun', expression: 'happy' },
            flagMutations: [{ key: 'community_flourished', value: true }],
            nextNodeId: 'c3_09_opening_night',
          },
          onFailure: {
            narrative: {
              id: 'Hujan deras turun sejak sore; hanya tujuh orang hadir. Tapi tujuh orang itu jadi pelanggan tetap bertahun-tahun.',
              en: 'Rain pours all dusk; only seven arrive. Yet those seven become regulars for years.',
            },
            statDeltas: { bond: 6, vitality: -2, fortune: -2 },
            flagMutations: [{ key: 'slow_opening', value: true }],
            nextNodeId: 'c3_09_opening_night',
          },
        },
      },
      {
        id: 'keep_quiet_five_clients',
        label: { id: 'Jaga kecil dan tenang — lima klien setia cukup menjaga napas ruangan', en: 'Keep it small and calm — five loyal clients sustain the room' },
        impactHints: ['vitality', 'clarity'],
        baseCommunityShare: 0.38,
        outcome: {
          narrative: {
            id: 'Tidak pernah viral, tidak pernah kehilangan ketenangan. Setiap pukul lima sore kamu menyeduh teh untuk Ayah.',
            en: 'Never goes viral, never loses its calm. Every afternoon at five you pour tea for your father.',
          },
          statDeltas: { vitality: 9, clarity: 7, fortune: 3 },
          flagMutations: [{ key: 'quiet_craft_shop', value: true }],
          nextNodeId: 'c3_09_opening_night',
        },
      },
    ],
  },

  c3_08_lease_sign: {
    id: 'c3_08_lease_sign',
    act: 3,
    chapter: { id: 'Babak III · Dua Kota', en: 'Chapter III · Two Cities' },
    age: 28,
    year: 2023,
    location: { id: 'Kereta Taksaka · Malam', en: 'Taksaka Train · Night' },
    title: { id: 'Antara Pulang dan Berangkat', en: 'Between Returning and Leaving' },
    atmosphere: 'indigo',
    speaker: { npcId: 'ayah', expression: 'happy' },
    paragraphs: [
      {
        id: 'Kontrak lima tahun tuntas bersih. Di kereta kembali ke Jakarta, napasmu terasa jauh lebih ringan daripada setahun silam.',
        en: 'The five-year lease closes cleanly. On the night train back to Jakarta, your chest feels lighter than it has in a year.',
      },
    ],
    choices: [
      {
        id: 'split_two_cities_remote',
        label: { id: 'Negosiasikan kerja jarak jauh — bagi tahun antara Jakarta dan Yogyakarta', en: 'Negotiate remote work — split your year between both cities' },
        impactHints: ['bond', 'vitality'],
        baseCommunityShare: 0.55,
        outcome: {
          narrative: {
            id: 'Kamu hafal kursi jendela terbaik di gerbong tiga dan tak lagi merasa terbelah dua.',
            en: 'You know every quiet window seat in Car 3 by heart.',
          },
          statDeltas: { bond: 9, vitality: 6, fortune: -2 },
          flagMutations: [{ key: 'two_cities_life', value: true }],
          nextNodeId: 'c3_09_two_cities',
        },
      },
      {
        id: 'return_capital_focused',
        label: { id: 'Kembali ke Jakarta dengan fokus penuh tanpa beban rasa bersalah', en: 'Return to Jakarta focused with guilt off your shoulders' },
        impactHints: ['fortune', 'clarity'],
        baseCommunityShare: 0.45,
        outcome: {
          narrative: {
            id: 'Kamu menyusun ulang peta tiga tahun ke depan di meja lipat kereta.',
            en: 'You rewrite your next three years on the train tray table.',
          },
          statDeltas: { fortune: 8, clarity: 7 },
          flagMutations: [{ key: 'returned_clearer', value: true }],
          nextNodeId: 'c3_09_two_cities',
        },
      },
    ],
  },

  c3_09_sleman_mango: {
    id: 'c3_09_sleman_mango',
    act: 3,
    chapter: { id: 'Babak III · Halaman Baru', en: 'Chapter III · New Yard' },
    age: 29,
    year: 2024,
    location: { id: 'Sleman · Teras Pohon Mangga', en: 'Sleman · Mango Porch' },
    title: { id: 'Pohon Mangga yang Mulai Berbunga', en: 'Mango Blossoms' },
    atmosphere: 'sage',
    speaker: { npcId: 'ibu', expression: 'happy' },
    paragraphs: [
      {
        id: 'Ibu menunjukkan dua pot cabai rawit dan pohon mangga di halaman rumah baru. Senyumnya membuat rasa sesak meninggalkan sudut jalan lama ikut reda.',
        en: 'Your mother shows off her chili pots beneath the mango tree. Seeing her ease quiets the ache of selling the old corner.',
      },
    ],
    choices: [
      {
        id: 'frame_old_sign_photo',
        label: { id: 'Bingkai foto bengkel lama di dinding ruang tamu baru', en: 'Frame a photo of the old shop on the new parlor wall' },
        impactHints: ['bond'],
        baseCommunityShare: 0.72,
        outcome: {
          narrative: {
            id: 'Ayah menatap bingkai kayu itu lalu tersenyum hangat. Rumah bukan soal koordinat.',
            en: 'Your father smiles at the timber frame. Home was never just coordinates.',
          },
          statDeltas: { bond: 6, vitality: 4 },
          nextNodeId: 'c3_10_turning_bridge',
        },
      },
      {
        id: 'plan_next_decade',
        label: { id: 'Rancang langkah besar usiamu menjelang kepala tiga', en: 'Chart your next leap heading into thirty' },
        impactHints: ['clarity', 'fortune'],
        baseCommunityShare: 0.28,
        outcome: {
          narrative: {
            id: 'Semua orang terdekatmu aman; sekarang waktunya bertanya apa yang kamu mau sendiri.',
            en: 'Everyone you love is safe; now ask what you want for yourself.',
          },
          statDeltas: { clarity: 6, fortune: 5 },
          nextNodeId: 'c3_10_turning_bridge',
        },
      },
    ],
  },

  c3_09_opening_night: {
    id: 'c3_09_opening_night',
    act: 3,
    chapter: { id: 'Babak III · Ruang Hidup', en: 'Chapter III · Living Room' },
    age: 29,
    year: 2024,
    location: { id: 'Bekas Bengkel · Malam', en: 'Studio Space · Night' },
    title: { id: 'Lampu Sudut Jalan Menyala Lagi', en: 'Corner Bulbs Lit Again' },
    atmosphere: 'amber',
    speaker: { npcId: 'harun', expression: 'happy' },
    paragraphs: [
      {
        id: 'Rak kayu mulai terisi zine lokal, arsip kaset, dan meja baca warga sekitar. Pak Harun bilang sudut jalan ini akhirnya punya detak jantung lagi.',
        en: 'Shelves fill with local zines, tapes, and neighborhood readers. Pak Harun says this corner finally has a heartbeat again.',
      },
    ],
    choices: [
      {
        id: 'open_archive_corner',
        label: { id: 'Dedikasikan satu rak khusus untuk sejarah gang dan karya warga muda', en: 'Dedicate one shelf to neighborhood archives and young creators' },
        impactHints: ['bond', 'clarity'],
        baseCommunityShare: 0.68,
        outcome: {
          narrative: {
            id: 'Tempat ini mulai dikenal dari mulut ke mulut sebagai ruang singgah paling hangat di kota.',
            en: 'Word spreads quietly of the warmest open room in town.',
          },
          statDeltas: { bond: 8, clarity: 6 },
          npcAffinityDeltas: { harun: 8, nadia: 6 },
          nextNodeId: 'c3_10_turning_bridge',
        },
      },
      {
        id: 'add_small_coffee_bar',
        label: { id: 'Tambah sudut kopi saring sederhana agar operasional selalu mandiri', en: 'Add a modest pour-over corner so rent pays itself' },
        impactHints: ['fortune', 'vitality'],
        baseCommunityShare: 0.32,
        outcome: {
          narrative: {
            id: 'Aroma kopi pagi menutup biaya listrik dan air setiap bulan tanpa repot.',
            en: 'Morning pour-overs clear utilities cleanly every month.',
          },
          statDeltas: { fortune: 8, vitality: 3 },
          nextNodeId: 'c3_10_turning_bridge',
        },
      },
    ],
  },

  c3_09_two_cities: {
    id: 'c3_09_two_cities',
    act: 3,
    chapter: { id: 'Babak III · Koper Ringan', en: 'Chapter III · Light Suitcase' },
    age: 29,
    year: 2024,
    location: { id: 'Stasiun Gambir · Sore', en: 'Gambir Concourse · Afternoon' },
    title: { id: 'Hafal Dua Ritme', en: 'Fluent in Two Tempos' },
    atmosphere: 'indigo',
    speaker: { npcId: 'raka', expression: 'happy' },
    paragraphs: [
      {
        id: 'Raka menjemputmu di pintu keluar stasiun membawa berita besar: ia akan menikah tahun depan di Bandung.',
        en: 'Raka picks you up outside the station with big news: he’s getting married in Bandung next year.',
      },
    ],
    choices: [
      {
        id: 'volunteer_best_friend',
        label: { id: 'Langsung tawarkan diri mengurus desain undangan dan daftar lagu resepsi', en: 'Volunteer to design the invites and curate the reception playlist' },
        impactHints: ['bond'],
        baseCommunityShare: 0.72,
        outcome: {
          narrative: {
            id: 'Raka tertawa lepas. "Dari garasi cat sisa sampai pelaminan, kamu selalu ada."',
            en: 'Raka laughs warmly. "From leftover garage paint to the wedding altar."',
          },
          statDeltas: { bond: 8, vitality: 4 },
          npcAffinityDeltas: { raka: 10 },
          nextNodeId: 'c3_10_turning_bridge',
        },
      },
      {
        id: 'ask_about_his_studio',
        label: { id: 'Tanyakan kabar bisnisnya sambil berbagi rencana usiamu menjelang 30', en: 'Swap studio notes and trade plans heading into thirty' },
        impactHints: ['clarity', 'fortune'],
        baseCommunityShare: 0.28,
        outcome: {
          narrative: {
            id: 'Percakapan malam itu memberimu ide segar untuk babak baru.',
            en: 'That evening sparks crisp ideas for the next decade.',
          },
          statDeltas: { clarity: 6, fortune: 4 },
          nextNodeId: 'c3_10_turning_bridge',
        },
      },
    ],
  },

  c3_10_turning_bridge: {
    id: 'c3_10_turning_bridge',
    act: 3,
    chapter: { id: 'Babak III · Ambang Kepala Tiga', en: 'Chapter III · Threshold of Thirty' },
    age: 29,
    year: 2024,
    location: { id: 'Kafe Hujan · Akhir Tahun', en: 'Rainy Café · Year’s End' },
    title: { id: 'Kabar Investigasi Sinta Dewi', en: 'Sinta Dewi’s Draft File' },
    atmosphere: 'indigo',
    speaker: { npcId: 'sinta', expression: 'worried' },
    paragraphs: [
      {
        id: 'Sinta Dewi menggeser salinan dokumen merah ke mejamu. "Perusahaan lama Pak Bima sedang menyiapkan ekspansi besar—dan pola biaya tersembunyi Lampiran C muncul lagi, sepuluh kali lipat skalanya."',
        en: 'Sinta slides a red-tabbed folder across. "Pak Bima’s old division is launching ten times bigger—and the exact Appendix C fee trap is back inside."',
      },
    ],
    choices: [
      {
        id: 'promise_review_after_30',
        label: { id: 'Ambil salinannya — kita periksa angkanya dengan kepala dingin', en: 'Take the copy — let’s verify every line calmly' },
        impactHints: ['clarity', 'bond'],
        baseCommunityShare: 0.68,
        outcome: {
          narrative: {
            id: 'Babak dua puluhanmu berakhir tepat saat suara masa lalu mulai mengetuk pintu lagi.',
            en: 'Your twenties close right as old threads start knocking again.',
          },
          statDeltas: { clarity: 6, bond: 4 },
          npcAffinityDeltas: { sinta: 8 },
          flagMutations: [{ key: 'knows_bima_expansion', value: true }],
          nextNodeId: 'c4_01_thirty_tuesday',
        },
      },
      {
        id: 'warn_sinta_be_careful',
        label: { id: 'Ingatkan Sinta soal risiko hukumnya — jangan masuk tanpa tameng kuat', en: 'Caution Sinta about legal pushback — don’t publish without ironclad proof' },
        impactHints: ['clarity', 'vitality'],
        baseCommunityShare: 0.32,
        outcome: {
          narrative: {
            id: 'Sinta mengangguk tajam. "Justru itu aku datang ke kamu lebih dulu."',
            en: 'Sinta nods sharply. "Which is exactly why I brought it to you first."',
          },
          statDeltas: { clarity: 5, vitality: 4 },
          nextNodeId: 'c4_01_thirty_tuesday',
        },
      },
    ],
  },
};
