import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion } from 'framer-motion';
import { Award, Globe2, History, MapPin, Newspaper, UserRound, X } from 'lucide-react';
import { Language } from '@/types/story';
import { LifeAgeStage, LifeState } from '@/life/types';
import { useLifeStore } from '@/life/useLifeStore';
import { STAMPS_CATALOG } from '@/life/data/stampsData';
import { INDONESIAN_CITIES, OVERSEAS_COUNTRIES } from '@/life/data/worldData';
import { formatIdr } from '@/life/format';
import { AvatarSvg } from '@/components/AvatarSvg';

interface Props {
  life: LifeState;
  lang: Language;
}

export function LifeShortcutsModals({ life, lang }: Props) {
  const modal = useLifeStore((s) => s.shortcutModal);
  const setModal = useLifeStore((s) => s.setShortcutModal);
  const archivedLives = useLifeStore((s) => s.archivedLives);
  const allUnlockedStamps = useLifeStore((s) => s.allUnlockedStamps);
  const moveToCity = useLifeStore((s) => s.moveToCity);
  const moveToCountry = useLifeStore((s) => s.moveToCountry);

  useEffect(() => {
    if (!modal) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setModal(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modal, setModal]);

  if (!modal || typeof document === 'undefined') return null;

  const titles: Record<NonNullable<typeof modal>, { icon: typeof Award; id: string; en: string }> = {
    look: { icon: UserRound, id: 'Cermin & Album Pas Foto', en: 'Mirror & Aging Pas Foto Album' },
    stamps: { icon: Award, id: `Koleksi Stempel (${allUnlockedStamps.length}/${STAMPS_CATALOG.length})`, en: `Stamp Collection (${allUnlockedStamps.length}/${STAMPS_CATALOG.length})` },
    news: { icon: Newspaper, id: 'Arsip Kabar & Koran Ekonomi', en: 'News & Macro Archive' },
    move: { icon: MapPin, id: 'Pindah Kota & Merantau Luar Negeri', en: 'Relocate City or Move Abroad' },
    history: { icon: History, id: 'Riwayat Semua Hidup', en: 'Lifetime History Archive' },
    diary: { icon: Newspaper, id: 'Buku Harian Lengkap', en: 'Full Life Diary' },
    status: { icon: Award, id: 'Status Lengkap', en: 'Full Status' },
  };

  const meta = titles[modal];
  const Icon = meta.icon;

  const agingStages: { age: number; stage: LifeAgeStage; labelId: string; labelEn: string }[] = [
    { age: 1, stage: 'toddler', labelId: 'Balita', labelEn: 'Toddler' },
    { age: 8, stage: 'sd', labelId: 'SD', labelEn: 'Elementary' },
    { age: 16, stage: 'sma', labelId: 'SMA', labelEn: 'High School' },
    { age: 21, stage: 'uni', labelId: 'Kampus', labelEn: 'University' },
    { age: 32, stage: 'pro', labelId: 'Karier', labelEn: 'Career' },
    { age: 58, stage: 'retired', labelId: 'Era Batik', labelEn: 'Retirement' },
  ];

  return createPortal(
    <div
      className="fixed inset-0 z-[65] flex items-center justify-center bg-[#18181B]/45 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      onClick={() => setModal(null)}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xl max-h-[88dvh] overflow-y-auto rounded-3xl border-[1.5px] border-[#E8E4DC] bg-white p-5 sm:p-6 shadow-2xl"
      >
        <div className="mb-4 flex items-center justify-between border-b border-[#F4F1EA] pb-3">
          <h3 className="flex items-center gap-2 font-display text-lg font-extrabold text-[#18181B]">
            <Icon className="h-5 w-5 text-[#FF6B6B]" />
            {meta[lang]}
          </h3>
          <button
            type="button"
            onClick={() => setModal(null)}
            className="rounded-xl p-1.5 text-[#71717A] hover:bg-[#FAF8F5] hover:text-[#18181B]"
          >
            <X className="h-4.5 w-4.5" />
          </button>
        </div>

        {/* CERMIN / AGING PAS FOTO ALBUM */}
        {modal === 'look' && (
          <div className="space-y-4">
            <p className="text-xs text-[#52525B]">
              {lang === 'id'
                ? 'Setiap babak usia menyimpan pas fotomu secara otomatis — latar biru untuk tahun lahir genap, merah untuk ganjil.'
                : 'Your portrait evolves visually across every chapter of life.'}
            </p>
            <div className="grid grid-cols-3 gap-3">
              {agingStages.map((st) => {
                const reached = life.age >= st.age;
                return (
                  <div
                    key={st.stage}
                    className={`flex flex-col items-center rounded-2xl border p-3 text-center ${
                      reached ? 'border-[#E8E4DC] bg-[#FAF8F5]' : 'border-dashed border-[#E8E4DC] bg-white opacity-45'
                    }`}
                  >
                    <AvatarSvg
                      config={life.avatar}
                      size={74}
                      age={st.age}
                      stage={st.stage}
                      pasFotoYear={life.birthYear}
                    />
                    <p className="mt-2 font-mono text-[10px] font-extrabold uppercase text-[#18181B]">
                      {st.age} · {lang === 'id' ? st.labelId : st.labelEn}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* 32 STAMPS */}
        {modal === 'stamps' && (
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {STAMPS_CATALOG.map((st) => {
              const unlocked = allUnlockedStamps.includes(st.id) || life.stamps.includes(st.id);
              return (
                <div
                  key={st.id}
                  className={`rounded-2xl border p-3 ${
                    unlocked ? 'border-[#E8E4DC] bg-[#FAF8F5]' : 'border-dashed border-[#E8E4DC] bg-white opacity-55'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="inline-block h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: unlocked ? st.colorHex : '#D4D4D8' }}
                    />
                    <p className="flex-1 text-xs font-extrabold text-[#18181B]">{st.name[lang]}</p>
                    <span className="font-mono text-[9px] font-bold uppercase text-[#71717A]">
                      {unlocked ? 'OK' : 'LOCK'}
                    </span>
                  </div>
                  <p className="mt-1 text-[11px] text-[#71717A]">{st.description[lang]}</p>
                </div>
              );
            })}
          </div>
        )}

        {/* KABAR / NEWS */}
        {modal === 'news' && (
          <div className="space-y-2.5">
            {life.news.length === 0 ? (
              <p className="text-xs text-[#71717A]">
                {lang === 'id' ? 'Belum ada kabar ekonomi besar.' : 'No macro news bulletins recorded yet.'}
              </p>
            ) : (
              life.news.map((n) => (
                <div key={n.id} className="rounded-2xl border border-[#E8E4DC] bg-[#FAF8F5] p-3.5">
                  <p className="font-mono text-[10px] font-bold text-[#1D4ED8]">
                    {n.year} · {lang === 'id' ? `UMUR ${n.age}` : `AGE ${n.age}`} · {n.tag[lang]}
                  </p>
                  <p className="mt-0.5 text-sm font-extrabold text-[#18181B]">{n.headline[lang]}</p>
                  <p className="mt-0.5 text-xs text-[#52525B]">{n.body[lang]}</p>
                </div>
              ))
            )}
          </div>
        )}

        {/* MOVE: 13 INDONESIAN CITIES + 13 OVERSEAS COUNTRIES */}
        {modal === 'move' && (
          <div className="space-y-4">
            <div>
              <p className="mb-2 font-mono text-[10px] font-extrabold uppercase text-[#71717A]">
                {lang === 'id' ? 'DOMESTIK INDONESIA (BIAYA Rp 3,5 jt)' : 'DOMESTIC INDONESIA (Rp 3.5M)'}
              </p>
              <div className="grid grid-cols-2 gap-2">
                {INDONESIAN_CITIES.map((city) => {
                  const active = life.cityId === city.id && !life.countryId;
                  return (
                    <button
                      key={city.id}
                      type="button"
                      disabled={active}
                      onClick={() => moveToCity(city.id)}
                      className={`rounded-xl border p-2.5 text-left text-xs ${
                        active
                          ? 'border-[#10B981] bg-[#ECFDF5] font-bold text-[#047857]'
                          : 'border-[#E8E4DC] bg-[#FAF8F5] hover:border-[#18181B]'
                      }`}
                    >
                      <p className="font-bold">{city.name} ({city.airportCode})</p>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <p className="mb-2 flex items-center gap-1.5 font-mono text-[10px] font-extrabold uppercase text-[#1D4ED8]">
                <Globe2 className="h-3.5 w-3.5" />
                {lang === 'id' ? 'MERANTAU LUAR NEGERI (13 NEGARA)' : 'MOVE OVERSEAS (13 COUNTRIES)'}
              </p>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {OVERSEAS_COUNTRIES.map((c) => {
                  const active = life.countryId === c.id;
                  return (
                    <button
                      key={c.id}
                      type="button"
                      disabled={active}
                      onClick={() => moveToCountry(c.id)}
                      className={`flex items-center justify-between rounded-xl border p-2.5 text-left text-xs ${
                        active
                          ? 'border-[#3B82F6] bg-[#EFF6FF] font-bold text-[#1D4ED8]'
                          : 'border-[#E8E4DC] bg-white hover:border-[#3B82F6]'
                      }`}
                    >
                      <div>
                        <p className="font-bold text-[#18181B]">{c.name[lang]} ({c.airportCode})</p>
                        <p className="font-mono text-[10px] text-[#71717A]">
                          {formatIdr(c.moveCost)} · ENG {c.minEnglish}+
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* MULTI-LIFE HISTORY */}
        {modal === 'history' && (
          <div className="space-y-2.5">
            {archivedLives.length === 0 ? (
              <p className="text-xs text-[#71717A]">
                {lang === 'id' ? 'Belum ada riwayat hidup yang selesai.' : 'No completed lives archived yet.'}
              </p>
            ) : (
              archivedLives.map((item) => (
                <div key={item.id} className="rounded-2xl border border-[#E8E4DC] bg-[#FAF8F5] p-3.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-display font-extrabold text-[#18181B]">
                      #{item.runNumber} {item.name}{item.degreeSuffix ? `, ${item.degreeSuffix}` : ''} (Gen {item.generation})
                    </span>
                    <span className="font-mono font-bold text-[#059669]">{formatIdr(item.finalNetWorth)}</span>
                  </div>
                  <p className="mt-0.5 font-mono text-[10px] text-[#71717A]">
                    {item.birthYear}–{item.deathYear} ({item.deathAge} th) · {item.lastCareerTitle[lang]} · {item.stampsCount} stempel
                  </p>
                </div>
              ))
            )}
          </div>
        )}
      </motion.div>
    </div>,
    document.body
  );
}
