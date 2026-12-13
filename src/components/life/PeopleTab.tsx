import { useState } from 'react';
import { Baby, Cat, Heart, MessageCircle, Sparkles, UtensilsCrossed, Users } from 'lucide-react';
import { Language } from '@/types/story';
import { LifePerson, LifeState } from '@/life/types';
import { useLifeStore } from '@/life/useLifeStore';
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

export function PeopleTab({ life, lang }: Props) {
  const useTemuSapa = useLifeStore((s) => s.useTemuSapa);
  const interactWithPerson = useLifeStore((s) => s.interactWithPerson);
  const advancePartnerStage = useLifeStore((s) => s.advancePartnerStage);
  const haveChildWithPartner = useLifeStore((s) => s.haveChildWithPartner);
  const adoptPet = useLifeStore((s) => s.adoptPet);

  const [filter, setFilter] = useState<'all' | 'family' | 'friends' | 'work'>('all');
  const [selectedPersonId, setSelectedPersonId] = useState<string | null>(null);
  const [petNameDraft, setPetNameDraft] = useState('');

  const partner = life.people.find((p) => p.role === 'partner' && p.alive);
  const netWorth = computeNetWorth(life).total;

  const filteredPeople = life.people.filter((p) => {
    if (filter === 'all') return true;
    if (filter === 'family') return ['parent', 'sibling', 'partner', 'child'].includes(p.role);
    if (filter === 'friends') return p.role === 'friend';
    return p.role === 'coworker';
  });

  const selectedPerson: LifePerson | undefined = life.people.find((p) => p.id === selectedPersonId);

  return (
    <div className="space-y-4">
      {/* Partner & TemuSapa Dating App */}
      <section className="rounded-3xl border border-[#FECDD3] bg-white p-4 space-y-3 shadow-2xs">
        <div className="flex items-center justify-between">
          <h3 className="flex items-center gap-2 font-display text-sm font-extrabold text-[#18181B]">
            <Heart className="h-4 w-4 text-[#FF6B6B]" />
            {lang === 'id' ? 'Pasangan & Perjalanan Hubungan' : 'Partner & Romance Journey'}
          </h3>
          {partner && (
            <span className="rounded-full bg-[#FFF1F2] px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#BE123C]">
              {partner.bond}/100
            </span>
          )}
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
            </div>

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

            <div className="flex flex-wrap gap-2">
              {partner.relationshipStage !== 'married' ? (
                <button
                  type="button"
                  onClick={advancePartnerStage}
                  className="flex-1 rounded-2xl bg-[#FF6B6B] py-2.5 text-xs font-extrabold text-white hover:bg-[#E11D48]"
                >
                  {partner.relationshipStage === 'crush'
                    ? lang === 'id' ? 'Ajak Pacaran Resmi' : 'Start Dating'
                    : partner.relationshipStage === 'dating'
                    ? lang === 'id' ? 'Lamar Pasangan (Rp 4 jt)' : 'Propose (Rp 4M)'
                    : lang === 'id' ? 'Menikah Resmi! (Rp 25 jt)' : 'Get Married! (Rp 25M)'}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={haveChildWithPartner}
                  className="flex flex-1 items-center justify-center gap-1.5 rounded-2xl bg-[#8B5CF6] py-2.5 text-xs font-extrabold text-white hover:bg-[#7C3AED]"
                >
                  <Baby className="h-4 w-4" />
                  {lang === 'id' ? 'Sambut Buah Hati (Penerus Gen 2)' : 'Welcome a Child (Gen 2 Heir)'}
                </button>
              )}
            </div>
          </div>
        ) : life.age >= 17 ? (
          <div className="flex items-center justify-between gap-3 rounded-2xl border border-[#FDE68A] bg-[#FFFBEB] p-3.5">
            <div>
              <p className="font-display text-sm font-extrabold text-[#B45309]">
                TemuSapa · {lang === 'id' ? 'Aplikasi Kencan Kuning' : 'Yellow Dating App'}
              </p>
              <p className="text-[11px] text-[#78350F]">
                {lang === 'id'
                  ? `Sisa ${life.temuSapaLeftThisYear} sapa tahun ini — temukan pasangan hidupmu.`
                  : `${life.temuSapaLeftThisYear} swipes left this year — meet someone special.`}
              </p>
            </div>
            <button
              id="btn-open-temusapa"
              type="button"
              disabled={life.temuSapaLeftThisYear <= 0}
              onClick={() => useTemuSapa()}
              className="shrink-0 rounded-xl bg-[#F59E0B] px-3.5 py-2 text-xs font-extrabold text-white hover:bg-[#D97706] disabled:opacity-40"
            >
              {lang === 'id' ? 'Sapa →' : 'Match →'}
            </button>
          </div>
        ) : (
          <p className="text-xs text-[#71717A]">
            {lang === 'id' ? 'TemuSapa terbuka mulai usia 17 tahun.' : 'TemuSapa unlocks at age 17.'}
          </p>
        )}
      </section>

      {/* Contact Book Filters + Cards */}
      <section className="rounded-3xl border border-[#E8E4DC] bg-white p-4 space-y-3">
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
                className={`rounded-lg px-2 py-1 text-[10px] font-bold ${
                  filter === f.id ? 'bg-[#18181B] text-white' : 'bg-[#FAF8F5] text-[#52525B]'
                }`}
              >
                {lang === 'id' ? f.idL : f.enL}
              </button>
            ))}
          </div>
        </div>

        {/* Selected Contact Detail Drawer Card */}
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
                  <p className="mt-0.5 font-mono text-[10px] font-bold text-[#1D4ED8]">
                    {selectedPerson.role === 'child'
                      ? `${lang === 'id' ? 'Estimasi Wasiat' : 'Est. Inheritance'}: ${formatIdr(Math.max(0, netWorth))}`
                      : `${lang === 'id' ? 'Penghasilan' : 'Income'}: ${formatIdr(selectedPerson.monthlyIncome)}/bln`}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedPersonId(null)}
                className="text-xs font-bold text-[#71717A] hover:text-[#18181B]"
              >
                ✕
              </button>
            </div>

            {selectedPerson.alive && (
              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  disabled={selectedPerson.interactedCountThisYear >= 2}
                  onClick={() => interactWithPerson(selectedPerson.id, 'meet')}
                  className="flex items-center justify-center gap-1 rounded-xl border border-[#BFDBFE] bg-white py-2 text-[11px] font-bold text-[#18181B] disabled:opacity-40"
                >
                  <Sparkles className="h-3.5 w-3.5 text-[#3B82F6]" />
                  {lang === 'id' ? 'Ketemu' : 'Meet'}
                </button>
                <button
                  type="button"
                  disabled={selectedPerson.interactedCountThisYear >= 2}
                  onClick={() => interactWithPerson(selectedPerson.id, 'honest')}
                  className="flex items-center justify-center gap-1 rounded-xl border border-[#BFDBFE] bg-white py-2 text-[11px] font-bold text-[#18181B] disabled:opacity-40"
                >
                  <MessageCircle className="h-3.5 w-3.5 text-[#8B5CF6]" />
                  {lang === 'id' ? 'Bicara Jujur' : 'Honest Talk'}
                </button>
                <button
                  type="button"
                  disabled={selectedPerson.interactedCountThisYear >= 2}
                  onClick={() => interactWithPerson(selectedPerson.id, 'treat')}
                  className="flex items-center justify-center gap-1 rounded-xl border border-[#BFDBFE] bg-white py-2 text-[11px] font-bold text-[#18181B] disabled:opacity-40"
                >
                  <UtensilsCrossed className="h-3.5 w-3.5 text-[#FF6B6B]" />
                  {lang === 'id' ? 'Traktir 500rb' : 'Treat 500k'}
                </button>
              </div>
            )}

            <div className="space-y-1">
              <p className="font-mono text-[10px] font-bold uppercase text-[#71717A]">
                {lang === 'id' ? 'YANG DIA INGAT' : 'SHARED MEMORIES'}
              </p>
              {selectedPerson.memories.slice(0, 3).map((m, i) => (
                <p key={i} className="text-xs text-[#3F3F46]">
                  · <span className="font-mono text-[10px] text-[#71717A]">{m.year}</span> — {m.text[lang]}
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
              className="flex w-full items-center justify-between gap-3 rounded-2xl border border-[#F4F1EA] bg-[#FAF8F5] p-3 text-left transition hover:border-[#3B82F6]"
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
                    {person.sickThisYear && (
                      <span className="ml-1.5 font-bold text-[#E11D48]">
                        · {lang === 'id' ? 'Sedang sakit' : 'Sick'}
                      </span>
                    )}
                  </p>
                </div>
              </div>
              <div className="shrink-0 text-right">
                <span className="font-mono text-xs font-extrabold text-[#18181B]">{person.bond}</span>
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

      {/* Pet Adoption */}
      <section className="rounded-3xl border border-[#E8E4DC] bg-white p-4 space-y-3">
        <h3 className="flex items-center gap-2 font-display text-sm font-extrabold text-[#18181B]">
          <Cat className="h-4 w-4 text-[#14B8A6]" />
          {lang === 'id' ? `Peliharaan (${life.pets.filter((p) => p.alive).length})` : `Pets (${life.pets.filter((p) => p.alive).length})`}
        </h3>
        {life.pets.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {life.pets.map((pet) => (
              <span
                key={pet.id}
                className="rounded-xl border border-[#99F6E4] bg-[#F0FDFA] px-3 py-1 text-xs font-bold text-[#0F766E]"
              >
                {pet.name} · {pet.alive ? `${formatIdr(pet.monthlyCost)}/bln` : 'ALM.'}
              </span>
            ))}
          </div>
        )}
        <input
          type="text"
          maxLength={18}
          value={petNameDraft}
          onChange={(e) => setPetNameDraft(e.target.value)}
          placeholder={lang === 'id' ? 'Nama peliharaan (mis. Mochi)...' : 'Pet name (e.g. Mochi)...'}
          className="w-full rounded-xl border border-[#E8E4DC] bg-[#FAF8F5] px-3 py-2 text-xs text-[#18181B]"
        />
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
          {PETS_CATALOG.map((pet) => (
            <button
              key={pet.kind}
              type="button"
              onClick={() => {
                adoptPet(pet.kind, petNameDraft);
                setPetNameDraft('');
              }}
              className="rounded-2xl border border-[#E8E4DC] bg-[#FAF8F5] p-3 text-left transition hover:border-[#14B8A6]"
            >
              <p className="text-xs font-bold text-[#18181B]">{pet.name[lang]}</p>
              <p className="mt-0.5 font-mono text-[10px] font-bold text-[#0F766E]">
                {formatIdr(pet.adoptFee)} · {formatIdr(pet.monthlyCost)}/bln
              </p>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
