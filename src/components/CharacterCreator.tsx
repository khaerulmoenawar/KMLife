import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Dices,
  Palette,
  Sparkles,
  User,
  Zap,
} from 'lucide-react';
import { useGameStore } from '@/store/useGameStore';
import { MAIN_SCENARIO } from '@/data/scenarios';
import {
  ACCESSORIES,
  AMBITION_OPTIONS,
  BACKDROP_COLORS,
  generateRandomProfile,
  HAIR_COLORS,
  HAIR_STYLES,
  ORIGIN_OPTIONS,
  OUTFIT_COLORS,
  OUTFITS,
  PRONOUN_OPTIONS,
  SKIN_TONES,
  STARTING_STAGES,
  TRAIT_OPTIONS,
} from '@/data/characterOptions';
import { applyProfileStartingBonuses, pickText } from '@/engine/narrativeEngine';
import { soundEngine } from '@/engine/audio';
import { BadgeTone, PlayerProfile, STAT_KEYS, StatKey, TraitId } from '@/types/story';
import { AvatarSvg } from './AvatarSvg';
import { UI } from '@/i18n/uiStrings';

const TONE_RING: Record<BadgeTone, string> = {
  coral: 'border-[#FF6B6B] bg-[#FFF1F2] text-[#E11D48]',
  marigold: 'border-[#F59E0B] bg-[#FFFBEB] text-[#B45309]',
  mint: 'border-[#10B981] bg-[#ECFDF5] text-[#047857]',
  cobalt: 'border-[#3B82F6] bg-[#EFF6FF] text-[#1D4ED8]',
  lilac: 'border-[#8B5CF6] bg-[#F5F3FF] text-[#6D28D9]',
};

const STAT_META: Record<StatKey, { color: string; bg: string }> = {
  vitality: { color: '#10B981', bg: '#ECFDF5' },
  clarity: { color: '#3B82F6', bg: '#EFF6FF' },
  bond: { color: '#FF6B6B', bg: '#FFF1F2' },
  fortune: { color: '#F59E0B', bg: '#FFFBEB' },
};

type StudioTab = 'identity' | 'avatar' | 'traits';

