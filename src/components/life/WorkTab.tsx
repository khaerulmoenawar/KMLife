import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowUpRight,
  Briefcase,
  Building2,
  Crown,
  Flame,
  Lock,
  Receipt,
  Sparkles,
  Store,
  TrendingUp,
} from 'lucide-react';
import { Language } from '@/types/story';
import { LifeState } from '@/life/types';
import { useLifeStore } from '@/life/useLifeStore';
import { computePayslip } from '@/life/engine';
import { formatIdr } from '@/life/format';
import {
  AGE_GATES,
  checkCareerExtraPrereq,
  checkCareerMajorMatch,
  getAgeGateStatus,
  insufficientFundsText,
  unlockBadgeText,
} from '@/life/ageGates';
import {
  CAREER_TRACKS,
  getCareerTrackById,
  INDEPENDENT_BUSINESSES,
  MINISTER_AGENDAS,
  SHADY_SHORTCUTS,
  SIDE_HUSTLES,
  WORK_MEMO_TEMPLATES,
} from '@/life/data/careersData';

interface Props {
  life: LifeState;
  lang: Language;
}

export function WorkTab({ life, lang }: Props) {
  const applyForJob = useLifeStore((s) => s.applyForJob);
  const resolveWorkMemo = useLifeStore((s) => s.resolveWorkMemo);
  const askForRaise = useLifeStore((s) => s.askForRaise);
  const resignJob = useLifeStore((s) => s.resignJob);
  const runMinisterAgenda = useLifeStore((s) => s.runMinisterAgenda);
  const runSideHustle = useLifeStore((s) => s.runSideHustle);
  const startIndependentBusiness = useLifeStore((s) => s.startIndependentBusiness);
  const upgradeBusiness = useLifeStore((s) => s.upgradeBusiness);
  const sellBusiness = useLifeStore((s) => s.sellBusiness);
  const attemptShadyShortcut = useLifeStore((s) => s.attemptShadyShortcut);

  const gates = getAgeGateStatus(life.age);
  const [subTab, setSubTab] = useState<'career' | 'jobs' | 'business'>(
    gates.isTeen ? 'business' : 'career'
  );
  const [jobFilter, setJobFilter] = useState<'all' | 'public' | 'corporate' | 'specialist' | 'flexible'>('all');
  const [showShady, setShowShady] = useState(false);
  const [pendingShortcutId, setPendingShortcutId] = useState<string | null>(null);
  const [pauseSec, setPauseSec] = useState(0);

  useEffect(() => {
    if (pauseSec <= 0) return;
    const t = window.setTimeout(() => setPauseSec((s) => Math.max(0, s - 1)), 1000);
    return () => window.clearTimeout(t);
  }, [pauseSec]);

  // =========================================================================
  // STRICT AGE GATE: AGES 0-14 (TODDLER, SD & SMP — NO WORK OR BUSINESSES)
  // =========================================================================
  if (!gates.canStudentHustle) {
    return (
      <div className="space-y-4">
        <section className="rounded-3xl border border-[#E8E4DC] bg-white p-6 text-center space-y-4 shadow-2xs">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FFFBEB] text-[#F59E0B] border border-[#FDE68A]">
            <Lock className="h-6 w-6" />
          </div>
          <div className="space-y-1.5">
            <span className="inline-flex items-center gap-1 rounded-full bg-[#FAF8F5] border border-[#E8E4DC] px-3 py-1 font-mono text-[10px] font-extrabold uppercase text-[#52525B]">
              {lang === 'id' ? `USIA ${life.age} · BELUM SAATNYA BEKERJA` : `AGE ${life.age} · TOO YOUNG TO WORK`}
            </span>
            <h3 className="font-display text-xl font-extrabold text-[#18181B]">
              {gates.isToddler
                ? lang === 'id' ? 'Fokus Tumbuh Besar & Bermain Dulu!' : 'Focus on Growing Up & Playing First!'
                : lang === 'id' ? 'Fokus Sekolah, Ekskul & Pertemanan!' : 'Focus on School, Clubs & Friendships!'}
            </h3>
            <p className="mx-auto max-w-md text-xs leading-relaxed text-[#52525B]">
              {gates.isToddler
                ? lang === 'id'
                  ? 'Balita belum bisa melamar kerja, buka usaha, atau berdagang. Nikmati masa kecilmu di tab Hidup, Aktivitas, dan Orang.'
                  : 'Toddlers cannot work, run side hustles, or start businesses. Focus on growth and family bonding.'
                : lang === 'id'
                ? 'Siswa SD & SMP belum diperbolehkan bekerja penuh atau membuka bisnis. Asah nilai rapor dan bakatmu dulu!'
                : 'Elementary and middle schoolers cannot hold corporate jobs or run businesses yet. Build your grades and habits first!'}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 text-left pt-2">
            <div className="rounded-2xl border border-[#FDE68A] bg-[#FFFBEB]/70 p-3.5">
              <div className="flex items-center justify-between">
                <p className="text-xs font-extrabold text-[#18181B]">
                  {lang === 'id' ? 'Sampingan Pelajar SMA' : 'High School Part-Time Hustles'}
                </p>
                <span className="rounded-md bg-white px-2 py-0.5 font-mono text-[10px] font-bold text-[#B45309]">
                  {unlockBadgeText(AGE_GATES.STUDENT_HUSTLE_MIN, lang)}
                </span>
              </div>
              <p className="mt-1 text-[11px] text-[#78350F]">
                {lang === 'id' ? 'Les privat, jualan snack kelas & komisi poster.' : 'Tutoring, class snacks & poster commissions.'}
              </p>
            </div>
            <div className="rounded-2xl border border-[#E8E4DC] bg-[#FAF8F5] p-3.5">
              <div className="flex items-center justify-between">
                <p className="text-xs font-extrabold text-[#18181B]">
                  {lang === 'id' ? '16 Karier & 9 Bisnis Mandiri' : '16 Careers & 9 Businesses'}
                </p>
                <span className="rounded-md bg-white px-2 py-0.5 font-mono text-[10px] font-bold text-[#52525B]">
                  {unlockBadgeText(AGE_GATES.CAREER_MIN, lang)}
                </span>
              </div>
              <p className="mt-1 text-[11px] text-[#71717A]">
                {lang === 'id' ? 'PNS, BUMN, Startup, Dokter, Pengacara & Startup Founder.' : 'Corporate, Civil Service, Specialists & Startup Exits.'}
              </p>
            </div>
          </div>
        </section>
      </div>
    );
  }

  const payslip = computePayslip(life);
  const memoIdx = life.age % WORK_MEMO_TEMPLATES.length;
  const currentMemo = WORK_MEMO_TEMPLATES[memoIdx];
  const currentTrack = life.job ? getCareerTrackById(life.job.trackId) : null;
  const filteredJobs = CAREER_TRACKS.filter((c) => jobFilter === 'all' || c.category === jobFilter);
  const tierOrder = { none: 0, sd: 1, smp: 2, sma: 3, s1: 4, s2: 5 };

  return (
    <div className="space-y-4">
      {/* 3 Sub-Tabs */}
      <div className="grid grid-cols-3 gap-2 rounded-2xl border border-[#E8E4DC] bg-white p-1.5 shadow-2xs">
        {[
          { id: 'career' as const, icon: Briefcase, label: lang === 'id' ? 'Karierku' : 'My Career', locked: !gates.canFullCareer },
          { id: 'jobs' as const, icon: Building2, label: lang === 'id' ? 'Lowongan' : 'Job Market', locked: !gates.canFullCareer },
          { id: 'business' as const, icon: Store, label: gates.isTeen ? (lang === 'id' ? 'Sampingan' : 'Part-Time') : (lang === 'id' ? 'Usaha' : 'Business'), locked: false },
        ].map((t) => {
          const Icon = t.icon;
          const active = subTab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setSubTab(t.id)}
              className={`flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl py-2.5 text-xs font-bold transition ${
                active ? 'bg-[#18181B] text-white' : 'text-[#52525B] hover:bg-[#FAF8F5]'
              }`}
            >
              {t.locked ? <Lock className="h-3 w-3 opacity-70" /> : <Icon className="h-3.5 w-3.5" />}
              {t.label}
            </button>
          );
        })}
      </div>

      {/* SUB-TAB 1: MY CAREER */}
      {subTab === 'career' && (
        <div className="space-y-4">
          {!gates.canFullCareer ? (
            <section className="rounded-3xl border border-[#E8E4DC] bg-white p-6 text-center space-y-3 shadow-2xs">
              <Lock className="mx-auto h-8 w-8 text-[#F59E0B]" />
              <span className="inline-flex rounded-full bg-[#FFFBEB] border border-[#FDE68A] px-3 py-0.5 font-mono text-[10px] font-bold text-[#B45309]">
                {unlockBadgeText(AGE_GATES.CAREER_MIN, lang)}
              </span>
              <h3 className="font-display text-lg font-extrabold text-[#18181B]">
                {lang === 'id' ? 'Karier Korporat & Instansi Terbuka di Usia 18' : 'Full-Time Careers Unlock at Age 18'}
              </h3>
              <p className="text-xs text-[#52525B]">
                {lang === 'id'
                  ? 'Saat masih SMA (Usia 15–17), kamu sudah bisa mencari uang jajan tambahan lewat Sampingan Pelajar!'
                  : 'While in High School (Age 15–17), earn extra savings through Student Part-Time Hustles!'}
              </p>
              <button
                type="button"
                onClick={() => setSubTab('business')}
                className="min-h-[44px] rounded-xl bg-[#F59E0B] px-5 py-2.5 text-xs font-extrabold text-white"
              >
                {lang === 'id' ? 'Buka Sampingan Pelajar →' : 'Open Student Hustles →'}
              </button>
            </section>
          ) : life.retired ? (
            <section className="rounded-3xl border border-[#FDE68A] bg-[#FFFBEB] p-5 text-center space-y-2">
              <p className="font-mono text-[10px] font-extrabold uppercase tracking-widest text-[#B45309]">
                {lang === 'id' ? 'PURNABAKTI · PENSIUN' : 'RETIRED'}
              </p>
              <h3 className="font-display text-xl font-extrabold tabular-nums text-[#18181B]">
                {lang === 'id'
                  ? `Uang Pensiun: ${formatIdr(life.pensionMonthly)}/bln`
                  : `Monthly Pension: ${formatIdr(life.pensionMonthly)}/mo`}
              </h3>
              <p className="text-xs text-[#52525B]">
                {lang === 'id'
                  ? 'Pagimu kini bebas, tapi kamu tetap bisa menjalankan usaha mandiri di tab Usaha.'
                  : 'Mornings are yours, and you can still run independent businesses in the Business tab.'}
              </p>
              <button
                type="button"
                onClick={() => setSubTab('business')}
                className="mt-2 min-h-[44px] rounded-xl bg-[#D97706] px-4 py-2 text-xs font-bold text-white"
              >
                {lang === 'id' ? 'Buka Tab Usaha →' : 'Open Business Tab →'}
              </button>
            </section>
          ) : !life.job ? (
            <section className="rounded-3xl border border-[#E8E4DC] bg-white p-6 text-center space-y-3 shadow-2xs">
              <Briefcase className="mx-auto h-9 w-9 text-[#A1A1AA]" />
              <h3 className="font-display text-lg font-extrabold text-[#18181B]">
                {lang === 'id' ? 'Belum Bekerja di Instansi / Perusahaan' : 'Currently Unemployed'}
              </h3>
              <p className="text-xs text-[#71717A]">
                {lang === 'id'
                  ? 'Lamar dari 16 jalur karier di tab Lowongan atau bangun usaha mandiri di tab Usaha.'
                  : 'Apply across 16 career tracks in Job Market or start a business.'}
              </p>
              <button
                type="button"
                onClick={() => setSubTab('jobs')}
                className="min-h-[44px] rounded-xl bg-[#18181B] px-5 py-2.5 text-xs font-bold text-white"
              >
                {lang === 'id' ? 'Lihat 16 Lowongan →' : 'Browse 16 Job Tracks →'}
              </button>
            </section>
          ) : (
            <>
              {life.job.isMinister && (
                <section className="rounded-3xl border-2 border-[#FECDD3] bg-gradient-to-br from-white to-[#FFF1F2] p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="flex items-center gap-2 font-display text-sm font-extrabold text-[#BE123C]">
                      <Crown className="h-4 w-4 text-[#F59E0B]" />
                      {lang === 'id' ? 'AGENDA RESMI MENTERI' : 'OFFICIAL CABINET AGENDA'}
                    </h3>
                    <span className="rounded-full bg-white px-2.5 py-0.5 font-mono text-[10px] font-extrabold tabular-nums text-[#BE123C] border border-[#FECDD3]">
                      {lang === 'id' ? 'CITRA PUBLIK' : 'PUBLIC IMAGE'}: {life.job.publicImage}%
                    </span>
                  </div>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {MINISTER_AGENDAS.map((ag) => (
                      <button
                        key={ag.id}
                        type="button"
                        disabled={life.job?.ministerAgendaDoneThisYear}
                        onClick={() => runMinisterAgenda(ag.id)}
                        className="min-h-[56px] rounded-2xl border border-[#FECDD3] bg-white p-3 text-left transition hover:border-[#BE123C] disabled:opacity-45"
                      >
                        <p className="text-xs font-extrabold text-[#18181B]">{ag.name[lang]}</p>
                        <p className="mt-0.5 text-[11px] text-[#52525B]">{ag.description[lang]}</p>
                      </button>
                    ))}
                  </div>
                </section>
              )}

              {!life.job.memoDoneThisYear && (
                <section className="rounded-3xl border border-[#FDE68A] bg-[#FFFBEB] p-4 space-y-3">
                  <p className="font-mono text-[10px] font-extrabold uppercase tracking-wider text-[#B45309]">
                    {lang === 'id' ? 'MEMO KANTOR · TAHUN INI' : 'ANNUAL WORK MEMO'}
                  </p>
                  <h4 className="font-display text-base font-extrabold text-[#18181B]">
                    {currentMemo.title[lang]}
                  </h4>
                  <p className="text-xs leading-relaxed text-[#3F3F46]">{currentMemo.body[lang]}</p>

                  <div className="space-y-2">
                    <button
                      type="button"
                      disabled={life.skills[currentMemo.skillCheck.skill].level < currentMemo.skillCheck.minLevel}
                      onClick={() => resolveWorkMemo(memoIdx, 'skill')}
                      className="flex min-h-[44px] w-full items-center justify-between gap-2 rounded-xl border border-[#A7F3D0] bg-[#ECFDF5] p-3 text-left text-xs font-bold text-[#047857] disabled:opacity-45"
                    >
                      <span>{currentMemo.skillCheck.label[lang]}</span>
                      <span className="shrink-0 rounded bg-white px-1.5 py-0.5 font-mono text-[9px]">
                        LV {currentMemo.skillCheck.minLevel}+
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => resolveWorkMemo(memoIdx, 'reckless')}
                      className="flex min-h-[44px] w-full items-center justify-between gap-2 rounded-xl border border-[#FECDD3] bg-white p-3 text-left text-xs font-bold text-[#BE123C]"
                    >
                      <span>{currentMemo.recklessLabel[lang]}</span>
                      <span className="shrink-0 rounded bg-[#FFF1F2] px-1.5 py-0.5 font-mono text-[9px]">
                        {lang === 'id' ? 'NEKAT' : 'RISKY'}
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => resolveWorkMemo(memoIdx, 'safe')}
                      className="flex min-h-[44px] w-full items-center justify-between gap-2 rounded-xl border border-[#E8E4DC] bg-white p-3 text-left text-xs font-bold text-[#3F3F46]"
                    >
                      <span>{currentMemo.safeLabel[lang]}</span>
                      <span className="shrink-0 rounded bg-[#FAF8F5] px-1.5 py-0.5 font-mono text-[9px]">
                        {lang === 'id' ? 'PASTI' : 'SAFE'}
                      </span>
                    </button>
                  </div>
                </section>
              )}

              {/* Detailed Indonesian Monthly SLIP GAJI */}
              <section className="rounded-3xl border border-[#E8E4DC] bg-white p-4 space-y-3 shadow-2xs">
                <div className="flex items-center justify-between border-b border-dashed border-[#E8E4DC] pb-3">
                  <div>
                    <p className="flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase text-[#71717A]">
                      <Receipt className="h-3.5 w-3.5 text-[#3B82F6]" />
                      {lang === 'id' ? 'SLIP GAJI · BULAN INI' : 'MONTHLY PAYSLIP'} · {life.job.nik}
                    </p>
                    <h3 className="mt-0.5 font-display text-lg font-extrabold text-[#18181B]">
                      {life.job.title[lang]}
                    </h3>
                    <p className="text-xs text-[#52525B]">
                      {life.job.organization} · {lang === 'id' ? `Masa kerja ${life.job.tenureYears} th` : `${life.job.tenureYears} yrs tenure`}
                    </p>
                  </div>
                </div>

                <div className="space-y-1.5 font-mono text-xs tabular-nums">
                  <div className="flex justify-between">
                    <span className="text-[#52525B]">{lang === 'id' ? 'Gaji Pokok' : 'Base Salary'}</span>
                    <span className="font-bold text-[#18181B]">{formatIdr(payslip.baseSalary, false)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#52525B]">{lang === 'id' ? 'Tunjangan' : 'Allowances'}</span>
                    <span className="font-bold text-[#18181B]">{formatIdr(payslip.allowance, false)}</span>
                  </div>
                  <div className="flex justify-between text-[#E11D48]">
                    <span>BPJS Kesehatan (1%)</span>
                    <span>−{formatIdr(payslip.bpjsHealth, false)}</span>
                  </div>
                  <div className="flex justify-between text-[#E11D48]">
                    <span>BPJS TK (3%)</span>
                    <span>−{formatIdr(payslip.bpjsTk, false)}</span>
                  </div>
                  <div className="flex justify-between text-[#E11D48]">
                    <span>PPh 21</span>
                    <span>−{formatIdr(payslip.pph21, false)}</span>
                  </div>
                  <div className="flex justify-between border-t border-dashed border-[#E8E4DC] pt-2 text-sm font-extrabold text-[#047857]">
                    <span>{lang === 'id' ? 'DITERIMA (TAKE-HOME)' : 'NET TAKE-HOME'}</span>
                    <span>{formatIdr(payslip.netMonthly, false)}</span>
                  </div>
                  <div className="flex justify-between text-[11px] text-[#71717A]">
                    <span>{lang === 'id' ? 'Estimasi Sisa Bulanan' : 'Est. Monthly Surplus'}</span>
                    <span className={payslip.monthlySurplus >= 0 ? 'font-bold text-[#059669]' : 'font-bold text-[#E11D48]'}>
                      {payslip.monthlySurplus >= 0 ? '+' : ''}{formatIdr(payslip.monthlySurplus)}
                    </span>
                  </div>
                </div>

                {currentTrack && !life.job.isMinister && (
                  <div className="rounded-2xl bg-[#FAF8F5] p-3">
                    <p className="mb-2 font-mono text-[10px] font-bold uppercase text-[#71717A]">
                      {lang === 'id' ? 'JENJANG KARIER (LEVEL 1–5)' : 'CAREER LADDER (LV 1–5)'}
                    </p>
                    <div className="space-y-1">
                      {currentTrack.ranks.map((rk) => {
                        const isHere = rk.level === life.job?.level;
                        return (
                          <div
                            key={rk.level}
                            className={`flex items-center justify-between rounded-lg px-2.5 py-1 text-[11px] ${
                              isHere ? 'bg-[#18181B] font-bold text-white' : 'text-[#52525B]'
                            }`}
                          >
                            <span>Lv {rk.level} · {rk.title[lang]}</span>
                            <span className="font-mono tabular-nums">{formatIdr(rk.baseSalary)}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                <div className="flex gap-2">
                  <button
                    type="button"
                    disabled={life.job.raiseAskedThisYear || life.job.isMinister}
                    onClick={askForRaise}
                    className="min-h-[44px] flex-1 rounded-xl bg-[#3B82F6] py-2.5 text-xs font-bold text-white hover:bg-[#2563EB] disabled:opacity-40"
                  >
                    {life.job.isMinister
                      ? lang === 'id' ? 'Gaji Diatur Negara' : 'Statutory Pay'
                      : lang === 'id' ? 'Minta Naik Gaji (Nota Nego)' : 'Negotiate Raise'}
                  </button>
                  <button
                    type="button"
                    onClick={resignJob}
                    className="min-h-[44px] rounded-xl border border-[#FECDD3] bg-[#FFF1F2] px-4 py-2.5 text-xs font-bold text-[#BE123C]"
                  >
                    Resign
                  </button>
                </div>
              </section>
            </>
          )}
        </div>
      )}

      {/* SUB-TAB 2: JOB MARKET (Strictly Age 18+ & Real Prerequisites) */}
      {subTab === 'jobs' && (
        <div className="space-y-3">
          {!gates.canFullCareer ? (
            <section className="rounded-3xl border border-[#E8E4DC] bg-white p-6 text-center space-y-2.5">
              <Lock className="mx-auto h-7 w-7 text-[#F59E0B]" />
              <span className="inline-flex rounded-full bg-[#FFFBEB] border border-[#FDE68A] px-3 py-0.5 font-mono text-[10px] font-bold text-[#B45309]">
                {unlockBadgeText(AGE_GATES.CAREER_MIN, lang)}
              </span>
              <p className="text-xs text-[#52525B]">
                {lang === 'id'
                  ? 'Lowongan penuh waktu baru dapat dilamar setelah berusia 18 tahun.'
                  : 'Full-time job listings unlock at Age 18.'}
              </p>
            </section>
          ) : (
            <>
              <div className="flex flex-wrap gap-1.5">
                {(
                  [
                    { id: 'all', idL: 'Semua (16)', enL: 'All (16)' },
                    { id: 'public', idL: 'Publik & BUMN', enL: 'Public & SOE' },
                    { id: 'corporate', idL: 'Korporasi & Startup', enL: 'Corp & Startup' },
                    { id: 'specialist', idL: 'Spesialis', enL: 'Specialists' },
                    { id: 'flexible', idL: 'Tanpa Gelar', enL: 'No Degree' },
                  ] as const
                ).map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setJobFilter(f.id)}
                    className={`min-h-[36px] rounded-xl border px-3 py-1.5 text-xs font-bold ${
                      jobFilter === f.id
                        ? 'border-[#18181B] bg-[#18181B] text-white'
                        : 'border-[#E8E4DC] bg-white text-[#52525B]'
                    }`}
                  >
                    {lang === 'id' ? f.idL : f.enL}
                  </button>
                ))}
              </div>

              <div className="space-y-2.5">
                {filteredJobs.map((track) => {
                  const isCurrent = life.job?.trackId === track.id;
                  const startPay = track.ranks[0].baseSalary + track.ranks[0].allowance;
                  const degreeOk = tierOrder[life.education.tier] >= tierOrder[track.requiresDegree];
                  const majorCheck = checkCareerMajorMatch(life, track.id);
                  const extraCheck = checkCareerExtraPrereq(life, track.id);
                  const engOk = !track.minEnglish || life.secondary.english >= track.minEnglish;
                  const canApply = !isCurrent && !life.retired && degreeOk && majorCheck.ok && extraCheck.ok && engOk;

                  return (
                    <div
                      key={track.id}
                      className="flex items-center justify-between gap-3 rounded-2xl border border-[#E8E4DC] bg-white p-3.5 shadow-2xs"
                    >
                      <div className="min-w-0">
                        <p className="text-xs font-extrabold text-[#18181B]">{track.name[lang]}</p>
                        <p className="text-[11px] text-[#71717A]">{track.defaultOrg}</p>
                        <div className="mt-1.5 flex flex-wrap gap-1.5 font-mono text-[10px] tabular-nums">
                          <span className="rounded bg-[#ECFDF5] px-1.5 py-0.5 font-bold text-[#047857]">
                            {formatIdr(startPay)}/{lang === 'id' ? 'bln' : 'mo'}
                          </span>
                          {track.requiresDegree !== 'none' && (
                            <span className={`rounded px-1.5 py-0.5 font-bold ${degreeOk ? 'bg-[#EFF6FF] text-[#1D4ED8]' : 'bg-[#FFE4E6] text-[#BE123C]'}`}>
                              Min {track.requiresDegree.toUpperCase()}
                            </span>
                          )}
                          {majorCheck.requiredMajorLabel && (
                            <span className={`rounded px-1.5 py-0.5 font-bold ${majorCheck.ok ? 'bg-[#ECFDF5] text-[#047857]' : 'bg-[#FFE4E6] text-[#BE123C]'}`}>
                              {majorCheck.requiredMajorLabel[lang]}
                            </span>
                          )}
                          {!extraCheck.ok && extraCheck.reason && (
                            <span className="rounded bg-[#FFE4E6] px-1.5 py-0.5 font-bold text-[#BE123C]">
                              {extraCheck.reason[lang]}
                            </span>
                          )}
                          {track.minEnglish && (
                            <span className={`rounded px-1.5 py-0.5 font-bold ${engOk ? 'bg-[#F5F3FF] text-[#6D28D9]' : 'bg-[#FFE4E6] text-[#BE123C]'}`}>
                              ENG {track.minEnglish}+
                            </span>
                          )}
                        </div>
                      </div>
                      <button
                        type="button"
                        disabled={!canApply}
                        onClick={() => applyForJob(track.id)}
                        className="min-h-[44px] shrink-0 rounded-xl bg-[#18181B] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#27272A] disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        {isCurrent ? (lang === 'id' ? 'Saat Ini' : 'Current') : lang === 'id' ? 'Lamar' : 'Apply'}
                      </button>
                    </div>
                  );
                })}
              </div>
            </>
          )}
        </div>
      )}

      {/* SUB-TAB 3: SIDE HUSTLES (15+ Student / 18+ Adult), LIVING BUSINESSES (18+), SHADY SHORTCUTS (18+) */}
      {subTab === 'business' && (
        <div className="space-y-4">
          {/* Active Owned Businesses with Level, Reputation, Staff, Upgrade & Startup Exit */}
          {life.businesses.length > 0 && (
            <section className="rounded-3xl border border-[#A7F3D0] bg-[#ECFDF5]/60 p-4 space-y-3">
              <h3 className="flex items-center gap-1.5 font-display text-sm font-extrabold text-[#047857]">
                <TrendingUp className="h-4 w-4" />
                {lang === 'id' ? 'Portofolio Usaha Aktifmu' : 'Your Active Businesses'}
              </h3>
              {life.businesses.map((b) => {
                const netMo = b.monthlyRevenue - b.monthlyExpense;
                const upCost = Math.round(18_000_000 * b.level);
                const val = b.valuation ?? Math.round(Math.max(10_000_000, netMo * 12) * (2.6 + b.level * 0.75));
                const cantAffordUp = life.cash < upCost;
                return (
                  <div key={b.id} className="rounded-2xl border border-[#A7F3D0] bg-white p-3.5 space-y-2.5">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="font-display text-sm font-extrabold text-[#18181B]">
                          {b.name[lang]}{' '}
                          <span className="rounded-md bg-[#ECFDF5] px-1.5 py-0.5 font-mono text-[10px] text-[#047857]">
                            Lv {b.level}/5
                          </span>
                        </p>
                        <p className="mt-0.5 font-mono text-[10px] tabular-nums text-[#52525B]">
                          {lang === 'id' ? 'Reputasi' : 'Rep'} {b.reputation ?? 68}/100 · {b.employees ?? 2} {lang === 'id' ? 'Tim' : 'Staff'} · {lang === 'id' ? 'Valuasi' : 'Valuation'} {formatIdr(val)}
                        </p>
                      </div>
                      <span className="shrink-0 font-mono text-xs font-extrabold tabular-nums text-[#059669]">
                        +{formatIdr(netMo)}/{lang === 'id' ? 'bln' : 'mo'}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        disabled={b.level >= 5 || b.upgradedThisYear || cantAffordUp}
                        onClick={() => upgradeBusiness(b.id)}
                        className="flex min-h-[40px] flex-1 items-center justify-center gap-1 rounded-xl bg-[#10B981] px-3 py-2 text-[11px] font-bold text-white hover:bg-[#059669] disabled:cursor-not-allowed disabled:opacity-45"
                      >
                        <Sparkles className="h-3.5 w-3.5" />
                        {b.level >= 5
                          ? 'MAX LV 5'
                          : b.upgradedThisYear
                          ? lang === 'id' ? 'Ekspansi Tahun Depan' : 'Expanded This Year'
                          : cantAffordUp
                          ? `${insufficientFundsText(lang)} (${formatIdr(upCost)})`
                          : lang === 'id' ? `Ekspansi & Rekrut (${formatIdr(upCost)})` : `Expand & Hire (${formatIdr(upCost)})`}
                      </button>
                      <button
                        type="button"
                        onClick={() => sellBusiness(b.id)}
                        className="flex min-h-[40px] items-center gap-1 rounded-xl border border-[#FDE68A] bg-[#FFFBEB] px-3 py-2 font-mono text-[11px] font-bold text-[#B45309] hover:bg-[#FEF3C7]"
                      >
                        <ArrowUpRight className="h-3.5 w-3.5" />
                        Exit ({formatIdr(val)})
                      </button>
                    </div>
                  </div>
                );
              })}
            </section>
          )}

          {/* Side Hustles (Student-safe 15-17, Adult 18+) */}
          <section className="rounded-3xl border border-[#E8E4DC] bg-white p-4 space-y-2.5 shadow-2xs">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-sm font-extrabold text-[#18181B]">
                {gates.isTeen
                  ? lang === 'id' ? 'Sampingan Pelajar (Usia 15–17)' : 'Student Part-Time Hustles (Age 15–17)'
                  : lang === 'id' ? 'Usaha Sampingan (Maks 10 Ronde/Th)' : 'Side Hustles (Max 10 Rounds/Yr)'}
              </h3>
              <span className="font-mono text-[10px] font-bold tabular-nums text-[#71717A]">
                {life.sideHustleRoundsThisYear}/10
              </span>
            </div>
            {SIDE_HUSTLES.filter((sh) => (gates.isTeen ? sh.studentFriendly : true)).map((sh) => {
              const ageLocked = life.age < sh.minAge;
              const poor = life.cash < sh.capitalPerRound;
              const maxed = life.sideHustleRoundsThisYear >= 10;
              return (
                <div key={sh.id} className="flex items-center justify-between gap-2 rounded-2xl border border-[#F4F1EA] bg-[#FAF8F5] p-3">
                  <div>
                    <p className="text-xs font-bold text-[#18181B]">{sh.name[lang]}</p>
                    <p className="text-[11px] text-[#71717A] tabular-nums">
                      {sh.capitalPerRound === 0
                        ? lang === 'id' ? 'Tanpa Modal' : 'Zero Capital'
                        : `${lang === 'id' ? 'Modal' : 'Capital'} ${formatIdr(sh.capitalPerRound)}`}{' '}
                      → {formatIdr(sh.minPayout)}–{formatIdr(sh.maxPayout)}
                    </p>
                    {poor && (
                      <p className="font-mono text-[10px] font-bold text-[#BE123C]">{insufficientFundsText(lang)}</p>
                    )}
                  </div>
                  <button
                    type="button"
                    disabled={ageLocked || poor || maxed}
                    onClick={() => runSideHustle(sh.id)}
                    className="min-h-[44px] shrink-0 rounded-xl bg-[#F59E0B] px-3.5 py-2 text-xs font-bold text-white disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    {ageLocked ? unlockBadgeText(sh.minAge, lang) : lang === 'id' ? 'Jalan!' : 'Run'}
                  </button>
                </div>
              );
            })}
          </section>

          {/* 9 Independent Businesses (Strictly Age 18+) */}
          <section className="rounded-3xl border border-[#E8E4DC] bg-white p-4 space-y-2.5 shadow-2xs">
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-display text-sm font-extrabold text-[#18181B]">
                {lang === 'id' ? 'Jalur Usaha Mandiri & Startup (9 Pilihan)' : 'Independent Businesses & Startups (9 Tracks)'}
              </h3>
              {!gates.canBusiness && (
                <span className="inline-flex items-center gap-1 rounded-full bg-[#FAF8F5] border border-[#E8E4DC] px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#71717A]">
                  <Lock className="h-3 w-3" />
                  {unlockBadgeText(AGE_GATES.BUSINESS_MIN, lang)}
                </span>
              )}
            </div>
            {!gates.canBusiness ? (
              <p className="text-xs text-[#71717A]">
                {lang === 'id'
                  ? 'Membuka badan usaha, kedai ruko, atau startup digital resmi terbuka saat berusia 18 tahun.'
                  : 'Registering independent businesses & startups unlocks at Age 18.'}
              </p>
            ) : (
              <div className="space-y-2">
                {INDEPENDENT_BUSINESSES.map((biz) => {
                  const owned = life.businesses.some((b) => b.businessId === biz.id);
                  const poor = life.cash < biz.startupCapital;
                  return (
                    <div key={biz.id} className="flex items-center justify-between gap-2 rounded-2xl border border-[#F4F1EA] bg-[#FAF8F5] p-3">
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-[#18181B]">{biz.name[lang]}</p>
                        <p className="text-[11px] text-[#71717A]">{biz.description[lang]}</p>
                        <p className="mt-0.5 font-mono text-[10px] font-bold tabular-nums text-[#059669]">
                          Net +{formatIdr(biz.baseMonthlyRevenue - biz.baseMonthlyExpense)}/bln · {lang === 'id' ? 'Modal' : 'Capital'} {formatIdr(biz.startupCapital)}
                        </p>
                        {!owned && poor && (
                          <p className="font-mono text-[10px] font-bold text-[#BE123C]">{insufficientFundsText(lang)}</p>
                        )}
                      </div>
                      <button
                        type="button"
                        disabled={owned || poor}
                        onClick={() => startIndependentBusiness(biz.id)}
                        className="min-h-[44px] shrink-0 rounded-xl bg-[#18181B] px-3.5 py-2 text-xs font-bold text-white disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        {owned ? (lang === 'id' ? 'Aktif' : 'Owned') : lang === 'id' ? 'Buka' : 'Launch'}
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </section>

          {/* 4 High-Risk Shady Shortcuts (Strictly Age 18+) */}
          {gates.canShadyShortcuts && (
            <section className="rounded-3xl border border-[#FECDD3] bg-[#FFF1F2]/65 p-4 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="flex items-center gap-1.5 font-display text-sm font-extrabold text-[#BE123C]">
                  <Flame className="h-4 w-4" />
                  {lang === 'id' ? 'Jalur Pintas (Risiko Tinggi · SKCK)' : 'Shady Shortcuts (High Legal Risk)'}
                </h3>
                <button
                  type="button"
                  onClick={() => setShowShady((v) => !v)}
                  className="min-h-[36px] rounded-xl border border-[#FECDD3] bg-white px-3 py-1 text-[11px] font-bold text-[#BE123C]"
                >
                  {showShady ? (lang === 'id' ? 'Tutup' : 'Hide') : lang === 'id' ? 'Buka Menu' : 'Reveal'}
                </button>
              </div>

              {showShady && (
                <div className="space-y-2.5">
                  {pendingShortcutId && (
                    <div className="rounded-2xl border-2 border-[#E11D48] bg-white p-3.5 space-y-2">
                      <p className="flex items-center gap-1.5 font-mono text-[11px] font-extrabold text-[#E11D48]">
                        <AlertTriangle className="h-4 w-4" />
                        {lang === 'id' ? 'JEDA REFLEKTIF · YAKIN AMBIL RISIKO HUKUM?' : 'REFLECTIVE PAUSE · ACCEPT LEGAL RISK?'}
                      </p>
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => setPendingShortcutId(null)}
                          className="min-h-[44px] flex-1 rounded-xl border border-[#E8E4DC] bg-[#FAF8F5] py-2 text-xs font-bold text-[#18181B]"
                        >
                          {lang === 'id' ? 'Pikir Ulang' : 'Rethink'}
                        </button>
                        <button
                          type="button"
                          disabled={pauseSec > 0}
                          onClick={() => {
                            attemptShadyShortcut(pendingShortcutId);
                            setPendingShortcutId(null);
                          }}
                          className="min-h-[44px] flex-1 rounded-xl bg-[#E11D48] py-2 text-xs font-bold text-white disabled:opacity-50"
                        >
                          {pauseSec > 0 ? `${pauseSec}s...` : lang === 'id' ? 'Tetap Lanjut →' : 'Proceed →'}
                        </button>
                      </div>
                    </div>
                  )}

                  {SHADY_SHORTCUTS.map((sc) => (
                    <div key={sc.id} className="flex items-center justify-between gap-2 rounded-2xl border border-[#FECDD3] bg-white p-3">
                      <div>
                        <p className="text-xs font-extrabold text-[#18181B]">{sc.name[lang]}</p>
                        <p className="text-[11px] text-[#52525B]">{sc.description[lang]}</p>
                        <p className="mt-0.5 font-mono text-[10px] font-bold tabular-nums text-[#BE123C]">
                          {formatIdr(sc.minPayout)}–{formatIdr(sc.maxPayout)} · {lang === 'id' ? 'Risiko tertangkap' : 'Catch risk'} {sc.catchRiskPct}%
                        </p>
                      </div>
                      <button
                        type="button"
                        disabled={life.shadyShortcutDoneThisYear}
                        onClick={() => {
                          if (life.reflectivePause) {
                            setPendingShortcutId(sc.id);
                            setPauseSec(3);
                          } else {
                            attemptShadyShortcut(sc.id);
                          }
                        }}
                        className="min-h-[44px] shrink-0 rounded-xl bg-[#BE123C] px-3 py-2 text-xs font-bold text-white disabled:opacity-40"
                      >
                        {life.shadyShortcutDoneThisYear ? (lang === 'id' ? 'Sudah Coba' : 'Used') : lang === 'id' ? 'Coba' : 'Try'}
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </section>
          )}
        </div>
      )}
    </div>
  );
}
