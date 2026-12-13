import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  Copy,
  Play,
  Plus,
  Trash2,
} from 'lucide-react';
import { Atmosphere, Scenario } from '@/types/story';
import { validateStoryGraph } from '@/engine/validateStoryGraph';
import { buildCustomScenarioShareUrl } from '@/engine/urlCodec';
import { useGameStore } from '@/store/useGameStore';
import { soundEngine } from '@/engine/audio';

interface DraftChoice {
  id: string;
  label: string;
  outcomeText: string;
  target: string;
  deltaVitality: number;
  deltaClarity: number;
  deltaBond: number;
  deltaFortune: number;
}

interface DraftNode {
  id: string;
  title: string;
  location: string;
  prompt: string;
  timerSeconds: number;
  choices: DraftChoice[];
}

interface DraftEnding {
  id: string;
  title: string;
  archetype: string;
  quote: string;
  epilogue: string;
}

const DEFAULT_DRAFT = {
  title: 'Malam Sebelum Pindah Kota',
  author: 'Penulis',
  tagline: 'Satu koper sudah dikunci, satu panggilan tak terjawab di layar ponsel.',
  atmosphere: 'amber' as Atmosphere,
  nodes: [
    {
      id: 'node_1',
      title: 'Koper di Depan Pintu',
      location: 'Kamar Lama · 21.30',
      prompt:
        'Besok pagi pesawatmu ke kota baru berangkat pukul enam. Sahabat lamamu mengetuk pintu membawa dua gelas kopi hangat dan satu rahasia yang belum pernah ia ucapkan.',
      timerSeconds: 0,
      choices: [
        {
          id: 'c_1a',
          label: 'Persilakan masuk — dengarkan ceritanya sampai tuntas malam ini',
          outcomeText:
            'Kalian mengobrol sampai pukul satu pagi. Tidurmu berkurang, tapi tak ada kalimat yang tertinggal.',
          target: 'node_2',
          deltaVitality: -6,
          deltaClarity: 8,
          deltaBond: 14,
          deltaFortune: 0,
        },
        {
          id: 'c_1b',
          label:
            'Minta maaf dengan hangat — kamu harus istirahat demi hari pertama besok',
          outcomeText:
            'Ia mengangguk paham dan menaruh kopi di meja teras. Kamu tidur tepat waktu dengan tenang.',
          target: 'node_2',
          deltaVitality: 8,
          deltaClarity: 6,
          deltaBond: -6,
          deltaFortune: 6,
        },
      ],
    },
    {
      id: 'node_2',
      title: 'Ruang Tunggu Gerbang 3',
      location: 'Bandara · 05.20',
      prompt:
        'Panggilan boarding terdengar. Kamu menatap pesan terakhir di ponsel sebelum masuk mode pesawat.',
      timerSeconds: 18,
      choices: [
        {
          id: 'c_2a',
          label: 'Balas dengan janji pulang di akhir tahun',
          outcomeText:
            'Pesan terkirim tepat sebelum sinyal menghilang di atas awan.',
          target: 'ending:end_1',
          deltaVitality: 4,
          deltaClarity: 4,
          deltaBond: 12,
          deltaFortune: 0,
        },
        {
          id: 'c_2b',
          label: 'Aktifkan mode pesawat — mulai babak baru tanpa menoleh',
          outcomeText: 'Kursi 14A menghadap matahari terbit di balik sayap pesawat.',
          target: 'ending:end_2',
          deltaVitality: 6,
          deltaClarity: 10,
          deltaBond: -4,
          deltaFortune: 10,
        },
      ],
    },
  ] as DraftNode[],
  endings: [
    {
      id: 'end_1',
      title: 'Pulang yang Dijanjikan',
      archetype: 'Penjaga Jarak Hangat',
      quote: 'Pergi jauh tidak harus memutus akar.',
      epilogue:
        'Kota barumu penuh wajah asing, namun satu janji kecil di akhir tahun membuat langkahmu tidak pernah benar-benar sendirian.',
    },
    {
      id: 'end_2',
      title: 'Halaman Kosong di Kota Baru',
      archetype: 'Pemula yang Ringan',
      quote:
        'Kadang kita perlu menutup pintu lama agar mendengar suara langkah sendiri.',
      epilogue:
        'Kamu melangkah keluar dari terminal kedatangan dengan koper ringan dan kepala jernih, siap menulis namamu dari awal.',
    },
  ] as DraftEnding[],
};

