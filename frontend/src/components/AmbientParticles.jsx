import React from 'react';
import { motion } from 'framer-motion';

const GOLD_PARTICLES = [
  { left: '8%', size: 4, delay: 0, duration: 9 },
  { left: '18%', size: 3, delay: 2.2, duration: 11 },
  { left: '31%', size: 5, delay: 1.1, duration: 10 },
  { left: '47%', size: 3.5, delay: 3.4, duration: 12 },
  { left: '63%', size: 4.5, delay: 0.7, duration: 9.5 },
  { left: '76%', size: 3, delay: 2.8, duration: 11.5 },
  { left: '89%', size: 4, delay: 1.6, duration: 10.5 },
];

const PETAL_PARTICLES = [
  { left: '10%', delay: 0, duration: 11, rotate: 25 },
  { left: '24%', delay: 3.2, duration: 13, rotate: -35 },
  { left: '44%', delay: 1.5, duration: 12, rotate: 45 },
  { left: '64%', delay: 4.1, duration: 14, rotate: -20 },
  { left: '79%', delay: 2.2, duration: 11.5, rotate: 30 },
  { left: '92%', delay: 0.8, duration: 12.5, rotate: -40 },
];

const DIAMOND_STARS = [
  { left: '9%', top: '22%', size: 12, delay: 0, dur: 4.2 },
  { left: '22%', top: '76%', size: 10, delay: 1.3, dur: 4.8 },
  { left: '48%', top: '14%', size: 13, delay: 0.7, dur: 3.9 },
  { left: '72%', top: '80%', size: 11, delay: 2.1, dur: 4.6 },
  { left: '86%', top: '28%', size: 12, delay: 1.1, dur: 4.1 },
  { left: '93%', top: '62%', size: 9, delay: 2.6, dur: 5.0 },
];

/**
 * Rising golden dust / diya sparkles for Intro & Royal Blue heritage sections.
 */
export function FloatingGoldSparkles({ count = 7 }) {
  const items = GOLD_PARTICLES.slice(0, count);

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        overflow: 'hidden',
        pointerEvents: 'none',
        zIndex: 2,
      }}
    >
      {items.map((p, i) => (
        <motion.span
          key={i}
          initial={{ y: '105%', opacity: 0 }}
          animate={{
            y: ['105%', '-15%'],
            x: [0, i % 2 === 0 ? 14 : -14, 0],
            opacity: [0, 0.75, 0.85, 0],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          style={{
            position: 'absolute',
            left: p.left,
            bottom: 0,
            width: `${p.size}px`,
            height: `${p.size}px`,
            borderRadius: '9999px',
            background: 'radial-gradient(circle, #FFF3CC 0%, #DFBE82 65%, transparent 100%)',
            boxShadow: '0 0 8px rgba(241, 219, 169, 0.85)',
          }}
        />
      ))}
    </div>
  );
}

/**
 * Delicate falling pink blossom petals for Hero & Moments sections.
 */
export function DriftingPetals() {
  return (
    <div
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        overflow: 'hidden',
        pointerEvents: 'none',
        zIndex: 8,
      }}
    >
      {PETAL_PARTICLES.map((p, i) => (
        <motion.span
          key={i}
          initial={{ y: '-8%', opacity: 0, rotate: p.rotate }}
          animate={{
            y: ['-8%', '105%'],
            x: [0, i % 2 === 0 ? 34 : -28, i % 2 === 0 ? -12 : 18],
            rotate: [p.rotate, p.rotate + 165],
            opacity: [0, 0.82, 0.72, 0],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
          style={{
            position: 'absolute',
            left: p.left,
            top: 0,
            width: '11px',
            height: '6.5px',
            borderRadius: '80% 20% 80% 20%',
            background:
              i % 2 === 0
                ? 'linear-gradient(135deg, #FFD8E4 0%, #EE8CA9 100%)'
                : 'linear-gradient(135deg, #E3F0FC 0%, #99C2E8 100%)',
            boxShadow: '0 2px 6px rgba(140, 120, 145, 0.22)',
          }}
        />
      ))}
    </div>
  );
}

/**
 * Multi-layered luxury background animation for "Our Moments", "Invitation", and "Little Wishes":
 * 1) Slowly rotating heritage gold/blue mandala watermark
 * 2) Flowing translucent powder-blue & champagne-gold silk ribbon waves
 * 3) Twinkling 4-point diamond gold starlight & floating champagne bokeh
 */
