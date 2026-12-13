import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  Briefcase,
  Building2,
  Crown,
  Flame,
  Receipt,
  Store,
  TrendingUp,
} from 'lucide-react';
import { Language } from '@/types/story';
import { LifeState } from '@/life/types';
import { useLifeStore } from '@/life/useLifeStore';
import { computePayslip } from '@/life/engine';
import { formatIdr } from '@/life/format';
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
  const attemptShadyShortcut = useLifeStore((s) => s.attemptShadyShortcut);

  const [subTab, setSubTab] = useState<'career' | 'jobs' | 'business'>('career');
  const [jobFilter, setJobFilter] = useState<'all' | 'public' | 'corporate' | 'specialist' | 'flexible'>('all');
  const [showShady, setShowShady] = useState(false);
  const [pendingShortcutId, setPendingShortcutId] = useState<string | null>(null);
  const [pauseSec, setPauseSec] = useState(0);

  useEffect(() => {
    if (pauseSec <= 0) return;
    const t = window.setTimeout(() => setPauseSec((s) => Math.max(0, s - 1)), 1000);
    return () => window.clearTimeout(t);
  }, [pauseSec]);

  const payslip = computePayslip(life);
  const memoIdx = life.age % WORK_MEMO_TEMPLATES.length;
  const currentMemo = WORK_MEMO_TEMPLATES[memoIdx];
  const currentTrack = life.job ? getCareerTrackById(life.job.trackId) : null;

  const filteredJobs = CAREER_TRACKS.filter((c) => jobFilter === 'all' || c.category === jobFilter);

  return (
    <div className="space-y-4">
      {/* 3 Sub-Tabs */}
      <div className="grid grid-cols-3 gap-2 rounded-2xl border border-[#E8E4DC] bg-white p-1.5 shadow-2xs">
        {[
          { id: 'career' as const, icon: Briefcase, label: lang === 'id' ? 'Karierku' : 'My Career' },
          { id: 'jobs' as const, icon: Building2, label: lang === 'id' ? 'Lowongan' : 'Job Market' },
          { id: 'business' as const, icon: Store, label: lang === 'id' ? 'Usaha' : 'Business' },
        ].map((t) => {
          const Icon = t.icon;
          const active = subTab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setSubTab(t.id)}
              className={`flex items-center justify-center gap-1.5 rounded-xl py-2.5 text-xs font-bold transition ${
                active ? 'bg-[#18181B] text-white' : 'text-[#52525B] hover:bg-[#FAF8F5]'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              {t.label}
            </button>
          );
        })}
      </div>

      {/* SUB-TAB 1: MY CAREER */}
      {subTab === 'career' && (
        <div className="space-y-4">
          {life.retired ? (
            <section className="rounded-3xl border border-[#FDE68A] bg-[#FFFBEB] p-5 text-center space-y-2">
              <p className="font-mono text-[10px] font-extrabold uppercase tracking-widest text-[#B45309]">
                {lang === 'id' ? 'PURNABAKTI · PENSIUN' : 'RETIRED'}
              </p>
              <h3 className="font-display text-xl font-extrabold text-[#18181B]">
                {lang === 'id'
                  ? `Uang Pensiun: ${formatIdr(life.pensionMonthly)}/bln`
                  : `Monthly Pension: ${formatIdr(life.pensionMonthly)}/mo`}
              </h3>
              <p className="text-xs text-[#52525B]">
                {lang === 'id'
                  ? 'Pagimu kini bebas, tapi kamu tetap bisa menjalankan usaha mandiri atau proyek konsultan di tab Usaha.'
                  : 'Mornings are yours, and you can still run independent businesses in the Business tab.'}
              </p>
              <button
                type="button"
                onClick={() => setSubTab('business')}
                className="mt-2 rounded-xl bg-[#D97706] px-4 py-2 text-xs font-bold text-white"
              >
                {lang === 'id' ? 'Buka Tab Usaha →' : 'Open Business Tab →'}
              </button>
            </section>
          ) : !life.job ? (
            <section className="rounded-3xl border border-[#E8E4DC] bg-white p-6 text-center space-y-3">
              <Briefcase className="mx-auto h-9 w-9 text-[#A1A1AA]" />
              <h3 className="font-display text-lg font-extrabold text-[#18181B]">
                {life.age < 17
                  ? lang === 'id' ? 'Fokus Sekolah Dulu' : 'Focus on School First'
                  : lang === 'id' ? 'Belum Bekerja di Instansi / Perusahaan' : 'Currently Unemployed'}
              </h3>
              <p className="text-xs text-[#71717A]">
                {life.age < 17
                  ? lang === 'id' ? 'Lowongan pekerjaan resmi mulai terbuka di usia 17 tahun.' : 'Full job listings unlock at age 17.'
                  : lang === 'id' ? 'Lamar dari 16 jalur karier di tab Lowongan atau bangun usaha mandiri.' : 'Apply across 16 career tracks in Job Market or start a business.'}
              </p>
              {life.age >= 17 && (
                <button
                  type="button"
                  onClick={() => setSubTab('jobs')}
                  className="rounded-xl bg-[#18181B] px-5 py-2.5 text-xs font-bold text-white"
                >
                  {lang === 'id' ? 'Lihat 16 Lowongan →' : 'Browse 16 Job Tracks →'}
                </button>
              )}
            </section>
          ) : (
            <>
              {/* Cabinet Minister Exclusive Agenda */}
              {life.job.isMinister && (
                <section className="rounded-3xl border-2 border-[#FECDD3] bg-gradient-to-br from-white to-[#FFF1F2] p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="flex items-center gap-2 font-display text-sm font-extrabold text-[#BE123C]">
                      <Crown className="h-4 w-4 text-[#F59E0B]" />
                      {lang === 'id' ? 'AGENDA RESMI MENTERI' : 'OFFICIAL CABINET AGENDA'}
                    </h3>
                    <span className="rounded-full bg-white px-2.5 py-0.5 font-mono text-[10px] font-extrabold text-[#BE123C] border border-[#FECDD3]">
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
                        className="rounded-2xl border border-[#FECDD3] bg-white p-3 text-left transition hover:border-[#BE123C] disabled:opacity-45"
                      >
                        <p className="text-xs font-extrabold text-[#18181B]">{ag.name[lang]}</p>
                        <p className="mt-0.5 text-[11px] text-[#52525B]">{ag.description[lang]}</p>
                      </button>
                    ))}
                  </div>
                </section>
              )}

              {/* Annual Work MEMO Dilemma */}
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
                      className="flex w-full items-center justify-between gap-2 rounded-xl border border-[#A7F3D0] bg-[#ECFDF5] p-3 text-left text-xs font-bold text-[#047857] disabled:opacity-45"
                    >
                      <span>{currentMemo.skillCheck.label[lang]}</span>
                      <span className="shrink-0 rounded bg-white px-1.5 py-0.5 font-mono text-[9px]">
                        LV {currentMemo.skillCheck.minLevel}+
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => resolveWorkMemo(memoIdx, 'reckless')}
                      className="flex w-full items-center justify-between gap-2 rounded-xl border border-[#FECDD3] bg-white p-3 text-left text-xs font-bold text-[#BE123C]"
                    >
                      <span>{currentMemo.recklessLabel[lang]}</span>
                      <span className="shrink-0 rounded bg-[#FFF1F2] px-1.5 py-0.5 font-mono text-[9px]">
                        {lang === 'id' ? 'NEKAT' : 'RISKY'}
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => resolveWorkMemo(memoIdx, 'safe')}
                      className="flex w-full items-center justify-between gap-2 rounded-xl border border-[#E8E4DC] bg-white p-3 text-left text-xs font-bold text-[#3F3F46]"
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

                <div className="space-y-1.5 font-mono text-xs">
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
                    <span>{lang === 'id' ? 'Estimasi Sisa Bulanan (setelah hidup & cicilan)' : 'Est. Monthly Surplus'}</span>
                    <span className={payslip.monthlySurplus >= 0 ? 'font-bold text-[#059669]' : 'font-bold text-[#E11D48]'}>
                      {payslip.monthlySurplus >= 0 ? '+' : ''}{formatIdr(payslip.monthlySurplus)}
                    </span>
                  </div>
                </div>

                {/* Career Ladder */}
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
                            <span className="font-mono">{formatIdr(rk.baseSalary)}</span>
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
                    className="flex-1 rounded-xl bg-[#3B82F6] py-2.5 text-xs font-bold text-white hover:bg-[#2563EB] disabled:opacity-40"
                  >
                    {life.job.isMinister
                      ? lang === 'id' ? 'Gaji Diatur Negara' : 'Statutory Pay'
                      : lang === 'id' ? 'Minta Naik Gaji (Nota Nego)' : 'Negotiate Raise'}
                  </button>
                  <button
                    type="button"
                    onClick={resignJob}
                    className="rounded-xl border border-[#FECDD3] bg-[#FFF1F2] px-4 py-2.5 text-xs font-bold text-[#BE123C]"
                  >
                    Resign
                  </button>
                </div>
              </section>
            </>
          )}
        </div>
      )}

      {/* SUB-TAB 2: JOB MARKET (16 Tracks) */}
      {subTab === 'jobs' && (
        <div className="space-y-3">
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                { id: 'all', idL: 'Semua (16)', enL: 'All (16)' },
                { id: 'public', idL: 'Publik & BUMN', enL: 'Public & SOE' },
                { id: 'corporate', idL: 'Korporasi & Startup', enL: 'Corp & Startup' },
                { id: 'specialist', idL: 'Spesialis', enL: 'Specialists' },
                { id: 'flexible', idL: 'Tanpa Syarat Gelar', enL: 'No Degree Req' },
              ] as const
            ).map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setJobFilter(f.id)}
                className={`rounded-xl border px-3 py-1.5 text-xs font-bold ${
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
              return (
                <div
                  key={track.id}
                  className="flex items-center justify-between gap-3 rounded-2xl border border-[#E8E4DC] bg-white p-3.5"
                >
                  <div>
                    <p className="text-xs font-extrabold text-[#18181B]">{track.name[lang]}</p>
                    <p className="text-[11px] text-[#71717A]">{track.defaultOrg}</p>
                    <div className="mt-1 flex flex-wrap gap-1.5 font-mono text-[10px]">
                      <span className="rounded bg-[#ECFDF5] px-1.5 py-0.5 font-bold text-[#047857]">
                        {formatIdr(startPay)}/{lang === 'id' ? 'bln' : 'mo'}
                      </span>
                      {track.requiresDegree !== 'none' && (
                        <span className="rounded bg-[#EFF6FF] px-1.5 py-0.5 font-bold text-[#1D4ED8]">
                          Min {track.requiresDegree.toUpperCase()}
                        </span>
                      )}
                      {track.minEnglish && (
                        <span className="rounded bg-[#F5F3FF] px-1.5 py-0.5 font-bold text-[#6D28D9]">
                          ENG {track.minEnglish}+
                        </span>
                      )}
                    </div>
                  </div>
                  <button
                    type="button"
                    disabled={isCurrent || life.age < 17 || life.retired}
                    onClick={() => applyForJob(track.id)}
                    className="shrink-0 rounded-xl bg-[#18181B] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#27272A] disabled:opacity-40"
                  >
                    {isCurrent ? (lang === 'id' ? 'Saat Ini' : 'Current') : lang === 'id' ? 'Lamar' : 'Apply'}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* SUB-TAB 3: BUSINESS, SIDE HUSTLES & SHADY SHORTCUTS */}
      {subTab === 'business' && (
        <div className="space-y-4">
          {/* Active Owned Businesses */}
          {life.businesses.length > 0 && (
            <section className="rounded-3xl border border-[#A7F3D0] bg-[#ECFDF5]/60 p-4 space-y-2">
              <h3 className="flex items-center gap-1.5 font-display text-sm font-extrabold text-[#047857]">
                <TrendingUp className="h-4 w-4" />
                {lang === 'id' ? 'Usaha Aktifmu' : 'Your Active Businesses'}
              </h3>
              {life.businesses.map((b) => (
                <div key={b.id} className="flex items-center justify-between rounded-xl bg-white px-3 py-2 text-xs">
                  <span className="font-bold text-[#18181B]">{b.name[lang]}</span>
                  <span className="font-mono font-extrabold text-[#059669]">
                    +{formatIdr(b.monthlyRevenue - b.monthlyExpense)}/bln
                  </span>
                </div>
              ))}
            </section>
          )}

          {/* 3 Side Hustles */}
          <section className="rounded-3xl border border-[#E8E4DC] bg-white p-4 space-y-2.5">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-sm font-extrabold text-[#18181B]">
                {lang === 'id' ? 'Usaha Sampingan (Maks 10 Ronde/Th)' : 'Side Hustles (Max 10 Rounds/Yr)'}
              </h3>
              <span className="font-mono text-[10px] font-bold text-[#71717A]">
                {life.sideHustleRoundsThisYear}/10
              </span>
            </div>
            {SIDE_HUSTLES.map((sh) => (
              <div key={sh.id} className="flex items-center justify-between gap-2 rounded-2xl border border-[#F4F1EA] bg-[#FAF8F5] p-3">
                <div>
                  <p className="text-xs font-bold text-[#18181B]">{sh.name[lang]}</p>
                  <p className="text-[11px] text-[#71717A]">
                    {lang === 'id' ? 'Modal' : 'Cost'} {formatIdr(sh.capitalPerRound)} → {formatIdr(sh.minPayout)}–{formatIdr(sh.maxPayout)}
                  </p>
                </div>
                <button
                  type="button"
                  disabled={life.sideHustleRoundsThisYear >= 10}
                  onClick={() => runSideHustle(sh.id)}
                  className="shrink-0 rounded-xl bg-[#F59E0B] px-3 py-2 text-xs font-bold text-white disabled:opacity-40"
                >
                  {lang === 'id' ? 'Jalan!' : 'Run'}
                </button>
              </div>
            ))}
          </section>

          {/* 9 Independent Businesses */}
          <section className="rounded-3xl border border-[#E8E4DC] bg-white p-4 space-y-2.5">
            <h3 className="font-display text-sm font-extrabold text-[#18181B]">
              {lang === 'id' ? 'Jalur Usaha Mandiri (9 Pilihan)' : 'Independent Businesses (9 Tracks)'}
            </h3>
            <div className="space-y-2">
              {INDEPENDENT_BUSINESSES.map((biz) => {
                const owned = life.businesses.some((b) => b.businessId === biz.id);
                return (
                  <div key={biz.id} className="flex items-center justify-between gap-2 rounded-2xl border border-[#F4F1EA] bg-[#FAF8F5] p-3">
                    <div>
                      <p className="text-xs font-bold text-[#18181B]">{biz.name[lang]}</p>
                      <p className="text-[11px] text-[#71717A]">{biz.description[lang]}</p>
                      <p className="mt-0.5 font-mono text-[10px] font-bold text-[#059669]">
                        Net +{formatIdr(biz.baseMonthlyRevenue - biz.baseMonthlyExpense)}/bln · {lang === 'id' ? 'Modal' : 'Capital'} {formatIdr(biz.startupCapital)}
                      </p>
                    </div>
                    <button
                      type="button"
                      disabled={owned}
                      onClick={() => startIndependentBusiness(biz.id)}
                      className="shrink-0 rounded-xl bg-[#18181B] px-3 py-2 text-xs font-bold text-white disabled:opacity-40"
                    >
                      {owned ? (lang === 'id' ? 'Aktif' : 'Owned') : lang === 'id' ? 'Buka' : 'Launch'}
                    </button>
                  </div>
                );
              })}
            </div>
          </section>

          {/* 4 High-Risk Shady Shortcuts */}
          <section className="rounded-3xl border border-[#FECDD3] bg-[#FFF1F2]/65 p-4 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="flex items-center gap-1.5 font-display text-sm font-extrabold text-[#BE123C]">
                <Flame className="h-4 w-4" />
                {lang === 'id' ? 'Jalur Pintas (Risiko Tinggi · SKCK)' : 'Shady Shortcuts (High Legal Risk)'}
              </h3>
              <button
                type="button"
                onClick={() => setShowShady((v) => !v)}
                className="rounded-xl border border-[#FECDD3] bg-white px-3 py-1 text-[11px] font-bold text-[#BE123C]"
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
                        className="flex-1 rounded-xl border border-[#E8E4DC] bg-[#FAF8F5] py-2 text-xs font-bold text-[#18181B]"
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
                        className="flex-1 rounded-xl bg-[#E11D48] py-2 text-xs font-bold text-white disabled:opacity-50"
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
                      <p className="mt-0.5 font-mono text-[10px] font-bold text-[#BE123C]">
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
                      className="shrink-0 rounded-xl bg-[#BE123C] px-3 py-2 text-xs font-bold text-white disabled:opacity-40"
                    >
                      {life.shadyShortcutDoneThisYear ? (lang === 'id' ? 'Sudah Coba' : 'Used') : lang === 'id' ? 'Coba' : 'Try'}
                    </button>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      )}
    </div>
  );
}
