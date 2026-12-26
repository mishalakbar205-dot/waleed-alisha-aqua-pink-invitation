import { useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion, useScroll, useSpring } from 'framer-motion';
import { Volume2, VolumeX } from 'lucide-react';
import OpeningScreen from './components/OpeningScreen';
import BrideGroomSection from './components/BrideGroomSection';
import CountdownSection from './components/CountdownSection';
import EventSection from './components/EventSection';
import RsvpSection from './components/RsvpSection';
import ClosingScreen from './components/ClosingScreen';
import {
  AmbientParticles,
  FloralCorner,
  FloralGarland,
  GoldDivider,
  MughalCornerFlourish,
  ViewportSideFlorals,
} from './components/Ornaments';
import { WEDDING_INFO } from './data/weddingData';

export default function App() {
  const [isOpened, setIsOpened] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  const startMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0.45;
    audio
      .play()
      .then(() => setIsPlaying(true))
      .catch(() => {
        // Ignore if browser blocks autoplay before interaction
      });
  };

  const toggleMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      startMusic();
    }
  };

  const handleOpen = () => {
    startMusic();
    setIsOpened(true);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleReplay = () => {
    setIsOpened(false);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen w-full overflow-x-clip">
        <audio
          ref={audioRef}
          src="/music/atlasaudio-romantic-wedding-625735.mp3"
          loop
          preload="auto"
        />

        {/* Floating Music Toggle Button */}
        <button
          type="button"
          onClick={toggleMusic}
          aria-label={isPlaying ? 'Mute background music' : 'Play background music'}
          title={isPlaying ? 'Mute music' : 'Play music'}
          className="fixed top-4 right-4 z-50 w-10 h-10 rounded-full bg-[#FFF9EF]/95 backdrop-blur-sm border border-[#C5A15B]/80 shadow-md flex items-center justify-center text-[#382C32] hover:bg-[#FCE8EC] transition-colors cursor-pointer"
        >
          {isPlaying ? (
            <Volume2 className="w-4 h-4 text-[#9C7B3B]" />
          ) : (
            <VolumeX className="w-4 h-4 text-[#6A5660]" />
          )}
        </button>

        <AmbientParticles count={14} />

        <AnimatePresence mode="wait">
          {!isOpened ? (
            <OpeningScreen key="opening" onOpen={handleOpen} />
          ) : (
            <motion.main
              key="invitation"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.75, ease: 'easeOut' }}
              className="relative z-10"
            >
              {/* Top scroll progress indicator */}
              <motion.div
                style={{ scaleX }}
                className="fixed top-0 left-0 right-0 h-[3px] origin-left z-50 bg-gradient-to-r from-[#83CFCF] via-[#C5A15B] to-[#E9AEBB]"
              />

              {/* Outer viewport side & corner floral decorations */}
              <ViewportSideFlorals />

              {/* HERO / BISMILLAH & COUPLE INTRODUCTION */}
              <section
                id="intro"
                className="relative max-w-3xl mx-auto px-4 sm:px-6 pt-8 sm:pt-14 pb-10 text-center"
              >
                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                  className="relative overflow-hidden bg-gradient-to-b from-[#EAF7F7] via-[#FFF9EF] to-[#FCEFF2] card-luxury-shadow px-5 py-12 sm:px-12 sm:py-16"
                >
                  <div className="pointer-events-none absolute inset-2.5 border border-[#C5A15B]/75" />
                  <div className="pointer-events-none absolute inset-4 border border-[#C5A15B]/35" />

                  <MughalCornerFlourish position="top-left" className="absolute top-3 left-3 w-12 h-12" />
                  <MughalCornerFlourish position="top-right" className="absolute top-3 right-3 w-12 h-12" />
                  <MughalCornerFlourish position="bottom-left" className="absolute bottom-3 left-3 w-12 h-12" />
                  <MughalCornerFlourish position="bottom-right" className="absolute bottom-3 right-3 w-12 h-12" />

                  <FloralCorner
                    position="top-left"
                    className="absolute -top-1 -left-1 w-28 h-28 sm:w-40 sm:h-40 opacity-90"
                  />
                  <FloralCorner
                    position="top-right"
                    className="absolute -top-1 -right-1 w-20 h-20 sm:w-28 sm:h-28 opacity-75"
                  />
                  <FloralCorner
                    position="bottom-left"
                    className="absolute -bottom-1 -left-1 w-20 h-20 sm:w-28 sm:h-28 opacity-75"
                  />
                  <FloralCorner
                    position="bottom-right"
                    className="absolute -bottom-1 -right-1 w-28 h-28 sm:w-40 sm:h-40 opacity-90"
                  />

                  <div className="relative z-10">
                    {/* Bismillah */}
                    <p
                      className="font-arabic text-2xl sm:text-3xl text-[#9C7B3B] mb-1.5 leading-relaxed"
                      dir="rtl"
                    >
                      {WEDDING_INFO.bismillah}
                    </p>
                    <p className="font-serif-display italic text-sm sm:text-base text-[#6A5660] mb-6">
                      {WEDDING_INFO.bismillahTranslation}
                    </p>

                    <FloralGarland className="mb-6" />

                    {/* Parents */}
                    <p className="font-sans-ui text-[10px] sm:text-xs tracking-[0.26em] uppercase text-[#9C7B3B] mb-2">
                      {WEDDING_INFO.parents.note}
                    </p>
                    <p className="font-serif-display text-xl sm:text-2xl font-semibold text-[#382C32] mb-2">
                      {WEDDING_INFO.parents.groomParents}
                    </p>
                    <p className="font-serif-display italic text-lg text-[#6A5660] mb-8">
                      cordially request the pleasure of your company at the wedding
                      ceremony of their beloved son
                    </p>

                    {/* Mughal Arch Monogram & Couple Names */}
                    <div
                      className="max-w-xl mx-auto pt-10 pb-8 px-4 sm:px-12 border border-[#C5A15B]/60 bg-[#FFF9EF]/80 mb-7 shadow-[inset_0_0_24px_rgba(197,161,91,0.12)]"
                      style={{ borderRadius: '999px 999px 12px 12px' }}
                    >
                      <span className="inline-block font-sans-ui text-[10px] tracking-[0.28em] uppercase text-[#9C7B3B] mb-3">
                        Groom
                      </span>
                      <h1 className="font-script text-[clamp(1.65rem,6.8vw,3.35rem)] text-[#382C32] leading-[1.24] tracking-[0.01em] px-1">
                        {WEDDING_INFO.groom.fullName}
                      </h1>

                      <p className="font-serif-display italic text-lg text-[#C5A15B] my-3 sm:my-4">
                        with
                      </p>

                      <span className="inline-block font-sans-ui text-[10px] tracking-[0.28em] uppercase text-[#9C7B3B] mb-2">
                        Bride
                      </span>
                      <p className="font-script text-[clamp(1.65rem,6.8vw,3.35rem)] text-[#382C32] leading-[1.24] tracking-[0.01em] px-1">
                        {WEDDING_INFO.bride.fullName}
                      </p>
                    </div>

                    <GoldDivider className="mb-4" />

                    <p className="font-sans-ui text-[10px] sm:text-xs tracking-[0.28em] uppercase text-[#6A5660]">
                      Barat · 21 January 2027 &nbsp;|&nbsp; Walima · 22 January 2027
                    </p>
                  </div>
                </motion.div>
              </section>

              {/* THE BRIDE & GROOM PORTRAIT SECTION */}
              <BrideGroomSection />

              {/* LIVE COUNTDOWN */}
              <CountdownSection />

              {/* BARAT & VALIMA EVENT SECTIONS */}
              {WEDDING_INFO.events.map((event) => (
                <EventSection key={event.id} event={event} />
              ))}

              {/* RSVP & LOOKING FORWARD TWO-PANEL SECTION */}
              <RsvpSection />

              {/* CLOSING SCREEN WITH REPLAY INVITATION BUTTON */}
              <ClosingScreen onReplay={handleReplay} />
            </motion.main>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
