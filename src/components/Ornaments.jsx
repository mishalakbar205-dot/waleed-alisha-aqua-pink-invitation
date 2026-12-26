import { useId } from 'react';
import { motion } from 'framer-motion';

/**
 * Multi-layered luxury floral corner spray featuring blush-pink roses,
 * aqua-blue blossoms, ivory jasmine, rosebuds, and antique-gold vines.
 */
export function FloralCorner({ position = 'top-left', className = '' }) {
  const uid = useId().replace(/:/g, '');
  const blushId = `blushPetal-${uid}`;
  const aquaId = `aquaPetal-${uid}`;
  const ivoryId = `ivoryPetal-${uid}`;

  const transforms = {
    'top-left': '',
    'top-right': 'scale(-1, 1)',
    'bottom-left': 'scale(1, -1)',
    'bottom-right': 'scale(-1, -1)',
  };

  return (
    <svg
      viewBox="0 0 260 260"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`pointer-events-none select-none ${className}`}
      style={{ transform: transforms[position] || '' }}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={blushId} cx="45%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#FCE8EC" />
          <stop offset="65%" stopColor="#F5C8D0" />
          <stop offset="100%" stopColor="#E9AEBB" />
        </radialGradient>
        <radialGradient id={aquaId} cx="45%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#E6F7F7" />
          <stop offset="65%" stopColor="#B8E5E5" />
          <stop offset="100%" stopColor="#83CFCF" />
        </radialGradient>
        <radialGradient id={ivoryId} cx="50%" cy="40%" r="65%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="70%" stopColor="#FFF9EF" />
          <stop offset="100%" stopColor="#F3E6D0" />
        </radialGradient>
      </defs>

      {/* Graceful antique-gold sweeping vines */}
      <path
        d="M-6 22 C44 30, 88 58, 142 42 C180 31, 214 18, 246 8"
        stroke="#C5A15B"
        strokeWidth="1.25"
        strokeOpacity="0.85"
      />
      <path
        d="M14 -6 C28 52, 42 104, 28 168 C22 198, 14 222, 8 244"
        stroke="#C5A15B"
        strokeWidth="1.2"
        strokeOpacity="0.8"
      />
      <path
        d="M36 42 C64 82, 92 108, 134 128"
        stroke="#C5A15B"
        strokeWidth="1"
        strokeOpacity="0.7"
      />
      <path
        d="M78 46 C102 68, 126 78, 158 84"
        stroke="#C5A15B"
        strokeWidth="0.85"
        strokeOpacity="0.6"
      />

      {/* Aqua & turquoise foliage leaves with delicate gold veins */}
      <g stroke="#C5A15B" strokeWidth="0.65">
        <path d="M84 44 C92 20, 114 14, 118 32 C108 44, 94 48, 84 44Z" fill="#83CFCF" fillOpacity="0.68" />
        <path d="M146 38 C158 18, 180 18, 182 34 C168 42, 156 42, 146 38Z" fill="#B8E5E5" fillOpacity="0.78" />
        <path d="M196 22 C206 8, 224 10, 224 22 C214 28, 204 26, 196 22Z" fill="#83CFCF" fillOpacity="0.6" />
        <path d="M32 96 C10 100, 6 122, 22 126 C32 118, 36 104, 32 96Z" fill="#83CFCF" fillOpacity="0.65" />
        <path d="M74 92 C90 82, 108 90, 104 104 C90 108, 78 100, 74 92Z" fill="#B8E5E5" fillOpacity="0.75" />
        <path d="M26 164 C6 170, 4 192, 18 194 C28 186, 30 172, 26 164Z" fill="#83CFCF" fillOpacity="0.58" />
        <path d="M52 136 C68 128, 82 138, 76 150 C64 152, 54 144, 52 136Z" fill="#B8E5E5" fillOpacity="0.7" />
      </g>

      {/* Primary layered Blush-Pink Peony / Rose */}
      <g transform="translate(52 48)">
        {/* Outer petals */}
        <ellipse cx="0" cy="-21" rx="12" ry="17" fill={`url(#${blushId})`} stroke="#C5A15B" strokeWidth="0.6" />
        <ellipse cx="20" cy="-7" rx="12" ry="17" transform="rotate(72 20 -7)" fill={`url(#${blushId})`} stroke="#C5A15B" strokeWidth="0.6" />
        <ellipse cx="12" cy="17" rx="12" ry="17" transform="rotate(144 12 17)" fill={`url(#${blushId})`} stroke="#C5A15B" strokeWidth="0.6" />
        <ellipse cx="-12" cy="17" rx="12" ry="17" transform="rotate(216 -12 17)" fill={`url(#${blushId})`} stroke="#C5A15B" strokeWidth="0.6" />
        <ellipse cx="-20" cy="-7" rx="12" ry="17" transform="rotate(288 -20 -7)" fill={`url(#${blushId})`} stroke="#C5A15B" strokeWidth="0.6" />
        {/* Inner petals */}
        <ellipse cx="0" cy="-11" rx="7" ry="10" transform="rotate(36)" fill="#FCE8EC" stroke="#C5A15B" strokeWidth="0.5" />
        <ellipse cx="10" cy="-3" rx="7" ry="10" transform="rotate(108 10 -3)" fill="#E9AEBB" stroke="#C5A15B" strokeWidth="0.5" />
        <ellipse cx="6" cy="9" rx="7" ry="10" transform="rotate(180 6 9)" fill="#FCE8EC" stroke="#C5A15B" strokeWidth="0.5" />
        <ellipse cx="-6" cy="9" rx="7" ry="10" transform="rotate(252 -6 9)" fill="#F5C8D0" stroke="#C5A15B" strokeWidth="0.5" />
        <ellipse cx="-10" cy="-3" rx="7" ry="10" transform="rotate(324 -10 -3)" fill="#FCE8EC" stroke="#C5A15B" strokeWidth="0.5" />
        {/* Gold & pearl center */}
        <circle cx="0" cy="0" r="6.5" fill="#C5A15B" />
        <circle cx="0" cy="0" r="3" fill="#FFF9EF" />
      </g>

      {/* Medium Aqua-Blue Blossom (upper right branch) */}
      <g transform="translate(122 30) scale(0.82)">
        <ellipse cx="0" cy="-16" rx="9" ry="13" fill={`url(#${aquaId})`} stroke="#C5A15B" strokeWidth="0.65" />
        <ellipse cx="15" cy="-5" rx="9" ry="13" transform="rotate(72 15 -5)" fill={`url(#${aquaId})`} stroke="#C5A15B" strokeWidth="0.65" />
        <ellipse cx="9" cy="13" rx="9" ry="13" transform="rotate(144 9 13)" fill={`url(#${aquaId})`} stroke="#C5A15B" strokeWidth="0.65" />
        <ellipse cx="-9" cy="13" rx="9" ry="13" transform="rotate(216 -9 13)" fill={`url(#${aquaId})`} stroke="#C5A15B" strokeWidth="0.65" />
        <ellipse cx="-15" cy="-5" rx="9" ry="13" transform="rotate(288 -15 -5)" fill={`url(#${aquaId})`} stroke="#C5A15B" strokeWidth="0.65" />
        <circle cx="0" cy="0" r="5" fill="#C5A15B" />
        <circle cx="0" cy="0" r="2.2" fill="#FFF9EF" />
      </g>

      {/* Ivory Jasmine Flower (lower left branch) */}
      <g transform="translate(30 132) scale(0.76)">
        <ellipse cx="0" cy="-15" rx="8" ry="12" fill={`url(#${ivoryId})`} stroke="#C5A15B" strokeWidth="0.65" />
        <ellipse cx="14" cy="-5" rx="8" ry="12" transform="rotate(72 14 -5)" fill={`url(#${ivoryId})`} stroke="#C5A15B" strokeWidth="0.65" />
        <ellipse cx="9" cy="12" rx="8" ry="12" transform="rotate(144 9 12)" fill={`url(#${ivoryId})`} stroke="#C5A15B" strokeWidth="0.65" />
        <ellipse cx="-9" cy="12" rx="8" ry="12" transform="rotate(216 -9 12)" fill={`url(#${ivoryId})`} stroke="#C5A15B" strokeWidth="0.65" />
        <ellipse cx="-14" cy="-5" rx="8" ry="12" transform="rotate(288 -14 -5)" fill={`url(#${ivoryId})`} stroke="#C5A15B" strokeWidth="0.65" />
        <circle cx="0" cy="0" r="4.8" fill="#C5A15B" />
      </g>

      {/* Small Dusty-Rose Blossom (diagonal vine) */}
      <g transform="translate(106 112) scale(0.56)">
        <ellipse cx="0" cy="-15" rx="9" ry="12" fill={`url(#${blushId})`} stroke="#C5A15B" strokeWidth="0.7" />
        <ellipse cx="14" cy="-5" rx="9" ry="12" transform="rotate(72 14 -5)" fill={`url(#${blushId})`} stroke="#C5A15B" strokeWidth="0.7" />
        <ellipse cx="9" cy="12" rx="9" ry="12" transform="rotate(144 9 12)" fill={`url(#${blushId})`} stroke="#C5A15B" strokeWidth="0.7" />
        <ellipse cx="-9" cy="12" rx="9" ry="12" transform="rotate(216 -9 12)" fill={`url(#${blushId})`} stroke="#C5A15B" strokeWidth="0.7" />
        <ellipse cx="-14" cy="-5" rx="9" ry="12" transform="rotate(288 -14 -5)" fill={`url(#${blushId})`} stroke="#C5A15B" strokeWidth="0.7" />
        <circle cx="0" cy="0" r="5" fill="#C5A15B" />
      </g>

      {/* Delicate Blush & Aqua Buds */}
      <g transform="translate(186 24) rotate(25)">
        <ellipse cx="0" cy="0" rx="5" ry="9" fill="#E9AEBB" stroke="#C5A15B" strokeWidth="0.6" />
        <path d="M-4 6 Q0 11 4 6" stroke="#83CFCF" strokeWidth="1.4" fill="none" />
      </g>
      <g transform="translate(18 206) rotate(-15)">
        <ellipse cx="0" cy="0" rx="4.5" ry="8" fill="#B8E5E5" stroke="#C5A15B" strokeWidth="0.6" />
      </g>

      {/* Pearl & Antique-Gold Accent Dots */}
      <circle cx="222" cy="14" r="2.8" fill="#C5A15B" fillOpacity="0.65" />
      <circle cx="164" cy="56" r="2.4" fill="#E9AEBB" fillOpacity="0.85" />
      <circle cx="136" cy="130" r="2.5" fill="#C5A15B" fillOpacity="0.6" />
      <circle cx="54" cy="176" r="2.6" fill="#F5C8D0" fillOpacity="0.85" />
      <circle cx="14" cy="232" r="2.2" fill="#C5A15B" fillOpacity="0.6" />
      <circle cx="94" cy="68" r="2.2" fill="#83CFCF" fillOpacity="0.85" />
    </svg>
  );
}

