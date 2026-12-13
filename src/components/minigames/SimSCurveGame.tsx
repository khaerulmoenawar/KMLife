import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Language } from '@/types/story';
import { MiniGameRequest, MiniGameResult } from '@/life/types';
import { soundEngine, triggerHaptic } from '@/engine/audio';

interface Props {
  request: MiniGameRequest;
  lang: Language;
  onComplete: (res: MiniGameResult) => void;
}

const DURATION_MS = 10_000;
const MAX_FOOT_DOWNS = 3;

export function SimSCurveGame({ request, lang, onComplete }: Props) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [timeLeft, setTimeLeft] = useState(10);
  const [footDowns, setFootDowns] = useState(0);
  const [status, setStatus] = useState<'ready' | 'running' | 'passed' | 'failed'>('ready');

  const bikeXRef = useRef(160);
  const steerRef = useRef(0); // -1 left, 0 straight, 1 right
  const progressRef = useRef(0);
  const footRef = useRef(0);
  const cooldownRef = useRef(0);
  const statusRef = useRef<'ready' | 'running' | 'passed' | 'failed'>('ready');

  const startRun = () => {
    soundEngine.playClick();
    bikeXRef.current = 160;
    progressRef.current = 0;
    footRef.current = 0;
    cooldownRef.current = 0;
    statusRef.current = 'running';
    setFootDowns(0);
    setTimeLeft(10);
    setStatus('running');
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') steerRef.current = -1;
      if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') steerRef.current = 1;
    };
    const onKeyUp = (e: KeyboardEvent) => {
      if (['ArrowLeft', 'ArrowRight', 'a', 'A', 'd', 'D'].includes(e.key)) steerRef.current = 0;
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, []);

  useEffect(() => {
    let raf = 0;
    let last = performance.now();

    const draw = (now: number) => {
      const dt = Math.min(48, now - last);
      last = now;
      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext('2d');
        if (ctx) {
          const w = canvas.width;
          const h = canvas.height;
          const roadHalfWidth = 54;

          if (statusRef.current === 'running') {
            progressRef.current += dt;
            bikeXRef.current = Math.max(24, Math.min(w - 24, bikeXRef.current + steerRef.current * dt * 0.17));
            cooldownRef.current = Math.max(0, cooldownRef.current - dt);

            const bikeY = h - 46;
            const worldY = (progressRef.current / 1000) * 140 + (h - bikeY);
            const roadCenterAtBike = w / 2 + Math.sin(worldY * 0.015) * 74;

            if (Math.abs(bikeXRef.current - roadCenterAtBike) > roadHalfWidth - 10 && cooldownRef.current <= 0) {
              footRef.current += 1;
              cooldownRef.current = 650;
              setFootDowns(footRef.current);
              soundEngine.playWrong();
              triggerHaptic(30);
              if (footRef.current >= MAX_FOOT_DOWNS) {
                statusRef.current = 'failed';
                setStatus('failed');
              }
            }

            const rem = Math.max(0, (DURATION_MS - progressRef.current) / 1000);
            setTimeLeft(rem);
            if (progressRef.current >= DURATION_MS && statusRef.current === 'running') {
              statusRef.current = 'passed';
              setStatus('passed');
              soundEngine.playCorrect();
            }
          }

          // Background warm asphalt lot
          ctx.fillStyle = '#F4F1EA';
          ctx.fillRect(0, 0, w, h);

          // Draw S-curve lane strips
          const scroll = (progressRef.current / 1000) * 140;
          ctx.beginPath();
          for (let y = 0; y <= h; y += 6) {
            const wy = scroll + (h - y);
            const cx = w / 2 + Math.sin(wy * 0.015) * 74;
            if (y === 0) ctx.moveTo(cx - roadHalfWidth, y);
            else ctx.lineTo(cx - roadHalfWidth, y);
          }
          for (let y = h; y >= 0; y -= 6) {
            const wy = scroll + (h - y);
            const cx = w / 2 + Math.sin(wy * 0.015) * 74;
            ctx.lineTo(cx + roadHalfWidth, y);
          }
          ctx.closePath();
          ctx.fillStyle = '#3F3F46';
          ctx.fill();

          // Yellow edge lines + dashed center
          ctx.strokeStyle = '#F59E0B';
          ctx.lineWidth = 3;
          for (const side of [-1, 1]) {
            ctx.beginPath();
            for (let y = 0; y <= h; y += 8) {
              const wy = scroll + (h - y);
              const cx = w / 2 + Math.sin(wy * 0.015) * 74 + side * roadHalfWidth;
              if (y === 0) ctx.moveTo(cx, y);
              else ctx.lineTo(cx, y);
            }
            ctx.stroke();
          }

          // Cones along edge
          ctx.fillStyle = '#FF6B6B';
          for (let k = 0; k < 10; k += 1) {
            const y = ((k * 42 + scroll) % (h + 40)) - 20;
            const wy = scroll + (h - y);
            const cx = w / 2 + Math.sin(wy * 0.015) * 74;
            ctx.beginPath();
            ctx.arc(cx - roadHalfWidth - 6, y, 4.5, 0, Math.PI * 2);
            ctx.arc(cx + roadHalfWidth + 6, y, 4.5, 0, Math.PI * 2);
            ctx.fill();
          }

          // Motorcycle sprite (top-down)
          const bx = bikeXRef.current;
          const by = h - 46;
          ctx.save();
          ctx.translate(bx, by);
          ctx.rotate(steerRef.current * 0.22);
          ctx.fillStyle = cooldownRef.current > 0 ? '#FF6B6B' : '#3B82F6';
          ctx.beginPath();
          ctx.roundRect(-9, -18, 18, 36, 8);
          ctx.fill();
          ctx.fillStyle = '#18181B';
          ctx.fillRect(-13, -10, 26, 4); // handlebars
          ctx.fillStyle = '#FEF3C7';
          ctx.beginPath();
          ctx.arc(0, 2, 7, 0, Math.PI * 2); // helmet
          ctx.fill();
          ctx.restore();
        }
      }
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, []);

  const handlePointerDrag = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (statusRef.current !== 'running' || e.buttons === 0) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = ((e.clientX - rect.left) / rect.width) * e.currentTarget.width;
    bikeXRef.current = Math.max(24, Math.min(e.currentTarget.width - 24, relX));
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between font-mono text-xs font-bold">
        <span className="text-[#1D4ED8]">
          {lang === 'id' ? 'SISA' : 'LEFT'}: {timeLeft.toFixed(1)}s
        </span>
        <span className={footDowns > 0 ? 'text-[#E11D48]' : 'text-[#059669]'}>
          {lang === 'id' ? 'KAKI TURUN' : 'FOOT-DOWNS'}: {footDowns}/{MAX_FOOT_DOWNS}
        </span>
      </div>

      <div className="overflow-hidden rounded-2xl border-2 border-[#E8E4DC] bg-[#F4F1EA]">
        <canvas
          ref={canvasRef}
          width={320}
          height={230}
          onPointerMove={handlePointerDrag}
          onPointerDown={handlePointerDrag}
          className="mx-auto block w-full max-w-[340px] touch-none cursor-ew-resize"
        />
      </div>

      {status === 'ready' && (
        <div className="space-y-2.5">
          <button
            type="button"
            onClick={startRun}
            className="w-full rounded-2xl bg-[#3B82F6] py-3.5 text-sm font-bold text-white transition hover:bg-[#2563EB]"
          >
            {lang === 'id' ? 'Mulai Lintasan S (10 Detik)' : 'Start S-Curve Track (10s)'}
          </button>
          <button
            type="button"
            onClick={() =>
              onComplete({
                requestId: request.id,
                kind: 'sim_scurve',
                passed: true,
                skippedWithTheory: true,
                score: 1,
                maxScore: 1,
                summary: {
                  id: 'Lulus pakai nilai teori sempurna (lewati praktik).',
                  en: 'Passed using theory score fast-track.',
                },
              })
            }
            className="w-full rounded-xl border border-[#E8E4DC] bg-white py-2.5 text-xs font-semibold text-[#52525B] hover:border-[#18181B]"
          >
            {lang === 'id' ? 'Lewati Praktik (Pakai Nilai Teori)' : 'Skip Practical (Use Theory Score)'}
          </button>
        </div>
      )}

      {status === 'running' && (
        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onPointerDown={() => (steerRef.current = -1)}
            onPointerUp={() => (steerRef.current = 0)}
            onPointerLeave={() => (steerRef.current = 0)}
            className="flex items-center justify-center gap-2 rounded-2xl border-2 border-[#E8E4DC] bg-white py-4 font-display text-sm font-bold text-[#18181B] active:bg-[#EFF6FF]"
          >
            <ChevronLeft className="h-5 w-5" />
            {lang === 'id' ? 'KIRI' : 'LEFT'}
          </button>
          <button
            type="button"
            onPointerDown={() => (steerRef.current = 1)}
            onPointerUp={() => (steerRef.current = 0)}
            onPointerLeave={() => (steerRef.current = 0)}
            className="flex items-center justify-center gap-2 rounded-2xl border-2 border-[#E8E4DC] bg-white py-4 font-display text-sm font-bold text-[#18181B] active:bg-[#EFF6FF]"
          >
            {lang === 'id' ? 'KANAN' : 'RIGHT'}
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      )}

      {(status === 'passed' || status === 'failed') && (
        <div className="space-y-2.5">
          <div
            className={`rounded-2xl border p-3.5 text-center text-sm font-bold ${
              status === 'passed'
                ? 'border-[#A7F3D0] bg-[#ECFDF5] text-[#047857]'
                : 'border-[#FECDD3] bg-[#FFF1F2] text-[#BE123C]'
            }`}
          >
            {status === 'passed'
              ? lang === 'id' ? 'LULUS LINTASAN S! SIM C Diterbitkan!' : 'S-CURVE PASSED! SIM C Issued!'
              : lang === 'id' ? 'KAKI TURUN 3× · GAGAL LINTASAN S' : '3 FOOT-DOWNS · TRACK FAILED'}
          </div>
          <div className="flex gap-2">
            {status === 'failed' && (
              <button
                type="button"
                onClick={startRun}
                className="flex-1 rounded-2xl border border-[#E8E4DC] bg-white py-3 text-xs font-bold text-[#18181B]"
              >
                {lang === 'id' ? 'Coba Ulang' : 'Retry Track'}
              </button>
            )}
            <button
              type="button"
              onClick={() =>
                onComplete({
                  requestId: request.id,
                  kind: 'sim_scurve',
                  passed: status === 'passed',
                  score: status === 'passed' ? 1 : 0,
                  maxScore: 1,
                  summary: {
                    id: status === 'passed' ? 'Lulus Praktik Lintasan S Satpas!' : 'Gagal ujian praktik SIM C tahun ini.',
                    en: status === 'passed' ? 'Passed Satpas S-Curve Practical!' : 'Failed SIM C practical this year.',
                  },
                })
              }
              className="flex-1 rounded-2xl bg-[#18181B] py-3 text-xs font-bold text-white"
            >
              {lang === 'id' ? 'Konfirmasi' : 'Continue'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
