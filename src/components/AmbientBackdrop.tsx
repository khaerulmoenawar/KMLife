import { Atmosphere } from '@/types/story';

/**
 * Airy, sunlit pastel mood washes on warm cream (#FAF8F5).
 * Implemented with pure CSS radial gradients (zero CSS blur-[120px] GPU buffers and zero
 * full-screen SVG feTurbulence filters) so mobile iOS Safari & Brave WebKit stay 100% crash-free at 60fps.
 */
const PASTEL_WASHES: Record<
  Atmosphere,
  { topLeft: string; topRight: string; bottom: string }
> = {
  amber: {
    topLeft: 'rgba(253, 230, 138, 0.36)',
    topRight: 'rgba(254, 205, 211, 0.28)',
    bottom: 'rgba(209, 250, 229, 0.24)',
  },
  crimson: {
    topLeft: 'rgba(254, 205, 211, 0.44)',
    topRight: 'rgba(253, 230, 138, 0.30)',
    bottom: 'rgba(254, 226, 226, 0.28)',
  },
  indigo: {
    topLeft: 'rgba(191, 219, 254, 0.40)',
    topRight: 'rgba(221, 214, 254, 0.34)',
    bottom: 'rgba(254, 243, 199, 0.22)',
  },
  sage: {
    topLeft: 'rgba(167, 243, 208, 0.36)',
    topRight: 'rgba(191, 219, 254, 0.30)',
    bottom: 'rgba(254, 243, 199, 0.24)',
  },
  obsidian: {
    topLeft: 'rgba(221, 214, 254, 0.38)',
    topRight: 'rgba(254, 243, 199, 0.30)',
    bottom: 'rgba(219, 234, 254, 0.26)',
  },
};

interface AmbientBackdropProps {
  atmosphere: Atmosphere;
  urgentPulse?: boolean;
}

export function AmbientBackdrop({
  atmosphere,
  urgentPulse = false,
}: AmbientBackdropProps) {
  const colors = PASTEL_WASHES[atmosphere];

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#FAF8F5]"
      style={{
        backgroundImage: [
          `radial-gradient(62% 46% at 12% 4%, ${colors.topLeft} 0%, rgba(250,248,245,0) 70%)`,
          `radial-gradient(56% 42% at 88% 8%, ${colors.topRight} 0%, rgba(250,248,245,0) 70%)`,
          `radial-gradient(70% 42% at 50% 98%, ${colors.bottom} 0%, rgba(250,248,245,0) 72%)`,
        ].join(', '),
      }}
    >
      {/* Lightweight coral border halo during timed panic decisions */}
      {urgentPulse && (
        <div
          className="absolute inset-0 animate-pulse"
          style={{
            boxShadow: 'inset 0 0 64px rgba(255, 107, 107, 0.26)',
          }}
        />
      )}
    </div>
  );
}