/**
 * Delicate Mughal antique-gold corner filigree for inner card frames.
 */
export function MughalCornerFlourish({ position = 'top-left', className = '' }) {
  const transforms = {
    'top-left': '',
    'top-right': 'scale(-1, 1)',
    'bottom-left': 'scale(1, -1)',
    'bottom-right': 'scale(-1, -1)',
  };

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`pointer-events-none select-none ${className}`}
      style={{ transform: transforms[position] || '' }}
      aria-hidden="true"
    >
      <path
        d="M4 56 V16 C4 9.373 9.373 4 16 4 H56"
        stroke="#C5A15B"
        strokeWidth="1.2"
        strokeOpacity="0.7"
      />
      <path
        d="M10 42 C10 22, 22 10, 42 10"
        stroke="#C5A15B"
        strokeWidth="0.9"
        strokeOpacity="0.55"
      />
      <circle cx="14" cy="14" r="3.2" fill="#F5C8D0" stroke="#C5A15B" strokeWidth="0.8" />
      <circle cx="24" cy="10" r="1.8" fill="#83CFCF" />
      <circle cx="10" cy="24" r="1.8" fill="#83CFCF" />
    </svg>
  );
}

/**
 * Symmetrical horizontal floral garland with blush, aqua, and ivory blossoms.
 */
