import { motion, useReducedMotion } from 'framer-motion';
import { Atmosphere } from '@/types/story';

/**
 * Airy, sunlit pastel mood washes on warm cream (#FAF8F5).
 * High contrast with #18181B ink at every state.
 */
const PASTEL_WASHES: Record<
  Atmosphere,
  { topLeft: string; topRight: string; bottom: string }
> = {
  amber: {
    topLeft: 'rgba(253, 230, 138, 0.42)', // soft sunlit marigold
    topRight: 'rgba(254, 205, 211, 0.34)', // warm blush coral
    bottom: 'rgba(209, 250, 229, 0.28)', // gentle mint
  },
  crimson: {
    topLeft: 'rgba(254, 205, 211, 0.5)', // soft rose coral
    topRight: 'rgba(253, 230, 138, 0.36)', // warm amber
    bottom: 'rgba(254, 226, 226, 0.32)',
  },
  indigo: {
    topLeft: 'rgba(191, 219, 254, 0.46)', // sky cobalt mist
    topRight: 'rgba(221, 214, 254, 0.38)', // soft lilac
    bottom: 'rgba(254, 243, 199, 0.25)',
  },
  sage: {
    topLeft: 'rgba(167, 243, 208, 0.42)', // fresh mint
    topRight: 'rgba(191, 219, 254, 0.34)', // airy sky
    bottom: 'rgba(254, 243, 199, 0.3)',
  },
  obsidian: {
    topLeft: 'rgba(221, 214, 254, 0.44)', // soft lilac
    topRight: 'rgba(254, 243, 199, 0.36)', // warm cream-gold
    bottom: 'rgba(219, 234, 254, 0.3)',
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
  const prefersReduced = useReducedMotion();
  const colors = PASTEL_WASHES[atmosphere];

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 overflow-hidden bg-[#FAF8F5]"
    >
      {/* Top-left airy sunlit bloom */}
      <motion.div
        className="absolute -left-[12%] -top-[14%] h-[540px] w-[680px] rounded-full blur-[110px]"
        animate={{
          background: `radial-gradient(ellipse at center, ${colors.topLeft} 0%, rgba(250,248,245,0) 70%)`,
          scale: urgentPulse && !prefersReduced ? [1, 1.07, 1] : 1,
        }}
        transition={{
          background: { duration: 1.2, ease: 'easeInOut' },
          scale: urgentPulse
            ? { duration: 1.05, repeat: Infinity, ease: 'easeInOut' }
            : { duration: 0.6 },
        }}
      />

      {/* Top-right complementary pastel bloom */}
      <motion.div
        className="absolute -right-[10%] -top-[8%] h-[500px] w-[620px] rounded-full blur-[115px]"
        animate={{
          background: `radial-gradient(ellipse at center, ${colors.topRight} 0%, rgba(250,248,245,0) 70%)`,
        }}
        transition={{ duration: 1.3, ease: 'easeInOut' }}
      />

      {/* Subtle bottom horizon wash */}
      <motion.div
        className="absolute bottom-[-18%] left-1/2 h-[420px] w-[780px] -translate-x-1/2 rounded-full blur-[120px]"
        animate={{
          background: `radial-gradient(ellipse at center, ${colors.bottom} 0%, rgba(250,248,245,0) 72%)`,
        }}
        transition={{ duration: 1.4, ease: 'easeInOut' }}
      />

      {/* Gentle coral heartbeat border halo during timed panic decisions */}
      {urgentPulse && (
        <motion.div
          className="absolute inset-0"
          style={{
            boxShadow: 'inset 0 0 110px rgba(255, 107, 107, 0.28)',
          }}
          animate={
            prefersReduced ? { opacity: 0.45 } : { opacity: [0.22, 0.72, 0.22] }
          }
          transition={{ duration: 1.0, repeat: Infinity, ease: 'easeInOut' }}
        />
      )}

      {/* Ultra-light tactile paper grain */}
      <div className="paper-grain-overlay" />
    </div>
  );
}
