import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { BookOpen, Compass, Heart, Sparkles, X } from 'lucide-react';
import { useGameStore } from '@/store/useGameStore';
import { ItsLifeLogo } from './ItsLifeLogo';

interface CreatorBadgeProps {
  variant?: 'compact' | 'footer';
  className?: string;
}

/**
 * Handcrafted minimalist geometric "KM" monogram vector mark.
 * Designed to pair effortlessly with Bricolage Grotesque & Plus Jakarta Sans.
 */
export const KmMonogramSvg: React.FC<{ size?: number; className?: string }> = ({
  size = 16,
  className = '',
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
    className={`shrink-0 ${className}`}
  >
    <rect
      x="1.25"
      y="1.25"
      width="21.5"
      height="21.5"
      rx="6.5"
      fill="#18181B"
    />
    {/* Crisp geometric K + M interlocking strokes */}
    <path
      d="M6.2 7.2V16.8M6.2 12L10.3 7.4M8.1 10.2L11 16.8"
      stroke="#FAF8F5"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M12.8 16.8V7.6L15.6 12.1L18.4 7.6V16.8"
      stroke="#FAF8F5"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* Warm sunlit coral accent dot */}
    <circle cx="19.1" cy="5.1" r="1.7" fill="#FF6B6B" />
  </svg>
);

export const CreatorBadge: React.FC<CreatorBadgeProps> = ({
  variant = 'compact',
  className = '',
}) => {
  const { lang } = useGameStore();
  const [open, setOpen] = useState(false);

  const modal =
    typeof document !== 'undefined'
      ? createPortal(
          <AnimatePresence>
            {open && (
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-label="About ItsLife"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[60] flex items-center justify-center bg-[#18181B]/35 backdrop-blur-sm p-4"
                onClick={() => setOpen(false)}
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.96, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: 10 }}
                  transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                  onClick={(e) => e.stopPropagation()}
                  className="w-full max-w-md rounded-3xl bg-[#FFFFFF] border border-[#E8E4DC] shadow-2xl overflow-hidden"
                >
                  <div className="px-6 py-5 bg-gradient-to-br from-[#FFFBEB] via-[#FFFFFF] to-[#FFF1F2] border-b border-[#E8E4DC] flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <ItsLifeLogo className="h-7 w-7" />
                      <span className="display-heading text-lg font-extrabold tracking-tight text-[#18181B]">
                        Its<span className="text-[#FF6B6B]">Life</span>
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setOpen(false)}
                      aria-label="Close"
                      className="h-8 w-8 rounded-xl bg-white border border-[#E8E4DC] text-[#52525B] hover:text-[#18181B] flex items-center justify-center transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="p-6 space-y-5">
                    <div>
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FAF8F5] border border-[#E8E4DC] mb-3">
                        <KmMonogramSvg size={16} />
                        <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#18181B]">
                          Crafted by KM
                        </span>
                      </div>
                      <h3 className="font-display text-2xl font-bold text-[#18181B] tracking-tight">
                        {lang === 'id'
                          ? 'Cerita interaktif tentang pilihan yang diam-diam membentuk kita.'
                          : 'An interactive narrative about the quiet choices that shape us.'}
                      </h3>
                      <p className="mt-2.5 text-sm text-[#52525B] leading-relaxed">
                        {lang === 'id'
                          ? 'ItsLife dirancang dan ditulis ulang dari nol dengan cinta pada detail kecil: karakter yang bisa dikustomisasi, 8 tokoh dengan ekspresi hidup, 105 persimpangan cerita utama, 28 misi sampingan multi-langkah, dan kartu akhir bergaya editorial.'
                          : 'ItsLife is built from the ground up around human details: customizable origins and traits, 8 expressive illustrated characters, 105 main story crossroads, 28 multi-step side missions, and editorial ending cards.'}
                      </p>
                    </div>

                    <div className="grid grid-cols-3 gap-2.5">
                      <div className="rounded-2xl bg-[#FAF8F5] border border-[#E8E4DC] p-3 text-center">
                        <BookOpen className="w-4 h-4 text-[#F59E0B] mx-auto mb-1" />
                        <p className="font-display text-lg font-bold text-[#18181B]">105+</p>
                        <p className="text-[11px] text-[#71717A]">
                          {lang === 'id' ? 'Adegan Utama' : 'Main Nodes'}
                        </p>
                      </div>
                      <div className="rounded-2xl bg-[#FAF8F5] border border-[#E8E4DC] p-3 text-center">
                        <Compass className="w-4 h-4 text-[#3B82F6] mx-auto mb-1" />
                        <p className="font-display text-lg font-bold text-[#18181B]">28</p>
                        <p className="text-[11px] text-[#71717A]">
                          {lang === 'id' ? 'Misi Sampingan' : 'Side Missions'}
                        </p>
                      </div>
                      <div className="rounded-2xl bg-[#FAF8F5] border border-[#E8E4DC] p-3 text-center">
                        <Sparkles className="w-4 h-4 text-[#FF6B6B] mx-auto mb-1" />
                        <p className="font-display text-lg font-bold text-[#18181B]">16</p>
                        <p className="text-[11px] text-[#71717A]">
                          {lang === 'id' ? 'Akhir Cerita' : 'Endings'}
                        </p>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-[#E8E4DC] flex items-center justify-between text-xs text-[#71717A]">
                      <span className="inline-flex items-center gap-1.5 font-medium text-[#52525B]">
                        <Heart className="w-3.5 h-3.5 text-[#FF6B6B]" />
                        {lang === 'id' ? 'Dirancang oleh KM · ID / EN' : 'Crafted by KM · ID / EN'}
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-[#A1A1AA]">
                        ItsLife Edition
                      </span>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )
      : null;

  if (variant === 'footer') {
    return (
      <>
        <button
          type="button"
          onClick={() => setOpen(true)}
          className={`group inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white border border-[#E8E4DC] shadow-sm hover:border-[#D4CFC5] hover:shadow transition-all ${className}`}
        >
          <KmMonogramSvg
            size={18}
            className="transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-3"
          />
          <span className="font-display text-xs font-semibold tracking-tight text-[#18181B]">
            By KM
          </span>
          <span className="h-3 w-px bg-[#E8E4DC]" />
          <span className="text-[11px] font-medium text-[#71717A] group-hover:text-[#18181B] transition-colors">
            {lang === 'id' ? 'Tentang ItsLife' : 'About ItsLife'}
          </span>
        </button>
        {modal}
      </>
    );
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="By KM — About ItsLife"
        className={`group inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#FAF8F5] hover:bg-white border border-[#E8E4DC] hover:border-[#D4CFC5] transition-all ${className}`}
      >
        <KmMonogramSvg
          size={15}
          className="transition-transform duration-300 group-hover:scale-105"
        />
        <span className="font-display text-[11px] font-semibold tracking-tight text-[#52525B] group-hover:text-[#18181B]">
          By KM
        </span>
      </button>
      {modal}
    </>
  );
};
