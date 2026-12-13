import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Dices,
  MapPin,
  Play,
  ShieldCheck,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import {
  AccessoryId,
  AmbitionId,
  AvatarConfig,
  HairStyleId,
  Language,
  OriginId,
  OutfitId,
  TraitId,
} from '@/types/story';
import { LifeDifficulty, LifeGender, LifeSetupConfig, LifeStartStage } from '@/life/types';
import {
  FAMILY_BACKGROUNDS,
  INDONESIAN_CITIES,
  INDONESIAN_FIRST_NAMES,
  INDONESIAN_SURNAMES,
} from '@/life/data/worldData';
import {
  AMBITION_OPTIONS,
  BACKDROP_COLORS,
  DEFAULT_AVATAR,
  HAIR_COLORS,
  ORIGIN_OPTIONS,
  OUTFIT_COLORS,
  SKIN_TONES,
  TRAIT_OPTIONS,
} from '@/data/characterOptions';
import { AvatarSvg } from '@/components/AvatarSvg';
import { soundEngine } from '@/engine/audio';

interface Props {
  lang: Language;
  onStart: (config: LifeSetupConfig) => void;
  onBack: () => void;
}

const HAIR_STYLES: { id: HairStyleId; labelId: string; labelEn: string }[] = [
  { id: 'short', labelId: 'Pendek', labelEn: 'Short' },
  { id: 'sidepart', labelId: 'Belah Pinggir', labelEn: 'Side Part' },
  { id: 'fringe', labelId: 'Comma / Poni', labelEn: 'Fringe' },
  { id: 'curly', labelId: 'Keriting', labelEn: 'Curly' },
  { id: 'bob', labelId: 'Bob', labelEn: 'Bob' },
  { id: 'wavy', labelId: 'Panjang Ikal', labelEn: 'Wavy Long' },
  { id: 'bun', labelId: 'Cepol', labelEn: 'Bun' },
  { id: 'hijab', labelId: 'Hijab', labelEn: 'Hijab' },
];

const ACCESSORIES: { id: AccessoryId; labelId: string; labelEn: string }[] = [
  { id: 'none', labelId: 'Tanpa', labelEn: 'None' },
  { id: 'round_glasses', labelId: 'Kacamata Bulat', labelEn: 'Round Glasses' },
  { id: 'square_glasses', labelId: 'Kacamata Kotak', labelEn: 'Square Glasses' },
  { id: 'earrings', labelId: 'Anting', labelEn: 'Earrings' },
  { id: 'headphones', labelId: 'Headphone', labelEn: 'Headphones' },
];

const OUTFITS: { id: OutfitId; labelId: string; labelEn: string }[] = [
  { id: 'crewneck', labelId: 'Kasual', labelEn: 'Crewneck' },
  { id: 'blazer', labelId: 'Blazer', labelEn: 'Blazer' },
  { id: 'batik', labelId: 'Batik', labelEn: 'Batik' },
  { id: 'denim', labelId: 'Denim', labelEn: 'Denim' },
  { id: 'hoodie', labelId: 'Hoodie', labelEn: 'Hoodie' },
  { id: 'cardigan', labelId: 'Cardigan', labelEn: 'Cardigan' },
];

