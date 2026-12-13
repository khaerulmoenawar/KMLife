import { useState } from 'react';
import { Language, STAT_KEYS, Stats } from '@/types/story';
import { STAT_META, UI } from '@/i18n/uiStrings';

interface StatSparklinesProps {
  history: Array<{ turn: number; stats: Stats }>;
  lang: Language;
}

export function StatSparklines({ history, lang }: StatSparklinesProps) {
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);

  if (history.length < 2) return null;

  const W = 560;
  const H = 165;
  const padL = 26;
  const padR = 16;
  const padT = 16;
  const padB = 22;
  const innerW = W - padL - padR;
  const innerH = H - padT - padB;

  const xFor = (idx: number) =>
    padL + (idx / Math.max(1, history.length - 1)) * innerW;
  const yFor = (val: number) => padT + ((100 - val) / 100) * innerH;

  const activePoint =
    hoverIdx !== null ? history[hoverIdx] : history[history.length - 1];

  return (
    <div className="tactile-surface rounded-3xl p-5 sm:p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="meta-label text-[10px] font-bold text-[#71717A]">
            {lang === 'id' ? 'JEJAK PERUBAHAN' : 'TRAJECTORY'}
          </p>
          <h3 className="mt-0.5 display-heading text-xl font-bold text-[#18181B]">
            {UI.trajectoryTitle[lang]}
          </h3>
        </div>
        <span className="rounded-full border border-[#FDE68A] bg-[#FFFBEB] px-3 py-0.5 font-mono text-[11px] font-bold text-[#B45309]">
          {hoverIdx !== null
            ? `${lang === 'id' ? 'Langkah' : 'Turn'} #${activePoint.turn}`
            : lang === 'id'
              ? 'Akhir'
              : 'Final'}
        </span>
      </div>

      {/* Live legend values */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {STAT_KEYS.map((key) => {
          const meta = STAT_META[key];
          return (
            <div
              key={key}
              className="flex items-center justify-between rounded-xl border px-3 py-1.5 text-xs"
              style={{
                backgroundColor: meta.softBg,
                borderColor: meta.border,
              }}
            >
              <span
                className="flex items-center gap-1.5 font-semibold"
                style={{ color: meta.textHex }}
              >
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: meta.color }}
                />
                {meta.label[lang]}
              </span>
              <span className="font-mono font-bold text-[#18181B] tabular-nums">
                {activePoint.stats[key]}
              </span>
            </div>
          );
        })}
      </div>

      {/* Multi-line SVG sparkline */}
      <div className="w-full overflow-hidden rounded-2xl border border-[#EFECE5] bg-[#FAF8F5] p-2">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="h-auto w-full select-none"
          role="img"
          aria-label={UI.trajectoryTitle[lang]}
          onMouseLeave={() => setHoverIdx(null)}
        >
          {[25, 50, 75].map((level) => (
            <g key={level}>
              <line
                x1={padL}
                y1={yFor(level)}
                x2={W - padR}
                y2={yFor(level)}
                stroke="#E4DFD5"
                strokeDasharray="3 4"
              />
              <text
                x={4}
                y={yFor(level) + 3}
                fill="#A1A1AA"
                fontSize="9.5"
                fontFamily="monospace"
                fontWeight="600"
              >
                {level}
              </text>
            </g>
          ))}

          {STAT_KEYS.map((key) => {
            const pathD = history
              .map(
                (pt, i) =>
                  `${i === 0 ? 'M' : 'L'} ${xFor(i).toFixed(1)} ${yFor(pt.stats[key]).toFixed(1)}`
              )
              .join(' ');

            return (
              <path
                key={key}
                d={pathD}
                fill="none"
                stroke={STAT_META[key].color}
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            );
          })}

          {hoverIdx !== null && (
            <g>
              <line
                x1={xFor(hoverIdx)}
                y1={padT}
                x2={xFor(hoverIdx)}
                y2={H - padB}
                stroke="#A1A1AA"
                strokeWidth="1.25"
              />
              {STAT_KEYS.map((key) => (
                <circle
                  key={key}
                  cx={xFor(hoverIdx)}
                  cy={yFor(history[hoverIdx].stats[key])}
                  r="4.2"
                  fill={STAT_META[key].color}
                  stroke="#FFFFFF"
                  strokeWidth="2"
                />
              ))}
            </g>
          )}

          {history.map((pt, idx) => {
            const colW = innerW / Math.max(1, history.length - 1);
            return (
              <rect
                key={pt.turn}
                x={Math.max(padL, xFor(idx) - colW / 2)}
                y={padT}
                width={colW}
                height={innerH}
                fill="transparent"
                onMouseEnter={() => setHoverIdx(idx)}
                onClick={() => setHoverIdx(idx)}
              />
            );
          })}
        </svg>
      </div>
    </div>
  );
}
