import { useState } from 'react';
import {
  Activity,
  Award,
  Baby,
  BookOpen,
  CalendarClock,
  Car,
  Dumbbell,
  GraduationCap,
  HeartPulse,
  Lock,
  Shield,
  Sparkles,
} from 'lucide-react';
import { Language } from '@/types/story';
import { LifeState, SkillKey } from '@/life/types';
import { useLifeStore } from '@/life/useLifeStore';
import {
  CAMPUS_OPTIONS,
  CHILD_ACTIVITIES,
  EKSKUL_OPTIONS,
  INSURANCE_TIERS,
  LIFESTYLE_ACTIONS,
  PRO_CERTIFICATIONS,
  SMA_OPTIONS,
  SPORTS_CATALOG,
  TODDLER_ACTIVITIES,
  UNIVERSITY_MAJORS,
  WEEKLY_COURSES,
} from '@/life/data/activitiesData';
import {
  AGE_GATES,
  getAgeGateStatus,
  insufficientFundsText,
  unlockBadgeText,
} from '@/life/ageGates';
import { formatIdr } from '@/life/format';

interface Props {
  life: LifeState;
  lang: Language;
}

const SKILL_LABELS: Record<SkillKey, { id: string; en: string }> = {
  leadership: { id: 'Memimpin', en: 'Leadership' },
  cooking: { id: 'Masak', en: 'Cooking' },
  business: { id: 'Bisnis', en: 'Business' },
  negotiation: { id: 'Negosiasi', en: 'Negotiation' },
  craft: { id: 'Keahlian Kerja', en: 'Work Craft' },
};

