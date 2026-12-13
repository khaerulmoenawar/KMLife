import { SideMission } from '@/types/story';

/**
 * 7 Multi-Step Career Side Missions (3 steps each).
 * Includes key Chapter 4–5 payoffs: Red Audit Flash Drive & Design Co-Op Charter.
 */
export const CAREER_SIDE_MISSIONS: SideMission[] = [
  {
    id: 'sm_career_red_audit',
    category: 'career',
    title: { id: 'Lampiran yang Sengaja Dilipat', en: 'The Folded Appendix' },
    summary: {
      id: 'Tari mencium selisih 3,2% pada kontrak mitra kecil di lantai 34. Bantu ia menyusun arsip cadangan sebelum audit ditutup.',
      en: 'Tari spots a 3.2% discrepancy in small-vendor contracts on Floor 34. Help back up the proof before the audit closes.',
    },
    giverNpcId: 'tari',
    unlockAct: 2,
    deadlineTurns: 12,
    rewardKeepsakeId: 'quest_audit_drive',
    rewardStatDeltas: { clarity: 6, fortune: 2 },
    rewardAffinityDelta: 12,
    completionFlag: 'quest_red_audit_done',
    mainStoryPayoffHint: {
      id: 'Menghasilkan Diska Lepas Audit Merah — membuka opsi penyelamatan sidang di Babak IV.',
      en: 'Rewards the Red Audit Flash Drive — unlocks a whistleblower rescue in Chapter IV.',
    },
    steps: [
      {
        id: 'sm_ca1_s1',
        title: { id: 'Langkah 1 · Salinan Laci Arsip', en: 'Step 1 · Archive Drawer' },
        location: { id: 'Ruang Fotokopi Lantai 34', en: 'Floor 34 Copy Room' },
        prompt: {
          id: 'Tari menaruh dua lembar spreadsheet berdampingan di mesin fotokopi. "Ini kolom potongan keterlambatan yang tidak pernah tertulis di brosur mitra. Kamu pegang akses folder kuartal lalu?"',
          en: 'Tari lays two spreadsheets side by side on the copier glass. "These late-fee deductions never appear in partner brochures. Do you still have access to last quarter’s folder?"',
        },
        speakerExpression: 'worried',
        choices: [
          {
            id: 'export_clean_csv',
            label: { id: 'Ekspor log mentah lewat jadwal backup malam agar tak memicu alarm IT', en: 'Export raw logs during the nightly backup window so IT alerts stay quiet' },
            requiredTrait: 'observant',
            badgeTone: 'cobalt',
            outcomeText: {
              id: 'Dalam sepuluh menit, tiga ratus baris bukti tersimpan rapi lengkap dengan cap waktu asli.',
              en: 'In ten minutes, three hundred timestamped rows sit neatly on encrypted storage.',
            },
            statDeltas: { clarity: 4 },
            npcAffinityDeltas: { tari: 5 },
            reactionExpression: 'happy',
          },
          {
            id: 'print_hard_copy',
            label: { id: 'Cetak manual lembar ringkasannya dan simpan di map pribadi', en: 'Print the summary sheets manually and slip them into your personal folio' },
            outcomeText: {
              id: 'Tinta masih hangat saat kamu melipatnya ke dalam tas. Risiko lebih tinggi, tapi datanya nyata.',
              en: 'The toner is still warm when you tuck the stack into your bag. Higher risk, tangible proof.',
            },
            statDeltas: { clarity: 2, vitality: -2 },
            npcAffinityDeltas: { tari: 3 },
            reactionExpression: 'neutral',
          },
        ],
      },
      {
        id: 'sm_ca1_s2',
        title: { id: 'Langkah 2 · Cross-Check di Warung Kopi', en: 'Step 2 · Coffee Stall Verification' },
        location: { id: 'Kedai Kopi Belakang SCBD', en: 'SCBD Alley Coffee Stall' },
        prompt: {
          id: 'Kamu dan Tari memanggil satu pemilik katering kecil yang terkena potongan itu. Tangannya agak gemetar saat menunjukkan bukti transfer.',
          en: 'You and Tari meet a small caterer hit by the deduction. His hand steadies slightly as he shows the transfer receipts.',
        },
        speakerExpression: 'neutral',
        choices: [
          {
            id: 'anonymize_witness',
            label: { id: 'Samarkan identitas pemilik katering agar ia tetap aman dari pemutusan kontrak', en: 'Anonymize the caterer’s details so his vendor contract stays protected' },
            outcomeText: {
              id: 'Ia mengangguk lega dan menyerahkan enam bulan bukti tagihan. Tari mencatat semua nomor referensi dengan teliti.',
              en: 'He nods in relief and hands over six months of invoices. Tari logs every reference code cleanly.',
            },
            statDeltas: { bond: 4, clarity: 2 },
            npcAffinityDeltas: { tari: 4, sinta: 4 },
            reactionExpression: 'happy',
          },
          {
            id: 'compare_legal_clauses',
            label: { id: 'Cocokkan langsung dengan pasal perjanjian induk yang ditandatangani Pak Bima', en: 'Cross-reference directly against the master agreement Pak Bima signed' },
            outcomeText: {
              id: 'Satu catatan kaki kecil di halaman 14 mengonfirmasi bahwa potongan itu melanggar aturan internal sendiri.',
              en: 'A footnote on page 14 confirms the fee violates the company’s own written policy.',
            },
            statDeltas: { clarity: 5, fortune: -2 },
            npcAffinityDeltas: { tari: 5 },
            reactionExpression: 'smirk',
          },
        ],
      },
      {
        id: 'sm_ca1_s3',
        title: { id: 'Langkah 3 · Enkripsi Diska Merah', en: 'Step 3 · Sealing the Red Drive' },
        location: { id: 'Stasiun MRT Istora', en: 'Istora MRT Concourse' },
        prompt: {
          id: 'Tari menyodorkan diska lepas merah kecil sebelum kereta datang. "Kalau nanti ada hari di mana ruang rapat lupa pada fakta, benda ini yang bicara. Mau kamu yang simpan?"',
          en: 'Tari slides a small red flash drive across the bench before her train arrives. "If a boardroom ever develops convenient amnesia, this speaks. Will you hold it?"',
        },
        speakerExpression: 'smirk',
        choices: [
          {
            id: 'keep_drive_safe',
            label: { id: 'Terima diska merah dan simpan kata sandinya di kepala saja', en: 'Take the red drive and memorize the passphrase alone' },
            outcomeText: {
              id: 'Diska kecil itu dingin di telapak tanganmu. Kamu tahu suatu hari di Babak IV ia akan mengubah ruangan.',
              en: 'The metal casing feels cool in your palm. You know a room later in life will hinge on it.',
            },
            statDeltas: { clarity: 4, bond: 3 },
            npcAffinityDeltas: { tari: 6 },
            flagMutations: [{ key: 'has_red_audit_backup', value: true }],
            reactionExpression: 'happy',
          },
          {
            id: 'share_copy_with_sinta',
            label: { id: 'Simpan satu salinan dan titipkan kunci cadangan ke Sinta Dewi', en: 'Keep the drive and leave an encrypted mirror key with Sinta Dewi' },
            outcomeText: {
              id: 'Dua penjaga lebih sulit dibungkam daripada satu. Tari tersenyum tipis: "Sekarang baru rapi."',
              en: 'Two custodians are far harder to silence than one. Tari gives a crisp nod: "Now it’s airtight."',
            },
            statDeltas: { clarity: 5 },
            npcAffinityDeltas: { tari: 4, sinta: 6 },
            flagMutations: [{ key: 'sinta_holds_audit_mirror', value: true }],
            reactionExpression: 'happy',
          },
        ],
      },
    ],
  },

  {
    id: 'sm_career_studio_charter',
    category: 'career',
    title: { id: 'Piagam Meja Kerja Adil', en: 'The Fair-Pay Co-Op Charter' },
    summary: {
      id: 'Raka lelah melihat desainer muda dibayar terlambat 90 hari. Susun aturan koperasi studio independen bersamanya.',
      en: 'Raka is tired of watching junior designers wait 90 days for payment. Draft an independent studio co-op charter together.',
    },
    giverNpcId: 'raka',
    unlockAct: 2,
    deadlineTurns: 12,
    rewardKeepsakeId: 'quest_studio_charter',
    rewardStatDeltas: { fortune: 5, bond: 4 },
    rewardAffinityDelta: 12,
    completionFlag: 'quest_studio_charter_done',
    mainStoryPayoffHint: {
      id: 'Memberikan Piagam Koperasi Desain — memperkuat jalur studio mandiri & dana kerja di Babak IV–V.',
      en: 'Rewards the Design Co-Op Charter — strengthens independent studio paths in Chapters IV–V.',
    },
    steps: [
      {
        id: 'sm_ca2_s1',
        title: { id: 'Langkah 1 · Harga Dasar yang Jujur', en: 'Step 1 · Honest Floor Rates' },
        location: { id: 'Garasi Raka · Kemang', en: 'Raka’s Garage · Kemang' },
        prompt: {
          id: 'Papan tulis putih penuh angka coretan spidol biru. "Kalau kita pasang DP 50% di depan, dua klien besar mungkin kabur," kata Raka sambil memutar tutup spidol.',
          en: 'The whiteboard is covered in blue marker math. "If we require 50% upfront, two big agencies might walk," Raka says, spinning a cap.',
        },
        speakerExpression: 'worried',
        choices: [
          {
            id: 'hold_50_deposit',
            label: { id: 'Pertahankan DP 50% — klien yang menghargai kerja tidak takut bayar di depan', en: 'Hold firm at 50% upfront — serious clients respect clear terms' },
            outcomeText: {
              id: 'Empat desainer muda di ruangan langsung mengangguk mantap. Satu garis batas akhirnya dipasang.',
              en: 'Four young designers in the room nod immediately. A real boundary finally exists.',
            },
            statDeltas: { clarity: 4, fortune: 2 },
            npcAffinityDeltas: { raka: 5 },
            reactionExpression: 'happy',
          },
          {
            id: 'tiered_milestone_plan',
            label: { id: 'Buat skema 40-40-20 dengan denda keterlambatan otomatis', en: 'Draft a 40-40-20 milestone schedule with automatic late fees' },
            requiredTrait: 'pragmatic',
            badgeTone: 'mint',
            outcomeText: {
              id: 'Raka bersiul pelan. "Masuk akal buat procurement korporat, tapi tetap melindungi dapur kita."',
              en: 'Raka gives a low whistle. "Palatable to corporate procurement, still protects our rent."',
            },
            statDeltas: { fortune: 5, clarity: 3 },
            npcAffinityDeltas: { raka: 6 },
            reactionExpression: 'smirk',
          },
        ],
      },
      {
        id: 'sm_ca2_s2',
        title: { id: 'Langkah 2 · Menagih Klien Pertama', en: 'Step 2 · First Real Negotiation' },
        location: { id: 'Ruang Rapat Klien · Senopati', en: 'Client Boardroom · Senopati' },
        prompt: {
          id: 'Manajer brand tersenyum ramah: "Kami suka portofolio kalian, tapi termin pembayaran kami memang 60 hari standar."',
          en: 'The brand manager smiles smoothly: "We love your portfolio, though our vendor payment cycle is strictly net-60."',
        },
        speakerExpression: 'neutral',
        choices: [
          {
            id: 'offer_early_discount',
            label: { id: 'Tawarkan termin 14 hari dengan pengurangan revisi ekstra — tunjukkan nilai waktu', en: 'Offer net-14 with tighter turnaround — frame speed as mutual value' },
            requiredTrait: 'silver_tongued',
            badgeTone: 'marigold',
            outcomeText: {
              id: 'Setelah dua menit berhitung, klien menyetujui termin 14 hari. Raka menepuk bahumu begitu keluar lift.',
              en: 'Two minutes of math later, they sign net-14. Raka grins the moment the elevator doors close.',
            },
            statDeltas: { fortune: 6, clarity: 2 },
            npcAffinityDeltas: { raka: 6 },
            reactionExpression: 'happy',
          },
          {
            id: 'walk_away_politely',
            label: { id: 'Tolak sopan — lebih baik kosong seminggu daripada menalangi perusahaan besar', en: 'Decline politely — better a quiet week than financing a corporation' },
            outcomeText: {
              id: 'Keesokan sorenya mereka menelepon balik menawarkan termin 30 hari. Reputasi tegas bekerja lebih cepat dari diskon.',
              en: 'The next afternoon they call back offering net-30. A clean boundary earns faster respect than discounts.',
            },
            statDeltas: { clarity: 4, bond: 3 },
            npcAffinityDeltas: { raka: 4 },
            reactionExpression: 'smirk',
          },
        ],
      },
      {
        id: 'sm_ca2_s3',
        title: { id: 'Langkah 3 · Tanda Tangan di Meja Kayu', en: 'Step 3 · Signatures on Timber' },
        location: { id: 'Studio Kemang · Malam', en: 'Kemang Studio · Evening' },
        prompt: {
          id: 'Enam nama menandatangani piagam koperasi satu halaman di atas kertas tebal bertekstur. Raka menyerahkan salinan bernomor 01 kepadamu.',
          en: 'Six names sign the single-page charter on heavy cotton stock. Raka hands you numbered copy #01.',
        },
        speakerExpression: 'happy',
        choices: [
          {
            id: 'frame_charter_wall',
            label: { id: 'Gantung salinan di dekat pintu masuk agar setiap tamu bisa membacanya', en: 'Frame a copy by the door so every visiting client reads the rules' },
            outcomeText: {
              id: 'Tidak lagi cuma obrolan warung kopi—sekarang prinsip kerja kalian punya rumah fisik.',
              en: 'No longer coffee-stall idealism—your ground rules now live on the wall.',
            },
            statDeltas: { bond: 4, fortune: 4 },
            npcAffinityDeltas: { raka: 6 },
            reactionExpression: 'happy',
          },
          {
            id: 'open_source_template',
            label: { id: 'Bagikan templat kontraknya gratis untuk pekerja kreatif lain', en: 'Publish the fair-pay contract template free for other freelancers' },
            outcomeText: {
              id: 'Dalam seminggu, ratusan pekerja lepas mengunduhnya. Nama studio kecil kalian mulai dikenal luas.',
              en: 'Within a week, hundreds of freelancers download it. Your small studio earns real street credibility.',
            },
            statDeltas: { bond: 6, clarity: 4 },
            npcAffinityDeltas: { raka: 5, nadia: 4 },
            reactionExpression: 'happy',
          },
        ],
      },
    ],
  },

  {
    id: 'sm_career_intern_shield',
    category: 'career',
    title: { id: 'Laporan Anak Magang', en: 'The Intern’s Deck' },
    summary: {
      id: 'Rekan seniormu berniat menghapus nama dua anak magang dari slide pemenang tender. Kamu pegang file master presentasinya.',
      en: 'A senior colleague plans to strip two interns’ names from the winning pitch deck. You hold the master file.',
    },
    giverNpcId: 'bima',
    unlockAct: 1,
    deadlineTurns: 10,
    rewardStatDeltas: { clarity: 5, bond: 5 },
    rewardAffinityDelta: 8,
    completionFlag: 'quest_intern_shield_done',
    mainStoryPayoffHint: {
      id: 'Membangun reputasi kepemimpinan jujur di kalangan rekan kerja muda.',
      en: 'Builds a lasting reputation as an honest mentor among junior teams.',
    },
    steps: [
      {
        id: 'sm_ca3_s1',
        title: { id: 'Langkah 1 · Slide Kredit Terakhir', en: 'Step 1 · Final Credit Slide' },
        location: { id: 'Meja Kerja · 19.40', en: 'Open Desk · 19:40' },
        prompt: {
          id: 'Pak Bima melewati mejamu: "Rapikan kreditnya biar kelihatan ringkas buat klien. Cukup nama lead proyek saja."',
          en: 'Pak Bima pauses by your desk: "Keep the credits streamlined for the client. Project lead names only."',
        },
        speakerExpression: 'smirk',
        choices: [
          {
            id: 'add_full_credits',
            label: { id: 'Masukkan nama lengkap kedua anak magang dan jelaskan kontribusi data mereka', en: 'Keep both interns credited and highlight their field research' },
            outcomeText: {
              id: 'Pak Bima menaikkan alis tipis, tapi tidak mencoretnya. "Asal kamu siap jawab kalau klien tanya detail datanya."',
              en: 'Pak Bima raises a slight brow, yet lets it stand. "Just be ready if the client grills their tables."',
            },
            statDeltas: { bond: 4, clarity: 3 },
            npcAffinityDeltas: { bima: -2, tari: 4 },
            reactionExpression: 'neutral',
          },
          {
            id: 'invite_intern_to_present',
            label: { id: 'Usulkan mereka ikut masuk ruang rapat untuk bagian riset lapangan', en: 'Propose bringing them into the room to present the field findings' },
            requiredTrait: 'empathetic',
            badgeTone: 'coral',
            outcomeText: {
              id: 'Wajah kedua anak magang itu langsung cerah. Bahkan Pak Bima mengakui ide itu membuat tim tampak segar.',
              en: 'Both interns light up immediately. Even Pak Bima admits it makes the team look authentic.',
            },
            statDeltas: { bond: 6, clarity: 2 },
            npcAffinityDeltas: { bima: 3, tari: 4 },
            reactionExpression: 'happy',
          },
        ],
      },
      {
        id: 'sm_ca3_s2',
        title: { id: 'Langkah 2 · Latihan Lima Belas Menit', en: 'Step 2 · Fifteen-Minute Rehearsal' },
        location: { id: 'Ruang Rapat Kecil B', en: 'Small Meeting Room B' },
        prompt: {
          id: 'Salah satu anak magang gugup parah menghadapi pertanyaan proyeksi biaya besok pagi.',
          en: 'One of the interns freezes rehearsing tomorrow’s cost-projection slide.',
        },
        speakerExpression: 'neutral',
        choices: [
          {
            id: 'coach_three_anchors',
            label: { id: 'Bantu ringkas presentasinya jadi tiga angka jangkar yang mudah diingat', en: 'Distill her section into three memorable anchor numbers' },
            outcomeText: {
              id: 'Di percobaan ketiga, suaranya mantap tanpa melirik catatan. Ia berterima kasih pelan sebelum pulang.',
              en: 'By take three, her voice lands steady without glancing at notes.',
            },
            statDeltas: { clarity: 3, vitality: -2, bond: 3 },
            npcAffinityDeltas: { bima: 2 },
            reactionExpression: 'happy',
          },
          {
            id: 'split_qa_role',
            label: { id: 'Sepakati pembagian: ia bawakan riset, kamu tangkap seluruh pertanyaan tajam klien', en: 'Split duties: she owns the story, you field every tough client question' },
            outcomeText: {
              id: 'Bahunya langsung turun lega. Kalian menutup laptop tepat sebelum pukul sembilan.',
              en: 'Her shoulders drop with relief. You close laptops right before nine.',
            },
            statDeltas: { bond: 4, clarity: 2 },
            npcAffinityDeltas: { bima: 3 },
            reactionExpression: 'happy',
          },
        ],
      },
      {
        id: 'sm_ca3_s3',
        title: { id: 'Langkah 3 · Setelah Tepuk Tangan', en: 'Step 3 · After the Applause' },
        location: { id: 'Lobi Lift · Siang', en: 'Elevator Lobby · Noon' },
        prompt: {
          id: 'Tender dimenangkan. Klien memuji kedalaman riset lapangan secara khusus. Pak Bima melirikmu di depan pintu lift.',
          en: 'The pitch lands. The client specifically praises the grassroots research. Pak Bima glances at you by the elevator doors.',
        },
        speakerExpression: 'happy',
        choices: [
          {
            id: 'recommend_full_offer',
            label: { id: 'Minta langsung agar kedua anak magang diprioritaskan untuk posisi tetap', en: 'Ask directly that both interns be fast-tracked for full-time offers' },
            outcomeText: {
              id: 'Pak Bima tersenyum tipis: "Kamu mulai paham cara membangun pasukan yang loyal."',
              en: 'Pak Bima gives a dry smile: "You’re learning how real loyalty is built."',
            },
            statDeltas: { bond: 5, fortune: 3 },
            npcAffinityDeltas: { bima: 5 },
            reactionExpression: 'smirk',
          },
          {
            id: 'buy_team_lunch',
            label: { id: 'Traktir tim makan siang di warteg langganan tanpa seremoni', en: 'Treat the crew to lunch at the corner stall with zero fanfare' },
            outcomeText: {
              id: 'Obrolan hangat di bangku kayu panjang terasa jauh lebih berharga daripada email selamat HR.',
              en: 'Easy laughter on wooden benches beats any corporate congratulatory email.',
            },
            statDeltas: { bond: 6, vitality: 4, fortune: -2 },
            npcAffinityDeltas: { bima: 2, raka: 3 },
            reactionExpression: 'happy',
          },
        ],
      },
    ],
  },

  {
    id: 'sm_career_night_pitch',
    category: 'career',
    title: { id: 'Tender Koperasi Kopi', en: 'The Coffee Co-Op Pitch' },
    summary: {
      id: 'Raka mendapat undangan mendadak merancang kemasan ekspor petani kopi Gayo. Waktu pengerjaan cuma 48 jam.',
      en: 'Raka gets a 48-hour invite to design export packaging for Gayo coffee growers.',
    },
    giverNpcId: 'raka',
    unlockAct: 1,
    deadlineTurns: 10,
    rewardStatDeltas: { fortune: 6, clarity: 4 },
    rewardAffinityDelta: 9,
    completionFlag: 'quest_coffee_coop_done',
    mainStoryPayoffHint: {
      id: 'Menambah cadangan finansial awal dan jaringan usaha independen.',
      en: 'Adds early financial runway and independent business allies.',
    },
    steps: [
      {
        id: 'sm_ca4_s1',
        title: { id: 'Langkah 1 · Mengenal Rasa', en: 'Step 1 · Knowing the Harvest' },
        location: { id: 'Kamar Kos · Malam', en: 'Boarding Room · Night' },
        prompt: {
          id: 'Tiga kantong biji sangrai dikirim kurir malam. Raka bertanya: "Kita kejar desain minimalis ala Tokyo atau tonjolkan nama kebun dan petaninya?"',
          en: 'Three roasted sample bags arrive by night courier. Raka asks: "Sleek minimalist look, or put the farmers’ names front and center?"',
        },
        speakerExpression: 'neutral',
        choices: [
          {
            id: 'highlight_farmers',
            label: { id: 'Taruh nama petani dan ketinggian kebun besar di bagian depan kantong', en: 'Print the grower’s name and elevation boldly on the front panel' },
            outcomeText: {
              id: 'Kemasannya langsung punya jiwa yang tidak bisa ditiru template gratis.',
              en: 'The pouch immediately carries warmth no generic template can fake.',
            },
            statDeltas: { clarity: 4, bond: 3 },
            npcAffinityDeltas: { raka: 5 },
            reactionExpression: 'happy',
          },
          {
            id: 'focus_export_specs',
            label: { id: 'Prioritaskan ketahanan material dan keterbacaan kode batch ekspor', en: 'Prioritize moisture-barrier durability and clear export batch codes' },
            outcomeText: {
              id: 'Buyer luar negeri bakal melihat kesiapan profesional sejak kotak pertama dibuka.',
              en: 'Overseas buyers will spot operational discipline the moment the carton opens.',
            },
            statDeltas: { fortune: 4, clarity: 3 },
            npcAffinityDeltas: { raka: 3 },
            reactionExpression: 'smirk',
          },
        ],
      },
      {
        id: 'sm_ca4_s2',
        title: { id: 'Langkah 2 · Cetak Uji Jam Tiga Pagi', en: 'Step 2 · 3 AM Test Print' },
        location: { id: 'Percetakan 24 Jam · Bendungan Hilir', en: '24-Hour Print Shop · Benhil' },
        prompt: {
          id: 'Warna tinta hijau tua meleset jadi agak cokelat di kertas kraft. Operator mesin mulai mengantuk.',
          en: 'The deep forest ink prints muddy brown on kraft paper. The press operator looks half-asleep.',
        },
        speakerExpression: 'worried',
        choices: [
          {
            id: 'recalibrate_with_coffee',
            label: { id: 'Belikan kopi hangat untuk operator dan kalibrasi ulang warna bersama', en: 'Bring the operator hot coffee and recalibrate the plates together' },
            requiredTrait: 'night_owl',
            badgeTone: 'lilac',
            outcomeText: {
              id: 'Pukul empat pagi, cetakan contoh keluar tajam dan wangi kertas hangat.',
              en: 'By 4 AM, the proof sheets pull crisp and clean.',
            },
            statDeltas: { clarity: 4, bond: 3 },
            npcAffinityDeltas: { raka: 5 },
            reactionExpression: 'happy',
          },
          {
            id: 'embrace_earth_palette',
            label: { id: 'Ubah konsep jadi palet tanah dan cokelat tua yang menyatu dengan kraft', en: 'Pivot into an earthy sepia palette that flatters the kraft texture' },
            outcomeText: {
              id: 'Hemat dua jam tidur dan hasilnya justru terlihat klasik.',
              en: 'Saves two hours of sleep and turns an accident into craft.',
            },
            statDeltas: { vitality: 2, clarity: 3 },
            npcAffinityDeltas: { raka: 4 },
            reactionExpression: 'smirk',
          },
        ],
      },
      {
        id: 'sm_ca4_s3',
        title: { id: 'Langkah 3 · Transfer Pertama', en: 'Step 3 · First Payout' },
        location: { id: 'Warung Bubur Pagi', en: 'Morning Porridge Stall' },
        prompt: {
          id: 'Koperasi menyetujui purwarupa kalian tanpa revisi. Honor proyek cair siang itu juga—lumayan besar untuk dua orang.',
          en: 'The co-op approves your mockups without revisions. The fee clears that afternoon—substantial for two people.',
        },
        speakerExpression: 'happy',
        choices: [
          {
            id: 'split_and_save_studio',
            label: { id: 'Sisihkan 30% ke kas studio bersama untuk proyek berikutnya', en: 'Set aside 30% into a shared studio reserve for the next project' },
            outcomeText: {
              id: 'Rekening bersama pertama kalian akhirnya terisi angka nyata.',
              en: 'Your first joint studio cushion finally holds real runway.',
            },
            statDeltas: { fortune: 6, bond: 4 },
            npcAffinityDeltas: { raka: 6 },
            reactionExpression: 'happy',
          },
          {
            id: 'send_half_home',
            label: { id: 'Ambil porsimu dan kirim sebagian pulang ke rekening Ibu', en: 'Take your split and wire a share home to your mother' },
            outcomeText: {
              id: 'Raka mengangguk penuh pengertian. "Keluarga duluan, baru alat gambar."',
              en: 'Raka nods knowingly. "Home first, new hardware second."',
            },
            statDeltas: { fortune: 3, bond: 6 },
            npcAffinityDeltas: { ibu: 6, raka: 3 },
            reactionExpression: 'happy',
          },
        ],
      },
    ],
  },

  {
    id: 'sm_career_salary_talk',
    category: 'career',
    title: { id: 'Angka di Atas Kertas', en: 'The Number on Paper' },
    summary: {
      id: 'Kamu menemukan bahwa rekan dengan tanggung jawab sama digaji 28% lebih tinggi. Tari mendorongmu bernegosiasi terbuka.',
      en: 'You learn peers doing the same workload earn 28% more. Tari urges you to negotiate in the open.',
    },
    giverNpcId: 'tari',
    unlockAct: 3,
    deadlineTurns: 11,
    rewardStatDeltas: { fortune: 8, clarity: 4 },
    rewardAffinityDelta: 8,
    completionFlag: 'quest_salary_talk_done',
    mainStoryPayoffHint: {
      id: 'Meningkatkan kemapanan permanen dan rasa percaya diri menghadapi negosiasi Babak IV.',
      en: 'Boosts long-term Fortune and strengthens negotiation poise in Chapter IV.',
    },
    steps: [
      {
        id: 'sm_ca5_s1',
        title: { id: 'Langkah 1 · Mengumpulkan Fakta', en: 'Step 1 · Gathering Proof' },
        location: { id: 'Teras Kantin · Siang', en: 'Cafeteria Terrace · Noon' },
        prompt: {
          id: 'Tari mengetuk cangkir kopinya. "Jangan masuk ruang HR pakai perasaan. Bawa daftar proyek yang berhasil kamu selamatkan tahun ini."',
          en: 'Tari taps her mug. "Don’t walk into HR with feelings. Bring a sheet of every project you rescued this year."',
        },
        speakerExpression: 'smirk',
        choices: [
          {
            id: 'build_impact_dossier',
            label: { id: 'Susun dokumen dampak terukur satu halaman dengan metrik konkret', en: 'Compile a crisp one-page impact dossier with verifiable numbers' },
            outcomeText: {
              id: 'Melihat daftar kerjamu sendiri selama setahun ternyata cukup meredakan ragu.',
              en: 'Seeing a full year of your own deliverables in black and white quiets every doubt.',
            },
            statDeltas: { clarity: 4 },
            npcAffinityDeltas: { tari: 4 },
            reactionExpression: 'happy',
          },
          {
            id: 'benchmark_outside_offer',
            label: { id: 'Ikuti satu wawancara luar untuk tahu harga pasar nyatamu', en: 'Take one external interview to benchmark your true market rate' },
            requiredTrait: 'ambitious',
            badgeTone: 'marigold',
            outcomeText: {
              id: 'Kamu pulang dengan tawaran pembanding 35% lebih tinggi di saku jaket.',
              en: 'You return with a written benchmark offer 35% higher in your pocket.',
            },
            statDeltas: { fortune: 4, clarity: 4, vitality: -2 },
            npcAffinityDeltas: { tari: 5 },
            reactionExpression: 'smirk',
          },
        ],
      },
      {
        id: 'sm_ca5_s2',
        title: { id: 'Langkah 2 · Ruang Kaca Lantai 29', en: 'Step 2 · Floor 29 Glass Room' },
        location: { id: 'Ruang Kerja Pak Bima', en: 'Pak Bima’s Office' },
        prompt: {
          id: 'Pak Bima menyandarkan tubuh di kursi kulit: "Anggaran semester ini ketat. Gimana kalau kita naikkan gelar dulu, angkanya menyusul kuartal depan?"',
          en: 'Pak Bima leans back: "Budgets are tight this half. How about the title bump now, and compensation next quarter?"',
        },
        speakerExpression: 'smirk',
        choices: [
          {
            id: 'decline_empty_title',
            label: { id: 'Tolak halus gelar kosong — minta penyesuaian tertulis mulai bulan depan', en: 'Decline the hollow title — ask for written adjustment starting next month' },
            outcomeText: {
              id: 'Hening tujuh detik. Lalu Pak Bima tersenyum kecil dan mencatat angka baru di lembar evaluasi.',
              en: 'Seven quiet seconds pass. Then Pak Bima nods once and writes a new figure on your review.',
            },
            statDeltas: { fortune: 6, clarity: 4 },
            npcAffinityDeltas: { bima: 3, tari: 4 },
            reactionExpression: 'neutral',
          },
          {
            id: 'trade_for_flex_hours',
            label: { id: 'Terima kenaikan moderat ditambah hak kerja empat hari per minggu', en: 'Take a moderate raise paired with a written four-day workweek' },
            requiredTrait: 'minimalist',
            badgeTone: 'mint',
            outcomeText: {
              id: 'Satu hari Jumat kosong setiap minggu ternyata terasa lebih mewah dari jabatan mana pun.',
              en: 'Every Friday reclaimed feels richer than any gilded title.',
            },
            statDeltas: { vitality: 8, fortune: 3, clarity: 4 },
            npcAffinityDeltas: { bima: 2, tari: 3 },
            reactionExpression: 'happy',
          },
        ],
      },
      {
        id: 'sm_ca5_s3',
        title: { id: 'Langkah 3 · Membayar Balik', en: 'Step 3 · Paying It Forward' },
        location: { id: 'Kedai Ramen · Sore', en: 'Ramen Bar · Evening' },
        prompt: {
          id: 'Tari mengangkat gelas ocha dingin: "Sekarang giliran kita pastikan junior lain tidak menebak-nebak dalam gelap."',
          en: 'Tari raises her iced tea: "Now let’s make sure the next hire doesn’t negotiate blind."',
        },
        speakerExpression: 'happy',
        choices: [
          {
            id: 'share_salary_band',
            label: { id: 'Bagikan rentang gaji transparan di grup diskusi rekan kerja', en: 'Share anonymous pay-band ranges openly with peers' },
            outcomeText: {
              id: 'Tiga rekan kerja mengirim pesan terima kasih malam itu juga.',
              en: 'Three colleagues send quiet thank-you notes before midnight.',
            },
            statDeltas: { bond: 5, clarity: 3 },
            npcAffinityDeltas: { tari: 6 },
            reactionExpression: 'happy',
          },
          {
            id: 'start_emergency_fund',
            label: { id: 'Masukkan seluruh selisih kenaikan ke dana darurat enam bulan', en: 'Route the entire raise automatically into a six-month runway fund' },
            outcomeText: {
              id: 'Tidurmu jauh lebih nyenyak ketika kamu tahu kamu selalu bisa berkata tidak.',
              en: 'You sleep deeper knowing you can afford to say no whenever it matters.',
            },
            statDeltas: { fortune: 6, vitality: 3 },
            npcAffinityDeltas: { tari: 3 },
            reactionExpression: 'smirk',
          },
        ],
      },
    ],
  },

  {
    id: 'sm_career_mentor_crisis',
    category: 'career',
    title: { id: 'Undangan Makan Malam Pak Bima', en: 'Pak Bima’s Quiet Dinner' },
    summary: {
      id: 'Pak Bima memintamu meninjau ulang proposal akuisisi bengkel lokal yang ternyata menyentuh komunitas kecil di Bandung.',
      en: 'Pak Bima invites you to review a quiet acquisition proposal targeting small independent workshops in Bandung.',
    },
    giverNpcId: 'bima',
    unlockAct: 3,
    deadlineTurns: 11,
    rewardStatDeltas: { clarity: 6, fortune: 4 },
    rewardAffinityDelta: 10,
    completionFlag: 'quest_bima_acquisition_done',
    mainStoryPayoffHint: {
      id: 'Mengubah cara Pak Bima memandangmu saat benturan kepentingan di Babak IV.',
      en: 'Reshapes Pak Bima’s respect for your judgment during Chapter IV’s clash.',
    },
    steps: [
      {
        id: 'sm_ca6_s1',
        title: { id: 'Langkah 1 · Peta Properti', en: 'Step 1 · Property Map' },
        location: { id: 'Restoran Menteng · 20.00', en: 'Menteng Dining Room · 20:00' },
        prompt: {
          id: 'Pak Bima membuka tablet berisi peta blok lama. "Kalau kita konsolidasi tiga ruko ini jadi hub komersial, nilainya naik tiga kali lipat. Pendapatmu jujur?"',
          en: 'Pak Bima opens a parcel map on his tablet. "Consolidating these three old shophouses triples the asset value. Give me your honest read."',
        },
        speakerExpression: 'neutral',
        choices: [
          {
            id: 'flag_community_backlash',
            label: { id: 'Tunjukkan risiko reputasi dan usulkan skema sewa bagi-hasil bagi penghuni lama', en: 'Flag reputational risk and propose revenue-share leases for original tenants' },
            outcomeText: {
              id: 'Pak Bima terdiam sejenak lalu mengangguk. "Menarik—mengubah penggusuran jadi kemitraan."',
              en: 'Pak Bima pauses, then nods. "Interesting—turning displacement into partnership."',
            },
            statDeltas: { clarity: 5, bond: 3 },
            npcAffinityDeltas: { bima: 5 },
            reactionExpression: 'happy',
          },
          {
            id: 'calculate_fast_exit',
            label: { id: 'Hitung skema kompensasi relokasi tinggi agar semua selesai bersih dan cepat', en: 'Price a generous buyout-and-relocation package for a clean exit' },
            outcomeText: {
              id: 'Angkanya masuk akal secara bisnis, meski kamu tahu ada hal yang tidak ikut terhitung di Excel.',
              en: 'The spreadsheet balances smoothly, though you know what spreadsheets leave out.',
            },
            statDeltas: { fortune: 6, bond: -2 },
            npcAffinityDeltas: { bima: 6 },
            reactionExpression: 'smirk',
          },
        ],
      },
      {
        id: 'sm_ca6_s2',
        title: { id: 'Langkah 2 · Survei Tanpa Jas', en: 'Step 2 · Unannounced Site Visit' },
        location: { id: 'Gang Lama · Sore', en: 'Old Quarter · Late Afternoon' },
        prompt: {
          id: 'Kamu mampir sendiri ke lokasi itu tanpa dasi. Pemilik tukang jahit tua menyuguhimu teh tawar sambil bercerita tentang tiga generasi pelanggan.',
          en: 'You visit the block alone in plain clothes. An elderly tailor offers plain tea and talks about three generations of regulars.',
        },
        speakerExpression: 'worried',
        choices: [
          {
            id: 'include_his_voice',
            label: { id: 'Catat kebutuhan ruang kerjanya dan masukkan ke draf arsitektur', en: 'Record his workshop requirements and build them into the architectural brief' },
            outcomeText: {
              id: 'Untuk pertama kalinya, proposal lantai 34 memuat ukuran mesin jahit dan cahaya matahari pagi.',
              en: 'For the first time, a Floor 34 brief includes sewing-table dimensions and morning light.',
            },
            statDeltas: { bond: 5, clarity: 4 },
            npcAffinityDeltas: { bima: 3, ayah: 3 },
            reactionExpression: 'happy',
          },
          {
            id: 'warn_him_quietly',
            label: { id: 'Beri tahu kisaran harga pasar tanah agar ia tidak pernah ditekan jual murah', en: 'Quietly share true land valuations so nobody pressures him below market' },
            outcomeText: {
              id: 'Ia menepuk punggung tanganmu pelan. "Terima kasih sudah jujur pada orang tua."',
              en: 'He pats your hand quietly. "Thank you for speaking straight to an old man."',
            },
            statDeltas: { bond: 6, clarity: 3, fortune: -2 },
            npcAffinityDeltas: { bima: -2, sinta: 4 },
            reactionExpression: 'neutral',
          },
        ],
      },
      {
        id: 'sm_ca6_s3',
        title: { id: 'Langkah 3 · Versi Akhir Proposal', en: 'Step 3 · Final Draft' },
        location: { id: 'Lantai 34 · Pagi', en: 'Floor 34 · Morning' },
        prompt: {
          id: 'Pak Bima menutup dokumen revisimu: "Kamu keras kepala, tapi justru itu yang membuat analisismu susah dibantah."',
          en: 'Pak Bima closes your revised brief: "You’re stubborn—which happens to be why your numbers hold up."',
        },
        speakerExpression: 'smirk',
        choices: [
          {
            id: 'sign_as_coauthor',
            label: { id: 'Tanda tangani sebagai penulis pendamping dengan klausul perlindungan penyewa', en: 'Co-sign with an explicit tenant-protection clause attached' },
            outcomeText: {
              id: 'Komite investasi menyetujuinya. Kamu membuktikan keuntungan dan etika bisa duduk di meja yang sama.',
              en: 'The investment committee approves. You proved return and decency can share one page.',
            },
            statDeltas: { fortune: 5, clarity: 5, bond: 3 },
            npcAffinityDeltas: { bima: 6 },
            reactionExpression: 'happy',
          },
          {
            id: 'hand_over_and_step_back',
            label: { id: 'Serahkan analisisnya lalu minta tetap di proyek produk inti saja', en: 'Deliver the analysis and step back to your core product track' },
            outcomeText: {
              id: 'Pak Bima mengangguk hormat—kamu menjaga jarak sehat dari permainan properti.',
              en: 'Pak Bima nods with quiet respect—you keep clean footing outside property politics.',
            },
            statDeltas: { clarity: 6, vitality: 3 },
            npcAffinityDeltas: { bima: 3 },
            reactionExpression: 'neutral',
          },
        ],
      },
    ],
  },

  {
    id: 'sm_career_teaching_night',
    category: 'career',
    title: { id: 'Kelas Malam Anak Rantau', en: 'Night Workshop for Newcomers' },
    summary: {
      id: 'Sinta mengundangmu mengajar kelas gratis menulis CV dan literasi kontrak bagi lulusan baru perantau di perpustakaan kecil.',
      en: 'Sinta invites you to teach a free night workshop on contracts and first-job literacy for young migrants.',
    },
    giverNpcId: 'sinta',
    unlockAct: 4,
    deadlineTurns: 9,
    rewardStatDeltas: { bond: 7, clarity: 5, vitality: 2 },
    rewardAffinityDelta: 10,
    completionFlag: 'quest_night_workshop_done',
    mainStoryPayoffHint: {
      id: 'Memperkuat ikatan dengan Sinta dan mengokohkan arah hidup di Babak V.',
      en: 'Deepens your alliance with Sinta and steadies your Chapter V compass.',
    },
    steps: [
      {
        id: 'sm_ca7_s1',
        title: { id: 'Langkah 1 · Kontrak yang Membingungkan', en: 'Step 1 · Confusing Fine Print' },
        location: { id: 'Perpustakaan Komunitas · Tebet', en: 'Community Library · Tebet' },
        prompt: {
          id: 'Dua belas anak muda duduk melingkar membawa surat penawaran kerja pertama mereka. Salah satunya bertanya soal pasal penalti resign yang mencekik.',
          en: 'Twelve young graduates sit in a circle holding their first job offers. One points to an intimidating resignation-penalty clause.',
        },
        speakerExpression: 'happy',
        choices: [
          {
            id: 'dissect_live',
            label: { id: 'Bedah pasal itu di papan tulis baris demi baris bersama seluruh kelas', en: 'Dissect the clause line by line on the whiteboard with the whole room' },
            outcomeText: {
              id: 'Semua orang memotret papan tulis. Rasa takut terhadap bahasa hukum perlahan mencair.',
              en: 'Phones lift to capture the board. Fear of legalese melts into practical literacy.',
            },
            statDeltas: { clarity: 5, bond: 4 },
            npcAffinityDeltas: { sinta: 5 },
            reactionExpression: 'happy',
          },
          {
            id: 'roleplay_hr_call',
            label: { id: 'Ajak simulasi telepon negosiasi langsung dengan gaya santai', en: 'Run live mock negotiation calls so they hear their own voices holding firm' },
            outcomeText: {
              id: 'Tawa ringan pecah di ruangan—gugupnya turun separuh dalam sepuluh menit.',
              en: 'Warm laughter breaks the stiffness—nerves drop by half in ten minutes.',
            },
            statDeltas: { bond: 6, vitality: 2 },
            npcAffinityDeltas: { sinta: 4 },
            reactionExpression: 'happy',
          },
        ],
      },
      {
        id: 'sm_ca7_s2',
        title: { id: 'Langkah 2 · Cerita Kegagalan Pertama', en: 'Step 2 · Naming Early Mistakes' },
        location: { id: 'Teras Perpustakaan · Hujan', en: 'Library Porch · Rain' },
        prompt: {
          id: 'Sinta berbisik di jeda teh: "Mereka lebih butuh dengar kesalahan pertamamu daripada daftar keberhasilanmu."',
          en: 'Sinta murmurs over tea break: "They need to hear your first real mistake far more than your highlight reel."',
        },
        speakerExpression: 'neutral',
        choices: [
          {
            id: 'tell_honest_scar',
            label: { id: 'Ceritakan jujur malam-malam sempit pertamamu di kamar kos', en: 'Tell the unvarnished truth about your leanest early months' },
            outcomeText: {
              id: 'Ruangan hening menyimak. Seorang peserta di sudut belakang menghapus sudut matanya diam-diam.',
              en: 'The room settles into quiet focus. Someone in the back row exhales visibly.',
            },
            statDeltas: { bond: 6, clarity: 4 },
            npcAffinityDeltas: { sinta: 5 },
            reactionExpression: 'happy',
          },
          {
            id: 'share_checklist_zine',
            label: { id: 'Bagikan daftar periksa bertahan hidup versi ringkas yang bisa disimpan di dompet', en: 'Hand out a pocket-sized survival checklist they can carry to interviews' },
            outcomeText: {
              id: 'Praktis, tenang, dan langsung terpakai esok pagi.',
              en: 'Practical, calm, and ready for tomorrow morning.',
            },
            statDeltas: { clarity: 5, fortune: 2 },
            npcAffinityDeltas: { sinta: 4 },
            reactionExpression: 'smirk',
          },
        ],
      },
      {
        id: 'sm_ca7_s3',
        title: { id: 'Langkah 3 · Kursi yang Diteruskan', en: 'Step 3 · Passing the Chair' },
        location: { id: 'Halaman Perpustakaan · 21.15', en: 'Library Yard · 21:15' },
        prompt: {
          id: 'Kelas selesai. Tiga peserta bertanya apakah bulan depan mereka boleh ikut membantu mengelola sesi baru.',
          en: 'The session wraps. Three participants ask if they can help co-host next month’s circle.',
        },
        speakerExpression: 'happy',
        choices: [
          {
            id: 'make_monthly_circle',
            label: { id: 'Resmikan sebagai lingkar bulanan — kamu jadi penasihat tetap', en: 'Turn it into a monthly circle with you as steady advisor' },
            outcomeText: {
              id: 'Sinta mencatat tanggal berikutnya di buku hitamnya. Hal baik akhirnya berjalan sendiri.',
              en: 'Sinta jots next month’s date in her black notebook. Good work starts carrying itself.',
            },
            statDeltas: { bond: 6, clarity: 4 },
            npcAffinityDeltas: { sinta: 6 },
            reactionExpression: 'happy',
          },
          {
            id: 'donate_printing_fund',
            label: { id: 'Sumbangkan dana cetak buku panduan gratis untuk angkatan berikutnya', en: 'Fund free printed handbooks for the next cohort' },
            outcomeText: {
              id: 'Investasi kecil yang terasa paling tepat sasaran sepanjang tahun ini.',
              en: 'The cleanest small investment you have made all year.',
            },
            statDeltas: { bond: 5, fortune: -3, vitality: 4 },
            npcAffinityDeltas: { sinta: 5 },
            reactionExpression: 'happy',
          },
        ],
      },
    ],
  },
];
