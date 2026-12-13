import { LifeEventModalData, LifeState } from '../types';
import { formatIdr } from '../format';

/**
 * Family Drama, Sandwich Generation, Relationship Crossroads & Active Parenting Events.
 * STRICT COHERENCE:
 * - Never references deceased (ALM.) NPCs.
 * - Married/in-law events ONLY fire when a living married partner exists.
 * - Parenting events ONLY fire when a living child in the exact age range exists,
 *   and directly mutate childGrades, childParentingStyle, and childEmergingTraits
 *   so your parenting genuinely shapes your Gen 2 Heir!
 */
export function pickFamilyOrParentingEvent(
  state: LifeState,
  rand: () => number
): LifeEventModalData | null {
  const seen = new Set(state.seenEventIds ?? []);
  const livingParents = state.people.filter((p) => p.role === 'parent' && p.alive);
  const livingSiblings = state.people.filter((p) => p.role === 'sibling' && p.alive);
  const livingPartner = state.people.find((p) => p.role === 'partner' && p.alive);
  const livingChildren = state.people.filter((p) => p.role === 'child' && p.alive);

  const candidates: LifeEventModalData[] = [];

  // =========================================================================
  // 1. ACTIVE PARENTING EVENTS (DIRECTLY SHAPE GEN 2 HEIR TRAITS & STATS!)
  // =========================================================================
  const youngChild = livingChildren.find((c) => c.age >= 5 && c.age <= 11);
  if (youngChild && !seen.has(`fam_child_fair_${youngChild.id}`)) {
    candidates.push({
      id: `fam_child_fair_${youngChild.id}`,
      cardKind: 'CATATAN RUMAH',
      tagLabel: { id: 'POLA ASUH · ANAK', en: 'ACTIVE PARENTING' },
      title: {
        id: `${youngChild.name} Meminta Bantuan Proyek Sains Sekolah`,
        en: `${youngChild.name} Asks for Help With the School Science Fair`,
      },
      body: {
        id: `Jam delapan malam, meja makan penuh kardus bekas dan lem kertas. ${youngChild.name} (usia ${youngChild.age}) tampak ragu karena gunung berapinya miring sebelah.`,
        en: `At 8 PM the dining table is covered in cardboard and glue. ${youngChild.name} (age ${youngChild.age}) looks discouraged as their model tilts sideways.`,
      },
      speakerId: youngChild.id,
      speakerName: youngChild.name,
      speakerExpression: 'worried',
      choices: [
        {
          id: 'parent_warm_coach',
          label: { id: 'Dampingi sabar & biarkan ia mencoba sendiri sampai berhasil', en: 'Sit patiently and coach them to rebuild it themselves' },
          effects: {
            primary: { happiness: 9, stress: 2 },
            bondDeltaRole: { role: 'child', delta: 10 },
            childUpdate: { childId: youngChild.id, gradesDelta: 8, parentingStyle: 'warm', addTrait: 'empathetic' },
            outcomeText: { id: `Mata ${youngChild.name} berbinar saat karyanya tegak berdiri. Cara asuh hangatmu membentuk karakternya.`, en: `${youngChild.name} beams as the model stands tall. Warm coaching shapes their confidence.` },
            memoryNote: { id: 'Ditemani merakit proyek sains sekolah sampai malam.', en: 'Built the school science project together late at night.' },
          },
        },
        {
          id: 'parent_strict_drill',
          label: { id: 'Latih standar tinggi & targetkan juara satu pameran', en: 'Push high standards and drill for first prize' },
          effects: {
            primary: { stress: 4 },
            secondary: { discipline: 4 },
            bondDeltaRole: { role: 'child', delta: -2 },
            childUpdate: { childId: youngChild.id, gradesDelta: 12, parentingStyle: 'strict', addTrait: 'ambitious' },
            outcomeText: { id: `${youngChild.name} menang juara satu dan tumbuh sangat disiplin, walau sempat tegang di meja makan.`, en: `${youngChild.name} wins first place and grows fiercely driven, though dinner felt tense.` },
          },
        },
        {
          id: 'parent_buy_kit',
          label: { id: 'Pesan kit sains rapi Rp 350rb karena jadwal kerjamu padat', en: 'Order a Rp 350k ready-made kit since work is slammed' },
          costCash: 350_000,
          effects: {
            primary: { stress: -2 },
            bondDeltaRole: { role: 'child', delta: -5 },
            childUpdate: { childId: youngChild.id, gradesDelta: 2, parentingStyle: 'absent', addTrait: 'pragmatic' },
            outcomeText: { id: 'Tugasnya selesai cepat, tapi kursimu di ruang makan malam itu terasa kosong.', en: 'The assignment is done fast, yet your chair at the table felt empty.' },
          },
        },
      ],
    });
  }

  const teenChild = livingChildren.find((c) => c.age >= 13 && c.age <= 16);
  if (teenChild && !seen.has(`fam_child_skip_${teenChild.id}`)) {
    candidates.push({
      id: `fam_child_skip_${teenChild.id}`,
      cardKind: 'PESAN MASUK',
      tagLabel: { id: 'TELEPON WALI KELAS', en: 'SCHOOL CALL' },
      title: {
        id: `${teenChild.name} Ketahuan Bolos Dua Jam Pelajaran`,
        en: `${teenChild.name} Caught Skipping Two Afternoon Classes`,
      },
      body: {
        id: `Wali kelas menelepon siang hari: ${teenChild.name} (usia ${teenChild.age}) memilih duduk sendirian di taman belakang sekolah saat jam matematika.`,
        en: `The homeroom teacher calls: ${teenChild.name} (age ${teenChild.age}) sat alone behind the school yard instead of attending math.`,
      },
      speakerId: teenChild.id,
      speakerName: teenChild.name,
      speakerExpression: 'sad',
      isTurningPoint: true,
      choices: [
        {
          id: 'teen_listen',
          label: { id: 'Ajak makan bakso berdua & dengarkan tanpa langsung menghakimi', en: 'Take them out for warm noodles and listen without lecturing' },
          costCash: 120_000,
          effects: {
            primary: { happiness: 6, stress: 2 },
            bondDeltaRole: { role: 'child', delta: 12 },
            childUpdate: { childId: teenChild.id, gradesDelta: 6, parentingStyle: 'warm', addTrait: 'observant' },
            outcomeText: { id: `${teenChild.name} akhirnya curhat soal tekanan pertemanan. Kalian pulang dengan rencana belajar yang sehat.`, en: `${teenChild.name} opens up about peer pressure. You head home with a real plan.` },
            memoryNote: { id: 'Diajak ngobrol jujur dari hati ke hati saat sedang tertekan di sekolah.', en: 'Had an honest heart-to-heart when school felt overwhelming.' },
          },
        },
        {
          id: 'teen_tutor',
          label: { id: 'Daftarkan les privat & buat kontrak jam belajar tegas (Rp 2,4 jt)', en: 'Hire a tutor and set firm study rules (Rp 2.4M)' },
          costCash: 2_400_000,
          effects: {
            primary: { stress: 3 },
            childUpdate: { childId: teenChild.id, gradesDelta: 11, parentingStyle: 'balanced', addTrait: 'pragmatic' },
            outcomeText: { id: 'Nilainya melonjak tajam di semester berikutnya dengan rutinitas yang terukur.', en: 'Grades rebound sharply next semester under steady structure.' },
          },
        },
        {
          id: 'teen_ground',
          label: { id: 'Sita gawai sebulan penuh & beri hukuman disiplin keras', en: 'Confiscate devices for a month with strict grounding' },
          effects: {
            primary: { stress: 5 },
            bondDeltaRole: { role: 'child', delta: -10 },
            childUpdate: { childId: teenChild.id, gradesDelta: 5, parentingStyle: 'strict', addTrait: 'stubborn' },
            outcomeText: { id: `${teenChild.name} kembali masuk kelas, namun pintu kamarnya mulai lebih sering dikunci.`, en: `${teenChild.name} returns to class, though their bedroom door stays shut more often.` },
          },
        },
      ],
    });
  }

  const collegeChild = livingChildren.find((c) => c.age >= 17 && c.age <= 19);
  if (collegeChild && !seen.has(`fam_child_college_${collegeChild.id}`)) {
    candidates.push({
      id: `fam_child_college_${collegeChild.id}`,
      cardKind: 'PERSIMPANGAN',
      tagLabel: { id: 'MASA DEPAN ANAK · GEN 2', en: 'CHILD’S FUTURE · GEN 2' },
      title: {
        id: `Arah Kuliah & Cita-Cita ${collegeChild.name}`,
        en: `${collegeChild.name}’s College Crossroads`,
      },
      body: {
        id: `${collegeChild.name} (usia ${collegeChild.age}) lulus SMA! Ia menanyakan pendapatmu soal jurusan kuliah dan masa depan yang akan dijalaninya.`,
        en: `${collegeChild.name} (age ${collegeChild.age}) is graduating high school and asks for your blessing on college and life direction.`,
      },
      speakerId: collegeChild.id,
      speakerName: collegeChild.name,
      speakerExpression: 'happy',
      isTurningPoint: true,
      choices: [
        {
          id: 'col_fund_dream',
          label: { id: 'Danai penuh kuliah jurusan impiannya (Rp 35 jt)', en: 'Fully fund their dream major (Rp 35M)' },
          costCash: 35_000_000,
          effects: {
            primary: { happiness: 12 },
            bondDeltaRole: { role: 'child', delta: 14 },
            childUpdate: { childId: collegeChild.id, gradesDelta: 10, parentingStyle: 'warm', addTrait: 'risk_taker' },
            outcomeText: { id: `Bekal pendidikan ini akan langsung terbawa bila kelak kamu meneruskan kisah sebagai ${collegeChild.name} (Gen 2)!`, en: `This head start carries directly over if you continue your dynasty as ${collegeChild.name} (Gen 2)!` },
          },
        },
        {
          id: 'col_scholarship',
          label: { id: 'Latih strategi beasiswa & kemandirian finansial bersama', en: 'Coach them on scholarships & financial independence' },
          effects: {
            primary: { happiness: 8, smarts: 3 },
            bondDeltaRole: { role: 'child', delta: 8 },
            childUpdate: { childId: collegeChild.id, gradesDelta: 9, parentingStyle: 'balanced', addTrait: 'calm_under_fire' },
            outcomeText: { id: `${collegeChild.name} lolos seleksi beasiswa dan tumbuh jauh lebih matang.`, en: `${collegeChild.name} earns a scholarship and matures rapidly.` },
          },
        },
      ],
    });
  }

  // =========================================================================
  // 2. SANDWICH GENERATION (STRICTLY LIVING PARENTS & SIBLINGS, AGE 24+)
  // =========================================================================
  const agingParent = livingParents.find((p) => p.age >= 58);
  if (state.age >= 25 && agingParent && !seen.has('fam_sandwich_retire')) {
    candidates.push({
      id: 'fam_sandwich_retire',
      cardKind: 'CATATAN RUMAH',
      tagLabel: { id: 'GENERASI SANDWICH', en: 'SANDWICH GENERATION' },
      title: {
        id: `${agingParent.name} Memasuki Masa Pensiun Tanpa Dana Cukup`,
        en: `${agingParent.name} Retires With Thin Savings`,
      },
      body: {
        id: `Di usia ${agingParent.age}, ${agingParent.name} berhenti bekerja dan mulai khawatir soal biaya obat rutin serta listrik rumah. Kamu sendiri masih memikirkan cicilan dan masa depanmu.`,
        en: `At age ${agingParent.age}, ${agingParent.name} stops working and quietly worries about medicine and household utilities while you juggle your own bills.`,
      },
      speakerId: agingParent.id,
      speakerName: agingParent.name,
      speakerExpression: 'worried',
      isTurningPoint: true,
      allowGhostEcho: true,
      choices: [
        {
          id: 'sand_support',
          label: { id: 'Sisihkan dana pensiun bulanan & bayarkan asuransi Rp 12 jt/th', en: 'Set up monthly parent support & health coverage (Rp 12M)' },
          costCash: 12_000_000,
          effects: {
            primary: { happiness: 9, stress: 5 },
            bondDeltaRole: { role: 'parent', delta: 14 },
            setFlag: { sandwich_supporter: true },
            outcomeText: { id: `${agingParent.name} menggenggam tanganmu lama. Beban dompet terasa, tetapi hatimu tenang.`, en: `${agingParent.name} holds your hand tightly. Finances tighten, yet peace fills your chest.` },
            memoryNote: { id: 'Menanggung biaya pensiun dan kesehatan orang tua dengan tulus.', en: 'Stepped up to fund parents’ retirement and health care.' },
          },
        },
        {
          id: 'sand_family_split',
          label: { id: 'Ajak musyawarah keluarga bagi porsi adil + ajukan BPJS (Rp 4,5 jt)', en: 'Hold a family budget meeting to split costs fairly + BPJS (Rp 4.5M)' },
          costCash: 4_500_000,
          effects: {
            primary: { happiness: 6, stress: 2 },
            secondary: { leadership: 6 },
            skillXp: { negotiation: 45 },
            bondDeltaRole: { role: 'parent', delta: 7 },
            outcomeText: { id: 'Transparansi anggaran membuat semua anggota keluarga ikut bahu-membahu tanpa saling menyalahkan.', en: 'Open numbers bring everyone to share the load fairly without resentment.' },
          },
        },
        {
          id: 'sand_limit',
          label: { id: 'Jelaskan jujur batas kemampuanmu & bantu ubah kamar kosong jadi kos kecil', en: 'Be honest about limits and help turn a spare room into rental income' },
          effects: {
            primary: { smarts: 4, stress: 2 },
            skillXp: { business: 35 },
            bondDeltaRole: { role: 'parent', delta: 4 },
            outcomeText: { id: 'Satu kamar kos di rumah orang tua kini menghasilkan pemasukan mandiri setiap bulan.', en: 'One rented room at home now gives them steady monthly independence.' },
          },
        },
      ],
    });
  }

  const adultSibling = livingSiblings.find((s) => s.age >= 21);
  if (state.age >= 24 && adultSibling && !seen.has('fam_sibling_loan')) {
    const loanAmt = 10_000_000;
    candidates.push({
      id: 'fam_sibling_loan',
      cardKind: 'PESAN MASUK',
      tagLabel: { id: 'KELUARGA INTI', en: 'FAMILY DILEMMA' },
      title: {
        id: `${adultSibling.name} Meminta Pinjaman Modal ${formatIdr(loanAmt)}`,
        en: `${adultSibling.name} Asks for a ${formatIdr(loanAmt)} Business Loan`,
      },
      body: {
        id: `${adultSibling.name} datang membawa rencana usaha minuman kekinian dan meminta pinjaman ${formatIdr(loanAmt)} tanpa jaminan. "Kalau bukan ke kamu, aku mau pinjam ke siapa lagi?"`,
        en: `${adultSibling.name} shows up with a drink-booth pitch asking for ${formatIdr(loanAmt)}. "If I can’t count on family, who else?"`,
      },
      speakerId: adultSibling.id,
      speakerName: adultSibling.name,
      speakerExpression: 'worried',
      choices: [
        {
          id: 'sib_lend_full',
          label: { id: `Pinjamkan ${formatIdr(loanAmt)} dengan perjanjian cicilan tertulis`, en: `Lend ${formatIdr(loanAmt)} with a clear written repayment plan` },
          costCash: loanAmt,
          effects: {
            primary: { stress: 4, happiness: 5 },
            bondDeltaRole: { role: 'sibling', delta: 10 },
            setFlag: { lent_to_sibling: true },
            outcomeText: { id: 'Uang berpindah tangan—kamu berharap usaha saudaramu berjalan lancar dan hubungan tetap hangat.', en: 'Funds transferred—hoping the venture works out without straining family dinners.' },
          },
        },
        {
          id: 'sib_help_small',
          label: { id: 'Beri hibah ikhlas Rp 2,5 jt saja + bantu review hitung-hitungan modal', en: 'Gift Rp 2.5M freely and review their unit economics together' },
          costCash: 2_500_000,
          effects: {
            primary: { happiness: 7, stress: -2 },
            skillXp: { business: 30 },
            bondDeltaRole: { role: 'sibling', delta: 6 },
            outcomeText: { id: 'Tanpa utang piutang yang canggung, hubungan persaudaraan tetap selamat.', en: 'No awkward IOU hanging over holidays—and their math is sharper.' },
          },
        },
        {
          id: 'sib_decline',
          label: { id: 'Tolak halus demi menjaga dana darurat rumah tanggamu sendiri', en: 'Decline gently to protect your own emergency savings' },
          effects: {
            primary: { stress: 3 },
            secondary: { discipline: 6 },
            bondDeltaRole: { role: 'sibling', delta: -6 },
            outcomeText: { id: 'Sempat hening dua pekan, tetapi kamu tahu batasan finansial yang sehat itu perlu.', en: 'Awkward for two weeks, yet healthy financial boundaries matter.' },
          },
        },
      ],
    });
  }

  // =========================================================================
  // 3. RELATIONSHIP DRAMA, IN-LAWS, LDR & NEGLECT CRISIS (STRICTLY LIVING PARTNER!)
  // =========================================================================
  if (livingPartner && livingPartner.bond < 42 && state.age >= 20 && !seen.has('fam_partner_neglect')) {
    candidates.push({
      id: 'fam_partner_neglect',
      cardKind: 'PESAN MASUK',
      tagLabel: { id: 'KRISIS HUBUNGAN', en: 'RELATIONSHIP CROSSROADS' },
      title: {
        id: `${livingPartner.name} Merasa Kalian Makin Asing`,
        en: `${livingPartner.name} Feels You Drifting Apart`,
      },
      body: {
        id: `"Kita serumah tapi kayak dua orang asing yang cuma tukar jadwal," ucap ${livingPartner.name} pelan malam ini. Jika dibiarkan, hubungan ini bisa berakhir.`,
        en: `"We share the same roof yet feel like strangers trading schedules," ${livingPartner.name} says quietly tonight.`,
      },
      speakerId: livingPartner.id,
      speakerName: livingPartner.name,
      speakerExpression: 'sad',
      isTurningPoint: true,
      choices: [
        {
          id: 'rel_counsel',
          label: { id: 'Ikut konseling pasangan & luangkan akhir pekan tanpa ponsel (Rp 2 jt)', en: 'Book couples counseling & an offline weekend (Rp 2M)' },
          costCash: 2_000_000,
          effects: {
            primary: { happiness: 11, stress: -8 },
            bondDeltaRole: { role: 'partner', delta: 22 },
            outcomeText: { id: 'Percakapan paling jujur dalam bertahun-tahun akhirnya mencairkan jarak di antara kalian.', en: 'The most honest conversation in years melts the quiet distance.' },
            memoryNote: { id: 'Berhasil melewati masa krisis lewat konseling & komunikasi jujur.', en: 'Weathered a rough patch through counseling and honesty.' },
          },
        },
        {
          id: 'rel_honest_talk',
          label: { id: 'Duduk bicara sepanjang malam & susun ulang prioritas waktu', en: 'Stay up talking and redesign your weekly priorities' },
          effects: {
            primary: { happiness: 6, stress: -3 },
            bondDeltaRole: { role: 'partner', delta: 12 },
            outcomeText: { id: 'Tidak instan, tapi keduanya sepakat memberi ruang nyata tiap akhir pekan.', en: 'Not an overnight fix, yet both commit to real weekend time.' },
          },
        },
      ],
    });
  }

  if (livingPartner && livingPartner.relationshipStage === 'married' && !seen.has('fam_inlaw_visit')) {
    candidates.push({
      id: 'fam_inlaw_visit',
      cardKind: 'CATATAN RUMAH',
      tagLabel: { id: 'RUMAH TANGGA · MERTUA', en: 'MARRIAGE · IN-LAWS' },
      title: {
        id: 'Kunjungan Keluarga Besar & Ekspektasi Gaya Hidup',
        en: 'In-Laws Visit With Loud Opinions on Your Life',
      },
      body: {
        id: `Di meja makan Minggu siang, keluarga besar ${livingPartner.name} mulai membandingkan ukuran rumah, rencana anak, dan pilihan kariermu dengan sepupu lain.`,
        en: `Over Sunday lunch, ${livingPartner.name}’s extended family starts comparing house sizes, salaries, and life timelines with cousins.`,
      },
      speakerId: livingPartner.id,
      speakerName: livingPartner.name,
      speakerExpression: 'worried',
      choices: [
        {
          id: 'inlaw_united',
          label: { id: 'Jawab hangat namun kompak satu suara dengan pasanganmu', en: 'Respond warmly as a united front with your spouse' },
          effects: {
            primary: { happiness: 9, stress: -4 },
            bondDeltaRole: { role: 'partner', delta: 10 },
            secondary: { charm: 5 },
            outcomeText: { id: `${livingPartner.name} meremas tanganmu di bawah meja. Rumah tangga kalian terasa makin kokoh.`, en: `${livingPartner.name} squeezes your hand under the table. Your marriage feels rock-solid.` },
          },
        },
        {
          id: 'inlaw_treat',
          label: { id: 'Traktir makan siang keluarga besar di restoran favorit (Rp 3,2 jt)', en: 'Host everyone at a lovely family restaurant (Rp 3.2M)' },
          costCash: 3_200_000,
          effects: {
            primary: { happiness: 7, stress: -2 },
            bondDeltaRole: { role: 'partner', delta: 8 },
            secondary: { network: 6 },
            outcomeText: { id: 'Suasana mencair penuh tawa, dan obrolan beralih ke nostalgia masa lalu.', en: 'Tension melts over warm food and old family stories.' },
          },
        },
      ],
    });
  }

  if (livingPartner && state.job && state.age >= 24 && state.age <= 42 && !seen.has('fam_ldr_promo')) {
    candidates.push({
      id: 'fam_ldr_promo',
      cardKind: 'PERSIMPANGAN',
      tagLabel: { id: 'KARIER VS ASMARA', en: 'CAREER VS LOVE' },
      title: {
        id: 'Tawaran Mutasi Promosi di Kota Lain (+Rp 15 Jt Tunjangan)',
        en: 'Promotion Transfer to Another City (+Rp 15M Relocation Bonus)',
      },
      body: {
        id: `Kantor menawarkan penugasan satu tahun di cabang luar kota dengan tunjangan Rp 15 juta, sementara karier ${livingPartner.name} sedang menanjak di kota ini.`,
        en: `Your company offers a one-year leadership rotation out of town with a Rp 15M bonus, while ${livingPartner.name}’s career is peaking right here.`,
      },
      speakerId: livingPartner.id,
      speakerName: livingPartner.name,
      speakerExpression: 'worried',
      choices: [
        {
          id: 'ldr_hybrid',
          label: { id: 'Nego kerja hibrida (pulang tiap 2 pekan) & ambil tunjangan', en: 'Negotiate hybrid fly-back every 2 weeks & take the bonus' },
          effects: {
            cashDelta: 15_000_000,
            primary: { stress: 5 },
            secondary: { leadership: 6 },
            skillXp: { negotiation: 40 },
            bondDeltaRole: { role: 'partner', delta: 4 },
            outcomeText: { id: 'Jadwal tiket kereta padat, tetapi karier dan hubungan sama-sama terjaga.', en: 'Busy train schedules, yet both career and love stay intact.' },
          },
        },
        {
          id: 'ldr_stay',
          label: { id: 'Tolak mutasi demi hadir setiap malam bersama pasangan', en: 'Decline the transfer to stay home every night together' },
          effects: {
            primary: { happiness: 9, stress: -5 },
            bondDeltaRole: { role: 'partner', delta: 12 },
            outcomeText: { id: 'Beberapa jabatan bisa dicari lagi, tapi kebersamaan tahun ini tidak terulang.', en: 'Titles come around again; this year together does not.' },
          },
        },
      ],
    });
  }

  if (candidates.length === 0) return null;
  return candidates[Math.floor(rand() * candidates.length)];
}
