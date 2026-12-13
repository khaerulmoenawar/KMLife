import { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Lock, Maximize2, Minus, Plus, X } from 'lucide-react';
import { Language, Scenario } from '@/types/story';
import {
  ENDING_PREFIX,
  pickText,
  RESOLVE_ENDING_TOKEN,
} from '@/engine/narrativeEngine';
import { UI } from '@/i18n/uiStrings';

interface GraphNodeLayout {
  id: string;
  isEnding: boolean;
  label: string;
  chapter: string;
  x: number;
  y: number;
  depth: number;
}

interface GraphEdgeLayout {
  from: string;
  to: string;
  takenInRun: boolean;
}

function computeFateGraph(
  scenario: Scenario,
  runVisitedIds: string[],
  runEndingId: string | null
): {
  nodes: GraphNodeLayout[];
  edges: GraphEdgeLayout[];
  width: number;
  height: number;
} {
  const depthMap = new Map<string, number>();
  const adjacency = new Map<string, Set<string>>();

  const addEdge = (from: string, to: string) => {
    if (!adjacency.has(from)) adjacency.set(from, new Set());
    adjacency.get(from)!.add(to);
  };

  for (const node of Object.values(scenario.nodes)) {
    const registerTarget = (target: string) => {
      if (target === RESOLVE_ENDING_TOKEN) {
        for (const endId of Object.keys(scenario.endings)) {
          addEdge(node.id, `ending:${endId}`);
        }
      } else if (target.startsWith(ENDING_PREFIX) || scenario.nodes[target]) {
        addEdge(node.id, target);
      }
    };
    for (const c of node.choices) {
      if (c.outcome) registerTarget(c.outcome.nextNodeId);
      if (c.riskCheck) {
        registerTarget(c.riskCheck.onSuccess.nextNodeId);
        registerTarget(c.riskCheck.onFailure.nextNodeId);
      }
    }
    if (node.timeoutOutcome) registerTarget(node.timeoutOutcome.nextNodeId);
  }

  const queue: string[] = [scenario.startNodeId];
  depthMap.set(scenario.startNodeId, 0);
  while (queue.length > 0) {
    const cur = queue.shift()!;
    const curD = depthMap.get(cur) ?? 0;
    for (const next of adjacency.get(cur) ?? []) {
      if (!depthMap.has(next)) {
        depthMap.set(next, curD + 1);
        queue.push(next);
      }
    }
  }

  let maxStoryDepth = 0;
  for (const [id, d] of depthMap.entries()) {
    if (!id.startsWith(ENDING_PREFIX)) maxStoryDepth = Math.max(maxStoryDepth, d);
  }
  const endingDepth = maxStoryDepth + 1;
  for (const endId of Object.keys(scenario.endings)) {
    depthMap.set(`ending:${endId}`, endingDepth);
  }

  const layers = new Map<number, string[]>();
  for (const [id, d] of depthMap.entries()) {
    if (!layers.has(d)) layers.set(d, []);
    layers.get(d)!.push(id);
  }

  const colGap = 210;
  const rowGap = 118;
  const maxLayerSize = Math.max(
    1,
    ...Array.from(layers.values()).map((arr) => arr.length)
  );
  const totalWidth = Math.max(820, maxLayerSize * colGap + 180);
  const totalHeight = (endingDepth + 1) * rowGap + 160;

  const posMap = new Map<string, { x: number; y: number }>();
  const layoutNodes: GraphNodeLayout[] = [];

  for (const [depth, ids] of layers.entries()) {
    const layerWidth = (ids.length - 1) * colGap;
    const startX = totalWidth / 2 - layerWidth / 2;
    const y = 90 + depth * rowGap;

    ids.forEach((id, idx) => {
      const x = startX + idx * colGap;
      posMap.set(id, { x, y });
      const isEnding = id.startsWith(ENDING_PREFIX);
      if (isEnding) {
        const endObj = scenario.endings[id.slice(ENDING_PREFIX.length)];
        layoutNodes.push({
          id,
          isEnding: true,
          label: endObj?.title.id ?? id,
          chapter: endObj?.code ?? 'END',
          x,
          y,
          depth,
        });
      } else {
        const nodeObj = scenario.nodes[id];
        layoutNodes.push({
          id,
          isEnding: false,
          label: nodeObj?.title.id ?? id,
          chapter: nodeObj?.chapter.id ?? '',
          x,
          y,
          depth,
        });
      }
    });
  }

  const runSequence = [...runVisitedIds];
  if (runEndingId) runSequence.push(`ending:${runEndingId}`);
  const takenPairs = new Set<string>();
  for (let i = 0; i < runSequence.length - 1; i += 1) {
    takenPairs.add(`${runSequence[i]}->${runSequence[i + 1]}`);
  }

  const layoutEdges: GraphEdgeLayout[] = [];
  for (const [from, targets] of adjacency.entries()) {
    if (!posMap.has(from)) continue;
    for (const to of targets) {
      if (!posMap.has(to)) continue;
      layoutEdges.push({
        from,
        to,
        takenInRun: takenPairs.has(`${from}->${to}`),
      });
    }
  }

  return {
    nodes: layoutNodes,
    edges: layoutEdges,
    width: totalWidth,
    height: totalHeight,
  };
}

