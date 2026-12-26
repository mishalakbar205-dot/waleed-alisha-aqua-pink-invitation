import { motion } from 'framer-motion';
import { FloralCorner, FloralGarland, MughalCornerFlourish } from './Ornaments';
import { WEDDING_INFO } from '../data/weddingData';

export default function BrideGroomSection() {
  return (
    <section
      id="bride-and-groom"
      className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 py-10 sm:py-14 text-center"
    >
      <motion.div
        initial={{ opacity: 0, y: 26 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="relative overflow-hidden bg-gradient-to-b from-[#FCEFF2] via-[#FFF9EF] to-[#EAF7F7] card-luxury-shadow px-5 py-12 sm:px-12 sm:py-16"
      >
        {/* Double antique-gold borders */}
        <div className="pointer-events-none absolute inset-2.5 border border-[#C5A15B]/75" />
        <div className="pointer-events-none absolute inset-4 border border-[#C5A15B]/35" />

        {/* Mughal corner filigree */}
        <MughalCornerFlourish position="top-left" className="absolute top-3 left-3 w-11 h-11" />
        <MughalCornerFlourish position="top-right" className="absolute top-3 right-3 w-11 h-11" />
        <MughalCornerFlourish position="bottom-left" className="absolute bottom-3 left-3 w-11 h-11" />
        <MughalCornerFlourish position="bottom-right" className="absolute bottom-3 right-3 w-11 h-11" />

        {/* Floral corners matching reference placement */}
        <FloralCorner
          position="top-left"
          className="absolute -top-1 -left-1 w-24 h-24 sm:w-32 sm:h-32 opacity-85"
        />
        <FloralCorner
          position="bottom-right"
          className="absolute -bottom-1 -right-1 w-24 h-24 sm:w-32 sm:h-32 opacity-85"
        />

        <div className="relative z-10 max-w-xl mx-auto">
          {/* Section Title */}
          <h2 className="font-serif-display text-3xl sm:text-4xl font-medium text-[#382C32] tracking-wide mb-3">
            The Bride &amp; Groom
          </h2>
          <div className="h-px w-14 mx-auto bg-gradient-to-r from-transparent via-[#C5A15B] to-transparent mb-5" />

          {/* Small circular "&" medallion between arches */}
          <div className="flex justify-center mb-3">
            <span className="w-8 h-8 rounded-full border border-[#C5A15B]/80 bg-[#FFF9EF] flex items-center justify-center font-serif-display italic text-sm text-[#9C7B3B] shadow-xs">
              &amp;
            </span>
          </div>

          {/* Staggered Mughal Arched Portraits */}
          <div className="grid grid-cols-2 gap-4 sm:gap-8 items-start max-w-lg mx-auto mb-10">
            {/* Bride — Left Arch (slightly elevated) */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65, delay: 0.1 }}
              className="flex flex-col items-center"
            >
              <div
                className="relative w-full max-w-[200px] aspect-[3/4] p-1.5 bg-[#FFF9EF] border border-[#C5A15B]/85 shadow-[0_14px_30px_-14px_rgba(56,44,50,0.28)]"
                style={{ borderRadius: '999px 999px 8px 8px' }}
              >
                <div
                  className="w-full h-full overflow-hidden border border-[#C5A15B]/40 bg-[#FCE8EC]"
                  style={{ borderRadius: '999px 999px 5px 5px' }}
                >
                  <img
                    src={WEDDING_INFO.bride.portrait}
                    alt={WEDDING_INFO.bride.fullName}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>
              <p className="font-script text-[clamp(1.25rem,4.6vw,2.25rem)] text-[#382C32] leading-[1.22] mt-4 px-1">
                {WEDDING_INFO.bride.fullName}
              </p>
            </motion.div>

            {/* Groom — Right Arch (staggered lower like reference) */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65, delay: 0.22 }}
              className="flex flex-col items-center mt-8 sm:mt-11"
            >
              <div
                className="relative w-full max-w-[200px] aspect-[3/4] p-1.5 bg-[#FFF9EF] border border-[#C5A15B]/85 shadow-[0_14px_30px_-14px_rgba(56,44,50,0.28)]"
                style={{ borderRadius: '999px 999px 8px 8px' }}
              >
                <div
                  className="w-full h-full overflow-hidden border border-[#C5A15B]/40 bg-[#D6F1F1]"
                  style={{ borderRadius: '999px 999px 5px 5px' }}
                >
                  <img
                    src={WEDDING_INFO.groom.portrait}
                    alt={WEDDING_INFO.groom.fullName}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>
              <p className="font-script text-[clamp(1.25rem,4.6vw,2.25rem)] text-[#382C32] leading-[1.22] mt-4 px-1">
                {WEDDING_INFO.groom.fullName}
              </p>
            </motion.div>
          </div>

          {/* Quranic / Blessing Quote */}
          <p className="font-serif-display italic text-lg sm:text-xl text-[#6A5660] max-w-md mx-auto leading-relaxed mb-7">
            “And We created you in pairs.”
            <br />
            May this bond be filled with mercy, laughter and a lifetime of gentle days.
          </p>

          <FloralGarland />
        </div>
      </motion.div>
    </section>
  );
}
