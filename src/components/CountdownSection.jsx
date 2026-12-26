import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { GoldDivider } from './Ornaments';
import { WEDDING_INFO } from '../data/weddingData';

function getTimeLeft(targetIso, nowMs) {
  const target = new Date(targetIso).getTime();
  const diff = Math.max(0, target - nowMs);

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    isPast: diff === 0,
  };
}

export default function CountdownSection() {
  const [selectedId, setSelectedId] = useState('barat');
  const [nowMs, setNowMs] = useState(() => Date.now());
  const activeEvent =
    WEDDING_INFO.events.find((e) => e.id === selectedId) || WEDDING_INFO.events[0];

  useEffect(() => {
    const timer = setInterval(() => {
      setNowMs(Date.now());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const timeLeft = getTimeLeft(activeEvent.isoDateTime, nowMs);

  const units = [
    { label: 'Days', value: String(timeLeft.days).padStart(2, '0') },
    { label: 'Hours', value: String(timeLeft.hours).padStart(2, '0') },
    { label: 'Minutes', value: String(timeLeft.minutes).padStart(2, '0') },
    { label: 'Seconds', value: String(timeLeft.seconds).padStart(2, '0') },
  ];

  return (
    <section
      id="countdown"
      className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 py-14 sm:py-20 text-center"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.7 }}
      >
        <p className="font-sans-ui text-[10px] sm:text-xs tracking-[0.3em] uppercase text-[#9C7B3B] mb-2">
          Counting Down The Moments
        </p>
        <h2 className="font-script text-4xl sm:text-5xl text-[#382C32] mb-4">
          Until We Celebrate
        </h2>
        <GoldDivider className="mb-8" />

        {/* Toggle Tabs for Barat & Walima */}
        <div
          role="tablist"
          aria-label="Wedding event countdown selector"
          className="inline-flex items-center p-1 rounded-full bg-[#FFF9EF] border border-[#C5A15B]/50 shadow-sm mb-8"
        >
          {WEDDING_INFO.events.map((event) => {
            const isActive = event.id === selectedId;
            return (
              <button
                key={event.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedId(event.id)}
                className={`cursor-pointer px-4 sm:px-6 py-2 rounded-full font-sans-ui text-[10px] sm:text-[11px] tracking-[0.18em] uppercase transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A15B] ${
                  isActive
                    ? event.accent === 'aqua'
                      ? 'bg-[#B8E5E5] text-[#382C32] font-semibold shadow-sm'
                      : 'bg-[#F5C8D0] text-[#382C32] font-semibold shadow-sm'
                    : 'text-[#6A5660] hover:text-[#382C32]'
                }`}
              >
                {event.label} · {event.day} Jan
              </button>
            );
          })}
        </div>

        <p className="font-serif-display italic text-lg sm:text-xl text-[#6A5660] mb-8">
          {activeEvent.dateDisplay}
        </p>

        {/* Arched Countdown Tiles */}
        {timeLeft.isPast ? (
          <div className="bg-[#FFF9EF] border border-[#C5A15B]/60 px-6 py-8 rounded-2xl shadow-sm">
            <p className="font-script text-3xl text-[#C5A15B] mb-2">
              The Celebration Has Begun!
            </p>
            <p className="font-serif-display text-lg text-[#6A5660]">
              Thank you for being part of {activeEvent.label}.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-5">
            {units.map((unit, idx) => (
              <motion.div
                key={unit.label}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08, duration: 0.55 }}
                className="relative bg-gradient-to-b from-[#FFF9EF] to-[#FCEFF2] border border-[#C5A15B]/65 pt-7 pb-5 px-3 shadow-[0_12px_28px_-14px_rgba(56,44,50,0.2)]"
                style={{ borderRadius: '999px 999px 10px 10px' }}
              >
                <div
                  className="pointer-events-none absolute inset-1.5 border border-[#C5A15B]/25"
                  style={{ borderRadius: '999px 999px 6px 6px' }}
                />
                <span className="block font-serif-display text-4xl sm:text-5xl font-semibold text-[#382C32] tabular-nums leading-none mb-2">
                  {unit.value}
                </span>
                <span className="block font-sans-ui text-[10px] tracking-[0.25em] uppercase text-[#9C7B3B]">
                  {unit.label}
                </span>
              </motion.div>
            ))}
          </div>
        )}
      </motion.div>
    </section>
  );
}