export function FloralGarland({ className = '' }) {
  return (
    <div className={`flex items-center justify-center ${className}`} aria-hidden="true">
      <svg viewBox="0 0 320 44" fill="none" className="w-64 sm:w-80 h-auto">
        <path
          d="M16 22 C76 8, 120 34, 160 22 C200 10, 244 36, 304 22"
          stroke="#C5A15B"
          strokeWidth="1.1"
          strokeOpacity="0.8"
        />
        {/* Left leaves & bud */}
        <path d="M52 17 C60 8, 74 8, 74 17 C66 22, 58 21, 52 17Z" fill="#83CFCF" fillOpacity="0.65" stroke="#C5A15B" strokeWidth="0.5" />
        <path d="M104 25 C112 16, 124 16, 124 25 C116 30, 108 29, 104 25Z" fill="#B8E5E5" fillOpacity="0.75" stroke="#C5A15B" strokeWidth="0.5" />
        {/* Right leaves & bud */}
        <path d="M268 27 C260 36, 246 36, 246 27 C254 22, 262 23, 268 27Z" fill="#83CFCF" fillOpacity="0.65" stroke="#C5A15B" strokeWidth="0.5" />
        <path d="M216 19 C208 28, 196 28, 196 19 C204 14, 212 15, 216 19Z" fill="#B8E5E5" fillOpacity="0.75" stroke="#C5A15B" strokeWidth="0.5" />

        {/* Left small aqua flower */}
        <g transform="translate(88 21) scale(0.42)">
          <circle cx="0" cy="-12" r="8" fill="#B8E5E5" stroke="#C5A15B" strokeWidth="0.8" />
          <circle cx="11" cy="-4" r="8" fill="#83CFCF" stroke="#C5A15B" strokeWidth="0.8" />
          <circle cx="7" cy="10" r="8" fill="#B8E5E5" stroke="#C5A15B" strokeWidth="0.8" />
          <circle cx="-7" cy="10" r="8" fill="#83CFCF" stroke="#C5A15B" strokeWidth="0.8" />
          <circle cx="-11" cy="-4" r="8" fill="#B8E5E5" stroke="#C5A15B" strokeWidth="0.8" />
          <circle cx="0" cy="0" r="5" fill="#C5A15B" />
        </g>

        {/* Center blush rose */}
        <g transform="translate(160 22) scale(0.62)">
          <circle cx="0" cy="-13" r="9" fill="#F5C8D0" stroke="#C5A15B" strokeWidth="0.7" />
          <circle cx="12" cy="-4" r="9" fill="#E9AEBB" stroke="#C5A15B" strokeWidth="0.7" />
          <circle cx="8" cy="11" r="9" fill="#F5C8D0" stroke="#C5A15B" strokeWidth="0.7" />
          <circle cx="-8" cy="11" r="9" fill="#FCE8EC" stroke="#C5A15B" strokeWidth="0.7" />
          <circle cx="-12" cy="-4" r="9" fill="#E9AEBB" stroke="#C5A15B" strokeWidth="0.7" />
          <circle cx="0" cy="0" r="5.5" fill="#C5A15B" />
          <circle cx="0" cy="0" r="2.5" fill="#FFF9EF" />
        </g>

        {/* Right small aqua flower */}
        <g transform="translate(232 23) scale(0.42)">
          <circle cx="0" cy="-12" r="8" fill="#B8E5E5" stroke="#C5A15B" strokeWidth="0.8" />
          <circle cx="11" cy="-4" r="8" fill="#83CFCF" stroke="#C5A15B" strokeWidth="0.8" />
          <circle cx="7" cy="10" r="8" fill="#B8E5E5" stroke="#C5A15B" strokeWidth="0.8" />
          <circle cx="-7" cy="10" r="8" fill="#83CFCF" stroke="#C5A15B" strokeWidth="0.8" />
          <circle cx="-11" cy="-4" r="8" fill="#B8E5E5" stroke="#C5A15B" strokeWidth="0.8" />
          <circle cx="0" cy="0" r="5" fill="#C5A15B" />
        </g>

        {/* Gold pearl accents */}
        <circle cx="32" cy="20" r="2" fill="#C5A15B" fillOpacity="0.7" />
        <circle cx="288" cy="24" r="2" fill="#C5A15B" fillOpacity="0.7" />
        <circle cx="136" cy="20" r="1.8" fill="#E9AEBB" />
        <circle cx="184" cy="24" r="1.8" fill="#E9AEBB" />
      </svg>
    </div>
  );
}