export const CharacterCreator: React.FC = () => {
  const { lang, savedProfile, setSavedProfile, setView, startScenario } =
    useGameStore();

  const [draft, setDraft] = useState<PlayerProfile>(savedProfile);
  const [tab, setTab] = useState<StudioTab>('identity');

  const computedStats = useMemo(
    () => applyProfileStartingBonuses(MAIN_SCENARIO.initialStats, draft),
    [draft]
  );

  const selectedOrigin = useMemo(
    () => ORIGIN_OPTIONS.find((o) => o.id === draft.originId) ?? ORIGIN_OPTIONS[0],
    [draft.originId]
  );

  const selectedStage = useMemo(
    () =>
      STARTING_STAGES.find((s) => s.id === draft.startingStage) ??
      STARTING_STAGES[0],
    [draft.startingStage]
  );

  const toggleTrait = (traitId: TraitId) => {
    soundEngine.playClick();
    setDraft((prev) => {
      const exists = prev.traits.includes(traitId);
      if (exists) {
        if (prev.traits.length <= 2) return prev; // keep minimum 2 traits
        return { ...prev, traits: prev.traits.filter((t) => t !== traitId) };
      }
      if (prev.traits.length >= 3) {
        return { ...prev, traits: [...prev.traits.slice(1), traitId] };
      }
      return { ...prev, traits: [...prev.traits, traitId] };
    });
  };

  const handleRandomize = () => {
    soundEngine.playCardSlide();
    setDraft(generateRandomProfile());
  };

  const handleLaunch = (quickProfile?: PlayerProfile) => {
    const finalProfile = quickProfile ?? draft;
    setSavedProfile(finalProfile);
    startScenario(MAIN_SCENARIO, { profile: finalProfile });
  };

  const updateAvatar = <K extends keyof PlayerProfile['avatar']>(
    key: K,
    value: PlayerProfile['avatar'][K]
  ) => {
    soundEngine.playClick();
    setDraft((prev) => ({
      ...prev,
      avatar: { ...prev.avatar, [key]: value },
    }));
  };

  return (
    <main className="relative z-10 w-full flex-1 max-w-5xl mx-auto px-4 sm:px-6 pt-5 pb-16">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <button
          type="button"
          onClick={() => setView('home')}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-[#E8E4DC] text-xs font-semibold text-[#52525B] hover:text-[#18181B] shadow-sm transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          {lang === 'id' ? 'Kembali' : 'Back'}
        </button>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleRandomize}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-[#E8E4DC] hover:border-[#F59E0B] text-xs font-semibold text-[#18181B] shadow-sm transition-all"
          >
            <Dices className="w-3.5 h-3.5 text-[#F59E0B]" />
            {lang === 'id' ? 'Acak Karakter' : 'Randomize'}
          </button>
          <button
            type="button"
            onClick={() => handleLaunch(draft)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] text-xs font-semibold text-[#047857] hover:bg-[#D1FAE5] transition-colors"
          >
            <Zap className="w-3.5 h-3.5" />
            {lang === 'id' ? 'Mulai Cepat' : 'Quick Start'}
          </button>
        </div>
      </div>

      {/* Header */}
      <div className="mb-7">
        <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FF6B6B] mb-1.5">
          {lang === 'id' ? 'Studio Karakter ItsLife' : 'ItsLife Character Studio'}
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#18181B] tracking-tight">
          {lang === 'id'
            ? 'Siapa kamu sebelum perjalanan dimulai?'
            : 'Who are you before the journey begins?'}
        </h1>
        <p className="mt-1.5 text-sm text-[#52525B] max-w-2xl">
          {lang === 'id'
            ? 'Latar belakang dan sifatmu langsung memengaruhi statistik awal, peluang negosiasi, reaksi 8 tokoh, serta membuka pilihan dialog eksklusif sepanjang 5 babak.'
            : 'Your origin and traits shape starting stats, risk odds, how 8 characters react to you, and unlock exclusive dialogue across all 5 chapters.'}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* LEFT COLUMN: Live Editorial Preview Card */}
        <div className="lg:col-span-4 lg:sticky lg:top-20 space-y-4">
          <div className="rounded-3xl bg-white border border-[#E8E4DC] shadow-[0_8px_30px_rgba(24,24,27,0.06)] p-5">
            <div className="flex flex-col items-center text-center">
              <motion.div
                key={`${draft.avatar.hairStyle}-${draft.avatar.outfit}-${draft.avatar.skinTone}-${draft.avatar.accessory}-${draft.avatar.backdropColor}`}
                initial={{ scale: 0.94, opacity: 0.85 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: 'spring', stiffness: 420, damping: 24 }}
              >
                <AvatarSvg
                  config={draft.avatar}
                  size={136}
                  className="shadow-md rounded-[30px]"
                  label={draft.name || 'Player avatar'}
                />
              </motion.div>

              <h2 className="mt-4 font-display text-2xl font-bold text-[#18181B]">
                {draft.name.trim() || (lang === 'id' ? 'Pengelana Baru' : 'New Traveler')}
              </h2>
              <p className="text-xs font-medium text-[#71717A] mt-0.5">
                {pickText(selectedStage.ageLabel, lang)} · {pickText(selectedOrigin.name, lang)}
              </p>

              {/* Selected Traits Pills */}
              <div className="mt-3 flex flex-wrap justify-center gap-1.5">
                {draft.traits.map((tId) => {
                  const t = TRAIT_OPTIONS.find((item) => item.id === tId);
                  if (!t) return null;
                  return (
                    <span
                      key={tId}
                      className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${TONE_RING[t.tone]}`}
                    >
                      {pickText(t.name, lang)}
                    </span>
                  );
                })}
              </div>
            </div>

            {/* Live Starting Stats */}
            <div className="mt-5 pt-4 border-t border-[#E8E4DC] space-y-2.5">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#71717A]">
                {lang === 'id' ? 'Statistik Awal Terhitung' : 'Calculated Starting Stats'}
              </p>
              {STAT_KEYS.map((key) => {
                const value = computedStats[key];
                const base = MAIN_SCENARIO.initialStats[key];
                const diff = value - base;
                return (
                  <div key={key} className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-[#18181B]">
                        {pickText(UI.stats[key], lang)}
                      </span>
                      <span className="font-mono font-bold text-[#18181B]">
                        {value}
                        {diff !== 0 && (
                          <span
                            className={`ml-1 text-[10px] ${
                              diff > 0 ? 'text-[#059669]' : 'text-[#E11D48]'
                            }`}
                          >
                            ({diff > 0 ? `+${diff}` : diff})
                          </span>
                        )}
                      </span>
                    </div>
                    <div className="h-2 rounded-full bg-[#F3EFE8] overflow-hidden">
                      <motion.div
                        className="h-full rounded-full"
                        style={{ backgroundColor: STAT_META[key].color }}
                        animate={{ width: `${value}%` }}
                        transition={{ type: 'spring', stiffness: 260, damping: 24 }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Origin perk preview */}
            <div className="mt-4 rounded-2xl bg-[#FAF8F5] border border-[#E8E4DC] p-3 text-xs text-[#52525B]">
              <span className="font-semibold text-[#18181B] block mb-0.5">
                {lang === 'id' ? 'Dampak Cerita:' : 'Narrative Perk:'}
              </span>
              {pickText(selectedOrigin.perkSummary, lang)}
            </div>

            <button
              type="button"
              onClick={() => handleLaunch()}
              className="mt-5 w-full py-3.5 px-5 rounded-2xl bg-[#18181B] hover:bg-[#27272A] text-white font-semibold text-sm shadow-lg shadow-[#18181B]/15 flex items-center justify-center gap-2 transition-all active:scale-[0.98]"
            >
              <span>
                {lang === 'id' ? 'Mulai Babak I dengan Karakter Ini' : 'Start Chapter I With Character'}
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* RIGHT COLUMN: Tactile Customization Tabs */}
        <div className="lg:col-span-8 space-y-5">
          {/* Pill Tabs */}
          <div className="inline-flex p-1 rounded-2xl bg-white border border-[#E8E4DC] shadow-sm w-full sm:w-auto">
            {(
              [
                {
                  id: 'identity',
                  icon: User,
                  label: lang === 'id' ? '1. Identitas & Latar' : '1. Identity & Origin',
                },
                {
                  id: 'traits',
                  icon: Sparkles,
                  label: lang === 'id' ? '2. Sifat & Ambisi' : '2. Traits & Ambition',
                },
                {
                  id: 'avatar',
                  icon: Palette,
                  label: lang === 'id' ? '3. Studio Avatar' : '3. Avatar Studio',
                },
              ] as const
            ).map((item) => {
              const Icon = item.icon;
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    setTab(item.id);
                  }}
                  className={`flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                    active
                      ? 'bg-[#18181B] text-white shadow-sm'
                      : 'text-[#52525B] hover:text-[#18181B]'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

          {/* TAB 1: IDENTITY & ORIGIN */}
          {tab === 'identity' && (
            <div className="space-y-5">
              {/* Name + Pronouns */}
              <div className="rounded-3xl bg-white border border-[#E8E4DC] p-5 shadow-sm grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#71717A] mb-1.5">
                    {lang === 'id' ? 'Nama Panggilan' : 'Display Name'}
                  </label>
                  <input
                    type="text"
                    value={draft.name}
                    maxLength={24}
                    onChange={(e) =>
                      setDraft((prev) => ({ ...prev, name: e.target.value }))
                    }
                    placeholder={lang === 'id' ? 'Misal: Naya, Arga, Kiran...' : 'e.g. Naya, Arga, Kiran...'}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#E8E4DC] focus:border-[#3B82F6] focus:outline-none text-sm font-medium text-[#18181B]"
                  />
                </div>
                <div>
                  <label className="block font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#71717A] mb-1.5">
                    {lang === 'id' ? 'Kata Ganti' : 'Pronouns'}
                  </label>
                  <div className="grid grid-cols-2 gap-1.5">
                    {PRONOUN_OPTIONS.map((p) => {
                      const active = draft.pronouns === p.id;
                      return (
                        <button
                          key={p.id}
                          type="button"
                          onClick={() => {
                            soundEngine.playClick();
                            setDraft((prev) => ({ ...prev, pronouns: p.id }));
                          }}
                          className={`px-2.5 py-2 rounded-xl border text-[11px] font-semibold text-left truncate transition-all ${
                            active
                              ? 'border-[#3B82F6] bg-[#EFF6FF] text-[#1D4ED8]'
                              : 'border-[#E8E4DC] bg-[#FAF8F5] text-[#52525B] hover:border-[#D4CFC5]'
                          }`}
                        >
                          {pickText(p.label, lang)}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Starting Age / Stage */}
              <div className="rounded-3xl bg-white border border-[#E8E4DC] p-5 shadow-sm">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#71717A] mb-3">
                  {lang === 'id' ? 'Tahap Awal Perjalanan' : 'Starting Life Stage'}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {STARTING_STAGES.map((stage) => {
                    const active = draft.startingStage === stage.id;
                    return (
                      <button
                        key={stage.id}
                        type="button"
                        onClick={() => {
                          soundEngine.playClick();
                          setDraft((prev) => ({ ...prev, startingStage: stage.id }));
                        }}
                        className={`p-3.5 rounded-2xl border text-left transition-all ${
                          active
                            ? 'border-[#F59E0B] bg-[#FFFBEB] shadow-sm'
                            : 'border-[#E8E4DC] bg-[#FAF8F5] hover:bg-white'
                        }`}
                      >
                        <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#B45309]">
                          {pickText(stage.ageLabel, lang)}
                        </span>
                        <p className="font-display text-sm font-bold text-[#18181B] mt-0.5">
                          {pickText(stage.title, lang)}
                        </p>
                        <p className="text-[11px] text-[#52525B] mt-1 leading-relaxed">
                          {pickText(stage.description, lang)}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 6 Origin Cards */}
              <div className="rounded-3xl bg-white border border-[#E8E4DC] p-5 shadow-sm">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#71717A] mb-3">
                  {lang === 'id' ? 'Latar Belakang (Pilih 1)' : 'Origin Background (Pick 1)'}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {ORIGIN_OPTIONS.map((origin) => {
                    const active = draft.originId === origin.id;
                    return (
                      <button
                        key={origin.id}
                        type="button"
                        onClick={() => {
                          soundEngine.playClick();
                          setDraft((prev) => ({ ...prev, originId: origin.id }));
                        }}
                        className={`p-4 rounded-2xl border text-left transition-all relative ${
                          active
                            ? `${TONE_RING[origin.tone]} shadow-sm`
                            : 'border-[#E8E4DC] bg-[#FAF8F5] hover:bg-white'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="font-display text-base font-bold text-[#18181B]">
                            {pickText(origin.name, lang)}
                          </h3>
                          {active && (
                            <span className="h-5 w-5 rounded-full bg-[#18181B] text-white flex items-center justify-center shrink-0">
                              <Check className="w-3 h-3" />
                            </span>
                          )}
                        </div>
                        <p className="mt-1 text-xs text-[#52525B] leading-relaxed">
                          {pickText(origin.tagline, lang)}
                        </p>
                        <p className="mt-2.5 text-[11px] font-semibold text-[#18181B]">
                          {pickText(origin.perkSummary, lang)}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: TRAITS (2-3) & AMBITION */}
          {tab === 'traits' && (
            <div className="space-y-5">
              <div className="rounded-3xl bg-white border border-[#E8E4DC] p-5 shadow-sm">
                <div className="flex items-center justify-between mb-3">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#71717A]">
                    {lang === 'id'
                      ? 'Sifat Kepribadian (Pilih 2–3)'
                      : 'Personality Traits (Pick 2–3)'}
                  </p>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#FAF8F5] border border-[#E8E4DC] font-mono text-[11px] font-bold text-[#18181B]">
                    {draft.traits.length} / 3
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {TRAIT_OPTIONS.map((trait) => {
                    const active = draft.traits.includes(trait.id);
                    return (
                      <button
                        key={trait.id}
                        type="button"
                        onClick={() => toggleTrait(trait.id)}
                        className={`p-3.5 rounded-2xl border text-left transition-all ${
                          active
                            ? `${TONE_RING[trait.tone]} shadow-sm`
                            : 'border-[#E8E4DC] bg-[#FAF8F5] hover:bg-white'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-display text-sm font-bold text-[#18181B]">
                            {pickText(trait.name, lang)}
                          </span>
                          {active && <Check className="w-3.5 h-3.5 shrink-0" />}
                        </div>
                        <p className="mt-1 text-[11px] text-[#52525B] leading-relaxed">
                          {pickText(trait.description, lang)}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="rounded-3xl bg-white border border-[#E8E4DC] p-5 shadow-sm">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#71717A] mb-3">
                  {lang === 'id' ? 'Arah Ambisi Hidup' : 'Life Ambition'}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {AMBITION_OPTIONS.map((amb) => {
                    const active = draft.ambitionId === amb.id;
                    return (
                      <button
                        key={amb.id}
                        type="button"
                        onClick={() => {
                          soundEngine.playClick();
                          setDraft((prev) => ({ ...prev, ambitionId: amb.id }));
                        }}
                        className={`p-3.5 rounded-2xl border text-left transition-all ${
                          active
                            ? `${TONE_RING[amb.tone]} shadow-sm`
                            : 'border-[#E8E4DC] bg-[#FAF8F5] hover:bg-white'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-display text-sm font-bold text-[#18181B]">
                            {pickText(amb.name, lang)}
                          </span>
                          {active && <Check className="w-3.5 h-3.5 shrink-0" />}
                        </div>
                        <p className="mt-1 text-[11px] text-[#52525B] leading-relaxed">
                          {pickText(amb.description, lang)}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: VECTOR AVATAR STUDIO */}
          {tab === 'avatar' && (
            <div className="rounded-3xl bg-white border border-[#E8E4DC] p-5 shadow-sm space-y-5">
              {/* Skin Tone */}
              <div>
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#71717A] mb-2.5">
                  {lang === 'id' ? 'Warna Kulit' : 'Skin Tone'}
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {SKIN_TONES.map((tone) => (
                    <button
                      key={tone}
                      type="button"
                      onClick={() => updateAvatar('skinTone', tone)}
                      aria-label={`Skin ${tone}`}
                      className={`h-9 w-9 rounded-full border-2 transition-transform ${
                        draft.avatar.skinTone === tone
                          ? 'border-[#18181B] scale-110 shadow-sm'
                          : 'border-white ring-1 ring-[#E8E4DC]'
                      }`}
                      style={{ backgroundColor: tone }}
                    />
                  ))}
                </div>
              </div>

              {/* Hair Style */}
              <div>
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#71717A] mb-2.5">
                  {lang === 'id' ? 'Gaya Rambut / Hijab' : 'Hairstyle / Hijab'}
                </p>
                <div className="flex flex-wrap gap-2">
                  {HAIR_STYLES.map((hs) => {
                    const active = draft.avatar.hairStyle === hs.id;
                    return (
                      <button
                        key={hs.id}
                        type="button"
                        onClick={() => updateAvatar('hairStyle', hs.id)}
                        className={`px-3 py-1.5 rounded-xl border text-xs font-semibold transition-all ${
                          active
                            ? 'bg-[#18181B] text-white border-[#18181B]'
                            : 'bg-[#FAF8F5] text-[#52525B] border-[#E8E4DC] hover:bg-white'
                        }`}
                      >
                        {pickText(hs.label, lang)}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Hair Color + Expression */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#71717A] mb-2.5">
                    {lang === 'id' ? 'Warna Rambut' : 'Hair Color'}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {HAIR_COLORS.map((c) => (
                      <button
                        key={c}
                        type="button"
                        onClick={() => updateAvatar('hairColor', c)}
                        aria-label={`Hair color ${c}`}
                        className={`h-8 w-8 rounded-full border-2 transition-transform ${
                          draft.avatar.hairColor === c
                            ? 'border-[#18181B] scale-110'
                            : 'border-white ring-1 ring-[#E8E4DC]'
                        }`}
                        style={{ backgroundColor: c }}
                      />
                    ))}
                  </div>
                </div>
                <div>
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#71717A] mb-2.5">
                    {lang === 'id' ? 'Ekspresi Awal' : 'Default Expression'}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {(
                      [
                        { id: 'happy', label: lang === 'id' ? 'Hangat' : 'Warm' },
                        { id: 'neutral', label: lang === 'id' ? 'Tenang' : 'Calm' },
                        { id: 'smirk', label: lang === 'id' ? 'Percaya Diri' : 'Confident' },
                      ] as const
                    ).map((ex) => (
                      <button
                        key={ex.id}
                        type="button"
                        onClick={() => updateAvatar('expression', ex.id)}
                        className={`px-3 py-1.5 rounded-xl border text-xs font-semibold transition-all ${
                          draft.avatar.expression === ex.id
                            ? 'bg-[#18181B] text-white border-[#18181B]'
                            : 'bg-[#FAF8F5] text-[#52525B] border-[#E8E4DC]'
                        }`}
                      >
                        {ex.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Accessories */}
              <div>
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#71717A] mb-2.5">
                  {lang === 'id' ? 'Aksesori' : 'Accessories'}
                </p>
                <div className="flex flex-wrap gap-2">
                  {ACCESSORIES.map((acc) => (
                    <button
                      key={acc.id}
                      type="button"
                      onClick={() => updateAvatar('accessory', acc.id)}
                      className={`px-3 py-1.5 rounded-xl border text-xs font-semibold transition-all ${
                        draft.avatar.accessory === acc.id
                          ? 'bg-[#18181B] text-white border-[#18181B]'
                          : 'bg-[#FAF8F5] text-[#52525B] border-[#E8E4DC] hover:bg-white'
                      }`}
                    >
                      {pickText(acc.label, lang)}
                    </button>
                  ))}
                </div>
              </div>

              {/* Outfits */}
              <div>
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#71717A] mb-2.5">
                  {lang === 'id' ? 'Gaya Pakaian' : 'Outfit Style'}
                </p>
                <div className="flex flex-wrap gap-2">
                  {OUTFITS.map((o) => (
                    <button
                      key={o.id}
                      type="button"
                      onClick={() => updateAvatar('outfit', o.id)}
                      className={`px-3 py-1.5 rounded-xl border text-xs font-semibold transition-all ${
                        draft.avatar.outfit === o.id
                          ? 'bg-[#18181B] text-white border-[#18181B]'
                          : 'bg-[#FAF8F5] text-[#52525B] border-[#E8E4DC] hover:bg-white'
                      }`}
                    >
                      {pickText(o.label, lang)}
                    </button>
                  ))}
                </div>
              </div>

              {/* Outfit Color + Backdrop Color */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#71717A] mb-2.5">
                    {lang === 'id' ? 'Warna Pakaian' : 'Outfit Color'}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {OUTFIT_COLORS.map((c) => (
                      <button
                        key={c}
                        type="button"
                        onClick={() => updateAvatar('outfitColor', c)}
                        aria-label={`Outfit color ${c}`}
                        className={`h-8 w-8 rounded-full border-2 transition-transform ${
                          draft.avatar.outfitColor === c
                            ? 'border-[#18181B] scale-110'
                            : 'border-white ring-1 ring-[#E8E4DC]'
                        }`}
                        style={{ backgroundColor: c }}
                      />
                    ))}
                  </div>
                </div>
                <div>
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#71717A] mb-2.5">
                    {lang === 'id' ? 'Latar Pastel' : 'Pastel Backdrop'}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {BACKDROP_COLORS.map((c) => (
                      <button
                        key={c}
                        type="button"
                        onClick={() => updateAvatar('backdropColor', c)}
                        aria-label={`Backdrop ${c}`}
                        className={`h-8 w-8 rounded-full border-2 transition-transform ${
                          draft.avatar.backdropColor === c
                            ? 'border-[#18181B] scale-110'
                            : 'border-white ring-1 ring-[#E8E4DC]'
                        }`}
                        style={{ backgroundColor: c }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </main>
  );
};
