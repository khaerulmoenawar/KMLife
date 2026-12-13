import { useEffect, useRef, useState } from 'react';
import {
  Award,
  Check,
  Download,
  Flower2,
  GitBranch,
  HeartHandshake,
  History,
  RotateCcw,
  ScrollText,
  Share2,
  Sparkles,
  Trophy,
  UserPlus,
} from 'lucide-react';
import { Language } from '@/types/story';
import { LifeState } from '@/life/types';
import { useLifeStore } from '@/life/useLifeStore';
import { buildLifeMirrorAnalysis } from '@/life/engine';
import { computeNetWorth, formatIdr } from '@/life/format';
import { STAMPS_CATALOG } from '@/life/data/stampsData';
import { getCityById } from '@/life/data/worldData';
import { downloadLifeObituaryCard } from '@/life/lifeCanvasCard';
import {
  buildCompareLifeUrl,
  buildSharedLifeSummary,
  computeDailyLifeScore,
  fetchGlobalLifeRarity,
  submitDailyChallengeScore,
} from '@/life/socialAndDaily';
import { AvatarSvg } from '@/components/AvatarSvg';
import { CreatorBadge } from '@/components/CreatorBadge';

interface Props {
  life: LifeState;
  lang: Language;
  onStartNewLife: () => void;
}

