import { useState } from 'react';
import {
  Baby,
  Cat,
  Heart,
  HeartCrack,
  Lock,
  MessageCircle,
  Sparkles,
  UtensilsCrossed,
  Users,
} from 'lucide-react';
import { Language } from '@/types/story';
import { LifePerson, LifeState, ParentingStyle, WeddingTierId } from '@/life/types';
import { useLifeStore } from '@/life/useLifeStore';
import { AGE_GATES, getAgeGateStatus, unlockBadgeText } from '@/life/ageGates';
import { PETS_CATALOG } from '@/life/data/activitiesData';
import { computeNetWorth, formatIdr } from '@/life/format';
import { AvatarSvg } from '@/components/AvatarSvg';

interface Props {
  life: LifeState;
  lang: Language;
}

const STAGE_STEPS = [
  { id: 'crush', idL: 'PDKT', enL: 'Crush' },
  { id: 'dating', idL: 'Pacaran', enL: 'Dating' },
  { id: 'engaged', idL: 'Lamaran', enL: 'Engaged' },
  { id: 'married', idL: 'Menikah', enL: 'Married' },
] as const;

const WEDDING_TIERS: { id: WeddingTierId; cost: number; amplop: number; idL: string; enL: string }[] = [
  { id: 'kua', cost: 5_000_000, amplop: 12_000_000, idL: 'Akad Sederhana KUA', enL: 'Intimate KUA Civil' },
  { id: 'family_hall', cost: 45_000_000, amplop: 55_000_000, idL: 'Resepsi Keluarga', enL: 'Family Hall Reception' },
  { id: 'grand_ballroom', cost: 150_000_000, amplop: 140_000_000, idL: 'Ballroom Hotel & Adat', enL: 'Grand Hotel Ballroom' },
];

const PARENTING_STYLES: { id: ParentingStyle; idL: string; enL: string; hintId: string; hintEn: string }[] = [
  { id: 'warm', idL: 'Hangat', enL: 'Warm', hintId: '+Bahagia & Empati Gen 2', hintEn: '+Happiness & Empathy Gen 2' },
  { id: 'balanced', idL: 'Seimbang', enL: 'Balanced', hintId: 'Stabil & Tangguh', hintEn: 'Steady & Resilient' },
  { id: 'strict', idL: 'Ketat', enL: 'Strict', hintId: '+Disiplin & Ambisi Gen 2', hintEn: '+Discipline & Ambition Gen 2' },
  { id: 'absent', idL: 'Sibuk', enL: 'Hands-Off', hintId: 'Mandiri & Pragmatis', hintEn: 'Self-Reliant & Pragmatic' },
];

