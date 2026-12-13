import { useState } from 'react';
import {
  Activity,
  Award,
  BookOpen,
  CalendarClock,
  Car,
  Dumbbell,
  GraduationCap,
  HeartPulse,
  Shield,
  Sparkles,
} from 'lucide-react';
import { Language } from '@/types/story';
import { LifeState, SkillKey } from '@/life/types';
import { useLifeStore } from '@/life/useLifeStore';
import {
  CAMPUS_OPTIONS,
  EKSKUL_OPTIONS,
  INSURANCE_TIERS,
  LIFESTYLE_ACTIONS,
  PRO_CERTIFICATIONS,
  SMA_OPTIONS,
  SPORTS_CATALOG,
  UNIVERSITY_MAJORS,
  WEEKLY_COURSES,
} from '@/life/data/activitiesData';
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
  const [lifestyleCat, setLifestyleCat] = useState<'sport' | 'hobby' | 'entertainment' | 'social_media' | 'vacation'>('sport');
  const [selectedMajor, setSelectedMajor] = useState<string>(life.education.majorId ?? 'cs');

  const totalWeeklyHrs =
    life.schedule.courses + life.schedule.friends + life.schedule.sleep + life.schedule.sideHustle;

  const adjustHrs = (field: 'courses' | 'friends' | 'sleep' | 'sideHustle', delta: number) => {
    const nextVal = Math.max(0, Math.min(24, life.schedule[field] + delta));
    const nextTotal = totalWeeklyHrs - life.schedule[field] + nextVal;
    if (nextTotal > 38) return;
    updateWeeklySchedule({ ...life.schedule, [field]: nextVal });
  };

  return (
    <div className="space-y-4">
      {/* 3 Sub-Tabs */}
      <div className="grid grid-cols-3 gap-2 rounded-2xl border border-[#E8E4DC] bg-white p-1.5 shadow-2xs">
        {[
          { id: 'schedule' as const, icon: CalendarClock, label: lang === 'id' ? 'Jadwal' : 'Schedule' },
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
              className={`flex items-center justify-center gap-1.5 rounded-xl py-2.5 text-xs font-bold transition ${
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
          {/* School / University Admissions */}
          {life.age >= 15 && life.age <= 17 && (life.education.tier !== 'sma' || (life.age === 15 && !life.flags.spmb_chosen)) && (
            <section className="rounded-3xl border border-[#BFDBFE] bg-[#EFF6FF]/60 p-4 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="flex items-center gap-2 font-display text-sm font-extrabold text-[#1D4ED8]">
                  <GraduationCap className="h-4 w-4" />
                  {lang === 'id' ? 'Formulir SPMB · Pilih SMA' : 'High School Admissions'}
                </h3>
                {life.education.tkaScore !== null && (
                  <span className="rounded-lg bg-white px-2 py-0.5 font-mono text-[10px] font-bold text-[#1D4ED8]">
                    TKA {life.education.tkaScore}
                  </span>
                )}
              </div>
              <div className="space-y-2">
                {SMA_OPTIONS.map((opt) => (
                  <div key={opt.id} className="flex items-center justify-between gap-2 rounded-2xl border border-[#BFDBFE] bg-white p-3">
                    <div>
                      <p className="text-xs font-bold text-[#18181B]">{opt.name[lang]}</p>
                      <p className="font-mono text-[10px] text-[#71717A]">
                        {formatIdr(opt.annualTuition)}/th {opt.minTka ? `· Min TKA ${opt.minTka}` : ''}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => chooseSchool(opt.id, 'sma')}
                      className="rounded-xl bg-[#3B82F6] px-3 py-1.5 text-xs font-bold text-white"
                    >
                      {lang === 'id' ? 'Daftar' : 'Enroll'}
                    </button>
                  </div>
                ))}
              </div>
            </section>
          )}

          {life.age >= 18 && life.age <= 24 && life.education.tier !== 's1' && life.education.tier !== 's2' && (
            <section className="rounded-3xl border border-[#DDD6FE] bg-[#F5F3FF]/70 p-4 space-y-3">
              <h3 className="flex items-center gap-2 font-display text-sm font-extrabold text-[#6D28D9]">
                <GraduationCap className="h-4 w-4" />
                {lang === 'id' ? 'Formulir Kampus · Pilih Jurusan & Universitas' : 'University Admissions'}
              </h3>
              <select
                value={selectedMajor}
                onChange={(e) => setSelectedMajor(e.target.value)}
                className="w-full rounded-xl border border-[#DDD6FE] bg-white px-3 py-2 text-xs font-bold text-[#18181B]"
              >
                {UNIVERSITY_MAJORS.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.name[lang]} ({m.degreeSuffix})
                  </option>
                ))}
              </select>
              <div className="space-y-2">
                {CAMPUS_OPTIONS.map((opt) => (
                  <div key={opt.id} className="flex items-center justify-between gap-2 rounded-2xl border border-[#DDD6FE] bg-white p-3">
                    <div>
                      <p className="text-xs font-bold text-[#18181B]">{opt.name[lang]}</p>
                      <p className="font-mono text-[10px] text-[#71717A]">{formatIdr(opt.annualTuition)}/th</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => chooseSchool(opt.id, 'uni', selectedMajor)}
                      className="rounded-xl bg-[#8B5CF6] px-3 py-1.5 text-xs font-bold text-white"
                    >
                      {lang === 'id' ? 'Masuk' : 'Enroll'}
                    </button>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Report Card & Ekskul for School Ages */}
          {life.age >= 6 && life.age <= 17 && (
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
                    <p className="font-mono text-sm font-extrabold text-[#18181B]">{g.v}</p>
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {EKSKUL_OPTIONS.map((ek) => (
                  <button
                    key={ek.id}
                    type="button"
                    onClick={() => chooseEkskul(ek.id)}
                    className={`rounded-xl border px-2.5 py-1.5 text-xs font-semibold ${
                      life.education.ekskulId === ek.id
                        ? 'border-[#3B82F6] bg-[#EFF6FF] text-[#1D4ED8]'
                        : 'border-[#E8E4DC] bg-white text-[#52525B]'
                    }`}
                  >
                    {ek.name[lang]}
                  </button>
                ))}
              </div>
            </section>
          )}

          {/* Night S2 Master's Enrollment */}
          {life.age >= 22 && life.education.tier === 's1' && !life.education.inS2 && (
            <div className="flex items-center justify-between gap-3 rounded-2xl border border-[#DDD6FE] bg-[#F5F3FF] p-4">
              <div>
                <p className="text-xs font-extrabold text-[#6D28D9]">
                  {lang === 'id' ? 'Lanjut Kuliah S2 Malam (2 Tahun)' : 'Evening Master’s Program (2 Years)'}
                </p>
                <p className="text-[11px] text-[#52525B]">
                  {lang === 'id' ? 'Rp 22 jt/th · Meningkatkan Cerdas & jalur eksekutif.' : 'Rp 22M/yr · Boosts intellect & senior career bands.'}
                </p>
              </div>
              <button
                type="button"
                onClick={enrollS2}
                className="shrink-0 rounded-xl bg-[#7C3AED] px-3.5 py-2 text-xs font-bold text-white"
              >
                {lang === 'id' ? 'Daftar S2' : 'Enroll S2'}
              </button>
            </div>
          )}

          {/* Weekly Hour Allocator + Live Burnout Gauge */}
          <section className="rounded-3xl border border-[#E8E4DC] bg-white p-4 space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-display text-sm font-extrabold text-[#18181B]">
                  {lang === 'id' ? 'Jadwal Mingguan (Maks 38 Jam Bebas)' : 'Weekly Schedule (Max 38 Free Hrs)'}
                </h3>
                <p className="font-mono text-[10px] text-[#71717A]">
                  {totalWeeklyHrs}/38 {lang === 'id' ? 'jam terpakai' : 'hrs allocated'}
                </p>
              </div>
              <span
                className={`rounded-lg px-2.5 py-1 font-mono text-[10px] font-extrabold ${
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
                  { k: 'courses', label: lang === 'id' ? 'Kursus & Belajar' : 'Courses & Study', color: 'text-[#3B82F6]' },
                  { k: 'friends', label: lang === 'id' ? 'Teman & Jejaring' : 'Friends & Social', color: 'text-[#FF6B6B]' },
                  { k: 'sleep', label: lang === 'id' ? 'Tidur & Istirahat+' : 'Sleep & Recovery', color: 'text-[#10B981]' },
                  { k: 'sideHustle', label: lang === 'id' ? 'Proyek Sampingan' : 'Side Hustle Hours', color: 'text-[#F59E0B]' },
                ] as const
              ).map((row) => (
                <div key={row.k} className="flex items-center justify-between rounded-xl bg-[#FAF8F5] px-3 py-2">
                  <span className={`text-xs font-bold ${row.color}`}>{row.label}</span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => adjustHrs(row.k, -2)}
                      className="h-7 w-7 rounded-lg border border-[#E8E4DC] bg-white text-xs font-bold"
                    >
                      −
                    </button>
                    <span className="w-10 text-center font-mono text-xs font-extrabold text-[#18181B]">
                      {life.schedule[row.k]}h
                    </span>
                    <button
                      type="button"
                      onClick={() => adjustHrs(row.k, 2)}
                      className="h-7 w-7 rounded-lg border border-[#E8E4DC] bg-white text-xs font-bold"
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
                className="mt-1 w-full rounded-xl border border-[#E8E4DC] bg-[#FAF8F5] px-3 py-2 text-xs font-semibold text-[#18181B]"
              >
                {WEEKLY_COURSES.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name[lang]} · {c.annualCost === 0 ? 'GRATIS' : `${formatIdr(c.annualCost)}/th`}
                  </option>
                ))}
              </select>
            </div>
          </section>

          {/* 5 Leveled Skills */}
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
                      <span className="font-mono text-[#3B82F6]">Lv {prog.level}/5</span>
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

          {/* Driver's Licenses (SIM C & SIM A) & 4 Annual Professional Certifications */}
          {life.age >= 17 && (
            <section className="rounded-3xl border border-[#E8E4DC] bg-white p-4 space-y-3">
              <h3 className="flex items-center gap-2 font-display text-sm font-extrabold text-[#18181B]">
                <Car className="h-4 w-4 text-[#10B981]" />
                {lang === 'id' ? 'SIM & Sertifikasi Resmi (Ujian Interaktif)' : 'Licenses & Annual Certifications'}
              </h3>

              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {(
                  [
                    { id: 'simC' as const, label: 'SIM C (Motor)', fee: 150_000 },
                    { id: 'simA' as const, label: 'SIM A (Mobil)', fee: 300_000 },
                  ] as const
                ).map((lic) => {
                  const owned = life.licenses[lic.id];
                  const failed = life.simFailedThisYear[lic.id];
                  return (
                    <div key={lic.id} className="flex items-center justify-between rounded-2xl border border-[#E8E4DC] bg-[#FAF8F5] p-3">
                      <div>
                        <p className="text-xs font-bold text-[#18181B]">{lic.label}</p>
                        <p className="font-mono text-[10px] text-[#71717A]">{formatIdr(lic.fee)}</p>
                      </div>
                      {owned ? (
                        <span className="rounded-lg bg-[#D1FAE5] px-2.5 py-1 font-mono text-[10px] font-bold text-[#047857]">
                          AKTIF
                        </span>
                      ) : (
                        <button
                          type="button"
                          disabled={failed}
                          onClick={() => startSimExam(lic.id)}
                          className="rounded-xl bg-[#18181B] px-3 py-1.5 text-[11px] font-bold text-white disabled:opacity-40"
                        >
                          {failed
                            ? lang === 'id' ? 'Coba Tahun Depan' : 'Retry Next Yr'
                            : lang === 'id' ? 'Ikut Ujian' : 'Take Exam'}
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="space-y-2 pt-1">
                {PRO_CERTIFICATIONS.map((cert) => {
                  const owned = life.certificates.includes(cert.id);
                  return (
                    <div key={cert.id} className="flex items-center justify-between gap-2 rounded-2xl border border-[#E8E4DC] bg-white p-3">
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
                          disabled={life.certTakenThisYear}
                          onClick={() => startProCertExam(cert.id)}
                          className="shrink-0 rounded-xl border border-[#18181B] bg-white px-3 py-1.5 text-[11px] font-bold text-[#18181B] hover:bg-[#18181B] hover:text-white disabled:opacity-40"
                        >
                          {formatIdr(cert.fee)}
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          )}
        </div>
      )}

      {/* SUB-TAB 2: LIFESTYLE */}
      {subTab === 'lifestyle' && (
        <div className="space-y-4">
          <div className="grid grid-cols-3 gap-2">
            <div className="rounded-2xl border border-[#E8E4DC] bg-white p-3 text-center">
              <p className="font-mono text-[10px] font-bold text-[#71717A]">{lang === 'id' ? 'KEKUATAN' : 'FITNESS'}</p>
              <p className="font-display text-lg font-extrabold text-[#10B981]">{life.primary.health}</p>
            </div>
            <div className="rounded-2xl border border-[#E8E4DC] bg-white p-3 text-center">
              <p className="font-mono text-[10px] font-bold text-[#71717A]">{lang === 'id' ? 'PESONA' : 'CHARM'}</p>
              <p className="font-display text-lg font-extrabold text-[#EC4899]">{life.secondary.charm}</p>
            </div>
            <div className="rounded-2xl border border-[#E8E4DC] bg-white p-3 text-center">
              <p className="font-mono text-[10px] font-bold text-[#71717A]">{lang === 'id' ? 'PENGIKUT' : 'FOLLOWERS'}</p>
              <p className="font-display text-lg font-extrabold text-[#3B82F6]">{life.followers.toLocaleString('id-ID')}</p>
            </div>
          </div>

          {/* Retirement Exclusive Block (Age 58+) */}
          {(life.retired || life.age >= 58) && (
            <section className="rounded-3xl border border-[#FDE68A] bg-[#FFFBEB] p-4 space-y-2.5">
              <h3 className="font-display text-sm font-extrabold text-[#B45309]">
                {lang === 'id' ? 'Masa Pensiun (1 Aktivitas Hangat / Tahun)' : 'Retirement Activities (1/Year)'}
              </h3>
              {LIFESTYLE_ACTIONS.filter((a) => a.category === 'retirement').map((act) => (
                <div key={act.id} className="flex items-center justify-between gap-2 rounded-2xl border border-[#FDE68A] bg-white p-3">
                  <div>
                    <p className="text-xs font-bold text-[#18181B]">{act.name[lang]}</p>
                    <p className="text-[11px] text-[#71717A]">{act.note[lang]}</p>
                  </div>
                  <button
                    type="button"
                    disabled={life.retirementActivityDoneThisYear}
                    onClick={() => doLifestyleAction(act.id)}
                    className="shrink-0 rounded-xl bg-[#D97706] px-3 py-1.5 text-xs font-bold text-white disabled:opacity-40"
                  >
                    {act.cost === 0 ? (lang === 'id' ? 'Pilih' : 'Do') : formatIdr(act.cost)}
                  </button>
                </div>
              ))}
            </section>
          )}

          {/* 5 Category Pills */}
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                { id: 'sport', idL: 'Olahraga', enL: 'Sports' },
                { id: 'hobby', idL: 'Hobi', enL: 'Hobbies' },
                { id: 'entertainment', idL: 'Hiburan', enL: 'Fun' },
                { id: 'social_media', idL: 'Medsos', enL: 'Social' },
                { id: 'vacation', idL: 'Liburan', enL: 'Travel' },
              ] as const
            ).map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setLifestyleCat(cat.id)}
                className={`rounded-xl border px-3 py-1.5 text-xs font-bold ${
                  lifestyleCat === cat.id
                    ? 'border-[#18181B] bg-[#18181B] text-white'
                    : 'border-[#E8E4DC] bg-white text-[#52525B]'
                }`}
              >
                {lang === 'id' ? cat.idL : cat.enL}
              </button>
            ))}
          </div>

          {lifestyleCat === 'sport' ? (
            <div className="space-y-2.5">
              {SPORTS_CATALOG.map((sp) => (
                <div key={sp.id} className="flex items-center justify-between gap-3 rounded-2xl border border-[#E8E4DC] bg-white p-3.5">
                  <div className="flex items-start gap-2.5">
                    <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#ECFDF5] text-[#059669]">
                      <Dumbbell className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-[#18181B]">
                        {sp.name[lang]}{' '}
                        <span className="ml-1 rounded bg-[#ECFDF5] px-1.5 py-0.5 font-mono text-[10px] text-[#047857]">
                          Lv {life.sportLevels[sp.id] ?? 1}
                        </span>
                      </p>
                      <p className="text-[11px] text-[#71717A]">{sp.note[lang]}</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    disabled={life.sportDoneThisYear}
                    onClick={() => doSport(sp.id)}
                    className="shrink-0 rounded-xl bg-[#10B981] px-3 py-2 text-xs font-bold text-white disabled:opacity-40"
                  >
                    {sp.annualCost === 0 ? (lang === 'id' ? 'Gratis' : 'Free') : formatIdr(sp.annualCost)}
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-2.5">
              {LIFESTYLE_ACTIONS.filter((a) => a.category === lifestyleCat).map((act) => (
                <div key={act.id} className="flex items-center justify-between gap-3 rounded-2xl border border-[#E8E4DC] bg-white p-3.5">
                  <div>
                    <p className="text-xs font-bold text-[#18181B]">{act.name[lang]}</p>
                    <p className="text-[11px] text-[#71717A]">{act.note[lang]}</p>
                  </div>
                  <button
                    type="button"
                    disabled={life.lifestyleDoneThisYear}
                    onClick={() => doLifestyleAction(act.id)}
                    className="shrink-0 rounded-xl bg-[#18181B] px-3 py-2 text-xs font-bold text-white disabled:opacity-40"
                  >
                    {act.cost === 0 ? (lang === 'id' ? 'Lakukan' : 'Go') : formatIdr(act.cost)}
                  </button>
                </div>
              ))}
            </div>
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
                {lang === 'id' ? 'Kartu Berobat & Klinik' : 'Medical Card & Clinic'}
              </h3>
              <span className="rounded-lg bg-[#FFF1F2] px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#BE123C]">
                {life.sickCondition ? life.sickCondition[lang] : lang === 'id' ? 'KONDISI STABIL' : 'STABLE'}
              </span>
            </div>

            <button
              type="button"
              onClick={visitClinic}
              className="w-full rounded-2xl bg-[#FF6B6B] py-3 text-xs font-extrabold text-white transition hover:bg-[#E11D48]"
            >
              {lang === 'id' ? 'Periksa & Pulihkan Kesehatan di Klinik (+14 Sehat · -10 Stres)' : 'Visit Clinic for Checkup (+14 Health · -10 Stress)'}
            </button>
          </section>

          <section className="rounded-3xl border border-[#E8E4DC] bg-white p-4 space-y-2.5">
            <h3 className="flex items-center gap-2 font-display text-sm font-extrabold text-[#18181B]">
              <Shield className="h-4 w-4 text-[#3B82F6]" />
              {lang === 'id' ? 'Asuransi Kesehatan' : 'Health Insurance'}
            </h3>
            {INSURANCE_TIERS.map((tier) => {
              const active = life.insurance === tier.id;
              return (
                <button
                  key={tier.id}
                  type="button"
                  onClick={() => setInsurance(tier.id)}
                  className={`flex w-full items-start justify-between gap-3 rounded-2xl border-[1.5px] p-3.5 text-left transition ${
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
            })}
          </section>

          {/* Stress Breakdown */}
          <section className="rounded-3xl border border-[#E8E4DC] bg-white p-4">
            <h3 className="mb-2 font-display text-sm font-extrabold text-[#18181B]">
              {lang === 'id' ? 'Dari Mana Stres Datang?' : 'Stress Sources Breakdown'}
            </h3>
            {life.stressSources.length === 0 ? (
              <p className="text-xs text-[#71717A]">
                {lang === 'id' ? 'Belum ada pemicu stres besar tahun ini. Pertahankan ritmemu!' : 'No major stress triggers this year. Keep this rhythm!'}
              </p>
            ) : (
              <div className="space-y-1.5">
                {life.stressSources.map((src, i) => (
                  <div key={i} className="flex items-center justify-between rounded-xl bg-[#FFF1F2]/70 px-3 py-2 text-xs">
                    <span className="font-semibold text-[#18181B]">{src.label[lang]}</span>
                    <span className="font-mono font-bold text-[#E11D48]">+{src.amount}</span>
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