export function LifeRecapView({ life, lang, onStartNewLife }: Props) {
  const rewindLife = useLifeStore((s) => s.rewindLife);
  const continueWithHeir = useLifeStore((s) => s.continueWithHeir);
  const saveRealLifeAction = useLifeStore((s) => s.saveRealLifeAction);
  const setShowRecap = useLifeStore((s) => s.setShowRecap);
  const setShortcutModal = useLifeStore((s) => s.setShortcutModal);
  const pushToast = useLifeStore((s) => s.pushToast);

  const [mirrorTab, setMirrorTab] = useState<'summary' | 'pillars' | 'plan'>('summary');
  const [donateQuarter, setDonateQuarter] = useState(false);
  const [copiedShare, setCopiedShare] = useState(false);
  const [rarity, setRarity] = useState<{ pct: number; isLive: boolean } | null>(null);
  const [dailySubmittedScore, setDailySubmittedScore] = useState<number | null>(null);
  const dailySubmitOnce = useRef(false);

  const [planValue, setPlanValue] = useState(
    life.statsTracker.realLifeActionNote?.value ??
      (lang === 'id' ? 'Ketenangan & bebas utang konsumtif' : 'Peace & debt-free margin')
  );
  const [planIfThen, setPlanIfThen] = useState(
    life.statsTracker.realLifeActionNote?.ifThen ??
      (lang === 'id'
        ? 'Kalau ada pengeluaran besar mendadak, maka cek dana darurat dulu sebelum cicilan.'
        : 'If a sudden expense hits, I pause and check emergency savings before borrowing.')
  );

  const nw = computeNetWorth(life);
  const mirror = buildLifeMirrorAnalysis(life);
  const city = getCityById(life.cityId);
  const livingHeirs = life.people.filter((p) => p.role === 'child' && p.alive);
  const [selectedHeirId, setSelectedHeirId] = useState<string>(livingHeirs[0]?.id ?? '');
  const earnedStamps = STAMPS_CATALOG.filter((st) => life.stamps.includes(st.id));

  // Fetch Global Ending Rarity %
  useEffect(() => {
    let active = true;
    const endingKey = mirror.archetype.en.toLowerCase().replace(/\s+/g, '_');
    void fetchGlobalLifeRarity(endingKey).then((res) => {
      if (active) setRarity(res);
    });
    return () => {
      active = false;
    };
  }, [mirror.archetype.en]);

  // Auto-submit Daily Seeded Challenge score on completion
  useEffect(() => {
    if (!life.dailySeed || !life.isDead || dailySubmitOnce.current) return;
    dailySubmitOnce.current = true;
    const score = computeDailyLifeScore(life);
    setDailySubmittedScore(score);
    void submitDailyChallengeScore(life, lang);
  }, [life, lang]);

  const handleCopyCompareLink = async () => {
    const url = buildCompareLifeUrl(buildSharedLifeSummary(life, lang));
    try {
      await navigator.clipboard.writeText(url);
      setCopiedShare(true);
      pushToast(
        'Tautan Bandingkan Hidup (?life=) berhasil disalin!',
        'Compare Lives (?life=) share link copied!',
        'success'
      );
      window.setTimeout(() => setCopiedShare(false), 2600);
    } catch {
      pushToast(`Salin tautan: ${url}`, `Copy link: ${url}`, 'info');
    }
  };

  return (
    <div className="mx-auto w-full max-w-2xl space-y-5 pb-16">
      {/* Top Strip */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="rounded-full border border-[#E8E4DC] bg-white px-3 py-1 font-mono text-[11px] font-bold text-[#52525B] tabular-nums">
          {lang === 'id' ? `HIDUP KE-${life.runNumber} · SELESAI` : `LIFE #${life.runNumber} · COMPLETE`}
        </span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setShortcutModal('dynasty')}
            className="inline-flex min-h-[36px] items-center gap-1 rounded-full border border-[#DDD6FE] bg-[#F5F3FF] px-3 py-1 text-[11px] font-bold text-[#6D28D9]"
          >
            <GitBranch className="h-3.5 w-3.5" />
            {lang === 'id' ? 'Pohon Dinasti' : 'Dynasty Tree'}
          </button>
          {!life.isDead && (
            <button
              type="button"
              onClick={() => setShowRecap(false)}
              className="text-xs font-bold text-[#3B82F6] hover:underline"
            >
              {lang === 'id' ? '← Kembali ke Permainan' : '← Back to Game'}
            </button>
          )}
        </div>
      </div>

      {/* BERITA DUKA (Obituary Header Card) */}
      <section className="rounded-3xl border-[1.5px] border-[#E8E4DC] bg-white p-6 text-center shadow-sm space-y-4">
        <p className="font-mono text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#71717A]">
          {lang === 'id' ? 'BERITA DUKA & ARSIP KEHIDUPAN' : 'OBITUARY & LIFE ARCHIVE'}
        </p>

        <div className="mx-auto w-fit">
          <AvatarSvg
            config={life.avatar}
            size={96}
            age={life.age}
            stage="retired"
            pasFotoYear={life.birthYear}
            expressionOverride="happy"
          />
        </div>

        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center justify-center gap-2">
            <span className="inline-block rounded-full border border-[#FDE68A] bg-[#FFFBEB] px-3 py-1 font-mono text-[11px] font-extrabold text-[#B45309]">
              {mirror.archetype[lang]}
            </span>
            {rarity && (
              <span className="inline-block rounded-full border border-[#BFDBFE] bg-[#EFF6FF] px-3 py-1 font-mono text-[11px] font-extrabold text-[#1D4ED8] tabular-nums">
                {lang === 'id'
                  ? `Diraih ${rarity.pct}% pemain`
                  : `Unlocked by ${rarity.pct}% globally`}
              </span>
            )}
          </div>
          <h1 className="mt-2 font-display text-3xl font-extrabold text-[#18181B]">
            {life.name}
            {life.education.degreeSuffix ? `, ${life.education.degreeSuffix}` : ''}
          </h1>
          <p className="text-sm font-semibold text-[#52525B] tabular-nums">
            {city.name}, {life.birthYear} – {life.currentYear} · {life.age}{' '}
            {lang === 'id' ? 'tahun' : 'years'} · GEN {life.generation}
          </p>
          <p className="text-xs italic text-[#71717A]">{life.causeOfDeath?.[lang]}</p>
        </div>

        {/* Daily Challenge Score Banner */}
        {life.dailySeed && dailySubmittedScore !== null && (
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#BFDBFE] bg-[#EFF6FF] px-4 py-3 text-left">
            <div>
              <p className="font-mono text-[10px] font-extrabold uppercase text-[#1D4ED8]">
                DAILY CHALLENGE · {life.dailySeed}
              </p>
              <p className="font-display text-base font-extrabold text-[#18181B] tabular-nums">
                {lang === 'id' ? 'Skor Tercatat: ' : 'Recorded Score: '}
                {dailySubmittedScore.toLocaleString('id-ID')}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShortcutModal('daily_board')}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[#3B82F6] px-3.5 py-2 text-xs font-extrabold text-white hover:bg-[#2563EB]"
            >
              <Trophy className="h-3.5 w-3.5" />
              {lang === 'id' ? 'Lihat Papan Skor' : 'Leaderboard'}
            </button>
          </div>
        )}

        <div className="grid grid-cols-3 gap-2 pt-2">
          <div className="rounded-2xl bg-[#ECFDF5] p-3">
            <p className="font-mono text-[9px] font-bold text-[#047857]">
              {lang === 'id' ? 'HARTA AKHIR' : 'NET WORTH'}
            </p>
            <p className="font-mono text-sm font-extrabold text-[#065F46] tabular-nums">{formatIdr(nw.total)}</p>
          </div>
          <div className="rounded-2xl bg-[#EFF6FF] p-3">
            <p className="font-mono text-[9px] font-bold text-[#1D4ED8]">
              {lang === 'id' ? 'STEMPEL' : 'STAMPS'}
            </p>
            <p className="font-mono text-sm font-extrabold text-[#1E40AF] tabular-nums">{earnedStamps.length}/32</p>
          </div>
          <div className="rounded-2xl bg-[#FFFBEB] p-3">
            <p className="font-mono text-[9px] font-bold text-[#B45309]">
              {lang === 'id' ? 'MINI-GAME' : 'CHALLENGES'}
            </p>
            <p className="font-mono text-sm font-extrabold text-[#92400E] tabular-nums">
              {life.statsTracker.miniGamesWon}/{life.statsTracker.miniGamesPlayed}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          <button
            id="btn-download-obituary-png"
            type="button"
            onClick={() => downloadLifeObituaryCard(life, lang, rarity?.pct)}
            className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-2xl bg-[#18181B] px-4 py-3 text-xs font-bold text-white hover:bg-[#27272A]"
          >
            <Download className="h-4 w-4" />
            {lang === 'id' ? 'Simpan Kartu 9:16 (PNG · By KM)' : 'Save 9:16 Card (PNG · By KM)'}
          </button>

          <button
            id="btn-share-compare-life"
            type="button"
            onClick={handleCopyCompareLink}
            className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-2xl border-[1.5px] border-[#3B82F6] bg-[#EFF6FF] px-4 py-3 text-xs font-extrabold text-[#1D4ED8] hover:bg-[#DBEAFE]"
          >
            {copiedShare ? <Check className="h-4 w-4" /> : <Share2 className="h-4 w-4" />}
            {copiedShare
              ? lang === 'id'
                ? 'Link Disalin!'
                : 'Link Copied!'
              : lang === 'id'
              ? 'Bandingkan Hidup dengan Teman'
              : 'Compare Life with a Friend'}
          </button>
        </div>
      </section>

      {/* SURAT WASIAT -> CONTINUE AS GEN 2 HEIR! */}
      <section className="rounded-3xl border-[1.5px] border-[#DDD6FE] bg-[#F5F3FF]/70 p-5 space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="flex items-center gap-2 font-display text-base font-extrabold text-[#6D28D9] tabular-nums">
            <ScrollText className="h-4.5 w-4.5" />
            {lang === 'id'
              ? `Surat Wasiat (${formatIdr(Math.max(0, nw.total))})`
              : `Last Will & Testament (${formatIdr(Math.max(0, nw.total))})`}
          </h2>
          <span className="rounded-lg bg-white px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#6D28D9]">
            GEN {life.generation + 1}
          </span>
        </div>

        {livingHeirs.length > 0 ? (
          <>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setDonateQuarter(false)}
                className={`min-h-[44px] flex-1 rounded-xl border py-2 text-xs font-bold ${
                  !donateQuarter
                    ? 'border-[#6D28D9] bg-[#6D28D9] text-white'
                    : 'border-[#DDD6FE] bg-white text-[#52525B]'
                }`}
              >
                {lang === 'id' ? 'Wariskan 100% ke Ahli Waris' : 'Leave 100% to Heir'}
              </button>
              <button
                type="button"
                onClick={() => setDonateQuarter(true)}
                className={`min-h-[44px] flex-1 rounded-xl border py-2 text-xs font-bold ${
                  donateQuarter
                    ? 'border-[#6D28D9] bg-[#6D28D9] text-white'
                    : 'border-[#DDD6FE] bg-white text-[#52525B]'
                }`}
              >
                {lang === 'id' ? 'Sumbangkan 25% untuk Sosial' : 'Donate 25% to Charity'}
              </button>
            </div>

            <div className="space-y-2">
              {livingHeirs.map((h) => (
                <button
                  key={h.id}
                  type="button"
                  onClick={() => setSelectedHeirId(h.id)}
                  className={`flex min-h-[56px] w-full items-center justify-between rounded-2xl border p-3 text-left ${
                    selectedHeirId === h.id ? 'border-[#6D28D9] bg-white' : 'border-[#DDD6FE] bg-white/60'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <AvatarSvg config={h.avatar} size={42} age={h.age} />
                    <div>
                      <p className="text-xs font-extrabold text-[#18181B]">{h.name}</p>
                      <p className="text-[11px] text-[#71717A] tabular-nums">
                        {h.age} {lang === 'id' ? 'th' : 'yo'} · {h.occupation[lang]}
                        {h.childParentingStyle ? ` · ${h.childParentingStyle}` : ''}
                      </p>
                    </div>
                  </div>
                  <span className="font-mono text-xs font-extrabold text-[#6D28D9] tabular-nums">
                    {formatIdr(Math.round(Math.max(0, nw.total) * (donateQuarter ? 0.75 : 1)))}
                  </span>
                </button>
              ))}
            </div>

            <button
              id="btn-continue-gen2"
              type="button"
              onClick={() => continueWithHeir(selectedHeirId || livingHeirs[0].id, donateQuarter)}
              className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-2xl bg-[#7C3AED] py-3.5 text-sm font-extrabold text-white hover:bg-[#6D28D9]"
            >
              <UserPlus className="h-4.5 w-4.5" />
              {lang === 'id'
                ? `Lanjut Sebagai ${(livingHeirs.find((h) => h.id === selectedHeirId) ?? livingHeirs[0]).name} (GEN ${life.generation + 1})`
                : `Continue as ${(livingHeirs.find((h) => h.id === selectedHeirId) ?? livingHeirs[0]).name} (GEN ${life.generation + 1})`}
            </button>
          </>
        ) : (
          <p className="text-xs text-[#52525B]">
            {lang === 'id'
              ? 'Tidak ada anak ahli waris pada hidup ini — seluruh aset dihibahkan untuk yayasan pendidikan kota. Menikah & punya anak di tab Orang untuk membuka Generasi 2!'
              : 'No direct child heir in this life — your estate funds local scholarships. Marry & welcome children in People to unlock Generation 2!'}
          </p>
        )}
      </section>

      {/* GUESTBOOK & FLOWER BOARDS + REGRET */}
      <section className="rounded-3xl border border-[#E8E4DC] bg-white p-5 space-y-3">
        <h2 className="flex items-center gap-2 font-display text-base font-extrabold text-[#18181B]">
          <Flower2 className="h-4.5 w-4.5 text-[#FF6B6B]" />
          {lang === 'id' ? 'Buku Tamu & Karangan Bunga' : 'Guestbook & Tributes'}
        </h2>
        {life.regretNote && (
          <div className="rounded-2xl border border-[#FECDD3] bg-[#FFF1F2]/70 p-3 text-xs text-[#BE123C]">
            <span className="font-mono text-[10px] font-extrabold uppercase">
              {lang === 'id' ? 'PENYESALAN TERBESAR: ' : 'DEEPEST REGRET: '}
            </span>
            {life.regretNote[lang]}
          </div>
        )}
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
          {life.people.slice(0, 3).map((p) => (
            <div key={p.id} className="rounded-2xl border border-[#FDE68A] bg-[#FFFBEB]/60 p-3 text-center">
              <p className="font-mono text-[9px] font-extrabold uppercase text-[#B45309]">
                {lang === 'id' ? 'TURUT BERDUKA CITA' : 'IN LOVING TRIBUTE'}
              </p>
              <p className="mt-1 text-xs font-extrabold text-[#18181B]">{p.name}</p>
              <p className="mt-0.5 text-[11px] italic text-[#52525B]">
                {lang === 'id' ? '"Terima kasih sudah selalu hadir."' : '"Thank you for always showing up."'}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* NET-WORTH TRAJECTORY CHART */}
      <section className="rounded-3xl border border-[#E8E4DC] bg-white p-5 space-y-2.5">
        <h2 className="font-display text-base font-extrabold text-[#18181B]">
          {lang === 'id' ? 'Perjalanan Kekayaan Bersih' : 'Lifetime Net-Worth Trajectory'}
        </h2>
        <svg viewBox="0 0 420 140" className="h-36 w-full rounded-2xl bg-[#FAF8F5] p-2">
          {(() => {
            const pts = life.netWorthHistory;
            const vals = pts.map((p) => p.cash + p.investments + p.property + p.otherAssets - p.debt);
            const maxV = Math.max(10_000_000, ...vals);
            const minV = Math.min(0, ...vals);
            const span = Math.max(1, maxV - minV);
            const line = vals
              .map((v, i) => {
                const x = pts.length <= 1 ? 210 : (i / (pts.length - 1)) * 392 + 14;
                const y = 122 - ((v - minV) / span) * 102;
                return `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
              })
              .join(' ');
            return (
              <>
                <line x1="14" y1="122" x2="406" y2="122" stroke="#E8E4DC" strokeWidth="1.5" />
                <path
                  d={line}
                  fill="none"
                  stroke="#10B981"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </>
            );
          })()}
        </svg>
      </section>

      {/* 3-TAB CERMIN DIRI (LIFE MIRROR) */}
      <section className="rounded-3xl border border-[#E8E4DC] bg-white p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="flex items-center gap-2 font-display text-base font-extrabold text-[#18181B]">
            <Sparkles className="h-4.5 w-4.5 text-[#F59E0B]" />
            {lang === 'id' ? 'Cermin Diri' : 'Life Mirror'}
          </h2>
          <div className="flex gap-1">
            {(
              [
                { id: 'summary', idL: 'Ringkasan', enL: 'Summary' },
                { id: 'pillars', idL: 'Pilar & Digital', enL: 'Pillars' },
                { id: 'plan', idL: 'Rencana Nyata', enL: 'Action Plan' },
              ] as const
            ).map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setMirrorTab(t.id)}
                className={`min-h-[36px] rounded-lg px-2.5 py-1 text-[11px] font-bold ${
                  mirrorTab === t.id ? 'bg-[#18181B] text-white' : 'bg-[#FAF8F5] text-[#52525B]'
                }`}
              >
                {lang === 'id' ? t.idL : t.enL}
              </button>
            ))}
          </div>
        </div>

        {mirrorTab === 'summary' && (
          <div className="space-y-3 text-xs">
            <div className="grid grid-cols-2 gap-2">
              <div className="rounded-2xl bg-[#FAF8F5] p-3">
                <p className="font-mono text-[9px] font-bold text-[#71717A]">
                  {lang === 'id' ? 'ALUR CERITA' : 'STORY ARC'}
                </p>
                <p className="mt-0.5 font-extrabold text-[#18181B]">{mirror.storyArc[lang]}</p>
              </div>
              <div className="rounded-2xl bg-[#FAF8F5] p-3">
                <p className="font-mono text-[9px] font-bold text-[#71717A]">
                  {lang === 'id' ? 'POLA PSIKOLOGIS' : 'PSYCH PATTERN'}
                </p>
                <p className="mt-0.5 font-extrabold text-[#18181B]">{mirror.psychPattern[lang]}</p>
              </div>
            </div>
            <p className="rounded-2xl border border-[#F4F1EA] bg-[#FAF8F5] p-3.5 italic leading-relaxed text-[#3F3F46]">
              “{mirror.closingReflection[lang]}”
            </p>
          </div>
        )}

        {mirrorTab === 'pillars' && (
          <div className="space-y-3">
            {mirror.pillars.map((p) => (
              <div key={p.label.en} className="space-y-1">
                <div className="flex justify-between text-xs font-bold">
                  <span className="text-[#18181B]">{p.label[lang]}</span>
                  <span className="font-mono tabular-nums">{p.score}/100</span>
                </div>
                <div className="h-2.5 w-full rounded-full bg-[#F4F1EA]">
                  <div className="h-full rounded-full" style={{ width: `${p.score}%`, backgroundColor: p.color }} />
                </div>
              </div>
            ))}
            <div className="grid grid-cols-2 gap-2 pt-1 text-xs">
              <div className="rounded-xl bg-[#ECFDF5] p-2.5 text-[#047857]">
                <span className="block font-mono text-[9px] font-bold">
                  {lang === 'id' ? 'PEGANGAN TERKUAT' : 'STRONGEST ANCHOR'}
                </span>
                <span className="font-bold">{mirror.strongestAnchor[lang]}</span>
              </div>
              <div className="rounded-xl bg-[#FFF1F2] p-2.5 text-[#BE123C]">
                <span className="block font-mono text-[9px] font-bold">
                  {lang === 'id' ? 'TITIK BUTA' : 'BLIND SPOT'}
                </span>
                <span className="font-bold">{mirror.blindSpot[lang]}</span>
              </div>
            </div>
          </div>
        )}

        {mirrorTab === 'plan' && (
          <div className="space-y-3">
            <div>
              <label className="text-[11px] font-bold text-[#52525B]">
                {lang === 'id' ? '1. Nilai yang mau kamu jaga di dunia nyata' : '1. One value you want to guard in real life'}
              </label>
              <input
                type="text"
                value={planValue}
                onChange={(e) => setPlanValue(e.target.value)}
                className="mt-1 min-h-[44px] w-full rounded-xl border border-[#E8E4DC] bg-[#FAF8F5] px-3 py-2 text-xs font-semibold text-[#18181B]"
              />
            </div>
            <div>
              <label className="text-[11px] font-bold text-[#52525B]">
                {lang === 'id' ? '2. Rencana Kalau–Maka' : '2. Concrete If–Then Habit'}
              </label>
              <textarea
                rows={2}
                value={planIfThen}
                onChange={(e) => setPlanIfThen(e.target.value)}
                className="mt-1 w-full rounded-xl border border-[#E8E4DC] bg-[#FAF8F5] px-3 py-2 text-xs font-semibold text-[#18181B]"
              />
            </div>
            <button
              type="button"
              onClick={() => saveRealLifeAction(planValue, planIfThen)}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-[#10B981] px-4 py-2 text-xs font-bold text-white"
            >
              <HeartHandshake className="h-3.5 w-3.5" />
              {lang === 'id' ? 'Catat Niat Ini' : 'Save Intention'}
            </button>
          </div>
        )}
      </section>

      {/* ALBUM KENANGAN & STAMPS */}
      {life.keepsakes.length > 0 && (
        <section className="rounded-3xl border border-[#E8E4DC] bg-white p-5 space-y-2.5">
          <h2 className="flex items-center gap-2 font-display text-base font-extrabold text-[#18181B]">
            <Award className="h-4.5 w-4.5 text-[#3B82F6]" />
            {lang === 'id' ? `Album Kenangan (${life.keepsakes.length})` : `Keepsake Album (${life.keepsakes.length})`}
          </h2>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {life.keepsakes.map((ks) => (
              <div key={ks.id} className="rounded-2xl border border-[#F4F1EA] bg-[#FAF8F5] p-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] font-bold text-[#71717A] tabular-nums">{ks.year}</span>
                  {ks.stampText && (
                    <span className="rounded bg-[#FFFBEB] px-1.5 py-0.5 font-mono text-[9px] font-extrabold text-[#B45309]">
                      {ks.stampText}
                    </span>
                  )}
                </div>
                <p className="mt-0.5 text-xs font-extrabold text-[#18181B]">{ks.title[lang]}</p>
                <p className="text-[11px] text-[#52525B]">{ks.subtitle[lang]}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* SEANDAINYA... TIME-MACHINE REWIND LIST */}
      {life.checkpoints.length > 0 && (
        <section className="rounded-3xl border border-[#FDE68A] bg-[#FFFBEB]/80 p-5 space-y-3">
          <div>
            <h2 className="flex items-center gap-2 font-display text-base font-extrabold text-[#B45309]">
              <History className="h-4.5 w-4.5" />
              {lang === 'id' ? 'Seandainya… (Putar Balik Waktu)' : 'What If… (Time-Machine Rewind)'}
            </h2>
            <p className="text-xs text-[#78350F]">
              {lang === 'id'
                ? 'Mengulang menyimpan seluruh hidupmu sampai tahun itu dan mencoret pilihan lamamu.'
                : 'Rewinding preserves everything up to that year and lets you rewrite that crossroads.'}
            </p>
          </div>
          <div className="space-y-2">
            {life.checkpoints.map((cp) => (
              <div
                key={cp.id}
                className="flex items-center justify-between gap-3 rounded-2xl border border-[#FDE68A] bg-white p-3"
              >
                <div className="min-w-0">
                  <p className="font-mono text-[10px] font-bold text-[#B45309] tabular-nums">
                    {lang === 'id' ? `UMUR ${cp.age}` : `AGE ${cp.age}`} · {cp.year}
                  </p>
                  <p className="truncate text-xs font-extrabold text-[#18181B]">{cp.title[lang]}</p>
                  <p className="truncate text-[11px] text-[#71717A] line-through">{cp.chosenLabel[lang]}</p>
                </div>
                <button
                  type="button"
                  onClick={() => rewindLife(cp.id)}
                  className="inline-flex min-h-[44px] shrink-0 items-center gap-1 rounded-xl bg-[#18181B] px-3 py-2 text-xs font-bold text-white hover:bg-[#27272A]"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  {lang === 'id' ? 'Ulang' : 'Rewind'}
                </button>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Start New Life CTA + By KM */}
      <div className="space-y-4 text-center">
        <button
          id="btn-recap-new-life"
          type="button"
          onClick={onStartNewLife}
          className="min-h-[52px] w-full rounded-2xl bg-[#FF6B6B] py-4 font-display text-base font-extrabold text-white shadow-sm hover:bg-[#E11D48]"
        >
          {lang === 'id' ? 'Mulai Hidup Baru' : 'Start a Brand-New Life'}
        </button>
        <div className="flex justify-center">
          <CreatorBadge />
        </div>
      </div>
    </div>
  );
}