export function PeopleTab({ life, lang }: Props) {
  const useTemuSapa = useLifeStore((s) => s.useTemuSapa);
  const interactWithPerson = useLifeStore((s) => s.interactWithPerson);
  const advancePartnerStage = useLifeStore((s) => s.advancePartnerStage);
  const breakupOrDivorcePartner = useLifeStore((s) => s.breakupOrDivorcePartner);
  const haveChildWithPartner = useLifeStore((s) => s.haveChildWithPartner);
  const setChildParentingStyle = useLifeStore((s) => s.setChildParentingStyle);
  const adoptPet = useLifeStore((s) => s.adoptPet);

  const [filter, setFilter] = useState<'all' | 'family' | 'friends' | 'work'>('all');
  const [selectedPersonId, setSelectedPersonId] = useState<string | null>(null);
  const [petNameDraft, setPetNameDraft] = useState('');
  const [showWeddingPicker, setShowWeddingPicker] = useState(false);
  const [confirmSplit, setConfirmSplit] = useState(false);

  const gates = getAgeGateStatus(life.age);
  const partner = life.people.find((p) => p.role === 'partner' && p.alive);
  const netWorth = computeNetWorth(life).total;
  const treatCost = life.age < 18 ? 150_000 : 500_000;

  const filteredPeople = life.people.filter((p) => {
    if (filter === 'all') return true;
    if (filter === 'family') return ['parent', 'sibling', 'partner', 'child'].includes(p.role);
    if (filter === 'friends') return p.role === 'friend';
    return p.role === 'coworker';
  });

  const selectedPerson: LifePerson | undefined = life.people.find((p) => p.id === selectedPersonId);

  return (
    <div className="space-y-4">
      {/* Partner & TemuSapa Dating App (Strictly Age-Gated: 15+ teen dating, 18+ engagement/marriage) */}
      <section className="rounded-3xl border border-[#FECDD3] bg-white p-4 space-y-3 shadow-2xs">
        <div className="flex items-center justify-between gap-2">
          <h3 className="flex items-center gap-2 font-display text-sm font-extrabold text-[#18181B]">
            <Heart className="h-4 w-4 text-[#FF6B6B]" />
            {gates.canAdultMarriage
              ? lang === 'id' ? 'Pasangan & Rumah Tangga' : 'Partner & Marriage'
              : lang === 'id' ? 'Asmara & Pertemanan Dekat' : 'Crushes & Romance'}
          </h3>
          {partner ? (
            <span className="rounded-full bg-[#FFF1F2] px-2.5 py-0.5 font-mono text-[10px] font-bold tabular-nums text-[#BE123C]">
              {partner.bond}/100
            </span>
          ) : !gates.canTeenDating ? (
            <span className="inline-flex items-center gap-1 rounded-full border border-[#E8E4DC] bg-[#FAF8F5] px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#71717A]">
              <Lock className="h-3 w-3" />
              {unlockBadgeText(AGE_GATES.TEEN_DATING_MIN, lang)}
            </span>
          ) : null}
        </div>

        {partner ? (
          <div className="space-y-3">
            <div className="flex items-center gap-3 rounded-2xl bg-[#FAF8F5] p-3">
              <AvatarSvg
                config={partner.avatar}
                size={54}
                age={partner.age}
                expressionOverride={partner.expression}
              />
              <div className="min-w-0 flex-1">
                <p className="font-display text-sm font-extrabold text-[#18181B]">
                  {partner.name} · {partner.age}
                </p>
                <p className="text-[11px] text-[#71717A]">
                  {partner.traits[0][lang]} · {partner.traits[1][lang]}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setConfirmSplit((v) => !v)}
                className="min-h-[36px] rounded-xl border border-[#FECDD3] bg-white px-2.5 py-1 text-[11px] font-bold text-[#BE123C] hover:bg-[#FFF1F2]"
                aria-label={partner.relationshipStage === 'married' ? 'Divorce' : 'Break up'}
              >
                <HeartCrack className="h-3.5 w-3.5" />
              </button>
            </div>

            {confirmSplit && (
              <div className="rounded-2xl border border-[#FECDD3] bg-[#FFF1F2] p-3 space-y-2">
                <p className="text-xs font-semibold text-[#BE123C]">
                  {partner.relationshipStage === 'married'
                    ? lang === 'id'
                      ? `Yakin mengakhiri pernikahan dengan ${partner.name}? (Pembagian harta 25% tunai)`
                      : `End your marriage with ${partner.name}? (25% liquid asset settlement)`
                    : lang === 'id'
                    ? `Yakin putus dari ${partner.name}?`
                    : `Break up with ${partner.name}?`}
                </p>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setConfirmSplit(false)}
                    className="min-h-[40px] flex-1 rounded-xl border border-[#E8E4DC] bg-white text-xs font-bold text-[#18181B]"
                  >
                    {lang === 'id' ? 'Batal' : 'Cancel'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      breakupOrDivorcePartner();
                      setConfirmSplit(false);
                    }}
                    className="min-h-[40px] flex-1 rounded-xl bg-[#E11D48] text-xs font-bold text-white"
                  >
                    {partner.relationshipStage === 'married'
                      ? lang === 'id' ? 'Konfirmasi Cerai' : 'Confirm Divorce'
                      : lang === 'id' ? 'Konfirmasi Putus' : 'Confirm Breakup'}
                  </button>
                </div>
              </div>
            )}

            {/* 4-Stage Stepper */}
            <div className="grid grid-cols-4 gap-1.5">
              {STAGE_STEPS.map((st, idx) => {
                const curIdx = STAGE_STEPS.findIndex((s) => s.id === (partner.relationshipStage ?? 'crush'));
                const done = idx <= curIdx;
                return (
                  <div
                    key={st.id}
                    className={`rounded-xl py-1.5 text-center font-mono text-[10px] font-bold ${
                      done ? 'bg-[#FF6B6B] text-white' : 'bg-[#F4F1EA] text-[#71717A]'
                    }`}
                  >
                    {lang === 'id' ? st.idL : st.enL}
                  </div>
                );
              })}
            </div>

            {/* Wedding Budget Picker when Engaged & Age 18+ */}
            {partner.relationshipStage === 'engaged' && showWeddingPicker && gates.canAdultMarriage && (
              <div className="rounded-2xl border border-[#FDE68A] bg-[#FFFBEB]/80 p-3.5 space-y-2.5">
                <p className="font-display text-xs font-extrabold text-[#B45309]">
                  {lang === 'id' ? 'Pilih Konsep Pernikahan & Estimasi Amplop' : 'Choose Wedding Concept & Gift Envelope ROI'}
                </p>
                {WEDDING_TIERS.map((wt) => {
                  const poor = life.cash < wt.cost;
                  return (
                    <button
                      key={wt.id}
                      type="button"
                      disabled={poor}
                      onClick={() => {
                        advancePartnerStage(wt.id);
                        setShowWeddingPicker(false);
                      }}
                      className="flex min-h-[44px] w-full items-center justify-between gap-2 rounded-xl border border-[#FDE68A] bg-white px-3 py-2 text-left transition hover:border-[#F59E0B] disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      <div>
                        <p className="text-xs font-bold text-[#18181B]">{lang === 'id' ? wt.idL : wt.enL}</p>
                        <p className="font-mono text-[10px] tabular-nums text-[#71717A]">
                          {lang === 'id' ? 'Biaya' : 'Cost'} {formatIdr(wt.cost)} · {lang === 'id' ? 'Est. Amplop' : 'Est. Gifts'} {formatIdr(wt.amplop)}
                        </p>
                      </div>
                      <span className={`shrink-0 rounded-lg px-2 py-1 font-mono text-[10px] font-bold ${poor ? 'bg-[#FFE4E6] text-[#BE123C]' : 'bg-[#FF6B6B] text-white'}`}>
                        {poor ? (lang === 'id' ? 'Saldo kurang' : 'Low cash') : lang === 'id' ? 'Pilih' : 'Select'}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}

            <div className="flex flex-wrap gap-2">
              {partner.relationshipStage === 'crush' && (
                <button
                  type="button"
                  onClick={() => advancePartnerStage()}
                  className="min-h-[44px] flex-1 rounded-2xl bg-[#FF6B6B] py-2.5 text-xs font-extrabold text-white hover:bg-[#E11D48]"
                >
                  {lang === 'id' ? 'Ajak Pacaran Resmi' : 'Start Dating Officially'}
                </button>
              )}

              {partner.relationshipStage === 'dating' && (
                <button
                  type="button"
                  disabled={!gates.canAdultMarriage || life.cash < 4_000_000}
                  onClick={() => advancePartnerStage()}
                  className="min-h-[44px] flex-1 rounded-2xl bg-[#FF6B6B] py-2.5 text-xs font-extrabold text-white hover:bg-[#E11D48] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {!gates.canAdultMarriage
                    ? `${lang === 'id' ? 'Lamaran' : 'Propose'} · ${unlockBadgeText(AGE_GATES.MARRIAGE_MIN, lang)}`
                    : life.cash < 4_000_000
                    ? `${lang === 'id' ? 'Saldo tidak cukup' : 'Insufficient funds'} (Rp 4 jt)`
                    : lang === 'id' ? 'Lamar Pasangan (Rp 4 jt)' : 'Propose (Rp 4M)'}
                </button>
              )}

              {partner.relationshipStage === 'engaged' && (
                <button
                  type="button"
                  disabled={!gates.canAdultMarriage}
                  onClick={() => setShowWeddingPicker((v) => !v)}
                  className="min-h-[44px] flex-1 rounded-2xl bg-[#FF6B6B] py-2.5 text-xs font-extrabold text-white hover:bg-[#E11D48] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {!gates.canAdultMarriage
                    ? `${lang === 'id' ? 'Menikah' : 'Marry'} · ${unlockBadgeText(AGE_GATES.MARRIAGE_MIN, lang)}`
                    : showWeddingPicker
                    ? lang === 'id' ? 'Tutup Pilihan Resepsi' : 'Close Wedding Planner'
                    : lang === 'id' ? 'Rencanakan Pernikahan (Mulai Rp 5 jt) →' : 'Plan Wedding (From Rp 5M) →'}
                </button>
              )}

              {partner.relationshipStage === 'married' && (
                <button
                  type="button"
                  onClick={haveChildWithPartner}
                  className="flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-2xl bg-[#8B5CF6] py-2.5 text-xs font-extrabold text-white hover:bg-[#7C3AED]"
                >
                  <Baby className="h-4 w-4" />
                  {lang === 'id' ? 'Sambut Buah Hati (Penerus Gen 2)' : 'Welcome a Child (Gen 2 Heir)'}
                </button>
              )}
            </div>
          </div>
        ) : gates.canTeenDating ? (
          <div className="flex items-center justify-between gap-3 rounded-2xl border border-[#FDE68A] bg-[#FFFBEB] p-3.5">
            <div>
              <p className="font-display text-sm font-extrabold text-[#B45309]">
                {gates.canAdultMarriage
                  ? lang === 'id' ? 'TemuSapa · Aplikasi Kencan Kuning' : 'TemuSapa · Dating App'
                  : lang === 'id' ? 'TemuSapa Remaja · Cinta Monyet SMA' : 'High School Crushes (Age 15–17)'}
              </p>
              <p className="text-[11px] text-[#78350F]">
                {lang === 'id'
                  ? `Sisa ${life.temuSapaLeftThisYear} sapa tahun ini${gates.canAdultMarriage ? ' — temukan pasangan hidupmu.' : ' — lamaran & menikah terbuka di Usia 18.'}`
                  : `${life.temuSapaLeftThisYear} matches left this year${gates.canAdultMarriage ? ' — meet someone special.' : ' — marriage unlocks at Age 18.'}`}
              </p>
            </div>
            <button
              id="btn-open-temusapa"
              type="button"
              disabled={life.temuSapaLeftThisYear <= 0}
              onClick={() => useTemuSapa()}
              className="min-h-[44px] shrink-0 rounded-xl bg-[#F59E0B] px-3.5 py-2 text-xs font-extrabold text-white hover:bg-[#D97706] disabled:opacity-40"
            >
              {lang === 'id' ? 'Sapa →' : 'Match →'}
            </button>
          </div>
        ) : (
          <div className="rounded-2xl border border-[#E8E4DC] bg-[#FAF8F5] p-3.5 text-xs text-[#52525B]">
            {life.age <= 5
              ? lang === 'id'
                ? 'Fokus tumbuh besar bersama Ibu, Bapak, dan saudara dulu ya! Fitur asmara terbuka mulai Usia 15.'
                : 'Focus on growing up with your parents and siblings! Crushes unlock at Age 15 and marriage at Age 18.'
              : lang === 'id'
              ? 'Nikmati pertemanan sekolah dulu! Cinta monyet SMA terbuka di Usia 15, sementara pernikahan terbuka di Usia 18.'
              : 'Enjoy childhood friendships first! Teen crushes unlock at Age 15; marriage unlocks at Age 18.'}
          </div>
        )}
      </section>

      {/* Contact Book Filters + Cards */}
      <section className="rounded-3xl border border-[#E8E4DC] bg-white p-4 space-y-3 shadow-2xs">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="flex items-center gap-2 font-display text-sm font-extrabold text-[#18181B]">
            <Users className="h-4 w-4 text-[#3B82F6]" />
            {lang === 'id' ? `Buku Kontak (${life.people.length})` : `Contact Book (${life.people.length})`}
          </h3>
          <div className="flex gap-1">
            {(
              [
                { id: 'all', idL: 'Semua', enL: 'All' },
                { id: 'family', idL: 'Keluarga', enL: 'Family' },
                { id: 'friends', idL: 'Teman', enL: 'Friends' },
                { id: 'work', idL: 'Kerja', enL: 'Work' },
              ] as const
            ).map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id)}
                className={`min-h-[34px] rounded-lg px-2.5 py-1 text-[11px] font-bold ${
                  filter === f.id ? 'bg-[#18181B] text-white' : 'bg-[#FAF8F5] text-[#52525B]'
                }`}
              >
                {lang === 'id' ? f.idL : f.enL}
              </button>
            ))}
          </div>
        </div>

        {/* Selected Contact Detail Card */}
        {selectedPerson && (
          <div className="rounded-2xl border-[1.5px] border-[#BFDBFE] bg-[#EFF6FF]/50 p-4 space-y-3">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <AvatarSvg
                  config={selectedPerson.avatar}
                  size={60}
                  age={selectedPerson.age}
                  expressionOverride={selectedPerson.expression}
                />
                <div>
                  <p className="font-display text-base font-extrabold text-[#18181B]">
                    {selectedPerson.name} {!selectedPerson.alive && '(ALM.)'}
                  </p>
                  <p className="text-xs text-[#52525B]">
                    {selectedPerson.occupation[lang]} · {lang === 'id' ? `Umur ${selectedPerson.age}` : `Age ${selectedPerson.age}`}
                  </p>
                  <p className="mt-0.5 font-mono text-[10px] font-bold tabular-nums text-[#1D4ED8]">
                    {selectedPerson.role === 'child'
                      ? `${lang === 'id' ? 'Rapor' : 'Grades'} ${selectedPerson.childGrades ?? 80}/100 · ${lang === 'id' ? 'Wasiat' : 'Estate'} ${formatIdr(Math.max(0, netWorth))}`
                      : `${lang === 'id' ? 'Penghasilan' : 'Income'}: ${formatIdr(selectedPerson.monthlyIncome)}/bln`}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedPersonId(null)}
                className="min-h-[36px] min-w-[36px] rounded-xl text-xs font-bold text-[#71717A] hover:bg-white hover:text-[#18181B]"
                aria-label="Close"
              >
                ✕
              </button>
            </div>

            {/* Active Parenting Style Selector for Living Children (Shapes Gen 2 Heir!) */}
            {selectedPerson.role === 'child' && selectedPerson.alive && (
              <div className="rounded-xl border border-[#DDD6FE] bg-white p-3 space-y-2">
                <p className="font-mono text-[10px] font-extrabold uppercase text-[#6D28D9]">
                  {lang === 'id' ? 'Pola Asuh (Membentuk Sifat & Stat Penerus Gen 2)' : 'Parenting Style (Shapes Gen 2 Heir Stats & Traits)'}
                </p>
                <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
                  {PARENTING_STYLES.map((ps) => {
                    const active = (selectedPerson.childParentingStyle ?? 'balanced') === ps.id;
                    return (
                      <button
                        key={ps.id}
                        type="button"
                        onClick={() => setChildParentingStyle(selectedPerson.id, ps.id)}
                        className={`rounded-xl border px-2 py-1.5 text-left transition ${
                          active
                            ? 'border-[#8B5CF6] bg-[#F5F3FF] text-[#6D28D9]'
                            : 'border-[#E8E4DC] bg-[#FAF8F5] text-[#52525B]'
                        }`}
                      >
                        <p className="text-[11px] font-extrabold">{lang === 'id' ? ps.idL : ps.enL}</p>
                        <p className="text-[9px] text-[#71717A]">{lang === 'id' ? ps.hintId : ps.hintEn}</p>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Strictly hide live actions for deceased (ALM.) NPCs */}
            {selectedPerson.alive ? (
              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  disabled={selectedPerson.interactedCountThisYear >= 2}
                  onClick={() => interactWithPerson(selectedPerson.id, 'meet')}
                  className="flex min-h-[44px] items-center justify-center gap-1 rounded-xl border border-[#BFDBFE] bg-white py-2 text-[11px] font-bold text-[#18181B] disabled:opacity-40"
                >
                  <Sparkles className="h-3.5 w-3.5 text-[#3B82F6]" />
                  {lang === 'id' ? 'Ketemu' : 'Meet'}
                </button>
                <button
                  type="button"
                  disabled={selectedPerson.interactedCountThisYear >= 2}
                  onClick={() => interactWithPerson(selectedPerson.id, 'honest')}
                  className="flex min-h-[44px] items-center justify-center gap-1 rounded-xl border border-[#BFDBFE] bg-white py-2 text-[11px] font-bold text-[#18181B] disabled:opacity-40"
                >
                  <MessageCircle className="h-3.5 w-3.5 text-[#8B5CF6]" />
                  {lang === 'id' ? 'Bicara Jujur' : 'Honest Talk'}
                </button>
                <button
                  type="button"
                  disabled={
                    selectedPerson.interactedCountThisYear >= 2 ||
                    !gates.canStudentHustle ||
                    life.cash < treatCost
                  }
                  onClick={() => interactWithPerson(selectedPerson.id, 'treat')}
                  className="flex min-h-[44px] items-center justify-center gap-1 rounded-xl border border-[#BFDBFE] bg-white py-2 text-[11px] font-bold text-[#18181B] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <UtensilsCrossed className="h-3.5 w-3.5 text-[#FF6B6B]" />
                  {!gates.canStudentHustle
                    ? unlockBadgeText(15, lang)
                    : life.cash < treatCost
                    ? lang === 'id' ? 'Saldo kurang' : 'Low cash'
                    : lang === 'id' ? `Traktir ${formatIdr(treatCost)}` : `Treat ${formatIdr(treatCost)}`}
                </button>
              </div>
            ) : (
              <p className="rounded-xl bg-white/80 px-3 py-2 text-xs italic text-[#71717A]">
                {lang === 'id'
                  ? 'Mengenang jasa dan kehangatan almarhum dalam doa.'
                  : 'Cherishing their warmth and quiet memories.'}
              </p>
            )}

            <div className="space-y-1">
              <p className="font-mono text-[10px] font-bold uppercase text-[#71717A]">
                {lang === 'id' ? 'YANG DIA INGAT' : 'SHARED MEMORIES'}
              </p>
              {selectedPerson.memories.slice(0, 4).map((m, i) => (
                <p key={i} className="text-xs text-[#3F3F46]">
                  · <span className="font-mono text-[10px] tabular-nums text-[#71717A]">{m.year}</span> — {m.text[lang]}
                </p>
              ))}
            </div>
          </div>
        )}

        <div className="space-y-2">
          {filteredPeople.map((person) => (
            <button
              key={person.id}
              type="button"
              onClick={() => setSelectedPersonId(person.id)}
              className="flex min-h-[60px] w-full items-center justify-between gap-3 rounded-2xl border border-[#F4F1EA] bg-[#FAF8F5] p-3 text-left transition hover:border-[#3B82F6]"
            >
              <div className="flex items-center gap-3 min-w-0">
                <AvatarSvg
                  config={person.avatar}
                  size={44}
                  age={person.age}
                  expressionOverride={person.expression}
                />
                <div className="min-w-0">
                  <p className="truncate text-xs font-extrabold text-[#18181B]">
                    {person.name} {!person.alive && <span className="text-[#71717A]">(ALM.)</span>}
                  </p>
                  <p className="truncate text-[11px] text-[#71717A]">
                    {person.occupation[lang]} · {person.age} {lang === 'id' ? 'th' : 'yo'}
                    {person.sickThisYear && person.alive && (
                      <span className="ml-1.5 font-bold text-[#E11D48]">
                        · {lang === 'id' ? 'Sedang sakit' : 'Sick'}
                      </span>
                    )}
                  </p>
                </div>
              </div>
              <div className="shrink-0 text-right">
                <span className="font-mono text-xs font-extrabold tabular-nums text-[#18181B]">{person.bond}</span>
                <div className="mt-1 h-1.5 w-14 overflow-hidden rounded-full bg-[#E8E4DC]">
                  <div
                    className="h-full rounded-full bg-[#FF6B6B]"
                    style={{ width: `${person.bond}%` }}
                  />
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Pet Adoption (Strictly Age 8+ & Cash Guarded) */}
      <section className="rounded-3xl border border-[#E8E4DC] bg-white p-4 space-y-3 shadow-2xs">
        <div className="flex items-center justify-between">
          <h3 className="flex items-center gap-2 font-display text-sm font-extrabold text-[#18181B]">
            <Cat className="h-4 w-4 text-[#14B8A6]" />
            {lang === 'id' ? `Peliharaan (${life.pets.filter((p) => p.alive).length})` : `Pets (${life.pets.filter((p) => p.alive).length})`}
          </h3>
          {!gates.canAdoptPet && (
            <span className="inline-flex items-center gap-1 rounded-full border border-[#E8E4DC] bg-[#FAF8F5] px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#71717A]">
              <Lock className="h-3 w-3" />
              {unlockBadgeText(AGE_GATES.PET_ADOPT_MIN, lang)}
            </span>
          )}
        </div>

        {life.pets.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {life.pets.map((pet) => (
              <span
                key={pet.id}
                className="rounded-xl border border-[#99F6E4] bg-[#F0FDFA] px-3 py-1 text-xs font-bold tabular-nums text-[#0F766E]"
              >
                {pet.name} · {pet.alive ? `${formatIdr(pet.monthlyCost)}/bln` : 'ALM.'}
              </span>
            ))}
          </div>
        )}

        {gates.canAdoptPet ? (
          <>
            <input
              type="text"
              maxLength={18}
              value={petNameDraft}
              onChange={(e) => setPetNameDraft(e.target.value)}
              placeholder={lang === 'id' ? 'Nama peliharaan (mis. Mochi)...' : 'Pet name (e.g. Mochi)...'}
              className="min-h-[44px] w-full rounded-xl border border-[#E8E4DC] bg-[#FAF8F5] px-3 py-2 text-xs text-[#18181B]"
            />
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
              {PETS_CATALOG.map((pet) => {
                const poor = life.cash < pet.adoptFee;
                return (
                  <button
                    key={pet.kind}
                    type="button"
                    disabled={poor}
                    onClick={() => {
                      adoptPet(pet.kind, petNameDraft);
                      setPetNameDraft('');
                    }}
                    className="min-h-[56px] rounded-2xl border border-[#E8E4DC] bg-[#FAF8F5] p-3 text-left transition hover:border-[#14B8A6] disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <p className="text-xs font-bold text-[#18181B]">{pet.name[lang]}</p>
                    <p className="mt-0.5 font-mono text-[10px] font-bold tabular-nums text-[#0F766E]">
                      {formatIdr(pet.adoptFee)} · {formatIdr(pet.monthlyCost)}/bln
                    </p>
                    {poor && (
                      <p className="mt-0.5 font-mono text-[10px] font-bold text-[#BE123C]">
                        {lang === 'id' ? 'Saldo tidak cukup' : 'Insufficient funds'}
                      </p>
                    )}
                  </button>
                );
              })}
            </div>
          </>
        ) : (
          <p className="text-xs text-[#71717A]">
            {lang === 'id'
              ? 'Adopsi kucing atau anjing terbuka saat sudah cukup mandiri di Usia 8.'
              : 'Adopting your own pet unlocks at Age 8.'}
          </p>
        )}
      </section>
    </div>
  );
}
