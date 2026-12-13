import { LifeEventModalData, LifeState } from '../types';
import { formatIdr } from '../format';
import { pickEraEventForYear } from './eventsEra';
import { pickButterflyEventForYear } from './eventsArcs';
import { pickFamilyOrParentingEvent } from './eventsFamily';
import { pickBusinessEventForYear } from './eventsBusiness';

/**
 * Generates milestone and age-appropriate bilingual yearly events across Age 1 -> 80+.
 * Triggers all 17 interactive mini-games naturally during a lifespan alongside moral & financial dilemmas.
 */
export function generateYearlyEvents(state: LifeState, rand: () => number): LifeEventModalData[] {
  const events: LifeEventModalData[] = [];
  const age = state.age;
  const partner = state.people.find((p) => p.role === 'partner' && p.alive);
  const child = state.people.find((p) => p.role === 'child' && p.alive);
  const livingParent = state.people.find((p) => p.role === 'parent' && p.alive);

  // AGE 8 — Allowance 3-Bucket Allocator (Mini-Game #1)
  if (age === 8) {
    events.push({
      id: `ev_allowance_${age}`,
      cardKind: 'CATATAN RUMAH',
      tagLabel: { id: 'UANG JAJAN PERTAMA', en: 'FIRST ALLOWANCE' },
      title: { id: 'Amplop Uang Jajan Minggu Ini', en: 'Your First Weekly Allowance' },
      body: {
        id: 'Ibu menyerahkan lembaran Rp 30.000 yang masih rapi. "Coba atur sendiri, mau masuk celengan, jajan, atau berbagi sama teman?"',
        en: 'Mom hands you crisp Rp 30,000 bills. "Your call—how much goes to the piggy bank, snacks, or sharing with friends?"',
      },
      speakerId: livingParent?.id,
      speakerName: livingParent?.name ?? 'Ibu',
      speakerExpression: 'happy',
      choices: [
        {
          id: 'open_allowance_slip',
          label: { id: 'Buka Slip Bagi Uang Jajan', en: 'Open Allowance Allocator' },
          previewBadges: ['MINI-GAME', '+DISIPLIN'],
          effects: {
            triggerMiniGame: {
              id: `mg_allow_${age}`,
              kind: 'bucket_allocator',
              title: { id: 'Slip Uang Jajan', en: 'Allowance Allocator' },
              totalAmount: 30_000,
              bucketVariant: 'allowance',
            },
            outcomeText: { id: 'Kamu mulai belajar membagi uang sendiri.', en: 'You take your first lesson in dividing money.' },
          },
        },
      ],
    });
  }

  // AGE 11 — Independence Day Trivia (Mini-Game #2)
  if (age === 11) {
    events.push({
      id: 'ev_17an_trivia',
      cardKind: 'PERSIMPANGAN',
      tagLabel: { id: 'LOMBA 17 AGUSTUS', en: 'AUG 17 CONTEST' },
      title: { id: 'Cerdas Cermat 17-an di Balai RW', en: 'Independence Day Neighborhood Trivia' },
      body: {
        id: 'Bendera plastik merah-putih berkibar di sepanjang gang. Ketua karang taruna memanggil timmu ke panggung cerdas cermat.',
        en: 'Red-and-white pennants flutter across the alley. The youth committee calls your team up for the 17-an trivia round.',
      },
      choices: [
        {
          id: 'join_trivia',
          label: { id: 'Maju ke Panggung Cerdas Cermat (3 Soal)', en: 'Step On Stage for Trivia (3 Questions)' },
          previewBadges: ['MINI-GAME', '+CERDAS', '+Rp'],
          effects: {
            triggerMiniGame: {
              id: 'mg_trivia_17',
              kind: 'trivia_17an',
              title: { id: 'Lomba Cerdas Cermat 17-an', en: 'Independence Day Trivia' },
            },
            outcomeText: { id: 'Lomba dimulai di tengah sorak tetangga.', en: 'The quiz kicks off to neighborhood cheers.' },
          },
        },
        {
          id: 'watch_crowd',
          label: { id: 'Menonton dari Pinggir Lapangan', en: 'Cheer From the Sidelines' },
          previewBadges: ['+BAHAGIA'],
          effects: {
            primary: { happiness: 4 },
            outcomeText: { id: 'Kamu menikmati es potong sambil menyemangati teman-teman.', en: 'You enjoy an ice pop while cheering on your classmates.' },
          },
        },
      ],
    });
  }

  // AGE 12 — Tug of War Timing Bar (Mini-Game #3)
  if (age === 12) {
    events.push({
      id: 'ev_17an_tug',
      cardKind: 'PERSIMPANGAN',
      tagLabel: { id: 'LOMBA 17-AN', en: 'AUG 17 GAMES' },
      title: { id: 'Babak Final Tarik Tambang Gang', en: 'Alleyway Tug-of-War Finals' },
      body: {
        id: 'Tali tambang kasar sudah diikat pita merah di tengah. Kamu berdiri di barisan jangkar belakang menghadapi tim RT sebelah.',
        en: 'A coarse hemp rope with a red ribbon hangs taut. You anchor the back row against the rival block.',
      },
      choices: [
        {
          id: 'play_tug',
          label: { id: 'Tarik Tambang! (Timing Bar 8 Detik)', en: 'Pull the Rope! (8s Timing Bar)' },
          previewBadges: ['MINI-GAME', '+SEHAT', '+Rp 50rb'],
          effects: {
            triggerMiniGame: {
              id: 'mg_tug_12',
              kind: 'tug_of_war',
              title: { id: 'Lomba 17-an · Tarik Tambang', en: 'Aug 17 · Tug of War' },
            },
            outcomeText: { id: 'Peluit wasit berbunyi nyaring!', en: 'The referee’s whistle blasts!' },
          },
        },
      ],
    });
  }

  // AGE 15 — TKA Academic Exam (Mini-Game #4)
  if (age === 15 && state.education.tkaScore === null) {
    events.push({
      id: 'ev_tka_15',
      cardKind: 'PERSIMPANGAN',
      tagLabel: { id: 'SELEKSI SMA · SPMB', en: 'HIGH SCHOOL ENTRANCE' },
      title: { id: 'Tes Kemampuan Akademik (TKA)', en: 'Academic Entrance Exam (TKA)' },
      body: {
        id: 'Nilai TKA hari ini menentukan peluangmu masuk SMA Negeri Unggulan lewat jalur SPMB. Pensil 2B sudah diraut rapi.',
        en: 'Today’s 5-question TKA score determines your public flagship high school eligibility. Your 2B pencil is sharpened.',
      },
      isTurningPoint: true,
      allowGhostEcho: true,
      choices: [
        {
          id: 'take_tka',
          label: { id: 'Kerjakan Lembar TKA (5 Soal)', en: 'Take the TKA Exam Sheet (5 Questions)' },
          previewBadges: ['MINI-GAME', 'BUKA SMA UNGGULAN'],
          effects: {
            triggerMiniGame: {
              id: 'mg_tka_15',
              kind: 'tka_exam',
              title: { id: 'Tes Kemampuan Akademik (TKA)', en: 'Academic Entrance Exam' },
            },
            outcomeText: { id: 'Pengawas membalik jam pasir ujian.', en: 'The proctor starts the exam clock.' },
          },
        },
      ],
    });
  }

  // AGE 17 — KTP + SIM C Theory (Mini-Game #5 -> triggers #6 S-Curve on pass!)
  if (age === 17) {
    events.push({
      id: 'ev_simc_17',
      cardKind: 'PERSIMPANGAN',
      tagLabel: { id: 'USIA 17 · KTP & SIM C', en: 'AGE 17 · ID & LICENSE' },
      title: { id: 'KTP Pertamamu & Ujian SIM C', en: 'First National ID & Motorcycle License' },
      body: {
        id: 'Selamat ulang tahun ke-17! KTP elektronikmu baru saja jadi. Mumpung di kantor polisi, mau langsung ikut Ujian Teori & Praktik SIM C?',
        en: 'Happy 17th birthday! Your national ID card is freshly printed. Ready to take the SIM C motorcycle theory and S-curve track test?',
      },
      isTurningPoint: true,
      allowGhostEcho: true,
      choices: [
        {
          id: 'take_simc',
          label: { id: 'Ikut Ujian Teori SIM C (Lalu Praktik Lintasan S)', en: 'Take SIM C Theory (Then S-Curve Track)' },
          previewBadges: ['MINI-GAME ×2', 'BUKA MOTOR'],
          effects: {
            keepsake: {
              kind: 'ktp',
              title: { id: 'Kartu Tanda Penduduk (KTP)', en: 'National Identity Card (KTP)' },
              subtitle: { id: `${state.name} · Berlaku Seumur Hidup`, en: `${state.name} · Valid for Life` },
              stampText: 'RESMI',
              detailLines: [
                { id: `Lahir tahun ${state.birthYear}`, en: `Born ${state.birthYear}` },
                { id: 'Langkah resmi menjadi warga dewasa.', en: 'Official milestone into adulthood.' },
              ],
            },
            triggerMiniGame: {
              id: 'mg_simc_theory',
              kind: 'sim_theory',
              licenseType: 'simC',
              title: { id: 'Ujian Teori SIM C', en: 'SIM C Traffic Theory Exam' },
            },
            outcomeText: { id: 'KTP tersimpan di dompet; sekarang giliran ruang ujian teori.', en: 'ID card secured; stepping into the theory exam room.' },
          },
        },
        {
          id: 'skip_simc',
          label: { id: 'Simpan KTP Saja Dulu — Ujian SIM Nanti', en: 'Just Keep the ID — Take License Later' },
          previewBadges: ['+KTP'],
          effects: {
            keepsake: {
              kind: 'ktp',
              title: { id: 'Kartu Tanda Penduduk (KTP)', en: 'National Identity Card (KTP)' },
              subtitle: { id: `${state.name} · Berlaku Seumur Hidup`, en: `${state.name} · Valid for Life` },
              stampText: 'RESMI',
              detailLines: [{ id: 'Bisa ikut ujian SIM kapan saja di tab Aktivitas.', en: 'Take SIM exams anytime from Activities.' }],
            },
            outcomeText: { id: 'Kamu menyimpan KTP baru di dompet dengan senyum kecil.', en: 'You slip your brand-new ID card into your wallet.' },
          },
        },
      ],
    });
  }

  // AGE 18 — Campus vs Work Crossroads
  if (age === 18) {
    events.push({
      id: 'ev_crossroads_18',
      cardKind: 'PERSIMPANGAN',
      tagLabel: { id: 'PERSIMPANGAN USIA 18', en: 'AGE 18 CROSSROADS' },
      title: { id: 'Setelah Lulus SMA, Langkah Pertamamu?', en: 'High School Done — What Comes Next?' },
      body: {
        id: 'Baju seragam sudah penuh coretan tanda tangan teman. Di meja makan terbentang tiga jalur: kuliah penuh, kerja langsung, atau ambil jeda untuk usaha kecil.',
        en: 'Your uniform is covered in classmates’ signatures. Three roads sit before you: university, straight to work, or starting small on your own.',
      },
      isTurningPoint: true,
      allowGhostEcho: true,
      choices: [
        {
          id: 'go_uni_snbt',
          label: { id: 'Kuliah S1 di Kampus (Bisa Pilih Jurusan di Tab Aktivitas)', en: 'Enroll in University (Pick Major in Activities)' },
          previewBadges: ['+CERDAS', 'JALUR S1'],
          effects: {
            primary: { smarts: 6, happiness: 3 },
            secondary: { intellect: 8, network: 6 },
            setFlag: { enrolled_uni: true },
            outcomeText: { id: 'Kamu melangkah ke dunia kampus dengan ransel penuh rasa ingin tahu.', en: 'You step into campus life with a backpack full of ambition.' },
            diaryTitle: { id: 'Memulai Kuliah S1', en: 'Started University' },
          },
        },
        {
          id: 'work_early',
          label: { id: 'Langsung Kerja & Kumpulkan Modal (Buka Tab Kerja)', en: 'Start Working Immediately (Open Work Tab)' },
          previewBadges: ['+Rp 3 jt', '+DISIPLIN'],
          effects: {
            cashDelta: 3_000_000,
            secondary: { discipline: 10, network: 5 },
            skillXp: { craft: 40 },
            outcomeText: { id: 'Kamu memilih mencicipi gaji pertama lebih cepat dari teman sebaya.', en: 'You earn your first paycheck earlier than most peers.' },
            diaryTitle: { id: 'Langsung Terjun ke Dunia Kerja', en: 'Entered the Workforce Early' },
          },
        },
        {
          id: 'gap_hustle',
          label: { id: 'Jeda Setahun: Latih Skill & Usaha Sampingan', en: 'Take a Gap Year: Build Skills & Side Hustles' },
          previewBadges: ['+Rp 1,5 jt', '+BISNIS'],
          effects: {
            cashDelta: 1_500_000,
            primary: { stress: -4 },
            skillXp: { business: 60, negotiation: 40 },
            outcomeText: { id: 'Satu tahun yang hening memberimu insting dagang dan arah yang lebih jernih.', en: 'A quiet year sharpens your commercial instincts and clarity.' },
          },
        },
      ],
    });
  }

  // AGE 19 or 34 — War Tiket Mudik (Mini-Game #7)
  if (age === 19 || age === 34) {
    events.push({
      id: `ev_mudik_${age}`,
      cardKind: 'NOTA DANA',
      tagLabel: { id: 'WAR TIKET MUDIK', en: 'HOMECOMING TICKET WAR' },
      title: { id: 'Pukul 00.00 · War Tiket Mudik Lebaran', en: 'Midnight · Homecoming Ticket Rush' },
      body: {
        id: 'Server tiket mulai merah lima menit sebelum tengah malam. Ratusan ribu jari mengincar kursi kereta dan pesawat yang sama.',
        en: 'Booking servers glow red five minutes before midnight. Hundreds of thousands of thumbs race for the same seats.',
      },
      choices: [
        {
          id: 'enter_ticket_war',
          label: { id: 'Masuk Arena War Tiket (Grid 3×3 / Mode Santai)', en: 'Enter Ticket War (Live 3×3 Grid / Relaxed Mode)' },
          previewBadges: ['MINI-GAME', '+BAHAGIA'],
          effects: {
            triggerMiniGame: {
              id: `mg_ticket_${age}`,
              kind: 'ticket_war',
              title: { id: 'Catatan War Tiket Mudik', en: 'Homecoming Ticket War' },
            },
            outcomeText: { id: 'Halaman pemesanan akhirnya terbuka!', en: 'The booking queue finally opens!' },
          },
        },
        {
          id: 'video_call_home',
          label: { id: 'Batal Mudik Tahun Ini · Video Call Panjang', en: 'Skip Travel This Year · Long Video Call' },
          previewBadges: ['HEMAT', '-BAHAGIA'],
          effects: {
            primary: { happiness: -3 },
            bondDeltaRole: { role: 'parent', delta: -3 },
            outcomeText: { id: 'Tabungan aman, meski ruang kos terasa lebih sepi di pagi hari raya.', en: 'Savings stay intact, though the room feels quieter on holiday morning.' },
          },
        },
      ],
    });
  }

  // AGE 21 — University Thesis Defense (Mini-Game #8)
  if (age === 21 && (state.education.tier === 's1' || state.flags.enrolled_uni)) {
    events.push({
      id: 'ev_thesis_21',
      cardKind: 'PERSIMPANGAN',
      tagLabel: { id: 'SIDANG SKRIPSI', en: 'THESIS DEFENSE' },
      title: { id: 'Pintu Ruang Sidang Terbuka', en: 'The Thesis Defense Room Opens' },
      body: {
        id: 'Tiga penguji duduk di balik map skripsi bersampul tebalmu. Satu presentasi lagi sebelum toga dan gelar resmi.',
        en: 'Three examiners sit behind your bound thesis manuscript. One defense stands between you and graduation.',
      },
      isTurningPoint: true,
      choices: [
        {
          id: 'defend_thesis',
          label: { id: 'Masuk Lembar Sidang Skripsi (3 Pertanyaan)', en: 'Begin Thesis Defense (3 Questions)' },
          previewBadges: ['MINI-GAME', 'GELAR S1'],
          effects: {
            triggerMiniGame: {
              id: 'mg_thesis_21',
              kind: 'thesis_defense',
              title: { id: 'Lembar Sidang Skripsi', en: 'Thesis Defense Panel' },
            },
            outcomeText: { id: 'Kamu menarik napas panjang dan menyalakan proyektor.', en: 'You draw a steady breath and advance to slide one.' },
          },
        },
      ],
    });
  }

  // AGE 22 — First Job Recruitment Psychotest (Mini-Game #9) -> leads to Salary Negotiation (#10)
  if (age === 22 && !state.job) {
    events.push({
      id: 'ev_first_job_22',
      cardKind: 'MEMO KANTOR',
      tagLabel: { id: 'REKRUTMEN PERTAMA', en: 'FIRST JOB OFFER' },
      title: { id: 'Undangan Psikotes PT TelNusa (BUMN)', en: 'Recruitment Psychotest Invite · PT TelNusa' },
      body: {
        id: 'Dari dua puluh lamaran yang kamu kirim, akhirnya satu undangan tahap akhir masuk ke kotak suratmu.',
        en: 'Out of twenty applications sent, a final-stage assessment invite finally lands in your inbox.',
      },
      isTurningPoint: true,
      allowGhostEcho: true,
      choices: [
        {
          id: 'take_psychotest',
          label: { id: 'Ikut Psikotes Rekrutmen (3 Soal)', en: 'Take Recruitment Psychotest (3 Questions)' },
          previewBadges: ['MINI-GAME', 'TAWARAN KERJA'],
          effects: {
            triggerMiniGame: {
              id: 'mg_psy_22',
              kind: 'psychotest',
              title: { id: 'Psikotes Rekrutmen', en: 'Recruitment Psychotest' },
              targetJobTrackId: 'bumn',
              targetOrg: 'PT TelNusa Persero',
            },
            outcomeText: { id: 'Lembar psikotes dibuka di layar ruang ujian.', en: 'The recruitment assessment begins.' },
          },
        },
        {
          id: 'browse_own_jobs',
          label: { id: 'Lewati — Saya Pilih Sendiri di Tab Kerja', en: 'Pass — I’ll Pick My Own Track in Work Tab' },
          previewBadges: ['BEBAS PILIH'],
          effects: {
            outcomeText: { id: 'Kamu membuka daftar lowongan lain yang lebih cocok dengan rencanamu.', en: 'You keep your options open across all 16 career tracks.' },
          },
        },
      ],
    });
  }

  // AGE 23 — Financial Literacy Quiz (Mini-Game #11)
  if (age === 23 && !state.certificates.includes('financial_literacy')) {
    events.push({
      id: 'ev_fin_quiz_23',
      cardKind: 'NOTA DANA',
      tagLabel: { id: 'LITERASI KEUANGAN', en: 'FINANCIAL LITERACY' },
      title: { id: 'Teman Mengajak "Titip Dana Cuan Pasti"', en: 'A Friend Pitches a "Guaranteed 25% Fund"' },
      body: {
        id: 'Seorang kenalan lama mengirim tangkapan layar profit fantastis dan menawarkan slot terakhir malam ini. Uji insting finansialmu dulu!',
        en: 'An old acquaintance flashes unbelievable profit screenshots and offers "one last slot tonight." Put your financial instincts to the test!',
      },
      choices: [
        {
          id: 'take_fin_quiz',
          label: { id: 'Uji Kuis Melek Finansial (3 Soal)', en: 'Take Financial Literacy Quiz (3 Questions)' },
          previewBadges: ['MINI-GAME', 'SERTIFIKAT'],
          effects: {
            triggerMiniGame: {
              id: 'mg_fin_23',
              kind: 'financial_quiz',
              title: { id: 'Kuis Melek Finansial', en: 'Financial Literacy & Scam Quiz' },
            },
            outcomeText: { id: 'Kamu mengecek ulang seluruh logika di balik tawaran itu.', en: 'You put every claim under scrutiny.' },
          },
        },
      ],
    });
  }

  // AGE 25 or 54 — Family Group Chat Hoax Checker (Mini-Game #12)
  if (age === 25 || age === 54) {
    events.push({
      id: `ev_hoax_${age}`,
      cardKind: 'PESAN MASUK',
      tagLabel: { id: 'GRUP KABARCHAT KELUARGA', en: 'FAMILY CHAT FACT-CHECK' },
      title: { id: 'Banjir Pesan Forward di Grup Keluarga', en: 'Viral Chain Messages Flood Family Chat' },
      body: {
        id: 'Tiga pesan berantai masuk berturut-turut—ada foto banjir lama, tautan kurir .apk, dan voice note pengobatan ajaib. Bantu keluarga menyaring fakta!',
        en: 'Three chain forwards hit the family chat back-to-back—an old flood photo, a sketchy courier .apk, and a miracle cure voice note.',
      },
      choices: [
        {
          id: 'play_hoax_checker',
          label: { id: 'Buka Cek Fakta Grup KabarChat (3 Pesan)', en: 'Open Family Chat Fact-Checker (3 Messages)' },
          previewBadges: ['MINI-GAME', '+KELUARGA'],
          effects: {
            triggerMiniGame: {
              id: `mg_hoax_${age}`,
              kind: 'hoax_checker',
              title: { id: 'Cek Fakta Grup KabarChat', en: 'Family Chat Hoax Fact-Checker' },
            },
            outcomeText: { id: 'Kamu memeriksa satu per satu pesan berantai di grup.', en: 'You review each viral forward carefully.' },
          },
        },
      ],
    });
  }

  // AGE 26 or 38 — Debug & Deploy SEV-1 Outage (Mini-Game #13)
  if ((age === 26 || age === 38) && state.job) {
    events.push({
      id: `ev_debug_${age}`,
      cardKind: 'MEMO KANTOR',
      tagLabel: { id: 'INSIDEN SEV-1 · KANTOR', en: 'SEV-1 OUTAGE TRIAGE' },
      title: { id: 'Alarm Merah: Sistem Lemot Pas Hari Gajian!', en: 'Red Alert: Payday System Outage!' },
      body: {
        id: 'Pukul 17.40 tepat saat trafik memuncak, dasbor layanan berkedip merah. Kamu punya 14 detik per ronde untuk mengisolasi node yang benar-benar bermasalah.',
        en: 'At 5:40 PM during peak payday traffic, production alerts flash crimson. You have 14 seconds per round to isolate the faulty service node.',
      },
      choices: [
        {
          id: 'run_debug_game',
          label: { id: 'Masuk Ruang Debug & Deploy (14 Detik · 3 Ronde)', en: 'Enter Debug & Deploy Room (14s · 3 Rounds)' },
          previewBadges: ['MINI-GAME', '+BONUS', '+KEAHLIAN'],
          effects: {
            triggerMiniGame: {
              id: `mg_debug_${age}`,
              kind: 'debug_deploy',
              title: { id: 'Debug & Deploy · Insiden SEV-1', en: 'Debug & Deploy · SEV-1 Triage' },
            },
            outcomeText: { id: 'Terminal telemetri terbuka penuh!', en: 'Production telemetry spins up!' },
          },
        },
      ],
    });
  }

  // AGE 29 — LPDP Scholarship Interview (Mini-Game #14)
  if (age === 29 && !state.education.lpdpAwardee && state.education.tier === 's1') {
    events.push({
      id: 'ev_lpdp_29',
      cardKind: 'PERSIMPANGAN',
      tagLabel: { id: 'BEASISWA S2 · LPDP', en: 'GRADUATE SCHOLARSHIP' },
      title: { id: 'Panggilan Wawancara Beasiswa LPDP', en: 'LPDP Scholarship Panel Interview' },
      body: {
        id: 'Esaimu lolos seleksi substansi. Tiga panelis menunggu jawaban jujur soal alasan studi dan rencana kontribusimu saat pulang.',
        en: 'Your essay cleared shortlisting. Three panelists await your sharpest answers on study fit and returning impact.',
      },
      isTurningPoint: true,
      choices: [
        {
          id: 'start_lpdp',
          label: { id: 'Masuk Ruang Wawancara LPDP (3 Pertanyaan)', en: 'Enter LPDP Interview (3 Questions)' },
          previewBadges: ['MINI-GAME', 'S2 GRATIS'],
          effects: {
            triggerMiniGame: {
              id: 'mg_lpdp_29',
              kind: 'lpdp_interview',
              title: { id: 'Wawancara Beasiswa LPDP', en: 'LPDP Scholarship Interview' },
            },
            outcomeText: { id: 'Kamera wawancara menyala—panelis mulai bertanya.', en: 'The interview panel begins.' },
          },
        },
        {
          id: 'skip_lpdp',
          label: { id: 'Fokus Karier & Bisnis di Dalam Negeri Dulu', en: 'Stay Focused on Career & Business Locally' },
          effects: {
            secondary: { discipline: 3 },
            outcomeText: { id: 'Kamu memusatkan tenaga pada proyek yang sedang berjalan.', en: 'You stay focused on building momentum where you are.' },
          },
        },
      ],
    });
  }

  // AGE 31 / 49 / 63 — Harbolnas 11.11 Order Packing Queue Triage (Mini-Game #15)
  if (age === 31 || age === 49 || age === 63) {
    events.push({
      id: `ev_harbolnas_${age}`,
      cardKind: 'NOTA DANA',
      tagLabel: { id: 'HARBOLNAS 11.11', en: 'MEGA SALE RUSH' },
      title: { id: 'Kejar Packing Harbolnas 11.11!', en: '11.11 Mega-Sale Order Packing Rush!' },
      body: {
        id: 'Notifikasi pesanan masuk tanpa henti dari usaha/proyek sampingan! Ikuti aturan prioritas antrean dalam 14 detik agar bonus cair penuh.',
        en: 'Orders flood in non-stop! Follow each dispatch priority rule within 14 seconds to secure the full surge payout.',
      },
      choices: [
        {
          id: 'play_packing',
          label: { id: 'Mulai Kejar Pesanan (14 Detik · 3 Keputusan)', en: 'Start Order Packing Triage (14s · 3 Rounds)' },
          previewBadges: ['MINI-GAME', '+Rp 6 jt'],
          effects: {
            triggerMiniGame: {
              id: `mg_pack_${age}`,
              kind: 'order_packing',
              title: { id: 'Kejar Pesanan · Harbolnas 11.11', en: 'Harbolnas 11.11 Order Triage' },
            },
            outcomeText: { id: 'Lakban siap—meja packing dimulai!', en: 'Tape gun ready—packing rush starts!' },
          },
        },
      ],
    });
  }

  // AGE 39 — Parenting Math Homework Helper (Mini-Game #16)
  if (age === 39 && child) {
    events.push({
      id: 'ev_child_math_39',
      cardKind: 'CATATAN RUMAH',
      tagLabel: { id: 'MEJA BELAJAR ANAK', en: 'HOMEWORK TABLE' },
      title: { id: `PR Matematika ${child.name} Malam Ini`, en: `${child.name}’s Math Homework Tonight` },
      body: {
        id: `${child.name} menggaruk kepala di depan buku kotak-kotak. "Bantuin tiga soal ini dong, besok dikumpulin jam tujuh!"`,
        en: `${child.name} frowns over a graph notebook. "Can you help me with these three math problems before 7 AM tomorrow?"`,
      },
      speakerId: child.id,
      speakerName: child.name,
      speakerExpression: 'worried',
      choices: [
        {
          id: 'help_math',
          label: { id: 'Dampingi Kerjakan PR Matematika (3 Soal)', en: 'Help With Math Homework (3 Problems)' },
          previewBadges: ['MINI-GAME', '+IKATAN ANAK'],
          effects: {
            triggerMiniGame: {
              id: 'mg_math_39',
              kind: 'child_math',
              title: { id: 'PR Matematika Anak', en: 'Math Homework Helper' },
            },
            outcomeText: { id: 'Kamu menarik kursi di sebelah buku tulisnya.', en: 'You pull up a chair beside their notebook.' },
          },
        },
      ],
    });
  }

  // AGE 51 — Cabinet Minister Appointment (if senior PNS Lv 4+ OR high leadership 75+ & network 70+)
  if (
    age === 51 &&
    state.job &&
    !state.job.isMinister &&
    !state.criminalRecordSkck &&
    (state.job.isPns || state.secondary.leadership >= 72 || state.job.level >= 4)
  ) {
    events.push({
      id: 'ev_minister_51',
      cardKind: 'PERSIMPANGAN',
      tagLabel: { id: 'PANGGILAN ISTANA', en: 'CABINET SUMMONS' },
      title: { id: 'Tawaran Amanah: Menteri Komunikasi & Digital', en: 'Cabinet Invitation: Minister of Digital Affairs' },
      body: {
        id: 'Sebuah telepon resmi memintamu hadir sore ini mengenakan kemeja putih. Rekam jejakmu yang bersih membuat namamu diajukan ke kabinet nasional.',
        en: 'An official call invites you to the palace in a crisp white shirt. Your clean track record put your name on the national cabinet shortlist.',
      },
      isTurningPoint: true,
      allowGhostEcho: true,
      choices: [
        {
          id: 'accept_minister',
          label: { id: 'Terima Amanah Sebagai Menteri (Buka Agenda Resmi)', en: 'Accept Cabinet Post (Unlock Official Agenda)' },
          previewBadges: ['MENTERI', 'STEMPEL LANGKA'],
          effects: {
            setFlag: { become_minister: true, ever_minister: true },
            secondary: { leadership: 12, network: 15 },
            primary: { stress: 10, happiness: 8 },
            keepsake: {
              kind: 'surat_tugas',
              title: { id: 'Keputusan Presiden · Pengangkatan Menteri', en: 'Presidential Decree · Cabinet Appointment' },
              subtitle: { id: 'Menteri Komunikasi & Digital RI', en: 'Minister of Communications & Digital' },
              stampText: 'NEGARA',
              detailLines: [{ id: 'Dilantik di Istana Negara dengan sumpah jabatan.', en: 'Sworn in at the State Palace.' }],
            },
            outcomeText: { id: 'Sumpah jabatan diucapkan. Agenda resmi negara kini terbuka di tab Kerja.', en: 'Oath sworn. Official Cabinet Agendas are now open in the Work tab.' },
            diaryTitle: { id: 'Dilantik Menjadi Menteri Kabinet', en: 'Sworn In as Cabinet Minister' },
          },
        },
        {
          id: 'decline_minister',
          label: { id: 'Tolak Secara Halus — Jaga Ketenangan Keluarga', en: 'Decline Gracefully — Guard Family Peace' },
          previewBadges: ['-STRES', '+KELUARGA'],
          effects: {
            primary: { stress: -6, happiness: 6 },
            bondDeltaAll: 6,
            outcomeText: { id: 'Kamu pulang ke meja makan tanpa sirene pengawal, dan tersenyum lega.', en: 'You drive home without sirens and breathe easier.' },
          },
        },
      ],
    });
  }

  // PERIODIC THR ALLOCATOR (Mini-Game #1 variant) at Age 24, 32, 44 if employed
  if ((age === 24 || age === 32 || age === 44) && state.job && events.length < 2) {
    const thrAmount = Math.round(state.job.baseSalary + state.job.allowance);
    events.push({
      id: `ev_thr_${age}`,
      cardKind: 'NOTA DANA',
      tagLabel: { id: 'SLIP BAGI THR', en: 'ANNUAL BONUS (THR)' },
      title: { id: `THR Tahun Ini Cair: ${formatIdr(thrAmount)}!`, en: `Annual THR Bonus Arrived: ${formatIdr(thrAmount)}!` },
      body: {
        id: 'Notifikasi bank masuk menjelang hari raya. Sebelum tergerus belanja impulsif, atur pembagian THR ke Tabungan/Investasi, Orang Tua, dan Healing.',
        en: 'Your holiday bonus just hit your account. Split it deliberately between Savings/Investing, Family, and Treating Yourself.',
      },
      choices: [
        {
          id: 'split_thr',
          label: { id: 'Buka Slip Bagi THR (3 Kantong)', en: 'Open 3-Bucket THR Allocator' },
          previewBadges: ['MINI-GAME', `+${formatIdr(thrAmount)}`],
          effects: {
            triggerMiniGame: {
              id: `mg_thr_${age}`,
              kind: 'bucket_allocator',
              title: { id: 'Slip Bagi THR', en: 'THR Bonus Allocator' },
              totalAmount: thrAmount,
              bucketVariant: 'thr',
            },
            outcomeText: { id: 'Kamu membagi THR dengan kepala dingin.', en: 'You split your bonus intentionally.' },
          },
        },
      ],
    });
  }

  // EMERGENCY BILL ("TAGIHAN MENDADAK") randomly in adulthood (ages 23..68, ~18% chance if no major event)
  if (age >= 23 && age <= 68 && events.length === 0 && rand() < 0.24) {
    const rawBill = Math.round((6 + Math.floor(rand() * 14)) * 1_000_000);
    const discount = state.insurance === 'private' ? 0.95 : state.insurance === 'bpjs' ? 0.75 : 0;
    const finalBill = Math.max(500_000, Math.round(rawBill * (1 - discount)));
    const canPayCash = state.cash >= finalBill;

    events.push({
      id: `ev_bill_${age}`,
      cardKind: 'TAGIHAN MENDADAK',
      tagLabel: { id: 'TAGIHAN MENDADAK', en: 'SUDDEN EMERGENCY BILL' },
      title: {
        id: `Biaya Darurat Medis & Rumah: ${formatIdr(finalBill)}`,
        en: `Sudden Medical & Home Bill: ${formatIdr(finalBill)}`,
      },
      body: {
        id: discount > 0
          ? `Tagihan awal ${formatIdr(rawBill)}, beruntung asuransimu memotong ${Math.round(discount * 100)}% menjadi ${formatIdr(finalBill)}. Pilih cara pembayaranmu.`
          : `Tagihan mendadak ${formatIdr(finalBill)} datang tanpa kompromi (tanpa perlindungan asuransi penuh). Bagaimana cara menyelesaikannya?`,
        en: discount > 0
          ? `Original invoice was ${formatIdr(rawBill)}; your insurance cut ${Math.round(discount * 100)}% down to ${formatIdr(finalBill)}. Choose how to settle it.`
          : `An unexpected ${formatIdr(finalBill)} bill arrives with no full coverage. How will you pay it?`,
      },
      billAmount: finalBill,
      isTurningPoint: true,
      choices: [
        ...(canPayCash
          ? [
              {
                id: 'pay_emergency_cash',
                label: { id: `Bayar dari Dana Darurat / Tunai (${formatIdr(finalBill)})`, en: `Pay from Emergency Cash (${formatIdr(finalBill)})` },
                subtext: { id: 'Lunas hari ini, bebas bunga selamanya.', en: 'Settled cleanly today with zero interest.' },
                previewBadges: ['BEBAS UTANG', '-TUNAI'],
                isEmergencyFund: true,
                effects: {
                  cashDelta: -finalBill,
                  primary: { stress: -2 },
                  secondary: { discipline: 4 },
                  outcomeText: { id: 'Dana darurat menjalankan tugasnya persis saat paling dibutuhkan.', en: 'Your emergency fund did its exact job when it mattered most.' },
                },
              },
            ]
          : []),
        {
          id: 'pay_paylater',
          label: { id: `Cicil via Paylater (+18% bunga/th)`, en: `Split via Paylater (+18% APR)` },
          subtext: { id: 'Napas lega sebentar, tagihan bertambah setiap tahun.', en: 'Short-term relief, adds recurring debt load.' },
          previewBadges: ['PAYLATER', '+STRES'],
          isPaylater: true,
          isReflectiveTrigger: true,
          effects: {
            paylaterDelta: finalBill,
            primary: { stress: 5 },
            outcomeText: { id: 'Tagihan terbayar lewat Paylater—jangan lupa segera lunasi di tab Aset.', en: 'Covered via Paylater—clear it soon in the Assets tab.' },
          },
        },
        {
          id: 'pay_pinjol',
          label: { id: `Ambil Pinjol Kilat (+55% bunga/th · Berisiko Tinggi)`, en: `Take Instant Pinjol Loan (+55% APR · High Risk)` },
          subtext: { id: 'Cair 5 menit, tapi bunga berlipat cepat & membatalkan stempel Tanpa Pinjol.', en: 'Instant cash, brutal compounding interest, forfeits Zero-Pinjol stamp.' },
          previewBadges: ['PINJOL', 'RISIKO BERAT'],
          isPinjol: true,
          isReflectiveTrigger: true,
          effects: {
            pinjolDelta: finalBill,
            primary: { stress: 11, happiness: -5 },
            setFlag: { used_pinjol_age: age },
            outcomeText: { id: 'Uang cair dalam lima menit, sementara pengingat tagihan mulai menghantui.', en: 'Funds land in five minutes, and collection reminders begin.' },
          },
        },
        {
          id: 'negotiate_bill',
          label: { id: 'Nego Cicilan Langsung ke Pihak RS / Keluarga', en: 'Negotiate Direct Payment Plan / Family Aid' },
          requiredSkill: { skill: 'negotiation', level: 2 },
          previewBadges: ['TERBUKA · NEGO LV2'],
          effects: {
            cashDelta: -Math.min(state.cash, Math.round(finalBill * 0.5)),
            paylaterDelta: Math.max(0, Math.round(finalBill * 0.5) - state.cash),
            primary: { stress: 2 },
            outcomeText: { id: 'Negosiasimu memotong biaya administrasi separuh dan tanpa bunga mencekik.', en: 'Your calm negotiation halved the immediate strain without predatory interest.' },
          },
        },
      ],
    });
  }

  // MULTI-YEAR BUTTERFLY ARCS & TRAIT GOLDEN-CHOICE EVENTS (high priority callbacks!)
  if (events.length === 0) {
    const butterflyEv = pickButterflyEventForYear(state, rand);
    if (butterflyEv) {
      events.push(butterflyEv);
    }
  }

  // LIVING BUSINESS & STARTUP SIMULATION EVENTS (strictly when player owns business & age 18+)
  if (events.length === 0 && age >= 18 && state.businesses.length > 0 && rand() < 0.42) {
    const bizEv = pickBusinessEventForYear(state, rand);
    if (bizEv) {
      events.push(bizEv);
    }
  }

  // FAMILY DRAMA, SANDWICH GENERATION & ACTIVE PARENTING EVENTS (strictly live NPCs!)
  if (events.length === 0 && age >= 18 && rand() < 0.44) {
    const famEv = pickFamilyOrParentingEvent(state, rand);
    if (famEv) {
      events.push(famEv);
    }
  }

  // ERA-AUTHENTIC & LIFE-STAGE EVENTS (Toddler 1-5, Child 6-14, 2000s/2010s/2020s/2030s-2050s)
  if (events.length === 0 && age >= 1 && rand() < 0.68) {
    const eraEv = pickEraEventForYear(state, rand);
    if (eraEv) {
      events.push(eraEv);
    }
  }

  // SLICES OF LIFE / MEMORY CALLBACK / MORAL DILEMMAS (fallback when queue is still empty)
  if (events.length === 0 && age >= 18 && age <= 76 && rand() < 0.42) {
    const roll = Math.floor(rand() * 5);
    if (roll === 0 && partner) {
      events.push({
        id: `ev_partner_date_${age}`,
        cardKind: 'PESAN MASUK',
        tagLabel: { id: 'ASMARA', en: 'ROMANCE' },
        title: { id: `Pesan Malam dari ${partner.name}`, en: `Evening Message from ${partner.name}` },
        body: {
          id: `"Minggu ini kita sama-sama sibuk banget. Akhir pekan mau kabur sebentar ke kota sebelah atau masak berdua di rumah aja?"`,
          en: `"We've barely caught our breath all week. Want a quick weekend getaway or a slow home-cooked dinner together?"`,
        },
        speakerId: partner.id,
        speakerName: partner.name,
        speakerTraits: { id: `${partner.traits[0].id} · ${partner.traits[1].id}`, en: `${partner.traits[0].en} · ${partner.traits[1].en}` },
        speakerExpression: 'happy',
        choices: [
          {
            id: 'weekend_trip',
            label: { id: 'Kabur Akhir Pekan (Rp 1,5 jt)', en: 'Take a Weekend Escape (Rp 1.5M)' },
            costCash: 1_500_000,
            previewBadges: ['+IKATAN', '+BAHAGIA'],
            effects: {
              cashDelta: -1_500_000,
              primary: { happiness: 8, stress: -7 },
              bondDeltaRole: { role: 'partner', delta: 10 },
              outcomeText: { id: 'Dua hari tanpa notifikasi kantor menghidupkan kembali percakapan kalian.', en: 'Two offline days bring back the unhurried laughter.' },
              memoryNote: { id: 'Akhir pekan hangat berdua di luar kota.', en: 'Warm weekend escape out of town.' },
            },
          },
          {
            id: 'cook_home',
            label: { id: 'Masak Berdua & Obrolan Panjang di Rumah', en: 'Cook Dinner Together at Home' },
            previewBadges: ['HEMAT', '+IKATAN'],
            effects: {
              primary: { happiness: 5, stress: -5 },
              bondDeltaRole: { role: 'partner', delta: 7 },
              skillXp: { cooking: 25 },
              outcomeText: { id: 'Dapur berantakan, tawa pecah sampai tengah malam, dan dompet tetap tenang.', en: 'Messy kitchen, midnight laughs, calm budget.' },
            },
          },
        ],
      });
    } else if (roll === 1 && livingParent && age >= 21) {
      events.push({
        id: `ev_parent_visit_${age}`,
        cardKind: 'CATATAN RUMAH',
        tagLabel: { id: 'KELUARGA', en: 'FAMILY' },
        title: { id: `${livingParent.name} Menelepon di Hari Minggu`, en: `${livingParent.name} Calls on Sunday Afternoon` },
        body: {
          id: 'Suaranya terdengar pelan di seberang sana—hanya menanyakan kabar makanmu, sambil menyelipkan cerita kecil soal atap teras rumah yang mulai bocor.',
          en: 'Their voice sounds quieter today—asking if you’ve eaten properly, casually mentioning the porch roof needs patching.',
        },
        speakerId: livingParent.id,
        speakerName: livingParent.name,
        speakerExpression: 'worried',
        choices: [
          {
            id: 'send_repair_cash',
            label: { id: 'Kirim Biaya Perbaikan Rp 2,5 jt & Pulang Sebentar', en: 'Send Rp 2.5M for Repairs & Visit' },
            costCash: 2_500_000,
            previewBadges: ['+IKATAN ORTU', '+BAHAGIA'],
            effects: {
              cashDelta: -2_500_000,
              primary: { happiness: 6 },
              bondDeltaRole: { role: 'parent', delta: 12 },
              outcomeText: { id: 'Wajahnya berbinar begitu melihatmu turun di depan pagar membawa martabak hangat.', en: 'Their face lights up as you walk up the gate with warm snacks.' },
              memoryNote: { id: 'Pulang memperbaiki atap teras rumah.', en: 'Came home to fix the porch roof.' },
            },
          },
          {
            id: 'long_call',
            label: { id: 'Temani Mengobrol Satu Jam Penuh di Telepon', en: 'Stay on the Phone for a Full Unhurried Hour' },
            previewBadges: ['+IKATAN'],
            effects: {
              primary: { happiness: 3, stress: -3 },
              bondDeltaRole: { role: 'parent', delta: 6 },
              outcomeText: { id: 'Kadang yang paling dicari orang tua cuma suaramu tanpa tergesa-gesa.', en: 'Sometimes what parents miss most is an unhurried voice.' },
            },
          },
        ],
      });
    } else if (roll === 2 && age >= 22) {
      events.push({
        id: `ev_alumni_reunion_${age}`,
        cardKind: 'PESAN MASUK',
        tagLabel: { id: '! INGAT · GRUP ALUMNI', en: '! REMEMBER · ALUMNI GROUP' },
        title: { id: 'Undangan Reuni & Peluang Kolaborasi', en: 'Alumni Reunion & Unexpected Opening' },
        body: {
          id: 'Grup alumni mendadak ramai setelah bertahun-tahun sepi. Seorang teman lama mengajakmu bertemu—entah sekadar bernostalgia atau membuka pintu proyek baru.',
          en: 'Your long-quiet alumni chat suddenly lights up. An old classmate invites you out—half nostalgia, half potential collaboration.',
        },
        allowGhostEcho: true,
        choices: [
          {
            id: 'attend_reunion',
            label: { id: 'Datang & Perluas Jejaring (Rp 500rb)', en: 'Show Up & Reconnect (Rp 500k)' },
            costCash: 500_000,
            previewBadges: ['+RELASI', '+PESONA'],
            effects: {
              cashDelta: -500_000,
              primary: { happiness: 5 },
              secondary: { network: 8, charm: 4 },
              outcomeText: { id: 'Satu kartu nama yang kamu simpan malam itu kelak membuka pintu tak terduga.', en: 'One contact saved tonight opens quiet doors later.' },
            },
          },
          {
            id: 'rest_home',
            label: { id: 'Pilih Istirahat & Tidur Lebih Awal', en: 'Skip & Catch Up on Deep Rest' },
            previewBadges: ['+SEHAT', '-STRES'],
            effects: {
              primary: { health: 4, stress: -7 },
              outcomeText: { id: 'Kamu mematikan notifikasi grup dan bangun dengan kepala paling jernih bulan ini.', en: 'You mute the chat and wake up clearer than you have all month.' },
            },
          },
        ],
      });
    } else if (roll === 3 && age >= 20) {
      events.push({
        id: `ev_side_opportunity_${age}`,
        cardKind: 'NOTA DANA',
        tagLabel: { id: 'PELUANG KECIL', en: 'SMALL OPPORTUNITY' },
        title: { id: 'Tawaran Proyek Konsultasi Akhir Pekan', en: 'Weekend Advisory Project Offer' },
        body: {
          id: 'Sebuah usaha lokal membutuhkan bantuanmu merapikan operasional selama dua akhir pekan dengan honor Rp 4,5 juta.',
          en: 'A local business asks for your help streamlining operations over two weekends for Rp 4.5M.',
        },
        choices: [
          {
            id: 'take_gig',
            label: { id: 'Ambil Proyek (+Rp 4,5 jt · +Stres)', en: 'Take the Project (+Rp 4.5M · +Stress)' },
            previewBadges: ['+Rp 4,5 jt', '+BISNIS'],
            effects: {
              cashDelta: 4_500_000,
              primary: { stress: 7 },
              skillXp: { business: 35, craft: 25 },
              outcomeText: { id: 'Lelah di hari Senin, tapi saldo tabungan dan portofoliomu ikut tebal.', en: 'Tired on Monday, richer in both savings and track record.' },
            },
          },
          {
            id: 'decline_gig',
            label: { id: 'Tolak Baik-Baik Demi Jaga Energi', en: 'Decline Politely to Guard Burnout' },
            previewBadges: ['-STRES', '+SEHAT'],
            effects: {
              primary: { stress: -5, health: 3 },
              outcomeText: { id: 'Mengetahui kapan berkata tidak ternyata menyelamatkan fokusmu.', en: 'Knowing when to say no kept your week steady.' },
            },
          },
        ],
      });
    } else {
      events.push({
        id: `ev_health_check_${age}`,
        cardKind: 'KARTU SEHAT',
        tagLabel: { id: 'CEK KESEHATAN', en: 'HEALTH CHECK' },
        title: { id: 'Tubuh Memberi Sinyal Istirahat', en: 'Your Body Sends a Quiet Warning' },
        body: {
          id: 'Beberapa minggu terakhir tidurmu tidak pernah tuntas dan bahu terus terasa tegang. Mau langsung periksa menyeluruh atau tunda dulu?',
          en: 'Sleep has been shallow for weeks and tension lingers in your shoulders. Book a thorough checkup or push through?',
        },
        choices: [
          {
            id: 'full_checkup',
            label: { id: 'Medical Check-Up & Perbaiki Pola Tidur (Rp 750rb)', en: 'Full Checkup & Fix Sleep Routine (Rp 750k)' },
            costCash: 750_000,
            previewBadges: ['+SEHAT', '-STRES'],
            effects: {
              cashDelta: -750_000,
              primary: { health: 9, stress: -8 },
              secondary: { discipline: 4 },
              outcomeText: { id: 'Dokter memberi koreksi kecil yang menghindarkanmu dari masalah lebih besar.', en: 'Early course corrections spare you bigger bills down the road.' },
            },
          },
          {
            id: 'push_through',
            label: { id: 'Minum Vitamin Saja & Lanjut Rutinitas', en: 'Pop Vitamins & Keep Grinding' },
            previewBadges: ['HEMAT', '-SEHAT'],
            effects: {
              primary: { health: -4, stress: 4 },
              outcomeText: { id: 'Rasa lelah sempat reda sebentar, tapi tidak benar-benar hilang.', en: 'The fatigue dulls briefly, never quite leaving.' },
            },
          },
        ],
      });
    }
  }

  return events;
}
