import { useState } from 'react';
import { motion } from 'framer-motion';
import { FloralCorner, FloralGarland, MughalCornerFlourish } from './Ornaments';
import { WEDDING_INFO } from '../data/weddingData';

export default function OpeningScreen({ onOpen }) {
  const [isOpening, setIsOpening] = useState(false);

  const handleOpen = () => {
    if (isOpening) return;
    setIsOpening(true);
    setTimeout(() => {
      onOpen();
    }, 900);
  };

  return (
    <motion.div
      key="opening-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.04 }}
      transition={{ duration: 0.7, ease: 'easeInOut' }}
      className="bg-opening-backdrop relative min-h-screen w-full flex items-center justify-center p-4 sm:p-8 overflow-hidden"
    >
      {/* Subtle jaali background overlay */}
      <div className="bg-jaali-pattern absolute inset-0 opacity-45 pointer-events-none" />

      {/* Large outer viewport floral branches on all 4 corners */}
      <FloralCorner
        position="top-left"
        className="absolute -top-2 -left-2 w-44 h-44 sm:w-64 sm:h-64 md:w-72 md:h-72 opacity-90"
      />
      <FloralCorner
        position="top-right"
        className="hidden sm:block absolute -top-2 -right-2 w-44 h-44 md:w-56 md:h-56 opacity-75"
      />
      <FloralCorner
        position="bottom-left"
        className="hidden sm:block absolute -bottom-2 -left-2 w-44 h-44 md:w-56 md:h-56 opacity-75"
      />
      <FloralCorner
        position="bottom-right"
        className="absolute -bottom-2 -right-2 w-44 h-44 sm:w-64 sm:h-64 md:w-72 md:h-72 opacity-90"
      />

      {/* Centered luxury wedding invitation card */}
      <motion.div
        initial={{ opacity: 0, y: 26, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-full max-w-[470px] bg-gradient-to-b from-[#FFF9EF] via-[#FFF9EF] to-[#FCEFF2] card-luxury-shadow px-6 py-10 sm:px-10 sm:py-12 text-center"
      >
        {/* Double antique-gold borders */}
        <div className="pointer-events-none absolute inset-2.5 border border-[#C5A15B]/75" />
        <div className="pointer-events-none absolute inset-4 border border-[#C5A15B]/35" />

        <MughalCornerFlourish position="top-left" className="absolute top-3 left-3 w-11 h-11" />
        <MughalCornerFlourish position="top-right" className="absolute top-3 right-3 w-11 h-11" />
        <MughalCornerFlourish position="bottom-left" className="absolute bottom-3 left-3 w-11 h-11" />
        <MughalCornerFlourish position="bottom-right" className="absolute bottom-3 right-3 w-11 h-11" />

        {/* Card corner florals */}
        <FloralCorner
          position="top-left"
          className="absolute top-0.5 left-0.5 w-24 h-24 sm:w-28 sm:h-28 opacity-95"
        />
        <FloralCorner
          position="top-right"
          className="absolute top-0.5 right-0.5 w-16 h-16 sm:w-20 sm:h-20 opacity-75"
        />
        <FloralCorner
          position="bottom-left"
          className="absolute bottom-0.5 left-0.5 w-16 h-16 sm:w-20 sm:h-20 opacity-75"
        />
        <FloralCorner
          position="bottom-right"
          className="absolute bottom-0.5 right-0.5 w-24 h-24 sm:w-28 sm:h-28 opacity-95"
        />

        <div className="relative z-10 flex flex-col items-center">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.6 }}
            className="font-sans-ui text-[10px] sm:text-[11px] tracking-[0.3em] uppercase text-[#9C7B3B] font-medium mb-2"
          >
            You Are Cordially Invited
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.38, duration: 0.6 }}
            className="font-serif-display text-2xl sm:text-[26px] font-medium text-[#382C32] tracking-wide mb-6"
          >
            To Celebrate The Wedding Of
          </motion.h1>

          {/* Mughal Arched Double Doors with W & A Monogram */}
          <button
            type="button"
            onClick={handleOpen}
            aria-label="Open wedding invitation doors"
            className="group relative w-[148px] h-[182px] sm:w-[162px] sm:h-[196px] mb-7 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A15B]"
            style={{ perspective: '900px' }}
          >
            {/* Inner glow revealed when doors open */}
            <div
              className="absolute inset-0 overflow-hidden border-2 border-[#C5A15B] shadow-[0_0_28px_rgba(197,161,91,0.35)]"
              style={{ borderRadius: '999px 999px 4px 4px' }}
            >
              <div className="absolute inset-0 bg-gradient-to-b from-[#FCE8EC] via-[#FFF9EF] to-[#D6F1F1] flex items-center justify-center">
                <span className="font-script text-3xl text-[#C5A15B] opacity-90">
                  {WEDDING_INFO.monogram}
                </span>
              </div>

              {/* Left door panel */}
              <motion.div
                className="absolute top-0 bottom-0 left-0 w-1/2 origin-left border-r border-[#C5A15B]/80"
                style={{
                  background:
                    'repeating-linear-gradient(-45deg, #B8E5E5, #B8E5E5 10px, #9EDADA 10px, #9EDADA 11px)',
                  backfaceVisibility: 'hidden',
                }}
                animate={isOpening ? { rotateY: -108 } : { rotateY: 0 }}
                transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              />

              {/* Right door panel */}
              <motion.div
                className="absolute top-0 bottom-0 right-0 w-1/2 origin-right border-l border-[#C5A15B]/80"
                style={{
                  background:
                    'repeating-linear-gradient(45deg, #F5C8D0, #F5C8D0 10px, #EBB7C1 10px, #EBB7C1 11px)',
                  backfaceVisibility: 'hidden',
                }}
                animate={isOpening ? { rotateY: 108 } : { rotateY: 0 }}
                transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>

            {/* Outer delicate arch halo */}
            <div
              className="pointer-events-none absolute -inset-1.5 border border-[#C5A15B]/55 transition-all duration-500 group-hover:border-[#C5A15B] group-hover:shadow-[0_0_24px_rgba(197,161,91,0.4)]"
              style={{ borderRadius: '999px 999px 6px 6px' }}
            />

            {/* Center Gold Monogram Seal */}
            <motion.div
              animate={
                isOpening
                  ? { scale: 1.25, opacity: 0 }
                  : { scale: [1, 1.04, 1], opacity: 1 }
              }
              transition={
                isOpening
                  ? { duration: 0.35 }
                  : { duration: 3.5, repeat: Infinity, ease: 'easeInOut' }
              }
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full bg-[#FFF9EF] border-2 border-[#C5A15B] shadow-md flex items-center justify-center z-10"
            >
              <span className="font-serif-display text-sm font-semibold tracking-[0.14em] text-[#382C32]">
                {WEDDING_INFO.monogram}
              </span>
            </motion.div>
          </button>

          {/* Groom & Bride Names in Calligraphy Script */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.65 }}
            className="mb-5 px-2 w-full"
          >
            <p className="font-script text-[clamp(1.65rem,6.5vw,2.45rem)] leading-[1.22] text-[#382C32]">
              {WEDDING_INFO.groom.fullName}
            </p>
            <p className="font-serif-display text-base text-[#C5A15B] my-1 tracking-widest">
              &amp;
            </p>
            <p className="font-script text-[clamp(1.65rem,6.5vw,2.45rem)] leading-[1.22] text-[#382C32]">
              {WEDDING_INFO.bride.fullName}
            </p>
          </motion.div>

          <FloralGarland className="mb-4 -mt-1 opacity-85" />

          {/* Reference-style date bar */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.65, duration: 0.6 }}
            className="w-full max-w-[290px] mb-7"
          >
            <div className="h-px w-full bg-gradient-to-r from-transparent via-[#C5A15B] to-transparent" />
            <div className="flex items-center justify-between gap-2 py-2.5 px-1 sm:px-2">
              <span className="font-serif-display text-xs sm:text-base text-[#6A5660] flex-1 text-left whitespace-nowrap">
                {WEDDING_INFO.openingDate.dayOfWeek}
              </span>
              <span className="font-serif-display text-2xl sm:text-3xl font-semibold text-[#C5A15B] leading-none shrink-0">
                {WEDDING_INFO.openingDate.day}
              </span>
              <span className="font-serif-display text-xs sm:text-base text-[#6A5660] flex-1 text-right whitespace-nowrap">
                {WEDDING_INFO.openingDate.monthYear}
              </span>
            </div>
            <div className="h-px w-full bg-gradient-to-r from-transparent via-[#C5A15B] to-transparent" />
          </motion.div>

          {/* Animated "Open Your Invitation" Button */}
          <motion.button
            type="button"
            onClick={handleOpen}
            disabled={isOpening}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            transition={{ delay: 0.78, duration: 0.5 }}
            className="btn-gold-hover cursor-pointer w-full max-w-[290px] py-3.5 px-6 bg-gradient-to-r from-[#83CFCF] via-[#B8E5E5] to-[#E9AEBB] border border-[#C5A15B] text-[#382C32] font-sans-ui text-[11px] sm:text-xs font-semibold tracking-[0.26em] uppercase shadow-md hover:shadow-lg transition-shadow disabled:opacity-75"
          >
            {isOpening ? 'Opening Invitation…' : 'Open Your Invitation'}
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  );
}