export function ActivitiesTab({ life, lang }: Props) {
  const doEarlyStageActivity = useLifeStore((s) => s.doEarlyStageActivity);
  const chooseSchool = useLifeStore((s) => s.chooseSchool);
  const chooseEkskul = useLifeStore((s) => s.chooseEkskul);
  const enrollS2 = useLifeStore((s) => s.enrollS2);
  const updateWeeklySchedule = useLifeStore((s) => s.updateWeeklySchedule);
  const startSimExam = useLifeStore((s) => s.startSimExam);
  const startProCertExam = useLifeStore((s) => s.startProCertExam);
  const doSport = useLifeStore((s) => s.doSport);
  const doLifestyleAction = useLifeStore((s) => s.doLifestyleAction);
  const setInsurance = useLifeStore((s) => s.setInsurance);
  const visitClinic = useLifeStore((s) => s.visitClinic);

  const [subTab, setSubTab] = useState<'schedule' | 'lifestyle' | 'health'>('schedule');
  const [lifestyleCat, setLifestyleCat] = useState<
    'sport' | 'hobby' | 'entertainment' | 'social_media' | 'vacation'
  >('sport');
  const [selectedMajor, setSelectedMajor] = useState<string>(life.education.majorId ?? 'cs');

  const gates = getAgeGateStatus(life.age);
  const totalWeeklyHrs =
    life.schedule.courses + life.schedule.friends + life.schedule.sleep + life.schedule.sideHustle;

  const adjustHrs = (field: 'courses' | 'friends' | 'sleep' | 'sideHustle', delta: number) => {
    const nextVal = Math.max(0, Math.min(24, life.schedule[field] + delta));
    const nextTotal = totalWeeklyHrs - life.schedule[field] + nextVal;
    if (nextTotal > 38) return;
    updateWeeklySchedule({ ...life.schedule, [field]: nextVal });
  };

  const activeInsDef = INSURANCE_TIERS.find((t) => t.id === life.insurance) ?? INSURANCE_TIERS[1];
  const clinicFee = life.age < AGE_GATES.ADULT_MIN ? 0 : activeInsDef.clinicCost;
  const canAffordClinic = life.cash >= clinicFee;
  const canAffordS2 = life.cash >= 22_000_000;

  return (
    <div className="space-y-4">
      {/* 3 Sub-Tabs */}
      <div className="grid grid-cols-3 gap-2 rounded-2xl border border-[#E8E4DC] bg-white p-1.5 shadow-2xs">
        {[
          {
            id: 'schedule' as const,
            icon: CalendarClock,
            label: gates.isToddler
              ? lang === 'id'
                ? 'Tumbuh'
                : 'Growth'
              : lang === 'id'
              ? 'Jadwal'
              : 'Schedule',
          },
          { id: 'lifestyle' as const, icon: Sparkles, label: lang === 'id' ? 'Gaya Hidup' : 'Lifestyle' },
          { id: 'health' as const, icon: HeartPulse, label: lang === 'id' ? 'Kesehatan' : 'Health' },
        ].map((t) => {
          const Icon = t.icon;
          const active = subTab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setSubTab(t.id)}
              className={`flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl py-2.5 text-xs font-bold transition ${
                active ? 'bg-[#18181B] text-white shadow-2xs' : 'text-[#52525B] hover:bg-[#FAF8F5]'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              {t.label}
            </button>
          );
        })}
      </div>

      {/* SUB-TAB 1: SCHEDULE & EDUCATION */}
      {subTab === 'schedule' && (
        <div className="space-y-4">
          {/* EARLY CHILDHOOD PLAYGROUND (Ages 0–5) */}
          {gates.isToddler && (
            <section className="rounded-3xl border-[1.5px] border-[#FDE68A] bg-[#FFFBEB]/75 p-4 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h3 className="flex items-center gap-2 font-display text-sm font-extrabold text-[#B45309]">
                  <Baby className="h-4 w-4" />
                  {lang === 'id' ? 'Tumbuh Kembang Balita (Usia 0–5)' : 'Early Childhood Play (Ages 0–5)'}
                </h3>
                <span className="rounded-lg bg-white px-2 py-0.5 font-mono text-[10px] font-bold text-[#B45309]">
                  {life.toddlerActivityDoneThisYear
                    ? lang === 'id'
                      ? 'SELESAI TH INI'
                      : 'DONE THIS YR'
                    : lang === 'id'
                    ? '1× / TAHUN'
                    : '1× / YEAR'}
                </span>
              </div>
              <p className="text-xs text-[#78350F]">
                {lang === 'id'
                  ? 'Masa kecil adalah fondasi utama kesehatan, kecerdasan awal, dan kehangatan keluarga. Jadwal sekolah terbuka di usia 6.'
                  : 'Early childhood builds your foundation of health, curiosity, and family warmth. School opens at age 6.'}
              </p>
              <div className="space-y-2">
                {TODDLER_ACTIVITIES.map((act) => (
                  <div
                    key={act.id}
                    className="flex items-center justify-between gap-3 rounded-2xl border border-[#FDE68A] bg-white p-3.5"
                  >
                    <div>
                      <p className="text-xs font-extrabold text-[#18181B]">{act.name[lang]}</p>
                      <p className="mt-0.5 text-[11px] text-[#52525B]">{act.note[lang]}</p>
                    </div>
                    <button
                      type="button"
                      disabled={life.toddlerActivityDoneThisYear}
                      onClick={() => doEarlyStageActivity(act.id)}
                      className="min-h-[44px] shrink-0 rounded-xl bg-[#F59E0B] px-3.5 py-2 text-xs font-extrabold text-white transition hover:bg-[#D97706] disabled:opacity-40"
                    >
                      {life.toddlerActivityDoneThisYear
                        ? lang === 'id'
                          ? 'Selesai'
                          : 'Done'
                        : lang === 'id'
                        ? 'Main'
                        : 'Play'}
                    </button>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* ELEMENTARY & MIDDLE SCHOOL ACTIVITIES (Ages 6–14) */}
          {gates.isChild && (
            <section className="rounded-3xl border-[1.5px] border-[#A7F3D0] bg-[#ECFDF5]/60 p-4 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h3 className="flex items-center gap-2 font-display text-sm font-extrabold text-[#047857]">
                  <Sparkles className="h-4 w-4" />
                  {lang === 'id' ? 'Aktivitas Masa Sekolah (Usia 6–14)' : 'Childhood Activities (Ages 6–14)'}
                </h3>
                <span className="rounded-lg bg-white px-2 py-0.5 font-mono text-[10px] font-bold text-[#047857]">
                  {life.toddlerActivityDoneThisYear
                    ? lang === 'id'
                      ? 'SELESAI TH INI'
                      : 'DONE THIS YR'
                    : lang === 'id'
                    ? '1× / TAHUN'
                    : '1× / YEAR'}
                </span>
              </div>
              <div className="space-y-2">
                {CHILD_ACTIVITIES.map((act) => {
                  const cost = act.cost ?? 0;
                  const canAfford = life.cash >= cost;
                  return (
                    <div
                      key={act.id}
                      className="flex items-center justify-between gap-3 rounded-2xl border border-[#A7F3D0] bg-white p-3.5"
                    >
                      <div>
                        <p className="text-xs font-extrabold text-[#18181B]">{act.name[lang]}</p>
                        <p className="mt-0.5 text-[11px] text-[#52525B]">{act.note[lang]}</p>
                      </div>
                      <button
                        type="button"
                        disabled={life.toddlerActivityDoneThisYear || !canAfford}
                        onClick={() => doEarlyStageActivity(act.id)}
                        className="min-h-[44px] shrink-0 rounded-xl bg-[#10B981] px-3.5 py-2 text-xs font-extrabold text-white transition hover:bg-[#059669] disabled:opacity-45 tabular-nums"
                      >
                        {!canAfford
                          ? insufficientFundsText(lang)
                          : cost > 0
                          ? formatIdr(cost)
                          : lang === 'id'
                          ? 'Lakukan'
                          : 'Do'}
                      </button>
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {/* High School Admissions (Ages 15–17) */}
          {life.age >= 15 &&
            life.age <= 17 &&
            (life.education.tier !== 'sma' || (life.age === 15 && !life.flags.spmb_chosen)) && (
              <section className="rounded-3xl border border-[#BFDBFE] bg-[#EFF6FF]/60 p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="flex items-center gap-2 font-display text-sm font-extrabold text-[#1D4ED8]">
                    <GraduationCap className="h-4 w-4" />
                    {lang === 'id' ? 'Formulir SPMB · Pilih SMA' : 'High School Admissions'}
                  </h3>
                  {life.education.tkaScore !== null && (
                    <span className="rounded-lg bg-white px-2 py-0.5 font-mono text-[10px] font-bold text-[#1D4ED8] tabular-nums">
                      TKA {life.education.tkaScore}
                    </span>
                  )}
                </div>
                <div className="space-y-2">
                  {SMA_OPTIONS.map((opt) => {
                    const needsMoney = opt.annualTuition > 2_000_000;
                    const canAfford = !needsMoney || life.cash >= opt.annualTuition;
                    const tkaBlocked = Boolean(
                      opt.minTka && life.education.tkaScore !== null && life.education.tkaScore < opt.minTka
                    );
                    return (
                      <div
                        key={opt.id}
                        className="flex items-center justify-between gap-2 rounded-2xl border border-[#BFDBFE] bg-white p-3"
                      >
                        <div>
                          <p className="text-xs font-bold text-[#18181B]">{opt.name[lang]}</p>
                          <p className="font-mono text-[10px] text-[#71717A] tabular-nums">
                            {formatIdr(opt.annualTuition)}/th {opt.minTka ? `· Min TKA ${opt.minTka}` : ''}
                          </p>
                        </div>
                        <button
                          type="button"
                          disabled={!canAfford || tkaBlocked}
                          onClick={() => chooseSchool(opt.id, 'sma')}
                          className="min-h-[44px] shrink-0 rounded-xl bg-[#3B82F6] px-3.5 py-2 text-xs font-bold text-white disabled:opacity-45"
                        >
                          {!canAfford
                            ? insufficientFundsText(lang)
                            : tkaBlocked
                            ? `TKA < ${opt.minTka}`
                            : lang === 'id'
                            ? 'Daftar'
                            : 'Enroll'}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </section>
            )}

          {/* University Admissions (Ages 18–24) */}
          {life.age >= 18 && life.age <= 24 && life.education.tier !== 's1' && life.education.tier !== 's2' && (
            <section className="rounded-3xl border border-[#DDD6FE] bg-[#F5F3FF]/70 p-4 space-y-3">
              <h3 className="flex items-center gap-2 font-display text-sm font-extrabold text-[#6D28D9]">
                <GraduationCap className="h-4 w-4" />
                {lang === 'id' ? 'Formulir Kampus · Pilih Jurusan & Universitas' : 'University Admissions'}
              </h3>
              <p className="text-[11px] text-[#52525B]">
                {lang === 'id'
                  ? 'Jurusan kuliah menentukan akses karier spesialis (Hukum → Pengacara, Kedokteran/Farmasi → Dokter Gigi/Apoteker, Desain/Teknik → Arsitek, dll.).'
                  : 'Your university major unlocks specialist tracks (Law → Lawyer, Dentistry/Pharmacy → Dentist/Pharmacist, Design/Eng → Architect, etc.).'}
              </p>
              <select
                value={selectedMajor}
                onChange={(e) => setSelectedMajor(e.target.value)}
                className="min-h-[44px] w-full rounded-xl border border-[#DDD6FE] bg-white px-3 py-2 text-xs font-bold text-[#18181B]"
              >
                {UNIVERSITY_MAJORS.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.name[lang]} ({m.degreeSuffix})
                  </option>
                ))}
              </select>
              <div className="space-y-2">
                {CAMPUS_OPTIONS.map((opt) => {
                  const canAfford = opt.annualTuition <= 10_000_000 || life.cash >= opt.annualTuition;
                  const smartsLow = Boolean(opt.minSmarts && life.primary.smarts < opt.minSmarts);
                  const engLow = Boolean(opt.minEnglish && life.secondary.english < opt.minEnglish);
                  return (
                    <div
                      key={opt.id}
                      className="flex items-center justify-between gap-2 rounded-2xl border border-[#DDD6FE] bg-white p-3"
                    >
                      <div>
                        <p className="text-xs font-bold text-[#18181B]">{opt.name[lang]}</p>
                        <p className="font-mono text-[10px] text-[#71717A] tabular-nums">
                          {formatIdr(opt.annualTuition)}/th
                          {opt.minSmarts ? ` · Min Cerdas ${opt.minSmarts}` : ''}
                          {opt.minEnglish ? ` · Min Eng ${opt.minEnglish}` : ''}
                        </p>
                      </div>
                      <button
                        type="button"
                        disabled={!canAfford || smartsLow || engLow}
                        onClick={() => chooseSchool(opt.id, 'uni', selectedMajor)}
                        className="min-h-[44px] shrink-0 rounded-xl bg-[#8B5CF6] px-3.5 py-2 text-xs font-bold text-white disabled:opacity-45"
                      >
                        {!canAfford
                          ? insufficientFundsText(lang)
                          : smartsLow
                          ? `Cerdas < ${opt.minSmarts}`
                          : engLow
                          ? `Eng < ${opt.minEnglish}`
                          : lang === 'id'
                          ? 'Masuk'
                          : 'Enroll'}
                      </button>
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {/* Report Card & Ekskul for School Ages (6–17) */}
          {life.age >= AGE_GATES.SCHOOL_MIN && life.age <= 17 && (
            <section className="rounded-3xl border border-[#E8E4DC] bg-white p-4 space-y-3">
              <h3 className="flex items-center gap-2 font-display text-sm font-extrabold text-[#18181B]">
                <BookOpen className="h-4 w-4 text-[#3B82F6]" />
                {lang === 'id' ? 'Rapor & Ekstrakurikuler' : 'Report Card & Clubs'}
              </h3>
              <div className="grid grid-cols-4 gap-2 text-center">
                {[
                  { l: 'MTK', v: life.education.grades.math },
                  { l: 'BHS', v: life.education.grades.language },
                  { l: 'IPA', v: life.education.grades.science },
                  { l: 'IPS', v: life.education.grades.social },
                ].map((g) => (
                  <div key={g.l} className="rounded-xl bg-[#FAF8F5] py-2">
                    <p className="font-mono text-[10px] font-bold text-[#71717A]">{g.l}</p>
                    <p className="font-mono text-sm font-extrabold text-[#18181B] tabular-nums">{g.v}</p>
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {EKSKUL_OPTIONS.map((ek) => (
                  <button
                    key={ek.id}
                    type="button"
                    onClick={() => chooseEkskul(ek.id)}
                    className={`min-h-[40px] rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
                      life.education.ekskulId === ek.id
                        ? 'border-[#3B82F6] bg-[#EFF6FF] text-[#1D4ED8]'
                        : 'border-[#E8E4DC] bg-white text-[#52525B] hover:border-[#18181B]'
                    }`}
                  >
                    {ek.name[lang]}
                  </button>
                ))}
              </div>
            </section>
          )}

          {/* Night S2 Master's Enrollment (22+) */}
          {life.age >= 22 && life.education.tier === 's1' && !life.education.inS2 && (
            <div className="flex items-center justify-between gap-3 rounded-2xl border border-[#DDD6FE] bg-[#F5F3FF] p-4">
              <div>
                <p className="text-xs font-extrabold text-[#6D28D9]">
                  {lang === 'id' ? 'Lanjut Kuliah S2 Malam (2 Tahun)' : 'Evening Master’s Program (2 Years)'}
                </p>
                <p className="text-[11px] text-[#52525B] tabular-nums">
                  {lang === 'id'
                    ? 'Rp 22 jt/th · Meningkatkan Cerdas & jalur eksekutif.'
                    : 'Rp 22M/yr · Boosts intellect & senior career bands.'}
                </p>
              </div>
              <button
                type="button"
                disabled={!canAffordS2}
                onClick={enrollS2}
                className="min-h-[44px] shrink-0 rounded-xl bg-[#7C3AED] px-3.5 py-2 text-xs font-bold text-white disabled:opacity-45"
              >
                {canAffordS2 ? (lang === 'id' ? 'Daftar S2' : 'Enroll S2') : insufficientFundsText(lang)}
              </button>
            </div>
          )}

          {/* Weekly Hour Allocator + Live Burnout Gauge (Age 12+) */}
          {gates.canWeeklySchedule ? (
            <section className="rounded-3xl border border-[#E8E4DC] bg-white p-4 space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-display text-sm font-extrabold text-[#18181B]">
                    {lang === 'id' ? 'Jadwal Mingguan (Maks 38 Jam Bebas)' : 'Weekly Schedule (Max 38 Free Hrs)'}
                  </h3>
                  <p className="font-mono text-[10px] text-[#71717A] tabular-nums">
                    {totalWeeklyHrs}/38 {lang === 'id' ? 'jam terpakai' : 'hrs allocated'}
                  </p>
                </div>
                <span
                  className={`rounded-lg px-2.5 py-1 font-mono text-[10px] font-extrabold tabular-nums ${
                    life.burnoutRisk >= 65
                      ? 'bg-[#FFE4E6] text-[#BE123C]'
                      : life.burnoutRisk >= 40
                      ? 'bg-[#FFFBEB] text-[#B45309]'
                      : 'bg-[#ECFDF5] text-[#047857]'
                  }`}
                >
                  BURNOUT {life.burnoutRisk}%
                </span>
              </div>

              <div className="space-y-2">
                {(
                  [
                    { k: 'courses', label: lang === 'id' ? 'Kursus & Belajar' : 'Courses & Study', color: 'text-[#3B82F6]', locked: false },
                    { k: 'friends', label: lang === 'id' ? 'Teman & Jejaring' : 'Friends & Social', color: 'text-[#FF6B6B]', locked: false },
                    { k: 'sleep', label: lang === 'id' ? 'Tidur & Istirahat+' : 'Sleep & Recovery', color: 'text-[#10B981]', locked: false },
                    {
                      k: 'sideHustle',
                      label: lang === 'id' ? 'Proyek Sampingan' : 'Side Hustle Hours',
                      color: 'text-[#F59E0B]',
                      locked: !gates.canStudentHustle,
                    },
                  ] as const
                ).map((row) => (
                  <div key={row.k} className="flex items-center justify-between rounded-xl bg-[#FAF8F5] px-3 py-2">
                    <span className={`text-xs font-bold ${row.locked ? 'text-[#A1A1AA]' : row.color}`}>
                      {row.label}
                      {row.locked && (
                        <span className="ml-1.5 font-mono text-[9px] font-bold text-[#71717A]">
                          ({unlockBadgeText(AGE_GATES.STUDENT_HUSTLE_MIN, lang)})
                        </span>
                      )}
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        disabled={row.locked}
                        onClick={() => adjustHrs(row.k, -2)}
                        className="h-9 w-9 rounded-lg border border-[#E8E4DC] bg-white text-sm font-bold disabled:opacity-40"
                      >
                        −
                      </button>
                      <span className="w-10 text-center font-mono text-xs font-extrabold text-[#18181B] tabular-nums">
                        {life.schedule[row.k]}h
                      </span>
                      <button
                        type="button"
                        disabled={row.locked}
                        onClick={() => adjustHrs(row.k, 2)}
                        className="h-9 w-9 rounded-lg border border-[#E8E4DC] bg-white text-sm font-bold disabled:opacity-40"
                      >
                        +
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* 16 Course Picker */}
              <div>
                <label className="text-[11px] font-bold text-[#71717A]">
                  {lang === 'id' ? 'Pilihan Kursus Aktif (16 Kelas)' : 'Active Weekly Course (16 Options)'}
                </label>
                <select
                  value={life.schedule.selectedCourseId}
                  onChange={(e) => updateWeeklySchedule({ ...life.schedule, selectedCourseId: e.target.value })}
                  className="mt-1 min-h-[44px] w-full rounded-xl border border-[#E8E4DC] bg-[#FAF8F5] px-3 py-2 text-xs font-semibold text-[#18181B]"
                >
                  {WEEKLY_COURSES.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name[lang]} · {c.annualCost === 0 ? 'GRATIS' : `${formatIdr(c.annualCost)}/th`}
                    </option>
                  ))}
                </select>
              </div>
            </section>
          ) : (
            <section className="flex items-center justify-between gap-3 rounded-3xl border border-dashed border-[#E8E4DC] bg-white p-4">
              <div>
                <p className="flex items-center gap-1.5 text-xs font-extrabold text-[#18181B]">
                  <Lock className="h-3.5 w-3.5 text-[#71717A]" />
                  {lang === 'id' ? 'Jadwal Mingguan & Kursus Intensif' : 'Weekly Schedule & Courses'}
                </p>
                <p className="mt-0.5 text-[11px] text-[#71717A]">
                  {lang === 'id'
                    ? 'Atur jam belajar, istirahat, dan kursus mulai SMP.'
                    : 'Manage weekly study, sleep, and courses starting middle school.'}
                </p>
              </div>
              <span className="shrink-0 rounded-full border border-[#E8E4DC] bg-[#FAF8F5] px-3 py-1 font-mono text-[10px] font-bold text-[#52525B]">
                {unlockBadgeText(AGE_GATES.WEEKLY_SCHEDULE_MIN, lang)}
              </span>
            </section>
          )}

          {/* 5 Leveled Skills (Visible Age 6+) */}
          {gates.canSchool && (
            <section className="rounded-3xl border border-[#E8E4DC] bg-white p-4 space-y-2.5">
              <h3 className="font-display text-sm font-extrabold text-[#18181B]">
                {lang === 'id' ? 'Keahlian (Level 1–5)' : 'Skills (Lv 1–5)'}
              </h3>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {(Object.keys(SKILL_LABELS) as SkillKey[]).map((sk) => {
                  const prog = life.skills[sk];
                  return (
                    <div key={sk} className="rounded-xl border border-[#F4F1EA] bg-[#FAF8F5] p-2.5">
                      <div className="flex justify-between text-xs font-bold text-[#18181B]">
                        <span>{SKILL_LABELS[sk][lang]}</span>
                        <span className="font-mono text-[#3B82F6] tabular-nums">Lv {prog.level}/5</span>
                      </div>
                      <div className="mt-1.5 flex gap-1">
                        {[1, 2, 3, 4, 5].map((lv) => (
                          <div
                            key={lv}
                            className={`h-1.5 flex-1 rounded-full ${
                              lv <= prog.level ? 'bg-[#3B82F6]' : 'bg-[#E8E4DC]'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {/* Driver's Licenses (SIM C 17+, SIM A 18+) & Professional Certifications (18+) */}
          <section className="rounded-3xl border border-[#E8E4DC] bg-white p-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h3 className="flex items-center gap-2 font-display text-sm font-extrabold text-[#18181B]">
                <Car className="h-4 w-4 text-[#10B981]" />
                {lang === 'id' ? 'SIM & Sertifikasi Resmi' : 'Licenses & Certifications'}
              </h3>
              {!gates.canTakeSimC && (
                <span className="rounded-full bg-[#FAF8F5] border border-[#E8E4DC] px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#52525B]">
                  {unlockBadgeText(AGE_GATES.SIM_C_MIN, lang)}
                </span>
              )}
            </div>

            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {(
                [
                  { id: 'simC' as const, label: 'SIM C (Motor)', fee: 150_000, minAge: AGE_GATES.SIM_C_MIN },
                  { id: 'simA' as const, label: 'SIM A (Mobil)', fee: 300_000, minAge: AGE_GATES.SIM_A_MIN },
                ] as const
              ).map((lic) => {
                const owned = life.licenses[lic.id];
                const failed = life.simFailedThisYear[lic.id];
                const ageLocked = life.age < lic.minAge;
                const canAfford = life.cash >= lic.fee;
                return (
                  <div
                    key={lic.id}
                    className="flex items-center justify-between gap-2 rounded-2xl border border-[#E8E4DC] bg-[#FAF8F5] p-3"
                  >
                    <div>
                      <p className="text-xs font-bold text-[#18181B]">{lic.label}</p>
                      <p className="font-mono text-[10px] text-[#71717A] tabular-nums">{formatIdr(lic.fee)}</p>
                    </div>
                    {owned ? (
                      <span className="rounded-lg bg-[#D1FAE5] px-2.5 py-1 font-mono text-[10px] font-bold text-[#047857]">
                        AKTIF
                      </span>
                    ) : ageLocked ? (
                      <span className="inline-flex items-center gap-1 rounded-lg border border-[#E8E4DC] bg-white px-2.5 py-1 font-mono text-[10px] font-bold text-[#71717A]">
                        <Lock className="h-3 w-3" />
                        {unlockBadgeText(lic.minAge, lang)}
                      </span>
                    ) : (
                      <button
                        type="button"
                        disabled={failed || !canAfford}
                        onClick={() => startSimExam(lic.id)}
                        className="min-h-[44px] rounded-xl bg-[#18181B] px-3 py-2 text-[11px] font-bold text-white disabled:opacity-45"
                      >
                        {failed
                          ? lang === 'id'
                            ? 'Coba Tahun Depan'
                            : 'Retry Next Yr'
                          : !canAfford
                          ? insufficientFundsText(lang)
                          : lang === 'id'
                          ? 'Ikut Ujian'
                          : 'Take Exam'}
                      </button>
                    )}
                  </div>
                );
              })}
            </div>

            {gates.canTakeProCert ? (
              <div className="space-y-2 pt-1">
                {PRO_CERTIFICATIONS.map((cert) => {
                  const owned = life.certificates.includes(cert.id);
                  const canAfford = life.cash >= cert.fee;
                  return (
                    <div
                      key={cert.id}
                      className="flex items-center justify-between gap-2 rounded-2xl border border-[#E8E4DC] bg-white p-3"
                    >
                      <div>
                        <p className="text-xs font-bold text-[#18181B]">{cert.name[lang]}</p>
                        <p className="text-[11px] text-[#71717A]">{cert.perk[lang]}</p>
                      </div>
                      {owned ? (
                        <span className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-[#EFF6FF] px-2.5 py-1 font-mono text-[10px] font-bold text-[#1D4ED8]">
                          <Award className="h-3 w-3" />
                          LULUS
                        </span>
                      ) : (
                        <button
                          type="button"
                          disabled={life.certTakenThisYear || !canAfford}
                          onClick={() => startProCertExam(cert.id)}
                          className="min-h-[44px] shrink-0 rounded-xl border border-[#18181B] bg-white px-3 py-2 text-[11px] font-bold text-[#18181B] hover:bg-[#18181B] hover:text-white disabled:opacity-45 tabular-nums"
                        >
                          {life.certTakenThisYear
                            ? lang === 'id'
                              ? 'Sudah 1× Th Ini'
                              : '1×/Yr Used'
                            : !canAfford
                            ? insufficientFundsText(lang)
                            : formatIdr(cert.fee)}
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="flex items-center justify-between rounded-2xl border border-dashed border-[#E8E4DC] bg-[#FAF8F5] px-3.5 py-3">
                <span className="flex items-center gap-1.5 text-xs font-bold text-[#52525B]">
                  <Lock className="h-3.5 w-3.5 text-[#71717A]" />
                  {lang === 'id' ? '4 Sertifikasi Profesi (TOEFL, Brevet, Cloud, PM)' : '4 Professional Certifications'}
                </span>
                <span className="font-mono text-[10px] font-bold text-[#71717A]">
                  {unlockBadgeText(AGE_GATES.PRO_CERT_MIN, lang)}
                </span>
              </div>
            )}
          </section>
        </div>
      )}

      {/* SUB-TAB 2: LIFESTYLE */}
      {subTab === 'lifestyle' && (
        <div className="space-y-4">
          <div className="grid grid-cols-3 gap-2">
            <div className="rounded-2xl border border-[#E8E4DC] bg-white p-3 text-center">
              <p className="font-mono text-[10px] font-bold text-[#71717A]">{lang === 'id' ? 'SEHAT' : 'HEALTH'}</p>
              <p className="font-display text-lg font-extrabold text-[#10B981] tabular-nums">{life.primary.health}</p>
            </div>
            <div className="rounded-2xl border border-[#E8E4DC] bg-white p-3 text-center">
              <p className="font-mono text-[10px] font-bold text-[#71717A]">{lang === 'id' ? 'PESONA' : 'CHARM'}</p>
              <p className="font-display text-lg font-extrabold text-[#EC4899] tabular-nums">{life.secondary.charm}</p>
            </div>
            <div className="rounded-2xl border border-[#E8E4DC] bg-white p-3 text-center">
              <p className="font-mono text-[10px] font-bold text-[#71717A]">{lang === 'id' ? 'PENGIKUT' : 'FOLLOWERS'}</p>
              <p className="font-display text-lg font-extrabold text-[#3B82F6] tabular-nums">
                {life.followers.toLocaleString('id-ID')}
              </p>
            </div>
          </div>

          {gates.isToddler ? (
            <section className="rounded-3xl border border-[#FDE68A] bg-[#FFFBEB] p-5 text-center space-y-2">
              <Baby className="mx-auto h-7 w-7 text-[#D97706]" />
              <h3 className="font-display text-base font-extrabold text-[#18181B]">
                {lang === 'id' ? 'Gaya Hidup Terbuka Saat Mulai Sekolah' : 'Lifestyle Unlocks as You Grow Up'}
              </h3>
              <p className="text-xs text-[#52525B]">
                {lang === 'id'
                  ? 'Saat ini fokus bermain dan tumbuh bersama keluarga di tab Tumbuh. Hobi & olahraga mulai terbuka di usia 8–10 tahun.'
                  : 'For now enjoy playtime and family bonding in Growth. Hobbies and sports unlock around ages 8–10.'}
              </p>
            </section>
          ) : (
            <>
              {/* Retirement Exclusive Block (Age 58+) */}
              {(life.retired || life.age >= 58) && (
                <section className="rounded-3xl border border-[#FDE68A] bg-[#FFFBEB] p-4 space-y-2.5">
                  <h3 className="font-display text-sm font-extrabold text-[#B45309]">
                    {lang === 'id' ? 'Masa Pensiun (1 Aktivitas Hangat / Tahun)' : 'Retirement Activities (1/Year)'}
                  </h3>
                  {LIFESTYLE_ACTIONS.filter((a) => a.category === 'retirement').map((act) => {
                    const canAfford = life.cash >= act.cost;
                    return (
                      <div
                        key={act.id}
                        className="flex items-center justify-between gap-2 rounded-2xl border border-[#FDE68A] bg-white p-3"
                      >
                        <div>
                          <p className="text-xs font-bold text-[#18181B]">{act.name[lang]}</p>
                          <p className="text-[11px] text-[#71717A]">{act.note[lang]}</p>
                        </div>
                        <button
                          type="button"
                          disabled={life.retirementActivityDoneThisYear || !canAfford}
                          onClick={() => doLifestyleAction(act.id)}
                          className="min-h-[44px] shrink-0 rounded-xl bg-[#D97706] px-3.5 py-2 text-xs font-bold text-white disabled:opacity-45 tabular-nums"
                        >
                          {!canAfford
                            ? insufficientFundsText(lang)
                            : act.cost === 0
                            ? lang === 'id'
                              ? 'Pilih'
                              : 'Do'
                            : formatIdr(act.cost)}
                        </button>
                      </div>
                    );
                  })}
                </section>
              )}

              {/* 5 Category Pills */}
              <div className="flex flex-wrap gap-1.5">
                {(
                  [
                    { id: 'sport', idL: 'Olahraga', enL: 'Sports', minAge: 10 },
                    { id: 'hobby', idL: 'Hobi', enL: 'Hobbies', minAge: 8 },
                    { id: 'entertainment', idL: 'Hiburan', enL: 'Fun', minAge: 12 },
                    { id: 'social_media', idL: 'Medsos', enL: 'Social', minAge: AGE_GATES.SOCIAL_MEDIA_MIN },
                    { id: 'vacation', idL: 'Liburan', enL: 'Travel', minAge: AGE_GATES.ADULT_MIN },
                  ] as const
                ).map((cat) => {
                  const locked = life.age < cat.minAge;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setLifestyleCat(cat.id)}
                      className={`inline-flex min-h-[40px] items-center gap-1 rounded-xl border px-3 py-1.5 text-xs font-bold transition ${
                        lifestyleCat === cat.id
                          ? 'border-[#18181B] bg-[#18181B] text-white'
                          : 'border-[#E8E4DC] bg-white text-[#52525B]'
                      }`}
                    >
                      {locked && <Lock className="h-3 w-3 opacity-60" />}
                      {lang === 'id' ? cat.idL : cat.enL}
                    </button>
                  );
                })}
              </div>

              {lifestyleCat === 'sport' ? (
                <div className="space-y-2.5">
                  {SPORTS_CATALOG.map((sp) => {
                    const ageLocked = life.age < sp.minAge;
                    const canAfford = life.cash >= sp.annualCost;
                    return (
                      <div
                        key={sp.id}
                        className="flex items-center justify-between gap-3 rounded-2xl border border-[#E8E4DC] bg-white p-3.5"
                      >
                        <div className="flex items-start gap-2.5">
                          <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#ECFDF5] text-[#059669]">
                            <Dumbbell className="h-4 w-4" />
                          </div>
                          <div>
                            <p className="text-xs font-bold text-[#18181B]">
                              {sp.name[lang]}{' '}
                              <span className="ml-1 rounded bg-[#ECFDF5] px-1.5 py-0.5 font-mono text-[10px] text-[#047857] tabular-nums">
                                Lv {life.sportLevels[sp.id] ?? 1}
                              </span>
                            </p>
                            <p className="text-[11px] text-[#71717A]">{sp.note[lang]}</p>
                          </div>
                        </div>
                        {ageLocked ? (
                          <span className="inline-flex shrink-0 items-center gap-1 rounded-xl border border-[#E8E4DC] bg-[#FAF8F5] px-2.5 py-2 font-mono text-[10px] font-bold text-[#71717A]">
                            <Lock className="h-3 w-3" />
                            {unlockBadgeText(sp.minAge, lang)}
                          </span>
                        ) : (
                          <button
                            type="button"
                            disabled={life.sportDoneThisYear || !canAfford}
                            onClick={() => doSport(sp.id)}
                            className="min-h-[44px] shrink-0 rounded-xl bg-[#10B981] px-3.5 py-2 text-xs font-bold text-white disabled:opacity-45 tabular-nums"
                          >
                            {!canAfford
                              ? insufficientFundsText(lang)
                              : sp.annualCost === 0
                              ? lang === 'id'
                                ? 'Gratis'
                                : 'Free'
                              : formatIdr(sp.annualCost)}
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="space-y-2.5">
                  {LIFESTYLE_ACTIONS.filter((a) => a.category === lifestyleCat).map((act) => {
                    const ageLocked = life.age < act.minAge;
                    const canAfford = life.cash >= act.cost;
                    return (
                      <div
                        key={act.id}
                        className="flex items-center justify-between gap-3 rounded-2xl border border-[#E8E4DC] bg-white p-3.5"
                      >
                        <div>
                          <p className="text-xs font-bold text-[#18181B]">{act.name[lang]}</p>
                          <p className="text-[11px] text-[#71717A]">{act.note[lang]}</p>
                        </div>
                        {ageLocked ? (
                          <span className="inline-flex shrink-0 items-center gap-1 rounded-xl border border-[#E8E4DC] bg-[#FAF8F5] px-2.5 py-2 font-mono text-[10px] font-bold text-[#71717A]">
                            <Lock className="h-3 w-3" />
                            {unlockBadgeText(act.minAge, lang)}
                          </span>
                        ) : (
                          <button
                            type="button"
                            disabled={life.lifestyleDoneThisYear || !canAfford}
                            onClick={() => doLifestyleAction(act.id)}
                            className="min-h-[44px] shrink-0 rounded-xl bg-[#18181B] px-3.5 py-2 text-xs font-bold text-white disabled:opacity-45 tabular-nums"
                          >
                            {!canAfford
                              ? insufficientFundsText(lang)
                              : act.cost === 0
                              ? lang === 'id'
                                ? 'Lakukan'
                                : 'Go'
                              : formatIdr(act.cost)}
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </>
          )}
        </div>
      )}

      {/* SUB-TAB 3: HEALTH & INSURANCE */}
      {subTab === 'health' && (
        <div className="space-y-4">
          <section className="rounded-3xl border border-[#FECDD3] bg-white p-4 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="flex items-center gap-2 font-display text-sm font-extrabold text-[#18181B]">
                <Activity className="h-4 w-4 text-[#FF6B6B]" />
                {life.age < AGE_GATES.ADULT_MIN
                  ? lang === 'id'
                    ? 'Posyandu & Dokter Keluarga'
                    : 'Pediatric & Family Clinic'
                  : lang === 'id'
                  ? 'Kartu Berobat & Klinik'
                  : 'Medical Card & Clinic'}
              </h3>
              <span className="rounded-lg bg-[#FFF1F2] px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#BE123C]">
                {life.sickCondition ? life.sickCondition[lang] : lang === 'id' ? 'KONDISI STABIL' : 'STABLE'}
              </span>
            </div>

            <button
              type="button"
              disabled={!canAffordClinic}
              onClick={visitClinic}
              className="min-h-[48px] w-full rounded-2xl bg-[#FF6B6B] px-4 py-3 text-xs font-extrabold text-white transition hover:bg-[#E11D48] disabled:opacity-45 tabular-nums"
            >
              {!canAffordClinic
                ? `${insufficientFundsText(lang)} (${formatIdr(clinicFee)})`
                : life.age < AGE_GATES.ADULT_MIN
                ? lang === 'id'
                  ? 'Periksa Kesehatan (Gratis · Ditanggung Orang Tua · +14 Sehat)'
                  : 'Family Clinic Checkup (Covered by Parents · +14 Health)'
                : lang === 'id'
                ? `Periksa di Klinik (${clinicFee === 0 ? 'Gratis' : formatIdr(clinicFee)} · +14 Sehat · -10 Stres)`
                : `Visit Clinic (${clinicFee === 0 ? 'Free' : formatIdr(clinicFee)} · +14 Health · -10 Stress)`}
            </button>
          </section>

          <section className="rounded-3xl border border-[#E8E4DC] bg-white p-4 space-y-2.5">
            <div className="flex items-center justify-between">
              <h3 className="flex items-center gap-2 font-display text-sm font-extrabold text-[#18181B]">
                <Shield className="h-4 w-4 text-[#3B82F6]" />
                {lang === 'id' ? 'Asuransi Kesehatan' : 'Health Insurance'}
              </h3>
              {!gates.canControlInsurance && (
                <span className="inline-flex items-center gap-1 rounded-full border border-[#E8E4DC] bg-[#FAF8F5] px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#52525B]">
                  <Lock className="h-3 w-3" />
                  {unlockBadgeText(AGE_GATES.INSURANCE_CONTROL_MIN, lang)}
                </span>
              )}
            </div>

            {!gates.canControlInsurance ? (
              <div className="rounded-2xl border border-[#BFDBFE] bg-[#EFF6FF]/60 p-3.5 text-xs text-[#1E3A8A]">
                {lang === 'id'
                  ? 'Selama di bawah usia 18 tahun, iuran kesehatanmu ditanggung oleh orang tua (Rp 0/bln). Kamu baru memilih paket BPJS atau Swasta sendiri saat dewasa.'
                  : 'Under age 18, your parents cover health protection (Rp 0/mo). You choose your own BPJS or Private plan at age 18.'}
              </div>
            ) : (
              INSURANCE_TIERS.map((tier) => {
                const active = life.insurance === tier.id;
                return (
                  <button
                    key={tier.id}
                    type="button"
                    onClick={() => setInsurance(tier.id)}
                    className={`flex min-h-[54px] w-full items-start justify-between gap-3 rounded-2xl border-[1.5px] p-3.5 text-left transition ${
                      active ? 'border-[#3B82F6] bg-[#EFF6FF]/60' : 'border-[#E8E4DC] bg-[#FAF8F5]'
                    }`}
                  >
                    <div>
                      <p className="text-xs font-bold text-[#18181B]">{tier.name[lang]}</p>
                      <p className="mt-0.5 text-[11px] text-[#52525B]">{tier.description[lang]}</p>
                    </div>
                    {active && (
                      <span className="shrink-0 rounded-lg bg-[#3B82F6] px-2 py-0.5 font-mono text-[10px] font-bold text-white">
                        AKTIF
                      </span>
                    )}
                  </button>
                );
              })
            )}
          </section>

          {/* Stress Breakdown */}
          <section className="rounded-3xl border border-[#E8E4DC] bg-white p-4">
            <h3 className="mb-2 font-display text-sm font-extrabold text-[#18181B]">
              {lang === 'id' ? 'Dari Mana Stres Datang?' : 'Stress Sources Breakdown'}
            </h3>
            {life.stressSources.length === 0 ? (
              <p className="text-xs text-[#71717A]">
                {lang === 'id'
                  ? 'Belum ada pemicu stres besar tahun ini. Pertahankan ritmemu!'
                  : 'No major stress triggers this year. Keep this rhythm!'}
              </p>
            ) : (
              <div className="space-y-1.5">
                {life.stressSources.map((src, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between rounded-xl bg-[#FFF1F2]/70 px-3 py-2 text-xs"
                  >
                    <span className="font-semibold text-[#18181B]">{src.label[lang]}</span>
                    <span className="font-mono font-bold text-[#E11D48] tabular-nums">+{src.amount}</span>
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