interface TreeOfFateModalProps {
  open: boolean;
  onClose: () => void;
  scenario: Scenario;
  runVisitedIds: string[];
  runEndingId: string | null;
  discoveredNodeIds: string[];
  unlockedEndingIds: string[];
  lang: Language;
}

export function TreeOfFateModal({
  open,
  onClose,
  scenario,
  runVisitedIds,
  runEndingId,
  discoveredNodeIds,
  unlockedEndingIds,
  lang,
}: TreeOfFateModalProps) {
  const [zoom, setZoom] = useState(0.82);
  const [pan, setPan] = useState({ x: 0, y: 24 });
  const [dragging, setDragging] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const dragOrigin = useRef({ x: 0, y: 0, panX: 0, panY: 0 });

  const graph = useMemo(
    () => computeFateGraph(scenario, runVisitedIds, runEndingId),
    [scenario, runVisitedIds, runEndingId]
  );

  const runSet = useMemo(() => {
    const s = new Set(runVisitedIds);
    if (runEndingId) s.add(`ending:${runEndingId}`);
    return s;
  }, [runVisitedIds, runEndingId]);

  const discoveredSet = useMemo(() => {
    const s = new Set(discoveredNodeIds);
    for (const endId of unlockedEndingIds) s.add(`ending:${endId}`);
    for (const v of runSet) s.add(v);
    return s;
  }, [discoveredNodeIds, unlockedEndingIds, runSet]);

  const posById = useMemo(() => {
    const m = new Map<string, GraphNodeLayout>();
    for (const n of graph.nodes) m.set(n.id, n);
    return m;
  }, [graph.nodes]);

  const computeCenteredPan = (z: number) => {
    const vw = typeof window !== 'undefined' ? window.innerWidth : 1200;
    const x = Math.round((vw - graph.width * z) / 2);
    return { x, y: 24 };
  };

  useEffect(() => {
    if (!open) return;
    const initialZoom =
      typeof window !== 'undefined' && window.innerWidth < 640 ? 0.56 : 0.82;
    setZoom(initialZoom);
    setPan(computeCenteredPan(initialZoom));
    setSelectedId(runEndingId ? `ending:${runEndingId}` : scenario.startNodeId);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, onClose, runEndingId, scenario.startNodeId, graph.width]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) return;
    setDragging(true);
    dragOrigin.current = { x: e.clientX, y: e.clientY, panX: pan.x, panY: pan.y };
    (e.currentTarget as HTMLDivElement).setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    setPan({
      x: dragOrigin.current.panX + (e.clientX - dragOrigin.current.x),
      y: dragOrigin.current.panY + (e.clientY - dragOrigin.current.y),
    });
  };

  const handlePointerUp = () => setDragging(false);

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    e.preventDefault();
    const delta = e.deltaY > 0 ? -0.08 : 0.08;
    setZoom((z) =>
      Math.max(0.38, Math.min(1.8, Math.round((z + delta) * 100) / 100))
    );
  };

  const selectedMeta = useMemo(() => {
    if (!selectedId) return null;
    const known = discoveredSet.has(selectedId);
    if (!known) {
      return {
        locked: true,
        title: '???',
        subtitle:
          lang === 'id'
            ? 'Cabang belum dijelajahi — main ulang dengan pilihan berbeda untuk membukanya.'
            : 'Undiscovered branch — rewind and choose differently to unveil.',
      };
    }
    if (selectedId.startsWith(ENDING_PREFIX)) {
      const end = scenario.endings[selectedId.slice(ENDING_PREFIX.length)];
      return end
        ? {
            locked: false,
            title: pickText(end.title, lang),
            subtitle: `${end.code} · ${pickText(end.archetype, lang)}`,
          }
        : null;
    }
    const node = scenario.nodes[selectedId];
    return node
      ? {
          locked: false,
          title: pickText(node.title, lang),
          subtitle: `${pickText(node.chapter, lang)} · ${pickText(node.location, lang)}`,
        }
      : null;
  }, [selectedId, discoveredSet, scenario, lang]);

  const discoveredCount = graph.nodes.filter((n) =>
    discoveredSet.has(n.id)
  ).length;

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-label={UI.fateTree[lang]}
          className="fixed inset-0 z-[60] flex flex-col bg-[#FAF8F5]"
        >
          {/* Bright Top Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E8E4DC] bg-white px-4 py-3 sm:px-6 shadow-2xs">
            <div>
              <p className="meta-label text-[10px] font-bold text-[#B45309]">
                {UI.fateTree[lang]} · {discoveredCount}/{graph.nodes.length}{' '}
                {lang === 'id' ? 'terbuka' : 'discovered'}
              </p>
              <h2 className="display-heading text-xl sm:text-2xl font-bold text-[#18181B]">
                {pickText(scenario.title, lang)}
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <div className="hidden sm:flex items-center gap-4 mr-4 text-xs font-medium text-[#52525B]">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#F59E0B]" />
                  {lang === 'id' ? 'Jalurmu' : 'Your Path'}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#3B82F6]" />
                  {lang === 'id' ? 'Pernah Terbuka' : 'Discovered'}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full border border-[#D4CEC2] bg-[#EFECE5]" />
                  ???
                </span>
              </div>

              <button
                id="btn-fate-zoom-out"
                type="button"
                aria-label="Zoom out"
                onClick={() => setZoom((z) => Math.max(0.38, z - 0.14))}
                className="flex h-8 w-8 items-center justify-center rounded-xl border border-[#E8E4DC] bg-[#FAF8F5] text-[#52525B] hover:border-[#D4CEC2] hover:text-[#18181B]"
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
              <button
                id="btn-fate-zoom-reset"
                type="button"
                aria-label="Reset zoom"
                onClick={() => {
                  const z = window.innerWidth < 640 ? 0.56 : 0.82;
                  setZoom(z);
                  setPan(computeCenteredPan(z));
                }}
                className="flex h-8 items-center gap-1 rounded-xl border border-[#E8E4DC] bg-[#FAF8F5] px-2.5 font-mono text-[11px] font-semibold text-[#3F3F46] hover:border-[#D4CEC2] hover:text-[#18181B]"
              >
                <Maximize2 className="h-3 w-3" />
                {Math.round(zoom * 100)}%
              </button>
              <button
                id="btn-fate-zoom-in"
                type="button"
                aria-label="Zoom in"
                onClick={() => setZoom((z) => Math.min(1.8, z + 0.14))}
                className="flex h-8 w-8 items-center justify-center rounded-xl border border-[#E8E4DC] bg-[#FAF8F5] text-[#52525B] hover:border-[#D4CEC2] hover:text-[#18181B]"
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
              <button
                id="btn-close-fate-tree"
                type="button"
                aria-label="Close Tree of Fate"
                onClick={onClose}
                className="ml-2 flex h-8 w-8 items-center justify-center rounded-xl border border-[#E8E4DC] bg-[#18181B] text-white hover:bg-[#27272A]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Interactive Pan-and-Zoom Sunlit SVG Canvas */}
          <div
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            onWheel={handleWheel}
            className={`relative flex-1 overflow-hidden touch-none ${
              dragging ? 'cursor-grabbing' : 'cursor-grab'
            }`}
            style={{
              backgroundImage:
                'radial-gradient(circle at 20% 20%, rgba(253,230,138,0.28), transparent 45%), radial-gradient(circle at 80% 80%, rgba(191,219,254,0.26), transparent 45%)',
            }}
          >
            <div
              className="origin-top-left"
              style={{
                transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
                width: graph.width,
                height: graph.height,
              }}
            >
              <svg
                width={graph.width}
                height={graph.height}
                viewBox={`0 0 ${graph.width} ${graph.height}`}
                className="overflow-visible"
              >
                {/* Edges */}
                {graph.edges.map((edge) => {
                  const a = posById.get(edge.from);
                  const b = posById.get(edge.to);
                  if (!a || !b) return null;
                  const midY = (a.y + b.y) / 2;
                  const d = `M ${a.x} ${a.y + 22} C ${a.x} ${midY}, ${b.x} ${midY}, ${b.x} ${b.y - 22}`;
                  return (
                    <path
                      key={`${edge.from}-${edge.to}`}
                      d={d}
                      fill="none"
                      stroke={
                        edge.takenInRun
                          ? '#F59E0B'
                          : discoveredSet.has(edge.from) &&
                              discoveredSet.has(edge.to)
                            ? '#93C5FD'
                            : '#DDD6CA'
                      }
                      strokeWidth={edge.takenInRun ? 3.2 : 1.75}
                      strokeDasharray={edge.takenInRun ? undefined : '5 5'}
                    />
                  );
                })}

                {/* Nodes */}
                {graph.nodes.map((node) => {
                  const inRun = runSet.has(node.id);
                  const discovered = discoveredSet.has(node.id);
                  const isSelected = selectedId === node.id;

                  const displayTitle = discovered
                    ? node.isEnding
                      ? pickText(
                          scenario.endings[node.id.slice(ENDING_PREFIX.length)]
                            ?.title,
                          lang
                        )
                      : pickText(scenario.nodes[node.id]?.title, lang)
                    : '???';

                  return (
                    <g
                      key={node.id}
                      transform={`translate(${node.x}, ${node.y})`}
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedId(node.id);
                      }}
                      className="cursor-pointer"
                    >
                      {inRun && (
                        <rect
                          x={-86}
                          y={-28}
                          width={172}
                          height={56}
                          rx={node.isEnding ? 28 : 16}
                          fill="rgba(245, 158, 11, 0.16)"
                        />
                      )}
                      <rect
                        x={-80}
                        y={-22}
                        width={160}
                        height={44}
                        rx={node.isEnding ? 22 : 13}
                        fill={
                          inRun
                            ? '#FFFBEB'
                            : discovered
                              ? '#FFFFFF'
                              : '#F2EFE8'
                        }
                        stroke={
                          inRun
                            ? '#F59E0B'
                            : isSelected
                              ? '#18181B'
                              : discovered
                                ? '#93C5FD'
                                : '#DDD6CA'
                        }
                        strokeWidth={inRun || isSelected ? 2.25 : 1.5}
                      />
                      <text
                        x={0}
                        y={4}
                        textAnchor="middle"
                        fill={
                          inRun
                            ? '#92400E'
                            : discovered
                              ? '#18181B'
                              : '#A1A1AA'
                        }
                        fontSize={discovered ? '11.5' : '12'}
                        fontFamily={
                          discovered
                            ? '"Plus Jakarta Sans", sans-serif'
                            : '"JetBrains Mono", monospace'
                        }
                        fontWeight={inRun ? '700' : '600'}
                      >
                        {displayTitle.length > 20
                          ? `${displayTitle.slice(0, 19)}…`
                          : displayTitle}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Bottom Floating Node Inspector */}
            {selectedMeta && (
              <div className="pointer-events-none absolute inset-x-4 bottom-5 flex justify-center">
                <div className="pointer-events-auto tactile-surface flex items-center gap-3 rounded-2xl px-4 py-3 max-w-lg w-full shadow-lg">
                  {selectedMeta.locked && (
                    <Lock className="h-4 w-4 shrink-0 text-[#A1A1AA]" />
                  )}
                  <div className="min-w-0">
                    <p className="display-heading text-base font-bold text-[#18181B] truncate">
                      {selectedMeta.title}
                    </p>
                    <p className="text-xs text-[#52525B] truncate">
                      {selectedMeta.subtitle}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