export function SectionWatercolorAura() {
  return (
    <div
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        overflow: 'hidden',
        pointerEvents: 'none',
        zIndex: 0,
      }}
    >
      {/* Layer 1: Rotating Royal Botanical Mandala Watermark */}
      <motion.svg
        viewBox="0 0 400 400"
        animate={{ rotate: 360 }}
        transition={{ duration: 95, repeat: Infinity, ease: 'linear' }}
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          width: 'clamp(340px, 68vw, 760px)',
          height: 'auto',
          marginLeft: 'calc(clamp(340px, 68vw, 760px) / -2)',
          marginTop: 'calc(clamp(340px, 68vw, 760px) / -2)',
          opacity: 0.11,
        }}
      >
        <g fill="none" stroke="#9C7537" strokeWidth="1.2">
          <circle cx="200" cy="200" r="185" strokeDasharray="4 6" />
          <circle cx="200" cy="200" r="152" />
          <circle cx="200" cy="200" r="112" strokeDasharray="2 5" />
          <circle cx="200" cy="200" r="68" />
          {Array.from({ length: 16 }).map((_, idx) => (
            <path
              key={idx}
              d="M200 18 Q224 68 200 118 Q176 68 200 18 Z"
              stroke={idx % 2 === 0 ? '#134A87' : '#B88B4A'}
              strokeWidth="1"
              transform={`rotate(${idx * 22.5} 200 200)`}
            />
          ))}
        </g>
      </motion.svg>

      {/* Layer 2: Flowing Silk Ribbon Watercolor Waves */}
      <motion.svg
        viewBox="0 0 1440 360"
        preserveAspectRatio="none"
        animate={{ x: ['-4%', '4%', '-4%'], y: ['-2%', '3%', '-2%'] }}
        transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          position: 'absolute',
          top: '18%',
          left: '-8%',
          width: '116%',
          height: '64%',
          opacity: 0.42,
        }}
      >
        <defs>
          <linearGradient id="silkBlueWave" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(167, 206, 238, 0)" />
            <stop offset="35%" stopColor="rgba(167, 206, 238, 0.45)" />
            <stop offset="70%" stopColor="rgba(223, 190, 130, 0.35)" />
            <stop offset="100%" stopColor="rgba(167, 206, 238, 0)" />
          </linearGradient>
          <linearGradient id="silkGoldWave" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(223, 190, 130, 0)" />
            <stop offset="45%" stopColor="rgba(223, 190, 130, 0.38)" />
            <stop offset="100%" stopColor="rgba(223, 190, 130, 0)" />
          </linearGradient>
        </defs>
        <path
          d="M0,120 C320,40 640,220 960,110 C1200,28 1340,150 1440,100 L1440,240 C1180,290 880,140 560,235 C300,310 120,210 0,240 Z"
          fill="url(#silkBlueWave)"
        />
        <path
          d="M0,185 C360,265 720,95 1080,195 C1260,245 1380,165 1440,180"
          fill="none"
          stroke="url(#silkGoldWave)"
          strokeWidth="2.4"
        />
        <path
          d="M0,155 C340,95 680,245 1040,145 C1240,90 1360,180 1440,145"
          fill="none"
          stroke="rgba(19, 74, 135, 0.14)"
          strokeWidth="1.4"
        />
      </motion.svg>

      {/* Soft Ambient Powder-Blue & Gold Watercolor Clouds */}
      <motion.div
        animate={{ x: ['-6%', '6%', '-6%'], y: ['-4%', '5%', '-4%'], scale: [1, 1.1, 1] }}
        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          position: 'absolute',
          top: '-6%',
          left: '-6%',
          width: '55%',
          height: '68%',
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(168, 206, 240, 0.38) 0%, rgba(205, 229, 248, 0.14) 55%, transparent 76%)',
          filter: 'blur(28px)',
        }}
      />

      <motion.div
        animate={{ x: ['6%', '-6%', '6%'], y: ['5%', '-5%', '5%'], scale: [1.06, 0.96, 1.06] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          position: 'absolute',
          bottom: '-10%',
          right: '-6%',
          width: '54%',
          height: '66%',
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(226, 194, 136, 0.34) 0%, rgba(244, 226, 188, 0.12) 55%, transparent 76%)',
          filter: 'blur(30px)',
        }}
      />

      {/* Layer 3: Twinkling 4-Point Diamond Gold Starlight */}
      {DIAMOND_STARS.map((star, idx) => (
        <motion.span
          key={idx}
          animate={{
            scale: [0.45, 1.2, 0.45],
            opacity: [0.2, 0.85, 0.2],
            rotate: [0, 35, 0],
          }}
          transition={{
            duration: star.dur,
            delay: star.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          style={{
            position: 'absolute',
            left: star.left,
            top: star.top,
            width: `${star.size}px`,
            height: `${star.size}px`,
            background: 'radial-gradient(circle, #FFF8E1 0%, #D8B370 60%, transparent 100%)',
            clipPath:
              'polygon(50% 0%, 62% 38%, 100% 50%, 62% 62%, 50% 100%, 38% 62%, 0% 50%, 38% 38%)',
          }}
        />
      ))}
    </div>
  );
}
