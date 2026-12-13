import { LifeEventModalData, LifeState } from '../types';

export interface ButterflyEventDef {
  id: string;
  minAge: number;
  maxAge: number;
  predicate: (state: LifeState) => boolean;
  build: (state: LifeState) => LifeEventModalData;
}

/**
 * Multi-Year Butterfly-Effect Arcs + Exclusive Origin & Personality Trait Golden Choices.
 * Actions taken at Age 16, 20, or 24 echo 10-20 years later with real material & emotional payoffs.
 */
export const BUTTERFLY_AND_TRAIT_EVENTS: ButterflyEventDef[] = [
  // =========================================================================
  // ARC 1: THE HIGH SCHOOL RIVAL (Age 16 -> Age 26 -> Age 35)
  // =========================================================================
  {
    id: 'arc_rival_16',
    minAge: 16,
    maxAge: 17,
    predicate: (s) => !s.flags.arc_rival_met,
    build: () => ({
      id: 'arc_rival_16',
      cardKind: 'PERSIMPANGAN',
      tagLabel: { id: 'BENANG TAKDIR · RIVAL SMA', en: 'BUTTERFLY ARC · SCHOOL RIVAL' },
      title: { id: 'Catatan Raka Tertinggal Sebelum Ujian Akhir', en: 'Raka’s Study Notebook Left Behind Before Finals' },
      body: {
        id: 'Raka—saingan peringkat satu di angkatanmu—terburu-buru pulang dan menjatuhkan buku rangkuman tangan lengkapnya di bangku perpustakaan. Besok pagi ujian penentuan beasiswa.',
        en: 'Raka—your fiercest rival for #1 rank—rushes out and drops his handwritten summary notebook on the library bench. Tomorrow morning decides scholarship nominations.',
      },
      isTurningPoint: true,
      allowGhostEcho: true,
      choices: [
        {
          id: 'rival_return',
          label: { id: 'Kejar ke parkiran & kembalikan bukunya malam ini juga', en: 'Chase him to the gate and return the notebook tonight' },
          effects: {
            primary: { happiness: 7 },
            secondary: { leadership: 5, network: 6 },
            setFlag: { arc_rival_met: true, rival_helped: true },
            outcomeText: { id: 'Raka terdiam dua detik lalu tersenyum tulus: "Gue nggak bakal lupa ini."', en: 'Raka freezes for two seconds, then smiles honestly: "I won’t forget this."' },
            memoryNote: { id: 'Mengembalikan catatan ujian milik Raka di SMA.', en: 'Returned Raka’s lost finals notebook in high school.' },
          },
        },
        {
          id: 'rival_observant',
          label: { id: '[Pengamat Tajam] Kembalikan & ajak belajar bareng bahas soal tersulit', en: '[Observant] Return it and propose solving the hardest problems together' },
          requiredTrait: 'observant',
          effects: {
            primary: { smarts: 9, happiness: 8 },
            secondary: { intellect: 8, network: 10 },
            setFlag: { arc_rival_met: true, rival_helped: true, rival_ally: true },
            outcomeText: { id: 'Kalian berdua menembus nilai tertinggi sekolah dan membangun persahabatan jangka panjang.', en: 'You both top the school rankings and forge a decade-long alliance.' },
          },
        },
        {
          id: 'rival_ignore',
          label: { id: 'Titip saja di meja pustakawan tanpa mengabarinya', en: 'Leave it at the librarian’s desk without texting him' },
          effects: {
            primary: { smarts: 4 },
            setFlag: { arc_rival_met: true, rival_cold: true },
            outcomeText: { id: 'Besoknya Raka tampak lelah dan kamu naik ke peringkat pertama—dengan sedikit ganjalan di dada.', en: 'Next day Raka looks exhausted and you take #1—with a faint knot in your chest.' },
          },
        },
      ],
    }),
  },
  {
    id: 'arc_rival_26',
    minAge: 25,
    maxAge: 28,
    predicate: (s) => Boolean(s.flags.arc_rival_met) && !s.flags.arc_rival_26_done,
    build: (s) => {
      const helped = Boolean(s.flags.rival_helped);
      return {
        id: 'arc_rival_26',
        cardKind: 'PESAN MASUK',
        tagLabel: { id: '! INGAT · RAKA DARI SMA', en: '! REMEMBER · RAKA FROM HIGH SCHOOL' },
        title: helped
          ? { id: 'Pesan Tak Terduga dari Raka (Kini Kepala Produk)', en: 'Unexpected Message from Raka (Now Head of Product)' }
          : { id: 'Bertemu Raka Lagi di Ruang Rapat Klien', en: 'Running Into Raka Across the Client Table' },
        body: helped
          ? {
              id: 'Sepuluh tahun setelah malam di perpustakaan SMA, Raka mengirim pesan: perusahaannya sedang mencari konsultan proyek strategis dengan honor Rp 18 juta—dan nama pertama yang ia rekomendasikan adalah namamu.',
              en: 'Ten years after that high-school library evening, Raka texts: his firm needs a strategic project advisor paying Rp 18M—and you were the first name he vouched for.',
            }
          : {
              id: 'Di ruang rapat mitra bisnis, orang yang duduk di kursi pengambil keputusan ternyata Raka dari SMA. Ia menyapamu sopan, namun tatapannya masih menyimpan jarak lama.',
              en: 'Across the conference table sits Raka from high school—now the decision-maker. His greeting is polite, yet an old frost lingers.',
            },
        allowGhostEcho: true,
        choices: helped
          ? [
              {
                id: 'rival26_accept',
                label: { id: 'Ambil proyek strategis (+Rp 18 jt) & makan malam nostalgia', en: 'Take the strategic gig (+Rp 18M) & catch up over dinner' },
                effects: {
                  cashDelta: 18_000_000,
                  primary: { happiness: 10 },
                  secondary: { network: 10, leadership: 6 },
                  setFlag: { arc_rival_26_done: true, rival_partnered: true },
                  outcomeText: { id: 'Kebaikan kecil di usia 16 akhirnya berbuah kepercayaan besar sepuluh tahun kemudian.', en: 'A quiet kindness at age 16 pays back tenfold a decade later.' },
                },
              },
              {
                id: 'rival26_refer',
                label: { id: 'Bantu pro-bono sebagai penasihat sambil tukar wawasan', en: 'Advise pro-bono and cement a peer relationship' },
                effects: {
                  primary: { happiness: 8 },
                  secondary: { network: 12, charm: 6 },
                  setFlag: { arc_rival_26_done: true, rival_partnered: true },
                  outcomeText: { id: 'Raka berjanji akan mengajakmu masuk ke putaran investasi berikutnya.', en: 'Raka promises to bring you into his next venture round.' },
                },
              },
            ]
          : [
              {
                id: 'rival26_apologize',
                label: { id: 'Ajak ngopi usai rapat & buka percakapan jujur soal masa SMA', en: 'Invite him for coffee after and clear the air honestly' },
                effects: {
                  primary: { happiness: 7, stress: -4 },
                  secondary: { charm: 7, network: 8 },
                  setFlag: { arc_rival_26_done: true, rival_reconciled: true },
                  outcomeText: { id: 'Raka tertawa pelan: "Kita waktu itu sama-sama masih bocah." Tembok sepuluh tahun pun runtuh.', en: 'Raka laughs softly: "We were just kids." A ten-year wall comes down.' },
                },
              },
              {
                id: 'rival26_pro',
                label: { id: 'Jaga hubungan serba profesional lewat hasil kerja paling tajam', en: 'Keep it strictly professional and let your work speak' },
                effects: {
                  primary: { smarts: 4 },
                  secondary: { discipline: 6 },
                  setFlag: { arc_rival_26_done: true },
                  outcomeText: { id: 'Presentasimu mematahkan semua keraguan, meski kalian tetap sekadar rekan bisnis.', en: 'Your execution silences every doubt, even if warmth stays distant.' },
                },
              },
            ],
      };
    },
  },
  {
    id: 'arc_rival_35',
    minAge: 34,
    maxAge: 38,
    predicate: (s) => Boolean(s.flags.rival_partnered || s.flags.rival_reconciled) && !s.flags.arc_rival_35_done,
    build: () => ({
      id: 'arc_rival_35',
      cardKind: 'NOTA DANA',
      tagLabel: { id: '! INGAT · LINGKARAN RAKA', en: '! REMEMBER · RAKA’S VENTURE' },
      title: { id: 'Raka Membuka Slot Angel Investor Tahap Awal', en: 'Raka Opens an Early Angel Investor Slot' },
      body: {
        id: 'Dua puluh tahun sejak bangku SMA, Raka meluncurkan perusahaan teknologi energi bersih dan menyisakan satu slot investor awal Rp 35 juta khusus untuk orang-orang yang ia percaya.',
        en: 'Twenty years since high school, Raka launches a clean-energy venture and reserves one Rp 35M angel slot exclusively for people he trusts.',
      },
      isTurningPoint: true,
      choices: [
        {
          id: 'rival35_invest',
          label: { id: 'Masuk investasi awal Rp 35 jt (potensi dividen & exit besar)', en: 'Invest Rp 35M early (high exit upside)' },
          costCash: 35_000_000,
          effects: {
            cashDelta: 115_000_000,
            primary: { happiness: 12 },
            secondary: { network: 10 },
            setFlag: { arc_rival_35_done: true, angel_exit_winner: true },
            outcomeText: { id: 'Tiga kuartal kemudian putaran Seri B menutup valuasi 3× lipat—porsi sahammu cair Rp 115 juta!', en: 'Series B closes at 3× valuation—your secondary payout lands Rp 115M!' },
          },
        },
        {
          id: 'rival35_advisor',
          label: { id: 'Masuk sebagai Dewan Penasihat tanpa setor modal', en: 'Join as Advisory Board member with zero capital risk' },
          effects: {
            cashDelta: 22_000_000,
            primary: { happiness: 8 },
            secondary: { leadership: 8, network: 8 },
            setFlag: { arc_rival_35_done: true },
            outcomeText: { id: 'Kamu menerima honor penasihat Rp 22 juta dan reputasi eksekutifmu melambung.', en: 'You earn a Rp 22M advisory retainer and executive credibility.' },
          },
        },
      ],
    }),
  },

  // =========================================================================
  // ARC 2: THE YOUNG SHORTCUT & FORENSIC AUDIT (Age 24 -> Age 35)
  // =========================================================================
  {
    id: 'arc_shortcut_24',
    minAge: 23,
    maxAge: 27,
    predicate: (s) => Boolean(s.job) && !s.flags.arc_shortcut_24_done,
    build: () => ({
      id: 'arc_shortcut_24',
      cardKind: 'MEMO KANTOR',
      tagLabel: { id: 'BENANG TAKDIR · AMPLOP VENDOR', en: 'BUTTERFLY ARC · VENDOR ENVELOPE' },
      title: { id: 'Tawaran "Uang Terima Kasih" Rp 15 Juta dari Vendor', en: 'A Vendor’s Rp 15M "Thank-You" Envelope' },
      body: {
        id: 'Seorang pemasok yang berkasnya kurang satu syarat menyelipkan amplop tebal di bawah berkas tender. "Cuma uang lelah, Mas/Mbak. Semua orang di sini juga begitu."',
        en: 'A supplier missing one compliance doc slides a thick envelope under the tender folder. "Just coffee money. Everybody here does it."',
      },
      isTurningPoint: true,
      allowGhostEcho: true,
      choices: [
        {
          id: 'kickback_refuse',
          label: { id: 'Tolak tegas di tempat & kembalikan berkas hingga syarat lengkap', en: 'Refuse flatly on the spot and enforce full compliance' },
          effects: {
            primary: { happiness: 6, stress: 2 },
            secondary: { discipline: 8, leadership: 6 },
            setFlag: { arc_shortcut_24_done: true, refused_kickback: true },
            outcomeText: { id: 'Vendor itu pergi dengan wajah masam, tapi malam itu kamu bisa menatap cermin tanpa ragu.', en: 'The vendor leaves sour, and you meet your own eyes in the mirror cleanly.' },
          },
        },
        {
          id: 'kickback_take',
          label: { id: 'Ambil Rp 15 jt & loloskan berkas secara diam-diam', en: 'Pocket Rp 15M and quietly wave the paperwork through' },
          isReflectiveTrigger: true,
          effects: {
            cashDelta: 15_000_000,
            primary: { stress: 9, happiness: -3 },
            setFlag: { arc_shortcut_24_done: true, took_kickback: true },
            outcomeText: { id: 'Saldo langsung bertambah Rp 15 juta—beserta satu rahasia kecil yang harus kamu simpan bertahun-tahun.', en: 'Your balance jumps Rp 15M—alongside a quiet secret you must guard for years.' },
          },
        },
        {
          id: 'kickback_eldest',
          label: { id: '[Anak Sulung] Laporkan rapi ke komite etik & usulkan lelang digital transparan', en: '[Eldest Child] File an ethics memo and propose open e-procurement' },
          requiredOrigin: 'eldest',
          effects: {
            cashDelta: 6_000_000,
            primary: { happiness: 8 },
            secondary: { leadership: 10, discipline: 8 },
            setFlag: { arc_shortcut_24_done: true, refused_kickback: true, ethics_champion: true },
            outcomeText: { id: 'Direksi terkesan dan mengganjar inisiatifmu dengan bonus integritas Rp 6 juta.', en: 'Leadership applauds your system fix with a Rp 6M integrity bonus.' },
          },
        },
      ],
    }),
  },
  {
    id: 'arc_shortcut_35',
    minAge: 34,
    maxAge: 38,
    predicate: (s) => Boolean(s.flags.arc_shortcut_24_done) && !s.flags.arc_shortcut_35_done && Boolean(s.job),
    build: (s) => {
      const guilty = Boolean(s.flags.took_kickback);
      return {
        id: 'arc_shortcut_35',
        cardKind: 'MEMO KANTOR',
        tagLabel: { id: '! INGAT · AUDIT FORENSIK 10 TAHUN', en: '! REMEMBER · 10-YEAR FORENSIC AUDIT' },
        title: guilty
          ? { id: 'Nama Vendor 10 Tahun Lalu Muncul di Audit Forensik!', en: 'That Vendor From 10 Years Ago Surfaces in a Forensic Audit!' }
          : { id: 'Audit Forensik Memuji Catatan Bersihmu 10 Tahun Terakhir', en: 'Forensic Audit Commends Your Spotless 10-Year Record' },
        body: guilty
          ? {
              id: 'Audit kepatuhan lintas dekade menemukan selisih dokumen tender yang pernah kamu tandatangani di usia 20-an. Tim hukum mengetuk pintu ruanganmu.',
              en: 'A decade-spanning compliance audit flags the exact tender you waved through in your twenties. Legal knocks on your office door.',
            }
          : {
              id: 'Saat tiga manajer lain tersandung audit vendor lama, berkas penolakan tegasmu dari sepuluh tahun lalu justru jadi bukti utama bahwa kamu layak memimpin divisi kepatuhan.',
              en: 'While three peers stumble in an old vendor audit, your documented refusal from ten years ago singles you out for executive trust.',
            },
        choices: guilty
          ? [
              {
                id: 'audit_confess',
                label: { id: 'Akui jujur, bayar ganti rugi administratif Rp 28 jt & jaga karier', en: 'Come clean, pay Rp 28M restitution, and salvage your career' },
                effects: {
                  cashDelta: -28_000_000,
                  primary: { stress: 14, happiness: -6 },
                  secondary: { discipline: 6 },
                  setFlag: { arc_shortcut_35_done: true },
                  outcomeText: { id: 'Utang masa muda akhirnya lunas dengan harga mahal—tapi hatimu kini benar-benar lega.', en: 'A decade-old shortcut finally comes due—costly, yet freeing.' },
                },
              },
              {
                id: 'audit_lawyer',
                label: { id: 'Sewa penasihat hukum Rp 15 jt untuk penyelesaian tertutup', en: 'Retain counsel (Rp 15M) for a quiet settlement' },
                costCash: 15_000_000,
                effects: {
                  primary: { stress: 10 },
                  secondary: { network: -6 },
                  setFlag: { arc_shortcut_35_done: true },
                  outcomeText: { id: 'Kasus ditutup tanpa skandal publik, walau reputasimu di internal sempat retak.', en: 'Settled quietly out of public view, though internal trust takes a bruise.' },
                },
              },
            ]
          : [
              {
                id: 'audit_reward',
                label: { id: 'Terima bonus kepercayaan Rp 30 jt & mandat kepemimpinan baru', en: 'Accept Rp 30M trust bonus and expanded mandate' },
                effects: {
                  cashDelta: 30_000_000,
                  primary: { happiness: 12, stress: -6 },
                  secondary: { leadership: 10, network: 8 },
                  setFlag: { arc_shortcut_35_done: true },
                  outcomeText: { id: 'Integritas yang dulu terasa sepi ternyata menjadi investasi dengan imbal hasil tertinggi.', en: 'An unglamorous stance from ten years ago yields the highest dividend of your career.' },
                },
              },
            ],
      };
    },
  },

  // =========================================================================
  // ARC 3: SMALL-TOWN KINDNESS (Age 14-20 -> Age 38-45)
  // =========================================================================
  {
    id: 'arc_butini_early',
    minAge: 14,
    maxAge: 21,
    predicate: (s) => !s.flags.arc_butini_met,
    build: () => ({
      id: 'arc_butini_early',
      cardKind: 'CATATAN RUMAH',
      tagLabel: { id: 'BENANG TAKDIR · WARUNG SUDUT', en: 'BUTTERFLY ARC · CORNER SHOP' },
      title: { id: 'Warung Bu Tini Sepi & Butuh Bantuan Catatan', en: 'Bu Tini’s Corner Eatery Struggles With Bookkeeping' },
      body: {
        id: 'Bu Tini yang sejak dulu sering memberimu bonus tempe goreng mengeluh warungnya sering tekor karena tidak pernah mencatat belanja harian.',
        en: 'Bu Tini—who always slipped extra fritters onto your plate—worries her tiny eatery keeps losing money without daily books.',
      },
      choices: [
        {
          id: 'butini_help',
          label: { id: 'Luangkan dua akhir pekan bantu rapikan buku kas & papan menu', en: 'Spend two weekends setting up her ledger and menu board' },
          effects: {
            primary: { happiness: 9, smarts: 4 },
            secondary: { network: 6, charm: 6 },
            skillXp: { business: 40 },
            setFlag: { arc_butini_met: true, helped_butini: true },
            outcomeText: { id: 'Bu Tini mendoakanmu tulus sambil membungkuskan rendang hangat.', en: 'Bu Tini blesses you warmly and packs home-cooked rendang.' },
          },
        },
        {
          id: 'butini_smalltown',
          label: { id: '[Pemimpi Kota Kecil] Sekalian fotokan menunya & promosikan ke grup warga', en: '[Small-Town Dreamer] Photograph her dishes and promote them locally' },
          requiredOrigin: 'smalltown',
          effects: {
            primary: { happiness: 11 },
            secondary: { charm: 8, network: 9 },
            skillXp: { business: 55 },
            setFlag: { arc_butini_met: true, helped_butini: true, butini_viral: true },
            outcomeText: { id: 'Minggu berikutnya warung Bu Tini penuh antrean ojol dan pelanggan baru!', en: 'By next week Bu Tini’s shop is packed with neighborhood regulars!' },
          },
        },
        {
          id: 'butini_skip',
          label: { id: 'Beli makan saja & doakan semoga cepat ramai lagi', en: 'Buy lunch to support her and wish her luck' },
          costCash: 35_000,
          effects: {
            primary: { happiness: 3 },
            setFlag: { arc_butini_met: true },
            outcomeText: { id: 'Kamu tetap jadi pelanggan setia walau sibuk dengan urusan sendiri.', en: 'You remain a friendly regular while staying busy.' },
          },
        },
      ],
    }),
  },
  {
    id: 'arc_butini_payoff',
    minAge: 36,
    maxAge: 46,
    predicate: (s) => Boolean(s.flags.helped_butini) && !s.flags.arc_butini_payoff_done,
    build: () => ({
      id: 'arc_butini_payoff',
      cardKind: 'PESAN MASUK',
      tagLabel: { id: '! INGAT · KELUARGA BU TINI', en: '! REMEMBER · BU TINI’S FAMILY' },
      title: { id: 'Anak Bu Tini Membuka Cabang Restoran ke-6', en: 'Bu Tini’s Daughter Opens Her 6th Restaurant Branch' },
      body: {
        id: 'Buku kas sederhana yang dulu kamu buatkan ternyata menjadi pondasi jaringan rumah makan keluarga Bu Tini! Putrinya mengundangmu meresmikan cabang ke-6 dan menawarkan bagi hasil kehormatan.',
        en: 'The simple notebook ledger you built decades ago grew into a 6-branch family restaurant chain! Her daughter invites you to cut the ribbon with an honorary profit share.',
      },
      choices: [
        {
          id: 'butini_accept_gift',
          label: { id: 'Terima bagi hasil kehormatan Rp 32 jt & foto bersama keluarga Bu Tini', en: 'Accept Rp 32M gratitude share & celebrate together' },
          effects: {
            cashDelta: 32_000_000,
            primary: { happiness: 14, stress: -6 },
            secondary: { network: 8 },
            setFlag: { arc_butini_payoff_done: true },
            outcomeText: { id: 'Di dinding kasir cabang utama masih terpajang foto buku kas pertamamu.', en: 'Framed behind the main register sits a photo of your original ledger.' },
          },
        },
        {
          id: 'butini_scholarship',
          label: { id: 'Ubah hadiah itu jadi dana makan gratis pelajar di sekitar cabang', en: 'Turn the gift into a free student-meal fund at the restaurant' },
          effects: {
            primary: { happiness: 16, stress: -8 },
            secondary: { charm: 10, leadership: 8 },
            setFlag: { arc_butini_payoff_done: true, community_patron: true },
            outcomeText: { id: 'Kebaikan itu terus berputar melampaui satu generasi.', en: 'One afternoon of kindness keeps multiplying across generations.' },
          },
        },
      ],
    }),
  },

  // =========================================================================
  // ORIGIN & TRAIT GOLDEN-CHOICE SHOWCASE EVENTS
  // =========================================================================
  {
    id: 'trait_pitch_forum',
    minAge: 21,
    maxAge: 44,
    predicate: (s) => !s.flags.trait_forum_done,
    build: () => ({
      id: 'trait_pitch_forum',
      cardKind: 'PESAN MASUK',
      tagLabel: { id: 'FORUM INDUSTRI', en: 'INDUSTRY FORUM' },
      title: { id: 'Pembicara Utama Batal Hadir 20 Menit Sebelum Acara', en: 'Keynote Speaker Cancels 20 Minutes Before Stage Time' },
      body: {
        id: 'Tiga ratus peserta sudah duduk di aula. Panitia melihatmu di baris kedua dan bertanya panik: apakah kamu sanggup mengisi sesi panel dadakan?',
        en: 'Three hundred attendees fill the hall. Organizers spot you in row two and ask breathlessly if you can fill the keynote panel.',
      },
      choices: [
        {
          id: 'forum_scholarship',
          label: { id: '[Mahasiswa Beasiswa] Sampaikan kerangka riset terstruktur tanpa slide', en: '[Scholarship Student] Deliver a crisp structured framework without slides' },
          requiredOrigin: 'scholarship',
          effects: {
            cashDelta: 12_000_000,
            primary: { happiness: 10 },
            secondary: { intellect: 9, network: 10, leadership: 7 },
            setFlag: { trait_forum_done: true },
            outcomeText: { id: 'Tepuk tangan berdiri menggema—undangan konsultasi langsung membanjiri kotak masukmu.', en: 'Standing ovation—advisory invites flood your inbox before lunch.' },
          },
        },
        {
          id: 'forum_hustler',
          label: { id: '[Pejuang Jalanan] Buka sesi tanya-jawab interaktif & bagi cerita lapangan nyata', en: '[Street-Smart Hustler] Turn it into a lively real-world Q&A' },
          requiredOrigin: 'hustler',
          effects: {
            cashDelta: 10_000_000,
            primary: { happiness: 10 },
            secondary: { charm: 10, network: 10 },
            setFlag: { trait_forum_done: true },
            outcomeText: { id: 'Penonton terpaku—kejujuran ceritamu mengalahkan seratus slide teori.', en: 'The crowd is riveted—gritty truth beats a hundred corporate slides.' },
          },
        },
        {
          id: 'forum_step_up',
          label: { id: 'Naik panggung & bagikan tiga pelajaran paling jujur dari perjalananmu', en: 'Step onstage and share three honest lessons from your path' },
          effects: {
            cashDelta: 5_000_000,
            primary: { happiness: 7, stress: 4 },
            secondary: { leadership: 7, network: 7 },
            setFlag: { trait_forum_done: true },
            outcomeText: { id: 'Jantung berdebar lima menit pertama, lalu mengalir deras penuh percaya diri.', en: 'Heart races for five minutes, then flows with genuine poise.' },
          },
        },
        {
          id: 'forum_pass',
          label: { id: 'Bantu hubungkan panitia ke kenalan ahli di daftar kontakmu', en: 'Connect organizers to a specialist from your network' },
          effects: {
            secondary: { network: 6 },
            primary: { stress: -2 },
            setFlag: { trait_forum_done: true },
            outcomeText: { id: 'Panitia dan kenalanmu sama-sama berterima kasih atas jembatan cepatmu.', en: 'Both organizers and your contact thank you for saving the day.' },
          },
        },
      ],
    }),
  },
  {
    id: 'trait_minimalist_auction',
    minAge: 24,
    maxAge: 55,
    predicate: (s) => !s.flags.trait_minimalist_done,
    build: () => ({
      id: 'trait_minimalist_auction',
      cardKind: 'NOTA DANA',
      tagLabel: { id: 'LIFESTYLE INFLATION', en: 'LIFESTYLE CREEP' },
      title: { id: 'Ajakan Kredit Jam Tangan & Tas Bermerek', en: 'Peer Pressure for Luxury Watches & Designer Bags' },
      body: {
        id: 'Lingkaran pergaulan barumu mulai mengukur keberhasilan dari merek jam tangan dan mobil. Sebuah butik menawarkan cicilan 0% senilai Rp 24 juta.',
        en: 'Your new social circle measures success by watches and labels. A boutique pitches 0% installments totaling Rp 24M.',
      },
      choices: [
        {
          id: 'lux_minimalist',
          label: { id: '[Minimalis] Beli jam klasik tahan lama Rp 1,5 jt & alihkan sisanya ke aset produktif', en: '[Minimalist] Buy a timeless Rp 1.5M watch and invest the rest' },
          requiredTrait: 'minimalist',
          effects: {
            cashDelta: 8_000_000,
            primary: { happiness: 8, stress: -6 },
            secondary: { discipline: 10, charm: 5 },
            setFlag: { trait_minimalist_done: true },
            outcomeText: { id: 'Gaya tenangmu justru memancarkan wibawa yang tidak bisa dibeli cicilan.', en: 'Quiet confidence projects far more poise than financed logos.' },
          },
        },
        {
          id: 'lux_skip',
          label: { id: 'Lewati saja — utamakan kebebasan finansial daripada validasi', en: 'Skip it — choose quiet financial freedom over status' },
          effects: {
            primary: { stress: -5, happiness: 5 },
            secondary: { discipline: 7 },
            setFlag: { trait_minimalist_done: true },
            outcomeText: { id: 'Rekening tetap sehat dan kamu tak terjebak cicilan gaya hidup.', en: 'Your balance stays healthy with zero status debt.' },
          },
        },
        {
          id: 'lux_buy',
          label: { id: 'Beli tunai Rp 24 jt untuk tampil menonjol di acara klien besar', en: 'Pay Rp 24M cash to stand out at high-stakes client dinners' },
          costCash: 24_000_000,
          effects: {
            primary: { happiness: 7 },
            secondary: { charm: 10, network: 7 },
            setFlag: { trait_minimalist_done: true },
            outcomeText: { id: 'Penampilanmu mencuri perhatian di ruang VIP—semoga imbal balik relasinya sepadan.', en: 'You turn heads in the VIP lounge—now make the network count.' },
          },
        },
      ],
    }),
  },
];

export function pickButterflyEventForYear(state: LifeState, rand: () => number): LifeEventModalData | null {
  const seen = new Set(state.seenEventIds ?? []);
  const eligible = BUTTERFLY_AND_TRAIT_EVENTS.filter((e) => {
    if (seen.has(e.id)) return false;
    if (state.age < e.minAge || state.age > e.maxAge) return false;
    return e.predicate(state);
  });
  if (eligible.length === 0) return null;
  // Deterministic priority: return first matching arc or random among eligible
  const picked = eligible[Math.floor(rand() * eligible.length)];
  return picked.build(state);
}
