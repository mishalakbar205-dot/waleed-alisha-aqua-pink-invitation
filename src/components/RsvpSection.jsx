import { motion } from 'framer-motion';
import { Phone, HeartHandshake } from 'lucide-react';
import { FloralCorner, GoldDivider, MughalCornerFlourish } from './Ornaments';
import { WEDDING_INFO } from '../data/weddingData';

function FamilyPanel({ title, entries, icon: Icon, accent, emptyLabel }) {
  const isAqua = accent === 'aqua';

  return (
    <div
      className={`relative overflow-hidden p-7 sm:p-9 border border-[#C5A15B]/65 text-center shadow-[0_14px_34px_-18px_rgba(56,44,50,0.18)] ${
        isAqua
          ? 'bg-gradient-to-b from-[#EAF7F7] via-[#FFF9EF] to-[#F3FAFA]'
          : 'bg-gradient-to-b from-[#FCEBEF] via-[#FFF9EF] to-[#FDF4F6]'
      }`}
    >
      <div className="pointer-events-none absolute inset-2 border border-[#C5A15B]/30" />
      <MughalCornerFlourish position="top-left" className="absolute top-2.5 left-2.5 w-9 h-9" />
      <MughalCornerFlourish position="top-right" className="absolute top-2.5 right-2.5 w-9 h-9" />
      <MughalCornerFlourish position="bottom-left" className="absolute bottom-2.5 left-2.5 w-9 h-9" />
      <MughalCornerFlourish position="bottom-right" className="absolute bottom-2.5 right-2.5 w-9 h-9" />
      <FloralCorner position="top-left" className="absolute -top-1 -left-1 w-20 h-20 opacity-75" />
      <FloralCorner position="bottom-right" className="absolute -bottom-1 -right-1 w-20 h-20 opacity-75" />

      <div className="relative z-10">
        <div className="flex justify-center mb-3">
          <span
            className={`w-11 h-11 rounded-full border border-[#C5A15B]/60 flex items-center justify-center ${
              isAqua ? 'bg-[#B8E5E5]/65' : 'bg-[#F5C8D0]/65'
            }`}
          >
            <Icon className="w-5 h-5 text-[#382C32]" />
          </span>
        </div>

        <h3 className="font-script text-4xl text-[#382C32] mb-2">{title}</h3>
        <div className="h-px w-20 mx-auto bg-gradient-to-r from-transparent via-[#C5A15B] to-transparent mb-6" />

        {entries.length > 0 ? (
          <ul className="space-y-3">
            {entries.map((entry, idx) => (
              <li key={idx} className="space-y-0.5">
                <p className="font-serif-display text-lg sm:text-xl font-medium text-[#382C32] leading-snug">
                  {entry.name}
                </p>
                {entry.title && (
                  <p className="font-serif-display italic text-sm text-[#6A5660]">
                    {entry.title}
                  </p>
                )}
                {entry.phones && entry.phones.length > 0 && (
                  <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 pt-0.5">
                    {entry.phones.map((phone) => (
                      <a
                        key={phone}
                        href={`tel:${phone.replace(/[^+\d]/g, '')}`}
                        className="inline-flex items-center gap-1.5 font-sans-ui text-xs text-[#9C7B3B] hover:text-[#382C32] transition-colors"
                      >
                        <Phone className="w-3 h-3" />
                        {phone}
                      </a>
                    ))}
                  </div>
                )}
              </li>
            ))}
          </ul>
        ) : (
          <p className="font-serif-display italic text-base text-[#6A5660] max-w-xs mx-auto leading-relaxed">
            {emptyLabel}
          </p>
        )}
      </div>
    </div>
  );
}

export default function RsvpSection() {
  return (
    <section
      id="rsvp"
      className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 py-12 sm:py-16"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7 }}
        className="text-center mb-8"
      >
        <p className="font-sans-ui text-[10px] sm:text-xs tracking-[0.3em] uppercase text-[#9C7B3B] mb-2">
          With Warm Regards
        </p>
        <h2 className="font-script text-4xl sm:text-5xl text-[#382C32] mb-3">
          RSVP &amp; Family
        </h2>
        <GoldDivider />
      </motion.div>

      {/* Two-panel layout matching the second invitation card */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <FamilyPanel
          title={WEDDING_INFO.rsvpPanel.title}
          entries={WEDDING_INFO.rsvpPanel.entries}
          icon={Phone}
          accent="aqua"
          emptyLabel="Exact RSVP names, titles, and contact numbers from your second invitation card will be placed here as soon as you share the image."
        />
        <FamilyPanel
          title={WEDDING_INFO.lookingForwardPanel.title}
          entries={WEDDING_INFO.lookingForwardPanel.entries}
          icon={HeartHandshake}
          accent="blush"
          emptyLabel="Exact Looking Forward family names and titles from your second invitation card will be placed here as soon as you share the image."
        />
      </div>
    </section>
  );
}
