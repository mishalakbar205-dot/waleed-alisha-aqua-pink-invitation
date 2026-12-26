import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Calendar,
  Car,
  Clock,
  ExternalLink,
  Heart,
  MapPin,
  Sparkles,
  Utensils,
} from 'lucide-react';
import { FloralCorner, GoldDivider, MughalCornerFlourish } from './Ornaments';

const ICONS = {
  sparkles: Sparkles,
  car: Car,
  heart: Heart,
  utensils: Utensils,
};

function downloadIcs(event) {
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Waleed & Alisha Wedding//EN',
    'BEGIN:VEVENT',
    `DTSTART:${event.calendarStart}`,
    `DTEND:${event.calendarEnd}`,
    `SUMMARY:Waleed & Alisha — ${event.label}`,
    `LOCATION:${event.fullAddress}`,
    `DESCRIPTION:${event.programme.map((p) => `${p.title}: ${p.time}`).join(' | ')}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `waleed-alisha-${event.id}.ics`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export default function EventSection({ event }) {
  const [showMap, setShowMap] = useState(false);
  const isAqua = event.accent === 'aqua';

  return (
    <section
      id={event.id}
      className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 py-10 sm:py-14"
    >
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className={`relative overflow-hidden card-luxury-shadow px-6 py-10 sm:px-12 sm:py-14 text-center ${
          isAqua
            ? 'bg-gradient-to-b from-[#EBF7F7] via-[#FFF9EF] to-[#F4FBFB]'
            : 'bg-gradient-to-b from-[#FCEBEF] via-[#FFF9EF] to-[#FDF4F6]'
        }`}
      >
        {/* Double antique-gold borders */}
        <div className="pointer-events-none absolute inset-2.5 border border-[#C5A15B]/70" />
        <div className="pointer-events-none absolute inset-4 border border-[#C5A15B]/30" />

        <MughalCornerFlourish position="top-left" className="absolute top-3 left-3 w-11 h-11" />
        <MughalCornerFlourish position="top-right" className="absolute top-3 right-3 w-11 h-11" />
        <MughalCornerFlourish position="bottom-left" className="absolute bottom-3 left-3 w-11 h-11" />
        <MughalCornerFlourish position="bottom-right" className="absolute bottom-3 right-3 w-11 h-11" />

        {/* Subtle Floral Corners */}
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

        <div className="relative z-10">
          {/* Mughal Arch Event Emblem */}
          <div className="flex justify-center mb-5">
            <div
              className={`px-7 py-2.5 border border-[#C5A15B]/80 shadow-sm ${
                isAqua ? 'bg-[#B8E5E5]/60' : 'bg-[#F5C8D0]/60'
              }`}
              style={{ borderRadius: '999px 999px 6px 6px' }}
            >
              <span className="block font-arabic text-lg text-[#9C7B3B] leading-tight">
                {event.arabicLabel}
              </span>
              <span className="block font-sans-ui text-[10px] tracking-[0.28em] uppercase text-[#382C32] font-semibold">
                The Ceremony
              </span>
            </div>
          </div>

          <h2 className="font-script text-5xl sm:text-6xl text-[#382C32] mb-2">
            {event.label}
          </h2>
          <GoldDivider className="mb-6" />

          {/* Date Display */}
          <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-[#FFF9EF] border border-[#C5A15B]/55 shadow-sm mb-8">
            <Calendar className="w-4 h-4 text-[#C5A15B]" />
            <span className="font-serif-display text-lg sm:text-xl font-medium text-[#382C32]">
              {event.dateDisplay}
            </span>
          </div>

          {/* Programme Timeline */}
          <div className="max-w-md mx-auto mb-9">
            <p className="font-sans-ui text-[10px] tracking-[0.28em] uppercase text-[#9C7B3B] mb-4">
              Programme
            </p>
            <div className="space-y-3">
              {event.programme.map((item) => {
                const Icon = ICONS[item.icon] || Clock;
                return (
                  <div
                    key={item.title}
                    className="flex items-center justify-between gap-3 px-3.5 sm:px-5 py-3.5 bg-[#FFF9EF]/90 border border-[#C5A15B]/45 rounded-lg shadow-sm"
                  >
                    <div className="flex items-center gap-2.5 sm:gap-3 text-left min-w-0">
                      <span
                        className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center shrink-0 ${
                          isAqua ? 'bg-[#B8E5E5]/65' : 'bg-[#F5C8D0]/65'
                        }`}
                      >
                        <Icon className="w-4 h-4 text-[#382C32]" />
                      </span>
                      <span className="font-serif-display text-base sm:text-xl font-medium text-[#382C32] leading-snug">
                        {item.title}
                      </span>
                    </div>
                    <span className="font-sans-ui text-[11px] sm:text-sm font-semibold text-[#9C7B3B] whitespace-nowrap shrink-0">
                      {item.time}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Optional Venue Photo (Walima — Le Aura Marquee) */}
          {event.image && (
            <div className="max-w-lg mx-auto mb-8">
              <div className="p-1.5 bg-[#FFF9EF] border border-[#C5A15B]/70 shadow-md rounded-xl overflow-hidden">
                <img
                  src={event.image}
                  alt={event.venueName}
                  className="w-full h-56 sm:h-64 object-cover rounded-lg"
                  loading="lazy"
                />
              </div>
              {event.imageCaption && (
                <p className="mt-2 font-serif-display italic text-sm text-[#6A5660]">
                  {event.imageCaption}
                </p>
              )}
            </div>
          )}

          {/* Venue Details */}
          <div className="max-w-md mx-auto mb-7">
            <p className="font-sans-ui text-[10px] tracking-[0.28em] uppercase text-[#9C7B3B] mb-2">
              Venue
            </p>
            <h3 className="font-serif-display text-2xl sm:text-3xl font-semibold text-[#382C32] mb-1.5">
              {event.venueName}
            </h3>
            <p className="font-serif-display text-lg text-[#6A5660] leading-relaxed">
              {event.addressLines.map((line, i) => (
                <span key={i} className="block">
                  {line}
                </span>
              ))}
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-3 mb-6">
            <a
              href={event.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`btn-gold-hover inline-flex items-center gap-2 px-5 py-2.5 border border-[#C5A15B] font-sans-ui text-[11px] tracking-[0.18em] uppercase font-semibold text-[#382C32] shadow-sm transition-transform hover:-translate-y-0.5 ${
                isAqua ? 'bg-[#B8E5E5]' : 'bg-[#F5C8D0]'
              }`}
            >
              <MapPin className="w-3.5 h-3.5" />
              Open in Google Maps
              <ExternalLink className="w-3 h-3 opacity-70" />
            </a>

            <button
              type="button"
              onClick={() => setShowMap((prev) => !prev)}
              className="cursor-pointer inline-flex items-center gap-2 px-5 py-2.5 bg-[#FFF9EF] border border-[#C5A15B]/75 font-sans-ui text-[11px] tracking-[0.18em] uppercase font-medium text-[#382C32] hover:bg-[#FCE8EC]/50 transition-colors"
            >
              {showMap ? 'Hide Map' : 'Preview Map'}
            </button>

            <button
              type="button"
              onClick={() => downloadIcs(event)}
              className="cursor-pointer inline-flex items-center gap-2 px-5 py-2.5 bg-[#FFF9EF] border border-[#C5A15B]/75 font-sans-ui text-[11px] tracking-[0.18em] uppercase font-medium text-[#382C32] hover:bg-[#D6F1F1]/60 transition-colors"
            >
              <Calendar className="w-3.5 h-3.5 text-[#C5A15B]" />
              Save Date
            </button>
          </div>

          {/* Embedded Google Map */}
          {showMap && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              transition={{ duration: 0.45 }}
              className="max-w-lg mx-auto overflow-hidden rounded-lg border border-[#C5A15B]/70 shadow-md mb-6"
            >
              <iframe
                title={`${event.label} venue map`}
                src={event.mapsEmbedUrl}
                className="w-full h-64 border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </motion.div>
          )}

          <p className="font-serif-display italic text-base sm:text-lg text-[#6A5660] max-w-md mx-auto">
            “{event.note}”
          </p>
        </div>
      </motion.div>
    </section>
  );
}