export function LifeSetupWizard({ lang, onStart, onBack }: Props) {
  const [step, setStep] = useState<1 | 2>(1);
  const [startStage, setStartStage] = useState<LifeStartStage>('birth');
  const [cityId, setCityId] = useState<string>('jakarta');
  const [familyBgId, setFamilyBgId] = useState<string>('civil_servant');
  const [difficulty, setDifficulty] = useState<LifeDifficulty>('normal');
  const [reflectivePause, setReflectivePause] = useState<boolean>(true);
  const [explainImportant, setExplainImportant] = useState<boolean>(true);

  const [name, setName] = useState<string>('Kevin Pratama');
  const [gender, setGender] = useState<LifeGender>('male');
  const [birthYear, setBirthYear] = useState<number>(2006);
  const [originId, setOriginId] = useState<OriginId>('scholarship');
  const [traits, setTraits] = useState<TraitId[]>(['pragmatic', 'observant']);
  const [ambitionId, setAmbitionId] = useState<AmbitionId>('financial_freedom');
  const [avatar, setAvatar] = useState<AvatarConfig>(DEFAULT_AVATAR);

  const rollFamily = () => {
    soundEngine.playClick();
    const lucky = Math.floor(Math.random() * 500) === 0;
    if (lucky) {
      setFamilyBgId('dynasty_conglomerate');
      return;
    }
    const common = FAMILY_BACKGROUNDS.filter((f) => f.rarity !== 'rare_dynasty');
    const pick = common[Math.floor(Math.random() * common.length)];
    setFamilyBgId(pick.id);
  };

  const randomizeIdentity = () => {
    soundEngine.playClick();
    const g: LifeGender = Math.random() < 0.5 ? 'male' : 'female';
    const firstPool = INDONESIAN_FIRST_NAMES[g];
    const first = firstPool[Math.floor(Math.random() * firstPool.length)];
    const last = INDONESIAN_SURNAMES[Math.floor(Math.random() * INDONESIAN_SURNAMES.length)];
    setGender(g);
    setName(`${first} ${last}`);
    setBirthYear(1998 + Math.floor(Math.random() * 11));
    setAvatar({
      skinTone: SKIN_TONES[Math.floor(Math.random() * SKIN_TONES.length)],
      hairStyle: HAIR_STYLES[Math.floor(Math.random() * HAIR_STYLES.length)].id,
      hairColor: HAIR_COLORS[Math.floor(Math.random() * HAIR_COLORS.length)],
      expression: 'happy',
      accessory: ACCESSORIES[Math.floor(Math.random() * ACCESSORIES.length)].id,
      outfit: OUTFITS[Math.floor(Math.random() * OUTFITS.length)].id,
      outfitColor: OUTFIT_COLORS[Math.floor(Math.random() * OUTFIT_COLORS.length)],
      backdropColor: BACKDROP_COLORS[Math.floor(Math.random() * BACKDROP_COLORS.length)],
    });
  };

  const toggleTrait = (id: TraitId) => {
    soundEngine.playClick();
    setTraits((prev) => {
      if (prev.includes(id)) return prev.length > 1 ? prev.filter((t) => t !== id) : prev;
      if (prev.length >= 3) return [...prev.slice(1), id];
      return [...prev, id];
    });
  };

  const handleLaunch = () => {
    onStart({
      name: name.trim() || 'Kevin Pratama',
      gender,
      birthYear,
      startStage,
      cityId,
      familyBackgroundId: familyBgId,
      difficulty,
      originId,
      traits,
      ambitionId,
      avatar,
      reflectivePause,
      explainImportant,
    });
  };

  const selectedBg = FAMILY_BACKGROUNDS.find((f) => f.id === familyBgId) ?? FAMILY_BACKGROUNDS[0];

  return (
    <main className="relative z-10 mx-auto w-full max-w-3xl flex-1 px-4 pt-6 pb-16 sm:px-6">
      {/* Header Row */}
      <div className="mb-5 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => (step === 2 ? setStep(1) : onBack())}
          className="inline-flex items-center gap-1.5 rounded-xl border border-[#E8E4DC] bg-white px-3 py-2 text-xs font-bold text-[#52525B] hover:border-[#18181B] hover:text-[#18181B]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          {step === 2
            ? lang === 'id' ? 'Langkah 1/2' : 'Step 1/2'
            : lang === 'id' ? 'Menu Utama' : 'Main Menu'}
        </button>

        <div className="flex items-center gap-2">
          <span className="rounded-full border border-[#FDE68A] bg-[#FFFBEB] px-3 py-1 font-mono text-[11px] font-bold text-[#B45309]">
            {lang === 'id' ? `LANGKAH ${step}/2` : `STEP ${step}/2`}
          </span>
          <button
            id="btn-quick-start-life"
            type="button"
            onClick={handleLaunch}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#FF6B6B] px-3.5 py-2 text-xs font-bold text-white shadow-xs hover:bg-[#E11D48]"
          >
            <Play className="h-3.5 w-3.5 fill-current" />
            {lang === 'id' ? 'Mulai Cepat' : 'Quick Start'}
          </button>
        </div>
      </div>

      {step === 1 ? (
        <motion.div
          key="step-1"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6 rounded-3xl border-[1.5px] border-[#E8E4DC] bg-white p-5 sm:p-7 shadow-sm"
        >
          <div>
            <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#FF6B6B]">
              {lang === 'id' ? 'PENGATURAN DUNIA' : 'WORLD SETUP'}
            </p>
            <h1 className="mt-1 font-display text-2xl sm:text-3xl font-extrabold text-[#18181B]">
              {lang === 'id' ? 'Tumbuh di Mana?' : 'Where Do You Begin?'}
            </h1>
          </div>

          {/* Start Stage */}
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-wider text-[#71717A]">
              {lang === 'id' ? 'Mulai Dari' : 'Starting Age'}
            </p>
            <div className="grid grid-cols-2 gap-3">
              {[
                {
                  id: 'birth' as const,
                  title: { id: 'Dari Lahir (Usia 0)', en: 'From Birth (Age 0)' },
                  sub: { id: 'Rasakan SD, lomba 17-an, SMP, hingga pensiun.', en: 'Experience childhood, school contests, all the way to 80+.' },
                },
                {
                  id: 'highschool' as const,
                  title: { id: 'Dari SMA (Usia 15)', en: 'From High School (Age 15)' },
                  sub: { id: 'Langsung masuk TKA, SPMB, SIM C, kampus & karier.', en: 'Jump straight into TKA exams, licenses, college & work.' },
                },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    setStartStage(opt.id);
                  }}
                  className={`rounded-2xl border-[1.5px] p-4 text-left transition ${
                    startStage === opt.id
                      ? 'border-[#18181B] bg-[#FAF8F5] shadow-2xs'
                      : 'border-[#E8E4DC] bg-white hover:border-[#A1A1AA]'
                  }`}
                >
                  <p className="font-display text-sm font-extrabold text-[#18181B]">
                    {opt.title[lang]}
                  </p>
                  <p className="mt-1 text-xs text-[#71717A]">{opt.sub[lang]}</p>
                </button>
              ))}
            </div>
          </div>

          {/* 13 Cities */}
          <div>
            <div className="mb-2 flex items-center justify-between">
              <p className="text-xs font-bold uppercase tracking-wider text-[#71717A]">
                <MapPin className="mr-1 inline h-3.5 w-3.5 text-[#FF6B6B]" />
                {lang === 'id' ? 'Tempat Tumbuh Besar (13 Kota)' : 'Hometown (13 Cities)'}
              </p>
            </div>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {INDONESIAN_CITIES.map((city) => {
                const active = cityId === city.id;
                return (
                  <button
                    key={city.id}
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      setCityId(city.id);
                    }}
                    className={`rounded-2xl border p-3 text-left transition ${
                      active
                        ? 'border-[#18181B] bg-[#FAF8F5] ring-1 ring-[#18181B]'
                        : 'border-[#E8E4DC] bg-white hover:border-[#A1A1AA]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-xs font-bold text-[#18181B]">{city.name}</span>
                      <span className="font-mono text-[10px] font-bold text-[#71717A]">
                        {city.airportCode}
                      </span>
                    </div>
                    {city.hardMode && (
                      <span className="mt-1 inline-block rounded-md bg-[#FFE4E6] px-1.5 py-0.5 font-mono text-[9px] font-bold text-[#BE123C]">
                        {lang === 'id' ? 'MODE SULIT' : 'HARD MODE'}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Family Background Card */}
          <div className="rounded-2xl border border-[#E8E4DC] bg-[#FAF8F5] p-4">
            <div className="flex items-center justify-between gap-2">
              <div>
                <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#71717A]">
                  {lang === 'id' ? 'KARTU KELUARGA (1/500 DINASTI LANGKA)' : 'FAMILY BACKGROUND (1/500 RARE DYNASTY)'}
                </p>
                <p className="mt-0.5 font-display text-base font-extrabold text-[#18181B]">
                  {selectedBg.label[lang]}
                </p>
                <p className="mt-0.5 text-xs text-[#52525B]">{selectedBg.description[lang]}</p>
              </div>
              <button
                type="button"
                onClick={rollFamily}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-[#E8E4DC] bg-white px-3 py-2 text-xs font-bold text-[#18181B] hover:border-[#18181B]"
              >
                <Dices className="h-3.5 w-3.5 text-[#8B5CF6]" />
                {lang === 'id' ? 'Acak' : 'Roll'}
              </button>
            </div>
          </div>

          {/* Difficulty & Toggles */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <p className="mb-1.5 text-xs font-bold uppercase tracking-wider text-[#71717A]">
                {lang === 'id' ? 'Cara Main' : 'Game Mode'}
              </p>
              <div className="flex gap-2">
                {(
                  [
                    { id: 'normal', idL: 'Normal', enL: 'Normal' },
                    { id: 'hard', idL: 'Sulit', enL: 'Hard' },
                    { id: 'sandbox', idL: 'Mode Bebas', enL: 'Sandbox+' },
                  ] as const
                ).map((d) => (
                  <button
                    key={d.id}
                    type="button"
                    onClick={() => setDifficulty(d.id)}
                    className={`flex-1 rounded-xl border px-2.5 py-2 text-xs font-bold transition ${
                      difficulty === d.id
                        ? 'border-[#18181B] bg-[#18181B] text-white'
                        : 'border-[#E8E4DC] bg-white text-[#52525B]'
                    }`}
                  >
                    {lang === 'id' ? d.idL : d.enL}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2 pt-1">
              <label className="flex cursor-pointer items-center justify-between rounded-xl border border-[#E8E4DC] bg-[#FAF8F5] px-3 py-2 text-xs font-semibold text-[#18181B]">
                <span>{lang === 'id' ? 'Jeda Reflektif 3 Detik (Pilihan Berisiko)' : '3s Reflective Pause (Risky Choices)'}</span>
                <input
                  type="checkbox"
                  checked={reflectivePause}
                  onChange={(e) => setReflectivePause(e.target.checked)}
                  className="h-4 w-4 accent-[#10B981]"
                />
              </label>
              <label className="flex cursor-pointer items-center justify-between rounded-xl border border-[#E8E4DC] bg-[#FAF8F5] px-3 py-2 text-xs font-semibold text-[#18181B]">
                <span>{lang === 'id' ? 'Tampilkan Petunjuk Dampak Pilihan' : 'Show Choice Impact Previews'}</span>
                <input
                  type="checkbox"
                  checked={explainImportant}
                  onChange={(e) => setExplainImportant(e.target.checked)}
                  className="h-4 w-4 accent-[#3B82F6]"
                />
              </label>
            </div>
          </div>

          <button
            id="btn-setup-step-next"
            type="button"
            onClick={() => {
              soundEngine.playClick();
              setStep(2);
            }}
            className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#18181B] py-3.5 text-sm font-bold text-white transition hover:bg-[#27272A]"
          >
            {lang === 'id' ? 'Lanjut ke Pas Foto & Kepribadian' : 'Next: Pas Foto & Personality'}
            <ArrowRight className="h-4 w-4" />
          </button>
        </motion.div>
      ) : (
        <motion.div
          key="step-2"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6 rounded-3xl border-[1.5px] border-[#E8E4DC] bg-white p-5 sm:p-7 shadow-sm"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#3B82F6]">
                {lang === 'id' ? 'IDENTITAS & PAS FOTO 3×4' : 'IDENTITY & PAS FOTO STUDIO'}
              </p>
              <h1 className="mt-1 font-display text-2xl sm:text-3xl font-extrabold text-[#18181B]">
                {lang === 'id' ? 'Siapa Kamu?' : 'Who Are You?'}
              </h1>
            </div>
            <button
              type="button"
              onClick={randomizeIdentity}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#E8E4DC] bg-[#FAF8F5] px-3.5 py-2 text-xs font-bold text-[#18181B] hover:border-[#18181B]"
            >
              <Dices className="h-3.5 w-3.5 text-[#FF6B6B]" />
              {lang === 'id' ? 'Acak Semua' : 'Randomize'}
            </button>
          </div>

          {/* Live Pas Foto Preview + Name/Year/Gender */}
          <div className="flex flex-col items-center gap-5 rounded-2xl border border-[#E8E4DC] bg-[#FAF8F5] p-4 sm:flex-row">
            <div className="flex flex-col items-center gap-1.5">
              <AvatarSvg
                config={avatar}
                size={112}
                age={startStage === 'birth' ? 0 : 15}
                stage={startStage === 'birth' ? 'toddler' : 'sma'}
                pasFotoYear={birthYear}
                label={name}
              />
              <span className="font-mono text-[10px] font-bold text-[#71717A]">
                {birthYear % 2 === 0
                  ? lang === 'id' ? 'Latar Biru · Tahun Genap' : 'Blue · Even Year'
                  : lang === 'id' ? 'Latar Merah · Tahun Ganjil' : 'Red · Odd Year'}
              </span>
            </div>

            <div className="w-full flex-1 space-y-3">
              <div>
                <label className="text-[11px] font-bold uppercase text-[#71717A]">
                  {lang === 'id' ? 'Nama Lengkap' : 'Full Name'}
                </label>
                <input
                  type="text"
                  maxLength={28}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-[#E8E4DC] bg-white px-3.5 py-2.5 text-sm font-bold text-[#18181B] focus:border-[#3B82F6] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] font-bold uppercase text-[#71717A]">
                    {lang === 'id' ? 'Tahun Lahir' : 'Birth Year'}
                  </label>
                  <div className="mt-1 flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setBirthYear((y) => Math.max(1985, y - 1))}
                      className="rounded-lg border border-[#E8E4DC] bg-white px-2.5 py-2 text-xs font-bold"
                    >
                      −
                    </button>
                    <span className="flex-1 text-center font-mono text-sm font-extrabold text-[#18181B]">
                      {birthYear}
                    </span>
                    <button
                      type="button"
                      onClick={() => setBirthYear((y) => Math.min(2015, y + 1))}
                      className="rounded-lg border border-[#E8E4DC] bg-white px-2.5 py-2 text-xs font-bold"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div>
                  <label className="text-[11px] font-bold uppercase text-[#71717A]">
                    {lang === 'id' ? 'Jenis Kelamin' : 'Gender'}
                  </label>
                  <div className="mt-1 grid grid-cols-2 gap-1.5">
                    {(['male', 'female'] as const).map((g) => (
                      <button
                        key={g}
                        type="button"
                        onClick={() => setGender(g)}
                        className={`rounded-xl border py-2 text-xs font-bold ${
                          gender === g
                            ? 'border-[#18181B] bg-[#18181B] text-white'
                            : 'border-[#E8E4DC] bg-white text-[#52525B]'
                        }`}
                      >
                        {g === 'male' ? (lang === 'id' ? 'Laki-laki' : 'Male') : lang === 'id' ? 'Perempuan' : 'Female'}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Modular SVG Avatar Controls */}
          <div className="space-y-3">
            <div>
              <p className="mb-1.5 text-[11px] font-bold uppercase text-[#71717A]">
                {lang === 'id' ? 'Warna Kulit & Rambut' : 'Skin Tone & Hair Color'}
              </p>
              <div className="flex flex-wrap items-center gap-2">
                {SKIN_TONES.map((hex) => (
                  <button
                    key={hex}
                    type="button"
                    onClick={() => setAvatar((a) => ({ ...a, skinTone: hex }))}
                    className={`h-7 w-7 rounded-full border-2 transition ${
                      avatar.skinTone === hex ? 'scale-110 border-[#18181B]' : 'border-white shadow-xs'
                    }`}
                    style={{ backgroundColor: hex }}
                    aria-label={hex}
                  />
                ))}
                <span className="mx-1 h-5 w-px bg-[#E8E4DC]" />
                {HAIR_COLORS.map((hex) => (
                  <button
                    key={hex}
                    type="button"
                    onClick={() => setAvatar((a) => ({ ...a, hairColor: hex }))}
                    className={`h-7 w-7 rounded-full border-2 transition ${
                      avatar.hairColor === hex ? 'scale-110 border-[#3B82F6]' : 'border-white shadow-xs'
                    }`}
                    style={{ backgroundColor: hex }}
                    aria-label={hex}
                  />
                ))}
              </div>
            </div>

            <div>
              <p className="mb-1.5 text-[11px] font-bold uppercase text-[#71717A]">
                {lang === 'id' ? 'Gaya Rambut / Hijab' : 'Hairstyle / Hijab'}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {HAIR_STYLES.map((hs) => (
                  <button
                    key={hs.id}
                    type="button"
                    onClick={() => setAvatar((a) => ({ ...a, hairStyle: hs.id }))}
                    className={`rounded-xl border px-2.5 py-1.5 text-xs font-semibold ${
                      avatar.hairStyle === hs.id
                        ? 'border-[#18181B] bg-[#18181B] text-white'
                        : 'border-[#E8E4DC] bg-white text-[#52525B]'
                    }`}
                  >
                    {lang === 'id' ? hs.labelId : hs.labelEn}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <p className="mb-1.5 text-[11px] font-bold uppercase text-[#71717A]">
                  {lang === 'id' ? 'Aksesori' : 'Accessory'}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {ACCESSORIES.map((acc) => (
                    <button
                      key={acc.id}
                      type="button"
                      onClick={() => setAvatar((a) => ({ ...a, accessory: acc.id }))}
                      className={`rounded-xl border px-2.5 py-1 text-xs font-semibold ${
                        avatar.accessory === acc.id
                          ? 'border-[#3B82F6] bg-[#EFF6FF] text-[#1D4ED8]'
                          : 'border-[#E8E4DC] bg-white text-[#52525B]'
                      }`}
                    >
                      {lang === 'id' ? acc.labelId : acc.labelEn}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <p className="mb-1.5 text-[11px] font-bold uppercase text-[#71717A]">
                  {lang === 'id' ? 'Pakaian' : 'Outfit'}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {OUTFITS.map((o) => (
                    <button
                      key={o.id}
                      type="button"
                      onClick={() => setAvatar((a) => ({ ...a, outfit: o.id }))}
                      className={`rounded-xl border px-2.5 py-1 text-xs font-semibold ${
                        avatar.outfit === o.id
                          ? 'border-[#10B981] bg-[#ECFDF5] text-[#047857]'
                          : 'border-[#E8E4DC] bg-white text-[#52525B]'
                      }`}
                    >
                      {lang === 'id' ? o.labelId : o.labelEn}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Origins, Traits & Ambition */}
          <div className="space-y-4 border-t border-[#F4F1EA] pt-4">
            <div>
              <p className="mb-1.5 flex items-center gap-1.5 text-xs font-bold text-[#18181B]">
                <UserCheck className="h-3.5 w-3.5 text-[#10B981]" />
                {lang === 'id' ? 'Latar Pribadi (Origin)' : 'Personal Origin'}
              </p>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                {ORIGIN_OPTIONS.map((o) => (
                  <button
                    key={o.id}
                    type="button"
                    onClick={() => setOriginId(o.id)}
                    className={`rounded-xl border p-2.5 text-left text-xs transition ${
                      originId === o.id
                        ? 'border-[#10B981] bg-[#ECFDF5] text-[#047857]'
                        : 'border-[#E8E4DC] bg-white text-[#3F3F46]'
                    }`}
                  >
                    <p className="font-bold">{o.name[lang]}</p>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="mb-1.5 flex items-center gap-1.5 text-xs font-bold text-[#18181B]">
                <Sparkles className="h-3.5 w-3.5 text-[#F59E0B]" />
                {lang === 'id' ? `Sifat Kepribadian (${traits.length}/3 — Mempengaruhi Nego & Dialog)` : `Personality Traits (${traits.length}/3 — Affects Odds & Choices)`}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {TRAIT_OPTIONS.map((t) => {
                  const picked = traits.includes(t.id);
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => toggleTrait(t.id)}
                      className={`rounded-xl border px-2.5 py-1.5 text-xs font-bold transition ${
                        picked
                          ? 'border-[#F59E0B] bg-[#FFFBEB] text-[#B45309]'
                          : 'border-[#E8E4DC] bg-white text-[#52525B]'
                      }`}
                    >
                      {t.name[lang]}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <p className="mb-1.5 flex items-center gap-1.5 text-xs font-bold text-[#18181B]">
                <ShieldCheck className="h-3.5 w-3.5 text-[#8B5CF6]" />
                {lang === 'id' ? 'Cita-Cita Hidup' : 'Life Ambition'}
              </p>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                {AMBITION_OPTIONS.map((amb) => (
                  <button
                    key={amb.id}
                    type="button"
                    onClick={() => setAmbitionId(amb.id)}
                    className={`rounded-xl border p-2.5 text-left text-xs font-bold ${
                      ambitionId === amb.id
                        ? 'border-[#8B5CF6] bg-[#F5F3FF] text-[#6D28D9]'
                        : 'border-[#E8E4DC] bg-white text-[#52525B]'
                    }`}
                  >
                    {amb.name[lang]}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <button
            id="btn-launch-life-sandbox"
            type="button"
            onClick={handleLaunch}
            className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#FF6B6B] py-4 font-display text-base font-extrabold text-white shadow-sm transition hover:bg-[#E11D48]"
          >
            <Play className="h-4.5 w-4.5 fill-current" />
            {lang === 'id' ? 'Mulai Kehidupan Barumu' : 'Begin Your New Life'}
          </button>
        </motion.div>
      )}
    </main>
  );
}
