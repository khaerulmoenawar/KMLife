import { StoryNode } from '@/types/story';

/**
 * Chapter 4 — Babak IV: Gema Masa Lalu (21 Handcrafted Bilingual Nodes, Ages 30–33)
 * Features mega-callbacks from Chapters 1–3 and direct Side Mission payoffs!
 */
export const CHAPTER4_NODES: Record<string, StoryNode> = {
  c4_01_thirty_tuesday: {
    id: 'c4_01_thirty_tuesday',
    act: 4,
    chapter: { id: 'Babak IV · Kepala Tiga', en: 'Chapter IV · Turning Thirty' },
    age: 30,
    year: 2025,
    location: { id: 'Ruang Kerja · Selasa Hujan', en: 'Desk · Rainy Tuesday' },
    title: { id: 'Dinding yang Dibangun Pilihan Lama', en: 'Walls Built by Earlier Years' },
    atmosphere: 'indigo',
    paragraphs: [
      {
        id: 'Ulang tahun ketigapuluh jatuh di hari Selasa biasa. Tidak ada balon atau pesta—hanya hujan tipis di kaca dan benda-benda di atas meja yang ternyata lahir dari keputusan-keputusan kecil di usia tujuh belas dan dua puluh dua.',
        en: 'Thirty arrives on an ordinary Tuesday. No balloons—just light rain on glass and a desk shaped quietly by decisions made at seventeen and twenty-two.',
      },
    ],
    callbacks: [
      {
        id: 'cb_c4_pinjol_paid',
        condition: { requiredFlags: { paid_off_pinjol: true } },
        callbackLabel: { id: 'Gema 8 Tahun Lalu (Umur 22)', en: 'Echo from 8 Years Ago (Age 22)' },
        text: {
          id: 'Ponselmu sudah bertahun-tahun tenang pukul 08.01—tapi kamu masih membaca setiap kontrak sampai huruf paling kecil.',
          en: 'Your phone has stayed quiet at 8:01 AM for years—yet you still read every footnote on every contract.',
        },
      },
      {
        id: 'cb_c4_harun_deck',
        condition: { requiredFlags: { helped_harun: true } },
        callbackLabel: { id: 'Gema 12 Tahun Lalu (Umur 18)', en: 'Echo from 12 Years Ago (Age 18)' },
        text: {
          id: 'Kaset hujan Pak Harun masih duduk di rak bukumu; bulan lalu kamu melihat tape deck tuanya masih berputar tiap sore.',
          en: 'Pak Harun’s rain cassette sits on your shelf; last month you saw his restored tape deck still spinning every dusk.',
        },
      },
      {
        id: 'cb_c4_compromised',
        condition: { requiredFlags: { compromised_ethics: true } },
        callbackLabel: { id: 'Gema Lampiran C (Umur 26)', en: 'Appendix C Echo (Age 26)' },
        text: {
          id: 'Tangga yang dibeli oleh satu paraf empat tahun lalu membawamu tinggi, meski halaman sembilan itu sesekali masih lewat di kepala.',
          en: 'The climb bought by one signature four years ago carried you high, though page nine still crosses your mind at night.',
        },
      },
    ],
    choices: [
      {
        id: 'write_note_to_17',
        label: { id: 'Tulis satu halaman jujur untuk dirimu di usia tujuh belas', en: 'Write one honest page to your seventeen-year-old self' },
        impactHints: ['clarity', 'vitality'],
        baseCommunityShare: 0.48,
        outcome: {
          narrative: {
            id: 'Daftar pendek saja: apa yang ternyata tidak sepenting dugaanmu dulu, dan siapa yang selalu tinggal.',
            en: 'A plain list: what turned out smaller than feared, and who quietly stayed.',
          },
          statDeltas: { clarity: 8, vitality: 6 },
          flagMutations: [{ key: 'self_reconciled', value: true }],
          nextNodeId: 'c4_02_raka_wedding',
        },
      },
      {
        id: 'call_quiet_voice',
        label: { id: 'Telepon satu orang yang lama cuma kamu lihat lewat layar', en: 'Call the one person you’ve only watched through screens' },
        impactHints: ['bond', 'vitality'],
        baseCommunityShare: 0.52,
        outcome: {
          narrative: {
            id: 'Empat puluh menit mengobrol hal-hal remeh membuat ruanganmu terasa dua kali lebih hangat.',
            en: 'Forty minutes of unhurried laughter warms the whole room.',
          },
          statDeltas: { bond: 9, vitality: 5 },
          npcAffinityDeltas: { raka: 6, nadia: 5 },
          flagMutations: [{ key: 'mended_bridge', value: true }],
          nextNodeId: 'c4_02_raka_wedding',
        },
      },
    ],
  },

  c4_02_raka_wedding: {
    id: 'c4_02_raka_wedding',
    act: 4,
    chapter: { id: 'Babak IV · Taman Bandung', en: 'Chapter IV · Bandung Garden' },
    age: 30,
    year: 2025,
    location: { id: 'Ciumbuleuit · Resepsi Sore', en: 'Ciumbuleuit · Garden Reception' },
    title: { id: 'Bandrek Hangat di Bawah Pohon Damar', en: 'Warm Ginger Drink Under the Pines' },
    atmosphere: 'amber',
    speaker: { npcId: 'raka', expression: 'happy' },
    paragraphs: [
      {
        id: 'Raka menikah di halaman rumah tua di Bandung. Saat lampu taman menyala, ia menghampirimu membawa dua gelas bandrek. "Gila, ya—dulu kita kira kepala tiga itu artinya sudah tahu semua jawaban."',
        en: 'Raka marries in an old Bandung garden. As string lights flicker on, he brings two spiced ginger drinks. "Funny—we used to think thirty meant knowing all the answers."',
      },
    ],
    choices: [
      {
        id: 'stay_terrace_nadia',
        label: { id: 'Tinggal sampai malam di tangga teras mengobrol dengan Nadia dan teman lama', en: 'Stay late on the porch steps talking with Nadia and old friends' },
        impactHints: ['bond', 'vitality'],
        baseCommunityShare: 0.58,
        outcome: {
          narrative: {
            id: 'Kalian menertawakan kepanikan semester empat yang dulu terasa seperti akhir dunia.',
            en: 'You laugh past midnight at fourth-semester panics that once felt fatal.',
          },
          statDeltas: { bond: 8, vitality: 5 },
          npcAffinityDeltas: { raka: 8, nadia: 8 },
          nextNodeId: 'c4_03_wedding_terrace',
        },
      },
      {
        id: 'pull_aside_sinta',
        label: { id: 'Tarik Sinta Dewi ke sudut taman — ada kabar penting soal skandal Pak Bima', en: 'Pull Sinta aside near the garden lamp — check in on the Bima dossier' },
        impactHints: ['clarity'],
        baseCommunityShare: 0.42,
        outcome: {
          narrative: {
            id: 'Sinta membuka catatan merah di ponselnya. "Minggu depan semuanya meledak."',
            en: 'Sinta opens her red-flagged folder. "Next week the whole story breaks."',
          },
          statDeltas: { clarity: 7 },
          npcAffinityDeltas: { sinta: 8 },
          nextNodeId: 'c4_03_wedding_news',
        },
      },
    ],
  },

  c4_03_wedding_terrace: {
    id: 'c4_03_wedding_terrace',
    act: 4,
    chapter: { id: 'Babak IV · Tangga Batu', en: 'Chapter IV · Stone Steps' },
    age: 30,
    year: 2025,
    location: { id: 'Teras Bandung · Tengah Malam', en: 'Bandung Terrace · Midnight' },
    title: { id: 'Yang Tetap Tinggal', en: 'Who Still Stays' },
    atmosphere: 'amber',
    speaker: { npcId: 'nadia', expression: 'happy' },
    paragraphs: [
      {
        id: 'Nadia duduk di sebelahmu sambil menatap lampu kota Bandung dari kejauhan. "Tahu nggak apa yang paling lega dari usia tiga puluh? Kamu berhenti mengoleksi pengakuan orang asing."',
        en: 'Nadia sits beside you looking over distant Bandung lights. "Best part of thirty? Stopping the chase for strangers’ applause."',
      },
    ],
    choices: [
      {
        id: 'agree_small_circle',
        label: { id: '"Cukup empat atau lima orang yang sungguh tahu siapa aku."', en: '"Four or five people who truly know my name is plenty."' },
        impactHints: ['bond', 'vitality'],
        baseCommunityShare: 0.68,
        outcome: {
          narrative: {
            id: 'Nadia tersenyum hangat. Angin malam Bandung dingin tapi obrolan kalian tidak.',
            en: 'Nadia smiles warmly as cool highland air crosses the steps.',
          },
          statDeltas: { bond: 7, vitality: 4 },
          npcAffinityDeltas: { nadia: 8 },
          nextNodeId: 'c4_04_bima_scandal',
        },
      },
      {
        id: 'still_have_work_left',
        label: { id: '"Benar—tapi masih ada satu hal penting di Jakarta yang harus kutuntaskan."', en: '"True—though one unfinished file in Jakarta still has my name on it."' },
        impactHints: ['clarity', 'fortune'],
        baseCommunityShare: 0.32,
        outcome: {
          narrative: {
            id: 'Nadia mengangguk mengerti. "Berhati-hatilah saat membuka pintu itu."',
            en: 'Nadia nods quietly. "Be careful opening that door."',
          },
          statDeltas: { clarity: 7 },
          nextNodeId: 'c4_04_bima_scandal',
        },
      },
    ],
  },

  c4_03_wedding_news: {
    id: 'c4_03_wedding_news',
    act: 4,
    chapter: { id: 'Babak IV · Berita Sebelum Terbit', en: 'Chapter IV · Before Press' },
    age: 30,
    year: 2025,
    location: { id: 'Sudut Taman · Malam', en: 'Garden Corner · Night' },
    title: { id: 'Skala Sepuluh Kali Lipat', en: 'Ten Times the Scale' },
    atmosphere: 'crimson',
    speaker: { npcId: 'sinta', expression: 'worried' },
    paragraphs: [
      {
        id: 'Sinta menjelaskan bahwa skema biaya tersembunyi divisi Pak Bima kini menjerat ratusan ribu peminjam daerah. Besok pagi dewan pengawas membuka sidang tertutup.',
        en: 'Sinta lays out the scale: Pak Bima’s expanded fee model now traps hundreds of thousands of small borrowers. Regulators open a closed hearing next week.',
      },
    ],
    choices: [
      {
        id: 'prepare_testimony',
        label: { id: 'Siapkan catatan lengkapmu — kamu tidak akan pura-pura buta kali ini', en: 'Organize your records — you won’t blink this time' },
        impactHints: ['clarity', 'bond'],
        baseCommunityShare: 0.7,
        outcome: {
          narrative: {
            id: 'Kamu pulang dari Bandung dengan tekad yang sangat jernih.',
            en: 'You leave Bandung with razor-clear resolve.',
          },
          statDeltas: { clarity: 7 },
          npcAffinityDeltas: { sinta: 8 },
          nextNodeId: 'c4_04_bima_scandal',
        },
      },
      {
        id: 'call_tari_first',
        label: { id: 'Hubungi Tari dulu untuk memastikan strategi paling aman bagi tim junior', en: 'Loop Tari in first to protect junior staff caught in the blast' },
        impactHints: ['bond', 'clarity'],
        baseCommunityShare: 0.3,
        outcome: {
          narrative: {
            id: 'Tari langsung menyusun daftar siapa yang perlu dilindungi sebelum artikel naik.',
            en: 'Tari maps out every junior hire who needs shielding before publication.',
          },
          statDeltas: { bond: 6, clarity: 5 },
          npcAffinityDeltas: { tari: 10 },
          nextNodeId: 'c4_04_bima_scandal',
        },
      },
    ],
  },

  c4_04_bima_scandal: {
    id: 'c4_04_bima_scandal',
    act: 4,
    chapter: { id: 'Babak IV · Sidang Terbuka', en: 'Chapter IV · Public Reckoning' },
    age: 31,
    year: 2026,
    location: { id: 'Jakarta Pusat · Ruang Media', en: 'Central Jakarta · Press Room' },
    title: { id: 'Gema Lampiran C Akhirnya Pecah', en: 'Appendix C Finally Breaks Open' },
    atmosphere: 'crimson',
    speaker: { npcId: 'sinta', expression: 'shocked' },
    allowGhostEcho: true,
    paragraphs: [
      {
        id: 'Berita utama pagi ini memuat nama perusahaan lama Pak Bima. Regulator memanggil saksi kunci, sementara pengacara korporat mulai menekan siapa pun yang pernah menyentuh berkas Lampiran C.',
        en: 'Morning headlines carry Pak Bima’s division across the front page. Regulators summon witnesses while corporate counsel leans hard on anyone who touched Appendix C.',
      },
    ],
    choices: [
      {
        id: 'secret_quest_audit_rescue',
        label: { id: '[Diska Audit Merah] Serahkan bukti terenkripsi hasil misi — selamatkan peminjam & staf junior sekaligus', en: '[Red Audit Drive] Hand over your verified mission drive — halt the trap and shield junior staff' },
        subtext: { id: 'Terbuka dari penyelesaian Misi Sampingan Karier / Misteri.', en: 'Unlocked directly via Side Mission completion!' },
        condition: { requiredKeepsakes: ['quest_audit_drive'] },
        unlockBadge: { id: 'Payoff Misi Sampingan', en: 'Side Mission Payoff' },
        badgeTone: 'mint',
        impactHints: ['clarity', 'bond', 'fortune'],
        isPivotal: true,
        baseCommunityShare: 0.25,
        outcome: {
          narrative: {
            id: 'Bukti lengkap yang kamu simpan bertahun lalu menghentikan skema itu dalam 24 jam tanpa mengorbankan staf bawah. Regulator bahkan mengundangmu menyusun aturan transparansi nasional.',
            en: 'The clean evidence you gathered halts the predatory scheme in 24 hours without hurting junior staff. Regulators invite you onto the civic transparency board.',
          },
          statDeltas: { clarity: 15, bond: 12, fortune: 8 },
          npcAffinityDeltas: { sinta: 18, tari: 16, bima: -15 },
          npcReaction: { npcId: 'sinta', expression: 'happy' },
          flagMutations: [{ key: 'civic_reform_hero', value: true }, { key: 'honesty_score', increment: 2 }],
          nextNodeId: 'c4_05_audit_expose',
        },
      },
      {
        id: 'testify_openly',
        label: { id: 'Bersaksi terbuka bersama Sinta Dewi demi menghentikan skema biaya gelap', en: 'Testify openly beside Sinta Dewi to shut down the hidden fee model' },
        subtext: { id: 'Mengguncang jaringan korporatmu, tapi menghentikan luka lebih luas.', en: 'Shakes your corporate network while stopping real harm.' },
        impactHints: ['clarity', 'bond', 'fortune'],
        isPivotal: true,
        baseCommunityShare: 0.42,
        outcome: {
          narrative: {
            id: 'Kesaksianmu jadi penentu pembekuan produk. Dua minggu penuh panggilan tak dikenal—lalu kelegaan yang luar biasa sunyi.',
            en: 'Your testimony freezes the rollout. Two turbulent weeks—then unmistakable peace.',
          },
          statDeltas: { clarity: 12, bond: 8, fortune: -8 },
          npcAffinityDeltas: { sinta: 14, tari: 10, bima: -12 },
          npcReaction: { npcId: 'sinta', expression: 'happy' },
          flagMutations: [{ key: 'testified_openly', value: true }, { key: 'honesty_score', increment: 2 }],
          nextNodeId: 'c4_05_audit_expose',
        },
      },
      {
        id: 'mediate_with_bima',
        label: { id: 'Temui Pak Bima langsung — desak ia mengumumkan pengembalian dana secara sukarela', en: 'Confront Pak Bima directly — press him into a voluntary borrower refund' },
        subtext: { id: 'Menguji apakah mentormu masih punya sisi yang bisa diajak bicara.', en: 'Tests whether your old mentor will take an off-ramp.' },
        impactHints: ['clarity', 'fortune'],
        isPivotal: true,
        baseCommunityShare: 0.23,
        outcome: {
          narrative: {
            id: 'Pak Bima duduk lama menatap gelas airnya sebelum akhirnya setuju menarik skema penalti dan mengundurkan diri tenang.',
            en: 'Pak Bima stares at his water glass for a full minute before agreeing to pull the penalty clause and step down quietly.',
          },
          statDeltas: { clarity: 8, fortune: 4, bond: 4 },
          npcAffinityDeltas: { bima: 6, tari: 6 },
          npcReaction: { npcId: 'sinta', expression: 'neutral' },
          flagMutations: [{ key: 'mediated_bima', value: true }],
          nextNodeId: 'c4_05_audit_mediate',
        },
      },
      {
        id: 'stay_distant_protect_self',
        label: { id: 'Menjauh dari badai hukum — fokus melindungi hidupmu sendiri', en: 'Stay out of the legal crossfire — protect your own lane' },
        subtext: { id: 'Aman bagi kariermu, meninggalkan tanya kecil yang tak kunjung reda.', en: 'Safe for your resume, lingers quietly in memory.' },
        impactHints: ['fortune', 'vitality'],
        isPivotal: true,
        baseCommunityShare: 0.1,
        outcome: {
          narrative: {
            id: 'Kasusnya mereda sebulan kemudian dengan denda administratif kecil. Kamu mematikan televisi lebih cepat malam itu.',
            en: 'The case settles a month later for a modest fine. You switch off the news early that night.',
          },
          statDeltas: { fortune: 6, vitality: 3, clarity: -6, bond: -4 },
          npcAffinityDeltas: { sinta: -8 },
          nextNodeId: 'c4_05_audit_distance',
        },
      },
    ],
  },

  c4_05_audit_expose: {
    id: 'c4_05_audit_expose',
    act: 4,
    chapter: { id: 'Babak IV · Usai Badai', en: 'Chapter IV · After the Hearing' },
    age: 31,
    year: 2026,
    location: { id: 'Kafe Menteng · Pagi', en: 'Menteng Café · Morning' },
    title: { id: 'Nama yang Dikenal Karena Jujur', en: 'A Name Known for Standing Still' },
    atmosphere: 'sage',
    speaker: { npcId: 'sinta', expression: 'happy' },
    paragraphs: [
      {
        id: 'Sinta menggeser kliping koran cetak ke depanmu. "Kamu baru saja membuktikan bahwa orang biasa bisa membelokkan mesin besar tanpa menjadi seperti mesin itu."',
        en: 'Sinta slides the print edition across. "You just proved an ordinary person can steer a giant machine without turning into it."',
      },
    ],
    choices: [
      {
        id: 'join_civic_advisory',
        label: { id: 'Terima undangan jadi penasihat konsumen digital sukarela', en: 'Accept an advisory seat on the digital consumer council' },
        impactHints: ['clarity', 'bond'],
        baseCommunityShare: 0.65,
        outcome: {
          narrative: {
            id: 'Suaramu kini ikut menjaga aturan main sebelum produk meluncur ke publik.',
            en: 'Your voice now shapes guardrails before products ever ship.',
          },
          statDeltas: { clarity: 8, bond: 6 },
          flagMutations: [{ key: 'civic_advisor', value: true }],
          nextNodeId: 'c4_06_cross_water',
        },
      },
      {
        id: 'step_back_from_spotlight',
        label: { id: 'Tolak panggung publik — cukup tahu bagianmu sudah selesai', en: 'Step away from microphones — knowing you did your part is enough' },
        impactHints: ['vitality', 'clarity'],
        baseCommunityShare: 0.35,
        outcome: {
          narrative: {
            id: 'Kamu menutup koran dan kembali pada pagi yang tenang.',
            en: 'You fold the paper and return to a quiet morning.',
          },
          statDeltas: { vitality: 8, clarity: 5 },
          nextNodeId: 'c4_06_cross_water',
        },
      },
    ],
  },

  c4_05_audit_mediate: {
    id: 'c4_05_audit_mediate',
    act: 4,
    chapter: { id: 'Babak IV · Ruang Kosong', en: 'Chapter IV · Quiet Office' },
    age: 31,
    year: 2026,
    location: { id: 'Lantai 34 · Sore', en: 'Floor 34 · Dusk' },
    title: { id: 'Percakapan Terakhir dengan Pak Bima', en: 'Last Coffee With Pak Bima' },
    atmosphere: 'amber',
    speaker: { npcId: 'bima', expression: 'sad' },
    paragraphs: [
      {
        id: 'Meja Pak Bima sudah hampir bersih. Ia menyerahkan buku catatan lamanya padamu. "Dulu saya juga mulai dengan niat bersih. Jangan lupa kapan harus turun dari eskalator."',
        en: 'Pak Bima’s desk is nearly clear. He hands you an old notebook. "I started clean too. Don’t forget when to step off the escalator."',
      },
    ],
    choices: [
      {
        id: 'thank_and_learn',
        label: { id: 'Terima pelajarannya dengan tenang tanpa menghakimi', en: 'Accept the lesson quietly without lecturing' },
        impactHints: ['clarity', 'bond'],
        baseCommunityShare: 0.7,
        outcome: {
          narrative: {
            id: 'Jabat tangan terakhir di lantai 34 itu terasa jauh lebih manusiawi daripada sepuluh tahun silam.',
            en: 'That final handshake feels far more human than the lobby ever did.',
          },
          statDeltas: { clarity: 7, bond: 5 },
          nextNodeId: 'c4_06_cross_water',
        },
      },
      {
        id: 'take_leadership_clean',
        label: { id: 'Ambil alih pembenahan tim yang ia tinggalkan dengan aturan baru', en: 'Step in to rebuild the team under transparent rules' },
        impactHints: ['fortune', 'clarity'],
        baseCommunityShare: 0.3,
        outcome: {
          narrative: {
            id: 'Kamu membuktikan bahwa pertumbuhan sehat tidak pernah butuh klausul gelap.',
            en: 'You prove healthy growth never needed fine-print traps.',
          },
          statDeltas: { fortune: 9, clarity: 5, vitality: -3 },
          nextNodeId: 'c4_06_cross_water',
        },
      },
    ],
  },

  c4_05_audit_distance: {
    id: 'c4_05_audit_distance',
    act: 4,
    chapter: { id: 'Babak IV · Jarak Aman', en: 'Chapter IV · Safe Distance' },
    age: 31,
    year: 2026,
    location: { id: 'Apartemen · Malam', en: 'Apartment · Night' },
    title: { id: 'Kenyamanan yang Sedikit Terlalu Sunyi', en: 'A Slightly Too Quiet Comfort' },
    atmosphere: 'obsidian',
    speaker: { npcId: 'tari', expression: 'neutral' },
    paragraphs: [
      {
        id: 'Tari mampir sebentar membawa kopi dan tidak menyinggung sidang sama sekali. Justru keheningannya yang membuatmu berpikir panjang sepanjang malam.',
        en: 'Tari drops off coffee without mentioning the hearing once. Somehow her quiet hits harder than any lecture.',
      },
    ],
    choices: [
      {
        id: 'donate_anonymously',
        label: { id: 'Sumbangkan sebagian bonusmu diam-diam ke lembaga bantuan hukum peminjam', en: 'Wire a slice of your bonus quietly to borrower legal aid' },
        impactHints: ['clarity', 'fortune'],
        baseCommunityShare: 0.62,
        outcome: {
          narrative: {
            id: 'Tidak menghapus diammu, tapi setidaknya membantu memperbaiki sudut kecil yang retak.',
            en: 'Doesn’t erase silence, yet patches one real corner.',
          },
          statDeltas: { clarity: 6, fortune: -5, bond: 4 },
          nextNodeId: 'c4_06_cross_water',
        },
      },
      {
        id: 'focus_ahead_pragmatic',
        label: { id: 'Tatap ke depan — surat penawaran lintas negara baru saja masuk emailmu', en: 'Look ahead — a regional overseas offer just hit your inbox' },
        impactHints: ['fortune'],
        baseCommunityShare: 0.38,
        outcome: {
          narrative: {
            id: 'Kamu menarik napas dan membuka lampiran kontrak internasional itu.',
            en: 'You steady your breath and open the international contract PDF.',
          },
          statDeltas: { fortune: 6 },
          nextNodeId: 'c4_06_cross_water',
        },
      },
    ],
  },

  c4_06_cross_water: {
    id: 'c4_06_cross_water',
    act: 4,
    chapter: { id: 'Babak IV · Batas Peta', en: 'Chapter IV · Edge of the Map' },
    age: 32,
    year: 2027,
    location: { id: 'Meja Kerja · Malam', en: 'Desk · Night' },
    title: { id: 'Tawaran Lintas Laut', en: 'An Offer Across the Water' },
    atmosphere: 'indigo',
    speaker: { npcId: 'nadia', expression: 'neutral' },
    allowGhostEcho: true,
    paragraphs: [
      {
        id: 'Pintu yang tak terbayangkan di usia tujuh belas terbuka sekarang: kontrak posisi senior di Singapura atau residensi penuh di Melbourne. Udara bersih, kereta tepat waktu, gaji melampaui Jakarta.',
        en: 'A door unimaginable at seventeen opens: a senior role in Singapore or a funded fellowship in Melbourne. Clean air, punctual trains, compensation beyond Jakarta.',
      },
      {
        id: 'Namun berangkat di usia tiga puluh dua harganya berbeda dari usia delapan belas. Orang tuamu menua pelan, dan di sini ada jalanan riuh yang tetap terasa seperti bahasamu sendiri.',
        en: 'Yet leaving at thirty-two weighs differently than eighteen. Your parents grow older, and here lie crowded streets that still speak the language you dream in.',
      },
    ],
    choices: [
      {
        id: 'accept_overseas_move',
        label: { id: 'Terima tawaran ke luar negeri — lihat seberapa jauh langkahmu sanggup pergi', en: 'Take the overseas offer — test how far your reach carries' },
        subtext: { id: 'Kemapanan global, dibayar rindu lewat panggilan video.', en: 'Global leverage, paid in video calls.' },
        impactHints: ['fortune', 'clarity', 'bond'],
        isPivotal: true,
        baseCommunityShare: 0.36,
        outcome: {
          narrative: {
            id: 'Kamu membeli koper keras pertama dalam hidupmu. Garis pantai utara Jawa mengecil perlahan di bawah sayap pesawat.',
            en: 'You buy your first hardshell suitcase as Java’s northern coast recedes under wing.',
          },
          statDeltas: { fortune: 15, clarity: 6, bond: -9 },
          flagMutations: [{ key: 'moved_abroad', value: true }],
          nextNodeId: 'c4_07_mrt_dusk',
        },
      },
      {
        id: 'plant_roots_indonesia',
        label: { id: 'Tolak dengan tenang — tanam akar lebih dalam di tanah sendiri', en: 'Decline calmly — plant deeper roots at home' },
        subtext: { id: 'Bukan takut pergi, melainkan tahu pasti apa yang ingin kamu rawat.', en: 'Not fear of flying—clarity on what you choose to tend.' },
        impactHints: ['bond', 'clarity', 'vitality'],
        isPivotal: true,
        baseCommunityShare: 0.42,
        outcome: {
          narrative: {
            id: 'Kamu mengirim email penolakan sopan lalu mendengar bunyi mangkuk sekoteng di ujung gang—suara yang tak ada di brosur kota mana pun.',
            en: 'You send a crisp decline just as a night ginger-drink cart clinks down the alley.',
          },
          statDeltas: { bond: 11, clarity: 8, vitality: 5 },
          flagMutations: [{ key: 'planted_roots', value: true }],
          nextNodeId: 'c4_07_familiar_street',
        },
      },
      {
        id: 'decide_joint_with_nadia',
        label: { id: 'Hubungi Nadia dulu — jadikan ini keputusan berdua, bukan lompatan sendirian', en: 'Call Nadia first — make this a shared compass rather than a solo leap' },
        subtext: { id: 'Terbuka karena ikatanmu dengan Nadia tetap hangat.', en: 'Unlocked because your bond with Nadia held true.' },
        condition: { minNpcAffinity: { npcId: 'nadia', gte: 66 } },
        unlockBadge: { id: 'Ikatan Nadia', en: 'Shared Thread' },
        badgeTone: 'coral',
        impactHints: ['bond', 'vitality', 'clarity'],
        isPivotal: true,
        baseCommunityShare: 0.22,
        outcome: {
          narrative: {
            id: 'Kalian membentangkan peta dan kalender tiga jam penuh. Untuk pertama kalinya sejak Stasiun Tugu, kata "kita" tidak lagi terdengar seperti tebakan.',
            en: 'You spread maps and calendars for three hours. For the first time since Tugu Station, "we" no longer sounds like a wager.',
          },
          statDeltas: { bond: 15, vitality: 7, clarity: 5 },
          npcAffinityDeltas: { nadia: 14 },
          npcReaction: { npcId: 'nadia', expression: 'happy' },
          flagMutations: [{ key: 'joint_horizon', value: true }],
          nextNodeId: 'c4_07_shared_kitchen',
        },
      },
    ],
  },

  c4_07_mrt_dusk: {
    id: 'c4_07_mrt_dusk',
    act: 4,
    chapter: { id: 'Babak IV · Peron Asing', en: 'Chapter IV · Foreign Platform' },
    age: 32,
    year: 2027,
    location: { id: 'Peron MRT · Senja', en: 'MRT Platform · Dusk' },
    title: { id: 'Lelucon yang Terhenti Sebelum Diterjemahkan', en: 'Jokes Stopped Mid-Translation' },
    atmosphere: 'indigo',
    speaker: { npcId: 'tari', expression: 'happy' },
    paragraphs: [
      {
        id: 'Kereta datang tepat detik keempat puluh. Rekeningmu makin sehat, tapi di meja makan malam rekan baru kamu sesekali menelan lelucon lama karena rasanya hilang kalau diterjemahkan.',
        en: 'Trains glide in on the exact second. Your accounts thrive, yet at work dinners you occasionally swallow an old joke whose warmth vanishes in translation.',
      },
    ],
    choices: [
      {
        id: 'start_diaspora_table',
        label: { id: 'Buka makan malam Minggu kecil untuk perantau Indonesia di apartemenmu', en: 'Host a modest Sunday supper table for fellow Indonesians' },
        impactHints: ['bond', 'vitality'],
        baseCommunityShare: 0.62,
        outcome: {
          narrative: {
            id: 'Lima orang duduk bersila berbagi sambal botolan. Kota rapi ini pelan-pelan belajar punya sudut hangat.',
            en: 'Five guests pass jars of chili paste on your rug. Slowly the immaculate city grows a warm corner.',
          },
          statDeltas: { bond: 9, vitality: 6 },
          flagMutations: [{ key: 'built_diaspora', value: true }],
          nextNodeId: 'c4_08_diaspora_supper',
        },
      },
      {
        id: 'push_regional_stage',
        label: { id: 'Masuk penuh ke ritme kota global — bidik kepemimpinan regional', en: 'Lean fully into the global tempo — target regional leadership' },
        impactHints: ['fortune', 'clarity', 'bond'],
        baseCommunityShare: 0.38,
        outcome: {
          narrative: {
            id: 'Namamu mulai muncul di panel konferensi Asia Tenggara. Hidupmu efisien, rapi, dan nyaris tanpa kejutan.',
            en: 'Your name headlines Southeast Asian panels. Life is sharp, orderly, and rarely interrupted.',
          },
          statDeltas: { fortune: 11, clarity: 5, bond: -5 },
          flagMutations: [{ key: 'global_climber', value: true }],
          nextNodeId: 'c4_08_global_panel',
        },
      },
    ],
  },

  c4_07_familiar_street: {
    id: 'c4_07_familiar_street',
    act: 4,
    chapter: { id: 'Babak IV · Jalan Akrab', en: 'Chapter IV · Familiar Street' },
    age: 32,
    year: 2027,
    location: { id: 'Sudut Kota · Senja', en: 'Corner Street · Dusk' },
    title: { id: 'Tidak Mudah, Tapi Bukan Pinjaman', en: 'Not Effortless, Yet Unborrowed' },
    atmosphere: 'sage',
    speaker: { npcId: 'raka', expression: 'happy' },
    paragraphs: [
      {
        id: 'Macet jam enam sore, asap sate, dan tukang parkir yang sudah hafal plat motormu. Tidak ada yang mulus di sini, tapi tidak ada satu pun yang terasa seperti barang pinjaman.',
        en: 'Six o’clock traffic, satay smoke, and a parking attendant who knows your plate by heart. Nothing runs effortlessly here, yet nothing feels borrowed.',
      },
    ],
    choices: [
      {
        id: 'launch_saturday_mentoring',
        label: { id: 'Buka lingkaran mentoring Sabtu pagi gratis bagi perantau usia dua puluhan', en: 'Open a free Saturday mentoring circle for twenty-somethings' },
        impactHints: ['bond', 'clarity'],
        baseCommunityShare: 0.56,
        outcome: {
          narrative: {
            id: 'Selusin wajah muda bertanya soal kontrak pertama dan jebakan cicilan. Rasanya seperti menyapa dirimu sepuluh tahun lalu.',
            en: 'A dozen newcomers ask about first offers and debt traps—like greeting yourself ten years ago.',
          },
          statDeltas: { bond: 9, clarity: 8 },
          flagMutations: [{ key: 'became_mentor', value: true }],
          nextNodeId: 'c4_08_saturday_mentor',
        },
      },
      {
        id: 'design_four_day_rhythm',
        label: { id: 'Rancang ritme kerja empat hari — jaga kesehatan dan pagi yang sunyi', en: 'Carve out a four-day workweek — guard calm mornings' },
        impactHints: ['vitality', 'clarity'],
        baseCommunityShare: 0.44,
        outcome: {
          narrative: {
            id: 'Setiap Jumat pagi kamu bersepeda pelan sebelum aspal panas. Bahumu akhirnya berhenti merasa dikejar.',
            en: 'Every Friday morning you cycle slowly before heat rises. Your neck finally unclenches.',
          },
          statDeltas: { vitality: 12, clarity: 6, fortune: -2 },
          flagMutations: [{ key: 'slow_sanctuary', value: true }],
          nextNodeId: 'c4_08_slow_fridays',
        },
      },
    ],
  },

  c4_07_shared_kitchen: {
    id: 'c4_07_shared_kitchen',
    act: 4,
    chapter: { id: 'Babak IV · Dapur Berdua', en: 'Chapter IV · Shared Kitchen' },
    age: 32,
    year: 2027,
    location: { id: 'Rumah Kecil · Sore', en: 'Small House · Dusk' },
    title: { id: 'Dua Cangkir yang Tidak Dipilih Sendiri', en: 'Two Mugs Neither Picked Alone' },
    atmosphere: 'amber',
    speaker: { npcId: 'nadia', expression: 'happy' },
    paragraphs: [
      {
        id: 'Kalian berdebat lima belas menit soal di dinding mana rak buku ditaruh, lalu tertawa di tengah kalimat karena sadar pertengkaran kecil itu terdengar sangat mirip dengan menetap.',
        en: 'You debate fifteen minutes over which wall gets the bookcase, then laugh mid-sentence hearing how much it sounds like permanence.',
      },
    ],
    choices: [
      {
        id: 'choose_modest_hearth',
        label: { id: 'Bangun hidup sederhana yang hangat bersama — kecilkan kebisingan luar', en: 'Build a modest warm home together — turn down outside noise' },
        impactHints: ['bond', 'vitality'],
        baseCommunityShare: 0.62,
        outcome: {
          narrative: {
            id: 'Kuah soto dari catatan Ibu mengepul pelan sambil radio memutar lagu lama.',
            en: 'Broth from your mother’s notebook simmers gently beside an old radio.',
          },
          statDeltas: { bond: 12, vitality: 8, clarity: 4 },
          flagMutations: [{ key: 'shared_modest_life', value: true }],
          nextNodeId: 'c4_08_modest_hearth',
        },
      },
      {
        id: 'choose_twin_horizons',
        label: { id: 'Dukung ambisi besar masing-masing lintas dua kota — terima jadwal padat', en: 'Back both major ambitions across two time zones — share busy calendars' },
        impactHints: ['fortune', 'clarity', 'bond'],
        baseCommunityShare: 0.38,
        outcome: {
          narrative: {
            id: 'Papan dapur penuh kode penerbangan, tapi lampu teras selalu menyala saat salah satu pulang malam.',
            en: 'The kitchen board crowds with flight codes, yet the porch bulb always waits.',
          },
          statDeltas: { fortune: 10, clarity: 6, vitality: -3 },
          flagMutations: [{ key: 'shared_ambition_life', value: true }],
          nextNodeId: 'c4_08_twin_calendars',
        },
      },
    ],
  },

  c4_08_diaspora_supper: {
    id: 'c4_08_diaspora_supper',
    act: 4,
    chapter: { id: 'Babak IV · Aroma Kuah', en: 'Chapter IV · Broth Upstairs' },
    age: 32,
    year: 2027,
    location: { id: 'Lantai 18 · Minggu Malam', en: 'Floor 18 · Sunday Night' },
    title: { id: 'Video Call Ibu di Meja Makan', en: 'Mother on Speakerphone' },
    atmosphere: 'amber',
    speaker: { npcId: 'ibu', expression: 'happy' },
    paragraphs: [
      {
        id: 'Ibu menyapa teman-teman perantau lewat layar tablet sambil mengoreksi cara kamu mememarkan jahe. Satu ruangan penuh tawa lintas negara.',
        en: 'Your mother waves to your Sunday supper guests over video while correcting how you bruised the ginger.',
      },
    ],
    choices: [
      {
        id: 'book_parents_flight',
        label: { id: 'Belikan tiket pesawat pertama Ayah dan Ibu mengunjungi kotamu tahun ini', en: 'Book your parents’ first flight out to visit your apartment this year' },
        impactHints: ['bond', 'fortune'],
        baseCommunityShare: 0.78,
        outcome: {
          narrative: {
            id: 'Ibu langsung menanyakan apakah boleh membawa kering tempe dua stoples di koper.',
            en: 'Your mother immediately asks if customs allows two jars of homemade tempe.',
          },
          statDeltas: { bond: 9, fortune: -5 },
          npcAffinityDeltas: { ibu: 10, ayah: 8 },
          nextNodeId: 'c4_09_blackout_night',
        },
      },
      {
        id: 'plan_long_homecoming',
        label: { id: 'Ambil cuti panjang akhir tahun untuk pulang tiga minggu penuh', en: 'Save leave days for a full three-week return home' },
        impactHints: ['vitality', 'bond'],
        baseCommunityShare: 0.22,
        outcome: {
          narrative: {
            id: 'Tanggal di kalender langsung dilingkari merah.',
            en: 'You circle the dates in bold ink on the wall.',
          },
          statDeltas: { vitality: 5, bond: 5 },
          nextNodeId: 'c4_09_blackout_night',
        },
      },
    ],
  },

  c4_08_global_panel: {
    id: 'c4_08_global_panel',
    act: 4,
    chapter: { id: 'Babak IV · Panggung Regional', en: 'Chapter IV · Regional Stage' },
    age: 32,
    year: 2027,
    location: { id: 'Auditorium Konferensi', en: 'Conference Hall' },
    title: { id: 'Lampu Sorot dan Kursi Kosong', en: 'Stage Lights and Quiet Halls' },
    atmosphere: 'obsidian',
    speaker: { npcId: 'bima', expression: 'happy' },
    paragraphs: [
      {
        id: 'Usai panel selesai, seorang hadirin muda dari Surabaya bertanya bagaimana kamu menjaga kewarasan di tengah ambisi lintas negara.',
        en: 'After the panel wraps, a young attendee from Surabaya asks how you keep yourself whole inside global ambition.',
      },
    ],
    choices: [
      {
        id: 'give_honest_answer_stage',
        label: { id: 'Jawab jujur soal harga sepi yang ikut datang bersama pencapaian', en: 'Answer honestly about the quiet price that arrives beside every milestone' },
        impactHints: ['clarity', 'bond'],
        baseCommunityShare: 0.68,
        outcome: {
          narrative: {
            id: 'Ia mengangguk pelan—terlihat jauh lebih lega daripada mendengar rumus sukses klise.',
            en: 'They exhale visibly—far more comforted than by polished keynote clichés.',
          },
          statDeltas: { clarity: 7, bond: 4 },
          nextNodeId: 'c4_09_blackout_night',
        },
      },
      {
        id: 'keep_polished_persona',
        label: { id: 'Berikan nasihat taktis soal fokus dan ketahanan eksekusi', en: 'Share crisp tactical advice on execution and focus' },
        impactHints: ['fortune'],
        baseCommunityShare: 0.32,
        outcome: {
          narrative: {
            id: 'Dua eksekutif langsung bertukar kartu nama setelahmu turun panggung.',
            en: 'Two executives trade cards with you as you step offstage.',
          },
          statDeltas: { fortune: 7, bond: -2 },
          nextNodeId: 'c4_09_blackout_night',
        },
      },
    ],
  },

  c4_08_saturday_mentor: {
    id: 'c4_08_saturday_mentor',
    act: 4,
    chapter: { id: 'Babak IV · Sabtu Pagi', en: 'Chapter IV · Saturday Circle' },
    age: 32,
    year: 2027,
    location: { id: 'Kedai Kopi Lokal · Pagi', en: 'Neighborhood Café · Morning' },
    title: { id: 'Peta Ranjau yang Dibagikan', en: 'Passing Down the Map' },
    atmosphere: 'sage',
    speaker: { npcId: 'raka', expression: 'happy' },
    paragraphs: [
      {
        id: 'Raka ikut duduk di pojok menyaksikan lima belas anak muda mencatat tips kontrak kerja dan cara menolak pinjaman cepat. "Dulu kita butuh orang kayak gini di umur dua puluh."',
        en: 'Raka watches fifteen newcomers take notes on fair contracts and dodging predatory loans. "We needed someone like this at twenty."',
      },
    ],
    choices: [
      {
        id: 'publish_open_handbook',
        label: { id: 'Bukukan seluruh catatan Sabtu pagi menjadi panduan gratis di web', en: 'Compile the Saturday notes into a free open handbook online' },
        impactHints: ['clarity', 'bond'],
        baseCommunityShare: 0.72,
        outcome: {
          narrative: {
            id: 'Dalam sebulan, ribuan lulusan baru dari seluruh Indonesia mengunduhnya.',
            en: 'Within a month thousands of graduates across Indonesia bookmark it.',
          },
          statDeltas: { clarity: 8, bond: 8 },
          nextNodeId: 'c4_09_blackout_night',
        },
      },
      {
        id: 'keep_circle_intimate',
        label: { id: 'Jaga tetap tatap muka dan kecil agar setiap orang bisa sungguh didengar', en: 'Keep it small and face-to-face so every voice actually gets heard' },
        impactHints: ['bond', 'vitality'],
        baseCommunityShare: 0.28,
        outcome: {
          narrative: {
            id: 'Lingkaran kecil itu tumbuh jadi jejaring saling tolong yang luar biasa setia.',
            en: 'That small table grows into a fiercely loyal mutual circle.',
          },
          statDeltas: { bond: 9, vitality: 5 },
          nextNodeId: 'c4_09_blackout_night',
        },
      },
    ],
  },

  c4_08_slow_fridays: {
    id: 'c4_08_slow_fridays',
    act: 4,
    chapter: { id: 'Babak IV · Jumat Tenang', en: 'Chapter IV · Quiet Fridays' },
    age: 32,
    year: 2027,
    location: { id: 'Taman Kota · Pukul 07.00', en: 'City Park · 07:00' },
    title: { id: 'Irama Sepeda dan Pohon Trembesi', en: 'Bicycle Tempo Under Rain Trees' },
    atmosphere: 'sage',
    speaker: { npcId: 'harun', expression: 'happy' },
    paragraphs: [
      {
        id: 'Kamu berpapasan dengan Pak Harun yang sedang berjalan pagi pelan. "Wajahmu jauh lebih cerah dari lima tahun lalu," katanya sambil tertawa.',
        en: 'You cross paths with Pak Harun on his slow morning walk. "Your face looks five years lighter than last time."',
      },
    ],
    choices: [
      {
        id: 'breakfast_soto_harun',
        label: { id: 'Ajak beliau sarapan soto hangat di pinggir taman', en: 'Join him for warm morning soto at the park stall' },
        impactHints: ['bond', 'vitality'],
        baseCommunityShare: 0.76,
        outcome: {
          narrative: {
            id: 'Pagi yang tidak terburu-buru terasa seperti kemewahan paling mahal di kota ini.',
            en: 'An unhurried morning feels like the rarest luxury in town.',
          },
          statDeltas: { bond: 7, vitality: 7 },
          npcAffinityDeltas: { harun: 8 },
          nextNodeId: 'c4_09_blackout_night',
        },
      },
      {
        id: 'sketch_new_project',
        label: { id: 'Buka buku catatan di bangku taman — ide baru sedang jernih sekali', en: 'Open your notebook on the park bench while ideas feel crisp' },
        impactHints: ['clarity', 'fortune'],
        baseCommunityShare: 0.24,
        outcome: {
          narrative: {
            id: 'Dua jam sunyi melahirkan rancangan proyek terbaikmu tahun ini.',
            en: 'Two quiet hours sketch your sharpest project of the year.',
          },
          statDeltas: { clarity: 7, fortune: 5 },
          nextNodeId: 'c4_09_blackout_night',
        },
      },
    ],
  },

  c4_08_modest_hearth: {
    id: 'c4_08_modest_hearth',
    act: 4,
    chapter: { id: 'Babak IV · Pameran Kecil', en: 'Chapter IV · Small Exhibit' },
    age: 32,
    year: 2027,
    location: { id: 'Ruang Tamu · Minggu Sore', en: 'Living Room · Sunday' },
    title: { id: 'Menata Dinding Bersama', en: 'Hanging Frames Together' },
    atmosphere: 'amber',
    speaker: { npcId: 'nadia', expression: 'happy' },
    paragraphs: [
      {
        id: 'Nadia memegang waterpass kecil sementara kamu memaku bingkai pameran foto pertama kalian di ruang depan. Tidak megah, tapi penuh cerita.',
        en: 'Nadia holds a tiny spirit level while you hang your first joint photo frames. Modest walls packed with lived years.',
      },
    ],
    choices: [
      {
        id: 'invite_both_families',
        label: { id: 'Undang kedua keluarga makan siang bersama bulan depan', en: 'Invite both families over for Sunday lunch next month' },
        impactHints: ['bond', 'vitality'],
        baseCommunityShare: 0.75,
        outcome: {
          narrative: {
            id: 'Meja makan kecil kalian sesak oleh tawa dan piring sambal yang berputar tanpa henti.',
            en: 'Your small table overflows with laughter and passing bowls.',
          },
          statDeltas: { bond: 9, vitality: 5 },
          npcAffinityDeltas: { nadia: 8, ibu: 8, ayah: 8 },
          nextNodeId: 'c4_09_blackout_night',
        },
      },
      {
        id: 'plan_joint_studio_book',
        label: { id: 'Mulai susun buku foto & esai kolaborasi pertama kalian', en: 'Start compiling your first joint photo-and-essay book' },
        impactHints: ['clarity', 'bond'],
        baseCommunityShare: 0.25,
        outcome: {
          narrative: {
            id: 'Dua dunia yang dulu terpisah kereta malam kini duduk di halaman yang sama.',
            en: 'Two worlds once parted by night trains share the same page.',
          },
          statDeltas: { clarity: 7, bond: 6 },
          nextNodeId: 'c4_09_blackout_night',
        },
      },
    ],
  },

  c4_08_twin_calendars: {
    id: 'c4_08_twin_calendars',
    act: 4,
    chapter: { id: 'Babak IV · Dua Zona Waktu', en: 'Chapter IV · Two Time Zones' },
    age: 32,
    year: 2027,
    location: { id: 'Ruang Tunggu Bandara · Malam', en: 'Airport Lounge · Night' },
    title: { id: 'Bertemu di Gerbang Kedatangan', en: 'Meeting at Arrivals' },
    atmosphere: 'indigo',
    speaker: { npcId: 'nadia', expression: 'happy' },
    paragraphs: [
      {
        id: 'Jadwal pameran Nadia dan proyekmu membuat kalian hidup di antara Jakarta dan Melbourne—lelah di pesawat, namun tiap pertemuan terasa segar dan tidak pernah dianggap remeh.',
        en: 'Exhibitions and contracts keep you bridging Jakarta and Melbourne—long flights, yet every reunion stays luminous and unhurried.',
      },
    ],
    choices: [
      {
        id: 'anchor_quarterly_ritual',
        label: { id: 'Kunci satu minggu penuh tanpa laptop setiap tiga bulan di kota mana pun', en: 'Lock one laptop-free week every quarter no matter the city' },
        impactHints: ['bond', 'vitality'],
        baseCommunityShare: 0.7,
        outcome: {
          narrative: {
            id: 'Ritual kecil itu menjaga jarak tetap terasa dekat.',
            en: 'That simple anchor keeps distance light.',
          },
          statDeltas: { bond: 8, vitality: 6 },
          flagMutations: [{ key: 'two_timezones_pact', value: true }],
          nextNodeId: 'c4_09_blackout_night',
        },
      },
      {
        id: 'grow_international_studio',
        label: { id: 'Bangun kemitraan proyek lintas dua negara bersama', en: 'Co-build a cross-border studio bridging both cities' },
        impactHints: ['fortune', 'clarity'],
        baseCommunityShare: 0.3,
        outcome: {
          narrative: {
            id: 'Karya kalian mulai melintasi dua benua dengan ritme milik sendiri.',
            en: 'Your shared work crosses borders on your own terms.',
          },
          statDeltas: { fortune: 9, clarity: 6 },
          flagMutations: [{ key: 'two_timezones_pact', value: true }],
          nextNodeId: 'c4_09_blackout_night',
        },
      },
    ],
  },

  c4_09_blackout_night: {
    id: 'c4_09_blackout_night',
    act: 4,
    chapter: { id: 'Babak IV · Padam Total', en: 'Chapter IV · Citywide Blackout' },
    age: 33,
    year: 2028,
    location: { id: 'Teras · Pukul 20.10', en: 'Porch · 20:10' },
    title: { id: 'Malam Tanpa Sinyal', en: 'An Evening Without Signal' },
    atmosphere: 'obsidian',
    speaker: { npcId: 'ayah', expression: 'neutral' },
    paragraphs: [
      {
        id: 'Gardu induk terganggu badai; seluruh blok gelap total dan jaringan lenyap dua jam. Kamu menyalakan satu lilin di atas piring keramik, dan suara jangkrik terdengar mengejutkan jelasnya.',
        en: 'Storm surges trip the substation; the whole block drops dark and signal bars vanish for two hours. By a single candle on a ceramic saucer, crickets sound startlingly crisp.',
      },
    ],
    choices: [
      {
        id: 'secret_deed_beacon',
        label: { id: '[Cetak Biru Renovasi] Nyalakan lampu tenaga surya bekas bengkel — jadikan ruang itu pos hangat warga malam ini', en: '[Workshop Blueprint] Switch on the backup solar lanterns — open the renovated shop to neighbors tonight' },
        subtext: { id: 'Terbuka dari penyelesaian Misi Keluarga.', en: 'Unlocked via Family Side Mission!' },
        condition: { requiredKeepsakes: ['quest_shop_deed_copy'] },
        unlockBadge: { id: 'Payoff Misi Keluarga', en: 'Family Quest Payoff' },
        badgeTone: 'marigold',
        impactHints: ['bond', 'vitality'],
        baseCommunityShare: 0.25,
        outcome: {
          narrative: {
            id: 'Tetangga tua dan anak-anak gang berkumpul minum teh jahe di bawah lampu kuning surya. Jalan itu bersinar dari sudut kecil yang dulu hampir dijual.',
            en: 'Elderly neighbors and kids gather for ginger tea beneath solar lanterns. The whole alley glows from the corner you saved.',
          },
          statDeltas: { bond: 14, vitality: 8, clarity: 6 },
          npcAffinityDeltas: { ayah: 12, ibu: 10, harun: 10 },
          flagMutations: [{ key: 'braga_beacon_lit', value: true }],
          nextNodeId: 'c4_10_alley_lantern',
        },
      },
      {
        id: 'sit_candle_reflect',
        label: { id: 'Duduk di teras ditemani cahaya lilin — biarkan semua pikiran mengendap bersih', en: 'Sit by the candle until power returns — let stray noise settle' },
        impactHints: ['clarity', 'vitality'],
        baseCommunityShare: 0.45,
        outcome: {
          narrative: {
            id: 'Saat lampu jalan berkedip menyala lagi, kamu sudah tahu arah babak terakhirmu.',
            en: 'When streetlamps blink back, you know where your final chapter points.',
          },
          statDeltas: { clarity: 7, vitality: 5 },
          nextNodeId: 'c4_10_candle_ledger',
        },
      },
      {
        id: 'walk_alley_flashlight',
        label: { id: 'Bawa senter keluar memeriksa tetangga dan warung sebelah', en: 'Step outside with a flashlight to check on neighbors down the lane' },
        impactHints: ['bond', 'vitality'],
        baseCommunityShare: 0.3,
        outcome: {
          narrative: {
            id: 'Berbagi baterai cadangan dan duduk di bangku kayu bersama warga membuat malam gelap terasa ramah.',
            en: 'Sharing spare batteries on the wooden bench makes the blackout feel neighborly.',
          },
          statDeltas: { bond: 8, vitality: 4 },
          nextNodeId: 'c4_10_alley_lantern',
        },
      },
    ],
  },

  c4_10_candle_ledger: {
    id: 'c4_10_candle_ledger',
    act: 4,
    chapter: { id: 'Babak IV · Halaman Bersih', en: 'Chapter IV · Clear Ledger' },
    age: 33,
    year: 2028,
    location: { id: 'Meja Makan · Pagi', en: 'Dining Table · Morning' },
    title: { id: 'Sarapan Setelah Badai', en: 'Breakfast After the Storm' },
    atmosphere: 'sage',
    speaker: { npcId: 'ibu', expression: 'happy' },
    paragraphs: [
      {
        id: 'Listrik sudah menyala normal. Ibu menelepon menanyakan apakah kamarmu aman dari hujan semalam—suaranya ceria seperti biasa.',
        en: 'Power hums normally again. Your mother calls to check if your roof stayed dry—warm and unhurried as always.',
      },
    ],
    choices: [
      {
        id: 'enter_ch5_steady',
        label: { id: 'Tutup dekade awal tiga puluhanmu dengan tenang', en: 'Step steadily into your final chapter' },
        baseCommunityShare: 1.0,
        outcome: {
          narrative: {
            id: 'Musim hujan berikutnya datang membawa surat terakhir dari ruang musik Pak Harun.',
            en: 'The next monsoon brings one last note from Pak Harun’s music room.',
          },
          statDeltas: { vitality: 4, clarity: 4 },
          nextNodeId: 'c5_01_thirtythree_rain',
        },
      },
    ],
  },

  c4_10_alley_lantern: {
    id: 'c4_10_alley_lantern',
    act: 4,
    chapter: { id: 'Babak IV · Lentera Gang', en: 'Chapter IV · Alley Lantern' },
    age: 33,
    year: 2028,
    location: { id: 'Ujung Gang · Pagi Cerah', en: 'Alley Corner · Clear Morning' },
    title: { id: 'Sapaan di Pagi Usai Hujan', en: 'Greetings After Rain' },
    atmosphere: 'amber',
    speaker: { npcId: 'harun', expression: 'happy' },
    paragraphs: [
      {
        id: 'Pagi sesudah listrik padam, tiga tetangga menyapamu dengan senyum hangat dan sekantong jambu air. Pak Harun mengisyaratkan ada satu benda lama yang ingin ia tunjukkan sebelum tahun berganti.',
        en: 'The morning after the blackout, three neighbors greet you with warm smiles and fresh fruit. Pak Harun hints there is one last relic he wants to show you before the year turns.',
      },
    ],
    choices: [
      {
        id: 'visit_harun_ch5',
        label: { id: 'Singgah ke rumah Pak Harun sore ini', en: 'Stop by Pak Harun’s porch this afternoon' },
        baseCommunityShare: 1.0,
        outcome: {
          narrative: {
            id: 'Langkahmu terasa ringan menyusuri gang yang kini sudah sangat kamu kenal.',
            en: 'Your stride feels light walking down the lane you know by heart.',
          },
          statDeltas: { bond: 5, vitality: 4 },
          nextNodeId: 'c5_01_thirtythree_rain',
        },
      },
    ],
  },
};