export function ScenarioStudio() {
  const lang = useGameStore((s) => s.lang);
  const startScenario = useGameStore((s) => s.startScenario);
  const setCustomScenario = useGameStore((s) => s.setCustomScenario);

  const [title, setTitle] = useState(DEFAULT_DRAFT.title);
  const [author, setAuthor] = useState(DEFAULT_DRAFT.author);
  const [tagline, setTagline] = useState(DEFAULT_DRAFT.tagline);
  const [atmosphere, setAtmosphere] = useState<Atmosphere>(
    DEFAULT_DRAFT.atmosphere
  );
  const [nodes, setNodes] = useState<DraftNode[]>(DEFAULT_DRAFT.nodes);
  const [endings, setEndings] = useState<DraftEnding[]>(DEFAULT_DRAFT.endings);
  const [copiedUrl, setCopiedUrl] = useState(false);

  const compiledScenario: Scenario = useMemo(() => {
    const scenarioId = `custom-${
      title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '')
        .slice(0, 24) || 'story'
    }`;

    const builtNodes: Scenario['nodes'] = {};
    nodes.forEach((n, idx) => {
      const firstTarget =
        n.choices[0]?.target ?? `ending:${endings[0]?.id ?? 'end_1'}`;
      builtNodes[n.id] = {
        id: n.id,
        act: idx + 1,
        chapter: { id: `Babak ${idx + 1}`, en: `Scene ${idx + 1}` },
        location: { id: n.location || 'Lokasi', en: n.location || 'Location' },
        title: {
          id: n.title || `Adegan ${idx + 1}`,
          en: n.title || `Scene ${idx + 1}`,
        },
        atmosphere,
        paragraphs: [{ id: n.prompt, en: n.prompt }],
        ...(n.timerSeconds >= 5
          ? {
              timerSeconds: n.timerSeconds,
              timeoutOutcome: {
                narrative: {
                  id: 'Waktu habis sebelum keputusan sempat dibuat.',
                  en: 'Time ran out before a decision was made.',
                },
                statDeltas: { clarity: -4 },
                nextNodeId: firstTarget,
              },
            }
          : {}),
        choices: n.choices.map((c) => ({
          id: c.id,
          label: { id: c.label, en: c.label },
          isPivotal: true,
          outcome: {
            narrative: { id: c.outcomeText, en: c.outcomeText },
            statDeltas: {
              vitality: c.deltaVitality,
              clarity: c.deltaClarity,
              bond: c.deltaBond,
              fortune: c.deltaFortune,
            },
            nextNodeId: c.target,
          },
        })),
      };
    });

    const builtEndings: Scenario['endings'] = {};
    endings.forEach((e, idx) => {
      builtEndings[e.id] = {
        id: e.id,
        code: `USR-0${idx + 1}`,
        title: { id: e.title, en: e.title },
        archetype: { id: e.archetype, en: e.archetype },
        archetypeSubtitle: { id: tagline, en: tagline },
        atmosphere,
        quote: { id: e.quote, en: e.quote },
        epilogue: [{ id: e.epilogue, en: e.epilogue }],
        rarityFallback: Math.round((100 / Math.max(1, endings.length)) * 10) / 10,
        priority: idx + 1,
        unlockHint: {
          id: `Jelajahi cabang menuju "${e.title}".`,
          en: `Explore branches leading to "${e.title}".`,
        },
      };
    });

    return {
      id: scenarioId,
      mode: 'custom',
      title: { id: title, en: title },
      subtitle: { id: `Karya ${author}`, en: `By ${author}` },
      tagline: { id: tagline, en: tagline },
      durationLabel: {
        id: `${nodes.length} Adegan · ${endings.length} Akhir`,
        en: `${nodes.length} Scenes · ${endings.length} Endings`,
      },
      atmosphere,
      initialStats: { vitality: 55, clarity: 55, bond: 55, fortune: 55 },
      startNodeId: nodes[0]?.id ?? 'node_1',
      nodes: builtNodes,
      endings: builtEndings,
      author,
    };
  }, [title, author, tagline, atmosphere, nodes, endings]);

  const validation = useMemo(
    () => validateStoryGraph(compiledScenario),
    [compiledScenario]
  );

  const targetOptions = useMemo(() => {
    return [
      ...nodes.map((n) => ({
        value: n.id,
        label: `→ ${lang === 'id' ? 'Adegan' : 'Scene'}: ${n.title || n.id}`,
      })),
      ...endings.map((e) => ({
        value: `ending:${e.id}`,
        label: `★ ${lang === 'id' ? 'Akhir' : 'Ending'}: ${e.title || e.id}`,
      })),
    ];
  }, [nodes, endings, lang]);

  const addNode = () => {
    const nextIdx = nodes.length + 1;
    const id = `node_${Date.now().toString(36).slice(-4)}_${nextIdx}`;
    setNodes([
      ...nodes,
      {
        id,
        title: lang === 'id' ? `Adegan ${nextIdx}` : `Scene ${nextIdx}`,
        location: lang === 'id' ? 'Sudut Kota' : 'City Corner',
        prompt:
          lang === 'id'
            ? 'Tulis situasi persimpangan di sini...'
            : 'Describe the crossroads dilemma here...',
        timerSeconds: 0,
        choices: [
          {
            id: `c_${id}_a`,
            label: lang === 'id' ? 'Pilihan pertama' : 'First option',
            outcomeText:
              lang === 'id'
                ? 'Akibat dari pilihan pertama.'
                : 'Consequence of the first option.',
            target: `ending:${endings[0]?.id ?? 'end_1'}`,
            deltaVitality: 0,
            deltaClarity: 5,
            deltaBond: 0,
            deltaFortune: 0,
          },
          {
            id: `c_${id}_b`,
            label: lang === 'id' ? 'Pilihan kedua' : 'Second option',
            outcomeText:
              lang === 'id'
                ? 'Akibat dari pilihan kedua.'
                : 'Consequence of the second option.',
            target: `ending:${endings[endings.length - 1]?.id ?? 'end_1'}`,
            deltaVitality: 0,
            deltaClarity: 0,
            deltaBond: 5,
            deltaFortune: 0,
          },
        ],
      },
    ]);
  };

  const addEnding = () => {
    const nextIdx = endings.length + 1;
    const id = `end_${Date.now().toString(36).slice(-4)}_${nextIdx}`;
    setEndings([
      ...endings,
      {
        id,
        title:
          lang === 'id'
            ? `Akhir Alternatif ${nextIdx}`
            : `Alternate Ending ${nextIdx}`,
        archetype: lang === 'id' ? 'Arketipe Baru' : 'New Archetype',
        quote: lang === 'id' ? 'Satu kalimat penutup.' : 'One closing line.',
        epilogue:
          lang === 'id'
            ? 'Tulis epilog singkat untuk akhir cerita ini.'
            : 'Write a brief epilogue for this ending.',
      },
    ]);
  };

  const handleTestPlay = () => {
    if (!validation.valid) return;
    soundEngine.playClick();
    setCustomScenario(compiledScenario);
    startScenario(compiledScenario);
  };

  const handleCopyShareUrl = async () => {
    if (!validation.valid) return;
    soundEngine.playMemoryUnlock();
    const url = buildCustomScenarioShareUrl(compiledScenario);
    try {
      await navigator.clipboard.writeText(url);
      setCopiedUrl(true);
      window.setTimeout(() => setCopiedUrl(false), 2600);
    } catch {
      window.prompt(
        lang === 'id' ? 'Salin tautan skenario ini:' : 'Copy this scenario link:',
        url
      );
    }
  };

  return (
    <main className="relative z-10 mx-auto w-full max-w-4xl flex-1 px-4 pt-6 pb-20 sm:px-6 sm:pt-10 space-y-6">
      {/* Studio Header */}
      <section className="tactile-surface rounded-3xl p-5 sm:p-7 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="meta-label text-[10px] font-bold text-[#6D28D9]">
              {lang === 'id'
                ? 'BUAT SKENARIO · ZERO-BACKEND #s=...'
                : 'SCENARIO STUDIO · ZERO-BACKEND #s=...'}
            </p>
            <h1 className="mt-1 display-heading text-3xl sm:text-4xl font-extrabold text-[#18181B]">
              {lang === 'id' ? 'Studio Cerita ItsLife' : 'ItsLife Scenario Studio'}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              id="btn-studio-test-play"
              type="button"
              disabled={!validation.valid}
              onClick={handleTestPlay}
              className="tactile-btn-primary inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold disabled:opacity-40"
            >
              <Play className="h-3.5 w-3.5 fill-current" />
              <span>{lang === 'id' ? 'Uji Coba Main' : 'Test Play'}</span>
            </button>

            <button
              id="btn-studio-copy-link"
              type="button"
              disabled={!validation.valid}
              onClick={handleCopyShareUrl}
              className="inline-flex items-center gap-2 rounded-xl border border-[#7C3AED] border-b-[3px] bg-[#8B5CF6] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#7C3AED] disabled:opacity-40"
            >
              {copiedUrl ? (
                <>
                  <Check className="h-3.5 w-3.5" />
                  <span>
                    {lang === 'id' ? 'Tautan #s=... Tersalin' : 'Share Link Copied'}
                  </span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>
                    {lang === 'id' ? 'Salin Tautan Bagikan' : 'Copy Share Link'}
                  </span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Live Graph Integrity Health Strip */}
        <div
          className={`rounded-2xl border px-4 py-3 text-xs flex flex-col gap-1.5 ${
            validation.valid
              ? 'border-[#A7F3D0] bg-[#ECFDF5] text-[#047857]'
              : 'border-[#FECDD3] bg-[#FFF1F2] text-[#E11D48]'
          }`}
        >
          <div className="flex items-center gap-2 font-mono text-[11px] font-bold">
            {validation.valid ? (
              <CheckCircle2 className="h-4 w-4 shrink-0 text-[#10B981]" />
            ) : (
              <AlertTriangle className="h-4 w-4 shrink-0 text-[#FF6B6B]" />
            )}
            <span>
              {validation.valid
                ? lang === 'id'
                  ? `Graf valid · ${validation.nodeCount} adegan · ${validation.endingCount} akhir terjangkau`
                  : `Graph valid · ${validation.nodeCount} scenes · ${validation.endingCount} reachable endings`
                : lang === 'id'
                  ? `Perlu perbaikan graf (${validation.issues.length} catatan)`
                  : `Graph issues detected (${validation.issues.length})`}
            </span>
          </div>
          {!validation.valid && (
            <ul className="list-disc pl-6 space-y-0.5 text-[11px]">
              {validation.issues.map((issue, idx) => (
                <li key={idx}>{issue.message}</li>
              ))}
            </ul>
          )}
        </div>

        {/* Scenario Metadata Inputs */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="sm:col-span-2">
            <label className="block font-mono text-[10px] font-bold uppercase tracking-wider text-[#71717A] mb-1">
              {lang === 'id' ? 'Judul Skenario' : 'Scenario Title'}
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full rounded-xl border border-[#E8E4DC] bg-[#FAF8F5] px-3.5 py-2.5 text-sm font-medium text-[#18181B] focus:border-[#3B82F6] focus:bg-white focus:outline-none"
            />
          </div>
          <div>
            <label className="block font-mono text-[10px] font-bold uppercase tracking-wider text-[#71717A] mb-1">
              {lang === 'id' ? 'Nama Penulis' : 'Author'}
            </label>
            <input
              type="text"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              className="w-full rounded-xl border border-[#E8E4DC] bg-[#FAF8F5] px-3.5 py-2.5 text-sm font-medium text-[#18181B] focus:border-[#3B82F6] focus:bg-white focus:outline-none"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block font-mono text-[10px] font-bold uppercase tracking-wider text-[#71717A] mb-1">
              {lang === 'id' ? 'Premis Singkat' : 'Premise'}
            </label>
            <input
              type="text"
              value={tagline}
              onChange={(e) => setTagline(e.target.value)}
              className="w-full rounded-xl border border-[#E8E4DC] bg-[#FAF8F5] px-3.5 py-2 text-xs text-[#27272A] focus:border-[#3B82F6] focus:bg-white focus:outline-none"
            />
          </div>
          <div>
            <label className="block font-mono text-[10px] font-bold uppercase tracking-wider text-[#71717A] mb-1">
              {lang === 'id' ? 'Nuansa Warna' : 'Mood Tint'}
            </label>
            <select
              value={atmosphere}
              onChange={(e) => setAtmosphere(e.target.value as Atmosphere)}
              className="w-full rounded-xl border border-[#E8E4DC] bg-[#FAF8F5] px-3 py-2 text-xs font-medium text-[#18181B] focus:border-[#3B82F6] focus:bg-white focus:outline-none"
            >
              <option value="amber">Marigold (Warm)</option>
              <option value="indigo">Sky Cobalt (Clear)</option>
              <option value="crimson">Coral (Tense)</option>
              <option value="sage">Mint Sage (Calm)</option>
              <option value="obsidian">Soft Lilac (Reflective)</option>
            </select>
          </div>
        </div>
      </section>

      {/* Story Nodes Editor */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="display-heading text-2xl font-bold text-[#18181B]">
            {lang === 'id' ? 'Daftar Adegan & Pilihan' : 'Scenes & Choices'}
          </h2>
          <button
            type="button"
            onClick={addNode}
            className="tactile-card inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold text-[#18181B]"
          >
            <Plus className="h-3.5 w-3.5 text-[#3B82F6]" />
            <span>{lang === 'id' ? 'Tambah Adegan' : 'Add Scene'}</span>
          </button>
        </div>

        {nodes.map((node, nIdx) => (
          <div
            key={node.id}
            className="tactile-surface rounded-3xl p-5 space-y-4"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="meta-label rounded-full border border-[#BFDBFE] bg-[#EFF6FF] px-2.5 py-0.5 text-[10px] font-bold text-[#1D4ED8]">
                {lang === 'id' ? `ADEGAN ${nIdx + 1}` : `SCENE ${nIdx + 1}`}
                {nIdx === 0 ? ' · START' : ''}
              </span>
              {nodes.length > 1 && (
                <button
                  type="button"
                  onClick={() => setNodes(nodes.filter((x) => x.id !== node.id))}
                  aria-label="Remove scene"
                  className="text-[#A1A1AA] hover:text-[#E11D48]"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <input
                type="text"
                value={node.title}
                onChange={(e) =>
                  setNodes(
                    nodes.map((x) =>
                      x.id === node.id ? { ...x, title: e.target.value } : x
                    )
                  )
                }
                placeholder={lang === 'id' ? 'Judul Adegan' : 'Scene Title'}
                className="rounded-xl border border-[#E8E4DC] bg-[#FAF8F5] px-3 py-2 text-sm font-semibold text-[#18181B] focus:border-[#3B82F6] focus:bg-white focus:outline-none"
              />
              <input
                type="text"
                value={node.location}
                onChange={(e) =>
                  setNodes(
                    nodes.map((x) =>
                      x.id === node.id ? { ...x, location: e.target.value } : x
                    )
                  )
                }
                placeholder={lang === 'id' ? 'Lokasi · Jam' : 'Location · Time'}
                className="rounded-xl border border-[#E8E4DC] bg-[#FAF8F5] px-3 py-2 text-xs text-[#3F3F46] focus:border-[#3B82F6] focus:bg-white focus:outline-none"
              />
              <div className="flex items-center gap-2 rounded-xl border border-[#E8E4DC] bg-[#FAF8F5] px-3 py-1.5">
                <span className="font-mono text-[10px] font-bold text-[#71717A]">
                  Timer (s):
                </span>
                <input
                  type="number"
                  min={0}
                  max={60}
                  value={node.timerSeconds}
                  onChange={(e) =>
                    setNodes(
                      nodes.map((x) =>
                        x.id === node.id
                          ? { ...x, timerSeconds: Number(e.target.value) || 0 }
                          : x
                      )
                    )
                  }
                  className="w-16 bg-transparent font-mono text-xs font-bold text-[#18181B] focus:outline-none"
                />
              </div>
            </div>

            <textarea
              rows={3}
              value={node.prompt}
              onChange={(e) =>
                setNodes(
                  nodes.map((x) =>
                    x.id === node.id ? { ...x, prompt: e.target.value } : x
                  )
                )
              }
              className="w-full rounded-xl border border-[#E8E4DC] bg-[#FAF8F5] p-3 text-sm text-[#18181B] focus:border-[#3B82F6] focus:bg-white focus:outline-none"
            />

            <div className="space-y-2.5 pt-1">
              {node.choices.map((ch, cIdx) => (
                <div
                  key={ch.id}
                  className="rounded-2xl border border-[#E8E4DC] bg-[#FAF8F5] p-3.5 space-y-2.5"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <input
                      type="text"
                      value={ch.label}
                      onChange={(e) =>
                        setNodes(
                          nodes.map((x) =>
                            x.id === node.id
                              ? {
                                  ...x,
                                  choices: x.choices.map((item) =>
                                    item.id === ch.id
                                      ? { ...item, label: e.target.value }
                                      : item
                                  ),
                                }
                              : x
                          )
                        )
                      }
                      placeholder={`Choice ${cIdx + 1}`}
                      className="rounded-lg border border-[#E8E4DC] bg-white px-3 py-1.5 text-xs font-medium text-[#18181B]"
                    />
                    <select
                      value={ch.target}
                      onChange={(e) =>
                        setNodes(
                          nodes.map((x) =>
                            x.id === node.id
                              ? {
                                  ...x,
                                  choices: x.choices.map((item) =>
                                    item.id === ch.id
                                      ? { ...item, target: e.target.value }
                                      : item
                                  ),
                                }
                              : x
                          )
                        )
                      }
                      className="rounded-lg border border-[#FDE68A] bg-[#FFFBEB] px-3 py-1.5 text-xs font-semibold text-[#B45309]"
                    >
                      {targetOptions.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <input
                    type="text"
                    value={ch.outcomeText}
                    onChange={(e) =>
                      setNodes(
                        nodes.map((x) =>
                          x.id === node.id
                            ? {
                                ...x,
                                choices: x.choices.map((item) =>
                                  item.id === ch.id
                                    ? { ...item, outcomeText: e.target.value }
                                    : item
                                ),
                              }
                            : x
                        )
                      )
                    }
                    placeholder={
                      lang === 'id' ? 'Narasi konsekuensi...' : 'Outcome text...'
                    }
                    className="w-full rounded-lg border border-[#E8E4DC] bg-white px-3 py-1.5 text-xs text-[#52525B]"
                  />
                </div>
              ))}
            </div>
          </div>
        ))}
      </section>

      {/* Endings Editor */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="display-heading text-2xl font-bold text-[#18181B]">
            {lang === 'id' ? 'Daftar Akhir Cerita' : 'Endings'}
          </h2>
          <button
            type="button"
            onClick={addEnding}
            className="tactile-card inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold text-[#18181B]"
          >
            <Plus className="h-3.5 w-3.5 text-[#F59E0B]" />
            <span>{lang === 'id' ? 'Tambah Akhir' : 'Add Ending'}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {endings.map((end, idx) => (
            <div
              key={end.id}
              className="tactile-surface rounded-3xl p-5 space-y-3"
            >
              <div className="flex items-center justify-between">
                <span className="meta-label rounded-full border border-[#FDE68A] bg-[#FFFBEB] px-2.5 py-0.5 text-[10px] font-bold text-[#B45309]">
                  USR-0{idx + 1}
                </span>
                {endings.length > 1 && (
                  <button
                    type="button"
                    onClick={() =>
                      setEndings(endings.filter((x) => x.id !== end.id))
                    }
                    aria-label="Remove ending"
                    className="text-[#A1A1AA] hover:text-[#E11D48]"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                )}
              </div>
              <input
                type="text"
                value={end.title}
                onChange={(e) =>
                  setEndings(
                    endings.map((x) =>
                      x.id === end.id ? { ...x, title: e.target.value } : x
                    )
                  )
                }
                placeholder="Ending title"
                className="w-full rounded-xl border border-[#E8E4DC] bg-[#FAF8F5] px-3 py-2 text-sm font-semibold text-[#18181B]"
              />
              <input
                type="text"
                value={end.archetype}
                onChange={(e) =>
                  setEndings(
                    endings.map((x) =>
                      x.id === end.id ? { ...x, archetype: e.target.value } : x
                    )
                  )
                }
                placeholder="Archetype"
                className="w-full rounded-xl border border-[#E8E4DC] bg-[#FAF8F5] px-3 py-1.5 text-xs text-[#3F3F46]"
              />
              <input
                type="text"
                value={end.quote}
                onChange={(e) =>
                  setEndings(
                    endings.map((x) =>
                      x.id === end.id ? { ...x, quote: e.target.value } : x
                    )
                  )
                }
                placeholder="Closing quote"
                className="w-full rounded-xl border border-[#E8E4DC] bg-[#FAF8F5] px-3 py-1.5 text-xs italic text-[#52525B]"
              />
              <textarea
                rows={2}
                value={end.epilogue}
                onChange={(e) =>
                  setEndings(
                    endings.map((x) =>
                      x.id === end.id ? { ...x, epilogue: e.target.value } : x
                    )
                  )
                }
                placeholder="Epilogue..."
                className="w-full rounded-xl border border-[#E8E4DC] bg-[#FAF8F5] p-3 text-xs text-[#27272A]"
              />
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