/**
 * Centered ornamental antique-gold divider with floral diamond centerpiece.
 */
export function GoldDivider({ className = '' }) {
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
      <span className="h-px w-14 sm:w-24 bg-gradient-to-r from-transparent via-[#C5A15B] to-[#C5A15B]/80" />
      <svg width="26" height="16" viewBox="0 0 26 16" fill="none">
        <path
          d="M13 1 L17 8 L13 15 L9 8 Z"
          stroke="#C5A15B"
          strokeWidth="1"
          fill="#F5C8D0"
          fillOpacity="0.65"
        />
        <circle cx="3" cy="8" r="1.8" fill="#83CFCF" />
        <circle cx="23" cy="8" r="1.8" fill="#83CFCF" />
        <circle cx="13" cy="8" r="2" fill="#C5A15B" />
      </svg>
      <span className="h-px w-14 sm:w-24 bg-gradient-to-l from-transparent via-[#C5A15B] to-[#C5A15B]/80" />
    </div>
  );
}

/**
 * Floating ambient blush petals and antique-gold sparkles.
 */
export function AmbientParticles({ count = 14 }) {
  const items = Array.from({ length: count }, (_, i) => ({
    id: i,
    left: `${(i * 7.3 + 5) % 94}%`,
    top: `${(i * 11.7 + 8) % 90}%`,
    size: i % 3 === 0 ? 7 : 4,
    duration: 7 + (i % 5) * 1.8,
    delay: (i % 6) * 0.7,
    isPetal: i % 2 === 0,
    color: i % 3 === 0 ? '#F5C8D0' : i % 3 === 1 ? '#83CFCF' : '#C5A15B',
  }));

  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden z-0" aria-hidden="true">
      {items.map((item) => (
        <motion.span
          key={item.id}
          className="absolute block"
          style={{
            left: item.left,
            top: item.top,
            width: item.isPetal ? item.size * 1.5 : item.size,
            height: item.size,
            backgroundColor: item.color,
            borderRadius: item.isPetal ? '60% 40% 60% 40%' : '999px',
            opacity: 0.35,
          }}
          animate={{
            y: [0, -24, 0],
            x: [0, item.id % 2 === 0 ? 12 : -12, 0],
            rotate: [0, item.isPetal ? 35 : 0, 0],
            opacity: [0.18, 0.48, 0.18],
          }}
          transition={{
            duration: item.duration,
            repeat: Infinity,
            delay: item.delay,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
}

/**
 * Fixed outer-viewport floral branches framing the left and right sides
 * of the desktop screen around the centered invitation card.
 */
export function ViewportSideFlorals() {
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden z-0" aria-hidden="true">
      {/* Top-left & Top-right large corner branches */}
      <FloralCorner
        position="top-left"
        className="hidden md:block absolute -top-2 -left-2 w-48 h-48 lg:w-72 lg:h-72 xl:w-80 xl:h-80 opacity-90"
      />
      <FloralCorner
        position="top-right"
        className="hidden md:block absolute -top-2 -right-2 w-44 h-44 lg:w-64 lg:h-64 xl:w-72 xl:h-72 opacity-80"
      />

      {/* Bottom-left & Bottom-right large corner branches */}
      <FloralCorner
        position="bottom-left"
        className="hidden md:block absolute -bottom-2 -left-2 w-44 h-44 lg:w-64 lg:h-64 xl:w-72 xl:h-72 opacity-80"
      />
      <FloralCorner
        position="bottom-right"
        className="hidden md:block absolute -bottom-2 -right-2 w-48 h-48 lg:w-72 lg:h-72 xl:w-80 xl:h-80 opacity-90"
      />

      {/* Subtle mid-side floral accents on wide desktop viewports */}
      <FloralCorner
        position="top-left"
        className="hidden xl:block absolute top-1/2 -translate-y-1/2 -left-10 w-56 h-56 -rotate-45 opacity-55"
      />
      <FloralCorner
        position="bottom-right"
        className="hidden xl:block absolute top-1/2 -translate-y-1/2 -right-10 w-56 h-56 -rotate-45 opacity-55"
      />
    </div>
  );
}
