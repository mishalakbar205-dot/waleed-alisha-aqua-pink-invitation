import { motion } from 'framer-motion';
import { Heart, RotateCcw } from 'lucide-react';
import {
  FloralCorner,
  FloralGarland,
  GoldDivider,
  MughalCornerFlourish,
} from './Ornaments';
import { WEDDING_INFO } from '../data/weddingData';

export default function ClosingScreen({ onReplay }) {
  return (
    <footer
      id="closing"
      className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 pt-10 pb-20"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.75 }}
        className="relative overflow-hidden bg-gradient-to-b from-[#FFF9EF] via-[#FCEFF2] to-[#E6F5F5] card-luxury-shadow px-6 py-12 sm:px-12 sm:py-16 text-center"
      >
        <div className="pointer-events-none absolute inset-2.5 border border-[#C5A15B]/75" />
        <div className="pointer-events-none absolute inset-4 border border-[#C5A15B]/30" />

        <MughalCornerFlourish position="top-left" className="absolute top-3 left-3 w-11 h-11" />
        <MughalCornerFlourish position="top-right" className="absolute top-3 right-3 w-11 h-11" />
        <MughalCornerFlourish position="bottom-left" className="absolute bottom-3 left-3 w-11 h-11" />
        <MughalCornerFlourish position="bottom-right" className="absolute bottom-3 right-3 w-11 h-11" />

        <FloralCorner
          position="top-left"
          className="absolute -top-1 -left-1 w-24 h-24 sm:w-36 sm:h-36 opacity-85"
        />
        <FloralCorner
          position="top-right"
          className="absolute -top-1 -right-1 w-18 h-18 sm:w-24 sm:h-24 opacity-70"
        />
        <FloralCorner
          position="bottom-left"
          className="absolute -bottom-1 -left-1 w-18 h-18 sm:w-24 sm:h-24 opacity-70"
        />
        <FloralCorner
          position="bottom-right"
          className="absolute -bottom-1 -right-1 w-24 h-24 sm:w-36 sm:h-36 opacity-85"
        />

        <div className="relative z-10 flex flex-col items-center">
          <div className="w-16 h-16 rounded-full bg-[#FFF9EF] border-2 border-[#C5A15B] shadow-md flex items-center justify-center mb-5">
            <span className="font-serif-display text-sm font-semibold tracking-[0.14em] text-[#382C32]">
              {WEDDING_INFO.monogram}
            </span>
          </div>

          <p className="font-serif-display italic text-lg sm:text-xl text-[#6A5660] max-w-md mb-4">
            “Your prayers and presence are the greatest gift we could ask for as we
            embark on this blessed new chapter.”
          </p>

          <GoldDivider className="mb-5" />

          <FloralGarland className="mb-4" />

          <h2 className="font-script text-4xl sm:text-5xl text-[#382C32] mb-2">
            {WEDDING_INFO.groom.shortName} &amp; {WEDDING_INFO.bride.shortName}
          </h2>

          <p className="font-sans-ui text-[10px] sm:text-xs tracking-[0.26em] uppercase text-[#9C7B3B] mb-8">
            21 &amp; 22 January 2027 · Lahore, Pakistan
          </p>

          <button
            type="button"
            onClick={onReplay}
            className="btn-gold-hover cursor-pointer inline-flex items-center gap-2.5 px-7 py-3 bg-gradient-to-r from-[#B8E5E5] via-[#FFF9EF] to-[#F5C8D0] border border-[#C5A15B] font-sans-ui text-[11px] tracking-[0.22em] uppercase font-semibold text-[#382C32] shadow-sm hover:shadow-md transition-shadow"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Replay Invitation
          </button>

          <p className="mt-8 inline-flex items-center gap-1.5 font-serif-display text-sm text-[#6A5660]">
            Made with <Heart className="w-3.5 h-3.5 text-[#D48999] fill-[#D48999]" /> for the
            wedding of {WEDDING_INFO.groom.fullName} &amp; {WEDDING_INFO.bride.fullName}
          </p>
        </div>
      </motion.div>
    </footer>
  );
}
